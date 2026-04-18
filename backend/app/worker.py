from __future__ import annotations

import logging
from datetime import datetime, timedelta, timezone

from sqlalchemy import desc
from sqlalchemy.orm import Session

from .db import session_scope
from .forecast import run_all_forecasts
from .ingest import run_all as run_all_ingest
from .llm import executive_brief, summarize_article
from .models import Article, Brief, Metric, TOPICS, SCOPES

log = logging.getLogger(__name__)


def summarize_pending(limit_per_topic: int = 10) -> int:
    done = 0
    with session_scope() as db:
        for topic in TOPICS:
            rows = (
                db.query(Article)
                .filter(Article.topic == topic, Article.summary_md.is_(None))
                .order_by(desc(Article.published_at))
                .limit(limit_per_topic)
                .all()
            )
            for art in rows:
                summary, importance = summarize_article(
                    art.title, art.raw_snippet or art.title, topic, art.scope
                )
                if summary:
                    art.summary_md = summary
                    art.importance = importance
                    done += 1
            db.commit()
    return done


def regenerate_briefs() -> int:
    count = 0
    cutoff = datetime.now(timezone.utc) - timedelta(days=7)
    with session_scope() as db:
        for topic in TOPICS:
            for scope in SCOPES:
                headlines = [
                    a.title
                    for a in db.query(Article)
                    .filter(
                        Article.topic == topic,
                        Article.scope == scope,
                        Article.published_at >= cutoff,
                    )
                    .order_by(desc(Article.importance), desc(Article.published_at))
                    .limit(15)
                    .all()
                ]
                if not headlines:
                    continue
                kpis = _topic_kpis(db, topic, scope)
                content = executive_brief(topic, scope, headlines, kpis)
                if not content:
                    continue
                db.add(Brief(topic=topic, scope=scope, content_md=content))
                count += 1
        db.commit()
    return count


def _topic_kpis(db: Session, topic: str, scope: str) -> list[str]:
    week_ago = datetime.now(timezone.utc) - timedelta(days=7)
    total = (
        db.query(Metric)
        .filter(Metric.topic == topic, Metric.scope == scope, Metric.ts >= week_ago)
        .count()
    )
    articles = (
        db.query(Article)
        .filter(Article.topic == topic, Article.scope == scope, Article.published_at >= week_ago)
        .count()
    )
    return [f"articles_7d={articles}", f"metric_points_7d={total}"]


def run_full_cycle() -> dict:
    log.info("Neocortex cycle: ingest...")
    with session_scope() as db:
        ingest = run_all_ingest(db)
    log.info("Ingest results: %s", ingest)
    summarized = summarize_pending()
    log.info("Summarized %d articles", summarized)
    with session_scope() as db:
        forecasts = run_all_forecasts(db)
    log.info("Forecasted %d metric series", forecasts)
    briefs = regenerate_briefs()
    log.info("Regenerated %d briefs", briefs)
    return {
        "ingest": ingest,
        "summarized": summarized,
        "forecasts": forecasts,
        "briefs": briefs,
    }
