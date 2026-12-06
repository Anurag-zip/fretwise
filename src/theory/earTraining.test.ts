import { describe, expect, it } from 'vitest'
import { EAR_PATH, nextStage, stageHref } from '../course/earPath'
import { checkName, chordSettings, fretSettings, intervalSettings, NATURAL_PCS, nameQuestion, nameSettings, type NameQuestion, chordQuestion, EMPTY_SCORE, accuracy, fretAnswers, fretQuestion, INTERVAL_LEVELS, intervalQuestion, isFretAnswer, QUALITIES, QUALITY_LEVELS, scoreAnswer } from './earTraining'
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

describe('name it', () => {
  const base = { kind: 'note' as const, naturalOnly: true, reference: true, qualities: ['major', 'minor'] }

  it('asks natural notes in range, never twice in a row', () => {
    const rand = rng(5)
    let prev: NameQuestion | undefined
    for (let i = 0; i < 300; i++) {
      const q = nameQuestion(rand, base, prev)
      expect(NATURAL_PCS).toContain(q.pc)
      expect(q.notes).toHaveLength(1)
      expect(q.notes[0]).toBeGreaterThanOrEqual(48)
      expect(q.notes[0]).toBeLessThanOrEqual(71)
      expect(mod(q.notes[0], 12)).toBe(q.pc)
      if (prev) expect(q.pc === prev.pc && q.suffix === prev.suffix).toBe(false)
      prev = q
    }
  })

  it('builds chords on the asked root and checks both parts of an answer', () => {
    const rand = rng(9)
    const s = { ...base, kind: 'chord' as const, naturalOnly: false, qualities: ['7', 'm7'] }
    for (let i = 0; i < 100; i++) {
      const q = nameQuestion(rand, s)
      expect(['7', 'm7']).toContain(q.suffix)
      expect(q.notes[0] - 48).toBe(q.pc)
      expect(q.notes).toHaveLength(4)
    }
    const q = { kind: 'chord' as const, pc: 4, suffix: 'minor', notes: [52, 55, 59] }
    expect(checkName(q, 4, 'minor')).toEqual({ root: true, quality: true, correct: true })
    expect(checkName(q, 4, 'major')).toEqual({ root: true, quality: false, correct: false })
    expect(checkName(q, 5, 'minor').correct).toBe(false)
    expect(checkName({ kind: 'note', pc: 2, suffix: null, notes: [50] }, 2, null).correct).toBe(true)
  })

  it('reads drill settings from the URL, with safe defaults', () => {
    const p = (s: string) => new URLSearchParams(s)
    expect(intervalSettings(p('level=medium&dir=down'))).toEqual({ level: 'medium', direction: 'down' })
    expect(intervalSettings(p('level=x'))).toEqual({ level: 'easy', direction: 'up' })
    expect(chordSettings(p('q=7,bogus,7,m7')).qualities).toEqual(['7', 'm7'])
    expect(chordSettings(p('')).qualities).toEqual(QUALITY_LEVELS.triads)
    expect(fretSettings(p('strings=5,0,9&all=1'))).toEqual({ strings: [0, 5], naturalOnly: false })
    expect(nameSettings(p('kind=chord&ref=0'))).toEqual({ kind: 'chord', naturalOnly: true, reference: false, qualities: ['major', 'minor'] })
  })
})

describe('guided ear-training path', () => {
  it('has unique stages in part order, with valid drills and goals', () => {
    expect(new Set(EAR_PATH.map((s) => s.id)).size).toBe(EAR_PATH.length)
    EAR_PATH.forEach((s, i) => {
      if (i) expect(s.part).toBeGreaterThanOrEqual(EAR_PATH[i - 1].part)
      expect(s.how.length).toBeGreaterThan(0)
      expect(Boolean(s.drill)).toBe(s.goal !== null)
      if (!s.drill) return
      expect(s.goal).toBeGreaterThan(0)
      const p = new URLSearchParams(s.drill.params)
      // every parameter must survive parsing (a typo would silently fall back to a default)
      if (p.has('q')) expect((s.drill.mode === 'name' ? nameSettings(p) : chordSettings(p)).qualities.join(','), s.id).toBe(p.get('q'))
      if (s.drill.mode === 'intervals') expect(intervalSettings(p), s.id).toEqual({ level: p.get('level'), direction: p.get('dir') })
      if (s.drill.mode === 'fretboard') expect(fretSettings(p).strings.join(','), s.id).toBe(p.get('strings'))
      expect(stageHref(s)).toContain(`stage=${s.id}`)
    })
  })

  it('finds the next stage', () => {
    expect(nextStage(() => false)).toBe(EAR_PATH[0])
    expect(nextStage((id) => id === EAR_PATH[0].id)).toBe(EAR_PATH[1])
    expect(nextStage(() => true)).toBeUndefined()
  })
})
