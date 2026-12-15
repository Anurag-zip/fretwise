// The Studio's two bars. The first is the song and its transport: name, play and record, the
// position display, tempo, levels and export. The second holds the editing tools for the timeline.

import { useEffect, useRef } from 'react'
import { ChevronDown, CircleHelp, ClipboardPaste, Copy, CopyPlus, Download, Eraser, FilePlus2, Headphones, Layers, Magnet, Maximize2, Mic, Pause, Play, Plus, Redo2, Repeat, Scissors, SkipBack, SquareSplitHorizontal, Square, TextSelect, Timer, Trash2, Undo2, Upload, Volume2, X } from 'lucide-react'
import { daw, type DawState } from '../../audio/daw/engine'
import { formatBars, formatTime, projectEnd, type SnapUnit } from '../../audio/daw/project'
import { METERS, type Meter as MeterId } from '../../theory/loopKit'
import { MenuItem, Meter, Popover, Slim, ToolButton } from './controls'
import { useFrame } from './hooks'
import { HEADER, MAX_PPS, MIN_PPS } from './layout'

const SNAPS: { id: SnapUnit; name: string }[] = [
  { id: 'off', name: 'No snap' },
  { id: 'bar', name: 'Bar' },
  { id: 'beat', name: 'Beat' },
  { id: '1/2', name: '1/8' },
  { id: '1/3', name: 'Triplet' },
  { id: '1/4', name: '1/16' },
]

interface Props {
  s: DawState
  pps: number
  setPps: (n: number) => void
  viewWidth: number
  onImport: () => void
  onAddTrack: () => void
  onHelp: () => void
}

