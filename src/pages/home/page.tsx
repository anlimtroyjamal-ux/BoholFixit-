import { useAuth } from '@/context/AuthContext'
import { useEffect, useState } from 'react'

import HeroSection from './components/HeroSection'
import StatsSection from './components/StatsSection'
import HowItWorks from './components/HowItWorks'
import RecentIssues from './components/RecentIssues'
import CTASection from './components/CTASection'
import LoginForm from './components/LoginForm'

export default function HomePage() {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)

  // Auto show modal if not logged in
  useEffect(() => {
    if (!user) {
      setShowAuth(true)
    } else {
      setShowAuth(false)
    }
  }, [user])

  return (
    <main className="relative">

      {/* PAGE CONTENT */}
      <HeroSection />
      <StatsSection />
      <HowItWorks />
      <RecentIssues />
      <CTASection />

      {/* 🔥 AUTH MODAL POPUP */}
      {/* Gi-wagtang na nato ang extra nga <div className="fixed..."> 
        kay ang LoginForm naa na man siyay kaugalingong fixed background!
        Ug labing importante: Gibutangan na nato og onSuccess prop.
      */}
      {showAuth && !user && (
        <LoginForm onSuccess={() => setShowAuth(false)} />
      )}

    </main>
  )
}