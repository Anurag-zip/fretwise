import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Ear, Grid3x3, Music, RotateCcw, Timer, Volume2 } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import Fretboard, { type Dot } from '../components/Fretboard'
import { audio, playNote, strum } from '../audio/engine'
import { useAuth } from '../lib/auth'
import { useSettings } from '../state/settings'
import { earKey } from '../state/sync'
import { STANDARD_TUNING } from '../theory/exercises'
import { STRING_NAMES } from '../theory/licks'
import { fmt, mod, SHARP_NAMES } from '../theory/notes'
import {
  accuracy,
  chordQuestion,
  EMPTY_SCORE,
  fretAnswers,
  fretQuestion,
  INTERVAL_LEVELS,
  intervalQuestion,
  INTERVALS,
  isFretAnswer,
  QUALITIES,
  QUALITY_LEVELS,
  scoreAnswer,
  type ChordQuestion,
  type Direction,
  type FretQuestion,
  type IntervalLevel,
  type IntervalQuestion,
  type QualityLevel,
  type Score,
} from '../theory/earTraining'

type Mode = 'fretboard' | 'intervals' | 'chords'

const MODES: { id: Mode; label: string; icon: typeof Ear; blurb: string }[] = [
  { id: 'fretboard', label: 'Fretboard notes', icon: Grid3x3, blurb: 'Find the note on the string as fast as you can. Knowing the neck is the base for scales, chords and reading.' },
  { id: 'intervals', label: 'Intervals', icon: Ear, blurb: 'Hear two notes and name the distance between them: the key to playing by ear and transcribing.' },
  { id: 'chords', label: 'Chord qualities', icon: Music, blurb: 'Hear a chord and tell its type: major, minor, 7th and more.' },
]

const STRING_LABELS = ['6th (low E)', '5th (A)', '4th (D)', '3rd (G)', '2nd (B)', '1st (high e)']
const ROUND_SECONDS = 60

/** Personal bests per mode, saved for each user. */
function useBests(uid: string) {
  const storageKey = earKey(uid)
  const [bests, setBests] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) ?? '{}') as Record<string, number>
    } catch {
      return {}
    }
  })
  const record = (name: string, value: number) => {
    if (value <= (bests[name] ?? 0)) return
    const next = { ...bests, [name]: value }
    setBests(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* storage full or unavailable */
    }
  }
  return { bests, record }
}

const rand = () => Math.random()

export default function EarTraining() {
  const [params, setParams] = useSearchParams()
  const mode: Mode = MODES.some((m) => m.id === params.get('mode')) ? (params.get('mode') as Mode) : 'fretboard'
  const { user } = useAuth()
  const { bests, record } = useBests(user!.uid)
  const info = MODES.find((m) => m.id === mode)!

  return (
    <div>
      <PageHeader title="Ear training & fretboard game" subtitle="Short daily drills: a few minutes a day does more than an hour once a week. Your best streaks are saved." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Drill">
        {MODES.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={mode === id} className={`chip flex items-center gap-1.5 ${mode === id ? 'chip-on' : ''}`} onClick={() => setParams({ mode: id }, { replace: true })}>
            <Icon size={14} /> {label}
            {bests[id] ? <span className="ml-1 text-[11px] text-muted">best {bests[id]}</span> : null}
          </button>
        ))}
      </div>
      <p className="mb-4 max-w-3xl text-sm text-muted">{info.blurb}</p>
      {mode === 'fretboard' && <FretboardGame best={bests.fretboard ?? 0} bestRound={bests['fretboard-round'] ?? 0} record={record} />}
      {mode === 'intervals' && <IntervalDrill best={bests.intervals ?? 0} record={record} />}
      {mode === 'chords' && <ChordDrill best={bests.chords ?? 0} record={record} />}
    </div>
  )
}

function ScoreBar({ score, best, children }: { score: Score; best: number; children?: React.ReactNode }) {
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
    </div>
  )
}

type Record_ = (name: string, value: number) => void

// ── Fretboard notes ───────────────────────────────────────────

