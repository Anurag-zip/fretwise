import { Link, useSearchParams } from 'react-router-dom'
import { Music, Play } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { strum } from '../audio/engine'
import { CIRCLE_MAJOR, circleIndex, ENHARMONIC_KEY, keySignature, relatedKeys, relativeMajor, relativeMinor } from '../theory/circle'
import { chordsInKey, voicing } from '../theory/jam'
import { fmt, mod, scaleLabels, spell } from '../theory/notes'
import { encodeChords, palette, PRESETS, romanString, toBacking, validKey, type KeyMode } from '../theory/progressions'
import { scaleById } from '../theory/scales'

const SIZE = 420
const C = SIZE / 2
const R = { outer: 200, mid: 142, inner: 96, core: 58 }

/** SVG path of a ring segment between two radii and two angles (degrees, 0 = top, clockwise). */
function sector(r0: number, r1: number, a0: number, a1: number) {
  const pt = (r: number, a: number) => {
    const t = ((a - 90) * Math.PI) / 180
    return `${(C + r * Math.cos(t)).toFixed(2)} ${(C + r * Math.sin(t)).toFixed(2)}`
  }
  return `M ${pt(r1, a0)} A ${r1} ${r1} 0 0 1 ${pt(r1, a1)} L ${pt(r0, a1)} A ${r0} ${r0} 0 0 0 ${pt(r0, a0)} Z`
}

const at = (r: number, a: number) => {
  const t = ((a - 90) * Math.PI) / 180
  return { x: C + r * Math.cos(t), y: C + r * Math.sin(t) }
}

const sigText = (count: number) => (count === 0 ? '—' : `${Math.abs(count)}${count > 0 ? '♯' : '♭'}`)

/** Name of a key with its enharmonic twin at the bottom of the circle, e.g. "F♯ / G♭". */
const keyName = (major: string) => (ENHARMONIC_KEY[major] ? `${fmt(major)} / ${fmt(ENHARMONIC_KEY[major])}` : fmt(major))
/** The relative minors of a wedge: one key, or two enharmonic spellings. */
const minorKeys = (major: string) => [relativeMinor(major), ...(ENHARMONIC_KEY[major] ? [relativeMinor(ENHARMONIC_KEY[major])] : [])]
const minorName = (major: string) => minorKeys(major).map((m) => `${fmt(m)}m`).join(' / ')

