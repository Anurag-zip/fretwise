// Backing tracks and what to play over them: common progressions in any key, the
// scales that fit them (safe, main, colour), the target notes of every chord, and a
// generated example solo that lands on those targets. Pure functions, no React.

import { chordTypeBySuffix } from './chords'
import { fmt, fmtDegree, mod, parseDegree, pcOf, scaleLabels, spell } from './notes'
import { scaleById } from './scales'
import { scaleShape, STANDARD_TUNING, type ExNote } from './exercises'

export interface BackingChord {
  /** Root as a degree of the key: '1', 'b7', '4'… */
  degree: string
  /** Chord type (a suffix from CHORD_TYPES). */
  type: string
  beats: number
  /** The chord-scale: the mode that fits this chord in this progression. */
  scale: string
}

export type ScaleRole = 'safe' | 'main' | 'colour'

export interface ScaleOption {
  scale: string
  /** Degree of the key the scale starts on ('6' = the relative minor of a major key). */
  from: string
  role: ScaleRole
  why: string
}

export interface Backing {
  id: string
  name: string
  style: string
  blurb: string
  bpm: number
  chords: BackingChord[]
  options: ScaleOption[]
  tips: string[]
}

export const ROLE_INFO: Record<ScaleRole, { label: string; help: string }> = {
  safe: { label: 'Safe', help: 'No note can clash. Start here.' },
  main: { label: 'Main', help: 'The full sound of the progression.' },
  colour: { label: 'Colour', help: 'Spice: use it on purpose, for a moment.' },
}

const C = (degree: string, type: string, beats: number, scale: string): BackingChord => ({ degree, type, beats, scale })
const O = (scale: string, from: string, role: ScaleRole, why: string): ScaleOption => ({ scale, from, role, why })

