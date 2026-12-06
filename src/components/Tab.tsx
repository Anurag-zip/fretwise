import type { ExNote, Stroke } from '../theory/exercises'

interface Props {
  /** One entry per rhythmic slot; null is a rest (or a held note). */
  notes: (ExNote | null)[]
  /** Slots per beat. */
  perBeat: number
  /** Beats per bar (default 4). */
  beatsPerBar?: number
  /** String names, lowest string first. */
  stringNames: string[]
  /** Index of the slot being played, or null. */
  active: number | null
  /** Optional label above each bar (e.g. the chord). */
  barLabel?: (bar: number) => string | undefined
  onNoteClick?: (i: number) => void
}

const STROKE: Record<Stroke, string> = { down: '↓', up: '↑', p: 'p', i: 'i', m: 'm', a: 'a' }
// a thin horizontal "string" behind each tab row
const LINE = { backgroundImage: 'linear-gradient(to bottom, transparent calc(50% - .5px), #4a4239 calc(50% - .5px), #4a4239 calc(50% + .5px), transparent calc(50% + .5px))' }

/** What the main note of a slot shows on its string: technique marks around the fret number. */
function NoteText({ n, on }: { n: ExNote; on: boolean }) {
  const pre = n.tech === 'h' || n.tech === 'p' || n.tech === 'r' || n.tech === '/' || n.tech === '\\' ? n.tech : ''
  const bend = n.tech === 'b' ? (n.bend === 1 ? 'b½' : n.bend === 3 ? 'b1½' : 'b') : ''
  return (
    <span className={`whitespace-nowrap bg-panel px-px leading-none ${on ? 'font-bold text-sky' : 'text-cream'}`}>
      {pre && <span className="text-[10px] text-sage">{pre}</span>}
      {n.tech === 'x' ? 'x' : n.fret}
      {bend && <span className="text-[10px] text-sage">{bend}</span>}
      {n.vibrato && <span className="text-[10px] text-sage">~</span>}
    </span>
  )
}

/** Guitar tablature (highest string on top) with fingering and pick strokes underneath. */
export default function Tab({ notes, perBeat, beatsPerBar = 4, stringNames, active, barLabel, onNoteClick }: Props) {
  const perBar = perBeat * beatsPerBar
  const bars = Array.from({ length: Math.ceil(notes.length / perBar) }, (_, b) => notes.slice(b * perBar, (b + 1) * perBar))
  const rows = stringNames.map((_, s) => stringNames.length - 1 - s) // high string first
  const anyPm = notes.some((n) => n?.palmMute)

  return (
    <div className="flex flex-wrap gap-y-5 rounded-2xl border border-line bg-panel p-4 font-mono text-[13px]" role="figure" aria-label="Tablature">
      {bars.map((bar, b) => (
        <div key={b} className="flex">
          {b === 0 && (
            <div className="mr-1 flex flex-col pt-5 text-right text-[11px] text-muted">
              {rows.map((s) => (
                <div key={s} className="h-5 leading-5">{stringNames[s]}</div>
              ))}
            </div>
          )}
          <div>
            <div className="h-5 truncate pl-1 text-[11px] font-semibold text-amber">{barLabel?.(b) ?? ''}</div>
            <div className="flex border-x border-muted/50">
              {bar.map((n, i) => {
                const idx = b * perBar + i
                const on = idx === active
                const beatEnd = i % perBeat === perBeat - 1 && i !== bar.length - 1
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onNoteClick?.(idx)}
                    className={`flex min-w-7 flex-col items-stretch ${beatEnd ? 'pr-2' : ''} ${on ? 'bg-sky/20' : 'hover:bg-panel-2'}`}
                    title={n ? `Note ${idx + 1}` : 'Rest'}
                  >
                    {rows.map((s) => {
                      const other = n?.with?.find((w) => w.string === s)
                      return (
                        <span key={s} className="flex h-5 items-center" style={LINE}>
                          <span className="flex w-full min-w-7 justify-center px-0.5">
                            {n && n.string === s && <NoteText n={n} on={on} />}
                            {other && (
                              <span className={`bg-panel px-px leading-none ${on ? 'font-bold text-sky' : 'text-cream'}`}>
                                {n?.tech === 'x' ? 'x' : other.fret}
                              </span>
                            )}
                          </span>
                        </span>
                      )
                    })}
                    <span className="h-4 text-center text-[10px] leading-4 text-amber">{!n ? '' : n.finger === null ? '·' : n.finger === 0 ? 'o' : n.finger}</span>
                    <span className="h-4 text-center text-[11px] leading-4 text-muted">{n?.stroke ? STROKE[n.stroke] : ''}</span>
                    {anyPm && <span className="h-4 text-center text-[9px] leading-4 text-rose">{n?.palmMute ? 'PM' : ''}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
