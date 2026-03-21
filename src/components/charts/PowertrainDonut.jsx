import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { powertrainDistribution } from '../../data/globalSales.js'

const COLORS = ['var(--chart-5)', 'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-6)']
const KEYS   = ['ICE', 'BEV', 'PHEV', 'HEV', 'FCEV']

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, name }) => {
  if (value < 2) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * (Math.PI / 180))
  const y = cy + r * Math.sin(-midAngle * (Math.PI / 180))
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {value.toFixed(0)}%
    </text>
  )
}

export function PowertrainDonut({ year = 2024 }) {
  const row = powertrainDistribution.find(d => d.year === year) || powertrainDistribution[powertrainDistribution.length - 1]
  const data = KEYS.map(k => ({ name: k, value: row[k] })).filter(d => d.value > 0)

  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          cx="50%" cy="50%"
          innerRadius={60} outerRadius={95}
          paddingAngle={2}
          dataKey="value"
          labelLine={false}
          label={renderLabel}
        >
          {data.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Pie>
        <Tooltip
          formatter={(v, n) => [`${v.toFixed(1)}%`, n]}
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
        />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)' }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
