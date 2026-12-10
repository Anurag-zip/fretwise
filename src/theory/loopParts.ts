// More looper instruments as data: guitars, ukulele, banjo, mandolin, harp, orchestra, mallets and
// synths. Each instrument voices the chords its own way (a guitar shape, ukulele re-entrant tuning,
// a banjo with its drone string…) and offers the playing styles that suit it: strums, fingerpicking,
// rolls, tremolo, arpeggios, stabs, held chords, a counter-line or a seeded melody.
// Pure functions, no audio. Tested in loopParts.test.ts.

import { mod } from './notes'
import { rng } from './random'
import { METERS, type ChordSpan, type Meter, type NoteEvent, type PartStyle } from './loopKit'

export type InstrumentId =
  | 'acoustic'
  | 'nylon'
  | 'electric'
  | 'crunch'
  | 'ukulele'
  | 'banjo'
  | 'mandolin'
  | 'harp'
  | 'strings'
  | 'brass'
  | 'flute'
  | 'choir'
  | 'marimba'
  | 'vibes'
  | 'glock'
  | 'kalimba'
  | 'steelpan'
  | 'lead'
  | 'arpsynth'

type Voicing = 'guitar' | 'ukulele' | 'banjo' | 'mandolin' | 'close' | 'wide'

export interface InstrumentDef {
  id: InstrumentId
  name: string
  group: string
  about: string
  /** Style ids from PART_STYLES, the first is the default. */
  styles: string[]
  voicing: Voicing
  /** Semitones added to a close voicing (around middle C). */
  shift?: number
  /** Lowest and highest note for lines and melodies. */
  range: [number, number]
}

