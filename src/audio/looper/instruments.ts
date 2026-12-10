// Synthesised instruments for the looper: a drum kit, bass and keys, built from oscillators and
// noise so nothing has to be downloaded. Every voice takes any BaseAudioContext (live or offline)
// and returns its sources so the transport can stop them.

import type { DrumVoice } from '../../theory/loopKit'

type Sources = AudioScheduledSourceNode[]

export type DrumKit = 'acoustic' | 'electronic' | 'lofi'
export const DRUM_KITS: { id: DrumKit; name: string }[] = [
  { id: 'acoustic', name: 'Acoustic' },
  { id: 'electronic', name: 'Electronic (808)' },
  { id: 'lofi', name: 'Lo-fi' },
]

export type BassSound = 'electric' | 'synth' | 'sub' | 'upright'
export const BASS_SOUNDS: { id: BassSound; name: string }[] = [
  { id: 'electric', name: 'Electric bass' },
  { id: 'synth', name: 'Synth bass' },
  { id: 'sub', name: 'Sub bass' },
  { id: 'upright', name: 'Upright bass' },
]

export type KeysSound = 'piano' | 'epiano' | 'pad' | 'organ' | 'pluck'
export const KEYS_SOUNDS: { id: KeysSound; name: string }[] = [
  { id: 'piano', name: 'Piano' },
  { id: 'epiano', name: 'Electric piano' },
  { id: 'pad', name: 'Warm pad' },
  { id: 'organ', name: 'Organ' },
  { id: 'pluck', name: 'Synth pluck' },
]

const freq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>()
function noise(ctx: BaseAudioContext): AudioBuffer {
  let b = noiseCache.get(ctx)
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const d = b.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    noiseCache.set(ctx, b)
  }
  return b
}

/** A gain envelope: attack to `peak`, then an exponential fall to silence by `when + decay`. */
function env(ctx: BaseAudioContext, when: number, peak: number, decay: number, attack = 0.002) {
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, when)
  g.gain.linearRampToValueAtTime(peak, when + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, when + attack + decay)
  return g
}

function noiseHit(ctx: BaseAudioContext, dest: AudioNode, when: number, vel: number, decay: number, filter: BiquadFilterType, f: number, q = 0.7): Sources {
  const src = ctx.createBufferSource()
  src.buffer = noise(ctx)
  const flt = ctx.createBiquadFilter()
  flt.type = filter
  flt.frequency.value = f
  flt.Q.value = q
  const g = env(ctx, when, vel, decay)
  src.connect(flt).connect(g).connect(dest)
  src.start(when, Math.random() * Math.max(0, 1.9 - decay))
  src.stop(when + decay + 0.05)
  return [src]
}

function toneHit(ctx: BaseAudioContext, dest: AudioNode, when: number, vel: number, from: number, to: number, sweep: number, decay: number, type: OscillatorType = 'sine'): Sources {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.setValueAtTime(from, when)
  osc.frequency.exponentialRampToValueAtTime(to, when + sweep)
  const g = env(ctx, when, vel, decay)
  osc.connect(g).connect(dest)
  osc.start(when)
  osc.stop(when + decay + 0.05)
  return [osc]
}

