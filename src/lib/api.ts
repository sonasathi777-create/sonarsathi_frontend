import { sessionToken } from './auth'
export type ApiUser = { id: string; name: string; email: string; role: 'customer' | 'jeweller' | 'admin' }
export class ApiError extends Error {
  status: number
  requestId?: string
  constructor(message: string, status: number, requestId?: string) { super(message); this.status = status; this.requestId = requestId }
}
export type ApiResponse<T> = { data: T; pagination?: { page: number; limit: number; total: number } }
export async function api<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const publicRead = !options.method && (path === '/locations' || path === '/categories' || path.startsWith('/catalogue?'))
  const token = publicRead ? null : await sessionToken()
  const headers = new Headers(options.headers)
  if (options.body && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const timeout = AbortSignal.timeout(20000)
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || '/api/v1'}${path}`, { ...options, signal, credentials: publicRead ? 'omit' : 'include', cache: 'no-store', headers })
  if (response.status === 204) return { data: undefined as T }
  const body = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(body?.error?.message || `Request failed (${response.status})`, response.status, body?.error?.requestId)
  return body
}
