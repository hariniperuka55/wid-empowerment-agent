import { apiClient, USE_MOCKS, normalizeApiError, mockDelay } from './api'

/**
 * Known backend endpoints:
 *   POST /plans
 *   GET  /plans/{plan_id}
 * Note: Listing/updating/deleting multiple plans endpoints are not yet confirmed.
 */
export async function createPlan(planPayload) {
  if (USE_MOCKS) {
    await mockDelay(180)
    return {
      id: `demo-plan-${Date.now()}`,
      demo: true,
      ...planPayload,
      createdAt: new Date().toISOString(),
    }
  }
  try {
    const res = await apiClient.post('/plans', planPayload)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function getPlanById(planId) {
  if (USE_MOCKS) {
    await mockDelay(140)
    return null
  }
  try {
    const res = await apiClient.get(`/plans/${encodeURIComponent(planId)}`)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
