import { useState } from 'react'
import { useRegion } from '../contexts/RegionContext.jsx'
import { BrandBarChart } from '../components/charts/BrandBarChart.jsx'
import { BrandTrendLines } from '../components/charts/BrandTrendLines.jsx'
import { PricingTrendsChart } from '../components/charts/PricingTrendsChart.jsx'
import { ErrorCard } from '../components/ErrorCard.jsx'
import { brandSales2024, topModelsByBrand, dealershipNetwork, oemRevenue } from '../data/brands.js'
import { israelBrandShare } from '../data/israel.js'
import { paDataAvailability } from '../data/pa.js'

export function Brands() {
  const { region, regionMeta } = useRegion()
  const [selectedBrand, setSelectedBrand] = useState('Toyota')

  const topBrands = brandSales2024.slice(0, 8)

  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">🏷️ Brands & Models</h1>
        <p className="page-desc">Market share, top models, dealership networks, and B2C pricing. Sources: OICA, JATO, OEM annual reports.</p>
      </div>

      <div className="chart-grid">
        {/* Brand market share */}
        <div className="chart-card col-6 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Brand Sales Volume ({regionMeta.label})</div>
              <div className="chart-subtitle">Top 12 brands sorted by volume.</div>
            </div>
            <div className="chart-badge">2024</div>
          </div>
          {region === 'pa' && paDataAvailability.brandShare === false ? (
            <ErrorCard message="Brand-level data not available for PA" detail="PCBS does not publish brand distribution statistics." />
          ) : (
            <BrandBarChart region={region} />
          )}
        </div>

        {/* Brand trends */}
        <div className="chart-card col-6 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Brand Sales Trends (Global)</div>
              <div className="chart-subtitle">Top brands 2015–2024. Source: OICA, MarkLines.</div>
            </div>
            <div className="chart-badge">Time Series</div>
          </div>
          <BrandTrendLines />
        </div>

        {/* Top models explorer */}
        <div className="chart-card col-7 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Top Models by Brand</div>
              <div className="chart-subtitle">Best-selling models (global units, 2023–2024). Source: JATO Dynamics.</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {Object.keys(topModelsByBrand).map(b => (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                style={{
                  padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 550,
                  border: `1px solid ${selectedBrand === b ? 'var(--accent)' : 'var(--border)'}`,
                  background: selectedBrand === b ? 'var(--accent-light)' : 'var(--bg-surface-2)',
                  color: selectedBrand === b ? 'var(--accent)' : 'var(--text-secondary)',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >{b}</button>
            ))}
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead><tr><th>#</th><th>Model</th><th>Est. Global Sales (K)</th><th>Share of Brand</th></tr></thead>
              <tbody>
                {(topModelsByBrand[selectedBrand] || []).map((m, i) => {
                  const brandTotal = brandSales2024.find(b => b.brand === selectedBrand)?.region_global || 1
                  const pct = ((m.sales / brandTotal) * 100).toFixed(1)
                  return (
                    <tr key={m.model}>
                      <td style={{ color: 'var(--text-muted)', fontWeight: 700 }}>{i + 1}</td>
                      <td style={{ fontWeight: 600 }}>{m.model}</td>
                      <td>{m.sales.toLocaleString()}K</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div className="progress-bar-wrap" style={{ width: 80, '--progress-color': 'var(--chart-1)' }}>
                            <div className="progress-bar" style={{ width: `${pct}%` }} />
                          </div>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dealership network */}
        <div className="chart-card col-5 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Dealership Network Size</div>
              <div className="chart-subtitle">Global dealer count by brand. Source: OEM IR 2023.</div>
            </div>
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead><tr><th>Brand</th><th>Global Dealers</th><th>Network</th></tr></thead>
              <tbody>
                {dealershipNetwork.map(d => {
                  const maxD = Math.max(...dealershipNetwork.map(x => x.dealers))
                  return (
                    <tr key={d.brand}>
                      <td style={{ fontWeight: 600 }}>{d.brand}</td>
                      <td>{d.dealers.toLocaleString()}</td>
                      <td>
                        <div className="progress-bar-wrap" style={{ width: 80, '--progress-color': 'var(--chart-3)' }}>
                          <div className="progress-bar" style={{ width: `${(d.dealers / maxD * 100).toFixed(0)}%` }} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing */}
        <div className="chart-card col-12 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">B2C Pricing Trends by Segment ({regionMeta.label})</div>
              <div className="chart-subtitle">Average transaction prices. Source: Cox Automotive / J.D. Power / CBS.</div>
            </div>
            <div className="chart-badge">Time Series + Forecast</div>
          </div>
          <PricingTrendsChart region={region} />
        </div>
      </div>
    </div>
  )
}
