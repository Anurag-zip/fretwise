// Sample processing for the Studio's audio editing (Amplify, Normalize, Fade, Reverse…) and the
// waveform overview. Plain Float32Arrays in, new arrays out: the originals are never changed, so
// undo can keep pointing at them. Tested in dsp.test.ts.

export type Channels = Float32Array[]

export const dbToGain = (db: number) => 10 ** (db / 20)
export const gainToDb = (g: number) => (g > 0 ? 20 * Math.log10(g) : -Infinity)

/** The largest absolute sample value. */
export function peak(chs: Channels, from = 0, to = Infinity): number {
  let p = 0
  for (const ch of chs) {
    const end = Math.min(ch.length, to)
    for (let i = Math.max(0, from); i < end; i++) {
      const v = Math.abs(ch[i])
      if (v > p) p = v
    }
  }
  return p
}

/** A copy of frames `from`…`to` of every channel. */
export function slice(chs: Channels, from: number, to: number): Channels {
  return chs.map((ch) => ch.slice(Math.max(0, from), Math.min(ch.length, to)))
}

export type Process = 'amplify' | 'normalize' | 'fadeIn' | 'fadeOut' | 'reverse' | 'invert' | 'silence'

export const PROCESSES: { id: Process; name: string; about: string }[] = [
  { id: 'amplify', name: 'Amplify', about: 'Makes the selection louder or quieter by a number of decibels.' },
  { id: 'normalize', name: 'Normalize', about: 'Raises the selection so its loudest peak reaches the target level.' },
  { id: 'fadeIn', name: 'Fade in', about: 'Starts silent and rises to full volume across the selection.' },
  { id: 'fadeOut', name: 'Fade out', about: 'Falls smoothly to silence across the selection.' },
  { id: 'reverse', name: 'Reverse', about: 'Plays the selection backwards.' },
  { id: 'invert', name: 'Invert', about: 'Flips the waveform upside down (useful to fix phase problems).' },
  { id: 'silence', name: 'Silence', about: 'Replaces the selection with silence, keeping its length.' },
]

/**
 * Applies a process to frames `from`…`to` and returns new channels. `amount` is the gain in dB
 * for Amplify and the target peak in dB for Normalize.
 */
export function processRange(chs: Channels, from: number, to: number, kind: Process, amount = 0): Channels {
  const a = Math.max(0, Math.floor(from))
  const out = chs.map((ch) => new Float32Array(ch))
  const b = Math.min(out[0]?.length ?? 0, Math.ceil(to))
  const n = b - a
  if (n <= 0) return out
  let gain = 1
  if (kind === 'amplify') gain = dbToGain(amount)
  if (kind === 'normalize') {
    const p = peak(chs, a, b)
    gain = p > 0 ? dbToGain(amount) / p : 1
  }
  for (const ch of out) {
    switch (kind) {
      case 'amplify':
      case 'normalize':
        for (let i = a; i < b; i++) ch[i] = clamp(ch[i] * gain)
        break
      case 'fadeIn':
        for (let i = 0; i < n; i++) ch[a + i] *= i / n
        break
      case 'fadeOut':
        for (let i = 0; i < n; i++) ch[a + i] *= 1 - (i + 1) / n
        break
      case 'reverse':
        ch.subarray(a, b).reverse()
        break
      case 'invert':
        for (let i = a; i < b; i++) ch[i] = -ch[i]
        break
      case 'silence':
        ch.fill(0, a, b)
        break
    }
  }
  return out
}

const clamp = (v: number) => (v > 1 ? 1 : v < -1 ? -1 : v)

/** Minimum and maximum of every `bucket` frames (all channels together), for drawing waveforms fast. */
export interface Peaks {
  bucket: number
  min: Float32Array
  max: Float32Array
}

export function buildPeaks(chs: Channels, bucket = 256): Peaks {
  const frames = chs[0]?.length ?? 0
  const n = Math.ceil(frames / bucket)
  const min = new Float32Array(n)
  const max = new Float32Array(n)
  for (let k = 0; k < n; k++) {
    let lo = 0
    let hi = 0
    const end = Math.min(frames, (k + 1) * bucket)
    for (const ch of chs)
      for (let i = k * bucket; i < end; i++) {
        const v = ch[i]
        if (v < lo) lo = v
        if (v > hi) hi = v
      }
    min[k] = lo
    max[k] = hi
  }
  return { bucket, min, max }
}

/** Min/max over frames `from`…`to` using the precomputed buckets. */
export function rangePeak(p: Peaks, from: number, to: number): [number, number] {
  const a = Math.max(0, Math.floor(from / p.bucket))
  const b = Math.min(p.min.length, Math.max(a + 1, Math.ceil(to / p.bucket)))
  let lo = 0
  let hi = 0
  for (let k = a; k < b; k++) {
    if (p.min[k] < lo) lo = p.min[k]
    if (p.max[k] > hi) hi = p.max[k]
  }
  return [lo, hi]
}

/**
 * Appends incoming audio blocks into fixed-size chunks, so a 30-minute recording never needs
 * one giant array to grow (and copy) while it records.
 */
export class ChunkWriter {
  private chunks: Float32Array[] = []
  private fill = 0
  frames = 0

  private chunkFrames: number
  private maxFrames: number

  constructor(chunkFrames: number, maxFrames: number) {
    this.chunkFrames = chunkFrames
    this.maxFrames = maxFrames
  }

  /** Adds samples; returns false once the maximum length is reached. */
  push(data: Float32Array): boolean {
    let i = 0
    while (i < data.length && this.frames < this.maxFrames) {
      if (!this.chunks.length || this.fill === this.chunkFrames) {
        this.chunks.push(new Float32Array(this.chunkFrames))
        this.fill = 0
      }
      const cur = this.chunks[this.chunks.length - 1]
      const n = Math.min(data.length - i, this.chunkFrames - this.fill, this.maxFrames - this.frames)
      cur.set(data.subarray(i, i + n), this.fill)
      this.fill += n
      this.frames += n
      i += n
    }
    return this.frames < this.maxFrames
  }

  /** Everything recorded, as one array. */
  toArray(): Float32Array {
    const out = new Float32Array(this.frames)
    let at = 0
    for (const c of this.chunks) {
      const n = Math.min(c.length, this.frames - at)
      out.set(c.subarray(0, n), at)
      at += n
    }
    return out
  }
}
