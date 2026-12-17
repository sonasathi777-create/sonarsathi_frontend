import { createContext, useContext } from 'react'
import type { Product } from '../data/catalogue'
import type { Store } from '../data/stores'
import type { IndianState } from '../data/india-locations'

export type Category = { slug: string; name: string; title: string; description: string; image: string; basePrice: number }
export type CatalogueState = { featuredShops: Store[]; total: number; storeCount: number; options: { slug: string; name: string }[]; categories: string[]; page: number; pages: number; setPage: (page: number) => void; products: Product[]; stores: Store[]; jewelleryCategories: Category[]; indianStates: IndianState[]; popularStates: string[]; citiesInState: (state: string) => string[]; loading: boolean; error: string }
export const CatalogueContext = createContext<CatalogueState | null>(null)
export function useCatalogue() { const state = useContext(CatalogueContext); if (!state) throw new Error('Catalogue provider is missing'); return state }
