// Types for Guitar Path lesson content (guitar/content/stage-NN.ts). Pure data, no React.

import type { PracticeLevel } from '../../theory/guitarPractice'

export type { PracticeLevel }

/** Views the HandPositionDiagram can draw. */
export type HandView =
  | 'posture-sitting'
  | 'posture-standing'
  | 'pick-grip'
  | 'thumb-behind-neck'
  | 'fingertip'
  | 'wrist'
  | 'palm-mute'
  | 'fingerstyle'
  | 'barre'

/**
 * A diagram on a step page. Every visual is drawn from one of these small specs.
 * - chord: a chord box. `frets` low E → high e, null = muted, 0 = open.
 * - fretboard: dots on the neck; `notes` as "string:fret:label" (string 6 = low E … 1 = high e).
 * - scale: a scale position from the theory engine (Scales page ids), `box` 0-based.
 * - tab: an original tab in ASCII (see parseTab in theory/tabSpec.ts).
 * - picking: a tab with pick directions written under it ("D U D U…", repeated as needed).
 * - strum: one bar of strums, one token per slot (see theory/guitarPractice.ts).
 * - rhythm: one bar of rhythm on a grid: "x" = hit, "-" = rest, one character per slot.
 * - hand / anatomy: labelled illustrations.
 */
export type DiagramSpec =
  | { type: 'chord'; name: string; frets: (number | null)[]; fingers?: number[]; baseFret?: number; barre?: number; caption: string }
  | { type: 'fretboard'; notes: string[]; frets?: [number, number]; caption: string }
  | { type: 'scale'; scale: string; root: string; box: number; /** Three notes per string instead of a box shape (7-note scales). */ nps3?: boolean; caption: string }
  | { type: 'tab'; tab: string; perBeat?: number; /** Beats per bar (default 4), e.g. 3 for 3/4. */ beatsPerBar?: number; /** Tuning id from theory/tunings.ts (default standard), e.g. 'drop-d'. */ tuning?: string; caption: string }
  | { type: 'picking'; tab: string; picks: string; perBeat?: number; beatsPerBar?: number; caption: string }
  | { type: 'strum'; pattern: string; caption: string }
  | { type: 'rhythm'; grid: string; caption: string }
  | { type: 'hand'; view: HandView; caption: string }
  | { type: 'anatomy'; caption: string }

/** A ready-made exercise from the practice engine, with a tempo to start at and one to reach. */
export type ExercisePreset = { label: string; bpm: [number, number] } & (
  | { kind: 'chord-changes'; chords: string[]; beatsPerChord: number }
  | { kind: 'strum'; level: PracticeLevel }
  | { kind: 'picking'; pattern: 'spider' | 'chromatic' | 'string-skip' | 'alternate'; level: PracticeLevel }
  | { kind: 'scale'; scale: string; root: string; level: PracticeLevel }
  | { kind: 'notes'; strings: number[]; naturalOnly: boolean }
  | { kind: 'rhythm'; level: PracticeLevel }
)

export interface StepContent {
  /** What this step is and why it matters. */
  intro: string
  /** Numbered instructions. */
  steps: string[]
  mistakes: { mistake: string; fix: string }[]
  tips: string[]
  diagrams: DiagramSpec[]
  exercises: ExercisePreset[]
}
