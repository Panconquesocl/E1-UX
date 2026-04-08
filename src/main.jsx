import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import HelloWorld from './HelloWorld.jsx'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <HelloWorld /> */}
    <App />

  </StrictMode>,
)
