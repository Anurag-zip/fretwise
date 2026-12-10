// Editors for the generated parts: a drum-groove browser, style/sound pickers for bass and keys,
// and instrument/style/octave pickers for the other instruments.

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Dices } from 'lucide-react'
import { looper } from '../../audio/looper/engine'
import { BASS_SOUNDS, DRUM_KITS, KEYS_SOUNDS, type BassSound, type DrumKit, type KeysSound } from '../../audio/looper/instruments'
import type { BassTrack, DrumTrack, InstrumentTrack, KeysTrack } from '../../audio/looper/session'
import { BASS_STYLES, DRUM_CATEGORIES, DRUM_STYLES, DRUM_VOICES, drumStyle, grooveBar, KEYS_STYLES, METERS, type DrumVoice, type GrooveRef, type Meter } from '../../theory/loopKit'
import { INSTRUMENT_GROUPS, INSTRUMENTS, instrumentDef, partStyle, type InstrumentId } from '../../theory/loopParts'

const VOICE_LABEL: Record<DrumVoice, string> = { kick: 'Kick', snare: 'Snare', rim: 'Rim', clap: 'Clap', hat: 'Hi-hat', openhat: 'Open hat', ride: 'Ride', crash: 'Crash', tom1: 'Tom hi', tom2: 'Tom mid', tom3: 'Tom low', shaker: 'Shaker', cowbell: 'Cowbell', tamb: 'Tambourine', conga: 'Conga', congalow: 'Conga low', bongo: 'Bongo', clave: 'Clave' }

