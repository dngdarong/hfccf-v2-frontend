import axios from 'axios'

export const apiOrigin = import.meta.env.VITE_API_ORIGIN || 'http://127.0.0.1:8001'
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || `${apiOrigin}/api/v1`,
  timeout: 10000,
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
})

export async function csrfCookie() {
  return http.get('/sanctum/csrf-cookie', { baseURL: apiOrigin })
}

export function apiError(error) {
  const response = error?.response
  const validation = response?.data?.errors
  return {
    status: response?.status ?? 0,
    message: validation?.[0]?.message || response?.data?.message || error?.message || 'Network error',
    errors: Array.isArray(validation) ? validation : [],
  }
}
