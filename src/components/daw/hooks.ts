// React access to the Studio engine, plus small shared helpers for the Studio's components.

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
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

/** One dimension of an element, kept up to date as it resizes. */
function useSize(ref: RefObject<HTMLElement | null>, side: 'clientWidth' | 'clientHeight', initial: number): number {
  const [size, setSize] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize(el[side]))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, side])
  return size
}
export const useWidth = (ref: RefObject<HTMLElement | null>, initial = 800) => useSize(ref, 'clientWidth', initial)
export const useHeight = (ref: RefObject<HTMLElement | null>, initial = 200) => useSize(ref, 'clientHeight', initial)

const phone = window.matchMedia('(max-width: 639px)')
const onPhone = (fn: () => void) => {
  phone.addEventListener('change', fn)
  return () => phone.removeEventListener('change', fn)
}
export const useIsPhone = () => useSyncExternalStore(onPhone, () => phone.matches)

/** True while the user is typing in a field (shortcuts and the note keyboard stay out of the way). */
export function typing(e: KeyboardEvent): boolean {
  const el = e.target as HTMLElement | null
  if (!el) return false
  if (el instanceof HTMLInputElement) return el.type !== 'range' && el.type !== 'checkbox'
  return el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable
}

/** Follows a pointer drag on the window until release. */
export function dragPointer(e: { clientX: number; clientY: number }, move: (dx: number, dy: number, ev: PointerEvent) => void, up?: (dx: number, dy: number, ev: PointerEvent) => void) {
  const x0 = e.clientX
  const y0 = e.clientY
  const onMove = (ev: PointerEvent) => move(ev.clientX - x0, ev.clientY - y0, ev)
  const onUp = (ev: PointerEvent) => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    up?.(ev.clientX - x0, ev.clientY - y0, ev)
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)
}
