import { FiMapPin } from 'react-icons/fi'
import Select from './ui/Select'
import { citiesInState, popularStates } from '../data/store-profiles'
import { useShop } from '../context/useShop'
import './location-selector.css'

export default function LocationSelector() {
  const { state, setState, city, setCity } = useShop()
  return <div className="location-picker"><span><FiMapPin aria-hidden="true" /> Browse near you</span><label>State / Union territory<Select aria-label="Your state or union territory" value={state} onChange={event => setState(event.target.value)}><option value="all">All India</option>{popularStates.map(value => <option key={value}>{value}</option>)}</Select></label><label>City<Select aria-label="Your city" value={city} onChange={event => setCity(event.target.value)}><option value="all">All cities</option>{citiesInState(state).map(value => <option key={value}>{value}</option>)}</Select></label></div>
}
