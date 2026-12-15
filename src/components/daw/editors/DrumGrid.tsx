// The drum editor: a step grid (one row per drum, one column per 16th; click or drag to paint
// hits, Shift-click to cycle accent / normal / ghost) and a groove library that writes a whole
// pattern in any of the looper's drum styles, with variations, fills and a crash.

import { useRef, useState } from 'react'
import { Dices } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { DRUM_KITS } from '../../../audio/looper/instruments'
import { beatsPerBar, defaultGenerator, type DawTrack, type MidiNote, type NoteClip, type Project } from '../../../audio/daw/project'
import { DRUM_CATEGORIES, DRUM_STYLES, DRUM_VOICES, drumStyle, METERS, type DrumVoice, type GrooveRef } from '../../../theory/loopKit'
import { beatScale } from '../format'
import { useWidth } from '../hooks'
import EditorShell, { ClipPlayhead, Field } from './EditorShell'

const LABEL: Record<DrumVoice, string> = { kick: 'Kick', snare: 'Snare', rim: 'Rim', clap: 'Clap', hat: 'Hi-hat', openhat: 'Open hat', ride: 'Ride', crash: 'Crash', tom1: 'High tom', tom2: 'Mid tom', tom3: 'Low tom', shaker: 'Shaker', cowbell: 'Cowbell', tamb: 'Tambourine', conga: 'Conga', congalow: 'Low conga', bongo: 'Bongo', clave: 'Clave' }
const LABEL_W = 92
const ROW = 24
const VELS = [0.8, 1, 0.4]
const nid = () => Math.random().toString(36).slice(2, 10)
const hitAt = (list: MidiNote[], step: number, row: number, per: number) => list.find((n) => n.pitch === row && Math.round(n.beat * per) === step)

/** The drums a pattern uses first, then the rest of the kit. */
function rowOrder(notes: MidiNote[]): number[] {
  const used = new Set(notes.map((n) => n.pitch))
  return DRUM_VOICES.map((_, i) => i).sort((a, b) => Number(used.has(b)) - Number(used.has(a)) || a - b)
}

