// The editor for strummed instruments (guitars, ukulele, banjo, mandolin): the part drawn on the
// instrument's own strings, as the player sees them (lowest string on top). Strums are arrows across
// the strings they hit, picked notes are dots. Chord pads play each chord; single notes can be edited
// in the piano roll.

import { useRef, useState } from 'react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, groupNotes, type DawTrack, type NoteClip, type PlayEvent, type Project } from '../../../audio/daw/project'
import { chordSpans, METERS } from '../../../theory/loopKit'
import { banjoVoicing, guitarVoicing, instrumentDef, mandolinVoicing, powerVoicing, ukuleleVoicing } from '../../../theory/loopParts'
import { beatScale } from '../format'
import { useWidth } from '../hooks'
import EditorShell, { ClipPlayhead } from './EditorShell'
import GeneratorForm from './GeneratorForm'
import { partGenerator, stringsHit } from './parts'
import PianoRoll from './PianoRoll'

/** Open strings in the order they lie on the instrument, the one nearest the player's face first. */
const STRINGS = {
  guitar: { open: [40, 45, 50, 55, 59, 64], names: ['E', 'A', 'D', 'G', 'B', 'e'], voicing: guitarVoicing },
  ukulele: { open: [67, 60, 64, 69], names: ['G', 'C', 'E', 'A'], voicing: ukuleleVoicing },
  banjo: { open: [67, 50, 55, 59, 62], names: ['g', 'D', 'G', 'B', 'D'], voicing: banjoVoicing },
  mandolin: { open: [55, 62, 69, 76], names: ['G', 'D', 'A', 'E'], voicing: mandolinVoicing },
}

function setup(sound: string) {
  const def = instrumentDef(sound)
  const s = def.voicing === 'ukulele' || def.voicing === 'banjo' || def.voicing === 'mandolin' ? STRINGS[def.voicing] : STRINGS.guitar
  return def.id === 'crunch' ? { ...s, voicing: powerVoicing } : s
}

