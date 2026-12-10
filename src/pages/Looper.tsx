import { useEffect, useState } from 'react'
import { Circle, Download, Drum, Guitar, Hand, Headphones, Lock, Mic, Minus, Music, Pause, Piano, Play, Plus, Square } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import TrackCard from '../components/looper/TrackCard'
import { LoopClock } from '../components/looper/Live'
import { useLooper } from '../components/looper/useLooper'
import { looper } from '../audio/looper/engine'
import { hasRecordings, loopIsSet, type TrackSpec } from '../audio/looper/session'
import { useAuth } from '../lib/auth'
import { chordSpans, DRUM_STYLES, METERS, type Meter } from '../theory/loopKit'
import { parseChords } from '../theory/derive'
import { INSTRUMENT_GROUPS, INSTRUMENTS } from '../theory/loopParts'

const CHORD_PRESETS = ['Am F C G', 'C G Am F', 'G D Em C', 'Dm7 G7 Cmaj7 Cmaj7', 'E A B A', 'A7 D7 A7 E7', 'Em C G D', 'F G Am Am']
const BARS = [1, 2, 4, 8, 16]

/** A multi-track looper: record with the microphone, add drums, bass and keys, put effects on anything. */
export default function Looper() {
  const state = useLooper()
  const { user } = useAuth()
  const s = state.session
  const [exporting, setExporting] = useState(false)
  const [loops, setLoops] = useState(2)
  const locked = hasRecordings(s)
  const rec = state.recording

  useEffect(() => {
    void looper.setUser(user?.uid ?? null)
  }, [user?.uid])
  // stop the loop when leaving the page
  useEffect(() => () => looper.stop(), [])

  const add = (spec: TrackSpec) => {
    if (spec.kind === 'audio') return void looper.record(null)
    const id = looper.addTrack(spec)
    // the new track is added at the bottom of the list: bring it into view
    requestAnimationFrame(() => document.getElementById(`track-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
  }

  const exportMix = async () => {
    setExporting(true)
    try {
      const blob = await looper.exportWav(loops)
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `fretwise-loop-${Math.round(s.bpm)}bpm.wav`
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 5000)
    } finally {
      setExporting(false)
    }
  }

  const parsed = parseChords(s.chords)
  const spans = chordSpans(s.chords, s.meter, s.bars)
  const needsChords = s.tracks.some((t) => t.kind === 'bass' || t.kind === 'keys' || t.kind === 'inst')

  return (
    <div className="space-y-5">
      <PageHeader
        title="Looper"
        subtitle="Record yourself (sing, play, clap) and build a song in layers. The first recording sets the loop; every layer after it is exactly as long. Add as many tracks as you like: drums, percussion, bass, keys, guitars, ukulele, strings, brass, mallets and synths, and put reverb, echo, distortion and more on any track."
      />

      <details className="card p-4 text-sm" open={!s.tracks.length}>
        <summary className="cursor-pointer font-semibold">How it works</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-cream/90">
          <li>
            <strong>Start the loop.</strong> Either press <em>Record</em> and sing or play: press <em>Close the loop</em> when you are done, and that length becomes the loop. Or add <em>Drums</em> first and record over them.
          </li>
          <li>
            <strong>Add layers.</strong> Every new recording starts at the top of the loop and is exactly one loop long. <em>Overdub</em> records another pass on a new track right below, so every take has its own volume, effects and delete button.
          </li>
          <li>
            <strong>Add instruments.</strong> Drums and percussion in {DRUM_STYLES.length} styles with endless variations; bass, keys and {INSTRUMENTS.length} more instruments (guitars, ukulele, strings, mallets, synths…) play the chords you type below. Add as many as you like, and duplicate any track.
          </li>
          <li>
            <strong>Shape the sound.</strong> Open a track's <em>Effects</em> tab: reverb, delay, distortion, chorus, filters and more, in any order, or a preset.
          </li>
          <li>
            <strong>Save it.</strong> Everything is kept on this device automatically. <em>Export</em> downloads the mix as a WAV file.
          </li>
        </ol>
        <p className="mt-2 flex items-center gap-1.5 text-amber">
          <Headphones size={14} /> Use headphones when recording, or the speakers will be recorded too.
        </p>
      </details>

      {/* transport */}
      <section className="card sticky top-14 z-10 space-y-3 p-3 sm:p-4" aria-label="Transport">
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn-primary min-w-24" onClick={() => looper.toggle()} disabled={!s.tracks.length}>
            {state.playing ? <Pause size={16} /> : <Play size={16} />} {state.playing ? 'Stop' : 'Play'}
          </button>
          {rec?.free && rec.end === null ? (
            <button className="btn-primary min-w-40 animate-pulse bg-coral" onClick={() => looper.finishRecording()}>
              <Square size={16} /> Close the loop
            </button>
          ) : rec ? (
            <button className="btn-ghost min-w-40 text-coral" onClick={() => looper.cancelRecording()}>
              <Square size={16} /> Cancel recording
            </button>
          ) : (
            <button className="btn-ghost min-w-40 border-coral/60 text-coral" onClick={() => add({ kind: 'audio' })}>
              <Circle size={16} className="fill-coral" /> Record new track
            </button>
          )}
          <LoopClock playing={state.playing} t0={state.t0} loopSeconds={state.loopSeconds} bars={s.bars} meter={s.meter} recordingWindow={rec && !rec.free && rec.end !== null ? [rec.start, rec.end] : null} />
        </div>
        {rec && (
          <p className="text-sm text-coral">
            {rec.free && rec.end === null
              ? 'Recording. Play or sing as long as you like, then press "Close the loop": that length becomes the loop.'
              : 'Recording one loop. It starts at the top of the loop and stops by itself.'}
          </p>
        )}
        {state.error && <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{state.error}</p>}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <div className="flex items-center gap-1">
            <span className="text-muted">Tempo</span>
            {locked ? (
              <span className="flex items-center gap-1 font-mono" title="Set by your recording. Delete the recordings to change it.">
                <Lock size={12} className="text-muted" /> {s.bpm.toFixed(1)}
              </span>
            ) : (
              <div className="flex items-center rounded-lg border border-line">
                <button className="p-1 text-muted hover:text-cream" onClick={() => looper.update({ bpm: Math.max(40, Math.round(s.bpm) - 5) })} aria-label="Slower">
                  <Minus size={13} />
                </button>
                <input className="w-12 bg-transparent text-center font-mono" type="number" min={40} max={240} value={Math.round(s.bpm)} onChange={(e) => looper.update({ bpm: Math.max(40, Math.min(240, Number(e.target.value) || 90)) })} aria-label="Tempo in BPM" />
                <button className="p-1 text-muted hover:text-cream" onClick={() => looper.update({ bpm: Math.min(240, Math.round(s.bpm) + 5) })} aria-label="Faster">
                  <Plus size={13} />
                </button>
              </div>
            )}
          </div>
          <label className="flex items-center gap-1">
            <span className="text-muted">Bars</span>
            <select className="rounded-md border border-line bg-panel-2 px-1.5 py-0.5 disabled:opacity-60" value={s.bars} disabled={locked} onChange={(e) => looper.update({ bars: Number(e.target.value) })}>
              {[...new Set([...BARS, s.bars])].sort((a, b) => a - b).map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1">
            <span className="text-muted">Time</span>
            <select className="rounded-md border border-line bg-panel-2 px-1.5 py-0.5 disabled:opacity-60" value={s.meter} disabled={locked} onChange={(e) => looper.update({ meter: e.target.value as Meter })}>
              {(Object.keys(METERS) as Meter[]).map((m) => (
                <option key={m} value={m}>
                  {METERS[m].label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" className="accent-amber" checked={s.click} onChange={(e) => looper.update({ click: e.target.checked })} /> Click
          </label>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" className="accent-amber" checked={s.countIn} onChange={(e) => looper.update({ countIn: e.target.checked })} /> Count-in
          </label>
          {!loopIsSet(s) && (
            <label className="flex items-center gap-1" title="Free: you decide when the first loop ends. Bars: it is the number of bars above, at the tempo, with a click.">
              <span className="text-muted">First loop</span>
              <select className="rounded-md border border-line bg-panel-2 px-1.5 py-0.5" value={s.firstLoop} onChange={(e) => looper.update({ firstLoop: e.target.value as 'free' | 'bars' })}>
                <option value="free">Free length</option>
                <option value="bars">
                  {s.bars} bars at {Math.round(s.bpm)} BPM
                </option>
              </select>
            </label>
          )}
          <label className="flex items-center gap-1.5" title="Hear the microphone through the track's effects while recording. Headphones only, or it will howl.">
            <input type="checkbox" className="accent-amber" checked={state.monitor} onChange={(e) => looper.setMonitor(e.target.checked)} /> <Headphones size={13} /> Monitor
          </label>
          <label className="flex items-center gap-2">
            <span className="text-muted">Master</span>
            <input type="range" className="w-24" min={0} max={1.2} step={0.01} value={s.master} onChange={(e) => looper.update({ master: Number(e.target.value) })} />
          </label>
          <div className="ml-auto flex items-center gap-1">
            <select className="rounded-md border border-line bg-panel-2 px-1.5 py-1 text-sm" value={loops} onChange={(e) => setLoops(Number(e.target.value))} aria-label="Loops to export">
              {[1, 2, 4, 8].map((n) => (
                <option key={n} value={n}>
                  {n}× loop
                </option>
              ))}
            </select>
            <button className="btn-ghost" disabled={!s.tracks.length || exporting} onClick={() => void exportMix()}>
              <Download size={14} /> {exporting ? 'Rendering…' : 'Export WAV'}
            </button>
          </div>
        </div>
      </section>

      {/* chords for bass and keys */}
      <section className={`card space-y-2 p-4 ${needsChords ? '' : 'opacity-80'}`} aria-label="Chords">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl">Chords</h2>
          <span className="text-xs text-muted">Bass and keys tracks play these, spread evenly over the {s.bars}-bar loop.</span>
        </div>
        <input className="w-full rounded-xl border border-line bg-panel-2 px-3 py-2 font-mono outline-none focus:border-amber" value={s.chords} onChange={(e) => looper.update({ chords: e.target.value })} placeholder="e.g. Am F C G" aria-label="Chords" spellCheck={false} />
        {parsed.unknown.length > 0 && <p className="text-xs text-coral">Not understood: {parsed.unknown.join(', ')}</p>}
        <div className="flex flex-wrap items-center gap-1">
          {CHORD_PRESETS.map((c) => (
            <button key={c} className={`chip font-mono ${c === s.chords ? 'chip-on' : ''}`} onClick={() => looper.update({ chords: c })}>
              {c}
            </button>
          ))}
        </div>
        {spans.length > 0 && (
          <div className="flex overflow-hidden rounded-lg border border-line text-xs">
            {spans.map((sp, i) => (
              <div key={i} className="truncate border-r border-line bg-panel-2 px-2 py-1 last:border-r-0" style={{ width: `${((sp.end - sp.start) / (s.bars * METERS[s.meter].steps)) * 100}%` }}>
                {sp.name}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* tracks */}
      <div className="space-y-3">
        {s.tracks.map((t, i) => (
          <div key={t.id} id={`track-${t.id}`}>
            <TrackCard track={t} state={state} index={i} count={s.tracks.length} />
          </div>
        ))}
      </div>

      <section className="card p-4" aria-label="Add a track">
        <h2 className="mb-2 font-display text-xl">Add a track</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {(
            [
              [{ kind: 'audio' }, Mic, 'Record', 'Your voice, guitar or anything, through the microphone.'],
              [{ kind: 'drums' }, Drum, 'Drums', `${DRUM_STYLES.length} styles, from rock and funk to bossa and trap, with endless variations.`],
              [{ kind: 'drums', drumStyle: 'percpop', label: 'Percussion' }, Hand, 'Percussion', 'Shaker, tambourine, congas, bongos, clave and claps, on top of the drums.'],
              [{ kind: 'bass' }, Guitar, 'Bass', 'A bass line that follows your chords: rock, walking, funk, disco…'],
              [{ kind: 'keys' }, Piano, 'Keys', 'Piano, electric piano, pad or organ playing your chords.'],
            ] as const
          ).map(([spec, Icon, title, text]) => (
            <button key={title} className="rounded-xl border border-line bg-panel-2 p-3 text-left transition hover:border-amber/60 disabled:opacity-50" disabled={spec.kind === 'audio' && !!rec} onClick={() => add(spec)}>
              <div className="flex items-center gap-2 font-semibold">
                <Icon size={16} className={spec.kind === 'audio' ? 'text-coral' : 'text-amber'} /> {title}
              </div>
              <div className="text-xs text-muted">{text}</div>
            </button>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {INSTRUMENT_GROUPS.map((g) => (
            <div key={g} className="flex flex-wrap items-center gap-1.5">
              <span className="w-full shrink-0 text-xs font-semibold text-muted sm:w-28">{g}</span>
              {INSTRUMENTS.filter((i) => i.group === g).map((i) => (
                <button key={i.id} className="chip inline-flex items-center gap-1 hover:border-amber/60" onClick={() => add({ kind: 'inst', instrument: i.id })} title={i.about}>
                  <Plus size={12} className="text-amber" />
                  {i.name}
                </button>
              ))}
            </div>
          ))}
          <p className="flex items-center gap-1.5 pt-1 text-xs text-muted">
            <Music size={12} /> No limit: add the same instrument as many times as you like, each with its own style, sound and effects.
          </p>
        </div>
      </section>

      <details className="card p-4 text-sm">
        <summary className="cursor-pointer font-semibold">Recording sounds late or early?</summary>
        <p className="mt-2 text-cream/90">
          Every computer adds a small delay between playing a sound and recording it. The looper corrects for the delay the browser reports; if your layers still sound late, move this slider to the right until they line up (Bluetooth headphones can need 150 ms or more).
        </p>
        <label className="mt-2 flex items-center gap-3">
          <input type="range" className="w-64" min={-100} max={300} step={5} value={s.latencyMs} onChange={(e) => looper.update({ latencyMs: Number(e.target.value) })} />
          <span className="font-mono">{s.latencyMs} ms</span>
        </label>
      </details>
    </div>
  )
}
