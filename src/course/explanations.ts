// Fretwise's own explanation of each Music Theory topic, written for guitar players.
// One file per syllabus section in ./explanations/<sectionId>.ts, each lazily loaded
// (so ~1,300 explanations never sit in the main bundle). A topic without an entry
// still gets its section's practice activity (practice.ts).

import type { TheoryDiagram } from './theoryDiagrams'

/**
 * A topic's lesson. Only `body` is required; the rest makes it a full lesson.
 * All text supports **bold** and `code`.
 */
export interface Explanation {
  /** The idea in one or two sentences, shown first. */
  summary?: string
  /** What the topic means in music, in plain words. */
  body: string[]
  /** The things to remember. */
  keyPoints?: string[]
  /** Worked examples and where to hear it, one per item. */
  examples?: string[]
  /** Where the idea comes from, when that helps understand it. */
  history?: string[]
  /** Diagrams drawn from data: keyboard, staff, waves, fretboard, chord boxes, tab… */
  diagrams?: TheoryDiagram[]
  /** How it shows up on the guitar. */
  guitar?: string
  /** Common misunderstandings and how to get it right. */
  mistakes?: { mistake: string; fix: string }[]
  /** Topic-specific "pick up the guitar" tasks; replaces the section's default tasks. */
  practice?: string[]
  /** Related topics (syllabus ids), to read next. */
  related?: string[]
  /** Where to try it in Fretwise (app routes), shown before the automatic links. */
  links?: { label: string; to: string }[]
}

export type ExplanationMap = Record<string, Explanation>

/**
 * The deep lesson for a topic, in ./lessons/<sectionId>.ts: merged on top of its explanation.
 * `more` paragraphs follow the explanation's body and `morePractice` follows its practice tasks;
 * every other field is added as it is.
 */
export type Deepening = Omit<Partial<Explanation>, 'body' | 'practice'> & { more?: string[]; morePractice?: string[] }
export type DeepeningMap = Record<string, Deepening>

const files = import.meta.glob<{ default: ExplanationMap }>('./explanations/*.ts')
const deepFiles = import.meta.glob<{ default: DeepeningMap }>('./lessons/*.ts')

const cache = new Map<string, Promise<ExplanationMap>>()

/** An explanation with its deep lesson merged in. */
export function deepen(base: Explanation | undefined, deep: Deepening | undefined): Explanation | undefined {
  if (!deep) return base
  const { more, morePractice, ...rest } = deep
  return { ...base, ...rest, body: [...(base?.body ?? []), ...(more ?? [])], practice: [...(base?.practice ?? []), ...(morePractice ?? [])] }
}

const load = <T,>(glob: Record<string, () => Promise<{ default: T }>>, path: string): Promise<T | Record<string, never>> => (glob[path] ? glob[path]().then((m) => m.default) : Promise.resolve({}))

/** All explanations for one section, with their deep lessons (an empty map if none are written yet). */
export function loadExplanations(sectionId: string): Promise<ExplanationMap> {
  let p = cache.get(sectionId)
  if (!p) {
    p = Promise.all([load(files, `./explanations/${sectionId}.ts`), load(deepFiles, `./lessons/${sectionId}.ts`)]).then(([base, deep]) => {
      const out: ExplanationMap = {}
      for (const id of new Set([...Object.keys(base), ...Object.keys(deep)])) {
        const merged = deepen((base as ExplanationMap)[id], (deep as DeepeningMap)[id])
        if (merged) out[id] = merged
      }
      return out
    })
    cache.set(sectionId, p)
  }
  return p
}

/** Section ids that have an explanations file. */
export const explainedSections = () => Object.keys(files).map((f) => f.replace(/^.*\/(.+)\.ts$/, '$1'))

/** Section ids that have a deep-lessons file. */
export const deepenedSections = () => Object.keys(deepFiles).map((f) => f.replace(/^.*\/(.+)\.ts$/, '$1'))
