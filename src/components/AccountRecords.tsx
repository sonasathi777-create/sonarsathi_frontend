import { useEffect, useState } from 'react'
import { FiBell, FiCalendar } from 'react-icons/fi'
import { api } from '../lib/api'

type Visit = { id: string; date: string; time: string; status: string; statusVersion: number }
type Notice = { id: string; type: string; readAt?: string }
export default function AccountRecords() {
  const [visits, setVisits] = useState<Visit[]>([]), [notices, setNotices] = useState<Notice[]>([]), [message, setMessage] = useState('')
  const [page, setPage] = useState(1), [total, setTotal] = useState(0)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    void Promise.all([api<Visit[]>(`/visits/my?page=${page}`, { signal: controller.signal }), api<Notice[]>('/users/me/notifications', { signal: controller.signal })]).then(([bookings, notifications]) => { if (!controller.signal.aborted) { setVisits(bookings.data); setTotal(bookings.pagination?.total || 0); setNotices(notifications.data); setLoaded(true); setMessage('') } }).catch(error => { if (!controller.signal.aborted) setMessage(error.message) })
    return () => controller.abort()
  }, [page])
  return <div className="account-panels"><section className="account-panel"><h2><FiCalendar aria-hidden /> Your visits</h2>{visits.map(visit => <div key={visit.id}><p>{visit.date} at {visit.time} · {visit.status}</p>{['New', 'Contacted', 'Confirmed'].includes(visit.status) && <button onClick={() => { void api<Visit>(`/visits/${visit.id}/cancel`, { method: 'PATCH', body: JSON.stringify({ expectedVersion: visit.statusVersion }) }).then(result => setVisits(previous => previous.map(v => v.id === visit.id ? result.data : v))).catch(error => setMessage(error.message)) }}>Cancel request</button>}</div>)}{!loaded && !message && <p>Loading visits...</p>}{loaded && !visits.length && <p>No visits booked yet.</p>}{total > 20 && <div className="account-pages"><button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button><span> Page {page} </span><button disabled={page * 20 >= total} onClick={() => setPage(p => p + 1)}>Next</button></div>}</section><section className="account-panel"><h2><FiBell aria-hidden /> Your notifications</h2>{!loaded && !message && <p>Loading notifications...</p>}{loaded && !notices.length && <p>You have no notifications.</p>}{notices.map(notice => <p key={notice.id}>{notice.type} {!notice.readAt && <button onClick={() => { void api<Notice>(`/users/me/notifications/${notice.id}`, { method: 'PATCH' }).then(result => setNotices(previous => previous.map(n => n.id === notice.id ? result.data : n))).catch(error => setMessage(error.message)) }}>Mark read</button>}</p>)}</section>{message && <p role="status">{message}</p>}</div>
}
