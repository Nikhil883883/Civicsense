import { useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Detail() {
  const { id } = useParams()
  const { issues, updateStatus, flagIssue } = useApp()
  const issue = issues.find(i => i.id === id)

  return issue ? (
    <div>
      <h2>{issue.title}</h2>
      <p>{issue.desc}</p>
      <p>{issue.category} - {issue.status}</p>
      <p>Reporter: {issue.reporter || 'Anonymous'}</p>
      <button onClick={() => updateStatus(id, 'In Progress')}>Mark In Progress</button>
      <button onClick={() => updateStatus(id, 'Resolved')}>Mark Resolved</button>
      <button onClick={() => flagIssue(id)}>Flag</button>

      <h4>Status Logs</h4>
      <ul>
        {issue.logs.map((l, i) => <li key={i}>{l.status} at {new Date(l.time).toLocaleString()}</li>)}
      </ul>
    </div>
  ) : <p>Not Found</p>
}