export default function Toolbar(props: Props) {
  const { s } = props
  const p = s.project
  const empty = p.tracks.length === 0
  return (
    <div className="shrink-0 bg-panel">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-black/60 px-3 py-2">
        <div className="flex min-w-0 items-center">
          <input className="w-40 min-w-0 rounded-md bg-transparent px-2 py-1 text-sm font-semibold outline-none hover:bg-panel-2 focus:bg-ink focus:ring-2 focus:ring-amber" value={p.name} onChange={(e) => daw.rename(e.target.value)} aria-label="Song name" />
          <SongMenu s={s} onImport={props.onImport} />
        </div>
        <Transport s={s} />
        <Display s={s} />
        <div className="flex items-center gap-0.5">
          <ToolButton icon={Timer} label="Metronome click" text="Click" on={p.click} onClick={() => daw.update({ click: !p.click })} />
          <button className={`tool ${p.countIn ? 'tool-on' : ''}`} onClick={() => daw.update({ countIn: !p.countIn })} aria-pressed={p.countIn} title="One bar of clicks before recording starts">
            Count-in
          </button>
          <ToolButton icon={Headphones} label="Monitor: hear the microphone through the armed track's effects. Use headphones to avoid feedback." text="Monitor" on={s.monitor} onClick={() => (s.micReady ? daw.setMonitor(!s.monitor) : void daw.enableMic().then((ok) => ok && daw.setMonitor(true)))} />
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden w-32 space-y-1.5 text-muted min-[1360px]:block">
            <div className="flex items-center gap-1.5" title="Microphone level">
              <Mic size={11} />
              <Meter level={() => daw.inputLevel()} active={s.micReady} horizontal className="h-1.5 flex-1" />
            </div>
            <div className="flex items-center gap-1.5" title="Output level">
              <Volume2 size={11} />
              <Meter level={() => daw.level()} active={s.playing} horizontal className="h-1.5 flex-1" />
            </div>
          </div>
          {!empty && <ExportMenu s={s} />}
          <ToolButton icon={CircleHelp} label="Help and shortcuts" onClick={props.onHelp} />
        </div>
      </div>

      {!empty && <EditBar {...props} />}

      {s.busy && <p className="border-b border-black/60 bg-sky px-4 py-1.5 text-sm font-medium text-ink">{s.busy}</p>}
      {s.error && (
        <div className="flex items-center gap-3 border-b border-black/60 bg-coral px-4 py-1.5 text-sm font-medium text-ink" role="alert">
          {s.error}
          <button className="ml-auto rounded p-0.5 hover:bg-ink/15" onClick={() => daw.dismissError()} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

const bigButton = 'grid h-10 w-11 place-items-center rounded-md outline-none transition-colors focus-visible:ring-2 focus-visible:ring-cream'

function Transport({ s }: { s: DawState }) {
  const rec = !!s.recording
  const playing = s.playing && !rec
  const { loop } = s.project
  return (
    <div className="flex items-center gap-1">
      <ToolButton icon={SkipBack} label="Go to the start (Home)" onClick={() => daw.seek(0)} />
      <button className={`${bigButton} ${playing ? 'bg-amber text-ink' : 'bg-panel-2 hover:bg-line'}`} onClick={() => (playing ? daw.pause() : rec ? daw.stopRecording() : daw.play())} title={playing ? 'Pause' : 'Play (Space)'} aria-label={playing ? 'Pause' : 'Play'}>
        {playing ? <Pause size={18} fill="currentColor" strokeWidth={0} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}
      </button>
      <button className={`${bigButton} bg-panel-2 hover:bg-line`} onClick={() => daw.stop()} title="Stop and go back to where you pressed play" aria-label="Stop">
        <Square size={14} fill="currentColor" strokeWidth={0} />
      </button>
      <button className={`${bigButton} ${rec ? 'bg-coral text-ink' : 'bg-panel-2 text-coral hover:bg-line'}`} onClick={() => void daw.record()} title={rec ? 'Stop recording (R)' : 'Record (R)'} aria-label={rec ? 'Stop recording' : 'Record'}>
        <span className={`h-3.5 w-3.5 bg-current ${rec ? 'animate-pulse rounded-sm motion-reduce:animate-none' : 'rounded-full'}`} />
      </button>
      <ToolButton icon={Repeat} label="Loop (drag along the ruler to set the range)" on={loop.on} onClick={() => daw.update({ loop: { ...loop, on: !loop.on } })} />
    </div>
  )
}

/** The position display: bars and beats large, clock time beside it, then tempo and time signature. */
function Display({ s }: { s: DawState }) {
  const p = s.project
  const time = useRef<HTMLSpanElement>(null)
  const bars = useRef<HTMLSpanElement>(null)
  const show = (t: number) => {
    if (time.current) time.current.textContent = formatTime(Math.max(0, t))
    if (bars.current) bars.current.textContent = formatBars(Math.max(0, t), p)
  }
  useFrame(() => show(daw.position()), s.playing)
  useEffect(() => {
    if (!s.playing) show(s.cursor)
  })
  const part = 'flex flex-col justify-center px-3'
  const unit = 'text-[10px] leading-none text-muted'
  return (
    <div className="flex h-12 divide-x divide-panel-2 rounded-md bg-ink">
      <div className={`${part} w-28`}>
        <span ref={bars} className={`font-mono text-xl leading-6 font-semibold whitespace-nowrap ${s.recording ? 'text-coral' : 'text-amber'}`} />
        <span className={unit}>Bar and beat</span>
      </div>
      <div className={`${part} w-26`}>
        <span ref={time} className="font-mono text-sm leading-6 whitespace-nowrap" />
        <span className={unit}>Time</span>
      </div>
      <label className={part} title="Tempo in beats per minute">
        <input type="number" className="w-10 [appearance:textfield] bg-transparent font-mono text-sm leading-6 outline-none focus:text-amber [&::-webkit-inner-spin-button]:appearance-none" min={30} max={300} value={p.bpm} onChange={(e) => daw.update({ bpm: Number(e.target.value) || 100 })} onBlur={() => daw.update({}, true)} aria-label="Tempo" />
        <span className={unit}>BPM</span>
      </label>
      <label className={part}>
        <select className="-ml-1 cursor-pointer bg-ink font-mono text-sm leading-6 outline-none focus:text-amber" value={p.meter} onChange={(e) => daw.update({ meter: e.target.value as MeterId }, true)} aria-label="Time signature">
          {(Object.keys(METERS) as MeterId[]).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <span className={unit}>Meter</span>
      </label>
    </div>
  )
}

function EditBar({ s, pps, setPps, viewWidth, onAddTrack }: Props) {
  const p = s.project
  const sel = s.selection
  const range = sel.end - sel.start > 0.001
  // the tools work on the selected range, or on the selected clip
  const any = range || !!s.selectedClip
  const ratio = MAX_PPS / MIN_PPS
  return (
    <div className="flex items-center gap-x-0.5 overflow-x-auto border-b border-black/60 px-3 py-1">
      <button className="tool bg-panel-2 px-3 hover:bg-line" onClick={onAddTrack}>
        <Plus size={15} /> Add track
      </button>
      <Gap />
      <ToolButton icon={Undo2} label="Undo (Ctrl+Z)" disabled={!s.canUndo} onClick={() => daw.undo()} />
      <ToolButton icon={Redo2} label="Redo (Ctrl+Shift+Z)" disabled={!s.canRedo} onClick={() => daw.redo()} />
      <Gap />
      <ToolButton icon={Scissors} label="Cut (Ctrl+X)" disabled={!any} onClick={() => daw.cut()} />
      <ToolButton icon={Copy} label="Copy (Ctrl+C)" disabled={!any} onClick={() => daw.copy()} />
      <ToolButton icon={ClipboardPaste} label="Paste at the cursor (Ctrl+V)" disabled={!s.hasClipboard} onClick={() => daw.paste()} />
      <ToolButton icon={CopyPlus} label="Duplicate right after itself (Ctrl+D)" disabled={!any} onClick={() => daw.duplicateSelection()} />
      <ToolButton icon={SquareSplitHorizontal} label="Split at the cursor (Ctrl+I)" onClick={() => daw.splitAtCursor()} />
      <ToolButton icon={Eraser} label="Silence, keeping the timing (Ctrl+L)" disabled={!any} onClick={() => daw.silence()} />
      <ToolButton icon={Trash2} label="Delete and close the gap (Delete)" disabled={!any} onClick={() => daw.deleteSelection(true)} />
      <ToolButton icon={TextSelect} label="Select everything (Ctrl+A)" onClick={() => daw.selectAll()} />
      <Gap />
      <label className="tool cursor-pointer" title="Snap to the grid. Hold Alt while dragging to move freely.">
        <Magnet size={15} className={p.snap === 'off' ? 'opacity-40' : ''} />
        <select className="h-8 cursor-pointer bg-transparent outline-none [&>option]:bg-panel-2" value={p.snap} onChange={(e) => daw.update({ snap: e.target.value as SnapUnit })} aria-label="Snap to">
          {SNAPS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </label>
      {range && (
        <span className="ml-3 hidden text-xs whitespace-nowrap text-cream/85 tabular-nums lg:inline">
          {formatTime(sel.start)} to {formatTime(sel.end)}
          <span className="ml-2 text-muted">
            {(sel.end - sel.start).toFixed(2)} s on {sel.tracks.length} track{sel.tracks.length === 1 ? '' : 's'}
          </span>
        </span>
      )}
      <div className="ml-auto flex items-center gap-1 pl-4">
        <Slim label="Zoom (Ctrl + wheel over the timeline)" className="w-28" min={0} max={1} step={0.01} value={Math.log(pps / MIN_PPS) / Math.log(ratio)} onChange={(v) => setPps(MIN_PPS * ratio ** v)} />
        <ToolButton icon={Maximize2} label="Fit the whole song in the window" onClick={() => setPps(Math.max(MIN_PPS, Math.min(MAX_PPS, (viewWidth - HEADER - 20) / Math.max(4, projectEnd(p) * 1.03))))} />
      </div>
    </div>
  )
}

const Gap = () => <span className="mx-1.5 h-4 w-px shrink-0 bg-line" />

function SongMenu({ s, onImport }: { s: DawState; onImport: () => void }) {
  return (
    <Popover button={<ChevronDown size={16} />} label="Songs" className="tool w-8 px-0" width={300}>
      {(close) => (
        <>
          <MenuItem icon={FilePlus2} label="New song" onClick={() => (daw.newProject(), close())} />
          <MenuItem icon={Upload} label="Import audio" hint="WAV, MP3, OGG, M4A or FLAC" onClick={() => (onImport(), close())} />
          {s.projects.length > 0 && <p className="mt-1 border-t border-line px-2.5 pt-2.5 pb-1 text-xs text-muted">Your songs, saved in this browser</p>}
          {s.projects.map((m) => (
            <div key={m.id} className={`flex items-center rounded-md hover:bg-line ${m.id === s.project.id ? 'bg-line/60' : ''}`}>
              <button className="min-w-0 flex-1 px-2.5 py-1.5 text-left" onClick={() => (void daw.openProject(m.id), close())}>
                <span className="block truncate text-sm">{m.name}</span>
                <span className="block text-xs text-muted">
                  {m.tracks} track{m.tracks === 1 ? '' : 's'}, {new Date(m.updated).toLocaleDateString()}
                </span>
              </button>
              <button
                className="m-1 rounded p-1.5 text-muted hover:text-coral"
                aria-label={`Delete ${m.name}`}
                onClick={() => {
                  if (confirm(`Delete "${m.name}" and its recordings? This can't be undone.`)) void daw.removeProject(m.id)
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </>
      )}
    </Popover>
  )
}

function ExportMenu({ s }: { s: DawState }) {
  const seconds = s.selection.end - s.selection.start
  const range = seconds > 0.001
  return (
    <Popover
      label="Export"
      className="inline-flex h-9 items-center gap-2 rounded-md bg-cream px-3.5 text-sm font-semibold text-ink outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-amber"
      button={
        <>
          <Download size={15} /> Export
        </>
      }
      width={290}
    >
      {(close) => (
        <>
          <MenuItem icon={Download} label="Whole song" hint="One stereo WAV file" onClick={() => (void daw.exportWav('all'), close())} />
          <MenuItem icon={TextSelect} label="Selection" hint={range ? `${seconds.toFixed(1)} seconds` : 'Select a range on the timeline first'} disabled={!range} onClick={() => (void daw.exportWav('selection'), close())} />
          <MenuItem icon={Layers} label="Each track" hint="A separate WAV per track, for mixing elsewhere" onClick={() => (void daw.exportStems(), close())} />
          <MenuItem icon={Plus} label="Bounce to a new track" hint="Mixes the selection or song into an audio track here" onClick={() => (void daw.bounce(), close())} />
        </>
      )}
    </Popover>
  )
}