function FretboardGame({ best, bestRound, record }: { best: number; bestRound: number; record: Record_ }) {
  const { settings } = useSettings()
  const [strings, setStrings] = useState([0, 1])
  const [naturalOnly, setNaturalOnly] = useState(true)
  const [q, setQ] = useState<FretQuestion>(() => fretQuestion(rand, [0, 1], true))
  const [score, setScore] = useState<Score>(EMPTY_SCORE)
  const [miss, setMiss] = useState<{ string: number; fret: number } | null>(null)
  const [hit, setHit] = useState<number | null>(null)
  const [roundEnd, setRoundEnd] = useState<number | null>(null)
  const [roundScore, setRoundScore] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const maxFret = 12

  const next = (s = strings, n = naturalOnly) => {
    setQ((prev) => fretQuestion(rand, s, n, prev))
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
    record('fretboard-round', score.right)
    setRoundEnd(null)
  }, [left, score.right, record])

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
    record('fretboard', s.best)
    if (ok) {
      setHit(fret)
      window.setTimeout(() => next(), 450)
    } else setMiss({ string, fret })
  }

  const toggleString = (s: number) => {
    const list = strings.includes(s) ? strings.filter((x) => x !== s) : [...strings, s].sort()
    if (!list.length) return
    setStrings(list)
    next(list)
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
        <span className="label !mb-0 mr-1">Strings</span>
        {STRING_LABELS.map((l, s) => (
          <button key={s} className={`chip ${strings.includes(s) ? 'chip-on' : ''}`} onClick={() => toggleString(s)} aria-pressed={strings.includes(s)}>
            {l}
          </button>
        ))}
        <label className="ml-2 flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={!naturalOnly}
            onChange={(e) => {
              setNaturalOnly(!e.target.checked)
              next(strings, !e.target.checked)
            }}
          />
          Include sharps and flats
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="text-xl" aria-live="assertive">
          Find <span className="font-display text-4xl text-amber">{fmt(q.note)}</span> on the <span className="font-semibold">{STRING_LABELS[q.string]}</span> string
        </div>
        {miss && (
          <button className="btn-ghost" onClick={() => next()}>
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

      <ScoreBar score={score} best={best}>
        {roundScore !== null && <span className="text-amber">Round: {roundScore} notes in {ROUND_SECONDS} seconds</span>}
        {bestRound > 0 && <span className="text-muted">Best round {bestRound}</span>}
        <button className="chip ml-auto flex items-center gap-1" onClick={() => setScore(EMPTY_SCORE)}>
          <RotateCcw size={12} /> Reset
        </button>
      </ScoreBar>
      <p className="text-xs text-muted">
        Tip: learn the natural notes on the 6th and 5th strings first. Use octave shapes to find the same note on the other strings: two strings up and two frets up.
      </p>
    </section>
  )
}

// ── Intervals and chords share the same question/answer loop ───────

function useDrill<Q>(make: () => Q, play: (q: Q) => void, correct: (q: Q, answer: string) => boolean, recordName: string, record: Record_) {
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
    const ok = correct(q, a)
    setPicked(a)
    const s = scoreAnswer(score, ok)
    setScore(s)
    record(recordName, s.best)
    if (ok) window.setTimeout(nextQuestion, 900)
  }
  return { q, picked, score, answer, nextQuestion, replay: () => play(q), reset: () => setScore(EMPTY_SCORE), restart: nextQuestion }
}

function playInterval(q: IntervalQuestion) {
  if (q.direction === 'together') return strum(q.notes, 0)
  const t = audio().ctx.currentTime + 0.05
  playNote(q.notes[0], t)
  playNote(q.notes[1], t + 0.75)
}

