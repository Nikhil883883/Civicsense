export default function FilterBar({ filter, setFilter }) {
  return (
    <div>
      <select onChange={e => setFilter({ ...filter, status: e.target.value })}>
        <option value="">Any Status</option>
        <option>Reported</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
      <select onChange={e => setFilter({ ...filter, category: e.target.value })}>
        <option value="">Any Category</option>
        <option>Roads</option>
        <option>Lighting</option>
        <option>Water Supply</option>
        <option>Cleanliness</option>
        <option>Public Safety</option>
        <option>Obstructions</option>
      </select>
      <select onChange={e => setFilter({ ...filter, distance: e.target.value })}>
        <option value={1}>1km</option>
        <option value={3}>3km</option>
        <option value={5}>5km</option>
      </select>
    </div>
  )
}