/** Plays one drum hit. */
export function playDrum(ctx: BaseAudioContext, dest: AudioNode, voice: DrumVoice, when: number, vel: number, kit: DrumKit = 'acoustic'): Sources {
  const v = vel * (kit === 'lofi' ? 0.85 : 1)
  const e = kit === 'electronic'
  switch (voice) {
    case 'kick':
      return e
        ? toneHit(ctx, dest, when, v * 1.1, 120, 38, 0.09, 0.9)
        : [...toneHit(ctx, dest, when, v, kit === 'lofi' ? 110 : 150, 46, 0.11, 0.42), ...noiseHit(ctx, dest, when, v * 0.25, 0.015, 'lowpass', 3000)]
    case 'snare':
      return e
        ? [...noiseHit(ctx, dest, when, v * 0.6, 0.18, 'highpass', 1800), ...toneHit(ctx, dest, when, v * 0.45, 240, 180, 0.05, 0.12, 'triangle')]
        : [...noiseHit(ctx, dest, when, v * 0.7, kit === 'lofi' ? 0.14 : 0.2, 'bandpass', kit === 'lofi' ? 2200 : 3500, 0.6), ...toneHit(ctx, dest, when, v * 0.5, 200, 160, 0.04, 0.1, 'triangle')]
    case 'rim':
      return [...toneHit(ctx, dest, when, v * 0.5, 1700, 1600, 0.01, 0.04, 'square'), ...noiseHit(ctx, dest, when, v * 0.3, 0.02, 'highpass', 3000)]
    case 'clap':
      return [0, 0.011, 0.022].flatMap((d, i) => noiseHit(ctx, dest, when + d, v * (i === 2 ? 0.7 : 0.45), i === 2 ? 0.18 : 0.01, 'bandpass', 1300, 1.2))
    case 'hat':
      return noiseHit(ctx, dest, when, v * 0.32, e ? 0.03 : 0.045, 'highpass', kit === 'lofi' ? 5500 : 8000)
    case 'openhat':
      return noiseHit(ctx, dest, when, v * 0.3, 0.32, 'highpass', 7500)
    case 'ride':
      return [...noiseHit(ctx, dest, when, v * 0.18, 0.7, 'highpass', 6000), ...toneHit(ctx, dest, when, v * 0.06, 4100, 4000, 0.5, 0.6, 'square')]
    case 'crash':
      return noiseHit(ctx, dest, when, v * 0.4, 1.6, 'highpass', 4500)
    case 'tom1':
      return toneHit(ctx, dest, when, v * 0.8, 260, 180, 0.15, 0.3)
    case 'tom2':
      return toneHit(ctx, dest, when, v * 0.8, 190, 130, 0.15, 0.35)
    case 'tom3':
      return toneHit(ctx, dest, when, v * 0.85, 140, 90, 0.18, 0.45)
    case 'shaker':
      return noiseHit(ctx, dest, when, v * 0.22, 0.06, 'bandpass', 6500, 1.5)
    case 'cowbell':
      return [...toneHit(ctx, dest, when, v * 0.18, 545, 540, 0.3, 0.3, 'square'), ...toneHit(ctx, dest, when, v * 0.18, 815, 810, 0.3, 0.3, 'square')]
    case 'tamb':
      // jingles: a bright noise burst with a short ring
      return [...noiseHit(ctx, dest, when, v * 0.3, 0.14, 'bandpass', 9000, 2), ...noiseHit(ctx, dest, when + 0.012, v * 0.18, 0.1, 'highpass', 7000)]
    case 'conga':
      return [...toneHit(ctx, dest, when, v * 0.7, 380, 330, 0.03, 0.22), ...noiseHit(ctx, dest, when, v * 0.15, 0.02, 'bandpass', 1800, 1)]
    case 'congalow':
      return [...toneHit(ctx, dest, when, v * 0.75, 260, 220, 0.04, 0.3), ...noiseHit(ctx, dest, when, v * 0.12, 0.02, 'bandpass', 1400, 1)]
    case 'bongo':
      return [...toneHit(ctx, dest, when, v * 0.55, 560, 480, 0.02, 0.13), ...noiseHit(ctx, dest, when, v * 0.12, 0.012, 'bandpass', 3000, 1)]
    case 'clave':
      return toneHit(ctx, dest, when, v * 0.45, 2500, 2480, 0.01, 0.07)
  }
}

/** Plays a bass note lasting `dur` seconds. */
export function playBass(ctx: BaseAudioContext, dest: AudioNode, sound: BassSound, midi: number, when: number, dur: number, vel: number): Sources {
  const f = freq(midi)
  const out = ctx.createGain()
  const lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'
  lp.connect(out).connect(dest)
  const release = sound === 'upright' ? 0.08 : 0.05
  const end = when + Math.max(0.06, sound === 'upright' ? Math.min(dur, 0.5) : dur)
  out.gain.setValueAtTime(0.0001, when)
  out.gain.linearRampToValueAtTime(vel * 0.7, when + 0.006)
  out.gain.setTargetAtTime(vel * (sound === 'upright' ? 0.2 : 0.5), when + 0.01, sound === 'upright' ? 0.12 : 0.3)
  out.gain.setTargetAtTime(0.0001, end, release / 3)
  const oscs: OscillatorNode[] = []
  const add = (type: OscillatorType, mult: number, gain: number) => {
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.value = f * mult
    const g = ctx.createGain()
    g.gain.value = gain
    o.connect(g).connect(lp)
    oscs.push(o)
  }
  if (sound === 'sub') {
    add('sine', 1, 1)
    lp.frequency.value = 400
  } else if (sound === 'synth') {
    add('sawtooth', 1, 0.6)
    add('square', 0.5, 0.3)
    lp.Q.value = 6
    lp.frequency.setValueAtTime(2400, when)
    lp.frequency.exponentialRampToValueAtTime(260, when + 0.25)
  } else if (sound === 'upright') {
    add('triangle', 1, 1)
    add('sine', 2, 0.25)
    lp.frequency.value = 900
  } else {
    add('sawtooth', 1, 0.35)
    add('sine', 1, 0.8)
    lp.frequency.setValueAtTime(1400, when)
    lp.frequency.exponentialRampToValueAtTime(600, when + 0.15)
  }
  for (const o of oscs) {
    o.start(when)
    o.stop(end + release * 4)
  }
  return oscs
}

