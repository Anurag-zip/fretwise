// The multitrack timeline: a ruler (click to move the cursor, drag to set the loop), the track
// headers, and a lane per track holding its clips. Drag across empty lane space to select a time
// range on one or more tracks (Audacity-style); Ctrl + wheel zooms around the mouse.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { daw, type DawState } from '../../audio/daw/engine'
import { barSeconds, beatSeconds, beatsPerBar, MAX_SECONDS, projectEnd, snapTime } from '../../audio/daw/project'
import ClipView, { type View } from './ClipView'
import TrackHeader from './TrackHeader'
import { dragPointer, useFrame, useIsPhone } from './hooks'
import { HEADER, HEADER_PHONE, MAX_PPS, MIN_PPS, RULER } from './layout'

export default function Timeline({ s, pps, setPps, onAddTrack }: { s: DawState; pps: number; setPps: (n: number) => void; onAddTrack: () => void }) {
  const p = s.project
  const header = useIsPhone() ? HEADER_PHONE : HEADER
  const scroller = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const lanes = useRef<HTMLDivElement>(null)
  const playhead = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>({ left: 0, width: 1000 })
  const [hover, setHover] = useState<string | null>(null)
  const zoomAnchor = useRef<{ t: number; x: number } | null>(null)
  const lastPps = useRef(pps)
  const seconds = Math.min(MAX_SECONDS, Math.max(projectEnd(p) + 30, (view.width / pps) * 1.2, 60))
  const width = seconds * pps

  // keep `view` (visible pixels) in step with scrolling and resizing
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const update = () => setView({ left: el.scrollLeft, width: Math.max(50, el.clientWidth - header) })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      ro.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [header])

  // zooming keeps the time under the mouse in place, or the cursor when the toolbar zooms
  useLayoutEffect(() => {
    const el = scroller.current
    if (el && lastPps.current !== pps) {
      const t = daw.position()
      const a = zoomAnchor.current ?? { t, x: Math.max(0, Math.min(el.clientWidth - header, t * lastPps.current - el.scrollLeft)) }
      el.scrollLeft = a.t * pps - a.x
    }
    zoomAnchor.current = null
    lastPps.current = pps
  }, [pps, header])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const x = e.clientX - el.getBoundingClientRect().left - header
      zoomAnchor.current = { t: (el.scrollLeft + x) / pps, x }
      setPps(Math.max(MIN_PPS, Math.min(MAX_PPS, pps * (e.deltaY < 0 ? 1.25 : 0.8))))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [pps, setPps, header])

  // bring the current track into view, e.g. one just added at the bottom
  const focus = p.tracks.findIndex((t) => t.id === s.focusTrack)
  const focusTop = p.tracks.slice(0, Math.max(0, focus)).reduce((a, t) => a + t.height, 0)
  const focusHeight = p.tracks[focus]?.height ?? 0
  const focusRange = useRef([0, 0])
  useEffect(() => {
    focusRange.current = [focusTop, focusTop + focusHeight]
  })
  useEffect(() => {
    const el = scroller.current
    const [top, bottom] = focusRange.current
    if (!el || !bottom) return
    const room = el.clientHeight - RULER
    if (top < el.scrollTop) el.scrollTop = top
    else if (bottom > el.scrollTop + room) el.scrollTop = bottom - room
  }, [s.focusTrack])

  // the playhead follows playback, and the view scrolls along with it
  useFrame(() => {
    const el = playhead.current
    const sc = scroller.current
    if (!el || !sc) return
    const x = daw.position() * pps
    el.style.transform = `translateX(${x}px)`
    if (s.playing && (x > sc.scrollLeft + sc.clientWidth - header - 30 || x < sc.scrollLeft)) sc.scrollLeft = Math.max(0, x - 60)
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
    if (!first) return daw.seek(t0)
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

  return (
    <div ref={scroller} className="relative h-full overflow-auto bg-ink">
      <div className="flex min-h-full select-none" style={{ width: header + width }}>
        {/* track headers */}
        <div className="sticky left-0 z-20 flex shrink-0 flex-col border-r border-black bg-panel" style={{ width: header }}>
          <div className="sticky top-0 z-10 shrink-0 border-b border-black bg-panel" style={{ height: RULER }} />
          {p.tracks.map((t, i) => (
            <TrackHeader key={t.id} track={t} focused={s.focusTrack === t.id} playing={s.playing} index={i} count={p.tracks.length} />
          ))}
          <button className="flex h-11 shrink-0 items-center gap-2 px-4 text-xs font-medium text-muted outline-none hover:bg-panel-2 hover:text-cream focus-visible:bg-panel-2 focus-visible:text-cream" onClick={onAddTrack}>
            <Plus size={15} /> Add track
          </button>
        </div>

        {/* ruler + lanes */}
        <div ref={inner} className="relative flex shrink-0 flex-col" style={{ width }}>
          <Ruler p={p} pps={pps} view={view} onPointerDown={onRulerDown} />
          <div ref={lanes} className="relative flex-1" onPointerDown={onLaneDown}>
            <Grid p={p} pps={pps} view={view} />
            {p.tracks.map((t) => (
              <div key={t.id} data-track={t.id} className={`relative border-b border-black/70 ${hover === t.id ? 'bg-cream/15' : s.focusTrack === t.id ? 'bg-cream/[.045]' : ''}`} style={{ height: t.height }}>
                {t.clips.map((c) => (
                  <ClipView key={c.id} track={t} clip={c} p={p} pps={pps} view={view} selected={s.selectedClip?.clip === c.id} sources={s.sources} trackAtY={trackAtY} onHover={setHover} />
                ))}
                {s.recording && (s.recording.audioTrack === t.id || s.recording.noteTrack === t.id) && <TakeInProgress start={s.recording.start} pps={pps} />}
                {hasSel && sel.tracks.includes(t.id) && <div className="pointer-events-none absolute inset-y-0 z-[5] border-x border-cream bg-cream/25" style={{ left: sel.start * pps, width: (sel.end - sel.start) * pps }} />}
              </div>
            ))}
          </div>
          {p.loop.on && <div className="pointer-events-none absolute bottom-0 border-x border-amber/60 bg-amber/[.06]" style={{ top: RULER, left: p.loop.start * pps, width: (p.loop.end - p.loop.start) * pps }} />}
          <div ref={playhead} className={`pointer-events-none absolute inset-y-0 left-0 z-[11] ${s.recording ? 'text-coral' : s.playing ? 'text-amber' : 'text-cream'}`}>
            <div className="absolute inset-y-0 -left-px w-0.5 bg-current" />
            <svg className="sticky top-0 -ml-1.5 block" width={12} height={RULER} aria-hidden>
              <path d={`M0 ${RULER - 11} H12 V${RULER - 6} L6 ${RULER} L0 ${RULER - 6} Z`} fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

/** The take being recorded: a block that grows with the playhead. */
function TakeInProgress({ start, pps }: { start: number; pps: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useFrame(() => {
    if (ref.current) ref.current.style.width = `${Math.max(0, daw.position() - start) * pps}px`
  })
  return (
    <div ref={ref} className="pointer-events-none absolute inset-y-0.5 z-[4] overflow-hidden rounded bg-coral/85 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-ink" style={{ left: start * pps, width: 0 }}>
      Recording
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
  while (barPx * every < 64) every *= 2
  const first = Math.max(0, Math.floor(view.left / barPx / every) * every)
  const last = Math.ceil((view.left + view.width) / barPx)
  const marks: React.ReactNode[] = []
  for (let b = first; b <= last; b += every) {
    marks.push(
      <div key={`b${b}`} className="absolute inset-y-0 border-l border-muted/50 pt-1 pl-1.5 text-[11px] leading-none font-semibold whitespace-nowrap text-cream/90 tabular-nums" style={{ left: b * barPx }}>
        {b + 1}
        <span className="ml-1.5 font-normal text-muted">{formatShort(b * bar)}</span>
      </div>,
    )
    if (every === 1 && beat * pps >= 12)
      for (let k = 1; k < beatsPerBar(p); k++) marks.push(<div key={`k${b}.${k}`} className="absolute bottom-0 h-1.5 border-l border-muted/40" style={{ left: (b * bar + k * beat) * pps }} />)
  }
  return (
    <div className="sticky top-0 z-10 shrink-0 cursor-pointer overflow-hidden border-b border-black bg-panel select-none" style={{ height: RULER }} onPointerDown={onPointerDown} title="Click to move the cursor, drag to set the loop">
      {p.loop.on && <div className="absolute inset-y-0 bg-amber/30" style={{ left: p.loop.start * pps, width: (p.loop.end - p.loop.start) * pps }} />}
      {marks}
    </div>
  )
}

/** Bar lines behind the clips (and beats when zoomed in), with every other group of four bars shaded. */
function Grid({ p, pps, view }: { p: DawState['project']; pps: number; view: View }) {
  const barPx = barSeconds(p) * pps
  const beatPx = beatSeconds(p) * pps
  const first = Math.max(0, Math.floor(view.left / barPx))
  const last = Math.ceil((view.left + view.width) / barPx)
  const marks: React.ReactNode[] = []
  if (barPx >= 3) for (let b = Math.floor(first / 8) * 8 + 4; b <= last; b += 8) marks.push(<div key={`s${b}`} className="absolute inset-y-0 bg-cream/[.025]" style={{ left: b * barPx, width: barPx * 4 }} />)
  if (barPx >= 10)
    for (let b = first; b <= last; b++) {
      marks.push(<div key={b} className="absolute inset-y-0 border-l border-cream/10" style={{ left: b * barPx }} />)
      if (beatPx >= 18) for (let k = 1; k < beatsPerBar(p); k++) marks.push(<div key={`${b}.${k}`} className="absolute inset-y-0 border-l border-cream/[.04]" style={{ left: b * barPx + k * beatPx }} />)
    }
  return <div className="pointer-events-none absolute inset-0">{marks}</div>
}

const formatShort = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`
