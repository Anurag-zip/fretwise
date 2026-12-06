import { useEffect, useRef, useState } from 'react'
import { Mic, MicOff, Volume2 } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { audio, referenceTone } from '../audio/engine'
import { centsOff, detectPitch } from '../audio/pitch'
import { TUNINGS, resolveTuning, tuningMidis } from '../theory/tunings'
import { SHARP_NAMES, fmt, freqToMidi, midiName, noteToMidi } from '../theory/notes'
import { useSettings } from '../state/settings'

type Mode = 'auto' | 'chromatic'

const NOTE_CHOICES = (() => {
  const out: string[] = []
  for (let m = noteToMidi('E1'); m <= noteToMidi('G4'); m++) out.push(midiName(m))
  return out
})()

export default function Tuner() {
  const { settings, update } = useSettings()
  const tuning = resolveTuning(settings.tuningId, settings.customNotes)
  const midis = tuningMidis(tuning)

  const [listening, setListening] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [mode, setMode] = useState<Mode>('auto')
  const [locked, setLocked] = useState<number | null>(null)
  const [a4, setA4] = useState(440)
  const [reading, setReading] = useState<{ freq: number } | null>(null)

  const stream = useRef<MediaStream | null>(null)
  const raf = useRef(0)
  const history = useRef<number[]>([])
  const stopTone = useRef<(() => void) | null>(null)

  const freqOf = (m: number) => a4 * 2 ** ((m - 69) / 12)

  async function start() {
    setErr(null)
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
      stream.current = s
      const { ctx } = audio()
      const src = ctx.createMediaStreamSource(s)
      const an = ctx.createAnalyser()
      an.fftSize = 4096
      src.connect(an)
      const buf = new Float32Array(an.fftSize)
      setListening(true)
      const loop = () => {
        an.getFloatTimeDomainData(buf)
        const r = detectPitch(buf, ctx.sampleRate)
        if (r && r.clarity > 0.8) {
          const h = history.current
          h.push(r.freq)
          if (h.length > 5) h.shift()
          const median = [...h].sort((a, b) => a - b)[Math.floor(h.length / 2)]
          setReading({ freq: median })
        }
        raf.current = requestAnimationFrame(loop)
      }
      loop()
    } catch {
      setErr('Microphone access was blocked. Allow the mic in your browser’s site settings and try again.')
    }
  }

  function stop() {
    cancelAnimationFrame(raf.current)
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    history.current = []
    setListening(false)
    setReading(null)
  }
  useEffect(() => () => stop(), [])

  // which target are we tuning to?
  let target: number | null = null
  let targetString: number | null = null
  if (reading) {
    const m = freqToMidi(reading.freq * (440 / a4))
    if (mode === 'chromatic') target = Math.round(m)
    else if (locked !== null) {
      target = midis[locked]
      targetString = locked
    } else {
      let best = 0
      midis.forEach((tm, i) => {
        if (Math.abs(tm - m) < Math.abs(midis[best] - m)) best = i
      })
      target = midis[best]
      targetString = best
    }
  } else if (locked !== null) targetString = locked

  const cents = reading && target !== null ? centsOff(reading.freq, freqOf(target)) : 0
  const inTune = reading && Math.abs(cents) < 5
  const clamped = Math.max(-50, Math.min(50, cents))
  const angle = (clamped / 50) * 60

  const playRef = (i: number) => {
    stopTone.current?.()
    setLocked(i)
    stopTone.current = referenceTone(freqOf(midis[i]))
  }

  return (
    <div>
      <PageHeader title="Tuner" subtitle="Chromatic and per-string tuner for standard, drop, open and extended-range tunings. Uses your microphone — nothing is recorded or uploaded." />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <section className="card flex flex-col items-center p-6">
          {/* gauge */}
          <svg viewBox="0 0 300 170" className="w-full max-w-md">
            {Array.from({ length: 21 }, (_, k) => {
              const a = ((k - 10) / 10) * 60 * (Math.PI / 180)
              const r1 = k % 5 === 0 ? 112 : 120
              return <line key={k} x1={150 + Math.sin(a) * r1} y1={160 - Math.cos(a) * r1} x2={150 + Math.sin(a) * 130} y2={160 - Math.cos(a) * 130} stroke={k === 10 ? '#8fb58a' : '#4a4238'} strokeWidth={k % 5 === 0 ? 3 : 1.5} />
            })}
            <text x="38" y="160" fill="#6f6558" fontSize="11" fontFamily="JetBrains Mono">♭ -50</text>
            <text x="232" y="160" fill="#6f6558" fontSize="11" fontFamily="JetBrains Mono">+50 ♯</text>
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: '150px 160px', transition: 'transform 120ms linear' }}>
              <line x1="150" y1="160" x2="150" y2="38" stroke={inTune ? '#8fb58a' : reading ? '#f2a541' : '#4a4238'} strokeWidth="4" strokeLinecap="round" />
            </g>
            <circle cx="150" cy="160" r="8" fill="#efe6d6" />
          </svg>
          <div className={`mt-2 font-display text-7xl ${inTune ? 'text-sage' : 'text-cream'}`}>
            {target !== null ? fmt(SHARP_NAMES[((target % 12) + 12) % 12]) : '—'}
            <span className="ml-1 font-mono text-2xl text-muted">{target !== null ? Math.floor(target / 12) - 1 : ''}</span>
          </div>
          <div className="mt-1 font-mono text-sm text-muted">
            {reading ? `${reading.freq.toFixed(1)} Hz · ${cents > 0 ? '+' : ''}${cents.toFixed(0)} cents` : listening ? 'Play a single string…' : 'Tap “Start tuner” and allow the mic'}
          </div>
          <div className={`mt-2 h-6 text-sm font-semibold ${inTune ? 'text-sage' : 'text-amber'}`}>
            {reading && (inTune ? 'In tune ✓' : cents < 0 ? 'Too low — tighten (tune up)' : 'Too high — loosen (tune down)')}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {!listening ? (
              <button className="btn-primary" onClick={start}>
                <Mic size={16} /> Start tuner
              </button>
            ) : (
              <button className="btn-ghost" onClick={stop}>
                <MicOff size={16} /> Stop
              </button>
            )}
            <div className="flex rounded-xl border border-line p-0.5">
              {(['auto', 'chromatic'] as Mode[]).map((m) => (
                <button key={m} onClick={() => setMode(m)} className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${mode === m ? 'bg-panel-2 text-amber' : 'text-muted'}`}>
                  {m === 'auto' ? 'Strings' : 'Chromatic'}
                </button>
              ))}
            </div>
          </div>
          {err && <p className="mt-3 text-sm text-coral">{err}</p>}

          {/* strings */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {tuning.notes.map((n, i) => (
              <button
                key={i}
                onClick={() => playRef(i)}
                className={`flex w-16 flex-col items-center rounded-xl border px-2 py-2 transition ${targetString === i ? (inTune ? 'border-sage bg-sage/15' : 'border-amber bg-amber/10') : 'border-line bg-panel-2'}`}
                title="Play reference tone and lock to this string"
              >
                <span className="text-[10px] text-muted">{tuning.notes.length - i}</span>
                <span className="text-lg font-bold">{fmt(n.replace(/\d+$/, ''))}</span>
                <span className="font-mono text-[10px] text-muted">{n.match(/\d+$/)?.[0]}</span>
                <Volume2 size={12} className="mt-1 text-muted" />
              </button>
            ))}
          </div>
          {locked !== null && mode === 'auto' && (
            <button className="mt-2 text-xs text-muted underline" onClick={() => setLocked(null)}>
              Locked to string {tuning.notes.length - locked} — unlock (auto-detect string)
            </button>
          )}
        </section>

        <section className="card p-5">
          <label>
            <span className="label">Tuning</span>
            <select className="select" value={tuning.id} onChange={(e) => { update({ tuningId: e.target.value }); setLocked(null) }}>
              {[...new Set(TUNINGS.map((t) => t.group))].map((g) => (
                <optgroup key={g} label={g}>
                  {TUNINGS.filter((t) => t.group === g).map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} — {t.notes.map((x) => x.replace(/\d+$/, '')).join(' ')}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value="custom">Custom…</option>
            </select>
          </label>
          {tuning.info && <p className="mt-3 text-sm text-muted">{tuning.info}</p>}

          {tuning.id === 'custom' && (
            <div className="mt-4">
              <span className="label">Custom tuning (low → high)</span>
              <div className="grid grid-cols-3 gap-2">
                {settings.customNotes.map((n, i) => (
                  <select
                    key={i}
                    className="select"
                    value={n}
                    onChange={(e) => {
                      const next = [...settings.customNotes]
                      next[i] = e.target.value
                      update({ customNotes: next })
                    }}
                  >
                    {NOTE_CHOICES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                ))}
              </div>
              <div className="mt-2 flex gap-2">
                <button className="chip" onClick={() => update({ customNotes: [...settings.customNotes, 'E4'].slice(0, 8) })}>+ string</button>
                <button className="chip" onClick={() => settings.customNotes.length > 4 && update({ customNotes: settings.customNotes.slice(0, -1) })}>− string</button>
              </div>
            </div>
          )}

          <div className="mt-5">
            <span className="label">Reference pitch A4 = {a4} Hz</span>
            <input type="range" min={430} max={450} value={a4} onChange={(e) => setA4(Number(e.target.value))} className="w-full" />
          </div>

          <div className="mt-5 space-y-2 text-sm leading-relaxed text-cream/90">
            <h3 className="font-display text-lg">How to tune</h3>
            <ol className="list-decimal space-y-1 pl-5 marker:text-amber">
              <li>Start the tuner and pluck one open string at a time; let it ring.</li>
              <li>Watch the needle: left = flat (too low), right = sharp (too high).</li>
              <li>Always tune <em>up</em> to the note — if you’re sharp, go below and come back up. Strings hold pitch better that way.</li>
              <li>Changing to a drop or open tuning? Tap the string button to hear the target note first.</li>
              <li>After big changes, go through all strings twice — the neck tension shifts.</li>
            </ol>
          </div>
        </section>
      </div>
    </div>
  )
}
