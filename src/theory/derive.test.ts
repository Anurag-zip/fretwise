import { describe, expect, it } from 'vitest'
import { analyse, boxPositions, choiceLabels, chordInfo, guessKeys, isBlues, parseChord, parseChords, scaleChoice, scaleForChord, scaleOrder, toProgression, transposeChord, urlRoot, type Key } from './derive'

const chords = (text: string) => parseChords(text).chords
const best = (text: string) => {
  const g = guessKeys(chords(text))[0]
  return `${g.tonic} ${g.mode}`
}

describe('reading chords', () => {
  it('understands the common ways of writing chords', () => {
    const cases: [string, string, string][] = [
      ['G', 'G', 'major'],
      ['Em', 'E', 'minor'],
      ['F#m7', 'F#', 'm7'],
      ['Bb', 'Bb', 'major'],
      ['B♭maj7', 'Bb', 'maj7'],
      ['CM7', 'C', 'maj7'],
      ['Cmaj7', 'C', 'maj7'],
      ['Cm7', 'C', 'm7'],
      ['A-', 'A', 'minor'],
      ['Bø', 'B', 'm7b5'],
      ['Bm7b5', 'B', 'm7b5'],
      ['C°', 'C', 'dim'],
      ['Dsus', 'D', 'sus4'],
      ['Dsus2', 'D', 'sus2'],
      ['E5', 'E', '5'],
      ['Cadd9', 'C', 'add9'],
      ['C6/9', 'C', '69'],
      ['am', 'A', 'minor'],
      ['Amin', 'A', 'minor'],
      ['G7', 'G', '7'],
    ]
    for (const [text, root, suffix] of cases) expect(parseChord(text), text).toMatchObject({ root, suffix })
    expect(parseChord('G/B')).toMatchObject({ root: 'G', suffix: 'major', bass: 'B' })
    expect(parseChord('Am7/G')).toMatchObject({ root: 'A', suffix: 'm7', bass: 'G' })
    expect(parseChord('H')).toBeNull()
    expect(parseChord('Gxyz')).toBeNull()
  })

  it('splits a typed progression and reports what it cannot read', () => {
    const r = parseChords('| G , D | Em - C | x2 Q7')
    expect(r.chords.map((c) => c.root + c.suffix)).toEqual(['Gmajor', 'Dmajor', 'Eminor', 'Cmajor'])
    expect(r.unknown).toEqual(['Q7'])
  })

  it('transposes for a capo', () => {
    expect(transposeChord(parseChord('G')!, 2)).toMatchObject({ root: 'A' })
    expect(transposeChord(parseChord('Bb/D')!, 1)).toMatchObject({ root: 'B', bass: 'Eb' })
  })
})

describe('finding the key', () => {
  it('finds the key of common progressions', () => {
    expect(best('G D Em C')).toBe('G major')
    expect(best('C G Am F')).toBe('C major')
    expect(best('Am F C G')).toBe('A minor')
    expect(best('Dm7 G7 Cmaj7')).toBe('C major')
    expect(best('Am G F E')).toBe('A minor')
    expect(best('Em C G D')).toBe('E minor')
    expect(best('A E F#m D')).toBe('A major')
    expect(best('C E7 Am F')).toBe('C major')
    expect(best('A7 D7 E7')).toBe('A major')
  })

  it('gives reasons and a confidence', () => {
    const g = guessKeys(chords('G C D G'))[0]
    expect(g.confidence).toBeGreaterThan(0.8)
    expect(g.reasons.join(' ')).toContain('starts on G')
  })

  it('spots a blues', () => {
    expect(isBlues(chords('A7 D7 A7 E7'), { tonic: 'A', mode: 'major' })).toBe(true)
    expect(isBlues(chords('G C D'), { tonic: 'G', mode: 'major' })).toBe(false)
  })
})

