import { useEffect } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Trophy } from 'lucide-react'
import { FilterBar, LoadingSyllabus, ProgressBar, TopicRow } from '../components/TheoryUI'
import { sectionPractice } from '../course/practice'
import { getSection, hasFilters, matches, progressOf, sectionTopics } from '../course/syllabus'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { useSyllabus, useTopicFilters } from '../state/syllabus'

export default function TheorySection() {
  const { sectionId = '' } = useParams()
  const idx = useSyllabus()
  const { user } = useAuth()
  const { statusOf } = useProgress(user!.uid)
  const { filters, set, clear } = useTopicFilters()
  const { search, hash } = useLocation()
  const ready = Boolean(idx && idx !== 'error')

  // jump to a sub-heading (#F.2) once the syllabus has loaded
  useEffect(() => {
    if (ready && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' })
  }, [ready, hash])

  if (!idx || idx === 'error') return <LoadingSyllabus failed={idx === 'error'} />
  const section = getSection(idx, sectionId)
  if (!section) return <Navigate to="/theory" replace />

  const topics = sectionTopics(section)
  const p = progressOf(topics, statusOf)
  const filtering = hasFilters(filters)
  const i = idx.sections.indexOf(section)
  const prev = idx.sections[i - 1]
  const next = idx.sections[i + 1]

  return (
    <div>
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
        <Link to={`/theory${search}`} className="hover:text-cream">
          Music Theory
        </Link>
        <ChevronRight size={14} />
        <span className="text-cream">Section {section.id}</span>
      </nav>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid h-12 min-w-12 place-items-center rounded-xl bg-panel-2 px-2 font-mono text-xl font-bold text-amber">{section.id}</span>
          <div>
            <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{section.title}</h1>
            <p className="mt-1 text-muted">
              {section.subheadings.length} sub-heading{section.subheadings.length === 1 ? '' : 's'} · {topics.length} topics
            </p>
          </div>
        </div>
        <div className="w-full sm:w-64">
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>
              {p.done} of {p.total} done
            </span>
            <span>{p.pct}%</span>
          </div>
          <ProgressBar pct={p.pct} />
        </div>
      </div>

      <FilterBar filters={filters} set={set} clear={clear} searchPlaceholder={`Search ${topics.length} topics in this section…`} />

      <div className="mt-4 space-y-3">
        {section.subheadings.map((h) => {
          const shown = h.topics.filter((t) => matches(t, filters, statusOf))
          if (filtering && !shown.length) return null
          const hp = progressOf(h.topics, statusOf)
          return (
            <details key={h.id} id={h.id} open className="card group scroll-mt-24 p-2">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2 hover:bg-panel-2">
                <ChevronRight size={16} className="shrink-0 text-muted transition group-open:rotate-90" />
                <span className="font-mono text-xs text-muted">{h.id}</span>
                <span className="flex-1 font-display text-lg">{h.title}</span>
                <span className="hidden text-xs text-muted sm:inline">
                  {filtering ? `${shown.length} of ${h.topics.length} · ` : ''}
                  {hp.done}/{hp.total} done
                </span>
              </summary>
              <div className="mt-1 border-t border-line pt-1">
                {shown.map((t) => (
                  <TopicRow key={t.id} topic={t} status={statusOf(t.id)} />
                ))}
              </div>
            </details>
          )
        })}
        {filtering && !topics.some((t) => matches(t, filters, statusOf)) && <p className="py-10 text-center text-muted">No topics in this section match the filters.</p>}
      </div>

      <SectionActivity sectionId={section.id} title={section.title} done={p.done === p.total} />

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link to={`/theory/${prev.id}${search}`} className="btn-ghost">
            <ArrowLeft size={14} /> {prev.id} · {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/theory/${next.id}${search}`} className="btn-ghost">
            {next.id} · {next.title} <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </div>
  )
}

/** The capstone activity that closes a section: what to play once its topics are learned. */
function SectionActivity({ sectionId, title, done }: { sectionId: string; title: string; done: boolean }) {
  const { capstone, links } = sectionPractice(sectionId)
  return (
    <section className="card mt-6 border-sage/40 bg-sage/5 p-5">
      <div className="label mb-1 flex items-center gap-1.5">
        <Trophy size={13} className="text-sage" /> Section activity{done ? ' · section complete!' : ''}
      </div>
      <h2 className="mb-1 font-display text-2xl">{capstone.title}</h2>
      <p className="mb-3 text-sm text-muted">Finished “{title}”? Prove it on the guitar: complete this activity before moving on.</p>
      <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed marker:text-sage">
        {capstone.tasks.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="chip text-sm">
            {l.label} →
          </Link>
        ))}
      </div>
    </section>
  )
}