export default function Circle() {
  const [params, setParams] = useSearchParams()
  const mode: KeyMode = params.get('mode') === 'minor' ? 'minor' : 'major'
  const key = validKey(params.get('key'), mode === 'minor' ? 'A' : 'C')
  const major = mode === 'major' ? key : relativeMajor(key)
  const pos = circleIndex(major)
  const select = (k: string, m: KeyMode) => setParams({ key: k, mode: m }, { replace: true })

  const sig = keySignature(major)
  const scale = scaleById(mode === 'major' ? 'ionian' : 'aeolian')
  const notes = scaleLabels(scale.intervals).map((l) => spell(key, l))
  const diatonic = palette(mode, false).filter((c) => c.diatonic)
  const sevenths = palette(mode, true).filter((c) => c.diatonic)
  const triads = chordsInKey(toBacking({ key, mode, chords: diatonic.map((c) => ({ ...c, beats: 4 })) }), key)
  const sevenChords = chordsInKey(toBacking({ key, mode, chords: sevenths.map((c) => ({ ...c, beats: 4 })) }), key)
  const related = relatedKeys(major)
  const presets = PRESETS.filter((p) => p.mode === mode)
  const inKey = (i: number) => [mod(pos - 1, 12), pos, mod(pos + 1, 12)].includes(i)

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = CIRCLE_MAJOR[mod(pos + (e.key === 'ArrowRight' ? 1 : -1), 12)]
    select(mode === 'major' ? next : relativeMinor(next), mode)
  }

  return (
    <div>
      <PageHeader
        title="Circle of fifths"
        subtitle="Every key, its key signature and its chords on one wheel. Each step clockwise is a 5th higher and adds a sharp; anticlockwise is a 4th higher and adds a flat. Choose a key to see its chords and hear them."
      />
      <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
        <section className="card flex flex-col items-center p-4">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} className="h-auto max-w-full" role="group" aria-label="Circle of fifths: choose a key. Left and right arrow keys move around the circle." onKeyDown={onKey}>
            {CIRCLE_MAJOR.map((k, i) => {
              const a0 = i * 30 - 15
              const a1 = i * 30 + 15
              const s = keySignature(k).count
              const isMajor = mode === 'major' && i === pos
              const isMinor = mode === 'minor' && i === pos
              const near = inKey(i)
              const fill = (on: boolean) => (on ? '#f2a541' : near ? '#2b2621' : '#1f1b18')
              const text = (on: boolean) => (on ? '#1b1815' : near ? '#efe6d6' : '#a39887')
              const mp = at((R.outer + R.mid) / 2, i * 30)
              const np = at((R.mid + R.inner) / 2, i * 30)
              const sp = at((R.inner + R.core) / 2, i * 30)
              return (
                <g key={k}>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isMajor}
                    aria-label={`${keyName(k).replace(' / ', ' or ')} major, ${s === 0 ? 'no sharps or flats' : `${Math.abs(s)} ${s > 0 ? 'sharp' : 'flat'}${Math.abs(s) > 1 ? 's' : ''}`}`}
                    className="cursor-pointer outline-none [&:focus-visible>path]:stroke-sky"
                    onClick={() => select(k, 'major')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select(k, 'major'))}
                  >
                    <path d={sector(R.mid, R.outer, a0, a1)} fill={fill(isMajor)} stroke={near ? '#f2a541' : '#3a332c'} strokeWidth={near ? 1.5 : 1} />
                    <text x={mp.x} y={mp.y} textAnchor="middle" dominantBaseline="central" fontSize={ENHARMONIC_KEY[k] ? 15 : 20} fontFamily="Fraunces, serif" fill={text(isMajor)}>
                      {keyName(k).replace(' / ', '/')}
                    </text>
                  </g>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={isMinor}
                    aria-label={`${minorKeys(k).map((m) => `${fmt(m)} minor`).join(' or ')}`}
                    className="cursor-pointer outline-none [&:focus-visible>path]:stroke-sky"
                    onClick={() => select(relativeMinor(k), 'minor')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select(relativeMinor(k), 'minor'))}
                  >
                    <path d={sector(R.inner, R.mid, a0, a1)} fill={fill(isMinor)} stroke={near ? '#f2a541' : '#3a332c'} strokeWidth={near ? 1.5 : 1} />
                    <text x={np.x} y={np.y} textAnchor="middle" dominantBaseline="central" fontSize={ENHARMONIC_KEY[k] ? 11 : 14} fill={text(isMinor)}>
                      {minorName(k).replace(' / ', '/')}
                    </text>
                  </g>
                  <text x={sp.x} y={sp.y} textAnchor="middle" dominantBaseline="central" fontSize={11} fontFamily="JetBrains Mono, monospace" fill={near ? '#f2a541' : '#6f6558'} aria-hidden="true">
                    {sigText(s)}
                  </text>
                </g>
              )
            })}
            <circle cx={C} cy={C} r={R.core} fill="#161311" stroke="#3a332c" />
            <text x={C} y={C - 8} textAnchor="middle" fontSize={22} fontFamily="Fraunces, serif" fill="#f2a541">
              {fmt(key)}
              {mode === 'minor' ? 'm' : ''}
            </text>
            <text x={C} y={C + 14} textAnchor="middle" fontSize={11} fill="#a39887">
              {mode}
            </text>
          </svg>
          <p className="mt-2 max-w-sm text-center text-xs text-muted">
            Outer ring: major keys. Inner ring: their relative minors. Centre ring: the key signature. The highlighted wedges are the six chords of the key.
          </p>
          <div className="mt-3 flex gap-2" role="radiogroup" aria-label="Mode">
            {(['major', 'minor'] as const).map((m) => (
              <button key={m} role="radio" aria-checked={mode === m} className={`chip ${mode === m ? 'chip-on' : ''}`} onClick={() => select(m === 'major' ? major : relativeMinor(major), m)}>
                {m === 'major' ? `${fmt(major)} major` : `${fmt(relativeMinor(major))} minor`}
              </button>
            ))}
          </div>
        </section>

        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="font-display text-3xl">
              {fmt(key)} {mode}
            </h2>
            <p className="mt-1 text-muted">
              {sig.count === 0 ? 'No sharps or flats.' : `${Math.abs(sig.count)} ${sig.count > 0 ? 'sharp' : 'flat'}${Math.abs(sig.count) > 1 ? 's' : ''}: `}
              {sig.accidentals.map((a) => (
                <span key={a} className="mr-1.5 font-mono text-cream">
                  {fmt(a)}
                </span>
              ))}
              <span className="block">{mode === 'major' ? `Relative minor: ${fmt(relativeMinor(key))} minor` : `Relative major: ${fmt(major)} major`}</span>
            </p>
            <div className="mt-4">
              <span className="label">Scale</span>
              <div className="flex flex-wrap gap-1.5">
                {notes.map((n, i) => (
                  <span key={n} className="chip font-mono">
                    <span className="mr-1 text-muted">{i + 1}</span>
                    {fmt(n)}
                  </span>
                ))}
                <Link className="chip ml-auto text-amber" to={`/scales?root=${encodeURIComponent(key)}&scale=${mode === 'major' ? 'ionian' : 'aeolian'}`}>
                  <Music size={12} className="mr-1 inline" /> See it on the fretboard
                </Link>
              </div>
            </div>
          </section>

          <section className="card p-5">
            <span className="label">Chords in the key: tap to hear</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">
              {triads.map((c, i) => (
                <button key={c.degree} className="rounded-xl border border-line bg-panel-2 p-3 text-left transition hover:border-amber/50" onClick={() => strum([voicing(c).bass, ...voicing(c).chord])}>
                  <div className="font-mono text-xs text-muted">{c.roman}</div>
                  <div className="font-display text-2xl">{c.name}</div>
                  <div className="text-xs text-muted">{sevenChords[i].name}</div>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">
              The I, IV and V chords ({triads[0].name}, {triads[3].name}, {triads[4].name}) sit next to each other on the circle, with their relative minors just inside. Neighbouring keys share all but one note:{' '}
              {fmt(related.subdominant)} major and {fmt(related.dominant)} major are the easiest keys to move to.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[related.subdominant, related.dominant].map((k) => (
                <button key={k} className="chip" onClick={() => select(mode === 'major' ? k : relativeMinor(k), mode)}>
                  Go to {mode === 'major' ? `${fmt(k)} major` : `${fmt(relativeMinor(k))} minor`}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <span className="label">Common progressions in {fmt(key)} {mode}</span>
            <ul className="divide-y divide-line">
              {presets.map((p) => {
                const names = chordsInKey(toBacking({ key, mode, chords: p.chords }), key).map((c) => c.name)
                return (
                  <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
                    <span className="w-56 text-sm font-semibold">{p.name.split(':')[0]}</span>
                    <span className="font-mono text-sm text-muted">{romanString(p)}</span>
                    <span className="text-sm">{names.join(' – ')}</span>
                    <Link className="chip ml-auto flex items-center gap-1 text-amber" to={`/progressions?key=${encodeURIComponent(key)}&mode=${mode}&c=${encodeChords(p.chords)}`}>
                      <Play size={12} /> Open in the builder
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="card p-5 text-sm leading-relaxed">
            <h3 className="mb-2 font-display text-xl">Using the circle</h3>
            <ul className="list-disc space-y-1 pl-5 marker:text-amber">
              <li>To find a key signature, count steps from C: clockwise adds sharps (F♯, C♯, G♯…), anticlockwise adds flats (B♭, E♭, A♭…).</li>
              <li>The three majors in a row and the three minors inside them are the six main chords of the middle key.</li>
              <li>Chords that move anticlockwise (G → C → F) sound like resolving: that is the V → I cadence. Many progressions walk around the circle.</li>
              <li>Changing key to a neighbour changes only one note, so it sounds smooth; jumping across the circle sounds dramatic.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
