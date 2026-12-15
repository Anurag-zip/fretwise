// The frame every clip editor shares: settings on the left, the canvas filling the rest, and a
// playhead that runs across the canvas in time with the song.

import { useRef, type ReactNode } from 'react'
import { daw } from '../../../audio/daw/engine'
import { clipDuration, type Clip, type Project } from '../../../audio/daw/project'
import { useDaw, useFrame } from '../hooks'

export default function EditorShell({ side, children }: { side: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col lg:flex-row">
      <aside className="shrink-0 space-y-3 border-black/60 p-3 text-xs lg:w-72 lg:overflow-y-auto lg:border-r">{side}</aside>
      <div className="flex h-96 min-w-0 flex-1 flex-col lg:h-auto">{children}</div>
    </div>
  )
}

/** A labelled group of settings in the side panel. */
export function Field({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-muted">{label}</div>
      {children}
    </div>
  )
}

/** The playhead inside a clip editor; hidden while the song is outside the clip. */
export function ClipPlayhead({ clip, p, pxPerSecond, offset = 0 }: { clip: Clip; p: Project; pxPerSecond: number; offset?: number }) {
  const { playing } = useDaw()
  const line = useRef<HTMLDivElement>(null)
  useFrame(() => {
    const el = line.current
    if (!el) return
    const t = daw.position() - clip.start
    el.style.visibility = t >= 0 && t <= clipDuration(clip, p) ? 'visible' : 'hidden'
    el.style.transform = `translateX(${offset + t * pxPerSecond}px)`
  }, playing)
  if (!playing) return null
  return <div ref={line} className="pointer-events-none invisible absolute inset-y-0 left-0 z-[5] w-0.5 bg-amber" />
}
