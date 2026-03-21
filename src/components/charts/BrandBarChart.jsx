import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'
import { brandSales2024 } from '../../data/brands.js'

const CHART_COLORS = [
  'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)',
  'var(--chart-5)', 'var(--chart-6)', 'var(--chart-7)', 'var(--chart-8)',
  'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)',
  'var(--chart-5)', 'var(--chart-6)', 'var(--chart-7)',
]

export function BrandBarChart({ region = 'global' }) {
  const fieldMap = { global: 'region_global', israel: 'region_israel', pa: 'region_pa' }
  const field = fieldMap[region]
  const unitLabel = region === 'global' ? 'K units (÷ 1000 = M)' : 'K units'

  const sorted = [...brandSales2024]
    .filter(d => d[field] > 0)
    .sort((a, b) => b[field] - a[field])
    .slice(0, 12)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={sorted} layout="vertical" margin={{ top: 0, right: 50, left: 10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-subtle)" />
        <XAxis type="number" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} tickLine={false} />
        <YAxis type="category" dataKey="brand" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} width={90} tickLine={false} axisLine={false} />
        <Tooltip
          formatter={v => [`${Number(v).toLocaleString()} K`, 'Sales']}
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
        />
        <Bar dataKey={field} radius={[0, 4, 4, 0]} maxBarSize={18}>
          {sorted.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
          <LabelList dataKey={field} position="right" style={{ fill: 'var(--text-muted)', fontSize: 10 }} formatter={v => v?.toFixed ? v.toFixed(0) : v} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
