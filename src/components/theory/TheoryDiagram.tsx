// Draws a Music Theory diagram from its spec (course/theoryDiagrams.ts). Guitar diagrams are
// handed to the Guitar Path renderer; the theory-only ones are drawn here as SVG or HTML.

import { useEffect, useRef, useState } from 'react'
import { Play, Square } from 'lucide-react'
import Diagram from '../guitar/Diagrams'
import { isGuitarDiagram, type TheoryDiagram } from '../../course/theoryDiagrams'
import { audio, playNote } from '../../audio/engine'
import { CIRCLE_MAJOR, relativeMinor } from '../../theory/circle'
import { fmt, LETTERS, midiName, mod, noteToMidi, parseNote, pcOf } from '../../theory/notes'

type Of<T extends TheoryDiagram['type']> = Extract<TheoryDiagram, { type: T }>

/** Plays groups of MIDI notes one after another (a group sounds together). */
function usePlayer(groups: number[][], gap = 0.55) {
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)
  const sources = useRef<AudioBufferSourceNode[]>([])
  const stop = () => {
    sources.current.forEach((s) => {
      try {
        s.stop()
      } catch {
        /* already stopped */
      }
    })
    sources.current = []
    if (timer.current) window.clearTimeout(timer.current)
    setPlaying(false)
  }
  useEffect(() => stop, [])
  const play = () => {
    if (playing) return stop()
    const { ctx } = audio()
    const t = ctx.currentTime + 0.05
    groups.forEach((g, i) => g.forEach((m, k) => sources.current.push(playNote(m, t + i * gap + k * 0.015, 0.5))))
    setPlaying(true)
    timer.current = window.setTimeout(() => setPlaying(false), (groups.length * gap + 1.2) * 1000)
  }
  return { playing, play }
}

function PlayChip({ groups, label, gap }: { groups: number[][]; label: string; gap?: number }) {
  const { playing, play } = usePlayer(groups, gap)
  return (
    <button className="chip inline-flex items-center gap-1.5" onClick={play} aria-label={playing ? `Stop ${label}` : `Play ${label}`}>
      {playing ? <Square size={12} /> : <Play size={12} />} {playing ? 'Stop' : 'Listen'}
    </button>
  )
}

// ── Keyboard ──────────────────────────────────────────────────

const WHITE_PCS = [0, 2, 4, 5, 7, 9, 11]

function Keyboard({ spec }: { spec: Of<'keyboard'> }) {
  const midis = spec.notes.map(noteToMidi)
  const lo = spec.range ? noteToMidi(spec.range[0]) : 12 * Math.floor(Math.min(...midis) / 12)
  const hi = spec.range ? noteToMidi(spec.range[1]) : Math.max(lo + 11, 12 * Math.floor(Math.max(...midis) / 12) + 11)
  const keys = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  const whites = keys.filter((m) => WHITE_PCS.includes(mod(m, 12)))
  const W = 28
  const H = 110
  const x = new Map<number, number>()
  whites.forEach((m, i) => x.set(m, i * W))
  const label = (m: number) => {
    const i = midis.indexOf(m)
    return i < 0 ? null : (spec.labels?.[i] ?? fmt(spec.notes[i].replace(/-?\d+$/, '')))
  }
  return (
    <div className="space-y-2">
      <svg viewBox={`-1 -1 ${whites.length * W + 2} ${H + 2}`} className="w-full max-w-2xl" role="img" aria-label={`Keyboard: ${spec.notes.join(', ')}`}>
        {whites.map((m) => {
          const on = midis.includes(m)
          return (
            <g key={m}>
              <rect x={x.get(m)} y={0} width={W} height={H} rx={3} className={on ? 'fill-amber' : 'fill-cream'} stroke="#1a1714" />
              {mod(m, 12) === 0 && !on && (
                <text x={x.get(m)! + W / 2} y={H - 6} textAnchor="middle" fontSize={8} fill="#8a8275">
                  {midiName(m)}
                </text>
              )}
              {on && (
                <text x={x.get(m)! + W / 2} y={H - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1a1714">
                  {label(m)}
                </text>
              )}
            </g>
          )
        })}
        {keys
          .filter((m) => !WHITE_PCS.includes(mod(m, 12)))
          .map((m) => {
            const left = x.get(m - 1)
            if (left === undefined) return null
            const on = midis.includes(m)
            return (
              <g key={m}>
                <rect x={left + W * 0.65} y={0} width={W * 0.7} height={H * 0.6} rx={2} className={on ? 'fill-amber' : ''} fill={on ? undefined : '#1a1714'} stroke="#1a1714" />
                {on && (
                  <text x={left + W} y={H * 0.6 - 6} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1a1714">
                    {label(m)}
                  </text>
                )}
              </g>
            )
          })}
      </svg>
      <PlayChip groups={midis.map((m) => [m])} label="the notes" />
    </div>
  )
}

// ── Staff ─────────────────────────────────────────────────────

const SHARP_SPOTS = { treble: ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], bass: ['F3', 'C3', 'G3', 'D3', 'A2', 'E3', 'B2'] }
const FLAT_SPOTS = { treble: ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'], bass: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F2'] }

