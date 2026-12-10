import { describe, expect, it } from 'vitest'
import { BASS_STYLES, bassLine, chordSpans, DRUM_STYLES, drumLoop, grooveBar, grooveText, KEYS_STYLES, keysPart, loopSeconds, METERS, stepTime, voiceChord } from './loopKit'
import { mod } from './notes'

describe('time', () => {
  it('places steps in time, with swing on the off-beats only', () => {
    expect(stepTime(4, '4/4', 120)).toBeCloseTo(0.5)
    expect(stepTime(2, '4/4', 120, { unit: 8, ratio: 0.67 })).toBeCloseTo(0.25 + 0.17 * 0.5)
    expect(stepTime(4, '4/4', 120, { unit: 8, ratio: 0.67 })).toBeCloseTo(0.5)
    expect(stepTime(6, '6/8', 60)).toBeCloseTo(1)
    expect(loopSeconds(4, '4/4', 120)).toBe(8)
    expect(loopSeconds(2, '3/4', 90)).toBe(4)
  })
})

describe('drum grooves', () => {
  it('writes every groove as one full bar per voice', () => {
    for (const s of DRUM_STYLES)
      for (let g = 0; g < s.grooves; g++)
        for (const [voice, line] of Object.entries(grooveText(s.id, g))) {
          expect(line, `${s.id} ${g} ${voice}`).toHaveLength(METERS[s.meter].steps)
          expect(line).toMatch(/^[Xxog.]+$/)
        }
  })

  it('has a big library: many styles in many categories, each with endless variations', () => {
    expect(DRUM_STYLES.length).toBeGreaterThanOrEqual(25)
    expect(new Set(DRUM_STYLES.map((s) => s.category)).size).toBeGreaterThanOrEqual(7)
    const rock = new Set(Array.from({ length: 40 }, (_, v) => JSON.stringify(grooveBar({ style: 'rock', groove: 0, variation: v }))))
    expect(rock.size).toBeGreaterThan(30)
  })

  it('keeps the backbeat in every variation', () => {
    for (let v = 0; v < 50; v++) {
      const bar = grooveBar({ style: 'rock', groove: 0, variation: v })
      expect(bar.some((h) => h.voice === 'kick' && h.step === 0)).toBe(true)
      expect(bar.some((h) => h.voice === 'snare' && h.step === 4 && h.vel > 0.6)).toBe(true)
      expect(bar.some((h) => h.voice === 'snare' && h.step === 12 && h.vel > 0.6)).toBe(true)
      expect(bar.every((h) => h.step >= 0 && h.step < 16 && h.vel > 0 && h.vel <= 1)).toBe(true)
    }
  })

  it('repeats the groove over the loop, with a fill at the end and a crash at the start', () => {
    const plain = drumLoop({ style: 'pop', groove: 0, variation: 0, fill: false, crash: false }, 4)
    expect(plain.filter((h) => h.voice === 'snare')).toHaveLength(8)
    const filled = drumLoop({ style: 'pop', groove: 0, variation: 0, fill: true, crash: true }, 4)
    expect(filled.some((h) => h.voice === 'crash' && h.step === 0)).toBe(true)
    const lastBeat = filled.filter((h) => h.step >= 60)
    expect(lastBeat.some((h) => h.voice === 'snare' || h.voice.startsWith('tom'))).toBe(true)
    expect(Math.max(...filled.map((h) => h.step))).toBeLessThan(64)
  })
})

describe('chords over the loop', () => {
  it('gives each chord an equal share of the loop, on the beat', () => {
    expect(chordSpans('Am F C G', '4/4', 4).map((s) => [s.start, s.end])).toEqual([[0, 16], [16, 32], [32, 48], [48, 64]])
    expect(chordSpans('C G', '4/4', 4).map((s) => [s.start, s.end])).toEqual([[0, 32], [32, 64]])
    expect(chordSpans('C G Am F C G F C', '4/4', 4).map((s) => s.end - s.start)).toEqual([8, 8, 8, 8, 8, 8, 8, 8])
    expect(chordSpans('D A', '3/4', 2).map((s) => [s.start, s.end])).toEqual([[0, 12], [12, 24]])
    expect(chordSpans('', '4/4', 4)).toEqual([])
  })
})

describe('bass and keys', () => {
  const spans = chordSpans('Am F C G7', '4/4', 4)

  it('plays bass notes of each chord, in the bass register, inside the chord they belong to', () => {
    for (const style of BASS_STYLES)
      for (const seed of [1, 2, 3]) {
        const line = bassLine(style.id, spans, '4/4', seed)
        expect(line.length, style.id).toBeGreaterThan(0)
        for (const n of line) {
          expect(n.midis[0]).toBeGreaterThanOrEqual(24)
          expect(n.midis[0]).toBeLessThanOrEqual(64)
          const span = spans.find((s) => n.step >= s.start && n.step < s.end)!
          expect(n.step + n.len).toBeLessThanOrEqual(span.end)
        }
        // every chord starts on its root, except the reggae style that leaves beat 1 empty
        if (style.id !== 'reggae') for (const s of spans) expect(mod(line.find((n) => n.step === s.start)!.midis[0], 12)).toBe(s.root)
      }
  })

  it('plays the chord tones on the keys, moving smoothly between chords', () => {
    for (const style of KEYS_STYLES) {
      const part = keysPart(style.id, spans, '4/4', 4)
      expect(part.length, style.id).toBeGreaterThan(0)
      for (const n of part) {
        const span = spans.find((s) => n.step >= s.start && n.step < s.end)!
        for (const m of n.midis) expect(span.pcs).toContain(mod(m, 12))
      }
    }
    const c = voiceChord([0, 4, 7], null)
    const f = voiceChord([5, 9, 0], c)
    expect(Math.abs(f.reduce((a, b) => a + b) / 3 - c.reduce((a, b) => a + b) / 3)).toBeLessThan(4)
  })

  it('works in 3/4 and 6/8', () => {
    for (const meter of ['3/4', '6/8'] as const) {
      const s = chordSpans('D G A D', meter, 4)
      expect(bassLine('walking', s, meter, 1).length).toBeGreaterThan(0)
      expect(keysPart('oompah', s, meter, 1).every((n) => n.step < s[s.length - 1].end)).toBe(true)
    }
  })
})
