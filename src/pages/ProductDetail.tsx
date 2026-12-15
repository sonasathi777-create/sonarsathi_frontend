import CatalogueSkeleton from '../components/CatalogueSkeleton'
import { api } from '../lib/api'
import { useCatalogue } from '../context/catalogue-state'
import ProductGallery from '../components/ProductGallery'
import PriceBreakdown from '../components/PriceBreakdown'
import HeadingShine from '../components/ui/HeadingShine'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiCalendar, FiCopy, FiHeart, FiMapPin, FiNavigation, FiPhone, FiShare2 } from 'react-icons/fi'
import { money } from '../data/catalogue'
import { categoryPath } from '../data/categories'
import { directionsUrl, distanceKm, formatDistance } from '../data/stores'
import { useShop } from '../context/useShop'
import { useLocationState } from '../context/useLocation'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { products, stores, jewelleryCategories, loading } = useCatalogue()
  const { productId } = useParams()
  const product = products.find(item => String(item.id) === productId || item.mongoId === productId)
  const { wishlist, toggleWishlist, setBooking, setCity } = useShop()
  const { coordinates } = useLocationState()
  const [shareStatus, setShareStatus] = useState('')
  const [copyFallback, setCopyFallback] = useState(false)
  if (loading) return <section className="container section"><CatalogueSkeleton kind="product" count={1} label="Loading jewellery" /></section>
  if (!product) return <section className="container section empty-state"><h1><HeadingShine>Jewellery not found.</HeadingShine></h1><p>This design may have moved. Discover something else you love.</p><Link className="button" to="/jewellery">Explore all jewellery <FiArrowUpRight /></Link></section>
  const store = stores.find(item => item.slug === product.storeSlug)
  const category = jewelleryCategories.find(item => item.name === product.category)
  const saved = wishlist.includes(product.mongoId ?? product.id)
  const metal = product.metal ?? 'Gold'
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3)
  const url = `${window.location.origin}/product/${product.id}`
  const distance = coordinates && store ? distanceKm(coordinates, store) : undefined
  function book() { setCity(store?.city ?? 'Kolkata'); setBooking(product!) }
  async function copyLink() {
    try { await navigator.clipboard.writeText(url); setShareStatus('Jewellery link copied. Ready to share.'); setCopyFallback(false) }
    catch { setCopyFallback(true); setShareStatus('Select and copy the link below to share this design.') }
  }
  async function share() {
    if (!navigator.share) { await copyLink(); return }
    try { await navigator.share({ title: product!.name, text: `Discover ${product!.name} at ${product!.store}`, url }); setShareStatus('Share dialog opened.') }
    catch (error) { if (!(error instanceof DOMException && error.name === 'AbortError')) await copyLink() }
  }
  return <section className="container jewellery-detail"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/jewellery">Jewellery</Link><span>/</span><Link to={categoryPath(product.category)}>{product.category}</Link><span>/</span><span>{product.name}</span></div><div className="jewellery-detail-layout"><ProductGallery key={product.id} product={product} /><div className="jewellery-information"><Link className="eyebrow" to={categoryPath(product.category)}>{product.category} COLLECTION <FiArrowUpRight /></Link><h1><HeadingShine>{product.name}</HeadingShine></h1><p className="design-reference">Design reference: SS-{String(product.id).padStart(4, '0')} · Sample catalogue</p><div className="jewellery-price"><strong>{money(product.price)}</strong><span>Indicative total price</span></div><p className="jewellery-description">{product.description || category?.description} This {product.purity} {metal.toLowerCase()} design is listed by {product.store}. Discover the details in person and choose a piece that feels like you.</p><dl className="jewellery-specifications"><div><dt>Metal</dt><dd>{metal}</dd></div><div><dt>Purity</dt><dd>{product.purity}{metal === 'Silver' ? ' Silver' : ' Gold'}</dd></div><div><dt>Listed weight</dt><dd>{product.weight} g</dd></div><div><dt>Category</dt><dd>{product.category}</dd></div></dl><PriceBreakdown product={product} /><div className="jewellery-primary-actions"><button className="button" onClick={book}><FiCalendar /> Plan a store visit <FiArrowUpRight /></button><button className={`detail-wishlist ${saved ? 'is-saved' : ''}`} aria-pressed={saved} onClick={() => toggleWishlist(product.mongoId ?? product.id)}><FiHeart />{saved ? 'Saved' : 'Save design'}</button></div><div className="jewellery-share-actions"><button onClick={() => { if (!product.mongoId) return; void api('/cart/items', { method: 'POST', body: JSON.stringify({ productId: product.mongoId, quantity: 1 }) }).then(() => setShareStatus('Design saved to your enquiry collection.')).catch(error => setShareStatus(error.message)) }}>Add to enquiry cart</button><button onClick={share}><FiShare2 /> Share design</button><button onClick={copyLink}><FiCopy /> Copy link</button></div><p className="jewellery-share-status" role="status">{shareStatus}</p>{copyFallback && <input className="share-url" aria-label="Jewellery share URL" value={url} readOnly onFocus={event => event.target.select()} />}<div className="jewellery-store-panel"><div className="eyebrow">MEET THE JEWELLER</div><h2><HeadingShine>{product.store}</HeadingShine></h2>{store && <><p><FiMapPin /><span>{store.address}</span></p><p className="jewellery-store-phone"><FiPhone aria-hidden="true" />{store.phone ? store.phoneIsDemo ? <span><span translate="no">{store.phone}</span> <small>(Demo number)</small></span> : <a href={`tel:${store.phone.replace(/[^+0-9]/g, '')}`} aria-label={`Call ${store.name} at ${store.phone}`} translate="no">{store.phone}</a> : <span>Phone number not provided</span>}</p>{distance !== undefined && <p className="detail-distance"><FiNavigation />Approx. {formatDistance(distance)} away</p>}<div><Link className="text-link" to={`/shop/${store.slug}`}>Explore store <FiArrowUpRight /></Link><a className="directions-link" href={directionsUrl(store, coordinates)} target="_blank" rel="noopener noreferrer"><FiNavigation /> Directions</a></div></>}</div></div></div><div className="jewellery-detail-sections"><section><div className="eyebrow">THE LITTLE DETAILS</div><h2><HeadingShine>A little clarity.<br /><em>A more thoughtful choice.</em></HeadingShine></h2></section><div className="jewellery-accordions"><details open><summary>About this design<span>+</span></summary><p>{product.name} belongs to our {product.category.toLowerCase()} edit. The listed metal is {metal.toLowerCase()}, with {product.purity} purity and a sample weight of {product.weight} g. Images, specifications, and prices are illustrative. Confirm exact dimensions, sizing, gemstone details, and availability directly with the jeweller.</p></details><details><summary>Pricing and authenticity<span>+</span></summary><p>{money(product.price)} is an indicative sample total. The price breakdown uses illustrative making charges and GST to allocate the listed total. Its derived metal rate is not live; stone charges are included for selected designs. Ask the store for a final itemised price and applicable hallmark or HUID verification before purchasing.</p></details><details><summary>Care for your jewellery<span>+</span></summary><p>Store each piece separately in a soft pouch. Avoid perfume, harsh cleaning agents, and wearing jewellery during strenuous activities. Ask your jeweller for care instructions suited to the actual metal, finish, and stones.</p></details><details><summary>Visiting the store<span>+</span></summary><p>Use Plan a store visit to preview the booking form for {product.store}. This is a demo: no appointment is sent to the store. Directions opens the supplied address in Google Maps. Confirm real store availability, opening hours, and any return or exchange policy before visiting.</p></details></div></div>{related.length > 0 && <section className="related-jewellery"><div className="section-heading"><div><div className="eyebrow">A LITTLE MORE TO FALL FOR</div><h2><HeadingShine>More {product.category.toLowerCase()}. <em>More possibilities.</em></HeadingShine></h2></div><Link className="text-link" to={categoryPath(product.category)}>Explore the collection <FiArrowUpRight /></Link></div><div className="product-grid">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>}<Link className="text-link jewellery-back" to={categoryPath(product.category)}><FiArrowLeft /> Back to {product.category.toLowerCase()}</Link></section>
}
