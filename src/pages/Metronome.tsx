import { Minus, Pause, Play, Plus } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { BeatLights, useMetronome } from '../components/MetronomeControls'
import { metronome } from '../audio/metronome'

const MARKINGS: [number, string][] = [
  [40, 'Grave'], [60, 'Largo'], [66, 'Larghetto'], [76, 'Adagio'], [108, 'Andante'], [120, 'Moderato'], [156, 'Allegro'], [176, 'Vivace'], [200, 'Presto'], [999, 'Prestissimo'],
]
const marking = (bpm: number) => MARKINGS.find(([max]) => bpm < max)![1]
const SUBS = [
  { v: 1, label: '♩ Quarter' },
  { v: 2, label: '♫ Eighths' },
  { v: 3, label: 'Triplets' },
  { v: 4, label: '16ths' },
] as const

export default function Metronome() {
  const s = useMetronome()
  return (
    <div>
      <PageHeader title="Metronome" subtitle="Sample-accurate Web Audio metronome. It keeps running while you move around the app — the mini player is always in the bottom-right corner." />
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <section className="card flex flex-col items-center p-8">
          <div className="font-mono text-8xl leading-none tracking-tight">{s.bpm}</div>
          <div className="mt-1 text-sm uppercase tracking-[.3em] text-muted">BPM · {marking(s.bpm)}</div>
          <div className="mt-6">
            <BeatLights s={s} size="lg" />
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button className="btn-ghost h-12 w-12 !p-0" onClick={() => metronome.set({ bpm: s.bpm - 1 })} aria-label="Slower">
              <Minus size={18} />
            </button>
            <button onClick={() => metronome.toggle()} className={`grid h-20 w-20 place-items-center rounded-full text-ink shadow-lg ${s.running ? 'bg-coral' : 'bg-amber'}`} aria-label={s.running ? 'Stop' : 'Start'}>
              {s.running ? <Pause size={30} /> : <Play size={30} />}
            </button>
            <button className="btn-ghost h-12 w-12 !p-0" onClick={() => metronome.set({ bpm: s.bpm + 1 })} aria-label="Faster">
              <Plus size={18} />
            </button>
          </div>
          <input type="range" min={20} max={300} value={s.bpm} onChange={(e) => metronome.set({ bpm: Number(e.target.value) })} className="mt-8 w-full max-w-md" aria-label="Tempo" />
          <button className="btn-ghost mt-4 w-40" onClick={() => metronome.tap()}>
            Tap tempo
          </button>
          <p className="mt-2 text-xs text-muted">Tip: press Space to start/stop anywhere in the app.</p>
        </section>

        <section className="card space-y-5 p-5">
          <div>
            <span className="label">Beats per bar</span>
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 9, 12].map((b) => (
                <button key={b} className={`chip min-w-9 ${s.beatsPerBar === b ? 'chip-on' : ''}`} onClick={() => metronome.set({ beatsPerBar: b })}>
                  {b}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="label">Subdivision</span>
            <div className="flex flex-wrap gap-1.5">
              {SUBS.map((x) => (
                <button key={x.v} className={`chip ${s.subdivision === x.v ? 'chip-on' : ''}`} onClick={() => metronome.set({ subdivision: x.v })}>
                  {x.label}
                </button>
              ))}
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={s.accent} onChange={(e) => metronome.set({ accent: e.target.checked })} />
            Accent the first beat of every bar
          </label>
          <div>
            <span className="label">Volume</span>
            <input type="range" min={0} max={1} step={0.05} value={s.volume} onChange={(e) => metronome.set({ volume: Number(e.target.value) })} className="w-full" />
          </div>
          <div>
            <span className="label">Quick tempos</span>
            <div className="flex flex-wrap gap-1.5">
              {[60, 70, 80, 90, 100, 120, 140, 160].map((b) => (
                <button key={b} className={`chip ${s.bpm === b ? 'chip-on' : ''}`} onClick={() => metronome.set({ bpm: b })}>
                  {b}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-panel-2 p-4 text-sm leading-relaxed">
            <h3 className="mb-1 font-display text-lg">Practising with a click</h3>
            <ul className="list-disc space-y-1 pl-5 marker:text-amber">
              <li>Find the speed where you play it perfectly, then drop 10 BPM. Start there.</li>
              <li>Raise the tempo by 4–5 BPM only after three clean repetitions.</li>
              <li>Try the click on beats 2 and 4 only (set 2 beats per bar at half tempo) to feel the backbeat.</li>
              <li>Subdivisions train your inner clock: play eighths and 16ths against a quarter-note pulse.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
