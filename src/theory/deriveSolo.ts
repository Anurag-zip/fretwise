// Example solos for the Chords → scales tool: a new one for every seed, built from the
// approach (which scale over which chord) and the fretboard view (where on the neck).
// Pure functions, tested in deriveSolo.test.ts.

import { boxPositions, choiceLabels, keyPcs as keyPcsOf, type Analysis, type Approach } from './derive'
import { STANDARD_TUNING, type ExNote } from './exercises'
import { mod, pcOf } from './notes'
import { allNotes } from './patterns'
import { rng } from './random'

/** Where the solo moves: the same choices as the tool's fretboard views. */
export type SoloRegion = 'neck' | 'box' | 'boxes' | 'chords'

/** Melodic phrases in eighth notes, or fast runs in 16th notes or 16th-note triplets. */
export type SoloStyle = 'melodic' | 'fast' | 'shred'

/** Notes per beat for each style. */
export const STYLE_PER_BEAT: Record<SoloStyle, number> = { melodic: 2, fast: 4, shred: 6 }

export interface SoloNote {
  bar: number
  slot: number
  note: string
  /** Degree in the scale used over that bar ("1", "b3"…). */
  degree: string
  /** A note of the chord playing under it. */
  chordTone: boolean
  /** A note that is not in the key (the scale changed for this chord). */
  changed: boolean
}

export interface DerivedSolo {
  /** One entry per slot (`perBeat` slots a beat), null = rest or held note. */
  slots: (ExNote | null)[]
  perBeat: number
  beatsPerBar: number
  /** Index into the analysis' chords, one per bar. */
  barChords: number[]
  /** The fret range the hand is in, one per bar. */
  windows: [number, number][]
  notes: SoloNote[]
  /** What the solo does, in plain words. */
  summary: string[]
}

// one bar: positive = a note lasting n eighths, negative = a rest of n eighths
const RHYTHMS: Record<number, { opening: number[][]; middle: number[][]; ending: number[][] }> = {
  8: {
    opening: [[2, 2, 2, 2], [-2, 1, 1, 2, 2], [-1, 1, 1, 1, 4], [3, 1, 2, 2], [1, 1, 2, 4], [-2, 2, 1, 1, 2]],
    middle: [[1, 1, 1, 1, 2, 2], [2, 1, 1, 4], [1, 1, 2, 1, 1, 2], [3, 1, 1, 1, 2], [2, 2, 1, 1, 2], [1, 1, 1, 1, 1, 1, 2]],
    ending: [[2, 2, 4], [1, 1, 2, 4], [-2, 2, 4], [2, 1, 1, 4], [3, 1, 4]],
  },
  4: {
    opening: [[2, 2], [-1, 1, 2], [1, 1, 2], [-2, 2]],
    middle: [[1, 1, 1, 1], [2, 1, 1], [1, 1, 2], [3, 1]],
    ending: [[4], [1, 1, 2], [-2, 2], [2, 2]],
  },
}
const CONTOURS = [[1, 1, -1], [-1, -1, 1], [2, -1, -1], [-2, 1, 1], [1, 2, -1], [-1, -2, 1], [1, -1, 1], [-1, 1, -1]]

/** How strongly each approach aims for the chord's own notes. */
const AIM: Record<Approach['id'], number> = { pentatonic: 0.45, 'key-scale': 0.55, targets: 1, follow: 1, 'chord-pent': 0.9 }

const REGION_TEXT: Record<SoloRegion, string> = {
  neck: 'Moves along the whole neck',
  box: 'Stays in one box',
  boxes: 'Travels through the five boxes',
  chords: 'Stays in box 1 and lands on the notes of each chord',
}

/**
 * A solo over the analysed chords. Same inputs and seed, same solo; change the seed for a new one.
 * It is built in 4-bar phrases (statement, answer, development, ending), each bar using the
 * approach's scale for its chord, with bends, slides, hammer-ons and vibrato.
 */