export const BACKINGS: Backing[] = [
  {
    id: 'pop-major',
    name: 'Pop / rock in a major key: I–V–vi–IV',
    style: 'Pop, rock, ballads',
    blurb: 'The most used progression in pop music. Everything is in one major key, so one scale covers every chord.',
    bpm: 80,
    chords: [C('1', 'major', 4, 'ionian'), C('5', 'major', 4, 'mixolydian'), C('6', 'minor', 4, 'aeolian'), C('4', 'major', 4, 'lydian')],
    options: [
      O('major-pent', '1', 'safe', 'Five notes, none of which can clash with any of the four chords. The 4th and 7th, the two notes that can, are left out.'),
      O('minor-pent', '6', 'safe', 'The relative minor pentatonic: exactly the same five notes as the major pentatonic, so the minor-pentatonic boxes you already know work here. Make the major root your home note, not the minor one.'),
      O('ionian', '1', 'main', 'All seven notes of the key. The 4th sounds great over the IV chord and the 7th over the V chord; just do not hold either over the I chord.'),
      O('major-blues', '1', 'colour', 'Major pentatonic plus the ♭3. Slide or hammer from the ♭3 into the 3rd for a bluesy, country flavour.'),
    ],
    tips: [
      'Land on a chord tone on beat 1 of each bar; the targets are listed under each chord.',
      'This progression is all about melody: play something you could sing.',
      'Start low and sparse, finish higher and busier: give the solo a shape.',
    ],
  },
  {
    id: 'rock-major',
    name: 'Rock ’n’ roll / country: I–IV–I–V',
    style: 'Rock ’n’ roll, country, pop-rock',
    blurb: 'The three main chords of a major key. Brighter and more driving than the pop progression.',
    bpm: 110,
    chords: [C('1', 'major', 4, 'ionian'), C('4', 'major', 4, 'lydian'), C('1', 'major', 4, 'ionian'), C('5', 'major', 4, 'mixolydian')],
    options: [
      O('major-pent', '1', 'safe', 'Sweet and clean over every chord. The sound of country and southern rock.'),
      O('major-blues', '1', 'main', 'Major pentatonic plus the ♭3 “blue note”: the country and rock ’n’ roll lead sound. Bend or slide the ♭3 into the 3rd.'),
      O('minor-pent', '1', 'colour', 'The rock trick: minor pentatonic over major chords. Its ♭3 against the chord’s major 3rd is a deliberate clash: bend it slightly sharp, or resolve it to the 3rd.'),
      O('mixolydian', '1', 'colour', 'The major scale with a ♭7: a bluesier major sound that also fits a dominant 7th on the I chord.'),
    ],
    tips: [
      'Mix major and minor pentatonic in the same solo: major for sweet, minor for attitude.',
      'Double stops (two notes at once) sound great in this style.',
      'Over the V chord, aim for its 3rd: it is the 7th of the key and pulls strongly back to the root.',
    ],
  },
  {
    id: 'blues-12',
    name: '12-bar blues (dominant 7ths)',
    style: 'Blues, rock, jazz-blues',
    blurb: 'I7 for four bars, IV7 for two, I7 for two, then V7–IV7–I7–V7. Every chord is a dominant 7th, so no single major or minor scale fits it exactly, and that is where the blues sound comes from.',
    bpm: 90,
    chords: [
      C('1', '7', 16, 'mixolydian'), C('4', '7', 8, 'mixolydian'), C('1', '7', 8, 'mixolydian'),
      C('5', '7', 4, 'mixolydian'), C('4', '7', 4, 'mixolydian'), C('1', '7', 4, 'mixolydian'), C('5', '7', 4, 'mixolydian'),
    ],
    options: [
      O('minor-pent', '1', 'safe', 'The backbone of blues guitar. Its ♭3 rubs against the chords’ major 3rd: that rub is the blues. Bend the ♭3 a little sharp.'),
      O('blues', '1', 'main', 'Minor pentatonic plus the ♭5 blue note. Use the ♭5 as a passing note between the 4th and 5th.'),
      O('major-pent', '1', 'colour', 'The sweet B.B. King sound. Great over the I7 chord; over the IV7 its 3rd clashes with the chord’s ♭7, so switch back to minor pentatonic there.'),
      O('mixolydian', '1', 'colour', 'Follow the changes: Mixolydian of each chord (the chord-scale shown under every chord) spells out each dominant 7th exactly. The jazz-blues approach.'),
    ],
    tips: [
      'Mix them: major pentatonic over the I7, minor pentatonic over the IV7 and V7.',
      'Each chord’s 3rd is a different note. Hitting it as the chord changes makes you sound like you know where you are.',
      'The last two bars (the turnaround) are the perfect place for a stock lick that walks back to the top.',
    ],
  },
  {
    id: 'minor-blues',
    name: 'Minor blues: i–iv–i–♭VI7–V7–i',
    style: 'Blues, jazz, soul',
    blurb: 'A 12-bar blues with minor chords on i and iv, and a ♭VI7–V7 turnaround that adds drama.',
    bpm: 75,
    chords: [
      C('1', 'm7', 16, 'aeolian'), C('4', 'm7', 8, 'dorian'), C('1', 'm7', 8, 'aeolian'),
      C('b6', '7', 4, 'lydian-dom'), C('5', '7', 4, 'phrygian-dom'), C('1', 'm7', 8, 'aeolian'),
    ],
    options: [
      O('minor-pent', '1', 'safe', 'Fits the minor chords perfectly. Over the V7 its ♭7 (the key’s ♭7) clashes with the chord’s 3rd, so keep it short there.'),
      O('blues', '1', 'main', 'The minor pentatonic plus the ♭5. In a minor blues it sounds dark and soulful (B.B. King’s “The Thrill Is Gone”).'),
      O('harmonic-minor', '1', 'colour', 'Natural minor with a raised 7th. Use it over the V7 chord: the raised 7th is the chord’s 3rd and leads you home.'),
      O('dorian', '1', 'colour', 'Minor with a major 6th: a lighter, jazzier minor that fits the i and iv chords.'),
    ],
    tips: [
      'Over the V7, aim for its 3rd (the raised 7th of the key) and resolve it up a half step to the root.',
      'Slow down: minor blues is about long, singing notes and wide vibrato.',
    ],
  },
  {
    id: 'minor-rock',
    name: 'Minor-key rock / ballad: i–♭VI–♭III–♭VII',
    style: 'Rock, metal, pop, film',
    blurb: 'All four chords come from one natural-minor key. Dramatic and heroic.',
    bpm: 85,
    chords: [C('1', 'minor', 4, 'aeolian'), C('b6', 'major', 4, 'lydian'), C('b3', 'major', 4, 'ionian'), C('b7', 'major', 4, 'mixolydian')],
    options: [
      O('minor-pent', '1', 'safe', 'The rock-solo default. No note clashes with any of the four chords.'),
      O('major-pent', 'b3', 'safe', 'The relative major pentatonic: the same five notes, heard from the major side. Useful when you want to sound brighter over the ♭III chord.'),
      O('aeolian', '1', 'main', 'Natural minor, all seven notes. The ♭6 is its dark colour: lean on it over the ♭VI chord.'),
      O('blues', '1', 'colour', 'Minor pentatonic plus the ♭5 for grit.'),
    ],
    tips: [
      'Over the ♭VI chord, land on the key’s root: it is that chord’s 3rd, a beautiful, bittersweet sound.',
      'Bends that rise into chord tones on the ♭III and ♭VII chords sound heroic.',
    ],
  },
  {
    id: 'minor-v7',
    name: 'Minor key with a major V: i–iv–V7–i',
    style: 'Classical, neoclassical metal, flamenco, gypsy jazz',
    blurb: 'The V chord borrows a raised 7th from harmonic minor, turning it into a dominant 7th that pulls hard back to i.',
    bpm: 80,
    chords: [C('1', 'minor', 4, 'aeolian'), C('4', 'minor', 4, 'dorian'), C('5', '7', 4, 'phrygian-dom'), C('1', 'minor', 4, 'aeolian')],
    options: [
      O('minor-pent', '1', 'safe', 'Safe over i and iv. Over the V7 avoid its ♭7 (the key’s ♭7): it clashes with the chord’s major 3rd.'),
      O('aeolian', '1', 'main', 'Natural minor for the i and iv chords.'),
      O('harmonic-minor', '1', 'main', 'Natural minor with the 7th raised: it contains the V7 chord, so it fits all three chords. The augmented 2nd between ♭6 and 7 is its classical, exotic sound.'),
      O('phrygian-dom', '5', 'colour', 'The same notes as harmonic minor, thought of from the V chord. Play it over the V7 only, then resolve.'),
    ],
    tips: [
      'Switch scales with the chords: natural minor over i and iv, harmonic minor over V7.',
      'The raised 7th resolving up to the root is the strongest move in this progression.',
    ],
  },
  {
    id: 'dorian-vamp',
    name: 'Dorian vamp: i7–IV7',
    style: 'Funk, Latin rock, jazz, soul',
    blurb: 'A minor chord and a major (or dominant) chord a 4th above: the two chords of Dorian (Santana, “Oye Como Va”, much funk).',
    bpm: 95,
    chords: [C('1', 'm7', 8, 'dorian'), C('4', '7', 8, 'mixolydian')],
    options: [
      O('minor-pent', '1', 'safe', 'Five notes that fit both chords.'),
      O('dorian', '1', 'main', 'Minor with a major 6th. That 6th is the 3rd of the IV7 chord, which is why the whole vamp sounds Dorian.'),
      O('minor-hex', '1', 'colour', 'Minor pentatonic plus the 9th: smooth and modern, no ♭6 or 6 to worry about.'),
    ],
    tips: ['Hit the major 6th of the key when the IV7 chord comes in: it is that chord’s 3rd.', 'Leave space; funk solos are rhythmic, not busy.'],
  },
  {
    id: 'mixo-vamp',
    name: 'Mixolydian rock: I–♭VII–IV–I',
    style: 'Classic rock, Britpop, jam bands',
    blurb: 'A major key with a ♭VII chord borrowed from Mixolydian: the sound of classic rock.',
    bpm: 100,
    chords: [C('1', 'major', 4, 'mixolydian'), C('b7', 'major', 4, 'lydian'), C('4', 'major', 4, 'ionian'), C('1', 'major', 4, 'mixolydian')],
    options: [
      O('major-pent', '1', 'safe', 'Clean and melodic over all three chords.'),
      O('mixolydian', '1', 'main', 'The major scale with a ♭7. The ♭7 is the root of the ♭VII chord, so it fits perfectly.'),
      O('minor-pent', '1', 'colour', 'Rock attitude: the ♭3 and ♭7 against major chords.'),
      O('dominant-pent', '1', 'colour', '1 2 3 5 ♭7: a bluesy major sound with the Mixolydian ♭7.'),
    ],
    tips: ['Lean on the ♭7 of the key when the ♭VII chord plays: it is that chord’s root.'],
  },
  {
    id: 'lydian-vamp',
    name: 'Lydian float: Imaj7–II',
    style: 'Film, fusion, instrumental rock',
    blurb: 'A major 7th chord moving to a major chord a whole step up. The II chord contains the ♯4, the note that makes Lydian.',
    bpm: 70,
    chords: [C('1', 'maj7', 8, 'lydian'), C('2', 'major', 8, 'mixolydian')],
    options: [
      O('major-pent', '1', 'safe', 'Leaves out the 4th, so it never fights the ♯4 in the II chord.'),
      O('lydian', '1', 'main', 'The major scale with a ♯4: dreamy and floating. Make the ♯4 heard.'),
      O('major-pent', '2', 'colour', 'Superimposition: the major pentatonic a whole step up gives the 9th, 3rd, ♯11, 13th and 7th of the I chord: pure Lydian colour with familiar shapes.'),
    ],
    tips: ['Hold the ♯4 over the Imaj7 chord and let it ring: it is the whole point.'],
  },
  {
    id: 'phrygian-metal',
    name: 'Metal / Spanish: i–♭II',
    style: 'Metal, flamenco, film',
    blurb: 'A minor chord and a major chord a half step above it. The ♭2 gives the dark, Spanish menace.',
    bpm: 120,
    chords: [C('1', 'minor', 8, 'phrygian'), C('b2', 'major', 8, 'lydian')],
    options: [
      O('minor-pent', '1', 'safe', 'No 2nd at all, so nothing clashes with the ♭II chord.'),
      O('phrygian', '1', 'main', 'Natural minor with a ♭2. The ♭2 is the root of the ♭II chord.'),
      O('phrygian-dom', '1', 'colour', 'Phrygian with a major 3rd: the flamenco and Middle-Eastern sound. Over a minor i chord it is a deliberate clash; best over a major I.'),
    ],
    tips: ['Use the half step between 1 and ♭2 for menace: trill it, bend it, palm-mute it.'],
  },
  {
    id: 'jazz-251',
    name: 'Jazz ii–V–I',
    style: 'Jazz, bossa nova, soul',
    blurb: 'The minor ii7, the dominant V7 and the major Imaj7: the cadence at the heart of jazz harmony.',
    bpm: 120,
    chords: [C('2', 'm7', 4, 'dorian'), C('5', '7', 4, 'mixolydian'), C('1', 'maj7', 8, 'ionian')],
    options: [
      O('major-pent', '1', 'safe', 'Simple and melodic; fits all three chords.'),
      O('ionian', '1', 'main', 'One scale covers all three chords. The trick is the target notes: the 3rd and 7th of each chord (the guide tones) move by a half step from chord to chord.'),
      O('bebop-dominant', '5', 'colour', 'Over the V7: Mixolydian plus a passing major 7th, so the chord tones land on the beats in running eighths.'),
      O('altered', '5', 'colour', 'Over the V7: every tension (♭9, ♯9, ♯11, ♭13). Maximum pull back to the I chord.'),
    ],
    tips: ['The 7th of the ii chord falls a half step to the 3rd of the V chord; the V chord’s 7th falls a half step to the 3rd of the I chord. Play those guide tones and the changes are audible in your line.'],
  },
  {
    id: 'funk-vamp',
    name: 'Funk vamp: one dominant 9 chord',
    style: 'Funk, soul, R&B',
    blurb: 'One chord for as long as the groove lasts. All the interest is in rhythm and in which notes you lean on.',
    bpm: 100,
    chords: [C('1', '9', 16, 'mixolydian')],
    options: [
      O('minor-pent', '1', 'safe', 'The funky ♭3 against the chord’s major 3rd. Keep notes short.'),
      O('mixolydian', '1', 'main', 'Exactly the notes of the dominant 9 chord plus the 4th and 6th.'),
      O('dominant-pent', '1', 'colour', '1 2 3 5 ♭7: the dominant 9 chord as a scale.'),
      O('dorian', '1', 'colour', 'Dorian’s ♭3 and 6 over a dominant chord: a cool, jazzy funk colour.'),
    ],
    tips: ['Think like a drummer: short notes, dead notes, sixteenth-note rhythms. Fewer notes, more groove.'],
  },
  {
    id: 'andalusian',
    name: 'Andalusian cadence: i–♭VII–♭VI–V',
    style: 'Flamenco, rock, surf, film',
    blurb: 'A minor key walking down to a major V chord (“Hit the Road Jack”, “Walk Don’t Run”, flamenco).',
    bpm: 90,
    chords: [C('1', 'minor', 4, 'aeolian'), C('b7', 'major', 4, 'mixolydian'), C('b6', 'major', 4, 'lydian'), C('5', 'major', 4, 'phrygian-dom')],
    options: [
      O('minor-pent', '1', 'safe', 'Fine over the first three chords. Over the major V chord avoid the key’s ♭7: it clashes with the chord’s 3rd.'),
      O('aeolian', '1', 'main', 'Natural minor over the first three chords.'),
      O('harmonic-minor', '1', 'colour', 'Use it over the V chord: its raised 7th is the V chord’s 3rd, and it gives the Spanish sound.'),
    ],
    tips: ['Switch to harmonic minor (Phrygian dominant of the V) for the last chord, then resolve to the root.'],
  },
]

