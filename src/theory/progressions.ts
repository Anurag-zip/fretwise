// Chord progressions written in scale degrees, so they work in any key. Pure functions.
// A progression converts to a jam.ts Backing, which gives it chord names, Roman numerals,
// voicings, chord-scales and "what to play over it" for free.

import { chordTypeBySuffix } from './chords'
import { romanNumeral, type Backing, type BackingChord, type ScaleOption } from './jam'
import { pcOf } from './notes'

export type KeyMode = 'major' | 'minor'

export interface ProgChord {
  /** Degree of the key: '1', '4', 'b7'… */
  degree: string
  /** Chord type: a suffix from CHORD_TYPES ('major', 'm7', '7'…). */
  type: string
  beats: number
}

export interface Progression {
  key: string
  mode: KeyMode
  chords: ProgChord[]
}

/** One chord of the palette: what it is called and why it works. */
export interface PaletteChord {
  degree: string
  type: string
  roman: string
  /** The mode that fits this chord here. */
  scale: string
  /** Short reason, for chords from outside the key. */
  why?: string
  diatonic: boolean
}

const D = (degree: string, triad: string, seventh: string, scale: string) => ({ degree, triad, seventh, scale })

/** The seven chords of each key, as triads and 7th chords, with their chord-scales. */
const DIATONIC: Record<KeyMode, ReturnType<typeof D>[]> = {
  major: [D('1', 'major', 'maj7', 'ionian'), D('2', 'minor', 'm7', 'dorian'), D('3', 'minor', 'm7', 'phrygian'), D('4', 'major', 'maj7', 'lydian'), D('5', 'major', '7', 'mixolydian'), D('6', 'minor', 'm7', 'aeolian'), D('7', 'dim', 'm7b5', 'locrian')],
  minor: [D('1', 'minor', 'm7', 'aeolian'), D('2', 'dim', 'm7b5', 'locrian'), D('b3', 'major', 'maj7', 'ionian'), D('4', 'minor', 'm7', 'dorian'), D('5', 'minor', 'm7', 'phrygian'), D('b6', 'major', 'maj7', 'lydian'), D('b7', 'major', '7', 'mixolydian')],
}

const X = (degree: string, type: string, scale: string, why: string) => ({ degree, type, scale, why })

/** Common chords from outside the key: borrowed chords and secondary dominants. */
const BORROWED: Record<KeyMode, ReturnType<typeof X>[]> = {
  major: [
    X('b7', 'major', 'mixolydian', 'Borrowed from the parallel minor: the rock ♭VII.'),
    X('4', 'minor', 'dorian', 'Borrowed from the parallel minor: a wistful iv.'),
    X('b6', 'major', 'lydian', 'Borrowed from the parallel minor: an epic ♭VI.'),
    X('2', '7', 'mixolydian', 'Secondary dominant: the V of V, pulls to the V chord.'),
    X('3', '7', 'phrygian-dom', 'Secondary dominant: the V of vi, pulls to the vi chord.'),
    X('1', '7', 'mixolydian', 'The I as a dominant 7th: pulls to IV (and the sound of the blues).'),
    X('4', '7', 'mixolydian', 'IV as a dominant 7th: the blues IV chord.'),
  ],
  minor: [
    X('5', '7', 'phrygian-dom', 'From harmonic minor: a major V7 with a strong pull home.'),
    X('5', 'major', 'phrygian-dom', 'From harmonic minor: the major V of flamenco and classical music.'),
    X('4', '7', 'mixolydian', 'From Dorian: the bright IV7 of minor funk and Latin vamps.'),
    X('b2', 'major', 'lydian', 'The Neapolitan ♭II: dramatic, leads to V.'),
  ],
}

/** Every chord you can add to a progression in this mode, diatonic first. */
export function palette(mode: KeyMode, sevenths: boolean): PaletteChord[] {
  const diatonic = DIATONIC[mode].map((d) => {
    const type = sevenths ? d.seventh : d.triad
    return { degree: d.degree, type, roman: romanNumeral(d.degree, type), scale: d.scale, diatonic: true }
  })
  const extra = BORROWED[mode].map((x) => ({ ...x, roman: romanNumeral(x.degree, x.type), diatonic: false }))
  return [...diatonic, ...extra]
}

