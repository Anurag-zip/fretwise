// Sounds for the looper's extra instruments (see theory/loopParts.ts). Plucked strings are
// Karplus–Strong models rendered once per note; everything else is built from oscillators and
// filters. Every function takes any BaseAudioContext (live or offline) and returns its sources.

import type { InstrumentId } from '../../theory/loopParts'
import { distortionCurve } from './effects'

type Sources = AudioScheduledSourceNode[]

export interface VoiceNote {
  midis: number[]
  /** Seconds the note or chord should sound. */
  dur: number
  vel: number
  strum?: 'down' | 'up'
  muted?: boolean
}

const freq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

// ── Plucked strings ───────────────────────────────────────────

interface Pluck {
  /** Seconds rendered. */
  length: number
  /** Loss per period (closer to 1 rings longer). */
  damping: number
  /** 0 = soft, dark pluck … 1 = bright pick. */
  bright: number
  gain: number
}

const PLUCKS: Partial<Record<InstrumentId, Pluck>> = {
  acoustic: { length: 2.2, damping: 0.996, bright: 0.75, gain: 0.36 },
  nylon: { length: 2.2, damping: 0.995, bright: 0.35, gain: 0.6 },
  electric: { length: 2, damping: 0.997, bright: 0.55, gain: 0.5 },
  crunch: { length: 2, damping: 0.998, bright: 0.6, gain: 0.35 },
  ukulele: { length: 1.4, damping: 0.993, bright: 0.65, gain: 0.5 },
  banjo: { length: 1, damping: 0.989, bright: 0.95, gain: 0.5 },
  mandolin: { length: 1.2, damping: 0.992, bright: 0.85, gain: 0.4 },
  harp: { length: 2.5, damping: 0.998, bright: 0.3, gain: 0.55 },
}

const pluckCache = new Map<string, AudioBuffer>()

/** One plucked note, rendered once per instrument, note and sample rate. */
function pluckBuffer(id: InstrumentId, p: Pluck, midi: number, sampleRate: number): AudioBuffer {
  const key = `${id}:${midi}:${sampleRate}`
  const hit = pluckCache.get(key)
  if (hit) return hit
  const buf = new AudioBuffer({ length: Math.floor(sampleRate * p.length), sampleRate, numberOfChannels: 1 })
  const data = buf.getChannelData(0)
  const f = freq(midi)
  const period = Math.max(2, Math.round(sampleRate / f))
  const ring = new Float32Array(period)
  let prev = 0
  for (let i = 0; i < period; i++) {
    prev = prev * (1 - p.bright) + (Math.random() * 2 - 1) * p.bright
    ring[i] = prev
  }
  const damping = p.damping - Math.min(0.006, (f / 2000) * 0.006)
  for (let i = 0, idx = 0; i < data.length; i++) {
    const next = (idx + 1) % period
    const v = ring[idx]
    ring[idx] = damping * 0.5 * (v + ring[next])
    data[i] = v
    idx = next
  }
  for (let i = 0; i < 64; i++) data[i] *= i / 64
  for (let i = 0; i < 512; i++) data[data.length - 1 - i] *= i / 512
  pluckCache.set(key, buf)
  return buf
}

/** Renders the notes a part will use ahead of time, so the first loop doesn't stutter. */
export function warmUp(instrument: InstrumentId, midis: Iterable<number>, sampleRate: number) {
  const p = PLUCKS[instrument]
  if (p) for (const m of midis) pluckBuffer(instrument, p, m, sampleRate)
}

