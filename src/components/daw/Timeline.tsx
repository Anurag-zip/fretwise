// The multitrack timeline: a ruler (click to move the cursor, drag to set the loop), the track
// headers, and a lane per track holding its clips. Drag across empty lane space to select a time
// range on one or more tracks (Audacity-style); Ctrl + wheel zooms around the mouse.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { daw, type DawState } from '../../audio/daw/engine'
import { barSeconds, beatSeconds, beatsPerBar, MAX_SECONDS, projectEnd, snapTime } from '../../audio/daw/project'
import ClipView, { type View } from './ClipView'
import TrackHeader from './TrackHeader'
import { dragPointer, useFrame } from './hooks'

const RULER = 30
const HEADER = 212

export const MIN_PPS = 0.5
export const MAX_PPS = 800

export default function Timeline({ s, pps, setPps }: { s: DawState; pps: number; setPps: (n: number) => void }) {
  const p = s.project
  const scroller = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const lanes = useRef<HTMLDivElement>(null)
  const playhead = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>({ left: 0, width: 1000 })
  const [hover, setHover] = useState<string | null>(null)
  const zoomAnchor = useRef<{ t: number; x: number } | null>(null)
  const seconds = Math.min(MAX_SECONDS, Math.max(projectEnd(p) + 30, (view.width / pps) * 1.2, 60))
  const width = seconds * pps

  // keep `view` (visible pixels) in step with scrolling and resizing
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const update = () => setView({ left: el.scrollLeft, width: el.clientWidth })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [])

  // zooming keeps the time under the mouse in place
  useLayoutEffect(() => {
    const a = zoomAnchor.current
    const el = scroller.current
    if (a && el) el.scrollLeft = a.t * pps - a.x
    zoomAnchor.current = null
  }, [pps])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const x = e.clientX - el.getBoundingClientRect().left
      zoomAnchor.current = { t: (el.scrollLeft + x) / pps, x }
      setPps(Math.max(MIN_PPS, Math.min(MAX_PPS, pps * (e.deltaY < 0 ? 1.25 : 0.8))))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [pps, setPps])

  // the playhead follows playback, and the view scrolls along with it
  useFrame(() => {
    const el = playhead.current
    const sc = scroller.current
    if (!el || !sc) return
    const x = daw.position() * pps
    el.style.transform = `translateX(${x}px)`
    if (s.playing && (x > sc.scrollLeft + sc.clientWidth - 30 || x < sc.scrollLeft)) sc.scrollLeft = Math.max(0, x - 60)
  })

  const timeAt = (clientX: number) => {
    const r = inner.current?.getBoundingClientRect()
    return r ? Math.max(0, Math.min(MAX_SECONDS, (clientX - r.left) / pps)) : 0
  }

  const trackAtY = useCallback((y: number): string | null => {
    const el = lanes.current
    if (!el) return null
    const rows = [...el.querySelectorAll<HTMLElement>('[data-track]')]
    const hit = rows.find((r) => {
      const b = r.getBoundingClientRect()
      return y >= b.top && y < b.bottom
    })
    return hit?.dataset.track ?? null
  }, [])

  /** Drag on empty lane space: select a time range across the tracks you drag over. */
  const onLaneDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const snap = (t: number, alt: boolean) => (alt ? t : snapTime(t, p))
    const t0 = snap(timeAt(e.clientX), e.altKey)
    const first = trackAtY(e.clientY)
    if (!first) return
    const ids = p.tracks.map((t) => t.id)
    const extend = e.shiftKey && s.selection.end > s.selection.start
    daw.focus(first)
    daw.selectClip(first, null)
    if (extend) {
      const sel = s.selection
      const t = snap(timeAt(e.clientX), e.altKey)
      daw.select({ ...sel, start: Math.min(sel.start, t), end: Math.max(sel.end, t) })
      return
    }
    let moved = false
    dragPointer(
      e,
      (dx, _dy, ev) => {
        if (!moved && Math.abs(dx) < 3) return
        moved = true
        const t1 = snap(timeAt(ev.clientX), ev.altKey)
        const last = trackAtY(ev.clientY) ?? first
        const [a, b] = [ids.indexOf(first), ids.indexOf(last)].sort((x, y) => x - y)
        daw.select({ start: Math.min(t0, t1), end: Math.max(t0, t1), tracks: ids.slice(a, b + 1) })
      },
      () => {
        if (!moved) {
          daw.seek(t0)
          daw.select({ start: t0, end: t0, tracks: [first] })
        }
      },
    )
  }

  /** Click the ruler to move the cursor; drag along it to set (and switch on) the loop region. */
  const onRulerDown = (e: React.PointerEvent) => {
    const t0 = snapTime(timeAt(e.clientX), p)
    let moved = false
    dragPointer(
      e,
      (dx, _dy, ev) => {
        if (!moved && Math.abs(dx) < 4) return
        moved = true
        const t1 = snapTime(timeAt(ev.clientX), p)
        daw.update({ loop: { on: true, start: Math.min(t0, t1), end: Math.max(t0, t1) } })
      },
      () => {
        if (!moved) daw.seek(t0)
      },
    )
  }

  const sel = s.selection
  const hasSel = sel.end - sel.start > 0.0005
  const totalH = p.tracks.reduce((a, t) => a + t.height, 0)

  return (
    <div className="flex overflow-hidden rounded-2xl border border-line bg-ink">
      {/* track headers */}
      <div className="shrink-0 border-r border-line" style={{ width: HEADER }}>
        <div className="flex items-center border-b border-line bg-panel px-2 text-[10px] tracking-wider text-muted uppercase" style={{ height: RULER }}>
          {p.tracks.length} track{p.tracks.length === 1 ? '' : 's'}
        </div>
        {p.tracks.map((t, i) => (
          <TrackHeader key={t.id} track={t} focused={s.focusTrack === t.id} playing={s.playing} index={i} count={p.tracks.length} />
        ))}
      </div>

      {/* ruler + lanes */}
      <div ref={scroller} className="relative flex-1 overflow-x-auto overflow-y-hidden">
        <div ref={inner} className="relative" style={{ width }}>
          <Ruler p={p} pps={pps} view={view} onPointerDown={onRulerDown} />
          <div ref={lanes} className="relative" onPointerDown={onLaneDown} style={{ minHeight: totalH }}>
            {p.tracks.map((t) => (
              <div key={t.id} data-track={t.id} className={`relative border-b border-line ${hover === t.id ? 'bg-amber/10' : s.focusTrack === t.id ? 'bg-white/[.025]' : ''}`} style={{ height: t.height }}>
                <Grid p={p} pps={pps} view={view} />
                {hasSel && sel.tracks.includes(t.id) && <div className="pointer-events-none absolute inset-y-0 border-x border-cream/40 bg-cream/15" style={{ left: sel.start * pps, width: (sel.end - sel.start) * pps }} />}
                {t.clips.map((c) => (
                  <ClipView key={c.id} track={t} clip={c} p={p} pps={pps} view={view} selected={s.selectedClip?.clip === c.id} sources={s.sources} trackAtY={trackAtY} onHover={setHover} />
                ))}
              </div>
            ))}
          </div>
          {p.loop.on && <div className="pointer-events-none absolute bottom-0 border-x border-amber/50 bg-amber/5" style={{ top: RULER, left: p.loop.start * pps, width: (p.loop.end - p.loop.start) * pps }} />}
          {!s.playing && <div className="pointer-events-none absolute top-0 bottom-0 w-px bg-cream/70" style={{ left: s.cursor * pps }} />}
          <div ref={playhead} className={`pointer-events-none absolute top-0 bottom-0 left-0 w-0.5 ${s.recording ? 'bg-coral' : 'bg-amber'} ${s.playing ? '' : 'hidden'}`} />
        </div>
      </div>
    </div>
  )
}

