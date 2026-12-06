import { useEffect, useState } from 'react'
import type { AppUser } from './auth'
import { getFirebaseApp } from './firebase'
import { mergeSynced, normalize, readBase, readLocal, sameSynced, writeBase, writeLocal, type Synced } from '../state/sync'

// Keeps Music Theory, Guitar Path and ear-training progress in one Firestore document per user
// (users/{uid}), so it follows a signed-in user between devices. localStorage stays the working
// copy: the app reads and writes it as before, and this module
//   - pulls and merges the cloud copy once after sign-in, before the app renders;
//   - pushes local changes every few seconds and when the tab is hidden.
// The demo account and builds without Firebase keys never touch the network.

const PUSH_EVERY_MS = 15_000
const PULL_TIMEOUT_MS = 6_000

async function userDoc(uid: string) {
  const fs = await import('firebase/firestore')
  const db = fs.getFirestore(getFirebaseApp()!)
  return { fs, ref: fs.doc(db, 'users', uid) }
}

const toCloud = (data: Synced, fs: typeof import('firebase/firestore')) => ({ ...data, updatedAt: fs.serverTimestamp() })

/** Merges the cloud copy into this device. Returns early (changing nothing) if `stale()` turns true. */
async function pull(uid: string, stale: () => boolean) {
  const { fs, ref } = await userDoc(uid)
  const snap = await fs.getDoc(ref)
  if (stale()) return
  const remote = normalize(snap.data())
  const local = readLocal(localStorage, uid)
  const merged = mergeSynced(local, remote, readBase(localStorage, uid))
  if (!sameSynced(merged, local)) writeLocal(localStorage, uid, merged)
  if (!sameSynced(merged, remote)) await fs.setDoc(ref, toCloud(merged, fs))
  writeBase(localStorage, uid, merged)
}

/** Sends this device's changes, merged in a transaction with whatever the cloud has now. */
async function push(uid: string) {
  const local = readLocal(localStorage, uid)
  const base = readBase(localStorage, uid)
  if (sameSynced(local, base)) return
  const { fs, ref } = await userDoc(uid)
  await fs.runTransaction(fs.getFirestore(getFirebaseApp()!), async (tx) => {
    const remote = normalize((await tx.get(ref)).data())
    tx.set(ref, toCloud(mergeSynced(local, remote, base), fs))
  })
  // Cloud changes that were merged in reach this device on its next pull; this device's own
  // state is now what both sides have in common.
  writeBase(localStorage, uid, local)
}

const warn = (what: string) => (err: unknown) => console.warn(`Progress sync: ${what} failed`, err)

/**
 * Syncs the signed-in user's progress. `ready` turns true once the first pull has finished
 * (or timed out, e.g. offline), so pages render with merged data.
 */
export function useCloudSync(user: AppUser | null): boolean {
  const uid = user && !user.demo && getFirebaseApp() ? user.uid : null
  const [readyFor, setReadyFor] = useState<string | null>(null)

  useEffect(() => {
    if (!uid) return
    let done = false
    let timer = 0
    const finish = () => {
      if (done) return
      done = true
      setReadyFor(uid)
      timer = window.setInterval(() => void push(uid).catch(warn('upload')), PUSH_EVERY_MS)
    }
    pull(uid, () => done)
      .catch(warn('download'))
      .finally(finish)
    const timeout = window.setTimeout(finish, PULL_TIMEOUT_MS)
    const onHide = () => {
      if (document.visibilityState === 'hidden' && done) void push(uid).catch(warn('upload'))
    }
    document.addEventListener('visibilitychange', onHide)
    return () => {
      done = true
      clearTimeout(timeout)
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onHide)
      void push(uid).catch(warn('upload'))
    }
  }, [uid])

  return !uid || readyFor === uid
}
