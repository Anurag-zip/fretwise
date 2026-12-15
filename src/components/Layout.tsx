import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { metronome } from '../audio/metronome'
import { AudioLines, BookOpen, ChevronDown, CircleDot, Dumbbell, Ear, Grid3x3, Guitar, Home, ListMusic, LogOut, Map, Music2, Sparkles, Repeat, Timer, Wand2, Waves } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { MetronomeDock } from './MetronomeControls'

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/guitar', label: 'Guitar', icon: Map },
  { to: '/scales', label: 'Scales', icon: Waves },
  { to: '/chords', label: 'Chords', icon: Grid3x3 },
  { to: '/practice', label: 'Practice', icon: Dumbbell },
  { to: '/solos', label: 'Riffs & Solos', icon: Sparkles },
  { to: '/theory', label: 'Music Theory', icon: BookOpen },
  { to: '/looper', label: 'Looper', icon: Repeat },
  { to: '/studio', label: 'Studio', icon: AudioLines },
]

/** Smaller tools, grouped under one menu on wide screens. */
const TOOLS = [
  { to: '/tuner', label: 'Tuner', icon: Guitar },
  { to: '/metronome', label: 'Metronome', icon: Timer },
  { to: '/circle', label: 'Circle of fifths', icon: CircleDot },
  { to: '/progressions', label: 'Progression builder', icon: ListMusic },
  { to: '/ear', label: 'Ear training', icon: Ear },
  { to: '/derive', label: 'Chords → scales', icon: Wand2 },
]

function ToolsMenu() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  const active = TOOLS.some((t) => pathname.startsWith(t.to))
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div className="relative" ref={ref}>
      <button
        className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition ${active || open ? 'bg-panel-2 text-amber' : 'text-muted hover:text-cream'}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        Tools <ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-40 mt-2 w-56 rounded-xl border border-line bg-panel p-1.5 shadow-xl">
          {TOOLS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-panel-2 text-amber' : 'text-muted hover:bg-panel-2 hover:text-cream'}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Layout() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  // the Studio fills the window like an app, and has its own transport and click
  const workspace = pathname === '/studio'
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  // Space toggles the metronome anywhere (except while typing, and in the Studio, where it plays the song)
  useEffect(() => {
    if (workspace) return metronome.stop()
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA|BUTTON/.test(t.tagName)) return
      e.preventDefault()
      metronome.toggle()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [workspace])
  return (
    <div className={workspace ? 'flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden' : 'min-h-screen pb-24'}>
      <header className="sticky top-0 z-30 shrink-0 border-b border-line bg-ink/85 backdrop-blur">
        <div className={`flex items-center gap-4 px-4 ${workspace ? 'py-2' : 'mx-auto max-w-7xl py-3'}`}>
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
            <ToolsMenu />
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
          {[...NAV, ...TOOLS].map(({ to, label, icon: Icon, ...rest }) => (
            <NavLink key={to} to={to} end={'end' in rest} className={({ isActive }) => `flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${isActive ? 'bg-panel-2 text-amber' : 'text-muted'}`}>
              <Icon size={14} />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={workspace ? 'flex min-h-0 flex-1 flex-col' : 'mx-auto max-w-7xl px-4 py-6'}>
        <Outlet />
      </main>
      {!workspace && <MetronomeDock />}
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
