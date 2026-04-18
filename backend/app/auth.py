from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import Depends, HTTPException, Request, status
from itsdangerous import BadSignature, TimestampSigner
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from .config import get_settings
from .db import get_db
from .models import User

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SESSION_COOKIE = "neocortex_session"
SESSION_MAX_AGE = 60 * 60 * 24 * 7  # 7 days


def _signer() -> TimestampSigner:
    return TimestampSigner(get_settings().session_secret, salt="neocortex-session")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return pwd_context.verify(password, password_hash)
    except Exception:
        return False


def make_session_token(user_id: int) -> str:
    return _signer().sign(str(user_id)).decode("utf-8")


def read_session_token(token: str) -> Optional[int]:
    try:
        raw = _signer().unsign(token, max_age=SESSION_MAX_AGE)
        return int(raw.decode("utf-8"))
    except (BadSignature, ValueError):
        return None


def current_user(
    request: Request, db: Session = Depends(get_db)
) -> User:
    token = request.cookies.get(SESSION_COOKIE)
    user_id = read_session_token(token) if token else None
    if not user_id:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")
    user = db.get(User, user_id)
    if not user or user.disabled:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")
    return user


def require_admin(user: User = Depends(current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Admin only")
    return user


def require_topic_access(topic: str, user: User = Depends(current_user)) -> User:
    if user.role == "admin":
        return user
    if user.topic != topic:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Topic not assigned")
    return user


def cookie_params() -> dict:
    return {
        "key": SESSION_COOKIE,
        "httponly": True,
        "samesite": "lax",
        "secure": False,
        "max_age": SESSION_MAX_AGE,
        "path": "/",
    }


def now_utc() -> datetime:
    return datetime.now(timezone.utc)
