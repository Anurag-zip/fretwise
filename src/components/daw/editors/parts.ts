// Shared data for the part editors.

import { defaultGenerator, type DawTrack, type Generator, type NoteClip } from '../../../audio/daw/project'

export const CHORD_PRESETS = ['Am F C G', 'C G Am F', 'G D Em C', 'Dm7 G7 Cmaj7 Cmaj7', 'E A B A', 'A7 D7 A7 E7', 'Em C G D', 'F G Am Am']

/** The chords-to-part settings of a clip (or the track's defaults for a part written by hand). */
export function partGenerator(track: DawTrack, clip: NoteClip): Extract<Generator, { kind: 'part' }> {
  const g = clip.gen?.kind === 'part' ? clip.gen : defaultGenerator(track)
  return g?.kind === 'part' ? g : { kind: 'part', chords: 'Am F C G', style: '', seed: 1 }
}
