import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { generateSummary } from '../services/llm.js'

export function LLMSummary({ role, region, contextData }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [generated, setGenerated] = useState(false)

  const roleLabels = { pm: 'Product Manager', ba: 'Business Analyst' }
  const roleIcons  = { pm: '📊', ba: '📈' }

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const result = await generateSummary({ role, region, context: contextData })
      setContent(result)
      setGenerated(true)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="llm-summary-section">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className={`llm-role-badge ${role}`}>
            <span>{roleIcons[role]}</span>
            <span>{roleLabels[role]} Summary</span>
          </div>
          <p className="text-sm text-muted mt-1">
            AI-powered analysis of the {region === 'global' ? 'global' : region === 'israel' ? 'Israeli' : 'Palestinian Authority'} automotive market.
          </p>
        </div>
        <button
          className="llm-refresh-btn"
          onClick={generate}
          disabled={loading}
        >
          {loading ? '⏳' : generated ? '🔄' : '✨'}
          {loading ? 'Generating…' : generated ? 'Refresh' : 'Generate with AI'}
        </button>
      </div>

      {loading && (
        <div className="llm-typing-indicator">
          <span /><span /><span />
          <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--text-muted)' }}>
            gpt-4o-mini is analyzing the {region} market…
          </span>
        </div>
      )}

      {error && (
        <div className="error-card" style={{ marginTop: 8 }}>
          <span className="error-card-icon">⚠️</span>
          <div>
            <div className="error-card-msg">LLM generation failed</div>
            <div className="error-card-detail">{error}</div>
          </div>
        </div>
      )}

      {!loading && !error && content && (
        <div className="llm-content">
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
      )}

      {!loading && !error && !content && (
        <p className="text-sm text-muted" style={{ padding: '16px 0' }}>
          Click <strong>"Generate with AI"</strong> to create an LLM-powered {roleLabels[role].toLowerCase()} summary for the selected region. Requires a valid <code>VITE_GITHUB_TOKEN</code> in <code>.env.local</code>.
        </p>
      )}
    </div>
  )
}
