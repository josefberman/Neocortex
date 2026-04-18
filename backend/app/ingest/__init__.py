from __future__ import annotations

import logging
from typing import Callable, Dict

from sqlalchemy.orm import Session

from . import auth_topic, cars, cyber, geo, visint

log = logging.getLogger(__name__)

TOPIC_RUNNERS: Dict[str, Callable[[Session], int]] = {
    "cars": cars.run,
    "visint": visint.run,
    "cyber": cyber.run,
    "auth": auth_topic.run,
    "geo": geo.run,
}


def run_all(db: Session) -> Dict[str, int]:
    results: Dict[str, int] = {}
    for topic, runner in TOPIC_RUNNERS.items():
        try:
            results[topic] = runner(db)
        except Exception as exc:
            log.exception("Ingest %s failed: %s", topic, exc)
            results[topic] = -1
    return results
