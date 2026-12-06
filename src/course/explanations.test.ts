import { describe, expect, it } from 'vitest'
import syllabus from './music-theory-syllabus.json'
import { explainedSections, loadExplanations } from './explanations'
import { SECTION_PRACTICE, practiceFor, sectionPractice } from './practice'
import { SCALES } from '../theory/scales'
import type { Syllabus } from './syllabus'

const data = syllabus as Syllabus
const topicsBySection = new Map(data.sections.map((s) => [s.id, new Set(s.subheadings.flatMap((h) => h.topics.map((t) => t.id)))]))
const ROUTES = ['/scales', '/chords', '/practice', '/tuner', '/metronome', '/solos']

describe('explanations', () => {
  it('has a file only for real sections', () => {
    for (const id of explainedSections()) expect(topicsBySection.has(id), `explanations/${id}.ts`).toBe(true)
  })

  it('keys every explanation to a topic of its own section, with real content', async () => {
    for (const sectionId of explainedSections()) {
      const map = await loadExplanations(sectionId)
      const topics = topicsBySection.get(sectionId)!
      for (const [topicId, ex] of Object.entries(map)) {
        expect(topics.has(topicId), `${topicId} is not a topic in section ${sectionId}`).toBe(true)
        expect(ex.body.length, topicId).toBeGreaterThan(0)
        for (const p of [...ex.body, ex.guitar ?? '', ...(ex.practice ?? [])]) {
          expect(p.split('**').length % 2, `unbalanced ** in ${topicId}`).toBe(1)
        }
      }
    }
  })

  it('returns an empty map for a section with no file', async () => {
    expect(await loadExplanations('no-such-section')).toEqual({})
  })
})

describe('practice activities', () => {
  it('covers every syllabus section', () => {
    for (const s of data.sections) expect(SECTION_PRACTICE[s.id], `section ${s.id}`).toBeDefined()
  })

  it('links only to real routes and real scales', () => {
    for (const s of data.sections) {
      const { links, tasks, capstone } = sectionPractice(s.id)
      expect(tasks.length).toBeGreaterThan(0)
      expect(capstone.tasks.length).toBeGreaterThan(0)
      for (const l of links) {
        const url = new URL(l.to, 'http://x')
        expect(ROUTES, l.to).toContain(url.pathname)
        const scale = url.searchParams.get('scale')
        if (scale) expect(SCALES.some((x) => x.id === scale), l.to).toBe(true)
      }
    }
  })

  it('prefers a topic’s own tasks and puts title links first, without duplicates', () => {
    const own = practiceFor({ title: 'Dorian mode' }, 'G', ['Play D Dorian.'])
    expect(own.tasks).toEqual(['Play D Dorian.'])
    expect(own.links[0].to).toBe('/scales?scale=dorian')
    expect(new Set(own.links.map((l) => l.to)).size).toBe(own.links.length)
    expect(own.links.length).toBeLessThanOrEqual(4)

    const fallback = practiceFor({ title: 'Some topic' }, 'C')
    expect(fallback.tasks).toEqual(SECTION_PRACTICE.C.tasks)
    expect(fallback.links.map((l) => l.to)).toContain('/metronome')
  })
})
