import { describe, expect, it } from 'vitest'
import {
  clipEnd,
  clipTitle,
  compatible,
  copyRange,
  defaultGenerator,
  editorFor,
  formatBars,
  formatTime,
  generateNotes,
  groupNotes,
  insertClips,
  INSTRUMENT_MENU,
  MAX_SECONDS,
  newProject,
  newTrack,
  nextName,
  noteAt,
  pitchRange,
  projectEnd,
  pushHistory,
  quantize,
  redo,
  removeRange,
  snapTime,
  splitClip,
  transpose,
  trimEnd,
  trimStart,
  undo,
  usedSources,
  type AudioClip,
  type Clip,
  type MidiNote,
  type NoteClip,
} from './project'
import { buildPeaks, ChunkWriter, dbToGain, peak, processRange, rangePeak } from './dsp'
import { DRUM_VOICES } from '../../theory/loopKit'

let n = 0
const id = () => `x${n++}`
const P = { bpm: 120 } // a beat is 0.5 s

const audio = (start: number, duration: number, offset = 0): AudioClip => ({ id: id(), name: 'a', type: 'audio', start, duration, offset, source: 's1', gain: 1, fadeIn: 0, fadeOut: 0 })
const note = (beat: number, len: number, pitch = 60): MidiNote => ({ id: id(), beat, len, pitch, vel: 0.8 })
const notes = (start: number, beats: number, list: MidiNote[]): NoteClip => ({ id: id(), name: 'n', type: 'notes', start, beats, notes: list })

