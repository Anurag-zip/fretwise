import { describe, expect, it } from 'vitest'
import rawPath from './guitar-path.json'
import rawSyllabus from './music-theory-syllabus.json'
import { indexSyllabus, sectionTopics, type Syllabus } from './syllabus'
import { indexGuitarPath, LIBRARY_SECTIONS, nextStep, nextToLearn, pathProgress, prevStep, refCovers, resolveRef, stageProgress, stepsForTopic, type GuitarPath, type StepStatus } from './guitarPath'
import { autoDiagram } from './guitar/autoDiagram'
import type { DiagramSpec, ExercisePreset, StepContent } from './guitar/types'
import { parseTab, tabBarSizes, withPicks } from '../theory/tabSpec'
import { chordChanges, countsFor, knownChord, noteQuestion, parseStrum, pickingExercise, rhythmBar, strumPattern, strumText, type PracticeLevel } from '../theory/guitarPractice'
import { STANDARD_TUNING, type ExNote } from '../theory/exercises'
import { ROOTS } from '../theory/notes'
import { SCALES } from '../theory/scales'
import { TUNINGS } from '../theory/tunings'
import { dice, rng } from '../theory/random'

const idx = indexGuitarPath(rawPath as GuitarPath)
const syllabus = indexSyllabus(rawSyllabus as Syllabus)
const none = (): StepStatus => 'not-started'