function playPlucked(ctx: BaseAudioContext, dest: AudioNode, id: InstrumentId, p: Pluck, n: VoiceNote, when: number): Sources {
  const order = n.strum === 'up' ? [...n.midis].reverse() : n.midis
  // a strum takes ~10 ms per string; a picked chord (no strum) sounds together
  const spacing = n.strum ? (n.dur < 0.2 ? 0.006 : 0.012) : 0
  let out: AudioNode = dest
  if (id === 'crunch') {
    // the whole chord through one amp, so power chords growl together
    const drive = ctx.createGain()
    drive.gain.value = 2.5
    const shaper = ctx.createWaveShaper()
    shaper.curve = distortionCurve(0.7, 'crunch')
    shaper.oversample = '2x'
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 3600
    const level = ctx.createGain()
    level.gain.value = 0.35
    drive.connect(shaper).connect(tone).connect(level).connect(dest)
    out = drive
  } else if (id === 'electric') {
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = 3200
    tone.connect(dest)
    out = tone
  } else if (id === 'banjo') {
    const twang = ctx.createBiquadFilter()
    twang.type = 'highpass'
    twang.frequency.value = 220
    twang.connect(dest)
    out = twang
  }
  const sources: Sources = []
  order.forEach((m, i) => {
    const start = when + i * spacing
    const buf = pluckBuffer(id, p, m, ctx.sampleRate)
    const courses = id === 'mandolin' ? [0, 1] : [0]
    for (const c of courses) {
      const src = ctx.createBufferSource()
      src.buffer = buf
      if (c) src.detune.value = 5
      const g = ctx.createGain()
      const peak = n.vel * p.gain * (n.muted ? 0.8 : 1) * (c ? 0.6 : 1)
      g.gain.setValueAtTime(peak, start + c * 0.004)
      // muted strums die at once; other notes ring until the next one (then a short release)
      const stopAt = n.muted ? start + 0.035 : start + Math.max(0.08, n.dur)
      g.gain.setTargetAtTime(0.0001, stopAt, n.muted ? 0.008 : 0.06)
      src.connect(g).connect(out)
      src.start(start + c * 0.004)
      src.stop(Math.min(start + buf.duration, stopAt + 0.4))
      sources.push(src)
    }
  })
  return sources
}

// ── Oscillator instruments ────────────────────────────────────

