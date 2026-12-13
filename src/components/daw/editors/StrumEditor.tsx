// The editor for strummed instruments (guitars, ukulele, banjo, mandolin): chord pads to hear each
// chord, the part generator, and a strum lane that shows every stroke (↓ ↑, muted ×) under its chord.
// Single notes can still be edited in the piano roll.

import { useState } from 'react'
import { daw } from '../../../audio/daw/engine'
import { beatsPerBar, groupNotes, type DawTrack, type NoteClip, type Project } from '../../../audio/daw/project'
import { chordSpans, METERS } from '../../../theory/loopKit'
import { banjoVoicing, guitarVoicing, instrumentDef, mandolinVoicing, powerVoicing, ukuleleVoicing } from '../../../theory/loopParts'
import GeneratorForm from './GeneratorForm'
import { partGenerator } from './parts'
import PianoRoll from './PianoRoll'

const BEAT_W = 44

function voicingFor(track: DawTrack) {
  const def = instrumentDef(track.sound)
  if (def.voicing === 'ukulele') return ukuleleVoicing
  if (def.voicing === 'banjo') return banjoVoicing
  if (def.voicing === 'mandolin') return mandolinVoicing
  return def.id === 'crunch' ? powerVoicing : guitarVoicing
}

export default function StrumEditor({ track, clip, p }: { track: DawTrack; clip: NoteClip; p: Project }) {
  const [view, setView] = useState<'strums' | 'notes'>('strums')
  const gen = partGenerator(track, clip)
  const bars = Math.max(1, Math.round(clip.beats / beatsPerBar(p)))
  const spans = chordSpans(gen.chords, p.meter, bars)
  const per = METERS[p.meter].beatSteps
  const voicing = voicingFor(track)
  const shift = track.octave * 12
  const strokes = groupNotes(clip.notes, true)
  const pads = [...new Map(chordSpans(gen.chords, p.meter, 1_000).map((s) => [s.name, s])).values()].slice(0, 12)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <span className="text-muted">Chord pads</span>
        {pads.map((s) => (
          <button key={s.name} className="chip font-mono" onPointerDown={() => daw.audition(track.id, voicing(s).map((m) => m + shift), 'down')}>
            {s.name}
          </button>
        ))}
        <div className="ml-auto flex gap-1">
          <button className={`chip ${view === 'strums' ? 'chip-on' : ''}`} onClick={() => setView('strums')}>
            Strums
          </button>
          <button className={`chip ${view === 'notes' ? 'chip-on' : ''}`} onClick={() => setView('notes')}>
            Notes
          </button>
        </div>
      </div>
      {view === 'notes' ? (
        <PianoRoll key={clip.id} track={track} clip={clip} p={p} />
      ) : (
        <>
          <GeneratorForm track={track} clip={clip} p={p} />
          <div className="overflow-x-auto rounded-xl border border-line bg-ink p-2">
            <div className="relative" style={{ width: clip.beats * BEAT_W, height: 74 }}>
              {Array.from({ length: Math.ceil(clip.beats) }, (_, b) => (
                <div key={b} className={`absolute top-0 h-full border-l ${b % beatsPerBar(p) === 0 ? 'border-line' : 'border-line/40'}`} style={{ left: b * BEAT_W }}>
                  {b % beatsPerBar(p) === 0 && <span className="ml-1 text-[9px] text-muted">{b / beatsPerBar(p) + 1}</span>}
                </div>
              ))}
              {spans.map((s, i) => (
                <div key={i} className="absolute top-3 truncate rounded bg-panel-2 px-1 font-mono text-[11px] text-amber" style={{ left: (s.start / per) * BEAT_W + 2, width: ((s.end - s.start) / per) * BEAT_W - 4 }}>
                  {s.name}
                </div>
              ))}
              {strokes.map((e, i) => (
                <button
                  key={i}
                  className="absolute bottom-1 flex h-8 items-center justify-center rounded text-sm font-bold hover:bg-panel-2"
                  style={{ left: e.beat * BEAT_W - 6, width: 14, color: e.muted ? '#9a8f80' : track.color, opacity: 0.4 + e.vel * 0.6 }}
                  title={`${e.muted ? 'Muted' : e.strum === 'up' ? 'Up' : e.strum === 'down' ? 'Down' : 'Picked'} · beat ${(e.beat + 1).toFixed(2)}`}
                  onPointerDown={() => daw.audition(track.id, e.midis, e.strum)}
                >
                  {e.muted ? '×' : e.strum === 'up' ? '↑' : e.strum === 'down' ? '↓' : '•'}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-muted">↓ down-strum · ↑ up-strum · • picked notes · × muted chop. Click a stroke to hear it; switch to Notes to edit single notes.</p>
        </>
      )}
    </div>
  )
}
