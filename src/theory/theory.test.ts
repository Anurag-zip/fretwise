import { describe, expect, it } from 'vitest'
import { degreeSemis, fmt, noteToMidi, pcOf, scaleLabels, spell } from './notes'
import { SCALES, scaleById } from './scales'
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

import {
  CATEGORIES,
  CHORD_SHAPES,
  LEVELS,
  STANDARD_TUNING,
  arpeggioShape,
  generateExercise,
  levelRank,
  scaleRun,
  scatter,
  templatesFor,
  templatesForScale,
  variationCount,
} from './exercises'

describe('practice exercises', () => {
  const every = function* () {
    for (const c of CATEGORIES)
      for (const l of LEVELS)
        for (const t of templatesFor(c.id, l.id))
          for (let number = 1; number <= 12; number++) yield generateExercise({ category: c.id, level: l.id, number, template: t.id })
  }

  it('offers at least one exercise type in every category at every level', () => {
    for (const c of CATEGORIES) for (const l of LEVELS) expect(templatesFor(c.id, l.id).length).toBeGreaterThan(0)
  })

  it('only produces playable notes', () => {
    for (const ex of every()) {
      expect(ex.notes.length, ex.title).toBeGreaterThan(3)
      for (const n of ex.notes) {
        expect(n.string).toBeGreaterThanOrEqual(0)
        expect(n.string).toBeLessThan(6)
        expect(n.fret).toBeGreaterThanOrEqual(0)
        expect(n.fret).toBeLessThanOrEqual(24)
        expect(n.midi).toBe(STANDARD_TUNING[n.string] + n.fret)
        if (n.finger !== null) expect(n.finger === 0, `${ex.title}: open string ⇔ finger 0`).toBe(n.fret === 0)
        if (n.finger !== null) expect(n.finger).toBeLessThanOrEqual(4)
      }
      expect(ex.bpm.start).toBeGreaterThanOrEqual(40)
      expect(ex.bpm.goal).toBeGreaterThan(ex.bpm.start)
      expect(ex.bpm.goal).toBeLessThanOrEqual(300)
      expect(ex.steps.length).toBeGreaterThan(2)
    }
  })

  it('is deterministic: the same number gives the same exercise', () => {
    const a = generateExercise({ category: 'speed', level: 'advanced', number: 42 })
    const b = generateExercise({ category: 'speed', level: 'advanced', number: 42 })
    expect(b).toEqual(a)
    const titles = new Set(Array.from({ length: 20 }, (_, i) => generateExercise({ category: 'scales', level: 'expert', number: i + 1 }).title))
    expect(titles.size).toBeGreaterThan(15)
  })

  it('numbers 1…total reach every variation exactly once', () => {
    for (const l of LEVELS) {
      const total = variationCount('warmup', l.id)
      const seen = new Set<string>()
      for (let number = 1; number <= total; number++) {
        const ex = generateExercise({ category: 'warmup', level: l.id, number })
        expect(ex.number).toBe(number)
        expect(ex.total).toBe(total)
        seen.add(JSON.stringify([ex.template, ex.perBeat, ex.notes]))
      }
      expect(seen.size).toBe(total)
    }
    // out-of-range numbers wrap instead of failing
    const total = variationCount('legato', 'beginner')
    expect(generateExercise({ category: 'legato', level: 'beginner', number: total + 1 }).number).toBe(1)
  })

  it('can practise every scale in the library, in any key', () => {
    for (const s of SCALES)
      for (const root of ['C', 'F#', 'Bb'])
        for (const level of ['beginner', 'expert'] as const) {
          const types = templatesForScale(s.id, level)
          expect(types.some((t) => t.id === 'scale-pattern'), s.id).toBe(true)
          for (const t of types) {
            const ex = generateExercise({ category: 'scales', level, number: 1, template: t.id, scale: { id: s.id, root } })
            expect(ex.template).toBe(t.id)
            expect(ex.scale).toEqual({ id: s.id, root })
            const pcs = new Set(s.intervals.map((i) => (pcOf(root) + i) % 12))
            for (const n of ex.notes) {
              expect(pcs.has(n.midi % 12), `${ex.title}`).toBe(true)
              expect(n.fret).toBeGreaterThanOrEqual(0)
              expect(n.fret).toBeLessThanOrEqual(24)
            }
          }
        }
    // every position of the scale is offered (7 positions × subdivisions for a 7-note scale)
    const all = generateExercise({ category: 'scales', level: 'beginner', number: 1, template: 'scale-pattern', scale: { id: 'harmonic-minor', root: 'C#' } })
    expect(all.total).toBe(7)
  })

  it('scale runs go up and back down the chosen position', () => {
    const run = scaleRun(STANDARD_TUNING, 'minor-pent', 'A', 0, 'box')
    expect(run).toHaveLength(12 + 11)
    expect(run[0]).toMatchObject({ string: 0, fret: 5, finger: 1, stroke: 'down' })
    expect(run[11]).toMatchObject({ string: 5, fret: 8, finger: 4 })
    expect(run.at(-1)).toEqual(run[0])
  })

  it('scatter is a permutation', () => {
    for (const count of [1, 2, 10, 224, 1000]) {
      const out = new Set(Array.from({ length: count }, (_, i) => scatter(i, count)))
      expect(out.size).toBe(count)
    }
  })

  it('scale exercises stay inside their scale', () => {
    for (const ex of every()) {
      if (!ex.scale || ex.scale.id === 'chromatic') continue
      const pcs = new Set(scaleById(ex.scale.id).intervals.map((i) => (pcOf(ex.scale!.root) + i) % 12))
      for (const n of ex.notes) expect(pcs.has(n.midi % 12), `${ex.title}: ${n.midi}`).toBe(true)
    }
  })

  it('legato runs pick only the first note on each string', () => {
    const ex = generateExercise({ category: 'legato', level: 'advanced', number: 3, template: 'legato-run' })
    ex.notes.forEach((n, i) => {
      const newString = i === 0 || ex.notes[i - 1].string !== n.string
      expect(Boolean(n.stroke)).toBe(newString)
      expect(Boolean(n.tech)).toBe(!newString)
    })
  })

  it('fingerpicking follows the chord shapes', () => {
    for (const shape of Object.values(CHORD_SHAPES)) expect(shape.frets).toHaveLength(6)
    const ex = generateExercise({ category: 'fingerpicking', level: 'intermediate', number: 7 })
    for (const n of ex.notes) expect(ex.chords![n.chord!].frets[n.string]).toBe(n.fret)
    // one bar (4 beats) per chord
    expect(ex.notes.length).toBe(ex.chords!.length * 4 * ex.perBeat)
  })

  it('open chord shapes contain the right notes', () => {
    const tones: Record<string, number[]> = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10], sus2: [0, 2, 7], sus4: [0, 5, 7], m7b5: [0, 3, 6, 10] }
    for (const [name, shape] of Object.entries(CHORD_SHAPES)) {
      const [, root, suffix] = /^([A-G][#b]?)(.*)$/.exec(name)!
      const want = new Set(tones[suffix].map((i) => (pcOf(root) + i) % 12))
      const got = new Set(shape.frets.flatMap((f, s) => (f === null ? [] : [(STANDARD_TUNING[s] + f) % 12])))
      expect([...got].every((pc) => want.has(pc)), name).toBe(true)
      expect(got.has(pcOf(root)), name).toBe(true)
    }
  })

  it('arpeggio shapes rise one note per string through every chord tone', () => {
    const top3 = [3, 4, 5]
    const top5 = [1, 2, 3, 4, 5]
    for (const pcs of [[9, 0, 4], [5, 9, 0], [7, 11, 2], [11, 2, 5]])
      for (const strings of [top3, top5]) {
        const shape = arpeggioShape(STANDARD_TUNING, strings, pcs, null)
        expect(shape.map((n) => n.string)).toEqual(strings)
        shape.slice(1).forEach((n, i) => expect(n.midi).toBeGreaterThan(shape[i].midi))
        expect(new Set(shape.map((n) => n.midi % 12))).toEqual(new Set(pcs))
        expect(Math.max(...shape.map((n) => n.fret)) - Math.min(...shape.map((n) => n.fret))).toBeLessThanOrEqual(4)
      }
  })

  it('harder levels unlock more exercises', () => {
    const total = (l: (typeof LEVELS)[number]['id']) => CATEGORIES.reduce((n, c) => n + variationCount(c.id, l), 0)
    const totals = LEVELS.map((l) => total(l.id))
    for (let i = 1; i < totals.length; i++) expect(totals[i]).toBeGreaterThan(totals[i - 1])
    expect(levelRank('expert')).toBe(4)
  })
})
