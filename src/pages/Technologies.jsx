import { SubsystemAdoption } from '../components/charts/SubsystemAdoption.jsx'
import { v2xAdoption, aiIntegration, otaAdoption } from '../data/subsystems.js'
import { forecastTimeSeries } from '../services/forecast.js'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'

// V2X by region chart data
const v2xRegionForecast = forecastTimeSeries(v2xAdoption, 'global', 6, 0.1)
  .map(d => ({
    year: d.year,
    Global: d.global ?? d.global,
    Europe: v2xAdoption.find(x => x.year === d.year)?.europe ?? null,
    China:  v2xAdoption.find(x => x.year === d.year)?.china ?? null,
    NorthAmerica: v2xAdoption.find(x => x.year === d.year)?.northAmerica ?? null,
    forecast: d.forecast,
  }))

export function Technologies() {
  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">🔬 Technologies</h1>
        <p className="page-desc">AI integration, OTA updates, V2X connectivity adoption curves — with forecasts. Sources: McKinsey, 5GAA, SBD Automotive.</p>
      </div>

      <div className="chart-grid">
        {/* Multi-subsystem adoption unified */}
        <div className="chart-card col-12 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Technology Adoption Curves: OTA · AI Assistant · V2X (% of new vehicles)</div>
              <div className="chart-subtitle">Historical + dashed forecast to 2030. Sources: McKinsey, SBD Automotive, 5GAA, Cerence Research.</div>
            </div>
            <div className="chart-badge">Multi-Series Forecast</div>
          </div>
          <SubsystemAdoption />
        </div>

        {/* V2X by region */}
        <div className="chart-card col-7 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">V2X / C-V2X Adoption by Region</div>
              <div className="chart-subtitle">% of new vehicles with C-V2X capability. Source: 5GAA, ABI Research 2024.</div>
            </div>
            <div className="chart-badge">Regional</div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={v2xRegionForecast} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} formatter={(v, n) => v != null ? [`${Number(v).toFixed(1)}%`, n] : ['—', n]} />
              <ReferenceLine x={2024} stroke="var(--border)" strokeDasharray="4 4" />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: 'var(--text-secondary)' }} />
              <Line type="monotone" dataKey="China"  name="China"  stroke="var(--chart-5)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Europe" name="Europe" stroke="var(--chart-1)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Global" name="Global" stroke="var(--chart-4)" strokeWidth={2} dot={false} strokeDasharray="4 2" />
              <Line type="monotone" dataKey="NorthAmerica" name="N. America" stroke="var(--chart-3)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI integration table */}
        <div className="chart-card col-5 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">AI Integration Breakdown</div>
              <div className="chart-subtitle">% of new vehicles with embedded AI. All vs Premium. Source: McKinsey 2024.</div>
            </div>
          </div>
          <div className="data-table-wrap" style={{ marginTop: 8 }}>
            <table className="data-table">
              <thead><tr><th>Year</th><th>All Vehicles</th><th>Premium Segment</th></tr></thead>
              <tbody>
                {aiIntegration.map(d => (
                  <tr key={d.year}>
                    <td style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{d.year}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar-wrap" style={{ width: 60, '--progress-color': 'var(--chart-4)' }}>
                          <div className="progress-bar" style={{ width: `${d.global}%` }} />
                        </div>
                        <span style={{ fontSize: 11 }}>{d.global}%</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar-wrap" style={{ width: 60, '--progress-color': 'var(--chart-2)' }}>
                          <div className="progress-bar" style={{ width: `${d.premium}%` }} />
                        </div>
                        <span style={{ fontSize: 11 }}>{d.premium}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
