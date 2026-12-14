import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import { Routes, Route, Navigate } from 'react-router'
import Dashboard from './pages/Dashboard'

export const App = () => {
  return (
    <Routes>
      <Route index element={<Home/>}/>
      <Route path="login" element={<Login/>}/>
      <Route path="register" element={<Register/>}/>
      <Route path="dashboard" element={<Dashboard/>}/>

      {/* RUTA COMODIN */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App