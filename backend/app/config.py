from __future__ import annotations

import secrets
from functools import lru_cache
from typing import List

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = Field(
        default="postgresql+psycopg://neocortex:neocortex@localhost:5433/neocortex"
    )
    session_secret: str = Field(default_factory=lambda: secrets.token_urlsafe(32))
    github_token: str = Field(default="")
    github_models_base_url: str = Field(default="https://models.inference.ai.azure.com")
    llm_model: str = Field(default="gpt-4o-mini")
    allowed_origins: str = Field(default="http://localhost:5173")
    admin_password: str = Field(default="")
    pm_password: str = Field(default="")
    ingest_enabled: bool = Field(default=True)

    @property
    def origins(self) -> List[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
