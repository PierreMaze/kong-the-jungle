import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (import.meta.env.VITE_PRERENDER === 'true') {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.dispatchEvent(new Event('prerender-ready')))
  })
}
