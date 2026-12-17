import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCatalogue } from '../context/catalogue-state'
import { useShop } from '../context/useShop'
import { matchesLocation } from '../data/store-profiles'
import type { Store } from '../data/stores'
import HeadingShine from './ui/HeadingShine'
import { MasonryGrid } from '@/components/ui/image-testimonial-grid'
import './featured-shops.css'

// The same illustrative Unsplash photographs used by the category catalogue.
const photos = [
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85',
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=85',
]

function FeaturedCard({ store, index }: { store: Store; index: number }) {
  const fallback = photos[index]
  const image = store.isDemo ? fallback : store.bannerUrl || store.image || fallback
  return <Link to={'/shop/' + store.slug} className="featured-shop" aria-label={'Explore ' + store.name}>
    <img className="featured-shop-photo" src={image} alt="" loading="lazy" decoding="async"
      onError={({ currentTarget }) => {
        if (currentTarget.src !== fallback) currentTarget.src = fallback
        else currentTarget.hidden = true
      }} />
    <div className="featured-shop-location">
      <span className="featured-shop-avatar">
        {store.initials}
        {store.ownerPortraitUrl && <img src={store.ownerPortraitUrl} alt="" loading="lazy"
          onError={({ currentTarget }) => { currentTarget.hidden = true }} />}
      </span>
      <MapPin size={16} aria-hidden="true" />
      <span>{[store.city, store.state].filter(Boolean).join(', ')}</span>
    </div>
    <div className="featured-shop-copy">
      <div>
        {store.isDemo && <span className="featured-shop-demo">Demo shop</span>}
        <h3>{store.name}</h3>
        <span>{store.specialty || store.categories.slice(0, 3).join(' · ')}</span>
      </div>
      <span className="featured-shop-arrow"><ArrowUpRight aria-hidden="true" size={22} /></span>
    </div>
  </Link>
}

export default function FeaturedShops() {
  const { state, city } = useShop()
  const { featuredShops, loading, error } = useCatalogue()
  const shops = featuredShops.filter(shop => matchesLocation(shop, state, city)).slice(0, 2)
  if (loading || error || !shops.length) return null
  const place = city !== 'all' ? city : state !== 'all' ? state : ''
  return <section id="featured-shops" className="container section" aria-labelledby="featured-shops-title">
    <div className="section-heading">
      <div>
        <div className="eyebrow">Jeweller spotlight</div>
        <h2 id="featured-shops-title"><HeadingShine>Featured shops{place && <em> in {place}</em>}</HeadingShine></h2>
      </div>
    </div>
    <MasonryGrid className="featured-shop-grid" columns={shops.length} gap={5}>
      {shops.map((store, index) => <FeaturedCard key={store.slug} store={store} index={index} />)}
    </MasonryGrid>
  </section>
}
