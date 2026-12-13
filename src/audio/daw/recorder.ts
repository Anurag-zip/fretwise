// Long microphone recordings for the Studio. An AudioWorklet sends blocks of input stamped with
// the audio-clock frame they belong to, so a take lines up exactly with what was playing. Blocks
// are collected in fixed-size chunks (see ChunkWriter) and a take stops itself at the maximum length.

import { ChunkWriter } from './dsp'

const WORKLET = `
class StudioRecorder extends AudioWorkletProcessor {
  constructor() {
    super()
    this.on = false
    this.buf = new Float32Array(4096)
    this.fill = 0
    this.start = 0
    this.port.onmessage = (e) => { this.on = e.data; if (!this.on) this.flush() }
  }
  flush() {
    if (!this.fill) return
    this.port.postMessage({ frame: this.start, data: this.buf.slice(0, this.fill) })
    this.fill = 0
  }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0]
    if (this.on && ch) {
      if (!this.fill) this.start = currentFrame
      this.buf.set(ch, this.fill)
      this.fill += ch.length
      if (this.fill + 128 > this.buf.length) this.flush()
    }
    return true
  }
}
registerProcessor('studio-recorder', StudioRecorder)
`

interface Block {
  frame: number
  data: Float32Array
}

export class LongRecorder {
  source: MediaStreamAudioSourceNode | null = null
  /** Live input level for the meter. */
  analyser: AnalyserNode | null = null
  private stream: MediaStream | null = null
  private node: AudioWorkletNode | null = null
  private writer: ChunkWriter | null = null
  private from = 0
  private onFull: (() => void) | null = null
  private monitorNode: AudioNode | null = null

  private ctx: AudioContext

  constructor(ctx: AudioContext) {
    this.ctx = ctx
  }

  get ready() {
    return !!this.node
  }

  /** Asks for the microphone. Echo cancellation and auto-gain are off: they ruin music. */
  async open(deviceId?: string): Promise<void> {
    if (this.node) return
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, ...(deviceId ? { deviceId: { exact: deviceId } } : {}) } })
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }))
    await this.ctx.audioWorklet.addModule(url)
    URL.revokeObjectURL(url)
    this.source = this.ctx.createMediaStreamSource(this.stream)
    this.analyser = this.ctx.createAnalyser()
    this.analyser.fftSize = 1024
    this.node = new AudioWorkletNode(this.ctx, 'studio-recorder', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' })
    // the worklet only runs while connected to the output; a silent gain keeps it running
    const silent = this.ctx.createGain()
    silent.gain.value = 0
    this.source.connect(this.analyser)
    this.source.connect(this.node).connect(silent).connect(this.ctx.destination)
    this.node.port.onmessage = (e: MessageEvent<Block>) => this.onBlock(e.data)
  }

  /** The delay between a sound being played and it coming back in through the microphone, in seconds. */
  roundTrip(): number {
    const ctx = this.ctx as AudioContext & { outputLatency?: number }
    const input = (this.stream?.getAudioTracks()[0]?.getSettings() as MediaTrackSettings & { latency?: number })?.latency ?? 0.01
    return (ctx.outputLatency ?? 0) + (ctx.baseLatency ?? 0) + input
  }

  /** Starts keeping audio from audio-clock time `from` (already corrected for latency), up to `maxSeconds`. */
  start(from: number, maxSeconds: number, onFull: () => void) {
    const sr = this.ctx.sampleRate
    this.from = Math.round(from * sr)
    this.writer = new ChunkWriter(sr * 10, Math.round(maxSeconds * sr))
    this.onFull = onFull
    this.node?.port.postMessage(true)
  }

  /** Seconds recorded so far. */
  get seconds() {
    return (this.writer?.frames ?? 0) / this.ctx.sampleRate
  }

  /** Stops and returns the take (with tiny fades so it doesn't click). */
  stop(): Float32Array {
    this.node?.port.postMessage(false)
    const out = this.writer?.toArray() ?? new Float32Array(0)
    this.writer = null
    this.onFull = null
    const fade = Math.min(out.length / 2, Math.round(this.ctx.sampleRate * 0.003))
    for (let i = 0; i < fade; i++) {
      out[i] *= i / fade
      out[out.length - 1 - i] *= i / fade
    }
    return out
  }

  private onBlock(b: Block) {
    const w = this.writer
    if (!w) return
    // drop what came in before the take started (the latency correction)
    const skip = Math.max(0, this.from - b.frame)
    if (skip >= b.data.length) return
    const more = w.push(skip ? b.data.subarray(skip) : b.data)
    if (!more) this.onFull?.()
  }

  /** Current input level 0–1 (peak of the last block). */
  level(): number {
    const a = this.analyser
    if (!a) return 0
    const buf = new Float32Array(a.fftSize)
    a.getFloatTimeDomainData(buf)
    let p = 0
    for (const v of buf) p = Math.max(p, Math.abs(v))
    return p
  }

  /** Sends the microphone to a track (to hear it through the track's effects), or stops sending it. */
  monitor(to: AudioNode | null) {
    if (!this.source) return
    if (this.monitorNode) {
      try {
        this.source.disconnect(this.monitorNode)
      } catch {
        /* not connected */
      }
    }
    this.monitorNode = to
    if (to) this.source.connect(to)
  }

  close() {
    this.node?.port.postMessage(false)
    this.stream?.getTracks().forEach((t) => t.stop())
    this.source?.disconnect()
    this.node?.disconnect()
    this.stream = null
    this.source = null
    this.node = null
    this.analyser = null
    this.writer = null
  }
}
