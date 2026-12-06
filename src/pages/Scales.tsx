import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Info, Play, Square } from 'lucide-react'
import Fretboard, { type Dot } from '../components/Fretboard'
import { PageHeader } from '../components/Layout'
import Modal from '../components/Modal'
import Tab from '../components/Tab'
import { scaleRun, type ExNote } from '../theory/exercises'
import { useMetronome } from '../components/MetronomeControls'
import { playNote, playSequence } from '../audio/engine'
import { FAMILY_INFO, FAMILY_ORDER, SCALES, scaleById } from '../theory/scales'
import { ROOTS, fmt, fmtDegree, intervalName, midiName, mod, pcOf, scaleLabels, spell } from '../theory/notes'
import { PATTERN_KINDS, allNotes, buildPattern, defaultPatternKind, fingeringAdvice, patternSpan, type PatternKind } from '../theory/patterns'
import { TUNINGS, resolveTuning, tuningMidis } from '../theory/tunings'
import { chordsThatFit, diatonicChords, type DiatonicChord } from '../theory/chords'
import { useSettings, type LabelMode } from '../state/settings'

const STEP_NAMES: Record<number, string> = { 1: 'H', 2: 'W', 3: 'W+H', 4: '2W' }

export default function Scales() {
  const [params, setParams] = useSearchParams()
  const root = ROOTS.includes(params.get('root') ?? '') ? params.get('root')! : 'A'
  const scale = scaleById(params.get('scale') ?? 'minor-pent')
  const { settings, update } = useSettings()
  const tuning = resolveTuning(settings.tuningId, settings.customNotes)
  const tuningKey = tuning.notes.join(',')
  const tMidis = useMemo(() => tuningMidis({ ...tuning, notes: tuningKey.split(',') }), [tuningKey]) // eslint-disable-line react-hooks/exhaustive-deps
  const metro = useMetronome()

  const [kind, setKind] = useState<PatternKind>(defaultPatternKind(scale.intervals.length))
  const [pattern, setPattern] = useState(-1)
  const [chordSel, setChordSel] = useState<DiatonicChord | null>(null)
  const [playing, setPlaying] = useState<number | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  const stopRef = useRef<(() => void) | null>(null)

  const set = (k: string, v: string) => {
    const p = new URLSearchParams(params)
    p.set(k, v)
    setParams(p, { replace: true })
  }

  // reset pattern / chord when the scale or root changes (during render, not in an effect)
  const scaleKey = `${scale.id}|${root}`
  const [prevScaleKey, setPrevScaleKey] = useState(scaleKey)
  if (prevScaleKey !== scaleKey) {
    setPrevScaleKey(scaleKey)
    setKind(defaultPatternKind(scale.intervals.length))
    setPattern(-1)
    setChordSel(null)
  }
  // stop any playback when the scale changes, and on unmount
  useEffect(() => () => stopRef.current?.(), [scaleKey])

  const labels = useMemo(() => scaleLabels(scale.intervals, scale.labels), [scale])
  const names = useMemo(() => labels.map((l) => spell(root, l)), [labels, root])
  const rootPc = pcOf(root)
  const pcs = useMemo(() => scale.intervals.map((i) => mod(rootPc + i, 12)), [scale, rootPc])
  const byPc = new Map(pcs.map((pc, i) => [pc, i]))

  const neck = useMemo(() => allNotes(tMidis, new Set(pcs), settings.frets), [tMidis, pcs, settings.frets])
  const patternNotes = useMemo(
    () => (pattern >= 0 ? buildPattern(kind, pattern, tMidis, pcs, settings.frets) : []),
    [kind, pattern, tMidis, pcs, settings.frets],
  )
  const inPattern = new Set(patternNotes.map((n) => `${n.string}-${n.fret}`))
  const span = patternNotes.length ? patternSpan(patternNotes) : null

  const chords = useMemo(() => {
    const d = diatonicChords(names)
    return d.length ? d : chordsThatFit(names)
  }, [names])
  const chordPcs = chordSel ? new Set(chordSel.pcs) : null

  // what the play button plays and the tab shows: the selected pattern up and back down,
  // or one octave from the lowest root on the lowest string
  const tabNotes = useMemo<ExNote[]>(() => {
    if (pattern >= 0) return scaleRun(tMidis, scale.id, root, pattern, kind)
    const start = mod(rootPc - tMidis[0], 12)
    const up = [...scale.intervals, 12].map((i) => ({ string: 0, fret: start + i, midi: tMidis[0] + start + i, finger: null }))
    return [...up, ...up.slice(0, -1).reverse()].map((n, i): ExNote => ({ ...n, stroke: i % 2 ? 'up' : 'down' }))
  }, [pattern, kind, scale, root, rootPc, tMidis])

  const activeKey = playing !== null && playing >= 0 && tabNotes[playing] ? `${tabNotes[playing].string}-${tabNotes[playing].fret}` : null

  const dots: Dot[] = neck.map((n) => {
    const key = `${n.string}-${n.fret}`
    const pc = mod(n.midi, 12)
    const i = byPc.get(pc)!
    const label = settings.labelMode === 'notes' ? fmt(names[i]) : settings.labelMode === 'intervals' ? fmtDegree(labels[i]) : settings.labelMode === 'degrees' ? String(i + 1) : ''
    let kindDot: Dot['kind'] = pc === rootPc ? 'root' : 'note'
    if (pattern >= 0 && !inPattern.has(key)) kindDot = 'dim'
    if (chordPcs) {
      if (!chordPcs.has(pc) || (pattern >= 0 && !inPattern.has(key))) kindDot = 'dim'
      else kindDot = pc === chordSel!.pcs[0] ? 'chordRoot' : 'chord'
    }
    if (activeKey === key) kindDot = 'active'
    return { string: n.string, fret: n.fret, label, kind: kindDot }
  })

  const play = () => {
    stopRef.current?.()
    if (playing !== null) {
      setPlaying(null)
      stopRef.current = null
      return
    }
    stopRef.current = playSequence(
      tabNotes.map((n) => n.midi),
      metro.bpm,
      (i) => setPlaying(i < 0 ? null : i),
    )
  }

  const nPatterns = scale.intervals.length
  const steps = [...scale.intervals.slice(1), 12].map((v, i) => v - scale.intervals[i])
  const advice = fingeringAdvice(kind, patternNotes, scale.intervals.length)
  const stringNames = tuning.notes.map((n) => fmt(n.replace(/\d+$/, '')))

  return (
    <div>
      <PageHeader title={`${fmt(root)} ${scale.name}`} subtitle={`${scale.mood}. ${scale.about}`}>
        <button className="btn-ghost" onClick={() => setShowInfo(true)}>
          <Info size={16} /> About this scale
        </button>
      </PageHeader>

      {/* controls */}
      <div className="card mb-4 grid gap-4 p-4 lg:grid-cols-[1fr_1fr]">
        <div>
          <span className="label">Root</span>
          <div className="flex flex-wrap gap-1.5">
            {ROOTS.map((r) => (
              <button key={r} className={`chip min-w-10 ${r === root ? 'chip-on' : ''}`} onClick={() => set('root', r)}>
                {fmt(r)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label>
            <span className="label">Scale / mode ({SCALES.length})</span>
            <select className="select" value={scale.id} onChange={(e) => set('scale', e.target.value)}>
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
          <label>
            <span className="label">Tuning</span>
            <select className="select" value={tuning.id} onChange={(e) => update({ tuningId: e.target.value })}>
              {[...new Set(TUNINGS.map((t) => t.group))].map((g) => (
                <optgroup key={g} label={g}>
                  {TUNINGS.filter((t) => t.group === g).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value="custom">Custom (set in Tuner)</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-end gap-4 lg:col-span-2">
          <div>
            <span className="label">Show on dots</span>
            <div className="flex gap-1.5">
              {(['notes', 'intervals', 'degrees', 'none'] as LabelMode[]).map((m) => (
                <button key={m} className={`chip capitalize ${settings.labelMode === m ? 'chip-on' : ''}`} onClick={() => update({ labelMode: m })}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="label">Frets</span>
            <div className="flex gap-1.5">
              {([12, 15, 22, 24] as const).map((f) => (
                <button key={f} className={`chip ${settings.frets === f ? 'chip-on' : ''}`} onClick={() => update({ frets: f })}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={settings.leftHanded} onChange={(e) => update({ leftHanded: e.target.checked })} className="accent-amber" />
            Left-handed
          </label>
        </div>
      </div>

      {/* patterns */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <select className="select w-auto" value={kind} onChange={(e) => setKind(e.target.value as PatternKind)} aria-label="Pattern type">
          {PATTERN_KINDS.map((k) => (
            <option key={k.id} value={k.id}>
              {k.label}
            </option>
          ))}
        </select>
        <button className={`chip ${pattern < 0 ? 'chip-on' : ''}`} onClick={() => setPattern(-1)}>
          Whole neck
        </button>
        {Array.from({ length: nPatterns }, (_, i) => (
          <button key={i} className={`chip ${pattern === i ? 'chip-on' : ''}`} onClick={() => setPattern(i)} title={`Starts on ${names[i]} (${labels[i]})`}>
            Pattern {i + 1}
          </button>
        ))}
        <button className="btn-primary ml-auto" onClick={play}>
          {playing !== null ? <Square size={14} /> : <Play size={14} />}
          {playing !== null ? 'Stop' : pattern >= 0 ? `Play pattern ${pattern + 1}` : 'Play 1 octave'} · {metro.bpm} BPM
        </button>
      </div>

      <Fretboard
        tuning={tMidis}
        stringNames={stringNames}
        maxFret={settings.frets}
        leftHanded={settings.leftHanded}
        dots={dots}
        window={kind === 'box' && span ? [span.lo, span.hi] : null}
        onNoteClick={(s, f) => playNote(tMidis[s] + f)}
      />
      <p className="mt-2 text-xs text-muted">
        <span className="mr-3 inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-coral" /> root</span>
        <span className="mr-3 inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-cream" /> scale note</span>
        <span className="mr-3 inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-amber" /> chord tone</span>
        Tap any fret to hear it. Tempo follows the metronome (bottom-right).
      </p>

      {/* tab */}
      <div className="mb-1 mt-5 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-xl">
          Tab · {pattern >= 0 ? `pattern ${pattern + 1}, up and back down` : 'one octave on the lowest string'}
        </h2>
        <span className="text-xs text-muted">
          {pattern >= 0 ? 'amber = finger (1 index … 4 pinky, o open) · ' : 'Pick a pattern above for a fingered tab · '}↓ downstroke · ↑ upstroke · click a note to hear it
        </span>
      </div>
      <div className="overflow-x-auto">
        <Tab notes={tabNotes} perBeat={2} stringNames={stringNames} active={playing !== null && playing >= 0 ? playing : null} onNoteClick={(i) => playNote(tabNotes[i].midi)} />
      </div>
      <p className="mt-2 text-xs text-muted">
        Want drills on this scale (sequences, 3-notes-per-string runs, legato, string skipping)?{' '}
        <Link to={`/practice?scale=${scale.id}&root=${encodeURIComponent(root)}`} className="text-amber hover:underline">
          Practise {fmt(root)} {scale.name} →
        </Link>
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* notes */}
        <section className="card p-5">
          <h2 className="mb-3 font-display text-xl">Notes & formula</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            {names.map((n, i) => (
              <button key={i} onClick={() => playNote(tMidis[0] + mod(pcOf(n) - tMidis[0], 12) + 12)} className="rounded-xl border border-line bg-panel-2 px-3 py-2 text-center hover:border-amber/60">
                <div className={`text-lg font-bold ${i === 0 ? 'text-coral' : ''}`}>{fmt(n)}</div>
                <div className="font-mono text-xs text-amber">{fmtDegree(labels[i])}</div>
              </button>
            ))}
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex gap-2"><dt className="w-24 shrink-0 text-muted">Steps</dt><dd className="font-mono">{steps.map((s) => STEP_NAMES[s] ?? `${s}H`).join(' – ')}</dd></div>
            <div className="flex gap-2"><dt className="w-24 shrink-0 text-muted">Intervals</dt><dd>{labels.map((l) => intervalName(l)).join(', ')}</dd></div>
            <div className="flex gap-2"><dt className="w-24 shrink-0 text-muted">Use over</dt><dd>{scale.useOver}</dd></div>
            {scale.aka && <div className="flex gap-2"><dt className="w-24 shrink-0 text-muted">Also called</dt><dd>{scale.aka.join(', ')}</dd></div>}
          </dl>
        </section>

        {/* how to play */}
        <section className="card p-5">
          <h2 className="mb-1 font-display text-xl">How to play it</h2>
          <p className="mb-3 text-sm text-muted">{PATTERN_KINDS.find((k) => k.id === kind)!.help}</p>
          {pattern < 0 ? (
            <div className="space-y-2 text-sm leading-relaxed">
              <p>Pick a <strong className="text-amber">Pattern</strong> above to see one playable position at a time. Learn them in order — each pattern overlaps the next, so linking them unlocks the whole neck.</p>
              <p>Start with Pattern 1, play it up and down with the metronome, then say the note names out loud as you play. When it’s comfortable, move to Pattern 2.</p>
            </div>
          ) : (
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed marker:text-amber">
              <li>Starts on <strong className="text-coral">{fmt(names[pattern])}</strong> ({intervalName(labels[pattern]).toLowerCase()}) on the {stringNames[0]} string{span ? `, frets ${span.lo}–${span.hi}` : ''}.</li>
              {advice.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ol>
          )}
        </section>

        {/* chords */}
        <section className="card p-5">
          <h2 className="mb-1 font-display text-xl">{scale.intervals.length === 7 ? 'Chords in this scale' : 'Chords that fit'}</h2>
          <p className="mb-3 text-sm text-muted">Click a chord to light up its notes{pattern >= 0 ? ' inside the current pattern' : ' across the neck'} — this is how you find arpeggios and triads inside the scale.</p>
          {[false, true].map((sev) => {
            const list = chords.filter((c) => c.seventh === sev)
            if (!list.length) return null
            return (
              <div key={String(sev)} className="mb-3">
                <span className="label">{sev ? 'Seventh chords' : 'Triads'}</span>
                <div className="flex flex-wrap gap-1.5">
                  {list.map((c) => {
                    const on = chordSel && chordSel.root === c.root && chordSel.symbol === c.symbol
                    return (
                      <button key={c.root + c.symbol} className={`chip ${on ? 'chip-on' : ''}`} onClick={() => setChordSel(on ? null : c)} title={c.notes.map(fmt).join(' ')}>
                        {c.roman && <span className="mr-1 font-mono text-[10px] text-muted">{c.roman}</span>}
                        {fmt(c.root)}{c.symbol}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
          {chordSel && (
            <p className="text-sm">
              <strong className="text-amber">{fmt(chordSel.root)}{chordSel.symbol}</strong> = {chordSel.notes.map(fmt).join(' – ')}
            </p>
          )}
        </section>
      </div>

      <Modal open={showInfo} onClose={() => setShowInfo(false)} title={`${scale.name}`}>
        <div className="space-y-3 text-sm leading-relaxed">
          <p><span className="label inline">Family</span> {scale.family}</p>
          <p className="text-muted">{FAMILY_INFO[scale.family]}</p>
          <p><strong className="text-amber">Sound:</strong> {scale.mood}</p>
          <p><strong className="text-amber">How it’s built:</strong> {scale.about}</p>
          <p><strong className="text-amber">Formula:</strong> <span className="font-mono">{labels.map(fmtDegree).join(' ')}</span></p>
          <p><strong className="text-amber">In {fmt(root)}:</strong> {names.map(fmt).join(' ')}</p>
          <p><strong className="text-amber">Play it over:</strong> {scale.useOver}</p>
          <p className="text-muted">Lowest root on the {stringNames[0]} string: {midiName(tMidis[0] + mod(rootPc - tMidis[0], 12))} (fret {mod(rootPc - tMidis[0], 12)}).</p>
        </div>
      </Modal>
    </div>
  )
}
