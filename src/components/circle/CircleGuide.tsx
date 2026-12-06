import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Eye, Volume2, XCircle } from 'lucide-react'
import { audio, playNote, strumAt } from '../../audio/engine'
import { voicing } from '../../theory/jam'
import { fmt, mod, pcOf, spell } from '../../theory/notes'
import type { KeyMode } from '../../theory/progressions'
import {
  ALL_MAJOR_KEYS,
  chordAt,
  circleQuestion,
  CIRCLE_MAJOR,
  circleStep,
  diatonicChords,
  dominantOf,
  ENHARMONIC_KEY,
  FLAT_ORDER,
  keySignature,
  MODES,
  noteChanges,
  notesChanged,
  parentMajor,
  pivotChords,
  relativeMajor,
  relativeMinor,
  SHARP_ORDER,
  stepsApart,
  type CircleQuestion,
} from '../../theory/circle'

// "Learn the circle of fifths": a long-form guide under the wheel. Every example that names
// notes or chords is computed by the theory engine, so it is spelled correctly in every key.

interface Props {
  /** The key chosen on the wheel. */
  keyRoot: string
  mode: KeyMode
  /** Its major key (the key itself, or the relative major of a minor key). */
  major: string
  select: (key: string, mode: KeyMode) => void
}

const CHAPTERS = [
  ['what', 'What the circle of fifths is'],
  ['read', 'How to read the wheel'],
  ['steps', 'Using it, step by step'],
  ['signatures', 'Key signatures'],
  ['why', 'Why each step adds one sharp or flat'],
  ['minors', 'Relative and parallel minors'],
  ['chords', 'The chords of a key'],
  ['song-key', 'Finding the key of a song'],
  ['movement', 'Chord movement and cadences'],
  ['secondary', 'Secondary dominants and substitutions'],
  ['modulation', 'Changing key'],
  ['transpose', 'Transposing and the capo'],
  ['modes', 'Modes on the circle'],
  ['enharmonic', 'The bottom of the circle'],
  ['guitar', 'The circle on the guitar'],
  ['practice', 'A practice plan'],
  ['quiz', 'Test yourself'],
] as const

