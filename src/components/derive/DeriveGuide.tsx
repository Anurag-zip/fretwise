// The Chords → scales guide: how a guitarist goes from a song's chords to the notes to solo with.
// Every example is computed by theory/derive.ts, so the diagrams always match the tool.

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Play, Volume2, Wand2 } from 'lucide-react'
import { BoxMap, DotsNeck, KeyFitGrid, NoteRow, PhraseDiagram, type PhraseNote } from './GuideDiagrams'
import ScaleNeck, { NeckLegend } from './ScaleNeck'
import { playChords, playPhrase, playScale } from './sound'
import ChordDiagram from '../ChordDiagram'
import { firstVoicing } from '../chordVoicing'
import type { Dot } from '../Fretboard'
import { STANDARD_TUNING } from '../../theory/exercises'
import { boxPositions, chordInfo, keyName, keyNotes, parseChords, scaleChoice, scaleForChord, type ChordInfo, type Key, type ScaleChoice } from '../../theory/derive'
import { fmt, mod, noteToMidi, pcOf } from '../../theory/notes'
import { allNotes, buildPattern } from '../../theory/patterns'

// ── Worked examples ───────────────────────────────────────────

const G: Key = { tonic: 'G', mode: 'major' }
const EM: Key = { tonic: 'E', mode: 'minor' }
const D: Key = { tonic: 'D', mode: 'major' }
const C: Key = { tonic: 'C', mode: 'major' }
const AM: Key = { tonic: 'A', mode: 'minor' }
const A: Key = { tonic: 'A', mode: 'major' }

const chordsIn = (names: string, k: Key) => parseChords(names).chords.map((c) => chordInfo(c, k))

const POP = chordsIn('G D Em C', G)
const DIATONIC_G = chordsIn('G Am Bm C D Em F#dim', G)
const G_MAJOR = scaleChoice('G', 'ionian')
const G_PENT = scaleChoice('G', 'major-pent')
const EM_PENT = scaleChoice('E', 'minor-pent', EM)
const G_BOXES = boxPositions(G, 17)
const BOX1 = G_BOXES.find((b) => b.box === 1) ?? G_BOXES[0]
const BOX2 = G_BOXES.find((b) => b.box === 2) ?? G_BOXES[1]

const SECONDARY = chordsIn('C E7 Am F', C)
const BORROWED = chordsIn('C Bb F C', C)
const MINOR_V = chordsIn('Am G F E', AM)
const C_BOX1 = boxPositions(C, 15).find((b) => b.box === 1)!
const BLUES = chordsIn('A7 D7 E7', A)
const A_PENT = scaleChoice('A', 'minor-pent', A)
const A_BLUES = scaleChoice('A', 'blues', AM)
const A_BOX1 = boxPositions(AM, 15).find((b) => b.box === 1)!

const tonesOf = (c: ChordInfo) => c.tones.map((t) => t.pc)
const lowEFret = (note: string) => mod(pcOf(note) - 4, 12)

const phrase = (notes: [number, string][]): PhraseNote[] => notes.map(([beat, n]) => ({ beat, note: n.replace(/\d/, ''), midi: noteToMidi(n) }))
/** An original phrase that lands on a chord tone each time the chord changes. */
const GOOD_PHRASE = phrase([
  [0, 'B3'], [1, 'A3'], [2, 'G3'],
  [4, 'A3'], [5, 'B3'], [6, 'D4'],
  [8, 'E4'], [9, 'D4'], [10, 'B3'],
  [12, 'E4'], [13, 'D4'], [14, 'E4'],
])
/** The same rhythm, landing on notes that are in the key but not in the chord. */
const DRIFTING_PHRASE = phrase([
  [0, 'A3'], [1, 'B3'], [2, 'A3'],
  [4, 'E4'], [5, 'D4'], [6, 'E4'],
  [8, 'D4'], [9, 'E4'], [10, 'D4'],
  [12, 'D4'], [13, 'B3'], [14, 'A3'],
])

