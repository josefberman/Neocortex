import { useRegion } from '../contexts/RegionContext.jsx'
import { OEMRevenue } from '../components/charts/OEMRevenue.jsx'
import { SalesTimeSeries } from '../components/charts/SalesTimeSeries.jsx'
import { oemRevenue, brandSales2024 } from '../data/brands.js'
import { productionByRegion } from '../data/globalSales.js'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

export function Business() {
  const { region, regionMeta } = useRegion()

  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">💼 Business & OEMs</h1>
        <p className="page-desc">Revenue trends, production distribution, and OEM financial comparison. Sources: OEM annual reports, OICA.</p>
      </div>

      <div className="chart-grid">
        {/* OEM Revenue */}
        <div className="chart-card col-8 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">OEM Revenue Comparison (Top 10)</div>
              <div className="chart-subtitle">USD billions. Source: OEM annual reports 2022–2024.</div>
            </div>
            <div className="chart-badge">Grouped</div>
          </div>
          <OEMRevenue />
        </div>

        {/* OEM summary table */}
        <div className="chart-card col-4 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Revenue YoY Δ</div>
              <div className="chart-subtitle">2024 vs 2023</div>
            </div>
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead><tr><th>OEM</th><th>2024 $B</th><th>YoY</th></tr></thead>
              <tbody>
                {oemRevenue.map(o => {
                  const delta = ((o.rev2024 - o.rev2023) / o.rev2023 * 100).toFixed(1)
                  const up = delta >= 0
                  return (
                    <tr key={o.oem}>
                      <td style={{ fontWeight: 600 }}>{o.oem}</td>
                      <td>${o.rev2024}B</td>
                      <td style={{ color: up ? 'var(--green)' : 'var(--red)', fontWeight: 600, fontSize: 12 }}>
                        {up ? '▲' : '▼'} {Math.abs(delta)}%
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Production by region */}
        <div className="chart-card col-12 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Global Production Volume by Region (Millions of units)</div>
              <div className="chart-subtitle">Stacked by region 2015–2024. Source: OICA Production Statistics.</div>
            </div>
            <div className="chart-badge">Stacked Time Series</div>
          </div>
          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={productionByRegion} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="M" />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={v => [`${v}M`]} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
              {['China', 'Europe', 'NorthAmerica', 'Japan', 'Other'].map((r, i) => (
                <Bar key={r} dataKey={r} name={r.replace('NorthAmerica', 'N. America')} stackId="a" fill={`var(--chart-${i+1})`} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* EV vs ICE revenue trend note */}
        <div className="chart-card col-12 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Sales Volume — {regionMeta.label} Region</div>
              <div className="chart-subtitle">Historical + forecast to 2030.</div>
            </div>
            <div className="chart-badge">Forecast</div>
          </div>
          <SalesTimeSeries region={region} />
        </div>
      </div>
    </div>
  )
}
