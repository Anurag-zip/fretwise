// The Guitar Path: 12 stages / 142 steps from guitar-path.json, plus pure helpers.
// The JSON is loaded with a dynamic import (its own chunk). Lesson text for each step
// lives in guitar/content/stage-NN.ts, loaded per stage.

import type { Importance, SyllabusIndex } from './syllabus'
import type { StepContent } from './guitar/types'

export interface GuitarStep {
  id: string // "GP-001"
  skill: string
  howToPractise: string
  doneWhen: string
  songs: string[]
  /** Ids in music-theory-syllabus.json: topic "AH.1.1", sub-heading "F.3" or section "A". */
  theoryRefs: string[]
  suggestedTime: string
  video: { label: string; url: string }
  importance: Importance
}

export interface GuitarStage {
  id: string
  number: number
  title: string
  timeframe: string
  note: string | null
  /** A parallel track (can be studied alongside the main path). */
  parallel: boolean
  steps: GuitarStep[]
}

export interface GuitarPath {
  title: string
  source: string
  note: string
  importanceScale: Record<string, string>
  stages: GuitarStage[]
}

export type StepStatus = 'not-started' | 'learning' | 'practising' | 'done'

export const STEP_STATUSES: StepStatus[] = ['not-started', 'learning', 'practising', 'done']
export const STEP_STATUS_LABELS: Record<StepStatus, string> = {
  'not-started': 'Not started',
  learning: 'Learning',
  practising: 'Practising',
  done: 'Done',
}

/** The guitar sections of the Music Theory syllabus: the Guitar Knowledge Library. */
export const LIBRARY_SECTIONS = ['AH', 'AI', 'AJ', 'AK', 'AL', 'AM', 'AN', 'AO', 'AP', 'AQ', 'AR']

// ── Loading ───────────────────────────────────────────────────

export interface StepEntry {
  step: GuitarStep
  stage: GuitarStage
  /** Position in the whole path (0-based). */
  order: number
  /** Position inside its stage (0-based). */
  index: number
}

export interface GuitarPathIndex {
  path: GuitarPath
  stages: GuitarStage[]
  entries: StepEntry[]
  byId: Map<string, StepEntry>
}

export function indexGuitarPath(path: GuitarPath): GuitarPathIndex {
  const entries: StepEntry[] = []
  for (const stage of path.stages) stage.steps.forEach((step, index) => entries.push({ step, stage, order: entries.length, index }))
  return { path, stages: path.stages, entries, byId: new Map(entries.map((e) => [e.step.id, e])) }
}

let cache: Promise<GuitarPathIndex> | null = null

export function loadGuitarPath(): Promise<GuitarPathIndex> {
  cache ??= import('./guitar-path.json').then((m) => indexGuitarPath(m.default as GuitarPath))
  return cache
}

const contentModules = import.meta.glob<{ default: Record<string, StepContent> }>('./guitar/content/stage-*.ts')

/** Lesson content for one stage (an empty record if that stage has none yet). */
export async function loadStageContent(stage: number): Promise<Record<string, StepContent>> {
  const load = contentModules[`./guitar/content/stage-${String(stage).padStart(2, '0')}.ts`]
  return load ? (await load()).default : {}
}

// ── Helpers ───────────────────────────────────────────────────

export const getStep = (idx: GuitarPathIndex, id: string) => idx.byId.get(id)
export const getStage = (idx: GuitarPathIndex, n: number) => idx.stages.find((s) => s.number === n)
export const prevStep = (idx: GuitarPathIndex, id: string) => {
  const e = idx.byId.get(id)
  return e ? idx.entries[e.order - 1] : undefined
}
export const nextStep = (idx: GuitarPathIndex, id: string) => {
  const e = idx.byId.get(id)
  return e ? idx.entries[e.order + 1] : undefined
}

export function stageProgress(stage: GuitarStage, statusOf: (id: string) => StepStatus) {
  const done = stage.steps.filter((s) => statusOf(s.id) === 'done').length
  const started = stage.steps.filter((s) => statusOf(s.id) !== 'not-started').length
  return { done, started, total: stage.steps.length, pct: stage.steps.length ? Math.round((done / stage.steps.length) * 100) : 0 }
}

export function pathProgress(idx: GuitarPathIndex, statusOf: (id: string) => StepStatus) {
  const done = idx.entries.filter((e) => statusOf(e.step.id) === 'done').length
  return { done, total: idx.entries.length, pct: Math.round((done / idx.entries.length) * 100) }
}

/** “What should I learn next?”: the first unfinished Must Know step, in path order (else the first unfinished step). */
export function nextToLearn(idx: GuitarPathIndex, statusOf: (id: string) => StepStatus): StepEntry | undefined {
  const open = idx.entries.filter((e) => statusOf(e.step.id) !== 'done')
  return open.find((e) => e.step.importance === 3) ?? open[0]
}

export interface ResolvedRef {
  id: string
  kind: 'topic' | 'subheading' | 'section'
  title: string
  /** Where it lives in the Music Theory section. */
  to: string
}

/** Turn a theoryRef ("AH.1.1", "F.3" or "A") into a title and a Music Theory link. */
export function resolveRef(syllabus: SyllabusIndex, ref: string): ResolvedRef | undefined {
  const topic = syllabus.byId.get(ref)
  if (topic) return { id: ref, kind: 'topic', title: topic.topic.title, to: `/theory/topic/${ref}` }
  const sectionId = ref.split('.')[0]
  const section = syllabus.sections.find((s) => s.id === sectionId)
  if (!section) return undefined
  if (section.id === ref) return { id: ref, kind: 'section', title: section.title, to: `/theory/${section.id}` }
  const sub = section.subheadings.find((h) => h.id === ref)
  return sub ? { id: ref, kind: 'subheading', title: sub.title, to: `/theory/${section.id}#${sub.id}` } : undefined
}

/** Does a theoryRef cover this topic (exactly, or as its sub-heading or section)? */
export const refCovers = (ref: string, topicId: string) => ref === topicId || topicId.startsWith(`${ref}.`)

/** Guitar Path steps that point at a syllabus topic. */
export function stepsForTopic(idx: GuitarPathIndex, topicId: string): StepEntry[] {
  return idx.entries.filter((e) => e.step.theoryRefs.some((r) => refCovers(r, topicId)))
}
