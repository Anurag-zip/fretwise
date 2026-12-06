import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IMPORTANCE_LABELS, STATUS_LABELS, TOPIC_LEVELS, loadSyllabus, type Importance, type Status, type SyllabusIndex, type TopicFilters, type TopicLevel } from '../course/syllabus'

/** The syllabus index, or null while it loads (the JSON is fetched on first use), or 'error'. */
export function useSyllabus(): SyllabusIndex | null | 'error' {
  const [idx, setIdx] = useState<SyllabusIndex | null | 'error'>(null)
  useEffect(() => {
    let alive = true
    loadSyllabus().then(
      (i) => alive && setIdx(i),
      () => alive && setIdx('error'),
    )
    return () => {
      alive = false
    }
  }, [])
  return idx
}

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : [])

/** Topic filters kept in the URL (?q=…&imp=3,2&lvl=Beginner&gtr=1&st=done) so views can be shared and bookmarked. */
export function useTopicFilters() {
  const [params, setParams] = useSearchParams()
  const filters: TopicFilters = {
    query: params.get('q') ?? '',
    importance: list(params.get('imp'))
      .map(Number)
      .filter((n): n is Importance => n in IMPORTANCE_LABELS),
    levels: list(params.get('lvl')).filter((l): l is TopicLevel => (TOPIC_LEVELS as string[]).includes(l)),
    guitarOnly: params.get('gtr') === '1',
    statuses: list(params.get('st')).filter((s): s is Status => s in STATUS_LABELS),
  }
  const set = (patch: Partial<TopicFilters>) => {
    const f = { ...filters, ...patch }
    const p = new URLSearchParams(params)
    const put = (k: string, v: string) => (v ? p.set(k, v) : p.delete(k))
    put('q', f.query ?? '')
    put('imp', (f.importance ?? []).join(','))
    put('lvl', (f.levels ?? []).join(','))
    put('gtr', f.guitarOnly ? '1' : '')
    put('st', (f.statuses ?? []).join(','))
    setParams(p, { replace: true })
  }
  const clear = () => set({ query: '', importance: [], levels: [], guitarOnly: false, statuses: [] })
  return { filters, set, clear }
}