export const INSTRUMENTS: InstrumentDef[] = [
  { id: 'acoustic', name: 'Acoustic guitar', group: 'Guitars', about: 'Steel strings: strummed, picked or arpeggiated.', styles: ['strum-pop', 'strum-8ths', 'strum-down', 'ballad', 'chucks', 'travis', 'arp-up', 'arp-updown'], voicing: 'guitar', range: [52, 79] },
  { id: 'nylon', name: 'Classical guitar', group: 'Guitars', about: 'Soft nylon strings, for fingerpicking and bossa nova.', styles: ['travis', 'bossa', 'arp-up', 'arp-updown', 'ballad', 'strum-down'], voicing: 'guitar', range: [52, 79] },
  { id: 'electric', name: 'Electric guitar (clean)', group: 'Guitars', about: 'A clean electric: funk scratching, off-beat chops, arpeggios.', styles: ['arp-updown', 'funk', 'chops', 'strum-8ths', 'strum-pop', 'arp-up', 'held'], voicing: 'guitar', range: [52, 84] },
  { id: 'crunch', name: 'Electric guitar (drive)', group: 'Guitars', about: 'Overdriven power chords: palm-muted 8ths and big hits.', styles: ['power8', 'power-hits', 'strum-8ths', 'strum-down', 'chops'], voicing: 'guitar', range: [52, 84] },
  { id: 'ukulele', name: 'Ukulele', group: 'Folk strings', about: 'Re-entrant G-C-E-A tuning: bright, happy strums.', styles: ['strum-pop', 'chucks', 'strum-8ths', 'strum-down', 'travis', 'arp-up'], voicing: 'ukulele', range: [60, 81] },
  { id: 'banjo', name: 'Banjo', group: 'Folk strings', about: 'Open-G banjo with its high drone string: bluegrass rolls.', styles: ['roll', 'roll-back', 'travis', 'strum-8ths'], voicing: 'banjo', range: [55, 79] },
  { id: 'mandolin', name: 'Mandolin', group: 'Folk strings', about: 'Paired strings: tremolo, chops and quick arpeggios.', styles: ['tremolo', 'chops', 'strum-8ths', 'arp-up'], voicing: 'mandolin', range: [55, 84] },
  { id: 'harp', name: 'Harp', group: 'Folk strings', about: 'Flowing arpeggios across the whole range.', styles: ['arp-fast', 'arp-up', 'arp-updown', 'held'], voicing: 'wide', range: [48, 88] },
  { id: 'strings', name: 'String section', group: 'Orchestra', about: 'Violins, violas and cellos: held chords, short bows, a line.', styles: ['held', 'spiccato', 'stabs', 'line', 'melody'], voicing: 'wide', range: [55, 84] },
  { id: 'brass', name: 'Brass section', group: 'Orchestra', about: 'Trumpets and trombones: punchy stabs and swells.', styles: ['stabs', 'held', 'spiccato', 'line', 'melody'], voicing: 'close', range: [53, 79] },
  { id: 'flute', name: 'Flute', group: 'Orchestra', about: 'A breathy lead for melodies and long notes.', styles: ['melody', 'line', 'arp-up'], voicing: 'close', shift: 12, range: [72, 93] },
  { id: 'choir', name: 'Choir', group: 'Orchestra', about: '"Aah" voices holding the chords or singing a line.', styles: ['held', 'line'], voicing: 'wide', range: [55, 79] },
  { id: 'marimba', name: 'Marimba', group: 'Mallets & bells', about: 'Warm wooden bars: arpeggios and bouncing chords.', styles: ['arp-updown', 'arp-up', 'arp-fast', 'melody', 'spiccato'], voicing: 'close', range: [55, 84] },
  { id: 'vibes', name: 'Vibraphone', group: 'Mallets & bells', about: 'Metal bars with a gentle shimmer: jazz and lounge.', styles: ['held', 'arp-up', 'melody', 'stabs'], voicing: 'close', range: [57, 84] },
  { id: 'glock', name: 'Glockenspiel', group: 'Mallets & bells', about: 'Tiny bright bells high above the band.', styles: ['melody', 'arp-up', 'arp-fast'], voicing: 'close', shift: 24, range: [79, 100] },
  { id: 'kalimba', name: 'Kalimba', group: 'Mallets & bells', about: 'Thumb piano: soft plucked tines.', styles: ['arp-updown', 'arp-up', 'melody', 'travis'], voicing: 'close', shift: 12, range: [60, 86] },
  { id: 'steelpan', name: 'Steel pan', group: 'Mallets & bells', about: 'Caribbean steel drum.', styles: ['melody', 'arp-up', 'spiccato'], voicing: 'close', shift: 12, range: [60, 86] },
  { id: 'lead', name: 'Synth lead', group: 'Synths', about: 'A singing synth for melodies.', styles: ['melody', 'line'], voicing: 'close', shift: 12, range: [64, 88] },
  { id: 'arpsynth', name: 'Synth arpeggiator', group: 'Synths', about: 'A plucky synth running up and down the chord.', styles: ['arp-fast', 'arp-up', 'arp-updown', 'spiccato', 'held'], voicing: 'close', range: [55, 84] },
]

export const INSTRUMENT_GROUPS = [...new Set(INSTRUMENTS.map((i) => i.group))]
export const instrumentDef = (id: string) => INSTRUMENTS.find((i) => i.id === id) ?? INSTRUMENTS[0]

export const PART_STYLES: PartStyle[] = [
  { id: 'strum-pop', name: 'Pop strum', about: 'Down, down-up, up-down-up: the strum behind countless songs.' },
  { id: 'strum-8ths', name: '8th-note strum', about: 'Down-up on every 8th note, accents on the beat.' },
  { id: 'strum-down', name: 'Down strums', about: 'One strong down-strum on every beat.' },
  { id: 'ballad', name: 'Ballad strum', about: 'A long strum on 1, then a light down-up on 3.' },
  { id: 'chucks', name: 'Strum with chucks', about: 'Muted, percussive "chucks" on 2 and 4.' },
  { id: 'travis', name: 'Fingerpicking', about: 'The thumb alternates bass notes, the fingers fill in on the off-beats.' },
  { id: 'bossa', name: 'Bossa nova', about: 'Bass on 1 and 3 with syncopated chords on top.' },
  { id: 'funk', name: 'Funk scratch', about: 'Busy 16ths: short chords and muted scratches.' },
  { id: 'chops', name: 'Off-beat chops', about: 'Short chords on the off-beats: reggae, ska, bluegrass.' },
  { id: 'power8', name: 'Palm-muted 8ths', about: 'Chugging power chords on every 8th note.' },
  { id: 'power-hits', name: 'Power-chord hits', about: 'Big ringing power chords on the pushes.' },
  { id: 'roll', name: 'Forward roll', about: 'Thumb, index, middle round and round, with the drone string.' },
  { id: 'roll-back', name: 'Backward roll', about: 'The roll the other way: middle, index, thumb.' },
  { id: 'tremolo', name: 'Tremolo', about: 'The top notes picked fast and evenly, like a sustained note.' },
  { id: 'arp-up', name: 'Arpeggio up', about: 'The chord one note at a time, upwards.' },
  { id: 'arp-updown', name: 'Arpeggio up and down', about: 'Up and back down through the chord.' },
  { id: 'arp-fast', name: 'Fast arpeggio', about: '16th notes over two octaves.' },
  { id: 'held', name: 'Held chords', about: 'Each chord held for its whole length.' },
  { id: 'spiccato', name: 'Short pulses', about: 'Short chords on every 8th note.' },
  { id: 'stabs', name: 'Stabs', about: 'Short, punchy chords on the syncopations.' },
  { id: 'line', name: 'Long notes', about: 'One held note per chord, moving smoothly: a counter-line.' },
  { id: 'melody', name: 'Melody', about: 'A new melody from the chord tones every time you ask.' },
]

