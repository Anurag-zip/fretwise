import { useState } from 'react'
import { stageKey } from '../course/earPath'
import { earKey } from './sync'

// Ear-training progress per user: best streaks per drill and the guided-path stages done
// ("path:<id>" = 1). Stored in localStorage and synced with the rest of the user's progress.

function load(uid: string): Record<string, number> {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(earKey(uid)) ?? '{}')
    return typeof data === 'object' && data !== null ? (data as Record<string, number>) : {}
  } catch {
    return {}
  }
}

export function useEarProgress(uid: string) {
  const [values, setValues] = useState(() => load(uid))
  /** Applies a change to the latest values (several changes in one event all apply) and saves. */
  const change = (fn: (v: Record<string, number>) => Record<string, number>) =>
    setValues((prev) => {
      const next = fn(prev)
      if (next === prev) return prev
      try {
        localStorage.setItem(earKey(uid), JSON.stringify(next))
      } catch {
        /* storage full or unavailable */
      }
      return next
    })
  /** Keeps the larger of the saved and the new value. */
  const recordBest = (name: string, value: number) => change((v) => (value > (v[name] ?? 0) ? { ...v, [name]: value } : v))
  const isDone = (stageId: string) => (values[stageKey(stageId)] ?? 0) > 0
  const setDone = (stageId: string, done: boolean) =>
    change((v) => {
      const next = { ...v }
      if (done) next[stageKey(stageId)] = 1
      else delete next[stageKey(stageId)]
      return next
    })
  return { values, recordBest, isDone, setDone }
}