export const backingById = (id: string) => BACKINGS.find((b) => b.id === id) ?? BACKINGS[0]

// ── Chords of a backing in a key ──────────────────────────────

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

export function romanNumeral(degree: string, type: string): string {
  const { acc, num } = parseDegree(degree)
  const minor = (/^m(?!aj)/.test(type) || type.startsWith('dim')) && type !== 'maj7'
  let r = ROMAN[(num - 1) % 7]
  if (minor) r = r.toLowerCase()
  const suffix = type === '7' || type === 'm7' ? '7' : type === '9' ? '9' : type === 'maj7' ? 'maj7' : type === 'm7b5' ? 'ø7' : type.startsWith('dim') ? '°' : ''
  return (acc < 0 ? '♭' : acc > 0 ? '♯' : '') + r + suffix
}

/** Name a chord tone from its degree in the chord ('b3' → "the ♭3rd"). */
function toneName(label: string): string {
  const { num } = parseDegree(label)
  const acc = label.replace(/\d+$/, '')
  const ord = num === 1 ? 'root' : num === 2 ? '2nd' : num === 3 ? '3rd' : `${num}th`
  return num === 1 ? 'the root' : `the ${fmtDegree(acc)}${ord}`
}

export interface ChordInKey {
  degree: string
  roman: string
  root: string
  /** Display name, e.g. "Em" or "D7". */
  name: string
  beats: number
  tones: { note: string; label: string; pc: number }[]
  /** Best notes to land on, strongest first (3rd, 7th, root, 5th). */
  targets: { note: string; label: string; pc: number }[]
  /** The chord-scale for this chord, in its key. */
  scale: { id: string; root: string }
}

