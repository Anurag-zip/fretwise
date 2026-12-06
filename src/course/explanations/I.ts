import type { ExplanationMap } from '../explanations'

// Section I · Chords: Triads & Basic Chord Construction
export default {
  'I.1.1': {
    body: [
      'A **chord** is three or more notes sounding together. **Harmony** is the study of chords: how they are built, how they sound, and how they move from one to the next.',
      'Most Western harmony is built by stacking **thirds**. Chords provide the emotional backdrop for a melody: the same melody note feels completely different over a major chord, a minor chord or a dissonant one.',
    ],
    guitar:
      'On guitar, chords are usually played as **shapes** with some notes doubled across the six strings. Fretwise\'s chord library shows voicings for any chord in any key.',
    practice: [
      'Play an open C chord and pick each string one at a time. Name the notes: C E G C E.',
      'Play the same chord strummed, then arpeggiated (one string at a time).',
    ],
  },
  'I.1.2': {
    body: [
      'A **triad** is a three-note chord built from a **root**, a **third** and a **fifth**. The root names the chord; the third (major or minor) decides whether it sounds bright or dark; the fifth adds stability and fullness.',
      'Build it from the scale: take a note, skip one, take the next, skip one, take the next. In C major: C–E–G (C major), D–F–A (D minor), and so on.',
    ],
    guitar:
      'Find the root, 3rd and 5th inside every chord shape you know. In an open E chord: E (root) B (5th) E (root) G♯ (3rd) B (5th) E (root).',
    practice: [
      'Play an open E chord and pick each string, saying "root, fifth, root, third, fifth, root".',
      'Find the 3rd in open A, D, G and C chords.',
    ],
  },
  'I.1.3': {
    body: [
      'A **major triad** is a root + **major 3rd** (4 semitones) + **perfect 5th** (7 semitones): **1 3 5**. C major = C E G. It sounds bright, stable and happy, and it is the most common chord in Western music.',
      'Seen as stacked thirds, it is a major 3rd with a minor 3rd on top.',
    ],
    guitar:
      'Learn the major shapes: open C, A, G, E, D, plus the E-shape and A-shape barre chords that move to any root.',
    practice: [
      'Play C, A, G, E and D open chords, and switch between pairs for one minute each.',
      'Play the F major barre chord (E-shape at fret 1) and move it to G (fret 3) and A (fret 5).',
    ],
  },
  'I.1.4': {
    body: [
      'A **minor triad** is a root + **minor 3rd** (3 semitones) + **perfect 5th**: **1 ♭3 5**. A minor = A C E. Compared with major, only the 3rd is lowered by a half step, but it changes the mood from bright to sad or serious.',
    ],
    guitar:
      'Compare A and Am: only one note moves one fret (C♯ → C, on the B string). Same with E/Em (G string) and D/Dm (high E string).',
    practice: [
      'Switch between A and Am, E and Em, D and Dm, and find the one note that changes each time.',
      'Play the E-shape minor barre chord at fret 5 (Am: 5-7-7-5-5-5) and slide it to fret 7 (Bm) and fret 8 (Cm).',
    ],
  },
  'I.1.5': {
    body: [
      'A **diminished triad** is a root + **minor 3rd** + **diminished 5th** (6 semitones): **1 ♭3 ♭5**. B diminished (B°) = B D F. Two stacked minor 3rds make it tense and unstable.',
      'It occurs naturally on the 7th degree of the major scale (vii°) and functions like a dominant chord, pulling strongly to the tonic.',
    ],
    guitar:
      'Two movable B° shapes: **x-2-3-4-3-x** (B F B D) and, on the top three strings, **x-x-x-4-3-1** (B D F). Slide either one to build a diminished triad on any root.',
  },
  'I.1.6': {
    body: [
      'An **augmented triad** is a root + **major 3rd** + **augmented 5th** (8 semitones): **1 3 #5**. C augmented (C+) = C E G♯. Two stacked major 3rds make it sound suspenseful and dreamy.',
      'It is symmetric: C+, E+ and G♯+ contain the same three notes, so the shape repeats every 4 frets. It often works as a passing chord between I and IV or I and vi.',
    ],
    guitar:
      'Play C–C+–C6–C7 by moving one note up a fret at a time (the classic "line cliché"). You will recognise the sound from many ballads.',
  },
  'I.1.7': {
    body: [
      'A **suspended chord** replaces the 3rd with a **2nd** (sus2: **1 2 5**) or a **4th** (sus4: **1 4 5**). Without a 3rd, it is neither major nor minor; it sounds open, unresolved and airy.',
      'Sus4 traditionally resolves to the major chord (Dsus4 → D). Sus2 is often used as a colour on its own. Both are extremely common in pop, rock and folk.',
    ],
    guitar:
      'From open D, add your pinky on the 3rd fret of the high E string for Dsus4, or lift your finger off the 2nd fret for Dsus2. Same with A (Asus2, Asus4).',
    practice: ['Play D – Dsus4 – D – Dsus2 – D, then A – Asus4 – A – Asus2 – A. Use it to decorate a strumming pattern.'],
  },
  'I.1.8': {
    body: [
      'A **power chord** (written "5", like E5) has just a **root and a 5th**, often with the root doubled on top: **1 5 (1)**. It has no 3rd, so it is neither major nor minor.',
      'Power chords are the backbone of rock, punk and metal: with distortion, a full triad gets muddy, but the simple root–5th sounds huge and clear.',
    ],
    guitar:
      'Shape: root on the low E or A string, the 5th two frets up on the next string, optional octave on the string after. Move it anywhere.',
    practice: [
      'Play E5–G5–A5 (open, fret 3, fret 5) with palm muting in eighth notes at 100 BPM.',
      'Move the same shape to the A string and play A5–C5–D5.',
    ],
  },
  'I.1.9': {
    body: [
      '**Tertian harmony** builds chords by **stacking thirds**: root, 3rd, 5th, then 7th, 9th, 11th, 13th. This single principle produces nearly every chord in Western music. Triads stack two thirds; seventh chords stack three.',
      'Other systems exist too: quartal harmony (stacking 4ths) and cluster chords (2nds), used in jazz and modern music.',
    ],
    guitar:
      'Pick a root and stack scale notes "skip one" style: C, E, G, B, D, F, A. That stack contains every note of C major, and every chord in the key is a slice of it.',
  },
  'I.1.10': {
    body: [
      'A triad can be arranged with any of its notes in the bass. **Root position**: root in the bass (C–E–G). **First inversion**: 3rd in the bass (E–G–C). **Second inversion**: 5th in the bass (G–C–E).',
      'Inversions create smoother bass lines and voice leading, and they let you play the same chord in many places on the neck. A slash chord like C/E means C major in first inversion.',
    ],
    guitar:
      'On the top three strings (G B E), C major appears as three shapes up the neck: each is an inversion. Learning them unlocks the whole neck.',
    practice: [
      'Play C major on the G, B and high E strings in three shapes: **5-5-3** (C E G, root position), **9-8-8** (E G C, 1st inversion) and **12-13-12** (G C E, 2nd inversion). Name the lowest note of each.',
      'Play C–C/E–F to hear how an inversion smooths out the bass line.',
    ],
  },
  'I.1.11': {
    body: [
      'In **close position**, a chord\'s notes are packed as tightly as possible (within an octave): C–E–G. In **open position**, they are spread wider than an octave: C–G–E. Open voicings sound fuller and more spacious; close voicings sound compact.',
      '"Open position" also means something different on guitar: chords played using open strings.',
    ],
    guitar:
      'Spread voicings (like C–G–E on non-adjacent strings) give the lush sound of jazz and fingerstyle arrangements.',
  },
  'I.1.12': {
    body: [
      'Since a triad has three notes but a guitar chord or four-part harmony often has more, some notes are **doubled**. In classical harmony, the **root** is usually the best note to double, the 5th next. **Doubling the leading tone** is avoided because it creates parallel octaves when it resolves.',
    ],
    guitar:
      'Open guitar chords double notes freely: an open G chord has three Gs. For a cleaner sound, try three-string triad voicings with no doubling.',
  },
  'I.1.13': {
    body: [
      'Figured-bass numbers describe inversions by the intervals above the bass. **Root position** = 5/3 (usually just nothing). **First inversion** = 6/3 (written **6**). **Second inversion** = **6/4**. In Roman numeral analysis: I, I6, I64.',
    ],
  },
  'I.1.14': {
    body: [
      'To spell any triad: find the root, count up a 3rd (two letters) and a 5th (four letters), then adjust with accidentals for the quality. Major: M3 + P5. Minor: m3 + P5. Diminished: m3 + d5. Augmented: M3 + A5.',
      'E♭ minor: E♭–G♭–B♭. F♯ major: F♯–A♯–C♯. B diminished: B–D–F. Practising until instant makes all of harmony easier.',
    ],
    guitar:
      'Spell the chord, then find it on the fretboard as a triad on three adjacent strings.',
    practice: [
      'Spell and play: D major (D F♯ A), F minor (F A♭ C), G♯ diminished (G♯ B D), C augmented (C E G♯).',
      'Check each in the chord library.',
    ],
  },
  'I.1.15': {
    body: [
      'A **neutral** or **split-third chord** contains a third that is between major and minor (a microtonal neutral third), or both major and minor thirds at once. Neutral thirds are common in Arabic music; split-third chords (like 7#9) appear in blues and rock.',
    ],
    guitar:
      'The "Hendrix chord" E7#9 contains both G♯ (major 3rd) and G (as the #9), giving a raw, ambiguous blues sound.',
  },
  'I.1.16': {
    body: [
      'The **diminished triad** usually functions as a **dominant**: vii° in major contains the leading tone and the 4th, two notes of V7, and resolves to I. It also appears as a passing chord. The **augmented triad** works as a **dominant with a raised 5th** (V+ → I) or as a chromatic passing chord between I and vi or IV.',
    ],
    guitar:
      'Try C–C♯°–Dm (passing diminished) and C–C+–Am (augmented passing). Both are classic sounds in pop and jazz.',
  },
  'I.2.1': {
    body: [
      'Building a triad on each degree of the major scale, using only notes from the scale, gives seven **diatonic triads**: **I** (major), **ii** (minor), **iii** (minor), **IV** (major), **V** (major), **vi** (minor), **vii°** (diminished). In C: C, Dm, Em, F, G, Am, B°.',
      'These are the chords that "belong" to the key. Most pop and rock songs use only these chords, with an occasional borrowed one.',
    ],
    guitar:
      'In G major: G, Am, Bm, C, D, Em, F♯°. Learn the diatonic chords of G, C, D, A and E and you can play thousands of songs.',
    practice: [
      'Play the 7 diatonic triads of C in order, then of G.',
      'Play I–vi–IV–V in C (C–Am–F–G) and in G (G–Em–C–D).',
    ],
  },
  'I.2.2': {
    body: [
      'In **natural minor**, the diatonic triads are **i, ii°, ♭III, iv, v, ♭VI, ♭VII** (Am, B°, C, Dm, Em, F, G in A minor). **Harmonic minor** raises the 7th, giving a major **V** and a diminished **vii°** (E and G♯° in A minor), plus an augmented ♭III+. **Melodic minor** also raises the 6th, giving ii, IV, V and a few other changes.',
      'In practice, minor-key songs mix them: natural minor chords plus the major V from harmonic minor.',
    ],
    guitar:
      'In A minor, try Am–F–G–Am (natural minor) and Am–Dm–E–Am (harmonic minor V). Hear how E pulls harder to Am than Em does.',
  },
  'I.2.3': {
    body: [
      '**Roman numeral analysis** labels each chord by the scale degree of its root: **uppercase** for major (I, IV, V), **lowercase** for minor (ii, iii, vi), **°** for diminished, **+** for augmented. Figures show inversions and sevenths (V7, I6).',
      'Roman numerals let you compare progressions across keys: C–Am–F–G and D–Bm–G–A are both I–vi–IV–V.',
    ],
    guitar:
      'Label the chords of songs you know with Roman numerals. Soon you will notice the same few progressions everywhere.',
    practice: ['Label the chords of three songs you know with Roman numerals.'],
  },
  'I.2.4': {
    body: [
      'Every major key has the same pattern of chord qualities: **major, minor, minor, major, major, minor, diminished** (I ii iii IV V vi vii°). Memorise this pattern and you can find the chords of any major key instantly.',
    ],
    guitar:
      'Apply the pattern to D major: D, Em, F♯m, G, A, Bm, C♯°.',
    practice: ['Using the pattern, list and play the diatonic triads of A major (A, Bm, C♯m, D, E, F♯m, G♯°).'],
  },
  'I.2.5': {
    body: [
      'The **primary chords** are **I, IV and V**: the three major chords of a major key. Together they contain every note of the major scale, and they represent the three harmonic functions: **tonic** (I, home), **subdominant** (IV, moving away) and **dominant** (V, tension pulling home).',
      'Thousands of folk, blues, rock and country songs use only these three chords.',
    ],
    guitar:
      'G–C–D, A–D–E, E–A–B7, C–F–G and D–G–A are the primary chords in the most common guitar keys.',
    practice: [
      'Play I–IV–V–I in G, A, E and D.',
      'Play a 12-bar blues using only I, IV and V in A.',
    ],
  },
  'I.2.6': {
    body: [
      'The **secondary triads** are the minor chords of a major key: **ii, iii and vi**. Each shares two notes with a primary chord, so they can **substitute** for it: vi for I (Am for C), ii for IV (Dm for F), iii for I or V.',
      'They add colour and emotion: vi is the "sad" chord in a major key, and ii–V–I is the most important progression in jazz.',
    ],
    guitar:
      'Replace one chord of a I–IV–V song with its substitute: C–F–G–C becomes C–Dm–G–C or C–Am–F–G.',
  },
  'I.2.7': {
    body: [
      'A **triad pair** is two triads, usually with no common notes (like C and D), used together as a six-note source for melodic lines. Alternating between them creates angular, modern-sounding lines, popular in jazz and fusion improvisation.',
    ],
    guitar:
      'Over an E minor vamp, alternate between D and C major triads on the top three strings: you get a fresh E Aeolian sound.',
  },
  'I.2.8': {
    body: [
      'Harmonising **harmonic minor** gives these triads: **i, ii°, ♭III+, iv, V, ♭VI, vii°**, and these sevenths: **i(maj7), iiø7, ♭IIImaj7#5, iv7, V7, ♭VImaj7, vii°7**. In A minor: Am, B°, C+, Dm, E, F, G♯°.',
      'The V7 and vii°7 chords are the main reasons composers use harmonic minor: they create a strong pull to the minor tonic.',
    ],
    guitar:
      'The E7 → Am and G♯°7 → Am resolutions in A minor both come from harmonic minor.',
  },
  'I.2.9': {
    body: [
      'Harmonising **melodic minor** gives triads **i, ii, ♭III+, IV, V, vi°, vii°** and seventh chords **i(maj7), ii7, ♭IIImaj7#5, IV7, V7, viø7, viiø7**. In A melodic minor: Am(maj7), Bm7, Cmaj7#5, D7, E7, F♯m7♭5, G♯m7♭5.',
      'These chords and their scales are central to modern jazz harmony.',
    ],
  },
} satisfies ExplanationMap
