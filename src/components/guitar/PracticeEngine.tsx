import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, RefreshCw, Timer, X } from 'lucide-react'
import Fretboard, { type Dot } from '../Fretboard'
import PhrasePlayer from '../solos/PhrasePlayer'
import { ChordBox, PlayButton, RhythmGrid, StrumPatternView } from './Diagrams'
import { useLoop } from './useLoop'
import { useMetronome } from '../MetronomeControls'
import { metronome } from '../../audio/metronome'
import { playNote, strumAt } from '../../audio/engine'
import { useAuth } from '../../lib/auth'
import { useGuitarProgress } from '../../state/guitarProgress'
import { useSettings } from '../../state/settings'
import type { DiagramSpec, ExercisePreset, PracticeLevel } from '../../course/guitar/types'
import { CHORD_SHAPES, STANDARD_TUNING } from '../../theory/exercises'
import {
  chordChanges,
  noteQuestion,
  pickingExercise,
  PRACTICE_LEVELS,
  rhythmBar,
  scaleExercise,
  strumPattern,
  strumText,
  type PickingKind,
} from '../../theory/guitarPractice'
import { scaleNoteNames, STRING_NAMES } from '../../theory/licks'
import { fmt, pcOf, ROOTS } from '../../theory/notes'
import { scaleById } from '../../theory/scales'

// The Guitar section's practice engine. Every drill has a difficulty level, a "New exercise"
// button, plays at the global metronome tempo and logs practice time for the weekly chart.

export type PracticeMode = ExercisePreset['kind']

const MODES: { id: PracticeMode; label: string; blurb: string }[] = [
  { id: 'chord-changes', label: 'Chord changes', blurb: 'Switch between chords for one minute and count the clean changes.' },
  { id: 'strum', label: 'Strumming', blurb: 'One-bar strum patterns, from quarter notes to syncopated sixteenths.' },
  { id: 'picking', label: 'Picking & fingers', blurb: 'Spider walks, chromatic runs, string skipping and alternate picking.' },
  { id: 'scale', label: 'Scale sequences', blurb: 'Scale positions in any key, then sequences in 3s, 4s and thirds.' },
  { id: 'notes', label: 'Fretboard notes', blurb: 'Find the note on the string. Build a streak.' },
  { id: 'rhythm', label: 'Rhythm reading', blurb: 'Read one bar, count it out loud, then clap or strum it.' },
]

const newSeed = () => Math.floor(Math.random() * 1_000_000) + 1

