import { degreeSemis, mod, pcOf, spell } from './notes'

export type ChordCategory = 'Triads' | 'Suspended' | 'Sixths & added' | 'Sevenths' | 'Extended' | 'Altered' | 'Slash'

export interface ChordType {
  /** Suffix as used by the voicing database. */
  suffix: string
  /** How it's written after the root, e.g. "m7♭5". */
  symbol: string
  name: string
  category: ChordCategory
  formula: string[]
  /** How the chord is built. */
  built: string
  /** What it sounds like / where it's used. */
  sound: string
}

export const CHORD_TYPES: ChordType[] = [
  { suffix: 'major', symbol: '', name: 'Major triad', category: 'Triads', formula: ['1', '3', '5'], built: 'Root + major 3rd (4 semitones) + perfect 5th (7 semitones). Stack a major 3rd, then a minor 3rd.', sound: 'Bright, stable, "happy". The I, IV and V chords of a major key.' },
  { suffix: 'minor', symbol: 'm', name: 'Minor triad', category: 'Triads', formula: ['1', 'b3', '5'], built: 'Root + minor 3rd (3 semitones) + perfect 5th. Stack a minor 3rd, then a major 3rd.', sound: 'Sad, serious, emotional. The ii, iii and vi chords of a major key.' },
  { suffix: 'dim', symbol: 'dim', name: 'Diminished triad', category: 'Triads', formula: ['1', 'b3', 'b5'], built: 'Two minor 3rds stacked: root, ♭3, ♭5.', sound: 'Tense and unstable — wants to resolve. The vii° chord of a major key.' },
  { suffix: 'aug', symbol: 'aug', name: 'Augmented triad', category: 'Triads', formula: ['1', '3', '#5'], built: 'Two major 3rds stacked: root, 3, #5. Symmetric — repeats every 4 frets.', sound: 'Suspenseful, dreamy. Often a passing chord between I and IV or I and vi.' },
  { suffix: 'alt', symbol: '(♭5)', name: 'Major flat-five', category: 'Triads', formula: ['1', '3', 'b5'], built: 'A major triad with the 5th lowered a half step.', sound: 'Lydian/whole-tone flavour; often used as a rootless voicing of a dominant 7♭5.' },
  { suffix: 'sus2', symbol: 'sus2', name: 'Suspended 2nd', category: 'Suspended', formula: ['1', '2', '5'], built: 'Replace the 3rd with a major 2nd.', sound: 'Open, airy, neither major nor minor. Common in pop and rock.' },
  { suffix: 'sus4', symbol: 'sus4', name: 'Suspended 4th', category: 'Suspended', formula: ['1', '4', '5'], built: 'Replace the 3rd with a perfect 4th.', sound: 'Expectant — the 4th wants to fall to the 3rd (Dsus4 → D).' },
  { suffix: '7sus4', symbol: '7sus4', name: 'Dominant 7 sus4', category: 'Suspended', formula: ['1', '4', '5', 'b7'], built: 'A sus4 chord plus a minor 7th.', sound: 'Soft dominant sound used in soul, gospel and modal jazz.' },
  { suffix: '6', symbol: '6', name: 'Major 6th', category: 'Sixths & added', formula: ['1', '3', '5', '6'], built: 'Major triad plus a major 6th.', sound: 'Sweet, vintage, swing. A substitute for a maj7 chord.' },
  { suffix: '69', symbol: '6/9', name: 'Six-nine', category: 'Sixths & added', formula: ['1', '3', '5', '6', '9'], built: 'Major 6th chord plus the 9th.', sound: 'Rich and resolved — a favourite final chord in jazz and bossa nova.' },
  { suffix: 'm6', symbol: 'm6', name: 'Minor 6th', category: 'Sixths & added', formula: ['1', 'b3', '5', '6'], built: 'Minor triad plus a major 6th.', sound: 'Dark but sophisticated — gypsy jazz and film noir.' },
  { suffix: 'm69', symbol: 'm6/9', name: 'Minor six-nine', category: 'Sixths & added', formula: ['1', 'b3', '5', '6', '9'], built: 'Minor 6th chord plus the 9th.', sound: 'Lush Dorian minor colour.' },
  { suffix: 'add9', symbol: 'add9', name: 'Added 9th', category: 'Sixths & added', formula: ['1', '3', '5', '9'], built: 'Major triad plus the 9th (no 7th).', sound: 'Shimmering, modern pop/rock major.' },
  { suffix: 'madd9', symbol: 'm(add9)', name: 'Minor added 9th', category: 'Sixths & added', formula: ['1', 'b3', '5', '9'], built: 'Minor triad plus the 9th (no 7th).', sound: 'Emotional, cinematic minor.' },
  { suffix: '7', symbol: '7', name: 'Dominant 7th', category: 'Sevenths', formula: ['1', '3', '5', 'b7'], built: 'Major triad plus a minor 7th. Contains a tritone between 3 and ♭7.', sound: 'Bluesy and restless — the V7 chord that pulls back to I. Every chord in a 12-bar blues.' },
  { suffix: '7sg', symbol: '7', name: 'Dominant 7th (shell voicings)', category: 'Sevenths', formula: ['1', '3', '5', 'b7'], built: 'Same notes as a dominant 7th, in alternate compact voicings.', sound: 'Same function as a dominant 7th; handy for jazz comping.' },
  { suffix: 'maj7', symbol: 'maj7', name: 'Major 7th', category: 'Sevenths', formula: ['1', '3', '5', '7'], built: 'Major triad plus a major 7th.', sound: 'Smooth, jazzy, romantic. The I and IV chords in jazz.' },
  { suffix: 'm7', symbol: 'm7', name: 'Minor 7th', category: 'Sevenths', formula: ['1', 'b3', '5', 'b7'], built: 'Minor triad plus a minor 7th.', sound: 'Mellow minor. The ii chord in a ii–V–I.' },
  { suffix: 'mmaj7', symbol: 'm(maj7)', name: 'Minor-major 7th', category: 'Sevenths', formula: ['1', 'b3', '5', '7'], built: 'Minor triad plus a major 7th.', sound: 'Spy-movie, mysterious. Tonic chord of harmonic/melodic minor.' },
  { suffix: 'm7b5', symbol: 'm7♭5', name: 'Half-diminished 7th', category: 'Sevenths', formula: ['1', 'b3', 'b5', 'b7'], built: 'Diminished triad plus a minor 7th.', sound: 'The vii chord of a major key and the ii chord of a minor ii–V–i.' },
  { suffix: 'dim7', symbol: 'dim7', name: 'Diminished 7th', category: 'Sevenths', formula: ['1', 'b3', 'b5', 'bb7'], built: 'Three minor 3rds stacked. Symmetric — the same shape repeats every 3 frets.', sound: 'Very tense, dramatic. Great passing chord.' },
  { suffix: '7b5', symbol: '7♭5', name: 'Dominant 7♭5', category: 'Altered', formula: ['1', '3', 'b5', 'b7'], built: 'Dominant 7th with a lowered 5th.', sound: 'Whole-tone flavoured dominant; common tritone-substitution sound.' },
  { suffix: 'aug7', symbol: '7#5', name: 'Augmented 7th', category: 'Altered', formula: ['1', '3', '#5', 'b7'], built: 'Augmented triad plus a minor 7th.', sound: 'Dominant with a rising #5 that leads into the next chord.' },
  { suffix: 'maj7b5', symbol: 'maj7♭5', name: 'Major 7♭5', category: 'Altered', formula: ['1', '3', 'b5', '7'], built: 'Major 7th with a lowered 5th (Lydian sound).', sound: 'Bright and floating.' },
  { suffix: 'maj7#5', symbol: 'maj7#5', name: 'Major 7#5', category: 'Altered', formula: ['1', '3', '#5', '7'], built: 'Augmented triad plus a major 7th.', sound: 'Tonic chord of Lydian augmented; dreamy and modern.' },
  { suffix: 'mmaj7b5', symbol: 'm(maj7)♭5', name: 'Diminished-major 7th', category: 'Altered', formula: ['1', 'b3', 'b5', '7'], built: 'Diminished triad plus a major 7th.', sound: 'Very dissonant; used as a colour chord.' },
  { suffix: '7b9', symbol: '7♭9', name: 'Dominant 7♭9', category: 'Altered', formula: ['1', '3', '5', 'b7', 'b9'], built: 'Dominant 7th plus a minor 9th.', sound: 'Dark, Spanish dominant. Classic V7 in minor keys.' },
  { suffix: '7#9', symbol: '7#9', name: 'Dominant 7#9 ("Hendrix chord")', category: 'Altered', formula: ['1', '3', '5', 'b7', '#9'], built: 'Dominant 7th plus an augmented 9th (sounds like a minor 3rd on top of a major chord).', sound: 'Gritty, funky, "Purple Haze".' },
  { suffix: '9b5', symbol: '9♭5', name: 'Dominant 9♭5', category: 'Altered', formula: ['1', '3', 'b5', 'b7', '9'], built: 'Dominant 9 with lowered 5th.', sound: 'Whole-tone dominant.' },
  { suffix: 'aug9', symbol: '9#5', name: 'Augmented 9th', category: 'Altered', formula: ['1', '3', '#5', 'b7', '9'], built: 'Dominant 9 with raised 5th.', sound: 'Whole-tone dominant with lift.' },
  { suffix: '9#11', symbol: '9#11', name: 'Dominant 9#11', category: 'Altered', formula: ['1', '3', '5', 'b7', '9', '#11'], built: 'Dominant 9 plus a raised 11th — Lydian dominant sound.', sound: 'Bright, modern dominant.' },
  { suffix: '9', symbol: '9', name: 'Dominant 9th', category: 'Extended', formula: ['1', '3', '5', 'b7', '9'], built: 'Dominant 7th plus the 9th.', sound: 'Funky, soulful dominant (James Brown).' },
  { suffix: '11', symbol: '11', name: 'Dominant 11th', category: 'Extended', formula: ['1', '3', '5', 'b7', '9', '11'], built: 'Dominant 9 plus the 11th (the 3rd is often left out on guitar).', sound: 'Suspended, open dominant.' },
  { suffix: '13', symbol: '13', name: 'Dominant 13th', category: 'Extended', formula: ['1', '3', '5', 'b7', '9', '13'], built: 'Dominant 7 plus 9 and 13 (the 5th and 11th are usually omitted).', sound: 'Big-band, blues and funk dominant.' },
  { suffix: 'maj9', symbol: 'maj9', name: 'Major 9th', category: 'Extended', formula: ['1', '3', '5', '7', '9'], built: 'Major 7th plus the 9th.', sound: 'Lush neo-soul/jazz major.' },
  { suffix: 'maj11', symbol: 'maj11', name: 'Major 11th', category: 'Extended', formula: ['1', '3', '5', '7', '9', '11'], built: 'Major 9th plus the 11th.', sound: 'Rarely used as-is (the 11th clashes with the 3rd); often voiced as a slash chord.' },
  { suffix: 'maj13', symbol: 'maj13', name: 'Major 13th', category: 'Extended', formula: ['1', '3', '5', '7', '9', '13'], built: 'Major 9th plus the 13th.', sound: 'Very lush jazz tonic.' },
  { suffix: 'm9', symbol: 'm9', name: 'Minor 9th', category: 'Extended', formula: ['1', 'b3', '5', 'b7', '9'], built: 'Minor 7th plus the 9th.', sound: 'Smooth R&B / neo-soul minor.' },
  { suffix: 'm11', symbol: 'm11', name: 'Minor 11th', category: 'Extended', formula: ['1', 'b3', '5', 'b7', '9', '11'], built: 'Minor 9th plus the 11th.', sound: 'Open, modal minor (Dorian).' },
  { suffix: 'mmaj9', symbol: 'm(maj9)', name: 'Minor-major 9th', category: 'Extended', formula: ['1', 'b3', '5', '7', '9'], built: 'Minor-major 7th plus the 9th.', sound: 'Dark, cinematic.' },
  { suffix: 'mmaj11', symbol: 'm(maj11)', name: 'Minor-major 11th', category: 'Extended', formula: ['1', 'b3', '5', '7', '9', '11'], built: 'Minor-major 9th plus the 11th.', sound: 'Dense colour chord.' },
]

