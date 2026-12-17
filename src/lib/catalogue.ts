import type { Product } from '../data/catalogue'
import type { Store } from '../data/stores'
import { api } from './api'
type ApiShop = { previewImage?: string; count?: number; categories?: string[]; ownerPortraitUrl?: string; portraitIsIllustration?: boolean; id: string; jewellerId: string; shopName: string; slug: string; address?: string; city?: string; state?: string; area?: string; phone?: string; description?: string; bannerUrl?: string; logoUrl?: string; specialty?: string; isDemo?: boolean; location?: { coordinates: number[] } }
type ApiProduct = { store?: { slug: string; name: string; state?: string; city?: string }; shopId?: string; id: string; legacyId?: string; name: string; jewellerId: string; category: string; actualPrice: number; offerAmount: number; images: string[]; weight?: number; purity?: string; metal?: string; stoneCharges?: number; description?: string; featured?: boolean; isDemo?: boolean; priceSnapshot?: Product['priceSnapshot'] }

type Page = { featuredShops?: ApiShop[]; cityCounts?: Record<string,number>; areas?: string[]; shops: ApiShop[]; products: ApiProduct[]; storeCount?: number; options?: { slug: string; name: string }[]; categories?: string[] }

export async function fetchCatalogue(query: string, signal: AbortSignal) {
  const { data, pagination } = await api<Page>('/catalogue?' + query, { signal })
  const { shops, products } = data
  const mappedProducts: Product[] = products.map(product => {
    const shop = product.shopId ? shops.find(s => s.id === product.shopId) : shops.filter(s => s.jewellerId === product.jewellerId).length === 1 ? shops.find(s => s.jewellerId === product.jewellerId) : undefined
    return { id: product.legacyId && /^\d+$/.test(product.legacyId) ? Number(product.legacyId) : product.id, mongoId: product.id, name: product.name, category: product.category, price: product.actualPrice - product.offerAmount, weight: String(product.weight ?? ''), purity: product.purity || '', metal: product.metal || '', store: product.store?.name ?? shop?.shopName ?? '', storeSlug: product.store?.slug ?? shop?.slug, state: product.store?.state ?? shop?.state, city: product.store?.city ?? shop?.city, image: product.images[0] || '', alternateImage: product.images[1], tag: product.featured ? 'Featured' : '', stoneCharges: product.stoneCharges, description: product.description, isDemo: product.isDemo, priceSnapshot: product.priceSnapshot }
  })
  const mapShop = (shop: ApiShop): Store => {
    const collection = mappedProducts.filter(p => p.storeSlug === shop.slug)
    return { mongoId: shop.id, designCount: shop.count, ownerPortraitUrl: shop.ownerPortraitUrl, portraitIsIllustration: shop.portraitIsIllustration, slug: shop.slug, name: shop.shopName, address: shop.address || '', city: shop.city || '', state: shop.state || '', area: shop.area || '', lat: shop.location?.coordinates[1] ?? NaN, lng: shop.location?.coordinates[0] ?? NaN, initials: shop.shopName.split(' ').slice(0, 2).map(s => s[0]).join(''), specialty: shop.specialty || '', description: shop.description || '', phone: shop.phone, phoneIsDemo: shop.isDemo, isDemo: shop.isDemo, bannerUrl: shop.bannerUrl, image: shop.isDemo ? shop.previewImage || collection[0]?.image || shop.bannerUrl || shop.logoUrl || '' : shop.logoUrl || collection[0]?.image || '', productIds: collection.map(p => p.id), categories: shop.categories ?? [...new Set(collection.map(p => p.category))] }
  }
  return { products: mappedProducts, stores: shops.map(mapShop), featuredShops: (data.featuredShops ?? []).map(mapShop), total: pagination?.total ?? 0, limit: pagination?.limit ?? 24,
    cityCounts: data.cityCounts ?? {}, areas: data.areas ?? [], storeCount: data.storeCount ?? 0, options: data.options ?? [], categories: data.categories ?? [] }
}
