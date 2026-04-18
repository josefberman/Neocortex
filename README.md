# Neocortex

Five-desk strategic intelligence dashboard. Each product manager owns one topic (Cars, Visint, Cyberattacks, Authentication, Geolocation) across three scopes (World, Israel, Palestinian Authority). Quantitative KPIs + forecasts, qualitative LLM-generated briefs, live-ingested open feeds.

## Stack

- **Backend:** FastAPI, SQLAlchemy, PostgreSQL, APScheduler, statsmodels.
- **LLM:** GitHub Models (`gpt-4o-mini`) for article briefs and executive synthesis.
- **Frontend:** Vite + React + TypeScript + Tailwind + Recharts.
- **Ingestion:** arXiv, GDELT Doc API, NVD CVE 2.0, CISA KEV, NHTSA Recalls.
- **Auth:** bcrypt + signed session cookie (`HttpOnly`, `SameSite=Lax`).

## Quick start

```bash
cp .env.example .env
docker compose up -d db

python -m venv backend/.venv
source backend/.venv/bin/activate
pip install -r backend/requirements.txt
uvicorn app.main:app --reload --app-dir backend --port 8000

# new shell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

On first backend boot the logs print seeded credentials for `admin` and the five `pm_*` accounts. Pin them or set `ADMIN_PASSWORD` / `PM_PASSWORD` in `.env` before launch.

## Production build (single index.html)

```bash
cd frontend && npm run build
uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port 8000
```

FastAPI then serves `frontend/dist/index.html` at `/` and proxies all API routes under `/api`.

## Users

| username    | role  | topic  |
| ----------- | ----- | ------ |
| `admin`     | admin | —      |
| `pm_cars`   | pm    | cars   |
| `pm_visint` | pm    | visint |
| `pm_cyber`  | pm    | cyber  |
| `pm_auth`   | pm    | auth   |
| `pm_geo`    | pm    | geo    |

PMs can only access their assigned topic. Admins see the control room and can drop into any desk.

## Layout

```
backend/app/
  main.py            FastAPI entry + SPA fallback
  config.py          env settings
  db.py models.py    SQLAlchemy setup + schema
  auth.py            sessions + guards
  seed.py            users + default sources
  llm.py             GitHub Models client
  forecast.py        Holt-Winters + naive fallback
  scheduler.py       APScheduler jobs
  worker.py          ingest + summarize + briefs cycle
  ingest/
    base.py clients.py common.py
    cars.py visint.py cyber.py auth_topic.py geo.py
  routers/
    auth.py dashboard.py admin.py
frontend/src/
  pages/             Login.tsx Dashboard.tsx Admin.tsx
  components/        Layout, KpiTile, ScopeTabs, ForecastChart, TechRadar, ArticleFeed, ExecutiveBrief
```

## Env

See `.env.example`. `GITHUB_TOKEN` is optional — without it the dashboard still renders KPIs, forecasts, and feeds, but the LLM brief / per-article summaries remain empty.
