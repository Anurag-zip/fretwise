// A track's sound and effects: colour, the instrument sound (kit, bass, keys, or any of the
// looper's instruments), and the looper's effect rack.

import type { CSSProperties } from 'react'
import { daw } from '../../../audio/daw/engine'
import { BASS_SOUNDS, DRUM_KITS, KEYS_SOUNDS } from '../../../audio/looper/instruments'
import { TRACK_COLORS, type DawTrack } from '../../../audio/daw/project'
import { INSTRUMENT_GROUPS, INSTRUMENTS } from '../../../theory/loopParts'
import EffectRack from '../../looper/EffectRack'
import EditorShell, { Field } from './EditorShell'

export default function TrackPanel({ track }: { track: DawTrack }) {
  const sounds = { drums: DRUM_KITS, bass: BASS_SOUNDS, keys: KEYS_SOUNDS, audio: null, inst: null }[track.kind]

  return (
    <EditorShell
      side={
        <>
          {sounds && (
            <Field label="Sound">
              <div className="grid grid-cols-2 gap-1">
                {sounds.map((s) => (
                  <button key={s.id} className={`opt py-2 ${track.sound === s.id ? 'opt-on' : ''}`} aria-pressed={track.sound === s.id} onClick={() => daw.setSound(track.id, s.id)}>
                    {s.name}
                  </button>
                ))}
              </div>
            </Field>
          )}
          {track.kind === 'inst' && (
            <Field label="Instrument">
              <select className="field w-full py-2 text-sm font-semibold" value={track.sound} onChange={(e) => daw.setSound(track.id, e.target.value)} aria-label="Instrument">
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
              <p className="mt-1.5 leading-snug text-muted">{INSTRUMENTS.find((i) => i.id === track.sound)?.about}</p>
            </Field>
          )}
          <Field label="Colour">
            <div className="grid grid-cols-8 gap-1.5">
              {TRACK_COLORS.map((c, i) => (
                <button key={c} aria-label={`Colour ${i + 1}`} aria-pressed={track.color === c} className={`aspect-square max-h-9 rounded outline-none focus-visible:ring-2 focus-visible:ring-amber ${track.color === c ? 'ring-2 ring-cream ring-offset-2 ring-offset-panel' : ''}`} style={{ background: c }} onClick={() => daw.updateTrack(track.id, { color: c }, true)} />
              ))}
            </div>
          </Field>
        </>
      }
    >
      <div className="min-h-0 flex-1 overflow-y-auto p-3 [&_input[type=range]]:accent-(--track)!" style={{ '--track': track.color } as CSSProperties}>
        <EffectRack trackId={track.id} effects={track.effects} actions={daw.effects} wide />
      </div>
    </EditorShell>
  )
}