export function deriveSolo(a: Analysis, approach: Approach, region: SoloRegion, box: number, beats: number, seed: number, style: SoloStyle = 'melodic', maxFret = 17): DerivedSolo {
  const rand = rng(seed * 9973 + box * 131 + region.length * 17 + approach.id.length + STYLE_PER_BEAT[style] * 7919)
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)]

  // bars: one chord per bar (two bars for 8-beat chords); short progressions are played round twice or more
  const beatsPerBar = Math.min(4, beats)
  const barsPerChord = beats / beatsPerBar
  const progBars = a.chords.length * barsPerChord
  const passes = Math.max(1, Math.min(4, Math.ceil(8 / progBars)))
  const totalBars = progBars * passes
  const barChords = Array.from({ length: totalBars }, (_, b) => Math.floor((b % progBars) / barsPerChord))
  const perBar = beatsPerBar * 2

  const windows = barWindows(a, region, box, totalBars, barChords, maxFret, rand)
  const slots: (ExNote | null)[] = []
  const notes: SoloNote[] = []
  const keyPcs = new Set(keyPcsOf(a.key))
  let cur: number | null = null
  let prev: ExNote | null = null
  let motif: { rhythm: number[]; contour: number[] } | null = null
  let lastRun: Run | null = null

  for (let bar = 0; bar < totalBars; bar++) {
    const ci = barChords[bar]
    const chord = a.chords[ci]
    const scale = approach.choices[ci]
    const labels = choiceLabels(scale)
    const tones = chord.tones.map((t) => t.pc)
    const strong = chord.tones.filter((t) => ['1', '3', 'b3', '5'].includes(t.label)).map((t) => t.pc)
    const changed = scale.changes.map((c) => pcOf(c.to))
    const pool = notePool(scale.pcs, windows[bar], maxFret)
    const idxOf = (midi: number) => nearestIndex(pool, midi)
    /** The pool index nearest `from` whose note passes `ok`, avoiding `skip` (the note just played) when it can. */
    const nearestWhere = (from: number, ok: (pc: number) => boolean, skip = -1) => {
      let best = -1
      pool.forEach((n, j) => {
        if (j !== skip && ok(mod(n.midi, 12)) && (best < 0 || Math.abs(j - from) < Math.abs(best - from))) best = j
      })
      return best < 0 ? from : best
    }
    const aim = region === 'chords' ? 1 : AIM[approach.id]
    // the last note: the chord's root, or its 3rd or 5th when the scale has no root (C major pentatonic over F)
    const ending = pool.some((n) => mod(n.midi, 12) === tones[0]) ? (pc: number) => pc === tones[0] : (pc: number) => strong.includes(pc)
    const phrasePos = bar % 4
    const last = bar === totalBars - 1
    const record = (n: ExNote, dur: number) => {
      slots.push(n, ...Array<null>(dur - 1).fill(null))
      const pc = mod(n.midi, 12)
      const li = scale.pcs.indexOf(pc)
      notes.push({ bar, slot: slots.length - dur, note: scale.notes[li], degree: labels[li], chordTone: tones.includes(pc), changed: !keyPcs.has(pc) })
      cur = n.midi
      prev = n
    }

    if (style !== 'melodic') {
      // fast: one run per bar, starting on a chord note; phrase ends hold a chord note for the last beat
      const perBeat = STYLE_PER_BEAT[style]
      const hold = phrasePos === 3 || last ? perBeat : 0
      const runLen = beatsPerBar * perBeat - hold
      const start = nearestWhere(cur === null ? Math.floor(pool.length / 3) : idxOf(cur), (pc) => strong.includes(pc))
      const choices = RUNS.filter((r) => r !== lastRun && (r !== 'sixes' || perBeat === 6) && (r !== 'fours' || perBeat === 4))
      const run = choices[Math.floor(rand() * choices.length)]
      lastRun = run
      const path = runPath(run, start, runLen, pool, pool.flatMap((n, j) => (tones.includes(mod(n.midi, 12)) ? [j] : [])))
      if (approach.id === 'follow' && changed.length && runLen >= 4) path[Math.floor(runLen / 2)] = nearestWhere(path[Math.floor(runLen / 2)], (pc) => changed.includes(pc))
      // a run that doesn't stop on a held note still ends on a chord note
      if (!hold) path[runLen - 1] = nearestWhere(path[runLen - 1], (pc) => tones.includes(pc), path[runLen - 2])
      path.forEach((j, m) => {
        const n = pool[j]
        const note: ExNote = { string: n.string, fret: n.fret, midi: n.midi, finger: null, stroke: m % 2 ? 'up' : 'down' }
        // fast players slur notes on one string: hammer-ons going up, pull-offs coming down
        if (m > 0 && prev && prev.string === n.string && prev.fret !== n.fret && Math.abs(prev.fret - n.fret) <= 4 && rand() < 0.6) {
          note.tech = n.fret > prev.fret ? 'h' : 'p'
          delete note.stroke
        } else if (m === 0 && bar > 0 && windowsDiffer(windows[bar], windows[bar - 1]) && prev && prev.string === n.string && n.fret > prev.fret) note.tech = '/'
        record(note, 1)
      })
      if (hold) {
        const j = nearestWhere(path[runLen - 1], (pc) => (last ? ending(pc) : strong.includes(pc)), path[runLen - 1])
        const n = pool[j]
        record({ string: n.string, fret: n.fret, midi: n.midi, finger: null, vibrato: true }, hold)
      }
      continue
    }
    const sets = RHYTHMS[perBar]
    let rhythm: number[]
    let contour: number[]
    if (last) {
      rhythm = pick(sets.ending)
      contour = pick(CONTOURS)
    } else if (phrasePos === 0 || !motif) {
      rhythm = pick(sets.opening)
      contour = pick(CONTOURS)
      motif = { rhythm, contour }
    } else if (phrasePos === 1) {
      // the answer: the same rhythm, the shape turned upside down
      rhythm = motif.rhythm
      contour = motif.contour.map((s) => -s)
    } else if (phrasePos === 2) {
      rhythm = pick(sets.middle)
      contour = pick(CONTOURS)
    } else {
      rhythm = pick(sets.ending)
      contour = pick(CONTOURS)
    }

    let i: number = cur === null ? Math.floor(pool.length / 3) : idxOf(cur)
    const count = rhythm.filter((d) => d > 0).length
    // over a chord that changes the scale, play its new note once (approach 4)
    const showChange = approach.id === 'follow' && changed.length > 0 && count >= 3 ? 1 + Math.floor(rand() * (count - 2)) : -1
    let k = 0
    for (const d of rhythm) {
      if (d < 0) {
        slots.push(...Array<null>(-d).fill(null))
        continue
      }
      const first = k === 0
      const final = k === count - 1
      const before = i
      const phraseEnd = phrasePos === 1 || phrasePos === 3 || last
      if (first) {
        i = rand() < aim ? nearestWhere(i, (pc) => strong.includes(pc)) : clamp(i + pick([-1, 1, 2, -2]), pool.length)
      } else if (k === showChange) {
        i = nearestWhere(i, (pc) => changed.includes(pc))
      } else {
        const leap = rand() < 0.12 ? 3 * Math.sign(contour[(k - 1) % contour.length]) : 0
        i = clamp(i + (leap || contour[(k - 1) % contour.length]), pool.length)
        // no note three times running, and rarely twice
        if (i === before && (rand() < 0.75 || k > 1)) i = clamp(i + (i === 0 ? 1 : i === pool.length - 1 ? -1 : rand() < 0.5 ? -1 : 1), pool.length)
        if (final && (phraseEnd || rand() < aim)) i = nearestWhere(i, (pc) => (last ? ending(pc) : strong.includes(pc)), last ? -1 : before)
      }
      // a long note must belong to the chord, or it sounds sour
      if (d >= 3 && !tones.includes(mod(pool[i].midi, 12))) i = nearestWhere(i, (pc) => tones.includes(pc), before)

      const n = pool[i]
      let note: ExNote = { string: n.string, fret: n.fret, midi: n.midi, finger: null }
      if (final && d >= 3) {
        note.vibrato = true
        const below = n.fret - 2
        if (phraseEnd && !last && n.string >= 2 && below >= 1 && scale.pcs.includes(mod(n.midi - 2, 12)) && rand() < 0.7) {
          note = { ...note, fret: below, tech: 'b', bend: 2 }
        }
      } else if (d >= 4) note.vibrato = true
      if (prev && !note.tech && prev.string === note.string && prev.fret !== note.fret && slots[slots.length - 1] === prev) {
        // legato between quick neighbouring notes on one string
        if (Math.abs(prev.fret - note.fret) <= 3 && rand() < 0.5) note.tech = note.fret > prev.fret ? 'h' : 'p'
      } else if (first && bar > 0 && windowsDiffer(windows[bar], windows[bar - 1]) && prev && prev.string === note.string && note.fret > prev.fret && !note.tech) {
        note.tech = '/'
      }
      slots.push(note, ...Array<null>(d - 1).fill(null))
      const pc = mod(n.midi, 12)
      const li = scale.pcs.indexOf(pc)
      notes.push({ bar, slot: slots.length - d, note: scale.notes[li], degree: labels[li], chordTone: tones.includes(pc), changed: !keyPcs.has(pc) })
      cur = n.midi
      prev = note
      k++
    }
  }

  return { slots, perBeat: STYLE_PER_BEAT[style], beatsPerBar, barChords, windows, notes, summary: summarise(a, approach, region, windows, style) }
}

