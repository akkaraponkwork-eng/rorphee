import { Routes, Route } from 'react-router-dom'
import { LiffProvider } from './hooks/useLiff.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DiaryPage from './pages/DiaryPage.jsx'
import LandingPage from './pages/LandingPage.jsx'

function App() {
  return (
    <LiffProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/diary" element={<DiaryPage />} />
      </Routes>
    </LiffProvider>
  )
}

export default App
