import type { DeepeningMap } from '../explanations'

// Section J · Seventh, extended & altered chords: deep lessons (merged on top of explanations/J.ts).

const CHORDS = { label: 'Chord library', to: '/chords' }
const EAR = { label: 'Chord ear training', to: '/ear?mode=chords' }
const DERIVE = { label: 'Find scales for these chords', to: '/derive' }

export default {
  // ── J.1 Seventh chords ──────────────────────────────────────
  'J.1.1': {
    summary: 'A major 7th chord (maj7, Δ7) is a major triad plus a major 7th: 1 3 5 7. It sounds lush, soft and jazzy.',
    more: ['Cmaj7 = C E G B. It is the I and IV chord in major-key jazz and much soul, bossa and lo-fi. The 7th is a half step below the root, which gives its gentle shimmer.'],
    keyPoints: ['1 3 5 7.', 'I and IV in major.', 'Lush, relaxed.'],
    diagrams: [{ type: 'chord', name: 'Cmaj7', frets: [null, 3, 2, 0, 0, 0], caption: 'Open Cmaj7.' }, { type: 'chord', name: 'Amaj7', frets: [null, 0, 2, 1, 2, 0], caption: 'Open Amaj7.' }],
    related: ['J.1.2', 'J.1.11'],
    links: [CHORDS, EAR],
  },
  'J.1.2': {
    summary: 'A dominant 7th (7) is a major triad plus a minor 7th: 1 3 5 ♭7. Its tritone (3–♭7) makes it want to resolve, usually down a 5th (G7 → C).',
    more: ['It is the V7 chord in a key and the backbone of blues, where every chord can be a 7th (A7 D7 E7).'],
    keyPoints: ['1 3 5 ♭7.', 'Tritone → resolution.', 'V7 and blues.'],
    diagrams: [{ type: 'chord', name: 'G7', frets: [3, 2, 0, 0, 0, 1], caption: 'Open G7.' }, { type: 'chord', name: 'E7', frets: [0, 2, 0, 1, 0, 0], caption: 'Open E7.' }, { type: 'staff', clef: 'treble', items: ['G3+B3+D4+F4', 'G3+C4+E4+G4'], labels: ['G7', 'C'], caption: 'G7 resolves to C: B rises to C, F falls to E.' }],
    related: ['J.1.11', 'L.1.4'],
    links: [CHORDS, EAR],
  },
  'J.1.3': {
    summary: 'A minor 7th (m7) is a minor triad plus a minor 7th: 1 ♭3 5 ♭7. It is softer than a plain minor chord: the ii chord in jazz and the vamp chord of funk.',
    more: ['Am7 = A C E G. In major keys ii7, iii7 and vi7 are all m7.'],
    keyPoints: ['1 ♭3 5 ♭7.', 'ii, iii, vi in major.'],
    diagrams: [{ type: 'chord', name: 'Am7', frets: [null, 0, 2, 0, 1, 0], caption: 'Open Am7.' }, { type: 'chord', name: 'Em7', frets: [0, 2, 0, 0, 0, 0], caption: 'Open Em7.' }],
    related: ['J.1.1', 'J.1.11'],
    links: [CHORDS, EAR],
  },
  'J.1.4': {
    summary: 'A half-diminished 7th (m7♭5, ø7) is a diminished triad plus a minor 7th: 1 ♭3 ♭5 ♭7. It is vii in major and ii in minor.',
    more: ['Bm7♭5 = B D F A. In a minor ii–V–i (Bø7 – E7 – Am) it is the ii chord.'],
    keyPoints: ['1 ♭3 ♭5 ♭7.', 'vii in major, ii in minor.'],
    diagrams: [{ type: 'chord', name: 'Bm7b5', frets: [null, 2, 3, 2, 3, null], caption: 'Bm7♭5.' }],
    related: ['J.1.5', 'G.2.6'],
    links: [EAR],
  },
  'J.1.5': {
    summary: 'A fully diminished 7th (°7) stacks three minor 3rds: 1 ♭3 ♭5 𝄫7. It is symmetric, so the same shape repeats every 3 frets.',
    more: ['B°7 = B D F A♭; any of its notes can be the root. It is vii°7 in harmonic minor and a powerful passing chord.'],
    keyPoints: ['All minor 3rds.', 'Repeats every 3 frets.', 'vii°7 in minor.'],
    diagrams: [{ type: 'chord', name: 'Bdim7', frets: [null, 2, 3, 1, 3, null], caption: 'B°7 (also D°7, F°7, A♭°7).' }],
    related: ['J.4.6', 'J.4.7'],
    links: [EAR],
  },
  'J.1.6': {
    summary: 'A minor-major 7th (m(maj7)) is a minor triad plus a major 7th: 1 ♭3 5 7. It sounds dark and mysterious, the tonic of harmonic and melodic minor.',
    more: ['Famous in the descending line Am – Am(maj7) – Am7 – Am6 (the "James Bond" sound).'],
    keyPoints: ['1 ♭3 5 7.', 'Minor tonic in jazz.', 'Line cliché Am → Am(maj7) → Am7.'],
    diagrams: [{ type: 'chord', name: 'Am(maj7)', frets: [null, 0, 2, 1, 1, 0], caption: 'Am(maj7).' }],
    related: ['G.2.1', 'K.1.10'],
  },
  'J.1.7': { summary: 'An augmented major 7th (maj7♯5) is an augmented triad plus a major 7th: 1 3 ♯5 7. It is III+maj7 in minor.', keyPoints: ['1 3 ♯5 7.', 'Lydian augmented sound.'], related: ['G.2.3', 'I.1.6'] },
  'J.1.8': { summary: 'An augmented 7th (7♯5, 7+) is 1 3 ♯5 ♭7: a dominant with a raised 5th that pushes up toward the 3rd of the next chord.', keyPoints: ['1 3 ♯5 ♭7.', '♯5 resolves up.'], related: ['J.4.1', 'F.4.2'] },
  'J.1.9': {
    summary: 'A dominant 7sus4 is 1 4 5 ♭7: the 4th replaces the 3rd. It can resolve to 7 or act as a softer V (J.4.5).',
    more: ['A7sus4 → A7 is a common pop and country move.'],
    keyPoints: ['1 4 5 ♭7.', 'Resolves to 7 or I.'],
    diagrams: [{ type: 'chord', name: 'A7sus4', frets: [null, 0, 2, 0, 3, 0], caption: 'A7sus4.' }],
    related: ['I.1.7', 'J.4.5'],
  },
  'J.1.10': {
    summary: 'Seventh chords have three inversions: 1st (3rd in bass, 6/5), 2nd (5th in bass, 4/3), 3rd (7th in bass, 4/2).',
    more: ['G7/F (third inversion) resolves to C/E: the 7th in the bass falls a step.'],
    keyPoints: ['6/5, 4/3, 4/2.', '7th in bass falls.'],
    diagrams: [{ type: 'table', head: ['Position', 'Bass', 'Figures', 'G7 example'], rows: [['Root', 'Root', '7', 'G7'], ['1st inv.', '3rd', '6/5', 'G7/B'], ['2nd inv.', '5th', '4/3', 'G7/D'], ['3rd inv.', '7th', '4/2', 'G7/F']], caption: 'Seventh-chord inversions.' }],
    related: ['I.1.10', 'B.2.19'],
  },
  'J.1.11': {
    summary: 'Major keys in sevenths: Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7. Minor keys (natural): i7 iiø7 IIImaj7 iv7 v7 VImaj7 VII7, often with V7 from harmonic minor.',
    more: ['ii7–V7–Imaj7 is the most important jazz progression.'],
    keyPoints: ['maj7 m7 m7 maj7 7 m7 ø7.', 'ii–V–I.'],
    diagrams: [{ type: 'table', head: ['Key', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii'], rows: [['C', 'Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bø7'], ['G', 'Gmaj7', 'Am7', 'Bm7', 'Cmaj7', 'D7', 'Em7', 'F♯ø7']], caption: 'Diatonic sevenths.' }],
    related: ['I.2.1', 'L.1.15'],
    links: [{ label: 'Progression builder (sevenths)', to: '/progressions?sev=1' }],
  },
  'J.1.12': {
    summary: 'Chord tones are 1 3 5 7; tensions are 9, 11 and 13 (the 2, 4 and 6 an octave up). Tensions add colour without changing the chord’s function.',
    more: ['Soloists land on chord tones on strong beats and use tensions for colour.'],
    keyPoints: ['Chord tones 1 3 5 7.', 'Tensions 9 11 13.'],
    related: ['J.3.5', 'E.1.7'],
  },

  // ── J.2 Added-note chords ───────────────────────────────────
  'J.2.1': {
    summary: 'A 6 chord adds a major 6th to a triad: C6 = C E G A; Cm6 = C E♭ G A. Sixths are sweet and vintage (swing, surf, bossa).',
    more: ['C6 has the same notes as Am7; the bass note decides which it is. m6 is the Dorian minor chord.'],
    keyPoints: ['Triad + 6.', 'C6 = Am7/C.', 'm6 = Dorian colour.'],
    diagrams: [{ type: 'chord', name: 'C6', frets: [null, 3, 2, 2, 1, 0], caption: 'C6.' }],
    related: ['J.2.2', 'G.1.2'],
  },
  'J.2.2': { summary: 'A 6/9 chord adds the 6th and 9th to a major triad (1 3 5 6 9), usually without the 7th: an open, final-sounding chord in jazz and bossa.', keyPoints: ['1 3 5 6 9.', 'Ending chord.'], diagrams: [{ type: 'chord', name: 'C6/9', frets: [null, 3, 2, 2, 3, 3], caption: 'C6/9.' }], related: ['J.2.1', 'J.2.3'] },
  'J.2.3': {
    summary: 'Add9 (add2) adds the 9th to a triad without a 7th: Cadd9 = C E G D. Add11 (add4) adds the 4th/11th. Unlike sus chords, the 3rd stays.',
    more: ['Cadd9 (x32033) is a favourite open pop-rock chord.'],
    keyPoints: ['Triad + 9 (or 11).', 'Keeps the 3rd.'],
    diagrams: [{ type: 'chord', name: 'Cadd9', frets: [null, 3, 2, 0, 3, 0], caption: 'Cadd9.' }],
    related: ['I.1.7', 'J.2.4'],
  },
  'J.2.4': { summary: 'The mu major chord is an add2 voiced with the 2nd right next to the 3rd (1 2 3 5 in close position), a Steely Dan signature sound.', keyPoints: ['Close add2.', 'Steely Dan.'], related: ['J.2.3'] },

  // ── J.3 Extended chords ─────────────────────────────────────
  'J.3.1': {
    summary: '9th chords add the 9th to a seventh chord: maj9 (1 3 5 7 9), 9 (1 3 5 ♭7 9), m9 (1 ♭3 5 ♭7 9).',
    more: ['On guitar, drop the 5th (and sometimes the root) to fit the notes under your fingers. The dominant 9 is funk’s favourite chord.'],
    keyPoints: ['7th chord + 9.', 'Omit the 5th on guitar.'],
    diagrams: [{ type: 'chord', name: 'C9', frets: [null, 3, 2, 3, 3, 3], caption: 'C9.' }, { type: 'chord', name: 'Am9', frets: [null, 0, 5, 5, 5, 7], caption: 'Am9 (one voicing).' }],
    related: ['J.3.4', 'J.1.12'],
    links: [CHORDS],
  },
  'J.3.2': { summary: '11th chords add the 11th to a 9 chord. The dominant 11 usually drops the 3rd (clashes with 11), giving a sus sound; m11 is very common and lush.', keyPoints: ['m11 common.', 'Dominant 11 ≈ 9sus4.'], related: ['J.3.4', 'J.5.13'] },
  'J.3.3': {
    summary: '13th chords add the 13th: a dominant 13 (1 3 ♭7 13, often with 9) is a classic jazz and blues sound.',
    more: ['The guitar voicing root–♭7–3–13 is a staple.'],
    keyPoints: ['1 3 ♭7 13.', 'Omit 5, 11.'],
    diagrams: [{ type: 'chord', name: 'G13', frets: [3, null, 3, 4, 5, null], caption: 'G13 (root, ♭7, 3, 13).' }],
    related: ['J.3.4', 'J.3.5'],
  },
  'J.3.4': {
    summary: 'Extended chords have more notes than fingers, so omit some: the 5th first, then the root (bass player has it), then the 11th on major/dominant chords. Keep the 3rd and 7th.',
    more: ['3rd and 7th define the quality; the extension adds colour.'],
    keyPoints: ['Keep 3 and 7.', 'Drop 5, then root, then 11.'],
    related: ['J.3.1', 'V.1.1'],
  },
  'J.3.5': {
    summary: 'Available tensions sound good on a chord; avoid notes clash (usually a ♭9 above a chord tone). On maj7 the 11 (4th) is an avoid note; on m7 the ♭13 is often avoided.',
    more: ['Mainly a jazz concept, but it explains why some scale notes sound wrong when held.'],
    keyPoints: ['Avoid = ♭9 above a chord tone.', 'maj7: avoid 11.'],
    related: ['J.1.12', 'F.6.3'],
    links: [DERIVE],
  },
  'J.3.6': { summary: 'Upper-structure triads are triads played above a dominant’s 3rd and 7th to create tensions: D over C7 gives 9, ♯11, 13.', keyPoints: ['Triad over tritone.', 'Clear tensions.'], related: ['J.5.4', 'V.1.8'] },

  // ── J.4 Altered and special dominants ───────────────────────
  'J.4.1': {
    summary: 'Altered dominants change the 5th or 9th of a dominant chord: 7♭9, 7♯9, 7♭5, 7♯5, 7♯11, 7♭13. They add tension before resolving, especially to minor chords.',
    more: ['Choose the alteration that leads smoothly to a note of the next chord: ♭9 falls to the 5th, ♯5 rises to the 3rd.'],
    keyPoints: ['Alter 5 or 9.', 'More tension.', 'Resolve by half step.'],
    diagrams: [{ type: 'chord', name: 'E7b9', frets: [0, 2, 0, 1, 3, 1], caption: 'E7♭9.' }],
    related: ['J.4.3', 'F.5.12'],
    links: [EAR],
  },
  'J.4.2': {
    summary: 'The "Hendrix chord" is a 7♯9: a dominant chord with both major 3rd and ♯9 (sounds like a minor 3rd), giving a gritty, bluesy clash.',
    more: ['E7♯9 (x 7 6 7 8 x) was used by Jimi Hendrix in "Purple Haze"; it is common in funk and rock.'],
    keyPoints: ['1 3 ♭7 ♯9.', 'Major + minor 3rd sound.'],
    diagrams: [{ type: 'chord', name: 'E7#9', frets: [null, 7, 6, 7, 8, null], caption: 'E7♯9.' }],
    related: ['J.4.1', 'I.1.15'],
  },
  'J.4.3': { summary: '7alt means "dominant with altered tensions" (♭9, ♯9, ♭5/♯11, ♯5/♭13), chosen by the player. The scale is the altered scale.', keyPoints: ['Free alterations.', 'Altered scale.'], related: ['F.5.12', 'J.4.1'], links: [DERIVE] },
  'J.4.4': { summary: 'A Lydian chord (maj7♯11) adds the ♯11 to a maj7, a bright floating sound for IV or I chords.', keyPoints: ['maj7 + ♯11.', 'Lydian.'], related: ['G.1.4'] },
  'J.4.5': { summary: 'Sus dominants (7sus4, 9sus4) can replace V7: softer, they resolve to I without the 3rd’s pull. 9sus4 = IV/V (F/G).', keyPoints: ['Softer V.', '9sus4 = IV over V bass.'], related: ['J.1.9', 'J.5.3'] },
  'J.4.6': {
    summary: 'A diminished 7th chord is a 7♭9 chord without its root. Each °7 contains four possible dominants: B°7 = G7♭9, B♭7♭9, D♭7♭9, E7♭9.',
    more: ['That is why the half-whole diminished scale fits all four.'],
    keyPoints: ['°7 = rootless 7♭9.', 'Four dominants per °7.'],
    related: ['J.1.5', 'F.4.3'],
  },
  'J.4.7': { summary: 'Diminished 7ths function as passing chords (C – C♯°7 – Dm), common-tone chords (C°7 – C), or secondary leading-tone chords (vii°7/V).', keyPoints: ['Passing.', 'Common-tone.', 'Secondary vii°7.'], related: ['J.1.5', 'L.1.18'] },

  // ── J.5 Other structures ────────────────────────────────────
  'J.5.1': {
    summary: 'Quartal chords stack 4ths instead of 3rds (e.g. D G C F); quintal chords stack 5ths. They sound open and modern (McCoy Tyner, modal jazz).',
    more: ['Because guitar strings are tuned in 4ths, quartal voicings fall naturally under one finger across strings.'],
    keyPoints: ['Stacked 4ths/5ths.', 'Modal jazz.', 'Easy on guitar.'],
    diagrams: [{ type: 'chord', name: 'Quartal (D G C)', frets: [null, 5, 5, 5, null, null], caption: 'A quartal shape: one finger barring frets 5 on A D G strings (D G C).' }],
    related: ['J.5.6', 'I.1.9'],
  },
  'J.5.2': { summary: 'Secundal harmony stacks 2nds; tone clusters are groups of adjacent notes. They create dense, dissonant textures (Henry Cowell, Ligeti).', keyPoints: ['Stacked 2nds.', 'Clusters.'], related: ['J.5.1'] },
  'J.5.3': {
    summary: 'A slash chord names a chord over a specific bass note: C/E (inversion) or D/C (a foreign bass). Read as "chord over bass".',
    more: ['Slash chords make smooth bass lines (G – D/F♯ – Em) and colourful sounds (F/G = G9sus4).'],
    keyPoints: ['Chord / bass.', 'Inversions or new bass.'],
    diagrams: [{ type: 'chord', name: 'D/F#', frets: [2, null, 0, 2, 3, 2], caption: 'D/F♯ (thumb on the low F♯).' }],
    related: ['I.1.10', 'J.5.5'],
    links: [CHORDS],
  },
  'J.5.4': { summary: 'A polychord stacks two complete chords (written D/C over a horizontal line, e.g. D over C7). It creates rich tension (upper structures, Stravinsky).', keyPoints: ['Two chords at once.'], related: ['J.3.6', 'J.5.9'] },
  'J.5.5': { summary: 'Hybrid chords are triads over a non-chord bass, e.g. B♭/C (= C9sus4). They give modern sus sounds.', keyPoints: ['Triad over foreign bass.'], related: ['J.5.3'] },
  'J.5.6': { summary: 'The So What chord stacks three 4ths and a major 3rd (E A D G B), from Bill Evans’s voicings on Miles Davis’s "So What" (1959).', keyPoints: ['4ths + top 3rd.', 'Modal jazz.'], diagrams: [{ type: 'chord', name: 'Em11 (So What)', frets: [0, 0, 0, 0, 0, null], caption: 'Open strings E A D G B: the So What chord.' }], related: ['J.5.1'] },
  'J.5.7': { summary: 'Scriabin’s mystic (Prometheus) chord stacks 4ths of different qualities: C F♯ B♭ E A D.', keyPoints: ['Quartal, Scriabin.'], related: ['F.5.8'] },
  'J.5.8': { summary: 'The Tristan chord (F B D♯ G♯) opens Wagner’s "Tristan und Isolde" (1865). Its ambiguous resolution became a symbol of Romantic harmony.', keyPoints: ['Wagner 1865.', 'Ambiguous.'], related: ['N.1.1'] },
  'J.5.9': { summary: 'The Petrushka chord combines C major and F♯ major (a tritone apart), from Stravinsky’s "Petrushka" (1911).', keyPoints: ['C + F♯.', 'Bitonal.'], related: ['J.5.4', 'F.4.6'] },
  'J.5.10': { summary: 'The Elektra chord, from Strauss’s "Elektra" (1909), layers E major over D♭ major, a dissonant bitonal sound.', keyPoints: ['Strauss 1909.', 'Bitonal.'], related: ['J.5.4'] },
  'J.5.11': { summary: 'The Farben chord (C G♯ B E A) is the slowly shifting sonority of Schoenberg’s "Farben" (1909), about tone colour more than harmony.', keyPoints: ['Schoenberg 1909.', 'Klangfarben.'], related: ['J.5.4'] },
  'J.5.12': { summary: 'La Monte Young’s Dream chord (G C C♯ D) is a sustained cluster used in his drone music from the 1960s.', keyPoints: ['Drone music.'], related: ['J.5.2'] },
  'J.5.13': { summary: 'The Kenny Barron voicing is a m11 chord in stacked 5ths for the left hand and right hand: 1 5 9 / ♭3 ♭7 11. A wide, modern minor sound.', keyPoints: ['m11 in 5ths.'], related: ['J.3.2'] },
} satisfies DeepeningMap
