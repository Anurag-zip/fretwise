import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { ImportanceStars } from '../TheoryUI'
import { IMPORTANCE_LABELS, type Importance } from '../../course/syllabus'
import { STEP_STATUS_LABELS, type StepStatus } from '../../course/guitarPath'

/** Tabs across the Guitar section. */
export function GuitarNav() {
  const tabs = [
    { to: '/guitar', label: 'Roadmap', end: true },
    { to: '/guitar/library', label: 'Knowledge Library' },
    { to: '/guitar/practice', label: 'Practice engine' },
  ]
  return (
    <nav className="mb-6 flex flex-wrap gap-2" aria-label="Guitar section">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => (isActive ? 'chip chip-on' : 'chip')}>
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}

const STATUS_STYLE: Record<StepStatus, string> = {
  'not-started': 'border-line text-muted',
  learning: 'border-sky/50 text-sky',
  practising: 'border-amber/50 text-amber',
  done: 'border-sage/50 text-sage',
}

const STATUS_DOT: Record<StepStatus, string> = {
  'not-started': 'border border-line',
  learning: 'bg-sky',
  practising: 'bg-amber',
  done: 'bg-sage',
}

export function StepStatusDot({ status }: { status: StepStatus }) {
  return <span className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${STATUS_DOT[status]}`} aria-label={STEP_STATUS_LABELS[status]} role="img" />
}

export function StepStatusBadge({ status }: { status: StepStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${STATUS_STYLE[status]}`}>
      <StepStatusDot status={status} /> {STEP_STATUS_LABELS[status]}
    </span>
  )
}

export function ImportanceTag({ importance }: { importance: Importance }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <ImportanceStars importance={importance} /> {IMPORTANCE_LABELS[importance]}
    </span>
  )
}

export function TimeTag({ time }: { time: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted">
      <Clock size={12} /> {time}
    </span>
  )
}

/** Minutes practised on each of the last seven days, as a small bar chart. */
export function WeeklyChart({ days }: { days: { day: string; date: string; minutes: number }[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(30, ...days.map((d) => d.minutes))
  const top = Math.ceil(max / 15) * 15
  const W = 320
  const H = 140
  const left = 28
  const base = 112
  const plotH = base - 12
  const slot = (W - left) / days.length
  const barW = Math.min(26, slot * 0.55)
  const total = days.reduce((a, d) => a + d.minutes, 0)
  const y = (m: number) => base - (m / top) * plotH
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <h2 className="font-display text-lg">This week</h2>
        <span className="text-sm text-muted">
          <b className="text-cream">{total}</b> min practised
        </span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Practice minutes, last 7 days: ${days.map((d) => `${d.day} ${d.minutes}`).join(', ')}`}>
          {[0, top / 2, top].map((m) => (
            <g key={m}>
              <line x1={left} x2={W} y1={y(m)} y2={y(m)} stroke="#332d26" strokeWidth={1} />
              <text x={left - 6} y={y(m) + 4} textAnchor="end" fontSize="10" fill="#a39887">
                {m}
              </text>
            </g>
          ))}
          {days.map((d, i) => {
            const x = left + i * slot + (slot - barW) / 2
            const h = base - y(d.minutes)
            const r = Math.min(4, h / 2)
            const today = i === days.length - 1
            return (
              <g key={d.date} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                <rect x={left + i * slot} y={4} width={slot} height={base + 24} fill="transparent" />
                {h > 0 && (
                  <path
                    d={`M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + barW - r} Q${x + barW},${base - h} ${x + barW},${base - h + r} V${base} Z`}
                    fill="#f2a541"
                    opacity={hover === null || hover === i ? 1 : 0.55}
                  />
                )}
                <text x={x + barW / 2} y={base + 16} textAnchor="middle" fontSize="11" fill={today ? '#efe6d6' : '#a39887'} fontWeight={today ? 700 : 400}>
                  {d.day}
                </text>
              </g>
            )
          })}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute -translate-x-1/2 rounded-lg border border-line bg-panel px-2 py-1 text-xs shadow-lg"
            style={{ left: `${((left + hover * slot + slot / 2) / W) * 100}%`, top: 0 }}
          >
            {days[hover].day}: <b>{days[hover].minutes} min</b>
          </div>
        )}
      </div>
      <table className="sr-only">
        <caption>Practice minutes per day</caption>
        <tbody>
          {days.map((d) => (
            <tr key={d.date}>
              <th scope="row">{d.date}</th>
              <td>{d.minutes} minutes</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Placeholder while the Guitar Path JSON loads. */
export function GuitarLoading({ failed }: { failed?: boolean }) {
  return <div className="py-20 text-center text-muted">{failed ? 'Could not load the Guitar Path. Reload the page to try again.' : 'Loading the Guitar Path…'}</div>
}
