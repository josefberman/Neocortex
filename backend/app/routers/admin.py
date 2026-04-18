from __future__ import annotations

import secrets
from datetime import datetime, timedelta, timezone
from typing import List, Optional

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import desc, func
from sqlalchemy.orm import Session

from ..auth import hash_password, require_admin
from ..db import get_db
from ..models import Article, AuditLog, Brief, Metric, Source, TOPICS, User
from ..worker import run_full_cycle

router = APIRouter(prefix="/api/admin", tags=["admin"], dependencies=[Depends(require_admin)])


class UserOut(BaseModel):
    id: int
    username: str
    role: str
    topic: Optional[str]
    disabled: bool


class UserCreate(BaseModel):
    username: str
    role: str = "pm"
    topic: Optional[str] = None
    password: Optional[str] = None


class UserUpdate(BaseModel):
    role: Optional[str] = None
    topic: Optional[str] = None
    disabled: Optional[bool] = None
    password: Optional[str] = None


class SourceOut(BaseModel):
    id: int
    topic: str
    scope: str
    kind: str
    name: str
    url: str
    enabled: bool
    last_ok_at: Optional[str]
    last_error: Optional[str]


class SourceUpdate(BaseModel):
    enabled: Optional[bool] = None


@router.get("/users", response_model=List[UserOut])
def list_users(db: Session = Depends(get_db)):
    rows = db.query(User).order_by(User.id.asc()).all()
    return [UserOut(id=u.id, username=u.username, role=u.role, topic=u.topic, disabled=u.disabled) for u in rows]


@router.post("/users", response_model=UserOut)
def create_user(body: UserCreate, db: Session = Depends(get_db), actor: User = Depends(require_admin)):
    if body.topic and body.topic not in TOPICS:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Unknown topic")
    if db.query(User).filter(User.username == body.username).first():
        raise HTTPException(status.HTTP_409_CONFLICT, "Username exists")
    pw = body.password or secrets.token_urlsafe(10)
    u = User(
        username=body.username,
        role=body.role,
        topic=body.topic,
        password_hash=hash_password(pw),
    )
    db.add(u)
    db.add(AuditLog(actor_id=actor.id, action="user.create", meta={"username": body.username, "password": pw}))
    db.commit()
    return UserOut(id=u.id, username=u.username, role=u.role, topic=u.topic, disabled=u.disabled)


@router.patch("/users/{user_id}", response_model=UserOut)
def update_user(user_id: int, body: UserUpdate, db: Session = Depends(get_db), actor: User = Depends(require_admin)):
    u = db.get(User, user_id)
    if not u:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "User not found")
    if body.role is not None:
        u.role = body.role
    if body.topic is not None:
        if body.topic and body.topic not in TOPICS:
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "Unknown topic")
        u.topic = body.topic or None
    if body.disabled is not None:
        u.disabled = body.disabled
    if body.password:
        u.password_hash = hash_password(body.password)
    db.add(AuditLog(actor_id=actor.id, action="user.update", meta={"id": user_id}))
    db.commit()
    return UserOut(id=u.id, username=u.username, role=u.role, topic=u.topic, disabled=u.disabled)


@router.get("/sources", response_model=List[SourceOut])
def list_sources(db: Session = Depends(get_db)):
    rows = db.query(Source).order_by(Source.topic, Source.scope, Source.name).all()
    return [
        SourceOut(
            id=s.id,
            topic=s.topic,
            scope=s.scope,
            kind=s.kind,
            name=s.name,
            url=s.url,
            enabled=s.enabled,
            last_ok_at=s.last_ok_at.isoformat() if s.last_ok_at else None,
            last_error=s.last_error,
        )
        for s in rows
    ]


@router.patch("/sources/{sid}", response_model=SourceOut)
def update_source(sid: int, body: SourceUpdate, db: Session = Depends(get_db), actor: User = Depends(require_admin)):
    s = db.get(Source, sid)
    if not s:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Source not found")
    if body.enabled is not None:
        s.enabled = body.enabled
    db.add(AuditLog(actor_id=actor.id, action="source.update", meta={"id": sid, "enabled": s.enabled}))
    db.commit()
    return SourceOut(
        id=s.id, topic=s.topic, scope=s.scope, kind=s.kind, name=s.name, url=s.url,
        enabled=s.enabled,
        last_ok_at=s.last_ok_at.isoformat() if s.last_ok_at else None,
        last_error=s.last_error,
    )


class MetricsResponse(BaseModel):
    articles_total: int
    articles_24h: int
    briefs_total: int
    metric_points: int
    by_topic: dict


@router.get("/metrics", response_model=MetricsResponse)
def admin_metrics(db: Session = Depends(get_db)):
    day_ago = datetime.now(timezone.utc) - timedelta(hours=24)
    by_topic = {}
    for t in TOPICS:
        by_topic[t] = {
            "articles": db.query(func.count(Article.id)).filter(Article.topic == t).scalar() or 0,
            "last_24h": db.query(func.count(Article.id)).filter(Article.topic == t, Article.published_at >= day_ago).scalar() or 0,
        }
    return MetricsResponse(
        articles_total=db.query(func.count(Article.id)).scalar() or 0,
        articles_24h=db.query(func.count(Article.id)).filter(Article.published_at >= day_ago).scalar() or 0,
        briefs_total=db.query(func.count(Brief.id)).scalar() or 0,
        metric_points=db.query(func.count(Metric.id)).scalar() or 0,
        by_topic=by_topic,
    )


@router.post("/refresh")
def manual_refresh(background: BackgroundTasks, actor: User = Depends(require_admin), db: Session = Depends(get_db)):
    db.add(AuditLog(actor_id=actor.id, action="refresh.manual"))
    db.commit()
    background.add_task(run_full_cycle)
    return {"ok": True, "status": "queued"}


class AuditOut(BaseModel):
    id: int
    actor: Optional[str]
    action: str
    meta: Optional[dict]
    ts: str


@router.get("/audit", response_model=List[AuditOut])
def audit(db: Session = Depends(get_db)):
    rows = (
        db.query(AuditLog, User.username)
        .outerjoin(User, User.id == AuditLog.actor_id)
        .order_by(desc(AuditLog.ts))
        .limit(100)
        .all()
    )
    return [
        AuditOut(
            id=a.id,
            actor=username,
            action=a.action,
            meta=a.meta,
            ts=a.ts.isoformat() if a.ts else "",
        )
        for (a, username) in rows
    ]
