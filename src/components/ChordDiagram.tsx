export interface Voicing {
  frets: number[] // relative to baseFret; -1 muted, 0 open
  fingers: number[]
  baseFret: number
  barres: number[]
  capo?: boolean
  midi: number[]
}

/** Classic vertical chord box (low E on the left). */
export default function ChordDiagram({ v, size = 150 }: { v: Voicing; size?: number }) {
  const strings = v.frets.length
  const rows = 4
  const padX = 22
  const padTop = 30
  const w = size
  const gridW = w - padX * 2
  const sx = gridW / (strings - 1)
  const fy = 26
  const h = padTop + rows * fy + 22

  const x = (s: number) => padX + s * sx
  const y = (f: number) => padTop + (f - 0.5) * fy

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} overflow="visible" role="img" aria-label="Chord diagram">
      {/* nut or base fret label */}
      {v.baseFret === 1 ? (
        <rect x={padX - 1} y={padTop - 5} width={gridW + 2} height="5" fill="#efe6d6" rx="1" />
      ) : (
        <text x={padX - 8} y={padTop + fy / 2 + 4} textAnchor="end" fontSize="11" fill="#f2a541" fontFamily="JetBrains Mono">
          {v.baseFret}fr
        </text>
      )}
      {Array.from({ length: rows + 1 }, (_, r) => (
        <line key={r} x1={padX} x2={padX + gridW} y1={padTop + r * fy} y2={padTop + r * fy} stroke="#6f6558" strokeWidth="1.2" />
      ))}
      {Array.from({ length: strings }, (_, s) => (
        <line key={s} x1={x(s)} x2={x(s)} y1={padTop} y2={padTop + rows * fy} stroke="#a39887" strokeWidth={1 + (strings - s) * 0.12} />
      ))}
      {/* barres */}
      {v.barres.map((b) => {
        const idx = v.frets.map((f, i) => (f === b ? i : -1)).filter((i) => i >= 0)
        if (idx.length < 2) return null
        const from = Math.min(...idx)
        const to = Math.max(...idx)
        return <rect key={b} x={x(from) - 8} y={y(b) - 8} width={x(to) - x(from) + 16} height="16" rx="8" fill="#f2a541" />
      })}
      {/* dots + open/muted markers */}
      {v.frets.map((f, s) => {
        if (f === -1)
          return (
            <text key={s} x={x(s)} y={padTop - 11} textAnchor="middle" fontSize="12" fill="#a39887" fontFamily="Inter">
              ✕
            </text>
          )
        if (f === 0) return <circle key={s} cx={x(s)} cy={padTop - 15} r="4.5" fill="none" stroke="#efe6d6" strokeWidth="1.5" />
        const inBarre = v.barres.includes(f) && v.fingers[s] === v.fingers[v.frets.indexOf(f)]
        return (
          <g key={s}>
            {!inBarre && <circle cx={x(s)} cy={y(f)} r="8.5" fill="#f2a541" />}
            {v.fingers[s] > 0 && (
              <text x={x(s)} y={y(f) + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1b1815" fontFamily="Inter">
                {v.fingers[s]}
              </text>
            )}
          </g>
        )
      })}
      {/* string names */}
      {['E', 'A', 'D', 'G', 'B', 'e'].slice(0, strings).map((n, s) => (
        <text key={s} x={x(s)} y={h - 4} textAnchor="middle" fontSize="10" fill="#6f6558" fontFamily="JetBrains Mono">
          {n}
        </text>
      ))}
    </svg>
  )
}
