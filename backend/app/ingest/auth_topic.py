from __future__ import annotations

from sqlalchemy.orm import Session

from .base import mark_source_error, mark_source_ok, sources_for
from .clients import arxiv_search, gdelt_search, nvd_recent
from .common import extract_tech, ingest_articles

GDELT_QUERIES = {
    "world": '(passkey OR FIDO OR biometric OR "face recognition" OR "fingerprint" OR webauthn) sourcelang:eng',
    "israel": '(biometric OR passkey OR "facial recognition") sourcecountry:IS',
    "pa": '(biometric OR "facial recognition" OR "ID system") (Palestinian OR Gaza OR "West Bank")',
}

ARXIV_QUERIES = [
    'cat:cs.CR AND (abs:biometric OR abs:authentication OR abs:passkey)',
    'cat:cs.CR AND (abs:webauthn OR abs:FIDO)',
]

NVD_KEYWORDS = ["authentication", "biometric", "fido"]


def run(db: Session) -> int:
    total = 0
    for source in sources_for(db, "auth"):
        try:
            if source.kind == "news":
                q = GDELT_QUERIES.get(source.scope, GDELT_QUERIES["world"])
                items = gdelt_search(q, timespan="14d", maxrecords=60)
                total += ingest_articles(db, "auth", source.scope, items, source_id=source.id)
                extract_tech(db, "auth", source.scope, items)
            elif source.kind == "paper":
                for q in ARXIV_QUERIES:
                    items = arxiv_search(q, max_results=40)
                    total += ingest_articles(db, "auth", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "auth", "world", items)
            elif source.kind == "cve":
                for kw in NVD_KEYWORDS:
                    items = nvd_recent(days=14, keyword=kw)
                    total += ingest_articles(db, "auth", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "auth", "world", items)
            mark_source_ok(db, source)
        except Exception as exc:
            mark_source_error(db, source, str(exc))
    return total
