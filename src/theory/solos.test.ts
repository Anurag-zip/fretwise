import { describe, expect, it } from 'vitest'
import { STANDARD_TUNING, type ExNote } from './exercises'
import { GUIDE } from '../course/soloGuide'
import { BACKINGS, avoidNotes, backingById, chordsInKey, exampleSolo, optionNotes, romanNumeral, voicing } from './jam'
import { TEMPLATES, lickById, lickLibrary, lickSequence, parseLine, positions, requiredPcs, searchLicks } from './licks'
import { fmt, mod, pcOf, ROOTS } from './notes'
import { scaleById } from './scales'

const lib = lickLibrary()
const played = (slots: (ExNote | null)[]) => slots.filter((n): n is ExNote => n !== null)

describe('lick notation', () => {
  it('parses every template', () => {
    for (const t of TEMPLATES) expect(() => parseLine(t.line), t.id).not.toThrow()
  })

  it('reads bends, slides, double stops, rests and marks', () => {
    const [bend, rest, ds, slide] = parseLine('4^2:2~ .:3 -1&-5m /+b3*')
    expect(bend).toMatchObject({ type: 'note', bend: 2, dur: 2, vibrato: true })
    expect(rest).toEqual({ type: 'rest', dur: 3 })
    expect(ds).toMatchObject({ type: 'note', pm: true, pitch: { semis: -12 }, with: [{ semis: -5 }] })
    expect(slide).toMatchObject({ prefix: '/', pitch: { semis: 15, passing: true } })
    expect(() => parseLine('4^2:2 nonsense')).toThrow()
  })

  it('works out which notes a scale must contain', () => {
    // passing notes do not count; a whole-step bend's target does
    expect([...requiredPcs(parseLine('4^2 b5* 5 b3 1'))].sort((a, b) => a - b)).toEqual([0, 3, 5, 7])
  })
})

