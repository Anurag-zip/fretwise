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
  'J.1.7': {
    more: [
      'The raised 5th gives the chord an augmented interval to the root and a major 3rd to the major 7th, so it shimmers between bright and tense. In C harmonic or melodic minor it appears on E♭ (E♭maj7♯5), and jazz players also use it as a richer substitute for a plain maj7 chord.',
      'Listen for it in modern jazz ballads and film scores, where it adds a sense of mystery. It often moves to a normal major 7th or to a minor chord a minor 3rd below (E♭maj7♯5 to Cm), where its notes resolve smoothly.',
      'On guitar, a practical shape with the root on the A string is x-3-2-1-0-x for Cmaj7♯5 (C E G♯ B). Use Lydian augmented as its scale. Try Cmaj7 to Cmaj7♯5 to C6 for a moving inner voice.',
    ], summary: 'An augmented major 7th (maj7♯5) is an augmented triad plus a major 7th: 1 3 ♯5 7. It is III+maj7 in minor.', keyPoints: ['1 3 ♯5 7.', 'Lydian augmented sound.'], related: ['G.2.3', 'I.1.6'] },
  'J.1.8': {
    more: [
      'The ♯5 is a strong leading tone: in G7♯5 the D♯ pushes up to E, the 3rd of C. That makes this chord a more intense dominant than a plain G7, and it is common in jazz, blues turnarounds and older popular songs.',
      'Many players write it as G+7 or G7(♭13); the ♭13 name is often used when the natural 5th is also implied. In practice, a 7♯5 chord omits the natural 5th, so its sound is clear.',
      'On guitar, play G7♯5 as 3-x-3-4-4-x (G F B D♯). Move it to C (x-3-2-0-1-0) to hear the resolution. The whole-tone scale or the altered scale fits it well.',
    ], summary: 'An augmented 7th (7♯5, 7+) is 1 3 ♯5 ♭7: a dominant with a raised 5th that pushes up toward the 3rd of the next chord.', keyPoints: ['1 3 ♯5 ♭7.', '♯5 resolves up.'], related: ['J.4.1', 'F.4.2'] },
  'J.1.9': {
    summary: 'A dominant 7sus4 is 1 4 5 ♭7: the 4th replaces the 3rd. It can resolve to 7 or act as a softer V (J.4.5).',
    more: ['A7sus4 → A7 is a common pop and country move.', 'Because there is no 3rd, the 7sus4 chord lacks the tritone that normally drives a dominant to resolve. This gives it a relaxed, suspended quality, so it can be used as a static vamp in modal jazz, gospel and soul, not only as a chord that must resolve.', 'On guitar, play A7sus4 as x-0-2-0-3-0, then lift the 3rd finger to get A7 (x-0-2-0-2-0). In a blues or country song, alternating these two chords on beats 1 and 3 adds movement without changing the harmony.'],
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
  'J.2.2': {
    more: [
      'The 6/9 chord is stable because it has no 7th or tritone. Its notes form a pentatonic set (C D E G A), which makes it sound open and consonant. Guitarists and pianists often use it as the final chord of a jazz tune for a warm, unresolved but restful ending.',
      'It can replace a plain major chord almost anywhere, especially on the tonic. In bossa nova it is a typical colour on the I chord, and in funk a 6/9 chord voiced high on the neck sounds bright and modern.',
      'On guitar, a compact shape is x-3-2-2-3-3 for C6/9 (C E A D G). Slide it up and down by a whole step for a funky vamp, or use it as the last chord after a ii–V–I.',
    ], summary: 'A 6/9 chord adds the 6th and 9th to a major triad (1 3 5 6 9), usually without the 7th: an open, final-sounding chord in jazz and bossa.', keyPoints: ['1 3 5 6 9.', 'Ending chord.'], diagrams: [{ type: 'chord', name: 'C6/9', frets: [null, 3, 2, 2, 3, 3], caption: 'C6/9.' }], related: ['J.2.1', 'J.2.3'] },
  'J.2.3': {
    summary: 'Add9 (add2) adds the 9th to a triad without a 7th: Cadd9 = C E G D. Add11 (add4) adds the 4th/11th. Unlike sus chords, the 3rd stays.',
    more: ['Cadd9 (x32033) is a favourite open pop-rock chord.'],
    keyPoints: ['Triad + 9 (or 11).', 'Keeps the 3rd.'],
    diagrams: [{ type: 'chord', name: 'Cadd9', frets: [null, 3, 2, 0, 3, 0], caption: 'Cadd9.' }],
    related: ['I.1.7', 'J.2.4'],
  },
  'J.2.4': {
    more: [
      'The mu major’s close interval between the 2nd and 3rd (a whole step) gives it a slightly rubbing, rich texture, more modern than a simple add9 voicing spread across octaves. Steely Dan used it in many songs, creating their signature sophisticated pop sound.',
      'The name comes from Walter Becker and Donald Fagen’s own description. In practice, the chord is a major triad with an added 2nd in a close voicing, so it is close to an add9 but voiced tightly.',
      'On guitar, try C mu major as x-3-2-0-3-0 (C E G D E); the essential notes are C, D, E and G. Compare it with plain C to hear its warmth, and use it on I and IV chords in a progression for a smooth, jazzy pop colour.',
    ], summary: 'The mu major chord is an add2 voiced with the 2nd right next to the 3rd (1 2 3 5 in close position), a Steely Dan signature sound.', keyPoints: ['Close add2.', 'Steely Dan.'], related: ['J.2.3'] },

  // ── J.3 Extended chords ─────────────────────────────────────
  'J.3.1': {
    summary: '9th chords add the 9th to a seventh chord: maj9 (1 3 5 7 9), 9 (1 3 5 ♭7 9), m9 (1 ♭3 5 ♭7 9).',
    more: ['On guitar, drop the 5th (and sometimes the root) to fit the notes under your fingers. The dominant 9 is funk’s favourite chord.'],
    keyPoints: ['7th chord + 9.', 'Omit the 5th on guitar.'],
    diagrams: [{ type: 'chord', name: 'C9', frets: [null, 3, 2, 3, 3, 3], caption: 'C9.' }, { type: 'chord', name: 'Am9', frets: [null, 0, 5, 5, 5, 7], caption: 'Am9 (one voicing).' }],
    related: ['J.3.4', 'J.1.12'],
    links: [CHORDS],
  },
  'J.3.2': {
    more: [
      'The minor 11 works because the 11th (a perfect 4th above the root) does not clash with a minor 3rd. In a dominant chord, the 11th clashes with the major 3rd, so players usually use a sus chord instead (G11 is often voiced as F/G).',
      'On guitar, Am11 can be played as 5-x-5-5-3-x (A G C D) or with open strings. For a dominant 11, use a 9sus4 voicing such as 3-x-3-2-1-x. Compare these sounds with the 9th and 13th chords to hear each extension’s colour.',
    ], summary: '11th chords add the 11th to a 9 chord. The dominant 11 usually drops the 3rd (clashes with 11), giving a sus sound; m11 is very common and lush.', keyPoints: ['m11 common.', 'Dominant 11 ≈ 9sus4.'], related: ['J.3.4', 'J.5.13'] },
  'J.3.3': {
    summary: '13th chords add the 13th: a dominant 13 (1 3 ♭7 13, often with 9) is a classic jazz and blues sound.',
    more: ['The guitar voicing root–♭7–3–13 is a staple.'],
    keyPoints: ['1 3 ♭7 13.', 'Omit 5, 11.'],
    diagrams: [{ type: 'chord', name: 'G13', frets: [3, null, 3, 4, 5, null], caption: 'G13 (root, ♭7, 3, 13).' }],
    related: ['J.3.4', 'J.3.5'],
  },
  'J.3.4': {
    summary: 'Extended chords have more notes than fingers, so omit some: the 5th first, then the root (bass player has it), then the 11th on major/dominant chords. Keep the 3rd and 7th.',
    more: ['3rd and 7th define the quality; the extension adds colour.', 'On guitar, you usually play only four or five strings, so omitting notes is essential. A practical voicing of a 13th chord might use root, 3rd, 7th and 13th (G13 = 3-x-3-4-5-x), leaving out the 5th, 9th and 11th.', 'When the bass player covers the root, guitarists often play rootless voicings with only the 3rd, 7th and extensions. Keep the 3rd and 7th unless you want a sus or ambiguous sound; then choose one or two colour notes for the character.'],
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
  'J.3.6': {
    more: [
      'Upper-structure triads are popular in jazz piano and arranging because they give complex chords with simple shapes. The improviser or pianist just thinks of a triad, while the bass and lower voices play the basic chord, producing a rich, layered sound.',
      'Common examples over C7: D major triad (13♯11), E♭ major triad (♯9 and ♭13), A major triad (13♭9), and F♯ major triad (♭9 ♯11). Each triad gives a different set of tensions.',
      'On guitar, play the C7 tritone (E and B♭) on the middle strings and add a D triad on top, or let the bass player cover the C and play just the upper triad. Practise these triads over a dominant vamp to hear their colours.',
    ], summary: 'Upper-structure triads are triads played above a dominant’s 3rd and 7th to create tensions: D over C7 gives 9, ♯11, 13.', keyPoints: ['Triad over tritone.', 'Clear tensions.'], related: ['J.5.4', 'V.1.8'] },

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
  'J.4.3': {
    more: [
      'The 7alt symbol gives the player freedom: you can voice it as 7♯9, 7♭9♯5, 7♭9♭13 and so on, as long as you avoid the natural 5th and 9th. This makes it flexible for comping and soloing over dominant chords that resolve to a tonic.',
      'Typical voicings include G7♯9 (x-10-9-10-11-x) and G7♭9 (3-x-3-1-0-x). The resolution matters: alt chords sound best when they resolve clearly to the tonic’s chord tones.',
      'In soloing, use the altered scale (A♭ melodic minor over G7alt). Practise ii–V–I progressions in the progression builder, voicing the V as an altered chord and resolving your melody from altered notes to the 3rd or 5th of the I chord.',
    ], summary: '7alt means "dominant with altered tensions" (♭9, ♯9, ♭5/♯11, ♯5/♭13), chosen by the player. The scale is the altered scale.', keyPoints: ['Free alterations.', 'Altered scale.'], related: ['F.5.12', 'J.4.1'], links: [DERIVE] },
  'J.4.4': {
    more: [
      'The ♯11 is the note that makes Lydian brighter than major: instead of a 4th that clashes with the 3rd, the raised 4th adds a floating, magical sound. Film composers use maj7♯11 chords to suggest wonder or space.',
      'In jazz, the maj7♯11 is often the IV chord (Fmaj7♯11 in C) or a substitute for the tonic. It is also a common colour on the ♭VI or ♭II in modern harmony.',
      'On guitar, play Cmaj7♯11 as x-3-2-4-0-2 (C E B F♯ — use open strings where convenient), or as a triad pair (C and D triads together). Use the Lydian scale for improvising.',
    ], summary: 'A Lydian chord (maj7♯11) adds the ♯11 to a maj7, a bright floating sound for IV or I chords.', keyPoints: ['maj7 + ♯11.', 'Lydian.'], related: ['G.1.4'] },
  'J.4.5': {
    more: [
      'Sus dominants are especially common in gospel and neo-soul, where they create a smooth, unresolved movement. The F/G chord (an F triad over G bass) contains G, F, A and C: the 7th, 9th and 11th of G, but no 3rd. It sounds rich and soft.',
      'In modern jazz, tunes such as Herbie Hancock’s “Maiden Voyage” use sus chords throughout, with no traditional V–I. The music floats between chords rather than resolving.',
      'On guitar, play F/G as 3-x-3-2-1-x, then resolve to C. Compare it with G7 to hear how much softer the sus dominant is. Use the Mixolydian scale with emphasis on the 4th over these chords.',
    ], summary: 'Sus dominants (7sus4, 9sus4) can replace V7: softer, they resolve to I without the 3rd’s pull. 9sus4 = IV/V (F/G).', keyPoints: ['Softer V.', '9sus4 = IV over V bass.'], related: ['J.1.9', 'J.5.3'] },
  'J.4.6': {
    summary: 'A diminished 7th chord is a 7♭9 chord without its root. Each °7 contains four possible dominants: B°7 = G7♭9, B♭7♭9, D♭7♭9, E7♭9.',
    more: ['That is why the half-whole diminished scale fits all four.'],
    keyPoints: ['°7 = rootless 7♭9.', 'Four dominants per °7.'],
    related: ['J.1.5', 'F.4.3'],
  },
  'J.4.7': {
    more: [
      'A secondary diminished chord, such as C♯°7 to Dm, works like a V7♭9 without its root (A7♭9 = A C♯ E G B♭, of which C♯ E G B♭ form C♯°7). That is why diminished chords so often lead to a chord a half step above.',
      'Because the diminished 7th chord is symmetrical, it can resolve to four different chords, making it a powerful pivot for modulation. Composers use it to move to distant keys smoothly.',
      'On guitar, practise C–C♯°7–Dm7–G7 and C–C°7–C. Use the same shape moved three frets up or down to find the other inversions of each diminished chord.',
    ], summary: 'Diminished 7ths function as passing chords (C – C♯°7 – Dm), common-tone chords (C°7 – C), or secondary leading-tone chords (vii°7/V).', keyPoints: ['Passing.', 'Common-tone.', 'Secondary vii°7.'], related: ['J.1.5', 'L.1.18'] },

  // ── J.5 Other structures ────────────────────────────────────
  'J.5.1': {
    summary: 'Quartal chords stack 4ths instead of 3rds (e.g. D G C F); quintal chords stack 5ths. They sound open and modern (McCoy Tyner, modal jazz).',
    more: ['Because guitar strings are tuned in 4ths, quartal voicings fall naturally under one finger across strings.', 'Quartal voicings avoid the strong major or minor sound of tertian chords, so they fit modal music where a single chord vamps for a long time. Pianists like McCoy Tyner and guitarists in modern jazz use them to create open, energetic comping.', 'On guitar, any three adjacent strings fretted at the same fret (except across G–B) form a quartal chord. Move such shapes up and down the scale of D Dorian over a D bass to hear the classic modal jazz sound.'],
    keyPoints: ['Stacked 4ths/5ths.', 'Modal jazz.', 'Easy on guitar.'],
    diagrams: [{ type: 'chord', name: 'Quartal (D G C)', frets: [null, 5, 5, 5, null, null], caption: 'A quartal shape: one finger barring frets 5 on A D G strings (D G C).' }],
    related: ['J.5.6', 'I.1.9'],
  },
  'J.5.2': {
    more: [
      'Clusters can be soft and atmospheric if voiced quietly and in a high register, or aggressive and percussive if loud and low. Composers such as Henry Cowell, Charles Ives and György Ligeti used clusters to explore pure texture.',
      'On guitar, clusters are possible with open strings against fretted notes: for example, x-x-4-2-0-0 gives F♯ B E B E (with close intervals between the fretted and open notes). Such voicings ring beautifully and are common in ambient and indie music.',
      'Experiment with fretting two adjacent strings a whole step apart while other strings ring open. Use reverb and delay to let the overlapping seconds blend into a shimmer.',
    ], summary: 'Secundal harmony stacks 2nds; tone clusters are groups of adjacent notes. They create dense, dissonant textures (Henry Cowell, Ligeti).', keyPoints: ['Stacked 2nds.', 'Clusters.'], related: ['J.5.1'] },
  'J.5.3': {
    summary: 'A slash chord names a chord over a specific bass note: C/E (inversion) or D/C (a foreign bass). Read as "chord over bass".',
    more: ['Slash chords make smooth bass lines (G – D/F♯ – Em) and colourful sounds (F/G = G9sus4).'],
    keyPoints: ['Chord / bass.', 'Inversions or new bass.'],
    diagrams: [{ type: 'chord', name: 'D/F#', frets: [2, null, 0, 2, 3, 2], caption: 'D/F♯ (thumb on the low F♯).' }],
    related: ['I.1.10', 'J.5.5'],
    links: [CHORDS],
  },
  'J.5.4': {
    more: [
      'A polychord should not be confused with a slash chord: D/C means a D triad over a C bass note, while a D over C polychord means a D triad over a C triad. In practice, the difference is the number of notes in the lower part.',
      'On guitar, polychords are hard to play fully but you can imply them: let a bass player hold one chord while you play the other triad high on the neck, or use open strings to suggest the lower chord. Try a D triad on the top strings over a C chord in the looper.',
    ], summary: 'A polychord stacks two complete chords (written D/C over a horizontal line, e.g. D over C7). It creates rich tension (upper structures, Stravinsky).', keyPoints: ['Two chords at once.'], related: ['J.3.6', 'J.5.9'] },
  'J.5.5': {
    more: [
      'Hybrid chords are a staple of modern pop, gospel and fusion. They give a sophisticated sound without complex chord symbols, because the player only needs to know a triad and a bass note. B♭/C, for example, is easier to read than C9sus4 but gives a similar sound.',
      'These chords are often used as dominants (F/G resolving to C) or as colourful substitutes on tonic chords (D/C for C Lydian). The bass note anchors the chord while the triad above adds colour.',
      'On guitar, play the bass note on the low strings and the triad on the top three strings: for D/C, x-3-x-2-3-2. Practise moving the triad while keeping the bass constant to explore many colours over one root.',
    ], summary: 'Hybrid chords are triads over a non-chord bass, e.g. B♭/C (= C9sus4). They give modern sus sounds.', keyPoints: ['Triad over foreign bass.'], related: ['J.5.3'] },
  'J.5.6': {
    more: [
      'The So What chord’s structure (three 4ths and a 3rd) gives it an open, modern quality with no clear major or minor sound at first hearing. Moved through a Dorian scale, it creates the shifting, modal comping heard on Miles Davis’s “Kind of Blue” (1959).',
      'In the original tune, the piano answers the bass with two So What chords a whole step apart. This simple call-and-response is a great example of how modal jazz uses one chord colour moved within a scale.',
      'On guitar the open strings E A D G B are exactly a So What chord on E (Em11): strum the five lowest open strings and listen. To move it, keep the structure fourth–fourth–fourth–third from the bottom, for example over D: D G C F A.',
    ], summary: 'The So What chord stacks three 4ths and a major 3rd (E A D G B), from Bill Evans’s voicings on Miles Davis’s "So What" (1959).', keyPoints: ['4ths + top 3rd.', 'Modal jazz.'], diagrams: [{ type: 'chord', name: 'Em11 (So What)', frets: [0, 0, 0, 0, 0, null], caption: 'Open strings E A D G B: the So What chord.' }], related: ['J.5.1'] },
  'J.5.7': {
    more: [
      'Scriabin built whole pieces on transpositions of this chord, treating it as a new kind of tonic. It is closely related to the whole-tone and acoustic scales, which explains its mystical, unresolved sound.',
      'The chord can also be seen as a dominant 13♯11 without a 5th (C E B♭ D F♯ A), which gives modern jazz players a practical way to use it. Over a C bass, its upper notes form a rich dominant sound.',
      'On guitar, play a reduced version such as x-3-4-3-5-5 (C F♯ B♭ E A), stacking fourths on strings. Use the Prometheus scale for melodies over it.',
    ], summary: 'Scriabin’s mystic (Prometheus) chord stacks 4ths of different qualities: C F♯ B♭ E A D.', keyPoints: ['Quartal, Scriabin.'], related: ['F.5.8'] },
  'J.5.8': {
    more: [
      'The chord can be analysed in several ways: as a half-diminished seventh, as an augmented sixth chord, or as a combination of appoggiaturas that resolve into a dominant 7th. Its ambiguity is part of its power: no single analysis fully explains it.',
      'Wagner delays the resolution throughout the opera, building enormous tension that is released only at the very end. This approach influenced many later composers and is often seen as a step towards atonality.',
      'On guitar, the chord lies under the fingers as 1-2-1-1-x-x (F B D♯ G♯); let the G♯ rise to A and the chord move to E7 to hear one of its possible resolutions. Listen to the opera’s prelude to hear how the chord sets up the whole work.',
    ], summary: 'The Tristan chord (F B D♯ G♯) opens Wagner’s "Tristan und Isolde" (1865). Its ambiguous resolution became a symbol of Romantic harmony.', keyPoints: ['Wagner 1865.', 'Ambiguous.'], related: ['N.1.1'] },
  'J.5.9': {
    more: [
      'The two triads share no notes and sit a tritone apart, so together they form a bright but jarring sound. Stravinsky used it to represent the puppet Petrushka’s split personality, with C major and F♯ major as two sides of the character.',
      'The chord contains six notes of the octatonic scale, which Stravinsky used frequently. It shows how two simple triads can create modern, complex harmony.',
      'On guitar, record a C triad (x-3-2-0-x-x) in the looper, then play an F♯ triad (x-x-x-11-11-9) over it. Try alternating them quickly to hear the clash.',
    ], summary: 'The Petrushka chord combines C major and F♯ major (a tritone apart), from Stravinsky’s "Petrushka" (1911).', keyPoints: ['C + F♯.', 'Bitonal.'], related: ['J.5.4', 'F.4.6'] },
  'J.5.10': {
    more: [
      'Strauss uses the chord as a recurring motif for Elektra herself, combining two triads to suggest inner conflict. The dense harmony sounds both rich and violent, matching the opera’s story of revenge.',
      'Like the Petrushka and Tristan chords, it shows how composers around 1900 stretched tonal harmony with polychords and ambiguous structures. Many film composers use similar dense polychords for psychological tension.',
      'On guitar, try layering an E major triad high on the neck over a D♭ bass note or chord played by another instrument. The clash between E and D♭/F gives a sense of the chord’s intensity.',
    ], summary: 'The Elektra chord, from Strauss’s "Elektra" (1909), layers E major over D♭ major, a dissonant bitonal sound.', keyPoints: ['Strauss 1909.', 'Bitonal.'], related: ['J.5.4'] },
  'J.5.11': {
    more: [
      'Schoenberg called the idea Klangfarbenmelodie: melody made from changes in tone colour rather than pitch. In “Farben” the chord shifts between instruments and slightly changes position, creating a shimmering effect like light on water.',
      'This piece influenced later composers who focused on timbre and texture, including spectral music and ambient. It shows that music can be built from changes of colour as much as from changing notes.',
      'On guitar, explore timbre on a single chord: play it with the pick near the bridge, then near the neck, with fingers, with harmonics, with different effects. You will hear how much the same notes can change.',
    ], summary: 'The Farben chord (C G♯ B E A) is the slowly shifting sonority of Schoenberg’s "Farben" (1909), about tone colour more than harmony.', keyPoints: ['Schoenberg 1909.', 'Klangfarben.'], related: ['J.5.4'] },
  'J.5.12': {
    more: [
      'Young’s Dream chord uses just-intonation tuning, so its intervals are pure ratios rather than equal-tempered. Held for long periods, these pure intervals create beating-free drones with rich overtone patterns.',
      'His work influenced minimalism and drone music, and the Dream chord appears in many of his installations and long performances. It shows how a simple set of notes can become a complete musical world.',
      'On guitar, try a similar sustained chord using open strings and harmonics, with an EBow or a looper. Tune by ear for pure intervals to hear the effect of just intonation.',
    ], summary: 'La Monte Young’s Dream chord (G C C♯ D) is a sustained cluster used in his drone music from the 1960s.', keyPoints: ['Drone music.'], related: ['J.5.2'] },
  'J.5.13': {
    more: [
      'The voicing’s structure is perfect 5ths in each hand, with a major 2nd between hands, giving a spacious, modern sound. Kenny Barron and many modern pianists use it for minor chords and modal tunes.',
      'Because it avoids close clusters, the voicing sounds clear in any register. It works well for Dorian chords and as a colourful substitute for a minor 7th chord.',
      'On guitar, you can play a reduced version: for Dm11, x-5-7-5-6-5 (D A C F A) or use open strings for wider spacing. Arrange the notes in fifths where possible to get a similar sound.',
    ], summary: 'The Kenny Barron voicing is a m11 chord in stacked 5ths for the left hand and right hand: 1 5 9 / ♭3 ♭7 11. A wide, modern minor sound.', keyPoints: ['m11 in 5ths.'], related: ['J.3.2'] },
} satisfies DeepeningMap
