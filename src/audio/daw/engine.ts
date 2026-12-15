// The Studio engine: owns the open project, plays every track's clips with a lookahead scheduler
// (looping a region if asked), records the microphone (up to 30 minutes) and notes from a MIDI or
// computer keyboard, applies edits with undo, saves to IndexedDB and renders WAV files.
// It reuses the looper's instruments, effects and voices. React subscribes like the looper.

import { audio } from '../engine'
import { buildEffect, defaultParams, type EffectNode, type EffectParams, type EffectType } from '../looper/effects'
import { playBass, playClick, playDrum, playKeys, type BassSound, type DrumKit, type KeysSound } from '../looper/instruments'
import type { EffectSlot } from '../looper/session'
import { playInstrument, warmUp } from '../looper/voices'
import { encodeWav } from '../looper/wav'
import { buildPeaks, processRange, slice, type Peaks, type Process } from './dsp'
import { connectMidi, type MidiStatus } from './midiInput'
import {
  barSeconds,
  beatSeconds,
  beatsPerBar,
  clipEnd,
  compatible,
  copyRange,
  defaultGenerator,
  defaultSound,
  drumVoiceOf,
  editorFor,
  generateNotes,
  groupNotes,
  insertClips,
  MAX_SECONDS,
  newProject,
  newTrack,
  nextName,
  projectEnd,
  pushHistory,
  redo as redoStep,
  removeRange,
  splitClip,
  undo as undoStep,
  usedSources,
  type AudioClip,
  type Clip,
  type DawTrack,
  type Generator,
  type History,
  type MidiNote,
  type NoteClip,
  type PlayEvent,
  type Project,
  type Selection,
  type TrackKind,
} from './project'
import { LongRecorder } from './recorder'
import { deleteProject, lastProjectId, listProjects, loadProject, loadSource, pruneSources, saveProject, saveSource, setLastProjectId, type ProjectMeta } from './storage'
import { DRUM_VOICES } from '../../theory/loopKit'
import type { InstrumentId } from '../../theory/loopParts'

export interface RecordingInfo {
  /** The audio track the microphone records onto. */
  audioTrack: string | null
  /** The instrument track live notes are recorded onto. */
  noteTrack: string | null
  /** Project time where the take starts. */
  start: number
}

export interface DawState {
  project: Project
  playing: boolean
  recording: RecordingInfo | null
  /** Where playback starts, and the cursor while stopped. */
  cursor: number
  selection: Selection
  selectedClip: { track: string; clip: string } | null
  focusTrack: string | null
  canUndo: boolean
  canRedo: boolean
  hasClipboard: boolean
  micReady: boolean
  monitor: boolean
  midi: MidiStatus
  projects: ProjectMeta[]
  loading: boolean
  busy: string | null
  error: string | null
  /** Bumped when recordings are added, so waveforms redraw. */
  sources: number
}

type Listener = (s: DawState) => void

interface TrackNodes {
  input: GainNode
  effects: EffectNode[]
  effectKey: string
  fader: GainNode
  mute: GainNode
  pan: StereoPannerNode
  analyser: AnalyserNode
}

interface Clipboard {
  length: number
  tracks: { kind: TrackKind; clips: Clip[] }[]
}

/** Where to play things: the live context or an offline render. */
interface Env {
  ctx: BaseAudioContext
  input: (trackId: string) => AudioNode | null
  keep: (src: AudioScheduledSourceNode) => void
  buffer: (id: string) => AudioBuffer | undefined
  clickTo: AudioNode | null
  /** Project time before which clicks always sound (the count-in). */
  clickUntil: number
}

const LOOKAHEAD = 0.25
const uid = () => Math.random().toString(36).slice(2, 10)
const EMPTY_SEL: Selection = { start: 0, end: 0, tracks: [] }

class Daw {
  state: DawState = {
    project: newProject('local'),
    playing: false,
    recording: null,
    cursor: 0,
    selection: EMPTY_SEL,
    selectedClip: null,
    focusTrack: null,
    canUndo: false,
    canRedo: false,
    hasClipboard: false,
    micReady: false,
    monitor: false,
    midi: { supported: false, inputs: [] },
    projects: [],
    loading: true,
    busy: null,
    error: null,
    sources: 0,
  }
  private listeners = new Set<Listener>()
  private history: History = { past: [], future: [] }
  private clipboard: Clipboard | null = null
  private user: string | null = null
  private buffers = new Map<string, AudioBuffer>()
  private peakCache = new Map<string, Peaks>()
  private nodes = new Map<string, TrackNodes>()
  private master: GainNode | null = null
  private masterAnalyser: AnalyserNode | null = null
  private clickBus: GainNode | null = null
  private recorder: LongRecorder | null = null
  private sources = new Set<AudioScheduledSourceNode>()
  private timer: number | null = null
  private saveTimer: number | null = null
  /** Audio-clock time ↔ project time, one anchor per start and loop wrap. */
  private anchors: { ctx: number; tl: number }[] = []
  private cursorCtx = 0
  private cursorTl = 0
  private fresh = true
  private playFrom = 0
  private recStartCtx = 0
  private held = new Map<number, { start: number; vel: number }>()
  private takeNotes: MidiNote[] = []
  private midiWired = false
  /** Set while a take is being recorded (before the state says so, for the first scheduling pass). */
  private recFrom: number | null = null

  // ── State ───────────────────────────────────────────────────