describe('lick library', () => {
  it('has thousands of distinct licks with unique ids and numbers', () => {
    expect(lib.length).toBeGreaterThanOrEqual(5000)
    expect(new Set(lib.map((l) => l.id)).size).toBe(lib.length)
    lib.forEach((l, i) => expect(l.n).toBe(i + 1))
    for (const t of TEMPLATES) expect(lib.filter((l) => l.template.id === t.id).length, t.id).toBeGreaterThanOrEqual(12 * 3)
  })

  it('only contains playable notes', () => {
    for (const l of lib) {
      const notes = played(l.slots)
      expect(l.slots.length % (l.template.perBeat * 4), l.id).toBe(0)
      notes.forEach((n, i) => {
        expect(n.fret).toBeGreaterThanOrEqual(0)
        expect(n.fret).toBeLessThanOrEqual(20)
        if (n.tech === 'x') return
        expect(n.midi, l.id).toBe(STANDARD_TUNING[n.string] + n.fret + (n.bend ?? 0))
        if (n.tech === 'b') {
          expect(n.string, l.id).toBeGreaterThanOrEqual(2)
          expect(n.fret).toBeGreaterThanOrEqual(1)
        }
        if (n.tech === 'r') expect([notes[i - 1].tech, notes[i - 1].string, notes[i - 1].fret]).toEqual(['b', n.string, n.fret])
        if (n.tech === 'h' || n.tech === 'p') expect(notes[i - 1].string).toBe(n.string)
        let s = n.string
        for (const w of n.with ?? []) {
          expect(w.string).toBeGreaterThan(s)
          expect(w.midi).toBe(STANDARD_TUNING[w.string] + w.fret)
          s = w.string
        }
      })
      // fretted notes fit one hand position (5 frets plus a one-fret stretch either side)
      expect(l.frets[1] - l.frets[0], l.id).toBeLessThanOrEqual(6)
    }
  })

  it('places the classic unison bend in A on the G and B strings', () => {
    const l = lib.find((x) => x.template.id === 'unison-bend' && x.root === 'A' && x.frets[0] === 5)!
    expect(l.slots[0]).toMatchObject({ string: 3, fret: 7, tech: 'b', bend: 2, with: [{ string: 4, fret: 5 }] })
  })

  it('lists only scales that contain every note of the lick', () => {
    const fits = (id: string) => lib.find((l) => l.template.id === id)!.scales
    expect(fits('bend-release-root')).toContain('minor-pent')
    expect(fits('bend-release-root')).not.toContain('major-pent')
    expect(fits('dorian-6th')).toContain('dorian')
    expect(fits('dorian-6th')).not.toContain('aeolian')
    expect(fits('lydian-float')).toEqual(['lydian', 'lydian-dom'])
    for (const l of lib.slice(0, 400)) {
      const req = requiredPcs(parseLine(l.template.line))
      for (const id of l.scales) for (const pc of req) expect(scaleById(id).intervals).toContain(pc)
    }
  })

  it('spells every key from the standard root list', () => {
    expect(new Set(lib.map((l) => l.root))).toEqual(new Set(ROOTS))
    expect(lib.find((l) => l.root === 'Bb')!.chords[0]).toMatch(/^B♭/)
  })

  it('gives five boxes (and octave copies) for a key', () => {
    const p = positions(pcOf('A'), true)
    expect(new Set(p.map((x) => x.box))).toEqual(new Set([1, 2, 3, 4, 5]))
    expect(p.find((x) => x.box === 1)).toMatchObject({ lo: 4, hi: 8 })
  })

  it('searches by key, scale, number and words', () => {
    const g = searchLicks({ q: 'G major pentatonic' })
    expect(g.length).toBeGreaterThan(50)
    for (const l of g) {
      expect(pcOf(l.root)).toBe(pcOf('G'))
      expect(l.scales).toContain('major-pent')
    }
    expect(searchLicks({ q: '#100' }).map((l) => l.n)).toEqual([100])
    expect(searchLicks({ q: 'f# bend', kind: 'lick' }).every((l) => l.root === 'F#' && l.techniques.includes('bend') && l.template.kind === 'lick')).toBe(true)
    expect(searchLicks({ root: 'Db', scale: 'dorian', style: 'funk' }).every((l) => l.root === 'C#' && l.scales.includes('dorian'))).toBe(true)
    expect(searchLicks({ q: 'zzzz' })).toEqual([])
  })

  it('finds a lick by id and turns it into an audio sequence', () => {
    const l = lib[123]
    expect(lickById(l.id)).toBe(l)
    const seq = lickSequence(l.slots)
    expect(seq.length).toBe(l.slots.length)
    const ds = lib.find((x) => x.template.id === 'berry-double-stops')!
    expect(Array.isArray(lickSequence(ds.slots)[0])).toBe(true)
  })
})

describe('backing tracks', () => {
  it('spells the chords of a progression in any key', () => {
    const pop = backingById('pop-major')
    expect(chordsInKey(pop, 'G').map((c) => c.name)).toEqual(['G', 'D', 'Em', 'C'])
    expect(chordsInKey(pop, 'F').map((c) => c.name)).toEqual(['F', 'C', 'Dm', 'B♭'])
    expect(chordsInKey(pop, 'G').map((c) => c.roman)).toEqual(['I', 'V', 'vi', 'IV'])
    expect(chordsInKey(backingById('blues-12'), 'A').map((c) => c.name)).toEqual(['A7', 'D7', 'A7', 'E7', 'D7', 'A7', 'E7'])
    expect(chordsInKey(backingById('minor-rock'), 'C#').map((c) => c.name)).toEqual(['C♯m', 'A', 'E', 'B'])
    expect(romanNumeral('b7', 'major')).toBe('♭VII')
    expect(romanNumeral('2', 'm7')).toBe('ii7')
  })

  it('puts the 3rd first in the list of target notes', () => {
    const [g] = chordsInKey(backingById('pop-major'), 'G')
    expect(g.targets[0].note).toBe('B')
    const d7 = chordsInKey(backingById('blues-12'), 'G')[3]
    expect(d7.targets.map((t) => t.note).slice(0, 2)).toEqual(['F#', 'C'])
  })

  it('spells scale options from the right degree', () => {
    const pop = backingById('pop-major')
    const relMinor = pop.options.find((o) => o.scale === 'minor-pent' && o.from === '6')!
    expect(optionNotes(relMinor, 'G').notes).toEqual(['E', 'G', 'A', 'B', 'D'])
    expect(optionNotes(pop.options[0], 'Eb').notes).toEqual(['Eb', 'F', 'G', 'Bb', 'C'])
  })

  it('finds avoid notes (a half step above a chord tone)', () => {
    const [g] = chordsInKey(backingById('pop-major'), 'G')
    const major = optionNotes({ scale: 'ionian', from: '1', role: 'main', why: '' }, 'G')
    expect(avoidNotes(major.pcs, g)).toEqual([pcOf('C')])
  })

  it('voices chords in a comfortable range', () => {
    for (const c of chordsInKey(backingById('jazz-251'), 'Bb')) {
      const v = voicing(c)
      expect(v.bass).toBeGreaterThanOrEqual(40)
      expect(v.bass).toBeLessThan(52)
      expect(mod(v.bass, 12)).toBe(pcOf(c.root))
      for (const m of v.chord) expect(m >= 52 && m < 64).toBe(true)
    }
  })

  it('every scale option and chord-scale exists', () => {
    for (const b of BACKINGS) {
      expect(b.options.some((o) => o.role === 'safe'), b.id).toBe(true)
      for (const o of b.options) expect(scaleById(o.scale).id).toBe(o.scale)
      for (const c of b.chords) expect(scaleById(c.scale).id).toBe(c.scale)
    }
  })
})

