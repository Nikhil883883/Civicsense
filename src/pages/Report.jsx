import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

export default function Report() {
  const [form, setForm] = useState({
    title: '', desc: '', category: '', images: [], reporter: '',
    location: { lat: 30.7, lng: 76.7 }
  })
  const { reportIssue } = useApp()
  const navigate = useNavigate()

  const submit = () => {
    reportIssue(form)
    navigate('/')
  }

  return (
    <div>
      <input onChange={e => setForm({ ...form, title: e.target.value })} placeholder='Title' />
      <textarea onChange={e => setForm({ ...form, desc: e.target.value })} placeholder='Desc' />
      <select onChange={e => setForm({ ...form, category: e.target.value })}>
        <option>Choose</option>
        <option>Roads</option>
        <option>Lighting</option>
        <option>Water Supply</option>
        <option>Cleanliness</option>
        <option>Public Safety</option>
        <option>Obstructions</option>
      </select>
      <input type='text' placeholder='Your Email (optional)' onChange={e => setForm({ ...form, reporter: e.target.value })} />
      <button onClick={submit}>Submit</button>
    </div>
  )
}