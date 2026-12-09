// A scale drawn on the fretboard: root, the notes of the chord now playing, and changed notes picked out.

import Fretboard, { type Dot } from '../Fretboard'
import { playNote } from '../../audio/engine'
import { STANDARD_TUNING } from '../../theory/exercises'
import { choiceLabels, type ScaleChoice } from '../../theory/derive'
import { STRING_NAMES } from '../../theory/licks'
import { fmt, fmtDegree, mod } from '../../theory/notes'
import { allNotes } from '../../theory/patterns'

export type NeckLabels = 'notes' | 'degrees'

interface Props {
  scale: ScaleChoice
  maxFret: number
  leftHanded?: boolean
  labels?: NeckLabels
  /** Pitch classes of the chord to pick out (amber), its root first. */
  chord?: number[] | null
  /** Pitch classes to mark as changed from the key (blue). */
  changed?: number[]
  /** Fret range to highlight; notes outside it are faded (or hidden with `hideOutside`). */
  window?: [number, number] | null
  hideOutside?: boolean
}

export default function ScaleNeck({ scale, maxFret, leftHanded, labels = 'notes', chord, changed = [], window, hideOutside }: Props) {
  const names = new Map(scale.notes.map((n, i) => [scale.pcs[i], n]))
  const degrees = new Map(choiceLabels(scale).map((l, i) => [scale.pcs[i], l]))
  const rootPc = scale.pcs[0]
  const chordSet = new Set(chord ?? [])
  const changedSet = new Set(changed)
  // full scales reach one fret either side of a pentatonic box
  const reach = scale.notes.length > 5 ? 1 : 0
  const inside = (f: number) => !window || (f >= window[0] - reach && f <= window[1] + reach)

  const dots: Dot[] = allNotes(STANDARD_TUNING, new Set(scale.pcs), maxFret)
    .filter((n) => !hideOutside || inside(n.fret))
    .map((n) => {
      const pc = mod(n.midi, 12)
      const label = labels === 'notes' ? fmt(names.get(pc) ?? '') : fmtDegree(degrees.get(pc) ?? '')
      let kind: Dot['kind'] = pc === rootPc ? 'root' : 'note'
      if (changedSet.has(pc)) kind = 'active'
      if (chordSet.has(pc)) kind = chord?.[0] === pc ? 'chordRoot' : 'chord'
      if (!inside(n.fret)) kind = 'dim'
      return { string: n.string, fret: n.fret, label, kind }
    })

  return (
    <Fretboard
      tuning={STANDARD_TUNING}
      stringNames={STRING_NAMES}
      maxFret={maxFret}
      leftHanded={leftHanded}
      dots={dots}
      window={window ?? null}
      onNoteClick={(s, f) => playNote(STANDARD_TUNING[s] + f)}
    />
  )
}

/** The colour key under a fretboard. */
export function NeckLegend({ chord, changed }: { chord?: string | null; changed?: boolean }) {
  return (
    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
      <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-coral" /> root of the scale (home)</span>
      <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cream" /> scale note</span>
      {chord && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber" /> notes of {chord}: the best notes to land on</span>}
      {changed && <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sky" /> changed note (not in the key)</span>}
      <span>Tap any dot to hear it.</span>
    </p>
  )
}
