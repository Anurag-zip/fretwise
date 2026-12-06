import { useState } from 'react'
import { CheckCircle2, Play, Volume2, XCircle } from 'lucide-react'
import { audio, playNote, strumAt } from '../../audio/engine'
import { chordTypeBySuffix } from '../../theory/chords'
import { checkName, chordNotes, EMPTY_SCORE, PC_LABELS as PC_NAMES, nameQuestion, nameSettings, QUALITIES, REFERENCE_MIDI, scoreAnswer, type NameQuestion, type NameSettings, type Score } from '../../theory/earTraining'
import Piano from './Piano'
import { QualityPicker } from './Drills'
import { ChipRow, ScoreBar, type DrillProps } from './shared'

const rand = () => Math.random()

/** Plays the notes of a question (together, as a strum, for a chord), optionally after the reference C. */
function playQuestion(notes: number[], reference: boolean) {
  const t0 = audio().ctx.currentTime + 0.05
  const at = reference ? t0 + 1.1 : t0
  if (reference) playNote(REFERENCE_MIDI, t0)
  if (notes.length === 1) playNote(notes[0], at)
  else strumAt(notes, at, 0.03)
}

/** Notes for an answer, in the same register as the question. */
const answerNotes = (pc: number, suffix: string | null) => (suffix === null ? [48 + pc] : chordNotes(pc, suffix))

const nameOf = (pc: number, suffix: string | null) => {
  const root = PC_NAMES[pc]
  if (suffix === null) return root
  const q = QUALITIES.find((x) => x.suffix === suffix)
  return `${root} ${q?.name.toLowerCase() ?? suffix}`
}

interface Answer {
  q: NameQuestion
  pc: number
  suffix: string | null
  correct: boolean
}

