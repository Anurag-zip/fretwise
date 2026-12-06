import { useSearchParams } from 'react-router-dom'
import { BookOpenText, Library, Radio, type LucideIcon } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import GuideView from '../components/solos/GuideView'
import JamView from '../components/solos/JamView'
import LibraryView from '../components/solos/LibraryView'
import { GUIDE } from '../course/soloGuide'
import { BACKINGS } from '../theory/jam'

type TabId = 'guide' | 'jam' | 'library'

const TABS: { id: TabId; label: string; icon: LucideIcon; blurb: string }[] = [
  { id: 'guide', label: 'Guide', icon: BookOpenText, blurb: `${GUIDE.length} chapters on designing solos and riffs` },
  { id: 'jam', label: 'Backing tracks', icon: Radio, blurb: `${BACKINGS.length} progressions in any key: what to play, and where` },
  { id: 'library', label: 'Lick library', icon: Library, blurb: 'Thousands of licks and riffs, searchable, with tab' },
]

/** Riffs & Solos: how to design solos and riffs, what to play over a backing track, and a lick library. */
export default function Solos() {
  const [params, setParams] = useSearchParams()
  const tab = TABS.find((t) => t.id === params.get('tab'))?.id ?? 'guide'

  return (
    <div>
      <PageHeader
        title="Riffs & Solos"
        subtitle="How solos and riffs are designed, what to play over any backing track (pick a progression and a key, and get the scales, the notes to land on, the tab and an example solo), and a searchable library of licks in every key and position."
      />
      <div className="mb-5 grid gap-2 sm:grid-cols-3" role="tablist">
        {TABS.map(({ id, label, icon: Icon, blurb }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams(new URLSearchParams({ tab: id }))}
            className={`card flex items-start gap-3 p-3 text-left transition ${tab === id ? 'border-amber bg-amber/5' : 'hover:border-amber/50'}`}
          >
            <Icon size={20} className="mt-0.5 shrink-0 text-amber" />
            <span>
              <span className={`block font-display text-lg ${tab === id ? 'text-amber' : ''}`}>{label}</span>
              <span className="block text-xs text-muted">{blurb}</span>
            </span>
          </button>
        ))}
      </div>
      {tab === 'guide' && <GuideView />}
      {tab === 'jam' && <JamView />}
      {tab === 'library' && <LibraryView />}
    </div>
  )
}
