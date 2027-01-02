import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Seasonal from './Seasonal.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'
import ChatBot from './ChatBot.jsx'
import SoundEffects from './SoundEffects.jsx'
import './styles.css'
import './theme.css'
import './effects.css'
import './midnight.css'
import LiveBackground from './LiveBackground.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <div className="scene" aria-hidden="true" />
    <LiveBackground />
    <App />
    <Seasonal />
    <ThemeSwitch />
    <ChatBot />
    <SoundEffects />
  </>
)
