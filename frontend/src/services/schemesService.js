import { apiClient, USE_MOCKS, normalizeApiError, mockDelay, ApiError } from './api'
import { DEMO_SCHEMES } from '../data/schemes'
import { evaluateMockEligibility } from '../data/mockEngine'

/**
 * Known backend endpoints:
 *   GET  /schemes
 *   GET  /schemes/{scheme_id}
 *   POST /eligibility/check
 * Exact request/response schema awaits teammate's OpenAPI spec.
 */
export async function listSchemes(params = {}) {
  if (USE_MOCKS) {
    await mockDelay(180)
    return DEMO_SCHEMES
  }
  try {
    const res = await apiClient.get('/schemes', { params })
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function getSchemeById(schemeId) {
  if (USE_MOCKS) {
    await mockDelay(140)
    const found = DEMO_SCHEMES.find(s => s.id === schemeId)
    if (!found) {
      throw new ApiError('empty', 'schemes.detail.notFound')
    }
    return found
  }
  try {
    const res = await apiClient.get(`/schemes/${encodeURIComponent(schemeId)}`)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function checkEligibility(schemeId, payload = {}) {
  if (USE_MOCKS) {
    await mockDelay(220)
    const scheme = DEMO_SCHEMES.find(s => s.id === schemeId)
    if (!scheme) {
      throw new ApiError('empty', 'schemes.detail.notFound')
    }
    return {
      demo: true,
      schemeId,
      status: evaluateMockEligibility(scheme, payload),
    }
  }
  try {
    const res = await apiClient.post('/eligibility/check', { scheme_id: schemeId, ...payload })
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