describe('DAW project', () => {
  it('names generated parts after their chords or groove, and keeps names you gave', () => {
    const part: NoteClip = { id: 'c', name: 'Part', type: 'notes', start: 0, beats: 4, notes: [], gen: { kind: 'part', chords: 'Am F C G', style: '', seed: 1 } }
    expect(clipTitle(part)).toBe('Am F C G')
    expect(clipTitle({ ...part, name: 'Chorus' })).toBe('Chorus')
    expect(clipTitle({ ...part, gen: undefined })).toBe('Part')
    expect(clipTitle({ ...part, gen: defaultGenerator({ kind: 'drums', sound: 'acoustic' }) })).not.toBe('Part')
  })

  it('formats time and bars', () => {
    expect(formatTime(65.25)).toBe('1:05.250')
    expect(formatTime(0)).toBe('0:00.000')
    const p = newProject('p')
    p.bpm = 120
    expect(formatBars(0, p)).toBe('1.1.1')
    expect(formatBars(2.25, p)).toBe('2.1.3')
  })

  it('snaps to the grid', () => {
    const p = { ...newProject('p'), bpm: 120 }
    expect(snapTime(0.74, { ...p, snap: 'beat' })).toBeCloseTo(0.5)
    expect(snapTime(1.3, { ...p, snap: 'bar' })).toBeCloseTo(2)
    expect(snapTime(0.3, { ...p, snap: '1/4' })).toBeCloseTo(0.25)
    expect(snapTime(0.33, { ...p, snap: 'off' })).toBe(0.33)
  })

  it('picks an editor for every instrument', () => {
    expect(editorFor({ kind: 'audio', sound: '' })).toBe('wave')
    expect(editorFor({ kind: 'drums', sound: 'acoustic' })).toBe('drums')
    expect(editorFor({ kind: 'inst', sound: 'ukulele' })).toBe('strum')
    expect(editorFor({ kind: 'inst', sound: 'strings' })).toBe('roll')
    expect(editorFor({ kind: 'keys', sound: 'piano' })).toBe('roll')
    expect(pitchRange({ kind: 'drums', sound: '' })).toEqual([0, DRUM_VOICES.length - 1])
    expect(INSTRUMENT_MENU.flatMap((g) => g.items).length).toBeGreaterThan(20)
  })

  it('names new tracks without clashes', () => {
    const a = newTrack('keys', 'piano', [], 't1')
    expect(a.name).toBe('Keys')
    expect(nextName('Keys', [a])).toBe('Keys 2')
    expect(newTrack('inst', 'banjo', [a], 't2').name).toBe('Banjo')
  })

  it('splits audio and note clips', () => {
    const [a, b] = splitClip(audio(1, 4, 0.5), 2, P, id) as AudioClip[]
    expect(a.duration).toBeCloseTo(1)
    expect(b.start).toBe(2)
    expect(b.offset).toBeCloseTo(1.5)
    expect(b.duration).toBeCloseTo(3)
    expect(splitClip(audio(1, 4), 0.5, P, id)).toBeNull()

    // split a 4-beat clip at beat 2 (1 s): the note across the cut is shortened
    const [l, r] = splitClip(notes(0, 4, [note(0, 1), note(1.5, 1), note(3, 1)]), 1, P, id) as NoteClip[]
    expect(l.beats).toBe(2)
    expect(l.notes.map((x) => [x.beat, x.len])).toEqual([
      [0, 1],
      [1.5, 0.5],
    ])
    expect(r.notes.map((x) => x.beat)).toEqual([1])
    expect(r.start).toBe(1)
  })

  it('trims clips without moving their content', () => {
    const t = trimStart(audio(1, 4, 0), 2, P) as AudioClip
    expect([t.start, t.offset, t.duration]).toEqual([2, 1, 3])
    // can't trim earlier than the beginning of the recording
    expect((trimStart(audio(1, 4, 0.5), 0, P) as AudioClip).start).toBeCloseTo(0.5)
    expect((trimEnd(audio(0, 4, 1), 10, P, 4) as AudioClip).duration).toBeCloseTo(3)

    const nc = trimStart(notes(0, 4, [note(0, 1), note(2, 1)]), 0.5, P) as NoteClip
    expect(nc.beats).toBe(3)
    expect(nc.notes.map((x) => x.beat)).toEqual([1])
    expect((trimEnd(notes(0, 4, [note(0, 1), note(3, 1)]), 1, P) as NoteClip).notes.length).toBe(1)
  })

  it('deletes, silences, copies and pastes time ranges', () => {
    const clips: Clip[] = [audio(0, 4), audio(5, 1)]
    const rippled = removeRange(clips, 1, 2, P, true, id)
    expect(rippled.map((c) => [c.start, clipEnd(c, P)])).toEqual([
      [0, 1],
      [1, 3],
      [4, 5],
    ])
    const silenced = removeRange(clips, 1, 2, P, false, id)
    expect(silenced.map((c) => c.start)).toEqual([0, 2, 5])

    const copied = copyRange(clips, 3, 5.5, P, id)
    expect(copied.map((c) => [c.start, clipEnd(c, P)])).toEqual([
      [0, 1],
      [2, 2.5],
    ])
    const pasted = insertClips([audio(0, 2)], copied, 1, 2.5, P, id)
    expect(pasted.map((c) => [c.start, +clipEnd(c, P).toFixed(3)])).toEqual([
      [0, 1],
      [1, 2],
      [3, 3.5],
      [3.5, 4.5],
    ])
    expect(compatible('audio', 'audio')).toBe(true)
    expect(compatible('audio', 'keys')).toBe(false)
    expect(compatible('keys', 'inst')).toBe(true)
    expect(compatible('drums', 'bass')).toBe(false)
  })

  it('edits notes', () => {
    const q = quantize([note(0.1, 0.2), note(1.9, 0.6)], 0.5)
    expect(q.map((x) => [x.beat, x.len])).toEqual([
      [0, 0.5],
      [2, 0.5],
    ])
    expect(transpose([note(0, 1, 100)], 12, [21, 108])[0].pitch).toBe(108)
    expect(noteAt([note(0, 2, 60), note(1, 1, 60)], 1.5, 60)?.beat).toBe(1)
    expect(noteAt([note(0, 2, 60)], 2.5, 60)).toBeUndefined()
  })

  it('groups notes into strums for plucked instruments', () => {
    const g = groupNotes([{ ...note(0, 1, 64), strum: 'down' }, note(0, 1, 52), note(1, 0.5, 55)], true)
    expect(g).toHaveLength(2)
    expect(g[0].midis).toEqual([52, 64])
    expect(g[0].strum).toBe('down')
    expect(groupNotes([note(0, 1, 52), note(0, 1, 55)], false)).toHaveLength(2)
  })

  it('generates parts from the instrument library', () => {
    const drums = newTrack('drums', 'acoustic', [], 'd')
    const dn = generateNotes(drums, defaultGenerator(drums)!, '4/4', 2, id)
    expect(dn.length).toBeGreaterThan(8)
    expect(dn.every((x) => x.beat >= 0 && x.beat < 8 && x.pitch >= 0 && x.pitch < DRUM_VOICES.length)).toBe(true)
    for (const kind of ['bass', 'keys', 'inst'] as const) {
      const t = newTrack(kind, kind === 'inst' ? 'acoustic' : kind === 'bass' ? 'electric' : 'piano', [], kind)
      const ns = generateNotes(t, defaultGenerator(t)!, '4/4', 4, id)
      expect(ns.length, kind).toBeGreaterThanOrEqual(4)
      expect(ns.every((x) => x.beat < 16 && x.pitch > 20 && x.pitch < 110)).toBe(true)
    }
    const g = newTrack('inst', 'acoustic', [], 'g')
    expect(generateNotes(g, { kind: 'part', chords: '', style: 'strum-pop', seed: 1 }, '4/4', 4, id)).toEqual([])
  })

  it('keeps an undo history', () => {
    const a = newProject('p', 'A')
    const b = { ...a, name: 'B' }
    let h = pushHistory({ past: [], future: [] }, a)
    const u = undo(h, b)!
    expect(u.project.name).toBe('A')
    h = u.h
    const r = redo(h, u.project)!
    expect(r.project.name).toBe('B')
    expect(undo({ past: [], future: [] }, a)).toBeNull()
  })

  it('measures a project and the recordings it uses', () => {
    const p = newProject('p')
    p.bpm = 120
    const t = newTrack('audio', '', [], 't')
    t.clips = [audio(2, 3)]
    const k = newTrack('keys', 'piano', [t], 'k')
    k.clips = [notes(1, 16, [])]
    p.tracks = [t, k]
    expect(projectEnd(p)).toBe(9)
    expect([...usedSources([p])]).toEqual(['s1'])
    expect(MAX_SECONDS).toBe(1800)
  })
})

