import { useCatalogue } from '../context/catalogue-state'
import HeadingShine from './ui/HeadingShine'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import ProductCard from './ProductCard'
import { useShop } from '../context/useShop'
import { matchesLocation } from '../data/store-profiles'
import CatalogueSkeleton, { SkeletonTabs } from './CatalogueSkeleton'
export default function Collections() {
  const { products, jewelleryCategories, loading, categories } = useCatalogue()
  const { state, city } = useShop()
  const localProducts = products.filter(product => matchesLocation(product, state, city))
  const availableCategories = new Set(categories)
  const localCategories = jewelleryCategories.filter(category => availableCategories.has(category.name))
  const location = city !== 'all' ? `${city}, ${state}` : state !== 'all' ? state : 'India'
  return <section className="section container" id="collections"><div className="section-heading">
    <div>
      <div className="eyebrow">A LITTLE SOMETHING FOR EVERY YOU</div>
      <h2><HeadingShine>Find your kind of <em>beautiful.</em></HeadingShine></h2>
      <p aria-live="polite">Jewellery from shops {state === 'all' ? 'across India' : `in ${location}`}.</p>
      </div>
      <Link className="text-link" to="/jewellery">View all jewellery <FiArrowUpRight /></Link>
      </div>
      {loading ? <><SkeletonTabs /><CatalogueSkeleton /></> : <><div className="category-tabs home-category-links" aria-label="Explore collections">
        <Link className="active" to="/jewellery">All jewellery</Link>
        {localCategories.slice(0, 6).map(category => <Link key={category.slug} to={`/jewellery/${category.slug}`}>{category.name}</Link>)}
        </div><div className="product-grid">{localProducts.slice(0, 6).map(product => <ProductCard key={product.id} product={product} />)}
        </div></>}
        {!loading && !localProducts.length && <p className="empty-state">No jewellery is listed for this location yet. Choose another state or city to explore.</p>}
        {localProducts.some(product => product.isDemo) && <p className="catalogue-note">This selection includes sample designs with indicative prices.</p>}
    </section>
}
