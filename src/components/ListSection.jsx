import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function ListSection({ filter, userLoc }) {
  const { issues } = useApp()

  const filtered = issues.filter(i => {
    const dist = getDistance(userLoc[0], userLoc[1], i.location.lat, i.location.lng)
    return !i.hidden &&
      (!filter.status || i.status === filter.status) &&
      (!filter.category || i.category === filter.category) &&
      dist <= filter.distance
  })

  return (
    <ul>
      {filtered.map(i => (
        <li key={i.id}><Link to={`/issue/${i.id}`}>{i.title} ({i.status})</Link></li>
      ))}
    </ul>
  )
}
