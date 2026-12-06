import { describe, expect, it } from 'vitest'
import { chordQuestion, EMPTY_SCORE, accuracy, fretAnswers, fretQuestion, INTERVAL_LEVELS, intervalQuestion, isFretAnswer, QUALITIES, QUALITY_LEVELS, scoreAnswer } from './earTraining'
import { chordTypeBySuffix } from './chords'
import { STANDARD_TUNING } from './exercises'
import { mod, pcOf } from './notes'
import { rng } from './random'

describe('ear training', () => {
  it('asks intervals from the chosen set, in the chosen direction', () => {
    const rand = rng(7)
    for (let i = 0; i < 200; i++) {
      const up = intervalQuestion(rand, INTERVAL_LEVELS.medium, 'up')
      expect(INTERVAL_LEVELS.medium).toContain(up.semis)
      expect(up.notes[1] - up.notes[0]).toBe(up.semis)
      expect(up.notes[0]).toBeGreaterThanOrEqual(48)
      expect(up.notes[0]).toBeLessThanOrEqual(60)
      const down = intervalQuestion(rand, INTERVAL_LEVELS.all, 'down')
      expect(down.notes[0] - down.notes[1]).toBe(down.semis)
    }
  })

  it('is repeatable with the same seed', () => {
    const a = rng(3)
    const b = rng(3)
    expect(Array.from({ length: 20 }, () => intervalQuestion(a, INTERVAL_LEVELS.all, 'up'))).toEqual(Array.from({ length: 20 }, () => intervalQuestion(b, INTERVAL_LEVELS.all, 'up')))
  })

  it('builds chords with the right intervals', () => {
    for (const q of QUALITIES) expect(chordTypeBySuffix(q.suffix), q.suffix).toBeDefined()
    const rand = rng(11)
    for (let i = 0; i < 100; i++) {
      const q = chordQuestion(rand, QUALITY_LEVELS.all)
      const want = chordTypeBySuffix(q.suffix)!.formula.length
      expect(q.notes).toHaveLength(want)
      q.notes.slice(1).forEach((n, k) => expect(n).toBeGreaterThan(q.notes[k]))
    }
    const major = chordQuestion(() => 0, ['major'])
    expect(major.notes.map((n) => n - major.notes[0])).toEqual([0, 4, 7])
  })
})

describe('fretboard note game', () => {
  it('accepts every fret of the note on the asked string, and nothing else', () => {
    const q = { note: 'G', string: 0 }
    expect(fretAnswers(q, STANDARD_TUNING, 15)).toEqual([3, 15])
    expect(isFretAnswer(q, STANDARD_TUNING, 0, 3)).toBe(true)
    expect(isFretAnswer(q, STANDARD_TUNING, 1, 10)).toBe(false) // a G, but on the wrong string
    expect(isFretAnswer({ note: 'F#', string: 4 }, STANDARD_TUNING, 4, 7)).toBe(true)
  })

  it('asks only natural notes when told to, and never repeats a question', () => {
    const rand = rng(5)
    let prev = fretQuestion(rand, [0, 1], true)
    for (let i = 0; i < 300; i++) {
      const q = fretQuestion(rand, [0, 1], true, prev)
      expect(q.note).toMatch(/^[A-G]$/)
      expect([0, 1]).toContain(q.string)
      expect(q).not.toEqual(prev)
      // there is always an answer in the first 12 frets
      expect(fretAnswers(q, STANDARD_TUNING, 11).length).toBe(1)
      expect(mod(STANDARD_TUNING[q.string] + fretAnswers(q, STANDARD_TUNING, 11)[0], 12)).toBe(pcOf(q.note))
      prev = q
    }
  })

  it('keeps score, streaks and accuracy', () => {
    let s = EMPTY_SCORE
    for (const ok of [true, true, false, true, true, true]) s = scoreAnswer(s, ok)
    expect(s).toEqual({ right: 5, wrong: 1, streak: 3, best: 3 })
    expect(accuracy(s)).toBe(83)
    expect(accuracy(EMPTY_SCORE)).toBe(0)
  })
})
