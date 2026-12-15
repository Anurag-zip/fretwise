// What an empty song shows: ready-made bands (drawn as the arrangement you are about to get),
// or a blank start with the microphone, one instrument or an audio file.

import { useMemo } from 'react'
import { Mic, Plus, Upload } from 'lucide-react'
import { daw } from '../../audio/daw/engine'
import { defaultGenerator, generateNotes, TRACK_COLORS, type TrackKind } from '../../audio/daw/project'

interface Part {
  kind: TrackKind
  sound: string
  name: string
}

interface Band {
  name: string
  about: string
  bpm: number
  parts: Part[]
}

const BANDS: Band[] = [
  {
    name: 'Pop band',
    about: 'Strummed acoustic over drums, bass and piano',
    bpm: 100,
    parts: [
      { kind: 'drums', sound: 'acoustic', name: 'Drums' },
      { kind: 'bass', sound: 'electric', name: 'Bass' },
      { kind: 'keys', sound: 'piano', name: 'Piano' },
      { kind: 'inst', sound: 'acoustic', name: 'Acoustic guitar' },
    ],
  },
  {
    name: 'Rock trio',
    about: 'Driven power chords, bass and drums',
    bpm: 124,
    parts: [
      { kind: 'drums', sound: 'acoustic', name: 'Drums' },
      { kind: 'bass', sound: 'electric', name: 'Bass' },
      { kind: 'inst', sound: 'crunch', name: 'Drive guitar' },
    ],
  },
  {
    name: 'Porch folk',
    about: 'Guitar, banjo, mandolin and upright bass',
    bpm: 108,
    parts: [
      { kind: 'inst', sound: 'acoustic', name: 'Acoustic guitar' },
      { kind: 'inst', sound: 'banjo', name: 'Banjo' },
      { kind: 'inst', sound: 'mandolin', name: 'Mandolin' },
      { kind: 'bass', sound: 'upright', name: 'Upright bass' },
    ],
  },
  {
    name: 'Late-night lo-fi',
    about: 'Dusty drums, electric piano and sub bass',
    bpm: 78,
    parts: [
      { kind: 'drums', sound: 'lofi', name: 'Lo-fi drums' },
      { kind: 'keys', sound: 'epiano', name: 'Electric piano' },
      { kind: 'bass', sound: 'sub', name: 'Sub bass' },
    ],
  },
]

const BARS = 4
const BEATS = BARS * 4

/** The notes a part will play, drawn the way its clip looks on the timeline. */
function Pattern({ part }: { part: Part }) {
  const notes = useMemo(() => {
    const gen = defaultGenerator(part)
    return gen ? generateNotes({ ...part, octave: 0 }, gen, '4/4', BARS, () => '') : []
  }, [part])
  const pitches = notes.map((n) => n.pitch)
  const hi = Math.max(...pitches)
  const span = Math.max(1, hi - Math.min(...pitches))
  return (
    <svg className="absolute inset-x-0 inset-y-1 h-[calc(100%-8px)] w-full" viewBox={`0 0 ${BEATS} 100`} preserveAspectRatio="none">
      {notes.map((n, i) => (
        <rect key={i} x={n.beat} y={((hi - n.pitch) / span) * 88} width={part.kind === 'drums' ? 0.1 : n.len * 0.94} height={12} fill="var(--color-ink)" opacity={0.25 + n.vel * 0.4} />
      ))}
    </svg>
  )
}

function startBand(b: Band) {
  daw.seek(0)
  daw.update({ bpm: b.bpm })
  for (const part of b.parts) daw.updateTrack(daw.addTrack(part.kind, part.sound), { name: part.name })
}

export default function StartScreen({ onAddTrack, onImport }: { onAddTrack: () => void; onImport: () => void }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-5 py-8 lg:py-12">
        <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Start with a band</h2>
        <p className="mt-2 max-w-xl text-muted">Pick one and press Space to hear it. Every part can be rewritten, replaced or recorded over.</p>
        <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {BANDS.map((b) => (
            <button key={b.name} aria-label={`${b.name}: ${b.about}`} className="group rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-8 focus-visible:ring-offset-ink" onClick={() => startBand(b)}>
              <span className="flex h-40 flex-col gap-1" aria-hidden>
                {b.parts.map((part, i) => (
                  <span key={part.name} className="relative flex-1 overflow-hidden rounded transition-[filter] group-hover:brightness-115" style={{ background: `color-mix(in oklab, ${TRACK_COLORS[i]} 85%, var(--color-ink))` }}>
                    <Pattern part={part} />
                  </span>
                ))}
              </span>
              <span className="mt-2.5 flex items-baseline justify-between gap-3">
                <span className="text-lg font-semibold">{b.name}</span>
                <span className="text-sm text-muted tabular-nums">{b.bpm} BPM</span>
              </span>
              <span className="text-sm text-muted">{b.about}</span>
            </button>
          ))}
        </div>

        <h2 className="mt-10 text-lg font-semibold">Or start from nothing</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn rounded-lg bg-panel-2 hover:bg-line" onClick={() => void daw.record()}>
            <Mic size={16} className="text-coral" /> Record the microphone
          </button>
          <button className="btn rounded-lg bg-panel-2 hover:bg-line" onClick={onAddTrack}>
            <Plus size={16} /> Choose an instrument
          </button>
          <button className="btn rounded-lg bg-panel-2 hover:bg-line" onClick={onImport}>
            <Upload size={16} /> Import an audio file
          </button>
        </div>
      </div>
    </div>
  )
}