/** Bar numbers and beat ticks for the visible part of the timeline, plus the loop region. */
function Ruler({ p, pps, view, onPointerDown }: { p: DawState['project']; pps: number; view: View; onPointerDown: (e: React.PointerEvent) => void }) {
  const bar = barSeconds(p)
  const beat = beatSeconds(p)
  const barPx = bar * pps
  // label every bar, or every 2, 4, 8… bars when zoomed out
  let every = 1
  while (barPx * every < 56) every *= 2
  const first = Math.max(0, Math.floor(view.left / barPx / every) * every)
  const last = Math.ceil((view.left + view.width) / barPx)
  const marks: React.ReactNode[] = []
  for (let b = first; b <= last; b += every) {
    marks.push(
      <div key={`b${b}`} className="absolute top-0 bottom-0 border-l border-muted/60 pl-1 text-[10px] text-muted" style={{ left: b * barPx }}>
        {b + 1}
        <span className="ml-1 text-muted/50">{formatShort(b * bar)}</span>
      </div>,
    )
    if (every === 1 && beat * pps >= 12)
      for (let k = 1; k < beatsPerBar(p); k++) marks.push(<div key={`k${b}.${k}`} className="absolute bottom-0 h-2 border-l border-muted/40" style={{ left: (b * bar + k * beat) * pps }} />)
  }
  return (
    <div className="sticky top-0 z-10 cursor-pointer border-b border-line bg-panel select-none" style={{ height: RULER }} onPointerDown={onPointerDown} title="Click to move the cursor · drag to set the loop region">
      {marks}
      {p.loop.on && <div className="absolute top-0 h-1.5 rounded-b bg-amber" style={{ left: p.loop.start * pps, width: (p.loop.end - p.loop.start) * pps }} />}
    </div>
  )
}

/** Faint bar lines behind the clips. */
function Grid({ p, pps, view }: { p: DawState['project']; pps: number; view: View }) {
  const barPx = barSeconds(p) * pps
  if (barPx < 8) return null
  const first = Math.floor(view.left / barPx)
  const last = Math.ceil((view.left + view.width) / barPx)
  const lines: React.ReactNode[] = []
  for (let b = Math.max(0, first); b <= last; b++) lines.push(<div key={b} className="pointer-events-none absolute inset-y-0 border-l border-white/[.04]" style={{ left: b * barPx }} />)
  return <>{lines}</>
}

const formatShort = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`
