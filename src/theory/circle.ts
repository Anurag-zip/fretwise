// The circle of fifths: key order, key signatures and related keys. Pure functions.

import { mod, pcOf, spell } from './notes'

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
