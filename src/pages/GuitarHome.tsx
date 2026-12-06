import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Compass, GitBranch, PlayCircle } from 'lucide-react'
import { GuitarLoading, GuitarNav, ImportanceTag, StepStatusBadge, TimeTag, WeeklyChart } from '../components/guitar/GuitarUI'
import { ProgressBar } from '../components/TheoryUI'
import { getStep, nextToLearn, pathProgress, stageProgress, type GuitarStage } from '../course/guitarPath'
import { useAuth } from '../lib/auth'
import { lastWeek, useGuitarProgress } from '../state/guitarProgress'
import { useGuitarPath } from '../state/guitarPath'

export default function GuitarHome() {
  const idx = useGuitarPath()
  const { user } = useAuth()
  const progress = useGuitarProgress(user!.uid)
  const navigate = useNavigate()
  if (!idx || idx === 'error') return <GuitarLoading failed={idx === 'error'} />

  const { statusOf } = progress
  const overall = pathProgress(idx, statusOf)
  const last = progress.lastStep ? getStep(idx, progress.lastStep) : undefined
  const next = nextToLearn(idx, statusOf)
  const resume = last && statusOf(last.step.id) !== 'done' ? last : next
  const main = idx.stages.filter((s) => !s.parallel)
  // a parallel track hangs off the main stage it starts after (stage 8 after 7, 10 after 9)
  const branchesAfter = (n: number) => idx.stages.filter((s) => s.parallel && s.number === n + 1)

  return (
    <div>
      <GuitarNav />
      <header className="mb-6">
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Guitar Path</h1>
        <p className="mt-1 max-w-2xl text-muted">
          From holding the guitar to improvising, fingerstyle and jazz: {idx.stages.length} stages and {idx.entries.length} steps, each with a lesson, diagrams and endless practice.
        </p>
      </header>

      <div className="mb-8 grid gap-4 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-2">
          <div className="label mb-1 flex items-center gap-1.5">
            <PlayCircle size={13} className="text-amber" /> {last && resume === last ? 'Continue where you left off' : 'Start here'}
          </div>
          {resume ? (
            <>
              <h2 className="font-display text-2xl">{resume.step.skill}</h2>
              <p className="mt-1 text-sm text-muted">
                Stage {resume.stage.number} · {resume.stage.title} · step {resume.index + 1} of {resume.stage.steps.length}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <StepStatusBadge status={statusOf(resume.step.id)} />
                <ImportanceTag importance={resume.step.importance} />
                <TimeTag time={resume.step.suggestedTime} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/guitar/step/${resume.step.id}`} className="btn-primary">
                  {last && resume === last ? 'Continue' : 'Start'} <ArrowRight size={14} />
                </Link>
                {next && (
                  <button className="btn-ghost" onClick={() => navigate(`/guitar/step/${next.step.id}`)} title={next.step.skill}>
                    <Compass size={14} /> What should I learn next?
                  </button>
                )}
              </div>
              {next && <p className="mt-2 text-xs text-muted">Next Must Know step: {next.step.skill}</p>}
            </>
          ) : (
            <p className="text-lg">Every step is done. Keep practising, and revisit any stage.</p>
          )}
          <div className="mt-5">
            <div className="mb-1 flex justify-between text-xs text-muted">
              <span>
                Overall: {overall.done} of {overall.total} steps done
              </span>
              <span>{overall.pct}%</span>
            </div>
            <ProgressBar pct={overall.pct} />
          </div>
        </section>
        <section className="card p-5">
          <WeeklyChart days={lastWeek(progress.practice)} />
          <Link to="/guitar/practice" className="btn-ghost mt-3 w-full justify-center">
            Open the practice engine
          </Link>
        </section>
      </div>

      <h2 className="mb-4 font-display text-2xl">Roadmap</h2>
      <ol className="relative space-y-4 border-l-2 border-line pl-6 sm:pl-8" aria-label="Stages">
        {main.map((stage) => (
          <li key={stage.id} className="relative">
            <StageNode stage={stage} statusOf={statusOf} />
            {branchesAfter(stage.number).map((b) => (
              <div key={b.id} className="relative mt-4 sm:ml-16">
                <div className="mb-1 flex items-center gap-1.5 text-xs text-sky">
                  <GitBranch size={13} /> Parallel track{b.note ? `: ${b.note}` : ''}
                </div>
                <StageNode stage={b} statusOf={statusOf} branch />
              </div>
            ))}
          </li>
        ))}
      </ol>
    </div>
  )
}

function StageNode({ stage, statusOf, branch }: { stage: GuitarStage; statusOf: Parameters<typeof stageProgress>[1]; branch?: boolean }) {
  const p = stageProgress(stage, statusOf)
  const complete = p.done === p.total
  return (
    <>
      {!branch && (
        <span
          className={`absolute top-5 -left-[2.05rem] grid h-7 w-7 place-items-center rounded-full border-2 font-mono text-xs font-bold sm:-left-[2.55rem] ${complete ? 'border-sage bg-sage text-ink' : p.started ? 'border-amber bg-ink text-amber' : 'border-line bg-ink text-muted'}`}
          aria-hidden="true"
        >
          {stage.number}
        </span>
      )}
      <Link to={`/guitar/stage/${stage.number}`} className={`card block p-4 transition hover:border-amber/50 ${branch ? 'border-dashed border-sky/40' : ''}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-xl">
            {branch && <span className="mr-2 font-mono text-sm text-sky">{stage.number}</span>}
            {stage.title}
          </h3>
          <span className="text-xs text-muted">{stage.timeframe}</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <ProgressBar pct={p.pct} className="flex-1" />
          <span className="w-24 text-right text-xs text-muted">
            {p.done}/{p.total} done
          </span>
        </div>
      </Link>
    </>
  )
}
