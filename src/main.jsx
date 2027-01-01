import { createRoot } from 'react-dom/client'
import './background.css'
import App from './App.jsx'
import Seasonal from './Seasonal.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'
import ChatBot from './ChatBot.jsx'
import SoundEffects from './SoundEffects.jsx'
import './styles.css'
import './theme.css'
import './effects.css'

createRoot(document.getElementById('root')).render(
  <>
    <App />
    <Seasonal />
    <ThemeSwitch />
    <ChatBot />
    <SoundEffects />
  </>
)
