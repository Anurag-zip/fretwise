// The control panel at the left of each track: name, mute / solo / record-arm, volume, pan,
// a level meter and a menu (duplicate, move, delete). Drag the bottom edge to resize the track.

import { ChevronDown, ChevronUp, Copy, MoreHorizontal, Trash2 } from 'lucide-react'
import { daw } from '../../audio/daw/engine'
import { KIND_LABEL, type DawTrack } from '../../audio/daw/project'
import { instrumentDef } from '../../theory/loopParts'
import { Knob, MenuItem, Meter, MixToggle, Popover, Slim } from './controls'
import { panText } from './format'
import { dragPointer } from './hooks'
import TrackIcon from './TrackIcon'

export default function TrackHeader({ track, focused, playing, index, count }: { track: DawTrack; focused: boolean; playing: boolean; index: number; count: number }) {
  const set = (patch: Partial<DawTrack>) => daw.updateTrack(track.id, patch)
  const kind = track.kind === 'inst' ? instrumentDef(track.sound).group : KIND_LABEL[track.kind]

  return (
    <div className={`relative flex shrink-0 border-b border-black/70 ${focused ? 'bg-panel-2' : ''}`} style={{ height: track.height }} onPointerDown={() => daw.focus(track.id)}>
      <div className={`shrink-0 transition-[width] ${focused ? 'w-2' : 'w-1'}`} style={{ background: track.color }} />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 py-1 pr-2 pl-2.5">
        <div className="flex items-center gap-1.5">
          <TrackIcon track={track} size={15} className="hidden shrink-0 sm:block" style={{ color: track.color }} aria-hidden />
          <input className="min-w-0 flex-1 truncate rounded bg-transparent text-[13px] font-semibold outline-none focus:bg-ink focus:ring-2 focus:ring-amber" value={track.name} onChange={(e) => set({ name: e.target.value })} aria-label="Track name" title={kind} />
          <Popover button={<MoreHorizontal size={15} />} label="Track menu" className="grid h-6 w-6 shrink-0 place-items-center rounded text-muted outline-none hover:bg-line hover:text-cream focus-visible:ring-2 focus-visible:ring-amber" width={190}>
            {(close) => (
              <>
                <MenuItem icon={Copy} onClick={() => (daw.duplicateTrack(track.id), close())} label="Duplicate" />
                <MenuItem icon={ChevronUp} onClick={() => (daw.moveTrack(track.id, -1), close())} label="Move up" disabled={index === 0} />
                <MenuItem icon={ChevronDown} onClick={() => (daw.moveTrack(track.id, 1), close())} label="Move down" disabled={index === count - 1} />
                <MenuItem icon={Trash2} onClick={() => (daw.removeTrack(track.id), close())} label="Delete track" danger />
              </>
            )}
          </Popover>
        </div>
        <div className="flex items-center gap-1">
          <MixToggle on={track.mute} onClick={() => set({ mute: !track.mute })} title="Mute" onClass="bg-sky text-ink">
            M
          </MixToggle>
          <MixToggle on={track.solo} onClick={() => set({ solo: !track.solo })} title="Solo" onClass="bg-amber text-ink">
            S
          </MixToggle>
          <MixToggle on={track.armed} onClick={() => set({ armed: !track.armed })} title={track.kind === 'audio' ? 'Arm: record the microphone onto this track' : 'Arm: record notes from a MIDI or computer keyboard onto this track'} onClass="bg-coral text-ink">
            <span className={`h-2 w-2 rounded-full ${track.armed ? 'bg-ink' : 'bg-coral'}`} />
          </MixToggle>
          <Slim className="ml-1.5 hidden w-0 min-w-0 flex-1 sm:block" label={`${track.name} volume`} color={track.color} value={track.volume} min={0} max={1.5} step={0.01} reset={0.8} onChange={(volume) => set({ volume })} />
          <div className="ml-1 hidden sm:block">
            <Knob label={`${track.name} pan`} text={panText(track.pan)} value={track.pan} min={-1} max={1} reset={0} size={24} color={track.color} onChange={(pan) => set({ pan })} />
          </div>
        </div>
      </div>
      <Meter level={() => daw.level(track.id)} active={playing} className="my-1.5 mr-1 w-1 shrink-0" />
      <div
        className="absolute inset-x-0 -bottom-0.5 z-[1] h-1.5 cursor-ns-resize hover:bg-cream/40"
        onPointerDown={(e) => {
          e.stopPropagation()
          const h0 = track.height
          dragPointer(e, (_dx, dy) => set({ height: Math.max(58, Math.min(260, h0 + dy)) }))
        }}
        title="Drag to resize the track"
      />
    </div>
  )
}
