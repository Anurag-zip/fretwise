// Sample-accurate metronome using the "lookahead scheduler" pattern.
import { audio } from './engine'

export interface MetronomeState {
  running: boolean
  bpm: number
  beatsPerBar: number
  subdivision: 1 | 2 | 3 | 4
  accent: boolean
  volume: number
  /** current beat (0-based) for the UI, -1 when stopped */
  beat: number
}

type Listener = (s: MetronomeState) => void

class Metronome {
  state: MetronomeState = { running: false, bpm: 80, beatsPerBar: 4, subdivision: 1, accent: true, volume: 0.7, beat: -1 }
  private listeners = new Set<Listener>()
  private timer: number | null = null
  private nextTime = 0
  private tick = 0
  private taps: number[] = []

  constructor() {
    try {
      const saved = JSON.parse(localStorage.getItem('fretwise.metronome') ?? '{}')
      this.state = { ...this.state, ...saved, running: false, beat: -1 }
    } catch {
      /* ignore */
    }
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn)
    fn(this.state)
    return () => void this.listeners.delete(fn)
  }

  private emit() {
    const { bpm, beatsPerBar, subdivision, accent, volume } = this.state
    try {
      localStorage.setItem('fretwise.metronome', JSON.stringify({ bpm, beatsPerBar, subdivision, accent, volume }))
    } catch {
      /* ignore */
    }
    for (const l of this.listeners) l({ ...this.state })
  }

  set(patch: Partial<Omit<MetronomeState, 'running' | 'beat'>>) {
    if (patch.bpm !== undefined) patch.bpm = Math.min(300, Math.max(20, Math.round(patch.bpm)))
    this.state = { ...this.state, ...patch }
    this.emit()
  }

  start() {
    if (this.state.running) return
    const { ctx } = audio()
    this.tick = 0
    this.nextTime = ctx.currentTime + 0.06
    this.state = { ...this.state, running: true }
    this.timer = window.setInterval(() => this.schedule(), 25)
    this.schedule()
    this.emit()
  }

  stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
    this.state = { ...this.state, running: false, beat: -1 }
    this.emit()
  }

  toggle() {
    if (this.state.running) this.stop()
    else this.start()
  }

  tap() {
    const now = performance.now()
    this.taps = this.taps.filter((t) => now - t < 2500)
    this.taps.push(now)
    if (this.taps.length >= 2) {
      const gaps = this.taps.slice(1).map((t, i) => t - this.taps[i])
      const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length
      this.set({ bpm: 60000 / avg })
    }
  }

  private schedule() {
    const { ctx } = audio()
    const { bpm, subdivision } = this.state
    const step = 60 / bpm / subdivision
    while (this.nextTime < ctx.currentTime + 0.12) {
      this.click(this.nextTime, this.tick)
      this.tick++
      this.nextTime += step
    }
  }

  private click(when: number, tick: number) {
    const { ctx, out } = audio()
    const { subdivision, beatsPerBar, accent, volume } = this.state
    const isBeat = tick % subdivision === 0
    const beat = Math.floor(tick / subdivision) % beatsPerBar
    const isDownbeat = isBeat && beat === 0
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.frequency.value = isDownbeat && accent ? 1600 : isBeat ? 1000 : 700
    const peak = (isBeat ? 1 : 0.45) * volume
    g.gain.setValueAtTime(0.0001, when)
    g.gain.exponentialRampToValueAtTime(peak, when + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.05)
    osc.connect(g).connect(out)
    osc.start(when)
    osc.stop(when + 0.06)
    if (isBeat) {
      const delay = Math.max(0, (when - ctx.currentTime) * 1000)
      window.setTimeout(() => {
        if (!this.state.running) return
        this.state = { ...this.state, beat }
        this.emit()
      }, delay)
    }
  }
}

export const metronome = new Metronome()
