import { useSearchParams } from 'react-router-dom'
import { GuitarNav, WeeklyChart } from '../components/guitar/GuitarUI'
import { PracticeEngine, type PracticeMode } from '../components/guitar/PracticeEngine'
import { useAuth } from '../lib/auth'
import { lastWeek, useGuitarProgress } from '../state/guitarProgress'

const MODE_IDS: PracticeMode[] = ['chord-changes', 'strum', 'picking', 'scale', 'notes', 'rhythm']

/** /guitar/practice?mode=strum — endless drills for every core skill. */
export default function GuitarPractice() {
  const [params] = useSearchParams()
  const { user } = useAuth()
  const { practice } = useGuitarProgress(user!.uid)
  const m = params.get('mode') as PracticeMode | null
  const mode = m && MODE_IDS.includes(m) ? m : undefined
  return (
    <div>
      <GuitarNav />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Practice engine</h1>
          <p className="mb-5 mt-1 text-muted">Pick a drill and a level. “New exercise” gives you a fresh one every time. Everything plays at the metronome tempo (bottom right).</p>
          <PracticeEngine key={mode} initialMode={mode} />
        </div>
        <aside className="space-y-4">
          <section className="card p-5">
            <WeeklyChart days={lastWeek(practice)} />
            <p className="mt-2 text-xs text-muted">Time counts while the metronome runs or while you work through a drill.</p>
          </section>
          <section className="card p-5 text-sm text-muted">
            <h2 className="mb-2 font-display text-lg text-cream">How to use it</h2>
            <ol className="list-decimal space-y-1 pl-5">
              <li>Set the metronome to the start tempo.</li>
              <li>Play it cleanly four times in a row.</li>
              <li>Add 5 BPM. Repeat until you reach the goal.</li>
              <li>If it gets sloppy, drop back 10 BPM.</li>
            </ol>
          </section>
        </aside>
      </div>
    </div>
  )
}
