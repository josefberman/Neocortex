from __future__ import annotations

import logging

from apscheduler.schedulers.background import BackgroundScheduler

from .config import get_settings
from .worker import regenerate_briefs, run_full_cycle, summarize_pending

log = logging.getLogger(__name__)

_scheduler: BackgroundScheduler | None = None


def start_scheduler() -> BackgroundScheduler | None:
    global _scheduler
    if not get_settings().ingest_enabled:
        log.info("Scheduler disabled by config")
        return None
    if _scheduler:
        return _scheduler
    sched = BackgroundScheduler(timezone="UTC")
    sched.add_job(run_full_cycle, "interval", hours=1, id="cycle", next_run_time=None)
    sched.add_job(summarize_pending, "interval", minutes=15, id="summarize")
    sched.add_job(regenerate_briefs, "interval", hours=6, id="briefs")
    sched.start()
    _scheduler = sched
    log.info("Scheduler started")
    return sched


def stop_scheduler() -> None:
    global _scheduler
    if _scheduler:
        _scheduler.shutdown(wait=False)
        _scheduler = None
