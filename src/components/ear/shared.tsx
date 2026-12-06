import { RotateCcw, Volume2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { accuracy, type ParamSource, type Score } from '../../theory/earTraining'

/** What every drill gets from the Ear training page. */
export interface DrillProps {
  /** The drill's settings, read from the page URL. */
  params: ParamSource
  /** Changes settings (null removes one); the drill then starts afresh. */
  update: (patch: Record<string, string | null>) => void
  /** Saved best streak for this drill. */
  best: number
  /** Called after every answer. */
  onScore: (score: Score) => void
}

export function ScoreBar({ score, best, onReset, children }: { score: Score; best: number; onReset: () => void; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm" aria-live="polite">
      <span>
        <span className="font-mono text-lg text-sage">{score.right}</span> right
      </span>
      <span>
        <span className="font-mono text-lg text-coral">{score.wrong}</span> wrong
      </span>
      <span>
        Streak <span className="font-mono text-lg text-amber">{score.streak}</span>
      </span>
      <span className="text-muted">Accuracy {accuracy(score)}%</span>
      <span className="text-muted">Best streak {Math.max(best, score.best)}</span>
      {children}
      <button className="chip ml-auto flex items-center gap-1" onClick={onReset}>
        <RotateCcw size={12} /> Reset
      </button>
    </div>
  )
}

export function DrillControls({ onPlay, picked, onNext }: { onPlay: () => void; picked: string | null; onNext: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className="btn-primary" onClick={onPlay}>
        <Volume2 size={16} /> Play
      </button>
      {picked !== null && (
        <button className="btn-ghost" onClick={onNext}>
          Next
        </button>
      )}
      <span className="text-sm text-muted">Press Play, listen (as often as you like), then choose an answer.</span>
    </div>
  )
}

export function AnswerButton({ label, sub, value, picked, correct, onPick }: { label: string; sub: string; value: string; picked: string | null; correct: string; onPick: (v: string) => void }) {
  const done = picked !== null
  const style = !done ? 'border-line bg-panel-2 hover:border-amber/50' : value === correct ? 'border-sage bg-sage/15' : value === picked ? 'border-coral bg-coral/15' : 'border-line bg-panel-2 opacity-60'
  return (
    <button className={`rounded-xl border p-3 text-left transition ${style}`} onClick={() => onPick(value)} disabled={done} aria-label={label}>
      <div className="font-semibold">{label}</div>
      <div className="text-xs text-muted">{sub}</div>
    </button>
  )
}

/** A row of on/off chips. */
export function ChipRow<T extends string>({ label, options, isOn, onToggle }: { label: string; options: { value: T; label: string }[]; isOn: (v: T) => boolean; onToggle: (v: T) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="label !mb-0 mr-1">{label}</span>
      {options.map((o) => (
        <button key={o.value} className={`chip ${isOn(o.value) ? 'chip-on' : ''}`} onClick={() => onToggle(o.value)} aria-pressed={isOn(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
