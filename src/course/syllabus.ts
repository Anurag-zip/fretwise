// The Music Theory syllabus: types for music-theory-syllabus.json plus pure helpers.
// The JSON (~1.1 MB) is loaded with a dynamic import so it is not in the main bundle.

export type Importance = 0 | 1 | 2 | 3
export type TopicLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
export type Status = 'not-started' | 'learning' | 'done'

export interface Link {
  source?: string
  label: string
  url: string
}

export interface Topic {
  id: string // e.g. "A.1.1"
  title: string
  notes: Link & { source: string }
  /** English Wikipedia page title for the live summary, or null. */
  wikipediaTitle: string | null
  video: Link
  extra: Link & { source: string }
  /** Comma-separated YouTube channel names. */
  tryChannels: string
  /** Relevant to guitar players. */
  guitar: boolean
  guitarPath: string | null
  importance: Importance
  level: TopicLevel
}

export interface Subheading {
  id: string // e.g. "A.1"
  title: string
  topics: Topic[]
}

export interface Section {
  id: string // e.g. "A", "AB"
  title: string
  subheadings: Subheading[]
}

export interface Syllabus {
  title: string
  source: string
  importanceScale: Record<string, string>
  levels: TopicLevel[]
  sections: Section[]
}

export const IMPORTANCE_LABELS: Record<Importance, string> = {
  3: 'Must Know',
  2: 'Important',
  1: 'Good to Know',
  0: 'Not Important',
}
export const TOPIC_LEVELS: TopicLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert']
export const STATUS_LABELS: Record<Status, string> = { 'not-started': 'Not started', learning: 'Learning', done: 'Done' }

// ── Loading ───────────────────────────────────────────────────

let cache: Promise<SyllabusIndex> | null = null

/** Load and index the syllabus once (dynamic import → its own chunk). */
export function loadSyllabus(): Promise<SyllabusIndex> {
  cache ??= import('./music-theory-syllabus.json').then((m) => indexSyllabus(m.default as Syllabus))
  return cache
}

// ── Index & helpers ───────────────────────────────────────────

/** A topic together with where it lives and its position in syllabus order. */
export interface TopicEntry {
  topic: Topic
  section: Section
  subheading: Subheading
  order: number
}

export interface SyllabusIndex {
  syllabus: Syllabus
  sections: Section[]
  /** Every topic in syllabus order (section → sub-heading → topic). */
  entries: TopicEntry[]
  byId: Map<string, TopicEntry>
}

export function indexSyllabus(syllabus: Syllabus): SyllabusIndex {
  const entries: TopicEntry[] = []
  for (const section of syllabus.sections)
    for (const subheading of section.subheadings)
      for (const topic of subheading.topics) entries.push({ topic, section, subheading, order: entries.length })
  return { syllabus, sections: syllabus.sections, entries, byId: new Map(entries.map((e) => [e.topic.id, e])) }
}

export const getSection = (idx: SyllabusIndex, id: string) => idx.sections.find((s) => s.id === id)
export const getTopic = (idx: SyllabusIndex, id: string) => idx.byId.get(id)

/** The topic before / after `id` in syllabus order, crossing sub-heading and section boundaries. */
export function prevTopic(idx: SyllabusIndex, id: string): TopicEntry | undefined {
  const e = idx.byId.get(id)
  return e ? idx.entries[e.order - 1] : undefined
}
export function nextTopic(idx: SyllabusIndex, id: string): TopicEntry | undefined {
  const e = idx.byId.get(id)
  return e ? idx.entries[e.order + 1] : undefined
}

export const sectionTopics = (section: Section) => section.subheadings.flatMap((h) => h.topics)

export function counts(idx: SyllabusIndex) {
  return {
    sections: idx.sections.length,
    subheadings: idx.sections.reduce((n, s) => n + s.subheadings.length, 0),
    topics: idx.entries.length,
  }
}

// ── Filtering ─────────────────────────────────────────────────

export interface TopicFilters {
  /** Free text: every word must appear in the title or id. */
  query?: string
  importance?: Importance[]
  levels?: TopicLevel[]
  guitarOnly?: boolean
  statuses?: Status[]
}

export const hasFilters = (f: TopicFilters) =>
  Boolean(f.query?.trim() || f.importance?.length || f.levels?.length || f.guitarOnly || f.statuses?.length)

export function matches(topic: Topic, f: TopicFilters, statusOf: (id: string) => Status): boolean {
  if (f.importance?.length && !f.importance.includes(topic.importance)) return false
  if (f.levels?.length && !f.levels.includes(topic.level)) return false
  if (f.guitarOnly && !topic.guitar) return false
  if (f.statuses?.length && !f.statuses.includes(statusOf(topic.id))) return false
  const words = f.query?.toLowerCase().split(/\s+/).filter(Boolean) ?? []
  if (words.length) {
    const hay = `${topic.id} ${topic.title}`.toLowerCase()
    if (!words.every((w) => hay.includes(w))) return false
  }
  return true
}

const LEVEL_RANK: Record<TopicLevel, number> = { Beginner: 0, Intermediate: 1, Advanced: 2, Expert: 3 }

/** First topic that isn't done: Must Know first, then Beginner level, then syllabus order. */
export function nextUp(idx: SyllabusIndex, statusOf: (id: string) => Status): TopicEntry | undefined {
  let best: TopicEntry | undefined
  const rank = (e: TopicEntry) => [3 - e.topic.importance, LEVEL_RANK[e.topic.level], e.order]
  for (const e of idx.entries) {
    if (statusOf(e.topic.id) === 'done') continue
    if (!best) {
      best = e
      continue
    }
    const [a, b] = [rank(e), rank(best)]
    if (a[0] < b[0] || (a[0] === b[0] && (a[1] < b[1] || (a[1] === b[1] && a[2] < b[2])))) best = e
  }
  return best
}

/** Done / total for a list of topics. */
export function progressOf(topics: Topic[], statusOf: (id: string) => Status) {
  const done = topics.filter((t) => statusOf(t.id) === 'done').length
  return { done, total: topics.length, pct: topics.length ? Math.round((done / topics.length) * 100) : 0 }
}
