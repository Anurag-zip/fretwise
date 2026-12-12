// Diagrams for Music Theory topics, as small data specs (drawn by components/theory/TheoryDiagram).
// Every Guitar Path diagram can be used, plus theory-only ones: a piano keyboard, a music staff,
// sound waves, the harmonic series, the circle of fifths, step formulas, tables and timelines.
// Pure data and validation, no React. Validated for every topic in explanations.test.ts.

import type { DiagramSpec } from './guitar/types'
import { CIRCLE_MAJOR } from '../theory/circle'
import { noteToMidi, pcOf } from '../theory/notes'

export type TheoryDiagram =
  | DiagramSpec
  /** Keys lit on a piano. `notes` like "C4", "Eb4"; labels (same order) are printed on the keys. */
  | { type: 'keyboard'; notes: string[]; labels?: string[]; /** Lowest and highest key shown, e.g. ["C4", "B4"]. */ range?: [string, string]; caption: string }
  /**
   * Notes on a staff, left to right. Each item is a note ("C4", "F#5"), a chord ("C4+E4+G4"),
   * or "|" for a bar line. Optional labels go under the items (bar lines don't take one).
   */
  | { type: 'staff'; clef: 'treble' | 'bass'; items: string[]; labels?: string[]; /** Key signature: sharps (+) or flats (−). */ key?: number; caption: string }
  /** Sound waves drawn over the same time span: cycles in the span, relative amplitude, phase in degrees. `sum` adds their total. */
  | { type: 'wave'; waves: { cycles: number; amp: number; phase?: number; label: string }[]; sum?: boolean; caption: string }
  /** A vibrating string in its first `count` modes (harmonics 1…count) with their notes from `fundamental`. */
  | { type: 'harmonics'; count: number; fundamental: string; caption: string }
  /** The circle of fifths with some keys highlighted (major key names as in CIRCLE_MAJOR). */
  | { type: 'circle'; highlight: string[]; caption: string }
  /** A row of notes with the step between each pair ("W", "H", "W+H", "3", …) and an optional label under each note. */
  | { type: 'steps'; notes: string[]; steps: string[]; labels?: string[]; caption: string }
  /** A small table. */
  | { type: 'table'; head: string[]; rows: string[][]; caption: string }
  /** Dated events, oldest first. */
  | { type: 'timeline'; events: { when: string; what: string }[]; caption: string }

const STAFF_NOTE = /^[A-G](#{1,2}|b{1,2})?[0-8]$/

/** Problems with a theory-only diagram (an empty list when it is fine). Guitar diagrams are checked elsewhere. */
export function theoryDiagramProblems(d: TheoryDiagram): string[] {
  const out: string[] = []
  const note = (n: string, where: string) => {
    if (!STAFF_NOTE.test(n)) out.push(`${where}: bad note "${n}"`)
  }
  if (!d.caption.trim()) out.push('no caption')
  switch (d.type) {
    case 'keyboard':
      if (!d.notes.length) out.push('keyboard: no notes')
      d.notes.forEach((n) => note(n, 'keyboard'))
      if (d.labels && d.labels.length !== d.notes.length) out.push('keyboard: labels and notes differ in length')
      if (d.range) {
        d.range.forEach((n) => note(n, 'keyboard range'))
        if (!out.length) {
          const [lo, hi] = d.range.map(noteToMidi)
          if (hi - lo < 11 || hi - lo > 36) out.push('keyboard: range must be 1–3 octaves')
          for (const n of d.notes) if (noteToMidi(n) < lo || noteToMidi(n) > hi) out.push(`keyboard: ${n} outside the range`)
        }
      }
      break
    case 'staff': {
      const notes = d.items.filter((i) => i !== '|')
      if (!notes.length) out.push('staff: no notes')
      notes.forEach((i) => i.split('+').forEach((n) => note(n, 'staff')))
      if (d.labels && d.labels.length !== notes.length) out.push('staff: one label per note or chord')
      if (d.key !== undefined && (d.key < -7 || d.key > 7 || !Number.isInteger(d.key))) out.push('staff: key must be −7…7')
      break
    }
    case 'wave':
      if (!d.waves.length || d.waves.length > 4) out.push('wave: 1–4 waves')
      for (const w of d.waves) if (w.cycles <= 0 || w.cycles > 16 || w.amp <= 0 || w.amp > 1) out.push(`wave: bad wave ${JSON.stringify(w)}`)
      break
    case 'harmonics':
      if (d.count < 1 || d.count > 8) out.push('harmonics: 1–8 modes')
      note(d.fundamental, 'harmonics')
      break
    case 'circle':
      for (const k of d.highlight) if (!CIRCLE_MAJOR.some((c) => safePc(c) === safePc(k))) out.push(`circle: unknown key ${k}`)
      break
    case 'steps':
      if (d.steps.length !== d.notes.length - 1) out.push('steps: one step between each pair of notes')
      d.notes.forEach((n) => {
        if (safePc(n) === null) out.push(`steps: bad note ${n}`)
      })
      if (d.labels && d.labels.length !== d.notes.length) out.push('steps: one label per note')
      break
    case 'table':
      if (!d.head.length || !d.rows.length) out.push('table: empty')
      d.rows.forEach((r, i) => {
        if (r.length !== d.head.length) out.push(`table: row ${i + 1} has ${r.length} cells, not ${d.head.length}`)
      })
      break
    case 'timeline':
      if (d.events.length < 2) out.push('timeline: at least two events')
      break
  }
  return out
}

function safePc(n: string): number | null {
  try {
    return pcOf(n)
  } catch {
    return null
  }
}

export const isGuitarDiagram = (d: TheoryDiagram): d is DiagramSpec => ['chord', 'fretboard', 'scale', 'tab', 'picking', 'strum', 'rhythm', 'hand', 'anatomy'].includes(d.type)
