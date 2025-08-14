import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { HeroUIProvider } from '@heroui/react'
import CounterContextProveder from './context/CounterContext.jsx'
import AuthContextProveder from './context/authContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <HeroUIProvider>
    <CounterContextProveder>
      <AuthContextProveder>
    <App />


      </AuthContextProveder>

    </CounterContextProveder>
  </HeroUIProvider>
  </StrictMode>,
)
