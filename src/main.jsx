import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/App'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h2>Hello...some tough learning is about to happen!!!!</h2>
    <App />
  </StrictMode>,
)