// ── Helpers ───────────────────────────────────────────────────

const clamp = (i: number, len: number) => Math.max(0, Math.min(len - 1, i))

/** Patterns for fast runs. */
type Run = 'scale' | 'threes' | 'fours' | 'sixes' | 'pedal' | 'arpeggio'
const RUNS: Run[] = ['scale', 'threes', 'fours', 'sixes', 'pedal', 'arpeggio']
const RUN_TEXT: Record<Run, string> = {
  scale: 'straight runs through the whole position',
  threes: 'groups of three',
  fours: 'groups of four',
  sixes: 'groups of six',
  pedal: 'pedal-note licks',
  arpeggio: 'arpeggios of each chord',
}

/** Bounces an index back off the ends of 0…len-1, so a run turns round instead of stopping. */
function bounce(x: number, len: number) {
  if (len <= 1) return 0
  const period = 2 * (len - 1)
  const m = mod(x, period)
  return m < len ? m : period - m
}

/** The pool indexes of a fast run of `n` notes from `start`, heading away from the nearer end. */
function runPath(run: Run, start: number, n: number, pool: unknown[], chordIdx: number[]): number[] {
  const len = pool.length
  const dir = start < len / 2 ? 1 : -1
  const at = (k: number) => {
    switch (run) {
      case 'threes':
        return start + dir * (Math.floor(k / 3) + (k % 3))
      case 'fours':
        return start + dir * (Math.floor(k / 4) + (k % 4))
      case 'sixes':
        // six notes in a row, then start again two notes further on
        return start + dir * (2 * Math.floor(k / 6) + (k % 6))
      case 'pedal':
        // alternate a chord note with a line that climbs away from it
        return k % 2 === 0 ? start : start + dir * (1 + Math.floor(k / 2))
      case 'arpeggio':
        if (chordIdx.length >= 2) {
          const from = chordIdx.reduce((b, j, i) => (Math.abs(j - start) < Math.abs(chordIdx[b] - start) ? i : b), 0)
          return chordIdx[bounce(from + dir * k, chordIdx.length)]
        }
        return start + dir * k
      default:
        return start + dir * k
    }
  }
  return Array.from({ length: n }, (_, k) => bounce(at(k), len))
}
const windowsDiffer = (x: [number, number], y: [number, number]) => x[0] !== y[0] || x[1] !== y[1]

