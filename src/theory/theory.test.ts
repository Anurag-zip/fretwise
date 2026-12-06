import { describe, expect, it } from 'vitest'
import { degreeSemis, fmt, noteToMidi, scaleLabels, spell } from './notes'
import { SCALES } from './scales'
import { chordsThatFit, diatonicChords, CHORD_TYPES } from './chords'
import { buildPattern } from './patterns'
import { TUNINGS, tuningMidis } from './tunings'

const notesOf = (root: string, id: string) => {
  const s = SCALES.find((x) => x.id === id)!
  return scaleLabels(s.intervals, s.labels).map((l) => spell(root, l))
}

describe('spelling', () => {
  it('spells major keys with one letter per degree', () => {
    expect(notesOf('C', 'ionian')).toEqual(['C', 'D', 'E', 'F', 'G', 'A', 'B'])
    expect(notesOf('F', 'ionian')).toEqual(['F', 'G', 'A', 'Bb', 'C', 'D', 'E'])
    expect(notesOf('F#', 'ionian')).toEqual(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#'])
    expect(notesOf('Eb', 'ionian')).toEqual(['Eb', 'F', 'G', 'Ab', 'Bb', 'C', 'D'])
  })
  it('spells modes and minor scales', () => {
    expect(notesOf('A', 'aeolian')).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G'])
    expect(notesOf('C', 'dorian')).toEqual(['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'])
    expect(notesOf('F', 'lydian')).toEqual(['F', 'G', 'A', 'B', 'C', 'D', 'E'])
    expect(notesOf('A', 'harmonic-minor')).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G#'])
    expect(notesOf('E', 'phrygian-dom')).toEqual(['E', 'F', 'G#', 'A', 'B', 'C', 'D'])
  })
  it('spells pentatonic and blues scales', () => {
    expect(notesOf('A', 'minor-pent')).toEqual(['A', 'C', 'D', 'E', 'G'])
    expect(notesOf('A', 'blues')).toEqual(['A', 'C', 'D', 'Eb', 'E', 'G'])
    expect(notesOf('G', 'major-pent')).toEqual(['G', 'A', 'B', 'D', 'E'])
  })
  it('degree labels', () => {
    expect(scaleLabels([0, 2, 4, 6, 7, 9, 11])).toEqual(['1', '2', '3', '#4', '5', '6', '7'])
    expect(scaleLabels([0, 1, 3, 5, 6, 8, 10])).toEqual(['1', 'b2', 'b3', '4', 'b5', 'b6', 'b7'])
    expect(degreeSemis('#11')).toBe(18)
  })
  it('formats accidentals', () => {
    expect(fmt('Bb')).toBe('B♭')
    expect(fmt('F#')).toBe('F♯')
    expect(fmt('Bbb')).toBe('B𝄫')
  })
})

describe('scale catalogue integrity', () => {
  it('every scale has sorted unique intervals starting at 0 and matching labels', () => {
    for (const s of SCALES) {
      expect(s.intervals[0], s.id).toBe(0)
      expect(new Set(s.intervals).size, s.id).toBe(s.intervals.length)
      expect([...s.intervals].sort((a, b) => a - b), s.id).toEqual(s.intervals)
      const labels = scaleLabels(s.intervals, s.labels)
      labels.forEach((l, i) => expect(((degreeSemis(l) % 12) + 12) % 12, `${s.id} ${l}`).toBe(s.intervals[i]))
    }
  })
  it('ids are unique', () => {
    expect(new Set(SCALES.map((s) => s.id)).size).toBe(SCALES.length)
  })
})

describe('chords', () => {
  it('diatonic triads of C major', () => {
    const tri = diatonicChords(notesOf('C', 'ionian')).filter((c) => !c.seventh)
    expect(tri.map((c) => c.roman)).toEqual(['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'])
    expect(tri.map((c) => c.root + c.symbol)).toEqual(['C', 'Dm', 'Em', 'F', 'G', 'Am', 'B°'])
  })
  it('diatonic sevenths of C major', () => {
    const sev = diatonicChords(notesOf('C', 'ionian')).filter((c) => c.seventh)
    expect(sev.map((c) => c.roman)).toEqual(['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7'])
  })
  it('harmonic minor has a major V', () => {
    const tri = diatonicChords(notesOf('A', 'harmonic-minor')).filter((c) => !c.seventh)
    expect(tri[4].root + tri[4].symbol).toBe('E')
    expect(tri[2].symbol).toBe('+')
  })
  it('finds chords that fit a pentatonic', () => {
    const fit = chordsThatFit(notesOf('A', 'minor-pent')).map((c) => c.root + c.symbol)
    expect(fit).toContain('Am')
    expect(fit).toContain('C')
    expect(fit).toContain('Am7')
  })
  it('chord formulas are valid', () => {
    for (const c of CHORD_TYPES) for (const l of c.formula) expect(() => degreeSemis(l)).not.toThrow()
  })
})

describe('patterns', () => {
  const std = tuningMidis(TUNINGS[0])
  const aMinPent = [9, 0, 2, 4, 7]
  it('box 1 of A minor pentatonic is at frets 5–8', () => {
    const p = buildPattern('box', 0, std, aMinPent, 24).filter((n) => n.fret < 12)
    expect(p.map((n) => n.fret).sort((a, b) => a - b)[0]).toBe(5)
    expect(Math.max(...p.map((n) => n.fret))).toBe(8)
    expect(p.length).toBe(12)
  })
  it('3nps pattern has 3 notes on each string', () => {
    const cMaj = [0, 2, 4, 5, 7, 9, 11]
    const p = buildPattern('nps3', 0, std, cMaj, 24).filter((n) => n.midi < 100)
    const firstOctave = p.slice(0, 18)
    for (let s = 0; s < 6; s++) expect(firstOctave.filter((n) => n.string === s).length).toBe(3)
  })
  it('tunings parse', () => {
    for (const t of TUNINGS) expect(t.notes.map(noteToMidi).every((m) => m > 20 && m < 80)).toBe(true)
  })
})

import { detectPitch } from '../audio/pitch'
describe('pitch detection', () => {
  const sr = 44100
  const synth = (f: number) => {
    const b = new Float32Array(4096)
    for (let i = 0; i < b.length; i++) {
      const t = i / sr
      // guitar-like: strong harmonics
      b[i] = 0.4 * Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t) + 0.2 * Math.sin(6 * Math.PI * f * t)
    }
    return b
  }
  for (const f of [82.41, 110, 146.83, 196, 246.94, 329.63, 73.42, 61.74]) {
    it(`detects ${f} Hz within 3 cents`, () => {
      const r = detectPitch(synth(f), sr)!
      expect(Math.abs(1200 * Math.log2(r.freq / f))).toBeLessThan(3)
    })
  }
  it('ignores silence', () => expect(detectPitch(new Float32Array(4096), sr)).toBeNull())
})

describe('pattern span', () => {
  it('ignores the octave repeat', async () => {
    const { patternSpan } = await import('./patterns')
    const std = tuningMidis(TUNINGS[0])
    const p = buildPattern('box', 0, std, [9, 0, 2, 4, 7], 24)
    expect(patternSpan(p)).toEqual({ lo: 5, hi: 8 })
    expect(p.some((n) => n.octave === 1)).toBe(true)
  })
})