function playSynth(ctx: BaseAudioContext, dest: AudioNode, id: InstrumentId, midi: number, when: number, dur: number, vel: number): Sources {
  const f = freq(midi)
  const out = ctx.createGain()
  out.connect(dest)
  const oscs: OscillatorNode[] = []
  const osc = (type: OscillatorType, hz: number, gain: number, to: AudioNode = out, detune = 0) => {
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.value = hz
    o.detune.value = detune
    const g = ctx.createGain()
    g.gain.value = gain
    o.connect(g).connect(to)
    oscs.push(o)
    return o
  }
  /** Gentle vibrato after `delay` seconds. */
  const vibrato = (targets: OscillatorNode[], cents: number, delay: number) => {
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 5.2
    const depth = ctx.createGain()
    depth.gain.setValueAtTime(0, when)
    depth.gain.linearRampToValueAtTime(cents, when + delay + 0.3)
    lfo.connect(depth)
    targets.forEach((t) => depth.connect(t.detune))
    oscs.push(lfo)
  }
  /** Attack–hold–release envelope on `out`. */
  const ahr = (peak: number, attack: number, release: number) => {
    out.gain.setValueAtTime(0.0001, when)
    out.gain.linearRampToValueAtTime(peak, when + attack)
    out.gain.setValueAtTime(peak, when + Math.max(attack, dur))
    out.gain.setTargetAtTime(0.0001, when + Math.max(attack, dur), release / 3)
    return release
  }
  /** Struck: instant attack, exponential decay, cut at the end. */
  const struck = (peak: number, tau: number, ring: number) => {
    out.gain.setValueAtTime(0.0001, when)
    out.gain.linearRampToValueAtTime(peak, when + 0.003)
    out.gain.setTargetAtTime(0.0001, when + 0.004, tau)
    out.gain.setTargetAtTime(0.0001, when + dur + ring, 0.05)
    return Math.min(tau * 5, dur + ring + 0.2)
  }
  const v = vel * 0.2
  let tail: number
  switch (id) {
    case 'strings': {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 2600
      lp.connect(out)
      const voices = [-7, 0, 7].map((d) => osc('sawtooth', f, 0.33, lp, d))
      vibrato(voices, 6, 0.2)
      tail = ahr(v * 1.3, dur < 0.25 ? 0.015 : 0.12, dur < 0.25 ? 0.08 : 0.35)
      break
    }
    case 'brass': {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.Q.value = 1.5
      lp.frequency.setValueAtTime(350, when)
      lp.frequency.linearRampToValueAtTime(2600, when + 0.06)
      lp.frequency.setTargetAtTime(1500, when + 0.08, 0.2)
      lp.connect(out)
      const voices = [-4, 4].map((d) => osc('sawtooth', f, 0.45, lp, d))
      // the lip "scoop" into the note
      voices.forEach((o) => {
        o.detune.setValueAtTime(-35, when)
        o.detune.linearRampToValueAtTime(0, when + 0.05)
      })
      tail = ahr(v * 0.9, 0.03, 0.12)
      break
    }
    case 'flute': {
      const tone = osc('sine', f, 1)
      osc('triangle', f * 2, 0.08)
      vibrato([tone], 10, 0.25)
      tail = ahr(v * 2, 0.06, 0.12)
      break
    }
    case 'choir': {
      // two vowel formants ("aah") over detuned saws
      const mix = ctx.createGain()
      const f1 = ctx.createBiquadFilter()
      f1.type = 'bandpass'
      f1.frequency.value = 750
      f1.Q.value = 4
      const f2 = ctx.createBiquadFilter()
      f2.type = 'bandpass'
      f2.frequency.value = 1180
      f2.Q.value = 5
      mix.connect(f1).connect(out)
      mix.connect(f2).connect(out)
      const voices = [-9, 0, 9].map((d) => osc('sawtooth', f, 0.6, mix, d))
      vibrato(voices, 12, 0.3)
      tail = ahr(v * 1.6, 0.25, 0.4)
      break
    }
    case 'marimba':
      osc('sine', f, 1)
      osc('sine', f * 4, 0.25)
      tail = struck(v * 1.4, 0.18, 0.1)
      break
    case 'vibes': {
      osc('sine', f, 1)
      osc('sine', f * 4, 0.1)
      const trem = ctx.createOscillator()
      trem.frequency.value = 5
      const depth = ctx.createGain()
      depth.gain.value = v * 0.3
      trem.connect(depth).connect(out.gain)
      oscs.push(trem)
      tail = struck(v * 1.1, 0.9, 0.3)
      break
    }
    case 'glock':
      ;[1, 2.71, 5.15].forEach((h, i) => osc('sine', f * h, [1, 0.35, 0.15][i]))
      tail = struck(v * 0.8, 0.5, 0.4)
      break
    case 'kalimba':
      osc('sine', f, 1)
      osc('sine', f * 5.4, 0.12)
      tail = struck(v * 1.3, 0.35, 0.3)
      break
    case 'steelpan':
      osc('sine', f, 1)
      osc('sine', f * 2, 0.6, out, 6)
      osc('sine', f * 3, 0.2)
      tail = struck(v * 1.1, 0.4, 0.15)
      break
    case 'lead': {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 3200
      lp.Q.value = 2
      lp.connect(out)
      const voices = [osc('sawtooth', f, 0.5, lp, -5), osc('square', f, 0.3, lp, 5)]
      vibrato(voices, 15, 0.3)
      tail = ahr(v * 1.8, 0.01, 0.1)
      break
    }
    default: {
      // arpsynth: a resonant pluck
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.Q.value = 7
      lp.frequency.setValueAtTime(4500, when)
      lp.frequency.exponentialRampToValueAtTime(500, when + 0.2)
      lp.connect(out)
      osc('sawtooth', f, 0.5, lp)
      osc('sawtooth', f, 0.4, lp, 9)
      tail = struck(v * 1.2, 0.15, 0.05)
    }
  }
  for (const o of oscs) {
    o.start(when)
    o.stop(when + dur + tail + 0.05)
  }
  return oscs
}

/** Plays one event (a note or chord) of an instrument part. */
export function playInstrument(ctx: BaseAudioContext, dest: AudioNode, id: InstrumentId, n: VoiceNote, when: number): Sources {
  const p = PLUCKS[id]
  if (p) return playPlucked(ctx, dest, id, p, n, when)
  return n.midis.flatMap((m) => playSynth(ctx, dest, id, m, when, n.dur, n.vel))
}
