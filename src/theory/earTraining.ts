// Ear training and the fretboard note game: question generators and answer checks. Pure functions;
// pass a seeded random function (theory/random.ts) to make a run repeatable.

import { chordTypeBySuffix } from './chords'
import { degreeSemis, mod, pcOf, SHARP_NAMES } from './notes'

export type Rand = () => number

const pick = <T>(rand: Rand, list: readonly T[]): T => list[Math.floor(rand() * list.length)]

// ── Intervals ─────────────────────────────────────────────────

export interface IntervalInfo {
  semis: number
  short: string
  name: string
  /** A memory aid: the sound or a well-known musical moment. */
  hint: string
}

export const INTERVALS: IntervalInfo[] = [
  { semis: 1, short: 'm2', name: 'Minor 2nd', hint: 'Tense, the “shark” sound.' },
  { semis: 2, short: 'M2', name: 'Major 2nd', hint: 'The first two notes of a major scale.' },
  { semis: 3, short: 'm3', name: 'Minor 3rd', hint: 'Sad: the bottom of a minor chord.' },
  { semis: 4, short: 'M3', name: 'Major 3rd', hint: 'Bright: the bottom of a major chord.' },
  { semis: 5, short: 'P4', name: 'Perfect 4th', hint: 'Open, like a wedding march opening.' },
  { semis: 6, short: 'TT', name: 'Tritone', hint: 'Unstable, the “devil’s interval”.' },
  { semis: 7, short: 'P5', name: 'Perfect 5th', hint: 'Strong and hollow: a power chord.' },
  { semis: 8, short: 'm6', name: 'Minor 6th', hint: 'Bittersweet; a major 3rd turned upside down.' },
  { semis: 9, short: 'M6', name: 'Major 6th', hint: 'Warm and wide, a classic TV-theme opening.' },
  { semis: 10, short: 'm7', name: 'Minor 7th', hint: 'The bluesy 7th of a dominant chord.' },
  { semis: 11, short: 'M7', name: 'Major 7th', hint: 'Dreamy, just short of the octave.' },
  { semis: 12, short: 'P8', name: 'Octave', hint: 'The same note, higher.' },
]

export type IntervalLevel = 'easy' | 'medium' | 'all'

/** Intervals asked at each level: start far apart, then fill in. */
export const INTERVAL_LEVELS: Record<IntervalLevel, number[]> = {
  easy: [4, 7, 12],
  medium: [2, 3, 4, 5, 7, 9, 12],
  all: INTERVALS.map((i) => i.semis),
}

export type Direction = 'up' | 'down' | 'together'

export interface IntervalQuestion {
  semis: number
  direction: Direction
  /** MIDI notes to play: one after the other ('up', 'down') or together. */
  notes: [number, number]
}

/** A random interval from `allowed`, starting on a note between C3 and C4 (so it stays in guitar range). */
export function intervalQuestion(rand: Rand, allowed: number[], direction: Direction): IntervalQuestion {
  const semis = pick(rand, allowed)
  const low = 48 + Math.floor(rand() * 13)
  const notes: [number, number] = direction === 'down' ? [low + semis, low] : [low, low + semis]
  return { semis, direction, notes }
}

// ── Chord qualities ───────────────────────────────────────────

export interface QualityInfo {
  suffix: string
  name: string
  hint: string
}

export const QUALITIES: QualityInfo[] = [
  { suffix: 'major', name: 'Major', hint: 'Bright and stable.' },
  { suffix: 'minor', name: 'Minor', hint: 'Darker, sad or serious.' },
  { suffix: 'dim', name: 'Diminished', hint: 'Tense and unstable, wants to move.' },
  { suffix: 'aug', name: 'Augmented', hint: 'Dreamy and unresolved, “rising”.' },
  { suffix: '7', name: 'Dominant 7th', hint: 'Bluesy, pulls to the next chord.' },
  { suffix: 'maj7', name: 'Major 7th', hint: 'Soft, jazzy, a little wistful.' },
  { suffix: 'm7', name: 'Minor 7th', hint: 'Mellow minor, soul and jazz.' },
  { suffix: 'sus4', name: 'Sus4', hint: 'Neither major nor minor, wants to resolve down.' },
]

export type QualityLevel = 'triads' | 'sevenths' | 'all'

export const QUALITY_LEVELS: Record<QualityLevel, string[]> = {
  triads: ['major', 'minor', 'dim', 'aug'],
  sevenths: ['major', 'minor', '7', 'maj7', 'm7'],
  all: QUALITIES.map((q) => q.suffix),
}

export interface ChordQuestion {
  suffix: string
  /** Close root-position voicing, root between C3 and B3. */
  notes: number[]
}

export function chordQuestion(rand: Rand, allowed: string[]): ChordQuestion {
  const suffix = pick(rand, allowed)
  const type = chordTypeBySuffix(suffix)
  if (!type) throw new Error(`Unknown chord type ${suffix}`)
  const root = 48 + Math.floor(rand() * 12)
  return { suffix, notes: type.formula.map((label) => root + degreeSemis(label)) }
}

// ── Fretboard note game ───────────────────────────────────────

export interface FretQuestion {
  /** Note to find, e.g. "F#" (sharps; display with fmt()). */
  note: string
  /** String index, 0 = low E. */
  string: number
}

const NATURALS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

/** "Find this note on this string": never the same question twice in a row. */
export function fretQuestion(rand: Rand, strings: number[], naturalOnly: boolean, previous?: FretQuestion): FretQuestion {
  const notes = naturalOnly ? NATURALS : SHARP_NAMES
  for (;;) {
    const q = { note: pick(rand, notes), string: pick(rand, strings) }
    const repeat = previous && q.note === previous.note && q.string === previous.string
    if (!repeat || strings.length * notes.length === 1) return q
  }
}

