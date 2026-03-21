import { useRegion, REGIONS } from '../../contexts/RegionContext.jsx'
import { useTheme } from '../../contexts/ThemeContext.jsx'

const NAV_ITEMS = [
  { id: 'overview',    label: 'Overview',          icon: '🏠', section: 'DASHBOARD' },
  { id: 'brands',      label: 'Brands & Models',   icon: '🏷️', section: null },
  { id: 'business',    label: 'Business & OEMs',   icon: '💼', section: null },
  { id: 'subsystems',  label: 'Subsystems',        icon: '⚙️', section: null },
  { id: 'technologies',label: 'Technologies',      icon: '🔬', section: null },
  { id: 'pm-summary',  label: 'PM Summary',        icon: '📊', section: 'AI INSIGHTS' },
  { id: 'ba-summary',  label: 'BA Summary',        icon: '📈', section: null },
]

export function Sidebar({ activePage, onNavigate }) {
  const { region, setRegion, regionMeta } = useRegion()
  const { theme, toggle } = useTheme()

  let lastSection = null

  return (
    <nav className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-logo">
          <div className="sidebar-brand-icon">🚗</div>
          <div>
            <div className="sidebar-brand-name">Neocortex</div>
            <div className="sidebar-brand-sub">Auto Intelligence</div>
          </div>
        </div>
      </div>

      {/* Region picker in sidebar */}
      <div style={{ padding: '12px 14px 0', borderBottom: '1px solid hsla(215,20%,60%,0.08)', paddingBottom: 12 }}>
        <div className="sidebar-section-label">Region</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, marginTop: 6 }}>
          {Object.values(REGIONS).map(r => (
            <button
              key={r.key}
              className={`nav-item${region === r.key ? ' active' : ''}`}
              style={{ fontSize: 12.5, padding: '7px 10px' }}
              onClick={() => setRegion(r.key)}
            >
              <span className="nav-item-icon">{r.flag}</span>
              <span>{r.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-nav">
        {NAV_ITEMS.map(item => {
          const showSection = item.section && item.section !== lastSection
          if (item.section) lastSection = item.section
          return (
            <div key={item.id}>
              {showSection && (
                <div className="sidebar-section-label">{item.section}</div>
              )}
              <button
                className={`nav-item${activePage === item.id ? ' active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span className="nav-item-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            </div>
          )
        })}
      </div>

      {/* Theme toggle at bottom */}
      <div style={{ padding: '12px 14px 20px' }}>
        <button
          onClick={toggle}
          style={{
            width: '100%',
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 12px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid hsla(215,20%,60%,0.12)',
            background: 'hsla(215,20%,60%,0.06)',
            color: 'var(--sidebar-text)',
            fontSize: 13, cursor: 'pointer',
            transition: 'background var(--transition-fast)',
          }}
        >
          <span style={{ fontSize: 16 }}>{theme === 'dark' ? '☀️' : '🌙'}</span>
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </nav>
  )
}
