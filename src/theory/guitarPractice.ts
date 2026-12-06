// The Guitar section's practice engine: endless, seeded exercises for chord changes,
// strumming, picking, scales, fretboard notes and rhythm reading. Picking and scale
// exercises come from the main exercise generator (exercises.ts). Pure functions, no React.

import { CHORD_SHAPES, generateExercise, LEVELS, levelRank, TEMPLATES, type Exercise, type Level } from './exercises'
import { mod, ROOTS, SHARP_NAMES, FLAT_NAMES, fmt } from './notes'
import { dice } from './random'

/** Practice difficulty, 1 (first steps) to 5 (expert). */
export type PracticeLevel = 1 | 2 | 3 | 4 | 5

export const PRACTICE_LEVELS: { level: PracticeLevel; label: string }[] = [
  { level: 1, label: 'First steps' },
  { level: 2, label: 'Beginner' },
  { level: 3, label: 'Intermediate' },
  { level: 4, label: 'Advanced' },
  { level: 5, label: 'Expert' },
]

/** The main exercise generator's level for a practice level. */
export const engineLevel = (l: PracticeLevel): Level => LEVELS[l - 1].id

/** Time signatures a strum pattern can be written in (4/4 unless the pattern says otherwise). */
export type Meter = '4/4' | '3/4' | '6/8' | '5/4' | '7/8'

/** Words used to count each slot of a bar. In 6/8 the six eighth notes are counted 1–6. */
export function countsFor(perBeat: number, meter: Meter = '4/4'): string[] {
  if (meter === '6/8') return ['1', '2', '3', '4', '5', '6']
  // 7/8 is felt as 2 + 2 + 3 eighth notes
  if (meter === '7/8') return ['1', '2', '1', '2', '1', '2', '3']
  const beats = Array.from({ length: meter === '3/4' ? 3 : meter === '5/4' ? 5 : 4 }, (_, i) => String(i + 1))
  if (perBeat === 1) return beats
  if (perBeat === 2) return beats.flatMap((b) => [b, '&'])
  if (perBeat === 3) return beats.flatMap((b) => [b, 'trip', 'let'])
  return beats.flatMap((b) => [b, 'e', '&', 'a'])
}

// ── Strumming ─────────────────────────────────────────────────

export interface StrumSlot {
  /** null = the hand keeps moving but misses the strings. */
  stroke: 'D' | 'U' | null
  muted?: boolean
  accent?: boolean
}

export interface StrumPattern {
  perBeat: 1 | 2 | 3 | 4
  slots: StrumSlot[]
  /** Only set for 3/4 and 6/8 (in 6/8 the beat is the dotted quarter: perBeat 3, two beats). */
  meter?: Exclude<Meter, '4/4'>
}

/**
 * Parse a strum pattern: one token per slot, 4, 8, 12 or 16 tokens (quarters, eighths,
 * triplets, sixteenths). D = down, U = up, - = miss, X / x = muted down / up, ">" after a
 * token accents it. Example: "D - D U - U D U".
 * Start with "3/4" (3 or 6 tokens), "6/8" (6), "5/4" (5 or 10) or "7/8" (7 eighth notes, grouped
 * 2 + 2 + 3) for other time signatures: "6/8 D - U D - U".
 */
export function parseStrum(spec: string): StrumPattern {
  let tokens = spec.trim().split(/\s+/)
  let meter: Meter = '4/4'
  if (['3/4', '6/8', '5/4', '7/8'].includes(tokens[0])) {
    meter = tokens[0] as Meter
    tokens = tokens.slice(1)
  }
  const sizes: Record<Meter, Record<number, 1 | 2 | 3 | 4>> = { '4/4': { 4: 1, 8: 2, 12: 3, 16: 4 }, '3/4': { 3: 1, 6: 2 }, '6/8': { 6: 3 }, '5/4': { 5: 1, 10: 2 }, '7/8': { 7: 2 } }
  const perBeat = sizes[meter][tokens.length]
  if (!perBeat) throw new Error(`A ${meter} strum pattern can't have ${tokens.length} slots`)
  return {
    perBeat,
    ...(meter === '4/4' ? {} : { meter }),
    slots: tokens.map((t) => {
      const accent = t.endsWith('>')
      const c = t.replace('>', '')
      if (c === '-') return { stroke: null }
      if (c === 'D' || c === 'U') return { stroke: c, ...(accent ? { accent } : {}) }
      if (c === 'X' || c === 'x') return { stroke: c === 'X' ? 'D' : 'U', muted: true, ...(accent ? { accent } : {}) }
      throw new Error(`Bad strum token: ${t}`)
    }),
  }
}

