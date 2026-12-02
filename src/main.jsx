import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import 'lenis/dist/lenis.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import StoreProvider from './context/StoreProvider.jsx'
import TransitionProvider from './context/TransitionProvider.jsx'
import './index.css'

window.history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <TransitionProvider>
          <App />
        </TransitionProvider>
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