  subscribe(fn: Listener) {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private emit(patch: Partial<DawState>) {
    this.state = { ...this.state, ...patch, canUndo: this.history.past.length > 0, canRedo: this.history.future.length > 0, hasClipboard: !!this.clipboard }
    this.listeners.forEach((f) => f(this.state))
  }

  private get p() {
    return this.state.project
  }

  /** Replaces the project. Clip changes restart playback from where it is, so you hear them. */
  private commit(next: Project, { history = true, replay = true }: { history?: boolean; replay?: boolean } = {}) {
    if (history) this.history = pushHistory(this.history, this.p)
    const project = { ...next, updated: Date.now() }
    const clipsChanged = project.tracks.length !== this.p.tracks.length || project.tracks.some((t, i) => t.clips !== this.p.tracks[i]?.clips || t.sound !== this.p.tracks[i]?.sound)
    const timingChanged = project.bpm !== this.p.bpm || project.loop !== this.p.loop
    this.emit({ project })
    this.syncGraph()
    this.scheduleSave()
    if (replay && this.state.playing && !this.state.recording && (clipsChanged || timingChanged)) this.replay()
  }

  private mapTrack(id: string, f: (t: DawTrack) => DawTrack): Project {
    return { ...this.p, tracks: this.p.tracks.map((t) => (t.id === id ? f(t) : t)) }
  }

  private track(id: string | null | undefined) {
    return this.p.tracks.find((t) => t.id === id)
  }

  // ── Projects ────────────────────────────────────────────────

  async setUser(id: string | null) {
    if (id === this.user) return
    this.stop()
    this.user = id
    if (!id) return this.emit({ loading: false })
    this.emit({ loading: true })
    const projects = await listProjects(id).catch(() => [])
    const last = lastProjectId(id)
    const pick = projects.find((m) => m.id === last) ?? projects[0]
    this.emit({ projects })
    if (pick) await this.openProject(pick.id)
    else this.newProject()
    this.wireMidi()
  }

  newProject(name = 'Untitled song') {
    this.stop()
    const project = newProject(uid(), name)
    this.history = { past: [], future: [] }
    this.resetGraph()
    this.emit({ project, cursor: 0, selection: EMPTY_SEL, selectedClip: null, focusTrack: null, loading: false, projects: [{ id: project.id, name, updated: project.updated, tracks: 0 }, ...this.state.projects] })
    if (this.user) setLastProjectId(this.user, project.id)
    this.scheduleSave()
  }

  async openProject(id: string) {
    if (!this.user) return
    this.stop()
    this.emit({ loading: true })
    const project = await loadProject(this.user, id)
    if (!project) return this.newProject()
    const used = usedSources([project])
    this.buffers.clear()
    this.peakCache.clear()
    const { ctx } = audio()
    for (const sid of used) {
      const s = await loadSource(project.id, sid).catch(() => null)
      if (!s) continue
      const buf = ctx.createBuffer(s.channels.length, Math.max(1, s.channels[0].length), s.sampleRate)
      s.channels.forEach((ch, i) => buf.copyToChannel(ch as Float32Array<ArrayBuffer>, i))
      this.buffers.set(sid, buf)
    }
    void pruneSources(project.id, used)
    this.history = { past: [], future: [] }
    this.resetGraph()
    setLastProjectId(this.user, id)
    this.emit({ project, cursor: 0, selection: EMPTY_SEL, selectedClip: null, focusTrack: project.tracks[0]?.id ?? null, loading: false, sources: this.state.sources + 1 })
    this.syncGraph()
  }

  async removeProject(id: string) {
    if (!this.user) return
    await deleteProject(this.user, id)
    const projects = this.state.projects.filter((m) => m.id !== id)
    this.emit({ projects })
    if (id === this.p.id) {
      if (projects[0]) await this.openProject(projects[0].id)
      else this.newProject()
    }
  }

  rename(name: string) {
    this.commit({ ...this.p, name: name.slice(0, 80) || 'Untitled song' }, { history: false })
  }

  /** Song settings: tempo, meter, loop, click, snap, master volume… */
  update(patch: Partial<Project>, history = false) {
    const next = { ...this.p, ...patch }
    if (patch.bpm !== undefined) next.bpm = Math.max(30, Math.min(300, patch.bpm))
    this.commit(next, { history })
    if (patch.master !== undefined && this.master) this.master.gain.setTargetAtTime(next.master, audio().ctx.currentTime, 0.02)
  }

  private scheduleSave() {
    if (!this.user) return
    if (this.saveTimer) clearTimeout(this.saveTimer)
    const user = this.user
    this.saveTimer = window.setTimeout(() => {
      const p = this.p
      void saveProject(user, p)
        .then(() => {
          const meta = { id: p.id, name: p.name, updated: p.updated, tracks: p.tracks.length }
          this.emit({ projects: [meta, ...this.state.projects.filter((m) => m.id !== p.id)] })
        })
        .catch(() => this.emit({ error: 'Could not save: the browser storage may be full.' }))
    }, 700)
  }

  // ── Undo ────────────────────────────────────────────────────

  undo() {
    const r = undoStep(this.history, this.p)
    if (!r) return
    this.history = r.h
    this.commit(r.project, { history: false })
  }

  redo() {
    const r = redoStep(this.history, this.p)
    if (!r) return
    this.history = r.h
    this.commit(r.project, { history: false })
  }

  // ── Tracks ──────────────────────────────────────────────────

  /** Adds a track; instruments start with a four-bar part at the cursor so they play at once. */
  addTrack(kind: TrackKind, sound = defaultSound(kind)): string {
    const id = uid()
    const t = newTrack(kind, sound, this.p.tracks, id)
    const gen = defaultGenerator(t)
    if (gen) t.clips = [this.makeNoteClip(t, gen, this.state.cursor, 4)]
    if (kind === 'audio') t.armed = true
    this.commit({ ...this.p, tracks: [...this.p.tracks, t] })
    this.emit({ focusTrack: id, selectedClip: t.clips[0] ? { track: id, clip: t.clips[0].id } : null })
    return id
  }

  private makeNoteClip(t: Pick<DawTrack, 'kind' | 'sound' | 'octave'>, gen: Generator | undefined, start: number, bars: number): NoteClip {
    const notes = gen ? generateNotes(t, gen, this.p.meter, bars, uid) : []
    return { id: uid(), name: 'Part', type: 'notes', start, beats: bars * beatsPerBar(this.p), notes, gen }
  }

  removeTrack(id: string) {
    this.commit({ ...this.p, tracks: this.p.tracks.filter((t) => t.id !== id) })
    if (this.state.focusTrack === id) this.emit({ focusTrack: this.p.tracks[0]?.id ?? null, selectedClip: null })
  }

  duplicateTrack(id: string) {
    const t = this.track(id)
    if (!t) return
    const copy: DawTrack = { ...t, id: uid(), name: nextName(t.name, this.p.tracks), solo: false, armed: false, clips: t.clips.map((c) => ({ ...c, id: uid() })), effects: t.effects.map((e) => ({ ...e, id: uid() })) }
    const i = this.p.tracks.indexOf(t)
    const tracks = [...this.p.tracks]
    tracks.splice(i + 1, 0, copy)
    this.commit({ ...this.p, tracks })
  }

  /** Mixer changes (volume, pan, mute, solo, arm, height) don't go into the undo history. */
  updateTrack(id: string, patch: Partial<DawTrack>, history = false) {
    this.commit(
      this.mapTrack(id, (t) => ({ ...t, ...patch })),
      { history },
    )
    this.applyMix()
  }

  /** Changes a track's instrument sound (kit, bass, keys or instrument). */
  setSound(id: string, sound: string) {
    this.commit(this.mapTrack(id, (x) => ({ ...x, sound })))
  }

  moveTrack(id: string, by: number) {
    const tracks = [...this.p.tracks]
    const i = tracks.findIndex((t) => t.id === id)
    const j = i + by
    if (i < 0 || j < 0 || j >= tracks.length) return
    ;[tracks[i], tracks[j]] = [tracks[j], tracks[i]]
    this.commit({ ...this.p, tracks })
  }

  /** Makes a track the current one; a clip selected on another track is let go, so its editor closes. */
  focus(trackId: string | null) {
    const sc = this.state.selectedClip
    this.emit({ focusTrack: trackId, selectedClip: sc && sc.track !== trackId ? null : sc })
  }

  // ── Effects (the looper's effect rack works on these too) ─

  private editEffects(trackId: string, f: (fx: EffectSlot[]) => EffectSlot[]) {
    this.commit(
      this.mapTrack(trackId, (t) => ({ ...t, effects: f(t.effects) })),
      { history: false },
    )
  }

  readonly effects = {
    addEffects: (trackId: string, list: { type: EffectType; params?: EffectParams }[]) => this.editEffects(trackId, (fx) => [...fx, ...list.map((e) => ({ id: uid(), type: e.type, on: true, params: { ...defaultParams(e.type), ...e.params } }))]),
    updateEffect: (trackId: string, effectId: string, patch: { on?: boolean; params?: EffectParams }) =>
      this.editEffects(trackId, (fx) => fx.map((e) => (e.id === effectId ? { ...e, on: patch.on ?? e.on, params: { ...e.params, ...patch.params } } : e))),
    removeEffect: (trackId: string, effectId: string) => this.editEffects(trackId, (fx) => fx.filter((e) => e.id !== effectId)),
    moveEffect: (trackId: string, effectId: string, by: number) =>
      this.editEffects(trackId, (fx) => {
        const list = [...fx]
        const i = list.findIndex((e) => e.id === effectId)
        const j = i + by
        if (i < 0 || j < 0 || j >= list.length) return fx
        ;[list[i], list[j]] = [list[j], list[i]]
        return list
      }),
  }

  // ── Clips ───────────────────────────────────────────────────

  selectClip(trackId: string, clipId: string | null) {
    this.emit({ selectedClip: clipId ? { track: trackId, clip: clipId } : null, focusTrack: trackId })
  }

  clip(trackId: string, clipId: string): Clip | undefined {
    return this.track(trackId)?.clips.find((c) => c.id === clipId)
  }

  /** Replaces a clip (after a move, trim, fade, note edit…). */
  setClip(trackId: string, clip: Clip, history = true) {
    this.commit(
      this.mapTrack(trackId, (t) => ({ ...t, clips: t.clips.map((c) => (c.id === clip.id ? clip : c)) })),
      { history },
    )
  }

  /** Moves a clip to another track of a compatible kind. */
  moveClipToTrack(fromId: string, clipId: string, toId: string, start: number) {
    const from = this.track(fromId)
    const to = this.track(toId)
    const clip = from?.clips.find((c) => c.id === clipId)
    if (!from || !to || !clip) return
    if (fromId === toId) return this.setClip(fromId, { ...clip, start })
    if (!compatible(from.kind, to.kind)) return
    const tracks = this.p.tracks.map((t) => (t.id === fromId ? { ...t, clips: t.clips.filter((c) => c.id !== clipId) } : t.id === toId ? { ...t, clips: [...t.clips, { ...clip, start }] } : t))
    this.commit({ ...this.p, tracks })
    this.emit({ selectedClip: { track: toId, clip: clipId }, focusTrack: toId })
  }

  deleteClip(trackId: string, clipId: string) {
    this.commit(this.mapTrack(trackId, (t) => ({ ...t, clips: t.clips.filter((c) => c.id !== clipId) })))
    if (this.state.selectedClip?.clip === clipId) this.emit({ selectedClip: null })
  }

  duplicateClip(trackId: string, clipId: string) {
    const c = this.clip(trackId, clipId)
    if (!c) return
    const copy = { ...c, id: uid(), start: clipEnd(c, this.p) }
    this.commit(this.mapTrack(trackId, (t) => ({ ...t, clips: [...t.clips, copy] })))
    this.emit({ selectedClip: { track: trackId, clip: copy.id } })
  }

  /** A new empty (or generated) part on an instrument track. */
  addPart(trackId: string, start: number, bars = 4, generate = true) {
    const t = this.track(trackId)
    if (!t || t.kind === 'audio') return
    const clip = this.makeNoteClip(t, generate ? defaultGenerator(t) : undefined, start, bars)
    this.commit(this.mapTrack(trackId, (x) => ({ ...x, clips: [...x.clips, clip] })))
    this.emit({ selectedClip: { track: trackId, clip: clip.id }, focusTrack: trackId })
  }

  /** Fills a part from a generator (a drum groove, or a bass/keys/instrument part from chords). */
  generate(trackId: string, clipId: string, gen: Generator, bars?: number) {
    const t = this.track(trackId)
    const c = this.clip(trackId, clipId)
    if (!t || !c || c.type !== 'notes') return
    const b = bars ?? Math.max(1, Math.round(c.beats / beatsPerBar(this.p)))
    this.setClip(trackId, { ...c, gen, beats: b * beatsPerBar(this.p), notes: generateNotes(t, gen, this.p.meter, b, uid) })
  }

  setNotes(trackId: string, clipId: string, notes: MidiNote[], history = true) {
    const c = this.clip(trackId, clipId)
    if (c?.type === 'notes') this.setClip(trackId, { ...c, notes }, history)
  }

  /** Splits clips at the cursor (on the selected tracks, or all). */
  splitAtCursor() {
    const at = this.state.cursor
    const ids = new Set(this.state.selection.tracks.length ? this.state.selection.tracks : this.p.tracks.map((t) => t.id))
    const tracks = this.p.tracks.map((t) => (ids.has(t.id) ? { ...t, clips: t.clips.flatMap((c) => splitClip(c, at, this.p, uid) ?? [c]) } : t))
    this.commit({ ...this.p, tracks })
  }

  // ── Selection & editing (Audacity-style: a time range on some tracks) ─

  select(selection: Selection) {
    const s = { ...selection, start: Math.max(0, Math.min(selection.start, selection.end)), end: Math.max(selection.start, selection.end) }
    this.emit({ selection: s, cursor: s.start })
  }

  selectAll() {
    this.select({ start: 0, end: projectEnd(this.p), tracks: this.p.tracks.map((t) => t.id) })
  }

  private hasRange() {
    const s = this.state.selection
    return s.end - s.start > 0.001 && s.tracks.length > 0
  }

  /** The time range edits apply to: the selection, or the selected clip. */
  private editRange(): Selection | null {
    if (this.hasRange()) return this.state.selection
    const sc = this.state.selectedClip
    const c = sc && this.clip(sc.track, sc.clip)
    return sc && c ? { start: c.start, end: clipEnd(c, this.p), tracks: [sc.track] } : null
  }

  copy() {
    const r = this.editRange()
    if (!r) return
    const tracks = this.p.tracks.filter((t) => r.tracks.includes(t.id)).map((t) => ({ kind: t.kind, clips: copyRange(t.clips, r.start, r.end, this.p, uid) }))
    this.clipboard = { length: r.end - r.start, tracks }
    this.emit({})
  }

  /** Deletes the range and closes the gap. */
  deleteSelection(ripple = true) {
    const r = this.editRange()
    if (!r) return
    const tracks = this.p.tracks.map((t) => (r.tracks.includes(t.id) ? { ...t, clips: removeRange(t.clips, r.start, r.end, this.p, ripple, uid) } : t))
    this.commit({ ...this.p, tracks })
    this.emit({ selection: { ...r, end: ripple ? r.start : r.end }, selectedClip: null })
  }

  cut() {
    this.copy()
    this.deleteSelection(true)
  }

  /** Replaces the range with silence, keeping everything else where it is. */
  silence() {
    this.deleteSelection(false)
  }

  /** Pastes at the cursor onto the focused track and the ones below it. */
  paste() {
    const cb = this.clipboard
    if (!cb) return
    const at = this.state.cursor
    const first = this.p.tracks.findIndex((t) => t.id === (this.state.selection.tracks[0] ?? this.state.focusTrack))
    const start = Math.max(0, first)
    const targets = new Map<string, Clip[]>()
    cb.tracks.forEach((ct, i) => {
      const t = this.p.tracks[start + i]
      if (t && compatible(ct.kind, t.kind)) targets.set(t.id, ct.clips)
    })
    if (!targets.size) return this.emit({ error: 'Paste needs a track of the same kind (audio on audio tracks, notes on instrument tracks).' })
    const tracks = this.p.tracks.map((t) => (targets.has(t.id) ? { ...t, clips: insertClips(t.clips, targets.get(t.id)!, at, cb.length, this.p, uid) } : t))
    this.commit({ ...this.p, tracks })
    this.emit({ selection: { start: at, end: at + cb.length, tracks: [...targets.keys()] }, error: null })
  }

  /** Copies the range and pastes it straight after itself. */
  duplicateSelection() {
    const r = this.editRange()
    if (!r) return
    this.copy()
    this.emit({ cursor: r.end, selection: { ...r, start: r.end, end: r.end } })
    this.paste()
  }

  /** Applies an audio process (Amplify, Normalize, Fade…) to the selected part of every audio clip. */
  process(kind: Process, amount = 0) {
    const r = this.editRange()
    if (!r) return this.emit({ error: 'Select some audio first: drag across a waveform, or click a clip.' })
    let changed = false
    const tracks = this.p.tracks.map((t) => {
      if (t.kind !== 'audio' || !r.tracks.includes(t.id)) return t
      const clips = t.clips.map((c) => {
        if (c.type !== 'audio') return c
        const a = Math.max(r.start, c.start)
        const b = Math.min(r.end, clipEnd(c, this.p))
        const buf = this.buffers.get(c.source)
        if (b - a < 0.001 || !buf) return c
        const sr = buf.sampleRate
        const chs = Array.from({ length: buf.numberOfChannels }, (_, i) => buf.getChannelData(i))
        // the new recording is just the clip's visible part, processed where it overlaps the range
        const from = Math.round(c.offset * sr)
        const region = slice(chs, from, from + Math.round(c.duration * sr))
        const out = processRange(region, (a - c.start) * sr, (b - c.start) * sr, kind, amount)
        const source = this.addSource(out, sr)
        changed = true
        return { ...c, source, offset: 0, duration: out[0].length / sr }
      })
      return { ...t, clips }
    })
    if (changed) this.commit({ ...this.p, tracks })
  }

  /** Stores samples as a new recording; returns its id. */
  private addSource(channels: Float32Array[], sampleRate: number): string {
    const id = uid()
    const { ctx } = audio()
    const buf = ctx.createBuffer(channels.length, Math.max(1, channels[0].length), sampleRate)
    channels.forEach((ch, i) => buf.copyToChannel(ch as Float32Array<ArrayBuffer>, i))
    this.buffers.set(id, buf)
    void saveSource(this.p.id, id, { sampleRate, channels }).catch(() => this.emit({ error: 'Could not save the recording: the browser storage may be full.' }))
    this.emit({ sources: this.state.sources + 1 })
    return id
  }

  peaks(sourceId: string): Peaks | null {
    const hit = this.peakCache.get(sourceId)
    if (hit) return hit
    const buf = this.buffers.get(sourceId)
    if (!buf) return null
    const p = buildPeaks(
      Array.from({ length: buf.numberOfChannels }, (_, i) => buf.getChannelData(i)),
      Math.max(64, Math.round(buf.sampleRate / 400)),
    )
    this.peakCache.set(sourceId, p)
    return p
  }

  sourceInfo(sourceId: string): { seconds: number; sampleRate: number } | null {
    const b = this.buffers.get(sourceId)
    return b ? { seconds: b.duration, sampleRate: b.sampleRate } : null
  }

  /** Imports an audio file (MP3, WAV, OGG, M4A…) as a clip at the cursor. */
  async importFile(file: File, trackId?: string) {
    this.emit({ busy: `Importing ${file.name}…`, error: null })
    try {
      const { ctx } = audio()
      const decoded = await ctx.decodeAudioData(await file.arrayBuffer())
      const at = this.state.cursor
      const maxFrames = Math.floor(Math.max(0, MAX_SECONDS - at) * decoded.sampleRate)
      if (maxFrames <= 0) throw new Error('The project is already 30 minutes long.')
      const chs = Array.from({ length: Math.min(2, decoded.numberOfChannels) }, (_, i) => decoded.getChannelData(i).slice(0, maxFrames))
      const source = this.addSource(chs, decoded.sampleRate)
      const target = this.track(trackId)?.kind === 'audio' ? this.track(trackId)! : null
      const clip: AudioClip = { id: uid(), name: file.name.replace(/\.[^.]+$/, ''), type: 'audio', start: at, source, offset: 0, duration: chs[0].length / decoded.sampleRate, gain: 1, fadeIn: 0, fadeOut: 0 }
      if (target) this.commit(this.mapTrack(target.id, (t) => ({ ...t, clips: [...removeRange(t.clips, at, at + clip.duration, this.p, false, uid), clip] })))
      else {
        const t = newTrack('audio', '', this.p.tracks, uid())
        t.name = nextName(clip.name, this.p.tracks)
        t.clips = [clip]
        this.commit({ ...this.p, tracks: [...this.p.tracks, t] })
        this.emit({ focusTrack: t.id })
      }
      if (decoded.duration > MAX_SECONDS - at) this.emit({ error: 'The file was cut to fit the 30-minute limit.' })
    } catch (e) {
      this.emit({ error: e instanceof Error && e.message.includes('30') ? e.message : `Could not read ${file.name}. Try WAV, MP3, OGG or M4A.` })
    } finally {
      this.emit({ busy: null })
    }
  }

  // ── Audio graph ─────────────────────────────────────────────

  private bus() {
    const { ctx, out } = audio()
    if (!this.master) {
      this.master = ctx.createGain()
      this.master.gain.value = this.p.master
      this.masterAnalyser = ctx.createAnalyser()
      this.masterAnalyser.fftSize = 1024
      this.master.connect(this.masterAnalyser).connect(out)
      this.clickBus = ctx.createGain()
      this.clickBus.gain.value = 0.5
      this.clickBus.connect(out)
    }
    return { ctx, master: this.master }
  }

  private resetGraph() {
    this.nodes.forEach((n) => this.dropNodes(n))
    this.nodes.clear()
  }

  private dropNodes(n: TrackNodes) {
    n.effects.forEach((e) => e.dispose())
    n.input.disconnect()
    n.analyser.disconnect()
  }

  /** Brings the Web Audio graph in line with the project: one chain per track. */
  private syncGraph() {
    if (!this.master && !this.state.playing) return
    const { ctx, master } = this.bus()
    const live = new Set(this.p.tracks.map((t) => t.id))
    for (const [id, n] of this.nodes)
      if (!live.has(id)) {
        this.dropNodes(n)
        this.nodes.delete(id)
      }
    for (const t of this.p.tracks) {
      let n = this.nodes.get(t.id)
      if (!n) {
        const input = ctx.createGain()
        const fader = ctx.createGain()
        const mute = ctx.createGain()
        const pan = ctx.createStereoPanner()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 1024
        fader.connect(mute).connect(pan).connect(analyser).connect(master)
        n = { input, effects: [], effectKey: '', fader, mute, pan, analyser }
        input.connect(fader)
        this.nodes.set(t.id, n)
      }
      const key = JSON.stringify(t.effects.filter((e) => e.on).map((e) => [e.type, e.id]))
      if (key !== n.effectKey) {
        n.effects.forEach((e) => e.dispose())
        n.input.disconnect()
        n.effects = t.effects.filter((e) => e.on).map((e) => buildEffect(ctx, e.type, e.params, this.p.bpm))
        chain(n.input, n.effects).connect(n.fader)
        n.effectKey = key
      } else {
        const on = t.effects.filter((e) => e.on)
        on.forEach((e, i) => n!.effects[i]?.set(e.params, this.p.bpm))
      }
    }
    this.applyMix()
  }

  private applyMix() {
    if (!this.master) return
    const { ctx } = audio()
    const anySolo = this.p.tracks.some((t) => t.solo)
    for (const t of this.p.tracks) {
      const n = this.nodes.get(t.id)
      if (!n) continue
      n.fader.gain.setTargetAtTime(t.volume, ctx.currentTime, 0.02)
      n.pan.pan.setTargetAtTime(t.pan, ctx.currentTime, 0.02)
      n.mute.gain.setTargetAtTime(audible(t, anySolo) ? 1 : 0, ctx.currentTime, 0.01)
    }
    this.master.gain.setTargetAtTime(this.p.master, ctx.currentTime, 0.02)
  }

  /** Peak level 0–1 of a track (or the master with no id). */
  level(trackId?: string): number {
    const a = trackId ? this.nodes.get(trackId)?.analyser : this.masterAnalyser
    if (!a || !this.state.playing) return 0
    const buf = new Float32Array(a.fftSize)
    a.getFloatTimeDomainData(buf)
    let p = 0
    for (const v of buf) p = Math.max(p, Math.abs(v))
    return p
  }

  inputLevel(): number {
    return this.recorder?.level() ?? 0
  }

  // ── Transport ───────────────────────────────────────────────

  /** The project time being heard right now (the cursor while stopped). */
  position(): number {
    if (!this.state.playing) return this.state.cursor
    const now = audio().ctx.currentTime
    let a = this.anchors[0]
    for (const x of this.anchors) if (x.ctx <= now) a = x
    return a ? a.tl + Math.max(0, now - a.ctx) : this.state.cursor
  }

  seek(t: number) {
    const cursor = Math.max(0, Math.min(MAX_SECONDS, t))
    if (this.state.playing && !this.state.recording) {
      this.emit({ cursor })
      this.replay(cursor)
    } else this.emit({ cursor, selection: { ...this.state.selection, start: cursor, end: cursor } })
  }

  toggle() {
    if (this.state.recording) this.stopRecording()
    else if (this.state.playing) this.stop()
    else this.play()
  }

  play(from = this.state.cursor) {
    this.startPlayback(from)
  }

  private startPlayback(from: number, countIn = 0) {
    this.stopSources()
    const { ctx } = this.bus()
    this.syncGraph()
    this.warmUpPlucks()
    const start = ctx.currentTime + 0.08
    this.playFrom = from
    this.cursorCtx = start
    this.cursorTl = from - countIn
    this.fresh = true
    this.anchors = [{ ctx: start, tl: from - countIn }]
    if (!this.state.playing) this.emit({ playing: true })
    this.tick()
    if (this.timer === null) this.timer = window.setInterval(() => this.tick(), 25)
  }

  /** Restarts from the current position, e.g. after an edit. */
  private replay(at = this.position()) {
    this.startPlayback(at)
  }

  stop() {
    if (this.state.recording) return this.stopRecording()
    if (this.timer !== null) clearInterval(this.timer)
    this.timer = null
    this.stopSources()
    if (this.state.playing) this.emit({ playing: false, cursor: this.playFrom })
  }

  /** Stops where you are instead of returning to where playback started. */
  pause() {
    const at = this.position()
    this.stop()
    this.emit({ cursor: at })
  }

  private stopSources() {
    this.sources.forEach(stopSafely)
    this.sources.clear()
  }

  private keep = (src: AudioScheduledSourceNode) => {
    this.sources.add(src)
    src.addEventListener('ended', () => this.sources.delete(src))
  }

  private loopRange(): [number, number] | null {
    const l = this.p.loop
    return l.on && l.end - l.start > 0.05 && this.recFrom === null ? [l.start, l.end] : null
  }

  private tick() {
    const { ctx } = audio()
    const until = ctx.currentTime + LOOKAHEAD
    const loop = this.loopRange()
    const env: Env = { ctx, input: (id) => this.nodes.get(id)?.input ?? null, keep: this.keep, buffer: (id) => this.buffers.get(id), clickTo: this.clickBus, clickUntil: this.recFrom ?? -Infinity }
    let guard = 0
    while (this.cursorCtx < until && guard++ < 8) {
      const tl0 = this.cursorTl
      let tl1 = tl0 + (until - this.cursorCtx)
      const wraps = !!loop && tl0 < loop[1] && tl1 >= loop[1]
      if (wraps) tl1 = loop![1]
      const stopAt = loop && tl0 < loop[1] ? loop[1] : Infinity
      scheduleSpan(env, this.p, tl0, tl1, this.cursorCtx, this.fresh, stopAt)
      this.cursorCtx += tl1 - tl0
      this.cursorTl = tl1
      this.fresh = false
      if (wraps) {
        this.cursorTl = loop![0]
        this.fresh = true
        this.anchors.push({ ctx: this.cursorCtx, tl: loop![0] })
        this.anchors = this.anchors.filter((a) => a.ctx > ctx.currentTime - 5 || a === this.anchors[this.anchors.length - 1])
      }
    }
    const pos = this.position()
    if (this.state.recording) {
      if (pos - this.state.recording.start >= MAX_SECONDS - this.state.recording.start - 0.05) this.stopRecording()
    } else if (!loop && pos > Math.max(projectEnd(this.p), this.playFrom) + 0.3) {
      this.stop()
    }
  }

  private warmUpPlucks() {
    const sr = audio().ctx.sampleRate
    for (const t of this.p.tracks) if (t.kind === 'inst') warmUp(t.sound as InstrumentId, new Set(t.clips.flatMap((c) => (c.type === 'notes' ? c.notes.map((n) => n.pitch) : []))), sr)
  }

  // ── Recording ───────────────────────────────────────────────

  async enableMic(): Promise<boolean> {
    if (this.recorder?.ready) return true
    try {
      this.recorder ??= new LongRecorder(audio().ctx)
      await this.recorder.open()
      this.emit({ micReady: true, error: null })
      this.routeMonitor()
      return true
    } catch {
      this.emit({ error: 'Microphone blocked. Allow microphone access in your browser to record.' })
      return false
    }
  }

  /** Hear yourself through the armed track's effects while recording (use headphones). */
  setMonitor(on: boolean) {
    this.emit({ monitor: on })
    this.routeMonitor()
  }

  private routeMonitor() {
    if (!this.recorder?.ready) return
    const target = this.p.tracks.find((t) => t.kind === 'audio' && t.armed)
    if (this.state.monitor && target) this.syncGraph()
    this.recorder.monitor(this.state.monitor && target ? (this.nodes.get(target.id)?.input ?? null) : null)
  }

  /** Records onto the armed tracks: audio from the microphone, notes from MIDI or the keyboard. */
  async record() {
    if (this.state.recording) return this.stopRecording()
    let audioTrack = this.p.tracks.find((t) => t.kind === 'audio' && t.armed) ?? null
    let noteTrack = this.p.tracks.find((t) => t.kind !== 'audio' && t.armed) ?? null
    const focus = this.track(this.state.focusTrack)
    if (!audioTrack && !noteTrack) {
      if (focus && focus.kind !== 'audio') noteTrack = focus
      else if (focus?.kind === 'audio') audioTrack = focus
      else {
        const id = this.addTrack('audio')
        audioTrack = this.track(id) ?? null
      }
    }
    const start = this.state.cursor
    if (start >= MAX_SECONDS - 1) return this.emit({ error: 'The song is already 30 minutes long: move the cursor earlier to record.' })
    if (audioTrack && !(await this.enableMic())) return
    const countIn = this.p.countIn ? barSeconds(this.p) : 0
    this.recFrom = start
    this.startPlayback(start, countIn)
    this.recStartCtx = this.anchors[0].ctx + countIn
    this.takeNotes = []
    this.held.clear()
    if (audioTrack && this.recorder) {
      const rt = this.recorder.roundTrip() + this.p.latencyMs / 1000
      this.recorder.start(this.recStartCtx + rt, MAX_SECONDS - start, () => this.stopRecording())
    }
    this.emit({ recording: { audioTrack: audioTrack?.id ?? null, noteTrack: noteTrack?.id ?? null, start }, selectedClip: null, error: null })
  }

  stopRecording() {
    const rec = this.state.recording
    if (!rec) return
    const end = this.position()
    this.recFrom = null
    const data = rec.audioTrack && this.recorder ? this.recorder.stop() : null
    // release any notes still held
    for (const [pitch] of this.held) this.noteOff(pitch)
    if (this.timer !== null) clearInterval(this.timer)
    this.timer = null
    this.stopSources()
    this.emit({ recording: null, playing: false, cursor: rec.start })
    let next = this.p
    const sr = audio().ctx.sampleRate
    if (rec.audioTrack && data && data.length > sr * 0.05) {
      const source = this.addSource([data], sr)
      const takes = this.p.tracks.find((t) => t.id === rec.audioTrack)?.clips.length ?? 0
      const clip: AudioClip = { id: uid(), name: `Take ${takes + 1}`, type: 'audio', start: rec.start, source, offset: 0, duration: data.length / sr, gain: 1, fadeIn: 0, fadeOut: 0 }
      next = { ...next, tracks: next.tracks.map((t) => (t.id === rec.audioTrack ? { ...t, clips: [...removeRange(t.clips, clip.start, clip.start + clip.duration, next, false, uid), clip] } : t)) }
    }
    if (rec.noteTrack && this.takeNotes.length) {
      const spb = beatSeconds(next)
      const beats = Math.max(beatsPerBar(next), Math.ceil(Math.max(...this.takeNotes.map((n) => n.beat + n.len), (end - rec.start) / spb) / beatsPerBar(next)) * beatsPerBar(next))
      const clip: NoteClip = { id: uid(), name: 'Played', type: 'notes', start: rec.start, beats, notes: this.takeNotes }
      next = { ...next, tracks: next.tracks.map((t) => (t.id === rec.noteTrack ? { ...t, clips: [...removeRange(t.clips, clip.start, clip.start + beats * spb, next, false, uid), clip] } : t)) }
    }
    if (next !== this.p) this.commit(next)
  }

  // ── Live notes (MIDI keyboard or computer keyboard) ────────

  private wireMidi() {
    if (this.midiWired) return
    this.midiWired = true
    void connectMidi(
      (midi, vel, on) => (on ? this.noteOn(midi, vel) : this.noteOff(midi)),
      (midi) => this.emit({ midi }),
    ).then((midi) => this.emit({ midi }))
  }

  /** The track live notes play on: the armed instrument track, or the focused one. */
  private liveTrack(): DawTrack | undefined {
    const armed = this.p.tracks.find((t) => t.kind !== 'audio' && t.armed)
    const focus = this.track(this.state.focusTrack)
    return armed ?? (focus && focus.kind !== 'audio' ? focus : undefined)
  }

  noteOn(pitch: number, vel = 0.8) {
    const t = this.liveTrack()
    if (!t) return
    const { ctx } = this.bus()
    this.syncGraph()
    const input = this.nodes.get(t.id)?.input
    if (!input) return
    const p = t.kind === 'drums' ? drumIndexFromMidi(pitch) : pitch
    playEvent(ctx, input, t, { beat: 0, len: 1, midis: [p], vel }, ctx.currentTime + 0.005, t.kind === 'drums' ? 0.2 : 0.7)
    if (this.state.recording?.noteTrack === t.id) this.held.set(pitch, { start: this.position(), vel })
  }

  noteOff(pitch: number) {
    const rec = this.state.recording
    const h = this.held.get(pitch)
    this.held.delete(pitch)
    if (!rec || !h || !rec.noteTrack) return
    const t = this.track(rec.noteTrack)
    if (!t) return
    const spb = beatSeconds(this.p)
    const beat = (h.start - rec.start) / spb
    if (beat < -0.05) return
    const len = Math.max(0.0625, (this.position() - h.start) / spb)
    this.takeNotes.push({ id: uid(), beat: Math.max(0, beat), len: t.kind === 'drums' ? 0.25 : len, pitch: t.kind === 'drums' ? drumIndexFromMidi(pitch) : pitch, vel: h.vel })
  }

  /** Plays a note (or a strummed chord) of a track right now: piano-roll keys, drum names, chord pads. */
  audition(trackId: string, pitch: number | number[], strum?: 'down' | 'up') {
    const t = this.track(trackId)
    if (!t) return
    const { ctx } = this.bus()
    this.syncGraph()
    const input = this.nodes.get(t.id)?.input
    const midis = Array.isArray(pitch) ? pitch : [pitch]
    if (input) playEvent(ctx, input, t, { beat: 0, len: 1, midis, vel: 0.8, strum }, ctx.currentTime + 0.005, midis.length > 1 ? 1.2 : 0.5)
  }

  // ── Export ──────────────────────────────────────────────────

  /** Renders a time range of the mix (or of some tracks) offline. */
  async render(from: number, to: number, only?: string[]): Promise<AudioBuffer> {
    const p = this.p
    const sr = audio().ctx.sampleRate
    const len = Math.max(0.1, to - from) + 1.5
    const ctx = new OfflineAudioContext(2, Math.ceil(len * sr), sr)
    const master = ctx.createGain()
    master.gain.value = p.master
    master.connect(ctx.destination)
    const anySolo = p.tracks.some((t) => t.solo)
    const inputs = new Map<string, AudioNode>()
    for (const t of p.tracks) {
      if (only ? !only.includes(t.id) : !audible(t, anySolo)) continue
      const input = ctx.createGain()
      const fader = ctx.createGain()
      fader.gain.value = t.volume
      const pan = ctx.createStereoPanner()
      pan.pan.value = t.pan
      const fx = t.effects.filter((e) => e.on).map((e) => buildEffect(ctx, e.type, e.params, p.bpm))
      chain(input, fx).connect(fader).connect(pan).connect(master)
      inputs.set(t.id, input)
    }
    for (const t of p.tracks) if (t.kind === 'inst') warmUp(t.sound as InstrumentId, new Set(t.clips.flatMap((c) => (c.type === 'notes' ? c.notes.map((n) => n.pitch) : []))), sr)
    scheduleSpan({ ctx, input: (id) => inputs.get(id) ?? null, keep: () => {}, buffer: (id) => this.buffers.get(id), clickTo: null, clickUntil: -Infinity }, p, from, to, 0, true, to)
    return ctx.startRendering()
  }

  /** Downloads the mix (or the selection) as a WAV file. */
  async exportWav(range: 'all' | 'selection' = 'all') {
    const sel = this.state.selection
    const [from, to] = range === 'selection' && sel.end > sel.start ? [sel.start, sel.end] : [0, projectEnd(this.p)]
    if (to - from < 0.05) return this.emit({ error: 'Nothing to export yet: add a recording or a part first.' })
    this.emit({ busy: 'Rendering the mix…', error: null })
    try {
      const buf = await this.render(from, to, range === 'selection' && sel.tracks.length ? sel.tracks : undefined)
      download(new Blob([encodeWav([buf.getChannelData(0), buf.getChannelData(1)], buf.sampleRate)], { type: 'audio/wav' }), `${safeName(this.p.name)}.wav`)
    } catch {
      this.emit({ error: 'Rendering failed: the song may be too long for this device. Try exporting a selection.' })
    } finally {
      this.emit({ busy: null })
    }
  }

  /** Downloads every track as its own WAV file (stems), for mixing elsewhere. */
  async exportStems() {
    const end = projectEnd(this.p)
    if (end < 0.05) return
    for (const [i, t] of this.p.tracks.entries()) {
      if (!t.clips.length) continue
      this.emit({ busy: `Rendering ${t.name} (${i + 1}/${this.p.tracks.length})…` })
      try {
        const buf = await this.render(0, end, [t.id])
        download(new Blob([encodeWav([buf.getChannelData(0), buf.getChannelData(1)], buf.sampleRate)], { type: 'audio/wav' }), `${safeName(this.p.name)} - ${safeName(t.name)}.wav`)
      } catch {
        this.emit({ error: `Could not render ${t.name}.` })
      }
    }
    this.emit({ busy: null })
  }

  /** Renders the selected tracks (or all) into one new audio track. */
  async bounce() {
    const sel = this.state.selection
    const has = sel.end > sel.start
    const from = has ? sel.start : 0
    const to = has ? sel.end : projectEnd(this.p)
    if (to - from < 0.05) return
    this.emit({ busy: 'Bouncing…' })
    try {
      const buf = await this.render(from, to, has && sel.tracks.length ? sel.tracks : undefined)
      const frames = Math.round((to - from) * buf.sampleRate)
      const source = this.addSource([buf.getChannelData(0).slice(0, frames), buf.getChannelData(1).slice(0, frames)], buf.sampleRate)
      const t = newTrack('audio', '', this.p.tracks, uid())
      t.name = nextName('Bounce', this.p.tracks)
      t.clips = [{ id: uid(), name: 'Bounce', type: 'audio', start: from, source, offset: 0, duration: frames / buf.sampleRate, gain: 1, fadeIn: 0, fadeOut: 0 }]
      this.commit({ ...this.p, tracks: [...this.p.tracks, t] })
    } finally {
      this.emit({ busy: null })
    }
  }

  dismissError() {
    this.emit({ error: null })
  }
}

// ── Scheduling (shared by live playback and offline rendering) ─

function audible(t: DawTrack, anySolo: boolean) {
  return !t.mute && (!anySolo || t.solo)
}

const eventCache = new WeakMap<NoteClip, PlayEvent[]>()
function clipEvents(t: DawTrack, c: NoteClip): PlayEvent[] {
  let ev = eventCache.get(c)
  if (!ev) {
    ev = groupNotes(c.notes, editorFor(t) === 'strum')
    eventCache.set(c, ev)
  }
  return ev
}

/** Plays a note or strum of a track. */
function playEvent(ctx: BaseAudioContext, dest: AudioNode, t: DawTrack, e: PlayEvent, when: number, dur: number): AudioScheduledSourceNode[] {
  switch (t.kind) {
    case 'drums':
      return e.midis.flatMap((m) => playDrum(ctx, dest, drumVoiceOf(m), when, e.vel, t.sound as DrumKit))
    case 'bass':
      return e.midis.flatMap((m) => playBass(ctx, dest, t.sound as BassSound, m, when, dur, e.vel))
    case 'keys':
      return e.midis.flatMap((m) => playKeys(ctx, dest, t.sound as KeysSound, m, when, dur, e.vel))
    case 'inst':
      return playInstrument(ctx, dest, t.sound as InstrumentId, { midis: e.midis, dur, vel: e.vel, strum: e.strum, muted: e.muted }, when)
    default:
      return []
  }
}

/**
 * Schedules everything that starts between project times `tl0` and `tl1`, with `tl0` heard at
 * audio-clock time `c0`. On a fresh start (play, seek or loop wrap) audio clips already under way
 * start mid-clip. Nothing sounds past `stopAt` (the loop end).
 */
function scheduleSpan(env: Env, p: Project, tl0: number, tl1: number, c0: number, fresh: boolean, stopAt: number) {
  const { ctx } = env
  const spb = beatSeconds(p)
  const at = (tl: number) => c0 + (tl - tl0)
  for (const t of p.tracks) {
    const dest = env.input(t.id)
    if (!dest) continue
    for (const c of t.clips) {
      const end = Math.min(clipEnd(c, p), stopAt)
      if (c.type === 'audio') {
        const buf = env.buffer(c.source)
        if (!buf) continue
        let from: number | null = null
        if (c.start >= tl0 && c.start < tl1) from = c.start
        else if (fresh && c.start < tl0 && end > tl0) from = tl0
        if (from === null || end - from < 0.002) continue
        const local = from - c.start
        const src = ctx.createBufferSource()
        src.buffer = buf
        const g = ctx.createGain()
        clipGain(g.gain, c, local, at(from))
        src.connect(g).connect(dest)
        src.start(Math.max(at(from), 0), c.offset + local, end - from)
        env.keep(src)
      } else {
        if (c.start >= tl1 || clipEnd(c, p) <= tl0) continue
        for (const e of clipEvents(t, c)) {
          const time = c.start + e.beat * spb
          if (time < tl0 || time >= tl1 || time >= end) continue
          const dur = Math.min(e.len * spb * 0.97, end - time)
          for (const src of playEvent(ctx, dest, t, e, at(time), dur)) env.keep(src)
        }
      }
    }
  }
  // metronome (and the count-in before a recording)
  if (env.clickTo) {
    const per = beatsPerBar(p)
    for (let k = Math.ceil(tl0 / spb - 1e-9); k * spb < tl1; k++) {
      const time = k * spb
      if (!p.click && time >= env.clickUntil) continue
      for (const src of playClick(ctx, env.clickTo, at(time), ((k % per) + per) % per === 0)) env.keep(src)
    }
  }
}

/** Clip gain with its fades, starting `local` seconds into the clip at audio time `when`. */
function clipGain(param: AudioParam, c: AudioClip, local: number, when: number) {
  const g = c.gain
  const fi = Math.min(c.fadeIn, c.duration)
  const fo = Math.min(c.fadeOut, c.duration)
  const value = (x: number) => g * Math.min(fi > 0 ? Math.min(1, x / fi) : 1, fo > 0 ? Math.min(1, (c.duration - x) / fo) : 1)
  param.setValueAtTime(value(local), when)
  if (local < fi) param.linearRampToValueAtTime(g, when + (fi - local))
  const foStart = c.duration - fo
  if (fo > 0) {
    if (foStart > local) param.setValueAtTime(g, when + (foStart - local))
    param.linearRampToValueAtTime(0, when + (c.duration - local))
  }
}

/** A MIDI keyboard's drum notes (General MIDI) → the drum voices. */
const GM_DRUMS: Record<number, string> = { 35: 'kick', 36: 'kick', 37: 'rim', 38: 'snare', 39: 'clap', 40: 'snare', 41: 'tom3', 42: 'hat', 43: 'tom3', 44: 'hat', 45: 'tom2', 46: 'openhat', 47: 'tom2', 48: 'tom1', 49: 'crash', 50: 'tom1', 51: 'ride', 54: 'tamb', 56: 'cowbell', 60: 'bongo', 62: 'conga', 64: 'congalow', 69: 'shaker', 75: 'clave' }
function drumIndexFromMidi(midi: number): number {
  const name = GM_DRUMS[midi]
  if (name) return DRUM_VOICES.indexOf(name as (typeof DRUM_VOICES)[number])
  // the computer keyboard (C4 upwards) walks through the kit
  return ((midi - 60) % DRUM_VOICES.length + DRUM_VOICES.length) % DRUM_VOICES.length
}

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

function download(blob: Blob, name: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}

const safeName = (s: string) => s.replace(/[\\/:*?"<>|]+/g, '-').trim() || 'song'

export const daw = new Daw()
