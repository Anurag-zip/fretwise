// The mixing desk: one channel strip per track (pan, meter, fader, mute, solo, effects) and the master.

import { daw, type DawState } from '../../audio/daw/engine'
import type { DawTrack } from '../../audio/daw/project'
import { Fader, Knob, Meter, MixToggle } from './controls'
import { dbText, panText } from './format'
import TrackIcon from './TrackIcon'

export default function Mixer({ s, onEffects }: { s: DawState; onEffects: () => void }) {
  const p = s.project
  return (
    <div className="flex h-72 lg:h-full">
      <div className="flex min-w-0 flex-1 overflow-x-auto">
        {p.tracks.map((t) => (
          <Strip key={t.id} track={t} playing={s.playing} focused={s.focusTrack === t.id} onEffects={onEffects} />
        ))}
      </div>
      <div className="flex w-28 shrink-0 flex-col items-center gap-2 border-l border-black bg-panel-2 px-2 py-3">
        <span className="text-xs font-semibold">Master</span>
        <div className="flex min-h-0 flex-1 gap-2">
          <Fader label="Master volume" text={dbText(p.master)} value={p.master} min={0} max={1.2} reset={0.9} color="var(--color-amber)" onChange={(master) => daw.update({ master })} onDone={() => daw.update({}, true)} />
          <Meter level={() => daw.level()} active={s.playing} className="h-full w-2.5" />
        </div>
        <span className="text-xs text-cream/85 tabular-nums">{dbText(p.master)}</span>
      </div>
    </div>
  )
}

function Strip({ track, playing, focused, onEffects }: { track: DawTrack; playing: boolean; focused: boolean; onEffects: () => void }) {
  const upd = (patch: Partial<DawTrack>, history = false) => daw.updateTrack(track.id, patch, history)
  const done = () => upd({}, true)
  const on = track.effects.filter((e) => e.on).length
  return (
    <div className={`flex w-28 shrink-0 flex-col items-center gap-2 border-r border-black/60 px-2 pb-3 ${focused ? 'bg-panel-2' : ''}`} onPointerDown={() => daw.focus(track.id)}>
      <div className="-mx-2 h-1 self-stretch" style={{ background: track.color }} />
      <div className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold">
        <TrackIcon track={track} size={13} className="shrink-0" style={{ color: track.color }} />
        <span className="truncate" title={track.name}>
          {track.name}
        </span>
      </div>
      <div className="flex min-h-0 w-full flex-1 justify-center gap-2">
        <div className="flex flex-col items-center justify-between">
          <Knob label={`${track.name} pan`} text={panText(track.pan)} value={track.pan} min={-1} max={1} reset={0} size={30} color={track.color} onChange={(pan) => upd({ pan })} onDone={done} />
          <div className="flex flex-col gap-1">
            <MixToggle on={track.mute} onClick={() => upd({ mute: !track.mute }, true)} title="Mute" onClass="bg-sky text-ink">
              M
            </MixToggle>
            <MixToggle on={track.solo} onClick={() => upd({ solo: !track.solo }, true)} title="Solo" onClass="bg-amber text-ink">
              S
            </MixToggle>
          </div>
        </div>
        <Fader label={`${track.name} volume`} text={dbText(track.volume)} value={track.volume} min={0} max={1.5} reset={0.8} color={track.color} onChange={(volume) => upd({ volume })} onDone={done} />
        <Meter level={() => daw.level(track.id)} active={playing} className="h-full w-1.5" />
      </div>
      <span className="text-xs text-cream/85 tabular-nums">{dbText(track.volume)}</span>
      <button
        className="opt w-full px-1 py-1"
        onClick={() => {
          daw.focus(track.id)
          onEffects()
        }}
        title="Open this track's sound and effects"
      >
        {on ? `${on} effect${on === 1 ? '' : 's'}` : 'Add effect'}
      </button>
    </div>
  )
}
