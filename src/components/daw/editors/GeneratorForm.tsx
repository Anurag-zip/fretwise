// "Write a part from chords": type a progression, pick a playing style, and the track's instrument
// plays it (bass lines, keys voicings, strums, fingerpicking, arpeggios…). Used by every pitched track.

import { Dices, Wand2 } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, stylesFor, type DawTrack, type NoteClip, type Project } from '../../../audio/daw/project'
import { parseChords } from '../../../theory/derive'
import { CHORD_PRESETS, partGenerator } from './parts'

export default function GeneratorForm({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const gen = partGenerator(track, clip)
  const styles = stylesFor(track)
  const style = styles.find((s) => s.id === gen.style) ?? styles[0]
  const bars = Math.max(1, Math.round(clip.beats / beatsPerBar(p)))
  const write = (patch: Partial<typeof gen>, b = bars) => daw.generate(track.id, clip.id, { ...gen, style: style?.id ?? '', ...patch }, b)
  const { unknown } = parseChords(gen.chords)

  return (
    <div className="space-y-2 rounded-xl border border-line bg-panel-2 p-3 text-xs">
      <div className="flex items-center gap-1.5 font-semibold text-amber">
        <Wand2 size={13} /> Write a part from chords
      </div>
      <label className="block">
        <span className="text-muted">Chords (spread evenly over the part)</span>
        <input className="select mt-0.5 font-mono" value={gen.chords} onChange={(e) => write({ chords: e.target.value })} placeholder="Am F C G" aria-label="Chords" />
      </label>
      {unknown.length > 0 && <p className="text-coral">Not a chord: {unknown.join(', ')}</p>}
      <div className="flex flex-wrap gap-1">
        {CHORD_PRESETS.map((c) => (
          <button key={c} className={`chip font-mono ${c === gen.chords ? 'chip-on' : ''}`} onClick={() => write({ chords: c })}>
            {c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        {styles.length > 0 && (
          <label className="min-w-40 flex-1">
            <span className="text-muted">Style</span>
            <select className="select mt-0.5" value={style?.id} onChange={(e) => write({ style: e.target.value })}>
              {styles.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          <span className="text-muted">Bars</span>
          <select className="select mt-0.5" value={bars} onChange={(e) => write({}, Number(e.target.value))}>
            {[1, 2, 4, 8, 12, 16, 32].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        {track.kind === 'inst' && (
          <label>
            <span className="text-muted">Octave</span>
            <select
              className="select mt-0.5"
              value={track.octave}
              onChange={(e) => {
                daw.updateTrack(track.id, { octave: Number(e.target.value) }, true)
                daw.generate(track.id, clip.id, { ...gen, style: style?.id ?? '' }, bars)
              }}
            >
              {[-1, 0, 1].map((o) => (
                <option key={o} value={o}>
                  {o > 0 ? `+${o}` : o}
                </option>
              ))}
            </select>
          </label>
        )}
        <button className="btn-ghost px-3 py-1.5 text-xs" onClick={() => write({ seed: gen.seed + 1 })} title="Another take of the same style">
          <Dices size={13} /> Another take
        </button>
      </div>
      {style && <p className="text-muted">{style.about}</p>}
      <p className="text-muted">Changing anything here rewrites this part. Edit single notes afterwards in the notes view.</p>
    </div>
  )
}
