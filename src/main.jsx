import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/arvo/700.css'
import '@fontsource-variable/josefin-sans'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
