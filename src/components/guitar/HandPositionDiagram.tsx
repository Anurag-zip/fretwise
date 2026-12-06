import type { ReactNode } from 'react'
import type { HandView } from '../../course/guitar/types'

// Simple labelled illustrations of posture and hand positions, drawn in the app's palette.

const INK = '#efe6d6'
const MUTED = '#a39887'
const AMBER = '#f2a541'
const CORAL = '#ef6c4a'
const SAGE = '#8fb58a'
const WOOD = '#3a2c20'
const SKIN = '#d9b48f'

/** A label with a thin leader line from (x1,y1) on the drawing to the text at (x2,y2). */
function Label({ x1, y1, x2, y2, children, anchor = 'start', color = INK }: { x1: number; y1: number; x2: number; y2: number; children: ReactNode; anchor?: 'start' | 'end' | 'middle'; color?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx={x1} cy={y1} r="2.5" fill={AMBER} />
      <text x={x2 + (anchor === 'start' ? 4 : anchor === 'end' ? -4 : 0)} y={y2 + 4} fontSize="12" fill={color} textAnchor={anchor} fontFamily="Inter">
        {children}
      </text>
    </g>
  )
}

const Mark = ({ x, y, ok }: { x: number; y: number; ok: boolean }) => (
  <text x={x} y={y} fontSize="20" fontWeight="700" fill={ok ? SAGE : CORAL} textAnchor="middle">
    {ok ? '✓' : '✕'}
  </text>
)

function PostureSitting() {
  return (
    <>
      {/* chair */}
      <path d="M60 150 h80 M70 150 v50 M130 150 v50 M60 150 v-70" stroke={MUTED} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* body */}
      <circle cx="98" cy="38" r="16" fill={SKIN} />
      <path d="M98 56 L104 138 L170 142 L172 198" stroke={SKIN} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* guitar resting on the right thigh, neck slightly raised */}
      <ellipse cx="150" cy="118" rx="38" ry="30" fill={WOOD} stroke={AMBER} strokeWidth="2" />
      <circle cx="150" cy="116" r="8" fill="#1b1815" />
      <path d="M182 108 L300 76" stroke={AMBER} strokeWidth="9" strokeLinecap="round" />
      <rect x="296" y="62" width="26" height="16" rx="3" transform="rotate(-15 309 70)" fill={WOOD} stroke={AMBER} strokeWidth="2" />
      {/* arms */}
      <path d="M100 66 L128 104 L150 112" stroke={SKIN} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M100 66 L190 72 L262 84" stroke={SKIN} strokeWidth="9" fill="none" strokeLinecap="round" />
      <Label x1={250} y1={80} x2={356} y2={30} anchor="end">Neck angled slightly up</Label>
      <Label x1={98} y1={64} x2={10} y2={14}>Shoulders relaxed, back straight</Label>
      <Label x1={124} y1={120} x2={196} y2={160}>Body touching your torso</Label>
      <Label x1={160} y1={146} x2={196} y2={182}>Rests on the right leg</Label>
      <Label x1={172} y1={196} x2={210} y2={206}>Feet flat on the floor</Label>
    </>
  )
}

function PostureStanding() {
  return (
    <>
      <circle cx="110" cy="30" r="16" fill={SKIN} />
      <path d="M110 48 L112 140 M112 140 L96 204 M112 140 L128 204" stroke={SKIN} strokeWidth="14" fill="none" strokeLinecap="round" />
      <ellipse cx="132" cy="118" rx="36" ry="28" fill={WOOD} stroke={AMBER} strokeWidth="2" />
      <path d="M160 104 L276 44" stroke={AMBER} strokeWidth="9" strokeLinecap="round" />
      {/* strap */}
      <path d="M100 58 Q84 96 104 132 M100 58 Q140 50 168 98" stroke={CORAL} strokeWidth="4" fill="none" />
      <path d="M110 58 L136 100 L136 112" stroke={SKIN} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M110 58 L190 70 L232 66" stroke={SKIN} strokeWidth="9" fill="none" strokeLinecap="round" />
      <Label x1={250} y1={56} x2={238} y2={20}>Neck up about 30°</Label>
      <Label x1={90} y1={96} x2={8} y2={100}>Strap set so the guitar</Label>
      <text x="12" y="118" fontSize="12" fill={INK} fontFamily="Inter">
        sits where it did seated
      </text>
      <Label x1={150} y1={130} x2={176} y2={176}>Arm rests on the body edge</Label>
    </>
  )
}

