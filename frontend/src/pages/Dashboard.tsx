import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import type { Scope, Topic } from "../types";
import { SCOPE_LABELS, TOPIC_META } from "../types";
import ArticleFeed from "../components/ArticleFeed";
import ExecutiveBrief from "../components/ExecutiveBrief";
import ForecastChart from "../components/ForecastChart";
import KpiTile from "../components/KpiTile";
import ScopeTabs from "../components/ScopeTabs";
import TechRadar from "../components/TechRadar";

export default function Dashboard() {
  const { topic } = useParams<{ topic: Topic }>();
  const [scope, setScope] = useState<Scope>("world");

  const query = useQuery({
    queryKey: ["dashboard", topic, scope],
    queryFn: () => api.dashboard(topic as Topic, scope),
    enabled: !!topic,
    refetchInterval: 60_000,
  });

  const meta = topic ? TOPIC_META[topic] : null;
  const data = query.data;

  const historyCount = useMemo(
    () => (data?.series || []).filter((s) => s.kind === "history").length,
    [data]
  );

  return (
    <div className="p-8 space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-dim">Neocortex · Desk</div>
          <h1 className="font-mono text-3xl tracking-[0.06em] mt-1">
            {meta?.label.toUpperCase() ?? topic?.toUpperCase()}
            <span className="text-accent"> /</span>
            <span className="text-ink-muted text-lg ml-2">{SCOPE_LABELS[scope]}</span>
          </h1>
          <div className="text-sm text-ink-muted mt-1">{meta?.blurb}</div>
        </div>
        <div className="flex items-center gap-3">
          <ScopeTabs value={scope} onChange={setScope} />
          <button className="btn" onClick={() => query.refetch()}>
            {query.isFetching ? "Syncing…" : "Sync"}
          </button>
        </div>
      </header>

      {query.isLoading ? (
        <Loading />
      ) : query.error ? (
        <div className="panel panel-pad text-red-400 font-mono text-sm">
          {(query.error as Error).message}
        </div>
      ) : data ? (
        <>
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {data.kpis.map((k) => (
              <KpiTile key={k.key} kpi={k} />
            ))}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 panel panel-pad">
              <div className="flex items-center justify-between">
                <div>
                  <div className="panel-title">Signal volume — weekly</div>
                  <div className="text-[10px] font-mono text-ink-dim mt-1">
                    {historyCount} weeks of history · 12-week forecast (dashed)
                  </div>
                </div>
                <span className="chip">Holt-Winters</span>
              </div>
              <div className="mt-3">
                <ForecastChart series={data.series} />
              </div>
            </div>

            <div className="panel panel-pad">
              <div className="panel-title">Emerging tech radar</div>
              <div className="mt-3">
                <TechRadar items={data.tech} />
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 panel panel-pad">
              <div className="panel-title">Signal feed · importance ranked</div>
              <div className="mt-2">
                <ArticleFeed items={data.articles} />
              </div>
            </div>
            <div className="space-y-4">
              <ExecutiveBrief md={data.brief_md} />
              <div className="panel panel-pad">
                <div className="panel-title">Status</div>
                <div className="mt-2 text-[11px] font-mono text-ink-muted space-y-1">
                  <div>generated · {new Date(data.generated_at).toLocaleString()}</div>
                  <div>topic · {data.topic}</div>
                  <div>scope · {data.scope}</div>
                  <div>articles · {data.articles.length}</div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}

function Loading() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="panel panel-pad h-24 animate-pulse" />
      ))}
    </div>
  );
}
