import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from 'primereact/api'
import { QueryProvider } from './lib/queryProvider.tsx'
import 'primereact/resources/themes/lara-light-purple/theme.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider>
      <QueryProvider>
        <App />
      </QueryProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
