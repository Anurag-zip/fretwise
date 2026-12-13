// The piano roll, for keys, bass, orchestra, mallets and synths (and for fine edits on any part):
// click to add a note, drag it to move, drag its right edge to change its length, double-click to
// delete. Shift-click to select several; the toolbar quantizes, transposes and sets velocity.

import { useLayoutEffect, useRef, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, noteAt, pitchRange, quantize, transpose, type DawTrack, type MidiNote, type NoteClip, type Project } from '../../../audio/daw/project'
import { fmt, midiName } from '../../../theory/notes'
import { dragPointer } from '../hooks'

const ROW = 14
const KEYS_W = 48

const GRIDS: { value: number; label: string }[] = [
  { value: 1, label: '1/4' },
  { value: 0.5, label: '1/8' },
  { value: 1 / 3, label: '1/8 triplet' },
  { value: 0.25, label: '1/16' },
  { value: 0.125, label: '1/32' },
]

const BLACK = new Set([1, 3, 6, 8, 10])
const nid = () => Math.random().toString(36).slice(2, 10)

export default function PianoRoll({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const [lo, hi] = pitchRange(track)
  const rows = hi - lo + 1
  const [grid, setGrid] = useState(0.25)
  const [beatW, setBeatW] = useState(48)
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [draft, setDraft] = useState<MidiNote[] | null>(null)
  const [lastLen, setLastLen] = useState(0.5)
  const scroll = useRef<HTMLDivElement>(null)
  const notes = draft ?? clip.notes
  const width = Math.max(1, clip.beats) * beatW

  // start scrolled to the notes (or around middle C); the parent remounts the roll for each clip
  const firstPitches = useRef(clip.notes.map((n) => n.pitch))
  useLayoutEffect(() => {
    const el = scroll.current
    if (!el) return
    const ps = firstPitches.current
    const centre = ps.length ? (Math.max(...ps) + Math.min(...ps)) / 2 : 62
    el.scrollTop = Math.max(0, (hi - centre) * ROW - el.clientHeight / 2)
  }, [hi])

  const commit = (list: MidiNote[]) => {
    setDraft(null)
    daw.setNotes(track.id, clip.id, list)
  }

  const at = (e: { clientX: number; clientY: number }, el: Element) => {
    const r = el.getBoundingClientRect()
    return { beat: Math.max(0, (e.clientX - r.left) / beatW), pitch: hi - Math.floor((e.clientY - r.top) / ROW) }
  }

  const onGridDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return
    const { beat, pitch } = at(e, e.currentTarget)
    if (pitch < lo || pitch > hi || beat >= clip.beats) return
    if (noteAt(clip.notes, beat, pitch)) return
    const start = Math.floor(beat / grid) * grid
    const n: MidiNote = { id: nid(), beat: start, len: Math.min(lastLen, clip.beats - start), pitch, vel: 0.8 }
    daw.audition(track.id, pitch)
    setSel(new Set([n.id]))
    // drag right straight away to draw a longer note
    let list = [...clip.notes, n]
    setDraft(list)
    dragPointer(
      e,
      (dx) => {
        const len = Math.max(grid, Math.round((n.len * beatW + dx) / beatW / grid) * grid)
        list = list.map((x) => (x.id === n.id ? { ...x, len: Math.min(len, clip.beats - x.beat) } : x))
        setDraft(list)
      },
      () => {
        setLastLen(list.find((x) => x.id === n.id)?.len ?? lastLen)
        commit(list)
      },
    )
  }

  const onNoteDown = (e: React.PointerEvent, n: MidiNote, mode: 'move' | 'len') => {
    e.stopPropagation()
    if (e.button !== 0) return
    const chosen = e.shiftKey ? new Set(sel).add(n.id) : sel.has(n.id) ? sel : new Set([n.id])
    setSel(chosen)
    if (mode === 'move') daw.audition(track.id, n.pitch)
    const base = clip.notes
    let moved = false
    let list = base
    dragPointer(
      e,
      (dx, dy, ev) => {
        if (!moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return
        moved = true
        const snap = (b: number) => (ev.altKey ? b : Math.round(b / grid) * grid)
        if (mode === 'move') {
          const db = snap(n.beat + dx / beatW) - n.beat
          const dp = -Math.round(dy / ROW)
          list = base.map((x) => (chosen.has(x.id) ? { ...x, beat: Math.max(0, Math.min(clip.beats - x.len, x.beat + db)), pitch: Math.max(lo, Math.min(hi, x.pitch + dp)) } : x))
        } else {
          const len = Math.max(grid / 2, snap(n.len + dx / beatW))
          list = base.map((x) => (chosen.has(x.id) ? { ...x, len: Math.min(clip.beats - x.beat, len) } : x))
        }
        setDraft(list)
      },
      () => {
        if (moved) {
          commit(list)
          if (mode === 'len') setLastLen(list.find((x) => x.id === n.id)?.len ?? lastLen)
        }
      },
    )
  }

  const selected = notes.filter((n) => sel.has(n.id))
  const target = selected.length ? selected : notes
  const applyTo = (f: (list: MidiNote[]) => MidiNote[]) => {
    const ids = new Set(target.map((n) => n.id))
    const changed = f(notes.filter((n) => ids.has(n.id)))
    const byId = new Map(changed.map((n) => [n.id, n]))
    commit(notes.map((n) => byId.get(n.id) ?? n))
  }
  const removeSelected = () => {
    if (!sel.size) return
    commit(notes.filter((n) => !sel.has(n.id)))
    setSel(new Set())
  }
  const bars = Math.round(clip.beats / beatsPerBar(p))

  return (
    <div
      className="space-y-2 outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Delete' || e.key === 'Backspace') && sel.size) {
          e.preventDefault()
          e.stopPropagation()
          removeSelected()
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
          e.preventDefault()
          e.stopPropagation()
          setSel(new Set(notes.map((n) => n.id)))
        }
      }}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
        <label className="flex items-center gap-1 text-muted">
          Grid
          <select className="rounded-md border border-line bg-panel-2 px-1 py-0.5 text-cream" value={grid} onChange={(e) => setGrid(Number(e.target.value))}>
            {GRIDS.map((g) => (
              <option key={g.label} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </label>
        <button className="chip" onClick={() => applyTo((l) => quantize(l, grid))} title="Snap note starts and lengths to the grid">
          Quantize {selected.length ? 'selected' : 'all'}
        </button>
        <span className="flex items-center gap-1">
          <span className="text-muted">Transpose</span>
          {[-12, -1, 1, 12].map((d) => (
            <button key={d} className="chip px-2" onClick={() => applyTo((l) => transpose(l, d, [lo, hi]))} title={Math.abs(d) === 12 ? 'An octave' : 'A semitone'}>
              {d > 0 ? `+${d}` : d}
            </button>
          ))}
        </span>
        <label className="flex items-center gap-1 text-muted" title="How hard the selected notes are played">
          Velocity
          <input type="range" min={0.1} max={1} step={0.05} value={target[0]?.vel ?? 0.8} onChange={(e) => applyTo((l) => l.map((n) => ({ ...n, vel: Number(e.target.value) })))} className="w-20" />
        </label>
        <label className="flex items-center gap-1 text-muted">
          Bars
          <input
            type="number"
            min={1}
            max={64}
            className="w-12 rounded-md border border-line bg-panel-2 px-1 py-0.5 text-cream"
            value={bars}
            onChange={(e) => {
              const b = Math.max(1, Math.min(64, Number(e.target.value) || 1))
              const beats = b * beatsPerBar(p)
              daw.setClip(track.id, { ...clip, beats, notes: clip.notes.filter((n) => n.beat < beats).map((n) => ({ ...n, len: Math.min(n.len, beats - n.beat) })) })
            }}
          />
        </label>
        <label className="flex items-center gap-1 text-muted">
          Zoom
          <input type="range" min={16} max={160} value={beatW} onChange={(e) => setBeatW(Number(e.target.value))} className="w-20" />
        </label>
        <button className="chip inline-flex items-center gap-1 disabled:opacity-40" disabled={!sel.size} onClick={removeSelected}>
          <Trash2 size={11} /> Delete
        </button>
        <span className="text-muted">
          {notes.length} notes{sel.size ? ` · ${sel.size} selected` : ''}
        </span>
      </div>

      <div ref={scroll} className="flex max-h-80 overflow-y-auto rounded-xl border border-line bg-ink">
        {/* keyboard */}
        <div className="sticky left-0 z-10 shrink-0 border-r border-line bg-panel" style={{ width: KEYS_W, height: rows * ROW }}>
          {Array.from({ length: rows }, (_, i) => {
            const m = hi - i
            const black = BLACK.has(m % 12)
            return (
              <button
                key={m}
                className={`block w-full border-b border-black/30 pr-1 text-right text-[9px] leading-none ${black ? 'bg-ink text-muted' : 'bg-cream/85 text-ink'} hover:bg-amber`}
                style={{ height: ROW }}
                onPointerDown={() => daw.audition(track.id, m)}
                aria-label={`Play ${midiName(m)}`}
              >
                {m % 12 === 0 ? fmt(midiName(m)) : ''}
              </button>
            )
          })}
        </div>
        {/* grid */}
        <div className="flex-1 overflow-x-auto">
          <svg width={width} height={rows * ROW} className="block cursor-crosshair select-none" onPointerDown={onGridDown}>
            {Array.from({ length: rows }, (_, i) => (
              <rect key={i} x={0} y={i * ROW} width={width} height={ROW} fill={BLACK.has((hi - i) % 12) ? '#16130f' : '#1d1a16'} />
            ))}
            {Array.from({ length: Math.ceil(clip.beats / grid) + 1 }, (_, i) => {
              const b = i * grid
              const isBar = Math.abs(b / beatsPerBar(p) - Math.round(b / beatsPerBar(p))) < 1e-6
              const isBeat = Math.abs(b - Math.round(b)) < 1e-6
              return <line key={i} x1={b * beatW} x2={b * beatW} y1={0} y2={rows * ROW} stroke={isBar ? '#5a5046' : isBeat ? '#3a332b' : '#28231e'} strokeWidth={isBar ? 1.5 : 1} />
            })}
            {notes.map((n) => {
              const on = sel.has(n.id)
              const x = n.beat * beatW
              const w = Math.max(4, n.len * beatW - 1)
              return (
                <g key={n.id} onDoubleClick={() => commit(notes.filter((x2) => x2.id !== n.id))}>
                  <rect x={x} y={(hi - n.pitch) * ROW + 1} width={w} height={ROW - 2} rx={2} fill={track.color} fillOpacity={0.4 + n.vel * 0.6} stroke={on ? '#efe6d6' : 'rgba(0,0,0,.4)'} strokeWidth={on ? 1.5 : 1} className="cursor-grab" onPointerDown={(e) => onNoteDown(e, n, 'move')} />
                  <rect x={x + w - 5} y={(hi - n.pitch) * ROW + 1} width={5} height={ROW - 2} fill="transparent" className="cursor-ew-resize" onPointerDown={(e) => onNoteDown(e, n, 'len')} />
                </g>
              )
            })}
          </svg>
        </div>
      </div>
      <p className="text-[11px] text-muted">Click to add a note (drag to make it longer), drag to move, drag the right edge to resize, double-click to delete. Shift-click selects several; Alt turns off snapping. Click the keys to hear a note.</p>
    </div>
  )
}
