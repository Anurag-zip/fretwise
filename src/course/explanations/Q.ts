import type { ExplanationMap } from '../explanations'

// Section Q · Chromatic Harmony
export default {
  'Q.1.1': {
    body: [
      'A **secondary dominant** is a dominant chord borrowed to point at a chord **other than the tonic**. **V/V** ("five of five") is the V of the V chord: in C, that is D (or D7), which leads to G. **V/ii** is A7 → Dm; **V/vi** is E7 → Am. They add a chromatic note (F♯, C♯, G♯) and a strong pull toward their target.',
      'Secondary dominants make progressions sound richer and more directional. They are everywhere in jazz, Beatles songs, Motown and classical music.',
    ],
    guitar:
      'In C, play C–A7–Dm–G7–C. The A7 is V/ii: its C♯ pulls up to D.',
    practice: [
      'Play C–E7–Am–F–G (E7 is V/vi), and compare with C–Em–Am–F–G.',
      'Add a D7 before G in a C–F–G–C progression: C–F–D7–G–C.',
    ],
  },
  'Q.1.2': {
    body: [
      'A **secondary leading-tone chord** is a diminished chord built a half step below the target chord: **vii°/V** in C is F♯° (or F♯°7), leading to G. It works like a secondary dominant, but with a smoother, more chromatic sound.',
    ],
    guitar:
      'Play C–F–F♯°7–C/G–G7–C: the bass climbs F → F♯ → G, and F♯°7 pulls into the G.',
  },
  'Q.1.3': {
    body: [
      '**Extended dominants** are chains of dominant 7ths, each resolving to the next down a 5th: E7–A7–D7–G7–C. Each chord is the V of the next. The ragtime progression and many jazz bridges use them.',
    ],
    guitar:
      'Play E7–A7–D7–G7–C with open chords. It sounds like an old-time tune.',
  },
  'Q.1.4': {
    body: [
      '**Tonicization** briefly treats a chord other than the tonic as if it were a temporary tonic, usually by preceding it with its own dominant (a secondary dominant). It colours the music without really changing key. If the new key is established for longer, with cadences, it becomes a **modulation**.',
    ],
  },
  'Q.1.5': {
    body: [
      'A **tritone substitution** replaces a dominant 7th chord with the dominant 7th a **tritone** away: D♭7 instead of G7. Both share the same tritone (F and B/C♭), so they have the same tension, but the substitute\'s root moves down by half step to the tonic (D♭ → C), creating a smooth, chromatic bass line. It is a core jazz device.',
    ],
    guitar:
      'Play Dm7–D♭7–Cmaj7 instead of Dm7–G7–Cmaj7. Hear the bass slide down by half steps.',
    practice: ['Play a ii–V–I in C, then the same with the tritone substitution (Dm7–D♭7–Cmaj7).'],
  },
  'Q.1.6': {
    body: [
      'A **related ii** is the ii chord that pairs with a secondary dominant, turning it into a mini ii–V: instead of just A7 → Dm, play Em7–A7 → Dm. Jazz arrangers add related ii chords to almost every dominant, creating chains of ii–Vs.',
    ],
  },
  'Q.2.1': {
    body: [
      '**Modal interchange** (mode mixture) borrows chords from a **parallel** key or mode, usually from the parallel minor into a major key. In C major, borrowed chords from C minor include **Fm (iv)**, **A♭ (♭VI)**, **B♭ (♭VII)**, **E♭ (♭III)** and **Dm7♭5 (iiø)**. They add emotional colour, a touch of darkness or nostalgia, without leaving the key.',
      'Rock, pop and film music use it constantly: the "Creep" progression (I–III–IV–iv) and the iv chord in ballads.',
    ],
    guitar:
      'Play C–F–Fm–C. The Fm (borrowed iv) gives the sad, nostalgic "ballad" sound.',
    practice: [
      'Play C–A♭–B♭–C (♭VI–♭VII–I), the "Mario cadence".',
      'Play G–C–Cm–G and hear the borrowed minor iv.',
    ],
  },
  'Q.2.2': {
    body: [
      'The most common borrowed chords in a major key are **♭VI**, **♭VII** and **minor iv**, all from the parallel minor. ♭VII–I gives a rock/Mixolydian feel; ♭VI–♭VII–I an epic, triumphant cadence; iv–I a tender, bittersweet one.',
    ],
    guitar:
      'In G: E♭ (♭VI), F (♭VII) and Cm (iv). Play G–E♭–F–G and G–C–Cm–G.',
  },
  'Q.2.3': {
    body: [
      'The **Neapolitan sixth** is a major triad built on the **lowered 2nd** degree, usually in first inversion: **♭II6** (in A minor, B♭/D). It acts as a predominant, leading to V (often via the cadential 6/4), and gives a dark, dramatic colour. Common in Classical and Romantic music, and in film scores.',
    ],
    guitar:
      'In A minor, play Am–B♭/D–E7–Am.',
  },
  'Q.2.4': {
    body: [
      '**Augmented sixth chords** are predominant chords with an augmented 6th interval between ♭6 (in the bass) and #4, which expand outward to the octave on scale degree 5. **Italian** (+6): ♭6–1–#4. **French**: ♭6–1–2–#4. **German**: ♭6–1–♭3–#4 (sounds like a dominant 7th). **Swiss** (or Alsatian): a German +6 respelled with #2 instead of ♭3.',
    ],
  },
  'Q.2.5': {
    body: [
      'A **common-tone diminished 7th** shares one note with the chord it decorates, usually the root: C–**C°7**–C. It does not function as a dominant; it is a chromatic embellishment that adds tension and colour to a static harmony.',
    ],
    guitar:
      'Hold C, then play C°7 keeping the C on top, and return to C.',
  },
  'Q.2.6': {
    body: [
      '**Chromatic mediants** are chords whose roots are a **3rd** apart and that share the same quality (both major or both minor), so they have one or no common tones: C → E, C → A♭, C → A, C → E♭. They create a sudden, magical shift of colour, a staple of film music (John Williams, Hans Zimmer) and Romantic composers.',
    ],
    guitar:
      'Play C–E–C or C–A♭–C slowly and listen to the colour shift.',
    practice: ['Play C–A♭–E–C with sustained chords and listen to the cinematic effect.'],
  },
  'Q.2.7': {
    body: [
      '**Linear chromaticism** means chords that arise from voices moving by half step rather than from functional harmony. The chords are "by-products" of the lines, as in line clichés or chromatic descending bass lines.',
    ],
  },
  'Q.2.8': {
    body: [
      'A **hexatonic cycle** alternates neo-Riemannian P and L transformations: C → Cm → A♭ → A♭m → E → Em → C. These chord chains, with maximal common tones and smooth voice leading, are a hallmark of late-Romantic and film music.',
    ],
  },
  'Q.2.9': {
    body: [
      '**Enharmonic reinterpretation** respells a chord so it functions in a different key. A **German augmented sixth** (A♭–C–E♭–F♯ in C) sounds exactly like A♭7, the V7 of D♭. Composers use this to modulate dramatically to distant keys.',
    ],
  },
  'Q.2.10': {
    body: [
      'The **omnibus** progression is a chromatic voice-exchange pattern where outer voices move in contrary motion by half steps while the inner voices hold, producing a chain of dominant 7ths, augmented sixths and inversions. It was used in the 19th century to extend dominant harmony dramatically.',
    ],
  },
  'Q.2.11': {
    body: [
      'Late-Romantic harmony (Wagner, Liszt, Mahler, Strauss) stretched tonality with constant chromaticism, unresolved dissonances, ambiguous chords like the **Tristan chord** and rapid modulations. This expanded language led directly to the atonality of the 20th century.',
    ],
  },
  'Q.2.12': {
    body: [
      '**Planing** (parallel harmony) moves a chord shape in parallel, with all voices moving by the same interval. It can be **diatonic** (staying in the key) or **chromatic** (exact shape). Debussy used it extensively, and it is very natural on guitar: slide one shape up and down the neck.',
    ],
    guitar:
      'Slide a maj7 or sus2 shape up and down the neck in parallel: instant impressionist sound.',
  },
  'Q.2.13': {
    body: [
      'Chromatic **passing diminished** chords connect diatonic chords a whole step apart: **#I°7** between I and ii (C–C♯°7–Dm), **#IV°7** between IV and I/V (F–F♯°7–C/G). They create smooth chromatic bass lines, very common in gospel, jazz standards and old pop.',
    ],
    guitar:
      'Play C–C♯°7–Dm7–G7: the bass climbs C → C♯ → D.',
  },
  'Q.2.14': {
    body: [
      'In rock and jazz, a **♭VI7** chord (A♭7 in C) often resolves to V or I. It functions like a **German augmented sixth** chord (sharing its notes enharmonically), giving a bluesy, dramatic approach.',
    ],
  },
} satisfies ExplanationMap
