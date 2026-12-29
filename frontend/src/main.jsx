import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { BrowserRouter } from 'react-router'
import { AuthProvider } from './context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* EL ROUTER ENVUELE TODO */}
    <BrowserRouter>
      {/* EL AUTHPROVIDER ENVUELVE LA APP*/}
      <AuthProvider>
              <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
