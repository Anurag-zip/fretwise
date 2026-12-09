// One looper track: name, mix controls, its recording or part, and its effects.

import { useState } from 'react'
import { ChevronDown, ChevronUp, Circle, Drum, Guitar, Mic, Piano, Square, Trash2, Undo2, Waves } from 'lucide-react'
import { looper, type LooperState } from '../../audio/looper/engine'
import { hasRecordings, KIND_LABEL, type Track } from '../../audio/looper/session'
import EffectRack from './EffectRack'
import { LevelMeter, Waveform } from './Live'
import { DrumEditor, PartEditor } from './PartEditors'

const ICON = { audio: Mic, drums: Drum, bass: Guitar, keys: Piano }

export default function TrackCard({ track, state, index, count }: { track: Track; state: LooperState; index: number; count: number }) {
  const [tab, setTab] = useState<'part' | 'fx'>('part')
  const Icon = ICON[track.kind]
  const rec = state.recording
  const recordingHere = rec?.trackId === track.id
  const set = (patch: Partial<Track>) => looper.updateTrack(track.id, patch)

  return (
    <section className={`card overflow-hidden ${recordingHere ? 'border-coral' : ''}`} aria-label={track.name}>
      <div className="flex">
        <div className="w-1.5 shrink-0" style={{ background: track.color }} />
        <div className="min-w-0 flex-1 space-y-3 p-3 sm:p-4">
          {/* header */}
          <div className="flex flex-wrap items-center gap-2">
            <Icon size={18} style={{ color: track.color }} />
            <input className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1 font-display text-lg hover:border-line focus:border-amber focus:outline-none" value={track.name} onChange={(e) => set({ name: e.target.value })} aria-label="Track name" />
            <span className="rounded-full bg-panel-2 px-2 py-0.5 text-xs text-muted">{KIND_LABEL[track.kind]}</span>
            {track.effects.some((e) => e.on) && <span className="rounded-full bg-sky/15 px-2 py-0.5 text-xs text-sky">{track.effects.filter((e) => e.on).length} fx</span>}
            <div className="ml-auto flex items-center gap-0.5">
              <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={index === 0} onClick={() => looper.moveTrack(track.id, -1)} aria-label="Move up">
                <ChevronUp size={16} />
              </button>
              <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={index === count - 1} onClick={() => looper.moveTrack(track.id, 1)} aria-label="Move down">
                <ChevronDown size={16} />
              </button>
              <button
                className="p-1 text-muted hover:text-coral"
                onClick={() => {
                  if (track.kind !== 'audio' || !track.layers.length || window.confirm(`Delete "${track.name}" and its recording?`)) looper.removeTrack(track.id)
                }}
                aria-label={`Delete ${track.name}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {/* mixer strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button className={`chip w-9 justify-center font-bold ${track.mute ? 'border-coral bg-coral/20 text-coral' : ''}`} onClick={() => set({ mute: !track.mute })} aria-pressed={track.mute} title="Mute">
              M
            </button>
            <button className={`chip w-9 justify-center font-bold ${track.solo ? 'border-amber bg-amber/20 text-amber' : ''}`} onClick={() => set({ solo: !track.solo })} aria-pressed={track.solo} title="Solo: hear only this track (and other soloed ones)">
              S
            </button>
            <label className="flex min-w-40 flex-1 items-center gap-2 text-xs text-muted">
              Volume
              <input type="range" className="flex-1" min={0} max={1.5} step={0.01} value={track.volume} onChange={(e) => set({ volume: Number(e.target.value) })} />
            </label>
            <label className="flex min-w-32 items-center gap-2 text-xs text-muted">
              Pan
              <input type="range" className="w-24" min={-1} max={1} step={0.05} value={track.pan} onChange={(e) => set({ pan: Number(e.target.value) })} onDoubleClick={() => set({ pan: 0 })} title="Left ← → right (double-click to centre)" />
            </label>
            <div className="w-24">
              <LevelMeter trackId={track.id} />
            </div>
          </div>

          {/* part / effects tabs */}
          <div className="flex gap-1 border-b border-line">
            {(
              [
                ['part', track.kind === 'audio' ? 'Recording' : 'Pattern'],
                ['fx', `Effects (${track.effects.length})`],
              ] as const
            ).map(([id, label]) => (
              <button key={id} className={`-mb-px border-b-2 px-3 py-1.5 text-sm ${tab === id ? 'border-amber text-amber' : 'border-transparent text-muted hover:text-cream'}`} onClick={() => setTab(id)}>
                {id === 'fx' && <Waves size={13} className="mr-1 inline" />}
                {label}
              </button>
            ))}
          </div>

          {tab === 'fx' ? (
            <EffectRack trackId={track.id} effects={track.effects} />
          ) : track.kind === 'audio' ? (
            <div className="space-y-2">
              {track.layers.length ? (
                <Waveform layers={track.layers} color={track.color} playing={state.playing} t0={state.t0} loopSeconds={state.loopSeconds} />
              ) : (
                <div className="flex h-16 items-center justify-center rounded-lg border border-dashed border-line text-sm text-muted">{recordingHere ? 'Recording…' : 'Empty: press Record'}</div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                {recordingHere ? (
                  rec?.free && rec.end === null ? (
                    <button className="btn-primary bg-coral" onClick={() => looper.finishRecording()}>
                      <Square size={14} /> Close the loop
                    </button>
                  ) : (
                    <button className="btn-ghost text-coral" onClick={() => looper.cancelRecording()}>
                      <Square size={14} /> Cancel recording
                    </button>
                  )
                ) : (
                  <button className="btn-ghost" disabled={!!rec} onClick={() => void looper.record(track.id)}>
                    <Circle size={14} className="fill-coral text-coral" /> {track.layers.length ? 'Overdub a layer' : 'Record'}
                  </button>
                )}
                {track.layers.length > 0 && !recordingHere && (
                  <button className="btn-ghost" onClick={() => looper.undoLayer(track.id)}>
                    <Undo2 size={14} /> Undo last layer
                  </button>
                )}
                <span className="text-xs text-muted">
                  {track.layers.length} layer{track.layers.length === 1 ? '' : 's'}
                  {hasRecordings(state.session) && ` · ${state.loopSeconds.toFixed(1)} s`}
                </span>
              </div>
            </div>
          ) : track.kind === 'drums' ? (
            <DrumEditor track={track} meter={state.session.meter} meterLocked={hasRecordings(state.session)} />
          ) : (
            <PartEditor track={track} />
          )}
        </div>
      </div>
    </section>
  )
}
