import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { preloadPage } from './routes.jsx'
import './index.css'
import './design/v3.css'

const container = document.getElementById('root')

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Routes are prerendered at build time (see prerender.js), so in production the
// container already holds real markup and we hydrate it. During `vite dev`
// it is empty and we mount normally.
function start() {
  if (container.hasChildNodes()) {
    hydrateRoot(container, app)
  } else {
    createRoot(container).render(app)
  }
}

// After we publish, a tab opened earlier can ask for page code that no longer exists. Reload to get
// the new version, at most once every 10 seconds so a bad connection cannot cause a loop.
window.addEventListener('vite:preloadError', () => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('reloaded-at') || 0) < 10000) return
    sessionStorage.setItem('reloaded-at', Date.now())
  } catch {
    return
  }
  window.location.reload()
})

preloadPage(window.location.pathname).then(start, start)
