import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Seasonal from './Seasonal.jsx'
import ChatBot from './ChatBot.jsx'
import './styles.css'
import './theme.css'
import './effects.css'
import './midnight.css'
import './layout.css'
import './future.css'
import './motion.css'
import Effects from './Effects.jsx'
import LiveBackground from './LiveBackground.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <div className="scene" aria-hidden="true" />
    <LiveBackground />
    <Effects />
    <App />
    <Seasonal />
    <ChatBot />
  </>
)
