export function ErrorCard({ message, detail }) {
  return (
    <div className="error-card">
      <span className="error-card-icon">⚠️</span>
      <div>
        <div className="error-card-msg">{message}</div>
        {detail && <div className="error-card-detail">{detail}</div>}
      </div>
    </div>
  )
}
