import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Report from './pages/Report'
import Detail from './pages/Detail'
import Admin from './pages/Admin'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/report' element={<Report />} />
      <Route path='/issue/:id' element={<Detail />} />
      <Route path='/admin' element={<Admin />} />
    </Routes>
  )
}
