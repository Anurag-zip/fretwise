import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, GitBranch, Music } from 'lucide-react'
import { GuitarLoading, GuitarNav, ImportanceTag, StepStatusBadge, TimeTag } from '../components/guitar/GuitarUI'
import { ProgressBar } from '../components/TheoryUI'
import { getStage, stageProgress } from '../course/guitarPath'
import { useAuth } from '../lib/auth'
import { useGuitarProgress } from '../state/guitarProgress'
import { useGuitarPath, useStageContent } from '../state/guitarPath'

export default function GuitarStage() {
  const { n = '' } = useParams()
  const idx = useGuitarPath()
  const { user } = useAuth()
  const { statusOf } = useGuitarProgress(user!.uid)
  const number = Number(n)
  const content = useStageContent(Number.isInteger(number) ? number : undefined)
  if (!idx || idx === 'error') return <GuitarLoading failed={idx === 'error'} />
  const stage = getStage(idx, number)
  if (!stage) return <Navigate to="/guitar" replace />

  const p = stageProgress(stage, statusOf)
  const prev = getStage(idx, number - 1)
  const next = getStage(idx, number + 1)

  return (
    <div>
      <GuitarNav />
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
        <Link to="/guitar" className="hover:text-cream">
          Guitar Path
        </Link>
        <ChevronRight size={14} />
        <span className="text-cream">Stage {stage.number}</span>
      </nav>

      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid h-12 min-w-12 place-items-center rounded-xl bg-panel-2 px-2 font-mono text-xl font-bold text-amber">{stage.number}</span>
          <div>
            <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{stage.title}</h1>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-muted">
              {stage.parallel && (
                <span className="inline-flex items-center gap-1 text-sky">
                  <GitBranch size={14} /> Parallel track ·
                </span>
              )}
              {stage.timeframe} · {stage.steps.length} steps{stage.note ? ` · ${stage.note}` : ''}
            </p>
          </div>
        </div>
        <div className="w-full sm:w-64">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>
              {p.done} of {p.total} done
            </span>
            <span>{p.pct}%</span>
          </div>
          <ProgressBar pct={p.pct} />
        </div>
      </header>

      <ol className="grid gap-3 md:grid-cols-2">
        {stage.steps.map((step, i) => {
          const status = statusOf(step.id)
          const lesson = content?.[step.id]
          return (
            <li key={step.id}>
              <Link to={`/guitar/step/${step.id}`} className={`card flex h-full flex-col gap-2 p-4 transition hover:border-amber/50 ${status === 'done' ? 'opacity-75' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs text-muted">
                    {i + 1}. {step.id}
                  </span>
                  <StepStatusBadge status={status} />
                </div>
                <h2 className="font-display text-lg leading-snug">{step.skill}</h2>
                {lesson && <p className="line-clamp-2 text-sm text-muted">{lesson.intro}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
                  <ImportanceTag importance={step.importance} />
                  <TimeTag time={step.suggestedTime} />
                  {step.songs.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Music size={12} /> {step.songs.length} song{step.songs.length === 1 ? '' : 's'}
                    </span>
                  )}
                </div>
              </Link>
            </li>
          )
        })}
      </ol>

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link to={`/guitar/stage/${prev.number}`} className="btn-ghost">
            <ArrowLeft size={14} /> Stage {prev.number} · {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/guitar/stage/${next.number}`} className="btn-ghost">
            Stage {next.number} · {next.title} <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </div>
  )
}
