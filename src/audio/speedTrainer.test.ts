import { describe, expect, it } from 'vitest'
import { barsToNextChange, trainerAt, trainerBars, trainerSteps, type SpeedTrainer } from './speedTrainer'

const base: SpeedTrainer = { enabled: true, from: 80, to: 100, step: 5, everyBars: 4, end: 'hold' }

describe('speed trainer', () => {
  it('raises the tempo by one step every few bars and holds the target', () => {
    expect(trainerSteps(base)).toBe(4)
    expect([0, 3, 4, 8, 15, 16, 40].map((b) => trainerAt(base, b).bpm)).toEqual([80, 80, 85, 90, 95, 100, 100])
    expect(trainerAt(base, 400).done).toBe(false)
  })

  it('never overshoots when the step does not divide the range', () => {
    const t = { ...base, to: 97 }
    expect(trainerSteps(t)).toBe(4)
    expect(trainerAt(t, 16).bpm).toBe(97)
    expect(trainerAt(t, 12).bpm).toBe(95)
  })

  it('can slow down', () => {
    const t = { ...base, from: 120, to: 100 }
    expect([0, 4, 16, 30].map((b) => trainerAt(t, b).bpm)).toEqual([120, 115, 100, 100])
  })

  it('stops after the target has been played for a full stage', () => {
    const t = { ...base, end: 'stop' as const }
    expect(trainerBars(t)).toBe(20)
    expect(trainerAt(t, 19).done).toBe(false)
    expect(trainerAt(t, 20).done).toBe(true)
  })

  it('starts again from the first tempo in cycle mode', () => {
    const t = { ...base, end: 'cycle' as const }
    expect([16, 19, 20, 24].map((b) => trainerAt(t, b).bpm)).toEqual([100, 100, 80, 85])
  })

  it('counts the bars to the next change', () => {
    expect(barsToNextChange(base, 0)).toBe(4)
    expect(barsToNextChange(base, 6)).toBe(2)
    expect(barsToNextChange(base, 16)).toBeNull()
    expect(barsToNextChange({ ...base, end: 'stop' }, 17)).toBe(3)
  })
})
