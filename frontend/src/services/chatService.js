import { apiClient, USE_MOCKS, normalizeApiError, mockDelay } from './api'
import { buildMockChatResponse } from '../data/mockEngine'

/**
 * Known backend endpoint:
 *   POST /chat
 * Exact request/response schema awaits teammate's OpenAPI spec.
 */
export async function sendChatMessage({ message, lang, context, t }) {
  if (USE_MOCKS) {
    await mockDelay(420)
    return buildMockChatResponse({
      text: message,
      lang,
      profile: context?.profile || null,
      money: context?.money || [20000, 50000],
      budget: context?.budget || ['35000', '23000', '5000'],
      checklistSummary: context?.checklistSummary || null,
      t,
    })
  }
  try {
    const res = await apiClient.post('/chat', {
      message,
      language: lang,
      context: context?.permitted || {},
    })
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}
