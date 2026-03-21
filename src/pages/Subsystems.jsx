import { ADASForecast } from '../components/charts/ADASForecast.jsx'
import { InfotainmentChart } from '../components/charts/InfotainmentChart.jsx'
import { BatteryCostChart } from '../components/charts/BatteryCostChart.jsx'
import { subsystemCards } from '../data/subsystems.js'

export function Subsystems() {
  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">⚙️ Automotive Subsystems</h1>
        <p className="page-desc">Deep dive into ADAS, infotainment, battery technology, and more. Primary focus area.</p>
      </div>

      {/* Subsystem overview cards */}
      <div className="subsystem-cards mb-6 fade-in-up">
        {subsystemCards.map((c, i) => (
          <div key={c.id} className="subsystem-card delay-{i}">
            <div className="subsystem-card-icon">{c.icon}</div>
            <div className="subsystem-card-title">{c.title}</div>
            <div className="subsystem-card-desc">{c.desc}</div>
            <div className="subsystem-card-stat">
              <span>{c.stat1Label}: <strong style={{ color: c.color }}>{c.stat1Value}</strong></span>
              <span>{c.stat2Label}: <strong>{c.stat2Value}</strong></span>
            </div>
          </div>
        ))}
      </div>

      <div className="chart-grid">
        {/* ADAS hero chart */}
        <div className="chart-card col-8 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">ADAS Level Penetration & Forecast (2018–2035)</div>
              <div className="chart-subtitle">SAE Levels 0–5 in new global vehicle sales. Source: IHS Markit, NHTSA, Strategy Analytics.</div>
            </div>
            <div className="chart-badge">Hero Chart</div>
          </div>
          <ADASForecast />
        </div>

        {/* Battery cost */}
        <div className="chart-card col-4 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Battery: Cost & Density</div>
              <div className="chart-subtitle">BNEF. $/kWh left axis, Wh/kg right.</div>
            </div>
            <div className="chart-badge">Contextual</div>
          </div>
          <BatteryCostChart />
        </div>

        {/* Infotainment */}
        <div className="chart-card col-6 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Infotainment OS Platform Share</div>
              <div className="chart-subtitle">% of new vehicles globally. Source: Counterpoint Research 2024.</div>
            </div>
            <div className="chart-badge">Market Share</div>
          </div>
          <InfotainmentChart />
        </div>

        {/* Key trends table */}
        <div className="chart-card col-6 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Subsystem Milestones</div>
              <div className="chart-subtitle">Key technology thresholds and adoption dates.</div>
            </div>
          </div>
          <div className="data-table-wrap" style={{ marginTop: 8 }}>
            <table className="data-table">
              <thead><tr><th>Milestone</th><th>Year</th><th>Notes</th></tr></thead>
              <tbody>
                {[
                  ['L2 ADAS &gt;50% penetration', '2021', 'Global new vehicle sales'],
                  ['Android Auto &gt;50% infotainment', '2024', 'Displacing QNX'],
                  ['OTA updates mainstream', '2023', '56% of new vehicles'],
                  ['Battery cost &lt; $150/kWh', '2021', 'BNEF milestone'],
                  ['AI assistant &gt;50% embedded', '2024', 'All segments incl. mass market'],
                  ['V2X China 36% penetration', '2024', 'Leading global adoption'],
                  ['L3 conditional automation', '2023', 'Mercedes EV Class, Honda Legend'],
                  ['Battery cost $115/kWh', '2024', 'Latest BNEF estimate'],
                ].map(([ms, y, note]) => (
                  <tr key={ms}>
                    <td style={{ fontWeight: 550 }} dangerouslySetInnerHTML={{ __html: ms }} />
                    <td style={{ color: 'var(--accent)', fontWeight: 700 }}>{y}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 11 }}>{note}</td>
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
