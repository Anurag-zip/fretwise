// Diagrams for the Chords → scales guide, all computed from the theory engine.

import Fretboard, { type Dot } from '../Fretboard'
import { playNote } from '../../audio/engine'
import { STANDARD_TUNING } from '../../theory/exercises'
import { keyNotes, keyName, type BoxPosition, type ChordInfo, type Key } from '../../theory/derive'
import { STRING_NAMES } from '../../theory/licks'
import { fmt, pcOf } from '../../theory/notes'

/** A row of note names; `mark` picks some out (amber), `changed` in blue, `muted` faded. */
export function NoteRow({ notes, mark = [], changed = [], muted = [], caption }: { notes: string[]; mark?: string[]; changed?: string[]; muted?: string[]; caption?: string }) {
  return (
    <div>
      {caption && <div className="mb-1 text-xs uppercase tracking-wider text-muted">{caption}</div>}
      <div className="flex flex-wrap gap-1.5">
        {notes.map((n, i) => {
          const style = changed.includes(n)
            ? 'border-sky bg-sky/20 text-sky'
            : mark.includes(n)
              ? 'border-amber bg-amber/20 text-amber'
              : muted.includes(n)
                ? 'border-line bg-transparent text-muted/50 line-through'
                : 'border-line bg-panel text-cream'
          return (
            <span key={`${n}${i}`} className={`flex h-10 min-w-10 flex-col items-center justify-center rounded-lg border px-1.5 font-mono font-semibold leading-none ${style}`}>
              {fmt(n)}
              <span className="mt-0.5 text-[9px] font-normal opacity-70">{i + 1}</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

/**
 * Chords against a key's notes: one row per chord, one column per note of the key
 * (plus any outside notes, in coral). A filled cell is a note of the chord.
 */
export function KeyFitGrid({ k, chords, caption }: { k: Key; chords: ChordInfo[]; caption?: string }) {
  const notes = keyNotes(k)
  const keyPcs = new Set(notes.map(pcOf))
  const extra = [...new Map(chords.flatMap((c) => c.tones).filter((t) => !keyPcs.has(t.pc)).map((t) => [t.pc, t.note])).values()]
  const cols = [...notes.map((n) => ({ note: n, outside: false })), ...extra.map((n) => ({ note: n, outside: true }))]
  return (
    <figure className="overflow-x-auto">
      <table className="border-separate border-spacing-1 text-center text-sm">
        <thead>
          <tr>
            <th className="pr-2 text-left text-xs font-normal text-muted">{keyName(k)} →</th>
            {cols.map((c) => (
              <th key={c.note} className={`w-10 rounded-md py-1 font-mono ${c.outside ? 'bg-coral/20 text-coral' : 'bg-panel-2 text-cream'}`}>
                {fmt(c.note)}
              </th>
            ))}
            <th className="pl-2 text-left text-xs font-normal text-muted">fits?</th>
          </tr>
        </thead>
        <tbody>
          {chords.map((c, i) => {
            const pcs = new Set(c.tones.map((t) => t.pc))
            const fits = c.tones.every((t) => keyPcs.has(t.pc))
            return (
              <tr key={i}>
                <th className="pr-2 text-left font-semibold">{c.name}</th>
                {cols.map((col) => {
                  const on = pcs.has(pcOf(col.note))
                  return (
                    <td key={col.note} className={`h-8 rounded-md ${on ? (col.outside ? 'bg-coral text-ink' : 'bg-amber text-ink') : 'bg-panel-2/40'}`}>
                      {on ? '●' : ''}
                    </td>
                  )
                })}
                <td className={`whitespace-nowrap pl-2 text-left text-xs ${fits ? 'text-sage' : 'text-coral'}`}>{fits ? '✓ all in key' : '✗ note outside'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {caption && <figcaption className="mt-1 text-xs text-muted">{caption}</figcaption>}
    </figure>
  )
}

/** The five boxes as bars along the neck, showing how they overlap and repeat. */
export function BoxMap({ boxes, maxFret = 17, label }: { boxes: BoxPosition[]; maxFret?: number; label?: string }) {
  const W = 640
  const left = 56
  const fw = (W - left - 10) / (maxFret + 1)
  const x = (f: number) => left + f * fw
  const shown = boxes.flatMap((b) => [b, { ...b, lo: b.lo + 12, hi: b.hi + 12 }]).filter((b) => b.lo <= maxFret)
  const rowY = (b: number) => 30 + (b - 1) * 26
  const colors = ['#ef6c4a', '#f2a541', '#8fb58a', '#7fb2d9', '#d98aa6']
  return (
    <figure>
      <svg viewBox={`0 0 ${W} 180`} className="h-auto w-full max-w-2xl" role="img" aria-label={label ?? 'The five scale boxes along the neck'}>
        {Array.from({ length: maxFret + 1 }, (_, f) => (
          <g key={f}>
            <line x1={x(f)} x2={x(f)} y1={18} y2={160} stroke="#332d26" />
            <text x={x(f) + fw / 2} y={174} textAnchor="middle" fontSize="10" fill={[3, 5, 7, 9, 12, 15, 17].includes(f) ? '#efe6d6' : '#a39887'}>
              {f}
            </text>
          </g>
        ))}
        <text x={4} y={174} fontSize="10" fill="#a39887">
          fret
        </text>
        {shown.map((b, i) => (
          <g key={i}>
            <rect x={x(b.lo) + 1} y={rowY(b.box) - 9} width={Math.min(x(b.hi + 1), x(maxFret + 1)) - x(b.lo) - 2} height={18} rx={5} fill={colors[b.box - 1]} opacity={b.lo >= 12 ? 0.45 : 0.9} />
            <text x={x(b.lo) + 6} y={rowY(b.box) + 4} fontSize="11" fontWeight="600" fill="#12100e">
              {b.lo >= 12 ? 'again' : `${b.lo}–${b.hi}`}
            </text>
          </g>
        ))}
        {[1, 2, 3, 4, 5].map((b) => (
          <text key={b} x={4} y={rowY(b) + 4} fontSize="11" fill="#efe6d6">
            Box {b}
          </text>
        ))}
      </svg>
      <figcaption className="text-xs text-muted">Each bar is one hand position. Neighbouring boxes share frets, so you can slide from one to the next. From fret 12 the pattern starts again.</figcaption>
    </figure>
  )
}

export interface PhraseNote {
  beat: number
  note: string
  midi: number
}

/** A short melody drawn over its chords: higher notes sit higher; amber notes belong to the chord under them. */
export function PhraseDiagram({ chords, notes, beatsPerChord = 4 }: { chords: ChordInfo[]; notes: PhraseNote[]; beatsPerChord?: number }) {
  const W = 640
  const H = 170
  const beats = chords.length * beatsPerChord
  const bw = (W - 20) / beats
  const lo = Math.min(...notes.map((n) => n.midi))
  const hi = Math.max(...notes.map((n) => n.midi))
  const y = (m: number) => 40 + ((hi - m) / Math.max(1, hi - lo)) * 90
  const chordAt = (b: number) => chords[Math.min(chords.length - 1, Math.floor(b / beatsPerChord))]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-2xl" role="img" aria-label="A melody over the chords; notes that belong to the chord are amber">
      {chords.map((c, i) => (
        <g key={i}>
          <rect x={10 + i * beatsPerChord * bw} y={6} width={beatsPerChord * bw - 4} height={H - 12} rx={8} fill="#24201c" />
          <text x={18 + i * beatsPerChord * bw} y={24} fontSize="14" fontWeight="700" fill="#efe6d6">
            {c.name}
          </text>
        </g>
      ))}
      <polyline points={notes.map((n) => `${10 + n.beat * bw + bw / 2},${y(n.midi)}`).join(' ')} fill="none" stroke="#a39887" strokeWidth="1.5" strokeDasharray="4 4" />
      {notes.map((n, i) => {
        const tone = chordAt(n.beat).tones.some((t) => t.pc === pcOf(n.note))
        const cx = 10 + n.beat * bw + bw / 2
        return (
          <g key={i}>
            <circle cx={cx} cy={y(n.midi)} r={13} fill={tone ? '#f2a541' : '#efe6d6'} />
            <text x={cx} y={y(n.midi) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#12100e">
              {fmt(n.note)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/** A fretboard with hand-placed dots, in standard tuning. */
export function DotsNeck({ dots, maxFret = 15, window }: { dots: Dot[]; maxFret?: number; window?: [number, number] | null }) {
  return <Fretboard tuning={STANDARD_TUNING} stringNames={STRING_NAMES} maxFret={maxFret} dots={dots} window={window ?? null} onNoteClick={(s, f) => playNote(STANDARD_TUNING[s] + f)} />
}
