import CatalogueSkeleton from './CatalogueSkeleton'
import { useCatalogue } from '../context/catalogue-state'
import { matchesLocation } from '../data/store-profiles'
import { CoverFlowCarousel } from './ui/3-d-coverflow-carousel'
import { useShop } from '../context/useShop'


export default function FeaturedCarousel() {
  const { products, loading } = useCatalogue()
  const { state, city } = useShop()
  const localProducts = state === 'all' && city === 'all' ? products.slice(0, 5) : products.filter(product => matchesLocation(product, state, city)).slice(0, 5)
  const items = localProducts.map(product => {
  return {
    tag: product.tag,
    titleLine1: product.name,
    titleLine2: product.category,
    desc: 'A little inspiration for your next visit. Discover the design and meet your jeweller.',
    img: product.alternateImage || product.image,
    ctaText: 'Explore design',
    ctaUrl: `/product/${product.id}`,
  }
})

  if (loading) return <section className="container section"><CatalogueSkeleton count={3} label="Loading featured jewellery" /></section>
  return items.length ? <CoverFlowCarousel items={items} /> : null
}
