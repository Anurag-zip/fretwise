import { lazy, Suspense, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AuthProvider, useAuth } from './lib/auth'
import { useCloudSync } from './lib/cloudSync'
import { SettingsProvider } from './state/settings'
import { LESSON_TOPICS } from './course/lessonTopics'
import Layout from './components/Layout'
import Login from './pages/Login'
import Home from './pages/Home'

const Scales = lazy(() => import('./pages/Scales'))
const Chords = lazy(() => import('./pages/Chords'))
const Practice = lazy(() => import('./pages/Practice'))
const Solos = lazy(() => import('./pages/Solos'))
const Tuner = lazy(() => import('./pages/Tuner'))
const Metronome = lazy(() => import('./pages/Metronome'))
const Theory = lazy(() => import('./pages/Theory'))
const TheorySection = lazy(() => import('./pages/TheorySection'))
const TheoryTopic = lazy(() => import('./pages/TheoryTopic'))
const GuitarHome = lazy(() => import('./pages/GuitarHome'))
const GuitarStage = lazy(() => import('./pages/GuitarStage'))
const GuitarStep = lazy(() => import('./pages/GuitarStep'))
const GuitarLibrary = lazy(() => import('./pages/GuitarLibrary'))
const GuitarLibraryTopic = lazy(() => import('./pages/GuitarLibraryTopic'))
const GuitarPractice = lazy(() => import('./pages/GuitarPractice'))
const Circle = lazy(() => import('./pages/Circle'))
const Progressions = lazy(() => import('./pages/Progressions'))
const EarTraining = lazy(() => import('./pages/EarTraining'))
const Derive = lazy(() => import('./pages/Derive'))
const Looper = lazy(() => import('./pages/Looper'))
const Studio = lazy(() => import('./pages/Studio'))

function Protected({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const synced = useCloudSync(user)
  if (loading || !synced) return <div className="grid min-h-screen place-items-center text-muted">Loading…</div>
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

/** Old /course/:lessonId links land on the syllabus topic that now holds that lesson. */
function LegacyLesson() {
  const { id = '' } = useParams()
  const topic = LESSON_TOPICS[id]
  return <Navigate to={topic ? `/theory/topic/${topic}` : '/theory'} replace />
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
                <Route path="practice" element={<Practice />} />
                <Route path="solos" element={<Solos />} />
                <Route path="tuner" element={<Tuner />} />
                <Route path="metronome" element={<Metronome />} />
                <Route path="circle" element={<Circle />} />
                <Route path="progressions" element={<Progressions />} />
                <Route path="ear" element={<EarTraining />} />
                <Route path="derive" element={<Derive />} />
                <Route path="looper" element={<Looper />} />
                <Route path="studio" element={<Studio />} />
                <Route path="theory" element={<Theory />} />
                <Route path="theory/:sectionId" element={<TheorySection />} />
                <Route path="theory/topic/:topicId" element={<TheoryTopic />} />
                <Route path="guitar" element={<GuitarHome />} />
                <Route path="guitar/stage/:n" element={<GuitarStage />} />
                <Route path="guitar/step/:id" element={<GuitarStep />} />
                <Route path="guitar/library" element={<GuitarLibrary />} />
                <Route path="guitar/library/:topicId" element={<GuitarLibraryTopic />} />
                <Route path="guitar/practice" element={<GuitarPractice />} />
                <Route path="course" element={<Navigate to="/theory" replace />} />
                <Route path="course/:id" element={<LegacyLesson />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SettingsProvider>
    </AuthProvider>
  )
}
