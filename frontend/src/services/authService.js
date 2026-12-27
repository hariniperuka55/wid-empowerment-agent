import { apiClient, USE_MOCKS, normalizeApiError, mockDelay, ApiError, setAuthToken, clearAuthToken } from './api'

// Demo OTP for frontend preview only — never treat as real security.
export const DEMO_OTP = '123456'

/**
 * Known backend endpoints:
 *   POST /auth/otp/request
 *   POST /auth/otp/verify
 * Exact request/response schema awaits teammate's OpenAPI spec.
 */
export async function requestOtp(phone) {
  if (USE_MOCKS) {
    await mockDelay(320)
    if (!/^\d{10}$/.test(phone)) {
      throw new ApiError('validation', 'auth.invalidPhone')
    }
    return { demo: true, sent: true, phoneLast4: phone.slice(-4) }
  }
  try {
    const res = await apiClient.post('/auth/otp/request', { phone })
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export async function verifyOtp(phone, otp) {
  if (USE_MOCKS) {
    await mockDelay(340)
    if (otp !== DEMO_OTP) {
      throw new ApiError('validation', 'auth.wrongOtp')
    }
    setAuthToken(null)
    return { demo: true, verified: true, phoneLast4: phone.slice(-4) }
  }
  try {
    const res = await apiClient.post('/auth/otp/verify', { phone, otp })
    const token = res.data?.access_token
    if (res.data?.verified === false || typeof token !== 'string' || !token.trim()) {
      throw new ApiError('auth', 'errors.auth')
    }
    setAuthToken(token)
    return res.data
  } catch (error) {
    throw normalizeApiError(error)
  }
}

export function clearSessionToken() {
  clearAuthToken()
}