export function chordsInKey(b: Backing, key: string): ChordInKey[] {
  return b.chords.map((c) => {
    const root = spell(key, c.degree)
    const type = chordTypeBySuffix(c.type)
    if (!type) throw new Error(`Unknown chord type ${c.type}`)
    const tones = type.formula.map((label) => {
      const note = spell(root, label)
      return { note, label, pc: pcOf(note) }
    })
    const rank = (l: string) => (/3$/.test(l) ? 0 : /7$/.test(l) ? 1 : l === '1' ? 2 : /5$/.test(l) ? 3 : 4)
    return {
      degree: c.degree,
      roman: romanNumeral(c.degree, c.type),
      root,
      name: fmt(root) + type.symbol,
      beats: c.beats,
      tones,
      targets: [...tones].sort((a, b) => rank(a.label) - rank(b.label)),
      scale: { id: c.scale, root },
    }
  })
}

/** Notes of a scale option in a key, spelled. */
export function optionNotes(opt: ScaleOption, key: string): { root: string; notes: string[]; pcs: number[] } {
  const root = spell(key, opt.from)
  const s = scaleById(opt.scale)
  const notes = scaleLabels(s.intervals, s.labels).map((l) => spell(root, l))
  return { root, notes, pcs: s.intervals.map((iv) => mod(pcOf(root) + iv, 12)) }
}

