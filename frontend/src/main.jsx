import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode is off, so each API call shows once in development.
createRoot(document.getElementById('root')).render(<App />)
