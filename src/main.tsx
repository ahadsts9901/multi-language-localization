import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GTProvider } from "gt-react";
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GTProvider
      locales={['en', 'fr', 'zh']}
    >
      <App />
    </GTProvider>
  </StrictMode>,
)
