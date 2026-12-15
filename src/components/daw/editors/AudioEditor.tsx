// The editor for recorded or imported audio: the whole clip's waveform (drag to select a part,
// click to move the cursor), its gain and fades, and processes such as amplify, normalize, fade,
// reverse and silence, applied to the selected part or the whole clip.

import { useRef, useState } from 'react'
import { daw, type DawState } from '../../../audio/daw/engine'
import { dbToGain, gainToDb, PROCESSES, type Process } from '../../../audio/daw/dsp'
import { clipEnd, formatTime, type AudioClip, type DawTrack } from '../../../audio/daw/project'
import { WaveCanvas } from '../ClipView'
import { Slim } from '../controls'
import { dragPointer, useHeight, useWidth } from '../hooks'
import EditorShell, { ClipPlayhead, Field } from './EditorShell'

export default function AudioEditor({ track, clip, s }: { track: DawTrack; clip: AudioClip; s: DawState }) {
  const p = s.project
  const { selection } = s
  const end = clipEnd(clip, p)
  const [amplify, setAmplify] = useState(3)
  const [target, setTarget] = useState(-1)
  // the part of this clip that is selected, if any
  const from = Math.max(selection.start, clip.start)
  const to = Math.min(selection.end, end)
  const part = selection.tracks.includes(track.id) && to - from > 0.001
  const set = (patch: Partial<AudioClip>, history = false) => daw.setClip(track.id, { ...clip, ...patch }, history)
  const done = () => set({}, true)
  const run = (kind: Process) => {
    if (!part) daw.select({ start: clip.start, end, tracks: [track.id] })
    daw.process(kind, kind === 'amplify' ? amplify : kind === 'normalize' ? target : 0)
  }
  const maxFade = clip.duration / 2
  const gain = gainToDb(clip.gain)

  return (
    <EditorShell
      side={
        <>
          <Field label="Clip name">
            <input className="field w-full py-2 text-sm font-semibold" value={clip.name} onChange={(e) => set({ name: e.target.value })} onBlur={done} aria-label="Clip name" />
          </Field>
          <Field label={<Reading label="Gain" value={`${gain > 0.05 ? '+' : ''}${gain.toFixed(1)} dB`} />}>
            <Slim className="w-full" label="Clip gain" color={track.color} value={gain} min={-24} max={12} step={0.5} reset={0} onChange={(v) => set({ gain: dbToGain(v) })} onDone={done} />
          </Field>
          <Field label={<Reading label="Fade in" value={`${clip.fadeIn.toFixed(2)} s`} />}>
            <Slim className="w-full" label="Fade in" color={track.color} value={clip.fadeIn} min={0} max={maxFade} step={0.01} reset={0} onChange={(fadeIn) => set({ fadeIn })} onDone={done} />
          </Field>
          <Field label={<Reading label="Fade out" value={`${clip.fadeOut.toFixed(2)} s`} />}>
            <Slim className="w-full" label="Fade out" color={track.color} value={clip.fadeOut} min={0} max={maxFade} step={0.01} reset={0} onChange={(fadeOut) => set({ fadeOut })} onDone={done} />
          </Field>
        </>
      }
    >
      <Waveform track={track} clip={clip} s={s} range={part ? [from, to] : null} />
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-t border-black/60 px-3 py-2 text-xs">
        <span className="mr-2 text-muted tabular-nums">{part ? `Apply to ${formatTime(from)} to ${formatTime(to)}` : 'Apply to the whole clip'}</span>
        {PROCESSES.map((pr) => (
          <span key={pr.id} className="flex">
            <button className={`opt ${pr.id === 'amplify' || pr.id === 'normalize' ? 'rounded-r-none' : ''}`} title={pr.about} onClick={() => run(pr.id)}>
              {pr.name}
            </button>
            {pr.id === 'amplify' && <Decibels label="Amplify by" value={amplify} min={-30} max={30} onChange={setAmplify} />}
            {pr.id === 'normalize' && <Decibels label="Normalize to" value={target} min={-30} max={0} onChange={setTarget} />}
          </span>
        ))}
      </div>
    </EditorShell>
  )
}

const Reading = ({ label, value }: { label: string; value: string }) => (
  <>
    {label}
    <span className="text-cream tabular-nums">{value}</span>
  </>
)

function Decibels({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center gap-1 rounded-r-md bg-ink pr-2 text-muted">
      <input type="number" className="w-11 bg-transparent py-1 pl-2 text-cream outline-none focus:text-amber" aria-label={`${label}, in decibels`} value={value} min={min} max={max} step={0.5} onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value))))} />
      dB
    </label>
  )
}

function Waveform({ track, clip, s, range }: { track: DawTrack; clip: AudioClip; s: DawState; range: [number, number] | null }) {
  const box = useRef<HTMLDivElement>(null)
  const width = useWidth(box)
  const height = useHeight(box)
  const pps = width / Math.max(0.01, clip.duration)
  const x = (t: number) => (t - clip.start) * pps

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    const left = e.currentTarget.getBoundingClientRect().left
    const at = (clientX: number) => clip.start + Math.max(0, Math.min(clip.duration, (clientX - left) / pps))
    const t0 = at(e.clientX)
    let moved = false
    dragPointer(
      e,
      (dx, _dy, ev) => {
        if (!moved && Math.abs(dx) < 3) return
        moved = true
        daw.select({ start: t0, end: at(ev.clientX), tracks: [track.id] })
      },
      () => !moved && daw.seek(t0),
    )
  }

  return (
    <div ref={box} className="relative min-h-0 flex-1 cursor-text overflow-hidden bg-ink select-none" onPointerDown={onDown} title="Drag to select, click to move the cursor">
      <WaveCanvas clip={clip} color={track.color} left={0} width={width} pps={pps} view={{ left: 0, width }} height={height} top={0} sources={s.sources} />
      {range && <div className="pointer-events-none absolute inset-y-0 border-x border-cream bg-cream/20" style={{ left: x(range[0]), width: (range[1] - range[0]) * pps }} />}
      {!s.playing && s.cursor >= clip.start && s.cursor <= clip.start + clip.duration && <div className="pointer-events-none absolute inset-y-0 w-px bg-cream" style={{ left: x(s.cursor) }} />}
      <ClipPlayhead clip={clip} p={s.project} pxPerSecond={pps} />
    </div>
  )
}
