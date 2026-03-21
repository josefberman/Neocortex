import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { oemRevenue } from '../../data/brands.js'

export function OEMRevenue() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={oemRevenue} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="oem" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="B" />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={v => [`$${v}B`]}
        />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        <Bar dataKey="rev2022" name="2022" fill="var(--chart-4)" radius={[2,2,0,0]} maxBarSize={16} />
        <Bar dataKey="rev2023" name="2023" fill="var(--chart-1)" radius={[2,2,0,0]} maxBarSize={16} />
        <Bar dataKey="rev2024" name="2024" fill="var(--chart-2)" radius={[2,2,0,0]} maxBarSize={16} />
      </BarChart>
    </ResponsiveContainer>
  )
}
