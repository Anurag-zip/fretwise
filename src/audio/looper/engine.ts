// The looper engine: owns the session, plays every track in a loop with a lookahead scheduler,
// records the microphone exactly one loop long, runs each track through its effects, and
// renders the mix to a WAV file. React subscribes to it like the metronome.

import { audio } from '../engine'
import { buildEffect, defaultParams, type EffectNode, type EffectParams, type EffectType } from './effects'
import { playBass, playClick, playDrum, playKeys } from './instruments'
import { Recorder } from './recorder'
import { DEFAULT_SESSION, fitTempo, loopIsSet, mixLayers, newTrack, nextName, sessionLoopSeconds, type AudioTrack, type EffectSlot, type Session, type Track, type TrackKind, type TrackSpec } from './session'
import { loadSession, saveSession } from './storage'
import { playInstrument, warmUp } from './voices'
import { encodeWav } from './wav'
import { bassLine, chordSpans, drumLoop, drumStyle, keysPart, METERS, stepTime, STRAIGHT, type Swing } from '../../theory/loopKit'
import { instrumentPart } from '../../theory/loopParts'

export interface RecordingState {
  trackId: string
  /** Free: the first loop, ended by the user. Otherwise exactly one loop. */
  free: boolean
  /** Audio-clock times. `end` is unknown while a free recording runs. */
  start: number
  end: number | null
}

export interface LooperState {
  session: Session
  playing: boolean
  /** Audio-clock time of the loop's first beat (the loop repeats every `loopSeconds`). */
  t0: number
  loopSeconds: number
  recording: RecordingState | null
  /** Hear the microphone through the track's effects while recording (headphones only!). */
  monitor: boolean
  micReady: boolean
  error: string | null
}

type Listener = (s: LooperState) => void

/** Something to play at a time inside the loop. */
interface LoopEvent {
  time: number
  play: (ctx: BaseAudioContext, dest: AudioNode, when: number) => AudioScheduledSourceNode[]
  /** The notes it plays (instrument parts), so plucked strings can be rendered ahead of time. */
  midis?: number[]
}

interface TrackNodes {
  input: GainNode
  effects: EffectNode[]
  effectKey: string
  fader: GainNode
  pan: StereoPannerNode
  analyser: AnalyserNode
  buffer: AudioBuffer | null
  layersRef: Float32Array[] | null
  sources: Set<AudioScheduledSourceNode>
  events: LoopEvent[]
  eventsKey: string
}

const LOOKAHEAD = 0.2
const uid = () => Math.random().toString(36).slice(2, 10)

class Looper {
  state: LooperState = { session: DEFAULT_SESSION, playing: false, t0: 0, loopSeconds: sessionLoopSeconds(DEFAULT_SESSION), recording: null, monitor: false, micReady: false, error: null }
  private listeners = new Set<Listener>()
  private nodes = new Map<string, TrackNodes>()
  private master: GainNode | null = null
  private clickBus: GainNode | null = null
  private recorder: Recorder | null = null
  private timer: number | null = null
  private scheduledUntil = 0
  private clicks = new Set<AudioScheduledSourceNode>()
  private user: string | null = null
  private saveTimer: number | null = null
  private monitorTo: AudioNode | null = null

  // ── State ───────────────────────────────────────────────────

