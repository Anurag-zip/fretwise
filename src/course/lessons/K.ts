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
    more: ['C−7 = Cm7, CΔ = Cmaj7, Cø = Cm7♭5, C+ = C augmented. Handwritten charts mix these freely.', 'These symbols grew up in jazz because they are fast to write by hand on a lead sheet. A triangle is quicker than “maj7”, and a small circle with a slash is quicker than “m7♭5”. Publishers adopted them, so modern players need to recognise all versions.', 'When reading an unfamiliar chart, check the symbols in the first few bars and translate them into the names you know. If something looks ambiguous, such as “C−” (minor) versus “C-” (a dash used by some writers for a different meaning), use the melody and context to decide.'],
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
    more: ['Students practise it in four-part harmony; continuo players improvise it.', 'The figures tell you which intervals to play above the bass, but the realiser chooses the octave, spacing and doubling, following voice-leading rules: avoid parallel fifths and octaves, resolve sevenths down, keep common tones. Good realisation sounds like natural, flowing harmony.', 'For guitarists, realising figured bass is a great way to learn chord inversions and voice leading. Take a simple bass line with figures, play the bass on the low strings and chords on the higher strings, and keep upper voices moving as little as possible.'],
    keyPoints: ['Bass + figures → chords.', 'Good voice leading.'],
    related: ['B.2.19', 'I.1.13'],
  },
  'K.1.5': {
    summary: 'Nashville numbers write chords as scale-degree numbers (1 4 5 6m) so a chart works in any key.',
    more: ['Diamonds mean "hit and hold", a dash or "m" means minor, and 1/3 means the 1 chord over the 3rd in the bass.', 'The system was developed by Nashville session musicians in the 1950s, especially Neal Matthews Jr. of the Jordanaires, to allow fast, flexible recording. Charts could be written in minutes and played in any key the singer wanted.', 'To practise, transcribe songs into numbers: write 1, 4, 5 and so on for each chord, with marks for bar lengths and splits. Then play the chart in several keys. Within a few weeks, you will think in numbers naturally, which helps with transposing and playing by ear.'],
    keyPoints: ['Numbers instead of letters.', 'Works in any key.'],
    related: ['B.2.17', 'H.2.3'],
    links: [{ label: 'Progression builder', to: '/progressions' }],
  },
  'K.1.6': {
    summary: 'Functional labels group chords by role: T (tonic: I, vi, iii), S or PD (subdominant/predominant: IV, ii), D (dominant: V, vii°).',
    more: ['Most phrases move T → PD → D → T (L.1.9).', 'Functional labels let you see the structure of a progression at a glance: a phrase like I–vi–ii–V–I is T–T–PD–D–T. They also explain substitutions: any T chord can replace another T chord, any PD another PD, without changing the progression’s basic movement.', 'On guitar, try replacing chords in a progression with others of the same function: in C, play C–F–G–C, then C–Dm–G–C, then Am–Dm–G–C. Each version has the same functional shape but a different colour.'],
    keyPoints: ['T, PD (S), D.', 'T–PD–D–T.'],
    diagrams: [{ type: 'table', head: ['Function', 'Major-key chords'], rows: [['Tonic (T)', 'I, vi, (iii)'], ['Predominant (PD/S)', 'IV, ii'], ['Dominant (D)', 'V, vii°']], caption: 'Functional groups.' }],
    related: ['L.1.1', 'L.1.9'],
  },
  'K.1.7': {
    summary: 'Chord-scale labels add the scale to each chord symbol, e.g. Dm7 (Dorian), G7 (Mixolydian), Cmaj7 (Ionian), as an improvising map.',
    more: ['The app’s Chords → Scales tool generates these labels for any progression.', 'Chord-scale labels are a starting point, not a rule. A Dm7 can also take D melodic minor or D Aeolian depending on context, and a G7 can take altered, Lydian dominant or half-whole diminished depending on the desired tension and the following chord.', 'On guitar, practise playing each scale from the chord’s root over a backing loop, then target chord tones. The Chords → Scales tool in this app shows these labels for any progression and lets you hear and see them on the fretboard.'],
    keyPoints: ['Scale per chord.', 'Improvising map.'],
    related: ['F.6.3', 'G.1.13'],
    links: [{ label: 'Chords → scales', to: '/derive' }],
  },
  'K.1.8': {
    summary: 'Berklee-style analysis marks V–I motion with solid arrows, tritone-substitute resolutions with dashed arrows, and ii–V pairs with brackets.',
    more: ['It makes jazz tunes readable at a glance: chains of arrows show cycles of dominants.', 'Other symbols include brackets under ii–V pairs (showing that a minor 7th chord prepares its dominant) and dashed brackets for tritone-substituted ii–Vs. Together, arrows and brackets reveal the hidden chains of resolution that make jazz standards hang together.', 'Analyse a standard such as “Autumn Leaves” by drawing arrows and brackets. You will see ii–V–I patterns in both major and minor keys. As a guitarist, these patterns tell you where to place your arpeggios and resolutions when improvising.'],
    keyPoints: ['Arrow = dominant resolution.', 'Bracket = ii–V.'],
    related: ['K.1.3', 'K.1.6'],
  },
  'K.1.9': {
    summary: 'Fake books contain lead sheets (melody + chord symbols). Read the form first, then the chords, then the melody; play simple voicings in time before adding detail.',
    more: ['Watch for repeats, codas and first/second endings (B.2.13).', 'Fake books first circulated illegally in the 1940s and 1950s, as musicians needed quick reference for standards. Later, legal editions such as the Real Book series became standard references for jazz students and working musicians.', 'When reading a fake-book chart, first find the form (AABA, ABAC, blues), then the key and tricky changes. Decide on a groove and voicings that fit the style. With practice, you can play an unfamiliar tune from a fake book on the gig.'],
    keyPoints: ['Form → chords → melody.', 'Simple voicings first.'],
    related: ['B.2.16', 'B.2.14'],
  },
  'K.1.10': {
    summary: 'Common pitfalls: C6 and Am7/C have the same notes; "add9" keeps the 3rd while "sus2" removes it; C9 implies a ♭7 but Cadd9 has none; Cmaj9 has a major 7th.',
    more: ['When in doubt, spell the chord out note by note.', 'Context resolves the confusion: if the bass plays C and the music is in C major, C6 makes sense; if the bass plays C under an A minor passage, Am7/C is clearer. Similarly, sus and add chords are used in different ways in pop and jazz charts.', 'Always check the 3rd: if it is present, the chord is an add chord; if it is replaced, it is a sus chord. If the chord has a ♭7, an extension like 9 implies the 7th; otherwise, use add. These rules help you read and write charts clearly.'],
    keyPoints: ['add ≠ sus.', '9 implies ♭7; add9 does not.', 'Same notes, different names.'],
    related: ['K.1.1', 'J.2.3'],
  },
  'K.1.11': {
    summary: 'Classical analysis uses Roman numerals and figured bass (V6/5); jazz and pop use chord symbols (G7/B). They describe the same chords from different angles.',
    more: ['Classical names emphasise function and voice leading; chord symbols emphasise what to play.', 'In classical theory, chords are often named by function and inversion (V6/5, viio7/V), while chord symbols name the exact notes and bass. Both describe the same sounds from different angles; translating between them is a useful skill.', 'For guitarists, learning both systems makes it easier to read classical guitar scores, harmony textbooks and pop charts. Practise translating a short Bach chorale’s Roman numerals into chord symbols and playing them on the guitar.'],
    keyPoints: ['Classical: numerals + figures.', 'Jazz/pop: chord symbols.'],
    related: ['K.1.3', 'K.1.1'],
  },
} satisfies DeepeningMap