export const partStyle = (id: string) => PART_STYLES.find((s) => s.id === id) ?? PART_STYLES[0]

// ── Voicings ──────────────────────────────────────────────────

const interval = (span: ChordSpan, ...names: string[]) => {
  for (const n of names) if (span.tones[n] !== undefined) return mod(span.tones[n] - span.root, 12)
  return null
}

/** A six-string open-position shape: root low, then 5th, root (or 7th), 3rd, 5th, root. */
export function guitarVoicing(span: ChordSpan): number[] {
  const r = 40 + mod(span.root - 4, 12)
  const third = interval(span, '3', 'b3', '4', '2') ?? 4
  const fifth = interval(span, '5', 'b5', '#5') ?? 7
  const seventh = interval(span, 'b7', '7', '6')
  const notes = [r, r + fifth, seventh !== null ? r + seventh : r + 12, r + 12 + third, r + 12 + fifth, r + 24]
  return notes.filter((m) => m <= 76)
}

/** Root, fifth and octave, low on the neck. */
export const powerVoicing = (span: ChordSpan) => {
  const r = 40 + mod(span.root - 4, 12)
  return [r, r + (interval(span, '5', 'b5', '#5') ?? 7), r + 12]
}

/** One note per string: the lowest fret (0–4) on each string that plays a chord tone, making sure the root and 3rd are there. */
function fretted(open: number[], span: ChordSpan): number[] {
  const pcs = span.pcs
  const choices = open.map((o) => [0, 1, 2, 3, 4, 5].map((f) => o + f).filter((m) => pcs.includes(mod(m, 12))))
  const pick = choices.map((c) => c[0] ?? 0)
  const third = span.tones['3'] ?? span.tones.b3
  for (const needed of [span.root, third]) {
    if (needed === undefined || pick.some((m) => mod(m, 12) === needed)) continue
    // move the string whose current note is doubled most, if it can reach the missing tone
    for (let s = open.length - 1; s >= 0; s--) {
      const alt = choices[s].find((m) => mod(m, 12) === needed)
      const doubled = pick.filter((m) => mod(m, 12) === mod(pick[s], 12)).length > 1
      if (alt !== undefined && doubled) {
        pick[s] = alt
        break
      }
    }
  }
  return pick.map((m, s) => (m || open[s]))
}

/** Ukulele G4 C4 E4 A4, in string order (the G is above the C: re-entrant). */
export const ukuleleVoicing = (span: ChordSpan) => fretted([67, 60, 64, 69], span)
/** Banjo D3 G3 B3 D4 fretted, then the open high g drone (5th string). */
export const banjoVoicing = (span: ChordSpan) => [...fretted([50, 55, 59, 62], span), 67]
/** Mandolin G3 D4 A4 E5. */
export const mandolinVoicing = (span: ChordSpan) => fretted([55, 62, 69, 76], span)

