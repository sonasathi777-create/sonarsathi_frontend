import { useCatalogue } from '../context/catalogue-state'
import { useEffect, useState } from 'react'
import { FiMapPin } from 'react-icons/fi'
import { useLocationState } from '../context/useLocation'
import { useShop } from '../context/useShop'
import './location-gate.css'
import { distanceKm } from '../data/stores'

export default function LocationGate() {
  const { indianStates } = useCatalogue()
  const { coordinates, status, clear } = useLocationState()
  const { state: savedState, city: savedCity, setLocation } = useShop()
  const [selectedState, setSelectedState] = useState('')
  const [selectedCity, setSelectedCity] = useState('')

  useEffect(() => {
    if (savedState && savedCity) return
    if (status !== 'ready' || !coordinates) return
    const nearest = indianStates.flatMap(state => state.cities.map(city => ({ state: state.name, city, distance: distanceKm(coordinates, city) }))).filter(item => item.distance <= 500).sort((a, b) => a.distance - b.distance)[0]
    if (nearest) setLocation(nearest.state, nearest.city.name)
  }, [coordinates, status, setLocation, savedState, savedCity, indianStates])

  useEffect(() => {
    if (savedState && savedCity) return
    document.body.classList.add('location-gate-open')
    return () => document.body.classList.remove('location-gate-open')
  }, [savedState, savedCity])

  if (savedState && savedCity) return null
  const cities = indianStates.find(item => item.name === selectedState)?.cities ?? []

  function continueWithSelection() {
    if (!selectedState || !selectedCity) return
    if (status === 'loading') clear()
    setLocation(selectedState, selectedCity)
  }

  return <div className="location-gate-backdrop">
    <section className="location-gate" role="dialog" aria-modal="true" aria-labelledby="location-gate-title" aria-describedby="location-gate-description">
      <span className="location-gate-icon"><FiMapPin aria-hidden="true" /></span>
      <p className="location-gate-eyebrow">A LITTLE CLOSER TO HOME</p>
      <h1 id="location-gate-title">Choose your location</h1>
      <p className="location-gate-description" id="location-gate-description">{status === 'error' ? 'We could not access your location. Select your state and city to continue.' : 'We are checking your location. You can also choose your state and city.'}</p>
      <label className="location-gate-field">
        <span>State</span>
        <select value={selectedState} onChange={event => { setSelectedState(event.target.value); setSelectedCity('') }}>
          <option value="" disabled>Select a state</option>
          {indianStates.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
        </select>
      </label>
      <label className="location-gate-field">
        <span>City</span>
        <select value={selectedCity} disabled={!selectedState} onChange={event => setSelectedCity(event.target.value)}>
          <option value="" disabled>Select a city</option>
          {cities.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
        </select>
      </label>
      <button className="button location-gate-continue" type="button" disabled={!selectedState || !selectedCity} onClick={continueWithSelection}>Continue</button>
    </section>
  </div>
}