describe('DAW audio processing', () => {
  const ramp = () => [Float32Array.from([0.1, -0.2, 0.4, -0.5])]

  it('amplifies and normalizes without touching the original', () => {
    const src = ramp()
    const loud = processRange(src, 0, 4, 'amplify', 6)
    expect(loud[0][0]).toBeCloseTo(0.1 * dbToGain(6))
    expect(src[0][0]).toBeCloseTo(0.1)
    const norm = processRange(src, 0, 4, 'normalize', 0)
    expect(peak(norm)).toBeCloseTo(1)
    // only the selected frames change
    const part = processRange(src, 2, 4, 'silence')
    expect([...part[0]].map((v) => +v.toFixed(2))).toEqual([0.1, -0.2, 0, 0])
  })

  it('fades, reverses and inverts', () => {
    const ones = [new Float32Array(4).fill(1)]
    expect([...processRange(ones, 0, 4, 'fadeIn')[0]]).toEqual([0, 0.25, 0.5, 0.75])
    expect(processRange(ones, 0, 4, 'fadeOut')[0][3]).toBe(0)
    expect([...processRange(ramp(), 0, 4, 'reverse')[0]].map((v) => +v.toFixed(2))).toEqual([-0.5, 0.4, -0.2, 0.1])
    expect(processRange(ramp(), 0, 1, 'invert')[0][0]).toBeCloseTo(-0.1)
  })

  it('builds waveform peaks', () => {
    const p = buildPeaks([Float32Array.from([0, 0.5, -0.25, 0.1, 0.9])], 2)
    expect([...p.max].map((v) => +v.toFixed(2))).toEqual([0.5, 0.1, 0.9])
    expect(rangePeak(p, 0, 4).map((v) => +v.toFixed(2))).toEqual([-0.25, 0.5])
  })

  it('records long takes in chunks and stops at the maximum', () => {
    const w = new ChunkWriter(3, 7)
    expect(w.push(Float32Array.from([1, 2, 3, 4, 5]))).toBe(true)
    expect(w.push(Float32Array.from([6, 7, 8, 9]))).toBe(false)
    expect([...w.toArray()]).toEqual([1, 2, 3, 4, 5, 6, 7])
  })
})