/**
 * Scale notes that sit a half step above a chord tone without being one themselves:
 * the classic “avoid notes”. Fine to pass through, ugly to hold.
 */
export function avoidNotes(scalePcs: number[], chord: ChordInKey): number[] {
  const tones = new Set(chord.tones.map((t) => t.pc))
  return scalePcs.filter((p) => !tones.has(p) && tones.has(mod(p - 1, 12)))
}

// ── Backing-track audio ───────────────────────────────────────

/** A close voicing for the backing: a bass note (E2–D♯3) and the chord tones above it. */
export function voicing(chord: ChordInKey): { bass: number; chord: number[] } {
  const bass = 40 + mod(pcOf(chord.root) - 4, 12)
  const upper = chord.tones
    .filter((t) => !/^(9|11|13)$/.test(t.label) || chord.tones.length <= 4)
    .map((t) => 52 + mod(t.pc - 52, 12))
    .sort((a, b) => a - b)
  return { bass, chord: [...new Set(upper)] }
}

// ── Example solo ──────────────────────────────────────────────

export interface SoloBar {
  chord: string
  /** The note the bar lands on, and why. */
  target: string
  why: string
}

export interface Solo {
  slots: (ExNote | null)[]
  /** Eighth notes. */
  perBeat: 2
  bars: SoloBar[]
  frets: [number, number]
}

