// Step 1 of the Chords → scales tool: type the chords, tap them in, or start from an example.

import { useState } from 'react'
import { AlertTriangle, Delete, Minus, Plus, Trash2 } from 'lucide-react'
import { chordName, type ParsedChord } from '../../theory/derive'
import { fmt, ROOTS } from '../../theory/notes'

const EXAMPLES: { label: string; chords: string; note: string }[] = [
  { label: 'Pop', chords: 'G D Em C', note: 'The four-chord song: all in one key' },
  { label: 'Minor', chords: 'Am F C G', note: 'Same chords, but A minor feels like home' },
  { label: 'Blues', chords: 'A7 A7 D7 A7 E7 D7 A7 E7', note: 'A 12-bar blues, shortened' },
  { label: 'Rock', chords: 'E D A E', note: 'A borrowed ♭VII chord (D in E)' },
  { label: 'Outside chord', chords: 'C E7 Am F', note: 'E7 brings in a note from outside C major' },
  { label: 'Spanish', chords: 'Am G F E', note: 'The major E chord in a minor key' },
  { label: 'Ballad', chords: 'C Am F G', note: 'The 50s progression' },
  { label: 'Jazz', chords: 'Dm7 G7 Cmaj7', note: 'The ii–V–I' },
]

const QUALITIES: { suffix: string; hint: string }[] = [
  { suffix: '', hint: 'major' },
  { suffix: 'm', hint: 'minor' },
  { suffix: '7', hint: '' },
  { suffix: 'maj7', hint: '' },
  { suffix: 'm7', hint: '' },
  { suffix: '5', hint: 'power' },
  { suffix: 'sus4', hint: '' },
  { suffix: 'dim', hint: '' },
]

interface Props {
  text: string
  chords: ParsedChord[]
  unknown: string[]
  capo: number
  onText: (text: string) => void
  onCapo: (capo: number) => void
}

export default function ChordInput({ text, chords, unknown, capo, onText, onCapo }: Props) {
  const [root, setRoot] = useState('G')
  const add = (suffix: string) => onText(`${text.trim()} ${root}${suffix}`.trim())
  const removeLast = () => onText(text.trim().split(/[\s,;|]+/).slice(0, -1).join(' '))

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="derive-chords" className="label">Type the chords of your song</label>
        <div className="flex gap-2">
          <input
            id="derive-chords"
            className="min-w-0 flex-1 rounded-xl border border-line bg-panel-2 px-4 py-3 font-mono text-lg text-cream outline-none placeholder:text-muted/60 focus:border-amber"
            value={text}
            onChange={(e) => onText(e.target.value)}
            placeholder="e.g. G, D, Em, C"
            autoComplete="off"
            spellCheck={false}
          />
          {text && (
            <button className="btn-ghost" onClick={() => onText('')} aria-label="Clear the chords">
              <Trash2 size={16} /> <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
        <p className="mt-1.5 text-xs text-muted">Separate them with spaces or commas, in the order the song plays them. Write sharps as # and flats as b: F#m, Bb7, C/G.</p>
      </div>

      {chords.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Chords understood">
          <span className="text-xs text-muted">Understood:</span>
          {chords.map((c, i) => (
            <span key={i} className="rounded-lg border border-sage/40 bg-sage/10 px-2 py-0.5 font-semibold text-sage">
              {chordName(c)}
            </span>
          ))}
        </div>
      )}
      {unknown.length > 0 && (
        <p className="flex items-start gap-2 rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <span>
            Not a chord I know, so it is skipped: <strong>{unknown.join(', ')}</strong>. Check the spelling (e.g. <code>F#m</code>, <code>Bb</code>, <code>Cmaj7</code>).
          </span>
        </p>
      )}

      <details className="rounded-xl border border-line bg-panel-2/50 p-3" open={!text}>
        <summary className="cursor-pointer text-sm font-semibold">Or tap the chords in</summary>
        <div className="mt-3 space-y-2">
          <div className="flex flex-wrap gap-1" role="group" aria-label="Root note">
            {ROOTS.map((r) => (
              <button key={r} className={`chip min-w-10 ${root === r ? 'chip-on' : ''}`} onClick={() => setRoot(r)} aria-pressed={root === r}>
                {fmt(r)}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1" role="group" aria-label="Add a chord">
            {QUALITIES.map((q) => (
              <button key={q.suffix} className="chip inline-flex items-center gap-1" onClick={() => add(q.suffix)} title={`Add ${fmt(root)}${q.suffix}`}>
                <Plus size={12} /> {fmt(root) + q.suffix}
                {q.hint && <span className="text-xs text-muted">{q.hint}</span>}
              </button>
            ))}
            {chords.length > 0 && (
              <button className="chip inline-flex items-center gap-1" onClick={removeLast}>
                <Delete size={12} /> Remove last
              </button>
            )}
          </div>
        </div>
      </details>

      <div>
        <div className="label">Or start from an example</div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLES.map((e) => (
            <button
              key={e.label}
              className={`rounded-xl border p-2.5 text-left transition hover:border-amber/60 ${text === e.chords ? 'border-amber bg-amber/10' : 'border-line bg-panel-2'}`}
              onClick={() => onText(e.chords)}
            >
              <div className="text-xs uppercase tracking-wider text-amber">{e.label}</div>
              <div className="font-mono text-sm font-semibold">{e.chords.split(' ').map(fmt).join(' ')}</div>
              <div className="text-xs text-muted">{e.note}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-panel-2/50 p-3">
        <div>
          <div className="text-sm font-semibold">Capo or transpose</div>
          <div className="text-xs text-muted">Song sheet says "capo 2"? Type the chord shapes and set 2: you get the scales for what really sounds.</div>
        </div>
        <div className="ml-auto flex items-center rounded-lg border border-line">
          <button className="p-2 text-muted hover:text-cream disabled:opacity-30" onClick={() => onCapo(capo - 1)} disabled={capo <= -11} aria-label="Down a half step">
            <Minus size={14} />
          </button>
          <span className="w-20 text-center font-mono text-sm">{capo === 0 ? 'none' : capo > 0 ? `capo ${capo}` : `${capo}`}</span>
          <button className="p-2 text-muted hover:text-cream disabled:opacity-30" onClick={() => onCapo(capo + 1)} disabled={capo >= 11} aria-label="Up a half step">
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
