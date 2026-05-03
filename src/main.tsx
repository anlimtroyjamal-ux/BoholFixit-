import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext' // ✅ I-import kini

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      {/* ✅ I-wrap ang App sa LanguageProvider */}
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </AuthProvider>
  </StrictMode>
)