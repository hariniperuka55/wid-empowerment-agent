// Shared financial formatting & calculation utilities.
// Pure deterministic math — never fabricates returns or historical balances.

export const WHOLE_RUPEE = /^\d{1,9}$/

export function formatINR(amount, maxFractionDigits = 0) {
  const num = Number(amount)
  if (!Number.isFinite(num)) return '—'
  const sign = num < 0 ? '-' : ''
  return `${sign}₹${Math.abs(num).toLocaleString('en-IN', { maximumFractionDigits: maxFractionDigits })}`
}

export function formatShortINR(n) {
  const num = Number(n)
  if (!Number.isFinite(num)) return '—'
  const abs = Math.abs(num)
  const sign = num < 0 ? '-' : ''
  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(1)}Cr`
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(1)}L`
  if (abs >= 1000) return `${sign}₹${Math.round(abs / 1000)}k`
  return `${sign}₹${Math.round(abs)}`
}

export function isValidWholeRupee(value) {
  return typeof value === 'string'
    ? WHOLE_RUPEE.test(value.trim())
    : Number.isInteger(value) && value >= 0 && value <= 999999999
}

export function computeSavingsMetrics(saved, target, monthly) {
  const safeSaved = Math.max(0, Number(saved) || 0)
  const safeTarget = Math.max(1, Number(target) || 1)
  const safeMonthly = Math.max(0, Number(monthly) || 0)
  const remaining = Math.max(0, safeTarget - safeSaved)
  const surplus = Math.max(0, safeSaved - safeTarget)
  const exceeded = safeSaved > safeTarget
  const reached = safeSaved === safeTarget
  const percent = safeSaved >= safeTarget ? 100 : Math.min(99, Math.round((safeSaved / safeTarget) * 100))
  const monthsToGoal = remaining === 0 ? 0 : safeMonthly > 0 ? Math.ceil(remaining / safeMonthly) : null
  return {
    saved: safeSaved,
    target: safeTarget,
    monthly: safeMonthly,
    remaining,
    surplus,
    exceeded,
    reached,
    percent,
    monthsToGoal,
  }
}

export function requiredMonthlyForDuration(saved, target, durationMonths) {
  const remaining = Math.max(0, Number(target) - Number(saved))
  const months = Number(durationMonths)
  if (!Number.isFinite(months) || !Number.isInteger(months) || months < 1) return null
  if (remaining === 0) return 0
  return Math.ceil(remaining / months)
}

export function buildProjectionPoints(saved, target, monthly) {
  const remaining = Math.max(0, target - saved)
  if (remaining <= 0 || monthly <= 0) return { points: [], capped: false, totalMonths: 0 }
  const totalMonths = Math.ceil(remaining / monthly)
  const horizon = Math.min(totalMonths, 120)
  const capped = totalMonths > 120

  const steps = Math.min(horizon, 12)
  const monthSet = new Set([0, horizon])
  for (let s = 1; s < steps; s++) {
    monthSet.add(Math.round((s * horizon) / steps))
  }
  const sortedMonths = [...monthSet].sort((a, b) => a - b)
  const points = sortedMonths.map(m => ({
    month: m,
    projected: saved + m * monthly,
  }))
  return { points, capped, totalMonths }
}

export function compareScenarios({ saved, target, monthlyA, monthlyB }) {
  const a = computeSavingsMetrics(saved, target, monthlyA)
  const b = computeSavingsMetrics(saved, target, monthlyB)
  let monthsSaved = null
  if (a.monthsToGoal !== null && b.monthsToGoal !== null) {
    monthsSaved = a.monthsToGoal - b.monthsToGoal
  }
  return { a, b, monthsSaved }
}