export const strumText = (p: StrumPattern) =>
  (p.meter ? `${p.meter} ` : '') +
  p.slots.map((s) => (s.stroke === null ? '-' : s.muted ? (s.stroke === 'D' ? 'X' : 'x') : s.stroke) + (s.accent ? '>' : '')).join(' ')

const STRUM_CLASSICS = ['D - D U - U D U', 'D - D - D U D U', 'D - D U D U D U', 'D U D U D U D U', 'D - - U - U D U', 'D - D U - U - U']

/**
 * A strum pattern for a level. The strumming hand moves like a pendulum (down on the beat,
 * up between), so a slot's direction is fixed by its position; the pattern decides which
 * strokes hit the strings.
 *  1 quarter notes · 2 eighths · 3 eighths with misses and muted “chucks” · 4 sixteenths · 5 syncopated sixteenths
 */
export function strumPattern(level: PracticeLevel, seed: number): StrumPattern {
  const d = dice(seed * 31 + level)
  if (level === 1) {
    const p = parseStrum(d.pick(['D D D D', 'D D D D', 'D - D D', 'D D - D']))
    p.slots[0].accent = true
    return p
  }
  if (level === 2) return parseStrum(d.pick(STRUM_CLASSICS))
  const perBeat = level === 3 ? 2 : 4
  const slots: StrumSlot[] = Array.from({ length: perBeat * 4 }, (_, i) => {
    const onBeat = i % perBeat === 0
    const stroke: 'D' | 'U' = i % 2 === 0 ? 'D' : 'U'
    const p = level === 3 ? (onBeat ? 0.8 : 0.6) : level === 4 ? (onBeat ? 0.85 : 0.5) : onBeat ? 0.55 : 0.6
    if (i > 0 && !d.chance(p)) return { stroke: null }
    const slot: StrumSlot = { stroke }
    // the backbeat "chuck": a muted strum on beats 2 and 4
    if (level >= 3 && (i === perBeat || i === perBeat * 3) && d.chance(0.6)) slot.muted = true
    if (level === 5 && !onBeat && d.chance(0.3)) slot.accent = true
    return slot
  })
  slots[0] = { stroke: 'D', accent: true }
  return { perBeat: perBeat as 2 | 4, slots }
}

// ── Chord changes ─────────────────────────────────────────────

const CHORD_POOLS: Record<PracticeLevel, string[]> = {
  1: ['Em', 'Am', 'E', 'A', 'D'],
  2: ['Em', 'Am', 'E', 'A', 'D', 'G', 'C', 'Dm'],
  3: ['Em', 'Am', 'E', 'A', 'D', 'G', 'C', 'Dm', 'A7', 'D7', 'E7', 'G7', 'Am7', 'Em7', 'Cmaj7', 'Fmaj7'],
  4: ['G', 'C', 'D', 'Em', 'Am', 'F', 'Bm', 'B7', 'Dm', 'E', 'A'],
  5: Object.keys(CHORD_SHAPES),
}

export interface ChordChangeDrill {
  chords: string[]
  beatsPerChord: number
}

/** Two to four chords to switch between: easy open shapes first, barre chords later. */
export function chordChanges(level: PracticeLevel, seed: number): ChordChangeDrill {
  const d = dice(seed * 17 + level)
  const count = level <= 2 ? 2 : level === 3 ? 3 : 4
  const chords = d.shuffle(CHORD_POOLS[level]).slice(0, count)
  return { chords, beatsPerChord: level <= 2 ? 4 : 2 }
}

/** Chords that have a shape in the library (for presets written by hand). */
export const knownChord = (name: string) => name in CHORD_SHAPES

