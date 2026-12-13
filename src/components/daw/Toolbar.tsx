// The Studio's top bars: song (projects, import/export, undo, add track), transport (play, record,
// loop, tempo, click, snap, zoom, meters) and edit (cut, copy, paste, split…), like a classic editor.

import { useEffect, useRef, useState } from 'react'
import {
  ClipboardPaste,
  Copy,
  Download,
  Eraser,
  FilePlus2,
  FolderOpen,
  Headphones,
  Magnet,
  Mic,
  Minus,
  Pause,
  Play,
  Plus,
  Redo2,
  Repeat,
  Scissors,
  SkipBack,
  SkipForward,
  Square,
  SquareSplitHorizontal,
  Timer,
  Trash2,
  Undo2,
  Upload,
  Volume2,
  CopyPlus,
  Maximize2,
  Piano,
} from 'lucide-react'
import { daw, type DawState } from '../../audio/daw/engine'
import { formatBars, formatTime, INSTRUMENT_MENU, MAX_SECONDS, projectEnd, type SnapUnit } from '../../audio/daw/project'
import { METERS, type Meter as MeterId } from '../../theory/loopKit'
import { MAX_PPS, MIN_PPS } from './Timeline'
import { Meter } from './Mixer'
import { useFrame } from './hooks'

const SNAPS: { id: SnapUnit; name: string }[] = [
  { id: 'off', name: 'Off' },
  { id: 'bar', name: 'Bar' },
  { id: 'beat', name: 'Beat' },
  { id: '1/2', name: '1/8' },
  { id: '1/3', name: 'Triplet' },
  { id: '1/4', name: '1/16' },
]

