import { apiClient, USE_MOCKS, normalizeApiError, mockDelay, ApiError } from './api'
import { DEMO_SCHEMES } from '../data/schemes'

/**
 * Known backend endpoint:
 *   GET /checklists/{scheme_id}
 * Note: Custom task CRUD endpoints are not yet confirmed on the FastAPI backend.
 */
export async function getSchemeChecklist(schemeId) {
  if (USE_MOCKS) {
    await mockDelay(140)
    const scheme = DEMO_SCHEMES.find(s => s.id === schemeId)
    if (!scheme) {
      throw new ApiError('empty', 'schemes.detail.notFound')
    }
    return {
      schemeId: scheme.id,
      documents: scheme.text.en.documents.map(d => ({ id: d.id, completed: false })),
      steps: scheme.text.en.steps.map(s => ({ id: s.id, completed: false })),
    }
  }
  try {
    const res = await apiClient.get(`/checklists/${encodeURIComponent(schemeId)}`)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
