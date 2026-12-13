// The editor for recorded or imported audio: the clip's gain and fades, and Audacity-style
// processes (amplify, normalize, fades, reverse, invert, silence) on the selected range.

import { useState } from 'react'
import { Copy, Scissors, SquareDashedMousePointer, Trash2 } from 'lucide-react'
import { daw } from '../../../audio/daw/engine'
import { dbToGain, gainToDb, PROCESSES, type Process } from '../../../audio/daw/dsp'
import { clipEnd, formatTime, type AudioClip, type DawTrack, type Project, type Selection } from '../../../audio/daw/project'

export default function AudioEditor({ track, clip, p, selection }: { track: DawTrack; clip: AudioClip; p: Project; selection: Selection }) {
  const [amplify, setAmplify] = useState(3)
  const [target, setTarget] = useState(-1)
  const info = daw.sourceInfo(clip.source)
  const hasRange = selection.end - selection.start > 0.001 && selection.tracks.includes(track.id)
  const set = (patch: Partial<AudioClip>, history = false) => daw.setClip(track.id, { ...clip, ...patch }, history)
  const run = (kind: Process) => daw.process(kind, kind === 'amplify' ? amplify : kind === 'normalize' ? target : 0)
  const maxFade = clip.duration / 2

  return (
    <div className="grid gap-3 text-xs lg:grid-cols-[1fr_1.3fr]">
      <div className="space-y-2.5 rounded-xl border border-line bg-panel-2 p-3">
        <label className="block">
          <span className="text-muted">Clip name</span>
          <input className="select mt-0.5" value={clip.name} onChange={(e) => set({ name: e.target.value })} onBlur={() => set({}, true)} />
        </label>
        <p className="text-muted">
          {formatTime(clip.start)} – {formatTime(clipEnd(clip, p))} · {clip.duration.toFixed(2)} s{info && ` · ${(info.sampleRate / 1000).toFixed(1)} kHz`}
        </p>
        <Slider label="Clip gain" value={gainToDb(clip.gain)} min={-24} max={12} step={0.5} unit="dB" onChange={(v) => set({ gain: dbToGain(v) })} onDone={() => set({}, true)} />
        <Slider label="Fade in" value={clip.fadeIn} min={0} max={maxFade} step={0.01} unit="s" onChange={(v) => set({ fadeIn: v })} onDone={() => set({}, true)} />
        <Slider label="Fade out" value={clip.fadeOut} min={0} max={maxFade} step={0.01} unit="s" onChange={(v) => set({ fadeOut: v })} onDone={() => set({}, true)} />
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button className="chip inline-flex items-center gap-1" onClick={() => daw.select({ start: clip.start, end: clipEnd(clip, p), tracks: [track.id] })}>
            <SquareDashedMousePointer size={12} /> Select clip
          </button>
          <button className="chip inline-flex items-center gap-1" onClick={() => daw.splitAtCursor()}>
            <Scissors size={12} /> Split at cursor
          </button>
          <button className="chip inline-flex items-center gap-1" onClick={() => daw.duplicateClip(track.id, clip.id)}>
            <Copy size={12} /> Duplicate
          </button>
          <button className="chip inline-flex items-center gap-1 text-coral" onClick={() => daw.deleteClip(track.id, clip.id)}>
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </div>
      <div className="space-y-2 rounded-xl border border-line bg-panel-2 p-3">
        <p className="font-semibold text-amber">Effects on the selection</p>
        <p className="text-muted">
          {hasRange ? `Applies to ${formatTime(selection.start)} – ${formatTime(selection.end)} on the selected tracks.` : 'Nothing selected: applies to this whole clip. Drag across the waveform to choose a range.'}
        </p>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {PROCESSES.map((pr) => (
            <div key={pr.id} className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2 py-1.5" title={pr.about}>
              <button
                className="btn-ghost px-2 py-1 text-xs"
                onClick={() => {
                  if (!hasRange) daw.select({ start: clip.start, end: clipEnd(clip, p), tracks: [track.id] })
                  run(pr.id)
                }}
              >
                {pr.name}
              </button>
              {pr.id === 'amplify' && <NumberIn value={amplify} onChange={setAmplify} min={-30} max={30} unit="dB" />}
              {pr.id === 'normalize' && <NumberIn value={target} onChange={setTarget} min={-30} max={0} unit="dB peak" />}
            </div>
          ))}
        </div>
        <p className="text-muted">Every edit can be undone (Ctrl+Z). The original recording is kept until you close the project.</p>
      </div>
    </div>
  )
}

function Slider({ label, value, min, max, step, unit, onChange, onDone }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void; onDone: () => void }) {
  return (
    <label className="block">
      <span className="flex justify-between text-muted">
        {label}
        <span className="font-mono text-cream">
          {value.toFixed(unit === 'dB' ? 1 : 2)} {unit}
        </span>
      </span>
      <input type="range" className="w-full accent-amber" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} onPointerUp={onDone} onKeyUp={onDone} />
    </label>
  )
}

function NumberIn({ value, onChange, min, max, unit }: { value: number; onChange: (v: number) => void; min: number; max: number; unit: string }) {
  return (
    <span className="flex items-center gap-1 text-muted">
      <input type="number" className="w-14 rounded-md border border-line bg-ink px-1 py-0.5 text-cream" value={value} min={min} max={max} step={0.5} onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value))))} />
      {unit}
    </span>
  )
}
