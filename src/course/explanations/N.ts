import type { ExplanationMap } from '../explanations'

// Section N · Voice Leading & Part Writing
export default {
  'N.1.1': {
    body: [
      '**Voice leading** is how the individual notes (voices) of chords move from one chord to the next. Instead of thinking of chords as blocks, you think of each note as a melody of its own. Good voice leading moves each voice **as little as possible**, keeps common notes, and resolves tense notes in their natural direction.',
      'It is what makes progressions sound smooth and connected, in Bach chorales, jazz comping, string arrangements and pop vocal harmonies alike.',
    ],
    guitar:
      'On guitar, good voice leading means choosing chord shapes that sit close together, so your fingers (and the notes) barely move.',
    practice: [
      'Play C–Am–F–G with open chords, then with shapes on the top four strings that keep the top note as steady as possible.',
      'Compare the two versions and listen for which sounds smoother.',
    ],
  },
  'N.1.2': {
    body: [
      '**SATB** writing arranges harmony for four voices: **Soprano**, **Alto**, **Tenor**, **Bass**. Each has a typical range (soprano C4–G5, alto G3–D5, tenor C3–G4, bass E2–C4), and the voices are kept within those ranges and close enough together to blend. It is the standard way to learn classical harmony.',
    ],
  },
  'N.1.3': {
    body: [
      'In part writing: **spacing** keeps adjacent upper voices within an octave of each other (the bass can be further away); **voice crossing** (a lower voice going above a higher one) is avoided; **overlap** (a voice moving past where the neighbouring voice just was) is also avoided. These rules keep each voice clear and independent.',
    ],
  },
  'N.1.4': {
    body: [
      '**Common-tone retention** keeps a note that two chords share in the same voice. C (C E G) to Am (A C E) shares C and E, so only G needs to move (to A). It is the simplest way to make chord changes sound smooth.',
    ],
    guitar:
      'In C → Am open chords, your first two fingers stay on the same frets: that is common-tone retention.',
  },
  'N.1.5': {
    body: [
      '**Stepwise** voice leading moves voices by a half or whole step whenever possible, rather than by leaps. Combined with common tones, it makes harmony flow naturally, and it is easier to sing and hear.',
    ],
  },
  'N.1.6': {
    body: [
      'Two voices can move in four ways. **Contrary**: opposite directions (one up, one down), the most independent. **Oblique**: one voice stays, the other moves. **Similar**: same direction, different intervals. **Parallel**: same direction, same interval. Good counterpoint mixes them, favouring contrary and oblique motion.',
    ],
    guitar:
      'Play a melody on the high E string while moving a bass line in the opposite direction on the A string: contrary motion.',
  },
  'N.1.7': {
    body: [
      '**Parallel fifths and octaves** happen when two voices a perfect 5th (or octave) apart both move in the same direction to another perfect 5th (or octave). Classical style avoids them because the two voices lose their independence and sound like one. Rock music, on the other hand, is built on them: power chords moving in parallel are pure parallel 5ths.',
    ],
    guitar:
      'Move a power chord from G5 to A5: those are parallel 5ths, perfectly acceptable in rock, forbidden in Bach-style writing.',
  },
  'N.1.8': {
    body: [
      '**Hidden** (direct) fifths and octaves occur when two outer voices move in similar motion **into** a perfect 5th or octave, with the soprano leaping. They are considered weak in strict classical style, though allowed if the soprano moves by step.',
    ],
  },
  'N.1.9': {
    body: [
      '**Tendency tones** are notes that strongly want to move in one direction. The **leading tone (7)** rises to **1**; scale degree **4** (especially the 7th of V7) falls to **3**. Resolving them correctly gives harmony its sense of logic and direction.',
    ],
    guitar:
      'In G7 → C, find the B (resolves up to C) and the F (resolves down to E) in your chord shapes.',
  },
  'N.1.10': {
    body: [
      'The **7th of a seventh chord** is a dissonance and normally **resolves down by step**: in G7 → C, F falls to E; in Dm7 → G7, C falls to B. This downward resolution chain is the backbone of jazz voice leading in ii–V–I.',
    ],
  },
  'N.1.11': {
    body: [
      'With four voices and a three-note triad, one note must be doubled. Standard rules: in root position, **double the root**; in first inversion, double any stable note (often the soprano or bass); **never double the leading tone** or a chordal 7th, because both have fixed resolutions and doubling them creates parallel octaves.',
    ],
  },
  'N.1.12': {
    body: [
      'Guitar voicings can follow voice-leading principles too. Choose shapes on the same string set that keep common tones and move other notes by step. For example, C (x-3-2-0-1-0) to F/C (x-3-3-2-1-1) keeps the C bass and the high C on the B string, and moves the other notes by step.',
    ],
    guitar:
      'Practise progressions on the top four strings, choosing the nearest inversion each time.',
    practice: ['Play C–F–G–C on the D-G-B-E strings, choosing the voicing of each chord that is closest to the previous one.'],
  },
  'N.1.13': {
    body: [
      '**Guide tones** are the **3rd and 7th** of each chord: the notes that define its quality. In a ii–V–I, they form smooth lines that move by half step or stay put: Dm7 (F, C) → G7 (F, B) → Cmaj7 (E, B). Playing or targeting guide-tone lines is a core jazz skill for comping and soloing.',
    ],
    guitar:
      'Play just the 3rds and 7ths of Dm7–G7–Cmaj7 on the D and G strings: you will hear the whole progression in two notes.',
    practice: ['Play only the guide tones (3rd and 7th) of a ii–V–I in C, then improvise a line that lands on them on beat 1.'],
  },
  'N.1.14': {
    body: [
      '**Neo-Riemannian** theory describes how triads move by small changes. **P** (Parallel) swaps a major triad for its parallel minor (C ↔ Cm). **L** (Leading-tone exchange) moves one note by half step (C ↔ Em). **R** (Relative) swaps a triad for its relative (C ↔ Am). Chains of these explain the chromatic progressions of Romantic and film music.',
    ],
  },
  'N.1.15': {
    body: [
      'Dmitri **Tymoczko**\'s "A Geometry of Music" (2011) maps chords as points in geometric spaces, where efficient voice leading corresponds to short distances. It provides a unified mathematical explanation of voice leading in many styles.',
    ],
  },
  'N.2.1': {
    body: [
      '**Four-part melody harmonisation** takes a given soprano melody and writes alto, tenor and bass parts beneath it, following voice-leading rules and functional harmony. It is a classic theory exercise that trains your ear and harmonic thinking.',
    ],
  },
  'N.2.2': {
    body: [
      'J.S. Bach harmonised hundreds of Lutheran **chorale** melodies in four parts. They are the classic models of tonal harmony and voice leading, and students still learn by analysing and imitating them.',
    ],
  },
  'N.2.3': {
    body: [
      '**Figured-bass realisation** exercises give a bass line with figures, and you write the upper voices following the figures and voice-leading rules, just like a Baroque keyboard player improvising an accompaniment.',
    ],
  },
  'N.2.4': {
    body: [
      '**Unfigured bass** exercises give only a bass line, and you choose the harmonies yourself. **Partimenti** were 18th-century Neapolitan bass lines used to teach improvisation and composition through stock patterns.',
    ],
  },
  'N.2.5': {
    body: [
      'To **harmonise a melody on guitar**, play the melody on the top strings and add chord tones underneath, choosing chords that contain the melody note. Keep the melody on top so it stands out. This is the foundation of chord-melody playing.',
    ],
    guitar:
      'Start by placing a bass note under each melody note on beat 1, then add one inner note.',
    practice: ['Harmonise the first 4 bars of a simple melody: play each melody note on the B or high E string with a matching chord shape underneath.'],
  },
} satisfies ExplanationMap
