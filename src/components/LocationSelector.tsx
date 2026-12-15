import { useRef, useState } from 'react'
import { useCatalogue } from '../context/catalogue-state'
import { FiMapPin } from 'react-icons/fi'
import Select from './ui/Select'
import { useShop } from '../context/useShop'
import { useLocationState } from '../context/useLocation'
import { distanceKm } from '../data/stores'
import './location-selector.css'

export default function LocationSelector() {
  const { popularStates, citiesInState, indianStates, loading } = useCatalogue()
  const { state, setState, city, setCity, setLocation } = useShop()
  const { locate, clear, status } = useLocationState()
  const request = useRef(0)
  const [message, setMessage] = useState('')
  async function browseNearby() {
    const current = ++request.current
    setMessage('')
    const coordinates = await locate()
    if (current !== request.current) return
    if (!coordinates) { setMessage('Could not access your location. Check browser permission or choose a state and city below.'); return }
    const nearest = indianStates.flatMap(region => region.cities.map(city => ({ state: region.name, city: city.name, distance: distanceKm(coordinates, city) }))).filter(item => item.distance <= 100).sort((a, b) => a.distance - b.distance)[0]
    if (!nearest) { setMessage('No available city was found within 100 km. Choose a state and city to explore.'); return }
    setLocation(nearest.state, nearest.city)
    setMessage(`Browsing ${nearest.city}, ${nearest.state}, the nearest available city (about ${Math.round(nearest.distance)} km away). You can change it below.`)
  }
  function manualChange() { request.current++; clear(); setMessage('') }
  return <div className="location-picker">
    <button className="browse-nearby" type="button" disabled={loading || status === 'loading'} onClick={() => void browseNearby()}><FiMapPin aria-hidden="true" />{status === 'loading' ? 'Finding your location…' : 'Browse near you'}</button>
    <label>State / Union territory<Select aria-label="Your state or union territory" value={state} onChange={event => { manualChange(); setState(event.target.value) }}><option value="all">All India</option>{popularStates.map(value => <option key={value}>{value}</option>)}</Select></label>
    <label>City<Select aria-label="Your city" value={city} onChange={event => { manualChange(); setCity(event.target.value) }}><option value="all">All cities</option>{citiesInState(state).map(value => <option key={value}>{value}</option>)}</Select></label>
    {message && <p className="location-feedback" role="status">{message}</p>}
  </div>
}
