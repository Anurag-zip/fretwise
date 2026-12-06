import { describe, expect, it } from 'vitest'
import { EMPTY_SYNCED, guitarKey, mergeRecord, mergeSynced, normalize, readLocal, sameSynced, stableJson, theoryKey, writeLocal, type KV, type Synced } from './sync'

const memory = (): KV & { map: Map<string, string> } => {
  const map = new Map<string, string>()
  return { map, getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v) }
}

const withGuitar = (g: Partial<Synced['guitar']>, ear: Synced['ear'] = {}): Synced => ({ ...EMPTY_SYNCED, guitar: { ...EMPTY_SYNCED.guitar, ...g }, ear })

describe('progress sync merge', () => {
  it('takes the side that changed', () => {
    const base = { a: 'learning', b: 'done', c: 'learning' }
    const local = { a: 'done', b: 'done', c: 'learning' } // a changed here
    const remote = { a: 'learning', c: 'learning' } // b removed in the cloud
    expect(mergeRecord(local, remote, base, (l) => l)).toEqual({ a: 'done', c: 'learning' })
  })

  it('keeps entries that only one side has, on first sync', () => {
    expect(mergeRecord({ a: 1 }, { b: 2 }, {}, (l) => l)).toEqual({ a: 1, b: 2 })
  })

  it('resolves real conflicts with the rules', () => {
    const base = withGuitar({ status: { s: 'learning' }, notes: { s: 'old' }, best: { x: 5 } }, { intervals: 3 })
    const local = withGuitar({ status: { s: 'practising' }, notes: { s: 'mine' }, best: { x: 7 } }, { intervals: 4 })
    const remote = withGuitar({ status: { s: 'done' }, notes: { s: 'theirs' }, best: { x: 9 } }, { intervals: 8 })
    const m = mergeSynced(local, remote, base)
    expect(m.guitar.status.s).toBe('done') // the further status
    expect(m.guitar.notes.s).toBe('mine') // this device's note
    expect(m.guitar.best.x).toBe(9) // the better score
    expect(m.ear.intervals).toBe(8)
  })

  it('lets an un-done step and a cleared note travel to other devices', () => {
    const base = withGuitar({ status: { s: 'done' }, notes: { s: 'note' }, lastStep: 'GP-001' })
    const remote = withGuitar({ status: {}, notes: {}, lastStep: 'GP-002' })
    const m = mergeSynced(base, remote, base)
    expect(m.guitar.status).toEqual({})
    expect(m.guitar.notes).toEqual({})
    expect(m.guitar.lastStep).toBe('GP-002')
  })

  it('is idempotent and symmetric for agreeing data', () => {
    const a = withGuitar({ status: { x: 'done' }, practice: { '2026-12-01': 600 } })
    expect(sameSynced(mergeSynced(a, a, EMPTY_SYNCED), a)).toBe(true)
  })

  it('normalizes bad cloud data', () => {
    const n = normalize({ theory: { status: { a: 'done', b: 3 } }, guitar: { practice: { d: 'x', e: 60 }, lastStep: 5 }, ear: [1] })
    expect(n.theory.status).toEqual({ a: 'done' })
    expect(n.guitar.practice).toEqual({ e: 60 })
    expect(n.guitar.lastStep).toBeNull()
    expect(n.ear).toEqual({})
    expect(normalize(null)).toEqual(EMPTY_SYNCED)
  })

  it('serializes with stable key order', () => {
    expect(stableJson({ b: 1, a: { d: 1, c: 2 } })).toBe(stableJson({ a: { c: 2, d: 1 }, b: 1 }))
  })

  it('reads and writes the local stores, keeping unsynced fields', () => {
    const kv = memory()
    kv.setItem(guitarKey('u'), JSON.stringify({ status: { a: 'done' }, extra: 1 }))
    const local = readLocal(kv, 'u')
    expect(local.guitar.status).toEqual({ a: 'done' })
    writeLocal(kv, 'u', { ...local, theory: { status: { t: 'learning' }, notes: {} } })
    expect(JSON.parse(kv.getItem(guitarKey('u'))!).extra).toBe(1)
    expect(JSON.parse(kv.getItem(theoryKey('u'))!).status).toEqual({ t: 'learning' })
  })
})
