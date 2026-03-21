import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { avgPriceBySegment } from '../../data/globalSales.js'
import { israelAvgPrice } from '../../data/israel.js'
import { forecastTimeSeries } from '../../services/forecast.js'

export function PricingTrendsChart({ region }) {
  if (region === 'pa') {
    return (
      <div className="error-card" style={{ margin: '16px 0' }}>
        <span className="error-card-icon">ℹ️</span>
        <div>
          <div className="error-card-msg">Pricing data not available for Palestinian Authority</div>
          <div className="error-card-detail">PCBS does not publish B2C vehicle pricing statistics.</div>
        </div>
      </div>
    )
  }

  if (region === 'israel') {
    const withF = forecastTimeSeries(israelAvgPrice, 'avgPriceNIS', 6, 0.05)
    return (
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={withF} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="ilGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="K₪" />
          <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={v => [`₪${v}K` ,'Avg Price']} />
          <ReferenceLine x={2024} stroke="var(--border)" strokeDasharray="4 4" />
          <Area type="monotone" dataKey="avgPriceNIS" name="Avg Price (₪K)" fill="url(#ilGrad)" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  const withF = forecastTimeSeries(avgPriceBySegment, 'Premium', 6, 0.05)
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={withF} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
        <defs>
          {['Entry','Mid','Premium','Luxury'].map((s, i) => (
            <linearGradient key={s} id={`pg${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={`var(--chart-${i+1})`} stopOpacity={0.25} />
              <stop offset="95%" stopColor={`var(--chart-${i+1})`} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="$" tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
        <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={v => v ? [`$${Number(v).toLocaleString()}`, ''] : null} />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        {['Entry','Mid','Premium','Luxury'].map((s, i) => (
          <Area key={s} type="monotone" dataKey={s} name={s} stroke={`var(--chart-${i+1})`} fill={`url(#pg${i})`} strokeWidth={1.5} dot={false} stackId={undefined} />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}
