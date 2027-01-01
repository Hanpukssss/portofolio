import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './motion.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App pathname={location.pathname} /></StrictMode>

// The static gallery contains all projects. Filtered URLs need their own first render.
if (root.hasChildNodes() && !new URLSearchParams(location.search).has('kategori')) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
