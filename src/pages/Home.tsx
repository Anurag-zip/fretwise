import { Link } from 'react-router-dom'
import { BookOpen, CircleDot, Dumbbell, Ear, Grid3x3, Guitar, ListMusic, Map, Sparkles, Repeat, Timer, Wand2, Waves } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { useSyllabus } from '../state/syllabus'
import { nextUp, progressOf } from '../course/syllabus'
import { ImportanceStars, LevelBadge, ProgressBar } from '../components/TheoryUI'
import { SCALES } from '../theory/scales'
import { TUNINGS } from '../theory/tunings'

const TOOLS = [
  { to: '/guitar', title: 'Guitar Path', icon: Map, text: 'A 142-step roadmap from holding the guitar to improvising, with diagrams, tab and a practice engine for every step.' },
  { to: '/scales', title: 'Scales & modes', icon: Waves, text: `${SCALES.length} scales on a 24-fret neck with box and 3-notes-per-string patterns, triads, playback and fingering guidance.` },
  { to: '/practice', title: 'Practice', icon: Dumbbell, text: 'Finger warm-ups, strength, legato, scales, shredding and fingerpicking: endless exercises from beginner to expert.' },
  { to: '/solos', title: 'Riffs & Solos', icon: Sparkles, text: 'How solos and riffs are designed, what to play over any backing track, and 5,000+ searchable licks with tab.' },
  { to: '/chords', title: 'Chord library', icon: Grid3x3, text: '500+ chords with 2,000+ voicings. Tap ⓘ to see how each chord is built.' },
  { to: '/tuner', title: 'Tuner', icon: Guitar, text: `${TUNINGS.length} tunings — standard, drop, open, 7/8-string, bass — plus custom.` },
  { to: '/metronome', title: 'Metronome', icon: Timer, text: 'Accents, subdivisions, tap tempo and a speed trainer that raises the tempo for you. Keeps playing while you browse.' },
  { to: '/circle', title: 'Circle of fifths', icon: CircleDot, text: 'Every key at a glance: key signatures, relative minors, the chords in each key and the keys next door.' },
  { to: '/progressions', title: 'Progression builder', icon: ListMusic, text: 'Build a chord progression, hear it loop, see what scales fit, then jam over it. Share it with a link.' },
  { to: '/ear', title: 'Ear training', icon: Ear, text: 'A fretboard note game plus interval and chord-quality drills, with streaks and personal bests.' },
  { to: '/looper', title: 'Looper', icon: Repeat, text: 'Record yourself in layers, add drums, bass and keys in any style, and shape every track with effects. Export as WAV.' },
  { to: '/derive', title: 'Chords → scales', icon: Wand2, text: 'Type the chords of a song: get its key, which scale to solo with over each chord, and where to play it on the neck.' },
]

const ROUTINE = [
  { mins: 5, what: 'Warm-up: chromatic 1-2-3-4 on every string', to: '/practice?cat=warmup' },
  { mins: 10, what: 'A minor pentatonic — Box 1 & 2 with the metronome', to: '/scales?root=A&scale=minor-pent' },
  { mins: 10, what: 'Your next Music Theory topic', to: '/theory' },
  { mins: 5, what: 'Two new chords from the library', to: '/chords' },
]

export default function Home() {
  const { user } = useAuth()
  const { statusOf } = useProgress(user!.uid)
  const idx = useSyllabus()
  const ready = idx && idx !== 'error' ? idx : null
  const next = ready ? nextUp(ready, statusOf) : undefined
  const overall = ready ? progressOf(ready.entries.map((e) => e.topic), statusOf) : null
  const first = user!.name.split(' ')[0]

  return (
    <div>
      <section className="mb-8">
        <p className="text-sm uppercase tracking-[.2em] text-amber">Welcome back</p>
        <h1 className="mt-1 font-display text-4xl tracking-tight sm:text-5xl">Hey {first}, ready to play?</h1>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Link to={next ? `/theory/topic/${next.topic.id}` : '/theory'} className="card group relative overflow-hidden p-6 lg:col-span-2">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber/10 blur-2xl" />
          <BookOpen className="mb-3 text-amber" />
          <div className="label">
            Music Theory{overall ? ` · ${overall.done.toLocaleString()}/${overall.total.toLocaleString()} topics done (${overall.pct}%)` : ''}
          </div>
          {!ready ? (
            <div className="mt-1 space-y-2" aria-busy="true">
              <div className="h-7 w-2/3 animate-pulse rounded bg-panel-2" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-panel-2" />
            </div>
          ) : next ? (
            <>
              <h2 className="font-display text-2xl group-hover:text-amber">Up next: {next.topic.title}</h2>
              <p className="mt-1 text-muted">
                {next.section.title} › {next.subheading.title}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <ImportanceStars importance={next.topic.importance} />
                <LevelBadge level={next.topic.level} />
              </div>
            </>
          ) : (
            <h2 className="font-display text-2xl">Syllabus complete 🎉</h2>
          )}
          <ProgressBar pct={overall?.pct ?? 0} className="mt-4" />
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
