import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { adasPenetration } from '../../data/subsystems.js'
import { forecastTimeSeries } from '../../services/forecast.js'

const COLORS = {
  L0: 'var(--chart-5)',
  L1: 'var(--chart-3)',
  L2: 'var(--chart-1)',
  L3: 'var(--chart-2)',
}

// Extend L3 with forecast
const l3Data = adasPenetration.map(d => ({ year: d.year, L3: d.L3 }))
const l3Forecast = forecastTimeSeries(l3Data, 'L3', 11, 0.12)

// Merge forecast back
const mergedData = l3Forecast.map(fd => {
  const hist = adasPenetration.find(d => d.year === fd.year)
  return hist ? { ...hist, L3Forecast: null } : { year: fd.year, L0: 0, L1: 0, L2: 0, L3: null, L3Forecast: fd.L3, L4Forecast: Math.max(0, fd.L3 * 0.08), forecast: true }
})

export function ADASForecast() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={mergedData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="l3grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={(v, n) => v != null ? [`${Number(v).toFixed(1)}%`, n] : ['—', n]}
        />
        <ReferenceLine x={2024} stroke="var(--border)" strokeDasharray="4 4" />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        {['L0','L1','L2','L3'].map(k => (
          <Area key={k} type="monotone" dataKey={k} name={`Level ${k.slice(1)}`} stackId="1"
            fill={COLORS[k]} stroke={COLORS[k]} fillOpacity={0.7} dot={false} />
        ))}
        <Area type="monotone" dataKey="L3Forecast" name="L3 Forecast" fill="url(#l3grad)" stroke="var(--chart-2)" strokeDasharray="5 4" dot={false} />
        <Line type="monotone" dataKey="L4Forecast" name="L4 Est." stroke="var(--chart-4)" strokeDasharray="3 3" dot={false} strokeWidth={1.5} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