describe('Guitar Path data', () => {
  it('has 12 stages and 142 steps', () => {
    expect(idx.stages).toHaveLength(12)
    expect(idx.entries).toHaveLength(142)
  })

  it('has unique step ids GP-001 … GP-142 in order', () => {
    const ids = idx.entries.map((e) => e.step.id)
    expect(new Set(ids).size).toBe(142)
    expect(ids).toEqual(ids.map((_, i) => `GP-${String(i + 1).padStart(3, '0')}`))
  })

  it('marks stages 8 and 10 as parallel tracks', () => {
    expect(idx.stages.filter((s) => s.parallel).map((s) => s.number)).toEqual([8, 10])
  })

  it('every theoryRef resolves to a topic, sub-heading or section', () => {
    const refs = idx.entries.flatMap((e) => e.step.theoryRefs)
    expect(refs.length).toBeGreaterThan(0)
    for (const ref of refs) expect(resolveRef(syllabus, ref), ref).toBeDefined()
    expect(resolveRef(syllabus, 'AH.1.1')).toMatchObject({ kind: 'topic', to: '/theory/topic/AH.1.1' })
    expect(resolveRef(syllabus, 'F.3')).toMatchObject({ kind: 'subheading', to: '/theory/F#F.3' })
    expect(resolveRef(syllabus, 'A')).toMatchObject({ kind: 'section', to: '/theory/A' })
    expect(resolveRef(syllabus, 'ZZ.9')).toBeUndefined()
  })

  it('steps have the fields the pages need', () => {
    for (const { step } of idx.entries) {
      expect(step.skill.length, step.id).toBeGreaterThan(3)
      expect(step.howToPractise.length, step.id).toBeGreaterThan(3)
      expect(step.doneWhen.length, step.id).toBeGreaterThan(3)
      expect(step.video.url, step.id).toMatch(/^https:\/\//)
      expect([0, 1, 2, 3]).toContain(step.importance)
    }
  })
})

describe('Guitar Path helpers', () => {
  it('moves through the whole path across stages', () => {
    const lastOfStage1 = idx.stages[0].steps.at(-1)!.id
    expect(nextStep(idx, lastOfStage1)?.stage.number).toBe(2)
    expect(prevStep(idx, 'GP-001')).toBeUndefined()
    expect(nextStep(idx, 'GP-142')).toBeUndefined()
  })

  it('reports progress', () => {
    const done = (id: string): StepStatus => (id === 'GP-001' || id === 'GP-002' ? 'done' : 'not-started')
    expect(stageProgress(idx.stages[0], done)).toMatchObject({ done: 2, total: idx.stages[0].steps.length })
    expect(pathProgress(idx, done)).toMatchObject({ done: 2, total: 142 })
  })

  it('suggests the first unfinished Must Know step', () => {
    const first = nextToLearn(idx, none)!
    expect(first.step.importance).toBe(3)
    expect(idx.entries.slice(0, first.order).every((e) => e.step.importance !== 3)).toBe(true)
    const after = nextToLearn(idx, (id) => (id === first.step.id ? 'done' : 'not-started'))!
    expect(after.order).toBeGreaterThan(first.order)
  })

  it('links library topics back to the steps that cite them', () => {
    expect(refCovers('AH.1', 'AH.1.4')).toBe(true)
    expect(refCovers('AH.1', 'AH.10.4')).toBe(false)
    expect(refCovers('A', 'AH.1.1')).toBe(false)
    expect(stepsForTopic(idx, 'AH.1.1').map((e) => e.step.id)).toContain('GP-001')
  })
})

describe('Guitar Knowledge Library', () => {
  const topics = syllabus.sections.filter((s) => LIBRARY_SECTIONS.includes(s.id)).flatMap(sectionTopics)

  it('covers sections AH–AR', () => {
    expect(syllabus.sections.filter((s) => LIBRARY_SECTIONS.includes(s.id))).toHaveLength(11)
    expect(topics.length).toBe(243)
  })

  it('gives every topic a valid automatic diagram', () => {
    for (const t of topics) checkDiagram(autoDiagram(`${t.title} ${t.guitarPath}`), t.id)
  })
})

describe('tab parser', () => {
  /** For tabs without rests: every slot is a note. */
  const parse = (spec: string) => parseTab(spec) as ExNote[]
  const tab = `
PM -------
e|-----------|
B|-----------|
G|-----5h7---|
D|--5--------|
A|-----------|
E|-0-------x-|`

  it('reads frets, strings, columns and techniques', () => {
    const notes = parse(tab)
    expect(notes.map((n) => [n.string, n.fret])).toEqual([
      [0, 0],
      [2, 5],
      [3, 5],
      [3, 7],
      [0, 0],
    ])
    expect(notes[3].tech).toBe('h')
    expect(notes[4].tech).toBe('x')
    expect(notes[0].midi).toBe(40)
    expect(notes[2].midi).toBe(STANDARD_TUNING[3] + 5)
  })

  it('palm-mutes the columns under PM', () => {
    const notes = parse(tab)
    expect(notes.slice(0, 4).every((n) => n.palmMute)).toBe(true)
    expect(notes[4].palmMute).toBeUndefined()
  })

  it('groups notes in the same column into one strike', () => {
    const [chord] = parse(`e|-0-|\nB|-1-|\nG|-0-|\nD|-2-|\nA|-3-|\nE|---|`)
    expect(chord.string).toBe(1)
    expect(chord.with?.map((w) => w.string)).toEqual([2, 3, 4, 5])
  })

  it('reads bends, releases, slides, pull-offs and vibrato', () => {
    const notes = parse(`e|-------------|\nB|-------------|\nG|-7b-r7p5-/9~-|\nD|-------------|\nA|-------------|\nE|-------------|`)
    expect(notes.map((n) => n.tech)).toEqual(['b', 'r', 'p', '/'])
    expect(notes[0].bend).toBe(2)
    expect(notes[0].midi).toBe(STANDARD_TUNING[3] + 9)
    expect(notes[3].vibrato).toBe(true)
    expect(parse(`e|-7b8-|\nB|-----|\nG|-----|\nD|-----|\nA|-----|\nE|-----|`)[0].bend).toBe(1)
  })

  it('fills fingers only when the notes fit one hand position', () => {
    expect(parse(`e|-5-6-7-8-|\nB|---------|\nG|---------|\nD|---------|\nA|---------|\nE|---------|`).map((n) => n.finger)).toEqual([1, 2, 3, 4])
    expect(parse(`e|-1-9-|\nB|-----|\nG|-----|\nD|-----|\nA|-----|\nE|-----|`).map((n) => n.finger)).toEqual([null, null])
  })

  it('rejects tabs without six strings', () => {
    expect(() => parseTab('e|-0-|\nB|-1-|')).toThrow()
  })

  it('adds pick directions', () => {
    const notes = withPicks(parseTab(`e|-5-6-7-|\nB|-------|\nG|-------|\nD|-------|\nA|-------|\nE|-------|`), 'D U')
    expect(notes.map((n) => n?.stroke)).toEqual(['down', 'up', 'down'])
  })

  it('reads rests as empty slots, and the pick hand keeps moving through them', () => {
    const notes = parseTab(`e|---.-----|\nB|---------|\nG|---------|\nD|---------|\nA|---------|\nE|-0---0-0-|`)
    expect(notes.map((n) => n?.fret ?? null)).toEqual([0, null, 0, 0])
    expect(withPicks(notes, 'D U').map((n) => n?.stroke ?? null)).toEqual(['down', null, 'down', 'up'])
  })

  it('counts the notes and rests in each bar', () => {
    expect(tabBarSizes(`e|-0-1-|-3-.-1-|-0-|\nB|-----|-------|---|\nG|-----|-------|---|\nD|-----|-------|---|\nA|-----|-------|---|\nE|-----|-------|---|`)).toEqual([2, 3, 1])
    expect(tabBarSizes(`PM ----\ne|-0-0-|\nB|-----|\nG|-----|\nD|-----|\nA|-----|\nE|-----|`)).toEqual([2])
  })
})

describe('practice engine', () => {
  const levels: PracticeLevel[] = [1, 2, 3, 4, 5]

  it('parses strum patterns', () => {
    const p = parseStrum('D - D U - U D U')
    expect(p.perBeat).toBe(2)
    expect(p.slots.map((s) => s.stroke)).toEqual(['D', null, 'D', 'U', null, 'U', 'D', 'U'])
    expect(parseStrum('D> X D x').slots).toEqual([{ stroke: 'D', accent: true }, { stroke: 'D', muted: true }, { stroke: 'D' }, { stroke: 'U', muted: true }])
    expect(strumText(parseStrum('D> - X U'))).toBe('D> - X U')
    expect(() => parseStrum('D U D')).toThrow()
    const six = parseStrum('6/8 D - U D> - U')
    expect(six).toMatchObject({ perBeat: 3, meter: '6/8' })
    expect(strumText(six)).toBe('6/8 D - U D> - U')
    expect(parseStrum('3/4 D - D U D U')).toMatchObject({ perBeat: 2, meter: '3/4' })
    expect(() => parseStrum('6/8 D U D U')).toThrow()
    expect(parseStrum('7/8 D U D U D U D')).toMatchObject({ perBeat: 2, meter: '7/8' })
    expect(countsFor(2, '7/8')).toEqual(['1', '2', '1', '2', '1', '2', '3'])
    expect(parseStrum('5/4 D D D D D').slots).toHaveLength(5)
  })

  it('makes the same exercise from the same seed', () => {
    for (const l of levels) {
      expect(strumPattern(l, 42)).toEqual(strumPattern(l, 42))
      expect(chordChanges(l, 42)).toEqual(chordChanges(l, 42))
      expect(rhythmBar(l, 42)).toEqual(rhythmBar(l, 42))
      expect(pickingExercise('spider', l, 42).notes).toEqual(pickingExercise('spider', l, 42).notes)
    }
    expect(noteQuestion([0, 1], true, 9, STANDARD_TUNING)).toEqual(noteQuestion([0, 1], true, 9, STANDARD_TUNING))
    expect([rng(5)(), rng(5)()]).toEqual([rng(5)(), rng(5)()].reverse())
    expect(dice(3).shuffle([1, 2, 3, 4, 5])).toEqual(dice(3).shuffle([1, 2, 3, 4, 5]))
  })

  it('varies with the seed', () => {
    const patterns = new Set(Array.from({ length: 20 }, (_, i) => strumText(strumPattern(3, i + 1))))
    expect(patterns.size).toBeGreaterThan(5)
  })

  it('strum patterns keep the pendulum: downs on even slots, ups on odd', () => {
    for (const l of levels)
      for (let seed = 1; seed < 30; seed++) {
        const p = strumPattern(l, seed)
        expect([4, 8, 16]).toContain(p.slots.length)
        expect(p.slots[0].stroke).toBe('D')
        if (l >= 3) p.slots.forEach((s, i) => s.stroke && expect(s.stroke).toBe(i % 2 ? 'U' : 'D'))
      }
  })

  it('chord drills only use chords with a known shape', () => {
    for (const l of levels)
      for (let seed = 1; seed < 40; seed++) {
        const d = chordChanges(l, seed)
        expect(new Set(d.chords).size).toBe(d.chords.length)
        for (const c of d.chords) expect(knownChord(c), c).toBe(true)
      }
  })

  it('note questions point at the right frets', () => {
    for (let seed = 1; seed < 50; seed++) {
      const q = noteQuestion([0, 1, 2, 3, 4, 5], false, seed, STANDARD_TUNING)
      expect(q.frets.length).toBeGreaterThan(0)
      for (const f of q.frets) expect((STANDARD_TUNING[q.string] + f) % 12).toBe(q.pc)
    }
  })

  it('rhythm bars have one cell per slot and at least one hit', () => {
    for (const l of levels)
      for (let seed = 1; seed < 30; seed++) {
        const r = rhythmBar(l, seed)
        expect(r.grid).toMatch(/^[x-]+$/)
        expect(r.grid.length).toBe(r.perBeat * 4)
        expect(r.grid).toContain('x')
      }
  })

  it('picking exercises exist for every kind and level', () => {
    for (const kind of ['spider', 'chromatic', 'string-skip', 'alternate'] as const)
      for (const l of levels) expect(pickingExercise(kind, l, 1).notes.length, `${kind} ${l}`).toBeGreaterThan(0)
  })
})

// ── Lesson content (guitar/content/stage-NN.ts) ───────────────

const contentFiles = import.meta.glob<{ default: Record<string, StepContent> }>('./guitar/content/stage-*.ts', { eager: true })
const SCALE_IDS = new Set(SCALES.map((s) => s.id))

/** Bars that do not fit the meter (every bar full, the last one may be shorter), as "bar n: size". */
export function badBars(d: Extract<DiagramSpec, { type: 'tab' | 'picking' }>): string[] {
  const perBar = (d.perBeat ?? 2) * (d.beatsPerBar ?? 4)
  const sizes = tabBarSizes(d.tab)
  return sizes.flatMap((n, i) => ((i < sizes.length - 1 ? n === perBar : n <= perBar) ? [] : [`bar ${i + 1}: ${n} notes, expected ${perBar}`]))
}

function checkDiagram(d: DiagramSpec, where: string) {
  expect(d.caption.length, where).toBeGreaterThan(0)
  switch (d.type) {
    case 'chord':
      expect(d.frets, where).toHaveLength(6)
      if (d.fingers) expect(d.fingers, where).toHaveLength(6)
      break
    case 'fretboard':
      expect(d.notes.length, where).toBeGreaterThan(0)
      for (const n of d.notes) expect(n, where).toMatch(/^[1-6]:\d{1,2}(:.*)?$/)
      break
    case 'scale':
      expect(SCALE_IDS.has(d.scale), `${where} ${d.scale}`).toBe(true)
      expect(ROOTS.map((r) => r.toLowerCase()).concat(['db', 'gb', 'a#', 'd#', 'g#']), where).toContain(d.root.toLowerCase())
      break
    case 'tab':
      if (d.tuning) expect(TUNINGS.map((t) => t.id), where).toContain(d.tuning)
      expect(parseTab(d.tab).length, where).toBeGreaterThan(0)
      expect(badBars(d), where).toEqual([])
      break
    case 'picking':
      expect(parseTab(d.tab).length, where).toBeGreaterThan(0)
      expect(badBars(d), where).toEqual([])
      break
    case 'strum':
      expect(() => parseStrum(d.pattern), where).not.toThrow()
      break
    case 'rhythm':
      expect(d.grid, where).toMatch(/^[x-]+$/)
      expect([4, 8, 12, 16], where).toContain(d.grid.length)
      break
  }
}

function checkExercise(e: ExercisePreset, where: string) {
  expect(e.label.length, where).toBeGreaterThan(0)
  expect(e.bpm[0], where).toBeGreaterThan(0)
  expect(e.bpm[0], where).toBeLessThanOrEqual(e.bpm[1])
  if (e.kind === 'chord-changes') for (const c of e.chords) expect(knownChord(c), `${where} chord ${c}`).toBe(true)
  if (e.kind === 'scale') expect(SCALE_IDS.has(e.scale), `${where} ${e.scale}`).toBe(true)
  if (e.kind === 'notes') for (const s of e.strings) expect(s >= 0 && s <= 5, where).toBe(true)
}

describe('lesson content', () => {
  it('files are named stage-01 … stage-12', () => {
    for (const file of Object.keys(contentFiles)) expect(file).toMatch(/stage-(0[1-9]|1[0-2])\.ts$/)
  })

  for (const [file, mod] of Object.entries(contentFiles)) {
    const n = Number(/stage-(\d+)/.exec(file)![1])
    const stage = idx.stages.find((s) => s.number === n)!

    it(`${file}: covers every step of stage ${n} with complete lessons`, () => {
      expect(Object.keys(mod.default).sort()).toEqual(stage.steps.map((s) => s.id).sort())
      for (const [id, c] of Object.entries(mod.default)) {
        expect(c.intro.length, id).toBeGreaterThan(40)
        expect(c.steps.length, id).toBeGreaterThanOrEqual(3)
        expect(c.mistakes.length, id).toBeGreaterThanOrEqual(1)
        expect(c.tips.length, id).toBeGreaterThanOrEqual(1)
        expect(c.diagrams.length, id).toBeGreaterThanOrEqual(1)
        expect(c.exercises.length, id).toBeGreaterThanOrEqual(1)
        c.diagrams.forEach((d, i) => checkDiagram(d, `${id} diagram ${i}`))
        c.exercises.forEach((e, i) => checkExercise(e, `${id} exercise ${i}`))
      }
    })
  }
})