// ── Picking, fingers & scales (via the main exercise generator) ──

export type PickingKind = 'spider' | 'chromatic' | 'string-skip' | 'alternate'

const PICKING_TEMPLATE: Record<PickingKind, { early: string; later: string; from: PracticeLevel }> = {
  spider: { early: 'permutation', later: 'spider', from: 2 },
  chromatic: { early: 'chromatic', later: 'chromatic', from: 1 },
  'string-skip': { early: 'picking-burst', later: 'string-skip', from: 3 },
  alternate: { early: 'picking-burst', later: 'picking-burst', from: 1 },
}

/** A picking or finger exercise: 1-2-3-4 permutations, spider walks, string skipping, alternate picking. */
export function pickingExercise(kind: PickingKind, level: PracticeLevel, seed: number): Exercise {
  const t = PICKING_TEMPLATE[kind]
  const id = level >= t.from ? t.later : t.early
  const template = TEMPLATES.find((x) => x.id === id)!
  // some exercise types start above beginner level: use their own minimum when needed
  const lvl = levelRank(engineLevel(level)) >= levelRank(template.minLevel) ? engineLevel(level) : template.minLevel
  return generateExercise({ category: template.category, level: lvl, number: seed, template: id })
}

/** A scale exercise in any key: positions, then sequences in 3s, 4s and thirds at higher levels. */
export function scaleExercise(scaleId: string, root: string, level: PracticeLevel, seed: number): Exercise {
  return generateExercise({ category: 'scales', level: engineLevel(level), number: seed, scale: { id: scaleId, root } })
}

// ── Fretboard notes quiz ──────────────────────────────────────

export interface NoteQuestion {
  /** 0 = low E … 5 = high e. */
  string: number
  pc: number
  /** How to show it, e.g. "F♯ / G♭". */
  name: string
  /** Every fret (0–12) where that note is on that string. */
  frets: number[]
}

const NATURAL_PCS = [0, 2, 4, 5, 7, 9, 11]

/** “Find this note on this string.” */
export function noteQuestion(strings: number[], naturalOnly: boolean, seed: number, tuning: number[]): NoteQuestion {
  const d = dice(seed * 7 + strings.length)
  const string = d.pick(strings)
  const pc = d.pick(naturalOnly ? NATURAL_PCS : [...Array(12).keys()])
  const name = SHARP_NAMES[pc] === FLAT_NAMES[pc] ? SHARP_NAMES[pc] : `${fmt(SHARP_NAMES[pc])} / ${fmt(FLAT_NAMES[pc])}`
  const frets = Array.from({ length: 13 }, (_, f) => f).filter((f) => mod(tuning[string] + f, 12) === pc)
  return { string, pc, name, frets }
}

// ── Rhythm reading ────────────────────────────────────────────

export interface RhythmBar {
  perBeat: 1 | 2 | 4
  /** One character per slot: "x" = play, "-" = rest / hold. */
  grid: string
}

/** One bar to clap or strum: quarter notes first, then eighths, off-beats and sixteenths. */
export function rhythmBar(level: PracticeLevel, seed: number): RhythmBar {
  const d = dice(seed * 13 + level)
  const perBeat = level === 1 ? 1 : level <= 3 ? 2 : 4
  const n = perBeat * 4
  const p = level === 1 ? 0.75 : level === 2 ? 0.6 : level === 3 ? 0.5 : level === 4 ? 0.55 : 0.45
  const cells = Array.from({ length: n }, (_, i) => {
    const onBeat = i % perBeat === 0
    if (level <= 2 && !onBeat && perBeat > 1) return d.chance(p * 0.8) ? 'x' : '-'
    if (level === 3 && onBeat && i > 0) return d.chance(0.45) ? 'x' : '-' // rests on the beat: off-beat starts
    return d.chance(onBeat ? Math.min(1, p + 0.2) : p) ? 'x' : '-'
  })
  if (level <= 2) cells[0] = 'x'
  if (!cells.includes('x')) cells[0] = 'x'
  return { perBeat, grid: cells.join('') }
}

export const randomRoot = (seed: number) => dice(seed).pick(ROOTS)
