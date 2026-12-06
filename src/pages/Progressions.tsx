import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Link2, Minus, Pause, Play, Plus, Sparkles, Trash2, X } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import ChordDiagram from '../components/ChordDiagram'
import { firstVoicing } from '../components/chordVoicing'
import { useProgressionPlayer } from '../components/useProgressionPlayer'
import { useMetronome } from '../components/MetronomeControls'
import { metronome } from '../audio/metronome'
import { strum } from '../audio/engine'
import { ROLE_INFO, chordsInKey, optionNotes, voicing, type ScaleRole } from '../theory/jam'
import { fmt, ROOTS } from '../theory/notes'
import { decodeChords, encodeChords, palette, PRESETS, presetById, romanString, toBacking, validKey, type KeyMode, type ProgChord } from '../theory/progressions'
import { scaleById } from '../theory/scales'

const MAX_CHORDS = 16
const BEATS = [1, 2, 3, 4, 6, 8, 12, 16]

const ROLE_STYLE: Record<ScaleRole, string> = {
  safe: 'border-sage/50 text-sage',
  main: 'border-amber/60 text-amber',
  colour: 'border-rose/50 text-rose',
}

export default function Progressions() {
  const [params, setParams] = useSearchParams()
  const metro = useMetronome()
  const [copied, setCopied] = useState(false)
  const mode: KeyMode = params.get('mode') === 'minor' ? 'minor' : 'major'
  const key = validKey(params.get('key'), 'G')
  const sevenths = params.get('sev') === '1'
  const fromUrl = decodeChords(params.get('c')).slice(0, MAX_CHORDS)
  const prog: ProgChord[] = params.has('c') ? fromUrl : PRESETS[0].chords

  const set = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) p.delete(k)
      else p.set(k, v)
    }
    setParams(p, { replace: true })
  }
  const setChords = (chords: ProgChord[]) => set({ c: encodeChords(chords) })

  const backing = toBacking({ key, mode, chords: prog })
  const chords = chordsInKey(backing, key)
  const player = useProgressionPlayer(chords)
  const options = palette(mode, sevenths)
  const optionChords = chordsInKey(toBacking({ key, mode, chords: options.map((o) => ({ ...o, beats: 4 })) }), key)
  const bars = prog.reduce((n, c) => n + c.beats, 0) / 4

  const move = (i: number, by: number) => {
    const next = [...prog]
    const [c] = next.splice(i, 1)
    next.splice(i + by, 0, c)
    setChords(next)
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard not available: the address bar still has the link */
    }
  }

  const jamLink = `/solos?tab=jam&backing=custom&key=${encodeURIComponent(key)}&mode=${mode}&c=${encodeChords(prog)}`

  return (
    <div>
      <PageHeader
        title="Chord progression builder"
        subtitle="Build a progression from the chords of any key, hear it as a looping backing track, and see which scales to solo with. Progressions are saved in the page address, so you can bookmark or share them."
      />

      <section className="card mb-5 space-y-4 p-5">
        <div>
          <span className="label">Key</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {ROOTS.map((r) => (
              <button key={r} className={`chip min-w-10 ${r === key ? 'chip-on' : ''}`} onClick={() => set({ key: r })} aria-pressed={r === key}>
                {fmt(r)}
              </button>
            ))}
            <span className="mx-2 h-6 w-px bg-line" aria-hidden="true" />
            {(['major', 'minor'] as const).map((m) => (
              <button key={m} className={`chip ${m === mode ? 'chip-on' : ''}`} onClick={() => set({ mode: m, c: null })} aria-pressed={m === mode} title="Switching mode starts a new progression">
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="label !mb-0">Start from a common progression</span>
            <select
              className="select"
              value=""
              onChange={(e) => {
                const p = presetById(e.target.value)
                if (p) set({ mode: p.mode, c: encodeChords(p.chords) })
              }}
            >
              <option value="" disabled>
                Choose…
              </option>
              {PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.mode})
                </option>
              ))}
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-2 pb-2 text-sm">
            <input type="checkbox" checked={sevenths} onChange={(e) => set({ sev: e.target.checked ? '1' : null })} />
            Offer 7th chords
          </label>
        </div>
      </section>

      <section className="card mb-5 p-5" aria-labelledby="prog-title">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h2 id="prog-title" className="font-display text-2xl">
            {chords.length ? chords.map((c) => c.name).join(' – ') : 'Empty progression'}
          </h2>
          {chords.length > 0 && <span className="font-mono text-sm text-muted">{romanString({ chords: prog })}</span>}
          <span className="text-sm text-muted">
            · {bars} {bars === 1 ? 'bar' : 'bars'}
            {!Number.isInteger(bars) && ' (not a whole number of 4/4 bars)'}
          </span>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button className="btn-primary" onClick={player.toggle} disabled={!chords.length}>
            {player.playing ? <Pause size={16} /> : <Play size={16} />} {player.playing ? 'Stop' : 'Play loop'}
          </button>
          <div className="flex items-center gap-1 rounded-lg border border-line px-1">
            <button className="p-1.5 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm - 5 })} aria-label="Slower">
              <Minus size={14} />
            </button>
            <span className="w-16 text-center font-mono text-sm">{metro.bpm} BPM</span>
            <button className="p-1.5 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm + 5 })} aria-label="Faster">
              <Plus size={14} />
            </button>
          </div>
          <button className="btn-ghost" onClick={share}>
            {copied ? <Check size={16} /> : <Link2 size={16} />} {copied ? 'Link copied' : 'Copy link'}
          </button>
          <Link className="btn-ghost" to={jamLink}>
            <Sparkles size={16} /> Jam over it
          </Link>
          {chords.length > 0 && (
            <button className="btn-ghost ml-auto" onClick={() => setChords([])}>
              <Trash2 size={16} /> Clear
            </button>
          )}
        </div>

        {chords.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-6 text-center text-muted">Add chords from the list below, or start from a common progression.</p>
        ) : (
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {chords.map((c, i) => {
              const v = firstVoicing(c.root, prog[i].type)
              const on = player.chordIndex === i
              return (
                <li key={i} className={`rounded-xl border p-3 transition ${on ? 'border-amber bg-amber/10' : 'border-line bg-panel-2'}`} aria-current={on ? 'step' : undefined}>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl">{c.name}</span>
                    <span className="font-mono text-xs text-muted">{c.roman}</span>
                    <button className="ml-auto text-muted hover:text-coral" onClick={() => setChords(prog.filter((_, k) => k !== i))} aria-label={`Remove ${c.name}`}>
                      <X size={16} />
                    </button>
                  </div>
                  <button className="mx-auto block" onClick={() => strum([voicing(c).bass, ...voicing(c).chord])} aria-label={`Hear ${c.name}`}>
                    {v ? <ChordDiagram v={v} size={120} /> : <div className="grid h-32 place-items-center text-sm text-muted">{c.tones.map((t) => fmt(t.note)).join(' ')}</div>}
                  </button>
                  <div className="mt-1 flex items-center gap-1">
                    <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={i === 0} onClick={() => move(i, -1)} aria-label={`Move ${c.name} earlier`}>
                      <ArrowLeft size={14} />
                    </button>
                    <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={i === chords.length - 1} onClick={() => move(i, 1)} aria-label={`Move ${c.name} later`}>
                      <ArrowRight size={14} />
                    </button>
                    <label className="ml-auto flex items-center gap-1 text-xs text-muted">
                      Beats
                      <select className="select !py-0.5 text-xs" value={prog[i].beats} onChange={(e) => setChords(prog.map((x, k) => (k === i ? { ...x, beats: Number(e.target.value) } : x)))}>
                        {BEATS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </section>

      <section className="card mb-5 p-5">
        <span className="label">Add a chord {prog.length >= MAX_CHORDS && `(up to ${MAX_CHORDS})`}</span>
        {(['In the key', 'From outside the key'] as const).map((group) => (
          <div key={group} className="mb-3">
            <div className="mb-1.5 text-sm text-muted">{group}</div>
            <div className="flex flex-wrap gap-2">
              {options.map((o, i) =>
                o.diatonic === (group === 'In the key') ? (
                  <button
                    key={`${o.degree}-${o.type}`}
                    className="rounded-xl border border-line bg-panel-2 px-3 py-2 text-left transition hover:border-amber/50 disabled:opacity-40"
                    disabled={prog.length >= MAX_CHORDS}
                    title={o.why}
                    onClick={() => {
                      strum([voicing(optionChords[i]).bass, ...voicing(optionChords[i]).chord])
                      setChords([...prog, { degree: o.degree, type: o.type, beats: 4 }])
                    }}
                  >
                    <span className="font-display text-lg">{optionChords[i].name}</span> <span className="font-mono text-xs text-muted">{o.roman}</span>
                    {o.why && <span className="block max-w-56 text-[11px] leading-snug text-muted">{o.why}</span>}
                  </button>
                ) : null,
              )}
            </div>
          </div>
        ))}
      </section>

      {chords.length > 0 && (
        <section className="card p-5">
          <span className="label">What to play over it</span>
          <div className="grid gap-3 md:grid-cols-3">
            {backing.options.map((o) => {
              const { root } = optionNotes(o, key)
              return (
                <Link key={o.scale} to={`/scales?root=${encodeURIComponent(root)}&scale=${o.scale}`} className={`rounded-xl border bg-panel-2 p-3 transition hover:brightness-110 ${ROLE_STYLE[o.role]}`}>
                  <div className="text-xs uppercase tracking-widest">{ROLE_INFO[o.role].label}</div>
                  <div className="font-display text-xl text-cream">
                    {fmt(root)} {scaleById(o.scale).name}
                  </div>
                  <p className="mt-1 text-sm text-muted">{o.why}</p>
                </Link>
              )
            })}
          </div>
          <div className="mt-4 text-sm text-muted">
            Chord by chord:{' '}
            {chords.map((c, i) => (
              <span key={i} className="mr-3 inline-block">
                <span className="text-cream">{c.name}</span> → {fmt(c.scale.root)} {scaleById(c.scale.id).name}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