/** Pick a style (by category), a groove and a variation; fills, crash and kit. */
export function DrumEditor({ track, meter, meterLocked }: { track: DrumTrack; meter: Meter; meterLocked: boolean }) {
  const g = track.groove
  const style = drumStyle(g.style)
  const [category, setCategory] = useState(style.category)
  const setGroove = (patch: Partial<GrooveRef>) => {
    const groove = { ...g, ...patch }
    looper.updateTrack(track.id, { groove } as Partial<DrumTrack>)
    // a new style brings its own meter and tempo while the loop isn't fixed yet
    if (patch.style && !meterLocked) {
      const st = drumStyle(patch.style)
      looper.update({ meter: st.meter, bpm: Math.round((st.bpm[0] + st.bpm[1]) / 2) })
    }
  }
  const styles = DRUM_STYLES.filter((s) => s.category === category)
  const playable = (m: Meter) => !meterLocked || m === meter
  const bar = grooveBar(g)
  const steps = METERS[style.meter].steps
  const voices = DRUM_VOICES.filter((v) => bar.some((h) => h.voice === v))

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1" role="tablist" aria-label="Drum style category">
        {DRUM_CATEGORIES.map((c) => (
          <button key={c} role="tab" aria-selected={c === category} className={`chip ${c === category ? 'chip-on' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {styles.map((s) => (
          <button
            key={s.id}
            disabled={!playable(s.meter)}
            className={`rounded-lg border p-2 text-left text-sm transition disabled:opacity-40 ${s.id === g.style ? 'border-amber bg-amber/10' : 'border-line bg-panel hover:border-amber/50'}`}
            onClick={() => setGroove({ style: s.id, groove: 0, variation: 0 })}
            title={playable(s.meter) ? s.about : `This style is in ${s.meter}; your loop is in ${meter}.`}
          >
            <div className="flex justify-between font-semibold">
              {s.name}
              <span className="font-mono text-xs font-normal text-muted">{s.meter}</span>
            </div>
            <div className="text-xs text-muted">
              {s.bpm[0]}–{s.bpm[1]} BPM · {s.grooves} grooves
            </div>
          </button>
        ))}
      </div>

      <p className="text-sm text-cream/90">{style.about}</p>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1" role="group" aria-label="Groove">
          <span className="text-xs text-muted">Groove</span>
          {Array.from({ length: style.grooves }, (_, i) => (
            <button key={i} className={`chip min-w-8 ${g.groove === i ? 'chip-on' : ''}`} onClick={() => setGroove({ groove: i, variation: 0 })}>
              {i + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center rounded-lg border border-line">
          <button className="p-1.5 text-muted hover:text-cream disabled:opacity-30" disabled={g.variation === 0} onClick={() => setGroove({ variation: g.variation - 1 })} aria-label="Previous variation">
            <ChevronLeft size={14} />
          </button>
          <span className="w-28 text-center text-xs">{g.variation === 0 ? 'As written' : `Variation ${g.variation}`}</span>
          <button className="p-1.5 text-muted hover:text-cream" onClick={() => setGroove({ variation: g.variation + 1 })} aria-label="Next variation">
            <ChevronRight size={14} />
          </button>
        </div>
        <button className="chip inline-flex items-center gap-1 text-amber" onClick={() => setGroove({ variation: 1 + Math.floor(Math.random() * 9999) })}>
          <Dices size={12} /> Surprise me
        </button>
        <label className="flex items-center gap-1 text-xs text-muted">
          <input type="checkbox" className="accent-amber" checked={g.fill} onChange={(e) => setGroove({ fill: e.target.checked })} /> Fill at the end
        </label>
        <label className="flex items-center gap-1 text-xs text-muted">
          <input type="checkbox" className="accent-amber" checked={g.crash} onChange={(e) => setGroove({ crash: e.target.checked })} /> Crash at the start
        </label>
        <label className="flex items-center gap-1 text-xs text-muted">
          Kit
          <select className="rounded-md border border-line bg-panel px-1.5 py-0.5 text-cream" value={track.kit} onChange={(e) => looper.updateTrack(track.id, { kit: e.target.value as DrumKit } as Partial<DrumTrack>)}>
            {DRUM_KITS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* one bar of the groove as a step grid */}
      <div className="overflow-x-auto">
        <table className="border-separate border-spacing-0.5 text-[10px]" aria-label="One bar of the groove">
          <tbody>
            {voices.map((v) => (
              <tr key={v}>
                <th className="pr-2 text-left font-normal text-muted">{VOICE_LABEL[v]}</th>
                {Array.from({ length: steps }, (_, st) => {
                  const hit = bar.find((h) => h.voice === v && h.step === st)
                  const beatStart = st % METERS[style.meter].beatSteps === 0
                  return <td key={st} className={`h-3.5 w-4 rounded-sm ${beatStart ? 'ring-1 ring-line' : ''}`} style={{ background: hit ? `rgba(242,165,65,${0.25 + hit.vel * 0.75})` : '#24201c' }} />
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** Style, sound and variation for a bass or keys part. */
export function PartEditor({ track }: { track: BassTrack | KeysTrack }) {
  const styles = track.kind === 'bass' ? BASS_STYLES : KEYS_STYLES
  const sounds = track.kind === 'bass' ? BASS_SOUNDS : KEYS_SOUNDS
  const current = styles.find((s) => s.id === track.style) ?? styles[0]
  const set = (patch: Partial<BassTrack | KeysTrack>) => looper.updateTrack(track.id, patch)
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Style">
        {styles.map((s) => (
          <button key={s.id} className={`chip ${s.id === track.style ? 'chip-on' : ''}`} onClick={() => set({ style: s.id })} title={s.about}>
            {s.name}
          </button>
        ))}
      </div>
      <p className="text-sm text-cream/90">{current.about} It follows the chords set above the tracks.</p>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1 text-xs text-muted">
          Sound
          <select className="rounded-md border border-line bg-panel px-1.5 py-0.5 text-cream" value={track.sound} onChange={(e) => set({ sound: e.target.value as BassSound & KeysSound })}>
            {sounds.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <button className="chip inline-flex items-center gap-1 text-amber" onClick={() => set({ seed: track.seed + 1 })}>
          <Dices size={12} /> New variation <span className="text-muted">#{track.seed}</span>
        </button>
      </div>
    </div>
  )
}

/** Instrument, playing style, octave and variation for a guitar, ukulele, strings, mallets… track. */
export function InstrumentEditor({ track }: { track: InstrumentTrack }) {
  const def = instrumentDef(track.instrument)
  const style = def.styles.includes(track.style) ? track.style : def.styles[0]
  const set = (patch: Partial<InstrumentTrack>) => looper.updateTrack(track.id, patch)
  const changeInstrument = (id: InstrumentId) => {
    const next = instrumentDef(id)
    // keep the style if the new instrument plays it too
    set({ instrument: id, style: next.styles.includes(style) ? style : next.styles[0] })
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1 text-xs text-muted">
          Instrument
          <select className="rounded-md border border-line bg-panel px-1.5 py-0.5 text-cream" value={track.instrument} onChange={(e) => changeInstrument(e.target.value as InstrumentId)}>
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
        </label>
        <span className="text-xs text-muted">{def.about}</span>
      </div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Playing style">
        {def.styles.map((id) => (
          <button key={id} className={`chip ${id === style ? 'chip-on' : ''}`} onClick={() => set({ style: id })} title={partStyle(id).about}>
            {partStyle(id).name}
          </button>
        ))}
      </div>
      <p className="text-sm text-cream/90">{partStyle(style).about} It follows the chords set above the tracks.</p>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-lg border border-line" role="group" aria-label="Octave">
          <button className="p-1.5 text-muted hover:text-cream disabled:opacity-30" disabled={track.octave <= -2} onClick={() => set({ octave: track.octave - 1 })} aria-label="Octave down">
            <ChevronLeft size={14} />
          </button>
          <span className="w-24 text-center text-xs">Octave {track.octave > 0 ? `+${track.octave}` : track.octave}</span>
          <button className="p-1.5 text-muted hover:text-cream disabled:opacity-30" disabled={track.octave >= 2} onClick={() => set({ octave: track.octave + 1 })} aria-label="Octave up">
            <ChevronRight size={14} />
          </button>
        </div>
        <button className="chip inline-flex items-center gap-1 text-amber" onClick={() => set({ seed: track.seed + 1 })}>
          <Dices size={12} /> New variation <span className="text-muted">#{track.seed}</span>
        </button>
      </div>
    </div>
  )
}
