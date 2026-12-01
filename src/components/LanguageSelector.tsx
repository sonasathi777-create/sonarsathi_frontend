import { useEffect, useRef, useState } from 'react'
import { FiGlobe } from 'react-icons/fi'
import { mountTranslation } from '../lib/translation'
import './language-selector.css'

export default function LanguageSelector() {
  const container = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (container.current) return mountTranslation(container.current, setError)
  }, [attempt])
  return <div className="language-selector notranslate" translate="no">
    <FiGlobe aria-hidden="true" />
    <div ref={container} aria-label="Website language" />
    {error && <div className="language-error" role="alert">{error} <button type="button" onClick={() => { setError(''); setAttempt(value => value + 1) }}>Retry</button></div>}
  </div>
}
