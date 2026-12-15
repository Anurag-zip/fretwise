// The Studio (DAW) project as plain data, plus every editing operation as a pure function:
// clips on a timeline, splitting, trimming, cutting and pasting time ranges, note editing and
// generating parts from the looper's instrument library. No audio here. Tested in project.test.ts.

import type { EffectSlot } from '../looper/session'
import { bassLine, chordSpans, DRUM_STYLES, DRUM_VOICES, drumLoop, drumStyle, KEYS_STYLES, BASS_STYLES, keysPart, METERS, type DrumVoice, type GrooveRef, type Meter } from '../../theory/loopKit'
import { instrumentDef, instrumentPart, partStyle, INSTRUMENTS, type InstrumentId } from '../../theory/loopParts'
import type { PartStyle } from '../../theory/loopKit'

/** The longest a project (and so a recording) can be: 30 minutes. */
export const MAX_SECONDS = 30 * 60

export type TrackKind = 'audio' | 'drums' | 'bass' | 'keys' | 'inst'

/** Which editor a track opens in: a waveform, a drum grid, a piano roll, or chords and strums. */
export type EditorKind = 'wave' | 'drums' | 'roll' | 'strum'

export type SnapUnit = 'off' | 'bar' | 'beat' | '1/2' | '1/4' | '1/3'

export interface MidiNote {
  id: string
  /** Position and length in beats from the clip start. */
  beat: number
  len: number
  /** MIDI note number; on drum tracks, an index into DRUM_VOICES. */
  pitch: number
  /** 0–1. */
  vel: number
  strum?: 'down' | 'up'
  muted?: boolean
}

/** How a note clip was generated, so it can be generated again with other settings. */
export type Generator = { kind: 'drums'; groove: GrooveRef } | { kind: 'part'; chords: string; style: string; seed: number }

interface ClipBase {
  id: string
  name: string
  /** Seconds from the start of the project. */
  start: number
}

export interface AudioClip extends ClipBase {
  type: 'audio'
  /** Id of the recorded or imported samples. */
  source: string
  /** Seconds into the source where the clip begins. */
  offset: number
  duration: number
  /** Linear gain. */
  gain: number
  fadeIn: number
  fadeOut: number
}

export interface NoteClip extends ClipBase {
  type: 'notes'
  /** Length in beats. */
  beats: number
  notes: MidiNote[]
  gen?: Generator
}

export type Clip = AudioClip | NoteClip

export interface DawTrack {
  id: string
  name: string
  color: string
  kind: TrackKind
  /** Drums: a DrumKit; bass: a BassSound; keys: a KeysSound; instruments: an InstrumentId. */
  sound: string
  /** Octaves up or down for generated instrument parts. */
  octave: number
  /** 0–1.5. */
  volume: number
  /** −1 … 1. */
  pan: number
  mute: boolean
  solo: boolean
  /** Records when the record button is pressed (audio from the microphone, notes from MIDI or the keyboard). */
  armed: boolean
  /** Lane height in pixels. */
  height: number
  effects: EffectSlot[]
  clips: Clip[]
}

export interface Project {
  id: string
  name: string
  bpm: number
  meter: Meter
  tracks: DawTrack[]
  master: number
  loop: { on: boolean; start: number; end: number }
  click: boolean
  countIn: boolean
  snap: SnapUnit
  /** Extra recording-delay correction in milliseconds. */
  latencyMs: number
  created: number
  updated: number
}

export interface Selection {
  start: number
  end: number
  tracks: string[]
}

export const TRACK_COLORS = ['#f2a541', '#7fb2d9', '#8fb58a', '#d98aa6', '#ef6c4a', '#b79ce0', '#e0d27f', '#6fc7c0']

export const KIND_LABEL: Record<TrackKind, string> = { audio: 'Audio', drums: 'Drums', bass: 'Bass', keys: 'Keys', inst: 'Instrument' }

export function newProject(id: string, name = 'Untitled song', now = Date.now()): Project {
  return { id, name, bpm: 100, meter: '4/4', tracks: [], master: 0.9, loop: { on: false, start: 0, end: 8 }, click: false, countIn: true, snap: 'beat', latencyMs: 0, created: now, updated: now }
}

// ── Time ──────────────────────────────────────────────────────

