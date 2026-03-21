import {
  ComposedChart, Line, Area, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine, Dot
} from 'recharts'
import { forecastTimeSeries } from '../../services/forecast.js'
import { globalSalesHistory } from '../../data/globalSales.js'
import { israelSalesHistory } from '../../data/israel.js'
import { paSalesHistory } from '../../data/pa.js'

const DATA_MAP = {
  global: globalSalesHistory.map(d => ({ ...d, label: d.year })),
  israel: israelSalesHistory.map(d => ({ ...d, label: d.year })),
  pa:     paSalesHistory.filter(d => d.totalRegistered !== null).map(d => ({
    year: d.year, sales: d.totalRegistered / 1000, label: d.year
  })),
}

const UNIT_MAP = { global: 'M units', israel: 'K units', pa: 'K units' }
const SCALE_MAP = { global: 1, israel: 1, pa: 1 }

const CustomTooltip = ({ active, payload, label, region }) => {
  if (!active || !payload?.length) return null
  const isForecast = payload[0]?.payload?.forecast
  return (
    <div style={{
      background: 'var(--bg-surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px',
      boxShadow: 'var(--shadow-md)', fontSize: 12,
    }}>
      <div style={{ fontWeight: 650, marginBottom: 6, color: 'var(--text-primary)' }}>
        {label} {isForecast && <span style={{ color: 'var(--amber)', fontSize: 10 }}>FORECAST</span>}
      </div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 6, alignItems: 'center' }}>
          <span>●</span>
          <span>{p.name}: <strong>{typeof p.value === 'number' ? p.value.toFixed(1) : p.value} {UNIT_MAP[region]}</strong></span>
        </div>
      ))}
    </div>
  )
}

export function SalesTimeSeries({ region }) {
  const rawData = DATA_MAP[region] || DATA_MAP.global
  const valueKey = 'sales'
  const withForecast = forecastTimeSeries(rawData.filter(d => d[valueKey] != null), valueKey, 6)
  const lastHistoricalYear = rawData[rawData.length - 1]?.year

  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={withForecast} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.18} />
            <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip region={region} />} />
        <ReferenceLine x={lastHistoricalYear} stroke="var(--border)" strokeDasharray="4 4" label={{ value: 'Forecast →', fill: 'var(--text-muted)', fontSize: 10 }} />
        <Area type="monotone" dataKey={d => !d.forecast ? d[valueKey] : null} name="Sales" fill="url(#salesGrad)" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
        <Area type="monotone" dataKey={d => d.forecast ? d.forecastHigh : null} name="" fill="url(#forecastGrad)" stroke="none" dot={false} legendType="none" />
        <Line type="monotone" dataKey={d => d.forecast ? d[valueKey] : null} name="Forecast" stroke="var(--chart-3)" strokeWidth={2} strokeDasharray="5 4" dot={false} />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
