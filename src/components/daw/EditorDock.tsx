// The dock under the timeline: the right editor for the focused track's clip (waveform, drum grid,
// piano roll or strings), the track's sound and effects, and the mixer.

import { useState } from 'react'
import { ChevronDown, ChevronUp, Plus } from 'lucide-react'
import { daw, type DawState } from '../../audio/daw/engine'
import { clipTitle, editorFor, type Clip, type DawTrack } from '../../audio/daw/project'
import AudioEditor from './editors/AudioEditor'
import DrumGrid from './editors/DrumGrid'
import RollEditor from './editors/RollEditor'
import StrumEditor from './editors/StrumEditor'
import TrackPanel from './editors/TrackPanel'
import Mixer from './Mixer'
import TrackIcon from './TrackIcon'

type Tab = 'editor' | 'sound' | 'mixer'
const EDITOR_NAME = { wave: 'Waveform', drums: 'Drum grid', roll: 'Piano roll', strum: 'Strings' } as const

export default function EditorDock({ s, open, setOpen }: { s: DawState; open: boolean; setOpen: (o: boolean) => void }) {
  const [tab, setTab] = useState<Tab>('editor')
  const p = s.project
  const track = p.tracks.find((t) => t.id === (s.selectedClip?.track ?? s.focusTrack))
  const clip = track && (track.clips.find((c) => c.id === s.selectedClip?.clip) ?? [...track.clips].sort((a, b) => a.start - b.start)[0])
  const tabs: [Tab, string][] = [
    ['editor', track ? EDITOR_NAME[editorFor(track)] : 'Editor'],
    ['sound', 'Sound and effects'],
    ['mixer', 'Mixer'],
  ]

  return (
    <section className="flex h-full flex-col" aria-label="Editor">
      <div className="flex h-10 shrink-0 items-center gap-4 border-b border-black/60 px-3">
        <div className="flex h-full" role="tablist">
          {tabs.map(([id, name]) => {
            const on = open && tab === id
            return (
              <button
                key={id}
                role="tab"
                aria-selected={on}
                className={`relative px-3 text-[13px] font-medium whitespace-nowrap outline-none focus-visible:bg-panel-2 ${on ? 'text-cream after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-cream' : 'text-muted hover:text-cream'}`}
                onClick={() => {
                  setTab(id)
                  setOpen(true)
                }}
              >
                {name}
              </button>
            )
          })}
        </div>
        {track && tab !== 'mixer' && (
          <div className="ml-auto hidden min-w-0 items-center gap-2 text-[13px] sm:flex">
            <TrackIcon track={track} size={15} className="shrink-0" style={{ color: track.color }} />
            <span className="truncate font-semibold">{track.name}</span>
            {clip && tab === 'editor' && <span className="truncate text-muted">{clipTitle(clip)}</span>}
          </div>
        )}
        <button className={`tool hidden w-8 px-0 lg:inline-flex ${track && tab !== 'mixer' ? '' : 'ml-auto'}`} onClick={() => setOpen(!open)} aria-label={open ? 'Hide the editor' : 'Show the editor'} title={open ? 'Hide the editor' : 'Show the editor'}>
          {open ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>
      {open && (
        <div className="min-h-0 flex-1">
          {tab === 'mixer' ? (
            <Mixer s={s} onEffects={() => setTab('sound')} />
          ) : !track ? (
            <p className="grid h-full place-items-center p-6 text-sm text-muted">Select a track or a clip to edit it.</p>
          ) : tab === 'sound' ? (
            <TrackPanel key={track.id} track={track} />
          ) : clip ? (
            <ClipEditor key={clip.id} s={s} track={track} clip={clip} />
          ) : (
            <EmptyTrack track={track} cursor={s.cursor} />
          )}
        </div>
      )}
    </section>
  )
}

function ClipEditor({ s, track, clip }: { s: DawState; track: DawTrack; clip: Clip }) {
  const p = s.project
  if (clip.type === 'audio') return <AudioEditor track={track} clip={clip} s={s} />
  const editor = editorFor(track)
  if (editor === 'drums') return <DrumGrid track={track} clip={clip} p={p} />
  if (editor === 'strum') return <StrumEditor track={track} clip={clip} p={p} />
  return <RollEditor track={track} clip={clip} p={p} />
}

function EmptyTrack({ track, cursor }: { track: DawTrack; cursor: number }) {
  return (
    <div className="grid h-full place-items-center p-6 text-center">
      {track.kind === 'audio' ? (
        <div>
          <p className="font-semibold">Nothing recorded here yet</p>
          <p className="mt-1 text-sm text-muted">Press R to record from the cursor, or drop an audio file on the track.</p>
        </div>
      ) : (
        <div>
          <p className="font-semibold">This track has no parts</p>
          <button className="opt mt-3 px-4 py-2 text-sm" onClick={() => daw.addPart(track.id, cursor)}>
            <Plus size={15} /> Add a part at the cursor
          </button>
        </div>
      )}
    </div>
  )
}
