import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut as fbSignOut } from 'firebase/auth'
import { firebaseConfigured, getFirebaseAuth, googleProvider } from './firebase'

export interface AppUser {
  uid: string
  name: string
  email: string
  photoURL: string | null
  demo?: boolean
}

interface AuthCtx {
  user: AppUser | null
  loading: boolean
  error: string | null
  signInWithGoogle: () => Promise<void>
  /** Only available when Firebase isn't configured (local development). */
  signInDemo: () => void
  signOut: () => Promise<void>
}

const Ctx = createContext<AuthCtx | null>(null)
const DEMO_KEY = 'fretwise.demoUser'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const auth = getFirebaseAuth()
    if (!auth) {
      // Dev fallback: remember a local demo session.
      const saved = localStorage.getItem(DEMO_KEY)
      if (saved) setUser(JSON.parse(saved))
      setLoading(false)
      return
    }
    return onAuthStateChanged(auth, (u) => {
      setUser(u ? { uid: u.uid, name: u.displayName ?? 'Guitarist', email: u.email ?? '', photoURL: u.photoURL } : null)
      setLoading(false)
    })
  }, [])

  const value: AuthCtx = {
    user,
    loading,
    error,
    async signInWithGoogle() {
      setError(null)
      const auth = getFirebaseAuth()
      if (!auth) {
        setError('Google sign-in is not configured yet. Add your Firebase keys to .env (see README).')
        return
      }
      try {
        await signInWithPopup(auth, googleProvider)
      } catch (e) {
        const code = (e as { code?: string }).code ?? ''
        if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
          setError('Sign-in failed. Please try again.')
        }
      }
    },
    signInDemo() {
      if (firebaseConfigured) return
      const demo: AppUser = { uid: 'demo', name: 'Demo Guitarist', email: 'demo@local', photoURL: null, demo: true }
      localStorage.setItem(DEMO_KEY, JSON.stringify(demo))
      setUser(demo)
    },
    async signOut() {
      const auth = getFirebaseAuth()
      if (auth) await fbSignOut(auth)
      localStorage.removeItem(DEMO_KEY)
      setUser(null)
    },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAuth() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useAuth must be inside AuthProvider')
  return c
}
