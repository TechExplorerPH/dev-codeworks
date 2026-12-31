import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Seasonal from './Seasonal.jsx'
import './styles.css'
import './effects.css'

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Seasonal />
  </>
)
