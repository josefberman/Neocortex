from __future__ import annotations

from collections import Counter
from datetime import datetime, timezone
from typing import Iterable, List

from sqlalchemy.orm import Session

from .base import daily_bucket, infer_scope, upsert_articles, upsert_metric, upsert_tech


def ingest_articles(
    db: Session,
    topic: str,
    default_scope: str,
    items: Iterable[dict],
    source_id: int | None = None,
    scope_override: str | None = None,
) -> int:
    rows: List[dict] = []
    now = datetime.now(timezone.utc)
    buckets: Counter = Counter()
    for it in items:
        text = f"{it.get('title','')} {it.get('snippet','')}"
        scope = scope_override or infer_scope(text, fallback=default_scope)
        published = it.get("published_at") or now
        rows.append({
            "topic": topic,
            "scope": scope,
            "source_id": source_id,
            "title": it.get("title", "")[:500],
            "url": it.get("url", "")[:1000],
            "raw_snippet": (it.get("snippet") or "")[:4000],
            "published_at": published,
            "external_id": (it.get("external_id") or "")[:250] or None,
            "entities": {k: it.get(k) for k in ("country", "cvss", "product", "vendor") if it.get(k) is not None},
        })
        buckets[(scope, daily_bucket(published))] += 1

    inserted = upsert_articles(db, rows)

    for (scope, day), count in buckets.items():
        upsert_metric(db, topic, scope, "articles_per_day", day, float(count))
    db.commit()
    return inserted


TECH_LEXICONS = {
    "cars": {
        "tech": ["electric vehicle", "ev", "hybrid", "battery", "lidar", "radar", "v2x", "ota update", "solid-state battery", "hydrogen fuel cell"],
        "device": ["tesla", "waymo", "mobileye", "lucid", "rivian", "byd", "nio", "tesla model", "cruise"],
        "algorithm": ["end-to-end driving", "reinforcement learning", "bev perception", "occupancy network", "transformer"],
    },
    "visint": {
        "tech": ["computer vision", "thermal imaging", "hyperspectral", "multispectral", "sar", "drone", "edge inference"],
        "device": ["nvidia jetson", "intel movidius", "hailo", "dji", "axon body camera", "mobileye eyeq"],
        "algorithm": ["vision transformer", "sam", "dino", "yolo", "grounding dino", "clip", "diffusion model"],
    },
    "cyber": {
        "tech": ["zero trust", "edr", "xdr", "sase", "post-quantum", "ransomware", "supply chain attack"],
        "device": ["router", "modem", "firewall", "ios", "android", "macos", "windows", "fortinet", "cisco", "juniper", "mikrotik"],
        "algorithm": ["ml detection", "behavioral analytics", "uefi rootkit", "kerberoasting"],
    },
    "auth": {
        "tech": ["passkey", "fido2", "webauthn", "biometrics", "face recognition", "fingerprint", "iris", "yubikey", "totp"],
        "device": ["yubikey", "titan key", "iphone face id", "pixel fingerprint", "windows hello"],
        "algorithm": ["risk-based authentication", "continuous authentication", "behavioral biometrics", "liveness detection"],
    },
    "geo": {
        "tech": ["gnss", "gps spoofing", "gps jamming", "rtk", "galileo", "beidou", "inertial navigation", "slam", "vio"],
        "device": ["u-blox", "trimble", "septentrio", "novatel", "iphone gnss", "android gnss"],
        "algorithm": ["visual slam", "lio-sam", "graph slam", "factor graph", "extended kalman filter"],
    },
}


def extract_tech(db: Session, topic: str, scope: str, items: Iterable[dict]) -> None:
    lex = TECH_LEXICONS.get(topic, {})
    for it in items:
        text = f"{it.get('title','')} {it.get('snippet','')}".lower()
        for category, names in lex.items():
            for name in names:
                if name.lower() in text:
                    upsert_tech(db, topic, scope, name, category)
    db.commit()
