import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Ear, Grid3x3, Map, Music, Piano as PianoIcon } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { ChordDrill, FretboardGame, IntervalDrill } from '../components/ear/Drills'
import GuidedPath from '../components/ear/GuidedPath'
import NameIt from '../components/ear/NameIt'
import type { DrillProps } from '../components/ear/shared'
import { useAuth } from '../lib/auth'
import { EAR_PATH, nextStage, stageById, stageHref, type EarDrillMode } from '../course/earPath'
import { useEarProgress } from '../state/earProgress'
import type { Score } from '../theory/earTraining'

type Mode = 'path' | EarDrillMode

const MODES: { id: Mode; label: string; icon: typeof Ear; blurb: string }[] = [
  { id: 'path', label: 'Guided path', icon: Map, blurb: '' },
  { id: 'name', label: 'Name it', icon: PianoIcon, blurb: 'Hear one note or chord, replay it as often as you like, pick your answer on the keyboard and submit to see how you did.' },
  { id: 'intervals', label: 'Intervals', icon: Ear, blurb: 'Hear two notes and name the distance between them: the key to playing by ear and transcribing.' },
  { id: 'chords', label: 'Chord qualities', icon: Music, blurb: 'Hear a chord and tell its type: major, minor, 7th and more.' },
  { id: 'fretboard', label: 'Fretboard notes', icon: Grid3x3, blurb: 'Find the note on the string as fast as you can. Knowing the neck is the base for scales, chords and reading.' },
]

export default function EarTraining() {
  const [params, setParams] = useSearchParams()
  const mode: Mode = MODES.some((m) => m.id === params.get('mode')) ? (params.get('mode') as Mode) : 'path'
  const { user } = useAuth()
  const ear = useEarProgress(user!.uid)
  const info = MODES.find((m) => m.id === mode)!

  // A drill opened from the guided path counts towards that stage while its settings are unchanged.
  const stage = stageById(params.get('stage'))
  const activeStage = stage?.drill?.mode === mode ? stage : undefined

  // The drill restarts whenever its settings change.
  const settingsKey = [...params.entries()]
    .filter(([k]) => k !== 'stage')
    .map(([k, v]) => `${k}=${v}`)
    .join('&')
  const [progress, setProgress] = useState({ key: '', streak: 0 })
  const streak = progress.key === settingsKey ? progress.streak : 0

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) next.delete(k)
      else next.set(k, v)
    }
    next.delete('stage')
    setParams(next, { replace: true })
  }

  const onScore = (s: Score) => {
    ear.recordBest(mode, s.best)
    setProgress({ key: settingsKey, streak: s.streak })
    if (activeStage?.goal && s.streak >= activeStage.goal && !ear.isDone(activeStage.id)) ear.setDone(activeStage.id, true)
  }

  const drill: DrillProps = { params, update, best: ear.values[mode] ?? 0, onScore }

  return (
    <div>
      <PageHeader title="Ear training" subtitle="Follow the guided path, or pick a drill. A few minutes a day does more than an hour once a week. Your best streaks and progress are saved." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Drill">
        {MODES.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={mode === id} className={`chip flex items-center gap-1.5 ${mode === id ? 'chip-on' : ''}`} onClick={() => setParams({ mode: id }, { replace: true })}>
            <Icon size={14} /> {label}
            {id !== 'path' && ear.values[id] ? <span className="ml-1 text-[11px] text-muted">best {ear.values[id]}</span> : null}
          </button>
        ))}
      </div>

      {mode === 'path' ? (
        <GuidedPath isDone={ear.isDone} setDone={ear.setDone} />
      ) : (
        <>
          {activeStage ? <StageBanner stageId={activeStage.id} streak={streak} done={ear.isDone(activeStage.id)} isDone={ear.isDone} /> : <p className="mb-4 max-w-3xl text-sm text-muted">{info.blurb}</p>}
          <div key={settingsKey}>
            {mode === 'name' && <NameIt {...drill} />}
            {mode === 'intervals' && <IntervalDrill {...drill} />}
            {mode === 'chords' && <ChordDrill {...drill} />}
            {mode === 'fretboard' && <FretboardGame {...drill} bestRound={ear.values['fretboard-round'] ?? 0} onRound={(n) => ear.recordBest('fretboard-round', n)} />}
          </div>
        </>
      )}
    </div>
  )
}

/** Shows the guided-path stage a drill belongs to, the goal and progress towards it. */
function StageBanner({ stageId, streak, done, isDone }: { stageId: string; streak: number; done: boolean; isDone: (id: string) => boolean }) {
  const stage = stageById(stageId)!
  const n = EAR_PATH.indexOf(stage) + 1
  const goal = stage.goal ?? 1
  const next = nextStage(isDone)
  return (
    <section className={`card mb-4 p-4 ${done ? 'border-sage/60' : 'border-amber/50'}`} aria-live="polite">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1">
          <p className="label !mb-0.5">
            Guided path · stage {n} of {EAR_PATH.length}
          </p>
          <p className="font-semibold">{stage.title}</p>
          <p className="text-sm text-muted">{stage.how[0]}</p>
        </div>
        {done ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 font-semibold text-sage">
              <CheckCircle2 size={18} /> Stage complete
            </span>
            {next && next.id !== stage.id && (
              <Link to={stageHref(next)} className="btn-primary">
                Next: {next.title}
              </Link>
            )}
            <Link to="/ear?mode=path" className="btn-ghost">
              Back to the path
            </Link>
          </div>
        ) : (
          <div className="w-full sm:w-64">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted">Goal: {goal} right in a row</span>
              <span className="font-mono text-amber">
                {Math.min(streak, goal)}/{goal}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-panel-2">
              <div className="h-full rounded-full bg-amber transition-all" style={{ width: `${(100 * Math.min(streak, goal)) / goal}%` }} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
