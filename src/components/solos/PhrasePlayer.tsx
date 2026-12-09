import { useEffect, useRef, useState } from 'react'
import { Minus, Play, Plus, Repeat, Square } from 'lucide-react'
import Fretboard, { type Dot } from '../Fretboard'
import Tab from '../Tab'
import { useMetronome } from '../MetronomeControls'
import { metronome } from '../../audio/metronome'
import { playNote, playSequence, strumAt } from '../../audio/engine'
import { STANDARD_TUNING, type ExNote } from '../../theory/exercises'
import { lickSequence, STRING_NAMES } from '../../theory/licks'
import { voicing, type ChordInKey } from '../../theory/jam'
import { fmt, mod, preferredName } from '../../theory/notes'
import { useSettings } from '../../state/settings'

// only one phrase plays at a time, across every player on the page
let stopActive: (() => void) | null = null

interface Props {
  slots: (ExNote | null)[]
  perBeat: number
  /** Beats per bar (default 4), for bar lines and the click accent. */
  beatsPerBar?: number
  /** One chord per bar: plays a strummed backing under the phrase when given. */
  backing?: ChordInKey[]
  /** Pitch class → spelled note name, for fretboard labels. */
  names?: Map<number, string>
  rootPc?: number
  fretboard?: boolean
  /** Label above each bar of the tab (defaults to the backing chord). */
  barLabel?: (bar: number) => string | undefined
  /** Smaller controls, no fretboard: for examples inside text. */
  compact?: boolean
  /** String labels for other tunings (low to high); standard tuning by default. */
  stringNames?: string[]
  /** Called when playback starts (e.g. to stop another player on the page). */
  onPlay?: () => void
}

type Sound = 'both' | 'guitar' | 'backing'

/** Tab (and optionally the fretboard) of a phrase, with playback at the metronome tempo. */
export default function PhrasePlayer({ slots, perBeat, beatsPerBar = 4, backing, names, rootPc, fretboard, barLabel, compact, stringNames = STRING_NAMES, onPlay }: Props) {
  const metro = useMetronome()
  const { settings } = useSettings()
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState<number | null>(null)
  const [loop, setLoop] = useState(!!backing)
  const [sound, setSound] = useState<Sound>('both')
  const stopRef = useRef<(() => void) | null>(null)

  const stop = () => {
    stopRef.current?.()
    stopRef.current = null
    setPlaying(false)
    setStep(null)
  }
  // stop when the phrase changes or the player goes away
  const key = JSON.stringify(slots.map((n) => (n ? [n.string, n.fret] : 0)))
  useEffect(() => () => stopRef.current?.(), [key])

  const play = () => {
    if (playing) return stop()
    stopActive?.()
    onPlay?.()
    metronome.stop()
    const perBar = perBeat * beatsPerBar
    const seq = lickSequence(slots).map((m) => (sound === 'backing' ? null : m))
    const bars = Math.ceil(slots.length / perBar)
    stopRef.current = playSequence(
      seq,
      () => metronome.state.bpm,
      (i) => {
        if (i < 0) {
          stopRef.current = null
          setPlaying(false)
          setStep(null)
        } else setStep(i)
      },
      perBeat,
      {
        countIn: beatsPerBar,
        beatsPerBar,
        click: !backing || sound === 'guitar',
        loop,
        onSchedule:
          backing && sound !== 'guitar'
            ? (i, when) => {
                if (i % perBeat) return
                const beat = (i / perBeat) % beatsPerBar
                const chord = backing[Math.floor(i / perBar) % bars] ?? backing[backing.length - 1]
                const v = voicing(chord)
                // bass on 1 and 3, a light strum on every beat
                return [...(beat % 2 === 0 ? strumAt([v.bass], when, 0, 0.5) : []), ...strumAt(v.chord, when + 0.01, 0.012, beat % 2 === 0 ? 0.22 : 0.14)]
              }
            : undefined,
      },
    )
    stopActive = stop
    setPlaying(true)
  }

  const label = barLabel ?? (backing ? (b: number) => backing[b]?.name : undefined)
  const current = step !== null ? slots[step] : null

  let dots: Dot[] = []
  let maxFret = 12
  if (fretboard) {
    const seen = new Map<string, Dot>()
    const name = (midi: number) => fmt(names?.get(mod(midi, 12)) ?? preferredName(mod(midi, 12)))
    const fretted = (n: ExNote) => [{ string: n.string, fret: n.fret, midi: n.midi - (n.bend ?? 0) }, ...(n.with ?? [])]
    const active = new Set(current ? fretted(current).map((w) => `${w.string}-${w.fret}`) : [])
    for (const n of slots) {
      if (!n || n.tech === 'x') continue
      for (const w of fretted(n)) {
        const k = `${w.string}-${w.fret}`
        const kind: Dot['kind'] = active.has(k) ? 'active' : rootPc !== undefined && mod(w.midi, 12) === rootPc ? 'root' : 'note'
        seen.set(k, { string: w.string, fret: w.fret, label: name(w.midi), kind })
      }
    }
    dots = [...seen.values()]
    const hi = Math.max(0, ...dots.map((d) => d.fret))
    maxFret = hi <= 12 ? 12 : hi <= 15 ? 15 : 24
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <button className={compact ? 'chip flex items-center gap-1.5' : 'btn-primary'} onClick={play}>
          {playing ? <Square size={14} /> : <Play size={14} />}
          {playing ? 'Stop' : 'Play'}
        </button>
        <div className="flex items-center gap-1 rounded-xl border border-line bg-panel-2 px-1.5 py-1">
          <button className="p-1 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm - 5 })} aria-label="Slower">
            <Minus size={13} />
          </button>
          <span className="w-16 text-center font-mono text-xs">{metro.bpm} BPM</span>
          <button className="p-1 text-muted hover:text-cream" onClick={() => metronome.set({ bpm: metro.bpm + 5 })} aria-label="Faster">
            <Plus size={13} />
          </button>
        </div>
        <button className={`chip flex items-center gap-1 ${loop ? 'chip-on' : ''}`} onClick={() => setLoop((l) => !l)} disabled={playing} title="Repeat until you press Stop">
          <Repeat size={12} /> Loop
        </button>
        {backing && (
          <div className="flex gap-1">
            {(
              [
                ['both', 'Solo + backing'],
                ['backing', 'Backing only (you solo)'],
                ['guitar', 'Solo + click'],
              ] as [Sound, string][]
            ).map(([id, text]) => (
              <button key={id} className={`chip ${sound === id ? 'chip-on' : ''}`} onClick={() => setSound(id)} disabled={playing}>
                {text}
              </button>
            ))}
          </div>
        )}
      </div>
      <Tab notes={slots} perBeat={perBeat} beatsPerBar={beatsPerBar} stringNames={stringNames} active={step} barLabel={label} onNoteClick={(i) => {
          const n = slots[i]
          if (playing || !n) return
          setStep(i)
          for (const m of [n.midi, ...(n.with ?? []).map((w) => w.midi)]) playNote(m)
        }} />
      {fretboard && dots.length > 0 && <Fretboard tuning={STANDARD_TUNING} stringNames={STRING_NAMES} maxFret={maxFret} leftHanded={settings.leftHanded} dots={dots} />}
    </div>
  )
}
