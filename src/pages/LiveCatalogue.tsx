import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, type ApiUser } from '../lib/api'
import { money } from '../data/catalogue'
import { SignOutButton } from '@clerk/react'
import { clerkEnabled } from '../lib/auth'

type Product = { id: string; name: string; category: string; actualPrice: number; offerAmount: number; images: string[] }
type Visit = { id: string; customerName: string; date: string; time: string; status: string }

export default function LiveCatalogue() {
  const [products, setProducts] = useState<Product[]>([])
  const [user, setUser] = useState<ApiUser | null>(null)
  const [visits, setVisits] = useState<Visit[]>([])
  const [selected, setSelected] = useState<Product | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const attempt = useRef({ payload: '', key: '' })
  useEffect(() => {
    let active = true
    api<Product[]>(`/products?page=${page}`).then(result => { if (active) { setProducts(result.data); setHasMore(result.data.length === 20) } })
      .catch(error => { if (active) setMessage(error.message) }).finally(() => { if (active) setLoading(false) })
    api<ApiUser>('/auth/me').then(async result => {
      if (!active) return
      setUser(result.data)
      if (result.data.role === 'customer') {
        const bookings = await api<Visit[]>('/visits?limit=100')
        if (active) setVisits(bookings.data)
      }
    }).catch(() => { if (active) { setUser(null); setVisits([]) } })
    return () => { active = false }
  }, [page])

  async function book(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selected) return
    const data = new FormData(event.currentTarget)
    const payload = JSON.stringify({ productId: selected.id, customerName: data.get('customerName'), email: data.get('email'), mobile: data.get('mobile'), date: data.get('date'), time: data.get('time'), message: data.get('message') })
    if (attempt.current.payload !== payload) attempt.current = { payload, key: crypto.randomUUID() }
    setBusy(true); setMessage('')
    try {
      await api('/visits', { method: 'POST', headers: { 'Idempotency-Key': attempt.current.key }, body: payload })
      setSelected(null); setMessage('Your visit request was sent. The jeweller will confirm availability.')
      setVisits((await api<Visit[]>('/visits?limit=100')).data)
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not send your request') }
    finally { setBusy(false) }
  }

  return <section className="container section">
    <div className="eyebrow">FROM OUR JEWELLERS</div><h1>Explore the live collection</h1>
    <p>This collection comes from our jewellers. <Link to="/jewellery">Explore the sample collection</Link></p>
    {user ? <p>Welcome, {user.name}. {clerkEnabled ? <SignOutButton redirectUrl="/">Sign out</SignOutButton> : <button disabled={busy} onClick={async () => {
      setBusy(true)
      try { await api('/auth/logout', { method: 'POST' }); setUser(null); setVisits([]); setSelected(null); setMessage('Signed out') }
      catch (error) { setMessage(error instanceof Error ? error.message : 'Could not sign out') }
      finally { setBusy(false) }
    }}>Sign out</button>}</p> : <p><Link to="/login">Sign in</Link> to request a store visit.</p>}
    {message && <p role="status">{message}</p>}
    {loading ? <p>Loading collection…</p> : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginTop: 24 }}>{products.map(product => <article key={product.id} style={{ border: '1px solid #e5ddd0', borderRadius: 16, padding: 20 }}>
      {product.images[0] && <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: 220, objectFit: 'cover' }} />}
      <p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p>{money(product.actualPrice - product.offerAmount)}</p>
      {user?.role === 'customer' && <button className="button" onClick={() => setSelected(product)}>Request a visit</button>}
    </article>)}</div>}
    {!loading && !products.length && <p>No published products yet. Please check back soon.</p>}
    <div style={{ display: 'flex', gap: 16, marginTop: 24 }}><button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button><span>Page {page}</span><button disabled={!hasMore} onClick={() => setPage(p => p + 1)}>Next</button></div>
    {selected && <form className="auth-form" style={{ maxWidth: 500, marginTop: 32 }} onSubmit={book}>
      <h2>Visit to see {selected.name}</h2>
      <label>Your name<input name="customerName" defaultValue={user?.name} required maxLength={200} /></label>
      <label>Email<input name="email" type="email" defaultValue={user?.email} required /></label>
      <label>Mobile<input name="mobile" type="tel" required pattern="[0-9+ ()-]{7,20}" /></label>
      <label>Date<input name="date" type="date" required min={new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())} /></label>
      <label>Time<input name="time" type="time" required /></label>
      <label>Message<textarea name="message" maxLength={2000} /></label>
      <p>Requests are subject to the jeweller’s confirmation.</p><button className="button" disabled={busy}>Send visit request</button><button type="button" disabled={busy} onClick={() => setSelected(null)}>Cancel</button>
    </form>}
    {user?.role === 'customer' && <section style={{ marginTop: 32 }}><h2>Your latest visits</h2>{visits.length ? visits.map(visit => <p key={visit.id}>{visit.date} at {visit.time} · {visit.status}</p>) : <p>No visit requests yet.</p>}</section>}
  </section>
}
