// Turns a scale into playable fingering patterns on any tuning.

import { mod } from './notes'

export interface FretNote {
  string: number // 0 = lowest string
  fret: number
  midi: number
  /** 1 for the repeat of the pattern one octave (12 frets) higher */
  octave?: 0 | 1
}

export type PatternKind = 'box' | 'nps3' | 'nps2' | 'nps4'

export const PATTERN_KINDS: { id: PatternKind; label: string; help: string }[] = [
  { id: 'box', label: 'Box positions', help: 'One position = a 5-fret window starting from a scale note on the lowest string. One finger per fret; the classic way pentatonic "boxes" and CAGED shapes are taught.' },
  { id: 'nps3', label: '3 notes per string', help: 'Exactly three notes on every string. Wider stretches but perfectly even for alternate picking and legato — the shred/fusion system for 7-note scales.' },
  { id: 'nps2', label: '2 notes per string', help: 'Two notes on every string. Natural for pentatonics; easy for economy picking.' },
  { id: 'nps4', label: '4 notes per string', help: 'Four notes per string — for 8-note scales (bebop, diminished) or long horizontal runs.' },
]

export const defaultPatternKind = (size: number): PatternKind => (size <= 5 ? 'box' : size <= 7 ? 'nps3' : 'nps4')

export function allNotes(tuning: number[], pcs: Set<number>, maxFret: number): FretNote[] {
  const out: FretNote[] = []
  tuning.forEach((open, s) => {
    for (let f = 0; f <= maxFret; f++) if (pcs.has(mod(open + f, 12))) out.push({ string: s, fret: f, midi: open + f })
  })
  return out
}

/** Notes of one pattern, ordered low → high pitch (the order you'd play it). */
export function buildPattern(
  kind: PatternKind,
  index: number,
  tuning: number[],
  scalePcs: number[],
  maxFret: number,
): FretNote[] {
  const pcSet = new Set(scalePcs)
  const startPc = scalePcs[index % scalePcs.length]
  const lowOpen = tuning[0]
  const startFret = mod(startPc - lowOpen, 12)

  let notes: FretNote[]
  if (kind === 'box') {
    // a 5-fret window; one fret behind the scale note so the index finger can cover it
    let lo = Math.max(0, startFret - 1)
    let hi = lo + 4
    if (startFret === 0) { lo = 0; hi = 4 }
    notes = []
    tuning.forEach((open, s) => {
      for (let f = lo; f <= hi; f++) if (pcSet.has(mod(open + f, 12))) notes.push({ string: s, fret: f, midi: open + f })
    })
    // remove the duplicate pitch where two strings overlap — keep the note on the higher string
    // only when the lower string already has more than enough notes
    notes = dedupeOverlaps(notes)
  } else {
    const nps = kind === 'nps2' ? 2 : kind === 'nps3' ? 3 : 4
    // walk the scale upward from the start note
    const ascending = (from: number) => {
      let m = from + 1
      while (!pcSet.has(mod(m, 12))) m++
      return m
    }
    let midi = lowOpen + startFret
    notes = []
    for (let s = 0; s < tuning.length; s++) {
      for (let k = 0; k < nps; k++) {
        notes.push({ string: s, fret: midi - tuning[s], midi })
        midi = ascending(midi)
      }
    }
    // if anything fell below the nut, shift the whole pattern up an octave
    if (notes.some((n) => n.fret < 0)) notes = notes.map((n) => ({ ...n, fret: n.fret + 12, midi: n.midi + 12 }))
  }
  // also show the same pattern an octave up when it fits on the neck
  const up = notes.map((n) => ({ ...n, fret: n.fret + 12, midi: n.midi + 12, octave: 1 as const }))
  if (up.every((n) => n.fret <= maxFret) && notes.every((n) => n.fret <= 12)) notes = notes.concat(up)
  return notes.filter((n) => n.fret >= 0 && n.fret <= maxFret).sort((a, b) => a.midi - b.midi || a.string - b.string)
}

function dedupeOverlaps(notes: FretNote[]): FretNote[] {
  const seen = new Map<number, FretNote>()
  for (const n of notes.sort((a, b) => a.string - b.string)) {
    // same pitch on two strings: prefer the lower string (keeps the box compact)
    if (!seen.has(n.midi)) seen.set(n.midi, n)
  }
  return [...seen.values()]
}

/** Range of the first octave of a pattern, used for guidance text. */
export function patternSpan(notes: FretNote[]) {
  const frets = notes.filter((n) => !n.octave).map((n) => n.fret)
  return { lo: Math.min(...frets), hi: Math.max(...frets) }
}

/** Plain-English fingering advice for a pattern. */
export function fingeringAdvice(kind: PatternKind, notes: FretNote[], scaleSize: number): string[] {
  if (!notes.length) return []
  const { lo, hi } = patternSpan(notes)
  const width = hi - lo + 1
  const tips: string[] = []
  if (kind === 'box') {
    tips.push(`Park your index finger at fret ${Math.max(lo, 1)}. Use one finger per fret: index → fret ${Math.max(lo, 1)}, middle → ${Math.max(lo, 1) + 1}, ring → ${Math.max(lo, 1) + 2}, pinky → ${Math.max(lo, 1) + 3}.`)
    if (width > 4) tips.push(`This box spans ${width} frets, so stretch the index or pinky one fret when you reach the outside notes rather than moving your whole hand.`)
  } else {
    const nps = kind === 'nps2' ? 2 : kind === 'nps3' ? 3 : 4
    tips.push(`Play exactly ${nps} notes on each string, starting on the lowest string. The pattern covers frets ${lo}–${hi}.`)
    if (nps === 3) tips.push('Notes a whole step apart: use index–middle–pinky (1-2-4). Notes with a half step: use index–ring–pinky (1-3-4) or index–middle–ring (1-2-3). Let your hand shift slightly as you climb.')
    if (nps >= 3) tips.push('With 3+ notes per string, alternate picking lands the same way on every string (down-up-down, up-down-up). Great for speed drills.')
  }
  tips.push('Always start and finish on a root note (the highlighted ones) so your ear hears the scale "home".')
  tips.push('Practice ascending and descending with the metronome at 60 BPM in quarter notes, then eighth notes. Increase 5 BPM only when it is clean three times in a row.')
  if (scaleSize === 5) tips.push('Pentatonic tip: try a half- or whole-step bend on the 3rd string notes — that is where most classic licks live.')
  return tips
}
