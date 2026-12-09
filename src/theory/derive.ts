// Chords → scales: from a song's chords, find its key and which scales to solo with, in order.
// Pure functions, used by the "Chords to scales" tool and its guide.

import { chordTypeBySuffix } from './chords'
import { CIRCLE_MAJOR, relativeMajor, relativeMinor } from './circle'
import { STANDARD_TUNING } from './exercises'
import type { ChordInKey } from './jam'
import { defaultLabel, degreeSemis, fmt, mod, pcOf, scaleLabels, spell, FLAT_NAMES, ROOTS, SHARP_NAMES } from './notes'
import { buildPattern, patternSpan } from './patterns'
import { encodeChords, type KeyMode, type ProgChord } from './progressions'
import { scaleById } from './scales'

// ── Parsing what the user types ───────────────────────────────

export interface ParsedChord {
  /** The text as typed. */
  input: string
  /** Root note, ASCII (e.g. "F#", "Bb"). */
  root: string
  /** Chord-type suffix from theory/chords.ts, or "5" for a power chord. */
  suffix: string
  /** Bass note of a slash chord (G/B), or null. */
  bass: string | null
}

/** Every common way of writing a chord type, mapped to the app's suffixes. */
const SUFFIXES: Record<string, string> = {
  '': 'major', M: 'major', maj: 'major', major: 'major', ma: 'major',
  m: 'minor', min: 'minor', minor: 'minor', mi: 'minor', '-': 'minor',
  dim: 'dim', o: 'dim', '°': 'dim', aug: 'aug', '+': 'aug', '#5': 'aug',
  sus: 'sus4', sus4: 'sus4', sus2: 'sus2', '7sus4': '7sus4', '7sus': '7sus4',
  '5': '5',
  '6': '6', m6: 'm6', '69': '69', '6/9': '69', m69: 'm69', 'm6/9': 'm69',
  add9: 'add9', add2: 'add9', '2': 'add9', madd9: 'madd9', 'm(add9)': 'madd9', madd2: 'madd9',
  '7': '7', dom7: '7', maj7: 'maj7', M7: 'maj7', ma7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7', j7: 'maj7',
  m7: 'm7', min7: 'm7', '-7': 'm7', mi7: 'm7',
  m7b5: 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5', 'm7-5': 'm7b5', '-7b5': 'm7b5', min7b5: 'm7b5',
  dim7: 'dim7', o7: 'dim7', '°7': 'dim7',
  mmaj7: 'mmaj7', 'm(maj7)': 'mmaj7', mM7: 'mmaj7', minmaj7: 'mmaj7', '-maj7': 'mmaj7',
  '9': '9', maj9: 'maj9', M9: 'maj9', m9: 'm9', min9: 'm9', '11': '11', m11: 'm11', '13': '13', maj13: 'maj13',
  '7b9': '7b9', '7#9': '7#9', '7b5': '7b5', '7#5': 'aug7', aug7: 'aug7', '7+': 'aug7', '+7': 'aug7',
}

