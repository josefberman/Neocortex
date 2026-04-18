from __future__ import annotations

import logging
from datetime import datetime, timedelta
from typing import List, Tuple

import numpy as np
import pandas as pd
from sqlalchemy.orm import Session

from .models import Forecast, Metric

log = logging.getLogger(__name__)


def _weekly_series(db: Session, topic: str, scope: str, metric_key: str) -> pd.Series:
    rows = (
        db.query(Metric.ts, Metric.value)
        .filter(
            Metric.topic == topic,
            Metric.scope == scope,
            Metric.metric_key == metric_key,
        )
        .order_by(Metric.ts.asc())
        .all()
    )
    if not rows:
        return pd.Series(dtype=float)
    df = pd.DataFrame(rows, columns=["ts", "value"])
    df["ts"] = pd.to_datetime(df["ts"])
    df = df.set_index("ts").sort_index()
    return df["value"].resample("W").sum().fillna(0.0)


def _fit_forecast(series: pd.Series, horizon: int = 12) -> Tuple[np.ndarray, np.ndarray, np.ndarray, str]:
    y = series.values.astype(float)
    n = len(y)
    if n < 6:
        last = float(y[-1]) if n else 0.0
        mean = float(np.mean(y)) if n else 0.0
        pred = np.full(horizon, (last + mean) / 2.0)
        sd = float(np.std(y)) if n else 1.0
        return pred, pred - 1.96 * sd, pred + 1.96 * sd, "naive"

    try:
        from statsmodels.tsa.holtwinters import ExponentialSmoothing

        model = ExponentialSmoothing(y, trend="add", seasonal=None, initialization_method="estimated")
        fit = model.fit(optimized=True)
        pred = fit.forecast(horizon)
        resid_sd = float(np.std(fit.resid)) or 1.0
        lo = pred - 1.96 * resid_sd
        hi = pred + 1.96 * resid_sd
        return np.asarray(pred), np.asarray(lo), np.asarray(hi), "holt"
    except Exception as exc:
        log.warning("Holt-Winters failed, falling back: %s", exc)
        last = float(y[-1])
        pred = np.full(horizon, last)
        sd = float(np.std(y)) or 1.0
        return pred, pred - 1.96 * sd, pred + 1.96 * sd, "naive"


def compute_forecast(db: Session, topic: str, scope: str, metric_key: str, horizon: int = 12) -> List[dict]:
    series = _weekly_series(db, topic, scope, metric_key)
    if series.empty:
        return []
    pred, lo, hi, model = _fit_forecast(series, horizon=horizon)
    last_ts: datetime = series.index[-1].to_pydatetime()
    out: List[dict] = []
    db.query(Forecast).filter(
        Forecast.topic == topic,
        Forecast.scope == scope,
        Forecast.metric_key == metric_key,
    ).delete()
    for i in range(horizon):
        ts = last_ts + timedelta(weeks=i + 1)
        row = Forecast(
            topic=topic,
            scope=scope,
            metric_key=metric_key,
            ts=ts,
            value=float(max(0.0, pred[i])),
            lo=float(max(0.0, lo[i])),
            hi=float(max(0.0, hi[i])),
            model=model,
        )
        db.add(row)
        out.append({"ts": ts.isoformat(), "value": row.value, "lo": row.lo, "hi": row.hi})
    db.commit()
    return out


def run_all_forecasts(db: Session) -> int:
    pairs = (
        db.query(Metric.topic, Metric.scope, Metric.metric_key)
        .distinct()
        .all()
    )
    count = 0
    for topic, scope, key in pairs:
        try:
            compute_forecast(db, topic, scope, key)
            count += 1
        except Exception as exc:
            log.warning("forecast %s/%s/%s failed: %s", topic, scope, key, exc)
    return count
