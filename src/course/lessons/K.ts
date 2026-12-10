import type { DeepeningMap } from '../explanations'

// Section K · Chord symbols & analysis notation: deep lessons (merged on top of explanations/K.ts).

export default {
  'K.1.1': {
    summary: 'Lead-sheet symbols name a chord by root plus suffix: C (major), Cm (minor), C7 (dominant 7th), Cmaj7 (major 7th), Cm7♭5 (half-diminished). The bass note follows a slash: C/E.',
    more: ['Read the suffix left to right: quality (m), then 7th type (7 or maj7), then extensions and alterations (9, ♭5, ♯11), then add/sus. A plain number like 9 implies a ♭7 (C9 = dominant 9).'],
    keyPoints: ['Root + quality + 7th + extensions.', 'Plain 7, 9, 11, 13 imply ♭7.', '/X = bass note.'],
    diagrams: [{ type: 'table', head: ['Symbol', 'Notes on C', 'Name'], rows: [['C', 'C E G', 'Major'], ['Cm', 'C E♭ G', 'Minor'], ['C7', 'C E G B♭', 'Dominant 7th'], ['Cmaj7', 'C E G B', 'Major 7th'], ['Cm7', 'C E♭ G B♭', 'Minor 7th'], ['Cm7♭5', 'C E♭ G♭ B♭', 'Half-diminished'], ['C°7', 'C E♭ G♭ B𝄫', 'Diminished 7th'], ['C/E', 'C E G, E in bass', 'First inversion']], caption: 'Core chord symbols.' }],
    related: ['K.1.2', 'K.1.10'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
  'K.1.2': {
    summary: 'Jazz charts use shorthand: Δ = maj7, − = minor, ø = half-diminished (m7♭5), ° = diminished, + = augmented.',
    more: ['C−7 = Cm7, CΔ = Cmaj7, Cø = Cm7♭5, C+ = C augmented. Handwritten charts mix these freely.'],
    keyPoints: ['Δ maj7, − minor.', 'ø half-dim, ° dim, + aug.'],
    related: ['K.1.1', 'K.1.10'],
  },
  'K.1.3': {
    summary: 'Roman numerals: uppercase = major (V), lowercase = minor (ii), ° = diminished (vii°), + = augmented (III+), with 7 or inversion figures added (V7, I6).',
    more: ['In minor, many writers use i, ii°, III, iv, V, VI, VII. Borrowed chords get ♭ (♭VI, ♭VII).'],
    keyPoints: ['Case shows quality.', '°, + and figures.', '♭VI etc. for borrowed chords.'],
    related: ['I.2.3', 'K.1.5'],
    links: [{ label: 'Progression builder', to: '/progressions' }],
  },
  'K.1.4': {
    summary: 'Realising a figured bass means playing chords above a bass line from its figures (B.2.19) while following voice-leading rules.',
    more: ['Students practise it in four-part harmony; continuo players improvise it.'],
    keyPoints: ['Bass + figures → chords.', 'Good voice leading.'],
    related: ['B.2.19', 'I.1.13'],
  },
  'K.1.5': {
    summary: 'Nashville numbers write chords as scale-degree numbers (1 4 5 6m) so a chart works in any key.',
    more: ['Diamonds mean "hit and hold", a dash or "m" means minor, and 1/3 means the 1 chord over the 3rd in the bass.'],
    keyPoints: ['Numbers instead of letters.', 'Works in any key.'],
    related: ['B.2.17', 'H.2.3'],
    links: [{ label: 'Progression builder', to: '/progressions' }],
  },
  'K.1.6': {
    summary: 'Functional labels group chords by role: T (tonic: I, vi, iii), S or PD (subdominant/predominant: IV, ii), D (dominant: V, vii°).',
    more: ['Most phrases move T → PD → D → T (L.1.9).'],
    keyPoints: ['T, PD (S), D.', 'T–PD–D–T.'],
    diagrams: [{ type: 'table', head: ['Function', 'Major-key chords'], rows: [['Tonic (T)', 'I, vi, (iii)'], ['Predominant (PD/S)', 'IV, ii'], ['Dominant (D)', 'V, vii°']], caption: 'Functional groups.' }],
    related: ['L.1.1', 'L.1.9'],
  },
  'K.1.7': {
    summary: 'Chord-scale labels add the scale to each chord symbol, e.g. Dm7 (Dorian), G7 (Mixolydian), Cmaj7 (Ionian), as an improvising map.',
    more: ['The app’s Chords → Scales tool generates these labels for any progression.'],
    keyPoints: ['Scale per chord.', 'Improvising map.'],
    related: ['F.6.3', 'G.1.13'],
    links: [{ label: 'Chords → scales', to: '/derive' }],
  },
  'K.1.8': {
    summary: 'Berklee-style analysis marks V–I motion with solid arrows, tritone-substitute resolutions with dashed arrows, and ii–V pairs with brackets.',
    more: ['It makes jazz tunes readable at a glance: chains of arrows show cycles of dominants.'],
    keyPoints: ['Arrow = dominant resolution.', 'Bracket = ii–V.'],
    related: ['K.1.3', 'K.1.6'],
  },
  'K.1.9': {
    summary: 'Fake books contain lead sheets (melody + chord symbols). Read the form first, then the chords, then the melody; play simple voicings in time before adding detail.',
    more: ['Watch for repeats, codas and first/second endings (B.2.13).'],
    keyPoints: ['Form → chords → melody.', 'Simple voicings first.'],
    related: ['B.2.16', 'B.2.14'],
  },
  'K.1.10': {
    summary: 'Common pitfalls: C6 and Am7/C have the same notes; "add9" keeps the 3rd while "sus2" removes it; C9 implies a ♭7 but Cadd9 has none; Cmaj9 has a major 7th.',
    more: ['When in doubt, spell the chord out note by note.'],
    keyPoints: ['add ≠ sus.', '9 implies ♭7; add9 does not.', 'Same notes, different names.'],
    related: ['K.1.1', 'J.2.3'],
  },
  'K.1.11': {
    summary: 'Classical analysis uses Roman numerals and figured bass (V6/5); jazz and pop use chord symbols (G7/B). They describe the same chords from different angles.',
    more: ['Classical names emphasise function and voice leading; chord symbols emphasise what to play.'],
    keyPoints: ['Classical: numerals + figures.', 'Jazz/pop: chord symbols.'],
    related: ['K.1.3', 'K.1.1'],
  },
} satisfies DeepeningMap
