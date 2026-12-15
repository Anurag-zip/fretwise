// The piano roll, for keys, bass, orchestra, mallets and synths (and for fine edits on any part):
// click to add a note, drag it to move, drag its right edge to change its length, double-click to
// delete. Shift-click to select several; the toolbar quantizes, transposes and sets velocity.

import { useLayoutEffect, useRef, useState } from 'react'
import { Trash2 } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, noteAt, pitchRange, quantize, transpose, type DawTrack, type MidiNote, type NoteClip, type Project } from '../../../audio/daw/project'
import { fmt, midiName } from '../../../theory/notes'
import { Slim } from '../controls'
import { dragPointer, useWidth } from '../hooks'
import { beatScale } from '../format'
import { ClipPlayhead } from './EditorShell'

const ROW = 15
const KEYS_W = 56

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
  // fills the window until you zoom
  const [zoom, setZoom] = useState<number | null>(null)
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [draft, setDraft] = useState<MidiNote[] | null>(null)
  const [lastLen, setLastLen] = useState(0.5)
  const scroll = useRef<HTMLDivElement>(null)
  const fit = (useWidth(scroll) - KEYS_W) / Math.max(1, clip.beats)
  const beatW = zoom ?? Math.max(28, Math.min(160, fit))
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

  return (
    <div
      className="flex min-h-0 flex-1 flex-col outline-none"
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
      <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-black/60 px-3 py-2 text-xs text-muted">
        <label className="flex items-center gap-1.5">
          Grid
          <select className="field py-1" value={grid} onChange={(e) => setGrid(Number(e.target.value))}>
            {GRIDS.map((g) => (
              <option key={g.label} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </label>
        <button className="opt py-1" onClick={() => applyTo((l) => quantize(l, grid))} title="Snap note starts and lengths to the grid">
          Quantize {selected.length ? 'selected' : 'all'}
        </button>
        <span className="flex items-center gap-1">
          <span className="mr-0.5">Transpose</span>
          {[-12, -1, 1, 12].map((d) => (
            <button key={d} className="opt px-2 py-1 tabular-nums" onClick={() => applyTo((l) => transpose(l, d, [lo, hi]))} title={`${Math.abs(d) === 12 ? 'An octave' : 'A semitone'} ${d > 0 ? 'up' : 'down'}`}>
              {d > 0 ? `+${d}` : `−${-d}`}
            </button>
          ))}
        </span>
        <label className="flex items-center gap-1.5">
          Velocity
          <Slim label="Velocity: how hard the notes are played" className="w-20" min={0.1} max={1} step={0.05} value={target[0]?.vel ?? 0.8} onChange={(vel) => applyTo((l) => l.map((n) => ({ ...n, vel })))} />
        </label>
        <label className="flex items-center gap-1.5">
          Zoom
          <Slim label="Zoom" className="w-20" min={16} max={200} step={1} value={beatW} onChange={setZoom} />
        </label>
        <button className="opt py-1" disabled={!sel.size} onClick={removeSelected}>
          <Trash2 size={13} /> Delete
        </button>
        <span className="tabular-nums">{sel.size ? `${sel.size} of ${notes.length} selected` : `${notes.length} notes`}</span>
      </div>

      <div ref={scroll} className="min-h-0 flex-1 overflow-auto bg-ink">
        <div className="relative flex" style={{ width: KEYS_W + width, height: rows * ROW }}>
          {/* keyboard */}
          <div className="sticky left-0 z-[6] shrink-0 border-r border-black bg-cream" style={{ width: KEYS_W }}>
            {Array.from({ length: rows }, (_, i) => {
              const m = hi - i
              const black = BLACK.has(m % 12)
              return (
                <button key={m} className="group block w-full" style={{ height: ROW }} onPointerDown={() => daw.audition(track.id, m)} tabIndex={-1} aria-label={`Play ${midiName(m)}`}>
                  <span className={`flex h-full items-center justify-end pr-1.5 text-[10px] leading-none font-semibold text-ink ${black ? 'w-3/5 rounded-r-sm bg-ink group-hover:bg-amber' : `group-hover:bg-amber ${m % 12 === 0 || m % 12 === 5 ? 'border-b border-ink/40' : ''}`}`}>{m % 12 === 0 ? fmt(midiName(m)) : ''}</span>
                </button>
              )
            })}
          </div>
          {/* grid */}
          <svg width={width} height={rows * ROW} className="block shrink-0 cursor-crosshair select-none" onPointerDown={onGridDown}>
            {Array.from({ length: rows }, (_, i) => (
              <rect key={i} x={0} y={i * ROW} width={width} height={ROW - 1} fill={BLACK.has((hi - i) % 12) ? '#181512' : '#25211c'} />
            ))}
            {Array.from({ length: Math.ceil(clip.beats / grid) + 1 }, (_, i) => {
              const b = i * grid
              const isBar = Math.abs(b / beatsPerBar(p) - Math.round(b / beatsPerBar(p))) < 1e-6
              const isBeat = Math.abs(b - Math.round(b)) < 1e-6
              if (!isBeat && grid * beatW < 7) return null
              return <line key={i} x1={b * beatW} x2={b * beatW} y1={0} y2={rows * ROW} stroke="var(--color-cream)" strokeOpacity={isBar ? 0.35 : isBeat ? 0.13 : 0.05} />
            })}
            {notes.map((n) => {
              const on = sel.has(n.id)
              const x = n.beat * beatW
              const w = Math.max(4, n.len * beatW - 1)
              return (
                <g key={n.id} onDoubleClick={() => commit(notes.filter((x2) => x2.id !== n.id))}>
                  <rect x={x} y={(hi - n.pitch) * ROW} width={w} height={ROW - 1} rx={2.5} fill={track.color} fillOpacity={0.4 + n.vel * 0.6} stroke={on ? 'var(--color-cream)' : 'var(--color-ink)'} strokeWidth={on ? 2 : 1} className="cursor-grab" onPointerDown={(e) => onNoteDown(e, n, 'move')} />
                  <rect x={x + w - 5} y={(hi - n.pitch) * ROW} width={5} height={ROW - 1} fill="transparent" className="cursor-ew-resize" onPointerDown={(e) => onNoteDown(e, n, 'len')} />
                </g>
              )
            })}
          </svg>
          <ClipPlayhead clip={clip} p={p} pxPerSecond={beatScale(beatW, p)} offset={KEYS_W} />
        </div>
      </div>
      <p className="hidden shrink-0 border-t border-black/60 px-3 py-1.5 text-xs text-muted sm:block">Click to add a note, double-click to delete one. Drag a note to move it, or its right edge to make it longer.</p>
    </div>
  )
}
