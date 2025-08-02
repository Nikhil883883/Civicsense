import { useApp } from '../context/AppContext'

export default function Admin() {
  const { issues, banUser, bannedUsers } = useApp()

  const topCategory = () => {
    const count = {}
    issues.forEach(i => {
      if (!count[i.category]) count[i.category] = 0
      count[i.category]++
    })
    return Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0]
  }

  return (
    <div>
      <h2>Admin</h2>
      <p>Total Issues: {issues.length}</p>
      <p>Top Category: {topCategory()}</p>
      <input onBlur={e => banUser(e.target.value)} placeholder='Ban reporter email' />
      <p>Banned Users: {bannedUsers.join(', ')}</p>
    </div>
  )
}
