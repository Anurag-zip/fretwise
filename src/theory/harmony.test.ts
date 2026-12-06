import { describe, expect, it } from 'vitest'
import { CIRCLE_MAJOR, circleIndex, circleStep, keySignature, majorScaleNotes, relatedKeys, relativeMajor, relativeMinor } from './circle'
import { chordsInKey, exampleSolo } from './jam'
import { mod, pcOf } from './notes'
import { chordIndexAtBeat, chordScale, decodeChords, encodeChords, isDiatonic, palette, PRESETS, romanString, scaleOptions, toBacking, validKey, type KeyMode } from './progressions'
import { scaleById } from './scales'

describe('circle of fifths', () => {
  it('goes up a perfect 5th at every step', () => {
    CIRCLE_MAJOR.forEach((k, i) => expect(mod(pcOf(CIRCLE_MAJOR[(i + 1) % 12]) - pcOf(k), 12), k).toBe(7))
  })

  it('gives each key its signature, in the standard order', () => {
    expect(keySignature('C')).toEqual({ count: 0, accidentals: [] })
    expect(keySignature('G')).toEqual({ count: 1, accidentals: ['F#'] })
    expect(keySignature('A')).toEqual({ count: 3, accidentals: ['F#', 'C#', 'G#'] })
    expect(keySignature('F#').accidentals).toEqual(['F#', 'C#', 'G#', 'D#', 'A#', 'E#'])
    expect(keySignature('F')).toEqual({ count: -1, accidentals: ['Bb'] })
    expect(keySignature('Db').count).toBe(-5)
    expect(keySignature('Gb').accidentals).toEqual(['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'])
    // one more sharp (or one less flat) for every step clockwise
    CIRCLE_MAJOR.slice(0, 6).forEach((k, i) => expect(keySignature(k).count).toBe(i))
    CIRCLE_MAJOR.slice(7).forEach((k, i) => expect(keySignature(k).count).toBe(i - 5))
  })

  it('spells major scales with one of each letter', () => {
    for (const k of CIRCLE_MAJOR) expect(new Set(majorScaleNotes(k).map((n) => n[0])).size, k).toBe(7)
  })

  it('finds relative and related keys', () => {
    expect(relativeMinor('C')).toBe('A')
    expect(relativeMinor('Eb')).toBe('C')
    expect(relativeMinor('F#')).toBe('D#')
    expect(relativeMajor('E')).toBe('G')
    expect(relatedKeys('C')).toEqual({ subdominant: 'F', dominant: 'G', minors: ['D', 'A', 'E'] })
    expect(circleIndex('Gb')).toBe(circleIndex('F#'))
    expect(circleStep('C', -1)).toBe('F')
    expect(circleStep('F', 1)).toBe('C')
  })
})

describe('chord progressions', () => {
  const modes: KeyMode[] = ['major', 'minor']

  it('builds the seven diatonic chords of each key from its own notes', () => {
    for (const mode of modes)
      for (const sevenths of [false, true])
        for (const key of ['C', 'Eb', 'F#']) {
          const chords = palette(mode, sevenths).filter((c) => c.diatonic)
          expect(chords).toHaveLength(7)
          const scale = scaleById(mode === 'major' ? 'ionian' : 'aeolian')
          const keyPcs = new Set(scale.intervals.map((i) => mod(pcOf(key) + i, 12)))
          for (const c of chordsInKey(toBacking({ key, mode, chords: chords.map((x) => ({ ...x, beats: 4 })) }), key))
            for (const t of c.tones) expect(keyPcs.has(t.pc), `${key} ${mode} ${c.name} ${t.note}`).toBe(true)
        }
  })

  it('gives every chord a scale that contains all its chord tones', () => {
    for (const mode of modes)
      for (const sevenths of [false, true])
        for (const p of palette(mode, sevenths)) {
          const [c] = chordsInKey(toBacking({ key: 'C', mode, chords: [{ degree: p.degree, type: p.type, beats: 4 }] }), 'C')
          const s = scaleById(chordScale(mode, p.degree, p.type))
          const pcs = new Set(s.intervals.map((i) => mod(pcOf(c.root) + i, 12)))
          for (const t of c.tones) expect(pcs.has(t.pc), `${mode} ${p.roman}: ${s.id} misses ${t.note}`).toBe(true)
        }
  })

  it('names chords with Roman numerals', () => {
    expect(romanString({ chords: [{ degree: '1', type: 'major', beats: 4 }, { degree: '5', type: 'major', beats: 4 }, { degree: '6', type: 'minor', beats: 4 }, { degree: '4', type: 'major', beats: 4 }] })).toBe('I – V – vi – IV')
    expect(palette('minor', false).find((c) => c.degree === 'b7')?.roman).toBe('♭VII')
    expect(isDiatonic('major', { degree: 'b7', type: 'major' })).toBe(false)
    expect(isDiatonic('minor', { degree: 'b7', type: 'major' })).toBe(true)
  })

  it('has presets made of valid chords and whole bars', () => {
    expect(new Set(PRESETS.map((p) => p.id)).size).toBe(PRESETS.length)
    for (const p of PRESETS) {
      expect(p.chords.reduce((n, c) => n + c.beats, 0) % 4, p.id).toBe(0)
      expect(decodeChords(encodeChords(p.chords)), p.id).toEqual(p.chords)
      expect(() => chordsInKey(toBacking(p), p.key), p.id).not.toThrow()
    }
    expect(PRESETS.find((p) => p.id === 'blues')!.chords.reduce((n, c) => n + c.beats, 0)).toBe(48)
  })

  it('suggests scales that exist, with one safe choice first', () => {
    for (const p of PRESETS) {
      const opts = scaleOptions(p)
      expect(opts[0].role, p.id).toBe('safe')
      for (const o of opts) expect(scaleById(o.scale).id, p.id).toBe(o.scale)
    }
    expect(scaleOptions(PRESETS.find((p) => p.id === 'andalusian')!).map((o) => o.scale)).toContain('harmonic-minor')
  })

  it('can generate an example solo over every preset, with every scale option', () => {
    for (const p of PRESETS) {
      const b = toBacking(p)
      for (const opt of b.options) {
        const solo = exampleSolo(b, p.key, opt, 0, 1)
        expect(solo.slots.length, `${p.id} ${opt.scale}`).toBeGreaterThan(0)
        expect(solo.slots.some((n) => n !== null), `${p.id} ${opt.scale}`).toBe(true)
      }
    }
  })

  it('knows which chord sounds on each beat', () => {
    const chords = [{ beats: 4 }, { beats: 2 }, { beats: 8 }]
    expect([0, 3, 4, 5, 6, 13, 99].map((b) => chordIndexAtBeat(chords, b))).toEqual([0, 0, 1, 1, 2, 2, 2])
  })

  it('reads progressions from a URL and ignores anything invalid', () => {
    expect(decodeChords('1.major.4,b7.7.2')).toEqual([{ degree: '1', type: 'major', beats: 4 }, { degree: 'b7', type: '7', beats: 2 }])
    expect(decodeChords('8.major.4,1.nope.4,1.major.0,1.major.99,,x')).toEqual([])
    expect(decodeChords(null)).toEqual([])
    expect(validKey('Bb')).toBe('Bb')
    expect(validKey('H')).toBe('C')
    expect(validKey('<script>', 'G')).toBe('G')
  })
})