/** The mode to play over a chord of a progression. */
export function chordScale(mode: KeyMode, degree: string, type: string): string {
  const d = DIATONIC[mode].find((x) => x.degree === degree && (x.triad === type || x.seventh === type))
  if (d) return d.scale
  const x = BORROWED[mode].find((b) => b.degree === degree && b.type === type)
  if (x) return x.scale
  // anything else: choose by chord quality
  if (type === '7' || type.startsWith('9') || type === '13') return 'mixolydian'
  if (type === 'm7b5' || type === 'dim') return 'locrian'
  if (/^m(?!aj)/.test(type)) return 'dorian'
  return 'lydian'
}

/** Whether a chord belongs to the key (as a triad or 7th chord). */
export const isDiatonic = (mode: KeyMode, c: Pick<ProgChord, 'degree' | 'type'>) => DIATONIC[mode].some((d) => d.degree === c.degree && (d.triad === c.type || d.seventh === c.type))

const O = (scale: string, from: string, role: ScaleOption['role'], why: string): ScaleOption => ({ scale, from, role, why })

/** Scales for soloing over the whole progression. */
export function scaleOptions(p: Pick<Progression, 'mode' | 'chords'>): ScaleOption[] {
  const has = (degree: string, ...types: string[]) => p.chords.some((c) => c.degree === degree && types.includes(c.type))
  const allDominant = p.chords.length > 0 && p.chords.every((c) => c.type === '7' || c.type === '9' || c.type === '13')
  if (allDominant) {
    return [
      O('minor-pent', '1', 'safe', 'Every chord is a dominant 7th: that is the blues. The minor pentatonic over major chords is the blues sound itself.'),
      O('major-pent', '1', 'main', 'Sweeter and more country; mix it with the minor pentatonic.'),
      O('blues', '1', 'colour', 'The minor pentatonic plus the ♭5 “blue note”.'),
    ]
  }
  if (p.mode === 'major') {
    const out = [
      O('major-pent', '1', 'safe', 'Leaves out the 4th and 7th, the two notes that can clash with the chords of a major key.'),
      O('ionian', '1', 'main', 'The key’s own scale: it contains every diatonic chord.'),
    ]
    if (has('b7', 'major', '7') || has('4', 'minor', 'm7')) out.push(O('mixolydian', '1', 'colour', 'Has the ♭7 of the borrowed chord: use it while that chord plays.'))
    return out
  }
  const out = [
    O('minor-pent', '1', 'safe', 'Five notes that sit well over every chord of a minor key.'),
    O('aeolian', '1', 'main', 'The natural minor scale: the key’s own notes.'),
  ]
  if (has('5', 'major', '7')) out.push(O('harmonic-minor', '1', 'colour', 'Its raised 7th is the 3rd of the major V chord: play it over that chord.'))
  if (has('4', 'major', '7')) out.push(O('dorian', '1', 'colour', 'Its major 6th is the 3rd of the major IV chord.'))
  return out
}

/** The progression as a backing track (works with chordsInKey, voicing and exampleSolo in jam.ts). */
export function toBacking(p: Progression, name = 'Your progression', bpm = 90): Backing {
  const chords: BackingChord[] = p.chords.map((c) => ({ ...c, scale: chordScale(p.mode, c.degree, c.type) }))
  return {
    id: 'custom',
    name,
    style: p.mode === 'major' ? 'Major key' : 'Minor key',
    blurb: '',
    bpm,
    chords,
    options: scaleOptions(p),
    tips: [],
  }
}

/** Which chord is sounding on a beat (0-based, counted from the start of the progression). */
export function chordIndexAtBeat(chords: Pick<ProgChord, 'beats'>[], beat: number): number {
  let end = 0
  for (let i = 0; i < chords.length; i++) {
    end += chords[i].beats
    if (beat < end) return i
  }
  return chords.length - 1
}

/** Roman-numeral spelling of a progression, e.g. "I – V – vi – IV". */
export const romanString = (p: Pick<Progression, 'chords'>) => p.chords.map((c) => romanNumeral(c.degree, c.type)).join(' – ')

export interface Preset {
  id: string
  name: string
  mode: KeyMode
  /** Suggested key. */
  key: string
  about: string
  chords: ProgChord[]
}

const P = (degree: string, type: string, beats = 4): ProgChord => ({ degree, type, beats })

