import { useState } from 'react'
import { filterShops, type ShopFilters } from '../data/shop-filters'
import type { Coordinates } from '../data/stores'
import { useCatalogueRequest } from './useCatalogueRequest'

export function useDirectory(filters: ShopFilters, coordinates: Coordinates | null) {
  const key = JSON.stringify([filters, coordinates])
  const [position, setPosition] = useState({ key, page: 1 })
  if (position.key !== key) setPosition({ key, page: 1 })
  const page = position.key === key ? position.page : 1
  const setPage = (page: number) => setPosition({ key, page })
  const query = new URLSearchParams({ view: 'directory', page: String(page) })
  for (const field of ['state', 'city', 'area'] as const) {
    const value = filters[field]
    if (value && value !== 'all') query.set(field, value)
  }
  if (filters.categories.length) query.set('collections', filters.categories.join(','))
  if (filters.query.trim()) query.set('q', filters.query.trim())
  const directory = useCatalogueRequest(coordinates ? 'view=pins' : query.toString())
  const data = directory.loading ? directory.previous ?? directory.data : directory.data
  const local = coordinates ? filterShops(data.stores, filters, coordinates) : undefined
  const visible = local?.results.slice((page - 1) * 12, page * 12) ?? []
  const cards = useCatalogueRequest(visible.length ? 'view=cards&ids=' + visible.map(item => item.store.mongoId).join(',') : '')
  const results = local ? visible.flatMap(({ store, distance }) => {
    const detail = cards.data.stores.find(s => s.slug === store.slug)
    return detail ? [{ store: detail, distance }] : []
  }) : data.stores.map(store => ({ store, distance: undefined }))
  const total = local?.results.length ?? data.total
  const cityCounts = local ? data.stores.reduce<Record<string, number>>((counts, store) => {
    counts[store.city] = (counts[store.city] ?? 0) + 1
    return counts
  }, {}) : data.cityCounts
  const areas = local ? [...new Set(data.stores.filter(s => (filters.state === 'all' || s.state === filters.state) && (filters.city === 'all' || s.city === filters.city)).map(s => s.area))].sort() : data.areas
  return { results, nearestSlug: local?.nearestSlug, cityCounts, areas, total, page, setPage, pages: Math.ceil(total / 12),
    categories: local ? data.stores.flatMap(s => s.categories) : data.categories, storeCount: local ? data.stores.length : data.storeCount,
    loading: directory.loading || cards.loading, error: directory.error || cards.error }
}
