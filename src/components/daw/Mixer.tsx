// The mixing desk: one channel strip per track (meter, fader, pan, mute, solo, effects) and the master.

import { useEffect, useRef } from 'react'
import { daw, type DawState } from '../../audio/daw/engine'
import { gainToDb } from '../../audio/daw/dsp'
import type { DawTrack } from '../../audio/daw/project'
import { useFrame } from './hooks'
import TrackIcon from './TrackIcon'

export default function Mixer({ s }: { s: DawState }) {
  const p = s.project
  return (
    <div className="card overflow-x-auto p-3">
      <div className="flex gap-2">
        {p.tracks.map((t) => (
          <Strip key={t.id} track={t} playing={s.playing} focused={s.focusTrack === t.id} />
        ))}
        {p.tracks.length === 0 && <p className="self-center px-4 text-sm text-muted">Add a track to see its channel strip.</p>}
        <div className="ml-auto flex w-24 shrink-0 flex-col items-center gap-2 rounded-xl border border-amber/40 bg-panel-2 p-2">
          <span className="text-xs font-semibold text-amber">Master</span>
          <div className="flex h-40 items-end gap-1.5">
            <Meter level={() => daw.level()} playing={s.playing} />
            <Fader value={p.master} max={1.2} onChange={(v) => daw.update({ master: v })} onDone={() => daw.update({}, true)} />
          </div>
          <span className="font-mono text-[10px] text-muted">{dbLabel(p.master)}</span>
        </div>
      </div>
    </div>
  )
}

const dbLabel = (g: number) => (g <= 0.0001 ? '−∞' : `${gainToDb(g) > 0 ? '+' : ''}${gainToDb(g).toFixed(1)} dB`)

function Strip({ track, playing, focused }: { track: DawTrack; playing: boolean; focused: boolean }) {
  const upd = (patch: Partial<DawTrack>, history = false) => daw.updateTrack(track.id, patch, history)
  return (
    <div className={`flex w-24 shrink-0 flex-col items-center gap-2 rounded-xl border bg-panel-2 p-2 ${focused ? 'border-amber/60' : 'border-line'}`} onPointerDown={() => daw.focus(track.id)}>
      <div className="flex w-full items-center gap-1 text-xs">
        <TrackIcon track={track} size={12} style={{ color: track.color }} className="shrink-0" />
        <span className="truncate" title={track.name}>
          {track.name}
        </span>
      </div>
      <input type="range" aria-label="Pan" className="w-full accent-amber" min={-1} max={1} step={0.01} value={track.pan} onChange={(e) => upd({ pan: Number(e.target.value) })} onPointerUp={() => upd({}, true)} onDoubleClick={() => upd({ pan: 0 }, true)} />
      <div className="flex h-40 items-end gap-1.5">
        <Meter level={() => daw.level(track.id)} playing={playing} />
        <Fader value={track.volume} max={1.5} onChange={(v) => upd({ volume: v })} onDone={() => upd({}, true)} />
      </div>
      <span className="font-mono text-[10px] text-muted">{dbLabel(track.volume)}</span>
      <div className="flex gap-1">
        <button className={`h-6 w-7 rounded text-[11px] font-bold ${track.mute ? 'bg-coral text-ink' : 'bg-panel text-muted'}`} onClick={() => upd({ mute: !track.mute }, true)} title="Mute">
          M
        </button>
        <button className={`h-6 w-7 rounded text-[11px] font-bold ${track.solo ? 'bg-amber text-ink' : 'bg-panel text-muted'}`} onClick={() => upd({ solo: !track.solo }, true)} title="Solo">
          S
        </button>
      </div>
      <span className="text-[10px] text-muted">{track.effects.length ? `${track.effects.filter((e) => e.on).length}/${track.effects.length} FX` : 'no FX'}</span>
    </div>
  )
}

/** A vertical fader: drag, or use the arrow keys when focused. */
function Fader({ value, max, onChange, onDone }: { value: number; max: number; onChange: (v: number) => void; onDone: () => void }) {
  return (
    <input
      type="range"
      aria-label="Volume"
      className="h-40 w-5 accent-amber"
      style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
      min={0}
      max={max}
      step={0.01}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      onPointerUp={onDone}
      onKeyUp={onDone}
      onDoubleClick={() => {
        onChange(1)
        onDone()
      }}
    />
  )
}

/** A peak meter with a slowly falling hold line; red above 0 dBFS. */
export function Meter({ level, playing, className = 'h-40 w-2', horizontal = false }: { level: () => number; playing: boolean; className?: string; horizontal?: boolean }) {
  const bar = useRef<HTMLDivElement>(null)
  const hold = useRef(0)
  const size = horizontal ? 'width' : 'height'
  useEffect(() => {
    hold.current = 0
    if (!playing && bar.current) bar.current.style[size] = '0%'
  }, [playing, size])
  useFrame(() => {
    const l = Math.min(1.2, level())
    hold.current = Math.max(l, hold.current * 0.94)
    const el = bar.current
    if (!el) return
    // a dB scale: −48 dB at the bottom, 0 dB at the top
    const db = hold.current > 0.0001 ? gainToDb(hold.current) : -96
    el.style[size] = `${Math.max(0, Math.min(100, ((db + 48) / 48) * 100))}%`
    el.style.background = hold.current >= 1 ? '#ef6c4a' : hold.current > 0.7 ? '#f2a541' : '#8fb58a'
  }, playing)
  return (
    <div className={`relative overflow-hidden rounded-sm bg-ink ${className}`}>
      <div ref={bar} className={`absolute bottom-0 left-0 ${horizontal ? 'h-full' : 'w-full'}`} style={{ [size]: 0 }} />
    </div>
  )
}
