// The looper's effects: a catalogue (names, controls, defaults) and a Web Audio builder for each.
// Builders take any BaseAudioContext, so the same chain renders live and offline (WAV export).

export type EffectType = 'reverb' | 'delay' | 'distortion' | 'chorus' | 'flanger' | 'phaser' | 'tremolo' | 'autopan' | 'filter' | 'autowah' | 'eq' | 'compressor' | 'bitcrusher'

export interface Knob {
  id: string
  label: string
  min: number
  max: number
  step: number
  default: number
  unit?: string
}

export interface Choice {
  id: string
  label: string
  options: { value: string; label: string }[]
  default: string
}

export interface EffectDef {
  type: EffectType
  name: string
  category: 'Space' | 'Drive' | 'Modulation' | 'Tone' | 'Dynamics' | 'Lo-fi'
  about: string
  knobs: Knob[]
  choices?: Choice[]
}

export type EffectParams = Record<string, number | string>

const mix = (d = 0.35): Knob => ({ id: 'mix', label: 'Mix', min: 0, max: 1, step: 0.01, default: d })
const SYNC: Choice = {
  id: 'sync',
  label: 'Time',
  options: [
    { value: 'free', label: 'Free (ms)' },
    { value: '1/4', label: '1/4 note' },
    { value: '1/8', label: '1/8 note' },
    { value: '1/8d', label: 'Dotted 1/8' },
    { value: '1/16', label: '1/16 note' },
    { value: '1/4t', label: '1/4 triplet' },
  ],
  default: '1/8d',
}

