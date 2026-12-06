// A one-octave keyboard for choosing a note (pitch class 0 = C … 11 = B).

const WHITE = [
  { pc: 0, name: 'C' },
  { pc: 2, name: 'D' },
  { pc: 4, name: 'E' },
  { pc: 5, name: 'F' },
  { pc: 7, name: 'G' },
  { pc: 9, name: 'A' },
  { pc: 11, name: 'B' },
]
/** Black keys: pitch class, the white key they follow, and both spellings. */
const BLACK = [
  { pc: 1, after: 0, names: ['C♯', 'D♭'] },
  { pc: 3, after: 1, names: ['D♯', 'E♭'] },
  { pc: 6, after: 3, names: ['F♯', 'G♭'] },
  { pc: 8, after: 4, names: ['G♯', 'A♭'] },
  { pc: 10, after: 5, names: ['A♯', 'B♭'] },
]

interface Props {
  selected: number | null
  /** After an answer: the right note, and the wrong pick if any. */
  correct?: number | null
  wrong?: number | null
  disabled?: boolean
  onSelect: (pc: number) => void
}

export default function Piano({ selected, correct = null, wrong = null, disabled, onSelect }: Props) {
  const state = (pc: number) => (pc === correct ? 'correct' : pc === wrong ? 'wrong' : pc === selected ? 'selected' : 'idle')
  const white = { idle: 'bg-cream text-ink hover:bg-white', selected: 'bg-amber text-ink', correct: 'bg-sage text-ink', wrong: 'bg-coral text-ink' }
  const black = { idle: 'bg-ink text-cream hover:bg-panel-2', selected: 'bg-amber text-ink', correct: 'bg-sage text-ink', wrong: 'bg-coral text-ink' }
  const w = 100 / 7
  return (
    <div className="relative mx-auto h-44 w-full max-w-xl select-none sm:h-52" role="group" aria-label="Choose a note">
      <div className="flex h-full gap-1">
        {WHITE.map((k) => (
          <button
            key={k.pc}
            disabled={disabled}
            aria-pressed={selected === k.pc}
            aria-label={k.name}
            onClick={() => onSelect(k.pc)}
            className={`flex flex-1 items-end justify-center rounded-b-lg border border-line pb-2 text-lg font-semibold transition disabled:cursor-default ${white[state(k.pc)]}`}
          >
            {k.name}
          </button>
        ))}
      </div>
      {BLACK.map((k) => (
        <button
          key={k.pc}
          disabled={disabled}
          aria-pressed={selected === k.pc}
          aria-label={k.names.join(' or ')}
          onClick={() => onSelect(k.pc)}
          style={{ left: `calc(${(k.after + 1) * w}% - ${w * 0.32}%)`, width: `${w * 0.64}%` }}
          className={`absolute top-0 flex h-[60%] flex-col items-center justify-end rounded-b-md border border-line pb-1.5 text-[11px] font-semibold leading-tight shadow-lg transition disabled:cursor-default ${black[state(k.pc)]}`}
        >
          <span>{k.names[0]}</span>
          <span>{k.names[1]}</span>
        </button>
      ))}
    </div>
  )
}
