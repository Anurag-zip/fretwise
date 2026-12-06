import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { GuitarNav } from '../components/guitar/GuitarUI'
import { FilterBar, LoadingSyllabus, ProgressBar, TopicRow } from '../components/TheoryUI'
import { LIBRARY_SECTIONS } from '../course/guitarPath'
import { hasFilters, matches, progressOf, sectionTopics } from '../course/syllabus'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { useSyllabus, useTopicFilters } from '../state/syllabus'

/** The Guitar Knowledge Library: syllabus sections AH–AR, grouped and searchable. */
export default function GuitarLibrary() {
  const idx = useSyllabus()
  const { user } = useAuth()
  const { statusOf } = useProgress(user!.uid)
  const { filters, set, clear } = useTopicFilters()
  const { hash } = useLocation()
  const ready = Boolean(idx && idx !== 'error')

  useEffect(() => {
    if (ready && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' })
  }, [ready, hash])

  if (!idx || idx === 'error') return <LoadingSyllabus failed={idx === 'error'} />
  const sections = idx.sections.filter((s) => LIBRARY_SECTIONS.includes(s.id))
  const all = sections.flatMap(sectionTopics)
  const p = progressOf(all, statusOf)
  const filtering = hasFilters(filters)
  const anyShown = all.some((t) => matches(t, filters, statusOf))

  return (
    <div>
      <GuitarNav />
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-tight sm:text-4xl">Guitar Knowledge Library</h1>
          <p className="mt-1 max-w-2xl text-muted">
            {all.length} topics in {sections.length} sections: the instrument, technique, styles, gear and more. Every topic has an explanation, a diagram and links to the Guitar Path steps that use it.
          </p>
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
      </header>

      <FilterBar filters={filters} set={set} clear={clear} searchPlaceholder={`Search ${all.length} guitar topics…`} />

      <div className="mt-4 space-y-6">
        {sections.map((section) => {
          const visible = section.subheadings.filter((h) => !filtering || h.topics.some((t) => matches(t, filters, statusOf)))
          if (!visible.length) return null
          return (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-2 flex items-baseline gap-2 font-display text-2xl">
                <span className="font-mono text-sm text-muted">{section.id}</span> {section.title}
              </h2>
              <div className="space-y-3">
                {visible.map((h) => {
                  const shown = h.topics.filter((t) => matches(t, filters, statusOf))
                  const hp = progressOf(h.topics, statusOf)
                  return (
                    <details key={h.id} id={h.id} open={filtering || undefined} className="card group scroll-mt-24 p-2">
                      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2 hover:bg-panel-2">
                        <ChevronRight size={16} className="shrink-0 text-muted transition group-open:rotate-90" />
                        <span className="font-mono text-xs text-muted">{h.id}</span>
                        <span className="flex-1 font-display text-lg">{h.title}</span>
                        <span className="text-xs text-muted">
                          {filtering ? `${shown.length} of ${h.topics.length}` : `${hp.done}/${hp.total} done`}
                        </span>
                      </summary>
                      <div className="mt-1 border-t border-line pt-1">
                        {shown.map((t) => (
                          <TopicRow key={t.id} topic={t} status={statusOf(t.id)} to={`/guitar/library/${t.id}`} />
                        ))}
                      </div>
                    </details>
                  )
                })}
              </div>
            </section>
          )
        })}
        {!anyShown && <p className="py-10 text-center text-muted">No topics match the filters.</p>}
      </div>
    </div>
  )
}
