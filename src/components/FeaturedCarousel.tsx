import { matchesLocation } from '../data/store-profiles'
import { CoverFlowCarousel } from './ui/3-d-coverflow-carousel'
import { useShop } from '../context/useShop'
import { products } from '../data/catalogue'

const featuredIds = [1, 2, 3, 4, 6]
export default function FeaturedCarousel() {
  const { state, city } = useShop()
  const localProducts = state === 'all' && city === 'all' ? featuredIds.map(id => products.find(product => product.id === id)!) : products.filter(product => matchesLocation(product, state, city)).slice(0, 5)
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

  return <CoverFlowCarousel items={items} />
}
