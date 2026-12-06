// A labelled outline of an electric guitar (the same parts names apply to acoustics,
// which have a sound hole instead of pickups).

const INK = '#efe6d6'
const MUTED = '#a39887'
const AMBER = '#f2a541'
const WOOD = '#3a2c20'

const LABELS: { name: string; x: number; y: number; tx: number; ty: number }[] = [
  { name: 'Headstock', x: 60, y: 128, tx: 56, ty: 200 },
  { name: 'Tuners (machine heads)', x: 98, y: 96, tx: 120, ty: 40 },
  { name: 'Nut', x: 126, y: 122, tx: 150, ty: 200 },
  { name: 'Frets', x: 200, y: 112, tx: 230, ty: 40 },
  { name: 'Fret markers (inlays)', x: 268, y: 122, tx: 300, ty: 200 },
  { name: 'Neck & fretboard', x: 330, y: 130, tx: 340, ty: 40 },
  { name: 'Pickups', x: 520, y: 114, tx: 500, ty: 30 },
  { name: 'Bridge & saddles', x: 586, y: 122, tx: 590, ty: 40 },
  { name: 'Volume & tone knobs', x: 610, y: 168, tx: 600, ty: 232 },
  { name: 'Strap buttons', x: 676, y: 122, tx: 660, ty: 70 },
  { name: 'Body', x: 470, y: 176, tx: 430, ty: 232 },
  { name: 'Output jack', x: 640, y: 182, tx: 690, ty: 210 },
]

/** The parts of the guitar, labelled. */
export default function GuitarAnatomy() {
  const frets = Array.from({ length: 19 }, (_, i) => 130 + 300 * (1 - 2 ** (-i / 9)))
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 760 250" className="h-auto w-full min-w-[620px]" role="img" aria-label="Parts of the guitar">
        <title>Parts of the guitar</title>
        {/* headstock */}
        <path d="M40 104 L126 110 L126 134 L40 140 Q28 122 40 104 Z" fill={WOOD} stroke={AMBER} strokeWidth="2" />
        {[54, 74, 94, 114].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={i % 2 ? 100 : 98} r="5" fill="#c9c3b8" />
            <circle cx={x} cy={i % 2 ? 144 : 146} r="5" fill="#c9c3b8" />
          </g>
        ))}
        {/* neck */}
        <rect x="126" y="110" width="330" height="24" fill="#4a3526" stroke={AMBER} strokeWidth="1" />
        <rect x="126" y="108" width="5" height="28" fill={INK} />
        {frets.map((x, i) => (
          <line key={i} x1={x} x2={x} y1="110" y2="134" stroke="#c9c3b8" strokeWidth="1.5" />
        ))}
        {[2, 4, 6, 8].map((i) => (
          <circle key={i} cx={(frets[i] + frets[i + 1]) / 2} cy="122" r="3" fill={INK} />
        ))}
        {/* body (double cutaway) */}
        <path
          d="M440 92 Q470 40 540 58 Q560 64 570 80 Q610 60 660 74 Q706 92 700 122 Q706 154 660 170 Q610 186 570 164 Q560 182 540 188 Q470 204 440 152 Q450 122 440 92 Z"
          fill={WOOD}
          stroke={AMBER}
          strokeWidth="2"
        />
        {/* pickups, bridge, knobs, jack, strap buttons */}
        {[500, 540].map((x) => (
          <rect key={x} x={x} y="104" width="18" height="38" rx="3" fill="#1b1815" stroke="#6f6558" />
        ))}
        <rect x="578" y="106" width="16" height="34" rx="2" fill="#8b8378" />
        {[600, 622].map((x) => (
          <circle key={x} cx={x} cy="166" r="7" fill="#c9c3b8" />
        ))}
        <circle cx="642" cy="182" r="4" fill="#c9c3b8" />
        <circle cx="702" cy="122" r="4" fill={INK} />
        <circle cx="538" cy="60" r="4" fill={INK} />
        {/* strings */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="126" x2="586" y1={113 + i * 3.6} y2={113 + i * 3.6} stroke={INK} strokeWidth="0.6" opacity="0.8" />
        ))}
        {LABELS.map((l) => (
          <g key={l.name}>
            <line x1={l.x} y1={l.y} x2={l.tx} y2={l.ty} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={l.x} cy={l.y} r="2.5" fill={AMBER} />
            <text x={l.tx} y={l.ty + (l.ty > l.y ? 12 : -4)} fontSize="12" fill={INK} textAnchor="middle" fontFamily="Inter">
              {l.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