/** The scale's notes inside a fret window, one position per pitch, low to high. */
function notePool(pcs: number[], [lo, hi]: [number, number], maxFret: number) {
  for (let widen = 0; widen <= maxFret; widen += 2) {
    const a = Math.max(0, lo - widen)
    const b = Math.min(maxFret, hi + widen)
    const mid = (a + b) / 2
    const byMidi = new Map<number, { string: number; fret: number; midi: number }>()
    for (const n of allNotes(STANDARD_TUNING, new Set(pcs), maxFret)) {
      if (n.fret < a || n.fret > b) continue
      const old = byMidi.get(n.midi)
      if (!old || Math.abs(n.fret - mid) < Math.abs(old.fret - mid)) byMidi.set(n.midi, n)
    }
    const pool = [...byMidi.values()].sort((x, y) => x.midi - y.midi)
    if (pool.length >= 6) return pool
  }
  return allNotes(STANDARD_TUNING, new Set(pcs), maxFret).sort((x, y) => x.midi - y.midi)
}

function nearestIndex(pool: { midi: number }[], midi: number) {
  let best = 0
  pool.forEach((n, i) => {
    if (Math.abs(n.midi - midi) < Math.abs(pool[best].midi - midi)) best = i
  })
  return best
}

/** The fret window of each bar, for the chosen region. */
function barWindows(a: Analysis, region: SoloRegion, box: number, bars: number, barChords: number[], maxFret: number, rand: () => number): [number, number][] {
  const boxes = boxPositions(a.key, maxFret)
  // the five boxes plus their copies an octave up, in order up the neck
  const all = [...boxes, ...boxes.map((b) => ({ ...b, lo: b.lo + 12, hi: b.hi + 12 }))].filter((b) => b.hi <= maxFret).sort((x, y) => x.lo - y.lo)
  const win = (b: { lo: number; hi: number }): [number, number] => [b.lo, b.hi]
  const box1 = boxes.find((b) => b.box === 1) ?? boxes[0]
  if (region === 'box') return Array.from({ length: bars }, () => win(boxes[Math.min(box, boxes.length - 1)]))
  if (region === 'chords') return Array.from({ length: bars }, () => win(box1))

  const out: [number, number][] = []
  if (region === 'boxes') {
    // one box per chord, up through the five boxes and back down
    const five = boxes.slice(0, 5)
    const cycle = [...five, ...five.slice(1, -1).reverse()]
    let step = -1
    for (let b = 0; b < bars; b++) {
      if (b === 0 || barChords[b] !== barChords[b - 1] || b % 2 === 0) step++
      out.push(win(cycle[step % cycle.length]))
    }
    return out
  }
  // whole neck: start low, climb to the top around three quarters of the way, come back to the middle
  let pos = 0
  for (let b = 0; b < bars; b++) {
    if (b % 2 === 0) {
      const t = b / Math.max(1, bars - 1)
      const shape = t < 0.75 ? t / 0.75 : 1 - (t - 0.75) / 0.5
      const target = Math.round(shape * (all.length - 1))
      pos = Math.max(0, Math.min(all.length - 1, target + (rand() < 0.3 ? (rand() < 0.5 ? -1 : 1) : 0)))
    }
    out.push(win(all[pos]))
  }
  return out
}

