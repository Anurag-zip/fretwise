import { describe, expect, it } from 'vitest'
import { chordSpans, METERS, type Meter } from './loopKit'
import { banjoVoicing, guitarVoicing, INSTRUMENTS, instrumentPart, mandolinVoicing, PART_STYLES, powerVoicing, ukuleleVoicing } from './loopParts'
import { mod } from './notes'

const span = (chord: string) => chordSpans(chord, '4/4', 1)[0]

describe('instrument catalogue', () => {
  it('has many instruments, each with known styles and a sensible range', () => {
    expect(INSTRUMENTS.length).toBeGreaterThanOrEqual(15)
    expect(new Set(INSTRUMENTS.map((i) => i.id)).size).toBe(INSTRUMENTS.length)
    const styles = new Set(PART_STYLES.map((s) => s.id))
    for (const i of INSTRUMENTS) {
      expect(i.styles.length, i.id).toBeGreaterThan(0)
      for (const s of i.styles) expect(styles.has(s), `${i.id} ${s}`).toBe(true)
      expect(i.range[0]).toBeLessThan(i.range[1])
    }
  })
})

describe('voicings', () => {
  it('voices a guitar chord with the root in the bass and only chord tones', () => {
    for (const c of ['E', 'Am', 'C', 'G7', 'Bm7b5', 'F#m']) {
      const s = span(c)
      const v = guitarVoicing(s)
      expect(mod(v[0], 12), c).toBe(s.root)
      expect(v.every((m) => s.pcs.includes(mod(m, 12))), c).toBe(true)
      expect(v[0]).toBeGreaterThanOrEqual(40)
      expect(Math.max(...v)).toBeLessThanOrEqual(76)
    }
    expect(powerVoicing(span('D')).map((m) => m - powerVoicing(span('D'))[0])).toEqual([0, 7, 12])
  })

  it('fingers ukulele, mandolin and banjo chords on their real tunings, with the root and 3rd', () => {
    for (const c of ['C', 'G', 'Am', 'F', 'D7', 'Em']) {
      const s = span(c)
      const third = s.tones['3'] ?? s.tones.b3
      for (const [v, open] of [
        [ukuleleVoicing(s), [67, 60, 64, 69]],
        [mandolinVoicing(s), [55, 62, 69, 76]],
        [banjoVoicing(s).slice(0, 4), [50, 55, 59, 62]],
      ] as const) {
        v.forEach((m, i) => {
          expect(m - open[i], `${c} string ${i}`).toBeGreaterThanOrEqual(0)
          expect(m - open[i]).toBeLessThanOrEqual(5)
        })
        const pcs = v.map((m) => mod(m, 12))
        expect(pcs, c).toContain(s.root)
        expect(pcs, c).toContain(third)
      }
    }
    // C on a ukulele is the famous 0-0-0-3
    expect(ukuleleVoicing(span('C'))).toEqual([67, 60, 64, 72])
    // the banjo's 5th string always rings its open high g
    expect(banjoVoicing(span('D')).at(-1)).toBe(67)
  })
})

describe('instrument parts', () => {
  const meters: Meter[] = ['4/4', '3/4', '6/8']

  it('plays every style of every instrument inside the loop, in every meter', () => {
    for (const meter of meters) {
      const spans = chordSpans('Am F C G7', meter, 4)
      const total = 4 * METERS[meter].steps
      for (const inst of INSTRUMENTS)
        for (const style of inst.styles) {
          const part = instrumentPart(inst.id, style, spans, meter, 3)
          expect(part.length, `${inst.id} ${style} ${meter}`).toBeGreaterThan(0)
          for (const n of part) {
            expect(n.step).toBeGreaterThanOrEqual(0)
            expect(n.step + n.len, `${inst.id} ${style}`).toBeLessThanOrEqual(total)
            expect(n.vel).toBeGreaterThan(0)
            expect(n.vel).toBeLessThanOrEqual(1)
            expect(n.midis.length).toBeGreaterThan(0)
          }
        }
    }
  })

  it('only plays chord tones of the chord sounding at the time (drones aside)', () => {
    const spans = chordSpans('C Am F G', '4/4', 4)
    for (const inst of INSTRUMENTS.filter((i) => i.id !== 'banjo'))
      for (const style of inst.styles)
        for (const n of instrumentPart(inst.id, style, spans, '4/4', 7)) {
          const s = spans.find((x) => n.step >= x.start && n.step < x.end)!
          for (const m of n.midis) expect(s.pcs, `${inst.id} ${style} ${s.name}`).toContain(mod(m, 12))
        }
  })

  it('strums up on the high strings and down across all of them', () => {
    const part = instrumentPart('acoustic', 'strum-pop', chordSpans('G', '4/4', 1), '4/4', 1)
    const down = part.find((n) => n.strum === 'down')!
    const up = part.find((n) => n.strum === 'up')!
    expect(down.midis.length).toBe(6)
    expect(up.midis.length).toBe(4)
    expect(instrumentPart('ukulele', 'chucks', chordSpans('C', '4/4', 1), '4/4', 1).some((n) => n.muted)).toBe(true)
  })

  it('makes a new melody for each variation, ending the loop on the root', () => {
    const spans = chordSpans('Am F C G', '4/4', 4)
    const melodies = new Set(Array.from({ length: 10 }, (_, seed) => JSON.stringify(instrumentPart('flute', 'melody', spans, '4/4', seed))))
    expect(melodies.size).toBeGreaterThan(8)
    const last = instrumentPart('flute', 'melody', spans, '4/4', 4).at(-1)!
    expect(mod(last.midis[0], 12)).toBe(spans[3].root)
  })

  it('moves the part by octaves and falls back to the default style for an unknown one', () => {
    const spans = chordSpans('C', '4/4', 1)
    const base = instrumentPart('harp', 'held', spans, '4/4', 1)
    const up = instrumentPart('harp', 'held', spans, '4/4', 1, 1)
    expect(up[0].midis).toEqual(base[0].midis.map((m) => m + 12))
    expect(instrumentPart('banjo', 'no-such-style', spans, '4/4', 1)).toEqual(instrumentPart('banjo', 'roll', spans, '4/4', 1))
  })
})
