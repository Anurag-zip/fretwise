import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BookOpen, Wand2 } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import DeriveTool, { type NeckView } from '../components/derive/DeriveTool'
import DeriveGuide from '../components/derive/DeriveGuide'
import { ALL_KEYS, type ApproachId } from '../theory/derive'
import type { SoloStyle } from '../theory/deriveSolo'

const APPROACHES: ApproachId[] = ['pentatonic', 'key-scale', 'targets', 'follow', 'chord-pent']
const VIEWS: NeckView[] = ['neck', 'box', 'boxes', 'chords']
const SPEEDS: SoloStyle[] = ['melodic', 'fast', 'shred']
const DEFAULT_CHORDS = 'G D Em C'

const TABS = [
  { id: 'tool', label: 'Find my scales', icon: Wand2 },
  { id: 'guide', label: 'Guide: how it works', icon: BookOpen },
] as const

/** Chords → scales: enter a song's chords, get the key, the scales in order and where to play them. */
export default function Derive() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'guide' ? 'guide' : 'tool'
  const chapter = params.get('ch')

  const set = (patch: Record<string, string | null>) => {
    const p = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === null) p.delete(k)
      else p.set(k, v)
    }
    setParams(p, { replace: true })
  }

  // jump to a guide chapter when one is asked for
  useEffect(() => {
    if (tab !== 'guide' || !chapter) return
    requestAnimationFrame(() => document.getElementById(`learn-${chapter}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [tab, chapter])

  const capo = Math.max(-11, Math.min(11, Math.trunc(Number(params.get('t') ?? 0)) || 0))
  const key = ALL_KEYS.find((k) => k.tonic === params.get('key') && k.mode === params.get('mode')) ?? null
  const approach = APPROACHES.find((a) => a === params.get('approach')) ?? 'pentatonic'
  const view = VIEWS.find((v) => v === params.get('view')) ?? 'neck'
  const box = Math.max(0, Math.min(4, Math.trunc(Number(params.get('box') ?? 0)) || 0))
  const beats = [2, 4, 8].find((b) => String(b) === params.get('beats')) ?? 4

  const tryChords = (chords: string) => {
    setParams(new URLSearchParams({ chords }), { replace: false })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <PageHeader
        title="Chords → scales"
        subtitle="Type the chords of any song. You get its key, which scale to solo with over each chord (in the song's order), and where those notes are on the fretboard. New to this? Read the guide first: it explains every step with diagrams."
      />

      <div className="mb-5 flex gap-1 rounded-xl border border-line bg-panel p-1 sm:inline-flex" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === id ? 'bg-amber text-ink' : 'text-muted hover:text-cream'}`}
            onClick={() => set({ tab: id === 'tool' ? null : id, ch: null })}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'tool' ? (
        <DeriveTool
          state={{ text: params.get('chords') ?? DEFAULT_CHORDS, capo, key, approach, view, box, labels: params.get('labels') === 'degrees' ? 'degrees' : 'notes', beats, speed: SPEEDS.find((s) => s === params.get('speed')) ?? 'melodic' }}
          set={set}
          onGuide={(ch) => {
            set({ tab: 'guide', ch })
          }}
        />
      ) : (
        <DeriveGuide onTry={tryChords} />
      )}
    </div>
  )
}
