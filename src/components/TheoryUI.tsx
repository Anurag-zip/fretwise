import { Link } from 'react-router-dom'
import { Guitar, Search, Star, X } from 'lucide-react'
import { IMPORTANCE_LABELS, STATUS_LABELS, TOPIC_LEVELS, hasFilters, type Importance, type Status, type Topic, type TopicFilters, type TopicLevel } from '../course/syllabus'

const LEVEL_STYLE: Record<TopicLevel, string> = {
  Beginner: 'border-sage/40 text-sage',
  Intermediate: 'border-sky/40 text-sky',
  Advanced: 'border-amber/40 text-amber',
  Expert: 'border-rose/40 text-rose',
}
const STATUS_STYLE: Record<Status, string> = {
  'not-started': 'border border-muted/60 bg-transparent',
  learning: 'bg-amber',
  done: 'bg-sage',
}

export function ImportanceStars({ importance }: { importance: Importance }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-px" title={IMPORTANCE_LABELS[importance]} aria-label={IMPORTANCE_LABELS[importance]}>
      {[1, 2, 3].map((i) => (
        <Star key={i} size={12} className={i <= importance ? 'fill-amber text-amber' : 'text-line'} />
      ))}
    </span>
  )
}

export function LevelBadge({ level }: { level: TopicLevel }) {
  return <span className={`shrink-0 rounded-full border px-2 py-px text-[10px] font-semibold uppercase tracking-wide ${LEVEL_STYLE[level]}`}>{level}</span>
}

export function GuitarMark({ withLabel }: { withLabel?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-coral" title="Guitar-relevant" aria-label="Guitar-relevant">
      <Guitar size={13} />
      {withLabel ? <span className="text-xs font-semibold">Guitar ✓</span> : '✓'}
    </span>
  )
}

export function StatusDot({ status }: { status: Status }) {
  return <span className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${STATUS_STYLE[status]}`} title={STATUS_LABELS[status]} aria-label={STATUS_LABELS[status]} />
}

export function ProgressBar({ pct, className = '' }: { pct: number; className?: string }) {
  return (
    <div className={`h-1.5 overflow-hidden rounded-full bg-panel-2 ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full bg-amber transition-all" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** One topic in a list: id, title, stars, level, guitar mark, status. */
export function TopicRow({ topic, status, context, to }: { topic: Topic; status: Status; context?: string; to?: string }) {
  return (
    <Link to={to ?? `/theory/topic/${topic.id}`} className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-panel-2">
      <StatusDot status={status} />
      <span className="w-14 shrink-0 font-mono text-xs text-muted">{topic.id}</span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm ${status === 'done' ? 'text-muted' : ''}`}>{topic.title}</span>
        {context && <span className="block truncate text-[11px] text-muted">{context}</span>}
      </span>
      {topic.guitar && <GuitarMark />}
      <span className="hidden sm:inline-flex">
        <LevelBadge level={topic.level} />
      </span>
      <ImportanceStars importance={topic.importance} />
    </Link>
  )
}

const toggle = <T,>(list: T[] | undefined, v: T) => ((list ?? []).includes(v) ? (list ?? []).filter((x) => x !== v) : [...(list ?? []), v])

/** Search box + importance / level / guitar / status filters. */
export function FilterBar({ filters, set, clear, searchPlaceholder = 'Search topics…' }: { filters: TopicFilters; set: (p: Partial<TopicFilters>) => void; clear: () => void; searchPlaceholder?: string }) {
  return (
    <div className="card space-y-3 p-4">
      <label className="relative block">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={filters.query ?? ''}
          onChange={(e) => set({ query: e.target.value })}
          placeholder={searchPlaceholder}
          className="select pl-9"
          aria-label="Search topics"
        />
      </label>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <FilterGroup label="Importance">
          {([3, 2, 1, 0] as Importance[]).map((i) => (
            <button key={i} className={`chip ${filters.importance?.includes(i) ? 'chip-on' : ''}`} onClick={() => set({ importance: toggle(filters.importance, i) })}>
              {IMPORTANCE_LABELS[i]}
            </button>
          ))}
        </FilterGroup>
        <FilterGroup label="Level">
          {TOPIC_LEVELS.map((l) => (
            <button key={l} className={`chip ${filters.levels?.includes(l) ? 'chip-on' : ''}`} onClick={() => set({ levels: toggle(filters.levels, l) })}>
              {l}
            </button>
          ))}
        </FilterGroup>
        <FilterGroup label="Status">
          {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
            <button key={s} className={`chip inline-flex items-center gap-1.5 ${filters.statuses?.includes(s) ? 'chip-on' : ''}`} onClick={() => set({ statuses: toggle(filters.statuses, s) })}>
              <StatusDot status={s} /> {STATUS_LABELS[s]}
            </button>
          ))}
        </FilterGroup>
        <FilterGroup label="Guitar">
          <button className={`chip inline-flex items-center gap-1.5 ${filters.guitarOnly ? 'chip-on' : ''}`} onClick={() => set({ guitarOnly: !filters.guitarOnly })}>
            <Guitar size={12} /> Guitar-relevant only
          </button>
        </FilterGroup>
        {hasFilters(filters) && (
          <button className="ml-auto self-end text-xs text-muted hover:text-cream" onClick={clear}>
            <X size={12} className="inline" /> Clear filters
          </button>
        )}
      </div>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

export function LoadingSyllabus({ failed }: { failed?: boolean }) {
  return failed ? (
    <p className="py-20 text-center text-muted">Couldn’t load the syllabus. Refresh the page to try again.</p>
  ) : (
    <div className="space-y-3 py-6" aria-busy="true">
      <div className="h-8 w-64 animate-pulse rounded bg-panel-2" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded bg-panel-2" />
      <div className="grid gap-3 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="card h-24 animate-pulse" />
        ))}
      </div>
    </div>
  )
}
