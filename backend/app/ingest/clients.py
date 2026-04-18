from __future__ import annotations

import logging
from datetime import datetime, timedelta, timezone
from typing import List

import feedparser

from .base import http_get

log = logging.getLogger(__name__)


def gdelt_search(query: str, timespan: str = "7d", maxrecords: int = 50) -> List[dict]:
    """GDELT 2.0 Doc API - free, no key."""
    params = {
        "query": query,
        "mode": "ArtList",
        "format": "json",
        "maxrecords": str(maxrecords),
        "timespan": timespan,
        "sort": "DateDesc",
    }
    try:
        resp = http_get("https://api.gdeltproject.org/api/v2/doc/doc", params=params)
        data = resp.json()
    except Exception as exc:
        log.warning("GDELT fail q=%s: %s", query, exc)
        return []
    articles = data.get("articles") or []
    out = []
    for a in articles:
        seendate = a.get("seendate") or ""
        dt = None
        try:
            dt = datetime.strptime(seendate, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
        except Exception:
            pass
        out.append({
            "title": a.get("title") or "",
            "url": a.get("url") or "",
            "snippet": a.get("title") or "",
            "published_at": dt,
            "source_name": a.get("domain"),
            "language": a.get("language"),
            "country": a.get("sourcecountry"),
        })
    return out


def arxiv_search(query: str, max_results: int = 50) -> List[dict]:
    params = {
        "search_query": query,
        "sortBy": "submittedDate",
        "sortOrder": "descending",
        "max_results": str(max_results),
    }
    try:
        resp = http_get("http://export.arxiv.org/api/query", params=params)
    except Exception as exc:
        log.warning("arXiv fail q=%s: %s", query, exc)
        return []
    feed = feedparser.parse(resp.text)
    out = []
    for e in feed.entries:
        dt = None
        if getattr(e, "published_parsed", None):
            dt = datetime(*e.published_parsed[:6], tzinfo=timezone.utc)
        out.append({
            "title": (getattr(e, "title", "") or "").strip().replace("\n", " "),
            "url": getattr(e, "link", ""),
            "snippet": (getattr(e, "summary", "") or "").strip()[:1500],
            "published_at": dt,
            "external_id": getattr(e, "id", None),
        })
    return out


def nvd_recent(days: int = 7, keyword: str | None = None) -> List[dict]:
    end = datetime.now(timezone.utc)
    start = end - timedelta(days=days)
    params = {
        "pubStartDate": start.strftime("%Y-%m-%dT%H:%M:%S.000"),
        "pubEndDate": end.strftime("%Y-%m-%dT%H:%M:%S.000"),
        "resultsPerPage": "200",
    }
    if keyword:
        params["keywordSearch"] = keyword
    try:
        resp = http_get("https://services.nvd.nist.gov/rest/json/cves/2.0", params=params)
        data = resp.json()
    except Exception as exc:
        log.warning("NVD fail kw=%s: %s", keyword, exc)
        return []
    out = []
    for v in data.get("vulnerabilities", []) or []:
        cve = v.get("cve", {})
        cve_id = cve.get("id")
        descs = cve.get("descriptions") or []
        desc = next((d.get("value") for d in descs if d.get("lang") == "en"), "")
        published = cve.get("published")
        pub_dt = None
        if published:
            try:
                pub_dt = datetime.fromisoformat(published.replace("Z", "+00:00"))
            except Exception:
                pass
        metrics = cve.get("metrics") or {}
        cvss = None
        for k in ("cvssMetricV31", "cvssMetricV30", "cvssMetricV2"):
            arr = metrics.get(k)
            if arr:
                cvss = arr[0].get("cvssData", {}).get("baseScore")
                break
        out.append({
            "title": f"{cve_id}: {desc[:200]}",
            "url": f"https://nvd.nist.gov/vuln/detail/{cve_id}",
            "snippet": desc,
            "published_at": pub_dt,
            "external_id": cve_id,
            "cvss": cvss,
        })
    return out


def cisa_kev() -> List[dict]:
    try:
        resp = http_get("https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json")
        data = resp.json()
    except Exception as exc:
        log.warning("CISA KEV fail: %s", exc)
        return []
    out = []
    for v in data.get("vulnerabilities", []) or []:
        try:
            dt = datetime.fromisoformat(v["dateAdded"]).replace(tzinfo=timezone.utc)
        except Exception:
            dt = None
        out.append({
            "title": f"{v.get('cveID')}: {v.get('vulnerabilityName')}",
            "url": f"https://nvd.nist.gov/vuln/detail/{v.get('cveID')}",
            "snippet": v.get("shortDescription") or "",
            "published_at": dt,
            "external_id": v.get("cveID"),
            "product": v.get("product"),
            "vendor": v.get("vendorProject"),
        })
    return out


def nhtsa_recalls_recent() -> List[dict]:
    """NHTSA public recalls summary. Using the 'campaigns' endpoint fallback."""
    try:
        resp = http_get(
            "https://api.nhtsa.gov/recalls/campaignNumber",
            params={"campaignNumber": ""},
        )
        data = resp.json()
    except Exception:
        data = {}
    out = []
    for r in data.get("results", []) or []:
        rdt = r.get("ReportReceivedDate")
        try:
            dt = datetime.strptime(rdt, "%d/%m/%Y").replace(tzinfo=timezone.utc)
        except Exception:
            dt = None
        out.append({
            "title": f"{r.get('Make')} {r.get('Model')} {r.get('ModelYear')} - {r.get('Component')}",
            "url": f"https://www.nhtsa.gov/recalls?nhtsaId={r.get('NHTSACampaignNumber')}",
            "snippet": r.get("Summary") or "",
            "published_at": dt,
            "external_id": r.get("NHTSACampaignNumber"),
        })
    return out
