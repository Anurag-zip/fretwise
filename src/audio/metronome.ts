// Sample-accurate metronome using the "lookahead scheduler" pattern.
import { audio } from './engine'
import { DEFAULT_TRAINER, trainerAt, type SpeedTrainer } from './speedTrainer'

export interface MetronomeState {
  running: boolean
  bpm: number
  beatsPerBar: number
  subdivision: 1 | 2 | 3 | 4
  accent: boolean
  volume: number
  /** current beat (0-based) for the UI, -1 when stopped */
  beat: number
  /** bars completed since start (for the speed trainer), -1 when stopped */
  bar: number
  /** Raise (or lower) the tempo automatically every few bars. */
  trainer: SpeedTrainer
}

type Listener = (s: MetronomeState) => void

class Metronome {
  state: MetronomeState = { running: false, bpm: 80, beatsPerBar: 4, subdivision: 1, accent: true, volume: 0.7, beat: -1, bar: -1, trainer: DEFAULT_TRAINER }
  private listeners = new Set<Listener>()
  private timer: number | null = null
  private nextTime = 0
  private tick = 0
  private taps: number[] = []
  /** Set when the speed trainer has finished: no more clicks are sounded. */
  private finishing = false

  constructor() {
    try {
      const saved = JSON.parse(localStorage.getItem('fretwise.metronome') ?? '{}')
      this.state = { ...this.state, ...saved, trainer: { ...DEFAULT_TRAINER, ...saved.trainer }, running: false, beat: -1, bar: -1 }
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
    const { bpm, beatsPerBar, subdivision, accent, volume, trainer } = this.state
    try {
      localStorage.setItem('fretwise.metronome', JSON.stringify({ bpm, beatsPerBar, subdivision, accent, volume, trainer }))
    } catch {
      /* ignore */
    }
    for (const l of this.listeners) l({ ...this.state })
  }

  set(patch: Partial<Omit<MetronomeState, 'running' | 'beat' | 'bar'>>) {
    if (patch.bpm !== undefined) patch.bpm = Math.min(300, Math.max(20, Math.round(patch.bpm)))
    this.state = { ...this.state, ...patch }
    this.emit()
  }

  start() {
    if (this.state.running) return
    const { ctx } = audio()
    this.tick = 0
    this.finishing = false
    this.nextTime = ctx.currentTime + 0.06
    const { trainer } = this.state
    this.state = { ...this.state, running: true, bar: 0, ...(trainer.enabled ? { bpm: trainer.from } : {}) }
    this.timer = window.setInterval(() => this.schedule(), 25)
    this.schedule()
    this.emit()
  }

  stop() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
    this.state = { ...this.state, running: false, beat: -1, bar: -1 }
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
    while (this.nextTime < ctx.currentTime + 0.12) {
      this.click(this.nextTime, this.tick)
      this.tick++
      // read the tempo for every click: the speed trainer may just have changed it
      this.nextTime += 60 / this.state.bpm / this.state.subdivision
    }
  }

  private click(when: number, tick: number) {
    const { ctx, out } = audio()
    const { subdivision, beatsPerBar, accent, volume } = this.state
    const isBeat = tick % subdivision === 0
    const beat = Math.floor(tick / subdivision) % beatsPerBar
    const isDownbeat = isBeat && beat === 0
    const bar = Math.floor(tick / subdivision / beatsPerBar)
    if (isDownbeat && this.state.trainer.enabled) this.applyTrainer(bar, when)
    if (this.finishing) return
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.frequency.value = isDownbeat && accent ? 1600 : isBeat ? 1000 : 700
    // exponential ramps cannot reach 0, so a muted metronome still ramps to a tiny value
    const peak = Math.max(0.0001, (isBeat ? 1 : 0.45) * volume)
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
        this.state = { ...this.state, beat, bar }
        this.emit()
      }, delay)
    }
  }

  /** At the start of each bar: change the tempo, or stop once the run is over. */
  private applyTrainer(bar: number, when: number) {
    const { bpm, done } = trainerAt(this.state.trainer, bar)
    if (done) {
      if (!this.finishing) {
        this.finishing = true
        window.setTimeout(() => this.stop(), Math.max(0, (when - audio().ctx.currentTime) * 1000))
      }
      return
    }
    if (bpm !== this.state.bpm) this.state = { ...this.state, bpm }
  }
}

export const metronome = new Metronome()
