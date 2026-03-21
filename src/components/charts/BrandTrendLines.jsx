import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer
} from 'recharts'
import { brandTrends } from '../../data/brands.js'

const BRANDS = ['Toyota', 'Volkswagen', 'Hyundai', 'Tesla', 'BYD', 'Kia', 'BMW']
const COLORS  = [
  'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)',
  'var(--chart-6)', 'var(--chart-5)', 'var(--chart-4)', 'var(--chart-7)',
]

export function BrandTrendLines() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={brandTrends} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="K" />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={(v, n) => [`${Number(v).toLocaleString()} K`, n]}
        />
        <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        {BRANDS.map((b, i) => (
          <Line key={b} type="monotone" dataKey={b} stroke={COLORS[i]}
            strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
