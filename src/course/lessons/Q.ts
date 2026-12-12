import type { DeepeningMap } from '../explanations'

// Section Q · Chromatic harmony: deep lessons (merged on top of explanations/Q.ts).

const PROG = { label: 'Try borrowed chords in the progression builder', to: '/progressions' }

export default {
  'Q.1.1': {
    summary: 'A secondary dominant is the V (or V7) of a chord other than I: V/V (D7 → G in C), V/ii (A7 → Dm), V/vi (E7 → Am). It makes the target chord feel like a temporary tonic.',
    more: ['Spot them by an unexpected major or dominant chord that resolves down a 5th. They are everywhere in jazz, Beatles songs and ragtime.'],
    keyPoints: ['V of another chord.', 'Resolves down a 5th.', 'V/V, V/ii, V/vi.'],
    diagrams: [{ type: 'table', head: ['In C', 'Secondary dominant', 'Target'], rows: [['V/ii', 'A7', 'Dm'], ['V/iii', 'B7', 'Em'], ['V/IV', 'C7', 'F'], ['V/V', 'D7', 'G'], ['V/vi', 'E7', 'Am']], caption: 'Secondary dominants in C.' }],
    related: ['Q.1.2', 'Q.1.3', 'Q.1.4'],
    links: [PROG],
  },
  'Q.1.2': {
    more: [
      'Secondary leading-tone chords contain the leading tone of the target chord and form a diminished triad or seventh, so they resolve strongly by half step. In classical music, vii°7/V is especially common before a cadence.',
      'They can be used as passing chords or as substitutes for secondary dominants, giving a more chromatic and dramatic sound.',
      'On guitar, play C–F♯°7–G–C. Use the movable diminished shape x-x-4-5-4-5 for F♯°7. Notice how smoothly it leads to the G chord, with the F♯ rising to G.',
    ], summary: 'Secondary leading-tone chords are vii° or vii°7 of a chord other than I: F♯°7 → G (vii°7/V in C).', keyPoints: ['vii° of another chord.'], related: ['Q.1.1', 'J.4.7'] },
  'Q.1.3': {
    more: [
      'Extended dominants create long chains of tension, because each dominant resolves to another dominant instead of the tonic. The final resolution to the tonic is therefore very satisfying.',
      'They are common in ragtime, swing, jazz bridges and some pop songs, often in the form III7–VI7–II7–V7–I.',
      'On guitar, practise E7–A7–D7–G7–C with shell voicings, moving each chord down by a fifth. Then try playing arpeggios over the chain to hear how each 3rd becomes the 7th of the next chord.',
    ],
    summary: 'Extended dominants chain secondary dominants: E7–A7–D7–G7–C, each resolving to the next.',
    keyPoints: ['Dominant chain.', 'Round the circle.'],
    diagrams: [{ type: 'circle', highlight: ['E', 'A', 'D', 'G', 'C'], caption: 'E7 → A7 → D7 → G7 → C.' }],
    related: ['M.2.14', 'L.3.6'],
  },
  'Q.1.4': {
    more: [
      'Tonicization adds colour and direction to a progression without changing the overall key. Common examples are V/V (D7 in C) leading to G and V/vi (E7) leading to Am.',
      'The difference from modulation is mostly a question of duration and confirmation: a tonicization lasts a few chords, while a modulation establishes a new key with a cadence.',
      'On guitar, play C–A7–Dm–G7–C. The A7 tonicizes Dm for a moment. Then try C–D7–G for V/V. These simple moves make progressions sound richer.',
    ], summary: 'Tonicization briefly treats a chord as a tonic (with its own V) without truly changing key.', keyPoints: ['Brief, local.'], related: ['R.1.12', 'Q.1.1'] },
  'Q.1.5': {
    summary: 'A tritone substitution replaces a dominant 7th with the dominant a tritone away: D♭7 instead of G7 → C. Both share the same tritone (F and B/C♭).',
    more: ['The bass then moves by half step (D♭ → C), a smooth jazz sound.', 'Tritone substitution works because the 3rd and 7th of G7 (B and F) are the 7th and 3rd of D♭7 (C♭ and F). The guide tones stay the same while the root moves, creating a chromatic bass line towards the tonic.', 'On guitar, play Dm7–D♭7–Cmaj7 with shell voicings: x-5-3-5-x-x, x-4-3-4-x-x, x-3-2-4-x-x. The bass moves D–D♭–C, a smooth chromatic descent typical of jazz.'],
    keyPoints: ['Same tritone.', 'Bass by half step.'],
    diagrams: [{ type: 'chord', name: 'Db7', frets: [null, 4, 3, 4, 2, null], caption: 'D♭7 shape replacing G7 before C.' }],
    related: ['Q.1.6', 'E.1.10'],
  },
  'Q.1.6': {
    more: [
      'Related ii–Vs give each target chord its own preparation, creating chains such as Em7–A7–Dm7–G7–Cmaj7. This adds forward motion and gives improvisers more harmony to work with.',
      'In jazz standards, related ii–Vs often appear in bridges and turnarounds, sometimes combined with tritone substitutions.',
      'On guitar, practise adding a ii chord before every dominant in a simple progression. For example, turn C–A7–Dm–G7–C into C–Em7–A7–Dm7–G7–C.',
    ], summary: 'A related ii–V puts the ii chord before a secondary dominant: Em7–A7 → Dm instead of just A7 → Dm.', keyPoints: ['ii of a secondary dominant.'], related: ['Q.1.1', 'M.2.5'] },
  'Q.2.1': {
    more: [
      'Borrowed chords give major-key music a touch of minor colour. The iv chord (Fm in C) sounds tender and nostalgic; ♭VI (A♭) and ♭VII (B♭) sound epic and heroic, especially in rock and film.',
      'On guitar, play C–F–Fm–C, then C–A♭–B♭–C. You will hear how the borrowed chords change the mood without leaving the key.',
    ],
    summary: 'Modal interchange (borrowed chords) takes chords from the parallel key or mode: in C major, borrow from C minor (Fm, A♭, B♭, E♭).',
    keyPoints: ['Borrow from parallel mode.', 'Bittersweet colour.'],
    diagrams: [{ type: 'table', head: ['Borrowed', 'From C minor', 'Effect'], rows: [['iv', 'Fm', 'Wistful'], ['♭VI', 'A♭', 'Epic, warm'], ['♭VII', 'B♭', 'Rock, Mixolydian'], ['♭III', 'E♭', 'Bold']], caption: 'Common borrowed chords in C.' }],
    related: ['Q.2.2', 'F.2.6'],
    links: [PROG],
  },
  'Q.2.2': {
    more: [
      'These chords all share notes with the parallel minor scale (A♭, B♭, E♭ in C), which explains their darker colour. They are so common in rock and pop that they often feel like part of the major key.',
      'The iv–I cadence is sometimes called the “minor plagal” cadence; it is a gentle, bittersweet ending common in ballads.',
      'On guitar, practise C–B♭–F–C (♭VII–IV–I), C–A♭–B♭–C (♭VI–♭VII–I) and C–F–Fm–C (IV–iv–I). Use these in your own songs for instant emotional colour.',
    ],
    summary: '♭VI, ♭VII and minor iv in a major key are the most common borrowed chords: C – A♭ – B♭ – C is a classic rock and film move.',
    keyPoints: ['♭VI–♭VII–I.', 'iv–I.'],
    diagrams: [{ type: 'chord', name: 'Ab', frets: [4, 6, 6, 5, 4, 4], caption: 'A♭ (♭VI in C).' }, { type: 'chord', name: 'Bb', frets: [null, 1, 3, 3, 3, 1], caption: 'B♭ (♭VII in C).' }],
    related: ['Q.2.1', 'M.1.13'],
    links: [PROG],
  },
  'Q.2.3': {
    more: [
      'The Neapolitan chord’s ♭2 adds a dramatic, dark colour, often used at emotional climaxes in Classical and Romantic music. It is named after the Neapolitan opera composers of the 18th century, who used it frequently.',
      'On guitar, in A minor play B♭/D (x-x-0-3-3-1) moving to E7 and Am. The B♭ to G♯ movement (a diminished 3rd) creates intense tension.',
    ],
    summary: 'The Neapolitan sixth is a major chord on ♭2, usually in first inversion (♭II6): D♭/F in C, leading to V.',
    keyPoints: ['♭II6.', 'Predominant.'],
    related: ['Q.2.4', 'F.5.5'],
  },
  'Q.2.4': {
    more: [
      'These chords get their name from the augmented 6th interval between the bass (♭6) and the upper voice (♯4), which expands outward to an octave on the dominant. Their different versions add different notes, giving distinct colours.',
      'On guitar, in C the German sixth is A♭–C–E♭–F♯, which sounds like A♭7. Play A♭7 resolving to G (or to C/G then G) and listen to the A♭ falling and F♯ rising to G.',
    ],
    summary: 'Augmented sixth chords contain a ♭6 in the bass and a ♯4 above, an augmented 6th that expands outward to the octave on V. Italian (♭6 1 ♯4), French (adds 2), German (adds ♭3), Swiss (spelling variant).',
    keyPoints: ['♭6 and ♯4 → 5.', 'It+6, Fr+6, Ger+6.'],
    diagrams: [{ type: 'table', head: ['Type', 'In C', 'Resolves to'], rows: [['Italian', 'A♭ C F♯', 'G'], ['French', 'A♭ C D F♯', 'G'], ['German', 'A♭ C E♭ F♯', 'G (via C/G)']], caption: 'Augmented sixths.' }],
    related: ['Q.2.9', 'Q.2.14'],
  },
  'Q.2.5': {
    more: [
      'The common-tone diminished chord decorates a chord without changing its function, creating a moment of chromatic colour. It is common in Romantic music, barbershop and early jazz.',
      'On guitar, play C (x-3-2-0-1-0), then C°7 (x-3-4-2-4-2), then C again. The shared C keeps the chord grounded while the other notes move by half step.',
    ], summary: 'A common-tone diminished 7th shares a note with the chord it decorates (C°7 → C), adding chromatic shimmer.', keyPoints: ['Shares root with target.'], related: ['J.4.7'] },
  'Q.2.6': {
    more: [
      'Chromatic mediants create a sense of wonder or surprise because they move to a distant key with smooth voice leading. Film composers use them to suggest magic, space or heroism.',
      'On guitar, try C–E, C–A♭ and C–A. Notice how each move sounds bright and unexpected. Use them in your own compositions for cinematic moments.',
    ],
    summary: 'Chromatic mediants are chords a 3rd apart with the same quality: C → E, C → A♭, C → A. They share one note and sound dramatic and cinematic.',
    keyPoints: ['Roots a 3rd apart.', 'Same quality.', 'Film-music sound.'],
    related: ['Q.2.8', 'R.1.15'],
  },
  'Q.2.7': {
    more: [
      'Linear chromaticism creates chords that may not have a clear functional name; their purpose is to connect other chords through smooth voice leading. This approach is common in jazz, Romantic music and pop ballads.',
      'On guitar, play a descending chromatic bass under a static chord (C–C/B–C/B♭–C/A) or move one inner voice chromatically. Listen to the chords created by these lines.',
    ], summary: 'Linear chromaticism moves voices by half steps (line clichés, chromatic bass lines), creating chords from motion rather than function.', keyPoints: ['Half-step voices.'], related: ['M.2.16'] },
  'Q.2.8': {
    more: [
      'Hexatonic cycles create chords that share two notes with the previous chord, so the voice leading is very smooth even though the chords are far apart in key. They are named after the six-note hexatonic scale formed by their notes.',
      'On guitar, play C–Cm–A♭–A♭m–E–Em–C. Listen to how the progression travels far but returns home naturally. This sound is common in film and video-game music.',
    ], summary: 'Hexatonic cycles alternate P and L transformations (C → Cm → A♭ → A♭m → E → Em → C), a neo-Riemannian path used by Romantic and film composers.', keyPoints: ['P and L alternating.'], related: ['N.1.14', 'Q.2.6'] },
  'Q.2.9': {
    more: [
      'Enharmonic reinterpretation allows sudden, dramatic modulations because a single chord can belong to two very different keys. The German sixth and dominant 7th are the most common examples, along with the diminished 7th.',
      'On guitar, play A♭7 resolving to G (as a German sixth in C), then play A♭7 resolving to D♭ (as V7 of D♭). The same chord leads to two different keys.',
    ], summary: 'A German augmented sixth sounds like a dominant 7th (A♭ C E♭ F♯ = A♭7), so it can be reinterpreted to modulate.', keyPoints: ['Ger+6 = V7 enharmonically.'], related: ['Q.2.4', 'R.1.7'] },
  'Q.2.10': {
    more: [
      'The omnibus progression creates a smooth, chromatic sound by moving outer voices in contrary motion while the inner voices hold, producing a series of chords that can lead to various keys. It was popular with Romantic composers.',
      'On guitar, try a simple version: G7 with the bass moving down by half steps while the top note moves up, and the middle voices stay. Listen to the chain of colourful chords.',
    ], summary: 'The omnibus progression moves outer voices chromatically in contrary motion around a dominant 7th, passing through several chords.', keyPoints: ['Chromatic contrary motion.'], related: ['Q.2.7'] },
  'Q.2.11': {
    more: [
      'Composers of this era used chromaticism to express intense emotions and to create a sense of endless longing. Chords were often left unresolved or resolved in unexpected ways, blurring the sense of key.',
      'On guitar, explore late-Romantic sounds by playing progressions with chromatic voice leading, diminished and half-diminished chords, and delayed resolutions. Listen to Wagner’s Tristan prelude for inspiration.',
    ], summary: 'Late-Romantic harmony (Wagner, Strauss, Mahler) stretched tonality with chromatic chords, delayed resolutions and ambiguous keys; the Tristan chord is its symbol.', keyPoints: ['Ambiguous tonality.'], related: ['J.5.8'] },
  'Q.2.12': {
    more: [
      'Planing can be used for colour rather than function, creating a sense of floating or mystery. Debussy’s piano works are full of parallel ninth chords and triads moving in planing.',
      'On guitar, planing is easy: move one chord shape up and down the neck. Try parallel maj7 or add9 shapes for an impressionistic sound, or power chords for rock.',
    ], summary: 'Planing moves a chord shape in parallel (all voices the same direction and interval), as Debussy did, and as guitarists do when sliding one shape along the neck.', keyPoints: ['Parallel shapes.'], related: ['L.1.20'] },
  'Q.2.13': {
    more: [
      'These passing diminished chords add movement and colour between diatonic chords, often creating a smooth bass line. They are a hallmark of gospel, swing and blues piano.',
      'On guitar, play C–C♯°7–Dm7–G7 and F–F♯°7–C/G. Use movable diminished shapes and practise smooth transitions.',
    ], summary: 'Chromatic passing diminished chords like ♯I°7 (C♯°7 between C and Dm) and ♯IV°7 (F♯°7 between F and C/G) connect diatonic chords.', keyPoints: ['♯I°7, ♯IV°7.'], related: ['L.1.18'] },
  'Q.2.14': {
    more: [
      'The ♭VI7 chord shares its notes with a German augmented sixth, so it naturally resolves to V or I with strong voice leading. In blues and rock, it often appears in turnarounds or as a dramatic approach to the dominant.',
      'On guitar, play A♭7–G7–C or A♭7–C in C major. The A♭7 adds a bluesy, dark flavour before the resolution.',
    ], summary: '♭VI7 (A♭7 in C) works like an augmented sixth, resolving to V or straight to I in rock and jazz.', keyPoints: ['♭VI7 → V or I.'], related: ['Q.2.4'] },
} satisfies DeepeningMap
