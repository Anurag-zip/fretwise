import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './lib/auth'
import { SettingsProvider } from './state/settings'
import Layout from './components/Layout'
import Login from './pages/Login'
import Home from './pages/Home'

const Scales = lazy(() => import('./pages/Scales'))
const Chords = lazy(() => import('./pages/Chords'))
const Tuner = lazy(() => import('./pages/Tuner'))
const Metronome = lazy(() => import('./pages/Metronome'))
const Course = lazy(() => import('./pages/Course'))
const Lesson = lazy(() => import('./pages/Lesson'))

function Protected({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center text-muted">Loading…</div>
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

const Fallback = () => <div className="py-20 text-center text-muted">Loading…</div>

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <BrowserRouter>
          <Suspense fallback={<Fallback />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                element={
                  <Protected>
                    <Layout />
                  </Protected>
                }
              >
                <Route index element={<Home />} />
                <Route path="scales" element={<Scales />} />
                <Route path="chords" element={<Chords />} />
                <Route path="tuner" element={<Tuner />} />
                <Route path="metronome" element={<Metronome />} />
                <Route path="course" element={<Course />} />
                <Route path="course/:id" element={<Lesson />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SettingsProvider>
    </AuthProvider>
  )
}
