import { popularStates, storeProfiles } from '../data/store-profiles'
import { AppContext } from './useShop'
import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Product } from '../data/catalogue'
export function AppProvider({ children }: { children: ReactNode }) {
  const [location, setLocationState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sonasathi-location') || 'null')
      if (saved && (saved.state === 'all' || popularStates.includes(saved.state)) && (saved.city === 'all' || storeProfiles.some(store => store.city === saved.city && (saved.state === 'all' || store.state === saved.state)))) return { state: String(saved.state), city: String(saved.city) }
      const oldCity = localStorage.getItem('sonasathi-city')
      const store = storeProfiles.find(store => store.city === oldCity)
      if (store) return { state: store.state, city: store.city }
    } catch { /* Use the default when storage is unavailable. */ }
    return { state: '', city: '' }
  })
  const { state, city } = location
  function setState(state: string) {
    if (state === 'all' || popularStates.includes(state)) setLocationState({ state, city: 'all' })
  }
  function setCity(city: string) {
    if (city === 'all') { setLocationState(previous => ({ ...previous, city })); return }
    const store = storeProfiles.find(store => store.city === city)
    if (store) setLocationState({ state: store.state, city })
  }
  useEffect(() => { try { localStorage.setItem('sonasathi-location', JSON.stringify(location)) } catch { /* Browsing still works without storage. */ } }, [location])
  const setLocation = useCallback((state: string, city: string) => {
    if (storeProfiles.some(store => store.state === state && store.city === city)) setLocationState({ state, city })
  }, [])
  const [category, setCategory] = useState('All jewellery')
  const [search, setSearch] = useState('')
  const [savedOnly, setSavedOnly] = useState(false)
  const [booking, setBooking] = useState<Product | null>(null)
  const [wishlist, setWishlist] = useState<number[]>(() => { try { const saved = JSON.parse(localStorage.getItem('sonasathi-wishlist') || localStorage.getItem('sonasetu-wishlist') || '[]'); return Array.isArray(saved) ? saved.filter((id): id is number => typeof id === 'number') : [] } catch { return [] } })
  useEffect(() => { localStorage.setItem('sonasathi-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  const toggleWishlist = (id: number) => setWishlist(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
  return <AppContext.Provider value={{ state, setState, setLocation, city, setCity, category, setCategory, search, setSearch, wishlist, toggleWishlist, savedOnly, setSavedOnly, booking, setBooking }}>{children}</AppContext.Provider>
}

