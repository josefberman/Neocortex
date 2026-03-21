import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { v2xAdoption, otaAdoption, aiIntegration } from '../../data/subsystems.js'
import { forecastTimeSeries } from '../../services/forecast.js'

// Merge into unified dataset and forecast OTA + AI global
const mergedRaw = v2xAdoption.map(v => {
  const ota = otaAdoption.find(o => o.year === v.year)
  const ai  = aiIntegration.find(a => a.year === v.year)
  return { year: v.year, V2X: v.global, OTA: ota?.global, AI: ai?.global }
})

const withForecastV2X = forecastTimeSeries(mergedRaw.map(d => ({ year: d.year, V2X: d.V2X })), 'V2X', 6, 0.1)
const withForecastOTA = forecastTimeSeries(mergedRaw.map(d => ({ year: d.year, V2X: d.OTA ?? d.V2X })), 'V2X', 6, 0.08)
const withForecastAI  = forecastTimeSeries(mergedRaw.map(d => ({ year: d.year, V2X: d.AI  ?? d.V2X })), 'V2X', 6, 0.08)

const maxYear = Math.max(...withForecastV2X.map(d => d.year))
const combined = []
for (let y = mergedRaw[0].year; y <= maxYear; y++) {
  const base = mergedRaw.find(d => d.year === y)
  const fV2X = withForecastV2X.find(d => d.year === y)
  const fOTA = withForecastOTA.find(d => d.year === y)
  const fAI  = withForecastAI.find(d => d.year === y)
  combined.push({
    year: y,
    V2X:        base?.V2X  ?? (fV2X?.forecast ? fV2X.V2X : null),
    OTA:        base?.OTA  ?? (fOTA?.forecast ? fOTA.V2X : null),
    AI:         base?.AI   ?? (fAI?.forecast  ? fAI.V2X  : null),
    V2X_fc:     fV2X?.forecast ? fV2X.V2X : null,
    OTA_fc:     fOTA?.forecast ? fOTA.V2X : null,
    AI_fc:      fAI?.forecast  ? fAI.V2X  : null,
    forecast:   fV2X?.forecast ?? false,
  })
}

export function SubsystemAdoption() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={combined} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={(v, n) => v != null ? [`${Number(v).toFixed(1)}%`, n] : ['—', n]}
        />
        <ReferenceLine x={2024} stroke="var(--border)" strokeDasharray="4 4" label={{ value: 'Forecast →', fill: 'var(--text-muted)', fontSize: 10 }} />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        <Line type="monotone" dataKey="OTA"    name="OTA Updates"  stroke="var(--chart-2)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="AI"     name="AI Assistant" stroke="var(--chart-4)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="V2X"    name="V2X Connect." stroke="var(--chart-6)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="OTA_fc" name=""             stroke="var(--chart-2)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} legendType="none" />
        <Line type="monotone" dataKey="AI_fc"  name=""             stroke="var(--chart-4)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} legendType="none" />
        <Line type="monotone" dataKey="V2X_fc" name=""             stroke="var(--chart-6)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} legendType="none" />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
