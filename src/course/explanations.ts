// Fretwise's own explanation of each Music Theory topic, written for guitar players.
// One file per syllabus section in ./explanations/<sectionId>.ts, each lazily loaded
// (so ~1,300 explanations never sit in the main bundle). A topic without an entry
// still gets its section's practice activity (practice.ts).

export interface Explanation {
  /** What the topic means in music, in plain words. Supports **bold** and `code`. */
  body: string[]
  /** How it shows up on the guitar. */
  guitar?: string
  /** Topic-specific "pick up the guitar" tasks; replaces the section's default tasks. */
  practice?: string[]
}

export type ExplanationMap = Record<string, Explanation>

const files = import.meta.glob<{ default: ExplanationMap }>('./explanations/*.ts')

const cache = new Map<string, Promise<ExplanationMap>>()

/** All explanations for one section (an empty map if none are written yet). */
export function loadExplanations(sectionId: string): Promise<ExplanationMap> {
  let p = cache.get(sectionId)
  if (!p) {
    const load = files[`./explanations/${sectionId}.ts`]
    p = load ? load().then((m) => m.default) : Promise.resolve({})
    cache.set(sectionId, p)
  }
  return p
}

/** Section ids that have an explanations file. */
export const explainedSections = () => Object.keys(files).map((f) => f.replace(/^.*\/(.+)\.ts$/, '$1'))
