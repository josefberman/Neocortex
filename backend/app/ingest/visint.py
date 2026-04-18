from __future__ import annotations

from sqlalchemy.orm import Session

from .base import mark_source_error, mark_source_ok, sources_for
from .clients import arxiv_search, gdelt_search
from .common import extract_tech, ingest_articles

GDELT_QUERIES = {
    "world": '("computer vision" OR "visual intelligence" OR "visual surveillance" OR "object detection") sourcelang:eng',
    "israel": '("computer vision" OR surveillance OR Mobileye OR "visual intelligence") sourcecountry:IS',
    "pa": '(surveillance OR drone OR "facial recognition") (Palestinian OR Gaza OR "West Bank")',
}

ARXIV_QUERIES = [
    'cat:cs.CV AND abs:"object detection"',
    'cat:cs.CV AND (abs:"vision transformer" OR abs:"foundation model")',
    'cat:cs.CV AND abs:"segmentation"',
]


def run(db: Session) -> int:
    total = 0
    for source in sources_for(db, "visint"):
        try:
            if source.kind == "news":
                q = GDELT_QUERIES.get(source.scope, GDELT_QUERIES["world"])
                items = gdelt_search(q, timespan="14d", maxrecords=60)
                total += ingest_articles(db, "visint", source.scope, items, source_id=source.id)
                extract_tech(db, "visint", source.scope, items)
            elif source.kind == "paper":
                for q in ARXIV_QUERIES:
                    items = arxiv_search(q, max_results=40)
                    total += ingest_articles(db, "visint", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "visint", "world", items)
            mark_source_ok(db, source)
        except Exception as exc:
            mark_source_error(db, source, str(exc))
    return total
