import { Fragment, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ExternalLink, Lightbulb } from 'lucide-react'
import PhrasePlayer from './PhrasePlayer'
import { GUIDE, type GuideBlock } from '../../course/soloGuide'
import { lickLibrary, scaleNoteNames } from '../../theory/licks'
import { scaleRun, STANDARD_TUNING } from '../../theory/exercises'
import { fmt, pcOf } from '../../theory/notes'
import { scaleById } from '../../theory/scales'

/** Text with **bold** spans. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-amber">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

function Example({ title, caption, link, children }: { title: string; caption: string; link: { to: string; label: string }; children: ReactNode }) {
  return (
    <figure className="my-4 rounded-2xl border border-line bg-ink/40 p-3">
      <figcaption className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-semibold">{title}</span>
        <span className="text-sm text-muted">{caption}</span>
        <Link to={link.to} className="ml-auto flex items-center gap-1 text-xs text-sky hover:underline">
          {link.label} <ExternalLink size={11} />
        </Link>
      </figcaption>
      {children}
    </figure>
  )
}

function Block({ b }: { b: GuideBlock }) {
  switch (b.kind) {
    case 'p':
      return (
        <p className="mb-3 leading-relaxed text-cream/90">
          <Rich text={b.text} />
        </p>
      )
    case 'list':
      return (
        <ul className="mb-4 ml-5 list-disc space-y-1.5 text-cream/90 marker:text-amber">
          {b.items.map((t, i) => (
            <li key={i}>
              <Rich text={t} />
            </li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ol className="mb-4 ml-5 list-decimal space-y-1.5 text-cream/90 marker:font-mono marker:text-amber">
          {b.items.map((t, i) => (
            <li key={i}>
              <Rich text={t} />
            </li>
          ))}
        </ol>
      )
    case 'table':
      return (
        <div className="mb-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-panel-2 text-[11px] uppercase tracking-wider text-muted">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-line align-top">
                  {r.map((c, j) => (
                    <td key={j} className={`px-3 py-2 ${j === 0 ? 'font-medium text-cream' : 'text-cream/80'}`}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'tip':
      return (
        <div className="mb-4 flex gap-3 rounded-xl border border-amber/40 bg-amber/5 p-3 text-sm">
          <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber" />
          <p className="leading-relaxed">
            <Rich text={b.text} />
          </p>
        </div>
      )
    case 'links':
      return (
        <div className="mb-4 flex flex-wrap gap-2">
          {b.links.map((l) => (
            <Link key={l.to + l.label} to={l.to} className="btn-ghost text-xs">
              {l.label} <ChevronRight size={13} />
            </Link>
          ))}
        </div>
      )
    case 'lick': {
      const lib = lickLibrary()
      const l =
        lib.find((x) => x.template.id === b.template && x.root === b.root && (b.box === undefined || x.box === b.box)) ??
        lib.find((x) => x.template.id === b.template && x.root === b.root)
      if (!l) return null
      return (
        <Example
          title={`${l.template.name} · ${fmt(l.root)}`}
          caption={b.caption}
          link={{ to: `/solos?tab=library&lick=${encodeURIComponent(l.id)}`, label: `#${l.n} in the library` }}
        >
          <PhrasePlayer slots={l.slots} perBeat={l.template.perBeat} compact />
        </Example>
      )
    }
    case 'scale': {
      const notes = scaleRun(STANDARD_TUNING, b.scale, b.root, b.box, 'box')
      const names = scaleNoteNames(b.scale, b.root)
      return (
        <Example title={`${fmt(b.root)} ${scaleById(b.scale).name}`} caption={b.caption} link={{ to: `/scales?scale=${b.scale}&root=${encodeURIComponent(b.root)}`, label: 'Open in Scales' }}>
          <PhrasePlayer slots={notes} perBeat={2} compact fretboard names={names} rootPc={pcOf(b.root)} />
        </Example>
      )
    }
  }
}

/** The written guide: one chapter at a time, with a table of contents. */
export default function GuideView() {
  const [params, setParams] = useSearchParams()
  const idx = Math.max(0, GUIDE.findIndex((c) => c.id === params.get('ch')))
  const ch = GUIDE[idx]
  const go = (i: number) => {
    const p = new URLSearchParams(params)
    p.set('ch', GUIDE[i].id)
    setParams(p)
    window.scrollTo(0, 0)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <nav className="card h-fit p-2 lg:sticky lg:top-20" aria-label="Guide chapters">
        <span className="label px-2 pt-1">Chapters</span>
        <ol>
          {GUIDE.map((c, i) => (
            <li key={c.id}>
              <button
                onClick={() => go(i)}
                className={`flex w-full gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition ${i === idx ? 'bg-amber/10 text-amber' : 'text-muted hover:bg-panel-2 hover:text-cream'}`}
              >
                <span className="w-5 shrink-0 font-mono text-xs leading-5">{i + 1}</span>
                <span>{c.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <article className="card min-w-0 p-5 sm:p-7">
        <span className="label">
          Chapter {idx + 1} of {GUIDE.length}
        </span>
        <h2 className="font-display text-3xl tracking-tight">{ch.title}</h2>
        <p className="mb-5 mt-1 text-muted">{ch.summary}</p>
        {ch.blocks.map((b, i) => (
          <Block key={`${ch.id}-${i}`} b={b} />
        ))}
        <div className="mt-6 flex justify-between gap-3 border-t border-line pt-4">
          {idx > 0 ? (
            <button className="btn-ghost" onClick={() => go(idx - 1)}>
              <ChevronLeft size={14} /> {GUIDE[idx - 1].title}
            </button>
          ) : (
            <span />
          )}
          {idx < GUIDE.length - 1 && (
            <button className="btn-primary" onClick={() => go(idx + 1)}>
              {GUIDE[idx + 1].title} <ChevronRight size={14} />
            </button>
          )}
        </div>
      </article>
    </div>
  )
}