export const PRESETS: Preset[] = [
  { id: 'pop', name: 'Pop: I–V–vi–IV', mode: 'major', key: 'G', about: 'The most common progression in pop and rock.', chords: [P('1', 'major'), P('5', 'major'), P('6', 'minor'), P('4', 'major')] },
  { id: 'fifties', name: '’50s: I–vi–IV–V', mode: 'major', key: 'C', about: 'Doo-wop and early rock-and-roll ballads.', chords: [P('1', 'major'), P('6', 'minor'), P('4', 'major'), P('5', 'major')] },
  { id: 'three-chord', name: 'Three chords: I–IV–I–V', mode: 'major', key: 'A', about: 'Folk, country and rock: the three primary chords.', chords: [P('1', 'major'), P('4', 'major'), P('1', 'major'), P('5', 'major')] },
  { id: 'canon', name: 'Canon-style: I–V–vi–iii–IV–I–IV–V', mode: 'major', key: 'D', about: 'A descending bass line under eight chords; Baroque and pop ballads.', chords: [P('1', 'major', 2), P('5', 'major', 2), P('6', 'minor', 2), P('3', 'minor', 2), P('4', 'major', 2), P('1', 'major', 2), P('4', 'major', 2), P('5', 'major', 2)] },
  { id: 'rock-b7', name: 'Rock: I–♭VII–IV–I', mode: 'major', key: 'D', about: 'A borrowed ♭VII gives the classic-rock “Mixolydian” sound.', chords: [P('1', 'major'), P('b7', 'major'), P('4', 'major'), P('1', 'major')] },
  { id: 'two-five-one', name: 'Jazz: ii–V–I', mode: 'major', key: 'C', about: 'The cadence at the heart of jazz standards.', chords: [P('2', 'm7'), P('5', '7'), P('1', 'maj7', 8)] },
  { id: 'blues', name: '12-bar blues', mode: 'major', key: 'A', about: 'Twelve bars of dominant 7th chords: I7 (4 bars), IV7 (2), I7 (2), V7, IV7, I7, V7.', chords: [P('1', '7', 16), P('4', '7', 8), P('1', '7', 8), P('5', '7'), P('4', '7'), P('1', '7'), P('5', '7')] },
  { id: 'epic-minor', name: 'Epic minor: i–♭VI–♭III–♭VII', mode: 'minor', key: 'A', about: 'Anthemic minor-key rock and film music.', chords: [P('1', 'minor'), P('b6', 'major'), P('b3', 'major'), P('b7', 'major')] },
  { id: 'andalusian', name: 'Andalusian: i–♭VII–♭VI–V', mode: 'minor', key: 'A', about: 'A descending bass to a major V: flamenco and surf rock.', chords: [P('1', 'minor'), P('b7', 'major'), P('b6', 'major'), P('5', 'major')] },
  { id: 'minor-two-five', name: 'Minor ii–V–i', mode: 'minor', key: 'A', about: 'The minor-key jazz cadence: m7♭5 → 7 → m7.', chords: [P('2', 'm7b5'), P('5', '7'), P('1', 'm7', 8)] },
  { id: 'dorian-vamp', name: 'Dorian vamp: i7–IV7', mode: 'minor', key: 'D', about: 'Two chords for minor funk, soul and Latin rock jams.', chords: [P('1', 'm7', 8), P('4', '7', 8)] },
]

export const presetById = (id: string) => PRESETS.find((p) => p.id === id)

// ── Sharing a progression in the URL ──────────────────────────

const DEGREE = /^[b#]?[1-7]$/

/** Query-string form: `c=1.major.4,5.major.4` (degree.type.beats). */
export const encodeChords = (chords: ProgChord[]) => chords.map((c) => `${c.degree}.${c.type}.${c.beats}`).join(',')

/** Parse `encodeChords` output, dropping anything invalid. */
export function decodeChords(text: string | null): ProgChord[] {
  if (!text) return []
  return text.split(',').flatMap((part) => {
    const [degree, type, b] = part.split('.')
    const beats = Number(b)
    if (!DEGREE.test(degree ?? '') || !chordTypeBySuffix(type ?? '') || !Number.isInteger(beats) || beats < 1 || beats > 16) return []
    return [{ degree, type, beats }]
  })
}

/** A valid key name for the circle and the builder ('C', 'F#', 'Bb'…), or the fallback. */
export function validKey(key: string | null, fallback = 'C'): string {
  if (!key || !/^[A-G][#b]?$/.test(key)) return fallback
  try {
    pcOf(key)
    return key
  } catch {
    return fallback
  }
}
