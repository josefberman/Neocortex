from __future__ import annotations

from sqlalchemy.orm import Session

from .base import mark_source_error, mark_source_ok, sources_for
from .clients import arxiv_search, gdelt_search
from .common import extract_tech, ingest_articles

GDELT_QUERIES = {
    "world": '("GPS jamming" OR "GPS spoofing" OR GNSS OR "visual SLAM" OR geolocation) sourcelang:eng',
    "israel": '(GPS OR GNSS OR geolocation OR "GPS jamming") sourcecountry:IS',
    "pa": '(GPS OR geolocation OR tracking) (Palestinian OR Gaza OR "West Bank")',
}

ARXIV_QUERIES = [
    'cat:cs.RO AND (abs:SLAM OR abs:"visual odometry")',
    'cat:eess.SP AND (abs:GNSS OR abs:"GPS spoofing")',
    'cat:cs.CV AND abs:"visual localization"',
]


def run(db: Session) -> int:
    total = 0
    for source in sources_for(db, "geo"):
        try:
            if source.kind == "news":
                q = GDELT_QUERIES.get(source.scope, GDELT_QUERIES["world"])
                items = gdelt_search(q, timespan="14d", maxrecords=60)
                total += ingest_articles(db, "geo", source.scope, items, source_id=source.id)
                extract_tech(db, "geo", source.scope, items)
            elif source.kind == "paper":
                for q in ARXIV_QUERIES:
                    items = arxiv_search(q, max_results=40)
                    total += ingest_articles(db, "geo", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "geo", "world", items)
            mark_source_ok(db, source)
        except Exception as exc:
            mark_source_error(db, source, str(exc))
    return total
