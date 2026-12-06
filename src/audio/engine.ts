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
  const { ctx } = audio()
  const t = ctx.currentTime + 0.02
  midis.forEach((m, i) => playNote(m, t + i * spacing, 0.45))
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

/** Play a sequence of notes at a tempo; calls onStep(i) in sync. Returns a stop function. */
export function playSequence(midis: number[], bpm: number, onStep?: (i: number) => void, perBeat = 2): () => void {
  const { ctx } = audio()
  const step = 60 / bpm / perBeat
  const t0 = ctx.currentTime + 0.05
  const timers: number[] = []
  const sources: AudioBufferSourceNode[] = []
  midis.forEach((m, i) => {
    sources.push(playNote(m, t0 + i * step, 0.55))
    timers.push(window.setTimeout(() => onStep?.(i), (0.05 + i * step) * 1000))
  })
  timers.push(window.setTimeout(() => onStep?.(-1), (0.05 + midis.length * step + 0.3) * 1000))
  return () => {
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
