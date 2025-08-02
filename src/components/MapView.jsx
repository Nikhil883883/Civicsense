import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { useApp } from '../context/AppContext'

export default function MapView({ filter, userLoc }) {
  const { issues } = useApp()

  const nearby = issues.filter(i => {
    const dx = i.location.lat - userLoc[0]
    const dy = i.location.lng - userLoc[1]
    const d = Math.sqrt(dx * dx + dy * dy) * 111
    return d <= filter.distance && !i.hidden
  })

  return (
    <MapContainer center={userLoc} zoom={13} style={{ height: 300 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {nearby.map(i => (
        <Marker key={i.id} position={[i.location.lat, i.location.lng]}>
          <Popup>{i.title}</Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}