export default function DrumGrid({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const per = METERS[p.meter].beatSteps
  const bar = beatsPerBar(p)
  const steps = Math.round(clip.beats * per)
  const box = useRef<HTMLDivElement>(null)
  const cell = Math.max(20, Math.min(40, Math.floor((useWidth(box) - LABEL_W - 12) / steps)))
  const [draft, setDraft] = useState<MidiNote[] | null>(null)
  const notes = draft ?? clip.notes
  // rows are sorted once per groove, so they never jump around while you paint
  const [order, setOrder] = useState(() => ({ gen: clip.gen, rows: rowOrder(clip.notes) }))
  if (order.gen !== clip.gen) setOrder({ gen: clip.gen, rows: rowOrder(clip.notes) })

  const paint = (step: number, row: number, mode: 'add' | 'remove', list: MidiNote[]): MidiNote[] => {
    const hit = hitAt(list, step, row, per)
    if (mode === 'remove') return hit ? list.filter((n) => n !== hit) : list
    return hit ? list : [...list, { id: nid(), beat: step / per, len: 1 / per, pitch: row, vel: 0.8 }]
  }

  const onDown = (e: React.PointerEvent<HTMLElement>) => {
    const cellAt = (x: number, y: number) => {
      const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-step]')
      return el && grid.contains(el) ? { step: Number(el.dataset.step), row: Number(el.dataset.row) } : null
    }
    const grid = e.currentTarget
    const at = cellAt(e.clientX, e.clientY)
    if (e.button !== 0 || !at) return
    e.preventDefault()
    const hit = hitAt(clip.notes, at.step, at.row, per)
    if (e.shiftKey && hit) {
      const next = VELS[(VELS.findIndex((v) => Math.abs(v - hit.vel) < 0.11) + 1) % VELS.length]
      daw.setNotes(track.id, clip.id, clip.notes.map((n) => (n === hit ? { ...n, vel: next } : n)))
      return
    }
    const mode = hit ? 'remove' : 'add'
    if (mode === 'add') daw.audition(track.id, at.row)
    let list = paint(at.step, at.row, mode, clip.notes)
    setDraft(list)
    const onMove = (ev: PointerEvent) => {
      const c = cellAt(ev.clientX, ev.clientY)
      if (!c) return
      list = paint(c.step, c.row, mode, list)
      setDraft(list)
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      setDraft(null)
      daw.setNotes(track.id, clip.id, list)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const used = new Set(notes.map((n) => n.pitch))

  return (
    <EditorShell side={<GrooveLibrary track={track} clip={clip} p={p} />}>
      <div ref={box} className="min-h-0 flex-1 overflow-auto">
        <div className="relative select-none" style={{ width: LABEL_W + steps * cell + 12 }}>
          <div className="sticky top-0 z-[6] flex h-6 items-end bg-panel pb-1 text-[11px] text-muted tabular-nums" style={{ paddingLeft: LABEL_W }}>
            {Array.from({ length: Math.ceil(steps / per) }, (_, b) => (
              <span key={b} className={b % bar === 0 ? 'font-semibold text-cream' : ''} style={{ width: cell * per, paddingLeft: 2 }}>
                {b % bar === 0 ? b / bar + 1 : `.${(b % bar) + 1}`}
              </span>
            ))}
          </div>
          <div onPointerDown={onDown}>
            {order.rows.map((row) => (
              <div key={row} className="flex" style={{ height: ROW }}>
                <button className={`sticky left-0 z-[6] shrink-0 bg-panel pr-2.5 text-right text-xs outline-none hover:text-cream focus-visible:text-amber ${used.has(row) ? 'font-semibold text-cream' : 'text-muted'}`} style={{ width: LABEL_W }} onClick={() => daw.audition(track.id, row)} title="Hear this drum">
                  {LABEL[DRUM_VOICES[row]]}
                </button>
                {Array.from({ length: steps }, (_, step) => {
                  const hit = hitAt(notes, step, row, per)
                  return (
                    <div key={step} data-step={step} data-row={row} className="group shrink-0 cursor-pointer py-px pr-px" style={{ width: cell, paddingLeft: step % per === 0 ? 2 : 0 }} title={hit ? `${hit.vel >= 0.95 ? 'Accent' : hit.vel < 0.55 ? 'Ghost note' : 'Hit'} (Shift-click to change)` : undefined}>
                      <div className={`flex h-full items-end overflow-hidden rounded-[3px] group-hover:bg-cream/25 ${Math.floor(step / per) % 2 ? 'bg-cream/[.055]' : 'bg-cream/[.11]'}`}>{hit && <div className="w-full rounded-[3px]" style={{ height: `${Math.max(30, hit.vel * 100)}%`, background: track.color, opacity: 0.55 + hit.vel * 0.45 }} />}</div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
          <ClipPlayhead clip={clip} p={p} pxPerSecond={beatScale(cell * per, p)} offset={LABEL_W} />
        </div>
      </div>
      <p className="flex shrink-0 items-center gap-3 border-t border-black/60 px-3 py-1.5 text-xs text-muted">
        Drag to paint hits. Shift-click a hit for an accent or a ghost note.
        <button className="opt ml-auto py-1" onClick={() => daw.setNotes(track.id, clip.id, [])}>
          Clear
        </button>
      </p>
    </EditorShell>
  )
}

function GrooveLibrary({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const fallback = defaultGenerator(track)
  const g: GrooveRef = clip.gen?.kind === 'drums' ? clip.gen.groove : fallback?.kind === 'drums' ? fallback.groove : { style: DRUM_STYLES[0].id, groove: 0, variation: 0, fill: true, crash: true }
  const style = drumStyle(g.style)
  const bars = Math.max(1, Math.round(clip.beats / beatsPerBar(p)))
  const write = (patch: Partial<GrooveRef>, b = bars) => daw.generate(track.id, clip.id, { kind: 'drums', groove: { ...g, ...patch } }, b)
  const fits = style.meter === p.meter
  const tempo = Math.round((style.bpm[0] + style.bpm[1]) / 2)
  const inRange = p.bpm >= style.bpm[0] && p.bpm <= style.bpm[1]

  return (
    <>
      <Field label="Groove">
        <select className="field w-full py-2 text-sm font-semibold" value={g.style} onChange={(e) => write({ style: e.target.value, groove: 0, variation: 0 })} aria-label="Groove">
          {DRUM_CATEGORIES.map((c) => (
            <optgroup key={c} label={c}>
              {DRUM_STYLES.filter((s) => s.category === c).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <p className="mt-1.5 leading-snug text-muted">{style.about}</p>
        {(!fits || !inRange) && (
          <button className="opt mt-2 w-full" onClick={() => daw.update({ bpm: tempo, meter: style.meter }, true)}>
            Set the song to {tempo} BPM{fits ? '' : ` in ${style.meter}`}
          </button>
        )}
      </Field>
      <Field label="Pattern">
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: style.grooves }, (_, i) => (
            <button key={i} className={`opt min-w-9 ${i === g.groove ? 'opt-on' : ''}`} aria-pressed={i === g.groove} onClick={() => write({ groove: i, variation: 0 })}>
              {i + 1}
            </button>
          ))}
          <button className="opt flex-1 whitespace-nowrap" onClick={() => write({ variation: g.variation + 1 })}>
            <Dices size={14} /> Vary it
          </button>
        </div>
      </Field>
      <div className="flex items-center justify-between gap-2">
        <label className="flex items-center gap-1.5">
          <input type="checkbox" className="accent-cream" checked={g.fill} onChange={(e) => write({ fill: e.target.checked })} /> Fill at the end
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" className="accent-cream" checked={g.crash} onChange={(e) => write({ crash: e.target.checked })} /> Crash on 1
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Bars">
          <select className="field w-full" value={bars} onChange={(e) => write({}, Number(e.target.value))} aria-label="Bars">
            {[...new Set([1, 2, 4, 8, 16, bars])]
              .sort((a, b) => a - b)
              .map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
          </select>
        </Field>
        <Field label="Kit">
          <select className="field w-full" value={track.sound} onChange={(e) => daw.setSound(track.id, e.target.value)} aria-label="Drum kit">
            {DRUM_KITS.map((k) => (
              <option key={k.id} value={k.id}>
                {k.name}
              </option>
            ))}
          </select>
        </Field>
      </div>
    </>
  )
}
