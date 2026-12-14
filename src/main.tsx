import { StrictMode } from 'react'
import { createRoot} from 'react-dom/client'
import { App } from './App' 

const rootElement = document.getElementById('root') as HTMLElement
const root = createRoot(rootElement)

if (!root) {
  throw new Error('Root element not found')
}

root.render(
  <StrictMode>
    <App />
  </StrictMode>
)
