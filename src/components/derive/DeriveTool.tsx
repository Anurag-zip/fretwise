// The Chords → scales tool: chords in; key, scales in song order, fretboards and a practice plan out.

import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Dices, Minus, Pause, Play, Plus, Volume2 } from 'lucide-react'
import ChordInput from './ChordInput'
import ScaleNeck, { NeckLegend, type NeckLabels } from './ScaleNeck'
import { playChords, playScale } from './sound'
import ChordDiagram from '../ChordDiagram'
import PhrasePlayer from '../solos/PhrasePlayer'
import { firstVoicing } from '../chordVoicing'
import { useMetronome } from '../MetronomeControls'
import { useProgressionPlayer } from '../useProgressionPlayer'
import { metronome } from '../../audio/metronome'
import { useSettings } from '../../state/settings'
import {
  ALL_KEYS,
  analyse,
  boxPositions,
  guessKeys,
  keyName,
  keyNotes,
  parseChords,
  playable,
  scaleOrder,
  toProgression,
  transposeChord,
  urlRoot,
  type Approach,
  type ApproachId,
  type ChordInfo,
  type ChordRole,
  type Key,
  type ScaleChoice,
} from '../../theory/derive'
import { deriveSolo, type DerivedSolo, type SoloStyle } from '../../theory/deriveSolo'
import { fmt, fmtDegree, pcOf } from '../../theory/notes'

const MAX_CHORDS = 24
export type NeckView = 'neck' | 'box' | 'boxes' | 'chords'

const ROLE: Record<ChordRole, { label: string; style: string }> = {
  'in-key': { label: 'In the key', style: 'border-sage/50 bg-sage/10 text-sage' },
  'major-five': { label: 'Major V', style: 'border-amber/50 bg-amber/10 text-amber' },
  secondary: { label: 'Secondary dominant', style: 'border-sky/50 bg-sky/10 text-sky' },
  borrowed: { label: 'Borrowed', style: 'border-rose/50 bg-rose/10 text-rose' },
  outside: { label: 'Outside the key', style: 'border-coral/50 bg-coral/10 text-coral' },
}

const VIEWS: { id: NeckView; label: string; help: string }[] = [
  { id: 'neck', label: 'Whole neck', help: 'Every place the notes are, from the nut to the last fret.' },
  { id: 'box', label: 'One box', help: 'One hand position (a "box") at a time: the easiest way to start.' },
  { id: 'boxes', label: 'All 5 boxes', help: 'The five boxes that cover the neck, one fretboard each, low to high.' },
  { id: 'chords', label: 'Chord by chord', help: 'A fretboard for each chord, with the notes to land on.' },
]

const notesText = (notes: string[]) => notes.map(fmt).join(' ')
const confidenceWord = (c: number) => (c >= 0.8 ? 'Very likely' : c >= 0.6 ? 'Likely' : 'Best guess')

export interface ToolState {
  text: string
  capo: number
  key: Key | null
  approach: ApproachId
  view: NeckView
  box: number
  labels: NeckLabels
  beats: number
  speed: SoloStyle
}

interface Props {
  state: ToolState
  /** Opens the guide at a chapter. */
  onGuide: (chapter: string) => void
  set: (patch: Partial<Record<'chords' | 't' | 'key' | 'mode' | 'approach' | 'view' | 'box' | 'labels' | 'beats' | 'speed', string | null>>) => void
}

