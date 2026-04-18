import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";
import { TOPIC_META } from "../types";

export default function Admin() {
  const qc = useQueryClient();
  const metrics = useQuery({ queryKey: ["adminMetrics"], queryFn: api.admin.metrics, refetchInterval: 60_000 });
  const users = useQuery({ queryKey: ["adminUsers"], queryFn: api.admin.users });
  const sources = useQuery({ queryKey: ["adminSources"], queryFn: api.admin.sources });
  const audit = useQuery({ queryKey: ["adminAudit"], queryFn: api.admin.audit, refetchInterval: 60_000 });

  const refresh = useMutation({
    mutationFn: api.admin.refresh,
    onSuccess: () => qc.invalidateQueries(),
  });

  const toggleSource = useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) =>
      api.admin.toggleSource(id, enabled),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adminSources"] }),
  });

  return (
    <div className="p-8 space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-ink-dim">Neocortex · Admin</div>
          <h1 className="font-mono text-3xl tracking-[0.06em] mt-1">CONTROL ROOM</h1>
          <div className="text-sm text-ink-muted mt-1">
            Manage operators, sources and orchestration cycles.
          </div>
        </div>
        <button
          className="btn-accent"
          disabled={refresh.isPending}
          onClick={() => refresh.mutate()}
        >
          {refresh.isPending ? "Queued…" : "Trigger full cycle"}
        </button>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Metric label="Articles" value={metrics.data?.articles_total ?? 0} />
        <Metric label="Articles · 24h" value={metrics.data?.articles_24h ?? 0} accent />
        <Metric label="Briefs" value={metrics.data?.briefs_total ?? 0} />
        <Metric label="Metric points" value={metrics.data?.metric_points ?? 0} />
      </section>

      <section className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {metrics.data &&
          Object.entries(metrics.data.by_topic || {}).map(([t, v]: any) => (
            <div key={t} className="panel panel-pad">
              <div className="panel-title">{TOPIC_META[t as keyof typeof TOPIC_META]?.label ?? t}</div>
              <div className="mt-1 font-mono text-xl">{v.articles}</div>
              <div className="text-[11px] font-mono text-accent">{v.last_24h} last 24h</div>
            </div>
          ))}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="panel panel-pad">
          <div className="flex items-center justify-between">
            <div className="panel-title">Operators</div>
          </div>
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.2em] text-ink-dim border-b hairline">
                <th className="text-left font-normal py-2">User</th>
                <th className="text-left font-normal">Role</th>
                <th className="text-left font-normal">Topic</th>
                <th className="text-left font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {(users.data || []).map((u: any) => (
                <tr key={u.id} className="border-b hairline">
                  <td className="py-2 font-mono text-accent">{u.username}</td>
                  <td className="text-ink-muted">{u.role}</td>
                  <td className="text-ink-muted">{u.topic ?? "—"}</td>
                  <td className={u.disabled ? "text-red-400" : "text-ink"}>
                    {u.disabled ? "disabled" : "active"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel panel-pad">
          <div className="panel-title">Audit log</div>
          <div className="mt-3 max-h-80 overflow-auto divide-y divide-white/5 text-xs font-mono">
            {(audit.data || []).map((e: any) => (
              <div key={e.id} className="py-2 flex items-center gap-3">
                <span className="text-ink-dim">{new Date(e.ts).toLocaleString()}</span>
                <span className="text-accent">{e.actor ?? "system"}</span>
                <span className="text-ink-muted">{e.action}</span>
              </div>
            ))}
            {!audit.data?.length && <div className="text-ink-dim py-4">No events yet.</div>}
          </div>
        </div>
      </section>

      <section className="panel panel-pad">
        <div className="panel-title">Sources</div>
        <div className="mt-3 grid grid-cols-1 lg:grid-cols-2 gap-2">
          {(sources.data || []).map((s: any) => (
            <div
              key={s.id}
              className="flex items-center gap-3 text-sm border hairline rounded p-2"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  s.last_error ? "bg-red-400" : s.last_ok_at ? "bg-accent" : "bg-ink-dim"
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="font-mono text-ink truncate">{s.name}</div>
                <div className="text-[10px] uppercase tracking-wider text-ink-dim">
                  {s.topic} · {s.scope} · {s.kind}
                </div>
                {s.last_error && (
                  <div className="text-[10px] text-red-400 truncate" title={s.last_error}>
                    {s.last_error}
                  </div>
                )}
              </div>
              <button
                className="btn"
                onClick={() => toggleSource.mutate({ id: s.id, enabled: !s.enabled })}
              >
                {s.enabled ? "Disable" : "Enable"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`panel panel-pad ${accent ? "glow-border" : ""}`}>
      <div className="panel-title">{label}</div>
      <div className="mt-2 font-mono text-3xl text-ink">{value.toLocaleString()}</div>
    </div>
  );
}
