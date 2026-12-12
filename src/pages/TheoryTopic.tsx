import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, ChevronRight, ExternalLink, GraduationCap, Guitar, History, Lightbulb, Link2, ListChecks, Music2, NotebookPen, PenTool, PlayCircle, Sparkles, Telescope } from 'lucide-react'
import { GuitarMark, ImportanceStars, LevelBadge, LoadingSyllabus, StatusDot } from '../components/TheoryUI'
import { IMPORTANCE_LABELS, STATUS_LABELS, getTopic, nextTopic, prevTopic, type Status, type TopicEntry } from '../course/syllabus'
import { LIBRARY_SECTIONS } from '../course/guitarPath'
import { lessonsForTopic } from '../course/lessonTopics'
import { loadExplanations, type Explanation } from '../course/explanations'
import { practiceFor, type PracticeActivity } from '../course/practice'
import type { Lesson } from '../course/curriculum'
import TheoryDiagramView from '../components/theory/TheoryDiagram'
import type { SyllabusIndex } from '../course/syllabus'
import { useAuth } from '../lib/auth'
import { useProgress } from '../state/progress'
import { useSyllabus } from '../state/syllabus'

interface WikiSummary {
  title: string
  extract: string
  thumbnail?: { source: string }
  content_urls?: { desktop: { page: string } }
}