describe('chords in a key', () => {
  const C: Key = { tonic: 'C', mode: 'major' }
  const Am: Key = { tonic: 'A', mode: 'minor' }
  const role = (c: string, k: Key) => chordInfo(parseChord(c)!, k)

  it('labels what each chord does', () => {
    expect(role('G7', C)).toMatchObject({ role: 'in-key', roman: 'V7' })
    expect(role('E7', C)).toMatchObject({ role: 'secondary', roman: 'III7' })
    expect(role('E7', C).why).toContain('Am')
    expect(role('Bb', C)).toMatchObject({ role: 'borrowed', roman: '♭VII' })
    expect(role('Fm', C)).toMatchObject({ role: 'borrowed', roman: 'iv' })
    expect(role('E', Am)).toMatchObject({ role: 'major-five' })
    expect(role('Bm7b5', C)).toMatchObject({ role: 'in-key', roman: 'viiø' })
    expect(role('A#', { tonic: 'F', mode: 'major' }).name).toBe('B♭')
  })

  it('changes as few notes as possible for chords outside the key', () => {
    const pick = (c: string, k: Key) => scaleForChord(role(c, k), k)
    expect(pick('G7', C)).toMatchObject({ name: 'C Major (Ionian)', changes: [] })
    expect(pick('A7', { tonic: 'G', mode: 'major' })).toMatchObject({ name: 'A Mixolydian', changes: [{ from: 'C', to: 'C#' }] })
    expect(pick('E7', Am)).toMatchObject({ name: 'A Harmonic Minor', changes: [{ from: 'G', to: 'G#' }] })
    expect(pick('E7', Am).aka).toBe('E Phrygian Dominant')
    expect(pick('Bb', C)).toMatchObject({ name: 'C Mixolydian', changes: [{ from: 'B', to: 'Bb' }] })
    expect(pick('E7', C).changes).toEqual([{ from: 'G', to: 'G#' }])
    // every choice contains every chord tone
    for (const text of ['G7', 'E7', 'Bb', 'Fm', 'D7', 'Ab', 'Bdim7', 'F#m7b5', 'Eb7']) {
      const info = role(text, C)
      expect(info.tones.every((t) => scaleForChord(info, C).pcs.includes(t.pc)), text).toBe(true)
    }
  })

  it('warns about notes that clash with a chord', () => {
    const a = analyse(chords('G C D'), { tonic: 'G', mode: 'major' })
    const key = a.approaches.find((x) => x.id === 'key-scale')!
    expect(key.choices[0].careful).toContain('C') // the 4th over the G chord
  })
})

describe('the plan', () => {
  it('builds every approach with one scale per chord', () => {
    const a = analyse(chords('C E7 Am F'), { tonic: 'C', mode: 'major' })
    for (const ap of a.approaches) expect(ap.choices).toHaveLength(4)
    const follow = a.approaches.find((x) => x.id === 'follow')!
    expect(scaleOrder(follow).map((s) => [s.from, s.to, s.choice.name])).toEqual([
      [0, 0, 'C Major (Ionian)'],
      [1, 1, 'A Harmonic Minor'],
      [2, 3, 'C Major (Ionian)'],
    ])
    const pent = a.approaches.find((x) => x.id === 'pentatonic')!
    expect(pent.choices[0]).toMatchObject({ name: 'C Major Pentatonic', aka: 'A Minor Pentatonic' })
  })

  it('suggests the blues approach for a blues', () => {
    const a = analyse(chords('A7 D7 A7 E7'), { tonic: 'A', mode: 'major' })
    expect(a.blues).toBe(true)
    expect(a.approaches[0].choices[0].name).toBe('A Minor Pentatonic')
    expect(a.approaches.find((x) => x.id === 'follow')!.choices[1].name).toBe('D Mixolydian')
  })

  it('places the five boxes up the neck', () => {
    const boxes = boxPositions({ tonic: 'A', mode: 'minor' }, 22)
    expect(boxes).toHaveLength(5)
    expect(boxes.find((b) => b.box === 1)!.lo).toBe(5)
    expect(boxes.map((b) => b.lo)).toEqual([...boxes.map((b) => b.lo)].sort((x, y) => x - y))
  })

  it('hands the chords to the progression builder', () => {
    const a = analyse(chords('G D Em C'), { tonic: 'G', mode: 'major' })
    expect(toProgression(a, 4)).toBe('1.major.4,5.major.4,6.minor.4,4.major.4')
  })

  it('labels scale notes by degree for the fretboard', () => {
    const blues = scaleChoice('A', 'blues', { tonic: 'A', mode: 'minor' })
    expect(blues.notes).toEqual(['A', 'C', 'D', 'Eb', 'E', 'G'])
    expect(choiceLabels(blues)).toEqual(['1', 'b3', '4', 'b5', '5', 'b7'])
    expect(blues.changes.map((c) => c.to)).toEqual(['Eb'])
    const e7 = chordInfo(parseChord('E7')!, { tonic: 'C', mode: 'major' })
    const arp = scaleForChord(e7, { tonic: 'C', mode: 'major' })
    expect(choiceLabels(arp)).toHaveLength(arp.notes.length)
  })

  it('spells roots the way other pages read them from the URL', () => {
    expect(['F#', 'Gb', 'A#', 'Bb', 'Db', 'C'].map(urlRoot)).toEqual(['F#', 'F#', 'Bb', 'Bb', 'C#', 'C'])
  })
})
