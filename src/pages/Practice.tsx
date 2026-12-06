import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Activity, ChevronLeft, ChevronRight, Dumbbell, Flame, Hand, ListMusic, Minus, Play, Plus, Search, Shuffle, Square, X, Zap, type LucideIcon } from 'lucide-react'
import Fretboard, { type Dot } from '../components/Fretboard'
import ChordDiagram from '../components/ChordDiagram'
import Tab from '../components/Tab'
import { PageHeader } from '../components/Layout'
import { useMetronome } from '../components/MetronomeControls'
import { metronome } from '../audio/metronome'
import { playNote, playSequence } from '../audio/engine'
import { useSettings } from '../state/settings'
import {
  CATEGORIES,
  LEVELS,
  STANDARD_TUNING,
  SUBDIVISION_NAMES,
  generateExercise,
  templatesFor,
  templatesForScale,
  variationCount,
  type CategoryId,
  type ExChord,
  type ExNote,
  type Subdivision,
} from '../theory/exercises'
import { FAMILY_INFO, FAMILY_ORDER, SCALES, scaleById } from '../theory/scales'
import { ROOTS, fmt, fmtDegree, intervalName, mod, pcOf, preferredName, scaleLabels, spell } from '../theory/notes'
import { tuningById } from '../theory/tunings'

const ICONS: Record<CategoryId, LucideIcon> = { warmup: Flame, strength: Dumbbell, legato: Activity, scales: ListMusic, speed: Zap, fingerpicking: Hand }
const STRING_NAMES = tuningById('standard').notes.map((n) => fmt(n.replace(/\d+$/, '')))
const STEP_NAMES: Record<number, string> = { 1: 'H', 2: 'W', 3: 'W+H', 4: '2W' }

type Sound = 'both' | 'guitar' | 'click'
const SOUNDS: { id: Sound; label: string }[] = [
  { id: 'both', label: 'Guitar + click' },
  { id: 'guitar', label: 'Guitar only' },
  { id: 'click', label: 'Click only' },
]
const REPEATS = [1, 2, 4, 8]

/** Scale notes spelled for the key, plus a pitch-class → degree lookup. */
function spellScale(id: string, root: string) {
  const s = scaleById(id)
  const labels = scaleLabels(s.intervals, s.labels)
  const names = labels.map((l) => spell(root, l))
  const rootPc = pcOf(root)
  const byPc = new Map(s.intervals.map((iv, i) => [mod(rootPc + iv, 12), i]))
  return { s, root, labels, names, rootPc, byPc }
}