export const beatSeconds = (p: Pick<Project, 'bpm'>) => 60 / p.bpm
export const barSeconds = (p: Pick<Project, 'bpm' | 'meter'>) => METERS[p.meter].beats * beatSeconds(p)
export const beatsPerBar = (p: Pick<Project, 'meter'>) => METERS[p.meter].beats

export const clipDuration = (c: Clip, p: Pick<Project, 'bpm'>) => (c.type === 'audio' ? c.duration : c.beats * beatSeconds(p))
/** What to call a clip on screen: an untouched generated part is named after its chords or groove. */
export function clipTitle(c: Clip): string {
  if (c.type === 'audio' || c.name !== 'Part' || !c.gen) return c.name
  return c.gen.kind === 'drums' ? drumStyle(c.gen.groove.style).name : c.gen.chords
}

export const clipEnd = (c: Clip, p: Pick<Project, 'bpm'>) => c.start + clipDuration(c, p)

/** The end of the last clip, in seconds. */
export function projectEnd(p: Project): number {
  let end = 0
  for (const t of p.tracks) for (const c of t.clips) end = Math.max(end, clipEnd(c, p))
  return end
}

/** Size of one snap step in seconds (0 = no snapping). */
export function snapSeconds(p: Pick<Project, 'bpm' | 'meter' | 'snap'>): number {
  const beat = beatSeconds(p)
  switch (p.snap) {
    case 'bar':
      return barSeconds(p)
    case 'beat':
      return beat
    case '1/2':
      return beat / 2
    case '1/4':
      return beat / 4
    case '1/3':
      return beat / 3
    default:
      return 0
  }
}

export function snapTime(t: number, p: Pick<Project, 'bpm' | 'meter' | 'snap'>): number {
  const s = snapSeconds(p)
  return s ? Math.round(t / s) * s : t
}

export const clampTime = (t: number) => Math.max(0, Math.min(MAX_SECONDS, t))