/** Is fret `fret` on string `string` (in `tuning`, MIDI) the asked note, on the asked string? */
export const isFretAnswer = (q: FretQuestion, tuning: number[], string: number, fret: number) => string === q.string && mod(tuning[string] + fret, 12) === pcOf(q.note)

/** Every fret (0 … maxFret) where the asked note is on the asked string. */
export const fretAnswers = (q: FretQuestion, tuning: number[], maxFret: number) =>
  Array.from({ length: maxFret + 1 }, (_, f) => f).filter((f) => isFretAnswer(q, tuning, q.string, f))

// ── Scoring ───────────────────────────────────────────────────

export interface Score {
  right: number
  wrong: number
  streak: number
  best: number
}

export const EMPTY_SCORE: Score = { right: 0, wrong: 0, streak: 0, best: 0 }

export function scoreAnswer(s: Score, correct: boolean): Score {
  const streak = correct ? s.streak + 1 : 0
  return { right: s.right + (correct ? 1 : 0), wrong: s.wrong + (correct ? 0 : 1), streak, best: Math.max(s.best, streak) }
}

export const accuracy = (s: Score) => (s.right + s.wrong ? Math.round((100 * s.right) / (s.right + s.wrong)) : 0)

// ── "Name it": hear one note or chord, then name it ───────────

export type NameKind = 'note' | 'chord'

/** Pitch classes of the natural notes (C D E F G A B). */
export const NATURAL_PCS = [0, 2, 4, 5, 7, 9, 11]
const ALL_PCS = Array.from({ length: 12 }, (_, i) => i)

/** A reference note (C4) played before the question, so the answer is heard relative to it. */
export const REFERENCE_MIDI = 60

export interface NameSettings {
  kind: NameKind
  /** Ask only natural notes (C D E F G A B) as notes or chord roots. */
  naturalOnly: boolean
  /** Play the reference C first. */
  reference: boolean
  /** Chord qualities asked when kind is 'chord'. */
  qualities: string[]
}

export interface NameQuestion {
  kind: NameKind
  /** Pitch class of the note or chord root (0 = C). */
  pc: number
  /** Chord-type suffix, or null for a single note. */
  suffix: string | null
  /** MIDI notes to play together. */
  notes: number[]
}

/** A random note (C3–B4) or root-position chord (root C3–B3), never the same as `previous`. */
export function nameQuestion(rand: Rand, s: NameSettings, previous?: NameQuestion): NameQuestion {
  const pcs = s.naturalOnly ? NATURAL_PCS : ALL_PCS
  const qualities = s.kind === 'chord' ? s.qualities : [null]
  const choices = pcs.length * qualities.length
  for (;;) {
    const pc = pick(rand, pcs)
    const suffix = pick(rand, qualities)
    if (previous && choices > 1 && previous.pc === pc && previous.suffix === suffix) continue
    if (suffix === null) return { kind: 'note', pc, suffix, notes: [48 + pc + (rand() < 0.5 ? 0 : 12)] }
    return { kind: 'chord', pc, suffix, notes: chordNotes(pc, suffix) }
  }
}

/** A root-position chord on the root C3–B3 (pitch class `pc`), as MIDI notes. */
export function chordNotes(pc: number, suffix: string): number[] {
  const type = chordTypeBySuffix(suffix)
  if (!type) throw new Error(`Unknown chord type ${suffix}`)
  return type.formula.map((l) => 48 + pc + degreeSemis(l))
}

/** Display name of each pitch class, as guitar charts usually write it. */
export const PC_LABELS = ['C', 'C♯/D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']

/** Checks an answer: the note (or chord root) and, for chords, the quality. */
export function checkName(q: NameQuestion, pc: number, suffix: string | null) {
  const root = pc === q.pc
  const quality = q.suffix === null || suffix === q.suffix
  return { root, quality, correct: root && quality }
}

// ── Drill settings, read from the page URL ────────────────────

export interface IntervalSettings {
  level: IntervalLevel
  direction: Direction
}
export interface ChordSettings {
  qualities: string[]
}
export interface FretSettings {
  /** String indexes, 0 = low E. */
  strings: number[]
  naturalOnly: boolean
}

/** Anything with URLSearchParams' get(). */
export interface ParamSource {
  get(name: string): string | null
}

const oneOf = <T extends string>(value: string | null, allowed: readonly T[], fallback: T): T => ((allowed as readonly string[]).includes(value ?? '') ? (value as T) : fallback)

function qualityList(value: string | null, fallback: string[]): string[] {
  const list = (value ?? '').split(',').filter((q) => QUALITIES.some((x) => x.suffix === q))
  return list.length ? [...new Set(list)] : fallback
}

export const intervalSettings = (p: ParamSource): IntervalSettings => ({
  level: oneOf(p.get('level'), ['easy', 'medium', 'all'] as const, 'easy'),
  direction: oneOf(p.get('dir'), ['up', 'down', 'together'] as const, 'up'),
})

export const chordSettings = (p: ParamSource): ChordSettings => ({ qualities: qualityList(p.get('q'), QUALITY_LEVELS.triads) })

export function fretSettings(p: ParamSource): FretSettings {
  const strings = (p.get('strings') ?? '')
    .split(',')
    .filter((x) => /^[0-5]$/.test(x))
    .map(Number)
  return { strings: strings.length ? [...new Set(strings)].sort() : [0, 1], naturalOnly: p.get('all') !== '1' }
}

export const nameSettings = (p: ParamSource): NameSettings => ({
  kind: oneOf(p.get('kind'), ['note', 'chord'] as const, 'note'),
  naturalOnly: p.get('all') !== '1',
  reference: p.get('ref') !== '0',
  qualities: qualityList(p.get('q'), ['major', 'minor']),
})