/** Diatonic position: one step per letter name. */
function diatonic(note: string) {
  const m = /^([A-G])([#b]*)(-?\d+)$/.exec(note)!
  return LETTERS.indexOf(m[1] as (typeof LETTERS)[number]) + 7 * Number(m[3])
}

function Staff({ spec }: { spec: Of<'staff'> }) {
  const gap = 8 // between lines
  const top = 34
  const bottomLine = top + 4 * gap
  const base = spec.clef === 'treble' ? diatonic('E4') : diatonic('G2')
  const y = (note: string) => bottomLine - ((diatonic(note) - base) * gap) / 2
  const keyCount = Math.abs(spec.key ?? 0)
  const keySpots = (spec.key ?? 0) > 0 ? SHARP_SPOTS[spec.clef] : FLAT_SPOTS[spec.clef]
  const startX = 44 + keyCount * 9
  const step = 46
  // x position of each item, and the label of each note or chord (bar lines take none)
  const placed = spec.items.reduce<{ item: string; x: number; label?: string }[]>((acc, item) => {
    const prev = acc[acc.length - 1]
    const x = prev ? prev.x + (prev.item === '|' ? 14 : step) : startX
    const n = acc.filter((p) => p.item !== '|').length
    return [...acc, { item, x, label: item === '|' ? undefined : spec.labels?.[n] }]
  }, [])
  const last = placed[placed.length - 1]
  const at = last ? last.x + (last.item === '|' ? 14 : step) : startX
  const width = at + 10
  const height = top + 4 * gap + 46
  return (
    <div className="space-y-2">
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: Math.min(width, 640), maxWidth: width * 1.5 }} className="w-full" role="img" aria-label={`Staff: ${spec.items.filter((i) => i !== '|').join(', ')}`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={4} x2={width - 4} y1={top + i * gap} y2={top + i * gap} stroke="#8a8275" strokeWidth={1} />
          ))}
          <line x1={width - 4} x2={width - 4} y1={top} y2={bottomLine} stroke="#8a8275" strokeWidth={2} />
          <text x={8} y={spec.clef === 'treble' ? bottomLine + 6 : top + 2 * gap + 4} fontSize={spec.clef === 'treble' ? 46 : 30} fill="#efe6d6" fontFamily="'Noto Music', 'Bravura', serif">
            {spec.clef === 'treble' ? '𝄞' : '𝄢'}
          </text>
          {keySpots.slice(0, keyCount).map((n, i) => (
            <text key={n} x={36 + i * 9} y={y(n) + 4} fontSize={13} fill="#efe6d6">
              {(spec.key ?? 0) > 0 ? '♯' : '♭'}
            </text>
          ))}
          {placed.map(({ item, x, label }, i) => {
            if (item === '|') return <line key={i} x1={x} x2={x} y1={top} y2={bottomLine} stroke="#8a8275" />
            const notes = item.split('+')
            return (
              <g key={i}>
                {notes.map((n) => {
                  const ny = y(n)
                  const d = diatonic(n) - base
                  const ledgers: number[] = []
                  for (let l = -2; l >= d; l -= 2) ledgers.push(bottomLine - (l * gap) / 2)
                  for (let l = 10; l <= d; l += 2) ledgers.push(bottomLine - (l * gap) / 2)
                  const acc = parseNote(n.replace(/-?\d+$/, '')).acc
                  return (
                    <g key={n}>
                      {ledgers.map((ly) => (
                        <line key={ly} x1={x + 9} x2={x + 29} y1={ly} y2={ly} stroke="#8a8275" />
                      ))}
                      <ellipse cx={x + 19} cy={ny} rx={6.2} ry={4.4} transform={`rotate(-20 ${x + 19} ${ny})`} fill="none" stroke="#f2a541" strokeWidth={2} />
                      {acc !== 0 && (
                        <text x={x + 3} y={ny + 4} fontSize={12} fill="#f2a541">
                          {acc === 1 ? '♯' : acc === -1 ? '♭' : acc === 2 ? '𝄪' : '𝄫'}
                        </text>
                      )}
                    </g>
                  )
                })}
                {label && (
                  <text x={x + 19} y={height - 6} textAnchor="middle" fontSize={10} fill="#bfb6a6">
                    {label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
      <PlayChip groups={spec.items.filter((i) => i !== '|').map((i) => i.split('+').map(noteToMidi))} label="the notes" gap={0.6} />
    </div>
  )
}

// ── Waves and harmonics ───────────────────────────────────────

const sine = (cycles: number, amp: number, phase = 0) => (x: number) => Math.sin(2 * Math.PI * cycles * x + (phase * Math.PI) / 180) * amp

function wavePath(w: number, h: number, f: (x: number) => number) {
  const pts = Array.from({ length: 241 }, (_, i) => {
    const x = i / 240
    return `${i ? 'L' : 'M'}${(x * w).toFixed(1)},${(h / 2 - (f(x) * h) / 2.2).toFixed(1)}`
  })
  return pts.join(' ')
}

function Waves({ spec }: { spec: Of<'wave'> }) {
  const W = 480
  const H = 56
  const rows = [...spec.waves.map((w) => ({ label: w.label, path: wavePath(W, H, sine(w.cycles, w.amp, w.phase)) }))]
  if (spec.sum) {
    const total = spec.waves.reduce((a, w) => a + w.amp, 0)
    rows.push({ label: 'Together (what you hear)', path: wavePath(W, H, (x) => spec.waves.reduce((a, w) => a + sine(w.cycles, w.amp, w.phase)(x), 0) / total) })
  }
  return (
    <div className="space-y-1.5">
      {rows.map((r, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="w-36 shrink-0 text-xs text-muted">{r.label}</span>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-12 min-w-0 flex-1" role="img" aria-label={r.label}>
            <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#3a342d" />
            <path d={r.path} fill="none" stroke={i === spec.waves.length ? '#7fb2d9' : '#f2a541'} strokeWidth={2} />
          </svg>
        </div>
      ))}
    </div>
  )
}

function Harmonics({ spec }: { spec: Of<'harmonics'> }) {
  const f0 = noteToMidi(spec.fundamental)
  const W = 360
  const H = 30
  const modes = Array.from({ length: spec.count }, (_, i) => i + 1)
  return (
    <div className="space-y-2">
      <div className="space-y-1">
        {modes.map((n) => {
          const exact = f0 + 12 * Math.log2(n)
          const m = Math.round(exact)
          const cents = Math.round((exact - m) * 100)
          return (
            <div key={n} className="flex items-center gap-3">
              <span className="w-8 shrink-0 text-right font-mono text-xs text-muted">{n}</span>
              <svg viewBox={`0 0 ${W} ${H}`} className="h-7 min-w-0 flex-1" role="img" aria-label={`Harmonic ${n}`}>
                <path d={wavePath(W, H, (x) => Math.sin(Math.PI * n * x))} fill="none" stroke="#f2a541" strokeWidth={1.6} />
                <path d={wavePath(W, H, (x) => -Math.sin(Math.PI * n * x))} fill="none" stroke="#f2a541" strokeWidth={1.6} opacity={0.5} />
                <line x1={0} x2={0} y1={2} y2={H - 2} stroke="#efe6d6" strokeWidth={3} />
                <line x1={W} x2={W} y1={2} y2={H - 2} stroke="#efe6d6" strokeWidth={3} />
              </svg>
              <span className="w-28 shrink-0 text-xs">
                <strong>{fmt(midiName(m).replace(/-?\d+$/, ''))}</strong>
                <span className="text-muted">
                  {midiName(m).match(/-?\d+$/)?.[0]} {cents ? `(${cents > 0 ? '+' : ''}${cents}¢)` : ''}
                </span>
              </span>
            </div>
          )
        })}
      </div>
      <PlayChip groups={modes.map((n) => [Math.round(f0 + 12 * Math.log2(n))])} label="the harmonics" gap={0.45} />
    </div>
  )
}

// ── Circle of fifths ──────────────────────────────────────────

function Circle({ spec }: { spec: Of<'circle'> }) {
  const lit = new Set(spec.highlight.map(pcOf))
  const R = 120
  const c = 150
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-xs" role="img" aria-label={`Circle of fifths, highlighting ${spec.highlight.join(', ')}`}>
      <circle cx={c} cy={c} r={R + 22} fill="none" stroke="#3a342d" />
      <circle cx={c} cy={c} r={R - 40} fill="none" stroke="#3a342d" />
      {CIRCLE_MAJOR.map((k, i) => {
        const a = (i / 12) * 2 * Math.PI - Math.PI / 2
        const on = lit.has(pcOf(k))
        const x = c + Math.cos(a) * R
        const yy = c + Math.sin(a) * R
        const xm = c + Math.cos(a) * (R - 52)
        const ym = c + Math.sin(a) * (R - 52)
        return (
          <g key={k}>
            <circle cx={x} cy={yy} r={17} className={on ? 'fill-amber' : ''} fill={on ? undefined : '#24201c'} stroke="#3a342d" />
            <text x={x} y={yy + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={on ? '#1a1714' : '#efe6d6'}>
              {fmt(k)}
            </text>
            <text x={xm} y={ym + 4} textAnchor="middle" fontSize={10} fill="#bfb6a6">
              {fmt(relativeMinor(k))}m
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// ── Steps, tables, timelines ──────────────────────────────────

function Steps({ spec }: { spec: Of<'steps'> }) {
  return (
    <div className="flex flex-wrap items-center gap-y-3">
      {spec.notes.map((n, i) => (
        <div key={i} className="flex items-center">
          <div className="flex flex-col items-center">
            <span className="flex h-10 min-w-10 items-center justify-center rounded-lg border border-amber/50 bg-amber/10 px-2 font-semibold text-amber">{fmt(n)}</span>
            {spec.labels && <span className="mt-1 text-xs text-muted">{fmt(spec.labels[i])}</span>}
          </div>
          {i < spec.steps.length && <span className="mx-1 rounded-full bg-panel-2 px-2 py-0.5 font-mono text-xs text-sky">{spec.steps[i]}</span>}
        </div>
      ))}
    </div>
  )
}

function Table({ spec }: { spec: Of<'table'> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {spec.head.map((h) => (
              <th key={h} className="border-b border-line px-2 py-1.5 text-left font-semibold text-amber">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {spec.rows.map((r, i) => (
            <tr key={i} className="odd:bg-panel-2/40">
              {r.map((cell, j) => (
                <td key={j} className="border-b border-line/50 px-2 py-1.5 align-top">
                  {fmtCell(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Accidentals in note-like table cells ("Bb", "F#m") get real glyphs; other text stays as written. */
const fmtCell = (s: string) => s.replace(/\b([A-G])(#{1,2}|b{1,2})(?=[^a-z]|m|$)/g, (_, l: string, a: string) => fmt(l + a))

function Timeline({ spec }: { spec: Of<'timeline'> }) {
  return (
    <ol className="relative space-y-3 border-l border-amber/40 pl-5">
      {spec.events.map((e, i) => (
        <li key={i} className="relative text-sm">
          <span className="absolute -left-[26px] top-1 h-2.5 w-2.5 rounded-full bg-amber" />
          <span className="font-mono text-xs text-amber">{e.when}</span>
          <div className="text-cream/90">{e.what}</div>
        </li>
      ))}
    </ol>
  )
}

/** Any Music Theory diagram, with its caption. */
export default function TheoryDiagramView({ spec }: { spec: TheoryDiagram }) {
  if (isGuitarDiagram(spec)) return <Diagram spec={spec} />
  let body: React.ReactNode
  switch (spec.type) {
    case 'keyboard':
      body = <Keyboard spec={spec} />
      break
    case 'staff':
      body = <Staff spec={spec} />
      break
    case 'wave':
      body = <Waves spec={spec} />
      break
    case 'harmonics':
      body = <Harmonics spec={spec} />
      break
    case 'circle':
      body = <Circle spec={spec} />
      break
    case 'steps':
      body = <Steps spec={spec} />
      break
    case 'table':
      body = <Table spec={spec} />
      break
    case 'timeline':
      body = <Timeline spec={spec} />
      break
  }
  return (
    <figure className="rounded-2xl border border-line bg-ink/40 p-3">
      {body}
      <figcaption className="mt-2 text-sm text-muted">{spec.caption}</figcaption>
    </figure>
  )
}
