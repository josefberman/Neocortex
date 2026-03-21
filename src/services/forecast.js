/**
 * Client-side forecasting utilities.
 * Uses simple linear regression to extend time series data.
 */

/**
 * Compute OLS linear regression slope and intercept.
 * @param {Array<[number, number]>} points - array of [x, y] pairs
 */
function linearRegression(points) {
  const n = points.length
  if (n < 2) return { slope: 0, intercept: points[0]?.[1] ?? 0 }
  const sumX = points.reduce((s, [x]) => s + x, 0)
  const sumY = points.reduce((s, [, y]) => s + y, 0)
  const sumXY = points.reduce((s, [x, y]) => s + x * y, 0)
  const sumX2 = points.reduce((s, [x]) => s + x * x, 0)
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

/**
 * Extend a time series dataset with forecast values.
 *
 * @param {Array<Object>} data - existing data points, must have `year` field + valueKey
 * @param {string} valueKey - the numeric field to forecast
 * @param {number} forecastYears - how many years ahead to forecast
 * @param {number} confidenceFactor - fraction for confidence band (e.g. 0.05 = ±5%)
 * @returns {Array<Object>} - combined historical + forecast data
 */
export function forecastTimeSeries(data, valueKey, forecastYears = 6, confidenceFactor = 0.08) {
  if (!data || data.length < 3) return data

  const points = data.map(d => [d.year, d[valueKey]])
  const { slope, intercept } = linearRegression(points)

  const lastYear = data[data.length - 1].year
  const forecast = []

  for (let i = 1; i <= forecastYears; i++) {
    const y = lastYear + i
    const predicted = slope * y + intercept
    const band = Math.abs(predicted) * confidenceFactor * i
    forecast.push({
      year: y,
      [valueKey]: Number(predicted.toFixed(2)),
      forecast: true,
      forecastHigh: Number((predicted + band).toFixed(2)),
      forecastLow:  Number((predicted - band).toFixed(2)),
    })
  }

  return [
    ...data.map(d => ({ ...d, forecast: false })),
    ...forecast,
  ]
}

/**
 * Exponential moving average smoothing.
 */
export function ema(data, valueKey, alpha = 0.3) {
  let prev = data[0][valueKey]
  return data.map(d => {
    const smoothed = alpha * d[valueKey] + (1 - alpha) * prev
    prev = smoothed
    return { ...d, [valueKey + 'Smooth']: Number(smoothed.toFixed(2)) }
  })
}
