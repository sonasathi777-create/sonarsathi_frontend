import { useState, useEffect } from 'react'
import { fetchCatalogue } from '../lib/catalogue'

type Page = Awaited<ReturnType<typeof fetchCatalogue>>
export const empty: Page = { featuredShops: [], areas: [], cityCounts: {}, products: [], stores: [], total: 0, storeCount: 0, options: [], categories: [], limit: 24 }

// Public pages only. Keep recent navigation in memory, never in browser storage.
const recent = new Map<string, { data: Page; expires: number }>()
async function readPage(request: string, signal: AbortSignal) {
  const cacheable = !request.includes('ids=') && !request.includes('q=')
  const hit = recent.get(request)
  if (hit && hit.expires > Date.now()) return hit.data
  const data = await fetchCatalogue(request, signal)
  if (cacheable && !signal.aborted) {
    recent.delete(request)
    if (recent.size >= 8) recent.delete(recent.keys().next().value!)
    recent.set(request, { data, expires: Date.now() + 30000 })
  }
  return data
}

export function useCatalogueRequest(request: string) {
  const [result, setResult] = useState<{ request: string; data: Page; error?: string }>()
  useEffect(() => {
    if (!request) return
    const controller = new AbortController()
    const { signal } = controller
    const timer = setTimeout(() => {
      void readPage(request, signal).then(data => {
        if (!signal.aborted) setResult({ request, data })
      }).catch(e => {
        if (!signal.aborted) setResult({ request, data: empty, error: e.message })
      })
    }, request.includes('&q=') ? 300 : 0)
    return () => { clearTimeout(timer); controller.abort() }
  }, [request])
  const current = result?.request === request ? result : undefined
  const data = current?.data ?? empty
  return { data, previous: result?.data, loading: Boolean(request && !current), error: current?.error }
}
