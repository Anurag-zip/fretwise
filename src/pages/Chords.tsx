import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Info, Search, Volume2 } from 'lucide-react'
import guitarDb from '@tombatossals/chords-db/lib/guitar.json'
import ChordDiagram, { type Voicing } from '../components/ChordDiagram'
import Fretboard from '../components/Fretboard'
import Modal from '../components/Modal'
import { PageHeader } from '../components/Layout'
import { strum } from '../audio/engine'
import { chordNotes, chordTypeBySuffix, slashInfo, type ChordCategory } from '../theory/chords'
import { ROOTS, degreeSemis, fmt, fmtDegree, intervalName, mod, pcOf } from '../theory/notes'
import { allNotes } from '../theory/patterns'
import { tuningById, tuningMidis } from '../theory/tunings'

interface DbChord {
  key: string
  suffix: string
  positions: Voicing[]
}
const db = guitarDb as unknown as { chords: Record<string, DbChord[]> }

const CATEGORIES: (ChordCategory | 'All')[] = ['All', 'Triads', 'Suspended', 'Sixths & added', 'Sevenths', 'Extended', 'Altered', 'Slash']

function info(root: string, suffix: string) {
  const t = chordTypeBySuffix(suffix)
  if (t) return { ...t, category: t.category }
  return { ...slashInfo(root, suffix), suffix, category: 'Slash' as ChordCategory }
}

export default function Chords() {
  const [params, setParams] = useSearchParams()
  const root = ROOTS.includes(params.get('root') ?? '') ? params.get('root')! : 'C'
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<DbChord | null>(null)

  const list = useMemo(() => {
    const chords = db.chords[root.replace('#', 'sharp')] ?? []
    return chords
      .map((c) => ({ c, i: info(root, c.suffix) }))
      .filter(({ i }) => cat === 'All' || i.category === cat)
      .filter(({ c, i }) => !q || `${root}${i.symbol} ${i.name} ${c.suffix}`.toLowerCase().includes(q.toLowerCase()))
  }, [root, cat, q])

  return (
    <div>
      <PageHeader title="Chord library" subtitle={`${Object.values(db.chords).flat().length} chords · ${Object.values(db.chords).flat().reduce((n, c) => n + c.positions.length, 0)} voicings in standard tuning. Tap ⓘ to learn how any chord is built.`} />

      <div className="card mb-5 grid gap-4 p-4">
        <div>
          <span className="label">Root</span>
          <div className="flex flex-wrap gap-1.5">
            {ROOTS.map((r) => (
              <button key={r} className={`chip min-w-10 ${r === root ? 'chip-on' : ''}`} onClick={() => setParams({ root: r }, { replace: true })}>
                {fmt(r)}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${cat === c ? 'chip-on' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
          <label className="relative ml-auto">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search e.g. m7, sus, Hendrix…" className="select w-64 pl-8" />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map(({ c, i }) => (
          <ChordCard key={c.suffix} root={root} chord={c} symbol={i.symbol} name={i.name} onInfo={() => setOpen(c)} />
        ))}
        {!list.length && <p className="col-span-full text-muted">No chords match.</p>}
      </div>

      {open && <ChordInfo root={root} chord={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

function ChordCard({ root, chord, symbol, name, onInfo }: { root: string; chord: DbChord; symbol: string; name: string; onInfo: () => void }) {
  const [i, setI] = useState(0)
  const v = chord.positions[i]
  return (
    <div className="card flex flex-col items-center p-3">
      <div className="flex w-full items-start justify-between">
        <div>
          <div className="font-display text-xl leading-tight">
            {fmt(root)}
            {chord.suffix.includes('/') ? chord.suffix.replace('m/', 'm/') : symbol}
          </div>
          <div className="text-[11px] text-muted">{name}</div>
        </div>
        <button onClick={onInfo} className="text-muted hover:text-amber" aria-label={`About ${root}${symbol}`}>
          <Info size={18} />
        </button>
      </div>
      <button onClick={() => strum(v.midi)} className="mt-1" aria-label="Play chord">
        <ChordDiagram v={v} />
      </button>
      <div className="flex w-full items-center justify-between text-xs text-muted">
        <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded p-1 hover:text-cream disabled:opacity-30" aria-label="Previous voicing">
          <ChevronLeft size={16} />
        </button>
        <button onClick={() => strum(v.midi)} className="flex items-center gap-1 hover:text-amber">
          <Volume2 size={14} /> {i + 1}/{chord.positions.length}
        </button>
        <button disabled={i === chord.positions.length - 1} onClick={() => setI(i + 1)} className="rounded p-1 hover:text-cream disabled:opacity-30" aria-label="Next voicing">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

function ChordInfo({ root, chord, onClose }: { root: string; chord: DbChord; onClose: () => void }) {
  const i = info(root, chord.suffix)
  const notes = chordNotes(root, i.formula)
  const slashBass = chord.suffix.includes('/') ? chord.suffix.split('/')[1] : null
  const tuning = tuningMidis(tuningById('standard'))
  const pcs = new Set(i.formula.map((l) => mod(pcOf(root) + degreeSemis(l), 12)))
  if (slashBass) pcs.add(pcOf(slashBass))
  const dots = allNotes(tuning, pcs, 15).map((n) => {
    const pc = mod(n.midi, 12)
    const idx = i.formula.findIndex((l) => mod(pcOf(root) + degreeSemis(l), 12) === pc)
    return { string: n.string, fret: n.fret, label: idx >= 0 ? fmtDegree(i.formula[idx]) : 'B', kind: (pc === pcOf(root) ? 'root' : 'chord') as 'root' | 'chord' }
  })
  return (
    <Modal open onClose={onClose} title={`${fmt(root)}${slashBass ? chord.suffix : i.symbol} — ${i.name}`}>
      <div className="space-y-4 text-sm leading-relaxed">
        <div className="flex flex-wrap gap-2">
          {i.formula.map((l, k) => (
            <div key={l} className="rounded-xl border border-line bg-panel-2 px-3 py-2 text-center">
              <div className={`text-lg font-bold ${k === 0 ? 'text-coral' : ''}`}>{fmt(notes[k])}</div>
              <div className="font-mono text-xs text-amber">{fmtDegree(l)}</div>
              <div className="text-[10px] text-muted">{intervalName(l)}</div>
            </div>
          ))}
          {slashBass && (
            <div className="rounded-xl border border-amber/50 bg-panel-2 px-3 py-2 text-center">
              <div className="text-lg font-bold">{fmt(slashBass)}</div>
              <div className="font-mono text-xs text-amber">bass</div>
            </div>
          )}
        </div>
        <p><strong className="text-amber">How it’s formed:</strong> {i.built}</p>
        <p><strong className="text-amber">Sound & use:</strong> {i.sound}</p>
        <p className="text-muted">Formula: <span className="font-mono text-cream">{i.formula.map(fmtDegree).join(' – ')}</span>. Every {i.name.toLowerCase()} uses this same formula — move the root and the shape follows.</p>
        <div>
          <span className="label">All chord tones on the neck (frets 0–15)</span>
          <Fretboard tuning={tuning} stringNames={['E', 'A', 'D', 'G', 'B', 'e']} maxFret={15} dots={dots} />
        </div>
        <div>
          <span className="label">All voicings</span>
          <div className="flex flex-wrap gap-2">
            {chord.positions.map((v, k) => (
              <button key={k} onClick={() => strum(v.midi)} className="rounded-xl border border-line bg-panel-2 hover:border-amber/60">
                <ChordDiagram v={v} size={120} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}

