import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { captureReferral } from './referral.js'
import { protectPhotos } from './protectPhotos.js'
import { revealOnScroll } from './reveal.js'

// Remember an invite code from links like /?ref=ABC123 before anything else runs.
captureReferral()
protectPhotos()
revealOnScroll()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
