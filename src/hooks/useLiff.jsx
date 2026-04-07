import { createContext, useContext, useEffect, useState } from 'react'
import liff from '@line/liff'

const LiffContext = createContext(null)

const LIFF_ID = import.meta.env.VITE_LIFF_ID || 'YOUR_LIFF_ID'

export function LiffProvider({ children }) {
  const [liffState, setLiffState] = useState({
    isReady: false,
    isLoggedIn: false,
    isInClient: false,
    profile: null,
    error: null,
  })

  useEffect(() => {
    const initLiff = async () => {
      try {
        await liff.init({ liffId: LIFF_ID })

        const isLoggedIn = liff.isLoggedIn()
        const isInClient = liff.isInClient()
        let profile = null

        if (isLoggedIn) {
          try {
            profile = await liff.getProfile()
          } catch (e) {
            console.warn('Could not get LIFF profile:', e)
          }
        }

        setLiffState({
          isReady: true,
          isLoggedIn,
          isInClient,
          profile,
          error: null,
        })
      } catch (error) {
        console.error('LIFF init failed:', error)
        setLiffState(prev => ({
          ...prev,
          isReady: true,
          error: error.message,
        }))
      }
    }

    initLiff()
  }, [])

  const login = () => {
    if (!liff.isLoggedIn()) {
      liff.login()
    }
  }

  const logout = () => {
    if (liff.isLoggedIn()) {
      liff.logout()
      window.location.reload()
    }
  }

  const value = {
    ...liffState,
    liff,
    login,
    logout,
  }

  return (
    <LiffContext.Provider value={value}>
      {children}
    </LiffContext.Provider>
  )
}

export function useLiff() {
  const context = useContext(LiffContext)
  if (!context) {
    throw new Error('useLiff must be used within a LiffProvider')
  }
  return context
}