export default function Toolbar({ s, pps, setPps, fitWidth }: { s: DawState; pps: number; setPps: (n: number) => void; fitWidth: number }) {
  const p = s.project
  const sel = s.selection
  const hasSel = sel.end - sel.start > 0.001
  const rec = !!s.recording
  const file = useRef<HTMLInputElement>(null)

  return (
    <div className="card space-y-2 p-2.5">
      {/* Song row */}
      <div className="flex flex-wrap items-center gap-1.5">
        <input className="min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1 text-lg font-semibold hover:border-line focus:border-amber sm:max-w-72" value={p.name} onChange={(e) => daw.rename(e.target.value)} aria-label="Song name" />
        <ProjectMenu s={s} onImport={() => file.current?.click()} />
        <input
          ref={file}
          type="file"
          accept="audio/*"
          multiple
          hidden
          onChange={(e) => {
            for (const f of e.target.files ?? []) void daw.importFile(f)
            e.target.value = ''
          }}
        />
        <Btn icon={Undo2} label="Undo (Ctrl+Z)" disabled={!s.canUndo} onClick={() => daw.undo()} />
        <Btn icon={Redo2} label="Redo (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => daw.redo()} />
        <AddTrackMenu />
      </div>

      {/* Transport row */}
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="flex items-center gap-1 rounded-xl bg-ink p-1">
          <Btn icon={SkipBack} label="To start (Home)" onClick={() => daw.seek(0)} />
          <button className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.playing && !rec ? 'bg-amber text-ink' : 'bg-panel-2 text-cream hover:bg-line'}`} onClick={() => (s.playing ? daw.pause() : daw.play())} title="Play / pause (Space)" aria-label="Play or pause">
            {s.playing && !rec ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <Btn icon={Square} label="Stop" onClick={() => daw.stop()} />
          <button className={`flex h-9 w-9 items-center justify-center rounded-lg ${rec ? 'animate-pulse bg-coral text-ink' : 'bg-panel-2 text-coral hover:bg-line'}`} onClick={() => void daw.record()} title="Record (R)" aria-label="Record">
            <span className={`block rounded-full bg-current ${rec ? 'h-3 w-3 rounded-sm' : 'h-3.5 w-3.5'}`} />
          </button>
          <Btn icon={SkipForward} label="To end (End)" onClick={() => daw.seek(projectEnd(p))} />
          <Btn icon={Repeat} label="Loop the loop range (drag on the ruler to set it)" on={p.loop.on} onClick={() => daw.update({ loop: { ...p.loop, on: !p.loop.on } })} />
        </div>
        <Clock s={s} />
        <label className="flex items-center gap-1 text-xs text-muted" title="Tempo in beats per minute">
          <Timer size={13} />
          <input type="number" className="w-14 rounded-md border border-line bg-ink px-1.5 py-1 text-sm text-cream" min={30} max={300} value={p.bpm} onChange={(e) => daw.update({ bpm: Number(e.target.value) || 100 })} onBlur={() => daw.update({}, true)} />
          BPM
        </label>
        <select className="rounded-md border border-line bg-ink px-1.5 py-1 text-xs" value={p.meter} onChange={(e) => daw.update({ meter: e.target.value as MeterId }, true)} aria-label="Time signature">
          {(Object.keys(METERS) as MeterId[]).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1 text-xs text-muted" title="Snap clips, selections and notes to the grid (hold Alt to drag freely)">
          <Magnet size={13} />
          <select className="rounded-md border border-line bg-ink px-1.5 py-1 text-xs text-cream" value={p.snap} onChange={(e) => daw.update({ snap: e.target.value as SnapUnit })}>
            {SNAPS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
        <Toggle on={p.click} onClick={() => daw.update({ click: !p.click })} label="Click" title="Metronome click while playing and recording" />
        <Toggle on={p.countIn} onClick={() => daw.update({ countIn: !p.countIn })} label="Count-in" title="One bar of clicks before recording starts" />
        <button className={`chip inline-flex items-center gap-1 ${s.monitor ? 'chip-on' : ''}`} onClick={() => (s.micReady ? daw.setMonitor(!s.monitor) : void daw.enableMic().then((ok) => ok && daw.setMonitor(true)))} title="Hear the microphone through the armed track's effects. Use headphones to avoid feedback.">
          <Headphones size={12} /> Monitor
        </button>
        <div className="flex items-center gap-0.5">
          <Btn icon={Minus} label="Zoom out (Ctrl+wheel)" onClick={() => setPps(Math.max(MIN_PPS, pps / 1.5))} />
          <Btn icon={Plus} label="Zoom in (Ctrl+wheel)" onClick={() => setPps(Math.min(MAX_PPS, pps * 1.5))} />
          <Btn icon={Maximize2} label="Fit the song in the window" onClick={() => setPps(Math.max(MIN_PPS, Math.min(MAX_PPS, fitWidth / Math.max(8, projectEnd(p) * 1.05))))} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1 text-xs text-muted" title="Microphone level">
            <Mic size={12} />
            <Meter level={() => daw.inputLevel()} playing={s.micReady} className="h-2 w-16" horizontal />
          </span>
          <span className="flex items-center gap-1 text-xs text-muted" title="Output level">
            <Volume2 size={12} />
            <Meter level={() => daw.level()} playing={s.playing} className="h-2 w-16" horizontal />
          </span>
          <span className={`flex items-center gap-1 text-[11px] ${s.midi.inputs.length ? 'text-sage' : 'text-muted'}`} title={s.midi.supported ? (s.midi.inputs.length ? `MIDI: ${s.midi.inputs.join(', ')}` : 'No MIDI keyboard connected. Your computer keyboard plays notes (A–K, Z/X for octaves).') : 'This browser has no Web MIDI. Your computer keyboard plays notes.'}>
            <Piano size={12} /> {s.midi.inputs.length ? 'MIDI' : 'Keys'}
          </span>
        </div>
      </div>

      {/* Edit row */}
      <div className="flex flex-wrap items-center gap-1 border-t border-line pt-2">
        <Btn icon={Scissors} label="Cut (Ctrl+X)" disabled={!hasSel} onClick={() => daw.cut()} />
        <Btn icon={Copy} label="Copy (Ctrl+C)" disabled={!hasSel} onClick={() => daw.copy()} />
        <Btn icon={ClipboardPaste} label="Paste at the cursor (Ctrl+V)" disabled={!s.hasClipboard} onClick={() => daw.paste()} />
        <Btn icon={Trash2} label="Delete the selection and close the gap (Delete)" disabled={!hasSel} onClick={() => daw.deleteSelection(true)} />
        <Btn icon={Eraser} label="Silence the selection, keeping the timing (Ctrl+L)" disabled={!hasSel} onClick={() => daw.silence()} />
        <Btn icon={SquareSplitHorizontal} label="Split clips at the cursor (Ctrl+I)" onClick={() => daw.splitAtCursor()} />
        <Btn icon={CopyPlus} label="Duplicate the selection after itself (Ctrl+D)" disabled={!hasSel} onClick={() => daw.duplicateSelection()} />
        <button className="chip ml-1" onClick={() => daw.selectAll()} title="Select everything (Ctrl+A)">
          Select all
        </button>
        <span className="ml-2 font-mono text-[11px] text-muted">{hasSel ? `Selection ${formatTime(sel.start)} – ${formatTime(sel.end)} (${(sel.end - sel.start).toFixed(2)} s, ${sel.tracks.length} track${sel.tracks.length === 1 ? '' : 's'})` : 'Drag across the tracks to select a range'}</span>
        <span className="ml-auto text-[11px] text-muted">Up to {MAX_SECONDS / 60} minutes · saved in this browser</span>
      </div>

      {s.busy && <div className="rounded-lg bg-sky/15 px-3 py-1.5 text-xs text-sky">{s.busy}</div>}
      {s.error && (
        <div className="flex items-center gap-2 rounded-lg bg-coral/15 px-3 py-1.5 text-xs text-coral">
          {s.error}
          <button className="ml-auto underline" onClick={() => daw.dismissError()}>
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}

/** Time and bars.beats.ticks of the playhead, updated every frame while playing. */
function Clock({ s }: { s: DawState }) {
  const time = useRef<HTMLSpanElement>(null)
  const bars = useRef<HTMLSpanElement>(null)
  const show = (t: number) => {
    if (time.current) time.current.textContent = formatTime(Math.max(0, t))
    if (bars.current) bars.current.textContent = formatBars(Math.max(0, t), s.project)
  }
  useFrame(() => show(daw.position()), s.playing)
  useEffect(() => {
    if (!s.playing) show(s.cursor)
  })
  return (
    <div className={`flex items-baseline gap-2 rounded-lg bg-ink px-3 py-1 font-mono ${s.recording ? 'text-coral' : 'text-amber'}`}>
      <span ref={time} className="text-lg tabular-nums" />
      <span ref={bars} className="text-xs text-muted tabular-nums" />
    </div>
  )
}

function Btn({ icon: Icon, label, onClick, disabled, on }: { icon: typeof Play; label: string; onClick: () => void; disabled?: boolean; on?: boolean }) {
  return (
    <button className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-35 ${on ? 'bg-amber text-ink' : 'text-cream hover:bg-panel-2'}`} onClick={onClick} disabled={disabled} title={label} aria-label={label}>
      <Icon size={16} />
    </button>
  )
}