/** Plays a keys note lasting `dur` seconds. */
export function playKeys(ctx: BaseAudioContext, dest: AudioNode, sound: KeysSound, midi: number, when: number, dur: number, vel: number): Sources {
  const f = freq(midi)
  const out = ctx.createGain()
  out.connect(dest)
  const v = vel * 0.22
  const end = when + Math.max(0.05, dur)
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
  let tail = 0.25
  switch (sound) {
    case 'piano': {
      ;[1, 2, 3, 4].forEach((h, i) => osc('sine', f * h, [1, 0.45, 0.2, 0.1][i]))
      out.gain.setValueAtTime(0.0001, when)
      out.gain.linearRampToValueAtTime(v, when + 0.004)
      out.gain.setTargetAtTime(v * 0.25, when + 0.01, 0.35)
      out.gain.setTargetAtTime(0.0001, end, 0.08)
      tail = 0.4
      break
    }
    case 'epiano': {
      const carrier = osc('sine', f, 1)
      const mod = ctx.createOscillator()
      mod.frequency.value = f
      const depth = ctx.createGain()
      depth.gain.setValueAtTime(f * 1.6, when)
      depth.gain.exponentialRampToValueAtTime(f * 0.05, when + 0.6)
      mod.connect(depth).connect(carrier.frequency)
      oscs.push(mod)
      out.gain.setValueAtTime(0.0001, when)
      out.gain.linearRampToValueAtTime(v, when + 0.005)
      out.gain.setTargetAtTime(v * 0.35, when + 0.02, 0.5)
      out.gain.setTargetAtTime(0.0001, end, 0.1)
      tail = 0.5
      break
    }
    case 'pad': {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 1600
      lp.connect(out)
      osc('sawtooth', f, 0.5, lp, -8)
      osc('sawtooth', f, 0.5, lp, 8)
      osc('triangle', f / 2, 0.4, lp)
      out.gain.setValueAtTime(0.0001, when)
      out.gain.linearRampToValueAtTime(v * 0.7, when + 0.35)
      out.gain.setTargetAtTime(0.0001, end, 0.35)
      tail = 1.5
      break
    }
    case 'organ': {
      ;[1, 2, 3, 4, 6].forEach((h, i) => osc('sine', f * h, [0.8, 0.6, 0.4, 0.25, 0.15][i]))
      out.gain.setValueAtTime(0.0001, when)
      out.gain.linearRampToValueAtTime(v * 0.6, when + 0.01)
      out.gain.setValueAtTime(v * 0.6, end)
      out.gain.linearRampToValueAtTime(0.0001, end + 0.04)
      tail = 0.1
      break
    }
    case 'pluck': {
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.Q.value = 4
      lp.frequency.setValueAtTime(5000, when)
      lp.frequency.exponentialRampToValueAtTime(400, when + 0.3)
      lp.connect(out)
      osc('square', f, 0.4, lp)
      osc('sawtooth', f * 2, 0.2, lp, 5)
      out.gain.setValueAtTime(0.0001, when)
      out.gain.linearRampToValueAtTime(v, when + 0.003)
      out.gain.setTargetAtTime(0.0001, when + 0.01, 0.15)
      tail = 0.6
      break
    }
  }
  for (const o of oscs) {
    o.start(when)
    o.stop(end + tail)
  }
  return oscs
}

/** A metronome click: higher on the first beat of the bar. */
export function playClick(ctx: BaseAudioContext, dest: AudioNode, when: number, accent: boolean): Sources {
  return toneHit(ctx, dest, when, accent ? 0.5 : 0.3, accent ? 1600 : 1100, accent ? 1600 : 1100, 0.01, 0.04, 'square')
}
