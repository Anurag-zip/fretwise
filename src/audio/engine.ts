// Shared Web Audio context + a Karplus–Strong plucked-string synth.
import { midiToFreq } from '../theory/notes'

let ctx: AudioContext | null = null
let master: GainNode | null = null

export function audio(): { ctx: AudioContext; out: GainNode } {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = 0.8
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return { ctx, out: master! }
}

const cache = new Map<number, AudioBuffer>()

/** Render a plucked string at `midi` into a buffer (cached). */
function pluckBuffer(midi: number): AudioBuffer {
  const { ctx } = audio()
  const hit = cache.get(midi)
  if (hit) return hit
  const sr = ctx.sampleRate
  const freq = midiToFreq(midi)
  const dur = 2.2
  const buf = ctx.createBuffer(1, Math.floor(sr * dur), sr)
  const data = buf.getChannelData(0)
  const period = Math.max(2, Math.round(sr / freq))
  const ring = new Float32Array(period)
  // pick-like excitation: filtered noise burst
  let prev = 0
  for (let i = 0; i < period; i++) {
    const n = Math.random() * 2 - 1
    prev = prev * 0.5 + n * 0.5
    ring[i] = prev
  }
  // decay a little faster for high notes so they don't ring forever
  const damping = 0.996 - Math.min(0.006, (freq / 2000) * 0.006)
  let idx = 0
  for (let i = 0; i < data.length; i++) {
    const next = (idx + 1) % period
    const v = ring[idx]
    ring[idx] = damping * 0.5 * (v + ring[next])
    data[i] = v
    idx = next
  }
  // tiny fade-in/out to avoid clicks
  for (let i = 0; i < 64; i++) data[i] *= i / 64
  for (let i = 0; i < 512; i++) data[data.length - 1 - i] *= i / 512
  cache.set(midi, buf)
  return buf
}

/** Play a guitar-ish note. `when` is AudioContext time (defaults to now). */
export function playNote(midi: number, when?: number, gain = 0.6): AudioBufferSourceNode {
  const { ctx, out } = audio()
  const src = ctx.createBufferSource()
  src.buffer = pluckBuffer(midi)
  const g = ctx.createGain()
  g.gain.value = gain
  src.connect(g).connect(out)
  src.start(when ?? ctx.currentTime)
  return src
}

/** Strum a chord low→high with a small delay between strings. */
export function strum(midis: number[], spacing = 0.035) {
  strumAt(midis, audio().ctx.currentTime + 0.02, spacing)
}

/** Strum a chord at an exact AudioContext time. Returns the sources so they can be stopped. */
export function strumAt(midis: number[], when: number, spacing = 0.035, gain = 0.45): AudioBufferSourceNode[] {
  return midis.map((m, i) => playNote(m, when + i * spacing, gain))
}

/** A clean sine reference tone (for the tuner). Returns a stop function. */
export function referenceTone(freq: number, seconds = 2.5): () => void {
  const { ctx, out } = audio()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = freq
  const t = ctx.currentTime
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(0.3, t + 0.03)
  g.gain.setValueAtTime(0.3, t + seconds - 0.3)
  g.gain.linearRampToValueAtTime(0, t + seconds)
  osc.connect(g).connect(out)
  osc.start(t)
  osc.stop(t + seconds)
  return () => {
    try {
      g.gain.cancelScheduledValues(ctx.currentTime)
      g.gain.setValueAtTime(0, ctx.currentTime)
      osc.stop()
    } catch {
      /* already stopped */
    }
  }
}

/** A short metronome-style click at AudioContext time `when`. */
function clickAt(when: number, accent: boolean, volume = 0.6): OscillatorNode {
  const { ctx, out } = audio()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.frequency.value = accent ? 1600 : 1000
  g.gain.setValueAtTime(0.0001, when)
  g.gain.exponentialRampToValueAtTime(volume, when + 0.002)
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05)
  osc.connect(g).connect(out)
  osc.start(when)
  osc.stop(when + 0.06)
  return osc
}

export interface SequenceOptions {
  /** Beats of click before the first note. */
  countIn?: number
  /** Click on every beat while playing (accent on the first beat of each bar). */
  click?: boolean
  /** Beats per bar for the click accent (default 4). */
  beatsPerBar?: number
  /** Don't sound the notes, only the click and onStep callbacks (for playing along). */
  mute?: boolean
  /** Start again from the first note (without a count-in) instead of stopping. */
  loop?: boolean
  /**
   * Called as each slot is scheduled, with its exact AudioContext time, to add sounds
   * in perfect sync (e.g. backing chords). Return the sources so stop() can silence them.
   */
  onSchedule?: (i: number, when: number) => AudioScheduledSourceNode[] | void
}

/** One slot of a sequence: a note, notes struck together, or a rest (null). */
export type SequenceSlot = number | number[] | null

/**
 * Play a sequence of notes, `perBeat` notes per beat; calls onStep(i) in sync
 * and onStep(-1) at the end. `bpm` may be a function: it is read before every
 * note, so tempo changes take effect while playing. Returns a stop function.
 */
export function playSequence(
  midis: SequenceSlot[],
  bpm: number | (() => number),
  onStep?: (i: number) => void,
  perBeat = 2,
  opts: SequenceOptions = {},
): () => void {
  const { ctx } = audio()
  const tempo = typeof bpm === 'function' ? bpm : () => bpm
  const timers: number[] = []
  const sources: AudioScheduledSourceNode[] = []
  // slots < 0 are the count-in; one slot per note
  const lead = (opts.countIn ?? 0) * perBeat
  let slot = -lead
  let next = ctx.currentTime + 0.05
  const at = (when: number, fn: () => void) => timers.push(window.setTimeout(fn, Math.max(0, (when - ctx.currentTime) * 1000)))

  // lookahead scheduler: every 25 ms, queue whatever falls in the next 120 ms
  const schedule = () => {
    while (slot < midis.length && next < ctx.currentTime + 0.12) {
      const onBeat = (slot + lead) % perBeat === 0
      const beatNo = Math.floor((slot + lead) / perBeat)
      if (slot < 0) {
        if (onBeat) sources.push(clickAt(next, beatNo === 0))
      } else {
        const i = slot
        if (opts.click && onBeat) sources.push(clickAt(next, slot % (perBeat * (opts.beatsPerBar ?? 4)) === 0, 0.45))
        const m = midis[i]
        if (!opts.mute && m !== null) for (const n of Array.isArray(m) ? m : [m]) sources.push(playNote(n, next, Array.isArray(m) ? 0.4 : 0.55))
        const extra = opts.onSchedule?.(i, next)
        if (extra) sources.push(...extra)
        at(next, () => onStep?.(i))
      }
      slot++
      next += 60 / tempo() / perBeat
      if (opts.loop && midis.length > 0 && slot >= midis.length) slot = 0
    }
    // keep the list of scheduled sources short while looping
    if (sources.length > 400) sources.splice(0, sources.length - 200)
    if (slot >= midis.length) {
      clearInterval(timer)
      at(next + 0.3, () => onStep?.(-1))
    }
  }
  const timer = window.setInterval(schedule, 25)
  schedule()

  return () => {
    clearInterval(timer)
    timers.forEach(clearTimeout)
    onStep?.(-1)
    for (const s of sources) {
      try {
        s.stop()
      } catch {
        /* not started yet / already done */
      }
    }
  }
}
