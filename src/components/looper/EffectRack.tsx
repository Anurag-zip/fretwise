// A track's effects: add any effect or a ready-made preset, switch, reorder, adjust and remove them.

import { useState } from 'react'
import { ChevronDown, ChevronUp, Plus, Power, Sparkles, X } from 'lucide-react'
import { looper } from '../../audio/looper/engine'
import { EFFECTS, effectDef, type EffectParams, type EffectType } from '../../audio/looper/effects'
import type { EffectSlot } from '../../audio/looper/session'

const PRESETS: { name: string; for: string; effects: { type: EffectType; params?: EffectParams }[] }[] = [
  { name: 'Warm vocal', for: 'singing', effects: [{ type: 'compressor', params: { threshold: -22, ratio: 3 } }, { type: 'eq', params: { low: -2, high: 3 } }, { type: 'reverb', params: { mix: 0.25, size: 2.5 } }] },
  { name: 'Big hall', for: 'vocals, pads', effects: [{ type: 'reverb', params: { mix: 0.45, size: 5.5, predelay: 0.04 } }] },
  { name: 'Slap echo', for: 'vocals, rockabilly', effects: [{ type: 'delay', params: { sync: 'free', time: 0.11, feedback: 0.12, mix: 0.3 } }, { type: 'reverb', params: { mix: 0.15, size: 1.2 } }] },
  { name: 'Ambient guitar', for: 'clean guitar', effects: [{ type: 'chorus', params: { mix: 0.35 } }, { type: 'delay', params: { sync: '1/8d', feedback: 0.45, mix: 0.35, mode: 'pingpong' } }, { type: 'reverb', params: { mix: 0.4, size: 4.5 } }] },
  { name: 'Crunch', for: 'guitar', effects: [{ type: 'distortion', params: { kind: 'crunch', drive: 0.45 } }, { type: 'eq', params: { mid: 3, midfreq: 900 } }] },
  { name: 'Fuzz lead', for: 'guitar solos', effects: [{ type: 'distortion', params: { kind: 'fuzz', drive: 0.7, tone: 0.6 } }, { type: 'delay', params: { sync: '1/4', feedback: 0.3, mix: 0.25 } }] },
  { name: 'Telephone', for: 'a vocal effect', effects: [{ type: 'filter', params: { kind: 'bandpass', cutoff: 1500, resonance: 2.5 } }, { type: 'distortion', params: { kind: 'overdrive', drive: 0.25, mix: 0.6 } }] },
  { name: 'Lo-fi', for: 'beats, keys', effects: [{ type: 'bitcrusher', params: { bits: 6, mix: 0.45 } }, { type: 'filter', params: { kind: 'lowpass', cutoff: 3500 } }, { type: 'tremolo', params: { rate: 0.8, depth: 0.15 } }] },
  { name: 'Underwater', for: 'anything', effects: [{ type: 'filter', params: { kind: 'lowpass', cutoff: 550, resonance: 4 } }, { type: 'phaser', params: { rate: 0.3 } }, { type: 'reverb', params: { mix: 0.35 } }] },
  { name: 'Funky wah', for: 'guitar, keys', effects: [{ type: 'autowah', params: { rate: 3 } }, { type: 'compressor' }] },
]

const CATEGORIES = [...new Set(EFFECTS.map((e) => e.category))]

/** What the rack can do to a track's effects: the looper and the Studio both provide these. */
export interface EffectActions {
  addEffects: (trackId: string, list: { type: EffectType; params?: EffectParams }[]) => void
  updateEffect: (trackId: string, effectId: string, patch: { on?: boolean; params?: EffectParams }) => void
  removeEffect: (trackId: string, effectId: string) => void
  moveEffect: (trackId: string, effectId: string, by: number) => void
}

const looperActions: EffectActions = {
  addEffects: (t, l) => looper.addEffects(t, l),
  updateEffect: (t, e, p) => looper.updateEffect(t, e, p),
  removeEffect: (t, e) => looper.removeEffect(t, e),
  moveEffect: (t, e, by) => looper.moveEffect(t, e, by),
}

