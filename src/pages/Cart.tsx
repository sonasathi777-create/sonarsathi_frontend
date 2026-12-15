import HeadingShine from '../components/ui/HeadingShine'
import { Link } from 'react-router-dom'
import { FiShoppingCart } from 'react-icons/fi'
import ShoppingPage from './ShoppingPage'
import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { money } from '../data/catalogue'

type Item = { productId: string; quantity: number; product: { id: string; name: string; actualPrice: number; offerAmount: number } | null }
export default function Cart() {
  const [items, setItems] = useState<Item[]>([]), [loading, setLoading] = useState(true), [message, setMessage] = useState('')
  useEffect(() => { const controller = new AbortController(); void api<{ items: Item[] }>('/cart', { signal: controller.signal }).then(result => { if (!controller.signal.aborted) setItems(result.data.items) }).catch(error => { if (!controller.signal.aborted) setMessage(error.message) }).finally(() => { if (!controller.signal.aborted) setLoading(false) }); return () => controller.abort() }, [])
  return <ShoppingPage eyebrow="YOUR NEXT LITTLE TREASURE" title="Your cart" description="Save an enquiry collection and complete your purchase in store.">{message && <p role="status">{message} <Link to="/login">Sign in</Link></p>}{loading ? <p role="status">Loading your collection...</p> : items.length ? <section className="shopping-panel">{items.map(item => <article key={item.productId}><h2>{item.product?.name || 'Design unavailable'}</h2>{item.product && <p>{money(item.product.actualPrice - item.product.offerAmount)} - <Link to={`/product/${item.productId}`}>View design</Link></p>}<label>Quantity<input type="number" min="1" max="100" value={item.quantity} onChange={event => { const quantity = Number(event.target.value); if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) return; void api<{ items: Item[] }>(`/cart/items/${item.productId}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }).then(result => setItems(result.data.items)).catch(error => setMessage(error.message)) }} /></label><button onClick={() => { void api(`/cart/items/${item.productId}`, { method: 'DELETE' }).then(() => setItems(previous => previous.filter(i => i.productId !== item.productId))).catch(error => setMessage(error.message)) }}>Remove</button></article>)}<p>Prices are indicative. No payment or purchase commitment is created.</p></section> : <div className="shopping-panel shopping-empty"><FiShoppingCart aria-hidden="true" /><h2><HeadingShine>Your cart is empty.</HeadingShine></h2><p>Save designs you love and plan a visit to try them with your jeweller.</p><Link to="/jewellery" className="button">Explore jewellery</Link><Link to="/jewellery?saved=true" className="text-link">View saved designs</Link></div>}</ShoppingPage>
}