/** Close voicing around middle C, near the previous chord. */
export function closeVoicing(pcs: number[], previous: number[] | null): number[] {
  const base = pcs.map((p) => 60 + p).sort((a, b) => a - b)
  const inversions = base.map((_, i) => [...base.slice(i), ...base.slice(0, i).map((m) => m + 12)].map((m) => (m > 76 ? m - 12 : m)).sort((a, b) => a - b))
  if (!previous) return inversions[0]
  const centre = avg(previous)
  return inversions.reduce((best, v) => (Math.abs(avg(v) - centre) < Math.abs(avg(best) - centre) ? v : best))
}
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length

/** Open voicing for strings, choir and harp: root, 5th, 3rd an octave up, root two octaves up. */
export function wideVoicing(span: ChordSpan): number[] {
  const r = 48 + mod(span.root, 12)
  const third = interval(span, '3', 'b3', '4', '2') ?? 4
  const fifth = interval(span, '5', 'b5', '#5') ?? 7
  const seventh = interval(span, 'b7', '7')
  return [r, r + fifth, r + 12 + third, ...(seventh !== null ? [r + 12 + seventh] : []), r + 24]
}

function voice(def: InstrumentDef, span: ChordSpan, prev: number[] | null): number[] {
  switch (def.voicing) {
    case 'guitar':
      return guitarVoicing(span)
    case 'ukulele':
      return ukuleleVoicing(span)
    case 'banjo':
      return banjoVoicing(span)
    case 'mandolin':
      return mandolinVoicing(span)
    case 'wide':
      return wideVoicing(span)
    default: {
      const pcs = span.pcs.length > 3 ? span.pcs.filter((p, i) => i === 0 || p !== span.tones['5']).slice(0, 4) : span.pcs
      return closeVoicing(pcs, prev).map((m) => m + (def.shift ?? 0))
    }
  }
}

/** Every chord tone of a span inside a range, low to high. */
const tonesIn = (span: ChordSpan, [lo, hi]: [number, number]) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((m) => span.pcs.includes(mod(m, 12)))

// rhythms for a melody bar: [step, length]
const MELODY_RHYTHMS: Record<number, [number, number][][]> = {
  16: [
    [[0, 4], [4, 2], [6, 2], [8, 6], [14, 2]],
    [[0, 6], [6, 2], [8, 4], [12, 4]],
    [[2, 2], [4, 2], [6, 4], [10, 2], [12, 4]],
    [[0, 3], [3, 3], [6, 2], [8, 8]],
    [[0, 2], [2, 2], [4, 4], [8, 2], [10, 2], [12, 4]],
  ],
  12: [
    [[0, 4], [4, 4], [8, 4]],
    [[0, 6], [6, 2], [8, 4]],
    [[0, 8], [8, 4]],
    [[0, 3], [3, 3], [6, 6]],
  ],
}

/**
 * The part for one instrument track over the loop. `octave` moves everything up or down.
 * Notes have a strum direction when they are strummed, and `muted` for percussive chucks.
 */
