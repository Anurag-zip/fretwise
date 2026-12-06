import { describe, expect, it } from 'vitest'
import { rng } from './random'
import { ALL_MAJOR_KEYS, chordAt, circleQuestion, CIRCLE_MAJOR, diatonicChords, dominantOf, keyForSignature, keySignature, MODES, noteChanges, notesChanged, parentMajor, pivotChords, stepsApart } from './circle'

describe('circle-of-fifths guide helpers', () => {
  it('lists all 15 key signatures in order', () => {
    ALL_MAJOR_KEYS.forEach((k, i) => expect(keySignature(k).count).toBe(i - 7))
    expect(keyForSignature(3)).toBe('A')
    expect(keyForSignature(-4)).toBe('Ab')
    expect(keySignature('C#').accidentals).toEqual(['F#', 'C#', 'G#', 'D#', 'A#', 'E#', 'B#'])
    expect(keySignature('Cb').accidentals).toEqual(['Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb'])
  })

  it('measures distance around the circle', () => {
    expect(stepsApart('C', 'G')).toBe(1)
    expect(stepsApart('C', 'F')).toBe(1)
    expect(stepsApart('C', 'F#')).toBe(6)
    expect(stepsApart('Bb', 'D')).toBe(4)
    // neighbours differ by one note, and each step adds one more, up to 5
    expect(notesChanged('C', 'G')).toBe(1)
    expect(notesChanged('C', 'D')).toBe(2)
    expect(notesChanged('C', 'E')).toBe(4)
    expect(notesChanged('C', 'Db')).toBe(5)
  })

  it('names the note that changes between neighbouring keys', () => {
    expect(noteChanges('C', 'G')).toEqual({ out: ['F'], in: ['F#'] })
    expect(noteChanges('C', 'F')).toEqual({ out: ['B'], in: ['Bb'] })
    expect(noteChanges('A', 'E')).toEqual({ out: ['D'], in: ['D#'] })
    // every step clockwise adds the new key's 7th; anticlockwise adds its 4th
    for (const k of CIRCLE_MAJOR.slice(0, 6)) expect(noteChanges(k, CIRCLE_MAJOR[CIRCLE_MAJOR.indexOf(k) + 1]).in).toHaveLength(1)
  })

  it('builds chords, keys and pivot chords', () => {
    expect(chordAt('A', '7').name).toBe('A7')
    expect(diatonicChords('G', 'major').map((c) => c.name)).toEqual(['G', 'Am', 'Bm', 'C', 'D', 'Em', 'F♯dim'])
    expect(diatonicChords('A', 'minor').map((c) => c.name)).toEqual(['Am', 'Bdim', 'C', 'Dm', 'Em', 'F', 'G'])
    expect(pivotChords('C', 'G')).toEqual(['C', 'Em', 'G', 'Am'])
    expect(pivotChords('C', 'F')).toEqual(['C', 'Dm', 'F', 'Am'])
    expect(dominantOf('D')).toBe('A')
    expect(dominantOf('Bb')).toBe('F')
  })

  it('finds the parent key of every mode', () => {
    const parents = Object.fromEntries(MODES.map((m) => [m.id, parentMajor(m.id === 'ionian' ? 'C' : { lydian: 'F', mixolydian: 'G', dorian: 'D', aeolian: 'A', phrygian: 'E', locrian: 'B' }[m.id]!, m)]))
    expect(new Set(Object.values(parents))).toEqual(new Set(['C']))
    expect(parentMajor('A', MODES[2])).toBe('D') // A Mixolydian uses D major's notes
    // brightness: each mode on C has one more flat than the last
    expect(MODES.map((m) => keySignature(parentMajor('C', m)).count)).toEqual([1, 0, -1, -2, -3, -4, -5])
  })

  it('makes valid quiz questions', () => {
    const rand = rng(7)
    for (let i = 0; i < 300; i++) {
      const q = circleQuestion(rand)
      expect(q.choices).toHaveLength(4)
      expect(new Set(q.choices).size).toBe(4)
      expect(q.choices).toContain(q.answer)
    }
  })
})
