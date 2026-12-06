import { Fragment, useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ExternalLink, PlayCircle, Wrench } from 'lucide-react'
import { ALL_LESSONS, lessonById } from '../course/curriculum'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'

/** Tiny renderer for **bold** and `code` inside lesson text. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  )
}

interface WikiSummary {
  title: string
  extract: string
  thumbnail?: { source: string }
  content_urls?: { desktop: { page: string } }
}

function useWikipedia(title: string) {
  const [state, setState] = useState<{ title: string; data: WikiSummary | null; failed: boolean }>({ title: '', data: null, failed: false })
  useEffect(() => {
    let alive = true
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => alive && setState({ title, data: j, failed: false }))
      .catch(() => alive && setState({ title, data: null, failed: true }))
    return () => {
      alive = false
    }
  }, [title])
  // ignore results that belong to a previous lesson
  return state.title === title ? state : { data: null, failed: false }
}

export default function Lesson() {
  const { id = '' } = useParams()
  const lesson = lessonById(id)
  const { user } = useAuth()
  const { done, toggle } = useProgress(user!.uid)
  const wiki = useWikipedia(lesson?.wiki ?? '')
  const [checkedById, setCheckedById] = useState<Record<string, Set<number>>>({})
  const checked = checkedById[id] ?? new Set<number>()
  const setChecked = (fn: (c: Set<number>) => Set<number>) => setCheckedById((all) => ({ ...all, [id]: fn(all[id] ?? new Set()) }))

  if (!lesson) return <Navigate to="/course" replace />
  const idx = ALL_LESSONS.findIndex((l) => l.id === id)
  const prev = ALL_LESSONS[idx - 1]
  const next = ALL_LESSONS[idx + 1]
  const isDone = done.has(lesson.id)
  const wikiUrl = wiki.data?.content_urls?.desktop.page ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(lesson.wiki.replace(/ /g, '_'))}`
  const ytSearch = `https://www.youtube.com/results?search_query=${encodeURIComponent(lesson.youtube.query)}`

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/course" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-cream">
        <ArrowLeft size={14} /> {lesson.moduleTitle}
      </Link>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{lesson.title}</h1>
          <p className="mt-1 text-muted">
            {lesson.summary} · {lesson.minutes} min
          </p>
        </div>
        <button className={isDone ? 'btn-ghost' : 'btn-primary'} onClick={() => toggle(lesson.id)}>
          <CheckCircle2 size={16} /> {isDone ? 'Completed' : 'Mark as complete'}
        </button>
      </div>

      {/* video */}
      {lesson.youtube.id ? (
        <div className="mb-6">
          <div className="aspect-video overflow-hidden rounded-2xl border border-line">
            <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${lesson.youtube.id}`} title={lesson.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          </div>
          <a href={ytSearch} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-muted hover:text-cream">
            More videos on this topic <ExternalLink size={12} />
          </a>
        </div>
      ) : (
        <a href={ytSearch} target="_blank" rel="noreferrer" className="card group mb-6 flex items-center gap-4 p-5 hover:border-coral/60">
          <div className="grid h-14 w-20 shrink-0 place-items-center rounded-xl bg-coral/15 text-coral">
            <PlayCircle size={30} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 font-semibold">
              Watch video lessons on this topic
            </div>
            <div className="text-sm text-muted">Opens YouTube results for “{lesson.youtube.query}”</div>
          </div>
          <ExternalLink size={16} className="text-muted group-hover:text-cream" />
        </a>
      )}

      <div className="grid gap-5 md:grid-cols-[1fr_300px]">
        <div className="space-y-5">
          <section className="card prose-lesson p-6">
            <h2 className="mb-3 font-display text-xl">The lesson</h2>
            {lesson.body.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </section>

          <section className="card p-6">
            <h2 className="mb-3 font-display text-xl">Practice</h2>
            <ul className="space-y-2">
              {lesson.practice.map((p, i) => (
                <li key={i}>
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={checked.has(i)}
                      onChange={() =>
                        setChecked((c) => {
                          const n = new Set(c)
                          if (n.has(i)) n.delete(i)
                          else n.add(i)
                          return n
                        })
                      }
                    />
                    <span className={checked.has(i) ? 'text-muted line-through' : ''}>{p}</span>
                  </label>
                </li>
              ))}
            </ul>
            {checked.size === lesson.practice.length && !isDone && (
              <button className="btn-primary mt-4" onClick={() => toggle(lesson.id)}>
                All done — mark lesson complete
              </button>
            )}
          </section>
        </div>

        <aside className="space-y-5">
          <section className="card p-5">
            <h3 className="mb-2 font-display text-lg">Key points</h3>
            <ul className="list-disc space-y-1 pl-5 text-sm marker:text-amber">
              {lesson.keyPoints.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </section>

          {lesson.tools && (
            <section className="card p-5">
              <h3 className="mb-2 flex items-center gap-2 font-display text-lg">
                <Wrench size={16} className="text-amber" /> Try it in the app
              </h3>
              <div className="flex flex-col gap-2">
                {lesson.tools.map((t) => (
                  <Link key={t.to} to={t.to} className="chip text-left text-sm">
                    {t.label} →
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="card overflow-hidden">
            {wiki.data?.thumbnail && <img src={wiki.data.thumbnail.source} alt="" className="max-h-40 w-full bg-white object-contain p-2" />}
            <div className="p-5">
              <h3 className="mb-2 flex items-center gap-2 font-display text-lg">
                <BookOpen size={16} className="text-amber" /> From Wikipedia
              </h3>
              {wiki.data ? (
                <p className="text-sm leading-relaxed text-cream/85">{wiki.data.extract}</p>
              ) : wiki.failed ? (
                <p className="text-sm text-muted">Couldn’t load the summary right now.</p>
              ) : (
                <div className="space-y-2">
                  <div className="h-3 animate-pulse rounded bg-panel-2" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-panel-2" />
                </div>
              )}
              <a href={wikiUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-amber hover:underline">
                Read “{wiki.data?.title ?? lesson.wiki}” <ExternalLink size={12} />
              </a>
            </div>
          </section>
        </aside>
      </div>

      <div className="mt-8 flex justify-between gap-4">
        {prev ? (
          <Link to={`/course/${prev.id}`} className="btn-ghost">
            <ArrowLeft size={14} /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/course/${next.id}`} className="btn-primary">
            {next.title} <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </div>
  )
}
