import { useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LocationContext } from './useLocation'
import type { LocationState } from './useLocation'
import type { Coordinates } from '../data/stores'
export default function LocationProvider({ children }: { children: ReactNode }) {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null)
  const [accuracy, setAccuracy] = useState<number | null>(null)
  const [status, setStatus] = useState<LocationState['status']>('idle')
  const [error, setError] = useState('')
  const requestId = useRef(0)
  function clear() { requestId.current++; setCoordinates(null); setAccuracy(null); setStatus('idle'); setError('') }
  const locate = useCallback((): Promise<Coordinates | null> => {
    if (!navigator.geolocation) { setError('This browser does not support location. You can still browse every store.'); setStatus('error'); return Promise.resolve(null) }
    const currentRequest = ++requestId.current
    setStatus('loading'); setError('')
    return new Promise(resolve => navigator.geolocation.getCurrentPosition(position => {
      if (currentRequest !== requestId.current) { resolve(null); return }
      setCoordinates({ lat: position.coords.latitude, lng: position.coords.longitude }); setAccuracy(position.coords.accuracy); setStatus('ready'); resolve({ lat: position.coords.latitude, lng: position.coords.longitude })
    }, issue => {
      if (currentRequest !== requestId.current) { resolve(null); return }
      setStatus('error')
      setError(issue.code === 1 ? 'Location permission was denied. Enable it in your browser settings and try again, or browse all stores below.' : issue.code === 3 ? 'Finding your location timed out. Please try again.' : 'Your location is unavailable right now. Please try again or browse all stores.')
          resolve(null)
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }))
  }, [])
  return <LocationContext.Provider value={{ coordinates, accuracy, status, error, locate, clear }}>{children}</LocationContext.Provider>
}
