import { noteToMidi } from './notes'

export interface Tuning {
  id: string
  name: string
  group: 'Standard' | 'Drop' | 'Open' | 'Other' | 'Extended range' | 'Custom'
  /** Lowest string first, scientific pitch notation. */
  notes: string[]
  info?: string
}

export const TUNINGS: Tuning[] = [
  { id: 'standard', name: 'Standard E', group: 'Standard', notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'], info: 'The default tuning for almost all guitar music.' },
  { id: 'eb-standard', name: 'E♭ Standard (half step down)', group: 'Standard', notes: ['Eb2', 'Ab2', 'Db3', 'Gb3', 'Bb3', 'Eb4'], info: 'Hendrix, SRV, Guns N\' Roses, Van Halen. Same shapes, slightly darker and easier to bend.' },
  { id: 'd-standard', name: 'D Standard (whole step down)', group: 'Standard', notes: ['D2', 'G2', 'C3', 'F3', 'A3', 'D4'], info: 'Heavy and loose; used in metal and grunge.' },
  { id: 'cs-standard', name: 'C♯ Standard', group: 'Standard', notes: ['C#2', 'F#2', 'B2', 'E3', 'G#3', 'C#4'] },
  { id: 'c-standard', name: 'C Standard', group: 'Standard', notes: ['C2', 'F2', 'Bb2', 'Eb3', 'G3', 'C4'] },
  { id: 'b-standard', name: 'B Standard', group: 'Standard', notes: ['B1', 'E2', 'A2', 'D3', 'F#3', 'B3'], info: 'Baritone-style tuning; needs heavier strings.' },
  { id: 'drop-d', name: 'Drop D', group: 'Drop', notes: ['D2', 'A2', 'D3', 'G3', 'B3', 'E4'], info: 'Lower only the 6th string a whole step. One-finger power chords on the bottom three strings.' },
  { id: 'drop-cs', name: 'Drop C♯', group: 'Drop', notes: ['C#2', 'G#2', 'C#3', 'F#3', 'A#3', 'D#4'], info: 'E♭ standard with the 6th string dropped.' },
  { id: 'drop-c', name: 'Drop C', group: 'Drop', notes: ['C2', 'G2', 'C3', 'F3', 'A3', 'D4'], info: 'D standard with the 6th string dropped. Very common in modern metal.' },
  { id: 'drop-b', name: 'Drop B', group: 'Drop', notes: ['B1', 'F#2', 'B2', 'E3', 'G#3', 'C#4'] },
  { id: 'drop-a', name: 'Drop A', group: 'Drop', notes: ['A1', 'E2', 'A2', 'D3', 'F#3', 'B3'], info: 'Usually on a baritone guitar.' },
  { id: 'double-drop-d', name: 'Double Drop D', group: 'Drop', notes: ['D2', 'A2', 'D3', 'G3', 'B3', 'D4'], info: 'Both E strings dropped to D (Neil Young).' },
  { id: 'open-d', name: 'Open D', group: 'Open', notes: ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'], info: 'Strums a D major chord open. Great for slide.' },
  { id: 'open-dm', name: 'Open D minor', group: 'Open', notes: ['D2', 'A2', 'D3', 'F3', 'A3', 'D4'] },
  { id: 'open-e', name: 'Open E', group: 'Open', notes: ['E2', 'B2', 'E3', 'G#3', 'B3', 'E4'], info: 'Slide blues (Duane Allman).' },
  { id: 'open-g', name: 'Open G', group: 'Open', notes: ['D2', 'G2', 'D3', 'G3', 'B3', 'D4'], info: 'Keith Richards\' favourite (often with the 6th string removed).' },
  { id: 'open-a', name: 'Open A', group: 'Open', notes: ['E2', 'A2', 'E3', 'A3', 'C#4', 'E4'] },
  { id: 'open-c', name: 'Open C', group: 'Open', notes: ['C2', 'G2', 'C3', 'G3', 'C4', 'E4'] },
  { id: 'dadgad', name: 'DADGAD', group: 'Other', notes: ['D2', 'A2', 'D3', 'G3', 'A3', 'D4'], info: 'Dsus4 sound — Celtic and fingerstyle (Led Zeppelin "Kashmir").' },
  { id: 'all-fourths', name: 'All Fourths', group: 'Other', notes: ['E2', 'A2', 'D3', 'G3', 'C4', 'F4'], info: 'Every string a 4th apart — shapes never shift at the B string.' },
  { id: 'nashville', name: 'Nashville (high-strung)', group: 'Other', notes: ['E3', 'A3', 'D4', 'G4', 'B3', 'E4'], info: 'Bottom four strings an octave up (needs a special string set).' },
  { id: 'seven-standard', name: '7-string Standard (B)', group: 'Extended range', notes: ['B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'] },
  { id: 'seven-drop-a', name: '7-string Drop A', group: 'Extended range', notes: ['A1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'] },
  { id: 'eight-standard', name: '8-string Standard (F♯)', group: 'Extended range', notes: ['F#1', 'B1', 'E2', 'A2', 'D3', 'G3', 'B3', 'E4'] },
  { id: 'bass-standard', name: 'Bass (4-string)', group: 'Extended range', notes: ['E1', 'A1', 'D2', 'G2'] },
]

export const tuningMidis = (t: Tuning) => t.notes.map(noteToMidi)
export const tuningById = (id: string) => TUNINGS.find((t) => t.id === id) ?? TUNINGS[0]

/** Resolve the active tuning, including the user's custom one. */
export function resolveTuning(id: string, customNotes: string[]): Tuning {
  if (id === 'custom') return { id: 'custom', name: 'Custom', group: 'Custom', notes: customNotes, info: 'Your own tuning — edit each string in the tuner.' }
  return tuningById(id)
}
