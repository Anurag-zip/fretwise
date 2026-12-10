// The looper session: tempo, loop length, chords and the tracks, as plain data (saved to IndexedDB).

import type { EffectParams, EffectType } from './effects'
import type { BassSound, DrumKit, KeysSound } from './instruments'
import { drumStyle, loopSeconds, METERS, type GrooveRef, type Meter } from '../../theory/loopKit'
import { instrumentDef, type InstrumentId } from '../../theory/loopParts'

export type TrackKind = 'audio' | 'drums' | 'bass' | 'keys' | 'inst'

export interface EffectSlot {
  id: string
  type: EffectType
  on: boolean
  params: EffectParams
}

interface TrackBase {
  id: string
  name: string
  color: string
  /** 0–1.5. */
  volume: number
  /** −1 (left) … 1 (right). */
  pan: number
  mute: boolean
  solo: boolean
  effects: EffectSlot[]
}

export interface AudioTrack extends TrackBase {
  kind: 'audio'
  /** One loop of mono samples per recorded pass; overdubs add layers. */
  layers: Float32Array[]
  sampleRate: number
}
export interface DrumTrack extends TrackBase {
  kind: 'drums'
  groove: GrooveRef
  kit: DrumKit
}
export interface BassTrack extends TrackBase {
  kind: 'bass'
  style: string
  sound: BassSound
  seed: number
}
export interface KeysTrack extends TrackBase {
  kind: 'keys'
  style: string
  sound: KeysSound
  seed: number
}
/** Guitars, ukulele, strings, mallets, synths…: see INSTRUMENTS in theory/loopParts.ts. */
export interface InstrumentTrack extends TrackBase {
  kind: 'inst'
  instrument: InstrumentId
  style: string
  seed: number
  /** Octaves up (+) or down (−). */
  octave: number
}
export type Track = AudioTrack | DrumTrack | BassTrack | KeysTrack | InstrumentTrack

export interface Session {
  bpm: number
  meter: Meter
  bars: number
  /** Chords the bass and keys follow, e.g. "Am F C G". */
  chords: string
  tracks: Track[]
  /** Click on every beat while playing or recording. */
  click: boolean
  /** One bar of clicks before recording starts. */
  countIn: boolean
  /** The first recording: free length (you decide when it ends) or a set number of bars at the tempo. */
  firstLoop: 'free' | 'bars'
  /** Extra recording-delay correction, in milliseconds. */
  latencyMs: number
  master: number
}

export const DEFAULT_SESSION: Session = {
  bpm: 90,
  meter: '4/4',
  bars: 4,
  chords: 'Am F C G',
  tracks: [],
  click: false,
  countIn: true,
  firstLoop: 'free',
  latencyMs: 0,
  master: 0.9,
}

export const TRACK_COLORS = ['#f2a541', '#7fb2d9', '#8fb58a', '#d98aa6', '#ef6c4a', '#b79ce0', '#e0d27f', '#6fc7c0']

export const KIND_LABEL: Record<TrackKind, string> = { audio: 'Recording', drums: 'Drums', bass: 'Bass', keys: 'Keys', inst: 'Instrument' }

/** What to add: a kind, plus the instrument or drum style for presets like "Ukulele" or "Percussion". */
export interface TrackSpec {
  kind: TrackKind
  instrument?: InstrumentId
  /** Drum style for a drum track. */
  drumStyle?: string
  /** Name prefix ("Percussion"); defaults to the kind or instrument. */
  label?: string
}

/** The next free name: "Drums 1", "Drums 2"… (counting past the highest number in use). */
export function nextName(label: string, existing: Track[]): string {
  const prefix = `${label} `
  const used = existing.map((t) => (t.name.startsWith(prefix) ? Number(t.name.slice(prefix.length)) : NaN)).filter(Number.isInteger)
  return `${prefix}${Math.max(0, ...used) + 1}`
}

/** A new track, named and coloured after the tracks already there. */
export function newTrack(spec: TrackSpec | TrackKind, existing: Track[], id: string): Track {
  const sp = typeof spec === 'string' ? { kind: spec } : spec
  const kind = sp.kind
  const inst = instrumentDef(sp.instrument ?? 'acoustic')
  const label = sp.label ?? (kind === 'inst' ? inst.name : KIND_LABEL[kind])
  const base = { id, name: nextName(label, existing), color: TRACK_COLORS[existing.length % TRACK_COLORS.length], volume: kind === 'audio' ? 1 : 0.8, pan: 0, mute: false, solo: false, effects: [] }
  switch (kind) {
    case 'audio':
      return { ...base, kind, layers: [], sampleRate: 48000 }
    case 'drums':
      // a kit gets a fill at the end of the loop; a percussion preset (layered on top) doesn't
      return { ...base, kind, groove: { style: drumStyle(sp.drumStyle ?? 'pop').id, groove: 0, variation: 0, fill: !sp.drumStyle, crash: false }, kit: 'acoustic' }
    case 'bass':
      return { ...base, kind, style: 'eighths', sound: 'electric', seed: 1 }
    case 'keys':
      return { ...base, kind, style: 'pad', sound: 'epiano', seed: 1 }
    case 'inst':
      return { ...base, kind, instrument: inst.id, style: inst.styles[0], seed: 1, octave: 0 }
  }
}

export const hasRecordings = (s: Session) => s.tracks.some((t) => t.kind === 'audio' && t.layers.length > 0)

/** The loop is fixed once something is recorded or a part plays: then every recording is one loop long. */
export const loopIsSet = (s: Session) => s.tracks.some((t) => t.kind !== 'audio' || t.layers.length > 0)

export const sessionLoopSeconds = (s: Session) => loopSeconds(s.bars, s.meter, s.bpm)

/**
 * Tempo and bar count for a free recording of `seconds`: the number of bars that puts the tempo
 * closest to 100 BPM (between 60 and 180). The tempo is exact, so the parts fit the recording.
 */
export function fitTempo(seconds: number, meter: Meter): { bpm: number; bars: number } {
  const beats = METERS[meter].beats
  const options = [1, 2, 4, 8, 16, 32].map((bars) => ({ bars, bpm: (bars * beats * 60) / seconds }))
  // distance from the 60–180 range first, then from 100 BPM
  const score = (o: { bpm: number }) => Math.max(0, 60 - o.bpm, o.bpm - 180) * 1000 + Math.abs(o.bpm - 100)
  return options.reduce((best, o) => (score(o) < score(best) ? o : best))
}

/** Mixes the layers of a recording into one loop. */
export function mixLayers(layers: Float32Array[]): Float32Array {
  const len = Math.max(0, ...layers.map((l) => l.length))
  const out = new Float32Array(len)
  for (const l of layers) for (let i = 0; i < l.length; i++) out[i] += l[i]
  return out
}

/** Peak level per column, for drawing a waveform. */
export function peaks(samples: Float32Array, columns: number): number[] {
  const per = Math.max(1, Math.floor(samples.length / columns))
  return Array.from({ length: columns }, (_, c) => {
    let m = 0
    for (let i = c * per; i < Math.min(samples.length, (c + 1) * per); i++) m = Math.max(m, Math.abs(samples[i]))
    return m
  })
}