function Toggle({ on, onClick, label, title }: { on: boolean; onClick: () => void; label: string; title: string }) {
  return (
    <button className={`chip ${on ? 'chip-on' : ''}`} onClick={onClick} title={title}>
      {label}
    </button>
  )
}

/** A button that opens a panel and closes it on an outside click or Escape. */
function Menu({ label, icon: Icon, children, wide }: { label: string; icon: typeof Play; children: (close: () => void) => React.ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const down = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', down)
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('keydown', key)
    }
  }, [open])
  return (
    <div ref={box} className="relative">
      <button className={`btn-ghost px-3 py-1.5 text-sm ${open ? 'bg-panel-2' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open}>
        <Icon size={15} /> {label}
      </button>
      {open && <div className={`absolute left-0 top-full z-40 mt-1 max-h-[70vh] overflow-y-auto rounded-xl border border-line bg-panel p-2 shadow-2xl ${wide ? 'w-[min(34rem,90vw)]' : 'w-72'}`}>{children(() => setOpen(false))}</div>}
    </div>
  )
}

function ProjectMenu({ s, onImport }: { s: DawState; onImport: () => void }) {
  const item = 'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-panel-2'
  return (
    <Menu label="Song" icon={FolderOpen}>
      {(close) => (
        <div className="space-y-1">
          <button className={item} onClick={() => (daw.newProject(), close())}>
            <FilePlus2 size={14} /> New song
          </button>
          <button className={item} onClick={() => (onImport(), close())}>
            <Upload size={14} /> Import audio (WAV, MP3, OGG…)
          </button>
          <button className={item} onClick={() => (void daw.exportWav('all'), close())}>
            <Download size={14} /> Export the mix as WAV
          </button>
          <button className={item} disabled={s.selection.end <= s.selection.start} onClick={() => (void daw.exportWav('selection'), close())}>
            <Download size={14} /> Export the selection as WAV
          </button>
          <button className={item} onClick={() => (void daw.exportStems(), close())}>
            <Download size={14} /> Export every track (stems)
          </button>
          <button className={item} onClick={() => (void daw.bounce(), close())} title="Mix the selection (or the whole song) into a new audio track">
            <Download size={14} className="rotate-180" /> Bounce to a new audio track
          </button>
          {s.projects.length > 0 && <p className="label px-2 pt-2">Your songs</p>}
          {s.projects.map((m) => (
            <div key={m.id} className={`flex items-center gap-1 rounded-lg ${m.id === s.project.id ? 'bg-panel-2' : ''}`}>
              <button className="min-w-0 flex-1 truncate px-2 py-1.5 text-left text-sm hover:text-amber" onClick={() => (void daw.openProject(m.id), close())}>
                {m.name}
                <span className="ml-2 text-[11px] text-muted">
                  {m.tracks} track{m.tracks === 1 ? '' : 's'} · {new Date(m.updated).toLocaleDateString()}
                </span>
              </button>
              <button
                className="p-1.5 text-muted hover:text-coral"
                aria-label={`Delete ${m.name}`}
                onClick={() => {
                  if (confirm(`Delete "${m.name}" and its recordings? This cannot be undone.`)) void daw.removeProject(m.id)
                }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </Menu>
  )
}

function AddTrackMenu() {
  return (
    <Menu label="Add track" icon={Plus} wide>
      {(close) => (
        <div className="grid gap-x-3 gap-y-2 sm:grid-cols-2">
          {INSTRUMENT_MENU.map((g) => (
            <div key={g.group}>
              <p className="label mb-1">{g.group}</p>
              {g.items.map((it) => (
                <button
                  key={it.kind + it.sound}
                  className="block w-full rounded-lg px-2 py-1 text-left hover:bg-panel-2"
                  title={it.about}
                  onClick={() => {
                    daw.addTrack(it.kind, it.sound || undefined)
                    close()
                  }}
                >
                  <span className="text-sm">{it.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </Menu>
  )
}
