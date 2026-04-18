from __future__ import annotations

import logging
from datetime import datetime, timezone
from typing import Iterable, List, Optional

import httpx
from sqlalchemy import func
from sqlalchemy.dialects.postgresql import insert as pg_insert
from sqlalchemy.orm import Session

from ..models import Article, Metric, Source, TechEntry

log = logging.getLogger(__name__)

HTTP_TIMEOUT = httpx.Timeout(20.0)
USER_AGENT = "NeocortexBot/1.0 (+dashboard)"


def http_get(url: str, params: dict | None = None, headers: dict | None = None) -> httpx.Response:
    h = {"User-Agent": USER_AGENT, "Accept": "application/json, */*"}
    if headers:
        h.update(headers)
    resp = httpx.get(url, params=params, headers=h, timeout=HTTP_TIMEOUT, follow_redirects=True)
    resp.raise_for_status()
    return resp


def mark_source_ok(db: Session, source: Source) -> None:
    source.last_ok_at = datetime.now(timezone.utc)
    source.last_error = None
    db.commit()


def mark_source_error(db: Session, source: Source, error: str) -> None:
    source.last_error = error[:500]
    db.commit()


def upsert_articles(db: Session, rows: Iterable[dict]) -> int:
    inserted = 0
    for r in rows:
        url = r.get("url")
        if not url:
            continue
        stmt = pg_insert(Article).values(**r).on_conflict_do_nothing(
            index_elements=["topic", "url"]
        )
        result = db.execute(stmt)
        if result.rowcount:
            inserted += int(result.rowcount)
    db.commit()
    return inserted


def upsert_metric(db: Session, topic: str, scope: str, key: str, ts: datetime, value: float, unit: str | None = None) -> None:
    stmt = pg_insert(Metric).values(
        topic=topic, scope=scope, metric_key=key, ts=ts, value=value, unit=unit
    ).on_conflict_do_update(
        index_elements=["topic", "scope", "metric_key", "ts"],
        set_={"value": value, "unit": unit},
    )
    db.execute(stmt)


def upsert_tech(db: Session, topic: str, scope: str, name: str, category: str, maturity: str = "emerging", bump: int = 1) -> None:
    existing = (
        db.query(TechEntry)
        .filter(TechEntry.topic == topic, TechEntry.scope == scope, TechEntry.name == name)
        .first()
    )
    now = datetime.now(timezone.utc)
    if existing:
        existing.mentions = (existing.mentions or 0) + bump
        existing.last_seen = now
        if existing.maturity == "emerging" and existing.mentions > 25:
            existing.maturity = "current"
        if existing.maturity == "current" and existing.mentions > 150:
            existing.maturity = "mature"
    else:
        db.add(TechEntry(
            topic=topic, scope=scope, name=name, category=category,
            maturity=maturity, mentions=bump, first_seen=now, last_seen=now,
        ))


SCOPE_KEYWORDS = {
    "israel": ["israel", "israeli", "tel aviv", "idf", "haifa", "jerusalem"],
    "pa": ["palestinian", "palestine", "gaza", "west bank", "ramallah", "hamas", "hebron"],
}


def infer_scope(text: str, fallback: str = "world") -> str:
    t = (text or "").lower()
    for scope, kws in SCOPE_KEYWORDS.items():
        if any(k in t for k in kws):
            return scope
    return fallback


def daily_bucket(dt: datetime) -> datetime:
    return datetime(dt.year, dt.month, dt.day, tzinfo=timezone.utc)


def sources_for(db: Session, topic: str) -> List[Source]:
    return db.query(Source).filter(Source.topic == topic, Source.enabled.is_(True)).all()


def total_articles_today(db: Session, topic: str, scope: str) -> int:
    today = daily_bucket(datetime.now(timezone.utc))
    return (
        db.query(func.count(Article.id))
        .filter(Article.topic == topic, Article.scope == scope, Article.published_at >= today)
        .scalar()
        or 0
    )
