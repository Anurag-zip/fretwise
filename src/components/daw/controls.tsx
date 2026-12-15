// The Studio's own controls: knob, fader, slim slider, level meter, tool button and popover.

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { LucideIcon } from 'lucide-react'
import { gainToDb } from '../../audio/daw/dsp'
import { dragPointer, useFrame } from './hooks'

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

interface ControlProps {
  value: number
  min: number
  max: number
  /** Double-click goes back to this value. */
  reset: number
  label: string
  /** The value as read aloud and shown in the tooltip. */
  text: string
  onChange: (v: number) => void
  /** Called once when the gesture ends (for the undo history). */
  onDone?: () => void
}

/** Arrow keys, Home and End for the custom sliders. */
function sliderKeys(e: KeyboardEvent, { value, min, max, onChange, onDone }: ControlProps) {
  const step = (max - min) / 50
  const keys: Record<string, number> = { ArrowUp: value + step, ArrowRight: value + step, ArrowDown: value - step, ArrowLeft: value - step, Home: min, End: max }
  if (!(e.key in keys)) return
  e.preventDefault()
  e.stopPropagation()
  onChange(clamp(keys[e.key], min, max))
  onDone?.()
}

const aria = ({ value, min, max, label, text }: ControlProps) => ({ role: 'slider', tabIndex: 0, 'aria-label': label, 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-valuetext': text, title: `${label}: ${text} (double-click to reset)` })

/** A point on the knob's circle, 0° at the top. */
const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180
  return `${16 + r * Math.cos(a)} ${16 + r * Math.sin(a)}`
}

/** A rotary knob: drag up or down. The arc starts at the reset position, so pan shows its side. */
export function Knob({ size = 26, color = 'var(--color-cream)', ...c }: ControlProps & { size?: number; color?: string }) {
  const angle = (v: number) => -135 + (270 * (v - c.min)) / (c.max - c.min)
  const [a, b] = [angle(c.reset), angle(c.value)].sort((x, y) => x - y)
  return (
    <div
      {...aria(c)}
      className="shrink-0 cursor-ns-resize touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-amber"
      style={{ width: size, height: size }}
      onKeyDown={(e) => sliderKeys(e, c)}
      onDoubleClick={() => {
        c.onChange(c.reset)
        c.onDone?.()
      }}
      onPointerDown={(e) => {
        const v0 = c.value
        dragPointer(
          e,
          (_dx, dy, ev) => c.onChange(clamp(v0 - (dy / (ev.shiftKey ? 600 : 140)) * (c.max - c.min), c.min, c.max)),
          () => c.onDone?.(),
        )
      }}
    >
      <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden>
        <path d={`M${point(-135, 13.5)} A13.5 13.5 0 1 1 ${point(135, 13.5)}`} fill="none" stroke="#453d34" strokeWidth={3} strokeLinecap="round" />
        {b - a > 1 && <path d={`M${point(a, 13.5)} A13.5 13.5 0 ${b - a > 180 ? 1 : 0} 1 ${point(b, 13.5)}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />}
        <circle cx={16} cy={16} r={8.5} fill="#453d34" />
        <path d={`M${point(angle(c.value), 3)} L${point(angle(c.value), 8)}`} stroke="var(--color-cream)" strokeWidth={2.5} strokeLinecap="round" />
      </svg>
    </div>
  )
}

const CAP = 22

/** A vertical mixer fader that fills its parent's height. The tick marks 0 dB. */
export function Fader({ color = 'var(--color-cream)', ...c }: ControlProps & { color?: string }) {
  const at = ((c.value - c.min) / (c.max - c.min)) * 100
  const unity = ((1 - c.min) / (c.max - c.min)) * 100
  return (
    <div
      {...aria(c)}
      aria-orientation="vertical"
      className="group relative h-full w-8 cursor-ns-resize touch-none rounded outline-none focus-visible:ring-2 focus-visible:ring-amber"
      onKeyDown={(e) => sliderKeys(e, c)}
      onDoubleClick={() => {
        c.onChange(c.reset)
        c.onDone?.()
      }}
      onPointerDown={(e) => {
        const travel = e.currentTarget.clientHeight - CAP
        const v0 = c.value
        dragPointer(
          e,
          (_dx, dy, ev) => c.onChange(clamp(v0 - ((dy / travel) * (c.max - c.min)) / (ev.shiftKey ? 5 : 1), c.min, c.max)),
          () => c.onDone?.(),
        )
      }}
    >
      <div className="absolute inset-x-0" style={{ top: CAP / 2, bottom: CAP / 2 }}>
        <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 rounded-full bg-ink" />
        <div className="absolute bottom-0 left-1/2 w-1 -translate-x-1/2 rounded-full" style={{ height: `${at}%`, background: color }} />
        <div className="absolute inset-x-0 h-px bg-muted/60" style={{ bottom: `${unity}%` }} />
        <div className="absolute left-1/2 flex w-6 -translate-x-1/2 items-center rounded bg-[#54493e] shadow-md shadow-black/50 group-hover:bg-[#65594c]" style={{ height: CAP, bottom: `calc(${at}% - ${CAP / 2}px)` }}>
          <div className="h-0.5 w-full bg-cream" />
        </div>
      </div>
    </div>
  )
}

interface SlimProps {
  value: number
  min: number
  max: number
  step: number
  reset?: number
  label: string
  color?: string
  className?: string
  onChange: (v: number) => void
  onDone?: () => void
}

/** A thin horizontal slider (a native range input, so it works with the keyboard and screen readers). */
export function Slim({ value, min, max, step, reset, label, color, className = '', onChange, onDone }: SlimProps) {
  const at = `${((clamp(value, min, max) - min) / (max - min || 1)) * 100}%`
  return (
    <input
      type="range"
      aria-label={label}
      title={label}
      className={`slim ${className}`}
      style={{ '--at': at, '--fill': color } as CSSProperties}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      onPointerUp={onDone}
      onKeyUp={onDone}
      onDoubleClick={() => {
        if (reset === undefined) return
        onChange(reset)
        onDone?.()
      }}
    />
  )
}

/** A peak meter on a dB scale (−48 dB to 0), falling back slowly. `active` runs the animation. */
export function Meter({ level, active, horizontal = false, className = '' }: { level: () => number; active: boolean; horizontal?: boolean; className?: string }) {
  const bar = useRef<HTMLDivElement>(null)
  const hold = useRef(0)
  useEffect(() => {
    if (active || !bar.current) return
    hold.current = 0
    bar.current.style.clipPath = 'inset(100%)'
  }, [active])
  useFrame(() => {
    hold.current = Math.max(level(), hold.current * 0.94)
    const pct = hold.current > 0.0001 ? clamp(((gainToDb(hold.current) + 48) / 48) * 100, 0, 100) : 0
    if (bar.current) bar.current.style.clipPath = horizontal ? `inset(0 ${100 - pct}% 0 0)` : `inset(${100 - pct}% 0 0 0)`
  }, active)
  return (
    <div className={`overflow-hidden rounded-full bg-ink ${className}`} aria-hidden>
      <div ref={bar} className={`h-full w-full from-sage from-70% via-amber via-88% to-coral ${horizontal ? 'bg-linear-to-r' : 'bg-linear-to-t'}`} style={{ clipPath: 'inset(100%)' }} />
    </div>
  )
}

export function ToolButton({ icon: Icon, label, text, onClick, disabled, on }: { icon: LucideIcon; label: string; text?: string; onClick: () => void; disabled?: boolean; on?: boolean }) {
  return (
    <button className={`tool ${text ? '' : 'w-8 px-0'} ${on ? 'tool-on' : ''}`} onClick={onClick} disabled={disabled} title={label} aria-label={label} aria-pressed={on}>
      <Icon size={16} />
      {text}
    </button>
  )
}

/** A small square switch: mute, solo, record-arm. */
export function MixToggle({ on, onClick, title, onClass, children }: { on: boolean; onClick: () => void; title: string; onClass: string; children: ReactNode }) {
  return (
    <button className={`grid h-6 w-6 shrink-0 place-items-center rounded text-[11px] font-bold outline-none focus-visible:ring-2 focus-visible:ring-cream ${on ? onClass : 'bg-ink text-cream/70 hover:text-cream'}`} onClick={onClick} title={title} aria-label={title} aria-pressed={on}>
      {children}
    </button>
  )
}

/** A button that opens a panel above everything else (never cut off by a scrolling parent). */
export function Popover({ button, label, className = 'tool', width = 260, children }: { button: ReactNode; label: string; className?: string; width?: number; children: (close: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false)
  const anchor = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  // below the button, or above it when there is more room there
  useLayoutEffect(() => {
    const a = anchor.current?.getBoundingClientRect()
    const el = panel.current
    if (!open || !a || !el) return
    const below = window.innerHeight - a.bottom
    const up = el.scrollHeight + 12 > below && a.top > below
    el.style.left = `${clamp(a.left, 8, Math.max(8, window.innerWidth - el.offsetWidth - 8))}px`
    el.style.maxHeight = `${(up ? a.top : below) - 12}px`
    if (up) el.style.bottom = `${window.innerHeight - a.top + 4}px`
    else el.style.top = `${a.bottom + 4}px`
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const down = (e: PointerEvent) => {
      const t = e.target as Node
      if (!panel.current?.contains(t) && !anchor.current?.contains(t)) close()
    }
    const key = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('pointerdown', down)
    window.addEventListener('keydown', key)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('keydown', key)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <>
      <button ref={anchor} className={className} onClick={() => setOpen((o) => !o)} aria-label={label} aria-expanded={open} title={label}>
        {button}
      </button>
      {open &&
        createPortal(
          <div ref={panel} className="fixed z-50 overflow-y-auto rounded-lg border border-line bg-panel-2 p-1 shadow-2xl shadow-black/60" style={{ width, maxWidth: 'calc(100vw - 16px)' }}>
            {children(() => setOpen(false))}
          </div>,
          document.body,
        )}
    </>
  )
}

export function MenuItem({ icon: Icon, label, hint, onClick, disabled, danger }: { icon: LucideIcon; label: string; hint?: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button className={`flex w-full items-start gap-2.5 rounded-md px-2.5 py-2 text-left text-sm outline-none hover:bg-line focus-visible:bg-line disabled:pointer-events-none disabled:opacity-35 ${danger ? 'text-coral' : ''}`} onClick={onClick} disabled={disabled}>
      <Icon size={15} className="mt-0.5 shrink-0 opacity-70" />
      <span>
        {label}
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </button>
  )
}
