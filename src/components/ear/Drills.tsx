import { useEffect, useRef, useState } from 'react'
import { Timer } from 'lucide-react'
import Fretboard, { type Dot } from '../Fretboard'
import { audio, playNote, strum } from '../../audio/engine'
import { useSettings } from '../../state/settings'
import { STANDARD_TUNING } from '../../theory/exercises'
import { STRING_NAMES } from '../../theory/licks'
import { fmt, mod, SHARP_NAMES } from '../../theory/notes'
import {
  chordQuestion,
  chordSettings,
  EMPTY_SCORE,
  fretAnswers,
  fretQuestion,
  fretSettings,
  INTERVAL_LEVELS,
  intervalQuestion,
  intervalSettings,
  INTERVALS,
  isFretAnswer,
  QUALITIES,
  QUALITY_LEVELS,
  scoreAnswer,
  type ChordQuestion,
  type FretQuestion,
  type IntervalQuestion,
  type Score,
} from '../../theory/earTraining'
import { AnswerButton, ChipRow, DrillControls, ScoreBar, type DrillProps } from './shared'

const rand = () => Math.random()

// ── Fretboard notes ───────────────────────────────────────────

const STRING_LABELS = ['6th (low E)', '5th (A)', '4th (D)', '3rd (G)', '2nd (B)', '1st (high e)']
const ROUND_SECONDS = 60

