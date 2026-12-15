// Bass, keys and melodic instruments: write a part from chords on the left, edit its notes on the right.

import type { DawTrack, NoteClip, Project } from '../../../audio/daw/project'
import EditorShell from './EditorShell'
import GeneratorForm from './GeneratorForm'
import PianoRoll from './PianoRoll'

export default function RollEditor({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  return (
    <EditorShell side={<GeneratorForm track={track} clip={clip} p={p} />}>
      <PianoRoll track={track} clip={clip} p={p} />
    </EditorShell>
  )
}
