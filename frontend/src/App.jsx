import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import { Routes, Route, Navigate } from 'react-router'
import Dashboard from './pages/Dashboard'
import GuestRoute from './components/GuestRoute'
import ProtectedRoute from './components/ProtectedRoute'

export const App = () => {
  return (
    <Routes>
      {/* CUALQUIERA PUEDE ENTRAR */}
      <Route index element={<Home/>}/>

      {/*SOLO PARA QUIENES NO HAN INICIADO SESION */}
      <Route path="login" 
        element={<GuestRoute><Login/></GuestRoute>}/>
      <Route path="register"
        element={<GuestRoute><Register/></GuestRoute>}/>

      {/*SOLO PARA QUIEN SI HAYA INICIADO SESION */}
      <Route path="dashboard" 
        element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>

      {/* RUTA COMODIN */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App