export const EFFECTS: EffectDef[] = [
  { type: 'reverb', name: 'Reverb', category: 'Space', about: 'A room, a hall or a cathedral around the sound.', knobs: [mix(0.3), { id: 'size', label: 'Size', min: 0.3, max: 8, step: 0.1, default: 2.2, unit: 's' }, { id: 'tone', label: 'Brightness', min: 0, max: 1, step: 0.01, default: 0.6 }, { id: 'predelay', label: 'Pre-delay', min: 0, max: 0.2, step: 0.005, default: 0.02, unit: 's' }] },
  { type: 'delay', name: 'Delay / echo', category: 'Space', about: 'Repeats of the sound, in time with the loop.', knobs: [mix(0.3), { id: 'time', label: 'Time (free)', min: 0.03, max: 1.5, step: 0.01, default: 0.35, unit: 's' }, { id: 'feedback', label: 'Repeats', min: 0, max: 0.9, step: 0.01, default: 0.4 }, { id: 'tone', label: 'Brightness', min: 0, max: 1, step: 0.01, default: 0.5 }], choices: [SYNC, { id: 'mode', label: 'Mode', options: [{ value: 'mono', label: 'Mono' }, { value: 'pingpong', label: 'Ping-pong' }], default: 'mono' }] },
  { type: 'distortion', name: 'Distortion', category: 'Drive', about: 'From warm overdrive to fuzz.', knobs: [{ id: 'drive', label: 'Drive', min: 0, max: 1, step: 0.01, default: 0.5 }, { id: 'tone', label: 'Tone', min: 0, max: 1, step: 0.01, default: 0.5 }, { id: 'level', label: 'Level', min: 0, max: 1.5, step: 0.01, default: 0.7 }, mix(1)], choices: [{ id: 'kind', label: 'Type', options: [{ value: 'overdrive', label: 'Overdrive' }, { value: 'crunch', label: 'Crunch' }, { value: 'fuzz', label: 'Fuzz' }], default: 'overdrive' }] },
  { type: 'chorus', name: 'Chorus', category: 'Modulation', about: 'Thickens the sound, like several players at once.', knobs: [mix(0.5), { id: 'rate', label: 'Speed', min: 0.05, max: 5, step: 0.05, default: 0.8, unit: 'Hz' }, { id: 'depth', label: 'Depth', min: 0, max: 1, step: 0.01, default: 0.5 }] },
  { type: 'flanger', name: 'Flanger', category: 'Modulation', about: 'A sweeping jet-plane whoosh.', knobs: [mix(0.5), { id: 'rate', label: 'Speed', min: 0.05, max: 3, step: 0.05, default: 0.25, unit: 'Hz' }, { id: 'depth', label: 'Depth', min: 0, max: 1, step: 0.01, default: 0.7 }, { id: 'feedback', label: 'Feedback', min: 0, max: 0.9, step: 0.01, default: 0.5 }] },
  { type: 'phaser', name: 'Phaser', category: 'Modulation', about: 'A swirling, watery sweep.', knobs: [mix(0.5), { id: 'rate', label: 'Speed', min: 0.05, max: 4, step: 0.05, default: 0.5, unit: 'Hz' }, { id: 'depth', label: 'Depth', min: 0, max: 1, step: 0.01, default: 0.7 }, { id: 'resonance', label: 'Resonance', min: 0.5, max: 10, step: 0.1, default: 3 }] },
  { type: 'tremolo', name: 'Tremolo', category: 'Modulation', about: 'The volume pulses up and down.', knobs: [{ id: 'rate', label: 'Speed', min: 0.5, max: 15, step: 0.1, default: 5, unit: 'Hz' }, { id: 'depth', label: 'Depth', min: 0, max: 1, step: 0.01, default: 0.6 }] },
  { type: 'autopan', name: 'Auto-pan', category: 'Modulation', about: 'Moves the sound from left to right.', knobs: [{ id: 'rate', label: 'Speed', min: 0.05, max: 8, step: 0.05, default: 0.5, unit: 'Hz' }, { id: 'depth', label: 'Width', min: 0, max: 1, step: 0.01, default: 0.8 }] },
  { type: 'filter', name: 'Filter', category: 'Tone', about: 'Cuts the lows or the highs: telephone, muffled or thin.', knobs: [{ id: 'cutoff', label: 'Cutoff', min: 60, max: 16000, step: 10, default: 1800, unit: 'Hz' }, { id: 'resonance', label: 'Resonance', min: 0.1, max: 20, step: 0.1, default: 1 }], choices: [{ id: 'kind', label: 'Type', options: [{ value: 'lowpass', label: 'Low-pass (muffle)' }, { value: 'highpass', label: 'High-pass (thin)' }, { value: 'bandpass', label: 'Band-pass (telephone)' }], default: 'lowpass' }] },
  { type: 'autowah', name: 'Auto-wah', category: 'Tone', about: 'A wah pedal that moves by itself.', knobs: [{ id: 'rate', label: 'Speed', min: 0.1, max: 8, step: 0.1, default: 2, unit: 'Hz' }, { id: 'depth', label: 'Depth', min: 0, max: 1, step: 0.01, default: 0.8 }, { id: 'base', label: 'Range', min: 200, max: 2000, step: 10, default: 450, unit: 'Hz' }, { id: 'resonance', label: 'Resonance', min: 1, max: 20, step: 0.5, default: 8 }, mix(1)] },
  { type: 'eq', name: 'EQ', category: 'Tone', about: 'Bass, middle and treble controls.', knobs: [{ id: 'low', label: 'Bass', min: -15, max: 15, step: 0.5, default: 0, unit: 'dB' }, { id: 'mid', label: 'Middle', min: -15, max: 15, step: 0.5, default: 0, unit: 'dB' }, { id: 'midfreq', label: 'Middle at', min: 200, max: 5000, step: 10, default: 1000, unit: 'Hz' }, { id: 'high', label: 'Treble', min: -15, max: 15, step: 0.5, default: 0, unit: 'dB' }] },
  { type: 'compressor', name: 'Compressor', category: 'Dynamics', about: 'Evens out loud and quiet parts: punchier, smoother.', knobs: [{ id: 'threshold', label: 'Threshold', min: -60, max: 0, step: 1, default: -24, unit: 'dB' }, { id: 'ratio', label: 'Ratio', min: 1, max: 20, step: 0.5, default: 4 }, { id: 'attack', label: 'Attack', min: 0.001, max: 0.3, step: 0.001, default: 0.01, unit: 's' }, { id: 'release', label: 'Release', min: 0.02, max: 1, step: 0.01, default: 0.25, unit: 's' }, { id: 'makeup', label: 'Make-up', min: 0, max: 3, step: 0.05, default: 1.3 }] },
  { type: 'bitcrusher', name: 'Bit-crusher', category: 'Lo-fi', about: 'Gritty, old video-game sound.', knobs: [{ id: 'bits', label: 'Bits', min: 2, max: 12, step: 1, default: 5 }, mix(0.7)] },
]