/** Practice time: counts while the metronome runs or within two minutes of the last click in a drill. */
function usePracticeLog() {
  const { user } = useAuth()
  const { addPractice } = useGuitarProgress(user!.uid)
  const add = useRef(addPractice)
  const last = useRef(0)
  useEffect(() => {
    add.current = addPractice
  })
  useEffect(() => {
    const id = window.setInterval(() => {
      const active = metronome.state.running || (last.current > 0 && Date.now() - last.current < 120_000)
      if (active && document.visibilityState === 'visible') add.current(15)
    }, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return () => {
    last.current = Date.now()
  }
}

/** A chord box spec from the shape library. */
function shapeSpec(name: string): Extract<DiagramSpec, { type: 'chord' }> {
  const s = CHORD_SHAPES[name]
  const fretted = s.frets.filter((f): f is number => f !== null && f > 0)
  const base = Math.max(...fretted, 0) > 4 ? Math.min(...fretted) : 1
  return { type: 'chord', name, frets: s.frets, fingers: s.fingers, baseFret: base, barre: s.barre, caption: name }
}

const chordMidi = (name: string) => CHORD_SHAPES[name].frets.flatMap((f, s) => (f === null ? [] : [STANDARD_TUNING[s] + f]))

function LevelPicker({ level, onChange }: { level: PracticeLevel; onChange: (l: PracticeLevel) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">Level</span>
      <select className="select" value={level} onChange={(e) => onChange(Number(e.target.value) as PracticeLevel)}>
        {PRACTICE_LEVELS.map((l) => (
          <option key={l.level} value={l.level}>
            {l.level} · {l.label}
          </option>
        ))}
      </select>
    </label>
  )
}

/** Frame around a drill: title, tempo targets, "New exercise" and any extra controls. */
function Shell({ title, bpm, onNew, controls, children, onActivity }: { title: ReactNode; bpm: [number, number]; onNew?: () => void; controls?: ReactNode; children: ReactNode; onActivity: () => void }) {
  const metro = useMetronome()
  return (
    <div className="space-y-4" onPointerDown={onActivity} onKeyDown={onActivity}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="font-semibold">{title}</div>
        <div className="flex flex-wrap items-center gap-2">
          {controls}
          {onNew && (
            <button className="btn-ghost flex items-center gap-1.5 text-sm" onClick={onNew}>
              <RefreshCw size={14} /> New exercise
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <Timer size={14} className="text-amber" />
        Start at <b className="text-cream">{bpm[0]} BPM</b>, goal <b className="text-cream">{bpm[1]} BPM</b> · now {metro.bpm} BPM
        {metro.bpm !== bpm[0] && (
          <button className="chip" onClick={() => metronome.set({ bpm: bpm[0] })}>
            Set {bpm[0]}
          </button>
        )}
        {metro.bpm < bpm[1] && (
          <button className="chip" onClick={() => metronome.set({ bpm: Math.min(bpm[1], metro.bpm + 5) })}>
            +5
          </button>
        )}
      </div>
      {children}
    </div>
  )
}

// ── Chord changes ─────────────────────────────────────────────

const DRILL_SECONDS = 60

function ChordChanges({ chords, beatsPerChord }: { chords: string[]; beatsPerChord: number }) {
  const { user } = useAuth()
  const { bestOf, recordBest } = useGuitarProgress(user!.uid)
  const drill = `changes:${chords.join('-')}`
  const [left, setLeft] = useState<number | null>(null)
  const [count, setCount] = useState(0)
  const [result, setResult] = useState<number | null>(null)
  const loop = useLoop()
  const known = chords.filter((c) => c in CHORD_SHAPES)
  const finish = useRef(() => {})
  useEffect(() => {
    finish.current = () => {
      setLeft(null)
      setResult(count)
      recordBest(drill, count)
    }
  })

  useEffect(() => {
    if (left === null) return
    const t = window.setTimeout(() => (left <= 1 ? finish.current() : setLeft(left - 1)), 1000)
    return () => window.clearTimeout(t)
  }, [left])

  const tap = () => left !== null && setCount((c) => c + 1)
  useEffect(() => {
    if (left === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        setCount((c) => c + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [left])

  const playAlong = () =>
    loop.toggle(known.length * beatsPerChord, 1, (i, when) => {
      const chord = known[Math.floor(i / beatsPerChord)]
      return strumAt(chordMidi(chord), when, 0.012, i % beatsPerChord === 0 ? 0.4 : 0.22)
    })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-center gap-4">
        {known.map((c, i) => (
          <div key={`${i}-${c}`} className={`rounded-xl p-2 ${loop.step !== null && Math.floor(loop.step / beatsPerChord) === i ? 'bg-panel-2 ring-1 ring-amber' : ''}`}>
            <ChordBox spec={shapeSpec(c)} />
          </div>
        ))}
      </div>
      <p className="text-sm text-muted">
        Play each chord for {beatsPerChord} beats, then change. Count a change only if every note rings clearly and you land on the beat.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <PlayButton playing={loop.playing} onClick={playAlong} label="chord changes" />
        {left === null ? (
          <button
            className="btn-primary"
            onClick={() => {
              setCount(0)
              setResult(null)
              setLeft(DRILL_SECONDS)
            }}
          >
            Start 1-minute test
          </button>
        ) : (
          <>
            <button className="btn-primary flex items-center gap-2 px-6 py-3 text-lg" onClick={tap} aria-label="Count a clean change (Space)">
              <Check size={18} /> Clean change ({count})
            </button>
            <span className="font-mono text-2xl text-amber" aria-live="polite">
              0:{String(left).padStart(2, '0')}
            </span>
            <span className="text-xs text-muted">or press Space</span>
          </>
        )}
      </div>
      <div className="text-sm" aria-live="polite">
        {result !== null && (
          <span className="mr-4">
            Result: <b className="text-amber">{result}</b> clean changes per minute.
          </span>
        )}
        <span className="text-muted">Best for {chords.join(chords.length > 2 ? ' → ' : ' ↔ ')}: {bestOf(drill) || '—'}</span>
      </div>
    </div>
  )
}

// ── Strumming, picking, scales, rhythm ────────────────────────

const STRUM_CHORDS = ['Em', 'G', 'C', 'D', 'Am', 'A', 'E']

function Strum({ level, seed }: { level: PracticeLevel; seed: number }) {
  const p = strumPattern(level, seed)
  const chord = STRUM_CHORDS[seed % STRUM_CHORDS.length]
  return (
    <div className="space-y-3">
      <div className="text-sm text-muted">
        Hold <b className="text-cream">{chord}</b> and keep your hand moving down-up the whole time; only touch the strings where there’s an arrow.{' '}
        <span className="font-mono text-cream">{strumText(p)}</span>
      </div>
      <StrumPatternView pattern={p} chord={chordMidi(chord)} />
    </div>
  )
}

function Picking({ kind, level, seed }: { kind: PickingKind; level: PracticeLevel; seed: number }) {
  const ex = pickingExercise(kind, level, seed)
  return (
    <div className="space-y-3">
      <div className="text-sm">
        <b>{ex.title}</b> <span className="text-muted">· {ex.summary}</span>
      </div>
      <PhrasePlayer slots={ex.notes} perBeat={ex.perBeat} />
      <Tips steps={ex.steps} />
    </div>
  )
}

function Scale({ scale, root, level, seed }: { scale: string; root: string; level: PracticeLevel; seed: number }) {
  const ex = scaleExercise(scale, root, level, seed)
  return (
    <div className="space-y-3">
      <div className="text-sm">
        <b>{ex.title}</b> <span className="text-muted">· {ex.summary}</span>
      </div>
      <PhrasePlayer slots={ex.notes} perBeat={ex.perBeat} fretboard names={scaleNoteNames(scale, root)} rootPc={pcOf(root)} />
      <Tips steps={ex.steps} />
    </div>
  )
}

function Tips({ steps }: { steps: string[] }) {
  if (!steps.length) return null
  return (
    <details className="text-sm text-muted">
      <summary className="cursor-pointer text-cream">How to practise it</summary>
      <ol className="mt-2 list-decimal space-y-1 pl-5">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </details>
  )
}

function Rhythm({ level, seed }: { level: PracticeLevel; seed: number }) {
  const bar = rhythmBar(level, seed)
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Count the whole bar out loud. Clap (or strum a muted chord) only on the filled boxes. Hold or rest on the empty ones.</p>
      <RhythmGrid grid={bar.grid} />
    </div>
  )
}

// ── Fretboard notes quiz ──────────────────────────────────────

const ORDINAL = ['', '1st', '2nd', '3rd', '4th', '5th', '6th']

function NotesQuiz({ strings, naturalOnly, seed, onNext }: { strings: number[]; naturalOnly: boolean; seed: number; onNext: () => void }) {
  const { user } = useAuth()
  const { bestOf, recordBest } = useGuitarProgress(user!.uid)
  const { settings } = useSettings()
  const q = noteQuestion(strings, naturalOnly, seed, STANDARD_TUNING)
  const [score, setScore] = useState({ right: 0, asked: 0, streak: 0 })
  const [wrong, setWrong] = useState<{ string: number; fret: number } | null>(null)
  const [solved, setSolved] = useState(false)
  const drill = `notes:${strings.join('')}${naturalOnly ? 'n' : 'a'}`

  const click = (s: number, f: number) => {
    playNote(STANDARD_TUNING[s] + f)
    if (solved) return
    if (s === q.string && q.frets.includes(f)) {
      const streak = score.streak + 1
      setScore({ right: score.right + 1, asked: score.asked + 1, streak })
      recordBest(drill, streak)
      setSolved(true)
      setWrong(null)
      window.setTimeout(() => {
        setSolved(false)
        onNext()
      }, 700)
    } else {
      setScore({ ...score, asked: score.asked + 1, streak: 0 })
      setWrong({ string: s, fret: f })
    }
  }
  const dots: Dot[] = [
    ...(solved ? q.frets.map((fret) => ({ string: q.string, fret, label: fmt(q.name.split(' ')[0]), kind: 'root' as const })) : []),
    ...(wrong ? [{ ...wrong, label: '✕', kind: 'dim' as const }] : []),
  ]
  return (
    <div className="space-y-3">
      <div className="text-lg" aria-live="polite">
        Find <b className="text-amber">{q.name}</b> on the {ORDINAL[6 - q.string]} string (<span className="font-mono">{STRING_NAMES[q.string]}</span>)
      </div>
      <Fretboard tuning={STANDARD_TUNING} stringNames={STRING_NAMES} maxFret={12} leftHanded={settings.leftHanded} dots={dots} onNoteClick={click} />
      <div className="flex flex-wrap gap-4 text-sm text-muted">
        <span>
          Score <b className="text-cream">{score.right}</b>/{score.asked}
        </span>
        <span>
          Streak <b className="text-amber">{score.streak}</b>
        </span>
        <span>Best streak {bestOf(drill) || '—'}</span>
        {wrong && (
          <span className="flex items-center gap-1 text-coral">
            <X size={14} /> Not there. Try again.
          </span>
        )}
      </div>
    </div>
  )
}

// ── Public components ─────────────────────────────────────────

function body(preset: ExercisePreset, seed: number, onNext: () => void) {
  switch (preset.kind) {
    case 'chord-changes':
      return <ChordChanges chords={preset.chords} beatsPerChord={preset.beatsPerChord} />
    case 'strum':
      return <Strum level={preset.level} seed={seed} />
    case 'picking':
      return <Picking kind={preset.pattern} level={preset.level} seed={seed} />
    case 'scale':
      return <Scale scale={preset.scale} root={preset.root} level={preset.level} seed={seed} />
    case 'notes':
      return <NotesQuiz strings={preset.strings} naturalOnly={preset.naturalOnly} seed={seed} onNext={onNext} />
    case 'rhythm':
      return <Rhythm level={preset.level} seed={seed} />
  }
}

/** A ready-made exercise from a step's content, embedded on the step page. */
export function PresetExercise({ preset }: { preset: ExercisePreset }) {
  const [seed, setSeed] = useState(1)
  const [level, setLevel] = useState<PracticeLevel | null>(null)
  const activity = usePracticeLog()
  const levelled = 'level' in preset
  const p = levelled && level ? ({ ...preset, level } as ExercisePreset) : preset
  const next = () => setSeed((s) => s + 1)
  const isChord = preset.kind === 'chord-changes'
  return (
    <div className="card p-4">
      <Shell
        title={preset.label}
        bpm={preset.bpm}
        onActivity={activity}
        onNew={isChord || preset.kind === 'notes' ? undefined : next}
        controls={levelled && <LevelPicker level={(p as { level: PracticeLevel }).level} onChange={setLevel} />}
      >
        {body(p, seed, next)}
      </Shell>
    </div>
  )
}

const DEFAULT_BPM: Record<PracticeLevel, [number, number]> = { 1: [50, 70], 2: [60, 90], 3: [70, 110], 4: [80, 130], 5: [90, 160] }
const SCALE_CHOICES = ['minor-pent', 'major-pent', 'blues', 'ionian', 'aeolian', 'dorian', 'mixolydian', 'harmonic-minor']
const PICKING_KINDS: { id: PickingKind; label: string }[] = [
  { id: 'spider', label: 'Spider / finger permutations' },
  { id: 'chromatic', label: 'Chromatic' },
  { id: 'string-skip', label: 'String skipping' },
  { id: 'alternate', label: 'Alternate picking' },
]
const STRING_SETS: { label: string; strings: number[] }[] = [
  { label: 'Low E', strings: [0] },
  { label: 'A', strings: [1] },
  { label: 'E + A', strings: [0, 1] },
  { label: 'D G B', strings: [2, 3, 4] },
  { label: 'All strings', strings: [0, 1, 2, 3, 4, 5] },
]

/** The full practice engine (the /guitar/practice page): any mode, any level, endless exercises. */
export function PracticeEngine({ initialMode = 'chord-changes' }: { initialMode?: PracticeMode }) {
  const [mode, setMode] = useState<PracticeMode>(initialMode)
  const [level, setLevel] = useState<PracticeLevel>(1)
  const [seed, setSeed] = useState(newSeed)
  const [picking, setPicking] = useState<PickingKind>('spider')
  const [scale, setScale] = useState('minor-pent')
  const [root, setRoot] = useState('A')
  const [stringSet, setStringSet] = useState(0)
  const [naturalOnly, setNaturalOnly] = useState(true)
  const activity = usePracticeLog()
  const next = () => setSeed(newSeed())

  let preset: ExercisePreset
  let bpm = DEFAULT_BPM[level]
  let controls: ReactNode = <LevelPicker level={level} onChange={setLevel} />
  switch (mode) {
    case 'chord-changes': {
      const d = chordChanges(level, seed)
      preset = { kind: 'chord-changes', label: 'Chord changes', bpm, chords: d.chords, beatsPerChord: d.beatsPerChord }
      break
    }
    case 'strum':
      preset = { kind: 'strum', label: 'Strumming', bpm, level }
      break
    case 'picking': {
      bpm = [pickingExercise(picking, level, seed).bpm.start, pickingExercise(picking, level, seed).bpm.goal]
      preset = { kind: 'picking', label: 'Picking', bpm, pattern: picking, level }
      controls = (
        <>
          <select className="select" value={picking} onChange={(e) => setPicking(e.target.value as PickingKind)} aria-label="Exercise type">
            {PICKING_KINDS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
          {controls}
        </>
      )
      break
    }
    case 'scale': {
      const ex = scaleExercise(scale, root, level, seed)
      bpm = [ex.bpm.start, ex.bpm.goal]
      preset = { kind: 'scale', label: 'Scales', bpm, scale, root, level }
      controls = (
        <>
          <select className="select" value={root} onChange={(e) => setRoot(e.target.value)} aria-label="Key">
            {ROOTS.map((r) => (
              <option key={r} value={r}>
                {fmt(r)}
              </option>
            ))}
          </select>
          <select className="select" value={scale} onChange={(e) => setScale(e.target.value)} aria-label="Scale">
            {SCALE_CHOICES.map((s) => (
              <option key={s} value={s}>
                {scaleById(s).name}
              </option>
            ))}
          </select>
          {controls}
        </>
      )
      break
    }
    case 'notes':
      bpm = [60, 60]
      preset = { kind: 'notes', label: 'Fretboard notes', bpm, strings: STRING_SETS[stringSet].strings, naturalOnly }
      controls = (
        <>
          <select className="select" value={stringSet} onChange={(e) => setStringSet(Number(e.target.value))} aria-label="Strings">
            {STRING_SETS.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-1.5 text-sm">
            <input type="checkbox" checked={naturalOnly} onChange={(e) => setNaturalOnly(e.target.checked)} /> Natural notes only
          </label>
        </>
      )
      break
    case 'rhythm':
      preset = { kind: 'rhythm', label: 'Rhythm reading', bpm, level }
      break
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Practice mode">
        {MODES.map((m) => (
          <button key={m.id} role="tab" aria-selected={mode === m.id} className={mode === m.id ? 'chip chip-on' : 'chip'} onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted">{MODES.find((m) => m.id === mode)!.blurb}</p>
      <div className="card p-4">
        <Shell title={MODES.find((m) => m.id === mode)!.label} bpm={bpm} onNew={next} controls={controls} onActivity={activity}>
          <div key={mode === 'notes' ? mode : `${mode}-${seed}`}>{body(preset, seed, next)}</div>
        </Shell>
      </div>
    </div>
  )
}
