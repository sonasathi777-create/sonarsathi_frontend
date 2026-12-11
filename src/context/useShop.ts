import { createContext, useContext } from 'react'
import type { Product } from '../data/catalogue'
<<<<<<< HEAD
type AppState = { state: string; setState: (state: string) => void; city: string; setCity: (city: string) => void; category: string; setCategory: (category: string) => void; search: string; setSearch: (search: string) => void; wishlist: number[]; toggleWishlist: (id: number) => void; savedOnly: boolean; setSavedOnly: (value: boolean) => void; booking: Product | null; setBooking: (product: Product | null) => void }
=======
type AppState = { state: string; city: string; setCity: (city: string) => void; setLocation: (state: string, city: string) => void; category: string; setCategory: (category: string) => void; search: string; setSearch: (search: string) => void; wishlist: number[]; toggleWishlist: (id: number) => void; savedOnly: boolean; setSavedOnly: (value: boolean) => void; booking: Product | null; setBooking: (product: Product | null) => void }
>>>>>>> c76ff46033237e604cab85cac5fec886f94003ca
export const AppContext = createContext<AppState | null>(null)
export function useShop() { const context = useContext(AppContext); if (!context) throw new Error('useShop requires AppProvider'); return context }