export function instrumentPart(instrument: InstrumentId, styleId: string, spans: ChordSpan[], meter: Meter, seed: number, octave = 0): NoteEvent[] {
  const def = instrumentDef(instrument)
  const style = def.styles.includes(styleId) ? styleId : def.styles[0]
  const rand = rng(seed * 6007 + style.length * 31 + instrument.length)
  const { steps, beatSteps } = METERS[meter]
  const triple = steps === 12 && beatSteps === 6
  const out: NoteEvent[] = []
  let prev: number[] | null = null
  let last = def.range[0] + Math.round((def.range[1] - def.range[0]) / 2)
  // melodies reuse the same rhythm per bar until the chord changes, so they sound like phrases
  const rhythms = MELODY_RHYTHMS[steps] ?? MELODY_RHYTHMS[16]

  spans.forEach((span, si) => {
    const v = voice(def, span, prev)
    prev = v
    const length = span.end - span.start
    const add = (st: number, midis: number[], len: number, vel: number, extra: Partial<NoteEvent> = {}) => {
      if (st >= 0 && st < length && midis.length) out.push({ step: span.start + st, midis: midis.map((m) => m + octave * 12), len: Math.max(1, Math.min(len, length - st)), vel, ...extra })
    }
    const bars = (f: (at: number) => void) => {
      for (let at = 0; at < length; at += steps) f(at)
    }
    const top = v.slice(-4)
    const bass = v[0]
    // the thumb alternates between the two lowest strings
    const altBass = v[1] ?? v[0]

    switch (style) {
      case 'strum-pop':
        bars((at) => {
          const hits: [number, 'down' | 'up'][] = triple ? [[0, 'down'], [4, 'down'], [5, 'up'], [6, 'down'], [10, 'down'], [11, 'up']] : steps === 12 ? [[0, 'down'], [4, 'down'], [6, 'up'], [8, 'down'], [10, 'up']] : [[0, 'down'], [4, 'down'], [6, 'up'], [10, 'up'], [12, 'down'], [14, 'up']]
          hits.forEach(([st, dir], k) => add(at + st, dir === 'up' ? top : v, (hits[k + 1]?.[0] ?? steps) - st, k === 0 ? 0.85 : dir === 'up' ? 0.5 : 0.68, { strum: dir }))
        })
        break
      case 'strum-8ths':
        for (let st = 0; st < length; st += 2) add(st, st % 4 ? top : v, 2, st % beatSteps === 0 ? 0.78 : 0.5, { strum: st % 4 ? 'up' : 'down' })
        break
      case 'strum-down':
        for (let st = 0; st < length; st += beatSteps) add(st, v, beatSteps, st % steps === 0 ? 0.85 : 0.68, { strum: 'down' })
        break
      case 'ballad':
        bars((at) => {
          add(at, v, steps / 2, 0.8, { strum: 'down' })
          if (!triple && steps === 16) {
            add(at + 8, v, 2, 0.6, { strum: 'down' })
            add(at + 10, top, 4, 0.45, { strum: 'up' })
            add(at + 14, top, 2, 0.45, { strum: 'up' })
          } else add(at + steps / 2, top, steps / 2, 0.5, { strum: 'up' })
        })
        break
      case 'chucks':
        bars((at) => {
          const pattern: [number, 'down' | 'up', boolean][] = steps === 16 ? [[0, 'down', false], [4, 'down', true], [6, 'up', false], [8, 'down', false], [10, 'up', false], [12, 'down', true], [14, 'up', false]] : [[0, 'down', false], [4, 'down', true], [6, 'up', false], [8, 'down', true], [10, 'up', false]]
          pattern.forEach(([st, dir, muted], k) => add(at + st, dir === 'up' ? top : v, muted ? 1 : (pattern[k + 1]?.[0] ?? steps) - st, muted ? 0.7 : dir === 'up' ? 0.5 : 0.72, { strum: dir, muted }))
        })
        break
      case 'travis':
        for (let st = 0; st < length; st += beatSteps) {
          const b = st / beatSteps
          add(st, [b % 2 ? altBass : bass], beatSteps * 2, 0.72)
          if (b === 0) add(st, [v[v.length - 1]], beatSteps, 0.6)
          add(st + beatSteps / 2, [top[(b + 1) % top.length] ?? v[v.length - 1]], beatSteps, 0.55)
        }
        break
      case 'bossa':
        bars((at) => {
          add(at, [bass], steps / 2, 0.7)
          add(at + steps / 2, [altBass], steps / 2, 0.65)
          const chords = steps === 16 ? [0, 3, 6, 10, 12] : [0, 3, 8]
          chords.forEach((st) => add(at + st, top, 2, 0.5))
        })
        break
      case 'funk':
        bars((at) => {
          const sets = [[0, 3, 6, 10, 11, 14], [0, 2, 6, 7, 10, 12, 15], [0, 4, 6, 9, 12, 14]]
          const set = steps === 16 ? sets[Math.floor(rand() * sets.length)] : [0, 3, 6, 9]
          for (let st = 0; st < steps; st++) {
            if (set.includes(st)) add(at + st, top, 1, st % 4 === 0 ? 0.75 : 0.62, { strum: st % 2 ? 'up' : 'down' })
            else if (rand() < 0.5) add(at + st, top, 1, 0.35, { strum: st % 2 ? 'up' : 'down', muted: true })
          }
        })
        break
      case 'chops':
        for (let st = 0; st < length; st += beatSteps) add(st + beatSteps / 2, top.map((m) => (m < 60 ? m + 12 : m)), 1, 0.68, { strum: 'down' })
        break
      case 'power8':
        for (let st = 0; st < length; st += 2) add(st, powerVoicing(span), st % beatSteps === 0 ? 2 : 1, st % beatSteps === 0 ? 0.8 : 0.6, { strum: 'down' })
        break
      case 'power-hits':
        bars((at) => {
          const hits = steps === 16 ? [[0, 6], [6, 4], [10, 6]] : [[0, 6], [6, 6]]
          hits.forEach(([st, len], k) => add(at + st, powerVoicing(span), len, k === 0 ? 0.9 : 0.75, { strum: 'down' }))
        })
        break
      case 'roll':
      case 'roll-back': {
        // the banjo voicing ends with the drone string; index into the strings
        const order = style === 'roll' ? [1, 3, 4, 1, 3, 4, 1, 3] : [3, 2, 0, 3, 2, 0, 4, 2]
        for (let st = 0, k = 0; st < length; st += 2, k++) add(st, [v[order[k % order.length] % v.length]], 3, st % beatSteps === 0 ? 0.75 : 0.58)
        break
      }
      case 'tremolo':
        for (let st = 0; st < length; st++) add(st, top.slice(-2), 1, st % beatSteps === 0 ? 0.62 : 0.45)
        break
      case 'arp-up':
      case 'arp-updown': {
        const line = style === 'arp-up' ? v : [...v, ...v.slice(1, -1).reverse()]
        for (let st = 0, k = 0; st < length; st += 2, k++) add(st, [line[k % line.length]], 4, st % beatSteps === 0 ? 0.7 : 0.55)
        break
      }
      case 'arp-fast': {
        const up = [...v, ...v.map((m) => m + 12)].filter((m) => m <= def.range[1] + 7)
        const line = [...up, ...up.slice(1, -1).reverse()]
        for (let st = 0; st < length; st++) add(st, [line[st % line.length]], 2, st % beatSteps === 0 ? 0.68 : 0.5)
        break
      }
      case 'spiccato':
        for (let st = 0; st < length; st += 2) add(st, v, 1, st % beatSteps === 0 ? 0.7 : 0.5)
        break
      case 'stabs':
        bars((at) => {
          const sets = steps === 16 ? [[0, 6, 14], [2, 6, 10], [0, 3, 6, 11]] : [[0, 3, 8], [2, 6]]
          sets[Math.floor(rand() * sets.length)].forEach((st) => add(at + st, v, 2, 0.75))
        })
        break
      case 'line': {
        const tones = tonesIn(span, def.range)
        // guide tones (3rds and 7ths) first, then the nearest
        const guide = tones.filter((m) => [span.tones['3'], span.tones.b3, span.tones.b7, span.tones['7']].includes(mod(m, 12)))
        const pool = guide.length ? guide : tones
        last = pool.reduce((best, m) => (Math.abs(m - last) < Math.abs(best - last) ? m : best), pool[0])
        add(0, [last], length, 0.6)
        break
      }
      case 'melody': {
        const tones = tonesIn(span, def.range)
        if (!tones.length) break
        const lastSpan = si === spans.length - 1
        bars((at) => {
          const rhythm = rhythms[Math.floor(rand() * rhythms.length)]
          rhythm.forEach(([st, len], k) => {
            const finalNote = lastSpan && at + steps >= length && k === rhythm.length - 1
            let note: number
            if (finalNote) {
              // end the loop on the root
              const roots = tones.filter((m) => mod(m, 12) === span.root)
              note = roots.reduce((best, m) => (Math.abs(m - last) < Math.abs(best - last) ? m : best), roots[0] ?? tones[0])
            } else {
              // a step to one of the nearest chord tones, sometimes a leap
              const near = [...tones].sort((a, b) => Math.abs(a - last) - Math.abs(b - last)).filter((m) => m !== last)
              const pickFrom = rand() < 0.8 ? near.slice(0, 3) : near.slice(0, 6)
              note = pickFrom[Math.floor(rand() * pickFrom.length)] ?? tones[0]
            }
            last = note
            add(at + st, [note], len, st % beatSteps === 0 ? 0.72 : 0.6)
          })
        })
        break
      }
      default:
        // held
        add(0, v, length, 0.6)
    }
  })
  return out.sort((a, b) => a.step - b.step)
}
