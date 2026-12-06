import { useEffect, useState } from 'react'
import type { Status } from '../course/syllabus'
import { LESSON_TOPICS } from '../course/lessonTopics'

// Music Theory progress (status + personal notes per topic), stored per user in localStorage.
// (Next step: sync to Firestore so progress follows the user across devices.)

interface Stored {
  /** Only topics that have been started; anything missing is "not-started". */
  status: Record<string, Exclude<Status, 'not-started'>>
  notes: Record<string, string>
}

const key = (uid: string) => `fretwise.theory.${uid}`
/** The old course stored an array of completed lesson ids here. */
const legacyKey = (uid: string) => `fretwise.progress.${uid}`

function load(uid: string): Stored {
  try {
    const saved = localStorage.getItem(key(uid))
    if (saved) return { status: {}, notes: {}, ...JSON.parse(saved) }
    // first visit: carry completed lessons over to their syllabus topics
    const legacy: string[] = JSON.parse(localStorage.getItem(legacyKey(uid)) ?? '[]')
    const status: Stored['status'] = {}
    for (const lesson of legacy) if (LESSON_TOPICS[lesson]) status[LESSON_TOPICS[lesson]] = 'done'
    return { status, notes: {} }
  } catch {
    return { status: {}, notes: {} }
  }
}

export function useProgress(uid: string) {
  const [data, setData] = useState<Stored>(() => load(uid))
  useEffect(() => {
    try {
      localStorage.setItem(key(uid), JSON.stringify(data))
    } catch {
      /* storage full or disabled */
    }
  }, [uid, data])

  const statusOf = (id: string): Status => data.status[id] ?? 'not-started'
  const setStatus = (id: string, s: Status) =>
    setData((d) => {
      const status = { ...d.status }
      if (s === 'not-started') delete status[id]
      else status[id] = s
      return { ...d, status }
    })
  const noteOf = (id: string) => data.notes[id] ?? ''
  const setNote = (id: string, text: string) =>
    setData((d) => {
      const notes = { ...d.notes }
      if (text) notes[id] = text
      else delete notes[id]
      return { ...d, notes }
    })
  return { statusOf, setStatus, noteOf, setNote }
}
