import { popularStates, storeProfiles } from '../data/store-profiles'
import { AppContext } from './useShop'
import { useCallback, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { Product } from '../data/catalogue'
import { indianStates } from '../data/india-locations'
function initialLocation() {
  try {
    const saved = JSON.parse(localStorage.getItem('sonasathi-location') || 'null') as { state?: string; city?: string } | null
    const state = indianStates.find(item => item.name === saved?.state)
    if (state && state.cities.some(item => item.name === saved?.city)) return { state: state.name, city: saved!.city! }
  } catch { /* Ignore unavailable or invalid saved location. */ }
  return { state: '', city: '' }
}
export function AppProvider({ children }: { children: ReactNode }) {
<<<<<<< HEAD
  const [location, setLocation] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('sonasathi-location') || 'null')
      if (saved && (saved.state === 'all' || popularStates.includes(saved.state)) && (saved.city === 'all' || storeProfiles.some(store => store.city === saved.city && (saved.state === 'all' || store.state === saved.state)))) return { state: String(saved.state), city: String(saved.city) }
      const oldCity = localStorage.getItem('sonasathi-city')
      const store = storeProfiles.find(store => store.city === oldCity)
      if (store) return { state: store.state, city: store.city }
    } catch { /* Use the default when storage is unavailable. */ }
    return { state: 'West Bengal', city: 'Kolkata' }
  })
  const { state, city } = location
  function setState(state: string) {
    if (state === 'all' || popularStates.includes(state)) setLocation({ state, city: 'all' })
  }
  function setCity(city: string) {
    if (city === 'all') { setLocation(previous => ({ ...previous, city })); return }
    const store = storeProfiles.find(store => store.city === city)
    if (store) setLocation({ state: store.state, city })
  }
  useEffect(() => { try { localStorage.setItem('sonasathi-location', JSON.stringify(location)) } catch { /* Browsing still works without storage. */ } }, [location])
=======
  const [location, setLocationState] = useState(initialLocation)
  const city = location.city
  const setCity = useCallback((nextCity: string) => setLocationState(previous => ({ ...previous, city: nextCity })), [])
  const setLocation = useCallback((state: string, city: string) => setLocationState({ state, city }), [])
>>>>>>> c76ff46033237e604cab85cac5fec886f94003ca
  const [category, setCategory] = useState('All jewellery')
  const [search, setSearch] = useState('')
  const [savedOnly, setSavedOnly] = useState(false)
  const [booking, setBooking] = useState<Product | null>(null)
  const [wishlist, setWishlist] = useState<number[]>(() => { try { const saved = JSON.parse(localStorage.getItem('sonasathi-wishlist') || localStorage.getItem('sonasetu-wishlist') || '[]'); return Array.isArray(saved) ? saved.filter((id): id is number => typeof id === 'number') : [] } catch { return [] } })
  useEffect(() => { localStorage.setItem('sonasathi-wishlist', JSON.stringify(wishlist)) }, [wishlist])
  useEffect(() => {
    if (location.state && location.city) localStorage.setItem('sonasathi-location', JSON.stringify(location))
    else localStorage.removeItem('sonasathi-location')
  }, [location])
  const toggleWishlist = (id: number) => setWishlist(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
<<<<<<< HEAD
  return <AppContext.Provider value={{ state, setState, city, setCity, category, setCategory, search, setSearch, wishlist, toggleWishlist, savedOnly, setSavedOnly, booking, setBooking }}>{children}</AppContext.Provider>
=======
  return <AppContext.Provider value={{ state: location.state, city, setCity, setLocation, category, setCategory, search, setSearch, wishlist, toggleWishlist, savedOnly, setSavedOnly, booking, setBooking }}>{children}</AppContext.Provider>
>>>>>>> c76ff46033237e604cab85cac5fec886f94003ca
}

