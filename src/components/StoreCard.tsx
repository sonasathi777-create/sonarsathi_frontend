import { StoreRating } from './StoreReviews'
import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiMapPin, FiNavigation } from 'react-icons/fi'
import type { Store } from '../data/stores'
import { directionsUrl, formatDistance } from '../data/stores'
import { useLocationState } from '../context/useLocation'
export default function StoreCard({ store, distance, nearest = false }: { store: Store; distance?: number; nearest?: boolean }) {
  const { coordinates } = useLocationState()
  return <article className="store-card" data-store={store.slug}><Link to={`/shop/${store.slug}`} className="store-card-image" aria-label={`Explore ${store.name}`}><img src={(store.image) || undefined} alt={`${store.name} jewellery inspiration`} loading="lazy" /><span className="demo-badge">DEMO STORE</span>{nearest && <span className="nearest-badge"><FiNavigation /> Nearest to you</span>}</Link><div className="store-card-body"><div className="store-card-top"><span className="store-monogram">{store.initials}</span><div><span className="eyebrow">{store.area}, {store.city}</span><h3><Link to={`/shop/${store.slug}`}>{store.name}</Link></h3></div></div><StoreRating slug={store.slug} /><p className="store-specialty">{store.specialty}</p><div className="store-tags">{store.categories.map(category => <span key={category}>{category}</span>)}</div><p className="store-address"><FiMapPin /><span>{store.address}</span></p><div className="store-distance"><FiNavigation />{distance === undefined ? 'Enable location to see distance' : <><strong>Approx. {formatDistance(distance)} away</strong>
  </>}</div><div className="store-card-actions"><Link className="text-link" to={`/shop/${store.slug}`}>Explore store <FiArrowUpRight /></Link><a href={directionsUrl(store, coordinates)} target="_blank" rel="noopener noreferrer" className="directions-link"><FiNavigation /> Directions</a></div></div></article>
}