function PickGrip() {
  return (
    <>
      {/* curled index finger, seen from the side */}
      <path d="M40 150 Q120 150 170 120 Q200 100 190 76" stroke={SKIN} strokeWidth="30" fill="none" strokeLinecap="round" />
      {/* pick */}
      <path d="M150 104 L214 92 L176 150 Z" fill={AMBER} stroke="#b57a26" strokeWidth="2" strokeLinejoin="round" />
      {/* thumb on top */}
      <path d="M60 70 Q130 56 196 96" stroke="#e8c49f" strokeWidth="28" fill="none" strokeLinecap="round" />
      <Label x1={120} y1={64} x2={96} y2={20}>Thumb pad flat on the pick</Label>
      <Label x1={130} y1={146} x2={60} y2={196}>Side of the index finger behind it</Label>
      <Label x1={192} y1={138} x2={356} y2={180} anchor="end">Only the tip shows (2–3 mm)</Label>
          </>
  )
}

function ThumbBehindNeck() {
  return (
    <>
      {/* neck cross-section */}
      <path d="M110 110 A70 50 0 0 0 250 110 Z" fill={WOOD} stroke={AMBER} strokeWidth="2" />
      <rect x="110" y="100" width="140" height="10" fill="#5a4330" />
      {[124, 148, 172, 196, 220, 240].map((x) => (
        <circle key={x} cx={x} cy="98" r="3" fill={INK} />
      ))}
      {/* fingers arching over */}
      <path d="M60 30 Q120 0 150 92" stroke={SKIN} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M60 30 Q160 -10 196 92" stroke={SKIN} strokeWidth="14" fill="none" strokeLinecap="round" />
      {/* palm and thumb behind */}
      <path d="M60 30 Q30 120 150 170 Q180 176 186 162" stroke={SKIN} strokeWidth="18" fill="none" strokeLinecap="round" />
      <Label x1={176} y1={40} x2={356} y2={24} anchor="end">Arched fingers, tips down</Label>
      <Label x1={184} y1={162} x2={356} y2={200} anchor="end">Thumb behind the neck</Label>
      <Label x1={96} y1={120} x2={8} y2={196}>A gap under the palm</Label>
    </>
  )
}

function Fingertip() {
  const frets = [80, 180, 280]
  return (
    <>
      <rect x="30" y="120" width="300" height="24" fill={WOOD} />
      {frets.map((x) => (
        <rect key={x} x={x} y="110" width="6" height="34" rx="2" fill="#c9c3b8" />
      ))}
      <line x1="30" y1="116" x2="330" y2="116" stroke={INK} strokeWidth="2" />
      {/* good finger: just behind the fret */}
      <path d="M150 20 Q176 60 170 112" stroke={SKIN} strokeWidth="22" fill="none" strokeLinecap="round" />
      <Mark x={170} y={176} ok />
      {/* bad finger: far from the fret */}
      <path d="M100 30 Q116 70 112 112" stroke={SKIN} strokeWidth="22" fill="none" strokeLinecap="round" opacity="0.45" />
      <Mark x={112} y={176} ok={false} />
      <Label x1={176} y1={108} x2={214} y2={70}>Behind the fret: clean</Label>
      <Label x1={112} y1={104} x2={10} y2={40}>Too far back: buzz</Label>
      <text x="180" y="206" textAnchor="middle" fontSize="12" fill={MUTED} fontFamily="Inter">
        Press only as hard as you need for a clear note.
      </text>
    </>
  )
}

function Wrist() {
  const arm = (x: number, d: string, ok: boolean) => (
    <g>
      <path d={d} stroke={SKIN} strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ok ? 1 : 0.55} />
      <Mark x={x} y={200} ok={ok} />
    </g>
  )
  return (
    <>
      <rect x="20" y="20" width="320" height="14" rx="4" fill={WOOD} stroke={AMBER} />
      <text x="180" y="14" textAnchor="middle" fontSize="11" fill={MUTED} fontFamily="Inter">
        neck
      </text>
      {arm(90, 'M60 180 L84 112 L92 50', true)}
      {arm(250, 'M210 180 L230 120 L284 98 L274 50', false)}
      <Label x1={84} y1={112} x2={112} y2={150}>Straight, relaxed wrist</Label>
      <Label x1={230} y1={120} x2={160} y2={90} anchor="end">Sharply bent: strain</Label>
    </>
  )
}

