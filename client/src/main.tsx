import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
const isUnderBasePath =
  basePath &&
  (window.location.pathname === basePath || window.location.pathname.startsWith(`${basePath}/`))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={isUnderBasePath ? basePath : undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (import.meta.env.VITE_PRERENDER === 'true') {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.dispatchEvent(new Event('prerender-ready')))
  })
}