export function FretboardGame({ params, update, best, onScore, bestRound, onRound }: DrillProps & { bestRound: number; onRound: (notes: number) => void }) {
  const { settings } = useSettings()
  const { strings, naturalOnly } = fretSettings(params)
  const [q, setQ] = useState<FretQuestion>(() => fretQuestion(rand, strings, naturalOnly))
  const [score, setScore] = useState<Score>(EMPTY_SCORE)
  const [miss, setMiss] = useState<{ string: number; fret: number } | null>(null)
  const [hit, setHit] = useState<number | null>(null)
  const [roundEnd, setRoundEnd] = useState<number | null>(null)
  const [roundScore, setRoundScore] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const maxFret = 12

  const next = () => {
    setQ((prev) => fretQuestion(rand, strings, naturalOnly, prev))
    setMiss(null)
    setHit(null)
  }

  // the 60-second round
  useEffect(() => {
    if (roundEnd === null) return
    const t = window.setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [roundEnd])
  const left = roundEnd === null ? null : Math.max(0, Math.ceil((roundEnd - now) / 1000))
  const finished = useRef(false)
  useEffect(() => {
    if (left !== 0 || finished.current) return
    finished.current = true
    setRoundScore(score.right)
    onRound(score.right)
    setRoundEnd(null)
  }, [left, score.right, onRound])

  const startRound = () => {
    finished.current = false
    setScore(EMPTY_SCORE)
    setRoundScore(null)
    setNow(Date.now())
    setRoundEnd(Date.now() + ROUND_SECONDS * 1000)
    next()
  }

  const answer = (string: number, fret: number) => {
    if (hit !== null) return
    playNote(STANDARD_TUNING[string] + fret)
    const ok = isFretAnswer(q, STANDARD_TUNING, string, fret)
    const s = scoreAnswer(score, ok)
    setScore(s)
    onScore(s)
    if (ok) {
      setHit(fret)
      window.setTimeout(next, 450)
    } else setMiss({ string, fret })
  }

  const toggleString = (s: number) => {
    const list = strings.includes(s) ? strings.filter((x) => x !== s) : [...strings, s].sort()
    if (list.length) update({ strings: list.join(',') })
  }

  const dots: Dot[] = []
  if (hit !== null) dots.push({ string: q.string, fret: hit, label: fmt(q.note), kind: 'root' })
  if (miss) {
    dots.push({ string: miss.string, fret: miss.fret, label: fmt(SHARP_NAMES[mod(STANDARD_TUNING[miss.string] + miss.fret, 12)]), kind: 'dim' })
    for (const f of fretAnswers(q, STANDARD_TUNING, maxFret)) dots.push({ string: q.string, fret: f, label: fmt(q.note), kind: 'chord' })
  }

  return (
    <section className="card space-y-4 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <ChipRow label="Strings" options={STRING_LABELS.map((label, i) => ({ value: String(i), label }))} isOn={(v) => strings.includes(Number(v))} onToggle={(v) => toggleString(Number(v))} />
        <label className="ml-2 flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={!naturalOnly} onChange={(e) => update({ all: e.target.checked ? '1' : null })} />
          Include sharps and flats
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="text-xl" aria-live="assertive">
          Find <span className="font-display text-4xl text-amber">{fmt(q.note)}</span> on the <span className="font-semibold">{STRING_LABELS[q.string]}</span> string
        </div>
        {miss && (
          <button className="btn-ghost" onClick={next}>
            Next
          </button>
        )}
        <div className="ml-auto flex items-center gap-2">
          {left !== null ? (
            <span className="flex items-center gap-1 font-mono text-2xl text-amber">
              <Timer size={20} /> {left}s
            </span>
          ) : (
            <button className="btn-primary" onClick={startRound}>
              <Timer size={16} /> {ROUND_SECONDS}-second round
            </button>
          )}
        </div>
      </div>

      <Fretboard tuning={STANDARD_TUNING} stringNames={STRING_NAMES} maxFret={maxFret} leftHanded={settings.leftHanded} dots={dots} onNoteClick={answer} />

      <ScoreBar score={score} best={best} onReset={() => setScore(EMPTY_SCORE)}>
        {roundScore !== null && (
          <span className="text-amber">
            Round: {roundScore} notes in {ROUND_SECONDS} seconds
          </span>
        )}
        {bestRound > 0 && <span className="text-muted">Best round {bestRound}</span>}
      </ScoreBar>
      <p className="text-xs text-muted">
        Tip: learn the natural notes on the 6th and 5th strings first. Use octave shapes to find the same note on the other strings: two strings up and two frets up.
      </p>
    </section>
  )
}

// ── Intervals and chord qualities share one question/answer loop ─────

function useDrill<Q>(make: () => Q, play: (q: Q) => void, correct: (q: Q, answer: string) => boolean, onScore: (s: Score) => void) {
  const [q, setQ] = useState<Q>(make)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState<Score>(EMPTY_SCORE)
  const nextQuestion = () => {
    const n = make()
    setQ(n)
    setPicked(null)
    play(n)
  }
  const answer = (a: string) => {
    if (picked !== null) return
    setPicked(a)
    const s = scoreAnswer(score, correct(q, a))
    setScore(s)
    onScore(s)
    if (correct(q, a)) window.setTimeout(nextQuestion, 900)
  }
  return { q, picked, score, answer, nextQuestion, replay: () => play(q), reset: () => setScore(EMPTY_SCORE) }
}

function playInterval(q: IntervalQuestion) {
  if (q.direction === 'together') return strum(q.notes, 0)
  const t = audio().ctx.currentTime + 0.05
  playNote(q.notes[0], t)
  playNote(q.notes[1], t + 0.75)
}

export function IntervalDrill({ params, update, best, onScore }: DrillProps) {
  const { level, direction } = intervalSettings(params)
  const allowed = INTERVAL_LEVELS[level]
  const d = useDrill(
    () => intervalQuestion(rand, allowed, direction),
    playInterval,
    (q, a) => String(q.semis) === a,
    onScore,
  )
  const right = INTERVALS.find((i) => i.semis === d.q.semis)!

  return (
    <section className="card space-y-4 p-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <ChipRow
          label="Level"
          options={[
            { value: 'easy', label: 'Easy (3rd, 5th, octave)' },
            { value: 'medium', label: 'Medium' },
            { value: 'all', label: 'All 12' },
          ]}
          isOn={(v) => v === level}
          onToggle={(v) => update({ level: v })}
        />
        <ChipRow
          label="Played"
          options={[
            { value: 'up', label: 'Rising' },
            { value: 'down', label: 'Falling' },
            { value: 'together', label: 'Together' },
          ]}
          isOn={(v) => v === direction}
          onToggle={(v) => update({ dir: v })}
        />
      </div>
      <DrillControls onPlay={d.replay} picked={d.picked} onNext={d.nextQuestion} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {INTERVALS.filter((i) => allowed.includes(i.semis)).map((i) => (
          <AnswerButton key={i.semis} label={i.name} sub={i.short} value={String(i.semis)} picked={d.picked} correct={String(d.q.semis)} onPick={d.answer} />
        ))}
      </div>
      {d.picked !== null && (
        <p className="text-sm" aria-live="polite">
          It was a <span className="font-semibold text-amber">{right.name}</span> ({right.semis} half steps). {right.hint}
        </p>
      )}
      <ScoreBar score={d.score} best={best} onReset={d.reset} />
    </section>
  )
}

const QUALITY_PRESETS = [
  { label: 'Major / minor', q: ['major', 'minor'] },
  { label: 'Triads', q: QUALITY_LEVELS.triads },
  { label: '7th chords', q: QUALITY_LEVELS.sevenths },
  { label: 'Everything', q: QUALITY_LEVELS.all },
]

/** Chord-quality chips: presets plus one toggle per quality (at least one stays on). */
export function QualityPicker({ qualities, onChange }: { qualities: string[]; onChange: (q: string[]) => void }) {
  const same = (a: string[]) => a.length === qualities.length && a.every((x) => qualities.includes(x))
  const toggle = (s: string) => {
    const next = qualities.includes(s) ? qualities.filter((x) => x !== s) : QUALITIES.map((x) => x.suffix).filter((x) => x === s || qualities.includes(x))
    if (next.length) onChange(next)
  }
  return (
    <div className="space-y-2">
      <ChipRow label="Quick pick" options={QUALITY_PRESETS.map((p) => ({ value: p.label, label: p.label }))} isOn={(v) => same(QUALITY_PRESETS.find((p) => p.label === v)!.q)} onToggle={(v) => onChange(QUALITY_PRESETS.find((p) => p.label === v)!.q)} />
      <ChipRow label="Chord types" options={QUALITIES.map((x) => ({ value: x.suffix, label: x.name }))} isOn={(v) => qualities.includes(v)} onToggle={toggle} />
    </div>
  )
}

export function ChordDrill({ params, update, best, onScore }: DrillProps) {
  const { qualities } = chordSettings(params)
  const d = useDrill(
    () => chordQuestion(rand, qualities),
    (q: ChordQuestion) => strum(q.notes, 0.04),
    (q, a) => q.suffix === a,
    onScore,
  )
  const right = QUALITIES.find((x) => x.suffix === d.q.suffix)!

  return (
    <section className="card space-y-4 p-5">
      <QualityPicker qualities={qualities} onChange={(q) => update({ q: q.join(',') })} />
      <DrillControls onPlay={d.replay} picked={d.picked} onNext={d.nextQuestion} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {QUALITIES.filter((x) => qualities.includes(x.suffix)).map((x) => (
          <AnswerButton key={x.suffix} label={x.name} sub={x.hint} value={x.suffix} picked={d.picked} correct={d.q.suffix} onPick={d.answer} />
        ))}
      </div>
      {d.picked !== null && (
        <p className="text-sm" aria-live="polite">
          It was <span className="font-semibold text-amber">{right.name}</span>. {right.hint}
        </p>
      )}
      <ScoreBar score={d.score} best={best} onReset={d.reset} />
    </section>
  )
}
