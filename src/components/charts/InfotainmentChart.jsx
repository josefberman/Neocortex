import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { infotainmentPlatformShare } from '../../data/subsystems.js'

const COLORS = {
  AndroidAuto: 'var(--chart-2)',
  CarPlay:     'var(--chart-1)',
  QNX:         'var(--chart-3)',
  Linux:       'var(--chart-4)',
  Proprietary: 'var(--chart-7)',
}

export function InfotainmentChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={infotainmentPlatformShare} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
        <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
          formatter={v => [`${v}%`]}
        />
        <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
        {Object.entries(COLORS).map(([k, c]) => (
          <Bar key={k} dataKey={k} stackId="a" fill={c} maxBarSize={40} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
