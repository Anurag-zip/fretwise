// The circle of fifths: key order, key signatures and related keys. Pure functions.

import { chordsInKey, type ChordInKey } from './jam'
import { mod, pcOf, spell } from './notes'
import { palette, toBacking, type KeyMode } from './progressions'

/** Major keys clockwise from C, each a perfect 5th above the last (flat spellings past six sharps). */
export const CIRCLE_MAJOR = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'] as const

/** The other common spelling of the three keys at the bottom of the circle. */
export const ENHARMONIC_KEY: Record<string, string> = { B: 'Cb', 'F#': 'Gb', Db: 'C#' }

/** Order in which sharps and flats are added to a key signature. */
export const SHARP_ORDER = ['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#']
export const FLAT_ORDER = ['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb']

const MAJOR_DEGREES = ['1', '2', '3', '4', '5', '6', '7']

/** The seven notes of a major key, correctly spelled. */
export const majorScaleNotes = (key: string) => MAJOR_DEGREES.map((d) => spell(key, d))

export interface KeySignature {
  /** Number of sharps (positive) or flats (negative). */
  count: number
  /** The sharps or flats, in key-signature order. */
  accidentals: string[]
}

/** Key signature of a major key (for a minor key, use its relative major). */
export function keySignature(majorKey: string): KeySignature {
  const notes = majorScaleNotes(majorKey)
  const sharps = SHARP_ORDER.filter((n) => notes.includes(n))
  const flats = FLAT_ORDER.filter((n) => notes.includes(n))
  return sharps.length ? { count: sharps.length, accidentals: sharps } : { count: flats.length ? -flats.length : 0, accidentals: flats }
}

/** Position of a key on the circle (0 = C at the top, clockwise), from its pitch class. */
export const circleIndex = (key: string) => CIRCLE_MAJOR.findIndex((k) => pcOf(k) === pcOf(key))

/** The key `steps` positions clockwise (negative = anticlockwise). */
export const circleStep = (key: string, steps: number) => CIRCLE_MAJOR[mod(circleIndex(key) + steps, 12)]

/** Relative minor of a major key (shares its key signature): the 6th degree. */
export const relativeMinor = (majorKey: string) => spell(majorKey, '6')

/** Relative major of a minor key: a minor 3rd up. */
export const relativeMajor = (minorKey: string) => spell(minorKey, 'b3')

/**
 * The closely related keys of a major key: its neighbours on the circle (IV and V)
 * and the relative minors of all three. These six share all but one note.
 */
export function relatedKeys(majorKey: string): { subdominant: string; dominant: string; minors: string[] } {
  const subdominant = circleStep(majorKey, -1)
  const dominant = circleStep(majorKey, 1)
  return { subdominant, dominant, minors: [subdominant, majorKey, dominant].map(relativeMinor) }
}

// ── Helpers for the circle-of-fifths guide ────────────────────

/** All 15 major key signatures, from 7 flats to 7 sharps. */
export const ALL_MAJOR_KEYS = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'] as const

/** The major key with this many sharps (positive) or flats (negative), -7…7. */
export const keyForSignature = (count: number) => ALL_MAJOR_KEYS[count + 7]

/** Shortest distance between two keys around the circle, 0–6 steps. */
export function stepsApart(a: string, b: string): number {
  const d = mod(circleIndex(b) - circleIndex(a), 12)
  return Math.min(d, 12 - d)
}

/** Pitch classes of a major key. */
const majorPcs = (key: string) => new Set(majorScaleNotes(key).map(pcOf))

/** How many of the seven notes differ between two major keys (0–7). */
export function notesChanged(a: string, b: string): number {
  const pa = majorPcs(a)
  return [...majorPcs(b)].filter((p) => !pa.has(p)).length
}

/** The notes that leave and join the scale when moving from one major key to another. */
export function noteChanges(from: string, to: string): { out: string[]; in: string[] } {
  const pf = majorPcs(from)
  const pt = majorPcs(to)
  return { out: majorScaleNotes(from).filter((n) => !pt.has(pcOf(n))), in: majorScaleNotes(to).filter((n) => !pf.has(pcOf(n))) }
}

/** Any chord, by root and chord-type suffix (e.g. "A", "7"), with its tones. */
export const chordAt = (root: string, suffix: string): ChordInKey => chordsInKey(toBacking({ key: root, mode: 'major', chords: [{ degree: '1', type: suffix, beats: 4 }] }), root)[0]

/** The seven chords of a key (triads, or 7th chords). */
export function diatonicChords(key: string, mode: KeyMode, sevenths = false): ChordInKey[] {
  const chords = palette(mode, sevenths)
    .filter((c) => c.diatonic)
    .map((c) => ({ degree: c.degree, type: c.type, beats: 4 }))
  return chordsInKey(toBacking({ key, mode, chords }), key)
}

/** Chords that belong to both major keys: the "pivot chords" for moving between them. */
export function pivotChords(a: string, b: string): string[] {
  const id = (c: ChordInKey) => `${pcOf(c.root)}:${c.name.slice(c.root.length)}`
  const inB = new Set(diatonicChords(b, 'major').map(id))
  return diatonicChords(a, 'major')
    .filter((c) => inB.has(id(c)))
    .map((c) => c.name)
}

/** The dominant (V) of a chord root: one step clockwise. */
export const dominantOf = (root: string) => spell(root, '5')

/**
 * The seven modes, brightest first. Each borrows the key signature of a major key
 * (its "parent"), found from the mode's root by the interval in `parent`. On the circle,
 * the parent sits `shift` steps from the root's own major key, which is why the modes
 * get darker one step at a time.
 */
