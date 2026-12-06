import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { metronome } from '../audio/metronome'
import { BookOpen, Dumbbell, Grid3x3, Guitar, Home, LogOut, Map, Music2, Sparkles, Timer, Waves } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { MetronomeDock } from './MetronomeControls'

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/guitar', label: 'Guitar', icon: Map },
  { to: '/scales', label: 'Scales', icon: Waves },
  { to: '/chords', label: 'Chords', icon: Grid3x3 },
  { to: '/practice', label: 'Practice', icon: Dumbbell },
  { to: '/solos', label: 'Riffs & Solos', icon: Sparkles },
  { to: '/tuner', label: 'Tuner', icon: Guitar },
  { to: '/metronome', label: 'Metronome', icon: Timer },
  { to: '/theory', label: 'Music Theory', icon: BookOpen },
]

export default function Layout() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  // Space toggles the metronome anywhere (except while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA|BUTTON/.test(t.tagName)) return
      e.preventDefault()
      metronome.toggle()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2">
            <Music2 className="text-amber" size={22} />
            <span className="font-display text-xl tracking-tight">Fretwise</span>
          </NavLink>
          <nav className="ml-2 hidden gap-1 md:flex">
            {NAV.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `rounded-lg px-3 py-1.5 text-sm font-medium transition ${isActive ? 'bg-panel-2 text-amber' : 'text-muted hover:text-cream'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="" className="h-8 w-8 rounded-full border border-line" referrerPolicy="no-referrer" />
            ) : (
              <div className="grid h-8 w-8 place-items-center rounded-full bg-panel-2 text-sm font-bold text-amber">{user?.name[0]}</div>
            )}
            <button onClick={() => void signOut()} className="text-muted hover:text-cream" title="Sign out" aria-label="Sign out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
        {/* mobile nav */}
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2 md:hidden">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${isActive ? 'bg-panel-2 text-amber' : 'text-muted'}`}>
              <Icon size={14} />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
      <MetronomeDock />
    </div>
  )
}

export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}
