import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import PhrasePlayer from './PhrasePlayer'
import { KINDS, STYLES, SOLO_SCALES, lickLibrary, scaleNoteNames, searchLicks, type Lick, type LickKind, type LickStyle } from '../../theory/licks'
import { LEVELS, type Level } from '../../theory/exercises'
import { jamLink } from '../../course/soloGuide'
import { fmt, fmtDegree, pcOf, ROOTS, spell } from '../../theory/notes'
import { scaleById } from '../../theory/scales'

const PAGE = 30

/** The backing track that suits a lick best, from the scales it fits and the chord it is written for. */
function backingFor(l: Lick): string {
  const s = new Set(l.scales)
  const styles = l.template.styles
  const suffix = l.chords[0].slice(fmt(l.root).length)
  if (s.has('phrygian') && !s.has('aeolian')) return 'phrygian-metal'
  if (s.has('phrygian-dom') && !s.has('mixolydian')) return 'phrygian-metal'
  if (s.has('lydian') && !s.has('ionian')) return 'lydian-vamp'
  if (s.has('dorian') && !s.has('aeolian') && !s.has('mixolydian')) return 'dorian-vamp'
  if (s.has('harmonic-minor') && !s.has('aeolian') && !s.has('dorian')) return 'minor-v7'
  if (suffix === '7' || suffix === '9') return styles.includes('blues') || styles.includes('jazz') ? 'blues-12' : styles.includes('funk') ? 'funk-vamp' : 'mixo-vamp'
  if (suffix.startsWith('m') && !suffix.startsWith('maj')) return styles.includes('blues') ? 'minor-blues' : 'minor-rock'
  if (suffix === '5') return styles.includes('metal') ? 'phrygian-metal' : 'minor-rock'
  return styles.includes('country') || styles.includes('rock') ? 'rock-major' : 'pop-major'
}

/** "b3" → "♭3 C", "4+b7" → "4 D + ♭7 G", "4→5" → "4 D → 5 E". */
function degreeText(root: string, label: string) {
  return label
    .split(/([+→])/)
    .map((part) => (part === '+' || part === '→' ? ` ${part} ` : `${fmtDegree(part)} ${fmt(spell(root, part))}`))
    .join('')
}

function Chip({ children, to }: { children: React.ReactNode; to?: string }) {
  const cls = 'rounded-full border border-line bg-panel-2 px-2.5 py-0.5 text-xs'
  return to ? (
    <Link to={to} className={`${cls} hover:border-amber/60 hover:text-amber`}>
      {children}
    </Link>
  ) : (
    <span className={cls}>{children}</span>
  )
}

