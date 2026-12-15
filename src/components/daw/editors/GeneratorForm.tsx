// Writes a part from chords: type a progression, pick a playing style, and the track's instrument
// plays it (bass lines, keys voicings, strums, fingerpicking, arpeggios…). Used by every pitched track.

import { Dices } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, stylesFor, type DawTrack, type NoteClip, type Project } from '../../../audio/daw/project'
import { parseChords } from '../../../theory/derive'
import { Field } from './EditorShell'
import { CHORD_PRESETS, partGenerator } from './parts'

export default function GeneratorForm({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const gen = partGenerator(track, clip)
  const styles = stylesFor(track)
  const style = styles.find((s) => s.id === gen.style) ?? styles[0]
  const bars = Math.max(1, Math.round(clip.beats / beatsPerBar(p)))
  const write = (patch: Partial<typeof gen>, b = bars) => daw.generate(track.id, clip.id, { ...gen, style: style?.id ?? '', ...patch }, b)
  const { unknown } = parseChords(gen.chords)
  const presets = CHORD_PRESETS.includes(gen.chords) ? CHORD_PRESETS : [gen.chords, ...CHORD_PRESETS]

  return (
    <>
      <Field label="Chords">
        <input className="field w-full py-2 text-sm font-semibold" value={gen.chords} onChange={(e) => write({ chords: e.target.value })} placeholder="Am F C G" aria-label="Chords" aria-invalid={unknown.length > 0} />
        {unknown.length > 0 && <p className="mt-1 text-coral">Can't read {unknown.join(', ')}. Try names like Am, G7 or Cmaj7.</p>}
        <select className="field mt-1.5 w-full" value={gen.chords} onChange={(e) => write({ chords: e.target.value })} aria-label="Common progressions">
          {presets.map((c) => (
            <option key={c} value={c}>
              {c || 'Pick a progression'}
            </option>
          ))}
        </select>
      </Field>
      {style && (
        <Field label="Playing style">
          <div className="flex gap-1.5">
            <select className="field min-w-0 flex-1" value={style.id} onChange={(e) => write({ style: e.target.value })} aria-label="Playing style">
              {styles.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <button className="opt" onClick={() => write({ seed: gen.seed + 1 })} title="Play the same style another way">
              <Dices size={14} /> Vary it
            </button>
          </div>
          <p className="mt-1.5 leading-snug text-muted">{style.about}</p>
        </Field>
      )}
      <div className="grid grid-cols-2 gap-2">
        <Field label="Bars">
          <select className="field w-full" value={bars} onChange={(e) => write({}, Number(e.target.value))} aria-label="Bars">
            {[...new Set([1, 2, 4, 8, 12, 16, 32, bars])]
              .sort((a, b) => a - b)
              .map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
          </select>
        </Field>
        {track.kind === 'inst' && (
          <Field label="Octave">
            <select
              className="field w-full"
              aria-label="Octave"
              value={track.octave}
              onChange={(e) => {
                daw.updateTrack(track.id, { octave: Number(e.target.value) }, true)
                daw.generate(track.id, clip.id, { ...gen, style: style?.id ?? '' }, bars)
              }}
            >
              <option value={-1}>Lower</option>
              <option value={0}>Normal</option>
              <option value={1}>Higher</option>
            </select>
          </Field>
        )}
      </div>
      <p className="leading-snug text-muted">These settings rewrite the part, including notes you changed by hand.</p>
    </>
  )
}
