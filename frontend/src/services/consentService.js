import { apiClient, USE_MOCKS, normalizeApiError, mockDelay } from './api'

/**
 * Known backend endpoints:
 *   POST   /consent
 *   DELETE /me
 *   GET    /health
 *   GET    /health/db
 */
export async function recordConsent(consentPayload) {
  if (USE_MOCKS) {
    await mockDelay(140)
    return {
      demo: true,
      accepted: Boolean(consentPayload?.accepted),
      recordedAt: new Date().toISOString(),
    }
  }
  try {
    const res = await apiClient.post('/consent', consentPayload)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function deleteAccount() {
  if (USE_MOCKS) {
    await mockDelay(200)
    return { demo: true, localOnly: true, deleted: true }
  }
  try {
    const res = await apiClient.delete('/me')
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function checkHealth() {
  if (USE_MOCKS) {
    return { status: 'mock', database: 'mock' }
  }
  try {
    const [health, db] = await Promise.all([
      apiClient.get('/health'),
      apiClient.get('/health/db'),
    ])
    return { health: health.data, db: db.data }
  } catch (error) {
    throw normalizeApiError(error)
  }
}
