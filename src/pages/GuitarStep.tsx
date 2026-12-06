import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Dumbbell,
  ExternalLink,
  Images,
  Lightbulb,
  ListOrdered,
  Music,
  NotebookPen,
  PlayCircle,
  Trophy,
} from 'lucide-react'
import Diagram from '../components/guitar/Diagrams'
import StepPhoto from '../components/guitar/StepPhoto'
import { PresetExercise } from '../components/guitar/PracticeEngine'
import { GuitarLoading, ImportanceTag, StepStatusBadge, StepStatusDot, TimeTag } from '../components/guitar/GuitarUI'
import { autoDiagram } from '../course/guitar/autoDiagram'
import { getStep, nextStep, prevStep, resolveRef, STEP_STATUS_LABELS, STEP_STATUSES, type StepEntry } from '../course/guitarPath'
import { useAuth } from '../lib/auth'
import { useGuitarProgress } from '../state/guitarProgress'
import { useGuitarPath, useStageContent } from '../state/guitarPath'
import { useSyllabus } from '../state/syllabus'

export default function GuitarStep() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const idx = useGuitarPath()
  const syllabus = useSyllabus()
  const { user } = useAuth()
  const progress = useGuitarProgress(user!.uid)
  const ready = idx && idx !== 'error' ? idx : null
  const entry = ready ? getStep(ready, id) : undefined
  const prev = ready ? prevStep(ready, id) : undefined
  const next = ready ? nextStep(ready, id) : undefined
  const content = useStageContent(entry?.stage.number)
  const { setLastStep } = progress

  // remember this step for "Continue where you left off" (a no-op when it is already stored)
  const stepId = entry?.step.id
  useEffect(() => {
    if (stepId) setLastStep(stepId)
  }, [stepId, setLastStep])

  // ← / → move through the path (not while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return
      if (e.key === 'ArrowLeft' && prev) navigate(`/guitar/step/${prev.step.id}`)
      if (e.key === 'ArrowRight' && next) navigate(`/guitar/step/${next.step.id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, navigate])

  if (!idx || idx === 'error') return <GuitarLoading failed={idx === 'error'} />
  if (!entry) return <Navigate to="/guitar" replace />

  const { step, stage } = entry
  const status = progress.statusOf(step.id)
  const lesson = content?.[step.id]
  const diagrams = lesson?.diagrams.length ? lesson.diagrams : [autoDiagram(step.skill)]
  const practiceItems = step.howToPractise.split(/;\s*|\.\s+(?=[A-Z])/).map((s) => s.trim().replace(/\.$/, ''))
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
  const syl = syllabus && syllabus !== 'error' ? syllabus : null

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-6">
      <StageSidebar entry={entry} statusOf={progress.statusOf} />

      <article className="min-w-0">
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/guitar" className="hover:text-cream">
            Guitar Path
          </Link>
          <ChevronRight size={14} />
          <Link to={`/guitar/stage/${stage.number}`} className="hover:text-cream">
            Stage {stage.number} · {stage.title}
          </Link>
          <ChevronRight size={14} />
          <span className="text-cream">Step {entry.index + 1}</span>
        </nav>

        {/* 1. Header */}
        <header className="mb-6">
          <div className="mb-1 font-mono text-sm text-muted">
            {step.id} · Stage {stage.number}, step {entry.index + 1} of {stage.steps.length}
          </div>
          <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{step.skill}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StepStatusBadge status={status} />
            <ImportanceTag importance={step.importance} />
            <TimeTag time={step.suggestedTime} />
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Status">
            {STEP_STATUSES.map((s) => (
              <button
                key={s}
                role="radio"
                aria-checked={status === s}
                onClick={() => progress.setStatus(step.id, s)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm transition ${status === s ? 'border-amber bg-amber/10 text-amber' : 'border-line hover:border-amber/50'}`}
              >
                <StepStatusDot status={s} /> {STEP_STATUS_LABELS[s]}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-5">
          {/* 2. Before you start */}
          {step.theoryRefs.length > 0 && (
            <Section icon={<BookOpen size={18} className="text-sky" />} title="Before you start">
              <p className="mb-3 text-sm text-muted">The theory behind this step, in the Music Theory section:</p>
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {step.theoryRefs.map((ref) => {
                  const r = syl ? resolveRef(syl, ref) : undefined
                  return (
                    <li key={ref}>
                      <Link to={r?.to ?? '/theory'} className="flex items-baseline gap-2 rounded-lg px-2 py-1 text-sm hover:bg-panel-2">
                        <span className="w-14 shrink-0 font-mono text-xs text-muted">{ref}</span>
                        <span>
                          {r?.title ?? '…'}
                          {r && r.kind !== 'topic' && <span className="ml-1 text-xs text-muted">({r.kind === 'section' ? 'whole section' : 'group of topics'})</span>}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </Section>
          )}

          {/* 3. Lesson */}
          <Section icon={<ListOrdered size={18} className="text-amber" />} title="Lesson">
            {content === undefined ? (
              <div className="space-y-2" aria-busy="true">
                <div className="h-3 animate-pulse rounded bg-panel-2" />
                <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
              </div>
            ) : !lesson ? (
              <p className="text-muted">Lesson coming soon. Meanwhile, follow “Practise” below and the video search at the end.</p>
            ) : (
              <>
                <p className="leading-relaxed">{lesson.intro}</p>
                <ol className="mt-4 space-y-2">
                  {lesson.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-panel-2 font-mono text-xs text-amber">{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
                {lesson.mistakes.length > 0 && (
                  <>
                    <h3 className="mb-2 mt-5 flex items-center gap-2 font-display text-lg">
                      <AlertTriangle size={16} className="text-coral" /> Common mistakes
                    </h3>
                    <ul className="space-y-2">
                      {lesson.mistakes.map((m) => (
                        <li key={m.mistake} className="rounded-xl border border-line p-3 text-sm">
                          <div className="text-coral">{m.mistake}</div>
                          <div className="mt-1 text-cream/90">
                            <b className="text-sage">Fix: </b>
                            {m.fix}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {lesson.tips.length > 0 && (
                  <>
                    <h3 className="mb-2 mt-5 flex items-center gap-2 font-display text-lg">
                      <Lightbulb size={16} className="text-amber" /> Tips
                    </h3>
                    <ul className="list-disc space-y-1 pl-5 text-sm marker:text-amber">
                      {lesson.tips.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            )}
          </Section>

          {/* 4. Images & diagrams */}
          <Section icon={<Images size={18} className="text-rose" />} title="Diagrams">
            <div className="space-y-4">
              <StepPhoto stepId={step.id} alt={step.skill} />
              <div className={`grid gap-4 ${diagrams.length > 1 ? 'xl:grid-cols-2' : ''}`}>
                {diagrams.map((d, i) => (
                  // tabs, necks and patterns need the full width; boxes and illustrations sit two per row
                  <div key={`${step.id}-${i}`} className={d.type === 'chord' || d.type === 'hand' ? '' : 'xl:col-span-2'}>
                    <Diagram spec={d} />
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* 5. Practise */}
          <Section icon={<Dumbbell size={18} className="text-sage" />} title="Practise">
            <Checklist key={step.id} items={practiceItems} />
            {lesson?.exercises.length ? (
              <div className="mt-4 space-y-4">
                {lesson.exercises.map((ex, i) => (
                  <PresetExercise key={`${step.id}-${i}`} preset={ex} />
                ))}
              </div>
            ) : null}
            <Link to="/guitar/practice" className="mt-4 inline-block text-sm text-amber hover:underline">
              More drills in the practice engine →
            </Link>
          </Section>

          {/* 6. Done when */}
          <Section icon={<Trophy size={18} className="text-sage" />} title="Done when" accent>
            <p className="leading-relaxed">{step.doneWhen}</p>
            <button className={`mt-4 ${status === 'done' ? 'btn-ghost' : 'btn-primary'}`} onClick={() => progress.setStatus(step.id, status === 'done' ? 'practising' : 'done')}>
              <CheckCircle2 size={16} /> {status === 'done' ? 'Done ✓ (click to undo)' : 'I can do this'}
            </button>
          </Section>

          {/* 7. Apply it */}
          {step.songs.length > 0 && (
            <Section icon={<Music size={18} className="text-amber" />} title="Apply it">
              <p className="mb-2 text-sm text-muted">Songs that use this skill. Look them up, listen first, then learn them from a licensed source.</p>
              <ul className="flex flex-wrap gap-2">
                {step.songs.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* 8. Watch */}
          <Section icon={<PlayCircle size={18} className="text-coral" />} title="Watch">
            <a href={step.video.url} target="_blank" rel="noreferrer" className="btn-primary">
              <PlayCircle size={16} /> Find videos: {step.video.label} <ExternalLink size={13} />
            </a>
            <p className="mt-3 flex gap-2 text-sm text-muted">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber" />
              <span>
                Tip: in a long video, open the <strong className="text-cream">Chapters</strong> in the description, or search the transcript (… → Show transcript) for the part you need.
              </span>
            </p>
          </Section>

          {/* My notes */}
          <section className="card p-5">
            <label htmlFor="step-notes" className="mb-2 flex items-center gap-2 font-display text-lg">
              <NotebookPen size={16} className="text-amber" /> My notes
            </label>
            <textarea
              id="step-notes"
              value={progress.noteOf(step.id)}
              onChange={(e) => progress.setNote(step.id, e.target.value)}
              rows={5}
              placeholder="Tempo reached, what felt hard, what to try next. Saved automatically."
              className="select resize-y leading-relaxed"
            />
          </section>
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          {prev ? (
            <Link to={`/guitar/step/${prev.step.id}`} className="btn-ghost max-w-full" title="Previous step (←)">
              <ArrowLeft size={14} className="shrink-0" /> <span className="truncate">{prev.step.skill}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/guitar/step/${next.step.id}`} className="btn-primary max-w-full" title="Next step (→)">
              <span className="truncate">{next.step.skill}</span> <ArrowRight size={14} className="shrink-0" />
            </Link>
          )}
        </div>
        <p className="mt-2 text-center text-xs text-muted">Tip: use the ← and → keys to move between steps.</p>
      </article>
    </div>
  )
}

function Section({ icon, title, children, accent }: { icon: React.ReactNode; title: string; children: React.ReactNode; accent?: boolean }) {
  return (
    <section className={`card p-5 ${accent ? 'border-sage/40 bg-sage/5' : ''}`}>
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
        {icon} {title}
      </h2>
      {children}
    </section>
  )
}

function Checklist({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setChecked((c) => {
      const n = new Set(c)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  return (
    <ul className="space-y-2">
      {items.map((t, i) => (
        <li key={i}>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" className="mt-1 accent-amber" checked={checked.has(i)} onChange={() => toggle(i)} />
            <span className={checked.has(i) ? 'text-muted line-through' : ''}>{t}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}

/** The stage's steps: a sticky sidebar on large screens, a collapsible list on mobile. */
function StageSidebar({ entry, statusOf }: { entry: StepEntry; statusOf: ReturnType<typeof useGuitarProgress>['statusOf'] }) {
  const [open, setOpen] = useState(false)
  const { stage } = entry
  const list = (
    <ol className="space-y-0.5">
      {stage.steps.map((s, i) => {
        const current = s.id === entry.step.id
        return (
          <li key={s.id}>
            <Link
              to={`/guitar/step/${s.id}`}
              aria-current={current ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm transition ${current ? 'bg-panel-2 text-amber' : 'text-cream/85 hover:bg-panel-2'}`}
            >
              <span className="mt-1.5">
                <StepStatusDot status={statusOf(s.id)} />
              </span>
              <span className="w-5 shrink-0 font-mono text-xs text-muted">{i + 1}</span>
              <span className="leading-snug">{s.skill}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
  return (
    <aside className="mb-5 lg:mb-0">
      <div className="card p-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        <button className="flex w-full items-center justify-between gap-2 text-left lg:pointer-events-none" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span>
            <span className="label block">Stage {stage.number}</span>
            <span className="font-display">{stage.title}</span>
          </span>
          <ChevronDown size={16} className={`shrink-0 transition lg:hidden ${open ? 'rotate-180' : ''}`} />
        </button>
        <div className={`mt-2 ${open ? '' : 'hidden'} lg:block`}>{list}</div>
      </div>
    </aside>
  )
}