/** Small seeded random generator (mulberry32), so “example #n” is always the same solo. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// one bar of eighth notes: positive = a note lasting n eighths, negative = a rest
const OPENING = [[2, 2, 2, 2], [-2, 1, 1, 2, 2], [-1, 1, 1, 1, 4], [3, 1, 2, 2], [1, 1, 2, 4]]
const MIDDLE = [[1, 1, 1, 1, 2, 2], [2, 1, 1, 4], [1, 1, 2, 1, 1, 2], [3, 1, 1, 1, 2], [2, 2, 1, 1, 2]]
const ENDING = [[2, 2, 4], [1, 1, 2, 4], [-2, 2, 4], [2, 1, 1, 4]]
const CONTOURS = [[1, 1, -1], [-1, -1, 1], [2, -1, -1], [-2, 1, 1], [1, 2, -1], [-1, -2, 1]]

/**
 * An example solo over a backing in one scale position. It is built like a real solo:
 * 4-bar phrases (statement, repeat with a twist, development, resolution), each bar
 * landing on a chord tone of its chord, with bends, slides and vibrato on the long notes.
 */
export function exampleSolo(b: Backing, key: string, opt: ScaleOption, box: number, seed: number, tuning = STANDARD_TUNING): Solo {
  const { root, pcs } = optionNotes(opt, key)
  const scalePcs = new Set(pcs)
  const shape = scaleShape(tuning, opt.scale, root, box, 'box').sort((x, y) => x.midi - y.midi)
  const chords = chordsInKey(b, key)
  const barChords = chords.flatMap((c) => Array.from({ length: Math.max(1, Math.round(c.beats / 4)) }, () => c))
  const rand = rng(seed * 7919 + box * 31 + 1)
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)]

  const slots: (ExNote | null)[] = []
  const bars: SoloBar[] = []
  let cur = Math.floor(shape.length / 2)
  let motif: { rhythm: number[]; contour: number[] } | null = null

  const nearestTone = (from: number, chord: ChordInKey, strongest: boolean) => {
    let best = from
    let bestScore = Infinity
    const order = strongest ? chord.targets : chord.tones
    shape.forEach((n, i) => {
      const k = order.findIndex((t) => t.pc === mod(n.midi, 12))
      if (k < 0) return
      const score = Math.abs(i - from) + k * (strongest ? 1.2 : 0.3)
      if (score < bestScore) {
        bestScore = score
        best = i
      }
    })
    return best
  }

  barChords.forEach((chord, barNo) => {
    const phrasePos = barNo % 4
    const last = barNo === barChords.length - 1
    let rhythm: number[]
    let contour: number[]
    if (phrasePos === 0 || !motif) {
      rhythm = pick(OPENING)
      contour = pick(CONTOURS)
      motif = { rhythm, contour }
    } else if (phrasePos === 1) {
      // repeat the motif's rhythm with the contour turned upside down: recognisable but new
      rhythm = motif.rhythm
      contour = motif.contour.map((s) => -s)
    } else if (phrasePos === 2 && !last) {
      rhythm = pick(MIDDLE)
      contour = pick(CONTOURS)
    } else {
      rhythm = pick(ENDING)
      contour = pick(CONTOURS)
    }
    const notes = rhythm.filter((d) => d > 0).length
    let k = 0
    for (const d of rhythm) {
      if (d < 0) {
        slots.push(...Array<null>(-d).fill(null))
        continue
      }
      const first = k === 0
      const final = k === notes - 1
      if (first) cur = nearestTone(cur, chord, false)
      else if (final) cur = nearestTone(cur + contour[k % contour.length], chord, true)
      else cur = Math.min(shape.length - 1, Math.max(0, cur + contour[(k - 1) % contour.length]))
      const n = shape[cur]
      let note: ExNote = { ...n }
      if (final && d >= 3) {
        note.vibrato = true
        // bend into the target from the scale note a whole step below, on the same string
        const below = n.fret - 2
        if ((phrasePos === 1 || phrasePos === 3) && n.string >= 2 && below >= 1 && scalePcs.has(mod(n.midi - 2, 12))) {
          note = { ...note, fret: below, tech: 'b', bend: 2, finger: 3 }
        }
      } else if (first && d >= 2 && phrasePos === 2 && n.fret >= 2) {
        note.tech = '/'
      }
      slots.push(note, ...Array<null>(d - 1).fill(null))
      if (final) {
        const t = chord.tones.find((x) => x.pc === mod(n.midi, 12))
        bars.push({
          chord: chord.name,
          target: t ? fmt(t.note) : fmt(spell(root, '1')),
          why: t ? `${toneName(t.label)} of ${chord.name}${t.label === chord.targets[0].label ? ', the note that defines the chord' : ''}` : 'a scale note',
        })
      }
      k++
    }
  })
  const frets = shape.map((n) => n.fret).filter((f) => f > 0)
  return { slots, perBeat: 2, bars, frets: [Math.min(...frets), Math.max(...frets)] }
}
