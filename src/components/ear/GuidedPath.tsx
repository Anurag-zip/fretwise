import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronDown, Circle, Ear, Guitar, Mic, Play, Repeat } from 'lucide-react'
import { EAR_PARTS, EAR_PATH, nextStage, stageHref, type EarStage } from '../../course/earPath'

interface Props {
  isDone: (id: string) => boolean
  setDone: (id: string, done: boolean) => void
}

const PRINCIPLES = [
  { icon: Repeat, title: 'Little and often', text: '10–15 minutes a day. The ear improves between sessions, so daily practice beats long weekly ones.' },
  { icon: Mic, title: 'Sing it', text: 'Hum or sing every question before you answer. If you can sing it, you can name it and play it.' },
  { icon: Guitar, title: 'Find it on the guitar', text: 'Every stage has practice away from the screen. Hearing only counts when your hands can follow.' },
  { icon: Ear, title: 'Mistakes are information', text: 'Replay the right answer and yours, one after the other. Hearing the difference is the lesson.' },
]

const DRILL_NAMES: Record<string, string> = { intervals: 'Intervals', chords: 'Chord qualities', fretboard: 'Fretboard notes', name: 'Name it' }

export default function GuidedPath({ isDone, setDone }: Props) {
  const next = nextStage(isDone)
  const doneCount = EAR_PATH.filter((s) => isDone(s.id)).length
  const pct = Math.round((100 * doneCount) / EAR_PATH.length)
  const [open, setOpen] = useState<Set<string>>(() => new Set(next ? [next.id] : []))
  const toggle = (id: string) =>
    setOpen((o) => {
      const n = new Set(o)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <div className="space-y-6">
      <section className="card relative overflow-hidden p-6">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber/10 blur-2xl" />
        <p className="label">Guided path · {EAR_PATH.length} stages in 4 parts</p>
        <h2 className="font-display text-2xl sm:text-3xl">Train your ear, step by step</h2>
        <p className="mt-1 max-w-3xl text-muted">
          A good ear lets you play songs after hearing them, improvise with confidence and tune by ear. This path starts with the biggest, easiest differences and adds one new skill at a time. Each stage explains why it matters and how to practise, gives you exercises for your guitar and voice, and opens the right drill with the right settings. Reach a stage's goal (a number of right answers in a row) and it is ticked off for you.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="min-w-48 flex-1">
            <div className="mb-1 flex justify-between text-xs text-muted">
              <span>
                {doneCount} of {EAR_PATH.length} stages done
              </span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-panel-2">
              <div className="h-full rounded-full bg-amber transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
          {next?.drill ? (
            <Link to={stageHref(next)} className="btn-primary">
              <Play size={16} /> {doneCount ? 'Continue' : 'Start'}: {next.title}
            </Link>
          ) : next ? (
            <button
              className="btn-primary"
              onClick={() => {
                setOpen((o) => new Set(o).add(next.id))
                requestAnimationFrame(() => document.getElementById(`stage-${next.id}`)?.scrollIntoView({ behavior: 'smooth' }))
              }}
            >
              <Play size={16} /> {doneCount ? 'Continue' : 'Start'}: {next.title}
            </button>
          ) : (
            <span className="font-semibold text-sage">Path complete. Keep the daily routine going!</span>
          )}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-4">
            <Icon className="mb-2 text-amber" size={20} />
            <div className="font-semibold">{title}</div>
            <p className="mt-0.5 text-sm text-muted">{text}</p>
          </div>
        ))}
      </section>

      {EAR_PARTS.map((part) => {
        const stages = EAR_PATH.filter((s) => s.part === part.n)
        return (
          <section key={part.n}>
            <div className="mb-3">
              <p className="text-sm uppercase tracking-[.2em] text-amber">Part {part.n}</p>
              <h3 className="font-display text-2xl">{part.title}</h3>
              <p className="max-w-3xl text-sm text-muted">{part.blurb}</p>
            </div>
            <ol className="space-y-2">
              {stages.map((s) => (
                <StageCard key={s.id} stage={s} n={EAR_PATH.indexOf(s) + 1} done={isDone(s.id)} isNext={next?.id === s.id} open={open.has(s.id)} onToggle={() => toggle(s.id)} setDone={(d) => setDone(s.id, d)} />
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}

function StageCard({ stage, n, done, isNext, open, onToggle, setDone }: { stage: EarStage; n: number; done: boolean; isNext: boolean; open: boolean; onToggle: () => void; setDone: (d: boolean) => void }) {
  return (
    <li id={`stage-${stage.id}`} className={`card scroll-mt-24 overflow-hidden ${isNext ? 'border-amber/60' : ''}`}>
      <button className="flex w-full items-center gap-3 p-4 text-left" onClick={onToggle} aria-expanded={open}>
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-sm font-bold ${done ? 'bg-sage text-ink' : isNext ? 'bg-amber text-ink' : 'bg-panel-2 text-muted'}`}>{done ? <CheckCircle2 size={18} /> : n}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{stage.title}</span>
          <span className="block text-xs text-muted">
            {stage.drill ? `${DRILL_NAMES[stage.drill.mode]} · goal: ${stage.goal} right in a row` : 'Practice and listening · tick it off yourself'}
            {isNext && <span className="ml-2 font-semibold text-amber">Up next</span>}
            {done && <span className="ml-2 font-semibold text-sage">Done</span>}
          </span>
        </span>
        <ChevronDown size={18} className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="space-y-4 border-t border-line p-4 text-sm leading-relaxed sm:pl-16">
          <p>{stage.why}</p>
          <div>
            <p className="label">How to do it</p>
            <ol className="list-decimal space-y-1 pl-5 marker:text-amber">
              {stage.how.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="label">Away from the screen</p>
            <ul className="list-disc space-y-1 pl-5 marker:text-amber">
              {stage.away.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {stage.drill && (
              <Link to={stageHref(stage)} className="btn-primary">
                <Play size={16} /> {done ? 'Practise again' : 'Start the drill'}
              </Link>
            )}
            {stage.links?.map((l) => (
              <Link key={l.to} to={l.to} className="chip text-amber">
                {l.label}
              </Link>
            ))}
            <button className="chip ml-auto inline-flex items-center gap-1" onClick={() => setDone(!done)}>
              {done ? <Circle size={12} /> : <CheckCircle2 size={12} />} {done ? 'Mark as not done' : 'Mark as done'}
            </button>
          </div>
        </div>
      )}
    </li>
  )
}
