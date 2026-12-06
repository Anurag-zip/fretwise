import { useSyncExternalStore } from 'react'
import type { StepStatus } from '../course/guitarPath'

// Guitar Path progress, stored per user in localStorage (same pattern as progress.ts):
// step status, notes, the last step opened, practice seconds per day and best scores.

interface Stored {
  /** Only steps that have been started; anything missing is "not-started". */
  status: Record<string, Exclude<StepStatus, 'not-started'>>
  notes: Record<string, string>
  lastStep: string | null
  /** Seconds practised, keyed by local date "YYYY-MM-DD". */
  practice: Record<string, number>
  /** Best result per drill (e.g. clean chord changes per minute for "Em-Am"). */
  best: Record<string, number>
}

const EMPTY: Stored = { status: {}, notes: {}, lastStep: null, practice: {}, best: {} }
const key = (uid: string) => `fretwise.guitar.${uid}`

function load(uid: string): Stored {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(key(uid)) ?? '{}') }
  } catch {
    return EMPTY
  }
}

/** Local date as "YYYY-MM-DD". */
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** The last seven days (oldest first) with minutes practised. */
export function lastWeek(practice: Record<string, number>, today = new Date()) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - 6 + i)
    return { day: d.toLocaleDateString(undefined, { weekday: 'short' }), date: dayKey(d), minutes: Math.round((practice[dayKey(d)] ?? 0) / 60) }
  })
}

// One shared store per user, so every component on a page sees the same data.
const stores = new Map<string, { data: Stored; listeners: Set<() => void> }>()

function storeFor(uid: string) {
  let st = stores.get(uid)
  if (!st) {
    st = { data: load(uid), listeners: new Set() }
    stores.set(uid, st)
  }
  return st
}

function update(uid: string, fn: (d: Stored) => Stored) {
  const st = storeFor(uid)
  const next = fn(st.data)
  if (next === st.data) return
  st.data = next
  try {
    localStorage.setItem(key(uid), JSON.stringify(next))
  } catch {
    /* storage full or disabled */
  }
  st.listeners.forEach((l) => l())
}

export function useGuitarProgress(uid: string) {
  const data = useSyncExternalStore(
    (cb) => {
      const st = storeFor(uid)
      st.listeners.add(cb)
      return () => st.listeners.delete(cb)
    },
    () => storeFor(uid).data,
  )
  const set = (fn: (d: Stored) => Stored) => update(uid, fn)

  const statusOf = (id: string): StepStatus => data.status[id] ?? 'not-started'
  const setStatus = (id: string, s: StepStatus) =>
    set((d) => {
      const status = { ...d.status }
      if (s === 'not-started') delete status[id]
      else status[id] = s
      return { ...d, status }
    })
  const noteOf = (id: string) => data.notes[id] ?? ''
  const setNote = (id: string, text: string) =>
    set((d) => {
      const notes = { ...d.notes }
      if (text) notes[id] = text
      else delete notes[id]
      return { ...d, notes }
    })
  const setLastStep = (id: string) => set((d) => (d.lastStep === id ? d : { ...d, lastStep: id }))
  const addPractice = (seconds: number) =>
    set((d) => {
      const k = dayKey()
      return { ...d, practice: { ...d.practice, [k]: (d.practice[k] ?? 0) + seconds } }
    })
  const bestOf = (drill: string) => data.best[drill] ?? 0
  const recordBest = (drill: string, value: number) => set((d) => ((d.best[drill] ?? 0) >= value ? d : { ...d, best: { ...d.best, [drill]: value } }))

  return { statusOf, setStatus, noteOf, setNote, lastStep: data.lastStep, setLastStep, practice: data.practice, addPractice, bestOf, recordBest }
}
