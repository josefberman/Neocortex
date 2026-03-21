import { useRegion, REGIONS } from '../../contexts/RegionContext.jsx'
import { useTheme } from '../../contexts/ThemeContext.jsx'

export function TopBar({ activePage, onNavigate }) {
  const { region, setRegion } = useRegion()
  const { theme, toggle } = useTheme()

  const pageLabels = {
    overview:    'Overview',
    brands:      'Brands & Models',
    business:    'Business & OEMs',
    subsystems:  'Subsystems',
    technologies:'Technologies',
    'pm-summary':'PM Summary',
    'ba-summary':'BA Summary',
  }

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
          {pageLabels[activePage] || 'Dashboard'}
        </span>
        <span style={{ color: 'var(--border)', fontSize: 14 }}>|</span>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
      </div>

      <div className="region-toggle" style={{ marginLeft: 'auto' }}>
        {Object.values(REGIONS).map(r => (
          <button
            key={r.key}
            className={`region-btn${region === r.key ? ' active' : ''}`}
            onClick={() => setRegion(r.key)}
          >
            <span className="region-flag">{r.flag}</span>
            <span>{r.label === 'Palestinian Authority' ? 'PA' : r.label}</span>
          </button>
        ))}
      </div>

      <button className="theme-toggle" onClick={toggle} title="Toggle theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  )
}
