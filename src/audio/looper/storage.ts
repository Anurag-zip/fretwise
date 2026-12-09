// Saves the looper session (recordings included) in IndexedDB, one per user, so a refresh loses nothing.
// Recordings are too large for localStorage and for cloud sync, so they stay on this device.

import type { Session } from './session'

const DB = 'fretwise-looper'
const STORE = 'sessions'

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function loadSession(uid: string): Promise<Session | null> {
  try {
    const db = await open()
    return await new Promise((resolve, reject) => {
      const req = db.transaction(STORE).objectStore(STORE).get(uid)
      req.onsuccess = () => resolve((req.result as Session | undefined) ?? null)
      req.onerror = () => reject(req.error)
    })
  } catch {
    return null
  }
}

export async function saveSession(uid: string, s: Session): Promise<void> {
  try {
    const db = await open()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).put(s, uid)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    /* storage full or blocked: the session still works, it just isn't saved */
  }
}
