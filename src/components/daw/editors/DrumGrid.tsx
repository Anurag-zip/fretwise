// The drum editor: a step grid (one row per drum, one column per 16th; click or drag to paint
// hits, Shift-click to cycle accent / normal / ghost) and a groove library that writes a whole
// pattern in any of the looper's drum styles, with variations, fills and a crash.

import { useState } from 'react'
import { Dices } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { DRUM_KITS } from '../../../audio/looper/instruments'
import { beatsPerBar, defaultGenerator, type DawTrack, type MidiNote, type NoteClip, type Project } from '../../../audio/daw/project'
import { DRUM_CATEGORIES, DRUM_STYLES, DRUM_VOICES, drumStyle, METERS, type DrumVoice, type GrooveRef } from '../../../theory/loopKit'

const LABEL: Record<DrumVoice, string> = { kick: 'Kick', snare: 'Snare', rim: 'Rim', clap: 'Clap', hat: 'Hi-hat', openhat: 'Open hat', ride: 'Ride', crash: 'Crash', tom1: 'Tom hi', tom2: 'Tom mid', tom3: 'Tom low', shaker: 'Shaker', cowbell: 'Cowbell', tamb: 'Tambourine', conga: 'Conga', congalow: 'Conga low', bongo: 'Bongo', clave: 'Clave' }
const CELL = 18
const VELS = [0.8, 1, 0.4]
const nid = () => Math.random().toString(36).slice(2, 10)

