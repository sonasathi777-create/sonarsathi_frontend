import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { CatalogueLoadingBar } from '../components/CatalogueSkeleton'
import { api } from '../lib/api'
import { empty, useCatalogueRequest } from './useCatalogueRequest'
import { CatalogueContext, useCatalogue, type CatalogueState, type Category } from './catalogue-state'
import { useShop } from './useShop'
import type { IndianState } from '../data/india-locations'

type Region = { name: string; cities: { name: string; location?: { coordinates: number[] } }[] }
export default function CatalogueProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const enabled = !['/login', '/register'].includes(pathname)
  const [directory, setDirectory] = useState<{ states: IndianState[]; categories: Category[] }>()
  const [error, setError] = useState('')
  useEffect(() => {
    if (!enabled || directory) return
    const controller = new AbortController()
    const { signal } = controller
    const timer = setTimeout(async () => {
      try {
        const [regions, categories] = await Promise.all([
          api<Region[]>('/locations', { signal }),
          api<{ slug?: string; name: string; title?: string; description?: string; artwork?: string }[]>('/categories', { signal }),
        ])
        const states = regions.data.map(state => ({ name: state.name, cities: state.cities.map(city => ({ name: city.name, lat: city.location?.coordinates[1] ?? NaN, lng: city.location?.coordinates[0] ?? NaN })) }))
        if (!signal.aborted) {
          setDirectory({ states, categories: categories.data.map(c => ({ slug: c.slug || c.name.toLowerCase().replace(/\s+/g, '-'), name: c.name, title: c.title || c.name, description: c.description || '', image: c.artwork || '', basePrice: 0 })) })
          setError('')
        }
      } catch (e) {
        if (!signal.aborted) setError(e instanceof Error ? e.message : 'Directory unavailable')
      }
    }, 0)
    return () => { clearTimeout(timer); controller.abort() }
  }, [enabled, directory])
  const indianStates = directory?.states ?? []
  const value: CatalogueState = {
    ...empty, page: 1, pages: 1, setPage: () => {}, loading: !directory && !error, error,
    jewelleryCategories: directory?.categories ?? [], indianStates, popularStates: indianStates.map(s => s.name),
    citiesInState: state => [...new Set(indianStates.filter(s => state === 'all' || s.name === state).flatMap(s => s.cities.map(c => c.name)))].sort(),
  }
  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>
}

export function PageCatalogue({ children }: { children: ReactNode }) {
  const directory = useCatalogue()
  const { pathname, search: params } = useLocation()
  const { state, city, search, wishlist } = useShop()
  const [, route, id] = pathname.split('/')
  const view = route === '' ? 'home' : route === 'jewellery' ? 'listing' : route === 'explore-shops' ? 'directory' : route
  const query = new URLSearchParams({ view })
  const filters = new URLSearchParams(params)
  if (view === 'home' || view === 'listing') {
    if (state !== 'all') query.set('state', state)
    if (city !== 'all') query.set('city', city)
  }
  const saved = filters.get('saved') === 'true'
  if (view === 'listing') {
    const category = directory.jewelleryCategories.find(c => c.slug === id)
    if (id) query.set('category', category?.name ?? id)
    for (const key of ['metal', 'purity', 'budget', 'sort', 'store']) {
      const value = filters.get(key)
      if (value && value !== 'all' && value !== 'featured') query.set(key === 'store' ? 'shop' : key, value)
    }
    if (search.trim()) query.set('q', search.trim())
    if (saved) query.set('ids', wishlist.join(','))
  }
  if (view === 'product' || view === 'shop') {
    query.set(view, id)
    if (view === 'shop' && filters.get('category')) query.set('category', filters.get('category')!)
  }
  const enabled = !directory.loading && !directory.error && ['home', 'listing', 'product', 'shop'].includes(view)
    && !(view === 'listing' && saved && !wishlist.length)
  const key = query.toString()
  const [position, setPosition] = useState({ key, page: 1 })
  const page = position.key === key ? position.page : 1
  if (position.key !== key) setPosition({ key, page: 1 })
  const request = enabled ? key + '&page=' + page : ''
  const { data, loading: pending, error: failure } = useCatalogueRequest(request)
  const loading = directory.loading || pending
  const error = directory.error || failure || ''
  const value = { ...directory, ...data, loading, error, page, pages: Math.ceil(data.total / data.limit), setPage: (page: number) => setPosition({ key, page }) }
  return <CatalogueContext.Provider value={value}>
    {error && <p className="container" role="alert">Catalogue unavailable: {error}</p>}
    {loading && !['login', 'register'].includes(route) && <CatalogueLoadingBar />}
    {children}
  </CatalogueContext.Provider>
}
