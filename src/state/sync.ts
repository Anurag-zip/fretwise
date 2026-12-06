// Pure logic for syncing per-user progress between devices (no Firebase here; see lib/cloudSync.ts).
//
// Each device keeps a "base": the state it last had in common with the cloud. Merging local and
// remote against that base is a three-way merge, so a change made on one device (including
// un-marking a step or clearing a note) wins over a value the other device never touched. Only
// when both devices changed the same entry does a rule decide: the further status, the local
// note, the larger number.

export interface TheoryData {
  status: Record<string, string>
  notes: Record<string, string>
}

export interface GuitarData {
  status: Record<string, string>
  notes: Record<string, string>
  lastStep: string | null
  practice: Record<string, number>
  best: Record<string, number>
}

export type EarData = Record<string, number>

/** Everything that follows the user between devices. */
export interface Synced {
  theory: TheoryData
  guitar: GuitarData
  ear: EarData
}

export const EMPTY_SYNCED: Synced = {
  theory: { status: {}, notes: {} },
  guitar: { status: {}, notes: {}, lastStep: null, practice: {}, best: {} },
  ear: {},
}

/** localStorage keys of the synced stores (the stores themselves use the same keys). */
export const theoryKey = (uid: string) => `fretwise.theory.${uid}`
export const guitarKey = (uid: string) => `fretwise.guitar.${uid}`
export const earKey = (uid: string) => `fretwise.ear.${uid}`
export const baseKey = (uid: string) => `fretwise.sync.${uid}`

type Resolve<V> = (local: V | undefined, remote: V | undefined) => V | undefined

/** Three-way merge of a record of primitive values. */
export function mergeRecord<V extends string | number>(local: Record<string, V>, remote: Record<string, V>, base: Record<string, V>, resolve: Resolve<V>): Record<string, V> {
  const out: Record<string, V> = {}
  for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const v = mergeValue(local[k], remote[k], base[k], resolve)
    if (v !== undefined) out[k] = v
  }
  return out
}

function mergeValue<V>(l: V | undefined, r: V | undefined, b: V | undefined, resolve: Resolve<V>): V | undefined {
  if (l === r) return l
  if (l === b) return r // only the cloud changed it
  if (r === b) return l // only this device changed it
  return resolve(l, r)
}

/** The further of two statuses wins a conflict ("done" beats "learning"); unknown values lose. */
const furthest =
  (order: string[]): Resolve<string> =>
  (l, r) =>
    order.indexOf(l ?? '') >= order.indexOf(r ?? '') ? l : r
const THEORY_ORDER = ['learning', 'done']
const GUITAR_ORDER = ['learning', 'practising', 'done']
const preferLocal: Resolve<string> = (l, r) => l ?? r
const larger: Resolve<number> = (l, r) => Math.max(l ?? 0, r ?? 0)

export function mergeSynced(local: Synced, remote: Synced, base: Synced): Synced {
  const [l, r, b] = [local, remote, base]
  return {
    theory: {
      status: mergeRecord(l.theory.status, r.theory.status, b.theory.status, furthest(THEORY_ORDER)),
      notes: mergeRecord(l.theory.notes, r.theory.notes, b.theory.notes, preferLocal),
    },
    guitar: {
      status: mergeRecord(l.guitar.status, r.guitar.status, b.guitar.status, furthest(GUITAR_ORDER)),
      notes: mergeRecord(l.guitar.notes, r.guitar.notes, b.guitar.notes, preferLocal),
      lastStep: mergeValue(l.guitar.lastStep, r.guitar.lastStep, b.guitar.lastStep, (x, y) => x ?? y) ?? null,
      practice: mergeRecord(l.guitar.practice, r.guitar.practice, b.guitar.practice, larger),
      best: mergeRecord(l.guitar.best, r.guitar.best, b.guitar.best, larger),
    },
    ear: mergeRecord(l.ear, r.ear, b.ear, larger),
  }
}

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

function record<V>(x: unknown, ok: (v: unknown) => v is V): Record<string, V> {
  if (!isObject(x)) return {}
  return Object.fromEntries(Object.entries(x).filter(([, v]) => ok(v))) as Record<string, V>
}
const isString = (v: unknown): v is string => typeof v === 'string'
const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

/** Reads anything (a cloud document, old local data) into a well-formed Synced, dropping bad entries. */
export function normalize(x: unknown): Synced {
  const o = isObject(x) ? x : {}
  const t = isObject(o.theory) ? o.theory : {}
  const g = isObject(o.guitar) ? o.guitar : {}
  return {
    theory: { status: record(t.status, isString), notes: record(t.notes, isString) },
    guitar: {
      status: record(g.status, isString),
      notes: record(g.notes, isString),
      lastStep: isString(g.lastStep) ? g.lastStep : null,
      practice: record(g.practice, isNumber),
      best: record(g.best, isNumber),
    },
    ear: record(o.ear, isNumber),
  }
}

/** JSON with sorted keys, so equal data always serializes the same. */
export function stableJson(x: unknown): string {
  return JSON.stringify(x, (_, v: unknown) => (isObject(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v))
}

export const sameSynced = (a: Synced, b: Synced) => stableJson(a) === stableJson(b)

/** Minimal storage interface (localStorage in the app, a Map in tests). */
export interface KV {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

function readJson(kv: KV, key: string): unknown {
  try {
    return JSON.parse(kv.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

/** The synced part of this device's stores. */
export function readLocal(kv: KV, uid: string): Synced {
  return normalize({ theory: readJson(kv, theoryKey(uid)), guitar: readJson(kv, guitarKey(uid)), ear: readJson(kv, earKey(uid)) })
}

/** Writes merged data back into the stores, keeping any fields they hold that are not synced. */
export function writeLocal(kv: KV, uid: string, data: Synced) {
  const keep = (key: string) => {
    const old = readJson(kv, key)
    return isObject(old) ? old : {}
  }
  kv.setItem(theoryKey(uid), JSON.stringify({ ...keep(theoryKey(uid)), ...data.theory }))
  kv.setItem(guitarKey(uid), JSON.stringify({ ...keep(guitarKey(uid)), ...data.guitar }))
  kv.setItem(earKey(uid), JSON.stringify(data.ear))
}

export const readBase = (kv: KV, uid: string) => normalize(readJson(kv, baseKey(uid)))
export const writeBase = (kv: KV, uid: string, data: Synced) => kv.setItem(baseKey(uid), stableJson(data))