describe('example solos', () => {
  it('stay in the scale and land on a chord tone in every bar', () => {
    for (const b of BACKINGS) {
      for (const key of ['G', 'A', 'Eb', 'F#']) {
        for (const opt of b.options) {
          const seed = key.length + b.options.indexOf(opt)
          const solo = exampleSolo(b, key, opt, seed % 5, seed)
          const chords = chordsInKey(b, key).flatMap((c) => Array.from({ length: c.beats / 4 }, () => c))
          expect(solo.slots.length).toBe(chords.length * 8)
          expect(solo.bars.length).toBe(chords.length)
          const scale = new Set(optionNotes(opt, key).pcs)
          for (const n of played(solo.slots)) {
            expect(scale.has(mod(n.midi, 12)), `${b.id} ${key} ${opt.scale}`).toBe(true)
            expect(n.midi).toBe(STANDARD_TUNING[n.string] + n.fret + (n.bend ?? 0))
          }
          solo.bars.forEach((bar, i) => {
            if (bar.why === 'a scale note') return
            expect(chords[i].tones.map((t) => fmt(t.note))).toContain(bar.target)
          })
        }
      }
    }
  })

  it('is the same for the same seed and different for another', () => {
    const b = backingById('pop-major')
    const a1 = exampleSolo(b, 'G', b.options[0], 0, 1)
    expect(exampleSolo(b, 'G', b.options[0], 0, 1)).toEqual(a1)
    const others = [2, 3, 4].map((s) => JSON.stringify(exampleSolo(b, 'G', b.options[0], 0, s).slots))
    expect(others.some((o) => o !== JSON.stringify(a1.slots))).toBe(true)
  })
})

describe('solo guide', () => {
  const blocks = GUIDE.flatMap((c) => c.blocks)

  it('embeds only licks and scale positions that exist', () => {
    for (const b of blocks) {
      if (b.kind === 'lick') expect(lib.some((l) => l.template.id === b.template && l.root === b.root), `${b.template} in ${b.root}`).toBe(true)
      if (b.kind === 'scale') expect(scaleById(b.scale).id).toBe(b.scale)
    }
  })

  it('links only to real routes, backings and filters', () => {
    const routes = ['/scales', '/chords', '/practice', '/tuner', '/metronome', '/solos', '/theory']
    for (const b of blocks) {
      if (b.kind !== 'links') continue
      for (const l of b.links) {
        const url = new URL(l.to, 'http://x')
        expect(routes.some((r) => url.pathname === r || url.pathname.startsWith(`${r}/`)), l.to).toBe(true)
        const backing = url.searchParams.get('backing')
        if (backing) expect(BACKINGS.some((x) => x.id === backing), l.to).toBe(true)
        const q = url.searchParams.get('q')
        if (q) expect(searchLicks({ q }).length, l.to).toBeGreaterThan(0)
      }
    }
  })
})
