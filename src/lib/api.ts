export type ApiUser = { id: string; name: string; email: string; role: 'customer' | 'jeweller' | 'admin' }
export async function api<T>(path: string, options: RequestInit = {}): Promise<{ data: T }> {
  const response = await fetch(`/api/v1${path}`, { ...options, credentials: 'include', cache: 'no-store', headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers } })
  if (response.status === 204) return { data: undefined as T }
  const body = await response.json().catch(() => null)
  if (!response.ok) throw new Error(body?.error?.message || `Request failed (${response.status})`)
  return body
}
