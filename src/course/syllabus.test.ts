import { describe, expect, it } from 'vitest'
import raw from './music-theory-syllabus.json'
import { counts, getSection, getTopic, indexSyllabus, matches, nextTopic, nextUp, prevTopic, progressOf, type Status, type Syllabus } from './syllabus'
import { LESSON_TOPICS } from './lessonTopics'
import { ALL_LESSONS } from './curriculum'
import { appLinksFor, scaleInTitle } from './appLinks'

const idx = indexSyllabus(raw as Syllabus)
const none = (): Status => 'not-started'

describe('syllabus data', () => {
  it('has 48 sections, 116 sub-headings and 1322 topics', () => {
    expect(counts(idx)).toEqual({ sections: 48, subheadings: 116, topics: 1322 })
  })

  it('has unique ids at every level', () => {
    const ids = [...idx.sections.map((s) => s.id), ...idx.sections.flatMap((s) => s.subheadings.map((h) => h.id)), ...idx.entries.map((e) => e.topic.id)]
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('gives every topic a title, level, importance and video url', () => {
    for (const { topic: t } of idx.entries) {
      expect(t.title.trim(), t.id).not.toBe('')
      expect(['Beginner', 'Intermediate', 'Advanced', 'Expert'], t.id).toContain(t.level)
      expect([0, 1, 2, 3], t.id).toContain(t.importance)
      expect(t.video.url, t.id).toMatch(/^https:\/\//)
      expect(t.notes.url, t.id).toMatch(/^https:\/\//)
    }
  })

  it('nests ids: topic A.1.1 lives in sub-heading A.1 of section A', () => {
    for (const e of idx.entries) {
      expect(e.topic.id.startsWith(`${e.subheading.id}.`), e.topic.id).toBe(true)
      expect(e.subheading.id.startsWith(`${e.section.id}.`), e.topic.id).toBe(true)
    }
  })
})

describe('syllabus helpers', () => {
  it('looks up sections and topics', () => {
    expect(getSection(idx, 'F')?.title).toBe('Scales')
    expect(getTopic(idx, 'B.1.1')?.topic.title).toMatch(/musical alphabet/i)
    expect(getTopic(idx, 'nope')).toBeUndefined()
  })

  it('walks prev / next across sub-heading and section boundaries', () => {
    const lastOfA1 = getSection(idx, 'A')!.subheadings[0].topics.at(-1)!
    expect(nextTopic(idx, lastOfA1.id)?.topic.id).toBe('A.2.1')
    expect(prevTopic(idx, 'A.2.1')?.topic.id).toBe(lastOfA1.id)

    const lastOfA = getSection(idx, 'A')!.subheadings.at(-1)!.topics.at(-1)!
    expect(nextTopic(idx, lastOfA.id)?.section.id).toBe('B')
    expect(prevTopic(idx, 'B.1.1')?.topic.id).toBe(lastOfA.id)

    expect(prevTopic(idx, idx.entries[0].topic.id)).toBeUndefined()
    expect(nextTopic(idx, idx.entries.at(-1)!.topic.id)).toBeUndefined()
  })

  it('filters by text, importance, level, guitar and status', () => {
    const t = getTopic(idx, 'F.3.2')!.topic // Minor pentatonic scale
    expect(matches(t, { query: 'minor PENTA' }, none)).toBe(true)
    expect(matches(t, { query: 'major pentatonic' }, none)).toBe(false)
    expect(matches(t, { importance: [3] }, none)).toBe(t.importance === 3)
    expect(matches(t, { levels: ['Expert'] }, none)).toBe(t.level === 'Expert')
    expect(matches(t, { statuses: ['done'] }, none)).toBe(false)
    expect(matches(t, { statuses: ['done'] }, () => 'done')).toBe(true)
    const guitarOnly = idx.entries.filter((e) => matches(e.topic, { guitarOnly: true }, none))
    expect(guitarOnly.every((e) => e.topic.guitar)).toBe(true)
  })

  it('suggests Must Know, then Beginner topics next', () => {
    const first = nextUp(idx, none)!
    expect(first.topic.importance).toBe(3)
    expect(first.topic.level).toBe('Beginner')
    const done = new Set([first.topic.id])
    expect(nextUp(idx, (id) => (done.has(id) ? 'done' : 'not-started'))!.topic.id).not.toBe(first.topic.id)
    expect(nextUp(idx, () => 'done')).toBeUndefined()
  })

  it('computes progress', () => {
    const topics = getSection(idx, 'E')!.subheadings.flatMap((h) => h.topics)
    const p = progressOf(topics, (id) => (id === topics[0].id ? 'done' : 'learning'))
    expect(p).toEqual({ done: 1, total: topics.length, pct: Math.round(100 / topics.length) })
  })
})

describe('lessons and app links', () => {
  it('maps every hand-written lesson to a real topic', () => {
    for (const l of ALL_LESSONS) expect(getTopic(idx, LESSON_TOPICS[l.id]), l.id).toBeDefined()
    expect(Object.keys(LESSON_TOPICS).sort()).toEqual(ALL_LESSONS.map((l) => l.id).sort())
  })

  it('finds the library scale named in a topic title', () => {
    expect(scaleInTitle('Dorian mode')?.id).toBe('dorian')
    expect(scaleInTitle('Natural minor scale (Aeolian)')?.id).toBe('aeolian')
    expect(scaleInTitle('Minor pentatonic scale')?.id).toBe('minor-pent')
    expect(scaleInTitle('Major blues scale')?.id).toBe('major-blues')
    expect(scaleInTitle('Harmonic minor scale')?.id).toBe('harmonic-minor')
    expect(scaleInTitle('Whole-tone scale')?.id).toBe('whole-tone')
    expect(scaleInTitle('Ultralocrian (Super Locrian ♭♭7)')?.id).toBe('ultralocrian')
    expect(scaleInTitle('Bebop scales (dominant, major, minor, dorian)')?.id).toBe('bebop-dominant')
    expect(scaleInTitle('Major triad')).toBeUndefined()
  })

  it('links topics to the right tool', () => {
    expect(appLinksFor('Phrygian mode')[0].to).toBe('/scales?scale=phrygian')
    expect(appLinksFor('Major triad').map((l) => l.to)).toContain('/chords')
    expect(appLinksFor('Drop D tuning').map((l) => l.to)).toContain('/tuner')
    expect(appLinksFor('Tempo & BPM').map((l) => l.to)).toContain('/metronome')
    expect(appLinksFor('History of the troubadours')).toEqual([])
  })
})
