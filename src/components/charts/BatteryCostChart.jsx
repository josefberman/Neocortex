import {
  ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { batteryTrends } from '../../data/subsystems.js'
import { forecastTimeSeries } from '../../services/forecast.js'

const costForecast = forecastTimeSeries(batteryTrends, 'costPerKwh', 6, 0.06)
const densForecast = forecastTimeSeries(batteryTrends, 'densityWhKg', 6, 0.04)

const merged = costForecast.map(cf => {
  const df = densForecast.find(d => d.year === cf.year)
  return { ...cf, densityWhKg: df?.densityWhKg ?? null }
})

export function BatteryCostChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <ComposedChart data={merged} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis yAxisId="cost" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="$/kWh" />
        <YAxis yAxisId="dens" orientation="right" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit=" Wh/kg" />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={(v, n) => v != null ? [Number(v).toFixed(0), n] : ['—', n]}
        />
        <ReferenceLine yAxisId="cost" x={2024} stroke="var(--border)" strokeDasharray="4 4" />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        <Bar  yAxisId="cost" dataKey={d => !d.forecast ? d.costPerKwh : null} name="Cost $/kWh (hist.)" fill="var(--chart-3)" fillOpacity={0.7} radius={[2,2,0,0]} maxBarSize={20} />
        <Line yAxisId="cost" type="monotone" dataKey={d => d.forecast ? d.costPerKwh : null} name="Cost Forecast" stroke="var(--chart-3)" strokeDasharray="5 4" dot={false} strokeWidth={2} />
        <Line yAxisId="dens" type="monotone" dataKey="densityWhKg" name="Density Wh/kg" stroke="var(--chart-2)" strokeWidth={2} dot={false} strokeDasharray={d => d.forecast ? '5 4' : '0'} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