/** Live Wikipedia summary (the REST endpoint follows redirects). Null title = nothing to fetch. */
function useWikipedia(title: string | null) {
  const [state, setState] = useState<{ title: string | null; data: WikiSummary | null; failed: boolean }>({ title: null, data: null, failed: false })
  useEffect(() => {
    if (!title) return
    let alive = true
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}?redirect=true`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: WikiSummary) => alive && setState({ title, data: j.extract ? j : null, failed: !j.extract }))
      .catch(() => alive && setState({ title, data: null, failed: true }))
    return () => {
      alive = false
    }
  }, [title])
  if (!title) return { data: null, failed: true, loading: false }
  // ignore results that belong to a previous topic
  return state.title === title ? { ...state, loading: false } : { data: null, failed: false, loading: true }
}

/** Fretwise's own explanation of a topic: undefined while loading, null if none is written yet. */
function useExplanation(sectionId: string | undefined, topicId: string) {
  const [state, setState] = useState<{ key: string; value: Explanation | null } | null>(null)
  const key = `${sectionId}/${topicId}`
  useEffect(() => {
    if (!sectionId) return
    let alive = true
    loadExplanations(sectionId).then(
      (m) => alive && setState({ key, value: m[topicId] ?? null }),
      () => alive && setState({ key, value: null }),
    )
    return () => {
      alive = false
    }
  }, [sectionId, topicId, key])
  return state?.key === key ? state.value : undefined
}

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

const STATUSES: Status[] = ['not-started', 'learning', 'done']

interface Props {
  /** Show the topic as part of the Guitar Knowledge Library (sections AH–AR) instead of Music Theory. */
  library?: boolean
  /** Extra cards placed after the explanation (the library adds a diagram and Guitar Path links). */
  extra?: ReactNode
}

export default function TheoryTopic({ library = false, extra }: Props) {
  const { topicId = '' } = useParams()
  const navigate = useNavigate()
  const idx = useSyllabus()
  const { user } = useAuth()
  const { statusOf, setStatus, noteOf, setNote } = useProgress(user!.uid)
  const topicPath = (id: string) => (library ? `/guitar/library/${id}` : `/theory/topic/${id}`)
  // the library pages only move through the library's own sections
  const scoped = (e: TopicEntry | undefined) => (e && (!library || LIBRARY_SECTIONS.includes(e.section.id)) ? e : undefined)
  const entry = idx && idx !== 'error' ? getTopic(idx, topicId) : undefined
  const prev = idx && idx !== 'error' ? scoped(prevTopic(idx, topicId)) : undefined
  const next = idx && idx !== 'error' ? scoped(nextTopic(idx, topicId)) : undefined
  const wiki = useWikipedia(entry?.topic.wikipediaTitle ?? null)
  const explanation = useExplanation(entry?.section.id, topicId)

  // ← / → move through the syllabus (not while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return
      if (e.key === 'ArrowLeft' && prev) navigate(library ? `/guitar/library/${prev.topic.id}` : `/theory/topic/${prev.topic.id}`)
      if (e.key === 'ArrowRight' && next) navigate(library ? `/guitar/library/${next.topic.id}` : `/theory/topic/${next.topic.id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, navigate, library])

  if (!idx || idx === 'error') return <LoadingSyllabus failed={idx === 'error'} />
  if (!entry) return <Navigate to={library ? '/guitar/library' : '/theory'} replace />
  if (library && !scoped(entry)) return <Navigate to={`/theory/topic/${topicId}`} replace />

  const { topic, section, subheading } = entry
  const status = statusOf(topic.id)
  const lessons = lessonsForTopic(topic.id)
  const practice = explanation === undefined ? undefined : practiceFor(topic, section.id, explanation?.practice, explanation?.links)
  const channels = topic.tryChannels.split(',').map((c) => c.trim()).filter(Boolean)

  return (
    <div className="mx-auto max-w-5xl">
      {library ? (
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/guitar" className="hover:text-cream">
            Guitar
          </Link>
          <ChevronRight size={14} />
          <Link to="/guitar/library" className="hover:text-cream">
            Knowledge Library
          </Link>
          <ChevronRight size={14} />
          <Link to={`/guitar/library#${subheading.id}`} className="hover:text-cream">
            {section.title} · {subheading.title}
          </Link>
        </nav>
      ) : (
        <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/theory" className="hover:text-cream">
            Music Theory
          </Link>
          <ChevronRight size={14} />
          <Link to={`/theory/${section.id}`} className="hover:text-cream">
            {section.id} · {section.title}
          </Link>
          <ChevronRight size={14} />
          <Link to={`/theory/${section.id}#${subheading.id}`} className="hover:text-cream">
            {subheading.title}
          </Link>
        </nav>
      )}

      <header className="mb-6">
        <div className="mb-1 font-mono text-sm text-muted">{topic.id}</div>
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">{topic.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="chip inline-flex items-center gap-1.5">
            <ImportanceStars importance={topic.importance} /> {IMPORTANCE_LABELS[topic.importance]}
          </span>
          <LevelBadge level={topic.level} />
          {topic.guitar && (
            <span className="chip">
              <GuitarMark withLabel />
            </span>
          )}
        </div>
        {topic.guitarPath && <p className="mt-3 text-sm text-muted">{topic.guitarPath}</p>}
      </header>

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0 space-y-5">
          {explanation !== null && <ExplanationCard explanation={explanation} />}
          {explanation && <LessonExtras explanation={explanation} idx={idx} topicPath={topicPath} />}

          {extra}

          {lessons.map((l) => (
            <LessonCard key={l.id} lesson={l} />
          ))}

          {/* Read */}
          <section className="card overflow-hidden">
            {wiki.data?.thumbnail && <img src={wiki.data.thumbnail.source} alt="" className="max-h-44 w-full bg-white object-contain p-2" />}
            <div className="p-5">
              <h2 className="mb-2 flex items-center gap-2 font-display text-xl">
                <BookOpen size={18} className="text-amber" /> Read
              </h2>
              {wiki.loading ? (
                <div className="space-y-2" aria-busy="true">
                  <div className="h-3 animate-pulse rounded bg-panel-2" />
                  <div className="h-3 w-11/12 animate-pulse rounded bg-panel-2" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-panel-2" />
                </div>
              ) : (
                wiki.data && (
                  <>
                    <p className="text-sm leading-relaxed text-cream/90">{wiki.data.extract}</p>
                    <p className="mt-2 text-xs text-muted">Summary from Wikipedia: “{wiki.data.title}”.</p>
                  </>
                )
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={topic.notes.url} target="_blank" rel="noreferrer" className="btn-ghost">
                  {topic.notes.source}: {topic.notes.label} <ExternalLink size={13} />
                </a>
                {wiki.data?.content_urls && (
                  <a href={wiki.data.content_urls.desktop.page} target="_blank" rel="noreferrer" className="btn-ghost">
                    Full article <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Watch */}
          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
              <PlayCircle size={18} className="text-coral" /> Watch
            </h2>
            <a href={topic.video.url} target="_blank" rel="noreferrer" className="btn-primary">
              <PlayCircle size={16} /> Find videos: {topic.video.label} <ExternalLink size={13} />
            </a>
            {channels.length > 0 && (
              <p className="mt-3 text-sm">
                <span className="text-muted">Try these channels: </span>
                {channels.join(' · ')}
              </p>
            )}
            <p className="mt-2 flex gap-2 text-sm text-muted">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber" />
              <span>
                Tip: in a long video, open the <strong className="text-cream">Chapters</strong> in the description, or search the transcript (… → Show transcript) for “{topic.title.split(/[(:]/)[0].trim()}”.
              </span>
            </p>
          </section>

          {/* Go deeper */}
          <section className="card p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
              <Telescope size={18} className="text-sky" /> Go deeper
            </h2>
            <a href={topic.extra.url} target="_blank" rel="noreferrer" className="btn-ghost">
              {topic.extra.label} <ExternalLink size={13} />
            </a>
            <p className="mt-2 text-xs text-muted">Searches {topic.extra.source}.</p>
          </section>

          {practice && <PracticeCard key={topic.id} activity={practice} />}
        </div>

        <aside className="space-y-5">
          <section className="card p-5">
            <h2 className="mb-3 font-display text-lg">Status</h2>
            <div className="flex flex-col gap-1.5" role="radiogroup" aria-label="Status">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={status === s}
                  onClick={() => setStatus(topic.id, s)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition ${status === s ? 'border-amber bg-amber/10 text-amber' : 'border-line hover:border-amber/50'}`}
                >
                  <StatusDot status={s} /> {STATUS_LABELS[s]}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <label htmlFor="my-notes" className="mb-2 flex items-center gap-2 font-display text-lg">
              <NotebookPen size={16} className="text-amber" /> My notes
            </label>
            <textarea
              id="my-notes"
              value={noteOf(topic.id)}
              onChange={(e) => setNote(topic.id, e.target.value)}
              rows={7}
              placeholder="What clicked? What to revisit? Saved automatically."
              className="select resize-y leading-relaxed"
            />
          </section>

        </aside>
      </div>

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link to={topicPath(prev.topic.id)} className="btn-ghost max-w-full" title="Previous topic (←)">
            <ArrowLeft size={14} className="shrink-0" /> <span className="truncate">{prev.topic.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={topicPath(next.topic.id)} className="btn-primary max-w-full" title="Next topic (→)">
            <span className="truncate">{next.topic.title}</span> <ArrowRight size={14} className="shrink-0" />
          </Link>
        )}
      </div>
      <p className="mt-2 text-center text-xs text-muted">Tip: use the ← and → keys to move through the {library ? 'library' : 'syllabus'}.</p>
    </div>
  )
}

/** One of the hand-written lessons attached to this topic. */
function LessonCard({ lesson }: { lesson: Lesson }) {
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setChecked((c) => {
      const n = new Set(c)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  return (
    <section className="card overflow-hidden">
      {lesson.youtube.id && (
        <div className="aspect-video border-b border-line">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${lesson.youtube.id}`}
            title={lesson.title}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      <div className="p-5">
        <div className="label flex items-center gap-1.5">
          <GraduationCap size={13} className="text-amber" /> Lesson · {lesson.minutes} min
        </div>
        <h2 className="mb-3 font-display text-2xl">{lesson.title}</h2>
        <div className="prose-lesson">
          {lesson.body.map((p, i) => (
            <p key={i}>
              <Rich text={p} />
            </p>
          ))}
        </div>

        <h3 className="mb-2 mt-4 font-display text-lg">Key points</h3>
        <ul className="list-disc space-y-1 pl-5 text-sm marker:text-amber">
          {lesson.keyPoints.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>

        <h3 className="mb-2 mt-4 font-display text-lg">Practice checklist</h3>
        <ul className="space-y-2">
          {lesson.practice.map((p, i) => (
            <li key={i}>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" className="mt-1 accent-amber" checked={checked.has(i)} onChange={() => toggle(i)} />
                <span className={checked.has(i) ? 'text-muted line-through' : ''}>{p}</span>
              </label>
            </li>
          ))}
        </ul>

        {lesson.tools && (
          <div className="mt-4 flex flex-wrap gap-2">
            {lesson.tools.map((t) => (
              <Link key={t.to} to={t.to} className="chip">
                {t.label} →
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/** "In plain words": Fretwise's own explanation (a skeleton while it loads). */
function ExplanationCard({ explanation }: { explanation: Explanation | undefined }) {
  return (
    <section className="card p-5">
      <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
        <Sparkles size={18} className="text-amber" /> In plain words
      </h2>
      {!explanation ? (
        <div className="space-y-2" aria-busy="true">
          <div className="h-3 animate-pulse rounded bg-panel-2" />
          <div className="h-3 w-11/12 animate-pulse rounded bg-panel-2" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
        </div>
      ) : (
        <>
          {explanation.summary && (
            <p className="mb-3 rounded-xl border-l-4 border-amber bg-amber/5 px-4 py-3 text-base leading-relaxed">
              <Rich text={explanation.summary} />
            </p>
          )}
          <div className="prose-lesson">
            {explanation.body.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          {explanation.guitar && (
            <div className="mt-4 flex gap-3 rounded-xl border border-amber/30 bg-amber/5 p-4 text-sm leading-relaxed">
              <Guitar size={18} className="mt-0.5 shrink-0 text-amber" />
              <p>
                <strong className="text-amber">On the guitar: </strong>
                <Rich text={explanation.guitar} />
              </p>
            </div>
          )}
        </>
      )}
    </section>
  )
}

/** The rest of a full lesson: diagrams, examples, history, mistakes, key points and related topics. */
function LessonExtras({ explanation: ex, idx, topicPath }: { explanation: Explanation; idx: SyllabusIndex; topicPath: (id: string) => string }) {
  const related = (ex.related ?? []).map((id) => getTopic(idx, id)).filter((e) => e !== undefined)
  return (
    <>
      {ex.diagrams && ex.diagrams.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <PenTool size={18} className="text-sky" /> See it
          </h2>
          <div className="space-y-4">
            {ex.diagrams.map((d, i) => (
              <TheoryDiagramView key={i} spec={d} />
            ))}
          </div>
        </section>
      )}

      {ex.examples && ex.examples.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <Music2 size={18} className="text-amber" /> Examples
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed">
            {ex.examples.map((e, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span>
                  <Rich text={e} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ex.history && ex.history.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <History size={18} className="text-rose" /> A little history
          </h2>
          <div className="prose-lesson">
            {ex.history.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
        </section>
      )}

      {ex.mistakes && ex.mistakes.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <AlertTriangle size={18} className="text-coral" /> Common mix-ups
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed">
            {ex.mistakes.map((m, i) => (
              <li key={i}>
                <div className="text-coral">
                  <Rich text={m.mistake} />
                </div>
                <div className="text-cream/90">
                  <span className="text-sage">Instead: </span>
                  <Rich text={m.fix} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {ex.keyPoints && ex.keyPoints.length > 0 && (
        <section className="card border-amber/30 p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <ListChecks size={18} className="text-amber" /> Remember
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed marker:text-amber">
            {ex.keyPoints.map((k, i) => (
              <li key={i}>
                <Rich text={k} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 flex items-center gap-2 font-display text-xl">
            <Link2 size={18} className="text-sky" /> Read next
          </h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link key={r.topic.id} to={topicPath(r.topic.id)} className="chip text-sm">
                <span className="font-mono text-xs text-muted">{r.topic.id}</span> {r.topic.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

/** "Pick up the guitar": hands-on tasks plus links into the app's tools. */
function PracticeCard({ activity }: { activity: PracticeActivity }) {
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const toggle = (i: number) =>
    setChecked((c) => {
      const n = new Set(c)
      if (n.has(i)) n.delete(i)
      else n.add(i)
      return n
    })
  const allDone = checked.size === activity.tasks.length
  return (
    <section className="card border-sage/40 bg-sage/5 p-5">
      <h2 className="mb-1 flex items-center gap-2 font-display text-xl">
        <Guitar size={18} className="text-sage" /> Pick up the guitar
      </h2>
      <p className="mb-3 text-sm text-muted">Practice is required: reading about it is not the same as playing it. Work through these, then mark the topic done.</p>
      <ol className="space-y-2">
        {activity.tasks.map((t, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" className="mt-1 accent-amber" checked={checked.has(i)} onChange={() => toggle(i)} />
              <span className={checked.has(i) ? 'text-muted line-through' : ''}>
                <Rich text={t} />
              </span>
            </label>
          </li>
        ))}
      </ol>
      {allDone && <p className="mt-3 text-sm text-sage">Nice work. Set the status to Done when it feels solid.</p>}
      {activity.links.length > 0 && (
        <>
          <h3 className="label mb-2 mt-4">Practise it in Fretwise</h3>
          <div className="flex flex-wrap gap-2">
            {activity.links.map((l) => (
              <Link key={l.to} to={l.to} className="chip text-sm">
                {l.label} →
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