export const effectDef = (type: EffectType) => EFFECTS.find((e) => e.type === type)!

export function defaultParams(type: EffectType): EffectParams {
  const d = effectDef(type)
  return Object.fromEntries([...d.knobs.map((k) => [k.id, k.default]), ...(d.choices ?? []).map((c) => [c.id, c.default])])
}

/** Seconds of a synced note value at a tempo. */
export function syncedSeconds(value: string, bpm: number): number | null {
  const beat = 60 / bpm
  const table: Record<string, number> = { '1/4': 1, '1/8': 0.5, '1/8d': 0.75, '1/16': 0.25, '1/4t': 2 / 3 }
  return value in table ? beat * table[value] : null
}

/** Wave-shaper curve for the distortion types: soft overdrive, harder crunch, square-ish fuzz. */
export function distortionCurve(drive: number, kind: string, n = 2048): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(new ArrayBuffer(n * 4))
  const k = 1 + drive * (kind === 'fuzz' ? 200 : kind === 'crunch' ? 60 : 18)
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1
    if (kind === 'fuzz') curve[i] = Math.tanh(k * x) * 0.9
    else if (kind === 'crunch') curve[i] = ((1 + k / 10) * x) / (1 + (k / 10) * Math.abs(x))
    else curve[i] = Math.tanh((k / 6) * x) / Math.tanh(k / 6)
  }
  return curve
}

/** Staircase curve that keeps only 2^bits levels. */
export function crushCurve(bits: number, n = 4096): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(new ArrayBuffer(n * 4))
  const levels = 2 ** Math.max(1, bits - 1)
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / (n - 1) - 1
    curve[i] = Math.round(x * levels) / levels
  }
  return curve
}

// ── Builders ──────────────────────────────────────────────────

export interface EffectNode {
  input: AudioNode
  output: AudioNode
  /** Applies new settings (the loop tempo is needed for synced delays). */
  set: (p: EffectParams, bpm: number) => void
  dispose: () => void
}

const num = (p: EffectParams, id: string) => Number(p[id])
const str = (p: EffectParams, id: string) => String(p[id])
const ramp = (param: AudioParam, value: number, ctx: BaseAudioContext) => param.setTargetAtTime(value, ctx.currentTime, 0.02)

/** Wet/dry mixer: input → dry → output and input → [wet path] → output. */
function mixer(ctx: BaseAudioContext) {
  const input = ctx.createGain()
  const output = ctx.createGain()
  const dry = ctx.createGain()
  const wet = ctx.createGain()
  input.connect(dry).connect(output)
  wet.connect(output)
  const setMix = (m: number) => {
    ramp(dry.gain, 1 - m, ctx)
    ramp(wet.gain, m, ctx)
  }
  return { input, output, dry, wet, setMix }
}

function lfo(ctx: BaseAudioContext, rate: number, amount: number, type: OscillatorType = 'sine') {
  const osc = ctx.createOscillator()
  osc.type = type
  osc.frequency.value = rate
  const gain = ctx.createGain()
  gain.gain.value = amount
  osc.connect(gain)
  osc.start()
  return { osc, gain }
}

/** Stereo noise with an exponential decay, darker as `tone` falls: a synthetic room. */
function impulse(ctx: BaseAudioContext, seconds: number, tone: number): AudioBuffer {
  const len = Math.max(1, Math.floor(ctx.sampleRate * seconds))
  const buf = ctx.createBuffer(2, len, ctx.sampleRate)
  const smooth = 0.05 + (1 - tone) * 0.9
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c)
    let lp = 0
    for (let i = 0; i < len; i++) {
      const t = i / len
      lp = lp * smooth + (Math.random() * 2 - 1) * (1 - smooth)
      d[i] = lp * Math.pow(1 - t, 2.5) * (1 + smooth)
    }
  }
  return buf
}

