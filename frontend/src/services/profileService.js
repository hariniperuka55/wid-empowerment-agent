import { apiClient, USE_MOCKS, normalizeApiError, mockDelay } from './api'

/**
 * Known backend endpoints:
 *   GET /profile
 *   PUT /profile
 * Exact request/response schema awaits teammate's OpenAPI spec.
 */
export async function fetchProfile(currentInMemoryProfile) {
  if (USE_MOCKS) {
    await mockDelay(160)
    return currentInMemoryProfile || null
  }
  try {
    const res = await apiClient.get('/profile')
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function updateProfile(profilePayload) {
  if (USE_MOCKS) {
    await mockDelay(240)
    return { ...profilePayload, updatedAt: new Date().toISOString() }
  }
  try {
    const res = await apiClient.put('/profile', profilePayload)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
