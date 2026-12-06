import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { ALL_LESSONS, COURSE } from '../course/curriculum'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'

export default function Course() {
  const { user } = useAuth()
  const { done } = useProgress(user!.uid)
  const pct = Math.round((done.size / ALL_LESSONS.length) * 100)
  const next = ALL_LESSONS.find((l) => !done.has(l.id))

  return (
    <div>
      <PageHeader title="Music theory course" subtitle="A structured path from the musical alphabet to modes and advanced harmony — each lesson has a video, the Wikipedia background, a guitar-focused explanation and practice tasks.">
        {next && (
          <Link to={`/course/${next.id}`} className="btn-primary">
            {done.size ? 'Continue' : 'Start'}: {next.title}
          </Link>
        )}
      </PageHeader>

      <div className="card mb-6 p-4">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-muted">Your progress</span>
          <span className="font-mono">
            {done.size}/{ALL_LESSONS.length} lessons · {pct}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-panel-2">
          <div className="h-full rounded-full bg-amber transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {COURSE.map((m) => {
          const mDone = m.lessons.filter((l) => done.has(l.id)).length
          return (
            <section key={m.id} className="card p-5">
              <div className="mb-1 flex items-center justify-between gap-2">
                <h2 className="font-display text-xl">{m.title}</h2>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${m.level === 'Beginner' ? 'bg-sage/15 text-sage' : m.level === 'Intermediate' ? 'bg-amber/15 text-amber' : 'bg-coral/15 text-coral'}`}>{m.level}</span>
              </div>
              <p className="mb-3 text-sm text-muted">{m.blurb}</p>
              <ul className="divide-y divide-line">
                {m.lessons.map((l) => (
                  <li key={l.id}>
                    <Link to={`/course/${l.id}`} className="flex items-center gap-3 py-2.5 hover:text-amber">
                      {done.has(l.id) ? <CheckCircle2 size={18} className="shrink-0 text-sage" /> : <Circle size={18} className="shrink-0 text-line" />}
                      <span className="flex-1 text-sm font-medium">{l.title}</span>
                      <span className="flex items-center gap-1 text-xs text-muted">
                        <Clock size={12} /> {l.minutes}m
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 text-xs text-muted">
                {mDone}/{m.lessons.length} complete
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
