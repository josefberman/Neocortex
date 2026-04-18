from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel
from sqlalchemy import desc, func
from sqlalchemy.orm import Session

from ..auth import current_user
from ..db import get_db
from ..models import SCOPES, TOPICS, Article, Brief, Forecast, Metric, TechEntry, User

router = APIRouter(prefix="/api", tags=["dashboard"])


class KPI(BaseModel):
    key: str
    label: str
    value: float
    delta_pct: float | None = None
    unit: str | None = None


class SeriesPoint(BaseModel):
    ts: str
    value: float
    lo: float | None = None
    hi: float | None = None
    kind: str  # "history" | "forecast"


class ArticleOut(BaseModel):
    id: int
    title: str
    url: str
    published_at: Optional[str]
    summary_md: Optional[str]
    importance: float
    source: Optional[str] = None


class TechOut(BaseModel):
    name: str
    category: str
    maturity: str
    mentions: int


class DashboardResponse(BaseModel):
    topic: str
    scope: str
    generated_at: str
    brief_md: Optional[str]
    kpis: List[KPI]
    series: List[SeriesPoint]
    tech: List[TechOut]
    articles: List[ArticleOut]


def _ensure_access(user: User, topic: str) -> None:
    if topic not in TOPICS:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Unknown topic")
    if user.role != "admin" and user.topic != topic:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Topic not assigned")


def _weekly_history(db: Session, topic: str, scope: str, metric_key: str = "articles_per_day") -> List[dict]:
    since = datetime.now(timezone.utc) - timedelta(weeks=26)
    rows = (
        db.query(Metric.ts, Metric.value)
        .filter(
            Metric.topic == topic,
            Metric.scope == scope,
            Metric.metric_key == metric_key,
            Metric.ts >= since,
        )
        .order_by(Metric.ts.asc())
        .all()
    )
    if not rows:
        return []
    import pandas as pd
    df = pd.DataFrame(rows, columns=["ts", "value"])
    df["ts"] = pd.to_datetime(df["ts"])
    df = df.set_index("ts").sort_index()
    weekly = df["value"].resample("W").sum().fillna(0.0)
    return [{"ts": i.isoformat(), "value": float(v)} for i, v in weekly.items()]


def _forecast_series(db: Session, topic: str, scope: str, metric_key: str = "articles_per_day") -> List[dict]:
    rows = (
        db.query(Forecast)
        .filter(
            Forecast.topic == topic,
            Forecast.scope == scope,
            Forecast.metric_key == metric_key,
        )
        .order_by(Forecast.ts.asc())
        .all()
    )
    return [
        {"ts": f.ts.isoformat(), "value": f.value, "lo": f.lo, "hi": f.hi}
        for f in rows
    ]


def _kpis(db: Session, topic: str, scope: str) -> List[KPI]:
    now = datetime.now(timezone.utc)
    d7 = now - timedelta(days=7)
    d14 = now - timedelta(days=14)
    a7 = (
        db.query(func.count(Article.id))
        .filter(Article.topic == topic, Article.scope == scope, Article.published_at >= d7)
        .scalar()
        or 0
    )
    a7_14 = (
        db.query(func.count(Article.id))
        .filter(
            Article.topic == topic,
            Article.scope == scope,
            Article.published_at >= d14,
            Article.published_at < d7,
        )
        .scalar()
        or 0
    )
    delta = None
    if a7_14:
        delta = (a7 - a7_14) / a7_14 * 100.0
    high_imp = (
        db.query(func.count(Article.id))
        .filter(
            Article.topic == topic,
            Article.scope == scope,
            Article.published_at >= d7,
            Article.importance >= 0.7,
        )
        .scalar()
        or 0
    )
    emerging = (
        db.query(func.count(TechEntry.id))
        .filter(TechEntry.topic == topic, TechEntry.scope == scope, TechEntry.maturity == "emerging")
        .scalar()
        or 0
    )
    avg_importance = (
        db.query(func.coalesce(func.avg(Article.importance), 0.0))
        .filter(Article.topic == topic, Article.scope == scope, Article.published_at >= d7)
        .scalar()
        or 0.0
    )
    return [
        KPI(key="articles_7d", label="Signals (7d)", value=float(a7), delta_pct=delta),
        KPI(key="high_imp_7d", label="High-impact (7d)", value=float(high_imp)),
        KPI(key="emerging_tech", label="Emerging tech", value=float(emerging)),
        KPI(key="avg_importance", label="Avg. importance", value=round(float(avg_importance), 2)),
    ]


@router.get("/dashboard/{topic}", response_model=DashboardResponse)
def dashboard(
    topic: str,
    scope: str = Query("world"),
    user: User = Depends(current_user),
    db: Session = Depends(get_db),
):
    _ensure_access(user, topic)
    if scope not in SCOPES:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Unknown scope")

    history = _weekly_history(db, topic, scope)
    forecast = _forecast_series(db, topic, scope)
    series: List[SeriesPoint] = [
        SeriesPoint(ts=h["ts"], value=h["value"], kind="history") for h in history
    ] + [
        SeriesPoint(ts=f["ts"], value=f["value"], lo=f["lo"], hi=f["hi"], kind="forecast")
        for f in forecast
    ]

    techs = (
        db.query(TechEntry)
        .filter(TechEntry.topic == topic, TechEntry.scope == scope)
        .order_by(desc(TechEntry.mentions))
        .limit(12)
        .all()
    )
    tech_out = [TechOut(name=t.name, category=t.category, maturity=t.maturity, mentions=t.mentions or 0) for t in techs]

    articles = (
        db.query(Article)
        .filter(Article.topic == topic, Article.scope == scope)
        .order_by(desc(Article.importance), desc(Article.published_at))
        .limit(30)
        .all()
    )
    articles_out = [
        ArticleOut(
            id=a.id,
            title=a.title,
            url=a.url,
            published_at=a.published_at.isoformat() if a.published_at else None,
            summary_md=a.summary_md,
            importance=a.importance or 0.0,
            source=(a.source.name if a.source else None),
        )
        for a in articles
    ]

    brief = (
        db.query(Brief)
        .filter(Brief.topic == topic, Brief.scope == scope)
        .order_by(desc(Brief.generated_at))
        .first()
    )

    return DashboardResponse(
        topic=topic,
        scope=scope,
        generated_at=datetime.now(timezone.utc).isoformat(),
        brief_md=brief.content_md if brief else None,
        kpis=_kpis(db, topic, scope),
        series=series,
        tech=tech_out,
        articles=articles_out,
    )
