export function KPICard({ label, value, delta, deltaType = 'neutral', icon, colorVar }) {
  const arrows = { up: '▲', down: '▼', neutral: '—' }
  return (
    <div className="kpi-card fade-in-up" style={{ '--kpi-color': colorVar }}>
      {icon && <span className="kpi-icon">{icon}</span>}
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {delta && (
        <div className={`kpi-delta ${deltaType}`}>
          <span>{arrows[deltaType]}</span>
          <span>{delta}</span>
        </div>
      )}
    </div>
  )
}