/** Formats ASCII note names inside a sentence (F# → F♯, Bb → B♭). */
const fmtText = (s: string) => s.replace(/\b([A-G])(#{1,2}|b{1,2})(?![a-z])/g, (_, l: string, acc: string) => fmt(l + acc))

/** Chord-type suffix of each triad in a major key, I to vii°. */
const MAJOR_TRIADS = ['major', 'minor', 'minor', 'major', 'major', 'minor', 'dim']

const sigWords = (count: number) => (count === 0 ? 'no sharps or flats' : `${Math.abs(count)} ${count > 0 ? 'sharp' : 'flat'}${Math.abs(count) > 1 ? 's' : ''}`)
const sigShort = (count: number) => (count === 0 ? '0' : `${Math.abs(count)}${count > 0 ? '♯' : '♭'}`)
/** A table row (a function call, so the cells need no React keys). */
const row = (...cells: ReactNode[]) => cells

const list = (notes: string[]) => notes.map(fmt).join(' ')

// ── Audio ──────────────────────────────────────────────────────

/** Strums chords one after another (root + chord-type suffix). */
function playChords(chords: [string, string][], gap = 0.85) {
  const t0 = audio().ctx.currentTime + 0.05
  chords.forEach(([root, suffix], i) => {
    const v = voicing(chordAt(root, suffix))
    strumAt([v.bass, ...v.chord], t0 + i * gap)
  })
}

/** Root + fifth + octave power chords, one after another. */
function playPowerChords(roots: string[], gap = 0.7) {
  const t0 = audio().ctx.currentTime + 0.05
  roots.forEach((r, i) => {
    const root = 40 + mod(pcOf(r) - 4, 12)
    strumAt([root, root + 7, root + 12], t0 + i * gap)
  })
}

/** Plays single notes, each in the octave from C3, one after another. */
function playRoots(notes: string[], gap = 0.45) {
  const t0 = audio().ctx.currentTime + 0.05
  notes.forEach((n, i) => playNote(48 + pcOf(n), t0 + i * gap))
}

// ── Building blocks ───────────────────────────────────────────

function Chapter({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={`learn-${id}`} className="card scroll-mt-24 space-y-3 p-5 text-sm leading-relaxed sm:p-6">
      <h3 className="font-display text-2xl">
        <span className="mr-2 font-mono text-base text-amber">{String(n).padStart(2, '0')}</span>
        {title}
      </h3>
      {children}
    </section>
  )
}

function Example({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-line border-l-4 border-l-amber bg-panel-2 p-4">
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-amber">{title}</div>
      <div className="space-y-1.5">{children}</div>
    </div>
  )
}

function Tip({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-sage/10 px-3 py-2 text-sage">{children}</p>
}

function Hear({ label = 'Hear it', onPlay }: { label?: string; onPlay: () => void }) {
  return (
    <button className="chip inline-flex items-center gap-1 text-amber" onClick={onPlay}>
      <Volume2 size={12} /> {label}
    </button>
  )
}

/** Chord names in a row, e.g. "Am – Dm – G – C", with a button to hear them. */
function Progression({ chords, label }: { chords: [string, string][]; label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {label && <span className="font-mono text-xs text-muted">{label}</span>}
      <span className="font-semibold">{chords.map(([r, s]) => chordAt(r, s).name).join(' – ')}</span>
      <Hear onPlay={() => playChords(chords)} />
    </div>
  )
}

/** Shows a key on the wheel above. */
function ShowButton({ k, m = 'major', label, onShow }: { k: string; m?: KeyMode; label?: string; onShow: (k: string, m: KeyMode) => void }) {
  return (
    <button className="chip inline-flex items-center gap-1" onClick={() => onShow(k, m)}>
      <Eye size={12} /> {label ?? `Show ${fmt(k)} ${m}`}
    </button>
  )
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[28rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
            {head.map((h) => (
              <th key={h} className="py-1.5 pr-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/50">
              {r.map((c, j) => (
                <td key={j} className="py-1.5 pr-3 align-top">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── The guide ─────────────────────────────────────────────────

export default function CircleGuide({ keyRoot, mode, major, select }: Props) {
  const show = (k: string, m: KeyMode = 'major') => {
    select(k, m)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const K = fmt(major)
  const sig = keySignature(major)
  const iv = circleStep(major, -1)
  const v = circleStep(major, 1)
  const triads = diatonicChords(major, 'major')
  const sevenths = diatonicChords(major, 'major', true)
  const fifthsFromC = Array.from({ length: 12 }, (_, i) => CIRCLE_MAJOR[i])

  return (
    <div className="mt-10">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[.2em] text-amber">Learn</p>
        <h2 className="font-display text-3xl sm:text-4xl">The circle of fifths, explained</h2>
        <p className="mt-1 max-w-3xl text-muted">
          What it is, how to read it, and every piece of theory it holds, with worked examples you can hear and show on the wheel above. Some examples follow the key you have chosen (now {fmt(keyRoot)} {mode}), so pick another key to see them change.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
        <nav aria-label="Chapters" className="lg:sticky lg:top-20 lg:self-start">
          <ol className="flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
            {CHAPTERS.map(([id, title], i) => (
              <li key={id}>
                <a href={`#learn-${id}`} className="chip block lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-2 lg:py-1 lg:text-sm lg:text-muted lg:hover:bg-panel-2 lg:hover:text-cream">
                  <span className="mr-1.5 font-mono text-xs text-amber">{i + 1}</span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 space-y-5">
          {/* 1 ───────────────────────────────────────────── */}
          <Chapter id="what" n={1} title="What the circle of fifths is">
            <p>
              The circle of fifths is a map of all twelve keys. It puts the twelve notes in a ring so that each one is a <strong>perfect fifth</strong> above the one before it. Going round, you meet every note exactly once and come back to where you started:
            </p>
            <p className="font-mono text-base text-cream">
              {fifthsFromC.map((k) => fmt(k)).join(' → ')} → C
            </p>
            <div className="flex flex-wrap gap-2">
              <Hear label="Hear the fifths, one by one" onPlay={() => playRoots([...fifthsFromC, 'C'])} />
            </div>
            <p>
              <strong>What is a fifth?</strong> Count five letter names, including the first one: C D E F <strong>G</strong>. So G is a fifth above C. It is 7 half steps, which is 7 frets on one guitar string. It is also the two notes of a power chord (C5 = C + G).
            </p>
            <p>
              <strong>Why fifths?</strong> After the octave, the fifth is the most stable interval in music: the higher note vibrates exactly 1.5 times as fast as the lower (A at 220 Hz and E at 330 Hz). Keys a fifth apart sound closely related because they share six of their seven notes. Twelve fifths in a row add up to exactly seven octaves (12 × 7 = 84 half steps = 7 × 12), which is why the ring closes.
            </p>
            <p>
              Musicians have used the circle since the late 1600s and early 1700s; it appears in books by Nikolai Diletsky (1679) and Johann David Heinichen (1728). Today it is the quickest way to answer most "which notes and chords go together?" questions.
            </p>
            <Example title="Example: walking clockwise from C">
              <p>Count up five letters from each key to find the next one:</p>
              <ul className="list-disc space-y-0.5 pl-5 font-mono marker:text-amber">
                {fifthsFromC.slice(0, 6).map((k, i) => {
                  const next = CIRCLE_MAJOR[i + 1]
                  const letters = [1, 2, 3, 4, 5].map((d) => fmt(spell(k, String(d))))
                  return (
                    <li key={k}>
                      {fmt(k)} → {letters.join(' ')} → <strong className="text-amber">{fmt(next)}</strong>
                    </li>
                  )
                })}
              </ul>
            </Example>
            <Example title="Example: walking anticlockwise from C">
              <p>
                Anticlockwise means a fifth <em>down</em>, which lands on the same note as a fourth <em>up</em>: C D E <strong>F</strong>, then F G A <strong>B♭</strong>, then B♭ C D <strong>E♭</strong>… That is why the anticlockwise direction is also called the <strong>circle of fourths</strong>.
              </p>
              <Hear label="Hear the fourths" onPlay={() => playRoots(['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'])} />
            </Example>
            <p>What it is for, in short:</p>
            <ul className="list-disc space-y-1 pl-5 marker:text-amber">
              <li>Reading key signatures: how many sharps or flats a key has, and which ones.</li>
              <li>Finding relative minors, and the six main chords of any key.</li>
              <li>Understanding why progressions such as V → I and ii → V → I sound "right".</li>
              <li>Changing key smoothly, transposing songs and choosing a capo position.</li>
              <li>Working out modes, and finding notes on the fretboard faster.</li>
            </ul>
          </Chapter>

          {/* 2 ───────────────────────────────────────────── */}
          <Chapter id="read" n={2} title="How to read the wheel">
            <ul className="list-disc space-y-1 pl-5 marker:text-amber">
              <li>
                <strong>Outer ring:</strong> the twelve major keys. C is at the top.
              </li>
              <li>
                <strong>Middle ring:</strong> the relative minor of each major key (the minor key with the same notes), for example A minor inside C.
              </li>
              <li>
                <strong>Inner ring:</strong> the key signature: how many sharps (♯) or flats (♭).
              </li>
              <li>
                <strong>Clockwise</strong> (C → G → D…): up a fifth, one more sharp (or one fewer flat). The right half of the circle holds the sharp keys.
              </li>
              <li>
                <strong>Anticlockwise</strong> (C → F → B♭…): up a fourth, one more flat. The left half holds the flat keys.
              </li>
              <li>
                <strong>The bottom</strong> is where the two sides meet: F♯ and G♭ are the same sound written two ways (more in chapter 14).
              </li>
              <li>
                <strong>The highlighted slice</strong> (three majors and the three minors inside them) is the chosen key and its two neighbours: together they are the six main chords of the key.
              </li>
            </ul>
            <Example title="Example: find D major">
              <p>Start at C and go two steps clockwise: C → G → D. D major therefore has 2 sharps (F♯ and C♯), its relative minor is B minor (just inside it), and its six main chords are G, D, A and Em, Bm, F♯m.</p>
              <div className="flex flex-wrap gap-2">
                <ShowButton k="D" onShow={show} />
                <ShowButton k="B" m="minor" label="Show B minor" onShow={show} />
              </div>
            </Example>
            <Example title="Example: find E♭ major">
              <p>Go three steps anticlockwise: C → F → B♭ → E♭. Three flats (B♭, E♭, A♭); relative minor C minor; main chords A♭, E♭, B♭ and Fm, Cm, Gm.</p>
              <ShowButton k="Eb" onShow={show} />
            </Example>
            <Tip>Use the left and right arrow keys on the wheel to step round it, and watch the key signature change by one each time.</Tip>
          </Chapter>

          {/* 3 ───────────────────────────────────────────── */}
          <Chapter id="steps" n={3} title="Using it, step by step">
            <p>
              Here is the whole method, worked out for the key on the wheel: <strong>{K} major</strong>
              {mode === 'minor' && (
                <>
                  {' '}
                  (you chose {fmt(keyRoot)} minor, which uses exactly the same notes and chords as its relative major {K}, but treats {fmt(keyRoot)}m as home)
                </>
              )}
              .
            </p>
            <ol className="space-y-3">
              {[
                ['Find the key', <>Find {K} on the outer ring{mode === 'minor' ? <>, or {fmt(keyRoot)}m on the middle ring</> : null}.</>],
                [
                  'Read the key signature',
                  <>
                    {K} is {stepsApart('C', major)} step{stepsApart('C', major) === 1 ? '' : 's'} {sig.count >= 0 ? 'clockwise' : 'anticlockwise'} from C, so it has {sigWords(sig.count)}
                    {sig.accidentals.length ? <>: {list(sig.accidentals)}</> : null}.
                  </>,
                ],
                ['Find the relative minor', <>Look just inside {K}: {fmt(relativeMinor(major))} minor. Same notes, different home note.</>],
                [
                  'Find the three major chords (I, IV, V)',
                  <>
                    I is the key itself ({K}), IV is its left neighbour ({fmt(iv)}) and V its right neighbour ({fmt(v)}).
                  </>,
                ],
                [
                  'Find the three minor chords (ii, iii, vi)',
                  <>
                    They sit inside those three: ii = {fmt(relativeMinor(iv))}m (inside IV), vi = {fmt(relativeMinor(major))}m (inside I), iii = {fmt(relativeMinor(v))}m (inside V).
                  </>,
                ],
                [
                  'Add the diminished chord (vii°)',
                  <>
                    The seventh chord of the key is not in the slice: its root is a half step below the key, and it is diminished: {triads[6].name}.
                  </>,
                ],
                [
                  'Find the pull home (V7 → I)',
                  <>
                    Make the V chord a 7th ({chordAt(v, '7').name}) and move one step anticlockwise to {K}: the strongest "coming home" sound in music.
                  </>,
                ],
                [
                  'Find the easy keys to change to',
                  <>
                    The neighbours {fmt(iv)} major and {fmt(v)} major (and their relative minors) differ from {K} by one note only.
                  </>,
                ],
                ['Transpose', <>To move a song to another key, keep the chords in the same places in the slice and turn the slice to the new key (chapter 12).</>],
              ].map(([title, body], i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber font-mono text-sm font-bold text-ink">{i + 1}</span>
                  <div>
                    <div className="font-semibold">{title}</div>
                    <div className="text-muted">{body}</div>
                  </div>
                </li>
              ))}
            </ol>
            <Example title={`Result: the chords of ${K} major`}>
              <div className="flex flex-wrap gap-1.5">
                {triads.map((c, i) => (
                  <button key={c.degree} className="chip" onClick={() => playChords([[c.root, MAJOR_TRIADS[i]]])}>
                    <span className="mr-1 font-mono text-xs text-muted">{c.roman}</span>
                    {c.name}
                  </button>
                ))}
              </div>
              <Progression label="I – IV – V – I" chords={[[major, 'major'], [iv, 'major'], [v, '7'], [major, 'major']]} />
            </Example>
          </Chapter>

          {/* 4 ───────────────────────────────────────────── */}
          <Chapter id="signatures" n={4} title="Key signatures">
            <p>
              A <strong>key signature</strong> is the set of sharps or flats written at the start of each line of sheet music. It tells you which notes are raised or lowered throughout the piece, so they need not be marked every time. A key always uses either sharps or flats, never both, because each of the seven letter names appears exactly once in the scale.
            </p>
            <p>
              <strong>Order of sharps:</strong> <span className="font-mono">{list(SHARP_ORDER)}</span>. A sentence to remember it: <em>Father Charles Goes Down And Ends Battle</em>. Notice that this order is itself the circle of fifths, clockwise from F.
            </p>
            <p>
              <strong>Order of flats:</strong> <span className="font-mono">{list(FLAT_ORDER)}</span>: the same sentence backwards, <em>Battle Ends And Down Goes Charles' Father</em>, and the circle anticlockwise from B♭.
            </p>
            <p>A key with n sharps has the first n sharps of that list; a key with n flats, the first n flats. Nothing else is possible.</p>
            <Example title="Three shortcuts">
              <ul className="list-disc space-y-1 pl-5 marker:text-amber">
                <li>
                  <strong>From sharps to key:</strong> the key is a half step above the last sharp. F♯ C♯ G♯ → last sharp G♯ → <strong>A major</strong>.
                </li>
                <li>
                  <strong>From flats to key:</strong> the key is the second-to-last flat. B♭ E♭ A♭ D♭ → <strong>A♭ major</strong>. (One flat is the exception to learn: F major.)
                </li>
                <li>
                  <strong>From key to signature:</strong> count the steps from C on the circle. E is 4 steps clockwise → 4 sharps: F♯ C♯ G♯ D♯.
                </li>
              </ul>
            </Example>
            <Example title="Worked questions">
              <p>
                <strong>Q: What is the key signature of B minor?</strong> Its relative major is D (B minor sits inside D on the wheel). D is 2 steps clockwise → <strong>2 sharps, F♯ and C♯</strong>.
              </p>
              <p>
                <strong>Q: Which keys have 4 flats?</strong> Four steps anticlockwise from C: F, B♭, E♭, A♭ → <strong>A♭ major</strong> and its relative <strong>F minor</strong>.
              </p>
              <p>
                <strong>Q: A song has F♯, C♯, G♯ and D♯ and feels sad.</strong> Four sharps is E major; the sad version with the same notes is its relative minor, <strong>C♯ minor</strong>.
              </p>
            </Example>
            <p className="font-semibold">All 15 key signatures</p>
            <Table
              head={['Sharps/flats', 'Major key', 'Relative minor', 'Accidentals', '']}
              rows={ALL_MAJOR_KEYS.map((k) => {
                const s = keySignature(k)
                return row(
                  <span className="font-mono">{sigShort(s.count)}</span>,
                  <strong>{fmt(k)} major</strong>,
                  <>{fmt(relativeMinor(k))} minor</>,
                  <span className="font-mono text-muted">{s.accidentals.length ? list(s.accidentals) : '–'}</span>,
                  <button className="text-xs text-amber hover:underline" onClick={() => show(k)}>
                    Show
                  </button>,
                )
              })}
            />
          </Chapter>

          {/* 5 ───────────────────────────────────────────── */}
          <Chapter id="why" n={5} title="Why each step adds one sharp or flat">
            <p>
              A major scale is built from the step pattern <span className="font-mono">W W H W W W H</span> (W = whole step = 2 frets, H = half step = 1 fret). It splits into two identical halves of four notes (W W H), joined by a whole step:
            </p>
            <p className="font-mono">
              C major = <span className="text-sky">C D E F</span> + <span className="text-amber">G A B C</span>
            </p>
            <p>
              The top half of C major (<span className="text-amber">G A B C</span>) is the bottom half of G major. G major then needs a new top half starting on D: D E <strong>F♯</strong> G, and the F must be raised so that the half step falls in the right place. So moving one step clockwise changes exactly one note: <strong>the 4th of the old key goes up a half step and becomes the 7th of the new key</strong>.
            </p>
            <p>Going anticlockwise does the opposite: the 7th of the old key goes down a half step and becomes the 4th of the new key (C → F: B becomes B♭).</p>
            <Example title="Example: every step clockwise">
              <Table
                head={['From', 'To', 'Note that changes', 'It becomes the new key’s…']}
                rows={CIRCLE_MAJOR.slice(0, 7).map((k, i) => {
                  const to = i < 6 ? CIRCLE_MAJOR[i + 1] : 'C#'
                  const ch = noteChanges(k, to)
                  return row(fmt(k), <strong>{fmt(to)}</strong>, <span className="font-mono">{list(ch.out)} → {list(ch.in)}</span>, '7th (leading note)')
                })}
              />
            </Example>
            <Example title="Example: every step anticlockwise">
              <Table
                head={['From', 'To', 'Note that changes', 'It becomes the new key’s…']}
                rows={['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'].map((k, i, a) => {
                  const to = a[i + 1] ?? 'Cb'
                  const ch = noteChanges(k, to)
                  return row(fmt(k), <strong>{fmt(to)}</strong>, <span className="font-mono">{list(ch.out)} → {list(ch.in)}</span>, '4th')
                })}
              />
            </Example>
            <Tip>This is why the newest sharp is always a half step below the key name (it is the 7th), and the newest flat is always the key's 4th.</Tip>
          </Chapter>

          {/* 6 ───────────────────────────────────────────── */}
          <Chapter id="minors" n={6} title="Relative and parallel minors">
            <p>
              <strong>Relative minor:</strong> every major key shares its notes and key signature with one minor key. Its home note is the 6th note of the major scale, three half steps (three frets) below the major key's name. On the wheel it sits just inside the major key.
            </p>
            <Example title="Examples of relative keys">
              <Table
                head={['Major', 'Relative minor', 'Shared notes']}
                rows={['C', 'G', 'D', 'A', 'E', 'F', 'Bb', 'Eb'].map((k) => row(
                  <strong>{fmt(k)} major</strong>,
                  <button className="text-amber hover:underline" onClick={() => show(relativeMinor(k), 'minor')}>
                    {fmt(relativeMinor(k))} minor
                  </button>,
                  <span className="font-mono text-muted">{list([1, 2, 3, 4, 5, 6, 7].map((d) => spell(k, String(d))))}</span>,
                ))}
              />
              <p>
                Both keys use the same notes, but each has its own home note (tonic). C – Am – F – G feels like C major because it settles on C; Am – F – C – G feels like A minor because it keeps returning to Am.
              </p>
              <Progression label="C major" chords={[['C', 'major'], ['A', 'minor'], ['F', 'major'], ['G', 'major'], ['C', 'major']]} />
              <Progression label="A minor" chords={[['A', 'minor'], ['F', 'major'], ['C', 'major'], ['G', 'major'], ['A', 'minor']]} />
            </Example>
            <Tip>
              Guitar tip: the A minor pentatonic and the C major pentatonic are the same five notes in the same shapes. Any minor pentatonic box is also the major pentatonic of the key three frets higher.
            </Tip>
            <p>
              <strong>Parallel minor:</strong> the minor key on the <em>same</em> home note. Its signature has three more flats (or three fewer sharps): it sits three steps anticlockwise on the circle.
            </p>
            <Example title="Examples of parallel keys">
              <ul className="list-disc space-y-0.5 pl-5 marker:text-amber">
                {['C', 'G', 'D', 'A', 'E'].map((k) => {
                  const a = keySignature(k).count
                  const b = keySignature(relativeMajor(k)).count
                  return (
                    <li key={k}>
                      {fmt(k)} major ({sigShort(a)}) → {fmt(k)} minor ({sigShort(b)}): the same as {fmt(relativeMajor(k))} major.
                    </li>
                  )
                })}
              </ul>
              <p>Borrowing chords from the parallel minor (for example ♭VII, ♭VI or iv in a major key) is one of the most common sounds in rock and pop. Try them in the progression builder.</p>
            </Example>
            <p>
              <strong>Harmonic minor and the major V:</strong> in a minor key the V chord is naturally minor (Em in A minor). Songs usually raise its 3rd to make it major (E or E7), because the raised note (G♯) is a half step below the home note and pulls strongly to it. That G♯ is not in the key signature, so it is written as an accidental each time.
            </p>
            <Progression label="i – iv – V7 – i" chords={[['A', 'minor'], ['D', 'minor'], ['E', '7'], ['A', 'minor']]} />
          </Chapter>

          {/* 7 ───────────────────────────────────────────── */}
          <Chapter id="chords" n={7} title="The chords of a key">
            <p>
              Build a chord on each note of a major scale, using only notes from that scale, and you get the same pattern in every key: <strong>I ii iii IV V vi vii°</strong> (upper case = major, lower case = minor, ° = diminished). On the circle the six main chords always form the slice you see highlighted: three majors in a row with their three relative minors inside.
            </p>
            <Example title={`In ${K} major (the key on the wheel)`}>
              <Table
                head={['', ...triads.map((c) => c.roman)]}
                rows={[
                  row('Triads', ...triads.map((c) => <strong key={c.degree}>{c.name}</strong>)),
                  row('7th chords', ...sevenths.map((c) => c.name)),
                ]}
              />
              <Progression label="All seven, in order" chords={triads.map((c, i) => [c.root, MAJOR_TRIADS[i]] as [string, string])} />
            </Example>
            <Example title="The five open-chord keys of the guitar">
              <Table
                head={['Key', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°']}
                rows={['C', 'G', 'D', 'A', 'E'].map((k) => row(<strong>{fmt(k)}</strong>, ...diatonicChords(k, 'major').map((c) => c.name)))}
              />
              <p>These keys sit next to each other on the sharp side of the circle, which is why so much guitar music is in them: their chords are mostly open shapes.</p>
            </Example>
            <p>
              <strong>Minor keys</strong> use the same slice with a different home: in A minor the chords are i ii° ♭III iv v ♭VI ♭VII = {diatonicChords('A', 'minor').map((c) => c.name).join(', ')}. Usually the v is made major (E or E7), as explained in chapter 6.
            </p>
            <p>
              <strong>Seventh chords</strong> follow the pattern Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7. Only the V chord is a dominant 7th, which is why a dominant 7th tells you so clearly where home is.
            </p>
            <Tip>
              A shortcut for any key: the chord <em>names</em> come from the slice, and their order of strength is I (home), V (tension), IV (movement away), then vi, ii, iii as softer colours.
            </Tip>
          </Chapter>

          {/* 8 ───────────────────────────────────────────── */}
          <Chapter id="song-key" n={8} title="Finding the key of a song">
            <ol className="list-decimal space-y-1 pl-5 marker:text-amber">
              <li>Write down every chord in the song.</li>
              <li>Find the slice of the circle that contains them all (three neighbouring majors and the minors inside).</li>
              <li>The middle major of that slice is the key, or its relative minor if the song keeps returning to that minor chord.</li>
              <li>Check: the song usually starts or ends on the home chord, and the V chord leads back to it.</li>
            </ol>
            <Example title="Worked examples">
              <ul className="space-y-2">
                {(
                  [
                    [['G', 'C', 'D', 'Em'], 'G', 'major', 'All four are in the slice C – G – D. The middle is G, so the key is G major.'],
                    [['A', 'D', 'E', 'F#m'], 'A', 'major', 'Slice D – A – E: A major.'],
                    [['Am', 'F', 'C', 'G'], 'A', 'minor', 'Slice F – C – G: C major or A minor. If the song rests on Am, it is A minor.'],
                    [['E', 'A', 'B7'], 'E', 'major', 'Slice A – E – B, and B7 (the V7) points to E: E major.'],
                    [['Dm', 'C', 'Bb', 'A7'], 'D', 'minor', 'B♭ and C point to the F slice (B♭ – F – C), the relative major of D minor. The A7 is the major V of D minor: the key is D minor.'],
                    [['C', 'Bb', 'F'], 'F', 'major', 'Slice B♭ – F – C. If C feels like home, it is C Mixolydian: C major with a ♭7 borrowed from the F slice (chapter 13).'],
                  ] as [string[], string, KeyMode, string][]
                ).map(([chords, k, m, why]) => (
                  <li key={chords.join()} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-semibold">{chords.map(fmtText).join(' – ')}</span>
                    <span className="text-muted">{why}</span>
                    <ShowButton k={k} m={m} label={`Show ${fmt(k)} ${m}`} onShow={show} />
                  </li>
                ))}
              </ul>
            </Example>
          </Chapter>

          {/* 9 ───────────────────────────────────────────── */}
          <Chapter id="movement" n={9} title="Chord movement and cadences">
            <p>
              Chord roots that move by a fifth make the strongest progressions. Moving <strong>anticlockwise</strong> (down a fifth, G → C) sounds like resolving or arriving. Moving <strong>clockwise</strong> (C → G) sounds like opening up or building tension. A <strong>cadence</strong> is the chord move that ends a phrase, like punctuation in a sentence.
            </p>
            <Example title={`Cadences in ${K} major`}>
              <div className="space-y-2">
                <div>
                  <Progression label="Perfect (V7 → I)" chords={[[v, '7'], [major, 'major']]} />
                  <p className="text-muted">One step anticlockwise: a full stop. The most final sound there is.</p>
                </div>
                <div>
                  <Progression label="Plagal (IV → I)" chords={[[iv, 'major'], [major, 'major']]} />
                  <p className="text-muted">One step clockwise into home: the soft "A-men" ending of hymns, and common in rock.</p>
                </div>
                <div>
                  <Progression label="Half (I → V)" chords={[[major, 'major'], [v, 'major']]} />
                  <p className="text-muted">Stops on V: a comma or a question that waits for an answer.</p>
                </div>
                <div>
                  <Progression label="Deceptive (V → vi)" chords={[[v, '7'], [relativeMinor(major), 'minor']]} />
                  <p className="text-muted">Sets up the return home, then lands on the relative minor instead: a surprise.</p>
                </div>
              </div>
            </Example>
            <Example title="Progressions that walk round the circle">
              <div className="space-y-2">
                <Progression label={`ii – V – I in ${K}`} chords={[[circleStep(major, 2), 'm7'], [v, '7'], [major, 'maj7']]} />
                <p className="text-muted">Two steps anticlockwise. The backbone of jazz (the standard "Autumn Leaves" is built from chains of them).</p>
                <Progression label={`vi – ii – V – I in ${K}`} chords={[[relativeMinor(major), 'minor'], [circleStep(major, 2), 'minor'], [v, '7'], [major, 'major']]} />
                <p className="text-muted">Three steps anticlockwise: the "circle progression" of countless pop and jazz songs.</p>
                <Progression
                  label="The full diatonic circle in C"
                  chords={[
                    ['C', 'maj7'],
                    ['F', 'maj7'],
                    ['B', 'm7b5'],
                    ['E', 'm7'],
                    ['A', 'm7'],
                    ['D', 'm7'],
                    ['G', '7'],
                    ['C', 'maj7'],
                  ]}
                />
                <p className="text-muted">Every root is a fifth below the last (F to B is the one diminished fifth, which keeps it inside the key). In A minor the same idea gives Am – Dm – G – C – F – Bm7♭5 – E7 – Am, the chord sequence behind songs such as "Fly Me to the Moon" and "I Will Survive".</p>
              </div>
            </Example>
            <Example title="Clockwise in rock">
              <Progression label="♭VII – IV – I in E" chords={[['D', 'major'], ['A', 'major'], ['E', 'major']]} />
              <p className="text-muted">Rock often runs the circle the other way (D → A → E is clockwise). It sounds bold rather than resolved, using the ♭VII borrowed from E Mixolydian.</p>
            </Example>
          </Chapter>

          {/* 10 ───────────────────────────────────────────── */}
          <Chapter id="secondary" n={10} title="Secondary dominants and substitutions">
            <p>
              Every chord has its own V: the chord one step clockwise from its root. Playing that V as a major or 7th chord, even when the key would make it minor, points strongly at the next chord. These are called <strong>secondary dominants</strong> ("V of ii", "V of vi"…).
            </p>
            <Example title={`Secondary dominants in ${K} major`}>
              <Table
                head={['Target chord', 'Its V7', 'Written as', '']}
                rows={triads.slice(1, 6).map((c, i) => {
                  const dom = dominantOf(c.root)
                  const suffix = MAJOR_TRIADS[i + 1]
                  return row(
                    <strong>{c.name}</strong>,
                    chordAt(dom, '7').name,
                    <span className="font-mono">V7/{c.roman}</span>,
                    <Hear
                      onPlay={() =>
                        playChords([
                          [dom, '7'],
                          [c.root, suffix],
                        ])
                      }
                    />,
                  )
                })}
              />
            </Example>
            <Example title="Chains of dominants">
              <p>Several secondary dominants in a row walk anticlockwise round the circle. This is the "ragtime" sound of early jazz and swing:</p>
              <Progression label="III7 – VI7 – II7 – V7 – I in C" chords={[['E', '7'], ['A', '7'], ['D', '7'], ['G', '7'], ['C', 'major']]} />
            </Example>
            <Example title="Tritone substitution (advanced)">
              <p>
                The chord directly opposite on the circle (six steps away, a tritone apart) shares the two most important notes of a dominant 7th: its 3rd and 7th swap places. G7 (B and F) and D♭7 (F and C♭ = B) can replace each other, so jazz players often play ii – ♭II7 – I instead of ii – V7 – I, which gives a smooth chromatic bass line.
              </p>
              <Progression label="ii – V7 – I" chords={[['D', 'm7'], ['G', '7'], ['C', 'maj7']]} />
              <Progression label="ii – ♭II7 – I" chords={[['D', 'm7'], ['Db', '7'], ['C', 'maj7']]} />
            </Example>
          </Chapter>

          {/* 11 ───────────────────────────────────────────── */}
          <Chapter id="modulation" n={11} title="Changing key (modulation)">
            <p>
              The farther apart two keys are on the circle, the more notes they disagree on, and the more dramatic the change sounds. Neighbours differ by one note and sound like a gentle lift (clockwise) or a relaxing (anticlockwise). Keys on opposite sides share only two notes and sound far apart.
            </p>
            <Example title={`How far is every key from ${K} major?`}>
              <Table
                head={['Key', 'Steps on the circle', 'Notes that change', '']}
                rows={Array.from({ length: 11 }, (_, i) => circleStep(major, i + 1)).map((k) => row(
                  <strong>{ENHARMONIC_KEY[k] ? `${fmt(k)} / ${fmt(ENHARMONIC_KEY[k])}` : fmt(k)}</strong>,
                  stepsApart(major, k),
                  notesChanged(major, k),
                  <button className="text-xs text-amber hover:underline" onClick={() => show(k)}>
                    Show
                  </button>,
                ))}
              />
            </Example>
            <p>
              The <strong>closely related keys</strong> of {K} are its two neighbours ({fmt(iv)}, {fmt(v)}) and the three relative minors ({[iv, major, v].map((k) => `${fmt(relativeMinor(k))}m`).join(', ')}). Classical music moves between them all the time.
            </p>
            <Example title="Pivot chords: the smooth way to change key">
              <p>
                A <strong>pivot chord</strong> belongs to both keys, so the ear accepts it in the old key and then hears it as part of the new one. Follow it with the new key's V7 to confirm the change.
              </p>
              {[v, iv].map((to) => (
                <div key={to} className="space-y-1">
                  <p>
                    {K} → {fmt(to)}: chords in both keys are <strong>{pivotChords(major, to).join(', ')}</strong>. The note that changes is {list(noteChanges(major, to).out)} → {list(noteChanges(major, to).in)}.
                  </p>
                  <Progression
                    chords={[
                      [major, 'major'],
                      [relativeMinor(major), 'minor'],
                      [dominantOf(to), '7'],
                      [to, 'major'],
                    ]}
                  />
                </div>
              ))}
            </Example>
            <Example title="Dramatic key changes">
              <p>
                Pop songs often jump up a half step or a whole step for the last chorus ({K} → {fmt(spell(major, 'b2'))} or {fmt(spell(major, '2'))}). On the circle those keys are {stepsApart(major, spell(major, 'b2'))} and {stepsApart(major, spell(major, '2'))} steps away, which is why the lift is so obvious. It is often prepared by the new key's V7:
              </p>
              <Progression
                chords={[
                  [major, 'major'],
                  [dominantOf(spell(major, '2')), '7'],
                  [spell(major, '2'), 'major'],
                ]}
              />
            </Example>
          </Chapter>

          {/* 12 ───────────────────────────────────────────── */}
          <Chapter id="transpose" n={12} title="Transposing and the capo">
            <p>
              To <strong>transpose</strong> is to move a song to a different key (to suit a singer, or to use easier chords). Write the chords as Roman numerals, then read them off the circle in the new key. Because the slice has the same shape everywhere, I – V – vi – IV is always "the key, its right neighbour, the minor inside the key, its left neighbour".
            </p>
            <Example title="One progression in six keys">
              <Table
                head={['Key', 'I – V – vi – IV', 'I – IV – V', 'ii – V – I']}
                rows={['C', 'G', 'D', 'A', 'E', 'F'].map((k) => {
                  const d = diatonicChords(k, 'major')
                  return row(<strong>{fmt(k)}</strong>, [d[0], d[4], d[5], d[3]].map((c) => c.name).join(' – '), [d[0], d[3], d[4]].map((c) => c.name).join(' – '), [d[1], d[4], d[0]].map((c) => c.name).join(' – '))
                })}
              />
            </Example>
            <Example title="The capo">
              <p>A capo raises every open chord by one half step per fret, so you can keep easy shapes and still play in any key. The key you hear = the shape's key + the number of frets.</p>
              <Table
                head={['Chord shapes in', 'Capo', 'Sounds in']}
                rows={(
                  [
                    ['G', 2],
                    ['C', 3],
                    ['D', 2],
                    ['G', 4],
                    ['C', 5],
                    ['A', 1],
                  ] as [string, number][]
                ).map(([k, f]) => {
                  const sounding = CIRCLE_MAJOR.find((x) => pcOf(x) === mod(pcOf(k) + f, 12))!
                  return row(fmt(k), `fret ${f}`, <strong>{fmt(sounding)} major</strong>)
                })}
              />
              <p className="text-muted">Working backwards, for a song in B♭: A shapes with capo 1, G shapes with capo 3, or F shapes with capo 5. Choose the shapes whose key is a few half steps below the song's key.</p>
            </Example>
          </Chapter>

          {/* 13 ───────────────────────────────────────────── */}
          <Chapter id="modes" n={13} title="Modes on the circle">
            <p>
              A <strong>mode</strong> is a major scale started from a different note, so it uses a major key's notes and signature with a different home. The circle shows how bright or dark each mode is: on the same root, every step anticlockwise lowers one more note.
            </p>
            <Example title={`The seven modes on ${fmt(keyRoot)}`}>
              <Table
                head={['Mode', 'Uses the notes of', 'Signature', 'Sound']}
                rows={MODES.map((m) => {
                  const p = parentMajor(keyRoot, m)
                  return row(<strong>{fmt(keyRoot)} {m.name}</strong>, <>{fmt(p)} major</>, <span className="font-mono">{sigShort(keySignature(p).count)}</span>, <span className="text-muted">{m.sound}</span>)
                })}
              />
              <p>
                Lydian is one step clockwise of {fmt(keyRoot)} major's signature; then Ionian, Mixolydian, Dorian, Aeolian, Phrygian and Locrian are each one more step anticlockwise. Brightest to darkest is simply clockwise to anticlockwise.
              </p>
            </Example>
            <Example title="Finding a mode's key signature">
              <ul className="list-disc space-y-1 pl-5 marker:text-amber">
                <li>
                  <strong>D Dorian:</strong> D major has 2 sharps; Dorian is 2 steps darker → 0 sharps. It uses the notes of C major.
                </li>
                <li>
                  <strong>A Mixolydian:</strong> A major has 3 sharps; Mixolydian is 1 step darker → 2 sharps, the notes of D major.
                </li>
                <li>
                  <strong>E Phrygian:</strong> E major has 4 sharps; Phrygian is 4 steps darker → 0: the notes of C major.
                </li>
                <li>
                  <strong>F Lydian:</strong> F major has 1 flat; Lydian is 1 step brighter → 0: again C major.
                </li>
              </ul>
              <Progression label="A Mixolydian vamp" chords={[['A', 'major'], ['G', 'major'], ['D', 'major'], ['A', 'major']]} />
              <Progression label="D Dorian vamp" chords={[['D', 'm7'], ['G', '7']]} />
              <div className="flex flex-wrap gap-2">
                <Link className="chip text-amber" to="/scales?root=D&scale=dorian">
                  D Dorian on the fretboard
                </Link>
                <Link className="chip text-amber" to="/scales?root=A&scale=mixolydian">
                  A Mixolydian on the fretboard
                </Link>
              </div>
            </Example>
          </Chapter>

          {/* 14 ───────────────────────────────────────────── */}
          <Chapter id="enharmonic" n={14} title="The bottom of the circle">
            <p>
              On a guitar or piano, F♯ and G♭ are the same note: <strong>enharmonic</strong> spellings. At the bottom of the circle the sharp side and the flat side overlap, so three keys can be written two ways:
            </p>
            <Table
              head={['Sounds the same', 'Sharp spelling', 'Flat spelling', 'Usually written']}
              rows={(
                [
                  ['B', 'Cb', 'B (5♯): fewer accidentals'],
                  ['F#', 'Gb', 'either: both have 6'],
                  ['C#', 'Db', 'D♭ (5♭): fewer accidentals'],
                ] as [string, string, string][]
              ).map(([a, b, use]) => row(
                <strong>
                  {fmt(a)} / {fmt(b)}
                </strong>,
                <>
                  {fmt(a)} major, {sigShort(keySignature(a).count)}
                </>,
                <>
                  {fmt(b)} major, {sigShort(keySignature(b).count)}
                </>,
                use,
              ))}
            />
            <p>
              That gives 15 written key signatures for 12 sounding keys. Keys beyond seven sharps or flats (such as G♯ major, which would need an F𝄪 double sharp) are possible on paper, but musicians write the enharmonic key instead (A♭ major).
            </p>
            <p>
              <strong>Why the circle closes:</strong> twelve perfectly pure fifths (each exactly 3:2) overshoot seven octaves by about a quarter of a half step (the "Pythagorean comma", about 23.5 cents). Modern equal temperament makes every fifth about 2 cents narrower than pure, a difference few people can hear, so twelve of them land exactly on the octave and every key sounds equally in tune. Guitar frets are placed for equal temperament.
            </p>
          </Chapter>

          {/* 15 ───────────────────────────────────────────── */}
          <Chapter id="guitar" n={15} title="The circle on the guitar">
            <ul className="list-disc space-y-1.5 pl-5 marker:text-amber">
              <li>
                <strong>The strings are tuned in fourths</strong> (E A D G, then B, then E). Moving to the next higher string at the same fret moves one step anticlockwise round the circle, except between G and B (a major 3rd).
              </li>
              <li>
                <strong>A fifth is one string up and two frets up</strong> (three frets up when crossing from G to B). That is the power-chord shape: root on the 6th string at fret 3 (G), fifth on the 5th string at fret 5 (D).
              </li>
              <li>
                <strong>Walk the circle on the neck:</strong> play the root on the 6th string, then the fifth one string up, then move that shape: you are playing C → G → D → A… as a bass line. Root–fifth bass lines are the foundation of country, rock and Latin music.
              </li>
              <li>
                <strong>Open-chord keys:</strong> C, G, D, A and E are next to each other on the circle, and the open strings (E A D G B E) are all in that region. Guitarists favour sharp keys; brass players favour flat keys because their instruments are built in B♭ and E♭.
              </li>
              <li>
                <strong>Barre chords and the circle:</strong> the E-shape barre chord root is on the 6th string, the A-shape root on the 5th. Moving from an E-shape at fret n to an A-shape at the same fret is a move of a fourth (anticlockwise), which makes I – IV and V – I changes easy without moving up the neck.
              </li>
            </ul>
            <Example title="Hear it">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs text-muted">Power chords round the circle</span>
                <span className="font-semibold">E5 – A5 – D5 – G5 – C5</span>
                <Hear onPlay={() => playPowerChords(['E', 'A', 'D', 'G', 'C'])} />
              </div>
              <p className="text-muted">E → A → D → G → C: the open strings from low to high, moving anticlockwise.</p>
            </Example>
          </Chapter>

          {/* 16 ───────────────────────────────────────────── */}
          <Chapter id="practice" n={16} title="A practice plan">
            <p>Ten minutes a day for two weeks is enough to know the circle by heart. Tick off each step before moving on:</p>
            <ol className="list-decimal space-y-1.5 pl-5 marker:text-amber">
              <li>Say the circle out loud clockwise from C (C G D A E B F♯ D♭ A♭ E♭ B♭ F), then anticlockwise. Aim for under 10 seconds each way.</li>
              <li>Learn the orders of sharps and flats with the two sentences in chapter 4. Write all 15 key signatures from memory.</li>
              <li>For each major key, say its relative minor. Then reverse it: name the relative major of each minor key.</li>
              <li>Play I – IV – V – I in every key, going round the circle: C, then G, then D… Use the progression builder if you need the chords.</li>
              <li>Play ii – V – I going anticlockwise: Dm7 G7 Cmaj7, then Gm7 C7 Fmaj7, then Cm7 F7 B♭maj7… (the root of each V becomes the root of the next ii).</li>
              <li>Pick a song you know and write its chords as Roman numerals. Transpose it into three other keys.</li>
              <li>Play the major scale in every key around the circle. Each new key changes only one note, so you learn all twelve with very little new work.</li>
              <li>Use the quiz below until you score 20 in a row.</li>
            </ol>
            <div className="flex flex-wrap gap-2">
              <Link className="chip text-amber" to={`/progressions?key=${encodeURIComponent(major)}&mode=major`}>
                Open the progression builder in {K}
              </Link>
              <Link className="chip text-amber" to="/ear?mode=intervals">
                Train your ear for fifths and fourths
              </Link>
            </div>
          </Chapter>

          {/* 17 ───────────────────────────────────────────── */}
          <Chapter id="quiz" n={17} title="Test yourself">
            <Quiz />
          </Chapter>
        </div>
      </div>
    </div>
  )
}

function Quiz() {
  const [q, setQ] = useState<CircleQuestion>(() => circleQuestion(Math.random))
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 })
  const next = () => {
    setQ(circleQuestion(Math.random))
    setPicked(null)
  }
  const pick = (c: string) => {
    if (picked) return
    setPicked(c)
    const ok = c === q.answer
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }))
  }
  return (
    <div className="space-y-3">
      <p className="text-base font-semibold" aria-live="polite">
        {fmtText(q.prompt)}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {q.choices.map((c) => {
          const state = !picked ? 'border-line bg-panel-2 hover:border-amber/50' : c === q.answer ? 'border-sage bg-sage/15' : c === picked ? 'border-coral bg-coral/15' : 'border-line bg-panel-2 opacity-60'
          return (
            <button key={c} className={`rounded-xl border p-3 text-left transition ${state}`} onClick={() => pick(c)} disabled={!!picked}>
              {fmtText(c)}
            </button>
          )
        })}
      </div>
      {picked && (
        <div className="flex flex-wrap items-center gap-3">
          <span className={`flex items-center gap-1.5 ${picked === q.answer ? 'text-sage' : 'text-coral'}`}>
            {picked === q.answer ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
            {picked === q.answer ? 'Right.' : `It is ${fmtText(q.answer)}.`}
          </span>
          <span className="text-muted">{fmtText(q.explain)}</span>
          <button className="btn-primary ml-auto" onClick={next}>
            Next question
          </button>
        </div>
      )}
      <p className="text-xs text-muted">
        Score {score.right}/{score.total} · streak {score.streak}
      </p>
    </div>
  )
}