export default function DrumGrid({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const per = METERS[p.meter].beatSteps
  const steps = Math.round(clip.beats * per)
  const [draft, setDraft] = useState<MidiNote[] | null>(null)
  const notes = draft ?? clip.notes
  const hitAt = (list: MidiNote[], step: number, row: number) => list.find((n) => n.pitch === row && Math.round(n.beat * per) === step)

  const paint = (step: number, row: number, mode: 'add' | 'remove', list: MidiNote[]): MidiNote[] => {
    const hit = hitAt(list, step, row)
    if (mode === 'remove') return hit ? list.filter((n) => n !== hit) : list
    return hit ? list : [...list, { id: nid(), beat: step / per, len: 1 / per, pitch: row, vel: 0.8 }]
  }

  const onCellDown = (e: React.PointerEvent, step: number, row: number) => {
    e.preventDefault()
    const hit = hitAt(clip.notes, step, row)
    if (e.shiftKey && hit) {
      const next = VELS[(VELS.indexOf(VELS.find((v) => Math.abs(v - hit.vel) < 0.05) ?? 0.8) + 1) % VELS.length]
      daw.setNotes(track.id, clip.id, clip.notes.map((n) => (n === hit ? { ...n, vel: next } : n)))
      return
    }
    const mode = hit ? 'remove' : 'add'
    if (mode === 'add') daw.audition(track.id, row)
    let list = paint(step, row, mode, clip.notes)
    setDraft(list)
    const grid = (e.currentTarget as HTMLElement).parentElement!.parentElement!
    const onMove = (ev: PointerEvent) => {
      const el = document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement | null
      const cell = el?.closest<HTMLElement>('[data-step]')
      if (!cell || !grid.contains(cell)) return
      list = paint(Number(cell.dataset.step), Number(cell.dataset.row), mode, list)
      setDraft(list)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      setDraft(null)
      daw.setNotes(track.id, clip.id, list)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  // rows the groove uses first, then the rest of the kit
  const used = new Set(notes.map((n) => n.pitch))
  const rows = DRUM_VOICES.map((_, i) => i).sort((a, b) => Number(used.has(b)) - Number(used.has(a)) || a - b)

  return (
    <div className="space-y-3">
      <GrooveLibrary track={track} clip={clip} p={p} />
      <div className="flex flex-wrap items-center gap-1 text-xs">
        <span className="text-muted">Kit</span>
        {DRUM_KITS.map((k) => (
          <button key={k.id} className={`chip ${track.sound === k.id ? 'chip-on' : ''}`} onClick={() => daw.setSound(track.id, k.id)}>
            {k.name}
          </button>
        ))}
        <button className="chip ml-auto" onClick={() => daw.setNotes(track.id, clip.id, [])}>
          Clear
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-line bg-ink p-1">
        <div className="inline-block select-none">
          {rows.map((row) => (
            <div key={row} className="flex items-center" style={{ height: CELL + 2 }}>
              <button className={`sticky left-0 z-10 w-20 shrink-0 truncate bg-ink pr-1.5 text-right text-[10px] ${used.has(row) ? 'text-cream' : 'text-muted'} hover:text-amber`} onPointerDown={() => daw.audition(track.id, row)}>
                {LABEL[DRUM_VOICES[row]]}
              </button>
              {Array.from({ length: steps }, (_, step) => {
                const hit = hitAt(notes, step, row)
                const beatStart = step % per === 0
                const barStart = step % (per * beatsPerBar(p)) === 0
                return (
                  <div
                    key={step}
                    data-step={step}
                    data-row={row}
                    className={`mr-px shrink-0 rounded-sm ${barStart ? 'ml-1' : beatStart ? 'ml-0.5' : ''}`}
                    style={{ width: CELL, height: CELL, background: hit ? track.color : Math.floor(step / per) % 2 ? '#24201c' : '#2c2721', opacity: hit ? 0.35 + hit.vel * 0.65 : 1 }}
                    onPointerDown={(e) => onCellDown(e, step, row)}
                    title={hit ? `${LABEL[DRUM_VOICES[row]]} · ${hit.vel >= 1 ? 'accent' : hit.vel < 0.5 ? 'ghost' : 'normal'} (Shift-click to change)` : undefined}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="text-[11px] text-muted">Click or drag to add and remove hits. Shift-click a hit to make it an accent, a ghost note or normal again. Click a drum name to hear it.</p>
    </div>
  )
}

function GrooveLibrary({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const fallback = defaultGenerator(track)
  const g: GrooveRef = clip.gen?.kind === 'drums' ? clip.gen.groove : fallback?.kind === 'drums' ? fallback.groove : { style: DRUM_STYLES[0].id, groove: 0, variation: 0, fill: true, crash: true }
  const style = drumStyle(g.style)
  const [category, setCategory] = useState(style.category)
  const bars = Math.max(1, Math.round(clip.beats / beatsPerBar(p)))
  const write = (patch: Partial<GrooveRef>, b = bars) => daw.generate(track.id, clip.id, { kind: 'drums', groove: { ...g, ...patch } }, b)
  const fits = style.meter === p.meter

  return (
    <div className="space-y-2 rounded-xl border border-line bg-panel-2 p-3 text-xs">
      <div className="flex flex-wrap gap-1">
        {DRUM_CATEGORIES.map((c) => (
          <button key={c} className={`chip ${c === category ? 'chip-on' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1">
        {DRUM_STYLES.filter((s) => s.category === category).map((s) => (
          <button key={s.id} className={`chip ${s.id === g.style ? 'chip-on' : ''}`} onClick={() => write({ style: s.id, groove: 0, variation: 0 })} title={`${s.about} (${s.meter}, ${s.bpm[0]}–${s.bpm[1]} BPM)`}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted">Groove</span>
        {Array.from({ length: style.grooves }, (_, i) => (
          <button key={i} className={`chip px-2 ${i === g.groove ? 'chip-on' : ''}`} onClick={() => write({ groove: i, variation: 0 })}>
            {i + 1}
          </button>
        ))}
        <button className="chip inline-flex items-center gap-1" onClick={() => write({ variation: g.variation + 1 })} title="A new variation of this groove">
          <Dices size={11} /> Variation {g.variation || ''}
        </button>
        <label className="flex items-center gap-1">
          <input type="checkbox" checked={g.fill} onChange={(e) => write({ fill: e.target.checked })} /> Fill at the end
        </label>
        <label className="flex items-center gap-1">
          <input type="checkbox" checked={g.crash} onChange={(e) => write({ crash: e.target.checked })} /> Crash on 1
        </label>
        <label className="flex items-center gap-1">
          <span className="text-muted">Bars</span>
          <select className="rounded-md border border-line bg-panel px-1 py-0.5" value={bars} onChange={(e) => write({}, Number(e.target.value))}>
            {[1, 2, 4, 8, 16].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
        <button className="chip" onClick={() => daw.update({ bpm: Math.round((style.bpm[0] + style.bpm[1]) / 2), ...(fits ? {} : { meter: style.meter }) }, true)} title="Use this style's usual tempo (and time signature)">
          Use {Math.round((style.bpm[0] + style.bpm[1]) / 2)} BPM{fits ? '' : ` in ${style.meter}`}
        </button>
      </div>
      <p className="text-muted">
        {style.about} {!fits && <span className="text-amber">This style is in {style.meter}; the song is in {p.meter}.</span>}
      </p>
    </div>
  )
}