export default function NameIt({ params, update, best, onScore }: DrillProps) {
  const settings: NameSettings = nameSettings(params)
  const isChord = settings.kind === 'chord'
  const [q, setQ] = useState<NameQuestion | null>(null)
  const [pc, setPc] = useState<number | null>(null)
  const [suffix, setSuffix] = useState<string | null>(null)
  const [result, setResult] = useState<ReturnType<typeof checkName> | null>(null)
  const [score, setScore] = useState<Score>(EMPTY_SCORE)
  const [history, setHistory] = useState<Answer[]>([])

  const ask = () => {
    const next = nameQuestion(rand, settings, q ?? undefined)
    setQ(next)
    setPc(null)
    setSuffix(null)
    setResult(null)
    playQuestion(next.notes, settings.reference)
  }

  const ready = q !== null && pc !== null && (!isChord || suffix !== null) && result === null
  const submit = () => {
    if (!ready) return
    const r = checkName(q, pc, isChord ? suffix : null)
    setResult(r)
    const s = scoreAnswer(score, r.correct)
    setScore(s)
    onScore(s)
    setHistory((h) => [{ q, pc, suffix: isChord ? suffix : null, correct: r.correct }, ...h].slice(0, 10))
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'Enter') return
    if (result) ask()
    else submit()
  }

  return (
    <section className="card space-y-5 p-5" onKeyDown={onKey}>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <ChipRow
            label="Play"
            options={[
              { value: 'note', label: 'A single note' },
              { value: 'chord', label: 'A chord' },
            ]}
            isOn={(v) => v === settings.kind}
            onToggle={(v) => update({ kind: v })}
          />
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={!settings.naturalOnly} onChange={(e) => update({ all: e.target.checked ? '1' : null })} />
            Include sharps and flats
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={settings.reference} onChange={(e) => update({ ref: e.target.checked ? null : '0' })} />
            Play a C first (reference)
          </label>
        </div>
        {isChord && <QualityPicker qualities={settings.qualities} onChange={(list) => update({ q: list.join(',') })} />}
      </div>

      {/* Play controls */}
      <div className="flex flex-wrap items-center gap-2">
        {q === null ? (
          <button className="btn-primary" onClick={ask}>
            <Play size={16} /> Start
          </button>
        ) : (
          <>
            <button className="btn-primary" onClick={() => playQuestion(q.notes, false)}>
              <Volume2 size={16} /> Replay {isChord ? 'chord' : 'note'}
            </button>
            {settings.reference && (
              <button className="btn-ghost" onClick={() => playNote(REFERENCE_MIDI)}>
                <Volume2 size={16} /> Replay C
              </button>
            )}
          </>
        )}
        <span className="text-sm text-muted">
          {q === null
            ? `Press Start: you will hear ${settings.reference ? 'a C, then ' : ''}${isChord ? 'a chord' : 'a note'}.`
            : result === null
              ? `Which ${isChord ? 'chord' : 'note'} was it? Choose${isChord ? ' its root and type' : ' it on the keyboard'}, then Submit.`
              : 'Compare the two, then go to the next question.'}
        </span>
      </div>

      {/* Answer */}
      <div className={q === null ? 'pointer-events-none opacity-40' : ''}>
        <p className="label">{isChord ? '1. Root note' : 'Your answer'}</p>
        <Piano selected={pc} correct={result ? q!.pc : null} wrong={result && !result.root ? pc : null} disabled={q === null || result !== null} onSelect={setPc} />
        {isChord && (
          <div className="mt-4">
            <p className="label">2. Chord type</p>
            <div className="flex flex-wrap gap-2">
              {QUALITIES.filter((x) => settings.qualities.includes(x.suffix)).map((x) => {
                const state = result ? (x.suffix === q!.suffix ? 'border-sage bg-sage/15' : x.suffix === suffix ? 'border-coral bg-coral/15' : 'opacity-50') : suffix === x.suffix ? 'chip-on' : ''
                return (
                  <button key={x.suffix} className={`chip ${state}`} disabled={q === null || result !== null} onClick={() => setSuffix(x.suffix)} aria-pressed={suffix === x.suffix}>
                    {x.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {result === null ? (
        <button className="btn-primary" disabled={!ready} onClick={submit}>
          Submit
        </button>
      ) : (
        <div className={`rounded-xl border p-4 ${result.correct ? 'border-sage bg-sage/10' : 'border-coral bg-coral/10'}`} aria-live="polite">
          <div className="flex flex-wrap items-center gap-2 text-lg font-semibold">
            {result.correct ? <CheckCircle2 className="text-sage" /> : <XCircle className="text-coral" />}
            <span>
              {result.correct ? 'Right!' : 'Not quite.'} It was <span className="text-amber">{nameOf(q!.pc, q!.suffix)}</span>
              {isChord && ` (${PC_NAMES[q!.pc].split('/')[0]}${chordTypeBySuffix(q!.suffix!)?.symbol ?? ''})`}.
            </span>
          </div>
          {!result.correct && (
            <ul className="mt-1 space-y-0.5 text-sm">
              <li>
                {result.root ? '✓' : '✗'} {isChord ? 'Root' : 'Note'}: you chose {PC_NAMES[pc!]}
                {!result.root && `, it was ${PC_NAMES[q!.pc]}`}
              </li>
              {isChord && (
                <li>
                  {result.quality ? '✓' : '✗'} Type: you chose {QUALITIES.find((x) => x.suffix === suffix)?.name}
                  {!result.quality && `, it was ${QUALITIES.find((x) => x.suffix === q!.suffix)?.name}`}
                </li>
              )}
            </ul>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="chip inline-flex items-center gap-1" onClick={() => playQuestion(q!.notes, false)}>
              <Volume2 size={12} /> Hear the right answer
            </button>
            {!result.correct && (
              <button className="chip inline-flex items-center gap-1" onClick={() => playQuestion(answerNotes(pc!, isChord ? suffix : null), false)}>
                <Volume2 size={12} /> Hear your answer
              </button>
            )}
            <button className="btn-primary ml-auto" onClick={ask}>
              Next question
            </button>
          </div>
        </div>
      )}

      <ScoreBar score={score} best={best} onReset={() => (setScore(EMPTY_SCORE), setHistory([]))} />

      {history.length > 0 && (
        <div>
          <p className="label">This session</p>
          <ol className="divide-y divide-line/60 text-sm">
            {history.map((h, i) => (
              <li key={history.length - i} className="flex flex-wrap items-center gap-x-3 py-1.5">
                <span className="w-6 font-mono text-xs text-muted">{history.length - i}</span>
                {h.correct ? <CheckCircle2 size={14} className="text-sage" /> : <XCircle size={14} className="text-coral" />}
                <span>
                  Played <strong>{nameOf(h.q.pc, h.q.suffix)}</strong>
                </span>
                {!h.correct && <span className="text-muted">you said {nameOf(h.pc, h.suffix)}</span>}
                <button className="ml-auto text-xs text-amber hover:underline" onClick={() => playQuestion(h.q.notes, false)}>
                  Play again
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
