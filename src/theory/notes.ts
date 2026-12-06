// Core pitch / interval / spelling utilities. Pure functions, no React.

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11]
export const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
export const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

/** Roots offered in pickers, using the most common spelling for each key. */
export const ROOTS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']

/** Semitones of the major-scale degrees 1..7 — the reference for every degree label. */
const MAJOR_SEMIS = [0, 2, 4, 5, 7, 9, 11]
const DEFAULT_LABELS = ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7']

export const mod = (n: number, m: number) => ((n % m) + m) % m

export function parseNote(name: string): { letter: number; acc: number; pc: number } {
  const letter = LETTERS.indexOf(name[0].toUpperCase() as (typeof LETTERS)[number])
  if (letter < 0) throw new Error(`Bad note: ${name}`)
  let acc = 0
  for (const ch of name.slice(1)) {
    if (ch === '#' || ch === '♯') acc++
    else if (ch === 'b' || ch === '♭') acc--
    else if (ch === 'x' || ch === '𝄪') acc += 2
  }
  return { letter, acc, pc: mod(LETTER_PC[letter] + acc, 12) }
}

export const pcOf = (name: string) => parseNote(name).pc

/** Pretty-print accidentals with real music glyphs. */
export function fmt(name: string): string {
  return name.replace(/##/g, '𝄪').replace(/#/g, '♯').replace(/(?<=[A-G1-9]|^)bb/g, '𝄫').replace(/(?<=[A-G]|^)b/g, '♭')
}

/** Pretty-print a degree label like "b3" or "#11" */
export function fmtDegree(label: string): string {
  return label.replace(/^bb/, '𝄫').replace(/^b/, '♭').replace(/^#/, '♯')
}

export function parseDegree(label: string): { acc: number; num: number } {
  const m = /^([b#]*)(\d+)$/.exec(label)
  if (!m) throw new Error(`Bad degree: ${label}`)
  let acc = 0
  for (const ch of m[1]) acc += ch === '#' ? 1 : -1
  return { acc, num: Number(m[2]) }
}

/** Semitones above the root for a degree label ("b3" → 3, "#11" → 18). */
export function degreeSemis(label: string): number {
  const { acc, num } = parseDegree(label)
  const octave = Math.floor((num - 1) / 7)
  return MAJOR_SEMIS[(num - 1) % 7] + acc + 12 * octave
}

/** Label a semitone offset relative to a given scale-degree number (heptatonic spelling). */
export function labelForDegree(num: number, semis: number): string {
  const diff = mod(semis - MAJOR_SEMIS[(num - 1) % 7] + 6, 12) - 6
  const acc = diff < 0 ? 'b'.repeat(-diff) : '#'.repeat(diff)
  return acc + num
}

export const defaultLabel = (semis: number) => DEFAULT_LABELS[mod(semis, 12)]

/**
 * Degree labels for a scale. Seven-note scales get one letter per degree
 * (so Lydian shows #4, Locrian shows b5); other scales use labels given
 * explicitly or the common default for each semitone.
 */
export function scaleLabels(intervals: number[], explicit?: string[]): string[] {
  if (explicit) return explicit
  if (intervals.length === 7) return intervals.map((s, i) => labelForDegree(i + 1, s))
  return intervals.map(defaultLabel)
}

/** Correctly spell the note that sits at `label` above `root` (e.g. F + "4" → Bb, not A#). */
export function spell(root: string, label: string): string {
  const r = parseNote(root)
  const { num } = parseDegree(label)
  const semis = degreeSemis(label)
  const letter = (r.letter + num - 1) % 7
  const target = mod(r.pc + semis, 12)
  const acc = mod(target - LETTER_PC[letter] + 6, 12) - 6
  if (Math.abs(acc) > 2) return preferredName(target, root)
  return LETTERS[letter] + (acc > 0 ? '#'.repeat(acc) : 'b'.repeat(-acc))
}

/** Pick sharp or flat spelling for a pitch class depending on the key's flavour. */
export function preferredName(pc: number, keyRoot = 'C'): string {
  const flatKey = /b/.test(keyRoot.slice(1)) || keyRoot === 'F'
  return (flatKey ? FLAT_NAMES : SHARP_NAMES)[mod(pc, 12)]
}

export const midiToFreq = (m: number) => 440 * 2 ** ((m - 69) / 12)
export const freqToMidi = (f: number) => 69 + 12 * Math.log2(f / 440)
export function midiName(m: number, flats = false): string {
  return (flats ? FLAT_NAMES : SHARP_NAMES)[mod(m, 12)] + (Math.floor(m / 12) - 1)
}
/** "E2" → 40 */
export function noteToMidi(note: string): number {
  const m = /^([A-Ga-g][#b]*)(-?\d+)$/.exec(note)
  if (!m) throw new Error(`Bad note: ${note}`)
  return parseNote(m[1]).pc + 12 * (Number(m[2]) + 1)
}

export const INTERVAL_NAMES: Record<string, string> = {
  '1': 'Root (unison)',
  b2: 'Minor 2nd',
  '2': 'Major 2nd',
  '#2': 'Augmented 2nd',
  bb3: 'Diminished 3rd',
  b3: 'Minor 3rd',
  '3': 'Major 3rd',
  b4: 'Diminished 4th',
  '4': 'Perfect 4th',
  '#4': 'Augmented 4th (tritone)',
  b5: 'Diminished 5th (tritone)',
  '5': 'Perfect 5th',
  '#5': 'Augmented 5th',
  b6: 'Minor 6th',
  '6': 'Major 6th',
  '#6': 'Augmented 6th',
  bb7: 'Diminished 7th',
  b7: 'Minor 7th',
  '7': 'Major 7th',
  b9: 'Minor 9th',
  '9': 'Major 9th',
  '#9': 'Augmented 9th',
  '11': 'Perfect 11th',
  '#11': 'Augmented 11th',
  b13: 'Minor 13th',
  '13': 'Major 13th',
}

export const intervalName = (label: string) => INTERVAL_NAMES[label] ?? label
