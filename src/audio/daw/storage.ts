// Saves Studio projects and their recordings in IndexedDB, per user, on this device only:
// recordings (up to 30 minutes each) are far too large for localStorage or cloud sync.

import type { Project } from './project'

const DB = 'fretwise-daw'
const PROJECTS = 'projects'
const SOURCES = 'sources'

/** Recorded or imported samples. */
export interface StoredSource {
  sampleRate: number
  channels: Float32Array[]
}

export interface ProjectMeta {
  id: string
  name: string
  updated: number
  tracks: number
}

let dbPromise: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => {
      req.result.createObjectStore(PROJECTS)
      req.result.createObjectStore(SOURCES)
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

function run<T>(store: string, mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return open().then(
    (db) =>
      new Promise<T | undefined>((resolve, reject) => {
        const tx = db.transaction(store, mode)
        const req = f(tx.objectStore(store))
        tx.oncomplete = () => resolve(req ? req.result : undefined)
        tx.onerror = () => reject(tx.error)
        tx.onabort = () => reject(tx.error)
      }),
  )
}

const projectKey = (uid: string, id: string) => `${uid}/${id}`
const sourceKey = (projectId: string, id: string) => `${projectId}/${id}`
const prefix = (p: string) => IDBKeyRange.bound(`${p}/`, `${p}/￿`)

export async function listProjects(uid: string): Promise<ProjectMeta[]> {
  const all = ((await run<Project[]>(PROJECTS, 'readonly', (s) => s.getAll(prefix(uid)) as IDBRequest<Project[]>)) ?? []) as Project[]
  return all.map((p) => ({ id: p.id, name: p.name, updated: p.updated, tracks: p.tracks.length })).sort((a, b) => b.updated - a.updated)
}

export async function loadProject(uid: string, id: string): Promise<Project | null> {
  return ((await run<Project>(PROJECTS, 'readonly', (s) => s.get(projectKey(uid, id)) as IDBRequest<Project>)) as Project | undefined) ?? null
}

export async function saveProject(uid: string, p: Project): Promise<void> {
  await run(PROJECTS, 'readwrite', (s) => {
    s.put(p, projectKey(uid, p.id))
  })
}

export async function deleteProject(uid: string, id: string): Promise<void> {
  await run(PROJECTS, 'readwrite', (s) => {
    s.delete(projectKey(uid, id))
  })
  await run(SOURCES, 'readwrite', (s) => {
    s.delete(prefix(id))
  })
}

export async function saveSource(projectId: string, id: string, src: StoredSource): Promise<void> {
  await run(SOURCES, 'readwrite', (s) => {
    s.put(src, sourceKey(projectId, id))
  })
}

export async function loadSource(projectId: string, id: string): Promise<StoredSource | null> {
  return ((await run<StoredSource>(SOURCES, 'readonly', (s) => s.get(sourceKey(projectId, id)) as IDBRequest<StoredSource>)) as StoredSource | undefined) ?? null
}

/** Deletes a project's recordings that are no longer used. */
export async function pruneSources(projectId: string, keep: Set<string>): Promise<void> {
  const keys = ((await run<IDBValidKey[]>(SOURCES, 'readonly', (s) => s.getAllKeys(prefix(projectId)))) ?? []) as string[]
  const stale = keys.filter((k) => !keep.has(k.slice(projectId.length + 1)))
  if (!stale.length) return
  await run(SOURCES, 'readwrite', (s) => {
    for (const k of stale) s.delete(k)
  })
}

const LAST = 'fretwise-daw-last'
export const lastProjectId = (uid: string) => localStorage.getItem(`${LAST}:${uid}`)
export const setLastProjectId = (uid: string, id: string) => localStorage.setItem(`${LAST}:${uid}`, id)
