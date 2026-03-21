/**
 * LLM Service — GitHub Models API (gpt-4o-mini)
 * Key is read from VITE_GITHUB_TOKEN environment variable.
 */

const GITHUB_MODELS_ENDPOINT = 'https://models.inference.ai.azure.com/chat/completions'
const MODEL = 'gpt-4o-mini'

export async function generateSummary({ role, region, context }) {
  const token = import.meta.env.VITE_GITHUB_TOKEN

  if (!token || token === 'your_github_models_token_here') {
    throw new Error('VITE_GITHUB_TOKEN not configured. Copy .env.local.example to .env.local and add your GitHub Models token.')
  }

  const systemPrompts = {
    pm: `You are a senior Product Manager specializing in the global automotive industry.
You write crisp, actionable executive summaries for C-suite stakeholders.
Use markdown with clear sections: Market Opportunity, Key Risks, Strategic Recommendations, Top 3 Actions.
Be specific, data-driven, and region-aware. Region scope: ${region}.`,
    ba: `You are a Senior Business Analyst specializing in automotive market intelligence.
You produce detailed, structured analyses for investment and strategy teams.
Use markdown with sections: Market Sizing, Competitive Dynamics, Technology Disruption (focus on ADAS, AI integration, V2X, infotainment), Brand & Subsystem Trends, Financial Outlook.
Be precise, cite data trends where mentioned. Region scope: ${region}.`,
  }

  const userPrompt = `Based on the following automotive market data summary for the ${region} region, generate your analysis:

${context}

Provide a thorough but focused analysis. Use concrete numbers from the data provided.`

  const response = await fetch(GITHUB_MODELS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompts[role] },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 1200,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`GitHub Models API error ${response.status}: ${err}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content ?? 'No response generated.'
}
