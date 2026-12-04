import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'
import { APP_LOGIN_URL } from './siteConfig'

// Fallback for hosts that ignore public/_redirects (the real redirect there is a 301).
if (/^\/login\/?$/i.test(window.location.pathname)) {
  window.location.replace(APP_LOGIN_URL)
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
