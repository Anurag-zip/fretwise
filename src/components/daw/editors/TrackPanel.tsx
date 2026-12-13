// A track's sound and effects: name, colour, the instrument sound (kit, bass, keys, or any of the
// looper's instruments), octave, volume, pan, and the looper's effect rack.

import { daw } from '../../../audio/daw/engine'
import { BASS_SOUNDS, DRUM_KITS, KEYS_SOUNDS } from '../../../audio/looper/instruments'
import { TRACK_COLORS, type DawTrack } from '../../../audio/daw/project'
import { INSTRUMENT_GROUPS, INSTRUMENTS } from '../../../theory/loopParts'
import EffectRack from '../../looper/EffectRack'

export default function TrackPanel({ track }: { track: DawTrack }) {
  const sounds = track.kind === 'drums' ? DRUM_KITS : track.kind === 'bass' ? BASS_SOUNDS : track.kind === 'keys' ? KEYS_SOUNDS : null
  const upd = (patch: Partial<DawTrack>, history = false) => daw.updateTrack(track.id, patch, history)

  return (
    <div className="grid gap-3 text-xs lg:grid-cols-[1fr_1.4fr]">
      <div className="space-y-2.5 rounded-xl border border-line bg-panel-2 p-3">
        <label className="block">
          <span className="text-muted">Track name</span>
          <input className="select mt-0.5" value={track.name} onChange={(e) => upd({ name: e.target.value })} onBlur={() => upd({}, true)} />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {TRACK_COLORS.map((c) => (
            <button key={c} aria-label={`Colour ${c}`} className={`h-5 w-5 rounded-full border-2 ${track.color === c ? 'border-cream' : 'border-transparent'}`} style={{ background: c }} onClick={() => upd({ color: c }, true)} />
          ))}
        </div>
        {sounds && (
          <div>
            <span className="text-muted">Sound</span>
            <div className="mt-1 flex flex-wrap gap-1">
              {sounds.map((s) => (
                <button key={s.id} className={`chip ${track.sound === s.id ? 'chip-on' : ''}`} onClick={() => daw.setSound(track.id, s.id)}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        )}
        {track.kind === 'inst' && (
          <label className="block">
            <span className="text-muted">Instrument</span>
            <select className="select mt-0.5" value={track.sound} onChange={(e) => daw.setSound(track.id, e.target.value)}>
              {INSTRUMENT_GROUPS.map((g) => (
                <optgroup key={g} label={g}>
                  {INSTRUMENTS.filter((i) => i.group === g).map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <span className="mt-1 block text-muted">{INSTRUMENTS.find((i) => i.id === track.sound)?.about}</span>
          </label>
        )}
        {track.kind === 'audio' && <p className="text-muted">An audio track records the microphone or any input your browser offers. Arm it (●) and press Record, or drop an audio file onto the timeline.</p>}
        <label className="block">
          <span className="flex justify-between text-muted">
            Volume <span className="font-mono text-cream">{Math.round(track.volume * 100)}%</span>
          </span>
          <input type="range" className="w-full accent-amber" min={0} max={1.5} step={0.01} value={track.volume} onChange={(e) => upd({ volume: Number(e.target.value) })} onPointerUp={() => upd({}, true)} />
        </label>
        <label className="block">
          <span className="flex justify-between text-muted">
            Pan <span className="font-mono text-cream">{track.pan === 0 ? 'C' : track.pan < 0 ? `L${Math.round(-track.pan * 100)}` : `R${Math.round(track.pan * 100)}`}</span>
          </span>
          <input type="range" className="w-full accent-amber" min={-1} max={1} step={0.01} value={track.pan} onChange={(e) => upd({ pan: Number(e.target.value) })} onDoubleClick={() => upd({ pan: 0 }, true)} onPointerUp={() => upd({}, true)} />
        </label>
      </div>
      <div className="rounded-xl border border-line bg-panel-2 p-3">
        <EffectRack trackId={track.id} effects={track.effects} actions={daw.effects} />
      </div>
    </div>
  )
}