function summarise(a: Analysis, approach: Approach, region: SoloRegion, windows: [number, number][], style: SoloStyle): string[] {
  const lo = Math.min(...windows.map((w) => w[0]))
  const hi = Math.max(...windows.map((w) => w[1]))
  const where =
    region === 'box' || region === 'chords'
      ? `${REGION_TEXT[region]}: frets ${windows[0][0]}–${windows[0][1]}.`
      : `${REGION_TEXT[region]}: from fret ${lo} up to fret ${hi}, sliding from one position to the next.`
  const scales = [...new Set(approach.choices.map((c) => c.name))]
  const what = scales.length === 1 ? `Uses only ${scales[0]}.` : `Changes scale with the chords: ${a.chords.map((c, i) => `${approach.choices[i].name} over ${c.name}`).filter((s, i, xs) => xs.indexOf(s) === i).join(', ')}.`
  const how =
    style === 'melodic'
      ? 'Built in 4-bar phrases: an idea, its answer, a development and an ending on a chord note.'
      : `${style === 'fast' ? 'Fast: 16th notes (4 a beat)' : 'Very fast: 16th-note triplets (6 a beat)'}, mixing ${RUNS.filter((r) => (r !== 'sixes' || style === 'shred') && (r !== 'fours' || style === 'fast')).map((r) => RUN_TEXT[r]).join(', ')}. Each bar starts on a chord note, and every 4th bar stops on one.`
  return [where, what, how]
}