export function buildEffect(ctx: BaseAudioContext, type: EffectType, params: EffectParams, bpm: number): EffectNode {
  const stops: (() => void)[] = []
  const disposeAll = () => stops.forEach((f) => f())
  let node: EffectNode

  switch (type) {
    case 'reverb': {
      const m = mixer(ctx)
      const pre = ctx.createDelay(0.5)
      const conv = ctx.createConvolver()
      m.input.connect(pre).connect(conv).connect(m.wet)
      let last = ''
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          ramp(pre.delayTime, num(p, 'predelay'), ctx)
          const key = `${num(p, 'size')}|${num(p, 'tone')}`
          if (key !== last) {
            last = key
            conv.buffer = impulse(ctx, num(p, 'size'), num(p, 'tone'))
          }
        },
        dispose: disposeAll,
      }
      break
    }
    case 'delay': {
      const m = mixer(ctx)
      const left = ctx.createDelay(3)
      const right = ctx.createDelay(3)
      const fb = ctx.createGain()
      const tone = ctx.createBiquadFilter()
      tone.type = 'lowpass'
      const panL = ctx.createStereoPanner()
      const panR = ctx.createStereoPanner()
      // mono: input → left ⟲ ; ping-pong: input → left → right → left, panned apart
      m.input.connect(left)
      left.connect(tone).connect(fb)
      left.connect(panL).connect(m.wet)
      right.connect(panR).connect(m.wet)
      let mode = ''
      node = {
        ...m,
        set: (p, tempo) => {
          m.setMix(num(p, 'mix'))
          const t = syncedSeconds(str(p, 'sync'), tempo) ?? num(p, 'time')
          ramp(left.delayTime, t, ctx)
          ramp(right.delayTime, t, ctx)
          ramp(fb.gain, num(p, 'feedback'), ctx)
          ramp(tone.frequency, 800 + num(p, 'tone') * 9000, ctx)
          if (str(p, 'mode') !== mode) {
            mode = str(p, 'mode')
            fb.disconnect()
            if (mode === 'pingpong') {
              fb.connect(right)
              right.connect(left)
              panL.pan.value = -0.8
              panR.pan.value = 0.8
            } else {
              fb.connect(left)
              try {
                right.disconnect(left)
              } catch {
                /* not connected */
              }
              panL.pan.value = 0
              panR.pan.value = 0
            }
          }
        },
        dispose: disposeAll,
      }
      break
    }
    case 'distortion': {
      const m = mixer(ctx)
      const pre = ctx.createBiquadFilter()
      pre.type = 'highpass'
      pre.frequency.value = 80
      const shaper = ctx.createWaveShaper()
      shaper.oversample = '4x'
      const tone = ctx.createBiquadFilter()
      tone.type = 'lowpass'
      const level = ctx.createGain()
      m.input.connect(pre).connect(shaper).connect(tone).connect(level).connect(m.wet)
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          shaper.curve = distortionCurve(num(p, 'drive'), str(p, 'kind'))
          ramp(tone.frequency, 600 + num(p, 'tone') * 9000, ctx)
          ramp(level.gain, num(p, 'level') * (str(p, 'kind') === 'fuzz' ? 0.5 : 0.8), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'chorus':
    case 'flanger': {
      const m = mixer(ctx)
      const d = ctx.createDelay(0.1)
      const fb = ctx.createGain()
      const base = type === 'chorus' ? 0.02 : 0.004
      d.delayTime.value = base
      const mod = lfo(ctx, 1, 0)
      mod.gain.connect(d.delayTime)
      stops.push(() => mod.osc.stop())
      m.input.connect(d).connect(m.wet)
      d.connect(fb).connect(d)
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          ramp(mod.osc.frequency, num(p, 'rate'), ctx)
          ramp(mod.gain.gain, num(p, 'depth') * (type === 'chorus' ? 0.008 : 0.0035), ctx)
          ramp(fb.gain, type === 'flanger' ? num(p, 'feedback') : 0, ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'phaser': {
      const m = mixer(ctx)
      const stages = Array.from({ length: 4 }, () => {
        const f = ctx.createBiquadFilter()
        f.type = 'allpass'
        f.frequency.value = 700
        return f
      })
      const mod = lfo(ctx, 0.5, 0)
      stops.push(() => mod.osc.stop())
      stages.forEach((f) => mod.gain.connect(f.frequency))
      stages.reduce<AudioNode>((from, f) => from.connect(f), m.input).connect(m.wet)
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          ramp(mod.osc.frequency, num(p, 'rate'), ctx)
          ramp(mod.gain.gain, num(p, 'depth') * 600, ctx)
          stages.forEach((f) => ramp(f.Q, num(p, 'resonance'), ctx))
        },
        dispose: disposeAll,
      }
      break
    }
    case 'tremolo': {
      const input = ctx.createGain()
      const amp = ctx.createGain()
      const mod = lfo(ctx, 5, 0)
      stops.push(() => mod.osc.stop())
      mod.gain.connect(amp.gain)
      input.connect(amp)
      node = {
        input,
        output: amp,
        set: (p) => {
          const depth = num(p, 'depth') / 2
          ramp(amp.gain, 1 - depth, ctx)
          ramp(mod.gain.gain, depth, ctx)
          ramp(mod.osc.frequency, num(p, 'rate'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'autopan': {
      const input = ctx.createGain()
      const pan = ctx.createStereoPanner()
      const mod = lfo(ctx, 0.5, 0)
      stops.push(() => mod.osc.stop())
      mod.gain.connect(pan.pan)
      input.connect(pan)
      node = {
        input,
        output: pan,
        set: (p) => {
          ramp(mod.osc.frequency, num(p, 'rate'), ctx)
          ramp(mod.gain.gain, num(p, 'depth'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'filter': {
      const f = ctx.createBiquadFilter()
      node = {
        input: f,
        output: f,
        set: (p) => {
          f.type = str(p, 'kind') as BiquadFilterType
          ramp(f.frequency, num(p, 'cutoff'), ctx)
          ramp(f.Q, num(p, 'resonance'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'autowah': {
      const m = mixer(ctx)
      const f = ctx.createBiquadFilter()
      f.type = 'bandpass'
      const mod = lfo(ctx, 2, 0, 'triangle')
      stops.push(() => mod.osc.stop())
      mod.gain.connect(f.frequency)
      const boost = ctx.createGain()
      boost.gain.value = 2
      m.input.connect(f).connect(boost).connect(m.wet)
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          ramp(f.frequency, num(p, 'base') * 2, ctx)
          ramp(mod.gain.gain, num(p, 'base') * 1.8 * num(p, 'depth'), ctx)
          ramp(mod.osc.frequency, num(p, 'rate'), ctx)
          ramp(f.Q, num(p, 'resonance'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'eq': {
      const low = ctx.createBiquadFilter()
      low.type = 'lowshelf'
      low.frequency.value = 200
      const mid = ctx.createBiquadFilter()
      mid.type = 'peaking'
      mid.Q.value = 0.9
      const high = ctx.createBiquadFilter()
      high.type = 'highshelf'
      high.frequency.value = 4000
      low.connect(mid).connect(high)
      node = {
        input: low,
        output: high,
        set: (p) => {
          ramp(low.gain, num(p, 'low'), ctx)
          ramp(mid.gain, num(p, 'mid'), ctx)
          ramp(mid.frequency, num(p, 'midfreq'), ctx)
          ramp(high.gain, num(p, 'high'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'compressor': {
      const c = ctx.createDynamicsCompressor()
      const makeup = ctx.createGain()
      c.connect(makeup)
      node = {
        input: c,
        output: makeup,
        set: (p) => {
          ramp(c.threshold, num(p, 'threshold'), ctx)
          ramp(c.ratio, num(p, 'ratio'), ctx)
          c.attack.value = num(p, 'attack')
          c.release.value = num(p, 'release')
          ramp(makeup.gain, num(p, 'makeup'), ctx)
        },
        dispose: disposeAll,
      }
      break
    }
    case 'bitcrusher': {
      const m = mixer(ctx)
      const shaper = ctx.createWaveShaper()
      m.input.connect(shaper).connect(m.wet)
      node = {
        ...m,
        set: (p) => {
          m.setMix(num(p, 'mix'))
          shaper.curve = crushCurve(num(p, 'bits'))
        },
        dispose: disposeAll,
      }
      break
    }
  }
  node.set(params, bpm)
  return node
}