export const chordTypeBySuffix = (s: string) => CHORD_TYPES.find((c) => c.suffix === s)

/** Description for slash chords from the database ("/E", "m/G"…). */
export function slashInfo(root: string, suffix: string) {
  const minor = suffix.startsWith('m/')
  const bass = suffix.split('/')[1]
  return {
    symbol: suffix.replace('m/', 'm/'),
    name: `${minor ? 'Minor' : 'Major'} chord over ${bass} bass`,
    formula: minor ? ['1', 'b3', '5'] : ['1', '3', '5'],
    built: `A ${root}${minor ? ' minor' : ''} triad with ${bass} as the lowest note. If ${bass} is a chord tone it is an inversion; otherwise it adds a new note under the chord.`,
    sound: 'Used for smooth, walking bass lines between chords (e.g. C – C/B – Am).',
  }
}

export function chordNotes(root: string, formula: string[]) {
  return formula.map((l) => spell(root, l))
}

// Chord shapes used to find "chords that fit" a scale.
const FIT_TYPES: { symbol: string; formula: string[]; seventh?: boolean }[] = [
  { symbol: '', formula: ['1', '3', '5'] },
  { symbol: 'm', formula: ['1', 'b3', '5'] },
  { symbol: '°', formula: ['1', 'b3', 'b5'] },
  { symbol: '+', formula: ['1', '3', '#5'] },
  { symbol: 'sus2', formula: ['1', '2', '5'] },
  { symbol: 'sus4', formula: ['1', '4', '5'] },
  { symbol: 'maj7', formula: ['1', '3', '5', '7'], seventh: true },
  { symbol: '7', formula: ['1', '3', '5', 'b7'], seventh: true },
  { symbol: 'm7', formula: ['1', 'b3', '5', 'b7'], seventh: true },
  { symbol: 'm(maj7)', formula: ['1', 'b3', '5', '7'], seventh: true },
  { symbol: 'm7♭5', formula: ['1', 'b3', 'b5', 'b7'], seventh: true },
  { symbol: '°7', formula: ['1', 'b3', 'b5', 'bb7'], seventh: true },
  { symbol: 'maj7#5', formula: ['1', '3', '#5', '7'], seventh: true },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const ROMAN_SUFFIX: Record<string, string> = {
  '°': '°', '+': '+', maj7: 'maj7', '7': '7', m7: '7', 'm(maj7)': '(maj7)', 'm7♭5': 'ø7', '°7': '°7', 'maj7#5': '+maj7',
}

export interface DiatonicChord {
  degree: number
  root: string
  symbol: string
  roman: string
  notes: string[]
  pcs: number[]
  seventh: boolean
}

/**
 * Chords built by stacking scale-notes in thirds (for 7-note scales) — the
 * "triads in the scale". Returns triads and seventh chords per degree.
 */
export function diatonicChords(noteNames: string[]): DiatonicChord[] {
  if (noteNames.length !== 7) return []
  const pcs = noteNames.map(pcOf)
  const out: DiatonicChord[] = []
  for (const seventh of [false, true]) {
    for (let d = 0; d < 7; d++) {
      const idx = seventh ? [0, 2, 4, 6] : [0, 2, 4]
      const chordPcs = idx.map((k) => pcs[(d + k) % 7])
      const rel = chordPcs.map((p) => mod(p - chordPcs[0], 12))
      const match = FIT_TYPES.find(
        (t) => !!t.seventh === seventh && t.formula.every((l, i) => mod(degreeSemis(l), 12) === rel[i]),
      )
      const symbol = match ? match.symbol : '?'
      let roman = ROMAN[d]
      if ((symbol.startsWith('m') && !symbol.startsWith('maj')) || symbol.startsWith('°')) roman = roman.toLowerCase()
      out.push({
        degree: d,
        root: noteNames[d],
        symbol,
        roman: roman + (ROMAN_SUFFIX[symbol] ?? ''),
        notes: idx.map((k) => noteNames[(d + k) % 7]),
        pcs: chordPcs,
        seventh,
      })
    }
  }
  return out
}

/** For non-heptatonic scales: every common chord whose notes are all inside the scale. */
export function chordsThatFit(noteNames: string[]): DiatonicChord[] {
  const pcs = new Set(noteNames.map(pcOf))
  const out: DiatonicChord[] = []
  noteNames.forEach((root, d) => {
    const r = pcOf(root)
    for (const t of FIT_TYPES) {
      const chordPcs = t.formula.map((l) => mod(r + degreeSemis(l), 12))
      if (chordPcs.every((p) => pcs.has(p))) {
        out.push({ degree: d, root, symbol: t.symbol, roman: '', notes: t.formula.map((l) => spell(root, l)), pcs: chordPcs, seventh: !!t.seventh })
      }
    }
  })
  return out
}
