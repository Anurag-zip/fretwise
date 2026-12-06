// Practice-exercise generator: warm-ups, finger strength, legato, scales,
// speed / shred drills and fingerpicking, for five skill levels.
//
// Each exercise comes from a template plus a handful of choices (fret
// position, scale, key, finger order, picking pattern…). Every combination
// is numbered 1…N, so "exercise #N" is always the same exercise and every
// variation can be reached by number. Pure functions, no React.

import { fmt, mod, pcOf, preferredName, ROOTS, scaleLabels, spell } from './notes'
import { SCALES, scaleById } from './scales'
import { buildPattern, fingeringAdvice, type FretNote, type PatternKind } from './patterns'
import { tuningById, tuningMidis } from './tunings'

// ── Public types ──────────────────────────────────────────────

export type Level = 'beginner' | 'intermediate' | 'advanced' | 'super' | 'expert'

export const LEVELS: { id: Level; label: string; blurb: string }[] = [
  { id: 'beginner', label: 'Beginner', blurb: 'First months of playing. Slow tempos, one finger per fret, eighth notes, easy keys.' },
  { id: 'intermediate', label: 'Intermediate', blurb: 'You know a few chords and a scale shape. Adds triplets, finger permutations, sequences and Travis picking.' },
  { id: 'advanced', label: 'Advanced', blurb: 'Solid basics. Sixteenth notes, stretches, legato runs, string skipping and sweeps on three strings.' },
  { id: 'super', label: 'Super advanced', blurb: 'Fast alternate picking, sextuplets, sweeps across 4–5 strings, exotic scales in every key.' },
  { id: 'expert', label: 'Expert', blurb: 'Shred tempos, 7-fret stretches low on the neck, every scale in the library, 16th-note fingerstyle.' },
]

export const levelRank = (l: Level) => LEVELS.findIndex((x) => x.id === l)

export type CategoryId = 'warmup' | 'strength' | 'legato' | 'scales' | 'speed' | 'fingerpicking'

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'warmup', label: 'Finger warm-up', blurb: 'Chromatic runs, finger permutations and spider walks. Five minutes of these before anything else.' },
  { id: 'strength', label: 'Strength & independence', blurb: 'Anchored fingers, diagonal walks and stretches that make weak fingers (ring, pinky) as strong as the rest.' },
  { id: 'legato', label: 'Legato', blurb: 'Hammer-ons, pull-offs and trills: fretting-hand power and smooth, flowing lines.' },
  { id: 'scales', label: 'Scale practice', blurb: 'Scale shapes and sequences (groups of 3, 4, thirds) in real keys, with the theory behind each scale.' },
  { id: 'speed', label: 'Speed & shredding', blurb: 'Alternate picking, 3-notes-per-string runs, six-note loops, pedal points, string skipping and sweep arpeggios.' },
  { id: 'fingerpicking', label: 'Fingerpicking', blurb: 'p-i-m-a arpeggios, Travis picking and rolls over real chord progressions.' },
]

export type Subdivision = 1 | 2 | 3 | 4 | 6

export const SUBDIVISION_NAMES: Record<Subdivision, string> = {
  1: 'Quarter notes',
  2: 'Eighth notes',
  3: 'Eighth-note triplets',
  4: 'Sixteenth notes',
  6: 'Sextuplets',
}

/** Picking-hand stroke: pick direction, or a fingerstyle finger (p i m a). */
export type Stroke = 'down' | 'up' | 'p' | 'i' | 'm' | 'a'

/**
 * How a note is articulated: hammer-on, pull-off, slide up (/) or down (\) into it,
 * bend, release of a bend, or a dead (fret-hand muted) note.
 */
export type Tech = 'h' | 'p' | '/' | '\\' | 'b' | 'r' | 'x'

export interface ExNote {
  string: number // 0 = lowest string
  fret: number
  /** The pitch you hear (for a bend: the pitch after bending). */
  midi: number
  /** Fretting finger: 0 = open string, 1–4 = index…pinky, null = your choice (position shifts). */
  finger: number | null
  stroke?: Stroke
  /** Played with a hammer-on, pull-off, slide or bend instead of a plain picked note. */
  tech?: Tech
  /** Bend (tech 'b'): semitones the string is pushed up. */
  bend?: number
  vibrato?: boolean
  palmMute?: boolean
  /** Other notes struck together with this one (double stops, power chords). */
  with?: { string: number; fret: number; midi: number }[]
  /** Index into `Exercise.chords` (fingerpicking). */
  chord?: number
}

export interface ExChord {
  name: string
  /** One entry per string, lowest first; null = not played. */
  frets: (number | null)[]
  fingers: number[]
  barre?: number
}

export interface Exercise {
  template: string
  /** Name of the exercise type, e.g. "Spider walk". */
  name: string
  /** This particular variation, e.g. "Spider walk · fret 5". */
  title: string
  category: CategoryId
  level: Level
  /** This exercise's number (1-based) and how many there are for the request. */
  number: number
  total: number
  summary: string
  steps: string[]
  tips: string[]
  notes: ExNote[]
  perBeat: Subdivision
  bpm: { start: number; goal: number }
  /** Lowest and highest fretted note, for highlighting the hand position. */
  position: [number, number]
  /** Scale the notes come from (root spelled for the key). */
  scale?: { id: string; root: string }
  chords?: ExChord[]
}

export const STANDARD_TUNING = tuningMidis(tuningById('standard'))

// ── Small helpers ─────────────────────────────────────────────

