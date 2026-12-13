// One clip on the timeline: drag the body to move it (also onto another track), drag an edge to
// trim it, drag the small corner handles to fade audio in or out. Audio clips draw their waveform
// (only the part on screen, so even 30-minute takes stay fast); note clips draw their notes.

import { useEffect, useRef, useState } from 'react'
import { daw } from '../../audio/daw/engine'
import { rangePeak } from '../../audio/daw/dsp'
import { beatSeconds, clipDuration, clipEnd, snapTime, trimEnd, trimStart, type Clip, type DawTrack, type Project } from '../../audio/daw/project'
import { dragPointer } from './hooks'

export interface View {
  left: number
  width: number
}

type Mode = 'move' | 'start' | 'end' | 'fadeIn' | 'fadeOut'

export default function ClipView({ track, clip, p, pps, view, selected, sources, trackAtY, onHover }: { track: DawTrack; clip: Clip; p: Project; pps: number; view: View; selected: boolean; sources: number; trackAtY: (y: number) => string | null; onHover: (trackId: string | null) => void }) {
  const [preview, setPreview] = useState<Clip | null>(null)
  const c = preview ?? clip
  const left = c.start * pps
  const width = Math.max(4, clipDuration(c, p) * pps)
  const header = track.height >= 60 ? 15 : 0

  const begin = (e: React.PointerEvent, mode: Mode) => {
    if (e.button !== 0) return
    e.stopPropagation()
    e.preventDefault()
    daw.selectClip(track.id, clip.id)
    const src = clip.type === 'audio' ? daw.sourceInfo(clip.source)?.seconds : undefined
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    let target = track.id
    let moved = false
    let next: Clip = clip
    dragPointer(
      e,
      (dx, dy, ev) => {
        if (!moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return
        moved = true
        const dt = dx / pps
        const snap = (t: number) => (ev.altKey ? t : snapTime(t, p))
        if (mode === 'move') {
          next = { ...clip, start: Math.max(0, snap(clip.start + dt)) }
          target = trackAtY(ev.clientY) ?? track.id
          onHover(target !== track.id ? target : null)
        } else if (mode === 'start') next = trimStart(clip, snap(clip.start + dt), p)
        else if (mode === 'end') next = trimEnd(clip, snap(clipEnd(clip, p) + dt), p, src)
        else if (clip.type === 'audio' && mode === 'fadeIn') next = { ...clip, fadeIn: Math.max(0, Math.min(clip.duration - clip.fadeOut, clip.fadeIn + dt)) }
        else if (clip.type === 'audio' && mode === 'fadeOut') next = { ...clip, fadeOut: Math.max(0, Math.min(clip.duration - clip.fadeIn, clip.fadeOut - dt)) }
        setPreview(next)
      },
      (_dx, _dy, ev) => {
        onHover(null)
        setPreview(null)
        if (!moved) {
          // a click on the clip body puts the cursor where you clicked
          if (mode === 'move') daw.seek(ev.altKey ? clip.start + (ev.clientX - rect.left) / pps : snapTime(clip.start + (ev.clientX - rect.left) / pps, p))
          return
        }
        if (mode === 'move') daw.moveClipToTrack(track.id, clip.id, target, next.start)
        else daw.setClip(track.id, next)
      },
    )
  }

  const visible = left + width >= view.left - 50 && left <= view.left + view.width + 50
  return (
    <div
      className={`group absolute top-0.5 bottom-0.5 overflow-hidden rounded-md border ${selected ? 'border-amber ring-1 ring-amber' : 'border-white/15'} ${preview ? 'opacity-80' : ''}`}
      style={{ left, width, background: `${track.color}26` }}
      onPointerDown={(e) => begin(e, 'move')}
      onDoubleClick={(e) => {
        e.stopPropagation()
        daw.select({ start: clip.start, end: clipEnd(clip, p), tracks: [track.id] })
      }}
      title={`${clip.name} · drag to move (Alt: no snapping), drag the edges to trim, double-click to select`}
    >
      {header > 0 && (
        <div className="pointer-events-none truncate px-1.5 text-[10px] leading-[15px] font-medium" style={{ background: `${track.color}55`, height: header }}>
          {clip.name}
          {clip.type === 'audio' && clip.gain !== 1 && <span className="text-muted"> · {(20 * Math.log10(clip.gain)).toFixed(1)} dB</span>}
        </div>
      )}
      {visible && clip.type === 'audio' && <WaveCanvas clip={c as Extract<Clip, { type: 'audio' }>} color={track.color} left={left} width={width} pps={pps} view={view} height={track.height - 4 - header} top={header} sources={sources} />}
      {visible && c.type === 'notes' && <NotesPreview clip={c} p={p} pps={pps} color={track.color} height={track.height - 4 - header} top={header} drums={track.kind === 'drums'} />}
      {c.type === 'audio' && (
        <>
          <FadeShape side="in" seconds={c.fadeIn} pps={pps} top={header} />
          <FadeShape side="out" seconds={c.fadeOut} pps={pps} top={header} />
          <div className="absolute z-10 hidden h-2.5 w-2.5 cursor-ew-resize rounded-sm bg-cream group-hover:block" style={{ left: Math.min(width - 10, c.fadeIn * pps), top: header }} onPointerDown={(e) => begin(e, 'fadeIn')} title="Fade in" />
          <div className="absolute z-10 hidden h-2.5 w-2.5 cursor-ew-resize rounded-sm bg-cream group-hover:block" style={{ right: Math.min(width - 10, c.fadeOut * pps), top: header }} onPointerDown={(e) => begin(e, 'fadeOut')} title="Fade out" />
        </>
      )}
      <div className="absolute inset-y-0 left-0 w-1.5 cursor-w-resize hover:bg-amber/50" onPointerDown={(e) => begin(e, 'start')} title="Trim the start" />
      <div className="absolute inset-y-0 right-0 w-1.5 cursor-e-resize hover:bg-amber/50" onPointerDown={(e) => begin(e, 'end')} title="Trim the end" />
    </div>
  )
}

function FadeShape({ side, seconds, pps, top }: { side: 'in' | 'out'; seconds: number; pps: number; top: number }) {
  if (seconds <= 0) return null
  const w = seconds * pps
  return (
    <svg className="pointer-events-none absolute bottom-0" style={{ [side === 'in' ? 'left' : 'right']: 0, top, width: w }} viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d={side === 'in' ? 'M0 0 L100 0 L0 100 Z' : 'M0 0 L100 0 L100 100 Z'} fill="rgba(0,0,0,.35)" />
      <line x1={side === 'in' ? 0 : 0} y1={side === 'in' ? 100 : 0} x2={100} y2={side === 'in' ? 0 : 100} stroke="rgba(239,230,214,.6)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Draws the visible part of an audio clip's waveform. */
function WaveCanvas({ clip, color, left, width, pps, view, height, top, sources }: { clip: Extract<Clip, { type: 'audio' }>; color: string; left: number; width: number; pps: number; view: View; height: number; top: number; sources: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  // the canvas covers only the visible part of the clip (canvases can't be 100 000 px wide)
  const from = Math.max(0, Math.floor(view.left - left - 20))
  const to = Math.min(width, Math.ceil(view.left + view.width - left + 20))
  const w = Math.max(1, to - from)
  const h = Math.max(8, height)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const dpr = window.devicePixelRatio || 1
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
    const g = cv.getContext('2d')
    if (!g) return
    g.scale(dpr, dpr)
    g.clearRect(0, 0, w, h)
    const peaks = daw.peaks(clip.source)
    const info = daw.sourceInfo(clip.source)
    const mid = h / 2
    g.fillStyle = 'rgba(255,255,255,.08)'
    g.fillRect(0, mid, w, 1)
    if (!peaks || !info) return
    const sr = info.sampleRate
    const perPx = sr / pps
    g.fillStyle = color
    for (let x = 0; x < w; x++) {
      const local = (from + x) / pps
      if (local < 0 || local > clip.duration) continue
      const f = (clip.offset + local) * sr
      const [lo, hi] = rangePeak(peaks, f, f + perPx)
      const fi = clip.fadeIn > 0 ? Math.min(1, local / clip.fadeIn) : 1
      const fo = clip.fadeOut > 0 ? Math.min(1, (clip.duration - local) / clip.fadeOut) : 1
      const gain = clip.gain * Math.min(fi, fo)
      const y1 = mid - Math.min(1, hi * gain) * mid
      const y2 = mid - Math.max(-1, lo * gain) * mid
      g.fillRect(x, y1, 1, Math.max(1, y2 - y1))
    }
  }, [clip, color, from, w, h, pps, sources])

  return <canvas ref={ref} className="pointer-events-none absolute" style={{ left: from, top, width: w, height: h }} />
}

function NotesPreview({ clip, p, pps, color, height, top, drums }: { clip: Extract<Clip, { type: 'notes' }>; p: Project; pps: number; color: string; height: number; top: number; drums: boolean }) {
  if (!clip.notes.length) return <div className="pointer-events-none absolute inset-x-0 px-1.5 text-[10px] text-muted" style={{ top: top + 2 }}>Empty part: open the editor below</div>
  const pitches = clip.notes.map((n) => n.pitch)
  const lo = Math.min(...pitches) - 1
  const hi = Math.max(...pitches) + 1
  const rows = hi - lo + 1
  const rh = Math.max(1.5, Math.min(6, (height - 4) / rows))
  const spb = beatSeconds(p) * pps
  return (
    <svg className="pointer-events-none absolute left-0" style={{ top: top + 2, height: height - 4, width: '100%' }}>
      {clip.notes.map((n) => (
        <rect key={n.id} x={n.beat * spb} y={(hi - n.pitch) * ((height - 4 - rh) / Math.max(1, rows - 1))} width={Math.max(2, drums ? 3 : n.len * spb - 1)} height={rh} rx={1} fill={color} opacity={0.45 + n.vel * 0.55} />
      ))}
    </svg>
  )
}