function IntervalDrill({ best, record }: { best: number; record: Record_ }) {
  const [level, setLevel] = useState<IntervalLevel>('easy')
  const [direction, setDirection] = useState<Direction>('up')
  const allowed = INTERVAL_LEVELS[level]
  const d = useDrill(
    () => intervalQuestion(rand, allowed, direction),
    playInterval,
    (q, a) => String(q.semis) === a,
    'intervals',
    record,
  )
  const choices = INTERVALS.filter((i) => allowed.includes(i.semis))
  const right = INTERVALS.find((i) => i.semis === d.q.semis)!

  // a new setting starts a new question in that setting
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    d.restart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, direction])

  return (
    <section className="card space-y-4 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="label !mb-0 mr-1">Level</span>
        {(['easy', 'medium', 'all'] as const).map((l) => (
          <button key={l} className={`chip ${level === l ? 'chip-on' : ''}`} onClick={() => setLevel(l)} aria-pressed={level === l}>
            {l === 'easy' ? 'Easy (3rd, 5th, octave)' : l === 'medium' ? 'Medium' : 'All 12'}
          </button>
        ))}
        <span className="label !mb-0 ml-4 mr-1">Played</span>
        {(['up', 'down', 'together'] as const).map((x) => (
          <button key={x} className={`chip ${direction === x ? 'chip-on' : ''}`} onClick={() => setDirection(x)} aria-pressed={direction === x}>
            {x === 'up' ? 'Rising' : x === 'down' ? 'Falling' : 'Together'}
          </button>
        ))}
      </div>
      <DrillControls onPlay={d.replay} picked={d.picked} onNext={d.nextQuestion} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {choices.map((i) => (
          <AnswerButton key={i.semis} label={i.name} sub={i.short} value={String(i.semis)} picked={d.picked} correct={String(d.q.semis)} onPick={d.answer} />
        ))}
      </div>
      {d.picked !== null && (
        <p className="text-sm" aria-live="polite">
          It was a <span className="font-semibold text-amber">{right.name}</span> ({right.semis} half steps). {right.hint}
        </p>
      )}
      <ScoreBar score={d.score} best={best}>
        <button className="chip ml-auto flex items-center gap-1" onClick={d.reset}>
          <RotateCcw size={12} /> Reset
        </button>
      </ScoreBar>
    </section>
  )
}

function ChordDrill({ best, record }: { best: number; record: Record_ }) {
  const [level, setLevel] = useState<QualityLevel>('triads')
  const allowed = QUALITY_LEVELS[level]
  const d = useDrill(
    () => chordQuestion(rand, allowed),
    (q: ChordQuestion) => strum(q.notes, 0.04),
    (q, a) => q.suffix === a,
    'chords',
    record,
  )
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    d.restart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level])
  const right = QUALITIES.find((x) => x.suffix === d.q.suffix)!

  return (
    <section className="card space-y-4 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="label !mb-0 mr-1">Level</span>
        {(['triads', 'sevenths', 'all'] as const).map((l) => (
          <button key={l} className={`chip ${level === l ? 'chip-on' : ''}`} onClick={() => setLevel(l)} aria-pressed={level === l}>
            {l === 'triads' ? 'Triads' : l === 'sevenths' ? '7th chords' : 'Everything'}
          </button>
        ))}
      </div>
      <DrillControls onPlay={d.replay} picked={d.picked} onNext={d.nextQuestion} />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {QUALITIES.filter((x) => allowed.includes(x.suffix)).map((x) => (
          <AnswerButton key={x.suffix} label={x.name} sub={x.hint} value={x.suffix} picked={d.picked} correct={d.q.suffix} onPick={d.answer} />
        ))}
      </div>
      {d.picked !== null && (
        <p className="text-sm" aria-live="polite">
          It was <span className="font-semibold text-amber">{right.name}</span>. {right.hint}
        </p>
      )}
      <ScoreBar score={d.score} best={best}>
        <button className="chip ml-auto flex items-center gap-1" onClick={d.reset}>
          <RotateCcw size={12} /> Reset
        </button>
      </ScoreBar>
    </section>
  )
}

function DrillControls({ onPlay, picked, onNext }: { onPlay: () => void; picked: string | null; onNext: () => void }) {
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

function AnswerButton({ label, sub, value, picked, correct, onPick }: { label: string; sub: string; value: string; picked: string | null; correct: string; onPick: (v: string) => void }) {
  const done = picked !== null
  const style = !done ? 'border-line bg-panel-2 hover:border-amber/50' : value === correct ? 'border-sage bg-sage/15' : value === picked ? 'border-coral bg-coral/15' : 'border-line bg-panel-2 opacity-60'
  return (
    <button className={`rounded-xl border p-3 text-left transition ${style}`} onClick={() => onPick(value)} disabled={done} aria-label={label}>
      <div className="font-semibold">{label}</div>
      <div className="text-xs text-muted">{sub}</div>
    </button>
  )
}