  subscribe(fn: Listener) {
    this.listeners.add(fn)
    fn(this.state)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit(patch: Partial<LooperState>) {
    this.state = { ...this.state, ...patch }
    this.state.loopSeconds = sessionLoopSeconds(this.state.session)
    this.listeners.forEach((f) => f(this.state))
  }

  private setSession(session: Session, save = true) {
    this.emit({ session })
    this.syncGraph()
    if (save) this.scheduleSave()
  }

  /** Changes session settings (tempo, bars, chords, click…). */
  update(patch: Partial<Session>) {
    const s = this.state.session
    // tempo, meter and length are fixed by recordings: a recording can't be stretched
    const locked = s.tracks.some((t) => t.kind === 'audio' && t.layers.length)
    const { bpm, bars, meter, ...rest } = patch
    const next = { ...s, ...rest, ...(locked ? {} : { bpm: bpm ?? s.bpm, bars: bars ?? s.bars, meter: meter ?? s.meter }) }
    const lengthChanged = next.bpm !== s.bpm || next.bars !== s.bars || next.meter !== s.meter
    this.setSession(next)
    if (lengthChanged && this.state.playing) this.restart()
  }

  /** Loads the user's saved session. */
  async setUser(id: string | null) {
    if (id === this.user) return
    this.stop()
    this.user = id
    const saved = id ? await loadSession(id) : null
    this.nodes.forEach((n) => this.dropNodes(n))
    this.nodes.clear()
    this.setSession(saved ? { ...DEFAULT_SESSION, ...saved } : DEFAULT_SESSION, false)
  }

  private scheduleSave() {
    if (!this.user) return
    if (this.saveTimer) window.clearTimeout(this.saveTimer)
    const user = this.user
    this.saveTimer = window.setTimeout(() => void saveSession(user, this.state.session), 800)
  }

  // ── Tracks and effects ──────────────────────────────────────

  /** Adds a track (at the end, or right after the track `after`) and returns its id. There is no limit. */
  addTrack(spec: TrackSpec | TrackKind, after?: string): string {
    const s = this.state.session
    const id = uid()
    let track = newTrack(spec, s.tracks, id)
    // a drum track's tempo follows its style when nothing else has set the loop yet
    if (track.kind === 'drums' && !loopIsSet(s)) {
      const st = drumStyle(track.groove.style)
      this.setSession({ ...s, meter: st.meter, bpm: Math.round((st.bpm[0] + st.bpm[1]) / 2) })
    }
    if (track.kind === 'audio') track = { ...track, sampleRate: audio().ctx.sampleRate }
    this.insertTrack(track, after)
    return id
  }

  private insertTrack(track: Track, after?: string) {
    const tracks = [...this.state.session.tracks]
    const i = after ? tracks.findIndex((t) => t.id === after) : -1
    tracks.splice(i < 0 ? tracks.length : i + 1, 0, track)
    this.setSession({ ...this.state.session, tracks })
  }

  /** A copy of a track (its part or recording and its effects) right below it. */
  duplicateTrack(id: string): string | null {
    const t = this.state.session.tracks.find((x) => x.id === id)
    if (!t) return null
    const copy = { ...t, id: uid(), name: nextName(t.name.replace(/ \d+$/, ''), this.state.session.tracks), solo: false, effects: t.effects.map((e) => ({ ...e, id: uid() })) }
    this.insertTrack(copy, id)
    return copy.id
  }

  removeTrack(id: string) {
    if (this.state.recording?.trackId === id) this.cancelRecording()
    const n = this.nodes.get(id)
    if (n) this.dropNodes(n)
    this.nodes.delete(id)
    this.setSession({ ...this.state.session, tracks: this.state.session.tracks.filter((t) => t.id !== id) })
    // nothing left that sets the loop (no recording, no part): stop, so the next recording starts afresh
    if (!this.state.recording && !loopIsSet(this.state.session)) this.stop()
  }

  updateTrack(id: string, patch: Partial<Track>) {
    this.setSession({ ...this.state.session, tracks: this.state.session.tracks.map((t) => (t.id === id ? ({ ...t, ...patch } as Track) : t)) })
  }

  moveTrack(id: string, by: number) {
    const tracks = [...this.state.session.tracks]
    const i = tracks.findIndex((t) => t.id === id)
    const j = i + by
    if (i < 0 || j < 0 || j >= tracks.length) return
    ;[tracks[i], tracks[j]] = [tracks[j], tracks[i]]
    this.setSession({ ...this.state.session, tracks })
  }

  private editEffects(trackId: string, f: (fx: EffectSlot[]) => EffectSlot[]) {
    const t = this.state.session.tracks.find((x) => x.id === trackId)
    if (t) this.updateTrack(trackId, { effects: f(t.effects) })
  }

  /** Adds effects to the end of a track's chain (with optional settings). */
  addEffects(trackId: string, list: { type: EffectType; params?: EffectParams }[]) {
    this.editEffects(trackId, (fx) => [...fx, ...list.map((e) => ({ id: uid(), type: e.type, on: true, params: { ...defaultParams(e.type), ...e.params } }))])
  }

  updateEffect(trackId: string, effectId: string, patch: { on?: boolean; params?: EffectParams }) {
    this.editEffects(trackId, (fx) => fx.map((e) => (e.id === effectId ? { ...e, ...patch, params: { ...e.params, ...patch.params } } : e)))
  }

  removeEffect(trackId: string, effectId: string) {
    this.editEffects(trackId, (fx) => fx.filter((e) => e.id !== effectId))
  }

  moveEffect(trackId: string, effectId: string, by: number) {
    this.editEffects(trackId, (fx) => {
      const out = [...fx]
      const i = out.findIndex((e) => e.id === effectId)
      const j = i + by
      if (i < 0 || j < 0 || j >= out.length) return fx
      ;[out[i], out[j]] = [out[j], out[i]]
      return out
    })
  }

  /**
   * Records another pass over a recording as a new track right below it (same colour), so every
   * take has its own volume, pan, effects and delete button.
   */
  async overdub(trackId: string) {
    const src = this.state.session.tracks.find((t) => t.id === trackId)
    if (!src || this.state.recording || !(await this.enableMic())) return
    const base = src.name.replace(/ · overdub \d+$/, '')
    // below the earlier overdubs of the same recording, so the takes stay in order
    const tracks = this.state.session.tracks
    let after = tracks.findIndex((t) => t.id === trackId)
    while (tracks[after + 1]?.name.startsWith(`${base} · overdub`)) after++
    const id = this.addTrack({ kind: 'audio', label: `${base} · overdub` }, tracks[after].id)
    this.updateTrack(id, { color: src.color })
    await this.record(id)
  }

  /** Removes the last overdub layer of a recording (sessions saved before overdubs became tracks). */
  undoLayer(trackId: string) {
    const t = this.state.session.tracks.find((x) => x.id === trackId)
    if (t?.kind === 'audio') this.updateTrack(trackId, { layers: t.layers.slice(0, -1) })
  }

  /** Live level of a track, 0–1, for its meter. */
  level(trackId: string): number {
    const n = this.nodes.get(trackId)
    if (!n) return 0
    const data = new Float32Array(n.analyser.fftSize)
    n.analyser.getFloatTimeDomainData(data)
    let peak = 0
    for (const x of data) peak = Math.max(peak, Math.abs(x))
    return Math.min(1, peak)
  }

  // ── Audio graph ─────────────────────────────────────────────

  private bus() {
    const { ctx, out } = audio()
    if (!this.master) {
      this.master = ctx.createGain()
      this.master.connect(out)
      this.clickBus = ctx.createGain()
      this.clickBus.gain.value = 0.6
      this.clickBus.connect(out)
    }
    return { ctx, master: this.master, clickBus: this.clickBus! }
  }

  /** Brings the Web Audio graph in line with the session. */
  private syncGraph() {
    const { ctx, master } = this.bus()
    const s = this.state.session
    master.gain.setTargetAtTime(s.master, ctx.currentTime, 0.02)
    const anySolo = s.tracks.some((t) => t.solo)
    for (const [id, n] of this.nodes)
      if (!s.tracks.some((t) => t.id === id)) {
        this.dropNodes(n)
        this.nodes.delete(id)
      }
    for (const t of s.tracks) {
      let n = this.nodes.get(t.id)
      if (!n) {
        const input = ctx.createGain()
        const fader = ctx.createGain()
        const pan = ctx.createStereoPanner()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 512
        fader.connect(pan).connect(analyser).connect(master)
        // a key no effect list can produce, so the chain is always connected the first time
        n = { input, effects: [], effectKey: '\u0000', fader, pan, analyser, buffer: null, layersRef: null, sources: new Set(), events: [], eventsKey: '' }
        this.nodes.set(t.id, n)
      }
      // effect chain: rebuilt when effects are added, removed, reordered or switched; otherwise just re-set
      const key = t.effects.map((e) => `${e.id}:${e.on}`).join(',')
      if (key !== n.effectKey) {
        n.input.disconnect()
        n.effects.forEach((e) => {
          e.output.disconnect()
          e.dispose()
        })
        n.effects = t.effects.filter((e) => e.on).map((e) => buildEffect(ctx, e.type, e.params, s.bpm))
        chain(n.input, n.effects).connect(n.fader)
        n.effectKey = key
      } else t.effects.filter((e) => e.on).forEach((e, i) => n.effects[i]?.set(e.params, s.bpm))
      const audible = !t.mute && (!anySolo || t.solo)
      n.fader.gain.setTargetAtTime(audible ? t.volume : 0, ctx.currentTime, 0.015)
      n.pan.pan.setTargetAtTime(t.pan, ctx.currentTime, 0.015)
      if (t.kind === 'audio') {
        if (n.layersRef !== t.layers) {
          n.layersRef = t.layers
          n.buffer = t.layers.length ? toBuffer(ctx, mixLayers(t.layers), t.sampleRate) : null
          if (this.state.playing) this.restartTrackAudio(t.id)
        }
      } else {
        const evKey = JSON.stringify([t, s.chords, s.bpm, s.bars, s.meter, this.feel().ratio])
        if (evKey !== n.eventsKey) {
          n.eventsKey = evKey
          n.events = partEvents(t, s, this.feel())
          if (t.kind === 'inst') warmUp(t.instrument, new Set(n.events.flatMap((e) => e.midis ?? [])), ctx.sampleRate)
        }
      }
    }
  }

  /** The swing of the first drum track: bass and keys follow it so everything grooves together. */
  private feel(): Swing {
    const d = this.state.session.tracks.find((t) => t.kind === 'drums')
    return d?.kind === 'drums' ? drumStyle(d.groove.style).swing : STRAIGHT
  }

  private dropNodes(n: TrackNodes) {
    n.sources.forEach((src) => stopSafely(src))
    n.effects.forEach((e) => e.dispose())
    n.input.disconnect()
    n.analyser.disconnect()
  }

  // ── Transport ───────────────────────────────────────────────

  play(countInBars = 0) {
    if (this.state.playing) return
    const { ctx } = this.bus()
    if (!this.state.session.tracks.length) return
    const beat = 60 / this.state.session.bpm
    const t0 = ctx.currentTime + 0.08 + countInBars * METERS[this.state.session.meter].beats * beat
    if (countInBars) this.countIn(t0, countInBars)
    this.scheduledUntil = ctx.currentTime
    this.emit({ playing: true, t0 })
    this.startTimer()
  }

  stop() {
    if (this.state.recording) this.cancelRecording()
    this.stopTimer()
    this.nodes.forEach((n) => {
      n.sources.forEach((src) => stopSafely(src))
      n.sources.clear()
    })
    this.clicks.forEach((src) => stopSafely(src))
    this.clicks.clear()
    if (this.state.playing) this.emit({ playing: false })
  }

  toggle() {
    if (this.state.playing) this.stop()
    else this.play()
  }

  private restart() {
    this.stop()
    this.play()
  }

  private startTimer() {
    this.stopTimer()
    this.tick()
    this.timer = window.setInterval(() => this.tick(), 25)
  }

  private stopTimer() {
    if (this.timer !== null) window.clearInterval(this.timer)
    this.timer = null
  }

  private countIn(t0: number, bars: number) {
    const { ctx, clickBus } = this.bus()
    const { beats } = METERS[this.state.session.meter]
    const beat = 60 / this.state.session.bpm
    for (let b = 0; b < bars * beats; b++) for (const src of playClick(ctx, clickBus, t0 - (bars * beats - b) * beat, b % beats === 0)) this.track(this.clicks, src)
  }

  /** Lookahead scheduler: queues everything that starts in the next 200 ms. */
  private tick() {
    const { ctx, clickBus } = this.bus()
    const { t0, session: s } = this.state
    const L = sessionLoopSeconds(s)
    const from = Math.max(this.scheduledUntil, ctx.currentTime)
    const to = ctx.currentTime + LOOKAHEAD
    if (to <= from || L <= 0) return
    const first = Math.max(0, Math.floor((from - t0) / L))
    const last = Math.floor((to - t0) / L)
    for (let k = first; k <= last; k++) {
      const start = t0 + k * L
      for (const t of s.tracks) {
        const n = this.nodes.get(t.id)
        if (!n) continue
        if (t.kind === 'audio') {
          if (n.buffer && start >= from && start < to) this.startBuffer(n, start, 0)
        } else
          for (const ev of n.events) {
            const when = start + ev.time
            if (when >= from && when < to) for (const src of ev.play(ctx, n.input, when)) this.track(n.sources, src)
          }
      }
      if (s.click || this.state.recording) {
        const { beats } = METERS[s.meter]
        const beat = 60 / s.bpm
        for (let b = 0; b < s.bars * beats; b++) {
          const when = start + b * beat
          if (when >= from && when < to) for (const src of playClick(ctx, clickBus, when, b % beats === 0)) this.track(this.clicks, src)
        }
      }
    }
    this.scheduledUntil = to
  }

  private startBuffer(n: TrackNodes, when: number, offset: number) {
    if (!n.buffer) return
    const { ctx } = this.bus()
    const src = ctx.createBufferSource()
    src.buffer = n.buffer
    src.connect(n.input)
    src.start(when, offset, Math.max(0, sessionLoopSeconds(this.state.session) - offset))
    this.track(n.sources, src)
  }

  /** After a recording changes while playing: play it from where the loop is now. */
  private restartTrackAudio(id: string) {
    const n = this.nodes.get(id)
    if (!n) return
    n.sources.forEach((src) => stopSafely(src))
    n.sources.clear()
    if (!n.buffer) return
    const { ctx } = this.bus()
    const L = sessionLoopSeconds(this.state.session)
    const now = ctx.currentTime + 0.03
    const { t0 } = this.state
    if (now < t0) return // the count-in is still running: the scheduler starts it on time
    const k = Math.floor((now - t0) / L)
    const offset = now - (t0 + k * L)
    this.startBuffer(n, now, offset)
    // loop starts already queued by the scheduler happened without this buffer
    for (let b = t0 + (k + 1) * L; b < this.scheduledUntil; b += L) this.startBuffer(n, b, 0)
  }

  private track(set: Set<AudioScheduledSourceNode>, src: AudioScheduledSourceNode) {
    set.add(src)
    src.addEventListener('ended', () => set.delete(src))
  }

  // ── Recording ───────────────────────────────────────────────

  async enableMic(): Promise<boolean> {
    const { ctx } = this.bus()
    try {
      if (!this.recorder) this.recorder = new Recorder(ctx)
      await this.recorder.open()
      this.emit({ micReady: true, error: null })
      return true
    } catch {
      this.emit({ error: 'The microphone could not be opened. Allow microphone access in your browser and try again.' })
      return false
    }
  }

  setMonitor(on: boolean) {
    this.emit({ monitor: on })
    this.routeMonitor()
  }

  private routeMonitor() {
    const src = this.recorder?.source
    if (!src) return
    if (this.monitorTo) {
      try {
        src.disconnect(this.monitorTo)
      } catch {
        /* not connected */
      }
      this.monitorTo = null
    }
    const r = this.state.recording
    if (this.state.monitor && r) {
      const n = this.nodes.get(r.trackId)
      if (n) {
        src.connect(n.input)
        this.monitorTo = n.input
      }
    }
  }

  /**
   * Records into a track (a new one when `trackId` is null). The very first recording can be free
   * length: call `finishRecording` to close the loop. After that, every recording is one loop long,
   * starting on the next loop (with a count-in when stopped); recording onto a track adds a layer.
   */
  async record(trackId: string | null = null) {
    if (this.state.recording) return
    if (!(await this.enableMic())) return
    const { ctx } = this.bus()
    const s = this.state.session
    const id = trackId ?? this.addTrack('audio')
    const latency = this.recorder!.roundTrip() + s.latencyMs / 1000

    if (!loopIsSet(this.state.session) && s.firstLoop === 'free') {
      // free length: from now until the user closes the loop
      const start = ctx.currentTime + 0.05
      this.emit({ recording: { trackId: id, free: true, start, end: null } })
      this.routeMonitor()
      const data = await this.recorder!.capture(start + latency, Infinity)
      const rec = this.currentRecording()
      if (!rec || rec.end === null) return
      const fit = fitTempo(rec.end - rec.start, this.state.session.meter)
      // the loop starts again the moment it was closed
      this.emit({ recording: null, t0: rec.end, playing: true })
      this.scheduledUntil = rec.end
      this.setSession({ ...this.state.session, bpm: fit.bpm, bars: fit.bars, tracks: this.state.session.tracks.map((t) => (t.id === id && t.kind === 'audio' ? { ...t, layers: [data], sampleRate: ctx.sampleRate } : t)) })
      this.routeMonitor()
      this.startTimer()
      return
    }

    // one loop, on the loop grid
    if (!this.state.playing) this.play(s.countIn ? 1 : 0)
    const L = sessionLoopSeconds(this.state.session)
    const { t0 } = this.state
    const now = ctx.currentTime + 0.05
    const start = now <= t0 ? t0 : t0 + Math.ceil((now - t0) / L) * L
    const end = start + L
    this.emit({ recording: { trackId: id, free: false, start, end } })
    this.routeMonitor()
    const data = await this.recorder!.capture(start + latency, end + latency)
    const rec = this.currentRecording()
    if (!rec || rec.trackId !== id) return
    const t = this.state.session.tracks.find((x) => x.id === id)
    this.emit({ recording: null })
    this.routeMonitor()
    if (t?.kind === 'audio') this.updateTrack(id, { layers: [...t.layers, data], sampleRate: ctx.sampleRate } as Partial<AudioTrack>)
  }

  /** Read fresh after an await (TypeScript would keep an earlier narrowing). */
  private currentRecording(): RecordingState | null {
    return this.state.recording
  }

  /** Closes a free-length first loop now. */
  finishRecording() {
    const r = this.state.recording
    if (!r || !r.free || r.end !== null) return
    const { ctx } = this.bus()
    const end = ctx.currentTime
    if (end - r.start < 0.5) return this.cancelRecording()
    this.emit({ recording: { ...r, end } })
    this.recorder?.finish(end + this.recorder.roundTrip() + this.state.session.latencyMs / 1000)
  }

  cancelRecording() {
    const r = this.state.recording
    if (!r) return
    this.recorder?.cancel()
    this.emit({ recording: null })
    this.routeMonitor()
    // a new, still-empty track goes away again
    const t = this.state.session.tracks.find((x) => x.id === r.trackId)
    if (t?.kind === 'audio' && !t.layers.length) this.removeTrack(t.id)
  }

  // ── Export ──────────────────────────────────────────────────

  /** Renders `loops` passes of the mix (plus a tail for reverb and delay) to a WAV file. */
  async exportWav(loops: number): Promise<Blob> {
    const s = this.state.session
    const sr = audio().ctx.sampleRate
    const L = sessionLoopSeconds(s)
    const ctx = new OfflineAudioContext(2, Math.ceil((L * loops + 2) * sr), sr)
    const master = ctx.createGain()
    master.gain.value = s.master
    master.connect(ctx.destination)
    const anySolo = s.tracks.some((t) => t.solo)
    for (const t of s.tracks) {
      if (t.mute || (anySolo && !t.solo)) continue
      const input = ctx.createGain()
      const fader = ctx.createGain()
      fader.gain.value = t.volume
      const pan = ctx.createStereoPanner()
      pan.pan.value = t.pan
      const fx = t.effects.filter((e) => e.on).map((e) => buildEffect(ctx, e.type, e.params, s.bpm))
      chain(input, fx).connect(fader).connect(pan).connect(master)
      for (let k = 0; k < loops; k++) {
        if (t.kind === 'audio') {
          if (!t.layers.length) continue
          const src = ctx.createBufferSource()
          src.buffer = toBuffer(ctx, mixLayers(t.layers), t.sampleRate)
          src.connect(input)
          src.start(k * L, 0, L)
        } else for (const ev of partEvents(t, s, this.feel())) ev.play(ctx, input, k * L + ev.time)
      }
    }
    const out = await ctx.startRendering()
    return new Blob([encodeWav([out.getChannelData(0), out.getChannelData(1)], sr)], { type: 'audio/wav' })
  }
}

// ── Helpers ───────────────────────────────────────────────────

/** Connects `input` through the effects in order; returns the last node. */
function chain(input: AudioNode, effects: EffectNode[]): AudioNode {
  let at = input
  for (const e of effects) {
    at.connect(e.input)
    at = e.output
  }
  return at
}

function stopSafely(src: AudioScheduledSourceNode) {
  try {
    src.stop()
  } catch {
    /* already stopped */
  }
}

function toBuffer(ctx: BaseAudioContext, data: Float32Array, sampleRate: number): AudioBuffer {
  const buf = ctx.createBuffer(1, Math.max(1, data.length), sampleRate)
  buf.copyToChannel(new Float32Array(data), 0)
  return buf
}

/** The events of a drum, bass or keys track over one loop. */
function partEvents(t: Track, s: Session, feel: Swing): LoopEvent[] {
  if (t.kind === 'audio') return []
  const stepSec = 60 / s.bpm / METERS[s.meter].beatSteps
  if (t.kind === 'drums') {
    const swing = drumStyle(t.groove.style).swing
    // a groove written in another meter still plays: its steps wrap into the loop's bars
    const total = s.bars * METERS[s.meter].steps
    return drumLoop(t.groove, s.bars)
      .filter((h) => h.step < total)
      .map((h) => ({ time: stepTime(h.step, s.meter, s.bpm, swing), play: (ctx, dest, when) => playDrum(ctx, dest, h.voice, when, h.vel, t.kit) }))
  }
  const spans = chordSpans(s.chords, s.meter, s.bars)
  if (t.kind === 'inst')
    return instrumentPart(t.instrument, t.style, spans, s.meter, t.seed, t.octave).map((n) => ({
      time: stepTime(n.step, s.meter, s.bpm, feel),
      midis: n.midis,
      play: (ctx, dest, when) => playInstrument(ctx, dest, t.instrument, { midis: n.midis, dur: n.len * stepSec * 0.95, vel: n.vel, strum: n.strum, muted: n.muted }, when),
    }))
  if (t.kind === 'bass')
    return bassLine(t.style, spans, s.meter, t.seed).map((n) => ({ time: stepTime(n.step, s.meter, s.bpm, feel), play: (ctx, dest, when) => playBass(ctx, dest, t.sound, n.midis[0], when, n.len * stepSec * 0.95, n.vel) }))
  return keysPart(t.style, spans, s.meter, t.seed).map((n) => ({
    time: stepTime(n.step, s.meter, s.bpm, feel),
    play: (ctx, dest, when) => n.midis.flatMap((m) => playKeys(ctx, dest, t.sound, m, when, n.len * stepSec * 0.95, n.vel)),
  }))
}

export const looper = new Looper()
