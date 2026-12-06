import { Play, Square } from 'lucide-react'
import ChordDiagram from '../ChordDiagram'
import Fretboard, { type Dot } from '../Fretboard'
import PhrasePlayer from '../solos/PhrasePlayer'
import HandPositionDiagram from './HandPositionDiagram'
import GuitarAnatomy from './GuitarAnatomy'
import { playNote, strum, strumAt } from '../../audio/engine'
import { useLoop } from './useLoop'
import { useMetronome } from '../MetronomeControls'
import type { DiagramSpec } from '../../course/guitar/types'
import { parseTab, withPicks } from '../../theory/tabSpec'
import { countsFor, parseStrum, type StrumPattern as Strum } from '../../theory/guitarPractice'
import { scaleRun, STANDARD_TUNING } from '../../theory/exercises'
import { scaleNoteNames, STRING_NAMES } from '../../theory/licks'
import { fmt, pcOf } from '../../theory/notes'
import { scaleById } from '../../theory/scales'
import { tuningById, tuningMidis } from '../../theory/tunings'
import { useSettings } from '../../state/settings'

const EM_CHORD = [40, 47, 52, 55, 59, 64]

export function PlayButton({ playing, onClick, label }: { playing: boolean; onClick: () => void; label: string }) {
  const metro = useMetronome()
  return (
    <button className="chip flex items-center gap-1.5" onClick={onClick} aria-label={playing ? `Stop ${label}` : `Play ${label}`}>
      {playing ? <Square size={12} /> : <Play size={12} />} {playing ? 'Stop' : `Play at ${metro.bpm} BPM`}
    </button>
  )
}

/** A chord box from a spec (frets low E → high e, null = muted). */
export function ChordBox({ spec }: { spec: Extract<DiagramSpec, { type: 'chord' }> }) {
  const base = spec.baseFret ?? 1
  const rel = (f: number | null) => (f === null ? -1 : f === 0 ? 0 : f - base + 1)
  const midi = spec.frets.flatMap((f, s) => (f === null ? [] : [STANDARD_TUNING[s] + f]))
  const v = {
    frets: spec.frets.map(rel),
    fingers: spec.fingers ?? spec.frets.map(() => 0),
    baseFret: base,
    barres: spec.barre ? [rel(spec.barre)] : [],
    midi,
  }
  return (
    <div className="flex flex-col items-center gap-2" role="img" aria-label={`Chord box: ${spec.name}`}>
      <div className="font-display text-xl">{spec.name}</div>
      <ChordDiagram v={v} size={170} />
      <button className="chip flex items-center gap-1" onClick={() => strum(midi)} aria-label={`Strum ${spec.name}`}>
        <Play size={12} /> Strum
      </button>
    </div>
  )
}

/** Dots on the neck from "string:fret:label" specs (string 6 = low E). */
export function FretboardDiagram({ spec }: { spec: Extract<DiagramSpec, { type: 'fretboard' }> }) {
  const { settings } = useSettings()
  const dots: Dot[] = spec.notes.map((n) => {
    const [str, fret, label = ''] = n.split(':')
    return { string: 6 - Number(str), fret: Number(fret), label: fmt(label), kind: label.endsWith('*') ? 'root' : 'note' }
  })
  const hi = Math.max(5, ...dots.map((d) => d.fret), spec.frets?.[1] ?? 0)
  return (
    <div role="img" aria-label={spec.caption}>
      <Fretboard
        tuning={STANDARD_TUNING}
        stringNames={STRING_NAMES}
        maxFret={hi <= 12 ? 12 : hi <= 15 ? 15 : 24}
        leftHanded={settings.leftHanded}
        dots={dots.map((d) => ({ ...d, label: d.label.replace('*', '') }))}
        window={spec.frets && spec.frets[0] > 0 ? spec.frets : null}
        onNoteClick={(s, f) => playNote(STANDARD_TUNING[s] + f)}
      />
    </div>
  )
}

/** Guitar tab from an ASCII spec, playable. */
export function TabStaff({ tab, perBeat = 2, beatsPerBar = 4, picks, tuning }: { tab: string; perBeat?: number; beatsPerBar?: number; picks?: string; tuning?: string }) {
  const t = tuning ? tuningById(tuning) : null
  const parsed = parseTab(tab, t ? tuningMidis(t) : STANDARD_TUNING)
  const notes = picks ? withPicks(parsed, picks) : parsed
  const names = t ? t.notes.map((n) => fmt(n.replace(/\d+$/, ''))) : undefined
  return <PhrasePlayer slots={notes} perBeat={perBeat} beatsPerBar={beatsPerBar} compact stringNames={names} />
}

