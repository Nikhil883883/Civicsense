import MapView from '../components/MapView'
import ListSection from '../components/ListSection'
import FilterBar from '../components/FilterBar'
import { useState, useEffect } from 'react'

export default function Home() {
  const [filter, setFilter] = useState({ status: '', category: '', distance: 5 })
  const [location, setLocation] = useState([30.7046, 76.7179])

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(p => {
      setLocation([p.coords.latitude, p.coords.longitude])
    })
  }, [])

  return (
    <div>
      <a href="/report">Report Issue</a> | <a href="/admin">Admin</a>
      <FilterBar filter={filter} setFilter={setFilter} />
      <MapView filter={filter} userLoc={location} />
      <ListSection filter={filter} userLoc={location} />
    </div>
  )
}