/** `wide` lays the chain out side by side, like pedals on a board, and opens the picker when it is empty. */
export default function EffectRack({ trackId, effects, actions = looperActions, wide = false }: { trackId: string; effects: EffectSlot[]; actions?: EffectActions; wide?: boolean }) {
  const [adding, setAdding] = useState(wide && effects.length === 0)
  const fx = actions

  return (
    <div className={wide ? 'grid items-start gap-2 md:grid-cols-2 2xl:grid-cols-3' : 'space-y-2'}>
      {effects.length === 0 && !adding && <p className="text-xs text-muted">No effects yet. Add reverb, echo, distortion and more, or start from a preset.</p>}
      {effects.map((e, i) => (
        <EffectCard key={e.id} trackId={trackId} fx={e} first={i === 0} last={i === effects.length - 1} actions={actions} />
      ))}
      {adding ? (
        <div className={`space-y-3 ${wide ? 'col-span-full' : 'rounded-xl border border-amber/40 bg-panel-2 p-3'}`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Add an effect</span>
            <button className="text-muted hover:text-cream" onClick={() => setAdding(false)} aria-label="Close">
              <X size={16} />
            </button>
          </div>
          <div>
            <div className="mb-1 flex items-center gap-1 text-xs uppercase tracking-wider text-amber">
              <Sparkles size={12} /> Presets
            </div>
            <div className="flex flex-wrap gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  className="chip"
                  title={`For ${p.for}: ${p.effects.map((e) => effectDef(e.type).name).join(' → ')}`}
                  onClick={() => {
                    fx.addEffects(trackId, p.effects)
                    setAdding(false)
                  }}
                >
                  {p.name} <span className="text-muted">· {p.for}</span>
                </button>
              ))}
            </div>
          </div>
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <div className="mb-1 text-xs uppercase tracking-wider text-muted">{cat}</div>
              <div className="flex flex-wrap gap-1">
                {EFFECTS.filter((e) => e.category === cat).map((e) => (
                  <button
                    key={e.type}
                    className="chip"
                    title={e.about}
                    onClick={() => {
                      fx.addEffects(trackId, [{ type: e.type }])
                      setAdding(false)
                    }}
                  >
                    {e.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <button className="chip inline-flex items-center gap-1 justify-self-start border-amber/50 text-amber" onClick={() => setAdding(true)}>
          <Plus size={12} /> Add effect
        </button>
      )}
    </div>
  )
}

function EffectCard({ trackId, fx, first, last, actions }: { trackId: string; fx: EffectSlot; first: boolean; last: boolean; actions: EffectActions }) {
  const def = effectDef(fx.type)
  const [open, setOpen] = useState(true)
  const set = (id: string, value: number | string) => actions.updateEffect(trackId, fx.id, { params: { [id]: value } })
  return (
    <div className={`rounded-xl border p-2.5 ${fx.on ? 'border-line bg-panel-2' : 'border-line/50 bg-panel-2/40 opacity-60'}`}>
      <div className="flex items-center gap-2">
        <button className={`rounded-full p-1 ${fx.on ? 'bg-sage/20 text-sage' : 'bg-panel text-muted'}`} onClick={() => actions.updateEffect(trackId, fx.id, { on: !fx.on })} aria-label={fx.on ? `Switch ${def.name} off` : `Switch ${def.name} on`} aria-pressed={fx.on}>
          <Power size={13} />
        </button>
        <button className="flex-1 text-left text-sm font-semibold" onClick={() => setOpen((o) => !o)} title={def.about}>
          {def.name}
        </button>
        <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={first} onClick={() => actions.moveEffect(trackId, fx.id, -1)} aria-label="Move earlier in the chain">
          <ChevronUp size={14} />
        </button>
        <button className="p-1 text-muted hover:text-cream disabled:opacity-30" disabled={last} onClick={() => actions.moveEffect(trackId, fx.id, 1)} aria-label="Move later in the chain">
          <ChevronDown size={14} />
        </button>
        <button className="p-1 text-muted hover:text-coral" onClick={() => actions.removeEffect(trackId, fx.id)} aria-label={`Remove ${def.name}`}>
          <X size={14} />
        </button>
      </div>
      {open && (
        <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
          {def.choices?.map((c) => (
            <label key={c.id} className="flex items-center justify-between gap-2 text-xs text-muted">
              {c.label}
              <select className="rounded-md border border-line bg-panel px-1.5 py-0.5 text-cream" value={String(fx.params[c.id])} onChange={(e) => set(c.id, e.target.value)}>
                {c.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
          {def.knobs.map((k) => {
            const value = Number(fx.params[k.id])
            const hidden = fx.type === 'delay' && k.id === 'time' && fx.params.sync !== 'free'
            if (hidden) return null
            return (
              <label key={k.id} className="text-xs text-muted">
                <span className="flex justify-between">
                  {k.label}
                  <span className="font-mono text-cream">{k.unit === 'Hz' && value >= 1000 ? `${(value / 1000).toFixed(1)} kHz` : `${+value.toFixed(k.step < 0.01 ? 3 : 2)}${k.unit ? ` ${k.unit}` : ''}`}</span>
                </span>
                <input type="range" className="w-full" min={k.min} max={k.max} step={k.step} value={value} onChange={(e) => set(k.id, Number(e.target.value))} />
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}
