from __future__ import annotations

from sqlalchemy.orm import Session

from .base import mark_source_error, mark_source_ok, sources_for
from .clients import arxiv_search, gdelt_search, nhtsa_recalls_recent
from .common import extract_tech, ingest_articles

GDELT_QUERIES = {
    "world": '(autonomous vehicle OR electric vehicle OR self-driving OR ADAS) sourcelang:eng',
    "israel": '(autonomous vehicle OR electric vehicle OR "self-driving") sourcecountry:IS',
    "pa": '(vehicle OR transport) (Palestinian OR Gaza OR "West Bank")',
}

ARXIV_QUERIES = [
    'cat:cs.RO AND (abs:"autonomous driving" OR abs:"self-driving")',
    'cat:cs.CV AND abs:"autonomous vehicle"',
]


def run(db: Session) -> int:
    total = 0
    for source in sources_for(db, "cars"):
        try:
            if source.kind == "news":
                q = GDELT_QUERIES.get(source.scope, GDELT_QUERIES["world"])
                items = gdelt_search(q, timespan="14d", maxrecords=60)
                total += ingest_articles(db, "cars", source.scope, items, source_id=source.id)
                extract_tech(db, "cars", source.scope, items)
            elif source.kind == "paper":
                for q in ARXIV_QUERIES:
                    items = arxiv_search(q, max_results=40)
                    total += ingest_articles(db, "cars", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "cars", "world", items)
            elif source.kind == "recall":
                items = nhtsa_recalls_recent()
                total += ingest_articles(db, "cars", "world", items, source_id=source.id, scope_override="world")
            mark_source_ok(db, source)
        except Exception as exc:
            mark_source_error(db, source, str(exc))
    return total
