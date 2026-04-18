from __future__ import annotations

import secrets
from typing import List, Tuple

from sqlalchemy.orm import Session

from .auth import hash_password
from .config import get_settings
from .models import Source, User

PM_DEFS: List[Tuple[str, str]] = [
    ("pm_cars", "cars"),
    ("pm_visint", "visint"),
    ("pm_cyber", "cyber"),
    ("pm_auth", "auth"),
    ("pm_geo", "geo"),
]


def _ensure_user(db: Session, username: str, topic: str | None, role: str, password: str) -> bool:
    existing = db.query(User).filter(User.username == username).first()
    if existing:
        return False
    db.add(
        User(
            username=username,
            password_hash=hash_password(password),
            role=role,
            topic=topic,
        )
    )
    return True


def seed_users(db: Session) -> dict:
    settings = get_settings()
    created = {}
    admin_pw = settings.admin_password or secrets.token_urlsafe(12)
    if _ensure_user(db, "admin", None, "admin", admin_pw):
        created["admin"] = admin_pw
    for username, topic in PM_DEFS:
        pw = settings.pm_password or secrets.token_urlsafe(12)
        if _ensure_user(db, username, topic, "pm", pw):
            created[username] = pw
    db.commit()
    return created


DEFAULT_SOURCES = [
    # Cars
    ("cars", "world", "recall", "NHTSA Recalls", "https://api.nhtsa.gov/recalls/recallsByVehicle"),
    ("cars", "world", "news", "GDELT Auto", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("cars", "world", "paper", "arXiv Autonomous Driving", "http://export.arxiv.org/api/query"),
    ("cars", "israel", "news", "GDELT Auto Israel", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("cars", "pa", "news", "GDELT Auto PA", "https://api.gdeltproject.org/api/v2/doc/doc"),
    # Visint
    ("visint", "world", "paper", "arXiv cs.CV", "http://export.arxiv.org/api/query"),
    ("visint", "world", "news", "GDELT Visint", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("visint", "israel", "news", "GDELT Visint Israel", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("visint", "pa", "news", "GDELT Visint PA", "https://api.gdeltproject.org/api/v2/doc/doc"),
    # Cyber
    ("cyber", "world", "cve", "NVD CVE 2.0", "https://services.nvd.nist.gov/rest/json/cves/2.0"),
    ("cyber", "world", "cve", "CISA KEV", "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"),
    ("cyber", "world", "news", "GDELT Cyber", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("cyber", "israel", "news", "GDELT Cyber Israel", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("cyber", "pa", "news", "GDELT Cyber PA", "https://api.gdeltproject.org/api/v2/doc/doc"),
    # Auth
    ("auth", "world", "cve", "NVD CVE Auth", "https://services.nvd.nist.gov/rest/json/cves/2.0"),
    ("auth", "world", "paper", "arXiv cs.CR Auth", "http://export.arxiv.org/api/query"),
    ("auth", "world", "news", "GDELT Auth", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("auth", "israel", "news", "GDELT Auth Israel", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("auth", "pa", "news", "GDELT Auth PA", "https://api.gdeltproject.org/api/v2/doc/doc"),
    # Geo
    ("geo", "world", "paper", "arXiv Geolocation", "http://export.arxiv.org/api/query"),
    ("geo", "world", "news", "GDELT Geolocation", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("geo", "israel", "news", "GDELT Geolocation Israel", "https://api.gdeltproject.org/api/v2/doc/doc"),
    ("geo", "pa", "news", "GDELT Geolocation PA", "https://api.gdeltproject.org/api/v2/doc/doc"),
]


def seed_sources(db: Session) -> int:
    added = 0
    for topic, scope, kind, name, url in DEFAULT_SOURCES:
        exists = (
            db.query(Source)
            .filter(Source.topic == topic, Source.name == name)
            .first()
        )
        if exists:
            continue
        db.add(Source(topic=topic, scope=scope, kind=kind, name=name, url=url))
        added += 1
    db.commit()
    return added
