from __future__ import annotations

from sqlalchemy.orm import Session

from .base import mark_source_error, mark_source_ok, sources_for
from .clients import cisa_kev, gdelt_search, nvd_recent
from .common import extract_tech, ingest_articles

GDELT_QUERIES = {
    "world": '(cyberattack OR "ransomware" OR "zero-day" OR "router vulnerability" OR "mobile malware") sourcelang:eng',
    "israel": '(cyberattack OR hack OR breach OR ransomware) sourcecountry:IS',
    "pa": '(cyberattack OR hack OR breach) (Palestinian OR Gaza OR "West Bank")',
}

NVD_KEYWORDS = ["router", "android", "ios", "iphone", "firewall", "vpn"]


def run(db: Session) -> int:
    total = 0
    for source in sources_for(db, "cyber"):
        try:
            if source.kind == "news":
                q = GDELT_QUERIES.get(source.scope, GDELT_QUERIES["world"])
                items = gdelt_search(q, timespan="14d", maxrecords=60)
                total += ingest_articles(db, "cyber", source.scope, items, source_id=source.id)
                extract_tech(db, "cyber", source.scope, items)
            elif source.kind == "cve" and "CISA" in source.name:
                items = cisa_kev()
                total += ingest_articles(db, "cyber", "world", items, source_id=source.id, scope_override="world")
                extract_tech(db, "cyber", "world", items)
            elif source.kind == "cve":
                for kw in NVD_KEYWORDS:
                    items = nvd_recent(days=7, keyword=kw)
                    total += ingest_articles(db, "cyber", "world", items, source_id=source.id, scope_override="world")
                    extract_tech(db, "cyber", "world", items)
            mark_source_ok(db, source)
        except Exception as exc:
            mark_source_error(db, source, str(exc))
    return total
