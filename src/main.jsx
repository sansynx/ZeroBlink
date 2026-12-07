import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import App from './App.jsx'

// Wait (briefly) for the real fonts before the first paint so text never
// reflows when they swap in.
const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load('900 1em "Big Shoulders Display Variable"'),
    document.fonts.load('700 1em "JetBrains Mono Variable"'),
  ]),
  new Promise((resolve) => setTimeout(resolve, 2000)),
]).catch(() => {})

fontsReady.then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
