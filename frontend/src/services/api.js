import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// Mock mode stays enabled by default until the confirmed FastAPI OpenAPI contract is available.
// Explicitly set VITE_USE_MOCKS=false to route calls to the real backend.
export const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== 'false'

// In-memory auth token ONLY (never persisted to localStorage).
let memoryToken = null
export function setAuthToken(token) {
  memoryToken = token || null
}
export function clearAuthToken() {
  memoryToken = null
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(config => {
  if (memoryToken) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${memoryToken}`
  }
  return config
})

export class ApiError extends Error {
  constructor(kind, message, { status = null, details = null } = {}) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind // 'network' | 'timeout' | 'auth' | 'validation' | 'server' | 'empty'
    this.status = status
    this.details = details
  }
}

export function normalizeApiError(error) {
  if (error instanceof ApiError) return error
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new ApiError('timeout', 'errors.timeout')
    }
    if (!error.response) {
      return new ApiError('network', 'errors.network')
    }
    const { status, data } = error.response
    if (status === 401 || status === 403) {
      return new ApiError('auth', 'errors.auth', { status, details: data })
    }
    if (status === 400 || status === 422) {
      return new ApiError('validation', 'errors.validation', { status, details: data })
    }
    return new ApiError('server', 'errors.server', { status, details: data })
  }
  return new ApiError('server', 'errors.server')
}

export function requireNonEmpty(data) {
  if (data === null || data === undefined || (Array.isArray(data) && data.length === 0)) {
    throw new ApiError('empty', 'errors.empty')
  }
  return data
}

export function mockDelay(ms = 220) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
