import { describe, expect, it } from 'vitest'
import { analyse, boxPositions, parseChords, type ApproachId, type Key } from './derive'
import { deriveSolo, STYLE_PER_BEAT, type SoloRegion, type SoloStyle } from './deriveSolo'
import { mod } from './notes'

const analysis = (text: string, key: Key) => analyse(parseChords(text).chords, key)
const G: Key = { tonic: 'G', mode: 'major' }
const pop = analysis('G D Em C', G)
const outside = analysis('C E7 Am F', { tonic: 'C', mode: 'major' })
const approach = (a: typeof pop, id: ApproachId) => a.approaches.find((x) => x.id === id)!
const REGIONS: SoloRegion[] = ['neck', 'box', 'boxes', 'chords']
const IDS: ApproachId[] = ['pentatonic', 'key-scale', 'targets', 'follow', 'chord-pent']

describe('example solos over your chords', () => {
  it('fills whole bars, one chord per bar, and plays short progressions round again', () => {
    const s = deriveSolo(pop, approach(pop, 'pentatonic'), 'box', 0, 4, 1)
    expect(s.barChords).toEqual([0, 1, 2, 3, 0, 1, 2, 3])
    expect(s.slots).toHaveLength(8 * 8)
    const half = deriveSolo(pop, approach(pop, 'pentatonic'), 'box', 0, 2, 1)
    expect(half.beatsPerBar).toBe(2)
    expect(half.slots).toHaveLength(half.barChords.length * 4)
  })

  it('only plays notes of the scale chosen for each chord, for every approach and view', () => {
    for (const a of [pop, outside])
      for (const id of IDS)
        for (const region of REGIONS)
          for (const seed of [1, 2, 3]) {
            const ap = approach(a, id)
            const s = deriveSolo(a, ap, region, 1, 4, seed)
            const perBar = s.beatsPerBar * 2
            s.slots.forEach((n, i) => {
              if (!n) return
              const scale = ap.choices[s.barChords[Math.floor(i / perBar)]]
              expect(scale.pcs).toContain(mod(n.midi, 12))
            })
          }
  })

  it('ends on the root of the last chord', () => {
    for (const seed of [1, 7, 42]) {
      const s = deriveSolo(pop, approach(pop, 'targets'), 'neck', 0, 4, seed)
      const last = s.notes[s.notes.length - 1]
      expect(last.chordTone).toBe(true)
      expect(last.note).toBe(pop.chords[s.barChords[s.barChords.length - 1]].tones[0].note)
    }
  })

  it('starts every bar on a note of its chord when aiming for chord tones', () => {
    const s = deriveSolo(pop, approach(pop, 'targets'), 'box', 0, 4, 5)
    const firsts = s.barChords.map((_, bar) => s.notes.find((n) => n.bar === bar)).filter(Boolean)
    expect(firsts.every((n) => n!.chordTone)).toBe(true)
  })

  it('plays the changed note over a chord that leaves the key', () => {
    const s = deriveSolo(outside, approach(outside, 'follow'), 'box', 0, 4, 3)
    const overE7 = s.notes.filter((n) => s.barChords[n.bar] === 1)
    expect(overE7.some((n) => n.note === 'G#')).toBe(true)
  })

  it('stays in the chosen box, or travels the neck', () => {
    const boxes = boxPositions(G, 17)
    const s = deriveSolo(pop, approach(pop, 'pentatonic'), 'box', 2, 4, 9)
    for (const n of s.slots) if (n) expect(n.fret).toBeGreaterThanOrEqual(boxes[2].lo - 2)
    expect(new Set(s.windows.map((w) => w.join('-'))).size).toBe(1)

    const tour = deriveSolo(pop, approach(pop, 'pentatonic'), 'boxes', 0, 4, 9)
    expect(new Set(tour.windows.map((w) => w.join('-'))).size).toBe(5)

    const neck = deriveSolo(pop, approach(pop, 'pentatonic'), 'neck', 0, 4, 9)
    const frets = neck.slots.filter((n) => n).map((n) => n!.fret)
    expect(Math.max(...frets) - Math.min(...frets)).toBeGreaterThanOrEqual(8)
  })

  it('is repeatable for a seed and different for another', () => {
    const ap = approach(pop, 'key-scale')
    const key = (seed: number) => JSON.stringify(deriveSolo(pop, ap, 'neck', 0, 4, seed).slots)
    expect(key(11)).toBe(key(11))
    expect(new Set([1, 2, 3, 4, 5, 6].map(key)).size).toBe(6)
  })

  it('moves: few repeated notes in a row', () => {
    let repeats = 0
    let pairs = 0
    for (const id of IDS)
      for (const seed of [1, 2, 3, 4]) {
        const midis = deriveSolo(pop, approach(pop, id), 'box', 0, 4, seed).slots.filter((n) => n).map((n) => n!.midi)
        midis.forEach((m, i) => {
          if (i === 0) return
          pairs++
          if (m === midis[i - 1]) repeats++
        })
      }
    expect(repeats / pairs).toBeLessThan(0.15)
  })

  describe('fast solos', () => {
    const FAST: SoloStyle[] = ['fast', 'shred']

    it('fill every slot with 16ths or 16th-note triplets, holding a chord note at each phrase end', () => {
      for (const style of FAST) {
        const s = deriveSolo(pop, approach(pop, 'pentatonic'), 'box', 0, 4, 3, style)
        const perBar = 4 * STYLE_PER_BEAT[style]
        expect(s.perBeat).toBe(STYLE_PER_BEAT[style])
        expect(s.slots).toHaveLength(s.barChords.length * perBar)
        // bars 1–3 of each phrase run without a gap; bar 4 holds its last beat
        expect(s.slots.slice(0, perBar).every((n) => n)).toBe(true)
        const bar4 = s.slots.slice(3 * perBar, 4 * perBar)
        expect(bar4[perBar - STYLE_PER_BEAT[style]]?.vibrato).toBe(true)
        expect(bar4.slice(perBar - STYLE_PER_BEAT[style] + 1).every((n) => n === null)).toBe(true)
      }
    })

    it('stay in the scale, start each bar on a chord note and end on the root', () => {
      for (const style of FAST)
        for (const id of IDS)
          for (const region of REGIONS) {
            const ap = approach(outside, id)
            const s = deriveSolo(outside, ap, region, 0, 4, 8, style)
            const perBar = 4 * s.perBeat
            s.slots.forEach((n, i) => {
              if (n) expect(ap.choices[s.barChords[Math.floor(i / perBar)]].pcs).toContain(mod(n.midi, 12))
            })
            s.barChords.forEach((_, bar) => expect(s.notes.find((n) => n.bar === bar)!.chordTone).toBe(true))
            const last = s.notes[s.notes.length - 1]
            const lastScale = ap.choices[s.barChords[s.barChords.length - 1]]
            const root = outside.chords[s.barChords[s.barChords.length - 1]].tones[0].note
            expect(last.chordTone).toBe(true)
            if (lastScale.notes.includes(root)) expect(last.note).toBe(root)
          }
    })

    it('cover the scale: runs use most of its notes (arpeggios use the chord notes)', () => {
      for (const seed of [1, 2, 3, 4]) {
        const s = deriveSolo(pop, approach(pop, 'key-scale'), 'box', 0, 4, seed, 'shred')
        const distinct = s.barChords.map((_, bar) => new Set(s.notes.filter((n) => n.bar === bar).map((n) => n.note)).size)
        expect(Math.min(...distinct)).toBeGreaterThanOrEqual(3)
        expect(Math.max(...distinct)).toBeGreaterThanOrEqual(6)
      }
    })
  })
})
