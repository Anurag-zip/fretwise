import type { ExplanationMap } from '../explanations'

// Section K · Chord Symbols & Harmonic Labelling Systems
export default {
  'K.1.1': {
    body: [
      '**Lead-sheet chord symbols** name a chord by its root plus a suffix for its quality. **C** = C major; **Cm** = C minor; **C7** = C dominant 7th; **Cmaj7** = C major 7th; **Cm7** = C minor 7th; **Cm7♭5** = C half-diminished; **C°** or **Cdim** = diminished; **C+** or **Caug** = augmented; **Csus4**, **Cadd9**, **C6**, **C9** and so on.',
      'The key rule: a plain **7** always means a **minor 7th** (dominant chord); a major 7th must be written **maj7**.',
    ],
    guitar:
      'Use the chord library to look up any symbol you meet. Over time, you will "see" the shape as soon as you read the symbol.',
    practice: ['Find and play: C, Cm, C7, Cmaj7, Cm7, Cm7♭5 and C°7 in the chord library. Name the one note that changes between each pair.'],
  },
  'K.1.2': {
    body: [
      'Jazz charts often use shorthand symbols: **Δ** = major 7th (CΔ7 = Cmaj7); **−** = minor (C−7 = Cm7); **ø** = half-diminished (Cø7 = Cm7♭5); **°** = diminished (C°7); **+** = augmented (C+). The same chord can appear under several names, so it pays to know them all.',
    ],
  },
  'K.1.3': {
    body: [
      'In **Roman numeral** analysis: **uppercase** = major (I, IV, V), **lowercase** = minor (ii, iii, vi), **°** = diminished (vii°), **ø** = half-diminished (viiø7), **+** = augmented (III+). Sevenths add a 7 (V7, ii7). Inversions add figured-bass numbers (V6, I64). Chromatic chords add ♭ or ♯ before the numeral (♭VII, ♭VI).',
      'This system lets you describe progressions in any key.',
    ],
    guitar:
      'Write the Roman numerals above the chords of songs you learn. Patterns like I–V–vi–IV will start jumping out at you.',
    practice: ['Write the Roman numerals for G–Em–C–D (I–vi–IV–V) and Am–F–C–G in A minor (i–♭VI–♭III–♭VII).'],
  },
  'K.1.4': {
    body: [
      '**Realising** a figured bass means turning a bass line with numbers into full chords, following the rules of voice leading. It was a core skill of Baroque keyboard players and is still taught as part of classical harmony training.',
    ],
  },
  'K.1.5': {
    body: [
      'The **Nashville Number System** writes chords as numbers relative to the key: **1 4 5 6m** in G means G C D Em. Minor chords add "m" (or "−"), sevenths add "7", and a diamond or other marks show rhythmic details. A number chart works in any key, which is why session players and worship bands love it.',
    ],
    guitar:
      'Combine numbers with a capo and you can follow a singer into any key at a moment\'s notice.',
  },
  'K.1.6': {
    body: [
      '**Functional labels** group chords by role: **T** (tonic: I, vi, iii), **S** or **PD** (subdominant / predominant: IV, ii) and **D** (dominant: V, vii°). Thinking in functions shows why chords can substitute for each other, and how progressions are built: T → PD → D → T.',
    ],
  },
  'K.1.7': {
    body: [
      'In jazz education, each chord symbol is linked to a scale: **Dm7 = D Dorian**, **G7 = G Mixolydian**, **Cmaj7 = C Ionian**, **Bm7♭5 = B Locrian**, **G7alt = G altered**. These labels give improvisers a quick note set for each chord.',
    ],
  },
  'K.1.8': {
    body: [
      '**Berklee-style analysis** marks a jazz chart with symbols: a solid **arrow** from one chord to the next shows a dominant resolving down a 5th (G7 → C); a dashed arrow shows a tritone-substitute resolving down a half step (D♭7 → C); a **bracket** joins a ii–V pair. They make the harmonic motion visible at a glance.',
    ],
  },
  'K.1.9': {
    body: [
      'A **fake book** (or "Real Book") is a collection of lead sheets: melody, chord symbols and form, but no arrangement. To read one, you need chord symbols, repeat signs, codas and a feel for the style. Musicians "fake" the accompaniment and solos from this skeleton.',
    ],
    guitar:
      'Pick a simple standard from a fake book (like "Autumn Leaves") and play through its chords with basic shell voicings.',
  },
  'K.1.10': {
    body: [
      'Some chord symbols are easy to confuse. **C6 and Am7/C** have the same notes (C E G A) but suggest different functions. **Cadd9** keeps the 3rd (C E G D); **Csus2** replaces it (C D G). **C9** includes a ♭7; **Cadd9** does not. **C7** is dominant; **Cmaj7** is major 7th. Reading them precisely matters.',
    ],
  },
  'K.1.11': {
    body: [
      'Classical and pop/jazz traditions name some chords differently. Classical analysis writes Roman numerals with figured-bass inversions (V6/5); pop and jazz use chord symbols with slash bass (G7/B). Classical "augmented sixth" chords (It+6, Ger+6) are often written as dominant 7ths (A♭7) in jazz. Knowing both lets you read any source.',
    ],
  },
} satisfies ExplanationMap
