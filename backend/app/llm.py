from __future__ import annotations

import logging
from typing import List, Optional

from openai import OpenAI

from .config import get_settings

log = logging.getLogger(__name__)


def _client() -> Optional[OpenAI]:
    s = get_settings()
    if not s.github_token:
        return None
    return OpenAI(base_url=s.github_models_base_url, api_key=s.github_token)


def summarize_article(title: str, snippet: str, topic: str, scope: str) -> tuple[Optional[str], float]:
    client = _client()
    if not client:
        return None, 0.0
    prompt = (
        f"You are the senior analyst for the Neocortex {topic} desk (scope: {scope}). "
        "Summarize the article in 3 crisp markdown bullet points focused on:\n"
        "1) What happened / what the paper claims.\n"
        "2) Technologies, devices or algorithms named.\n"
        "3) Strategic implication for a product manager.\n"
        "Then on a new line output: IMPORTANCE=<0-1 float>.\n\n"
        f"Title: {title}\n\nSnippet: {snippet[:2000]}"
    )
    try:
        resp = client.chat.completions.create(
            model=get_settings().llm_model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=450,
        )
        text = resp.choices[0].message.content or ""
    except Exception as exc:
        log.warning("LLM summarize failed: %s", exc)
        return None, 0.0
    importance = 0.0
    summary = text
    for line in text.splitlines():
        if line.strip().upper().startswith("IMPORTANCE="):
            try:
                importance = float(line.split("=", 1)[1].strip())
            except ValueError:
                importance = 0.0
            summary = text.replace(line, "").strip()
            break
    return summary, max(0.0, min(1.0, importance))


def executive_brief(topic: str, scope: str, headlines: List[str], kpis: List[str]) -> Optional[str]:
    client = _client()
    if not client:
        return None
    bullet_headlines = "\n".join(f"- {h}" for h in headlines[:20])
    bullet_kpis = "\n".join(f"- {k}" for k in kpis)
    prompt = (
        f"Write a concise daily executive brief for the Neocortex {topic} desk, "
        f"scope={scope}. Markdown, 4 sections: Headline, Signal, Risk, "
        "Opportunity. 2-3 sentences each. Be technical and specific. "
        "Use only the data below.\n\n"
        f"KPIs:\n{bullet_kpis}\n\nRecent headlines:\n{bullet_headlines}"
    )
    try:
        resp = client.chat.completions.create(
            model=get_settings().llm_model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            max_tokens=600,
        )
        return resp.choices[0].message.content
    except Exception as exc:
        log.warning("LLM brief failed: %s", exc)
        return None


def forecast_narrative(topic: str, scope: str, metric_key: str, history: list[float], forecast: list[float]) -> Optional[str]:
    client = _client()
    if not client:
        return None
    prompt = (
        f"Topic: {topic} | Scope: {scope} | Metric: {metric_key}.\n"
        f"Historical weekly values (oldest first): {history[-26:]}\n"
        f"Forecasted next 12 weeks: {forecast}\n"
        "In 3 short markdown bullets: interpret trend, call out inflection risk, "
        "and state one PM action. Be concrete."
    )
    try:
        resp = client.chat.completions.create(
            model=get_settings().llm_model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=300,
        )
        return resp.choices[0].message.content
    except Exception as exc:
        log.warning("LLM forecast narrative failed: %s", exc)
        return None
