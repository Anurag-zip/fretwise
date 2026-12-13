// React access to the Studio engine, plus small shared helpers for the Studio's components.

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { daw, type DawState } from '../../audio/daw/engine'

const subscribe = (fn: () => void) => daw.subscribe(() => fn())
const snapshot = (): DawState => daw.state

export function useDaw(): DawState {
  return useSyncExternalStore(subscribe, snapshot)
}

/** Calls `fn` on every animation frame while `active` (for the playhead and meters). */
export function useFrame(fn: () => void, active = true) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    if (!active) return
    let id = 0
    const loop = () => {
      ref.current()
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [active])
}

/** True while the user is typing in a field (shortcuts and the note keyboard stay out of the way). */
export function typing(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement | null
  return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)
}

/** Follows a pointer drag on the window until release. */
export function dragPointer(e: { clientX: number; clientY: number }, move: (dx: number, dy: number, ev: PointerEvent) => void, up?: (dx: number, dy: number, ev: PointerEvent) => void) {
  const x0 = e.clientX
  const y0 = e.clientY
  const onMove = (ev: PointerEvent) => move(ev.clientX - x0, ev.clientY - y0, ev)
  const onUp = (ev: PointerEvent) => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    up?.(ev.clientX - x0, ev.clientY - y0, ev)
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}
