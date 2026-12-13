// The control panel at the left of each track: name, mute / solo / record-arm, volume, pan,
// a level meter and a menu (duplicate, move, delete). Drag the bottom edge to resize the track.

import { useRef, useState } from 'react'
import { ChevronDown, ChevronUp, Copy, MoreVertical, Trash2 } from 'lucide-react'
import { daw } from '../../audio/daw/engine'
import { KIND_LABEL, type DawTrack } from '../../audio/daw/project'
import { instrumentDef } from '../../theory/loopParts'
import { dragPointer, useFrame } from './hooks'
import TrackIcon from './TrackIcon'

export default function TrackHeader({ track, focused, playing, index, count }: { track: DawTrack; focused: boolean; playing: boolean; index: number; count: number }) {
  const [menu, setMenu] = useState(false)
  const meter = useRef<HTMLDivElement>(null)
  useFrame(() => {
    if (meter.current) meter.current.style.width = `${Math.min(100, Math.sqrt(daw.level(track.id)) * 100)}%`
  }, playing)
  const set = (patch: Partial<DawTrack>) => daw.updateTrack(track.id, patch)
  const kind = track.kind === 'inst' ? instrumentDef(track.sound).group : KIND_LABEL[track.kind]

  return (
    <div className={`relative flex border-b border-line ${focused ? 'bg-panel-2' : 'bg-panel'}`} style={{ height: track.height }} onPointerDown={() => daw.focus(track.id)}>
      <div className="w-1 shrink-0" style={{ background: track.color }} />
      <div className="flex min-w-0 flex-1 flex-col gap-1 px-1.5 py-1 text-xs">
        <div className="flex items-center gap-1">
          <TrackIcon track={track} size={13} className="shrink-0 text-muted" aria-hidden />
          <input className="min-w-0 flex-1 truncate rounded bg-transparent px-0.5 font-semibold outline-none focus:bg-ink" value={track.name} onChange={(e) => set({ name: e.target.value })} aria-label="Track name" title={`${kind} track`} />
          <button className="rounded p-0.5 text-muted hover:text-cream" onClick={() => setMenu((m) => !m)} aria-label="Track menu" aria-expanded={menu}>
            <MoreVertical size={13} />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <Toggle on={track.mute} onClick={() => set({ mute: !track.mute })} label="M" title="Mute" onClass="bg-coral text-ink" />
          <Toggle on={track.solo} onClick={() => set({ solo: !track.solo })} label="S" title="Solo" onClass="bg-amber text-ink" />
          <Toggle
            on={track.armed}
            onClick={() => set({ armed: !track.armed })}
            label="●"
            title={track.kind === 'audio' ? 'Arm: record the microphone onto this track' : 'Arm: record notes from a MIDI or computer keyboard onto this track'}
            onClass="bg-coral text-ink"
          />
          <div className="ml-1 h-1.5 flex-1 overflow-hidden rounded bg-ink" aria-hidden>
            <div ref={meter} className="h-full bg-gradient-to-r from-sage via-amber to-coral" style={{ width: 0 }} />
          </div>
        </div>
        {track.height >= 72 && (
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-1 text-[10px] text-muted">
            <span>Vol</span>
            <input type="range" min={0} max={1.5} step={0.01} value={track.volume} onChange={(e) => set({ volume: Number(e.target.value) })} onDoubleClick={() => set({ volume: 0.8 })} aria-label={`${track.name} volume`} className="h-3" />
            <span>Pan</span>
            <input type="range" min={-1} max={1} step={0.01} value={track.pan} onChange={(e) => set({ pan: Number(e.target.value) })} onDoubleClick={() => set({ pan: 0 })} aria-label={`${track.name} pan`} className="h-3" />
          </div>
        )}
      </div>
      {menu && (
        <div className="absolute top-6 right-1 z-30 w-40 rounded-lg border border-line bg-panel-2 p-1 text-xs shadow-xl" onPointerLeave={() => setMenu(false)}>
          <MenuItem icon={<Copy size={12} />} onClick={() => daw.duplicateTrack(track.id)} label="Duplicate track" />
          <MenuItem icon={<ChevronUp size={12} />} onClick={() => daw.moveTrack(track.id, -1)} label="Move up" disabled={index === 0} />
          <MenuItem icon={<ChevronDown size={12} />} onClick={() => daw.moveTrack(track.id, 1)} label="Move down" disabled={index === count - 1} />
          <MenuItem icon={<Trash2 size={12} />} onClick={() => daw.removeTrack(track.id)} label="Delete track" danger />
        </div>
      )}
      <div
        className="absolute inset-x-0 bottom-0 h-1.5 cursor-ns-resize hover:bg-amber/40"
        onPointerDown={(e) => {
          e.stopPropagation()
          const h0 = track.height
          dragPointer(e, (_dx, dy) => set({ height: Math.max(44, Math.min(260, h0 + dy)) }))
        }}
        title="Drag to resize the track"
      />
    </div>
  )
}

function Toggle({ on, onClick, label, title, onClass }: { on: boolean; onClick: () => void; label: string; title: string; onClass: string }) {
  return (
    <button className={`h-5 w-6 rounded text-[10px] font-bold ${on ? onClass : 'bg-ink text-muted hover:text-cream'}`} onClick={onClick} title={title} aria-label={title} aria-pressed={on}>
      {label}
    </button>
  )
}

function MenuItem({ icon, label, onClick, disabled, danger }: { icon: React.ReactNode; label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-ink disabled:opacity-40 ${danger ? 'text-coral' : ''}`} onClick={onClick} disabled={disabled}>
      {icon} {label}
    </button>
  )
}