const range = (lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const FINGER_NAME = ['open', 'index', 'middle', 'ring', 'pinky']

const at = (tuning: number[], string: number, fret: number, finger: number | null, extra: Partial<ExNote> = {}): ExNote => ({
  string,
  fret,
  midi: tuning[string] + fret,
  finger,
  ...extra,
})

/** Strict alternate picking: down, up, down, up… */
const altPick = (notes: ExNote[]): ExNote[] => notes.map((n, i) => ({ ...n, stroke: i % 2 ? 'up' : 'down' }))

/** Up a list, then back down without repeating the top note. */
const upDown = <T,>(up: T[]): T[] => [...up, ...up.slice(0, -1).reverse()]

function stringName(tuning: number[], s: number): string {
  const name = preferredName(mod(tuning[s], 12))
  if (s === 0) return `low ${name}`
  if (s === tuning.length - 1) return `high ${name.toLowerCase()}`
  return name
}

/** Notes per second a player at each level is working from → towards. */
const NPS: Record<Level, [number, number]> = {
  beginner: [1.3, 2.5],
  intermediate: [2, 4.5],
  advanced: [3.5, 7],
  super: [5, 10],
  expert: [7, 14],
}

/** Start and goal tempo for a level and subdivision. `factor` < 1 for harder material. */
export function tempoFor(level: Level, perBeat: Subdivision, factor = 1) {
  const bpm = (nps: number) => clamp(Math.round((nps * factor * 60) / perBeat / 5) * 5, 40, 300)
  const [a, b] = NPS[level]
  const start = bpm(a)
  return { start, goal: Math.max(bpm(b), start + 10) }
}

const SUBDIV: Record<Level, Subdivision[]> = {
  beginner: [2],
  intermediate: [2, 3],
  advanced: [3, 4],
  super: [4, 6],
  expert: [4, 6],
}
/** For material grouped in threes (3 notes per string, 6-note groups). */
const TRIPLE: Record<Level, Subdivision[]> = {
  beginner: [3],
  intermediate: [3],
  advanced: [3, 6],
  super: [6],
  expert: [6],
}

/** Starting frets: higher up the neck = narrower frets = easier stretches. */
const POSITIONS: Record<Level, number[]> = {
  beginner: [5, 6, 7, 8, 9],
  intermediate: [3, 5, 7, 9],
  advanced: [1, 3, 5, 7, 9],
  super: [1, 2, 3, 5, 7, 9, 12],
  expert: [1, 2, 3, 4, 5, 7, 9, 12],
}

const COUNT: Record<Subdivision, string> = {
  1: '"1, 2, 3, 4"',
  2: '"1 &, 2 &, 3 &, 4 &"',
  3: '"1-trip-let, 2-trip-let…"',
  4: '"1 e & a, 2 e & a…"',
  6: '"1-la-li-&-la-li, 2-la-li-&-la-li…"',
}
const countStep = (perBeat: Subdivision) =>
  `Count ${COUNT[perBeat]}: ${perBeat === 1 ? 'one note' : `${perBeat} notes`} per click (${SUBDIVISION_NAMES[perBeat].toLowerCase()}).`
const ALT_PICK = 'Use strict alternate picking (down, up, down, up), even when you change strings. The arrows under the tab show each stroke.'
const RELAX = 'Stay relaxed: shoulders down, wrist straight, thumb soft behind the neck. Tension is the number-one speed killer.'

/** Pitch classes of a scale in a key. */
const scalePcs = (scaleId: string, root: string) => scaleById(scaleId).intervals.map((i) => mod(pcOf(root) + i, 12))

/** Scale ids available at each level (cumulative). */
const SCALE_STEPS: string[][] = [
  ['minor-pent', 'major-pent', 'ionian', 'aeolian'],
  ['blues', 'dorian', 'mixolydian', 'major-blues'],
  ['harmonic-minor', 'melodic-minor', 'phrygian', 'lydian', 'minor-hex'],
  ['phrygian-dom', 'locrian', 'harmonic-major', 'hungarian-minor', 'lydian-dom', 'altered', 'whole-tone', 'dim-wh', 'dim-hw', 'bebop-dominant'],
  SCALES.filter((s) => s.id !== 'chromatic').map((s) => s.id),
]
function scalePool(level: Level, sizes?: number[]): string[] {
  const ids = [...new Set(SCALE_STEPS.slice(0, levelRank(level) + 1).flat())]
  return sizes ? ids.filter((id) => sizes.includes(scaleById(id).intervals.length)) : ids
}
/** Beginners stay in guitar-friendly keys; everyone else gets all twelve. */
const rootsFor = (level: Level) => (levelRank(level) === 0 ? ['A', 'E', 'G', 'C', 'D', 'F', 'B'] : ROOTS)

// ── Fingering ─────────────────────────────────────────────────

/** One finger per fret inside a box; open-position boxes use finger = fret. */
function boxFingers(notes: FretNote[]): number[] {
  if (notes.some((n) => n.fret === 0)) return notes.map((n) => Math.min(n.fret, 4))
  const lo = Math.min(...notes.map((n) => n.fret))
  return notes.map((n) => clamp(n.fret - lo + 1, 1, 4))
}

/** N-notes-per-string fingering: 1-2-4 for whole steps, 1-3-4 / 1-2-4 with a half step. */
function npsFingers(notes: FretNote[]): number[] {
  return notes.map((n) => {
    const row = notes.filter((m) => m.string === n.string).map((m) => m.fret).sort((a, b) => a - b)
    const first = row[0]
    if (first === 0) return Math.min(n.fret, 4)
    if (row.length === 1) return 1
    const last = row[row.length - 1] - first
    const off = n.fret - first
    if (off === 0) return 1
    if (off === last) return last >= 3 ? 4 : last === 2 ? 3 : 2
    if (off === 1) return 2
    if (off === 2) return last >= 4 ? 2 : 3
    return 3
  })
}

/** How a scale is laid out for exercises at a level. */
function patternKindFor(size: number, level: Level): PatternKind {
  if (size <= 6) return 'box'
  if (size === 7) return levelRank(level) === 0 ? 'box' : 'nps3'
  return 'nps4'
}

/** One playable position of a scale, low → high, with fingering. */
export function scaleShape(tuning: number[], scaleId: string, root: string, index: number, kind: PatternKind): ExNote[] {
  const raw = buildPattern(kind, index, tuning, scalePcs(scaleId, root), 24).filter((n) => !n.octave)
  const seen = new Set<number>()
  const uniq = raw.filter((n) => (seen.has(n.midi) ? false : (seen.add(n.midi), true)))
  const fingers = kind === 'box' ? boxFingers(uniq) : npsFingers(uniq)
  return uniq.map((n, i) => at(tuning, n.string, n.fret, fingers[i]))
}

/** A scale position played up and back down with alternate picking: ready for a tab or playback. */
export const scaleRun = (tuning: number[], scaleId: string, root: string, index: number, kind: PatternKind): ExNote[] =>
  altPick(upDown(scaleShape(tuning, scaleId, root, index, kind)))

const byString = (notes: ExNote[], n: number) => range(0, n - 1).map((s) => notes.filter((x) => x.string === s))

function scaleTitle(scaleId: string, root: string) {
  return `${fmt(root)} ${scaleById(scaleId).name}`
}

function rootStep(tuning: number[], shape: ExNote[], root: string): string {
  const first = shape.find((n) => mod(n.midi, 12) === pcOf(root)) ?? shape[0]
  return `Find the root ${fmt(root)} at fret ${first.fret} on the ${stringName(tuning, first.string)} string (root notes are the coral dots). This pattern covers frets ${Math.min(...shape.map((n) => n.fret))}–${Math.max(...shape.map((n) => n.fret))}.`
}

// ── Templates ─────────────────────────────────────────────────

type Choices = Record<string, readonly unknown[]>
type Picked<C extends Choices> = { [K in keyof C]: C[K][number] }
interface Ctx {
  level: Level
  tuning: number[]
}
type Built = Pick<Exercise, 'title' | 'summary' | 'steps' | 'tips' | 'notes' | 'perBeat' | 'bpm'> & Partial<Pick<Exercise, 'scale' | 'chords'>>

export interface Template<C extends Choices = Choices> {
  id: string
  name: string
  category: CategoryId
  minLevel: Level
  blurb: string
  /**
   * Scale-based templates: which scale sizes (number of notes) they can be
   * pointed at when the user picks a scale directly. Their choices must use
   * the keys `scaleId` and `root` (and optionally `index` for the position).
   */
  scaleSizes?: number[] | 'any'
  /** The independent choices that make up one variation. */
  choices: (ctx: Ctx) => C
  build: (p: Picked<C>, ctx: Ctx) => Built
}

const define = <C extends Choices>(t: Template<C>) => t as unknown as Template

/** All 24 orderings of the four fretting fingers. */
const PERMUTATIONS = (() => {
  const out: string[] = []
  const go = (pre: string, rest: string) => (rest ? [...rest].forEach((c, i) => go(pre + c, rest.slice(0, i) + rest.slice(i + 1))) : out.push(pre))
  go('', '1234')
  return out
})()

/** Run the same finger order on every string low → high, then high → low. */
function acrossStrings(tuning: number[], base: (s: number) => number, up: number[], down: number[], offsets = [0, 1, 2, 3]): ExNote[] {
  const strings = range(0, tuning.length - 1)
  const run = (s: number, order: number[]) => order.map((f) => at(tuning, s, base(s) + offsets[f - 1], f))
  return [...strings.flatMap((s) => run(s, up)), ...[...strings].reverse().flatMap((s) => run(s, down))]
}

const chromatic = define({
  id: 'chromatic',
  name: 'Chromatic 1-2-3-4',
  category: 'warmup',
  minLevel: 'beginner',
  blurb: 'One finger per fret on every string: the classic warm-up.',
  choices: ({ level }) => ({
    fret: POSITIONS[level],
    mode: levelRank(level) === 0 ? (['straight', 'reverse'] as const) : (['straight', 'reverse', 'climb'] as const),
    perBeat: SUBDIV[level],
  }),
  build: ({ fret, mode, perBeat }, { level, tuning }) => {
    const n = tuning.length
    const reverse = mode === 'reverse'
    const notes = acrossStrings(tuning, (s) => fret + (mode === 'climb' ? s : 0), reverse ? [4, 3, 2, 1] : [1, 2, 3, 4], reverse ? [1, 2, 3, 4] : [4, 3, 2, 1])
    const low = stringName(tuning, 0)
    const high = stringName(tuning, n - 1)
    return {
      title: `Chromatic ${reverse ? '4-3-2-1' : '1-2-3-4'}${mode === 'climb' ? ' climb' : ''} · fret ${fret}`,
      summary: 'The classic chromatic warm-up: four fingers, four frets, every string. It gets blood into the fingers and trains both hands to move together.',
      steps: [
        `Put your index finger at fret ${fret} on the ${low} string. Each finger owns one fret: index ${fret}, middle ${fret + 1}, ring ${fret + 2}, pinky ${fret + 3}.`,
        reverse
          ? `Going up, play 4-3-2-1 (pinky first) on each string from the ${low} string to the ${high} string. Coming back down, play 1-2-3-4 on each string.`
          : `Play 1-2-3-4 on the ${low} string, then the same on each string up to the ${high} string. On the way back down play 4-3-2-1 on each string.`,
        ...(mode === 'climb' ? [`After each string, move your whole hand up one fret, so you reach fret ${fret + n - 1} on the ${high} string. Walk it back down the same way.`] : []),
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Keep fingers hovering just above the strings when they are not playing. A finger that flies away has to travel back.',
        'Press just behind the fret wire with the very tip of the finger. You need much less pressure than you think.',
        'Lift each finger only when the next one has landed, so there is no gap between notes.',
      ],
      notes: altPick(notes),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const permutation = define({
  id: 'permutation',
  name: 'Finger permutations',
  category: 'warmup',
  minLevel: 'beginner',
  blurb: 'The four fingers in a scrambled order (24 possible orders).',
  choices: ({ level }) => ({
    perm: levelRank(level) === 0 ? ['1243', '2134', '1324', '2143'] : PERMUTATIONS.filter((p) => p !== '1234' && p !== '4321'),
    fret: POSITIONS[level],
    perBeat: SUBDIV[level],
  }),
  build: ({ perm, fret, perBeat }, { level, tuning }) => {
    const order = [...perm].map(Number)
    const nice = order.join('-')
    return {
      title: `Finger permutation ${nice} · fret ${fret}`,
      summary: 'Plays the four fingers in a scrambled order so that no finger can hide. Permutations are the quickest way to build finger independence. There are 24 of them, so work through a few each week.',
      steps: [
        `Hand position: index at fret ${fret}, middle ${fret + 1}, ring ${fret + 2}, pinky ${fret + 3}, starting on the ${stringName(tuning, 0)} string.`,
        `On every string play the fingers in the order ${nice}: frets ${order.map((f) => fret + f - 1).join(', ')}.`,
        `Go across all the strings to the ${stringName(tuning, tuning.length - 1)} string, then come back down using the same order on each string.`,
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Say the finger numbers out loud for the first few rounds. It connects your brain to the right finger.',
        'If one finger lags behind (usually the ring or pinky), slow down until it stops lagging.',
        'Next week, pick a permutation that starts with your weakest finger.',
      ],
      notes: altPick(acrossStrings(tuning, () => fret, order, order)),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const SPIDER: Record<string, { label: string; order: [number, number][] }> = {
  walk: { label: '1-3 / 2-4', order: [[0, 1], [1, 2], [0, 3], [1, 4]] },
  cross: { label: '1-2 / 3-4 crossed', order: [[0, 1], [1, 3], [0, 2], [1, 4]] },
  reverse: { label: '2-4 / 1-3', order: [[1, 1], [0, 2], [1, 3], [0, 4]] },
}

const spider = define({
  id: 'spider',
  name: 'Spider walk',
  category: 'warmup',
  minLevel: 'intermediate',
  blurb: 'Fingers alternate between two strings like a spider climbing the neck.',
  choices: ({ level }) => ({
    fret: POSITIONS[level],
    variant: ['walk', 'cross', 'reverse'] as const,
    gap: levelRank(level) >= 2 ? [1, 2] : [1],
    perBeat: SUBDIV[level],
  }),
  build: ({ fret, variant, gap, perBeat }, { level, tuning }) => {
    const v = SPIDER[variant]
    const lows = range(0, tuning.length - 1 - gap)
    const group = (s: number, order: [number, number][]) => order.map(([side, f]) => at(tuning, s + side * gap, fret + f - 1, f))
    const notes = [...lows.flatMap((s) => group(s, v.order)), ...[...lows].reverse().flatMap((s) => group(s, [...v.order].reverse()))]
    const where = (side: number) => (side ? (gap === 2 ? 'two strings up' : 'the next string up') : 'the lower string')
    return {
      title: `Spider walk ${v.label}${gap === 2 ? ' · string skip' : ''} · fret ${fret}`,
      summary: 'The spider makes two fingers work on one string while the other two work on another. Fingers that are usually lazy, like the ring finger, have to work independently.',
      steps: [
        `Each finger owns one fret: index ${fret}, middle ${fret + 1}, ring ${fret + 2}, pinky ${fret + 3}.`,
        `Start on the ${stringName(tuning, 0)} string. Play ${v.order.map(([side, f]) => `${FINGER_NAME[f]} on ${where(side)}`).join(', then ')}.`,
        `Move the whole pattern up one string and repeat, until you reach the top ${gap === 2 ? 'strings' : 'two strings'}. Then come back down, playing each group in reverse.`,
        'Leave each finger pressed down until it has to move. Only one finger should be in the air at any time. That is what makes this a strength exercise.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Play it very slowly at first. Speed doesn\'t matter here; independence does.',
        'Keep the knuckles curved so that a fretting finger never mutes the neighbouring string.',
        ...(gap === 2 ? ['String skipping: the pick has to jump over a string, so keep the jump small and close to the strings.'] : []),
      ],
      notes: altPick(notes),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.8),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const diagonal = define({
  id: 'diagonal',
  name: 'Diagonal finger walk',
  category: 'strength',
  minLevel: 'beginner',
  blurb: 'Each finger on its own string: independence across the neck.',
  choices: ({ level }) => ({
    fret: POSITIONS[level],
    dir: ['rising', 'falling'] as const,
    perBeat: SUBDIV[level],
  }),
  build: ({ fret, dir, perBeat }, { level, tuning }) => {
    const starts = range(0, tuning.length - 4)
    const fingers = dir === 'rising' ? [1, 2, 3, 4] : [4, 3, 2, 1]
    const group = (s: number) => fingers.map((f, k) => at(tuning, s + k, fret + f - 1, f))
    const notes = [...starts.flatMap(group), ...[...starts].reverse().flatMap((s) => group(s).reverse())]
    return {
      title: `Diagonal walk (${dir === 'rising' ? 'index low' : 'pinky low'}) · fret ${fret}`,
      summary: 'Each finger plays on a different string, so your fingers have to move across the neck independently as well as along it. It is good preparation for chords and arpeggios.',
      steps: [
        dir === 'rising'
          ? `Index at fret ${fret} on the ${stringName(tuning, 0)} string, middle at fret ${fret + 1} on the next string, ring at fret ${fret + 2} on the next, pinky at fret ${fret + 3} on the next: a diagonal line.`
          : `Pinky at fret ${fret + 3} on the ${stringName(tuning, 0)} string, ring at fret ${fret + 2} on the next string, middle at fret ${fret + 1} on the next, index at fret ${fret} on the next: a diagonal line.`,
        'Play the four notes one at a time, from the lowest string to the highest.',
        'Move the whole diagonal up one string and repeat. At the top, come back down, playing each diagonal from its highest note.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Each note must ring clearly. If it buzzes, the fingertip is too far from the fret, or another finger is touching the string.',
        'Try leaving all four fingers down once they land. It is a great stretch for chord shapes.',
      ],
      notes: altPick(notes),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.8),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const STRETCHES: { offsets: number[]; label: string; minRank: number }[] = [
  { offsets: [0, 1, 2, 4], label: 'pinky reach', minRank: 1 },
  { offsets: [0, 2, 3, 4], label: 'index reach', minRank: 1 },
  { offsets: [0, 2, 4, 5], label: '6-fret spread', minRank: 2 },
  { offsets: [0, 1, 3, 5], label: '6-fret spread (inner)', minRank: 3 },
  { offsets: [0, 2, 4, 6], label: '7-fret spread', minRank: 4 },
]
const STRETCH_FRETS: Record<Level, number[]> = {
  beginner: [9],
  intermediate: [7, 8, 9, 10],
  advanced: [5, 6, 7, 8, 9],
  super: [3, 4, 5, 6, 7],
  expert: [2, 3, 4, 5, 6],
}

const stretch = define({
  id: 'stretch',
  name: 'Finger stretches',
  category: 'strength',
  minLevel: 'intermediate',
  blurb: 'Fingers spread over 5–7 frets to widen your reach.',
  choices: ({ level }) => ({
    shape: STRETCHES.filter((s) => s.minRank <= levelRank(level)),
    fret: STRETCH_FRETS[level],
    perBeat: SUBDIV[level].slice(0, 1),
  }),
  build: ({ shape, fret, perBeat }, { level, tuning }) => {
    const frets = shape.offsets.map((o) => fret + o)
    const span = shape.offsets[3] + 1
    return {
      title: `Stretch: ${shape.label} (${span} frets) · fret ${fret}`,
      summary: 'Wide stretches with every finger. A wider reach makes big chord voicings, 3-notes-per-string scales and wide intervals feel easy.',
      steps: [
        `Fingers: index ${frets[0]}, middle ${frets[1]}, ring ${frets[2]}, pinky ${frets[3]}. That covers ${span} frets without moving the hand.`,
        `Play 1-2-3-4 on each string from the ${stringName(tuning, 0)} string up, then 4-3-2-1 on the way down.`,
        'Spread the fingers from the base knuckles. Don\'t slide the hand to reach the notes.',
        countStep(perBeat),
      ],
      tips: [
        'Drop your thumb low behind the neck, below its centre, and let the palm move away from the neck. This opens up the hand.',
        'Never force a stretch. If it hurts (rather than just feeling unfamiliar), move two frets higher, where the frets are closer together.',
        'Over the weeks, start one fret lower. Progress comes from frequent short sessions, not long ones.',
      ],
      notes: altPick(acrossStrings(tuning, () => fret, [1, 2, 3, 4], [4, 3, 2, 1], shape.offsets)),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.6),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const anchor = define({
  id: 'anchor',
  name: 'Anchored finger',
  category: 'strength',
  minLevel: 'beginner',
  blurb: 'One finger keeps coming back while the others take turns.',
  choices: ({ level }) => ({
    anchor: [[1], [1, 2], [1, 2, 4], [1, 2, 3, 4], [1, 2, 3, 4]][levelRank(level)],
    fret: POSITIONS[level],
    perBeat: TRIPLE[level],
  }),
  build: ({ anchor: a, fret, perBeat }, { level, tuning }) => {
    const others = [1, 2, 3, 4].filter((f) => f !== a)
    const order = others.flatMap((o) => [a, o])
    return {
      title: `Anchored ${FINGER_NAME[a]} finger · fret ${fret}`,
      summary: `Your ${FINGER_NAME[a]} finger alternates with each of the other fingers in turn. This builds strength and control in each finger individually, especially the weak ring and pinky.`,
      steps: [
        `One finger per fret: index ${fret}, middle ${fret + 1}, ring ${fret + 2}, pinky ${fret + 3}.`,
        `On each string play ${order.join('-')}: the ${FINGER_NAME[a]} finger, then each of the other fingers in turn.`,
        a === 1
          ? 'Keep the index finger pressed down the whole time. Only the other fingers move.'
          : `Keep the fingers you are not using hovering just above the string, and come back to the ${FINGER_NAME[a]} finger cleanly every time.`,
        `Go across all strings and back down.`,
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Watch for "sympathetic" movement: fingers that twitch when another finger plays. Keep them still and close to the string.',
        'Six notes per string fits triplets perfectly: every string starts on a click.',
      ],
      notes: altPick(acrossStrings(tuning, () => fret, order, order)),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.8),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const TRILL_PAIRS = [['1-2', '1-3'], ['1-4', '2-3'], ['2-4', '3-4']]

const trill = define({
  id: 'trill',
  name: 'Hammer-on / pull-off trills',
  category: 'legato',
  minLevel: 'beginner',
  blurb: 'Pick once, then hammer and pull: pure fretting-hand strength.',
  choices: ({ level }) => ({
    pair: TRILL_PAIRS.slice(0, levelRank(level) + 1).flat(),
    fret: POSITIONS[level],
    perBeat: SUBDIV[level],
  }),
  build: ({ pair, fret, perBeat }, { level, tuning }) => {
    const [a, b] = pair.split('-').map(Number)
    const notes = range(0, tuning.length - 1).flatMap((s) =>
      range(0, 7).map((i) => (i % 2 === 0 ? at(tuning, s, fret + a - 1, a, i === 0 ? { stroke: 'down' } : { tech: 'p' }) : at(tuning, s, fret + b - 1, b, { tech: 'h' }))),
    )
    return {
      title: `Trill ${FINGER_NAME[a]}–${FINGER_NAME[b]} · fret ${fret}`,
      summary: 'Trills build raw fretting-hand strength and stamina. Only the first note on each string is picked; every other note comes from the fretting hand alone.',
      steps: [
        `Put your ${FINGER_NAME[a]} finger on fret ${fret + a - 1}, starting on the ${stringName(tuning, 0)} string. Pick it once.`,
        `Hammer-on (h): bring your ${FINGER_NAME[b]} finger down on fret ${fret + b - 1} quickly, with the fingertip, like a little hammer. It should sound as loud as the picked note.`,
        `Pull-off (p): don't just lift the finger. Flick the string slightly downward (toward the floor) as you release, so the fingertip plucks it.`,
        'Do four hammer/pull pairs (8 notes) on each string, then move to the next string.',
        countStep(perBeat),
      ],
      tips: [
        `Keep the ${FINGER_NAME[a]} finger pressed down the whole time. It is the note the pull-offs land on.`,
        'Mute the strings you are not playing: rest the side of your picking hand on the lower strings, and let the underside of your fretting fingers touch the higher ones.',
        'Volume should stay even. If the notes fade, your hammer-ons need more snap, not more pressure.',
      ],
      notes,
      perBeat,
      bpm: tempoFor(level, perBeat, 0.9),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

const roll = define({
  id: 'roll',
  name: 'Legato rolls',
  category: 'legato',
  minLevel: 'intermediate',
  blurb: 'Three-finger hammer-on / pull-off rolls on every string.',
  choices: ({ level }) => ({
    group: ['1-2-4', '1-3-4', '1-2-3', '2-3-4'],
    fret: POSITIONS[level],
    perBeat: levelRank(level) === 1 ? ([2, 4] as Subdivision[]) : ([4] as Subdivision[]),
  }),
  build: ({ group, fret, perBeat }, { level, tuning }) => {
    const [a, b, c] = group.split('-').map(Number)
    const fingers = [a, b, c, b, a, b, c, b]
    const techs: (ExNote['tech'] | undefined)[] = [undefined, 'h', 'h', 'p', 'p', 'h', 'h', 'p']
    const run = (s: number) => fingers.map((f, i) => at(tuning, s, fret + f - 1, f, techs[i] ? { tech: techs[i] } : { stroke: 'down' }))
    const strings = range(0, tuning.length - 1)
    return {
      title: `Legato roll ${group} · fret ${fret}`,
      summary: 'A rolling hammer-on / pull-off figure. It trains even legato and builds the stamina you need for fast fluid runs.',
      steps: [
        `Fingers ${group} sit on frets ${[a, b, c].map((f) => fret + f - 1).join(', ')}.`,
        `On each string: pick the ${FINGER_NAME[a]} finger note, hammer ${b}, hammer ${c}, pull off to ${b}, pull off to ${a}, hammer ${b}, hammer ${c}, pull off to ${b}. Only the first note is picked.`,
        'Work up through all the strings, then back down.',
        countStep(perBeat),
      ],
      tips: [
        'Aim for every note to be the same volume as the picked one. Record yourself; the pull-offs usually get quieter.',
        'Keep the lower fingers planted. When you pull off to them they must already be in place.',
      ],
      notes: [...strings.flatMap(run), ...[...strings].reverse().flatMap(run)],
      perBeat,
      bpm: tempoFor(level, perBeat, 0.9),
      scale: { id: 'chromatic', root: preferredName(mod(tuning[0] + fret, 12)) },
    }
  },
})

/** Choices shared by every scale-based template. */
const scaleChoices = (level: Level, sizes?: number[], positions = 5) => ({
  scaleId: scalePool(level, sizes),
  root: rootsFor(level),
  index: levelRank(level) === 0 ? [0, 1, 2] : range(0, positions - 1),
})

const legatoRun = define({
  id: 'legato-run',
  scaleSizes: [7],
  name: 'Legato scale runs',
  category: 'legato',
  minLevel: 'advanced',
  blurb: '3-notes-per-string scales played almost entirely with hammer-ons and pull-offs.',
  choices: ({ level }) => ({ ...scaleChoices(level, [7], 7), perBeat: TRIPLE[level] }),
  build: ({ scaleId, root, index, perBeat }, { level, tuning }) => {
    const shape = scaleShape(tuning, scaleId, root, index, 'nps3')
    // pick only when arriving on a new string; otherwise hammer up / pull down
    const run = upDown(shape)
    const notes = run.map((n, i): ExNote => {
      const prev = run[i - 1]
      if (!prev || prev.string !== n.string) return { ...n, stroke: 'down' }
      return { ...n, tech: n.midi > prev.midi ? 'h' : 'p' }
    })
    return {
      title: `Legato ${scaleTitle(scaleId, root)} · position ${index + 1}`,
      summary: 'A full 3-notes-per-string scale position played legato: one pick per string, the rest hammer-ons on the way up and pull-offs on the way down. This is the Satriani / Holdsworth sound.',
      steps: [
        rootStep(tuning, shape, root),
        'Going up: pick only the first note on each string and hammer-on the other two.',
        'Going down: at the top, pull off straight away; then pick the first (highest) note on each new string and pull off to the next two.',
        'Each string has three notes, so a triplet click lands on the start of every string.',
        countStep(perBeat),
      ],
      tips: [
        'The picked notes stand out. Pick them lightly so the line sounds even.',
        'Use the 1-2-4 fingering for whole steps and 1-3-4 or 1-2-4 where there is a half step (see the finger numbers).',
        RELAX,
      ],
      notes,
      perBeat,
      bpm: tempoFor(level, perBeat, 0.9),
      scale: { id: scaleId, root },
    }
  },
})

const scalePattern = define({
  id: 'scale-pattern',
  scaleSizes: 'any',
  name: 'Scale positions',
  category: 'scales',
  minLevel: 'beginner',
  blurb: 'One position of a scale, up and down: the foundation of soloing.',
  choices: ({ level }) => ({ ...scaleChoices(level), perBeat: SUBDIV[level] }),
  build: ({ scaleId, root, index, perBeat }, { level, tuning }) => {
    const scale = scaleById(scaleId)
    const kind = patternKindFor(scale.intervals.length, level)
    const shape = scaleShape(tuning, scaleId, root, index, kind)
    return {
      title: `${scaleTitle(scaleId, root)} · pattern ${index + 1}`,
      summary: `${scale.mood}. Playing one position up and down with the metronome is how you get a scale "under the fingers" so you can improvise with it.`,
      steps: [
        rootStep(tuning, shape, root),
        'Play every note of the pattern from the lowest to the highest, then back down without stopping.',
        ...fingeringAdvice(kind, shape, scale.intervals.length).filter((t) => !t.includes('BPM')),
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Say the note names (or the scale degrees) out loud as you play. That is how a shape turns into music you understand.',
        'When it is easy, improvise a short melody using only these notes, ending on a root.',
      ],
      notes: altPick(upDown(shape)),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: scaleId, root },
    }
  },
})

const SEQUENCES = {
  threes: { label: 'groups of 3', explain: 'play scale notes 1-2-3, then 2-3-4, then 3-4-5… starting each group one note higher' },
  fours: { label: 'groups of 4', explain: 'play scale notes 1-2-3-4, then 2-3-4-5, then 3-4-5-6… starting each group one note higher' },
  thirds: { label: 'thirds', explain: 'skip a note each time: 1-3, 2-4, 3-5, 4-6…' },
} as const

function sequence<T>(list: T[], kind: keyof typeof SEQUENCES): T[] {
  const out: T[] = []
  if (kind === 'thirds') for (let i = 0; i + 2 < list.length; i++) out.push(list[i], list[i + 2])
  else {
    const k = kind === 'threes' ? 3 : 4
    for (let i = 0; i + k <= list.length; i++) out.push(...list.slice(i, i + k))
  }
  return out
}

const scaleSequence = define({
  id: 'scale-sequence',
  scaleSizes: 'any',
  name: 'Scale sequences',
  category: 'scales',
  minLevel: 'intermediate',
  blurb: 'Groups of 3, groups of 4 and thirds: turns scales into melodies.',
  choices: ({ level }) => ({ ...scaleChoices(level), seq: ['threes', 'fours', 'thirds'] as const }),
  build: ({ scaleId, root, index, seq }, { level, tuning }) => {
    const scale = scaleById(scaleId)
    const kind = patternKindFor(scale.intervals.length, level)
    const shape = scaleShape(tuning, scaleId, root, index, kind)
    const fast = levelRank(level) >= 2
    const perBeat: Subdivision = seq === 'threes' ? (fast ? 6 : 3) : fast ? 4 : 2
    const s = SEQUENCES[seq]
    return {
      title: `${scaleTitle(scaleId, root)} in ${s.label} · pattern ${index + 1}`,
      summary: 'Sequences stop you just running a scale up and down. They are the building blocks of real melodic lines and licks, and they test whether you truly know the shape.',
      steps: [
        rootStep(tuning, shape, root),
        `Going up, ${s.explain}.`,
        'At the top, do the same thing coming down, starting from the highest note.',
        ...(seq === 'threes' ? ['Groups of three against a triplet click: the first note of each group lands on a beat.'] : []),
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Learn the plain scale position first (Scale practice → Scale positions), then the sequence.',
        'Accent the first note of every group slightly. It makes the pattern clear and helps you keep time.',
      ],
      notes: altPick([...sequence(shape, seq), ...sequence([...shape].reverse(), seq)]),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.85),
      scale: { id: scaleId, root },
    }
  },
})

const pickingBurst = define({
  id: 'picking-burst',
  scaleSizes: 'any',
  name: 'Alternate-picking bursts',
  category: 'speed',
  minLevel: 'beginner',
  blurb: 'Each scale note picked 2 or 4 times: the safest way to build picking speed.',
  choices: ({ level }) => ({
    scaleId: ['minor-pent', 'major-pent'],
    root: rootsFor(level),
    index: levelRank(level) === 0 ? [0, 1] : range(0, 4),
    reps: levelRank(level) === 0 ? [2] : [2, 4],
    perBeat: levelRank(level) === 0 ? ([2] as Subdivision[]) : ([4] as Subdivision[]),
  }),
  build: ({ scaleId, root, index, reps, perBeat }, { level, tuning }) => {
    const shape = scaleShape(tuning, scaleId, root, index, 'box')
    return {
      title: `Picking bursts ×${reps} · ${scaleTitle(scaleId, root)}`,
      summary: 'Repeating each note isolates the picking hand: the fretting hand moves slowly while the pick moves fast. This is how to build clean, relaxed speed safely.',
      steps: [
        rootStep(tuning, shape, root),
        `Pick every note ${reps} times (${reps === 2 ? 'down-up' : 'down-up-down-up'}) before moving to the next note of the scale.`,
        'Go up through the whole pattern and back down.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Small motions: the pick tip should only just pass through the string. Anchor lightly on the bridge with the side of your palm if it helps.',
        'Hold the pick between the thumb and the side of the index finger, with only a little of the tip showing.',
        RELAX,
      ],
      notes: altPick(upDown(shape).flatMap((n) => Array.from({ length: reps }, () => n))),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: scaleId, root },
    }
  },
})

const threeNps = define({
  id: '3nps',
  scaleSizes: [7],
  name: '3-notes-per-string runs',
  category: 'speed',
  minLevel: 'intermediate',
  blurb: 'Full scale positions with three notes on every string: the shred system.',
  choices: ({ level }) => ({ ...scaleChoices(level, [7], 7), perBeat: TRIPLE[level] }),
  build: ({ scaleId, root, index, perBeat }, { level, tuning }) => {
    const shape = scaleShape(tuning, scaleId, root, index, 'nps3')
    return {
      title: `3nps ${scaleTitle(scaleId, root)} · position ${index + 1}`,
      summary: 'Three notes per string gives every string the same rhythm and picking motion, which is why shred players (Petrucci, Gilbert, Malmsteen) use it for fast runs.',
      steps: [
        rootStep(tuning, shape, root),
        'Play three notes on each string from the lowest string to the highest, then back down.',
        'With three notes per string, each new string starts with the opposite pick stroke (down-up-down, then up-down-up). Practise the string changes on their own if they trip you up.',
        countStep(perBeat),
      ],
      tips: [
        'Use bursts: play the first 6 notes fast, stop, then the next 6. Short fast bursts build speed better than long slow runs.',
        'Keep the fretting hand ahead of the picking hand: the finger should be down before the pick hits the string.',
        RELAX,
      ],
      notes: altPick(upDown(shape)),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: scaleId, root },
    }
  },
})

const sixLoop = define({
  id: 'six-loop',
  scaleSizes: [7],
  name: 'Six-note loops',
  category: 'speed',
  minLevel: 'advanced',
  blurb: 'A 6-note shape on two strings, looped and moved across the neck.',
  choices: ({ level }) => ({ ...scaleChoices(level, [7], 7), dir: ['ascending', 'descending'] as const, perBeat: TRIPLE[level] }),
  build: ({ scaleId, root, index, dir, perBeat }, { level, tuning }) => {
    const rows = byString(scaleShape(tuning, scaleId, root, index, 'nps3'), tuning.length)
    const pairs = range(0, tuning.length - 2)
    const loop = (s: number) => {
      const six = [...rows[s], ...rows[s + 1]]
      const cell = dir === 'ascending' ? six : six.reverse()
      return [...cell, ...cell]
    }
    const notes = (dir === 'ascending' ? pairs : [...pairs].reverse()).flatMap(loop)
    return {
      title: `Six-note ${dir} loops · ${scaleTitle(scaleId, root)}`,
      summary: 'The famous "Paul Gilbert" six-note loop: three notes on each of two strings, repeated. It locks the two hands together on one string change, the hardest part of alternate picking.',
      steps: [
        `Take the 3-notes-per-string position ${index + 1} of ${scaleTitle(scaleId, root)}.`,
        `Play the 6 notes on the ${stringName(tuning, dir === 'ascending' ? 0 : tuning.length - 2)} string pair ${dir === 'ascending' ? 'low to high' : 'high to low'}, twice, then move to the next pair of strings.`,
        'Each loop is exactly one sextuplet beat (or two triplet beats), so the first note of the loop falls on the click.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Practise one pair of strings for 30 seconds before moving on.',
        'Accent the first note of each loop to keep track of where you are.',
        RELAX,
      ],
      notes: altPick(notes),
      perBeat,
      bpm: tempoFor(level, perBeat),
      scale: { id: scaleId, root },
    }
  },
})

const pedal = define({
  id: 'pedal',
  scaleSizes: 'any',
  name: 'Pedal-point runs',
  category: 'speed',
  minLevel: 'advanced',
  blurb: 'A repeated "pedal" note alternating with a scale climbing above it.',
  choices: ({ level, tuning }) => ({
    scaleId: ['aeolian', 'harmonic-minor', 'phrygian-dom', 'dorian'],
    root: ROOTS,
    string: levelRank(level) >= 3 ? [tuning.length - 1, tuning.length - 2, tuning.length - 3] : [tuning.length - 1, tuning.length - 2],
    perBeat: levelRank(level) >= 3 ? ([4, 6] as Subdivision[]) : ([4] as Subdivision[]),
  }),
  build: ({ scaleId, root, string: s, perBeat }, { level, tuning }) => {
    const scale = scaleById(scaleId)
    const r = mod(pcOf(root) - tuning[s], 12) || 12
    const above = [...scale.intervals.slice(1), 12]
    const pair = (i: number): ExNote[] => {
      const close = i <= 4
      return [at(tuning, s, r + i, close ? Math.min(i + 1, 4) : null), at(tuning, s, r, close ? 1 : null)]
    }
    const order = [...above, ...above.slice(0, -1).reverse()]
    return {
      title: `Pedal point · ${scaleTitle(scaleId, root)} on the ${stringName(tuning, s)} string`,
      summary: 'Alternates between a fixed "pedal" note and a scale climbing above it, all on one string. Bach used it; Malmsteen made it shred. It is superb for syncing the two hands.',
      steps: [
        `The pedal note is the root ${fmt(root)} at fret ${r} on the ${stringName(tuning, s)} string. Every other note is that pedal.`,
        `Climb the ${scale.name} scale on the same string: frets ${above.map((i) => r + i).join(', ')}. Play each scale note followed by the pedal, then come back down.`,
        'Near the pedal, keep the index finger on it and play the higher note with middle, ring or pinky. For notes more than four frets away, shift your hand and play the pedal with whichever finger is free.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'Look at the fret you are shifting to, not at the pedal note. Your hand knows where the pedal is.',
        'Mute the other strings with the side of your picking hand: one-string runs ring out horribly otherwise.',
      ],
      notes: altPick(order.flatMap(pair)),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.9),
      scale: { id: scaleId, root },
    }
  },
})

const stringSkip = define({
  id: 'string-skip',
  scaleSizes: [5, 7],
  name: 'String skipping',
  category: 'speed',
  minLevel: 'advanced',
  blurb: 'Scale shapes played on strings 1-3-2-4-3-5…: wide, modern-sounding intervals.',
  choices: ({ level }) => ({ ...scaleChoices(level, [5, 7]), perBeat: SUBDIV[level] }),
  build: ({ scaleId, root, index, perBeat }, { level, tuning }) => {
    const scale = scaleById(scaleId)
    const kind: PatternKind = scale.intervals.length === 5 ? 'nps2' : 'nps3'
    const rows = byString(scaleShape(tuning, scaleId, root, index, kind), tuning.length)
    const pairs = range(0, tuning.length - 3)
    const up = pairs.flatMap((s) => [...rows[s], ...rows[s + 2]])
    const down = [...pairs].reverse().flatMap((s) => [...rows[s + 2]].reverse().concat([...rows[s]].reverse()))
    const names = (ss: number[]) => ss.map((x) => stringName(tuning, x)).join(' → ')
    return {
      title: `String skipping · ${scaleTitle(scaleId, root)}`,
      summary: 'Playing a scale on every other string gives wide intervals that sound fresh and modern. It is a real test of picking accuracy.',
      steps: [
        `Use the ${kind === 'nps2' ? '2' : '3'}-notes-per-string position ${index + 1} of ${scaleTitle(scaleId, root)}.`,
        `String order going up: ${names(pairs.flatMap((s) => [s, s + 2]))}. Play all of that string's notes (low to high) each time.`,
        'Coming down, reverse it: start on the top string and play each string\'s notes high to low.',
        ALT_PICK,
        countStep(perBeat),
      ],
      tips: [
        'The pick has to jump a string. Move from the wrist with a tiny arc, not from the elbow.',
        'Mute the skipped string with the underside of the fretting finger so it does not ring.',
        RELAX,
      ],
      notes: altPick([...up, ...down]),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.85),
      scale: { id: scaleId, root },
    }
  },
})

// ── Arpeggios / sweeps ────────────────────────────────────────

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const KEY_PROGRESSIONS: Record<'major' | 'minor' | 'harmonic', { scale: string; progs: number[][] }> = {
  major: { scale: 'ionian', progs: [[0, 4, 5, 3], [0, 3, 4, 0], [5, 3, 0, 4]] },
  minor: { scale: 'aeolian', progs: [[0, 5, 2, 6], [0, 3, 4, 0], [0, 6, 5, 6]] },
  harmonic: { scale: 'harmonic-minor', progs: [[0, 3, 4, 0], [0, 5, 4, 0], [0, 3, 6, 0]] },
}

/** Triad on a degree of a 7-note scale, with a name and Roman numeral. */
function triad(scaleId: string, root: string, degree: number) {
  const scale = scaleById(scaleId)
  const iv = scale.intervals
  const labels = scaleLabels(iv, scale.labels)
  const deg = [0, 2, 4].map((k) => (degree + k) % 7)
  const pcs = deg.map((d) => mod(pcOf(root) + iv[d], 12))
  const third = mod(pcs[1] - pcs[0], 12)
  const fifth = mod(pcs[2] - pcs[0], 12)
  const quality = third === 4 ? (fifth === 8 ? 'aug' : 'maj') : fifth === 6 ? 'dim' : 'min'
  const suffix = { maj: '', min: 'm', dim: '°', aug: '+' }[quality]
  const numeral = quality === 'maj' || quality === 'aug' ? ROMAN[degree] : ROMAN[degree].toLowerCase()
  return {
    name: fmt(spell(root, labels[degree])) + suffix,
    roman: numeral + (quality === 'dim' ? '°' : quality === 'aug' ? '+' : ''),
    pcs,
  }
}

/**
 * One note per string, rising in pitch, all chord tones, within a 5-fret reach.
 * Prefers the root on the bottom, a compact shape and staying near `near`.
 */
export function arpeggioShape(tuning: number[], strings: number[], pcs: number[], near: number | null): { string: number; fret: number; midi: number }[] {
  let best: { notes: { string: number; fret: number; midi: number }[]; cost: number } | null = null
  for (let lo = 1; lo <= 15; lo++) {
    const cands = strings.map((s) => range(lo, lo + 4).filter((f) => pcs.includes(mod(tuning[s] + f, 12))))
    const walk = (i: number, prev: number, acc: { string: number; fret: number; midi: number }[]) => {
      if (i === strings.length) {
        const got = new Set(acc.map((n) => mod(n.midi, 12)))
        if (!pcs.every((p) => got.has(p))) return
        const frets = acc.map((n) => n.fret)
        const min = Math.min(...frets)
        const cost = (mod(acc[0].midi, 12) === pcs[0] ? 0 : 10) + (Math.max(...frets) - min) + (near === null ? min * 0.1 : Math.abs(min - near) * 0.4)
        if (!best || cost < best.cost) best = { notes: [...acc], cost }
        return
      }
      for (const f of cands[i]) {
        const midi = tuning[strings[i]] + f
        if (midi > prev) walk(i + 1, midi, [...acc, { string: strings[i], fret: f, midi }])
      }
    }
    walk(0, -1, [])
  }
  return best ? (best as { notes: { string: number; fret: number; midi: number }[] }).notes : []
}

const sweep = define({
  id: 'sweep',
  name: 'Arpeggios & sweeps',
  category: 'speed',
  minLevel: 'intermediate',
  blurb: 'Triad arpeggios through a chord progression: picked, then swept.',
  choices: ({ level }) => ({
    root: rootsFor(level),
    key: levelRank(level) >= 3 ? (['major', 'minor', 'harmonic'] as const) : (['major', 'minor'] as const),
    prog: [0, 1, 2],
    width: [[3], [3], [3, 4], [4, 5], [5]][levelRank(level)],
  }),
  build: ({ root, key, prog, width }, { level, tuning }) => {
    const k = KEY_PROGRESSIONS[key]
    const chords = k.progs[prog].map((d) => triad(k.scale, root, d))
    const strings = range(tuning.length - width, tuning.length - 1)
    const swept = levelRank(level) >= 2
    let near: number | null = null
    const notes = chords.flatMap((ch) => {
      const shape = arpeggioShape(tuning, strings, ch.pcs, near)
      near = Math.min(...shape.map((n) => n.fret))
      const lo = near
      const fingered = shape.map((n) => ({ ...n, finger: clamp(n.fret - lo + 1, 1, 4) }))
      const up = fingered.map((n) => ({ ...n, stroke: 'down' as const }))
      const down = fingered.slice(1, -1).reverse().map((n) => ({ ...n, stroke: 'up' as const }))
      const cycle = [...up, ...down]
      return [...cycle, ...cycle]
    })
    const cycleLen = 2 * width - 2
    const perBeat: Subdivision = cycleLen === 4 ? (swept ? 4 : 2) : cycleLen === 6 ? (levelRank(level) >= 3 ? 6 : 3) : 4
    const keyName = `${fmt(root)} ${key === 'major' ? 'major' : key === 'minor' ? 'minor' : 'harmonic minor'}`
    return {
      title: `${swept ? 'Sweep' : 'Arpeggio'} ${chords.map((c) => c.name).join(' – ')} (${width} strings)`,
      summary: swept
        ? 'Sweep picking: one continuous downstroke through a rising arpeggio and one upstroke on the way down. It is the technique behind the fastest neoclassical arpeggios.'
        : 'Picking each chord as single notes (an arpeggio) teaches you exactly where the chord tones are. That is the key to soloing over chord changes.',
      steps: [
        `Progression in ${keyName}: ${chords.map((c) => `${c.name} (${c.roman})`).join(' → ')}. Each chord is played as a ${width}-string arpeggio, twice.`,
        `Strings used: ${strings.map((s) => stringName(tuning, s)).join(', ')}. One note per string.`,
        swept
          ? 'Going up, "push" the pick through the strings in one downward motion. Each note sounds on its own because the fretting finger lifts as soon as the next note is played. Going down, pull it through in one upward motion.'
          : 'Pick each note separately with alternate picking. Let each note stop as you move to the next one; it should not ring like a strummed chord.',
        'Where two notes on neighbouring strings are on the same fret, roll one fingertip across them rather than using two fingers.',
        countStep(perBeat),
      ],
      tips: [
        swept
          ? 'The pick should "fall" onto the next string and stop there. It is a single motion, not lots of small strokes.'
          : 'Once this is easy, try it with sweep picking (Advanced level).',
        'Clarity over speed. Mute each note as you leave it, or the arpeggio blurs into a strum.',
        RELAX,
      ],
      notes: swept ? notes.map((n) => ({ ...n, midi: tuning[n.string] + n.fret })) : altPick(notes.map((n) => ({ ...n, midi: tuning[n.string] + n.fret }))),
      perBeat,
      bpm: tempoFor(level, perBeat, 0.7),
      scale: { id: k.scale, root },
    }
  },
})

// ── Fingerpicking ─────────────────────────────────────────────

/** Open chord shapes (standard tuning), low E string first. */
export const CHORD_SHAPES: Record<string, ExChord> = Object.fromEntries(
  (
    [
      ['C', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
      ['Am', [null, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
      ['G', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]],
      ['Em', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]],
      ['D', [null, null, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]],
      ['Dm', [null, null, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]],
      ['E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]],
      ['A', [null, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
      ['Fmaj7', [null, null, 3, 2, 1, 0], [0, 0, 3, 2, 1, 0]],
      ['F', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], 1],
      ['Bm', [null, 2, 4, 4, 3, 2], [0, 1, 3, 4, 2, 1], 2],
      ['A7', [null, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0]],
      ['D7', [null, null, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3]],
      ['G7', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1]],
      ['B7', [null, 2, 1, 2, 0, 2], [0, 2, 1, 3, 0, 4]],
      ['Am7', [null, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0]],
      ['Cmaj7', [null, 3, 2, 0, 0, 0], [0, 3, 2, 0, 0, 0]],
      ['Em7', [0, 2, 2, 0, 3, 0], [0, 2, 3, 0, 4, 0]],
      ['E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0]],
      ['C7', [null, 3, 2, 3, 1, 0], [0, 3, 2, 4, 1, 0]],
      ['Dsus2', [null, null, 0, 2, 3, 0], [0, 0, 0, 1, 3, 0]],
      ['Dsus4', [null, null, 0, 2, 3, 3], [0, 0, 0, 1, 3, 4]],
      ['Asus2', [null, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0]],
      ['Asus4', [null, 0, 2, 2, 3, 0], [0, 0, 1, 2, 3, 0]],
      ['Dm7', [null, null, 0, 2, 1, 1], [0, 0, 0, 2, 1, 1]],
      ['Gmaj7', [3, null, 0, 0, 0, 2], [3, 0, 0, 0, 0, 2]],
      ['Dmaj7', [null, null, 0, 2, 2, 2], [0, 0, 0, 1, 1, 1]],
      ['Gm7', [3, null, 3, 3, 3, null], [2, 0, 3, 3, 3, 0]],
      ['Bm7b5', [null, 2, 3, 2, 3, null], [0, 1, 3, 2, 4, 0]],
    ] as [string, (number | null)[], number[], number?][]
  ).map(([name, frets, fingers, barre]) => [name, { name, frets, fingers, ...(barre ? { barre } : {}) }]),
)

const PROGRESSIONS: { chords: string[]; minRank: number }[] = [
  { chords: ['Am', 'Em'], minRank: 0 },
  { chords: ['G', 'C'], minRank: 0 },
  { chords: ['D', 'G'], minRank: 0 },
  { chords: ['Em', 'Am'], minRank: 0 },
  { chords: ['A', 'D'], minRank: 0 },
  { chords: ['C', 'Am'], minRank: 0 },
  { chords: ['Em', 'C', 'G', 'D'], minRank: 0 },
  { chords: ['C', 'Am', 'Fmaj7', 'G'], minRank: 0 },
  { chords: ['G', 'D', 'Em', 'C'], minRank: 1 },
  { chords: ['Am', 'G', 'Fmaj7', 'E'], minRank: 1 },
  { chords: ['A', 'D', 'E', 'A'], minRank: 1 },
  { chords: ['F', 'C', 'G', 'Am'], minRank: 2 },
  { chords: ['Bm', 'G', 'D', 'A'], minRank: 2 },
  { chords: ['E', 'A', 'B7', 'E'], minRank: 2 },
  { chords: ['Am7', 'D7', 'Cmaj7', 'Fmaj7'], minRank: 3 },
  { chords: ['Em7', 'A7', 'Dm', 'G7'], minRank: 3 },
  { chords: ['Cmaj7', 'Am7', 'Dm', 'G7'], minRank: 4 },
]

/** B = bass (root), A = alternate bass, g/b/e = the three treble strings. */
type PickToken = 'B' | 'A' | 'g' | 'b' | 'e'
const TOKEN_STROKE: Record<PickToken, Stroke> = { B: 'p', A: 'p', g: 'i', b: 'm', e: 'a' }

const PICK_PATTERNS: { name: string; tokens: PickToken[]; perBeat: Subdivision; minRank: number; how: string }[] = [
  { name: 'p-i-m-i', tokens: ['B', 'g', 'b', 'g'], perBeat: 2, minRank: 0, how: 'Thumb plays the bass note, then index (G string), middle (B string), index (G string).' },
  { name: 'p-i-m-a', tokens: ['B', 'g', 'b', 'e'], perBeat: 2, minRank: 0, how: 'Thumb on the bass note, then index (G), middle (B), ring (high e): a simple rolling arpeggio.' },
  { name: 'p-a-m-i', tokens: ['B', 'e', 'b', 'g'], perBeat: 2, minRank: 0, how: 'Thumb on the bass note, then ring (high e), middle (B), index (G): the arpeggio rolling downward.' },
  { name: 'Thumb & index', tokens: ['B', 'g', 'A', 'g'], perBeat: 2, minRank: 0, how: 'The thumb plays a bass note on every beat, switching between two bass strings, and the index finger answers on the G string in between. It is the first step towards Travis picking.' },
  { name: 'p-i-m-a-m-i', tokens: ['B', 'g', 'b', 'e', 'b', 'g'], perBeat: 3, minRank: 1, how: 'Up the strings and back down (thumb, index, middle, ring, middle, index) in a triplet, 6/8-ballad feel.' },
  { name: 'Travis picking', tokens: ['B', 'b', 'A', 'g'], perBeat: 2, minRank: 1, how: 'The thumb plays on every beat, alternating between the root and another bass string. Middle and index fill in the "&"s between.' },
  { name: 'Travis with melody', tokens: ['B', 'e', 'A', 'g', 'B', 'b', 'A', 'g'], perBeat: 2, minRank: 2, how: 'The same alternating thumb, with the ring finger adding the top string on the first "&". This is the start of playing melody and bass together.' },
  { name: 'Forward roll', tokens: ['B', 'g', 'b', 'A', 'g', 'b', 'B', 'b'], perBeat: 2, minRank: 2, how: 'Banjo-style roll grouped 3+3+2: p-i-m, p-i-m, p-m. The groups cut across the beat for a cascading, syncopated sound.' },
  { name: 'p-i-m-a-m-i-m-i (16ths)', tokens: ['B', 'g', 'b', 'e', 'b', 'g', 'b', 'g'], perBeat: 4, minRank: 3, how: 'A continuous sixteenth-note arpeggio in the classical-guitar style. Keep each finger close to its string.' },
  { name: 'Syncopated Travis (16ths)', tokens: ['B', 'g', 'A', 'b', 'B', 'e', 'A', 'b'], perBeat: 4, minRank: 4, how: 'The thumb alternates bass notes on every eighth note while the fingers fill every sixteenth in between: a fast, rolling Travis groove.' },
]

const fingerpicking = define({
  id: 'fingerpicking',
  name: 'Fingerpicking patterns',
  category: 'fingerpicking',
  minLevel: 'beginner',
  blurb: 'Thumb on the bass, fingers on the treble strings, over real chord progressions.',
  choices: ({ level }) => ({
    prog: PROGRESSIONS.filter((p) => p.minRank <= levelRank(level)),
    pattern: PICK_PATTERNS.filter((p) => p.minRank <= levelRank(level)),
  }),
  build: ({ prog, pattern }, { level, tuning }) => {
    const n = tuning.length
    const chords = prog.chords.map((c) => CHORD_SHAPES[c])
    const perBar = 4 * pattern.perBeat
    const notes = chords.flatMap((ch, ci) => {
      const bass = ch.frets.findIndex((f) => f !== null)
      const strOf: Record<PickToken, number> = { B: bass, A: bass <= 1 ? 2 : bass + 1, g: n - 3, b: n - 2, e: n - 1 }
      return range(0, perBar - 1).map((i) => {
        const tok = pattern.tokens[i % pattern.tokens.length]
        const s = strOf[tok]
        return at(tuning, s, ch.frets[s] ?? 0, ch.fingers[s], { stroke: TOKEN_STROKE[tok], chord: ci })
      })
    })
    const barre = chords.some((c) => c.barre)
    return {
      title: `${pattern.name} · ${prog.chords.join(' – ')}`,
      summary: 'A fingerstyle pattern over a chord progression. It builds picking-hand independence: the thumb keeps the bass going while the fingers play the treble strings.',
      steps: [
        `Chords: ${prog.chords.join(' → ')}, one bar (4 beats) each. Hold the whole chord shape for the full bar. The diagrams show the fingering.`,
        `Picking hand: ${pattern.how}`,
        'Letters under the tab are picking-hand fingers: p = thumb, i = index, m = middle, a = ring.',
        'Thumb takes the bass strings (low E, A, D); index rests on G, middle on B, ring on high e. Each finger "owns" a string.',
        'Change chords during the last note of the bar so that the next bass note lands right on beat 1.',
        countStep(pattern.perBeat),
      ],
      tips: [
        'Pluck with the fingertip moving in toward the palm, not pulling the string away from the guitar.',
        'Keep the thumb slightly ahead of the fingers (toward the neck) so they never collide.',
        ...(pattern.name.startsWith('Travis') ? ['Rest the side of your picking hand lightly on the bass strings by the bridge for the classic muted, thumping Travis bass.'] : []),
        ...(barre ? ['Barre chords: roll the index finger slightly onto its bony side and pull back with the arm instead of squeezing with the thumb.'] : []),
      ],
      notes,
      perBeat: pattern.perBeat,
      bpm: tempoFor(level, pattern.perBeat, 0.7),
      chords,
    }
  },
})

export const TEMPLATES: Template[] = [
  chromatic,
  permutation,
  spider,
  diagonal,
  anchor,
  stretch,
  trill,
  roll,
  legatoRun,
  scalePattern,
  scaleSequence,
  pickingBurst,
  threeNps,
  sixLoop,
  pedal,
  stringSkip,
  sweep,
  fingerpicking,
]

// ── Generator ─────────────────────────────────────────────────

export const templatesFor = (category: CategoryId, level: Level) =>
  TEMPLATES.filter((t) => t.category === category && levelRank(t.minLevel) <= levelRank(level))

/** A scale picked directly by the user (any scale in the library, any key). */
export interface ScalePick {
  id: string
  root: string
}

/** Scale-based exercise types that work for this scale at this level. */
export function templatesForScale(scaleId: string, level: Level): Template[] {
  const size = scaleById(scaleId).intervals.length
  return TEMPLATES.filter(
    (t) => t.scaleSizes && (t.scaleSizes === 'any' || t.scaleSizes.includes(size)) && levelRank(t.minLevel) <= levelRank(level),
  )
}

/** A template's choices, narrowed to one scale and key (with every position) when a scale is picked. */
function choicesFor(t: Template, ctx: Ctx, scale?: ScalePick): Choices {
  const c = t.choices(ctx)
  if (!scale) return c
  const positions = range(0, scaleById(scale.id).intervals.length - 1)
  return { ...c, scaleId: [scale.id], root: [scale.root], ...('index' in c ? { index: positions } : {}) }
}

const variationsOf = (t: Template, ctx: Ctx, scale?: ScalePick) =>
  Object.values(choicesFor(t, ctx, scale)).reduce((n, opts) => n * opts.length, 1)

/** How many distinct exercises a category (or one template) offers at a level. */
export function variationCount(category: CategoryId, level: Level, template?: string, tuning = STANDARD_TUNING): number {
  return templatesFor(category, level)
    .filter((t) => !template || t.id === template)
    .reduce((n, t) => n + variationsOf(t, { level, tuning }), 0)
}

export interface ExerciseRequest {
  category: CategoryId
  level: Level
  /**
   * Exercise number, 1…total. Every number is a different variation
   * and every variation has a number; out-of-range numbers wrap around.
   */
  number: number
  /** Template id; omit for "any exercise in the category". */
  template?: string
  /** Practise one scale in one key: replaces `category` with every scale-based exercise. */
  scale?: ScalePick
  tuning?: number[]
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/**
 * Spread consecutive numbers across the whole set (a bijection on 0…count-1),
 * so "next" gives a clearly different exercise instead of changing one detail.
 */
export function scatter(n: number, count: number): number {
  let step = Math.max(1, Math.round(count * 0.618))
  while (gcd(step, count) !== 1) step++
  return (n * step) % count
}

export function generateExercise({ category, level, number, template, scale, tuning = STANDARD_TUNING }: ExerciseRequest): Exercise {
  const ctx: Ctx = { level, tuning }
  const all = scale ? templatesForScale(scale.id, level) : templatesFor(category, level)
  const list = all.filter((t) => !template || t.id === template)
  const pool = list.length ? list : all
  const total = pool.reduce((n, t) => n + variationsOf(t, ctx, scale), 0)
  const num = mod(Math.floor(number) - 1, total) + 1
  // find the template that owns this index, then decode its choices (mixed radix)
  let index = scatter(num - 1, total)
  let t = pool[0]
  for (const cand of pool) {
    const size = variationsOf(cand, ctx, scale)
    if (index < size) {
      t = cand
      break
    }
    index -= size
  }
  const picked: Record<string, unknown> = {}
  for (const [k, opts] of Object.entries(choicesFor(t, ctx, scale))) {
    picked[k] = opts[index % opts.length]
    index = Math.floor(index / opts.length)
  }
  const body = t.build(picked as Picked<Choices>, ctx)
  const fretted = body.notes.map((n) => n.fret).filter((f) => f > 0)
  const extra = category === 'warmup' || category === 'strength' ? ['Stop if anything hurts. A warm-up should feel easy; strength comes from repetition, not strain.'] : []
  return {
    ...body,
    template: t.id,
    name: t.name,
    category: t.category,
    level,
    number: num,
    total,
    position: fretted.length ? [Math.min(...fretted), Math.max(...fretted)] : [0, 0],
    tips: [
      ...body.tips,
      ...extra,
      `Tempo: start at ${body.bpm.start} BPM. When you can play it cleanly three times in a row, go up 5 BPM. The goal is ${body.bpm.goal} BPM, and it is fine if that takes weeks.`,
    ],
  }
}