export default function StrumEditor({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const [view, setView] = useState<'strings' | 'notes'>('strings')
  const { voicing } = setup(track.sound)
  const shift = track.octave * 12
  const gen = partGenerator(track, clip)
  const pads = [...new Map(chordSpans(gen.chords, p.meter, 1000).map((s) => [s.name, s])).values()].slice(0, 12)

  return (
    <EditorShell side={<GeneratorForm track={track} clip={clip} p={p} />}>
      <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto px-3 pt-3">
        {pads.map((s) => (
          <button key={s.name} className="min-w-14 rounded-md px-3 py-2 text-sm font-bold text-ink outline-none transition-[filter] hover:brightness-115 focus-visible:ring-2 focus-visible:ring-cream active:brightness-90" style={{ background: track.color }} onClick={() => daw.audition(track.id, voicing(s).map((m) => m + shift), 'down')} title={`Strum ${s.name}`}>
            {s.name}
          </button>
        ))}
        <div className="ml-auto flex gap-1 pl-3">
          <button className={`opt ${view === 'strings' ? 'opt-on' : ''}`} aria-pressed={view === 'strings'} onClick={() => setView('strings')}>
            Strings
          </button>
          <button className={`opt ${view === 'notes' ? 'opt-on' : ''}`} aria-pressed={view === 'notes'} onClick={() => setView('notes')}>
            Notes
          </button>
        </div>
      </div>
      {view === 'notes' ? <PianoRoll track={track} clip={clip} p={p} /> : <StringLane track={track} clip={clip} p={p} chords={gen.chords} />}
    </EditorShell>
  )
}

const LABELS = 34
const TOP = 34
const GAP = 24

function StringLane({ track, clip, p, chords }: { track: DawTrack; clip: NoteClip; p: Project; chords: string }) {
  const box = useRef<HTMLDivElement>(null)
  const { open, names } = setup(track.sound)
  const bar = beatsPerBar(p)
  const per = METERS[p.meter].beatSteps
  const beatW = Math.max(40, (useWidth(box) - LABELS - 24) / Math.max(1, clip.beats))
  const width = clip.beats * beatW
  const bottom = TOP + (open.length - 1) * GAP
  const height = bottom + 24
  const spans = chordSpans(chords, p.meter, Math.max(1, Math.round(clip.beats / bar)))
  const events = groupNotes(clip.notes, true)
  const y = (string: number) => TOP + string * GAP

  return (
    <div ref={box} className="flex min-h-0 flex-1 flex-col justify-center overflow-auto p-3">
      <div className="relative shrink-0" style={{ width: LABELS + width }}>
        <svg width={LABELS + width} height={height} className="block select-none">
          <g transform={`translate(${LABELS} 0)`}>
            {Array.from({ length: Math.ceil(clip.beats) + 1 }, (_, b) => (
              <line key={b} x1={b * beatW} x2={b * beatW} y1={b % bar === 0 ? 0 : TOP} y2={bottom} stroke="var(--color-cream)" strokeOpacity={b % bar === 0 ? 0.3 : 0.08} />
            ))}
            {spans.map((s) => (
              <text key={s.start} x={(s.start / per) * beatW + 10} y={15} fill="var(--color-cream)" fontSize={14} fontWeight={700}>
                {s.name}
              </text>
            ))}
            {open.map((_, i) => (
              <line key={i} x1={0} x2={width} y1={y(i)} y2={y(i)} stroke="#b9a888" strokeOpacity={0.75} strokeWidth={open.length === 6 ? 2.8 - i * 0.36 : 1.5} />
            ))}
            {events.map((e) => (
              <Stroke key={e.beat} e={e} x={e.beat * beatW} y={y} strings={stringsHit(e.midis.map((m) => m - track.octave * 12), open)} color={track.color} onPlay={() => daw.audition(track.id, e.midis, e.strum)} />
            ))}
          </g>
          {names.map((n, i) => (
            <text key={i} x={10} y={y(i) + 4} fill="var(--color-muted)" fontSize={12} textAnchor="middle">
              {n}
            </text>
          ))}
        </svg>
        <ClipPlayhead clip={clip} p={p} pxPerSecond={beatScale(beatW, p)} offset={LABELS} />
      </div>
    </div>
  )
}

/** One strum (an arrow across the strings it hits), chop (a crossed line) or picked notes (dots). */
function Stroke({ e, x, y, strings, color, onPlay }: { e: PlayEvent; x: number; y: (s: number) => number; strings: number[]; color: string; onPlay: () => void }) {
  const a = y(Math.min(...strings))
  const b = y(Math.max(...strings))
  const strummed = strings.length > 1 && (e.strum || e.muted)
  const tone = e.muted ? 'var(--color-muted)' : color
  const [from, to] = e.strum === 'up' ? [b + 6, a - 8] : [a - 6, b + 8]
  const tip = to > from ? -7 : 7
  return (
    <g className="cursor-pointer hover:brightness-125" opacity={0.45 + e.vel * 0.55} onPointerDown={onPlay}>
      <title>{e.muted ? 'Muted chop' : e.strum === 'up' ? 'Up-strum' : e.strum === 'down' ? 'Down-strum' : 'Picked'}</title>
      <rect x={x - 9} y={a - 10} width={18} height={b - a + 20} fill="transparent" />
      {strummed ? (
        <>
          <line x1={x} x2={x} y1={from} y2={to + tip / 2} stroke={tone} strokeWidth={2 + e.vel * 2} strokeLinecap="round" strokeDasharray={e.muted ? '2 6' : undefined} />
          <path d={`M${x - 6} ${to + tip} L${x} ${to} L${x + 6} ${to + tip}`} fill="none" stroke={tone} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        strings.map((s) => <circle key={s} cx={x} cy={y(s)} r={6} fill={tone} stroke="var(--color-panel)" strokeWidth={2} />)
      )}
    </g>
  )
}
