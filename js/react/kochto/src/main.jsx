import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TestCount } from './component/TestCount.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <TestCount />
  </StrictMode>,
)
