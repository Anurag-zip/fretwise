import { useEffect, useState } from 'react'
import { Minus, Pause, Play, Plus } from 'lucide-react'
import { metronome, type MetronomeState } from '../audio/metronome'

export function useMetronome() {
  const [s, setS] = useState<MetronomeState>(metronome.state)
  useEffect(() => metronome.subscribe(setS), [])
  return s
}

export function BeatLights({ s, size = 'md' }: { s: MetronomeState; size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-5 w-5' : size === 'sm' ? 'h-2 w-2' : 'h-3 w-3'
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from({ length: s.beatsPerBar }, (_, i) => (
        <span
          key={i}
          className={`${dim} rounded-full transition-colors duration-75 ${s.beat === i ? (i === 0 && s.accent ? 'bg-coral' : 'bg-amber') : 'bg-line'}`}
        />
      ))}
    </div>
  )
}

/** Compact floating metronome shown on every page. */
export function MetronomeDock() {
  const s = useMetronome()
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="card flex items-center gap-3 px-3 py-2 shadow-2xl shadow-black/50">
        <button onClick={() => metronome.toggle()} className={`grid h-9 w-9 place-items-center rounded-full ${s.running ? 'bg-coral text-ink' : 'bg-amber text-ink'}`} aria-label={s.running ? 'Stop metronome' : 'Start metronome'}>
          {s.running ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button onClick={() => setOpen((o) => !o)} className="text-left">
          <div className="font-mono text-lg leading-none">{s.bpm}</div>
          <div className="text-[10px] uppercase tracking-widest text-muted">BPM</div>
        </button>
        <BeatLights s={s} size="sm" />
        {open && (
          <div className="flex items-center gap-1">
            <button className="rounded-lg border border-line p-1" onClick={() => metronome.set({ bpm: s.bpm - 5 })} aria-label="Slower">
              <Minus size={14} />
            </button>
            <button className="rounded-lg border border-line p-1" onClick={() => metronome.set({ bpm: s.bpm + 5 })} aria-label="Faster">
              <Plus size={14} />
            </button>
            <button className="rounded-lg border border-line px-2 py-0.5 text-xs" onClick={() => metronome.tap()}>
              Tap
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
