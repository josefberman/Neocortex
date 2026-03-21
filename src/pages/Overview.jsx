import { useRegion } from '../contexts/RegionContext.jsx'
import { KPICard } from '../components/kpi/KPICard.jsx'
import { SalesTimeSeries } from '../components/charts/SalesTimeSeries.jsx'
import { PowertrainDonut } from '../components/charts/PowertrainDonut.jsx'
import { israelKPIs } from '../data/israel.js'
import { paKPIs } from '../data/pa.js'
import { globalSalesHistory, evShareHistory } from '../data/globalSales.js'

const globalKPIs = {
  totalSales: '89.4M',
  topBrand: 'Toyota',
  evShare: '20.3%',
  yoyGrowth: '-4.4%',
  avgPrice: '$38.5K',
}

function getKPIs(region) {
  if (region === 'israel') return israelKPIs
  if (region === 'pa') return paKPIs
  return globalKPIs
}

export function Overview() {
  const { region, regionMeta } = useRegion()
  const kpis = getKPIs(region)

  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">{regionMeta.flag} {regionMeta.label} — Automotive Market Overview</h1>
        <p className="page-desc">
          Aggregate sales, powertrain mix, and pricing snapshot. Data sources: OICA, IEA, CBS, PCBS.
        </p>
      </div>

      <div className="kpi-grid">
        <div className="fade-in-up delay-1"><KPICard label="Total Sales (2024)" value={kpis.totalSales || 'N/A'} delta={kpis.yoyGrowth} deltaType={kpis.yoyGrowth?.startsWith('-') ? 'down' : 'up'} icon="🚗" colorVar="var(--chart-1)" /></div>
        <div className="fade-in-up delay-2"><KPICard label="#1 Brand" value={kpis.topBrand || 'N/A'} icon="🏆" colorVar="var(--chart-3)" /></div>
        <div className="fade-in-up delay-3"><KPICard label="EV Share" value={kpis.evShare || 'N/A'} delta={region === 'global' ? '+2.3pp YoY' : undefined} deltaType="up" icon="⚡" colorVar="var(--chart-2)" /></div>
        <div className="fade-in-up delay-4"><KPICard label="Avg. Selling Price" value={kpis.avgPrice || 'N/A'} icon="💰" colorVar="var(--chart-4)" /></div>
      </div>

      {kpis.note && (
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, padding: '6px 10px', background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid var(--border)' }}>
          ℹ️ {kpis.note}
        </div>
      )}

      <div className="chart-grid">
        <div className="chart-card col-8 fade-in-up">
          <div className="chart-header">
            <div>
              <div className="chart-title">Vehicle Sales — Historical & Forecast</div>
              <div className="chart-subtitle">Dashed line = AI linear regression forecast to 2030. Source: OICA, CBS, PCBS.</div>
            </div>
            <div className="chart-badge">Time Series</div>
          </div>
          <SalesTimeSeries region={region} />
        </div>

        <div className="chart-card col-4 fade-in-up delay-1">
          <div className="chart-header">
            <div>
              <div className="chart-title">Powertrain Mix (2024)</div>
              <div className="chart-subtitle">Global distribution. Source: IEA, BNEF.</div>
            </div>
            <div className="chart-badge">Context</div>
          </div>
          {region === 'pa' ? (
            <div className="error-card" style={{ marginTop: 12 }}>
              <span className="error-card-icon">ℹ️</span>
              <div>
                <div className="error-card-msg">Powertrain breakdown not available for PA</div>
                <div className="error-card-detail">PCBS does not publish powertrain distribution data.</div>
              </div>
            </div>
          ) : (
            <PowertrainDonut year={2024} />
          )}
        </div>
      </div>
    </div>
  )
}