const CHAPTERS = [
  ['what', 'The big idea: chords and scales share notes'],
  ['chords', 'Step 1: Get the chords right'],
  ['key', 'Step 2: Find the key'],
  ['minor', 'Major or minor? Relative keys'],
  ['pent', 'Step 3: Start with the pentatonic'],
  ['full', 'Step 4: Add two notes for the full scale'],
  ['targets', 'Step 5: Aim for the chord tones'],
  ['outside', 'Step 6: When a chord leaves the key'],
  ['blues', 'The blues: a special case'],
  ['neck', 'Cover the whole fretboard'],
  ['solo', 'From scale to solo'],
  ['practice', 'A practice routine'],
  ['faq', 'Questions and common mistakes'],
  ['glossary', 'Words used in this guide'],
] as const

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
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function Tip({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-sage/10 px-3 py-2 text-sage">{children}</p>
}

function Warn({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-coral/10 px-3 py-2 text-coral">{children}</p>
}

function Hear({ label = 'Hear it', onPlay }: { label?: string; onPlay: () => void }) {
  return (
    <button className="chip inline-flex items-center gap-1 text-amber" onClick={onPlay}>
      <Volume2 size={12} /> {label}
    </button>
  )
}

function TryIt({ chords, onTry, label }: { chords: string; onTry: (chords: string) => void; label?: string }) {
  return (
    <button className="chip inline-flex items-center gap-1 border-amber/50 text-amber" onClick={() => onTry(chords)}>
      <Wand2 size={12} /> {label ?? `Try ${chords.split(' ').map(fmt).join(' ')} in the tool`}
    </button>
  )
}

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="space-y-2">
      {children}
      <figcaption className="text-xs text-muted">{caption}</figcaption>
    </figure>
  )
}

