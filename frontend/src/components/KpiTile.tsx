import type { KPI } from "../types";

export default function KpiTile({ kpi }: { kpi: KPI }) {
  const delta = kpi.delta_pct;
  const deltaColor =
    delta == null ? "text-ink-dim" : delta > 0 ? "text-accent" : delta < 0 ? "text-red-400" : "text-ink-dim";
  return (
    <div className="panel panel-pad">
      <div className="panel-title">{kpi.label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="font-mono text-3xl text-ink">
          {Number.isInteger(kpi.value) ? kpi.value : kpi.value.toFixed(2)}
        </div>
        {kpi.unit && <div className="text-ink-dim text-xs">{kpi.unit}</div>}
      </div>
      <div className={`mt-1 text-[11px] font-mono ${deltaColor}`}>
        {delta == null ? "—" : `${delta > 0 ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}% vs prior wk`}
      </div>
    </div>
  );
}
