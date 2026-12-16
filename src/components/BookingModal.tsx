import Select from './ui/Select'
import HeadingShine from './ui/HeadingShine'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiCheckCircle, FiX } from 'react-icons/fi'
import { useShop } from '../context/useShop'
import { money } from '../data/catalogue'
import { api } from '../lib/api'

export default function BookingModal() {
  const { booking, setBooking, user } = useShop()
  const [confirmed, setConfirmed] = useState(false), [date, setDate] = useState(''), [slots, setSlots] = useState<{time: string}[]>([])
  const [message, setMessage] = useState(''), [loading, setLoading] = useState(false), [busy, setBusy] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null), attempt = useRef({ payload: '', key: '' })
  useEffect(() => {
    if (booking) { dialog.current?.showModal(); const previous = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = previous } }
    else dialog.current?.close()
  }, [booking])
  useEffect(() => {
    if (!booking?.storeSlug || !date) return
    const controller = new AbortController()
    const timer = setTimeout(() => { setLoading(true); setSlots([])
      void api<{ slots: {time: string}[] }>(`/shops/${booking.storeSlug}/availability?date=${date}`, { signal: controller.signal }).then(result => { if (!controller.signal.aborted) setSlots(result.data.slots) }).catch(error => { if (!controller.signal.aborted) setMessage(error.message) }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    }, 0)
    return () => { clearTimeout(timer); controller.abort() }
  }, [booking, date])
  function close() { if (busy) return; setBooking(null); setConfirmed(false); setDate(''); setSlots([]); setMessage('') }
  return <dialog ref={dialog} className="booking-modal" onCancel={event => { if (busy) event.preventDefault(); else close() }} onClick={event => { if (event.target === event.currentTarget) close() }}><button className="modal-close icon-button" aria-label="Close booking" disabled={busy} onClick={close}><FiX /></button>{booking && (confirmed ? <div className="confirmation"><FiCheckCircle /><div className="eyebrow">YOUR NEXT PRECIOUS MOMENT</div><h2><HeadingShine>Your visit request is saved.</HeadingShine></h2><p>Your request has reached {booking.store}. Check your account for confirmation and updates.</p><button className="button" onClick={close}>Keep exploring <FiArrowUpRight /></button></div> : <><div className="eyebrow">SEE IT. FEEL IT. FALL IN LOVE.</div><h2><HeadingShine>Plan your <em>store visit.</em></HeadingShine></h2><div className="booking-product"><img src={(booking.image) || undefined} alt={booking.name} /><div><h3>{booking.name}</h3><p>{booking.store} - {booking.city}</p><strong>{money(booking.price)}</strong></div></div>{user?.role !== 'customer' ? <p><Link to="/login" onClick={close}>Sign in with a customer account</Link> to request a visit.</p> : <form onSubmit={event => {
    event.preventDefault(); if (!booking.mongoId) return
    const data = new FormData(event.currentTarget)
    const payload = JSON.stringify({ productId: booking.mongoId, customerName: data.get('name'), mobile: data.get('phone'), email: data.get('email'), date, time: data.get('time'), message: '' })
    if (attempt.current.payload !== payload) attempt.current = { payload, key: crypto.randomUUID() }
    setBusy(true); setMessage('')
    void api('/visits', { method: 'POST', headers: { 'Idempotency-Key': attempt.current.key }, body: payload }).then(() => setConfirmed(true)).catch(error => setMessage(error.message)).finally(() => setBusy(false))
  }}><label>Your name<input name="name" autoComplete="name" required defaultValue={user.name} maxLength={200} /></label><label>Email<input name="email" type="email" autoComplete="email" required defaultValue={user.email} /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" pattern="[0-9+ ()-]{7,20}" required /></label><div className="form-row"><label>Preferred date<input aria-label="Preferred date" type="date" value={date} onChange={event => { setDate(event.target.value); setSlots([]); setMessage('') }} min={new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())} required /></label><label>Available time<Select aria-label="Available time" name="time" required defaultValue="" disabled={loading || !slots.length}><option value="" disabled>{loading ? 'Loading times...' : 'Select time'}</option>{slots.map(slot => <option key={slot.time} value={slot.time}>{slot.time}</option>)}</Select></label></div>{date && !loading && !slots.length && <p role="status">No appointment slots are available on this date.</p>}{message && <p role="alert">{message}</p>}<p className="form-note">Times use Asia/Kolkata. The jeweller will confirm your request.</p><button className="button" type="submit" disabled={busy || !slots.length || !booking.mongoId}>{busy ? 'Sending...' : 'Request store visit'} <FiArrowUpRight /></button></form>}</>)}</dialog>
}
