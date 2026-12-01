import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiArrowUpRight, FiShoppingBag, FiX } from 'react-icons/fi'
import { HiOutlineBuildingStorefront } from 'react-icons/hi2'
import './welcome-modal.css'

const storageKey = 'sonasathi-welcome-seen'
export default function WelcomeModal() {
  const navigate = useNavigate()
  const dialog = useRef<HTMLDialogElement>(null)
  const [visible, setVisible] = useState(() => {
    try { return localStorage.getItem(storageKey) !== 'true' } catch { return true }
  })
  useEffect(() => {
    if (!visible) return
    const modal = dialog.current
    modal?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { modal?.close(); document.body.style.overflow = previous }
  }, [visible])
  function dismiss(destination?: string) {
    try { localStorage.setItem(storageKey, 'true') } catch { /* Continue when storage is unavailable. */ }
    dialog.current?.close()
    setVisible(false)
    if (destination) navigate(destination)
  }
  return <dialog ref={dialog} className="welcome-modal" aria-labelledby="welcome-title" aria-describedby="welcome-description" onCancel={event => { event.preventDefault(); dismiss() }} onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
    <button type="button" className="welcome-close" aria-label="Close welcome" onClick={() => dismiss()}><FiX /></button>
    <div className="welcome-layout">
      <aside className="welcome-story" aria-label="Blue gemstone earrings on a green leaf">
        <span className="welcome-brand">SonaSathi<span>A CONNECTION THAT SHINES</span></span>
        <div className="welcome-story-copy"><span className="welcome-story-line" /><p>Every precious piece.<br /><em>A personal connection.</em></p><small>Discover the beauty of shopping local.</small></div>
      </aside>
      <div className="welcome-content">
        <span className="welcome-eyebrow">A LITTLE INTRODUCTION</span>
        <h2 id="welcome-title">Welcome to <br /><em>SonaSathi.</em></h2>
        <p id="welcome-description">Beautiful jewellery brings us together.<br />What brings you here today?</p>
        <div className="welcome-choices">
          <button type="button" className="welcome-choice welcome-choice--customer" onClick={() => dismiss('/')}><span className="welcome-choice-icon"><FiShoppingBag aria-hidden="true" /></span><span className="welcome-choice-copy"><strong>I’m a customer</strong><small>Find a piece you’ll love, from a shop near you.</small></span><FiArrowUpRight className="welcome-choice-arrow" aria-hidden="true" /></button>
          <button type="button" className="welcome-choice" onClick={() => dismiss('/become-a-seller')}><span className="welcome-choice-icon"><HiOutlineBuildingStorefront aria-hidden="true" /></span><span className="welcome-choice-copy"><strong>I’m a retailer</strong><small>Bring your collection closer to new customers.</small></span><FiArrowUpRight className="welcome-choice-arrow" aria-hidden="true" /></button>
        </div>
        <button type="button" className="welcome-skip" onClick={() => dismiss()}>Just looking around <span aria-hidden="true">→</span></button>
      </div>
    </div>
  </dialog>
}
