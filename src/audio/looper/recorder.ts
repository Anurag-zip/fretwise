// Sample-accurate microphone capture: an AudioWorklet sends every block of input with the
// audio-clock frame it belongs to, so a recording can be cut to exactly one loop.

const WORKLET = `
class LooperRecorder extends AudioWorkletProcessor {
  constructor() { super(); this.on = false; this.port.onmessage = (e) => { this.on = e.data } }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0]
    if (this.on && ch) this.port.postMessage({ frame: currentFrame, data: ch.slice(0) })
    return true
  }
}
registerProcessor('looper-recorder', LooperRecorder)
`

interface Chunk {
  frame: number
  data: Float32Array
}

export class Recorder {
  private ctx: AudioContext
  private stream: MediaStream | null = null
  /** The microphone as an audio node (for monitoring through a track's effects). */
  source: MediaStreamAudioSourceNode | null = null
  private node: AudioWorkletNode | null = null
  private chunks: Chunk[] = []
  private waiting: { from: number; to: number; resolve: (d: Float32Array) => void } | null = null

  constructor(ctx: AudioContext) {
    this.ctx = ctx
  }

  get ready() {
    return !!this.node
  }

  /** Asks for the microphone (once). Echo cancellation and auto-gain are off: they ruin music. */
  async open(): Promise<void> {
    if (this.node) return
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }))
    await this.ctx.audioWorklet.addModule(url)
    URL.revokeObjectURL(url)
    this.source = this.ctx.createMediaStreamSource(this.stream)
    this.node = new AudioWorkletNode(this.ctx, 'looper-recorder', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 1, channelCountMode: 'explicit' })
    // the worklet only runs while connected to the output; a silent gain keeps it running
    const silent = this.ctx.createGain()
    silent.gain.value = 0
    this.source.connect(this.node).connect(silent).connect(this.ctx.destination)
    this.node.port.onmessage = (e: MessageEvent<Chunk>) => this.onChunk(e.data)
  }

  /** The delay between a sound being played and it coming back in through the microphone, in seconds. */
  roundTrip(): number {
    const ctx = this.ctx as AudioContext & { outputLatency?: number }
    const input = (this.stream?.getAudioTracks()[0]?.getSettings() as MediaTrackSettings & { latency?: number })?.latency ?? 0.01
    return (ctx.outputLatency ?? 0) + (ctx.baseLatency ?? 0) + input
  }

  /** Records the audio between two audio-clock times (already corrected for latency). */
  capture(from: number, to: number): Promise<Float32Array> {
    const sr = this.ctx.sampleRate
    this.chunks = []
    this.node?.port.postMessage(true)
    return new Promise((resolve) => {
      this.waiting = { from: Math.round(from * sr), to: Math.round(to * sr), resolve }
    })
  }

  /** Stops a capture early and returns what was recorded up to `to` (for a free-length first loop). */
  finish(to: number) {
    if (this.waiting) this.waiting.to = Math.round(to * this.ctx.sampleRate)
    this.check()
  }

  cancel() {
    this.waiting = null
    this.chunks = []
    this.node?.port.postMessage(false)
  }

  private onChunk(c: Chunk) {
    if (!this.waiting) return
    if (c.frame + c.data.length < this.waiting.from) return
    this.chunks.push(c)
    this.check()
  }

  private check() {
    const w = this.waiting
    if (!w) return
    const last = this.chunks[this.chunks.length - 1]
    if (!last || last.frame + last.data.length < w.to) return
    const out = new Float32Array(Math.max(0, w.to - w.from))
    for (const c of this.chunks)
      for (let i = 0; i < c.data.length; i++) {
        const at = c.frame + i - w.from
        if (at >= 0 && at < out.length) out[at] = c.data[i]
      }
    // short fades so the loop point doesn't click
    const fade = Math.min(out.length / 2, Math.round(this.ctx.sampleRate * 0.004))
    for (let i = 0; i < fade; i++) {
      out[i] *= i / fade
      out[out.length - 1 - i] *= i / fade
    }
    this.waiting = null
    this.chunks = []
    this.node?.port.postMessage(false)
    w.resolve(out)
  }

  close() {
    this.cancel()
    this.stream?.getTracks().forEach((t) => t.stop())
    this.source?.disconnect()
    this.node?.disconnect()
    this.stream = null
    this.source = null
    this.node = null
  }
}