function PalmMute() {
  return (
    <>
      <rect x="20" y="60" width="320" height="90" rx="10" fill={WOOD} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="20" x2="300" y1={72 + i * 14} y2={72 + i * 14} stroke={INK} strokeWidth={1 + (5 - i) * 0.25} />
      ))}
      <rect x="290" y="64" width="18" height="84" rx="3" fill="#8b8378" />
      <path d="M200 20 Q250 40 296 64 L300 150 Q250 180 196 170 Z" fill={SKIN} opacity="0.9" />
      <Label x1={296} y1={110} x2={250} y2={196} anchor="end">Palm edge on the strings at the bridge</Label>
      <Label x1={300} y1={66} x2={320} y2={30} anchor="end">Bridge saddles</Label>
      <text x="24" y="196" fontSize="12" fill={MUTED} fontFamily="Inter">
        Further from the bridge = more muted.
      </text>
    </>
  )
}

function Fingerstyle() {
  const strings = ['E', 'A', 'D', 'G', 'B', 'e']
  const finger = [
    { name: 'p', who: 'thumb: strings 6, 5, 4', s: 1, color: CORAL },
    { name: 'i', who: 'index: string 3 (G)', s: 3, color: AMBER },
    { name: 'm', who: 'middle: string 2 (B)', s: 4, color: SAGE },
    { name: 'a', who: 'ring: string 1 (e)', s: 5, color: '#7fb2d9' },
  ]
  return (
    <>
      {strings.map((n, i) => (
        <g key={n}>
          <line x1="60" x2="340" y1={40 + i * 26} y2={40 + i * 26} stroke={INK} strokeWidth={1 + (5 - i) * 0.3} />
          <text x="44" y={44 + i * 26} fontSize="12" fill={MUTED} textAnchor="end" fontFamily="JetBrains Mono">
            {n}
          </text>
        </g>
      ))}
      {finger.map((f, k) => (
        <g key={f.name}>
          <circle cx={110 + k * 40} cy={40 + f.s * 26} r="13" fill={f.color} />
          <text x={110 + k * 40} y={45 + f.s * 26} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1b1815" fontFamily="Inter">
            {f.name}
          </text>
          <text x="280" y={22 + k * 14} fontSize="11" fill={f.color} fontFamily="Inter" textAnchor="middle">
            {f.name} = {f.who}
          </text>
        </g>
      ))}
      <text x="60" y="206" fontSize="12" fill={MUTED} fontFamily="Inter">
        Low E is the top line here, as you look down.
      </text>
    </>
  )
}

function Barre() {
  return (
    <>
      <rect x="40" y="30" width="290" height="150" fill={WOOD} />
      <rect x="40" y="30" width="8" height="150" fill="#efe6d6" />
      {[120, 200, 280].map((x) => (
        <rect key={x} x={x} y="30" width="4" height="150" fill="#c9c3b8" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1="40" x2="330" y1={42 + i * 25} y2={42 + i * 25} stroke={INK} strokeWidth={1 + i * 0.25} />
      ))}
      <rect x="100" y="34" width="16" height="142" rx="8" fill={AMBER} />
      <text x="108" y="196" textAnchor="middle" fontSize="12" fontWeight="700" fill={AMBER}>
        1
      </text>
      {[
        { x: 160, s: 3, f: 2 },
        { x: 240, s: 1, f: 4 },
        { x: 240, s: 2, f: 3 },
      ].map((d) => (
        <g key={`${d.s}`}>
          <circle cx={d.x} cy={42 + d.s * 25} r="10" fill={AMBER} />
          <text x={d.x} y={46 + d.s * 25} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1b1815">
            {d.f}
          </text>
        </g>
      ))}
      <Label x1={108} y1={60} x2={130} y2={14}>Index flat across, near the fret</Label>
      <Label x1={108} y1={170} x2={350} y2={206} anchor="end">Roll it onto its bony side</Label>
    </>
  )
}

const VIEWS: Record<HandView, { title: string; draw: () => ReactNode }> = {
  'posture-sitting': { title: 'Sitting posture', draw: PostureSitting },
  'posture-standing': { title: 'Standing with a strap', draw: PostureStanding },
  'pick-grip': { title: 'Holding the pick', draw: PickGrip },
  'thumb-behind-neck': { title: 'Fretting hand: thumb behind the neck', draw: ThumbBehindNeck },
  fingertip: { title: 'Where to press: just behind the fret', draw: Fingertip },
  wrist: { title: 'Wrist angle', draw: Wrist },
  'palm-mute': { title: 'Palm muting', draw: PalmMute },
  fingerstyle: { title: 'Fingerstyle: p i m a', draw: Fingerstyle },
  barre: { title: 'Barre: one finger across the strings', draw: Barre },
}

/** A labelled illustration of a posture or hand position. */
export default function HandPositionDiagram({ view }: { view: HandView }) {
  const v = VIEWS[view]
  return (
    <svg viewBox="0 0 360 215" className="h-auto w-full max-w-xl" role="img" aria-label={v.title}>
      <title>{v.title}</title>
      {v.draw()}
    </svg>
  )
}