function LickDetail({ l, select }: { l: Lick; select: (id: string) => void }) {
  const lib = lickLibrary()
  const names = scaleNoteNames(l.scales[0] ?? 'chromatic', l.root)
  const others = lib.filter((x) => x.template.id === l.template.id && x.root === l.root)
  const keys = ROOTS.map((r) => lib.find((x) => x.template.id === l.template.id && x.root === r && x.box === l.box) ?? lib.find((x) => x.template.id === l.template.id && x.root === r)).filter((x): x is Lick => !!x)
  const degrees = l.degrees.filter((d): d is string => d !== null && d !== 'x')
  const level = LEVELS.find((x) => x.id === l.template.level)!

  return (
    <article className="card p-4 sm:p-5">
      <div className="mb-1 flex flex-wrap items-baseline gap-x-3">
        <span className="font-mono text-sm text-muted">#{l.n}</span>
        <h2 className="font-display text-2xl tracking-tight">{l.template.name}</h2>
        <span className="text-lg text-amber">in {fmt(l.root)}</span>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <Chip>{KINDS.find((k) => k.id === l.template.kind)!.one}</Chip>
        <Chip>
          Box {l.box} · frets {l.frets[0]}–{l.frets[1]}
        </Chip>
        <Chip>{level.label}</Chip>
        {l.template.styles.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
        {l.techniques.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>

      <PhrasePlayer slots={l.slots} perBeat={l.template.perBeat} fretboard names={names} rootPc={pcOf(l.root)} />

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <span className="label">Why it works</span>
          <p className="text-sm leading-relaxed text-cream/90">{l.template.about}</p>
        </div>
        <div>
          <span className="label">How to play it</span>
          <p className="text-sm leading-relaxed text-cream/90">{l.template.how}</p>
        </div>
      </div>

      <div className="mt-4">
        <span className="label">The notes, as scale degrees of {fmt(l.root)}</span>
        <div className="flex flex-wrap gap-1 font-mono text-xs">
          {degrees.map((d, i) => (
            <span key={i} className="rounded bg-panel-2 px-1.5 py-0.5">
              {degreeText(l.root, d)}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <span className="label">Fits these scales</span>
          <div className="flex flex-wrap gap-1.5">
            {l.scales.length ? (
              l.scales.map((id) => (
                <Chip key={id} to={`/scales?scale=${id}&root=${encodeURIComponent(l.root)}`}>
                  {fmt(l.root)} {scaleById(id).name}
                </Chip>
              ))
            ) : (
              <span className="text-sm text-muted">Chromatic: use it as a passing idea.</span>
            )}
          </div>
        </div>
        <div>
          <span className="label">Play it over</span>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {l.chords.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
          <Link to={jamLink(backingFor(l), l.root)} className="btn-ghost text-xs">
            Try it over a backing track in {fmt(l.root)} <ChevronRight size={13} />
          </Link>
        </div>
      </div>

      {others.length > 1 && (
        <div className="mt-4">
          <span className="label">The same lick in other positions</span>
          <div className="flex flex-wrap gap-1.5">
            {others.map((x) => (
              <button key={x.id} className={`chip ${x.id === l.id ? 'chip-on' : ''}`} onClick={() => select(x.id)}>
                Box {x.box} · frets {x.frets[0]}–{x.frets[1]}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="mt-3">
        <span className="label">In other keys</span>
        <div className="flex flex-wrap gap-1.5">
          {keys.map((x) => (
            <button key={x.id} className={`chip min-w-9 ${x.root === l.root ? 'chip-on' : ''}`} onClick={() => select(x.id)}>
              {fmt(x.root)}
            </button>
          ))}
        </div>
      </div>
    </article>
  )
}

/** Searchable library of every lick and riff, in every key and position. */
export default function LibraryView() {
  const [params, setParams] = useSearchParams()
  const lib = useMemo(() => lickLibrary(), [])
  const q = params.get('q') ?? ''
  const [text, setText] = useState(q)
  const kind = KINDS.some((k) => k.id === params.get('kind')) ? (params.get('kind') as LickKind) : undefined
  const style = STYLES.includes(params.get('style') as LickStyle) ? (params.get('style') as LickStyle) : undefined
  const level = LEVELS.some((l) => l.id === params.get('level')) ? (params.get('level') as Level) : undefined
  const root = ROOTS.find((r) => params.get('root') && pcOf(r) === pcOf(params.get('root')!)) ?? undefined
  const scale = SOLO_SCALES.includes(params.get('scale') ?? '') ? params.get('scale')! : undefined
  const results = useMemo(() => searchLicks({ q, kind, style, level, root, scale }, lib), [q, kind, style, level, root, scale, lib])
  const pages = Math.max(1, Math.ceil(results.length / PAGE))
  const page = Math.min(pages, Math.max(1, Number(params.get('page')) || 1))
  const selected = (params.get('lick') && lib.find((l) => l.id === params.get('lick'))) || results[0]

  const set = (patch: Record<string, string | null>, resetPage = true) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null || v === '') p.delete(k)
      else p.set(k, v)
    }
    if (resetPage) p.delete('page')
    setParams(p, { replace: true })
  }
  const select = (id: string) => {
    set({ lick: id }, false)
    document.getElementById('lick-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const filtered = q || kind || style || level || root || scale

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <form
          className="mb-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            set({ q: text.trim(), lick: null })
          }}
        >
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                set({ q: e.target.value.trim(), lick: null })
              }}
              placeholder="Search: “G major pentatonic”, “A blues bend”, “dorian funk”, “double stop”, “#1234”…"
              className="select pl-9"
              aria-label="Search licks"
            />
          </div>
        </form>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <label>
            <span className="label">Type</span>
            <select className="select" value={kind ?? ''} onChange={(e) => set({ kind: e.target.value, lick: null })}>
              <option value="">Everything</option>
              {KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Style</span>
            <select className="select" value={style ?? ''} onChange={(e) => set({ style: e.target.value, lick: null })}>
              <option value="">Any style</option>
              {STYLES.map((s) => (
                <option key={s} value={s}>
                  {s[0].toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Level</span>
            <select className="select" value={level ?? ''} onChange={(e) => set({ level: e.target.value, lick: null })}>
              <option value="">Any level</option>
              {LEVELS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Key</span>
            <select className="select" value={root ?? ''} onChange={(e) => set({ root: e.target.value, lick: null })}>
              <option value="">Any key</option>
              {ROOTS.map((r) => (
                <option key={r} value={r}>
                  {fmt(r)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="label">Fits scale</span>
            <select className="select" value={scale ?? ''} onChange={(e) => set({ scale: e.target.value, lick: null })}>
              <option value="">Any scale</option>
              {SOLO_SCALES.map((id) => (
                <option key={id} value={id}>
                  {scaleById(id).name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
          <span>
            <span className="font-semibold text-cream">{results.length.toLocaleString()}</span> of {lib.length.toLocaleString()} licks and riffs
          </span>
          {filtered && (
            <button
              className="chip flex items-center gap-1"
              onClick={() => {
                setText('')
                setParams(new URLSearchParams({ tab: 'library' }), { replace: true })
              }}
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <section className="card h-fit p-2">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-muted">Nothing matches. Try fewer words, or clear the filters.</p>
          ) : (
            <ul>
              {results.slice((page - 1) * PAGE, page * PAGE).map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => select(l.id)}
                    className={`flex w-full items-baseline gap-2 rounded-lg px-2 py-1.5 text-left transition ${selected?.id === l.id ? 'bg-amber/10 text-amber' : 'hover:bg-panel-2'}`}
                  >
                    <span className="w-12 shrink-0 font-mono text-[11px] text-muted">#{l.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{l.template.name}</span>
                      <span className="block truncate text-[11px] text-muted">
                        {fmt(l.root)} · box {l.box} · frets {l.frets[0]}–{l.frets[1]} · {l.template.styles.join(', ')}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pages > 1 && (
            <div className="mt-1 flex items-center justify-between border-t border-line px-2 pt-2 text-xs text-muted">
              <button className="chip" disabled={page <= 1} onClick={() => set({ page: String(page - 1) }, false)} aria-label="Previous page">
                <ChevronLeft size={12} />
              </button>
              <span>
                Page {page} of {pages}
              </span>
              <button className="chip" disabled={page >= pages} onClick={() => set({ page: String(page + 1) }, false)} aria-label="Next page">
                <ChevronRight size={12} />
              </button>
            </div>
          )}
        </section>
        <div id="lick-detail" className="min-w-0 scroll-mt-20">
          {selected ? <LickDetail l={selected} select={select} /> : null}
        </div>
      </div>
    </div>
  )
}
