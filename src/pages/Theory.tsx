import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { FilterBar, GuitarMark, ImportanceStars, LevelBadge, LoadingSyllabus, ProgressBar, TopicRow } from '../components/TheoryUI'
import { IMPORTANCE_LABELS, counts, hasFilters, matches, nextUp, progressOf, sectionTopics } from '../course/syllabus'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { useSyllabus, useTopicFilters } from '../state/syllabus'

const PAGE = 60

export default function Theory() {
  const idx = useSyllabus()
  const { user } = useAuth()
  const { statusOf } = useProgress(user!.uid)
  const { filters, set, clear } = useTopicFilters()
  const { search } = useLocation()
  const [limit, setLimit] = useState(PAGE)

  if (!idx || idx === 'error') return <LoadingSyllabus failed={idx === 'error'} />

  const c = counts(idx)
  const overall = progressOf(
    idx.entries.map((e) => e.topic),
    statusOf,
  )
  const learning = idx.entries.filter((e) => statusOf(e.topic.id) === 'learning').length
  const next = nextUp(idx, statusOf)
  const filtering = hasFilters(filters)
  const results = filtering ? idx.entries.filter((e) => matches(e.topic, filters, statusOf)) : []
  const setFilters: typeof set = (p) => {
    setLimit(PAGE)
    set(p)
  }

  return (
    <div>
      <PageHeader
        title="Music Theory"
        subtitle={`The complete syllabus: ${c.sections} sections, ${c.subheadings} sub-headings and ${c.topics.toLocaleString()} topics, from the physics of sound to jazz harmony, Indian ragas and guitar technique.`}
      />

      <div className="mb-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <section className="card p-5">
          <div className="label">Your progress</div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-4xl">{overall.pct}%</span>
            <span className="text-sm text-muted">
              {overall.done.toLocaleString()} of {overall.total.toLocaleString()} topics done · {learning} learning
            </span>
          </div>
          <ProgressBar pct={overall.pct} className="mt-3" />
          <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              ['Sections', c.sections],
              ['Sub-headings', c.subheadings],
              ['Topics', c.topics.toLocaleString()],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-panel-2 py-2">
                <dd className="font-display text-xl">{v}</dd>
                <dt className="text-[11px] uppercase tracking-widest text-muted">{k}</dt>
              </div>
            ))}
          </dl>
        </section>

        {next ? (
          <Link to={`/theory/topic/${next.topic.id}`} className="card group relative overflow-hidden p-5 transition hover:border-amber/50">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber/10 blur-2xl" />
            <div className="label flex items-center gap-1.5">
              <Sparkles size={12} className="text-amber" /> Next up
            </div>
            <h2 className="font-display text-2xl group-hover:text-amber">{next.topic.title}</h2>
            <p className="mt-1 text-sm text-muted">
              {next.section.title} › {next.subheading.title}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <ImportanceStars importance={next.topic.importance} />
              <span className="text-xs text-muted">{IMPORTANCE_LABELS[next.topic.importance]}</span>
              <LevelBadge level={next.topic.level} />
              {next.topic.guitar && <GuitarMark withLabel />}
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber">
              Start this topic <ArrowRight size={14} />
            </span>
          </Link>
        ) : (
          <section className="card grid place-items-center p-5 text-center">
            <p className="font-display text-2xl">Every topic done 🎉</p>
          </section>
        )}
      </div>

      <FilterBar filters={filters} set={setFilters} clear={clear} searchPlaceholder={`Search all ${c.topics.toLocaleString()} topics…`} />

      {filtering && (
        <section className="card mt-4 p-3">
          <div className="px-3 py-2 text-sm text-muted">
            {results.length.toLocaleString()} matching topic{results.length === 1 ? '' : 's'}
          </div>
          {results.slice(0, limit).map((e) => (
            <TopicRow key={e.topic.id} topic={e.topic} status={statusOf(e.topic.id)} context={`${e.section.title} › ${e.subheading.title}`} />
          ))}
          {results.length > limit && (
            <button className="btn-ghost mx-3 my-2" onClick={() => setLimit((l) => l + PAGE)}>
              Show {Math.min(PAGE, results.length - limit)} more
            </button>
          )}
        </section>
      )}

      <h2 className="mb-3 mt-8 font-display text-2xl">Sections</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {idx.sections.map((s) => {
          const topics = sectionTopics(s)
          const p = progressOf(topics, statusOf)
          const hits = filtering ? topics.filter((t) => matches(t, filters, statusOf)).length : null
          return (
            <Link
              key={s.id}
              to={`/theory/${s.id}${filtering ? search : ''}`}
              className={`card group flex flex-col p-4 transition hover:border-amber/50 ${hits === 0 ? 'opacity-40' : ''}`}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-9 min-w-9 place-items-center rounded-lg bg-panel-2 px-1.5 font-mono text-sm font-bold text-amber">{s.id}</span>
                <span className="font-display text-lg leading-snug group-hover:text-amber">{s.title}</span>
              </div>
              <div className="mt-auto pt-3">
                <div className="mb-1 flex justify-between text-xs text-muted">
                  <span>
                    {topics.length} topics · {s.subheadings.length} sub-heading{s.subheadings.length === 1 ? '' : 's'}
                    {hits !== null && <strong className="text-amber"> · {hits} match</strong>}
                  </span>
                  <span>{p.pct}%</span>
                </div>
                <ProgressBar pct={p.pct} />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