const NOTE = /^[A-Ga-g][#b]?$/

function suffixFor(text: string): string | undefined {
  return SUFFIXES[text] ?? SUFFIXES[text.toLowerCase()] ?? SUFFIXES[text.replace(/[()]/g, '')] ?? SUFFIXES[text.replace(/[()]/g, '').toLowerCase()]
}

const upperRoot = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Parses one chord symbol such as "F#m7", "Bb", "G/B", "Cmaj7", "E5"; null if it is not one. */
export function parseChord(input: string): ParsedChord | null {
  const text = input.trim().replace(/♯/g, '#').replace(/♭/g, 'b').replace(/[−–]/g, '-')
  const m = /^([A-Ga-g])([#b]?)(.*)$/.exec(text)
  if (!m) return null
  let rest = m[3]
  let bass: string | null = null
  const slash = rest.lastIndexOf('/')
  if (slash >= 0 && NOTE.test(rest.slice(slash + 1))) {
    bass = upperRoot(rest.slice(slash + 1))
    rest = rest.slice(0, slash)
  }
  const suffix = suffixFor(rest)
  if (!suffix) return null
  return { input: input.trim(), root: m[1].toUpperCase() + m[2], suffix, bass }
}

/** Splits text such as "G, D, Em, C" or "| Am | F | C | G |" into chords; reports anything it cannot read. */
export function parseChords(text: string): { chords: ParsedChord[]; unknown: string[] } {
  const chords: ParsedChord[] = []
  const unknown: string[] = []
  for (const token of text.split(/[\s,;|→]+/)) {
    if (!token || /^[-–—.:]+$/.test(token) || /^\(?x\d+\)?$/i.test(token)) continue // separators, "x2" repeats
    const c = parseChord(token)
    if (c) chords.push(c)
    else unknown.push(token)
  }
  return { chords, unknown }
}

/** Formula of a chord type (power chords included). */
export const formulaOf = (suffix: string): string[] => (suffix === '5' ? ['1', '5'] : (chordTypeBySuffix(suffix)?.formula ?? ['1', '3', '5']))

/** Pitch classes of a chord. */
export const chordPcs = (c: Pick<ParsedChord, 'root' | 'suffix'>) => formulaOf(c.suffix).map((l) => mod(pcOf(c.root) + degreeSemis(l), 12))

/** Display name, e.g. "F♯m7" or "G/B". */
export const chordName = (c: Pick<ParsedChord, 'root' | 'suffix' | 'bass'>, root = c.root) =>
  fmt(root) + (c.suffix === '5' ? '5' : (chordTypeBySuffix(c.suffix)?.symbol ?? '')) + (c.bass ? `/${fmt(c.bass)}` : '')

const hasLabel = (c: ParsedChord, ...labels: string[]) => formulaOf(c.suffix).some((l) => labels.includes(l))
/** Major-sounding chord with a major 3rd and no altered 5th (can act as a dominant). */
const isMajorish = (c: ParsedChord) => hasLabel(c, '3') && !hasLabel(c, 'b5', '#5', '7')
const isMinorish = (c: ParsedChord) => hasLabel(c, 'b3') && !hasLabel(c, 'b5')
const isDominant7 = (c: ParsedChord) => hasLabel(c, '3') && hasLabel(c, 'b7')

/** Moves a chord up `semis` half steps (for a capo: chord shapes + capo fret = sounding chords). */
export function transposeChord(c: ParsedChord, semis: number): ParsedChord {
  if (!semis) return c
  const names = c.root.includes('b') ? FLAT_NAMES : SHARP_NAMES
  const move = (n: string) => names[mod(pcOf(n) + semis, 12)]
  return { ...c, root: move(c.root), bass: c.bass ? move(c.bass) : null }
}

// ── Keys ──────────────────────────────────────────────────────

const MAJOR_DEGREES = ['1', '2', '3', '4', '5', '6', '7']
const MINOR_DEGREES = ['1', '2', 'b3', '4', '5', 'b6', 'b7']
/** Chord quality on each degree of the key (triads). */
const MAJOR_TRIADS = ['major', 'minor', 'minor', 'major', 'major', 'minor', 'dim']
const MINOR_TRIADS = ['minor', 'dim', 'major', 'minor', 'minor', 'major', 'major']
/** Degree label of every half step above the key note. */
const CHROMATIC = ['1', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7']

export interface Key {
  tonic: string
  mode: KeyMode
}

export const keyDegrees = (mode: KeyMode) => (mode === 'major' ? MAJOR_DEGREES : MINOR_DEGREES)
/** The seven notes of a key, spelled. */
export const keyNotes = (k: Key) => keyDegrees(k.mode).map((d) => spell(k.tonic, d))
export const keyPcs = (k: Key) => keyNotes(k).map(pcOf)
export const keyName = (k: Key) => `${fmt(k.tonic)} ${k.mode}`
const parallel = (k: Key): Key => ({ tonic: k.tonic, mode: k.mode === 'major' ? 'minor' : 'major' })

/** All 24 keys, spelled the usual way. */
export const ALL_KEYS: Key[] = CIRCLE_MAJOR.flatMap((t) => [
  { tonic: t, mode: 'major' as const },
  { tonic: relativeMinor(t), mode: 'minor' as const },
])

const subset = (pcs: number[], of: Set<number>) => pcs.every((p) => of.has(p))

/** The chord built on degree `i` (0–6) of a key. */
function diatonicTriad(k: Key, i: number) {
  return { root: spell(k.tonic, keyDegrees(k.mode)[i]), suffix: (k.mode === 'major' ? MAJOR_TRIADS : MINOR_TRIADS)[i] }
}

export type ChordRole = 'in-key' | 'major-five' | 'secondary' | 'borrowed' | 'outside'

export interface ChordInfo {
  chord: ParsedChord
  /** Root spelled for the key (A♯ becomes B♭ in F major). */
  root: string
  name: string
  /** Degree of the root in the key ("1", "b7"…). */
  degree: string
  roman: string
  role: ChordRole
  /** Short explanation of the role. */
  why: string
  /** Chord tones, spelled, with their labels in the chord. */
  tones: { note: string; label: string; pc: number }[]
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

function romanFor(degree: string, c: ParsedChord): string {
  const num = Number(degree.replace(/[#b]/g, ''))
  const acc = degree.startsWith('b') ? '♭' : degree.startsWith('#') ? '♯' : ''
  let r = ROMAN[num - 1]
  if (isMinorish(c) || (hasLabel(c, 'b5') && hasLabel(c, 'b3'))) r = r.toLowerCase()
  const sym = c.suffix === 'dim' || c.suffix === 'dim7' ? '°' : c.suffix === 'm7b5' ? 'ø' : c.suffix === 'aug' ? '+' : ''
  const ext = /7|9|11|13/.test(c.suffix) && c.suffix !== 'm7b5' ? (c.suffix.includes('maj') ? 'maj7' : '7') : ''
  return acc + r + sym + ext
}

/** What a chord does in a key. */
export function chordInfo(c: ParsedChord, k: Key): ChordInfo {
  const semis = mod(pcOf(c.root) - pcOf(k.tonic), 12)
  const degree = CHROMATIC[semis]
  const root = spell(k.tonic, degree)
  const pcs = chordPcs(c)
  const tones = formulaOf(c.suffix).map((label) => {
    const note = spell(root, label)
    return { note, label, pc: pcOf(note) }
  })
  const base = { chord: c, root, name: chordName(c, root), degree, roman: romanFor(degree, c), tones }
  const inKey = new Set(keyPcs(k))
  if (subset(pcs, inKey)) return { ...base, role: 'in-key', why: `All its notes are in ${keyName(k)}.` }
  if (k.mode === 'minor' && degree === '5' && hasLabel(c, '3') && subset(pcs, new Set([...inKey, mod(pcOf(k.tonic) - 1, 12)]))) {
    return { ...base, role: 'major-five', why: `The major V chord of a minor key: its 3rd (${fmt(spell(k.tonic, '7'))}) leads strongly back to ${fmt(k.tonic)}. It comes from the harmonic minor scale.` }
  }
  if ((isMajorish(c) || isDominant7(c)) && !hasLabel(c, 'b3')) {
    const target = mod(pcOf(c.root) + 5, 12)
    const i = keyPcs(k).indexOf(target)
    if (i >= 0 && (k.mode === 'major' ? MAJOR_TRIADS : MINOR_TRIADS)[i] !== 'dim') {
      const t = diatonicTriad(k, i)
      return { ...base, role: 'secondary', why: `A secondary dominant: it is the V of ${chordName({ ...t, bass: null })} and pulls towards it.` }
    }
  }
  if (subset(pcs, new Set(keyPcs(parallel(k))))) return { ...base, role: 'borrowed', why: `Borrowed from ${keyName(parallel(k))}, the ${parallel(k).mode} key on the same note.` }
  return { ...base, role: 'outside', why: `Some of its notes are outside ${keyName(k)}.` }
}

export interface KeyGuess extends Key {
  /** 0–1: how well the chords fit and point to this key. */
  confidence: number
  /** Chords whose notes are all in the key. */
  inKey: number
  reasons: string[]
}

const isTonicChord = (c: ParsedChord, k: Key) => pcOf(c.root) === pcOf(k.tonic) && (k.mode === 'minor' ? hasLabel(c, 'b3') : !hasLabel(c, 'b3') && c.suffix !== 'dim')

function scoreKey(chords: ParsedChord[], k: Key): { score: number; inKey: number; reasons: string[] } {
  let score = 0
  let inKey = 0
  const reasons: string[] = []
  for (const c of chords) {
    const role = chordInfo(c, k).role
    if (role === 'in-key') {
      score += 2
      inKey++
    } else if (role === 'major-five') score += 1.75
    else if (role === 'secondary') score += 1
    else if (role === 'borrowed') score += 0.9
    else score += (chordPcs(c).filter((p) => keyPcs(k).includes(p)).length / chordPcs(c).length) * 0.6
  }
  reasons.push(`${inKey} of ${chords.length} chords use only notes of ${keyName(k)}.`)
  const tonicName = `${fmt(k.tonic)}${k.mode === 'minor' ? 'm' : ''}`
  if (isTonicChord(chords[0], k)) {
    score += 1.25
    reasons.push(`The song starts on ${tonicName}, the home chord of this key.`)
  }
  if (isTonicChord(chords[chords.length - 1], k)) {
    score += 1
    reasons.push(`It ends on ${tonicName}.`)
  }
  if (chords.some((c) => isTonicChord(c, k))) score += 0.75
  else reasons.push(`There is no ${tonicName} chord, so this key is less likely.`)
  const fifth = mod(pcOf(k.tonic) + 7, 12)
  const cadence = chords.some((c, i) => pcOf(c.root) === fifth && hasLabel(c, '3') && isTonicChord(chords[(i + 1) % chords.length], k))
  if (cadence) {
    score += 0.5
    reasons.push(`The V chord leads back to ${tonicName}, which points home.`)
  }
  return { score, inKey, reasons }
}

/** Every key ranked by how well it explains the chords (best first). */
export function guessKeys(chords: ParsedChord[]): KeyGuess[] {
  if (!chords.length) return []
  const max = 2 * chords.length + 3.5
  return ALL_KEYS.map((k) => {
    const s = scoreKey(chords, k)
    return { ...k, confidence: Math.min(1, s.score / max), inKey: s.inKey, reasons: s.reasons }
  }).sort((a, b) => b.confidence - a.confidence)
}

/** A blues-style progression: dominant 7th chords, including the home chord, on I, IV and V. */
export function isBlues(chords: ParsedChord[], k: Key): boolean {
  const doms = chords.filter(isDominant7)
  const roots = new Set([0, 5, 7].map((s) => mod(pcOf(k.tonic) + s, 12)))
  return doms.length >= 2 && doms.some((c) => pcOf(c.root) === pcOf(k.tonic)) && chords.every((c) => roots.has(pcOf(c.root)))
}

// ── Scales ────────────────────────────────────────────────────

export interface ScaleChoice {
  /** Scale root and id from theory/scales.ts ("arpeggio" = chord tones only). */
  root: string
  scaleId: string
  /** e.g. "A Harmonic Minor". */
  name: string
  /** The same notes named from the chord's root, e.g. "E Phrygian Dominant", when that helps. */
  aka: string | null
  pcs: number[]
  /** Notes spelled from the root. */
  notes: string[]
  /** Notes that differ from the key's scale ("G → G♯"). */
  changes: { from: string | null; to: string }[]
  /** Scale notes to pass through rather than hold over this chord (they clash with it). */
  careful: string[]
}

const SCALE_PREFERENCE = ['ionian', 'aeolian', 'mixolydian', 'dorian', 'harmonic-minor', 'melodic-minor', 'lydian', 'phrygian', 'phrygian-dom', 'lydian-dom', 'harmonic-major', 'locrian', 'altered']

const scaleNotes = (root: string, id: string) => {
  const s = scaleById(id)
  return scaleLabels(s.intervals, s.labels).map((l) => spell(root, l))
}

function makeChoice(root: string, scaleId: string, k: Key, chord: ChordInfo | null, aka: string | null = null): ScaleChoice {
  const notes = scaleNotes(root, scaleId)
  const pcs = notes.map(pcOf)
  return { root, scaleId, name: `${fmt(root)} ${scaleById(scaleId).name}`, aka, pcs, notes, changes: changesFrom(k, notes), careful: chord ? carefulNotes(notes, chord) : [] }
}

/** Any scale as a ScaleChoice; its changes are counted against `k` (by default the major key on its root). */
export const scaleChoice = (root: string, scaleId: string, k: Key = { tonic: root, mode: 'major' }): ScaleChoice => makeChoice(root, scaleId, k, null)

/** Notes of `notes` not in the key, each paired with the key note it replaces. */
function changesFrom(k: Key, notes: string[]): ScaleChoice['changes'] {
  const key = keyNotes(k)
  const pcs = new Set(notes.map(pcOf))
  const out = key.filter((n) => !pcs.has(pcOf(n)))
  const keyPcSet = new Set(key.map(pcOf))
  return notes
    .filter((n) => !keyPcSet.has(pcOf(n)))
    .map((to) => {
      const i = out.findIndex((o) => o[0] === to[0] || Math.abs(mod(pcOf(o) - pcOf(to) + 6, 12) - 6) === 1)
      const from = i >= 0 ? out.splice(i, 1)[0] : null
      return { from, to }
    })
}

/** Scale notes a half step above a chord tone, or a half step from its 3rd: fine in passing, ugly when held. */
function carefulNotes(notes: string[], chord: ChordInfo): string[] {
  const tones = new Set(chord.tones.map((t) => t.pc))
  const third = chord.tones.find((t) => t.label === '3' || t.label === 'b3')?.pc
  return notes.filter((n) => {
    const p = pcOf(n)
    if (tones.has(p)) return false
    return tones.has(mod(p - 1, 12)) || (third !== undefined && mod(p - third + 1, 12) === 0)
  })
}

/** The scale that fits a chord with the fewest changes from the key's own scale. */
export function scaleForChord(info: ChordInfo, k: Key): ScaleChoice {
  const home = k.mode === 'major' ? 'ionian' : 'aeolian'
  const chord = new Set(info.tones.map((t) => t.pc))
  const key = new Set(keyPcs(k))
  if ([...chord].every((p) => key.has(p))) return makeChoice(k.tonic, home, k, info)
  const relative = k.mode === 'major' ? relativeMinor(k.tonic) : relativeMajor(k.tonic)
  const roots: [string, number][] = [
    [k.tonic, 0],
    [relative, 0.5],
    [info.root, 1],
  ]
  let best: { root: string; id: string; score: number } | null = null
  for (const [root, penalty] of roots) {
    for (const [rank, id] of SCALE_PREFERENCE.entries()) {
      const pcs = new Set(scaleNotes(root, id).map(pcOf))
      if (![...chord].every((p) => pcs.has(p))) continue
      const overlap = [...pcs].filter((p) => key.has(p)).length
      const score = overlap * 100 - rank * 2 - penalty
      if (!best || score > best.score) best = { root, id, score }
    }
  }
  if (!best) return arpeggio(info, k)
  const chosen = best
  const set = new Set(scaleNotes(chosen.root, chosen.id).map(pcOf))
  const akaId = chosen.root === info.root ? undefined : SCALE_PREFERENCE.find((id) => sameSet(scaleNotes(info.root, id).map(pcOf), set))
  return makeChoice(chosen.root, chosen.id, k, info, akaId ? `${fmt(info.root)} ${scaleById(akaId).name}` : null)
}

const sameSet = (a: number[], b: Set<number>) => a.length === b.size && a.every((p) => b.has(p))

/** Just the chord tones, for chords no common scale fits. */
function arpeggio(info: ChordInfo, k: Key): ScaleChoice {
  const notes = info.tones.map((t) => t.note)
  return { root: info.root, scaleId: 'arpeggio', name: `${info.name} arpeggio (chord tones)`, aka: null, pcs: notes.map(pcOf), notes, changes: changesFrom(k, notes), careful: [] }
}

/** The pentatonic that matches the chord itself: major for major chords, minor for minor ones. */
export function pentatonicForChord(info: ChordInfo, k: Key): ScaleChoice {
  if (isMinorish(info.chord)) return makeChoice(info.root, 'minor-pent', k, info)
  if (hasLabel(info.chord, '3') && !hasLabel(info.chord, 'b5', '#5')) return makeChoice(info.root, 'major-pent', k, info)
  return arpeggio(info, k)
}

// ── Approaches: what to play, from simplest to most precise ───

export type ApproachId = 'pentatonic' | 'key-scale' | 'targets' | 'follow' | 'chord-pent'

export interface Approach {
  id: ApproachId
  level: string
  title: string
  /** One scale for the whole song? */
  single: boolean
  summary: string
  /** One scale per chord, in song order. */
  choices: ScaleChoice[]
}

export interface Analysis {
  key: Key
  blues: boolean
  chords: ChordInfo[]
  approaches: Approach[]
}

export function analyse(chords: ParsedChord[], k: Key): Analysis {
  const infos = chords.map((c) => chordInfo(c, k))
  const blues = isBlues(chords, k)
  const all = (f: (c: ChordInfo) => ScaleChoice) => infos.map(f)
  const relMinor = k.mode === 'major' ? relativeMinor(k.tonic) : k.tonic
  const homeScale = k.mode === 'major' ? 'ionian' : 'aeolian'
  const pent = blues ? 'minor-pent' : k.mode === 'major' ? 'major-pent' : 'minor-pent'
  const pentAka = !blues && k.mode === 'major' ? `${fmt(relMinor)} Minor Pentatonic` : blues ? `add the ♭5 for the ${fmt(k.tonic)} blues scale` : null
  const outside = infos.filter((c) => c.role !== 'in-key')

  const approaches: Approach[] = [
    {
      id: 'pentatonic',
      level: 'Beginner',
      title: blues ? `${fmt(k.tonic)} minor pentatonic over everything` : `One pentatonic for the whole song`,
      single: true,
      summary: blues
        ? `In a blues, the minor pentatonic of the home key works over every chord. Its "wrong" minor 3rd against the major chords is the blues sound itself.`
        : `Five notes of ${keyName(k)} that sound good over all its chords. The safest place to start: almost nothing clashes.`,
      choices: all((c) => ({ ...makeChoice(k.tonic, pent, k, c), aka: pentAka })),
    },
    {
      id: 'key-scale',
      level: 'Next step',
      title: blues ? `${fmt(k.tonic)} major pentatonic for a sweeter sound` : `The full ${keyName(k)} scale`,
      single: true,
      summary: blues
        ? `Switch between the minor pentatonic (bluesy, tough) and the major pentatonic (sweet, country) of ${fmt(k.tonic)}. Mixing the two is the classic blues-rock sound.`
        : `All seven notes of the key: the pentatonic plus two more, for more melodic lines.${outside.length ? ` ${outside.length === 1 ? 'One chord is' : `${outside.length} chords are`} outside the key: see "Follow the chords".` : ''}`,
      choices: all((c) => makeChoice(k.tonic, blues ? 'major-pent' : homeScale, k, c)),
    },
    {
      id: 'targets',
      level: 'Make it fit',
      title: 'Aim for the chord tones',
      single: false,
      summary: `Keep the key's scale, but when each chord starts, land on one of its own notes (root, 3rd or 5th). This is what makes a solo follow the song instead of just fitting it.`,
      choices: infos.map((c) => (blues ? makeChoice(k.tonic, 'minor-pent', k, c) : scaleForChord(c, k))),
    },
    {
      id: 'follow',
      level: 'Follow the chords',
      title: outside.length || blues ? 'Change scale when the chords leave the key' : 'One scale, every chord explained',
      single: false,
      summary:
        outside.length || blues
          ? `Play the key's scale, but change the note${outside.length > 1 ? 's' : ''} the outside chords need while they sound. Each change is shown below.`
          : `Every chord is in the key, so the key's scale fits all of them. Each chord gives the scale a different colour (a different "mode").`,
      // in a blues every chord is a dominant 7th: the classic choice is the Mixolydian of each chord
      choices: infos.map((c) => (blues && isDominant7(c.chord) ? makeChoice(c.root, 'mixolydian', { tonic: k.tonic, mode: 'major' }, c) : scaleForChord(c, k))),
    },
    {
      id: 'chord-pent',
      level: 'Rock & blues trick',
      title: 'A pentatonic for each chord',
      single: false,
      summary: 'Play the major pentatonic of each major chord and the minor pentatonic of each minor chord, moving the shape with the chord. Very common in rock, blues and country.',
      choices: infos.map((c) => pentatonicForChord(c, k)),
    },
  ]
  return { key: k, blues, chords: infos, approaches }
}

/** Consecutive chords that use the same scale, grouped: the "which scale, in which order" list. */
export function scaleOrder(a: Approach): { from: number; to: number; choice: ScaleChoice }[] {
  const out: { from: number; to: number; choice: ScaleChoice }[] = []
  a.choices.forEach((choice, i) => {
    const last = out[out.length - 1]
    if (last && last.choice.name === choice.name) last.to = i
    else out.push({ from: i, to: i, choice })
  })
  return out
}

/** Degree labels of a scale choice's notes, counted from its root ("1", "b3"…), in the order of `notes`. */
export function choiceLabels(c: ScaleChoice): string[] {
  if (c.scaleId === 'arpeggio') return c.notes.map((n) => defaultLabel(mod(pcOf(n) - pcOf(c.root), 12)))
  const s = scaleById(c.scaleId)
  return scaleLabels(s.intervals, s.labels)
}

/** A note spelled the way the other pages' URLs expect (C, C#, D, Eb…). */
export const urlRoot = (note: string) => ROOTS[pcOf(note)]

// ── Fretboard positions ───────────────────────────────────────

export interface BoxPosition {
  /** 1–5: box 1 starts on the minor-pentatonic root on the low E string. */
  box: number
  lo: number
  hi: number
}

/** The five pentatonic boxes of a key: the "positions" that cover the whole neck, in order up the neck. */
export function boxPositions(k: Key, maxFret: number): BoxPosition[] {
  const minorRoot = k.mode === 'minor' ? k.tonic : relativeMinor(k.tonic)
  const s = scaleById('minor-pent')
  const pcs = s.intervals.map((i) => mod(pcOf(minorRoot) + i, 12))
  return [0, 1, 2, 3, 4]
    .map((i) => ({ box: i + 1, ...patternSpan(buildPattern('box', i, STANDARD_TUNING, pcs, maxFret)) }))
    .sort((a, b) => a.lo - b.lo)
}

// ── Hand-off to the backing player and the progression builder ─

/** The chord as the backing-track player expects it. */
export function playable(info: ChordInfo, beats: number): ChordInKey {
  const tones = info.tones
  return { degree: info.degree, roman: info.roman, root: info.root, name: info.name, beats, tones, targets: tones, scale: { id: 'ionian', root: info.root } }
}

/** Progression-builder URL parameters (`c=`) for these chords, or null when a chord cannot be written there. */
export function toProgression(a: Analysis, beats: number): string | null {
  const chords: ProgChord[] = []
  for (const c of a.chords) {
    if (!/^[b#]?[1-7]$/.test(c.degree)) return null
    const type = c.chord.suffix === '5' ? 'major' : c.chord.suffix
    if (!chordTypeBySuffix(type)) return null
    chords.push({ degree: c.degree, type, beats })
  }
  return encodeChords(chords)
}
