import { AppContext } from './useShop'
import { useCallback, useEffect, useState, type ReactNode } from 'react'
import type { Product } from '../data/catalogue'
import { useCatalogue } from './catalogue-state'
import { api, type ApiUser } from '../lib/api'
import { clerkEnabled, sessionToken } from '../lib/auth'
import { Link } from 'react-router-dom'

export function AppProvider({ children }: { children: ReactNode }) {
  const { indianStates, popularStates, loading, error } = useCatalogue()
  const [savedLocation, setLocationState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sonasathi-location') || 'null')
      if (typeof saved?.state === 'string' && typeof saved?.city === 'string' && saved.state.length <= 200 && saved.city.length <= 200) return { state: saved.state, city: saved.city }
    } catch { /* UI preferences are optional. */ }
    return { state: 'all', city: 'all' }
  })
  const validRegion = indianStates.find(s => s.name === savedLocation.state)
  const location = loading || error || savedLocation.state === 'all' ? savedLocation : !validRegion ? { state: 'all', city: 'all' } : { state: savedLocation.state, city: savedLocation.city === 'all' || validRegion.cities.some(c => c.name === savedLocation.city) ? savedLocation.city : 'all' }
  const { state, city } = location
  function setState(state: string) { if (state === 'all' || popularStates.includes(state)) setLocationState({ state, city: 'all' }) }
  function setCity(city: string) {
    if (city === 'all') return setLocationState(previous => ({ ...previous, city }))
    const region = indianStates.find(s => (state === 'all' || s.name === state) && s.cities.some(c => c.name === city))
    if (region) setLocationState({ state: region.name, city })
  }
  const setLocation = useCallback((state: string, city: string) => {
    if ((state === 'all' && city === 'all') || indianStates.some(s => s.name === state && s.cities.some(c => c.name === city))) setLocationState({ state, city })
  }, [indianStates])
  useEffect(() => { try { localStorage.setItem('sonasathi-location', JSON.stringify({ state, city })) } catch { /* Browsing works without preferences. */ } }, [state, city])
  const [category, setCategory] = useState('All jewellery'), [search, setSearch] = useState('')
  const [savedOnly, setSavedOnly] = useState(false), [booking, setBooking] = useState<Product | null>(null)
  const [wishlist, setWishlist] = useState<(string | number)[]>([]), [user, setUser] = useState<ApiUser | null>(null), [accountMessage, setAccountMessage] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      if (clerkEnabled && !await sessionToken()) return
      if (controller.signal.aborted) return
      const current = (await api<ApiUser>('/auth/me', { signal: controller.signal })).data
      if (!controller.signal.aborted) setUser(current)
      if (current.role !== 'customer') return
      const ids: (string | number)[] = []
      for (let page = 1; ; page++) {
        const result = await api<{ productId: string }[]>(`/wishlist?page=${page}&limit=100`, { signal: controller.signal })
        ids.push(...result.data.map(item => item.productId))
        if (!result.pagination || ids.length >= result.pagination.total || !result.data.length) break
      }
      if (!controller.signal.aborted) setWishlist(ids)
    }
    void load().catch(() => { if (!controller.signal.aborted) { setUser(null); setWishlist([]) } })
    return () => controller.abort()
  }, [])
  function toggleWishlist(id: string | number) {
    if (!user || user.role !== 'customer') { setAccountMessage('Sign in with a customer account to save designs.'); return }

    if (!id) return
    const saved = wishlist.includes(id)
    void api(`/wishlist/${id}`, { method: saved ? 'DELETE' : 'POST' }).then(() => {
      setWishlist(previous => saved ? previous.filter(p => p !== id) : previous.includes(id) ? previous : [...previous, id]); setAccountMessage('')
    }).catch(error => setAccountMessage(error instanceof Error ? error.message : 'Could not save design'))
  }
  return <AppContext.Provider value={{ state, setState, setLocation, city, setCity, category, setCategory, search, setSearch, wishlist, toggleWishlist, savedOnly, setSavedOnly, booking, setBooking, user }}>{accountMessage && <p className="container" role="status">{accountMessage} {!user && <Link to="/login">Sign in</Link>}</p>}{children}</AppContext.Provider>
}
