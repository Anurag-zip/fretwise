import { useEffect, useState } from 'react'

// Course progress, stored per user in localStorage.
// (Next step: sync to Firestore so progress follows the user across devices.)

const key = (uid: string) => `fretwise.progress.${uid}`

export function useProgress(uid: string) {
  const [done, setDone] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(key(uid)) ?? '[]'))
    } catch {
      return new Set()
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key(uid), JSON.stringify([...done]))
    } catch {
      /* ignore */
    }
  }, [uid, done])
  const toggle = (id: string) =>
    setDone((d) => {
      const n = new Set(d)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  return { done, toggle }
}