function Chords({ chords, size = 92 }: { chords: ChordInfo[]; size?: number }) {
  return (
    <div className="flex flex-wrap gap-3">
      {chords.map((c, i) => {
        const v = firstVoicing(c.root, c.chord.suffix)
        return (
          <div key={i} className="flex flex-col items-center">
            {v && <ChordDiagram v={v} size={size} />}
            <span className="text-sm font-semibold">{c.name}</span>
          </div>
        )
      })}
    </div>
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

/** A table row (a function call, so the cells need no React keys). */
const row = (...cells: ReactNode[]) => cells

/** The notes of one pattern of a scale as fretboard dots. */
function patternDots(kind: 'nps3', scale: ScaleChoice, maxFret: number): Dot[] {
  const names = new Map(scale.pcs.map((p, i) => [p, scale.notes[i]]))
  return buildPattern(kind, 0, STANDARD_TUNING, scale.pcs, maxFret).map((n) => {
    const pc = mod(n.midi, 12)
    return { string: n.string, fret: n.fret, label: fmt(names.get(pc) ?? ''), kind: pc === scale.pcs[0] ? 'root' : 'note' }
  })
}

/** A scale along one string only. */
function oneStringDots(scale: ScaleChoice, string: number, maxFret: number): Dot[] {
  const names = new Map(scale.pcs.map((p, i) => [p, scale.notes[i]]))
  return allNotes(STANDARD_TUNING, new Set(scale.pcs), maxFret)
    .filter((n) => n.string === string)
    .map((n) => {
      const pc = mod(n.midi, 12)
      return { string: n.string, fret: n.fret, label: fmt(names.get(pc) ?? ''), kind: pc === scale.pcs[0] ? 'root' : 'note' }
    })
}

// ── The guide ─────────────────────────────────────────────────

export default function DeriveGuide({ onTry }: { onTry: (chords: string) => void }) {
  const e7 = scaleForChord(SECONDARY[1], C)
  const bb = scaleForChord(BORROWED[1], C)
  const eMaj = scaleForChord(MINOR_V[3], AM)
  const added = G_MAJOR.notes.filter((n) => !G_PENT.notes.includes(n))

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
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
        <div className="card border-amber/40 bg-amber/5 p-5 text-sm leading-relaxed">
          <p className="font-display text-xl">The whole method in one breath</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Write down the song's chords.</li>
            <li>Find the <strong>key</strong>: the scale those chords come from.</li>
            <li>Solo with that key's <strong>pentatonic</strong> (5 safe notes).</li>
            <li>Add the <strong>2 missing notes</strong> to get the full scale.</li>
            <li>When a chord changes, <strong>land on one of its notes</strong>.</li>
            <li>If a chord <strong>leaves the key</strong>, change the one note it needs, just while it plays.</li>
            <li>Learn the scale in <strong>5 boxes</strong> to use the whole neck.</li>
          </ol>
          <p className="mt-2 text-muted">The tool does steps 2 to 7 for you. This guide shows why each step works, so you can do it yourself, by ear, at a jam.</p>
        </div>

        {/* 1 ───────────────────────────────────────────── */}
        <Chapter id="what" n={1} title="The big idea: chords and scales share notes">
          <p>
            A <strong>scale</strong> is a set of notes, played one at a time. A <strong>chord</strong> is a few notes played together. Here is the secret behind this whole tool: <strong>the chords of a song are built from the notes of one scale</strong>. So if you know the chords, you can work backwards to the scale, and that scale is what you solo with.
          </p>
          <Example title="The G major scale">
            <NoteRow notes={G_MAJOR.notes} caption="7 notes, numbered 1 to 7" />
            <div className="flex flex-wrap gap-2">
              <Hear label="Hear the scale" onPlay={() => playScale(G_MAJOR.notes)} />
            </div>
          </Example>
          <p>
            To build a chord from a scale, start on any note and take <strong>every other note</strong>: skip one, take one, skip one, take one. From G: <strong>G</strong> (A) <strong>B</strong> (C) <strong>D</strong> gives the G chord. From E: <strong>E</strong> (F♯) <strong>G</strong> (A) <strong>B</strong> gives E minor. Do it from every note and you get the seven chords of the key:
          </p>
          <KeyFitGrid k={G} chords={DIATONIC_G} caption="The seven chords of G major. Each row is a chord; an amber dot means that note is in the chord. Every chord uses only the seven notes across the top." />
          <div className="flex flex-wrap gap-2">
            <Hear label="Hear all seven chords" onPlay={() => playChords(DIATONIC_G, 0.75)} />
          </div>
          <p>
            Now flip it round. A song in G major uses some of those chords, say <strong>G D Em C</strong>. Every note of every chord is in the G major scale, so the G major scale fits over all of them. That is the "derivation": <strong>chords → their notes → the scale that holds them all</strong>.
          </p>
          <KeyFitGrid k={G} chords={POP} caption="G D Em C against G major: every dot is under a note of the key." />
          <Chords chords={POP} />
          <Tip>This is also why you never need tabs to solo: once you know the scale, you choose the notes yourself.</Tip>
          <TryIt chords="G D Em C" onTry={onTry} />
        </Chapter>

        {/* 2 ───────────────────────────────────────────── */}
        <Chapter id="chords" n={2} title="Step 1: Get the chords right">
          <p>Everything starts from the chords, so get them as right as you can.</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Chord sheets</strong> (the chord names written above the lyrics) are the quickest source. Check two or three: they often disagree.</li>
            <li><strong>By ear</strong>: hum the lowest note you hear in the band (the bass). It is usually the root of the chord.</li>
            <li><strong>Write them in order</strong>, the way the song plays them, and include repeats: order helps find the key.</li>
          </ul>
          <Table
            head={['You see', 'It means', 'For choosing scales']}
            rows={[
              row(<strong>G</strong>, 'G major', 'A major chord'),
              row(<strong>Em</strong>, 'E minor', 'A minor chord'),
              row(<strong>G7</strong>, 'G dominant 7th', 'Major chord with a ♭7: bluesy, wants to move'),
              row(<strong>Gmaj7, G6, Gadd9</strong>, 'G with an extra colour note', 'Treat like G; the extra note is a hint about the scale'),
              row(<strong>Gsus4, Gsus2</strong>, 'G with the 3rd replaced', 'Neither major nor minor: fits more scales'),
              row(<strong>G5</strong>, 'Power chord: G and D only', 'No 3rd, so major and minor scales both fit'),
              row(<strong>G/B</strong>, 'G chord with B in the bass', 'Just a G chord: the tool ignores the bass note'),
              row(<strong>Capo 2</strong>, 'All shapes sound 2 frets higher', 'Set capo 2 in the tool: it works out the real chords'),
            ]}
          />
          <Example title="Same family, different colours">
            <Chords chords={chordsIn('G Gmaj7 G7 Gsus4', G)} size={84} />
            <p>All four start from G. G and Gmaj7 sit happily in G major. G7 has an F, which is not in G major: it points towards C major instead. That one note changes the scale.</p>
          </Example>
          <Warn>Don't skip "small" chords. One odd chord is often the most interesting part of a song, and it is exactly where a solo can go wrong.</Warn>
        </Chapter>

        {/* 3 ───────────────────────────────────────────── */}
        <Chapter id="key" n={3} title="Step 2: Find the key">
          <p>The key is the scale the chords come from, and its first note is "home". Three clues find it, and they usually agree.</p>
          <Example title="Clue 1: the notes fit">
            <p>Collect the chords' notes and find the scale that holds them all. Compare two candidates for G D Em C:</p>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <KeyFitGrid k={G} chords={POP} caption="G major: everything fits." />
              <KeyFitGrid k={D} chords={chordsIn('G D Em C', D)} caption="D major: the C chord needs a C, but D major has C♯. Not this key." />
            </div>
          </Example>
          <Example title="Clue 2: the home chord">
            <p>Songs usually <strong>start</strong> or <strong>end</strong> on the home chord, and it is the chord that sounds "finished". Play the progression and stop on each chord: the one that sounds like a full stop is home.</p>
            <div className="flex flex-wrap gap-2">
              <Hear label="Stop on G (sounds finished)" onPlay={() => playChords(chordsIn('G D Em C G', G))} />
              <Hear label="Stop on D (sounds unfinished)" onPlay={() => playChords(chordsIn('G D Em C D', G))} />
            </div>
          </Example>
          <Example title="Clue 3: the V → I pull">
            <p>
              The chord five notes above home (the <strong>V</strong>, "five") pulls strongly back home. In G that is D → G. If you hear D → G again and again, G is almost certainly home.
            </p>
            <Hear label="Hear D → G" onPlay={() => playChords(chordsIn('D G', G), 1.1)} />
          </Example>
          <p>
            The tool scores all 24 keys with these three clues and shows the best match with a "fit" percentage and the reasons. If two keys score close, they are usually a major key and its relative minor (next chapter), and the home chord decides.
          </p>
          <Tip>The circle of fifths shows each key's chords at a glance: three neighbouring wedges hold the six main chords of a key. <Link to="/circle" className="underline">Open the circle of fifths</Link></Tip>
          <div className="flex flex-wrap gap-2">
            <TryIt chords="C G Am F" onTry={onTry} />
            <TryIt chords="D A Bm G" onTry={onTry} />
          </div>
        </Chapter>

        {/* 4 ───────────────────────────────────────────── */}
        <Chapter id="minor" n={4} title="Major or minor? Relative keys">
          <p>
            Every major key has a <strong>relative minor</strong> that uses exactly the same notes, starting from its 6th note. G major and E minor share all seven notes and all seven chords. What differs is <strong>which note feels like home</strong>.
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <NoteRow notes={keyNotes(G)} mark={['G']} caption="G major: home is G" />
            <NoteRow notes={keyNotes(EM)} mark={['E']} caption="E minor: same notes, home is E" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Hear label="G major (bright)" onPlay={() => playScale(keyNotes(G))} />
            <Hear label="E minor (darker)" onPlay={() => playScale(keyNotes(EM))} />
          </div>
          <Example title="Same chords, different home">
            <p><strong>G D Em C</strong> starts and settles on G: G major. <strong>Em C G D</strong> uses the same four chords but starts and settles on Em: E minor.</p>
            <div className="flex flex-wrap gap-2">
              <TryIt chords="G D Em C" onTry={onTry} />
              <TryIt chords="Em C G D" onTry={onTry} />
            </div>
          </Example>
          <p>
            <strong>Good news for soloing:</strong> because the notes are the same, the scale shapes are the same too. Only the note you treat as home (where you start and end phrases) changes. Find the relative minor by counting down three frets from the major key note: G → F♯ → F → <strong>E</strong>.
          </p>
          <Table
            head={['Major key', 'Relative minor', 'Shared chords']}
            rows={[
              row('C major', 'A minor', 'C Dm Em F G Am'),
              row('G major', 'E minor', 'G Am Bm C D Em'),
              row('D major', 'B minor', 'D Em F♯m G A Bm'),
              row('A major', 'F♯ minor', 'A Bm C♯m D E F♯m'),
              row('E major', 'C♯ minor', 'E F♯m G♯m A B C♯m'),
              row('F major', 'D minor', 'F Gm Am B♭ C Dm'),
            ]}
          />
        </Chapter>

        {/* 5 ───────────────────────────────────────────── */}
        <Chapter id="pent" n={5} title="Step 3: Start with the pentatonic">
          <p>
            The <strong>pentatonic</strong> ("five-note") scale is the key's scale with the two trickiest notes removed. With no notes a half step apart, it has no harsh clashes: almost any note sounds fine over any chord of the key. That is why most rock, blues and pop solos use it, and why it is approach 1 in the tool.
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <NoteRow notes={G_MAJOR.notes} muted={added} caption="G major minus two notes…" />
            <NoteRow notes={G_PENT.notes} mark={['G']} caption="…= G major pentatonic" />
          </div>
          <p>
            And the same five notes, starting from E, are the <strong>E minor pentatonic</strong>. So <strong>the major pentatonic of a key and the minor pentatonic of its relative minor are the same notes</strong> and the same shapes. Learn the minor pentatonic shapes once and you can use them in every key, major or minor.
          </p>
          <NoteRow notes={EM_PENT.notes} mark={['E']} caption="E minor pentatonic: the same five notes" />
          <div className="flex flex-wrap gap-2">
            <Hear label="G major pentatonic" onPlay={() => playScale(G_PENT.notes)} />
            <Hear label="E minor pentatonic" onPlay={() => playScale(EM_PENT.notes)} />
          </div>
          <Figure caption={`Box 1 of E minor pentatonic (= G major pentatonic), frets ${BOX1.lo}–${BOX1.hi} and again at ${BOX1.lo + 12}–${BOX1.hi + 12}. Its lowest note is the minor root on the low E string. Coral = E, the root.`}>
            <ScaleNeck scale={EM_PENT} maxFret={15} window={[BOX1.lo + 12, BOX1.hi + 12]} />
          </Figure>
          <p>
            <strong>Box 1</strong> is the famous "first shape" guitarists learn: two notes on every string, one finger per fret. To use it in any key, put your first finger on the <strong>minor</strong> root on the low E string:
          </p>
          <Table
            head={['Song key', 'Minor pentatonic', 'Box 1 starts at fret']}
            rows={[G, C, D, A, { tonic: 'E', mode: 'major' } as Key, AM, EM, { tonic: 'D', mode: 'minor' } as Key].map((k) => {
              const minor = k.mode === 'minor' ? k.tonic : keyNotes(k)[5]
              const f = lowEFret(minor)
              return row(keyName(k), `${fmt(minor)} minor pentatonic`, `${f}${f < 3 ? ` (or ${f + 12})` : ''}`)
            })}
          />
          <Tip>Practise saying the note names as you play the box. Knowing that a dot is "the B" (not just "fret 7") is what lets you aim for chord tones later.</Tip>
        </Chapter>

        {/* 6 ───────────────────────────────────────────── */}
        <Chapter id="full" n={6} title="Step 4: Add two notes for the full scale">
          <p>
            The pentatonic leaves out two notes of the key. In a major key they are the <strong>4th</strong> and the <strong>7th</strong>; in a minor key, the <strong>2nd</strong> and the <strong>♭6th</strong>. Each sits a half step from a neighbour, so they create <strong>tension</strong>: lovely when you pass through them, sour when you hold them over the wrong chord.
          </p>
          <NoteRow notes={G_MAJOR.notes} changed={added} caption={`G major: the pentatonic plus ${added.map(fmt).join(' and ')} (blue)`} />
          <Figure caption={`G major across the neck. The blue dots are the two added notes, ${added.map(fmt).join(' and ')}: each sits next to a pentatonic note, so it fits inside the same box.`}>
            <ScaleNeck scale={G_MAJOR} maxFret={15} changed={added.map(pcOf)} window={[BOX1.lo + 12, BOX1.hi + 12]} />
            <NeckLegend changed />
          </Figure>
          <div className="flex flex-wrap gap-2">
            <Hear label="Pentatonic" onPlay={() => playScale(G_PENT.notes)} />
            <Hear label="Full scale" onPlay={() => playScale(G_MAJOR.notes)} />
          </div>
          <Example title="How to use the two new notes">
            <ul className="list-disc space-y-1 pl-5">
              <li>Use them as <strong>stepping stones</strong> between pentatonic notes: B → C → D, or E → F♯ → G.</li>
              <li><strong>C</strong> sounds great over the C chord (it is its root) and rubs against G and Em if held.</li>
              <li><strong>F♯</strong> sounds great over D (its 3rd) and leads up to G, the home note.</li>
            </ul>
          </Example>
          <Tip>Rule of thumb: a note that is in the chord playing right now is safe to hold. Other scale notes are for passing through.</Tip>
        </Chapter>

        {/* 7 ───────────────────────────────────────────── */}
        <Chapter id="targets" n={7} title="Step 5: Aim for the chord tones">
          <p>
            Playing the right scale makes a solo <em>fit</em>. Landing on the right notes makes it <em>follow the song</em>. The trick: when each chord starts, play (or end a phrase on) one of <strong>that chord's own notes</strong>, its <strong>chord tones</strong>. They are all in the scale already: you are just choosing which scale notes to lean on.
          </p>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {POP.map((c) => (
              <Figure key={c.name} caption={`Over ${c.name}: aim for ${c.tones.map((t) => fmt(t.note)).join(', ')} (amber).`}>
                <ScaleNeck scale={G_PENT} maxFret={12} chord={tonesOf(c)} window={[BOX1.lo, BOX1.hi]} />
              </Figure>
            ))}
          </div>
          <NeckLegend chord="the chord" />
          <Example title="Hear the difference">
            <p>Two phrases with the same rhythm and the same scale. The first lands on a chord tone each time the chord changes; the second lands on scale notes that are not in the chord.</p>
            <PhraseDiagram chords={POP} notes={GOOD_PHRASE} />
            <button className="btn-primary" onClick={() => playPhrase(POP, GOOD_PHRASE)}>
              <Play size={14} /> Lands on chord tones
            </button>
            <PhraseDiagram chords={POP} notes={DRIFTING_PHRASE} />
            <button className="btn-ghost" onClick={() => playPhrase(POP, DRIFTING_PHRASE)}>
              <Play size={14} /> Drifts
            </button>
            <p>The second one is not "wrong", but it floats. The first one sounds like it knows where the song is going.</p>
          </Example>
          <Tip>Start simple: just play the root of each chord on beat 1, then the 3rd, then the 5th. Then add a few scale notes before each target.</Tip>
        </Chapter>

        {/* 8 ───────────────────────────────────────────── */}
        <Chapter id="outside" n={8} title="Step 6: When a chord leaves the key">
          <p>
            Many songs have a chord or two with a note that is not in the key. Over that chord, the key's scale has one note that clashes. The fix is small: <strong>change that one note while the chord plays</strong>, then go back. The tool shows these changes in blue. There are three common cases.
          </p>

          <Example title={`Case 1: the secondary dominant (E7 in C major)`}>
            <p>
              In <strong>C E7 Am F</strong>, E7 is not in C major: it has a G♯. E7 is the V chord of Am, so it pulls towards Am, the "secondary dominant". Over E7, play C major with <strong>G → G♯</strong>: that is {e7.name}{e7.aka ? ` (also called ${e7.aka})` : ''}.
            </p>
            <KeyFitGrid k={C} chords={SECONDARY} />
            <NoteRow notes={e7.notes} changed={e7.changes.map((c) => c.to)} caption={`Over E7: ${e7.name}`} />
            <ScaleNeck scale={e7} maxFret={12} chord={tonesOf(SECONDARY[1])} changed={e7.changes.map((c) => pcOf(c.to))} window={[C_BOX1.lo, C_BOX1.hi]} />
            <div className="flex flex-wrap gap-2">
              <Hear label="Hear C E7 Am F" onPlay={() => playChords(SECONDARY)} />
              <TryIt chords="C E7 Am F" onTry={onTry} />
            </div>
          </Example>

          <Example title="Case 2: the borrowed chord (B♭ in C major)">
            <p>
              In <strong>C B♭ F C</strong>, B♭ is borrowed from C minor. It needs a B♭ instead of B. Over B♭, play C major with <strong>B → B♭</strong>: that is {bb.name}. This "♭VII" chord is all over rock music.
            </p>
            <KeyFitGrid k={C} chords={BORROWED} />
            <NoteRow notes={bb.notes} changed={bb.changes.map((c) => c.to)} caption={`Over B♭: ${bb.name}`} />
            <div className="flex flex-wrap gap-2">
              <Hear label="Hear C B♭ F C" onPlay={() => playChords(BORROWED)} />
              <TryIt chords="C Bb F C" onTry={onTry} />
            </div>
          </Example>

          <Example title="Case 3: the major V in a minor key (E in A minor)">
            <p>
              Minor-key songs often use a <strong>major</strong> V chord because it pulls home harder. In <strong>Am G F E</strong>, E major has a G♯. Over E, play A minor with <strong>G → G♯</strong>: {eMaj.name}, the sound of flamenco and neoclassical metal.
            </p>
            <KeyFitGrid k={AM} chords={MINOR_V} />
            <NoteRow notes={eMaj.notes} changed={eMaj.changes.map((c) => c.to)} caption={`Over E: ${eMaj.name}`} />
            <div className="flex flex-wrap gap-2">
              <Hear label="Hear Am G F E" onPlay={() => playChords(MINOR_V)} />
              <TryIt chords="Am G F E" onTry={onTry} />
            </div>
          </Example>

          <Table
            head={['In a major key, a chord on…', 'Is called', 'Change in the scale']}
            rows={[
              row('III or III7 (E7 in C)', 'V of vi', 'raise the 5th (G → G♯)'),
              row('II or II7 (D7 in C)', 'V of V', 'raise the 4th (F → F♯)'),
              row('VI or VI7 (A7 in C)', 'V of ii', 'raise the 1st over it (C → C♯)'),
              row('I7 (C7 in C)', 'V of IV', 'lower the 7th (B → B♭)'),
              row('♭VII (B♭ in C)', 'borrowed from minor', 'lower the 7th (B → B♭)'),
              row('iv (Fm in C)', 'borrowed from minor', 'lower the 6th (A → A♭)'),
              row('♭VI, ♭III (A♭, E♭ in C)', 'borrowed from minor', 'lower 3rd, 6th and 7th: play C minor'),
            ]}
          />
          <Tip>Easiest safe option: over an outside chord, play only its chord tones (an arpeggio), or simply hold a note it shares with the key.</Tip>
        </Chapter>

        {/* 9 ───────────────────────────────────────────── */}
        <Chapter id="blues" n={9} title="The blues: a special case">
          <p>
            A blues uses three dominant 7th chords, I7 IV7 V7 (A7 D7 E7 in A). Strictly, they don't fit any one major scale. But the blues has its own rule: <strong>the minor pentatonic of the home key works over all of them</strong>. Its minor 3rd (C) rubs against the major 3rd of A7 (C♯), and that rub <em>is</em> the blues sound.
          </p>
          <Chords chords={BLUES} />
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <Figure caption={`A minor pentatonic, box 1 (frets ${A_BOX1.lo}–${A_BOX1.hi}): the first blues scale to learn.`}>
              <ScaleNeck scale={A_PENT} maxFret={12} window={[A_BOX1.lo, A_BOX1.hi]} />
            </Figure>
            <Figure caption="Add the ♭5 (E♭, blue) for the blues scale. Slide through it; don't stop on it.">
              <ScaleNeck scale={A_BLUES} maxFret={12} changed={[pcOf('Eb')]} window={[A_BOX1.lo, A_BOX1.hi]} />
            </Figure>
          </div>
          <div className="flex flex-wrap gap-2">
            <Hear label="A minor pentatonic" onPlay={() => playScale(A_PENT.notes)} />
            <Hear label="A blues scale" onPlay={() => playScale(A_BLUES.notes)} />
            <Hear label="A7 D7 E7" onPlay={() => playChords(BLUES)} />
          </div>
          <Example title="Three levels of blues soloing">
            <ol className="list-decimal space-y-1 pl-5">
              <li><strong>A minor pentatonic</strong> over everything. Bend the C up a little towards C♯.</li>
              <li><strong>Mix in A major pentatonic</strong> (F♯ A B C♯ E) for a sweeter, country sound, especially over A7.</li>
              <li><strong>Follow each chord</strong>: A Mixolydian over A7, D Mixolydian over D7, E Mixolydian over E7. Land on each chord's 3rd: C♯, F♯, G♯.</li>
            </ol>
          </Example>
          <TryIt chords="A7 A7 D7 A7 E7 D7 A7 E7" onTry={onTry} label="Try a blues in the tool" />
        </Chapter>

        {/* 10 ──────────────────────────────────────────── */}
        <Chapter id="neck" n={10} title="Cover the whole fretboard">
          <p>
            One box covers about four frets. To use the whole neck, learn the scale in <strong>five boxes</strong>. They link up end to end: the top notes of one box are the bottom notes of the next. Here are the five boxes of G major / E minor pentatonic:
          </p>
          <BoxMap boxes={G_BOXES} label="The five boxes of E minor pentatonic along the neck" />
          <Figure caption={`Boxes 1 and 2 together (frets ${BOX1.lo + 12}–${BOX2.hi + 12}). The shared notes are the bridge: slide your hand up on any string to go from one box to the next.`}>
            <ScaleNeck scale={EM_PENT} maxFret={17} window={[BOX1.lo + 12, BOX2.hi + 12]} />
          </Figure>
          <Example title="Four ways to see the neck">
            <ul className="list-disc space-y-2 pl-5">
              <li><strong>Boxes (positions)</strong>: five hand positions, as above. Best place to start. In the tool, choose "One box" or "All 5 boxes".</li>
              <li><strong>Chord shapes inside the boxes (CAGED)</strong>: each box holds one of the open chord shapes C, A, G, E, D, moved up the neck. The amber dots below are the G chord's notes inside the G pentatonic: find a G chord shape in every box and you always know where your target notes are.</li>
              <li><strong>Three notes per string</strong>: for the full 7-note scale, three notes on each string. Longer stretches, but fast and even for runs.</li>
              <li><strong>Along one string</strong>: play the scale up a single string. Great for learning note names and sliding between boxes.</li>
            </ul>
          </Example>
          <Figure caption="The G chord's notes (amber) inside G major pentatonic, across the neck: one chord shape in each box.">
            <ScaleNeck scale={G_PENT} maxFret={15} chord={tonesOf(POP[0])} />
          </Figure>
          <Figure caption="G major, three notes per string, starting on G at fret 3.">
            <DotsNeck dots={patternDots('nps3', G_MAJOR, 15)} />
          </Figure>
          <Figure caption="G major along the low E string: the same notes, laid out in a line.">
            <DotsNeck dots={oneStringDots(G_MAJOR, 0, 15)} />
          </Figure>
          <Tip>One box a week is plenty. Each time you learn a new one, play a solo that uses only the new box and the one before it.</Tip>
        </Chapter>

        {/* 11 ──────────────────────────────────────────── */}
        <Chapter id="solo" n={11} title="From scale to solo">
          <p>Knowing the notes is half of it. These habits turn notes into music:</p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <Example title="Play short phrases">
              <p>Think in sentences: 3 to 6 notes, then a pause. Silence gives the listener time to hear what you played.</p>
            </Example>
            <Example title="Repeat, then change">
              <p>Play an idea, repeat it, then change one note or the rhythm. Repetition makes a solo memorable.</p>
            </Example>
            <Example title="Question and answer">
              <p>End one phrase on a "restless" note (the 2nd or 5th), the next on the root: it sounds like a question and its answer.</p>
            </Example>
            <Example title="Rhythm first">
              <p>Two notes with a strong rhythm beat ten notes played evenly. Try soloing with just two notes for a minute.</p>
            </Example>
            <Example title="Bend into chord tones">
              <p>Bend a scale note up to the next chord tone: in G, bend A up a whole step to B over the G chord.</p>
            </Example>
            <Example title="Use the whole range">
              <p>Start low and quiet, climb higher and louder through the solo, end on a strong chord tone.</p>
            </Example>
          </div>
          <p>
            The <Link to="/solos?tab=library" className="text-amber underline">Riffs & Solos library</Link> has ready-made licks in every key and position, and <Link to="/solos?tab=jam" className="text-amber underline">Jam</Link> plays a backing track with an example solo.
          </p>
        </Chapter>

        {/* 12 ──────────────────────────────────────────── */}
        <Chapter id="practice" n={12} title="A practice routine">
          <p>Use this with any song you put into the tool. 15 to 20 minutes a day beats two hours once a week.</p>
          <Table
            head={['When', 'What', 'Minutes']}
            rows={[
              row('Week 1', 'Find the key yourself, then check with the tool. Learn box 1 of the pentatonic. Play along with "Play the chords".', '15'),
              row('Week 2', 'Same box. Land on the root of each chord as it changes, then the 3rd.', '15'),
              row('Week 3', 'Add the two missing notes (full scale). Learn box 2 and slide between boxes 1 and 2.', '20'),
              row('Week 4', 'Handle the outside chords with approach 4. Short phrases, repeat and change.', '20'),
              row('Then', 'One new box each week until all five connect. Try a new song every week.', '20'),
            ]}
          />
          <Tip>Use the metronome tempo in the tool: start slow (60–70 BPM) and only speed up when it feels easy.</Tip>
        </Chapter>

        {/* 13 ──────────────────────────────────────────── */}
        <Chapter id="faq" n={13} title="Questions and common mistakes">
          {(
            [
              ['The tool shows two keys with similar scores. Which is right?', 'Usually a major key and its relative minor (same notes). Pick the one whose home chord sounds like the end of the song. For soloing, the notes are the same anyway.'],
              ['Can a song change key?', 'Yes, often in the chorus or for a last lift up a step. Enter each section separately (verse chords, then chorus chords) and see if the key changes.'],
              ['What are modes? Do I need them?', 'A mode is a scale played from a different home note: E minor is G major from E. Dorian, Mixolydian and the rest are the same idea. The tool names the mode when it helps (like "A Mixolydian over A7"), but you can always think "the key\'s scale with one note changed".'],
              ['My song uses only power chords (G5 C5 D5).', 'Power chords have no 3rd, so both major and minor scales fit. Try the minor pentatonic first (rock sound), then the major one, and let your ear choose.'],
              ['Mistake: running up and down the scale', 'Scales are a map, not a melody. Use the practice steps: short phrases, chord tones, space.'],
              ['Mistake: always starting on the root', 'Start phrases on other notes too (the 3rd, the 5th). End on the root for a feeling of rest.'],
              ['Mistake: ignoring the outside chord', 'One clash over an outside chord can spoil a solo. Look for blue notes in the tool and change that note just for that chord.'],
              ['Does this work in other tunings?', 'The notes are the same; only where they are on the neck changes. The fretboards here use standard tuning.'],
            ] as const
          ).map(([q, a]) => (
            <details key={q} className="rounded-lg border border-line bg-panel-2 p-3">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-cream/90">{a}</p>
            </details>
          ))}
        </Chapter>

        {/* 14 ──────────────────────────────────────────── */}
        <Chapter id="glossary" n={14} title="Words used in this guide">
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {(
              [
                ['Key', 'The scale a song is built on, named after its home note (G major, E minor).'],
                ['Tonic / home', 'The first note of the key and its chord: where the music rests.'],
                ['Scale', 'A set of notes in order, used for melodies and solos.'],
                ['Pentatonic', 'A 5-note scale with no half steps: the safest scale for soloing.'],
                ['Chord tones', 'The notes of the chord playing right now: root, 3rd, 5th (and 7th).'],
                ['Root', 'The note a chord or scale is named after.'],
                ['Roman numerals', 'A chord\'s place in the key: I is home, V is five notes up. Capitals = major, lower case = minor.'],
                ['Relative minor', 'The minor key with the same notes as a major key, three frets lower.'],
                ['Secondary dominant', 'A major or 7th chord that is the V of another chord in the key (E7 → Am in C).'],
                ['Borrowed chord', 'A chord taken from the parallel key, e.g. from C minor into C major.'],
                ['Box / position', 'A pattern of the scale that fits under the hand, about four frets wide.'],
                ['Half step', 'One fret. A whole step is two frets.'],
              ] as const
            ).map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold text-amber">{t}</dt>
                <dd className="text-cream/90">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="pt-2">
            <TryIt chords="G D Em C" onTry={onTry} label="Ready? Open the tool" />
          </div>
        </Chapter>
      </div>
    </div>
  )
}