export const MODES = [
  { id: 'lydian', name: 'Lydian', parent: '5', shift: 1, sound: 'Dreamy, floating: a major scale with a raised 4th.' },
  { id: 'ionian', name: 'Ionian (major)', parent: '1', shift: 0, sound: 'The plain major scale: bright and settled.' },
  { id: 'mixolydian', name: 'Mixolydian', parent: '4', shift: -1, sound: 'Major with a flat 7th: bluesy, rock and folk.' },
  { id: 'dorian', name: 'Dorian', parent: 'b7', shift: -2, sound: 'Minor with a major 6th: cool, soulful, funky.' },
  { id: 'aeolian', name: 'Aeolian (natural minor)', parent: 'b3', shift: -3, sound: 'The plain minor scale: sad, serious.' },
  { id: 'phrygian', name: 'Phrygian', parent: 'b6', shift: -4, sound: 'Minor with a flat 2nd: dark, Spanish, metal.' },
  { id: 'locrian', name: 'Locrian', parent: 'b2', shift: -5, sound: 'Diminished 5th: unstable, rarely a home key.' },
] as const

/** The major key whose notes a mode on `root` uses, e.g. D Dorian → C. */
export const parentMajor = (root: string, mode: (typeof MODES)[number]) => spell(root, mode.parent)

// ── Quiz ──────────────────────────────────────────────────────

export interface CircleQuestion {
  prompt: string
  answer: string
  choices: string[]
  explain: string
}

const sigName = (count: number) => (count === 0 ? 'none' : `${Math.abs(count)} ${count > 0 ? 'sharp' : 'flat'}${Math.abs(count) > 1 ? 's' : ''}`)
const shuffle = <T>(rand: () => number, xs: T[]) => {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
/** Four distinct choices: the answer plus three others from `pool`. */
function choicesFor(rand: () => number, answer: string, pool: string[]) {
  const others = shuffle(
    rand,
    [...new Set(pool)].filter((x) => x !== answer),
  ).slice(0, 3)
  return shuffle(rand, [answer, ...others])
}

/** A random question about the circle. Note names use ASCII (#, b); format them for display. */
export function circleQuestion(rand: () => number): CircleQuestion {
  const key = CIRCLE_MAJOR[Math.floor(rand() * 12)]
  const kind = Math.floor(rand() * 6)
  const sig = keySignature(key)
  const allSigs = ALL_MAJOR_KEYS.map((k) => sigName(keySignature(k).count))
  const allMajors = [...CIRCLE_MAJOR]
  switch (kind) {
    case 0:
      return {
        prompt: `How many sharps or flats does ${key} major have?`,
        answer: sigName(sig.count),
        choices: choicesFor(rand, sigName(sig.count), [sigName(sig.count + 1), sigName(sig.count - 1), ...allSigs]),
        explain: `${key} is ${stepsApart('C', key)} step${stepsApart('C', key) === 1 ? '' : 's'} ${sig.count >= 0 ? 'clockwise' : 'anticlockwise'} from C${sig.accidentals.length ? `: ${sig.accidentals.join(' ')}` : ''}.`,
      }
    case 1: {
      const answer = relativeMinor(key)
      return {
        prompt: `What is the relative minor of ${key} major?`,
        answer: `${answer} minor`,
        choices: choicesFor(rand, `${answer} minor`, [`${key} minor`, ...allMajors.map((k) => `${relativeMinor(k)} minor`)]),
        explain: `It is the 6th note of ${key} major, three half steps below ${key}, and shares its key signature.`,
      }
    }
    case 2: {
      const answer = circleStep(key, 1)
      return {
        prompt: `What is the V chord (the dominant) in ${key} major?`,
        answer,
        choices: choicesFor(rand, answer, [circleStep(key, -1), circleStep(key, 2), relativeMinor(key), ...allMajors]),
        explain: `One step clockwise from ${key}. It pulls back home to ${key}.`,
      }
    }
    case 3: {
      const answer = circleStep(key, -1)
      return {
        prompt: `What is the IV chord (the subdominant) in ${key} major?`,
        answer,
        choices: choicesFor(rand, answer, [circleStep(key, 1), circleStep(key, -2), ...allMajors]),
        explain: `One step anticlockwise from ${key}.`,
      }
    }
    case 4: {
      const answer = key
      return {
        prompt: `Which major key has ${sigName(sig.count) === 'none' ? 'no sharps or flats' : sigName(sig.count)}?`,
        answer,
        choices: choicesFor(rand, answer, [circleStep(key, 1), circleStep(key, -1), ...allMajors]),
        explain: sig.count === 0 ? 'C major, at the top of the circle.' : `Count ${Math.abs(sig.count)} step${Math.abs(sig.count) > 1 ? 's' : ''} ${sig.count > 0 ? 'clockwise' : 'anticlockwise'} from C.`,
      }
    }
    default: {
      const answer = relativeMinor(circleStep(key, 1))
      return {
        prompt: `Which minor chord sits inside the V of ${key} major (the iii chord)?`,
        answer: `${answer}m`,
        choices: choicesFor(rand, `${answer}m`, [relativeMinor(key), relativeMinor(circleStep(key, -1)), ...allMajors.map(relativeMinor)].map((n) => `${n}m`)),
        explain: `The minors inside IV, I and V are ii, vi and iii: here ${relativeMinor(circleStep(key, -1))}m, ${relativeMinor(key)}m and ${answer}m.`,
      }
    }
  }
}
