import { useRegion } from '../contexts/RegionContext.jsx'
import { LLMSummary } from '../components/LLMSummary.jsx'
import { brandSales2024 } from '../data/brands.js'
import { globalSalesHistory, evShareHistory } from '../data/globalSales.js'
import { israelKPIs } from '../data/israel.js'
import { paKPIs } from '../data/pa.js'

function buildContext(region) {
  if (region === 'global') {
    const latest = globalSalesHistory[globalSalesHistory.length - 1]
    const evLatest = evShareHistory[evShareHistory.length - 1]
    const top3 = brandSales2024.sort((a,b) => b.region_global - a.region_global).slice(0,3).map(b => `${b.brand} (${b.region_global.toLocaleString()}K)`).join(', ')
    return `Global automotive market 2024: Total new vehicle sales ${latest.sales}M units. EV share ${evLatest.evShare}% of new sales. Top 3 brands by volume: ${top3}. Key trends: ADAS L2+ penetration 72%, OTA-capable vehicles 67%, AI assistant integration 52%, V2X global adoption 16% (China leads at 36%). Battery cost $115/kWh. Android Automotive OS leads infotainment at 52% share.`
  }
  if (region === 'israel') {
    return `Israel automotive market 2024: ${israelKPIs.totalSales} new vehicle registrations, YoY growth ${israelKPIs.yoyGrowth}. Top brand: ${israelKPIs.topBrand}. EV share: ${israelKPIs.evShare}. Average price: ${israelKPIs.avgPrice}. Kia leads at 16.5% share, followed by Hyundai 13.8%, Toyota 12.1%. EV adoption accelerating: 18% of new registrations in 2024, up from 1.2% in 2019. Hybrid share 25.5%.`
  }
  return `Palestinian Authority automotive market: PCBS data is limited. Latest registered vehicle count: ${paKPIs.totalRegistered}. YoY growth: ${paKPIs.yoyGrowth}. Brand-level breakdown, EV share, and pricing data are not published by PCBS. Fleet dominated by private cars (60%). Significant data gaps exist.`
}

export function PMSummary() {
  const { region, regionMeta } = useRegion()
  const ctx = buildContext(region)

  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">📊 Product Manager Summary</h1>
        <p className="page-desc">AI-generated executive summary for {regionMeta.label} market. Powered by GitHub Models (gpt-4o-mini). Requires VITE_GITHUB_TOKEN.</p>
      </div>

      <div className="fade-in-up">
        <LLMSummary role="pm" region={regionMeta.label} contextData={ctx} />
      </div>

      <div style={{ marginTop: 24, padding: '14px 18px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-2)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
        <strong style={{ color: 'var(--text-secondary)' }}>Context fed to LLM:</strong>
        <p style={{ marginTop: 6, lineHeight: 1.7 }}>{ctx}</p>
      </div>
    </div>
  )
}