/** "1:05.250" */
export function formatTime(sec: number): string {
  const neg = sec < 0
  const ms = Math.round(Math.abs(sec) * 1000)
  const m = Math.floor(ms / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  return `${neg ? '-' : ''}${m}:${String(s).padStart(2, '0')}.${String(ms % 1000).padStart(3, '0')}`
}

/** "3.2.1": bar, beat and 16th, counted from 1. */
export function formatBars(sec: number, p: Pick<Project, 'bpm' | 'meter'>): string {
  const beats = Math.max(0, sec) / beatSeconds(p)
  const per = beatsPerBar(p)
  const bar = Math.floor(beats / per) + 1
  const beat = Math.floor(beats % per) + 1
  const sixteenth = Math.floor((beats % 1) * 4) + 1
  return `${bar}.${beat}.${sixteenth}`
}

// ── Tracks ────────────────────────────────────────────────────

/** Which editor suits a track: plucked and strummed instruments get chords and strums. */
export function editorFor(t: Pick<DawTrack, 'kind' | 'sound'>): EditorKind {
  if (t.kind === 'audio') return 'wave'
  if (t.kind === 'drums') return 'drums'
  if (t.kind === 'inst' && ['guitar', 'ukulele', 'banjo', 'mandolin'].includes(instrumentDef(t.sound).voicing)) return 'strum'
  return 'roll'
}

export function defaultSound(kind: TrackKind): string {
  return { audio: '', drums: 'acoustic', bass: 'electric', keys: 'piano', inst: 'acoustic' }[kind]
}

export function trackLabel(kind: TrackKind, sound: string): string {
  if (kind === 'inst') return instrumentDef(sound).name
  return kind === 'audio' ? 'Audio' : KIND_LABEL[kind]
}

export function nextName(label: string, existing: Pick<DawTrack, 'name'>[]): string {
  const taken = new Set(existing.map((t) => t.name))
  if (!taken.has(label)) return label
  let n = 2
  while (taken.has(`${label} ${n}`)) n++
  return `${label} ${n}`
}

export function newTrack(kind: TrackKind, sound: string, existing: DawTrack[], id: string): DawTrack {
  return {
    id,
    name: nextName(trackLabel(kind, sound), existing),
    color: TRACK_COLORS[existing.length % TRACK_COLORS.length],
    kind,
    sound,
    octave: 0,
    volume: 0.8,
    pan: 0,
    mute: false,
    solo: false,
    armed: false,
    height: kind === 'audio' ? 96 : 80,
    effects: [],
    clips: [],
  }
}

/** Lowest and highest note shown in a track's piano roll. */
export function pitchRange(t: Pick<DawTrack, 'kind' | 'sound'>): [number, number] {
  if (t.kind === 'drums') return [0, DRUM_VOICES.length - 1]
  if (t.kind === 'bass') return [28, 64]
  if (t.kind === 'keys') return [36, 96]
  if (t.kind === 'inst') {
    const [lo, hi] = instrumentDef(t.sound).range
    return [Math.max(21, lo - 12), Math.min(108, hi + 12)]
  }
  return [36, 96]
}

/** The playing styles a track's generator offers. */
export function stylesFor(t: Pick<DawTrack, 'kind' | 'sound'>): PartStyle[] {
  if (t.kind === 'bass') return BASS_STYLES
  if (t.kind === 'keys') return KEYS_STYLES
  if (t.kind === 'inst') return instrumentDef(t.sound).styles.map(partStyle)
  return []
}

export function defaultGenerator(t: Pick<DawTrack, 'kind' | 'sound'>): Generator | undefined {
  if (t.kind === 'audio') return undefined
  if (t.kind === 'drums') return { kind: 'drums', groove: { style: DRUM_STYLES[0].id, groove: 0, variation: 0, fill: true, crash: true } }
  return { kind: 'part', chords: 'Am F C G', style: stylesFor(t)[0]?.id ?? '', seed: 1 }
}

/** Every instrument the add-track menu offers, grouped. */
export const INSTRUMENT_MENU: { group: string; items: { kind: TrackKind; sound: string; name: string; about: string }[] }[] = [
  {
    group: 'Record',
    items: [{ kind: 'audio', sound: '', name: 'Audio track', about: 'Record your voice or guitar with the microphone, or import an audio file.' }],
  },
  {
    group: 'Rhythm section',
    items: [
      { kind: 'drums', sound: 'acoustic', name: 'Drums', about: 'A drum grid with dozens of ready grooves.' },
      { kind: 'bass', sound: 'electric', name: 'Bass', about: 'Bass lines from your chords, or play your own in the piano roll.' },
      { kind: 'keys', sound: 'piano', name: 'Keys', about: 'Piano, electric piano, organ, pad and pluck.' },
    ],
  },
  ...[...new Set(INSTRUMENTS.map((i) => i.group))].map((group) => ({
    group,
    items: INSTRUMENTS.filter((i) => i.group === group).map((i) => ({ kind: 'inst' as TrackKind, sound: i.id, name: i.name, about: i.about })),
  })),
]

// ── Generating parts ──────────────────────────────────────────

/**
 * The notes a generator writes into a clip of `bars` bars: a drum groove (with its fill and crash),
 * or a bass, keys or instrument part following the chords. Steps are 16ths; a beat is the tempo beat.
 */
export function generateNotes(t: Pick<DawTrack, 'kind' | 'sound' | 'octave'>, gen: Generator, meter: Meter, bars: number, id: () => string): MidiNote[] {
  const totalBeats = bars * METERS[meter].beats
  if (gen.kind === 'drums') {
    const m = METERS[drumStyle(gen.groove.style).meter]
    return drumLoop(gen.groove, bars)
      .map((h) => ({ id: id(), beat: h.step / m.beatSteps, len: 1 / m.beatSteps, pitch: DRUM_VOICES.indexOf(h.voice), vel: h.vel }))
      .filter((n) => n.beat < totalBeats)
  }
  const spans = chordSpans(gen.chords, meter, bars)
  if (!spans.length) return []
  const per = METERS[meter].beatSteps
  const events = t.kind === 'bass' ? bassLine(gen.style, spans, meter, gen.seed) : t.kind === 'keys' ? keysPart(gen.style, spans, meter, gen.seed) : instrumentPart(t.sound as InstrumentId, gen.style, spans, meter, gen.seed, t.octave)
  return events.flatMap((e) => e.midis.map((pitch) => ({ id: id(), beat: e.step / per, len: e.len / per, pitch, vel: e.vel, ...(e.strum ? { strum: e.strum } : {}), ...(e.muted ? { muted: true } : {}) })))
}

export const drumVoiceOf = (pitch: number): DrumVoice => DRUM_VOICES[Math.max(0, Math.min(DRUM_VOICES.length - 1, Math.round(pitch)))]

/** A chord or note to play: notes that start together on a strummed instrument become one strum. */
export interface PlayEvent {
  beat: number
  len: number
  midis: number[]
  vel: number
  strum?: 'down' | 'up'
  muted?: boolean
}

export function groupNotes(notes: MidiNote[], strummed: boolean): PlayEvent[] {
  if (!strummed) return notes.map((n) => ({ beat: n.beat, len: n.len, midis: [n.pitch], vel: n.vel }))
  const byBeat = new Map<number, MidiNote[]>()
  for (const n of notes) {
    const key = Math.round(n.beat * 960)
    byBeat.set(key, [...(byBeat.get(key) ?? []), n])
  }
  return [...byBeat.values()]
    .map((group) => ({
      beat: group[0].beat,
      len: Math.max(...group.map((n) => n.len)),
      midis: group.map((n) => n.pitch).sort((a, b) => a - b),
      vel: Math.max(...group.map((n) => n.vel)),
      strum: group.find((n) => n.strum)?.strum,
      muted: group.every((n) => n.muted) || undefined,
    }))
    .sort((a, b) => a.beat - b.beat)
}

// ── Clip editing ──────────────────────────────────────────────

const MIN_CLIP = 0.01

/** Splits a clip at a project time; null when the time is not inside it. */
export function splitClip(c: Clip, at: number, p: Pick<Project, 'bpm'>, id: () => string): [Clip, Clip] | null {
  const end = clipEnd(c, p)
  if (at <= c.start + MIN_CLIP || at >= end - MIN_CLIP) return null
  if (c.type === 'audio') {
    const d = at - c.start
    return [
      { ...c, duration: d, fadeOut: 0 },
      { ...c, id: id(), start: at, offset: c.offset + d, duration: c.duration - d, fadeIn: 0 },
    ]
  }
  const b = (at - c.start) / beatSeconds(p)
  const left = c.notes.filter((n) => n.beat < b).map((n) => (n.beat + n.len > b ? { ...n, len: b - n.beat } : n))
  const right = c.notes.filter((n) => n.beat >= b).map((n) => ({ ...n, id: id(), beat: n.beat - b }))
  return [
    { ...c, beats: b, notes: left },
    { ...c, id: id(), start: at, beats: c.beats - b, notes: right },
  ]
}

/** Moves a clip's left edge to `to` (seconds), keeping its content where it is. */
export function trimStart(c: Clip, to: number, p: Pick<Project, 'bpm'>): Clip {
  const end = clipEnd(c, p)
  if (c.type === 'audio') {
    const start = Math.max(c.start - c.offset, Math.min(end - MIN_CLIP, Math.max(0, to)))
    const d = start - c.start
    return { ...c, start, offset: c.offset + d, duration: c.duration - d, fadeIn: Math.min(c.fadeIn, c.duration - d) }
  }
  const spb = beatSeconds(p)
  const start = Math.min(end - spb / 4, Math.max(0, to))
  const db = (start - c.start) / spb
  const notes = c.notes
    .map((n) => ({ ...n, beat: n.beat - db }))
    .filter((n) => n.beat + n.len > 0)
    .map((n) => (n.beat < 0 ? { ...n, len: n.len + n.beat, beat: 0 } : n))
  return { ...c, start, beats: c.beats - db, notes }
}

/** Moves a clip's right edge to `to` (seconds). Audio can't run past the end of its recording. */
export function trimEnd(c: Clip, to: number, p: Pick<Project, 'bpm'>, sourceSeconds = Infinity): Clip {
  if (c.type === 'audio') {
    const duration = Math.max(MIN_CLIP, Math.min(sourceSeconds - c.offset, to - c.start))
    return { ...c, duration, fadeOut: Math.min(c.fadeOut, duration) }
  }
  const spb = beatSeconds(p)
  const beats = Math.max(0.25, (to - c.start) / spb)
  const notes = c.notes.filter((n) => n.beat < beats).map((n) => (n.beat + n.len > beats ? { ...n, len: beats - n.beat } : n))
  return { ...c, beats, notes }
}

/** Splits every clip of a track at `at`. */
function splitTrackAt(clips: Clip[], at: number, p: Pick<Project, 'bpm'>, id: () => string): Clip[] {
  return clips.flatMap((c) => splitClip(c, at, p, id) ?? [c])
}

/**
 * Removes the time between `from` and `to` from a track. With `ripple`, everything after the
 * range moves left to close the gap (Delete / Cut); without, a silent gap is left (Silence).
 */
export function removeRange(clips: Clip[], from: number, to: number, p: Pick<Project, 'bpm'>, ripple: boolean, id: () => string): Clip[] {
  if (to <= from) return clips
  const cut = splitTrackAt(splitTrackAt(clips, from, p, id), to, p, id)
  const eps = 1e-6
  return cut
    .filter((c) => !(c.start >= from - eps && clipEnd(c, p) <= to + eps))
    .map((c) => (ripple && c.start >= to - eps ? { ...c, start: c.start - (to - from) } : c))
}

/** The parts of a track's clips inside a time range, positioned from the start of the range. */
export function copyRange(clips: Clip[], from: number, to: number, p: Pick<Project, 'bpm'>, id: () => string): Clip[] {
  if (to <= from) return []
  const eps = 1e-6
  return splitTrackAt(splitTrackAt(clips, from, p, id), to, p, id)
    .filter((c) => c.start >= from - eps && clipEnd(c, p) <= to + eps)
    .map((c) => ({ ...c, id: id(), start: c.start - from }))
}

/** Inserts clips at `at`: everything after moves right by `length` (like pasting in a text editor). */
export function insertClips(clips: Clip[], pasted: Clip[], at: number, length: number, p: Pick<Project, 'bpm'>, id: () => string): Clip[] {
  const eps = 1e-6
  const moved = splitTrackAt(clips, at, p, id).map((c) => (c.start >= at - eps ? { ...c, start: c.start + length } : c))
  return [...moved, ...pasted.map((c) => ({ ...c, id: id(), start: c.start + at }))].sort((a, b) => a.start - b.start)
}

/** Whether clips copied from one track kind can go on another. */
export function compatible(from: TrackKind, to: TrackKind): boolean {
  if (from === 'audio' || to === 'audio') return from === to
  return (from === 'drums') === (to === 'drums')
}

// ── Note editing ──────────────────────────────────────────────

/** Snaps note starts (and lengths, at least one grid step) to a grid in beats. */
export function quantize(notes: MidiNote[], grid: number, strength = 1): MidiNote[] {
  if (grid <= 0) return notes
  return notes.map((n) => {
    const target = Math.round(n.beat / grid) * grid
    const beat = n.beat + (target - n.beat) * strength
    const len = Math.max(grid, Math.round(n.len / grid) * grid)
    return { ...n, beat: Math.max(0, beat), len }
  })
}

export function transpose(notes: MidiNote[], semis: number, range: [number, number]): MidiNote[] {
  return notes.map((n) => ({ ...n, pitch: Math.max(range[0], Math.min(range[1], n.pitch + semis)) }))
}

/** The note at a beat and pitch, if any (the latest-starting one wins). */
export function noteAt(notes: MidiNote[], beat: number, pitch: number): MidiNote | undefined {
  return [...notes].reverse().find((n) => n.pitch === pitch && beat >= n.beat && beat < n.beat + n.len)
}

// ── Undo history ──────────────────────────────────────────────

export interface History {
  past: Project[]
  future: Project[]
}

export const HISTORY_LIMIT = 100

export function pushHistory(h: History, before: Project): History {
  return { past: [...h.past, before].slice(-HISTORY_LIMIT), future: [] }
}

export function undo(h: History, current: Project): { h: History; project: Project } | null {
  const prev = h.past[h.past.length - 1]
  if (!prev) return null
  return { h: { past: h.past.slice(0, -1), future: [current, ...h.future] }, project: prev }
}

export function redo(h: History, current: Project): { h: History; project: Project } | null {
  const next = h.future[0]
  if (!next) return null
  return { h: { past: [...h.past, current], future: h.future.slice(1) }, project: next }
}

/** Every recording a project uses (the rest can be deleted from storage). */
export function usedSources(projects: Project[]): Set<string> {
  const out = new Set<string>()
  for (const p of projects) for (const t of p.tracks) for (const c of t.clips) if (c.type === 'audio') out.add(c.source)
  return out
}
