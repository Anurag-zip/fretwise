// The panel under the timeline: the right editor for the focused track's clip (waveform tools,
// drum grid, piano roll or strum editor), and the track's sound and effects.

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { daw, type DawState } from '../../audio/daw/engine'
import { editorFor, KIND_LABEL, type Clip, type DawTrack, type NoteClip, type Project } from '../../audio/daw/project'
import GeneratorForm from './editors/GeneratorForm'
import AudioEditor from './editors/AudioEditor'
import DrumGrid from './editors/DrumGrid'
import PianoRoll from './editors/PianoRoll'
import StrumEditor from './editors/StrumEditor'
import TrackPanel from './editors/TrackPanel'
import TrackIcon from './TrackIcon'

const EDITOR_NAME = { wave: 'Audio', drums: 'Drum grid', roll: 'Piano roll', strum: 'Chords & strums' } as const

export default function EditorDock({ s }: { s: DawState }) {
  const [tab, setTab] = useState<'editor' | 'sound'>('editor')
  const p = s.project
  const track = p.tracks.find((t) => t.id === (s.selectedClip?.track ?? s.focusTrack)) ?? null
  if (!track) return <div className="card p-4 text-sm text-muted">Click a track or a clip to edit it here.</div>

  const selected = s.selectedClip?.track === track.id ? track.clips.find((c) => c.id === s.selectedClip?.clip) : undefined
  const clip: Clip | undefined = selected ?? [...track.clips].sort((a, b) => a.start - b.start)[0]
  const editor = editorFor(track)

  return (
    <div className="card p-3">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <TrackIcon track={track} size={16} style={{ color: track.color }} />
        <span className="font-semibold">{track.name}</span>
        <span className="text-xs text-muted">{KIND_LABEL[track.kind]}</span>
        {clip && <span className="text-xs text-muted">· {clip.name}</span>}
        <div className="ml-auto flex gap-1">
          <button className={`chip ${tab === 'editor' ? 'chip-on' : ''}`} onClick={() => setTab('editor')}>
            {EDITOR_NAME[editor]}
          </button>
          <button className={`chip ${tab === 'sound' ? 'chip-on' : ''}`} onClick={() => setTab('sound')}>
            Sound & effects
          </button>
        </div>
      </div>
      {tab === 'sound' ? (
        <TrackPanel track={track} />
      ) : !clip ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-line p-4 text-sm text-muted">
          {track.kind === 'audio' ? (
            'No recording yet. Arm the track and press Record (R), or drop an audio file onto the timeline.'
          ) : (
            <>
              This track has no part yet.
              <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => daw.addPart(track.id, s.cursor)}>
                <Plus size={13} /> Add a part at the cursor
              </button>
            </>
          )}
        </div>
      ) : clip.type === 'audio' ? (
        <AudioEditor key={clip.id} track={track} clip={clip} p={p} selection={s.selection} />
      ) : editor === 'drums' ? (
        <DrumGrid key={clip.id} track={track} clip={clip} p={p} />
      ) : editor === 'strum' ? (
        <StrumEditor key={clip.id} track={track} clip={clip} p={p} />
      ) : (
        <RollWithGenerator track={track} clip={clip} p={p} />
      )}
    </div>
  )
}


/** Bass, keys and melodic instruments: the piano roll, with the part generator one click away. */
function RollWithGenerator({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const [gen, setGen] = useState(false)
  return (
    <div className="space-y-2">
      <button className={`chip ${gen ? 'chip-on' : ''}`} onClick={() => setGen(!gen)}>
        {gen ? 'Hide' : 'Write a part from chords…'}
      </button>
      {gen && <GeneratorForm track={track} clip={clip} p={p} />}
      <PianoRoll key={clip.id} track={track} clip={clip} p={p} />
    </div>
  )
}
