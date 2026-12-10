// Parts of the looper UI that move with the audio clock: the loop position, waveforms and level meters.

import { useEffect, useMemo, useRef, useState } from 'react'
import { audio } from '../../audio/engine'
import { looper } from '../../audio/looper/engine'
import { mixLayers, peaks } from '../../audio/looper/session'
import { METERS, type Meter } from '../../theory/loopKit'

/** Calls `fn` on every animation frame while mounted. */
function useFrame(fn: () => void) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    let id = requestAnimationFrame(function loop() {
      ref.current()
      id = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(id)
  }, [])
}

/** Where the loop is now: 0–1, or null when stopped or counting in. */
function position(playing: boolean, t0: number, L: number): number | null {
  if (!playing || L <= 0) return null
  const now = audio().ctx.currentTime
  if (now < t0) return null
  return ((now - t0) % L) / L
}

/** The loop's progress bar with the bar and beat counter. */
export function LoopClock({ playing, t0, loopSeconds, bars, meter, recordingWindow }: { playing: boolean; t0: number; loopSeconds: number; bars: number; meter: Meter; recordingWindow: [number, number] | null }) {
  const [pos, setPos] = useState<number | null>(null)
  const [countdown, setCountdown] = useState<number | null>(null)
  useFrame(() => {
    setPos(position(playing, t0, loopSeconds))
    const now = audio().ctx.currentTime
    setCountdown(recordingWindow && now < recordingWindow[0] ? recordingWindow[0] - now : null)
  })
  const beats = bars * METERS[meter].beats
  const beat = pos === null ? null : Math.floor(pos * beats)
  return (
    <div className="min-w-56 flex-1">
      <div className="mb-1 flex justify-between font-mono text-xs text-muted">
        <span>{beat === null ? 'stopped' : `bar ${Math.floor(beat / METERS[meter].beats) + 1} · beat ${(beat % METERS[meter].beats) + 1}`}</span>
        <span>{countdown !== null ? <span className="text-coral">recording in {countdown.toFixed(1)} s</span> : `${loopSeconds.toFixed(1)} s loop`}</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-panel-2">
        {Array.from({ length: bars }, (_, b) => (
          <span key={b} className="absolute top-0 h-full w-px bg-line" style={{ left: `${(b / bars) * 100}%` }} />
        ))}
        {pos !== null && <div className="h-full bg-amber/70" style={{ width: `${pos * 100}%` }} />}
      </div>
    </div>
  )
}

/** A recording's waveform with a moving playhead. */
export function Waveform({ layers, color, playing, t0, loopSeconds }: { layers: Float32Array[]; color: string; playing: boolean; t0: number; loopSeconds: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const cols = useMemo(() => (layers.length ? peaks(mixLayers(layers), 400) : []), [layers])
  useEffect(() => {
    const c = canvas.current
    const g = c?.getContext('2d')
    if (!c || !g) return
    c.width = 800
    c.height = 96
    g.clearRect(0, 0, c.width, c.height)
    g.fillStyle = color
    const max = Math.max(0.05, ...cols)
    cols.forEach((p, i) => {
      const h = Math.max(1, (p / max) * 44)
      g.fillRect(i * 2, 48 - h, 1.5, h * 2)
    })
  }, [cols, color])
  useFrame(() => {
    const p = position(playing, t0, loopSeconds)
    if (head.current) {
      head.current.style.display = p === null ? 'none' : 'block'
      head.current.style.left = `${(p ?? 0) * 100}%`
    }
  })
  return (
    <div className="relative h-16 overflow-hidden rounded-lg bg-ink/60">
      <canvas ref={canvas} className="h-full w-full" aria-label="Waveform of the recording" />
      <div ref={head} className="absolute top-0 h-full w-0.5 bg-cream" />
    </div>
  )
}

/** A track's live level. */
export function LevelMeter({ trackId }: { trackId: string }) {
  const bar = useRef<HTMLDivElement>(null)
  useFrame(() => {
    const l = looper.level(trackId)
    if (bar.current) {
      bar.current.style.width = `${Math.round(l * 100)}%`
      bar.current.style.background = l > 0.95 ? '#ef6c4a' : l > 0.7 ? '#f2a541' : '#8fb58a'
    }
  })
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-panel-2" aria-hidden>
      <div ref={bar} className="h-full" />
    </div>
  )
}