const fingerLabel = (f: number | null) => (f === null ? '' : f === 0 ? 'o' : String(f))
const chordRootPc = (name: string) => pcOf(/^[A-G][#b]?/.exec(name)![0])

export default function Practice() {
  const [params, setParams] = useSearchParams()
  const level = LEVELS.find((l) => l.id === params.get('level'))?.id ?? 'beginner'
  const category = CATEGORIES.find((c) => c.id === params.get('cat'))?.id ?? 'warmup'
  // "jump to a scale" mode: ?scale=harmonic-minor&root=C#
  const pickRoot = ROOTS.includes(params.get('root') ?? '') ? params.get('root')! : 'C'
  const scalePick = SCALES.some((s) => s.id === params.get('scale')) ? { id: params.get('scale')!, root: pickRoot } : undefined
  const templates = scalePick ? templatesForScale(scalePick.id, level) : templatesFor(category, level)
  const typeParam = params.get('type')
  const type = templates.some((t) => t.id === typeParam) ? typeParam! : undefined
  // cheap to build, so no memo: the same request always gives the same exercise
  const ex = generateExercise({ category, level, number: Number(params.get('n')) || 1, template: type, scale: scalePick, tuning: STANDARD_TUNING })

  const { settings } = useSettings()
  const metro = useMetronome()
  const [labelMode, setLabelMode] = useState<'fingers' | 'notes'>('fingers')
  const [sound, setSound] = useState<Sound>('both')
  const [reps, setReps] = useState(2)
  const [jump, setJump] = useState('')
  // notes per metronome click; null = as written
  const [rate, setRate] = useState<Subdivision | null>(null)
  const perBeat = rate ?? ex.perBeat
  // keep the suggested tempos at the same note speed when the subdivision changes
  const scaleBpm = (bpm: number) => Math.min(300, Math.max(30, Math.round((bpm * ex.perBeat) / perBeat / 5) * 5))
  const bpmStart = scaleBpm(ex.bpm.start)
  const bpmGoal = Math.max(scaleBpm(ex.bpm.goal), bpmStart + 5)
  const [playing, setPlaying] = useState(false)
  const [counting, setCounting] = useState(false)
  const [step, setStep] = useState<number | null>(null)
  const [chordView, setChordView] = useState(0)
  const stopRef = useRef<(() => void) | null>(null)

  useEffect(() => () => stopRef.current?.(), [])

  const reset = () => {
    stopRef.current = null
    setPlaying(false)
    setCounting(false)
    setStep(null)
  }
  const stop = () => {
    stopRef.current?.()
    reset()
  }

  /** Change URL params (level, category, type, exercise number). */
  const go = (patch: Record<string, string | null>) => {
    stop()
    setChordView(0)
    setRate(null)
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) p.delete(k)
      else p.set(k, v)
    }
    setParams(p, { replace: true })
  }

  const play = () => {
    if (playing) {
      stop()
      return
    }
    metronome.stop()
    const seq = Array.from({ length: reps }, () => ex.notes).flat()
    setPlaying(true)
    setCounting(true)
    stopRef.current = playSequence(
      seq.map((n) => n.midi),
      () => metronome.state.bpm, // read live, so −/+ work while playing
      (i) => {
        if (i < 0) return reset()
        setCounting(false)
        setStep(i % ex.notes.length)
      },
      perBeat,
      { countIn: 4, click: sound !== 'guitar', mute: sound === 'click' },
    )
  }

  const goTo = () => {
    const n = Math.floor(Number(jump))
    if (n >= 1 && n <= ex.total) {
      go({ n: String(n) })
      setJump('')
    }
  }

  const scaleInfo = ex.scale ? spellScale(ex.scale.id, ex.scale.root) : null

  const noteName = (midi: number) => {
    const pc = mod(midi, 12)
    const i = scaleInfo?.byPc.get(pc)
    return i !== undefined ? scaleInfo!.names[i] : preferredName(pc, scaleInfo?.root)
  }
  const dotLabel = (n: { midi: number; finger: number | null }) => (labelMode === 'fingers' ? fingerLabel(n.finger) : fmt(noteName(n.midi)))

  // ── fretboard dots ──
  const current: ExNote | null = step !== null ? ex.notes[step] : null
  const chordIdx = ex.chords ? (current?.chord ?? chordView) : null
  let dots: Dot[]
  if (ex.chords && chordIdx !== null) {
    const ch = ex.chords[chordIdx]
    const rootPc = chordRootPc(ch.name)
    dots = ch.frets.flatMap((f, s) => {
      if (f === null) return []
      const midi = STANDARD_TUNING[s] + f
      const kind: Dot['kind'] = current?.string === s ? 'active' : mod(midi, 12) === rootPc ? 'chordRoot' : 'chord'
      return [{ string: s, fret: f, label: dotLabel({ midi, finger: ch.fingers[s] }), kind }]
    })
  } else {
    const seen = new Map<string, ExNote>()
    for (const n of ex.notes) if (!seen.has(`${n.string}-${n.fret}`)) seen.set(`${n.string}-${n.fret}`, n)
    dots = [...seen.values()].map((n) => ({
      string: n.string,
      fret: n.fret,
      label: dotLabel(n),
      kind: current && current.string === n.string && current.fret === n.fret ? 'active' : scaleInfo && mod(n.midi, 12) === scaleInfo.rootPc && ex.scale?.id !== 'chromatic' ? 'root' : 'note',
    }))
  }
  const hi = Math.max(...dots.map((d) => d.fret))
  const maxFret = hi <= 12 ? 12 : hi <= 15 ? 15 : 24
  const [lo, top] = ex.position
  const showWindow = !ex.chords && top - lo <= 5

  const perBar = perBeat * 4
  const tempoPct = Math.min(100, Math.max(0, ((metro.bpm - bpmStart) / (bpmGoal - bpmStart)) * 100))
  const notesPerSec = (metro.bpm * perBeat) / 60
  const levelInfo = LEVELS.find((l) => l.id === level)!

  return (
    <div>
      <PageHeader
        title="Practice"
        subtitle="Choose your level and what you want to work on. Every exercise shows you the notes on the fretboard and in tab, which fingers to use, the tempo, and the scale behind it. Press “Next” for another variation; there is no end to them."
      />

      {/* level */}
      <section className="card mb-4 p-4">
        <span className="label">1 · Your level</span>
        <div className="flex flex-wrap gap-1.5">
          {LEVELS.map((l) => (
            <button key={l.id} className={`chip ${l.id === level ? 'chip-on' : ''}`} onClick={() => go({ level: l.id, n: '1' })}>
              {l.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">{levelInfo.blurb}</p>
      </section>

      {/* jump to a scale */}
      <section className={`card mb-4 p-4 ${scalePick ? 'border-amber bg-amber/5' : ''}`}>
        <div className="flex flex-wrap items-end gap-3">
          <div className="mr-auto">
            <span className="label">2 · Jump straight to a scale</span>
            <p className="text-sm text-muted">Any of the {SCALES.length} scales and modes, in any key: positions, sequences and runs, with tab.</p>
          </div>
          <label>
            <span className="label">Root</span>
            <select className="select w-24" value={pickRoot} onChange={(e) => go({ root: e.target.value, n: '1' })} aria-label="Scale root">
              {ROOTS.map((r) => (
                <option key={r} value={r}>
                  {fmt(r)}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-64">
            <span className="label">Scale / mode</span>
            <select className="select" value={scalePick?.id ?? ''} onChange={(e) => go({ scale: e.target.value || null, root: pickRoot, type: null, n: '1' })} aria-label="Scale">
              <option value="">Choose a scale…</option>
              {FAMILY_ORDER.map((f) => (
                <optgroup key={f} label={f}>
                  {SCALES.filter((s) => s.family === f).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {scalePick && (
            <button className="btn-ghost" onClick={() => go({ scale: null, type: null, n: '1' })}>
              <X size={14} /> Back to categories
            </button>
          )}
        </div>
      </section>

      {/* category */}
      <span className="label">{scalePick ? 'Or pick a category instead' : 'Or choose what to practise'}</span>
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => {
          const Icon = ICONS[c.id]
          const on = !scalePick && c.id === category
          return (
            <button
              key={c.id}
              onClick={() => go({ cat: c.id, scale: null, type: null, n: '1' })}
              className={`card p-4 text-left transition ${on ? 'border-amber bg-amber/5' : 'hover:border-amber/50'}`}
            >
              <div className="mb-1 flex items-center gap-2">
                <Icon size={18} className="text-amber" />
                <span className={`font-display text-lg ${on ? 'text-amber' : ''}`}>{c.label}</span>
                <span className="ml-auto font-mono text-[11px] text-muted">{variationCount(c.id, level).toLocaleString()} variations</span>
              </div>
              <p className="text-sm text-muted">{c.blurb}</p>
            </button>
          )
        })}
      </div>

      {/* exercise picker */}
      <div className="mb-3 flex flex-wrap items-end gap-2">
        <label className="min-w-56">
          <span className="label">3 · Exercise type</span>
          <select className="select" value={type ?? 'any'} onChange={(e) => go({ type: e.target.value === 'any' ? null : e.target.value, n: '1' })}>
            <option value="any">
              {scalePick ? `All ${templates.length} drills for ${fmt(scalePick.root)} ${scaleById(scalePick.id).name}` : `Any (${templates.length} types mixed)`}
            </option>
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <form
          className="flex items-end gap-1.5"
          onSubmit={(e) => {
            e.preventDefault()
            goTo()
          }}
        >
          <label>
            <span className="label">Go to exercise #</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={ex.total}
              value={jump}
              onChange={(e) => setJump(e.target.value)}
              placeholder={`1 – ${ex.total.toLocaleString()}`}
              className="select w-36"
            />
          </label>
          <button type="submit" className="btn-ghost px-3" disabled={!(Number(jump) >= 1 && Number(jump) <= ex.total)} aria-label="Go to exercise">
            <Search size={16} /> Go
          </button>
        </form>
        <div className="ml-auto flex items-center gap-1.5">
          <button className="btn-ghost px-3" disabled={ex.number <= 1} onClick={() => go({ n: String(ex.number - 1) })} aria-label="Previous exercise">
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-36 text-center font-mono text-sm text-muted">
            #{ex.number.toLocaleString()} <span className="text-muted/70">of {ex.total.toLocaleString()}</span>
          </span>
          <button className="btn-ghost px-3" disabled={ex.number >= ex.total} onClick={() => go({ n: String(ex.number + 1) })} aria-label="Next exercise">
            Next <ChevronRight size={16} />
          </button>
          <button className="btn-ghost px-3" onClick={() => go({ n: String(1 + Math.floor(Math.random() * ex.total)) })} title="Random exercise" aria-label="Random exercise">
            <Shuffle size={16} />
          </button>
        </div>
      </div>

      {/* exercise header */}
      <section className="card mb-4 p-5">
        <div className="label">{ex.name}</div>
        <h2 className="font-display text-2xl sm:text-3xl">{ex.title}</h2>
        <p className="mt-1 max-w-3xl text-muted">{ex.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
          <span className="chip">{levelInfo.label}</span>
          <span className="chip">{SUBDIVISION_NAMES[perBeat]}</span>
          <span className="chip">{ex.notes.length} notes</span>
          {top > 0 && <span className="chip">Frets {lo}–{top}</span>}
          <span className="chip">
            Tempo {bpmStart} → {bpmGoal} BPM
          </span>
        </div>
      </section>

      {/* transport */}
      <section className="card mb-4 grid gap-4 p-4 lg:grid-cols-[auto_1fr_auto] lg:items-center">
        <div className="flex items-center gap-3">
          <button className="btn-ghost h-10 w-10 p-0" onClick={() => metronome.set({ bpm: metro.bpm - 5 })} aria-label="Slower">
            <Minus size={16} />
          </button>
          <div className="text-center">
            <div className="font-display text-3xl leading-none">{metro.bpm}</div>
            <div className="text-[11px] uppercase tracking-widest text-muted">BPM</div>
          </div>
          <button className="btn-ghost h-10 w-10 p-0" onClick={() => metronome.set({ bpm: metro.bpm + 5 })} aria-label="Faster">
            <Plus size={16} />
          </button>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs">
            <button className="text-muted hover:text-amber" onClick={() => metronome.set({ bpm: bpmStart })}>
              Start tempo <strong className="text-cream">{bpmStart}</strong>
            </button>
            <button className="text-muted hover:text-amber" onClick={() => metronome.set({ bpm: bpmGoal })}>
              Goal <strong className="text-cream">{bpmGoal}</strong>
            </button>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-panel-2">
            <div className="h-full bg-amber transition-all" style={{ width: `${tempoPct}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted">
            The click is at <strong className="text-cream">{metro.bpm} BPM</strong>. You play{' '}
            <strong className="text-cream">
              {perBeat} note{perBeat > 1 ? 's' : ''} per click
            </strong>{' '}
            ({SUBDIVISION_NAMES[perBeat].toLowerCase()}), so about {notesPerSec.toFixed(1)} notes per second. Too fast? Lower the BPM or play fewer notes per click.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            <div>
              <span className="label">Notes per click</span>
              <div className="flex gap-1.5">
                {([1, 2, 3, 4, 6] as Subdivision[]).map((r) => (
                  <button
                    key={r}
                    className={`chip ${perBeat === r ? 'chip-on' : ''}`}
                    onClick={() => {
                      stop()
                      setRate(r === ex.perBeat ? null : r)
                    }}
                    title={`${SUBDIVISION_NAMES[r]}${r === ex.perBeat ? ' (as written)' : ''}`}
                  >
                    {r}
                    {r === ex.perBeat ? '*' : ''}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="label">Sound</span>
              <div className="flex gap-1.5">
                {SOUNDS.map((s) => (
                  <button key={s.id} className={`chip ${sound === s.id ? 'chip-on' : ''}`} onClick={() => setSound(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="label">Repeat</span>
              <div className="flex gap-1.5">
                {REPEATS.map((r) => (
                  <button key={r} className={`chip ${reps === r ? 'chip-on' : ''}`} onClick={() => setReps(r)}>
                    {r}×
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <button className="btn-primary h-12 px-6 text-base" onClick={play}>
          {playing ? <Square size={16} /> : <Play size={16} />}
          {counting ? 'Count-in…' : playing ? 'Stop' : 'Play along'}
        </button>
      </section>

      {/* fretboard */}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="label mb-0">Show on dots</span>
        {(['fingers', 'notes'] as const).map((m) => (
          <button key={m} className={`chip capitalize ${labelMode === m ? 'chip-on' : ''}`} onClick={() => setLabelMode(m)}>
            {m}
          </button>
        ))}
        {ex.chords && (
          <span className="ml-auto text-xs text-muted">
            Showing <strong className="text-amber">{ex.chords[chordIdx ?? 0].name}</strong>: click a chord below to view another
          </span>
        )}
      </div>
      <Fretboard
        tuning={STANDARD_TUNING}
        stringNames={STRING_NAMES}
        maxFret={maxFret}
        leftHanded={settings.leftHanded}
        dots={dots}
        window={showWindow ? [lo, top] : null}
        onNoteClick={(s, f) => playNote(STANDARD_TUNING[s] + f)}
      />
      <p className="mb-5 mt-2 text-xs text-muted">
        {labelMode === 'fingers' ? 'Numbers are fretting fingers: 1 index · 2 middle · 3 ring · 4 pinky · o open string. ' : ''}
        The blue dot follows the music. Exercises are written for standard tuning (E A D G B E).
      </p>

      {/* tab */}
      <div className="mb-1 flex items-baseline justify-between">
        <h3 className="font-display text-xl">Tab</h3>
        <span className="text-xs text-muted">
          {ex.notes.some((n) => n.tech) ? 'h = hammer-on · p = pull-off · ' : ''}
          amber = finger · {ex.chords ? 'p i m a = thumb, index, middle, ring' : '↓ downstroke · ↑ upstroke'} · click a note to hear it
        </span>
      </div>
      <div className="mb-6 overflow-x-auto">
        <Tab
          notes={ex.notes}
          perBeat={perBeat}
          stringNames={STRING_NAMES}
          active={step}
          barLabel={ex.chords ? (b) => ex.chords![ex.notes[b * perBar]?.chord ?? 0]?.name : undefined}
          onNoteClick={(i) => playNote(ex.notes[i].midi)}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card p-5">
          <h2 className="mb-3 font-display text-xl">How to play it</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed marker:text-amber">
            {ex.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>

        <section className="card p-5">
          <h2 className="mb-3 font-display text-xl">Practice tips</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-amber">
            {ex.tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>

        {ex.chords ? (
          <ChordsCard chords={ex.chords} selected={chordIdx ?? 0} onSelect={setChordView} />
        ) : (
          scaleInfo && <ScaleCard info={scaleInfo} />
        )}
      </div>
    </div>
  )
}

function ScaleCard({ info }: { info: ReturnType<typeof spellScale> }) {
  const { s, root, labels, names } = info
  const steps = [...s.intervals.slice(1), 12].map((v, i) => v - s.intervals[i])
  const linkRoot = ROOTS.find((r) => pcOf(r) === pcOf(root)) ?? root
  return (
    <section className="card p-5">
      <div className="label">Scale used</div>
      <h2 className="mb-1 font-display text-xl">
        {fmt(root)} {s.name}
      </h2>
      <p className="mb-3 text-sm text-muted">{s.mood}</p>
      {s.id === 'chromatic' && (
        <p className="mb-3 text-sm leading-relaxed">
          Finger exercises use the chromatic scale: all 12 notes, one fret (a half step) apart. Musically the notes don’t matter here. What matters is that every finger gets its own fret.
        </p>
      )}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {names.map((n, i) => (
          <div key={i} className="rounded-lg border border-line bg-panel-2 px-2 py-1 text-center">
            <div className={`text-sm font-bold ${i === 0 ? 'text-coral' : ''}`}>{fmt(n)}</div>
            <div className="font-mono text-[10px] text-amber">{fmtDegree(labels[i])}</div>
          </div>
        ))}
      </div>
      <dl className="space-y-2 text-sm">
        <div>
          <dt className="text-muted">How it’s formed</dt>
          <dd>{s.about}</dd>
        </div>
        <div>
          <dt className="text-muted">Step pattern (W = whole step, 2 frets · H = half step, 1 fret)</dt>
          <dd className="font-mono">{steps.map((x) => STEP_NAMES[x] ?? `${x}H`).join(' – ')}</dd>
        </div>
        {s.id !== 'chromatic' && (
          <div>
            <dt className="text-muted">Intervals from the root</dt>
            <dd>{labels.map((l) => intervalName(l)).join(', ')}</dd>
          </div>
        )}
        <div>
          <dt className="text-muted">Use it over</dt>
          <dd>{s.useOver}</dd>
        </div>
        <div>
          <dt className="text-muted">Family</dt>
          <dd>
            {s.family}. <span className="text-muted">{FAMILY_INFO[s.family]}</span>
          </dd>
        </div>
      </dl>
      <Link to={`/scales?root=${encodeURIComponent(linkRoot)}&scale=${s.id}`} className="mt-3 inline-block text-sm text-amber hover:underline">
        Explore this scale on the whole neck →
      </Link>
    </section>
  )
}

function ChordsCard({ chords, selected, onSelect }: { chords: ExChord[]; selected: number; onSelect: (i: number) => void }) {
  return (
    <section className="card p-5">
      <div className="label">Chords used</div>
      <h2 className="mb-3 font-display text-xl">{chords.map((c) => c.name).join(' – ')}</h2>
      <div className="flex flex-wrap gap-2">
        {chords.map((c, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`rounded-xl border p-1 text-center transition ${i === selected ? 'border-amber bg-amber/5' : 'border-line hover:border-amber/50'}`}
          >
            <div className="font-semibold">{c.name}</div>
            <ChordDiagram v={{ frets: c.frets.map((f) => f ?? -1), fingers: c.fingers, baseFret: 1, barres: c.barre ? [c.barre] : [], midi: [] }} size={110} />
            <div className="pb-1 text-[11px] text-muted">
              {c.frets
                .map((f, s) => (f === null ? null : fmt(preferredName(mod(STANDARD_TUNING[s] + f, 12)))))
                .filter((x, k, a) => x && a.indexOf(x) === k)
                .join(' ')}
            </div>
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">Fret the whole chord before you start picking and hold it for the whole bar. Diagrams show the low E string on the left.</p>
    </section>
  )
}
