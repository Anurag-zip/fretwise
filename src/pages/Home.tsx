import { Link } from 'react-router-dom'
import { BookOpen, Grid3x3, Guitar, Timer, Waves } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { ALL_LESSONS } from '../course/curriculum'
import { SCALES } from '../theory/scales'
import { TUNINGS } from '../theory/tunings'

const TOOLS = [
  { to: '/scales', title: 'Scales & modes', icon: Waves, text: `${SCALES.length} scales on a 24-fret neck with box and 3-notes-per-string patterns, triads, playback and fingering guidance.` },
  { to: '/chords', title: 'Chord library', icon: Grid3x3, text: '500+ chords with 2,000+ voicings. Tap ⓘ to see how each chord is built.' },
  { to: '/tuner', title: 'Tuner', icon: Guitar, text: `${TUNINGS.length} tunings — standard, drop, open, 7/8-string, bass — plus custom.` },
  { to: '/metronome', title: 'Metronome', icon: Timer, text: 'Accents, subdivisions and tap tempo. Keeps playing while you browse.' },
]

const ROUTINE = [
  { mins: 5, what: 'Warm-up: chromatic 1-2-3-4 on every string', to: '/scales?root=E&scale=chromatic' },
  { mins: 10, what: 'A minor pentatonic — Box 1 & 2 with the metronome', to: '/scales?root=A&scale=minor-pent' },
  { mins: 10, what: 'Next lesson in the theory course', to: '/course' },
  { mins: 5, what: 'Two new chords from the library', to: '/chords' },
]

export default function Home() {
  const { user } = useAuth()
  const { done } = useProgress(user!.uid)
  const next = ALL_LESSONS.find((l) => !done.has(l.id))
  const first = user!.name.split(' ')[0]

  return (
    <div>
      <section className="mb-8">
        <p className="text-sm uppercase tracking-[.2em] text-amber">Welcome back</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight sm:text-5xl">Hey {first}, ready to play?</h1>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Link to={next ? `/course/${next.id}` : '/course'} className="card group relative overflow-hidden p-6 lg:col-span-2">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber/10 blur-2xl" />
          <BookOpen className="mb-3 text-amber" />
          <div className="label">Theory course · {done.size}/{ALL_LESSONS.length} done</div>
          <h2 className="font-display text-2xl group-hover:text-amber">{next ? `Up next: ${next.title}` : 'Course complete 🎉'}</h2>
          {next && <p className="mt-1 text-muted">{next.summary}</p>}
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-panel-2">
            <div className="h-full bg-amber" style={{ width: `${(done.size / ALL_LESSONS.length) * 100}%` }} />
          </div>
        </Link>

        <div className="card p-6">
          <div className="label">Today’s 30-minute routine</div>
          <ol className="mt-2 space-y-2">
            {ROUTINE.map((r) => (
              <li key={r.what}>
                <Link to={r.to} className="flex gap-3 text-sm hover:text-amber">
                  <span className="w-10 shrink-0 font-mono text-muted">{r.mins}m</span>
                  {r.what}
                </Link>
              </li>
            ))}
          </ol>
        </div>

      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLS.map(({ to, title, icon: Icon, text }) => (
          <Link key={to} to={to} className="card group p-6 transition hover:border-amber/50">
            <Icon className="mb-3 text-amber" />
            <h3 className="font-display text-xl group-hover:text-amber">{title}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
