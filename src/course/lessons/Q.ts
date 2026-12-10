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
  'Q.1.2': { summary: 'Secondary leading-tone chords are vii° or vii°7 of a chord other than I: F♯°7 → G (vii°7/V in C).', keyPoints: ['vii° of another chord.'], related: ['Q.1.1', 'J.4.7'] },
  'Q.1.3': {
    summary: 'Extended dominants chain secondary dominants: E7–A7–D7–G7–C, each resolving to the next.',
    keyPoints: ['Dominant chain.', 'Round the circle.'],
    diagrams: [{ type: 'circle', highlight: ['E', 'A', 'D', 'G', 'C'], caption: 'E7 → A7 → D7 → G7 → C.' }],
    related: ['M.2.14', 'L.3.6'],
  },
  'Q.1.4': { summary: 'Tonicization briefly treats a chord as a tonic (with its own V) without truly changing key.', keyPoints: ['Brief, local.'], related: ['R.1.12', 'Q.1.1'] },
  'Q.1.5': {
    summary: 'A tritone substitution replaces a dominant 7th with the dominant a tritone away: D♭7 instead of G7 → C. Both share the same tritone (F and B/C♭).',
    more: ['The bass then moves by half step (D♭ → C), a smooth jazz sound.'],
    keyPoints: ['Same tritone.', 'Bass by half step.'],
    diagrams: [{ type: 'chord', name: 'Db7', frets: [null, 4, 3, 4, 2, null], caption: 'D♭7 shape replacing G7 before C.' }],
    related: ['Q.1.6', 'E.1.10'],
  },
  'Q.1.6': { summary: 'A related ii–V puts the ii chord before a secondary dominant: Em7–A7 → Dm instead of just A7 → Dm.', keyPoints: ['ii of a secondary dominant.'], related: ['Q.1.1', 'M.2.5'] },
  'Q.2.1': {
    summary: 'Modal interchange (borrowed chords) takes chords from the parallel key or mode: in C major, borrow from C minor (Fm, A♭, B♭, E♭).',
    keyPoints: ['Borrow from parallel mode.', 'Bittersweet colour.'],
    diagrams: [{ type: 'table', head: ['Borrowed', 'From C minor', 'Effect'], rows: [['iv', 'Fm', 'Wistful'], ['♭VI', 'A♭', 'Epic, warm'], ['♭VII', 'B♭', 'Rock, Mixolydian'], ['♭III', 'E♭', 'Bold']], caption: 'Common borrowed chords in C.' }],
    related: ['Q.2.2', 'F.2.6'],
    links: [PROG],
  },
  'Q.2.2': {
    summary: '♭VI, ♭VII and minor iv in a major key are the most common borrowed chords: C – A♭ – B♭ – C is a classic rock and film move.',
    keyPoints: ['♭VI–♭VII–I.', 'iv–I.'],
    diagrams: [{ type: 'chord', name: 'Ab', frets: [4, 6, 6, 5, 4, 4], caption: 'A♭ (♭VI in C).' }, { type: 'chord', name: 'Bb', frets: [null, 1, 3, 3, 3, 1], caption: 'B♭ (♭VII in C).' }],
    related: ['Q.2.1', 'M.1.13'],
    links: [PROG],
  },
  'Q.2.3': {
    summary: 'The Neapolitan sixth is a major chord on ♭2, usually in first inversion (♭II6): D♭/F in C, leading to V.',
    keyPoints: ['♭II6.', 'Predominant.'],
    related: ['Q.2.4', 'F.5.5'],
  },
  'Q.2.4': {
    summary: 'Augmented sixth chords contain a ♭6 in the bass and a ♯4 above, an augmented 6th that expands outward to the octave on V. Italian (♭6 1 ♯4), French (adds 2), German (adds ♭3), Swiss (spelling variant).',
    keyPoints: ['♭6 and ♯4 → 5.', 'It+6, Fr+6, Ger+6.'],
    diagrams: [{ type: 'table', head: ['Type', 'In C', 'Resolves to'], rows: [['Italian', 'A♭ C F♯', 'G'], ['French', 'A♭ C D F♯', 'G'], ['German', 'A♭ C E♭ F♯', 'G (via C/G)']], caption: 'Augmented sixths.' }],
    related: ['Q.2.9', 'Q.2.14'],
  },
  'Q.2.5': { summary: 'A common-tone diminished 7th shares a note with the chord it decorates (C°7 → C), adding chromatic shimmer.', keyPoints: ['Shares root with target.'], related: ['J.4.7'] },
  'Q.2.6': {
    summary: 'Chromatic mediants are chords a 3rd apart with the same quality: C → E, C → A♭, C → A. They share one note and sound dramatic and cinematic.',
    keyPoints: ['Roots a 3rd apart.', 'Same quality.', 'Film-music sound.'],
    related: ['Q.2.8', 'R.1.15'],
  },
  'Q.2.7': { summary: 'Linear chromaticism moves voices by half steps (line clichés, chromatic bass lines), creating chords from motion rather than function.', keyPoints: ['Half-step voices.'], related: ['M.2.16'] },
  'Q.2.8': { summary: 'Hexatonic cycles alternate P and L transformations (C → Cm → A♭ → A♭m → E → Em → C), a neo-Riemannian path used by Romantic and film composers.', keyPoints: ['P and L alternating.'], related: ['N.1.14', 'Q.2.6'] },
  'Q.2.9': { summary: 'A German augmented sixth sounds like a dominant 7th (A♭ C E♭ F♯ = A♭7), so it can be reinterpreted to modulate.', keyPoints: ['Ger+6 = V7 enharmonically.'], related: ['Q.2.4', 'R.1.7'] },
  'Q.2.10': { summary: 'The omnibus progression moves outer voices chromatically in contrary motion around a dominant 7th, passing through several chords.', keyPoints: ['Chromatic contrary motion.'], related: ['Q.2.7'] },
  'Q.2.11': { summary: 'Late-Romantic harmony (Wagner, Strauss, Mahler) stretched tonality with chromatic chords, delayed resolutions and ambiguous keys; the Tristan chord is its symbol.', keyPoints: ['Ambiguous tonality.'], related: ['J.5.8'] },
  'Q.2.12': { summary: 'Planing moves a chord shape in parallel (all voices the same direction and interval), as Debussy did, and as guitarists do when sliding one shape along the neck.', keyPoints: ['Parallel shapes.'], related: ['L.1.20'] },
  'Q.2.13': { summary: 'Chromatic passing diminished chords like ♯I°7 (C♯°7 between C and Dm) and ♯IV°7 (F♯°7 between F and C/G) connect diatonic chords.', keyPoints: ['♯I°7, ♯IV°7.'], related: ['L.1.18'] },
  'Q.2.14': { summary: '♭VI7 (A♭7 in C) works like an augmented sixth, resolving to V or straight to I in rock and jazz.', keyPoints: ['♭VI7 → V or I.'], related: ['Q.2.4'] },
} satisfies DeepeningMap
