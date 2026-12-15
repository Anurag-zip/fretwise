import { describe, expect, it } from 'vitest'
import { stringsHit } from './parts'

const GUITAR = [40, 45, 50, 55, 59, 64]

describe('stringsHit', () => {
  it('puts an open E chord on all six strings', () => {
    expect(stringsHit([40, 47, 52, 56, 59, 64], GUITAR)).toEqual([0, 1, 2, 3, 4, 5])
  })

  it('puts a single note on the nearest string below it', () => {
    expect(stringsHit([60], GUITAR)).toEqual([4])
    expect(stringsHit([43], GUITAR)).toEqual([0])
  })

  it('never uses a string twice, and copes with more notes than strings', () => {
    expect(stringsHit([65, 66, 67], GUITAR)).toEqual([3, 4, 5])
    expect(stringsHit([60, 61, 62, 63, 64], [67, 60, 64, 69])).toHaveLength(4)
  })

  it('finds a string for notes below the lowest one', () => {
    expect(stringsHit([30], GUITAR)).toEqual([0])
  })
})
