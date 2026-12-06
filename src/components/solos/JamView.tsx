import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Dices, Gauge, Target } from 'lucide-react'
import Fretboard, { type Dot } from '../Fretboard'
import PhrasePlayer from './PhrasePlayer'
import { metronome } from '../../audio/metronome'
import { BACKINGS, ROLE_INFO, avoidNotes, backingById, chordsInKey, exampleSolo, optionNotes, type ScaleRole } from '../../theory/jam'
import { decodeChords, encodeChords, romanString, toBacking } from '../../theory/progressions'
import { allNotes, buildPattern } from '../../theory/patterns'
import { scaleRun, STANDARD_TUNING } from '../../theory/exercises'
import { scaleNoteNames, searchLicks, STRING_NAMES } from '../../theory/licks'
import { fmt, mod, pcOf, ROOTS } from '../../theory/notes'
import { scaleById } from '../../theory/scales'
import { useSettings } from '../../state/settings'

const ROLE_STYLE: Record<ScaleRole, string> = {
  safe: 'border-sage/50 text-sage',
  main: 'border-amber/60 text-amber',
  colour: 'border-rose/50 text-rose',
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo))

/** Pick a backing and a key; see what to play, where, and an example solo with the backing. */
export default function JamView() {
  const [params, setParams] = useSearchParams()
  const { settings } = useSettings()
  const key = ROOTS.includes(params.get('key') ?? '') ? params.get('key')! : 'G'
  // a progression from the builder (/progressions), passed in the URL
  const custom = params.get('backing') === 'custom' ? decodeChords(params.get('c')) : []
  const customMode = params.get('mode') === 'minor' ? 'minor' : 'major'
  const backing = custom.length ? toBacking({ key, mode: customMode, chords: custom }, `Your progression: ${romanString({ chords: custom })}`) : backingById(params.get('backing') ?? '')
  const opt = backing.options[clamp(Number(params.get('opt') ?? 0), 0, backing.options.length - 1)]
  const scale = scaleById(opt.scale)
  const box = clamp(Number(params.get('box') ?? 0), 0, scale.intervals.length - 1)
  const seed = clamp(Number(params.get('seed') ?? 1), 1, 1e6)
  const chords = chordsInKey(backing, key)
  const chordIdx = clamp(Number(params.get('chord') ?? 0), 0, chords.length - 1)
  const chord = chords[chordIdx]
  const { root: scaleRoot, pcs } = optionNotes(opt, key)
  const names = scaleNoteNames(opt.scale, scaleRoot)
  const keyPc = pcOf(key)

  const set = (patch: Record<string, string | number | null>) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) p.delete(k)
      else p.set(k, String(v))
    }
    setParams(p, { replace: true })
  }

  const solo = exampleSolo(backing, key, opt, box, seed)
  const barChords = chords.flatMap((c) => Array.from({ length: Math.max(1, Math.round(c.beats / 4)) }, () => c))
  const fits = searchLicks({ root: scaleRoot, scale: opt.scale })
  // one example of each lick (the library has every lick in several positions)
  const variety = fits.filter((l, i) => fits.findIndex((x) => x.template.id === l.template.id) === i)

  // whole-neck map: the scale, with the selected chord's tones picked out
  const chordPcs = new Set(chord.tones.map((t) => t.pc))
  const chordRootPc = pcOf(chord.root)
  const maxFret = Math.min(settings.frets, 17)
  const dots: Dot[] = allNotes(STANDARD_TUNING, new Set(pcs), maxFret).map((n) => {
    const pc = mod(n.midi, 12)
    return {
      string: n.string,
      fret: n.fret,
      label: fmt(names.get(pc) ?? ''),
      kind: pc === chordRootPc ? 'chordRoot' : chordPcs.has(pc) ? 'chord' : pc === keyPc ? 'root' : 'note',
    }
  })
  const shape = buildPattern('box', box, STANDARD_TUNING, pcs, 24).filter((n) => !n.octave)
  const shapeFrets = shape.map((n) => n.fret)
  const window: [number, number] = [Math.min(...shapeFrets), Math.max(...shapeFrets)]
  const boxes = scale.intervals.map((_, i) => {
    const f = buildPattern('box', i, STANDARD_TUNING, pcs, 24)
      .filter((n) => !n.octave)
      .map((n) => n.fret)
    return [Math.min(...f), Math.max(...f)]
  })
  const avoid = avoidNotes(pcs, chord).map((pc) => fmt(names.get(pc) ?? ''))
  const scaleName = `${fmt(scaleRoot)} ${scale.name}`

  return (
    <div className="space-y-4">
      {/* backing + key */}
      <section className="card p-4">
        <span className="label">1 · The backing track</span>
        <div className="mb-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {custom.length > 0 && (
            <div className="rounded-xl border border-amber bg-amber/10 p-3">
              <div className="text-sm font-semibold text-amber">{backing.name}</div>
              <Link className="text-xs text-muted underline hover:text-cream" to={`/progressions?key=${encodeURIComponent(key)}&mode=${customMode}&c=${encodeChords(custom)}`}>
                Edit it in the progression builder
              </Link>
            </div>
          )}
          {BACKINGS.map((b) => (
            <button
              key={b.id}
              onClick={() => set({ backing: b.id, opt: null, chord: null, box: null, c: null, mode: null })}
              className={`rounded-xl border p-3 text-left transition ${b.id === backing.id ? 'border-amber bg-amber/10' : 'border-line bg-panel-2 hover:border-amber/50'}`}
            >
              <div className={`text-sm font-semibold ${b.id === backing.id ? 'text-amber' : ''}`}>{b.name}</div>
              <div className="text-xs text-muted">{b.style}</div>
            </button>
          ))}
        </div>
        <span className="label">2 · Its key</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {ROOTS.map((r) => (
            <button key={r} className={`chip min-w-10 ${r === key ? 'chip-on' : ''}`} onClick={() => set({ key: r })}>
              {fmt(r)}
            </button>
          ))}
          <button className="chip ml-auto flex items-center gap-1" onClick={() => metronome.set({ bpm: backing.bpm })}>
            <Gauge size={12} /> Suggested tempo: {backing.bpm} BPM
          </button>
        </div>
        <p className="mt-3 text-sm text-muted">{backing.blurb}</p>
      </section>

      {/* chords */}
      <section className="card p-4">
        <span className="label">The progression in {fmt(key)}: choose a chord to see its notes on the neck</span>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {chords.map((c, i) => (
            <button
              key={i}
              onClick={() => set({ chord: i })}
              className={`rounded-xl border p-3 text-left transition ${i === chordIdx ? 'border-amber bg-amber/10' : 'border-line bg-panel-2 hover:border-amber/50'}`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl">{c.name}</span>
                <span className="font-mono text-xs text-muted">{c.roman}</span>
                <span className="ml-auto text-[11px] text-muted">{c.beats / 4 === 1 ? '1 bar' : `${c.beats / 4} bars`}</span>
              </div>
              <div className="mt-1 text-sm">
                Notes:{' '}
                {c.tones.map((t) => (
                  <span key={t.label} className="mr-1.5 font-mono">
                    {fmt(t.note)}
                  </span>
                ))}
              </div>
              <div className="mt-1 flex items-center gap-1 text-sm text-amber">
                <Target size={13} /> Land on {fmt(c.targets[0].note)} ({c.targets[0].label === '1' ? 'root' : `its ${c.targets[0].label.replace('b', '♭')}`})
              </div>
              <div className="mt-1 text-xs text-muted">
                Chord-scale: {fmt(c.scale.root)} {scaleById(c.scale.id).name}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* scale options */}
      <section className="card p-4">
        <span className="label">3 · What to play over it</span>
        <div className="grid gap-2 md:grid-cols-2">
          {backing.options.map((o, i) => {
            const on = o === opt
            const n = optionNotes(o, key)
            return (
              <button
                key={i}
                onClick={() => set({ opt: i, box: null })}
                className={`rounded-xl border p-3 text-left transition ${on ? 'border-amber bg-amber/10' : 'border-line bg-panel-2 hover:border-amber/50'}`}
              >
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${ROLE_STYLE[o.role]}`} title={ROLE_INFO[o.role].help}>
                    {ROLE_INFO[o.role].label}
                  </span>
                  <span className={`font-semibold ${on ? 'text-amber' : ''}`}>
                    {fmt(n.root)} {scaleById(o.scale).name}
                  </span>
                </div>
                <div className="mb-1 font-mono text-sm">{n.notes.map(fmt).join(' ')}</div>
                <p className="text-sm text-muted">{o.why}</p>
              </button>
            )
          })}
        </div>
      </section>

      {/* where on the neck */}
      <section className="card p-4">
        <div className="mb-3 flex flex-wrap items-end gap-3">
          <div className="mr-auto">
            <span className="label">4 · Where to play it</span>
            <h3 className="font-display text-xl">{scaleName}</h3>
            <p className="text-sm text-muted">
              Every {scaleName} note on the neck. <span className="text-amber">Orange</span> notes belong to the selected chord ({chord.name}),{' '}
              <span className="text-coral">red</span> is its root. {avoid.length > 0 && <>Over {chord.name}, don’t hold {avoid.join(' or ')} (a half step above a chord tone).</>}
            </p>
          </div>
          <Link to={`/scales?scale=${opt.scale}&root=${encodeURIComponent(scaleRoot)}`} className="btn-ghost text-xs">
            Open in Scales <ChevronRight size={13} />
          </Link>
        </div>
        <Fretboard tuning={STANDARD_TUNING} stringNames={STRING_NAMES} maxFret={maxFret} leftHanded={settings.leftHanded} dots={dots} window={window} />
        <div className="mt-4 mb-2 flex flex-wrap items-center gap-1.5">
          <span className="label mb-0 mr-1">Position</span>
          {boxes.map(([lo, hi], i) => (
            <button key={i} className={`chip ${i === box ? 'chip-on' : ''}`} onClick={() => set({ box: i })}>
              {i + 1} · frets {lo}–{hi}
            </button>
          ))}
        </div>
        <p className="mb-2 text-sm text-muted">The highlighted position as tab, up and back down. Learn it until you can play it without looking, then improvise inside it.</p>
        <PhrasePlayer slots={scaleRun(STANDARD_TUNING, opt.scale, scaleRoot, box, 'box')} perBeat={2} compact />
      </section>

      {/* example solo */}
      <section className="card p-4">
        <div className="mb-3 flex flex-wrap items-end gap-3">
          <div className="mr-auto">
            <span className="label">5 · An example solo, with the backing</span>
            <p className="max-w-3xl text-sm text-muted">
              Built the way the guide describes: 4-bar phrases (a motif, its echo, a development, a resolution), every bar landing on a note of its chord, with bends and vibrato on the long notes. Play it, then
              switch to <em>Backing only</em> and make up your own.
            </p>
          </div>
          <button className="btn-ghost" onClick={() => set({ seed: seed + 1 })}>
            <Dices size={14} /> Another example
          </button>
        </div>
        <PhrasePlayer slots={solo.slots} perBeat={2} backing={barChords} fretboard names={names} rootPc={keyPc} />
        <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {solo.bars.map((b, i) => (
            <li key={i} className="text-muted">
              <span className="font-mono text-xs text-cream">Bar {i + 1}</span> · <span className="text-cream">{b.chord}</span>: ends on <span className="text-amber">{b.target}</span>, {b.why}
            </li>
          ))}
        </ol>
      </section>

      {/* licks + tips */}
      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="card p-4">
          <div className="mb-2 flex items-end gap-3">
            <span className="label mb-0 mr-auto">Licks that fit {scaleName} ({fits.length.toLocaleString()})</span>
            <Link to={`/solos?tab=library&root=${encodeURIComponent(scaleRoot)}&scale=${opt.scale}`} className="text-xs text-sky hover:underline">
              See them all →
            </Link>
          </div>
          <ul className="divide-y divide-line">
            {variety.slice(0, 12).map((l) => (
              <li key={l.id}>
                <Link to={`/solos?tab=library&lick=${encodeURIComponent(l.id)}&root=${encodeURIComponent(scaleRoot)}&scale=${opt.scale}`} className="flex items-baseline gap-3 py-2 hover:text-amber">
                  <span className="w-14 font-mono text-xs text-muted">#{l.n}</span>
                  <span className="text-sm">{l.template.name}</span>
                  <span className="ml-auto text-xs text-muted">
                    box {l.box} · frets {l.frets[0]}–{l.frets[1]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-4">
          <span className="label">Tips for this backing</span>
          <ul className="ml-4 list-disc space-y-2 text-sm text-cream/90 marker:text-amber">
            {backing.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