export default function DeriveTool({ state, set, onGuide }: Props) {
  const { settings } = useSettings()
  const metro = useMetronome()
  const [focus, setFocus] = useState(0)
  const [seed, setSeed] = useState(() => 1 + Math.floor(Math.random() * 100000))
  // bumped when the chord loop starts, to stop the solo player (it remounts)
  const [loopStarts, setLoopStarts] = useState(0)

  const parsed = parseChords(state.text)
  const chords = parsed.chords.slice(0, MAX_CHORDS).map((c) => transposeChord(c, state.capo))
  const guesses = guessKeys(chords)
  const key = state.key ?? guesses[0]
  const analysis = key ? analyse(chords, key) : null
  const player = useProgressionPlayer(analysis ? analysis.chords.map((c) => playable(c, state.beats)) : [])

  const input = (
    <Step n={1} id="chords" title="Your chords" subtitle="Type them, tap them in, or pick an example.">
      <ChordInput
        text={state.text}
        chords={parsed.chords}
        unknown={parsed.unknown}
        capo={state.capo}
        onText={(t) => {
          setFocus(0)
          set({ chords: t, key: null, mode: null })
        }}
        onCapo={(c) => set({ t: c ? String(c) : null, key: null, mode: null })}
      />
      {state.capo !== 0 && chords.length > 0 && (
        <p className="mt-3 text-sm">
          <span className="text-muted">With {state.capo > 0 ? `capo ${state.capo}` : `${state.capo} half steps`}, these chords sound as: </span>
          <strong>{analysis?.chords.map((c) => c.name).join(' ')}</strong>
        </p>
      )}
    </Step>
  )

  if (!analysis || !key) {
    return (
      <div className="space-y-5">
        {input}
        <div className="card p-6 text-center text-muted">Add at least one chord above and the key, the scales and the fretboards appear here.</div>
      </div>
    )
  }

  const approach = analysis.approaches.find((a) => a.id === state.approach) ?? analysis.approaches[0]
  const order = scaleOrder(approach)
  const live = Math.min(player.chordIndex ?? focus, analysis.chords.length - 1)
  const liveChord = analysis.chords[live]
  const segIndex = order.findIndex((s) => live >= s.from && live <= s.to)
  const seg = order[segIndex]
  const boxes = boxPositions(key, settings.frets)
  const box = boxes[Math.min(state.box, boxes.length - 1)]
  const firstBox = boxes.find((b) => b.box === 1) ?? boxes[0]
  const prog = toProgression(analysis, state.beats)
  const keyParams = `key=${encodeURIComponent(urlRoot(key.tonic))}&mode=${key.mode}`
  const outside = analysis.chords.filter((c) => c.role !== 'in-key')
  const uniqueChords = analysis.chords.filter((c, i) => analysis.chords.findIndex((d) => d.name === c.name) === i)
  const chordPcs = (c: ChordInfo) => c.tones.map((t) => t.pc)
  const changedPcs = (s: ScaleChoice) => s.changes.map((c) => pcOf(c.to))

  return (
    <div className="space-y-5">
      <StepNav />
      {input}

      {/* 2 ── the key ─────────────────────────────────────── */}
      <Step n={2} id="key" title={`The key: ${keyName(key)}`} subtitle="The key is the song's home: the scale its chords come from.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            {state.key ? (
              <p className="text-sm">
                You chose <strong className="text-amber">{keyName(key)}</strong>.{' '}
                <button className="text-amber underline" onClick={() => set({ key: null, mode: null })}>
                  Use the detected key ({keyName(guesses[0])})
                </button>
              </p>
            ) : (
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{confidenceWord(guesses[0].confidence)}</span>
                  <span className="font-mono text-muted">{Math.round(guesses[0].confidence * 100)}% fit</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-panel-2">
                  <div className="h-full rounded-full bg-amber" style={{ width: `${Math.round(guesses[0].confidence * 100)}%` }} />
                </div>
              </div>
            )}
            <ul className="space-y-1 text-sm">
              {(guesses.find((g) => g.tonic === key.tonic && g.mode === key.mode)?.reasons ?? []).map((r) => (
                <li key={r} className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-sage" /> {r}
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-panel-2 p-3">
              <div className="text-xs uppercase tracking-wider text-muted">Notes of {keyName(key)}</div>
              <NoteChips notes={keyNotes(key)} tonic={key.tonic} />
            </div>
          </div>
          <div className="space-y-2 md:w-60">
            <div className="label">Not sure? Other keys that fit</div>
            <div className="flex flex-wrap gap-1.5">
              {guesses
                .filter((g) => g.tonic !== key.tonic || g.mode !== key.mode)
                .slice(0, 3)
                .map((g) => (
                  <button key={`${g.tonic}${g.mode}`} className="chip" onClick={() => set({ key: g.tonic, mode: g.mode })}>
                    {keyName(g)} <span className="text-muted">{Math.round(g.confidence * 100)}%</span>
                  </button>
                ))}
            </div>
            <label className="label mt-3 block" htmlFor="derive-key">
              Or choose it yourself
            </label>
            <select
              id="derive-key"
              className="w-full rounded-lg border border-line bg-panel-2 px-2 py-1.5"
              value={`${key.tonic}|${key.mode}`}
              onChange={(e) => {
                const [t, m] = e.target.value.split('|')
                set({ key: t, mode: m })
              }}
            >
              {ALL_KEYS.map((k) => (
                <option key={`${k.tonic}|${k.mode}`} value={`${k.tonic}|${k.mode}`}>
                  {keyName(k)}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted">
              Tip: the chord that feels like "home" (often the first or last) names the key. <button className="text-amber underline" onClick={() => onGuide('key')}>
                How to find the key
              </button>
            </p>
          </div>
        </div>
      </Step>

      {/* 3 ── the chords explained ─────────────────────────── */}
      <Step n={3} id="explained" title="Your chords, explained" subtitle={outside.length ? `${outside.length} of ${analysis.chords.length} chords step outside the key: they need a small change of scale.` : `Every chord is made only of notes of ${keyName(key)}, so one scale fits the whole song.`}>
        <div className="mb-3">
          <button className="chip inline-flex items-center gap-1 text-amber" onClick={() => playChords(analysis.chords)}>
            <Volume2 size={12} /> Hear the chords
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {uniqueChords.map((c) => {
            const v = firstVoicing(c.root, c.chord.suffix)
            return (
              <div key={c.name} className="rounded-xl border border-line bg-panel-2 p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl">{c.name}</span>
                  <span className="font-mono text-amber" title="Roman numeral: the chord's place in the key">{c.roman}</span>
                </div>
                <span className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-xs ${ROLE[c.role].style}`}>{ROLE[c.role].label}</span>
                <p className="mt-2 text-sm text-cream/90">{c.why}</p>
                <p className="mt-1 text-sm">
                  <span className="text-muted">Notes: </span>
                  {c.tones.map((t) => (
                    <span key={t.label} className="mr-1.5">
                      <strong>{fmt(t.note)}</strong>
                      <span className="text-xs text-muted"> ({t.label === '1' ? 'root' : t.label})</span>
                    </span>
                  ))}
                </p>
                {v && (
                  <div className="mt-2 flex justify-center">
                    <ChordDiagram v={v} size={110} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Step>

      {/* 4 ── what to play ─────────────────────────────────── */}
      <Step n={4} id="play" title="What to play" subtitle="Five ways to solo over these chords, from the easiest to the most precise. Start with the first.">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5" role="tablist" aria-label="Approach">
          {analysis.approaches.map((a, i) => (
            <button
              key={a.id}
              role="tab"
              aria-selected={a.id === approach.id}
              className={`rounded-xl border p-3 text-left transition ${a.id === approach.id ? 'border-amber bg-amber/10' : 'border-line bg-panel-2 hover:border-amber/50'}`}
              onClick={() => set({ approach: a.id === 'pentatonic' ? null : a.id })}
            >
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-amber">
                <span className="font-mono">{i + 1}</span> {a.level}
                {i === 0 && <span className="ml-auto rounded bg-sage/15 px-1.5 text-[10px] normal-case tracking-normal text-sage">start here</span>}
              </div>
              <div className="mt-1 text-sm font-semibold leading-snug">{a.title}</div>
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-cream/90">{approach.summary}</p>

        <h3 className="mb-2 mt-5 font-semibold">Which scale, in which order</h3>
        <Timeline approach={approach} chords={analysis.chords} live={live} playing={player.playing} onPick={(i) => setFocus(i)} />

        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {order.map((s, i) => (
            <SegmentCard key={i} seg={s} chords={analysis.chords} active={i === segIndex} onPick={() => setFocus(s.from)} approach={approach} />
          ))}
        </div>
      </Step>

      {/* 5 ── on the neck ──────────────────────────────────── */}
      <Step n={5} id="neck" title="Where to play it" subtitle="The scale on the fretboard. Press Play to loop the chords: the fretboard follows the song and lights up the notes of each chord as it comes.">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <button
            className="btn-primary"
            onClick={() => {
              if (!player.playing) setLoopStarts((n) => n + 1)
              player.toggle()
            }}
          >
            {player.playing ? <Pause size={14} /> : <Play size={14} />} {player.playing ? 'Stop' : 'Play the chords'}
          </button>
          <div className="flex items-center rounded-lg border border-line">
            <button className="p-1.5 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm - 5 })} aria-label="Slower">
              <Minus size={14} />
            </button>
            <span className="w-16 text-center font-mono text-sm">{metro.bpm} BPM</span>
            <button className="p-1.5 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm + 5 })} aria-label="Faster">
              <Plus size={14} />
            </button>
          </div>
          <label className="flex items-center gap-1.5 text-sm text-muted">
            Beats per chord
            <select className="rounded-lg border border-line bg-panel-2 px-2 py-1 text-cream" value={state.beats} onChange={(e) => set({ beats: e.target.value === '4' ? null : e.target.value })}>
              {[2, 4, 8].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
          {seg && (
            <button className="btn-ghost" onClick={() => playScale(seg.choice.notes)}>
              <Volume2 size={14} /> Hear {seg.choice.name}
            </button>
          )}
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label="View">
            {VIEWS.map((v) => (
              <button key={v.id} className={`chip ${state.view === v.id ? 'chip-on' : ''}`} onClick={() => set({ view: v.id === 'neck' ? null : v.id })} aria-pressed={state.view === v.id}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="flex gap-1" role="group" aria-label="Labels">
            {(['notes', 'degrees'] as const).map((l) => (
              <button key={l} className={`chip ${state.labels === l ? 'chip-on' : ''}`} onClick={() => set({ labels: l === 'notes' ? null : l })} aria-pressed={state.labels === l}>
                {l === 'notes' ? 'Note names' : 'Scale degrees'}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-3 text-sm text-muted">{VIEWS.find((v) => v.id === state.view)?.help}</p>

        {state.view !== 'chords' && seg && (
          <div className="mb-2 flex flex-wrap items-baseline gap-x-3 text-sm">
            <span>
              Showing <strong className="text-amber">{seg.choice.name}</strong>
              {!approach.single && <> for {chordRange(analysis.chords, seg.from, seg.to)}</>}
            </span>
            <span className="text-muted">
              Chord now: <strong className="text-cream">{liveChord.name}</strong>
              {!player.playing && analysis.chords.length > 1 && ' (tap a chord in the timeline above to change it)'}
            </span>
          </div>
        )}

        {state.view === 'neck' && seg && (
          <>
            <ScaleNeck scale={seg.choice} maxFret={settings.frets} leftHanded={settings.leftHanded} labels={state.labels} chord={chordPcs(liveChord)} changed={changedPcs(seg.choice)} />
            <NeckLegend chord={liveChord.name} changed={seg.choice.changes.length > 0} />
          </>
        )}

        {state.view === 'box' && seg && box && (
          <>
            <div className="mb-2 flex flex-wrap items-center gap-1" role="group" aria-label="Box">
              {boxes.map((b, i) => (
                <button key={b.box} className={`chip ${i === boxes.indexOf(box) ? 'chip-on' : ''}`} onClick={() => set({ box: i ? String(i) : null })}>
                  Box {b.box} · frets {b.lo}–{b.hi}
                </button>
              ))}
            </div>
            <ScaleNeck scale={seg.choice} maxFret={settings.frets} leftHanded={settings.leftHanded} labels={state.labels} chord={chordPcs(liveChord)} changed={changedPcs(seg.choice)} window={[box.lo, box.hi]} />
            <NeckLegend chord={liveChord.name} changed={seg.choice.changes.length > 0} />
            <p className="mt-2 text-sm text-muted">
              Box {box.box} sits between frets {box.lo} and {box.hi}: one finger per fret, your first finger on fret {Math.max(1, box.lo)}.
              {seg.choice.notes.length > 5 && ' The full scale adds a note or two just outside the box: reach for it with your first or little finger.'}
            </p>
          </>
        )}

        {state.view === 'boxes' && seg && (
          <div className="space-y-4">
            <p className="text-sm">
              The boxes overlap: the right side of one box is the left side of the next. Learn box 1 first, then box 2, and slide between them. Together they cover the neck; after fret 12 they repeat.
            </p>
            {boxes.map((b) => (
              <div key={b.box}>
                <div className="mb-1 text-sm font-semibold">
                  Box {b.box} <span className="font-normal text-muted">· frets {b.lo}–{b.hi}</span>
                  {b.box === 1 && <span className="ml-2 rounded bg-sage/15 px-1.5 text-xs font-normal text-sage">learn this one first</span>}
                </div>
                <ScaleNeck scale={seg.choice} maxFret={settings.frets} leftHanded={settings.leftHanded} labels={state.labels} chord={chordPcs(liveChord)} changed={changedPcs(seg.choice)} window={[b.lo, b.hi]} hideOutside />
              </div>
            ))}
            <NeckLegend chord={liveChord.name} changed={seg.choice.changes.length > 0} />
          </div>
        )}

        {state.view === 'chords' && (
          <div className="space-y-4">
            {uniqueChords.map((c) => {
              const i = analysis.chords.indexOf(c)
              const choice = approach.choices[i]
              return (
                <div key={c.name} className={`rounded-xl border p-3 ${liveChord.name === c.name ? 'border-amber' : 'border-line'}`}>
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-3 text-sm">
                    <span className="font-display text-xl">Over {c.name}</span>
                    <span>
                      play <strong className="text-amber">{choice.name}</strong>
                    </span>
                    <span className="text-muted">land on {c.tones.map((t) => fmt(t.note)).join(', ')}</span>
                  </div>
                  <ScaleNeck scale={choice} maxFret={settings.frets} leftHanded={settings.leftHanded} labels={state.labels} chord={chordPcs(c)} changed={changedPcs(choice)} window={[firstBox.lo, firstBox.hi]} />
                </div>
              )
            })}
            <NeckLegend chord="each chord" changed />
            <p className="text-sm text-muted">The shaded area is box 1 (frets {firstBox.lo}–{firstBox.hi}): see how each chord's notes sit in the same hand position.</p>
          </div>
        )}
      </Step>

      {/* 6 ── a solo ───────────────────────────────────────── */}
      <Step
        n={6}
        id="solo"
        title="A solo to learn"
        subtitle={`Made from approach ${analysis.approaches.indexOf(approach) + 1} ("${approach.title}") and the "${VIEWS.find((v) => v.id === state.view)?.label}" view. Change either one above and the solo follows. Press "New solo" as often as you like.`}
      >
        <SoloSection
          solo={deriveSolo(analysis, approach, state.view, Math.min(state.box, boxes.length - 1), state.beats, seed, state.speed, Math.min(settings.frets, 17))}
          seed={seed}
          speed={state.speed}
          onSpeed={(s) => set({ speed: s === 'melodic' ? null : s })}
          onNew={() => setSeed((s) => s + 1 + Math.floor(Math.random() * 1000))}
          analysis={analysis}
          approach={approach}
          labels={state.labels}
          playerKey={`${seed}-${loopStarts}`}
          onPlay={player.stop}
        />
      </Step>

      {/* 7 ── practise ─────────────────────────────────────── */}
      <Step n={7} id="practice" title="Your practice plan" subtitle="Do these in order. Each takes a few minutes; move on when it feels easy.">
        <ol className="space-y-3">
          {practicePlan(analysis.key, analysis.blues, analysis.approaches, outside, firstBox).map((p, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber/15 font-mono text-sm text-amber">{i + 1}</span>
              <div className="text-sm">
                <div className="font-semibold">{p[0]}</div>
                <div className="text-cream/80">{p[1]}</div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-2">
          {prog && (
            <Link className="btn-primary" to={`/solos?tab=jam&backing=custom&${keyParams}&c=${prog}`}>
              Jam over these chords <ArrowRight size={14} />
            </Link>
          )}
          {prog && (
            <Link className="btn-ghost" to={`/progressions?${keyParams}&c=${prog}`}>
              Open in the progression builder
            </Link>
          )}
          {seg && seg.choice.scaleId !== 'arpeggio' && (
            <Link className="btn-ghost" to={`/scales?root=${encodeURIComponent(urlRoot(seg.choice.root))}&scale=${seg.choice.scaleId}`}>
              Learn {seg.choice.name} on the Scales page
            </Link>
          )}
          <Link className="btn-ghost" to={`/circle?${keyParams}`}>
            See {keyName(key)} on the circle of fifths
          </Link>
        </div>
      </Step>
    </div>
  )
}

// ── Pieces ────────────────────────────────────────────────────

const STEPS = [
  ['chords', 'Chords'],
  ['key', 'Key'],
  ['explained', 'Chords explained'],
  ['play', 'What to play'],
  ['neck', 'Fretboard'],
  ['solo', 'Solo'],
  ['practice', 'Practice'],
] as const

function StepNav() {
  return (
    <nav aria-label="Steps" className="sticky top-14 z-10 -mx-1 overflow-x-auto rounded-xl border border-line bg-ink/90 px-1 py-1.5 backdrop-blur">
      <ol className="flex gap-1">
        {STEPS.map(([id, label], i) => (
          <li key={id}>
            <a href={`#step-${id}`} className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-sm text-muted hover:bg-panel-2 hover:text-cream">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber/15 font-mono text-xs text-amber">{i + 1}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

function Step({ n, id, title, subtitle, children }: { n: number; id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={`step-${id}`} className="card scroll-mt-28 p-4 sm:p-5">
      <div className="mb-4 flex gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber font-mono text-sm font-bold text-ink">{n}</span>
        <div>
          <h2 className="font-display text-2xl leading-tight">{title}</h2>
          {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

function NoteChips({ notes, tonic, changed = [] }: { notes: string[]; tonic?: string; changed?: string[] }) {
  return (
    <div className="mt-1 flex flex-wrap gap-1">
      {notes.map((n) => (
        <span
          key={n}
          className={`rounded-md px-2 py-0.5 font-mono text-sm font-semibold ${changed.includes(n) ? 'bg-sky/20 text-sky' : n === tonic ? 'bg-coral/20 text-coral' : 'bg-panel text-cream'}`}
        >
          {fmt(n)}
        </span>
      ))}
    </div>
  )
}

const SPEEDS: { id: SoloStyle; label: string; help: string }[] = [
  { id: 'melodic', label: 'Melodic', help: 'Singing phrases in eighth notes, with space between them.' },
  { id: 'fast', label: 'Fast', help: 'Four notes a beat: runs through the whole position, sequences and arpeggios.' },
  { id: 'shred', label: 'Very fast', help: 'Six notes a beat: shred-style runs, groups of six, pedal licks and arpeggios.' },
]

const chordRange = (chords: ChordInfo[], from: number, to: number) =>
  from === to ? `chord ${from + 1} (${chords[from].name})` : `chords ${from + 1}–${to + 1} (${chords.slice(from, to + 1).map((c) => c.name).join(' ')})`

/** The song's chords in a row, with the scale for each stretch of chords underneath. */
function Timeline({ approach, chords, live, playing, onPick }: { approach: Approach; chords: ChordInfo[]; live: number; playing: boolean; onPick: (i: number) => void }) {
  const order = scaleOrder(approach)
  const cols = { gridTemplateColumns: `repeat(${chords.length}, minmax(4.5rem, 1fr))` }
  return (
    <div className="overflow-x-auto pb-1">
      <div className="grid gap-1" style={cols}>
        {chords.map((c, i) => (
          <button
            key={i}
            className={`rounded-lg border px-2 py-1.5 text-center font-semibold transition ${i === live ? (playing ? 'border-amber bg-amber text-ink' : 'border-amber bg-amber/15 text-amber') : 'border-line bg-panel-2 hover:border-amber/50'}`}
            onClick={() => onPick(i)}
            aria-label={`Chord ${i + 1}: ${c.name}`}
          >
            {c.name}
            <div className={`font-mono text-[10px] font-normal ${i === live && playing ? 'text-ink/70' : 'text-muted'}`}>{c.roman}</div>
          </button>
        ))}
        {order.map((s, i) => (
          <div
            key={i}
            className={`truncate rounded-md px-2 py-1 text-center text-xs font-semibold ${s.choice.changes.length ? 'bg-sky/15 text-sky' : 'bg-sage/15 text-sage'}`}
            style={{ gridColumn: `${s.from + 1} / ${s.to + 2}`, gridRow: 2 }}
            title={s.choice.name}
          >
            {s.choice.name}
          </div>
        ))}
      </div>
    </div>
  )
}

function SegmentCard({ seg, chords, active, onPick, approach }: { seg: ReturnType<typeof scaleOrder>[number]; chords: ChordInfo[]; active: boolean; onPick: () => void; approach: Approach }) {
  const c = seg.choice
  const over = chords.slice(seg.from, seg.to + 1)
  const targets = [...new Map(over.flatMap((ch) => ch.tones.slice(0, 3)).map((t) => [t.pc, t.note])).values()]
  return (
    <div className={`rounded-xl border p-3 ${active ? 'border-amber bg-amber/5' : 'border-line bg-panel-2'}`}>
      <button className="w-full text-left" onClick={onPick}>
        <div className="text-xs text-muted">{approach.single ? 'Over every chord' : `Over ${chordRange(chords, seg.from, seg.to)}`}</div>
        <div className="font-display text-xl text-amber">{c.name}</div>
        {c.aka && <div className="text-xs text-muted">{c.aka.startsWith('add') ? c.aka : `same notes as ${c.aka}`}</div>}
      </button>
      <NoteChips notes={c.notes} tonic={c.root} changed={c.changes.map((x) => x.to)} />
      {c.changes.length > 0 && (
        <p className="mt-2 text-sm">
          <span className="text-sky">Change from the key: </span>
          {c.changes.map((x) => (x.from ? `${fmt(x.from)} → ${fmt(x.to)}` : `add ${fmt(x.to)}`)).join(', ')}
        </p>
      )}
      {(approach.id === 'targets' || approach.id === 'follow') && (
        <p className="mt-1 text-sm">
          <span className="text-amber">Land on: </span>
          {targets.map(fmt).join(', ')}
        </p>
      )}
      {c.careful.length > 0 && approach.id !== 'pentatonic' && (
        <p className="mt-1 text-xs text-muted">
          Pass through, don't hold: {c.careful.map(fmt).join(', ')} (they rub against {over.length === 1 ? over[0].name : 'these chords'}).
        </p>
      )}
      <button className="chip mt-2 inline-flex items-center gap-1 text-amber" onClick={() => playScale(c.notes)}>
        <Volume2 size={12} /> Hear it
      </button>
    </div>
  )
}

/** Step-by-step practice for this song: [title, what to do]. */
function practicePlan(key: Key, blues: boolean, approaches: Approach[], outside: ChordInfo[], box: { lo: number; hi: number }): [string, string][] {
  const pent = approaches[0].choices[0]
  const home = fmt(key.tonic)
  const steps: [string, string][] = [
    ['Hear the home note', `Press "Play the chords" and hum or play ${home} over the loop. Notice how it sounds settled, like the end of a sentence: that is the key's home.`],
    ['Play the roots', 'Play only the root of each chord, once, as the chord changes. This trains you to feel the changes coming.'],
    [`Learn box 1 of ${pent.name}`, `Frets ${box.lo}–${box.hi}. Play it slowly up and down with the backing (try 60–70 BPM). Say the note names out loud: ${notesText(pent.notes)}.`],
    ['Make short phrases', 'Play 3 or 4 notes, then stop for a moment. Repeat the same little idea twice, then change one note. Silence is part of a solo.'],
    ['Land on the chord tones', 'Switch to "Chord by chord" on the fretboard. When each chord starts, aim for one of its amber notes. Ending phrases on these notes makes the solo follow the song.'],
  ]
  if (blues) steps.push(['Mix minor and major pentatonic', `Try ${fmt(key.tonic)} major pentatonic as well, then mix both. Bend the minor 3rd up a little towards the major 3rd: the classic blues move.`])
  else {
    const extra = keyNotes(key).filter((n) => !pent.notes.includes(n))
    steps.push(['Add the two missing notes', `Move to approach 2, the full ${keyName(key)} scale. The two extra notes, ${notesText(extra)}, add melody: pass through them rather than holding them.`])
  }
  if (outside.length)
    steps.push([
      'Handle the outside chords',
      `Choose approach 4. When ${[...new Set(outside.map((c) => c.name))].join(', ')} plays, change the note shown in blue. Tip: land on that changed note, it is the sound of the chord.`,
    ])
  steps.push(['Cover the neck', 'Switch to "All 5 boxes". Learn box 2, then join it to box 1 by sliding along one string. Add one box a week until you can solo from the nut to fret 15.'])
  return steps
}

/** The generated solo: summary, tab with play-along, and its notes bar by bar. */
function SoloSection({ solo, seed, speed, onSpeed, onNew, analysis, approach, labels, playerKey, onPlay }: { solo: DerivedSolo; seed: number; speed: SoloStyle; onSpeed: (s: SoloStyle) => void; onNew: () => void; analysis: ReturnType<typeof analyse>; approach: Approach; labels: NeckLabels; playerKey: string; onPlay: () => void }) {
  const backing = solo.barChords.map((ci) => playable(analysis.chords[ci], solo.beatsPerBar))
  const names = new Map(approach.choices.flatMap((c) => c.notes.map((n) => [pcOf(n), n] as const)))
  const bars = solo.barChords.map((ci, bar) => ({ chord: analysis.chords[ci], notes: solo.notes.filter((n) => n.bar === bar) }))
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn-primary" onClick={onNew}>
          <Dices size={14} /> New solo
        </button>
        <span className="font-mono text-xs text-muted">solo #{seed}</span>
        <div className="ml-auto flex flex-wrap items-center gap-1" role="group" aria-label="Speed">
          <span className="mr-1 text-sm text-muted">Speed</span>
          {SPEEDS.map((s) => (
            <button key={s.id} className={`chip ${speed === s.id ? 'chip-on' : ''}`} onClick={() => onSpeed(s.id)} aria-pressed={speed === s.id} title={s.help}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      {speed !== 'melodic' && (
        <p className="rounded-lg bg-amber/10 px-3 py-2 text-sm text-amber">
          {SPEEDS.find((s) => s.id === speed)?.help} Learn it slowly first: set the tempo to 50–60 BPM with "Solo + click", then raise it 5 BPM at a time. Alternate picking (down, up) on every picked note; slurred notes (h, p) are not picked.
        </p>
      )}
      <ul className="space-y-1 text-sm">
        {solo.summary.map((s) => (
          <li key={s} className="flex gap-2">
            <Check size={15} className="mt-0.5 shrink-0 text-sage" /> {s}
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">
        Play: <strong className="text-cream">Solo + backing</strong> plays the solo over the chords, <strong className="text-cream">Backing only</strong> lets you play it yourself. Tap any note in the tab to hear it.
      </p>
      <PhrasePlayer key={playerKey} slots={solo.slots} perBeat={solo.perBeat} beatsPerBar={solo.beatsPerBar} backing={backing} names={names} rootPc={pcOf(analysis.key.tonic)} fretboard onPlay={onPlay} />

      <div>
        <h3 className="mb-2 font-semibold">The notes, bar by bar</h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {bars.map((b, i) => (
            <div key={i} className="rounded-xl border border-line bg-panel-2 p-2.5">
              <div className="mb-1 flex items-baseline justify-between text-xs text-muted">
                <span>
                  Bar {i + 1} · <strong className="text-cream">{b.chord.name}</strong>
                </span>
                <span>{approach.choices[solo.barChords[i]].name}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {b.notes.length === 0 && <span className="text-xs text-muted">rest</span>}
                {b.notes.map((n, j) => (
                  <span
                    key={j}
                    className={`rounded-md px-1.5 py-0.5 font-mono text-sm font-semibold ${n.changed ? 'bg-sky/20 text-sky' : n.chordTone ? 'bg-amber/20 text-amber' : 'bg-panel text-cream'}`}
                    title={n.chordTone ? `A note of ${b.chord.name}` : 'A scale note'}
                  >
                    {labels === 'degrees' ? fmtDegree(n.degree) : fmt(n.note)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber" /> a note of the chord under it</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sky" /> changed note (outside the key)</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-cream" /> other scale note</span>
          <span>Switch "Note names / Scale degrees" above to change these labels.</span>
        </p>
      </div>

      <details className="rounded-xl border border-line bg-panel-2/50 p-3 text-sm">
        <summary className="cursor-pointer font-semibold">How to learn a solo like this</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-cream/90">
          <li>Slow the tempo to 60–70 BPM and play one bar at a time with "Solo + click".</li>
          <li>Say the amber notes out loud: they are the chord notes the solo lands on.</li>
          <li>Join the bars, then play along with "Solo + backing", then "Backing only".</li>
          <li>Make it yours: keep the rhythm and change a few notes, or keep the notes and change the rhythm.</li>
        </ol>
      </details>
    </div>
  )
}
