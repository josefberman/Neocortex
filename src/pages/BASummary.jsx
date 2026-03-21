import { useRegion } from '../contexts/RegionContext.jsx'
import { LLMSummary } from '../components/LLMSummary.jsx'
import { oemRevenue, brandSales2024, brandTrends } from '../data/brands.js'
import { adasPenetration, v2xAdoption, otaAdoption, aiIntegration, batteryTrends } from '../data/subsystems.js'

function buildBAContext(region) {
  const topOEMs = oemRevenue.slice(0, 5).map(o => `${o.oem}: $${o.rev2024}B (2024)`).join(', ')
  const topBrands = brandSales2024.sort((a,b) => b.region_global - a.region_global).slice(0, 5)
    .map(b => `${b.brand} (${b.region_global.toLocaleString()}K global, ${b.evModels} EV models)`).join('; ')
  const latestADAS = adasPenetration[adasPenetration.length - 1]
  const latestBattery = batteryTrends[batteryTrends.length - 1]
  const latestV2X = v2xAdoption[v2xAdoption.length - 1]
  const latestAI = aiIntegration[aiIntegration.length - 1]

  return `Automotive market business intelligence — Region: ${region}.
OEM Revenue (2024): ${topOEMs}.
Top brands by global volume: ${topBrands}.
Technology penetration (2024): ADAS L0=${latestADAS.L0}%, L1=${latestADAS.L1}%, L2=${latestADAS.L2}%, L3=${latestADAS.L3}%.
Battery: $${latestBattery.costPerKwh}/kWh, ${latestBattery.densityWhKg} Wh/kg.
V2X: Global ${latestV2X.global}%, China ${latestV2X.china}%, Europe ${latestV2X.europe}%.
AI integration: All vehicles ${latestAI.global}%, Premium ${latestAI.premium}%.
OTA-capable: ${otaAdoption[otaAdoption.length-1].global}% of new deliveries.
Android Automotive OS market leader at 52%.
Brand trends: BYD grew from 340K (2015) to 4,270K (2024); Tesla from 51K to 1,790K. Traditional OEMs (VW, GM) under pressure.`
}

export function BASummary() {
  const { region, regionMeta } = useRegion()
  const ctx = buildBAContext(regionMeta.label)

  return (
    <div>
      <div className="page-header fade-in-up">
        <h1 className="page-title">📈 Business Analyst Summary</h1>
        <p className="page-desc">AI-generated in-depth analysis for {regionMeta.label} market. Powered by GitHub Models (gpt-4o-mini). Requires VITE_GITHUB_TOKEN.</p>
      </div>

      <div className="fade-in-up">
        <LLMSummary role="ba" region={regionMeta.label} contextData={ctx} />
      </div>

      <div style={{ marginTop: 24, padding: '14px 18px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-2)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
        <strong style={{ color: 'var(--text-secondary)' }}>Context fed to LLM:</strong>
        <p style={{ marginTop: 6, lineHeight: 1.7, fontFamily: 'var(--font-mono)', fontSize: 11 }}>{ctx}</p>
      </div>
    </div>
  )
}
