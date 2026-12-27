import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './sakhi/home.css'
import './sakhi/components/Login/login.css'
import './sakhi/components/Login/Profile/profile.css'
import './sakhi/components/Dashboard/dashboard.css'
import './styles/app.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
