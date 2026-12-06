import { Navigate } from 'react-router-dom'
import { Music2 } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { firebaseConfigured } from '../lib/firebase'

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

export default function Login() {
  const { user, loading, error, signInWithGoogle, signInDemo } = useAuth()
  if (!loading && user) return <Navigate to="/" replace />

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      {/* decorative fretboard */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[.10]" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        {[20, 32, 44, 56, 68, 80].map((y, i) => (
          <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#efe6d6" strokeWidth={0.12 + (5 - i) * 0.04} />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={i * 7 + 2} x2={i * 7 + 2} y1="16" y2="84" stroke="#a39887" strokeWidth="0.3" />
        ))}
      </svg>

      <div className="card relative w-full max-w-md p-8 text-center shadow-2xl shadow-black/40">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-amber/15">
          <Music2 className="text-amber" size={28} />
        </div>
        <h1 className="font-display text-4xl tracking-tight">Fretwise</h1>
        <p className="mx-auto mt-2 max-w-xs text-muted">Every scale, every chord, a tuner, a metronome and a full music-theory course — built for guitarists.</p>

        <button onClick={() => void signInWithGoogle()} disabled={loading} className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 font-semibold text-[#1f1f1f] transition hover:bg-white/90 disabled:opacity-50">
          <GoogleIcon /> Sign in with Google
        </button>

        {error && <p className="mt-3 text-sm text-coral">{error}</p>}

        {!firebaseConfigured && (
          <div className="mt-6 rounded-xl border border-dashed border-line p-3 text-left text-xs text-muted">
            <strong className="text-cream">Developer mode:</strong> Firebase keys aren’t set, so Google sign-in is disabled. Add them to <code className="text-amber">.env</code> (see README), or
            <button onClick={signInDemo} className="ml-1 text-amber underline">
              continue with a local demo account
            </button>
            .
          </div>
        )}
        <p className="mt-6 text-xs text-muted">We only use your Google name and photo to personalise the app.</p>
      </div>
    </div>
  )
}
