import { useMemo } from 'react'

export type DotKind = 'root' | 'note' | 'chord' | 'chordRoot' | 'dim' | 'active'

export interface Dot {
  string: number // 0 = lowest string
  fret: number
  label: string
  kind: DotKind
}

interface Props {
  tuning: number[]
  stringNames: string[]
  maxFret: number
  leftHanded?: boolean
  dots: Dot[]
  onNoteClick?: (string: number, fret: number) => void
  /** Optional highlight range [lo, hi] drawn behind the strings. */
  window?: [number, number] | null
}

const INLAYS = [3, 5, 7, 9, 15, 17, 19, 21]
const DOUBLE = [12, 24]

const COLORS: Record<DotKind, { fill: string; text: string; stroke?: string; opacity?: number }> = {
  root: { fill: '#ef6c4a', text: '#1a0f0a' },
  note: { fill: '#efe6d6', text: '#1b1815' },
  chord: { fill: '#f2a541', text: '#1b1815' },
  chordRoot: { fill: '#ef6c4a', text: '#1a0f0a', stroke: '#f2a541' },
  dim: { fill: '#efe6d6', text: '#1b1815', opacity: 0.18 },
  active: { fill: '#7fb2d9', text: '#0b1620', stroke: '#ffffff' },
}

export default function Fretboard({ tuning, stringNames, maxFret, leftHanded, dots, onNoteClick, window }: Props) {
  const n = tuning.length
  const stringGap = 30
  const top = 26
  const nutX = 64
  const openW = 44
  const boardW = Math.max(700, maxFret * 52)
  const height = top * 2 + stringGap * (n - 1) + 22
  const width = nutX + boardW + 20

  // gently tapered fret spacing (half the taper of a real guitar, so high frets stay readable)
  const fretX = useMemo(() => {
    const w = Array.from({ length: maxFret }, (_, i) => 2 ** (-i / 24))
    const total = w.reduce((a, b) => a + b, 0)
    const xs = [nutX]
    for (let i = 0; i < maxFret; i++) xs.push(xs[i] + (w[i] / total) * boardW)
    return xs
  }, [maxFret, boardW])

  const mx = (x: number) => (leftHanded ? width - x : x)
  const yOf = (s: number) => top + (n - 1 - s) * stringGap
  const noteX = (f: number) => (f === 0 ? nutX - openW / 2 : (fretX[f - 1] + fretX[f]) / 2)
  const midY = top + ((n - 1) * stringGap) / 2

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-[#15110e] p-2 [scrollbar-color:#332d26_transparent]">
      <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: maxFret <= 15 ? 560 : 980, width: '100%' }} role="img" aria-label="Guitar fretboard">
        <defs>
          <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3b2619" />
            <stop offset=".5" stopColor="#2f1d13" />
            <stop offset="1" stopColor="#3b2619" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* board */}
        <rect x={Math.min(mx(nutX), mx(fretX[maxFret]))} y={top - 14} width={fretX[maxFret] - nutX} height={(n - 1) * stringGap + 28} fill="url(#wood)" rx="4" />

        {/* position window highlight */}
        {window && (
          <rect
            x={Math.min(mx(window[0] === 0 ? nutX - openW : fretX[Math.max(0, window[0] - 1)]), mx(fretX[Math.min(maxFret, window[1])]))}
            y={top - 16}
            width={Math.abs(fretX[Math.min(maxFret, window[1])] - (window[0] === 0 ? nutX - openW : fretX[Math.max(0, window[0] - 1)]))}
            height={(n - 1) * stringGap + 32}
            fill="#f2a541"
            opacity=".08"
            rx="6"
          />
        )}

        {/* inlays */}
        {INLAYS.filter((f) => f <= maxFret).map((f) => (
          <circle key={f} cx={mx(noteX(f))} cy={midY} r="6" fill="#d9cdb6" opacity=".22" />
        ))}
        {DOUBLE.filter((f) => f <= maxFret).map((f) => (
          <g key={f}>
            <circle cx={mx(noteX(f))} cy={midY - stringGap} r="6" fill="#d9cdb6" opacity=".22" />
            <circle cx={mx(noteX(f))} cy={midY + stringGap} r="6" fill="#d9cdb6" opacity=".22" />
          </g>
        ))}

        {/* frets + nut */}
        {fretX.map((x, i) => (
          <line key={i} x1={mx(x)} x2={mx(x)} y1={top - 14} y2={top + (n - 1) * stringGap + 14} stroke={i === 0 ? '#e8e0d0' : '#9d978d'} strokeWidth={i === 0 ? 6 : 2.2} />
        ))}

        {/* strings */}
        {tuning.map((_, s) => (
          <g key={s}>
            <line x1={mx(nutX - openW)} x2={mx(fretX[maxFret])} y1={yOf(s)} y2={yOf(s)} stroke="#cfc6b6" strokeWidth={0.8 + (s < n / 2 ? (n / 2 - s) * 0.45 : 0)} opacity=".85" />
            <text x={mx(nutX - openW - 14)} y={yOf(s) + 4} textAnchor="middle" fontSize="12" fill="#a39887" fontFamily="JetBrains Mono">
              {stringNames[s]}
            </text>
          </g>
        ))}

        {/* fret numbers */}
        {Array.from({ length: maxFret + 1 }, (_, f) => (
          <text key={f} x={mx(noteX(f))} y={height - 6} textAnchor="middle" fontSize="11" fill={INLAYS.includes(f) || DOUBLE.includes(f) ? '#f2a541' : '#6f6558'} fontFamily="JetBrains Mono">
            {f}
          </text>
        ))}

        {/* click targets */}
        {onNoteClick &&
          tuning.map((_, s) =>
            Array.from({ length: maxFret + 1 }, (_, f) => {
              const x0 = f === 0 ? nutX - openW : fretX[f - 1]
              const x1 = f === 0 ? nutX : fretX[f]
              return (
                <rect
                  key={`${s}-${f}`}
                  x={Math.min(mx(x0), mx(x1))}
                  y={yOf(s) - stringGap / 2}
                  width={x1 - x0}
                  height={stringGap}
                  fill="transparent"
                  className="cursor-pointer"
                  onClick={() => onNoteClick(s, f)}
                />
              )
            }),
          )}

        {/* dots */}
        {dots.map((d) => {
          const c = COLORS[d.kind]
          return (
            <g key={`${d.string}-${d.fret}`} opacity={c.opacity ?? 1} style={{ pointerEvents: 'none' }} filter={d.kind === 'active' ? 'url(#glow)' : undefined}>
              <circle cx={mx(noteX(d.fret))} cy={yOf(d.string)} r={d.kind === 'active' ? 13 : 11.5} fill={c.fill} stroke={c.stroke ?? 'none'} strokeWidth="2" />
              {d.label && (
                <text x={mx(noteX(d.fret))} y={yOf(d.string) + 4} textAnchor="middle" fontSize={d.label.length > 2 ? 9 : 11} fontWeight="700" fill={c.text} fontFamily="Inter">
                  {d.label}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
