import {
  Area,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SeriesPoint } from "../types";

interface Props {
  series: SeriesPoint[];
}

export default function ForecastChart({ series }: Props) {
  if (!series.length) {
    return <EmptyChart label="No signal yet — awaiting ingest" />;
  }

  const data = series.map((p) => ({
    ts: p.ts,
    label: new Date(p.ts).toLocaleDateString(undefined, { month: "short", day: "2-digit" }),
    history: p.kind === "history" ? p.value : null,
    forecast: p.kind === "forecast" ? p.value : null,
    lo: p.kind === "forecast" ? p.lo ?? null : null,
    hi: p.kind === "forecast" ? p.hi ?? null : null,
    bandBase: p.kind === "forecast" ? p.lo ?? null : null,
    bandSpan:
      p.kind === "forecast" && p.hi != null && p.lo != null ? Math.max(0, p.hi - p.lo) : null,
  }));

  const firstForecast = data.find((d) => d.forecast != null)?.label;

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ left: 4, right: 12, top: 8, bottom: 4 }}>
          <defs>
            <linearGradient id="histFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            stroke="#64748B"
            tick={{ fontSize: 10, fontFamily: "JetBrains Mono" }}
            tickLine={false}
            axisLine={{ stroke: "#1A2234" }}
            minTickGap={24}
          />
          <YAxis
            stroke="#64748B"
            tick={{ fontSize: 10, fontFamily: "JetBrains Mono" }}
            tickLine={false}
            axisLine={{ stroke: "#1A2234" }}
            width={30}
          />
          <Tooltip
            contentStyle={{
              background: "#0B0F17",
              border: "1px solid #1A2234",
              borderRadius: 6,
              fontFamily: "JetBrains Mono",
              fontSize: 11,
            }}
            labelStyle={{ color: "#94A3B8" }}
          />
          <Area dataKey="bandBase" stackId="band" stroke="none" fill="transparent" isAnimationActive={false} />
          <Area
            dataKey="bandSpan"
            stackId="band"
            stroke="none"
            fill="#22D3EE"
            fillOpacity={0.08}
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="history"
            stroke="#22D3EE"
            strokeWidth={1.5}
            fill="url(#histFill)"
            dot={false}
            isAnimationActive={false}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="forecast"
            stroke="#67E8F9"
            strokeDasharray="4 3"
            strokeWidth={1.5}
            dot={false}
            isAnimationActive={false}
            connectNulls
          />
          {firstForecast && (
            <ReferenceLine x={firstForecast} stroke="#243049" strokeDasharray="2 4" />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function EmptyChart({ label }: { label: string }) {
  return (
    <div className="h-64 grid place-items-center text-ink-dim text-[11px] font-mono uppercase tracking-[0.2em]">
      {label}
    </div>
  );
}