/** One bar of strums: arrows for down/up, ✕ for muted, > for accents, with the counts underneath. */
export function StrumPatternView({ pattern, chord = EM_CHORD }: { pattern: Strum; chord?: number[] }) {
  const { step, playing, toggle } = useLoop()
  const counts = countsFor(pattern.perBeat, pattern.meter)
  const w = 44
  const width = pattern.slots.length * w + 8
  const play = () =>
    toggle(pattern.slots.length, pattern.perBeat, (i, when) => {
      const s = pattern.slots[i]
      if (!s.stroke || s.muted) return
      const notes = s.stroke === 'D' ? chord : [...chord].reverse().slice(0, 4)
      return strumAt(notes, when, 0.012, s.accent ? 0.42 : 0.28)
    })
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} 118`} width={width} height={118} role="img" aria-label={`Strum pattern: ${pattern.slots.map((s) => (s.stroke ? (s.muted ? 'muted ' : '') + (s.stroke === 'D' ? 'down' : 'up') : 'miss')).join(', ')}`}>
          {pattern.slots.map((s, i) => {
            const x = 4 + i * w + w / 2
            const on = step === i
            const beat = i % pattern.perBeat === 0
            const color = on ? '#7fb2d9' : s.muted ? '#d98aa6' : '#f2a541'
            return (
              <g key={i}>
                {beat && <rect x={x - w / 2 + 1} y={2} width={w * pattern.perBeat - 2} height={88} rx={8} fill="#24201c" />}
                {s.accent && (
                  <text x={x} y={16} textAnchor="middle" fontSize="13" fill="#ef6c4a" fontWeight="700">
                    &gt;
                  </text>
                )}
                {s.stroke ? (
                  <g stroke={color} strokeWidth={s.accent ? 4 : 3} strokeLinecap="round" fill="none">
                    {s.stroke === 'D' ? (
                      <>
                        <line x1={x} y1={24} x2={x} y2={76} />
                        <polyline points={`${x - 8},66 ${x},78 ${x + 8},66`} />
                      </>
                    ) : (
                      <>
                        <line x1={x} y1={76} x2={x} y2={26} />
                        <polyline points={`${x - 8},36 ${x},24 ${x + 8},36`} />
                      </>
                    )}
                    {s.muted && (
                      <g strokeWidth={2.5} stroke="#efe6d6">
                        <line x1={x - 7} y1={43} x2={x + 7} y2={57} />
                        <line x1={x + 7} y1={43} x2={x - 7} y2={57} />
                      </g>
                    )}
                  </g>
                ) : (
                  <line x1={x - 6} x2={x + 6} y1={50} y2={50} stroke="#4a4239" strokeWidth={3} strokeLinecap="round" />
                )}
                <text x={x} y={108} textAnchor="middle" fontSize="13" fontFamily="JetBrains Mono" fill={beat ? '#efe6d6' : '#a39887'} fontWeight={beat ? 700 : 400}>
                  {counts[i]}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <PlayButton playing={playing} onClick={play} label="strum pattern" />
    </div>
  )
}

/** One bar of rhythm on a grid: filled boxes are played, the count is underneath. */
export function RhythmGrid({ grid }: { grid: string }) {
  const { step, playing, toggle } = useLoop()
  const perBeat = grid.length / 4
  const counts = countsFor(perBeat)
  const w = perBeat === 4 ? 30 : 44
  const width = grid.length * w + 8
  const play = () => toggle(grid.length, perBeat, (i, when) => (grid[i] === 'x' ? [playNote(52, when, 0.5)] : undefined))
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} 76`} width={width} height={76} role="img" aria-label={`Rhythm: ${[...grid].map((c, i) => (c === 'x' ? counts[i] : `(${counts[i]})`)).join(' ')}`}>
          {[...grid].map((c, i) => {
            const x = 4 + i * w
            const beat = i % perBeat === 0
            return (
              <g key={i}>
                <rect x={x + 2} y={beat ? 6 : 12} width={w - 4} height={beat ? 40 : 34} rx={6} fill={step === i ? '#7fb2d9' : c === 'x' ? '#f2a541' : '#24201c'} stroke="#332d26" />
                <text x={x + w / 2} y={68} textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono" fill={beat ? '#efe6d6' : '#a39887'} fontWeight={beat ? 700 : 400}>
                  {counts[i]}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
      <PlayButton playing={playing} onClick={play} label="rhythm" />
    </div>
  )
}

/** Any diagram from its spec, with its caption. */
export default function Diagram({ spec }: { spec: DiagramSpec }) {
  let body: React.ReactNode
  switch (spec.type) {
    case 'chord':
      body = <ChordBox spec={spec} />
      break
    case 'fretboard':
      body = <FretboardDiagram spec={spec} />
      break
    case 'scale':
      body = <PhrasePlayer slots={scaleRun(STANDARD_TUNING, spec.scale, spec.root, spec.box, spec.nps3 ? 'nps3' : 'box')} perBeat={2} compact fretboard names={scaleNoteNames(spec.scale, spec.root)} rootPc={pcOf(spec.root)} />
      break
    case 'tab':
      body = <TabStaff tab={spec.tab} perBeat={spec.perBeat} beatsPerBar={spec.beatsPerBar} tuning={spec.tuning} />
      break
    case 'picking':
      body = <TabStaff tab={spec.tab} perBeat={spec.perBeat} beatsPerBar={spec.beatsPerBar} picks={spec.picks} />
      break
    case 'strum':
      body = <StrumPatternView pattern={parseStrum(spec.pattern)} />
      break
    case 'rhythm':
      body = <RhythmGrid grid={spec.grid} />
      break
    case 'hand':
      body = <HandPositionDiagram view={spec.view} />
      break
    case 'anatomy':
      body = <GuitarAnatomy />
      break
  }
  const title = spec.type === 'scale' ? `${fmt(spec.root)} ${scaleById(spec.scale).name}` : null
  return (
    <figure className="rounded-2xl border border-line bg-ink/40 p-3">
      {title && <div className="mb-2 font-semibold">{title}</div>}
      <div className={spec.type === 'chord' ? 'flex justify-center' : ''}>{body}</div>
      <figcaption className="mt-2 text-sm text-muted">{spec.caption}</figcaption>
    </figure>
  )
}
