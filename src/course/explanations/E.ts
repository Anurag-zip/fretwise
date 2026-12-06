import type { ExplanationMap } from '../explanations'

// Section E · Intervals
export default {
  'E.1.1': {
    body: [
      'An **interval** is the distance between two notes. It is the most basic building block of music: melodies are a sequence of intervals, and chords are stacks of intervals sounding together.',
      'Each interval has its own sound and emotional character: a major third sounds bright, a minor third sad, a tritone tense, a perfect fifth strong and open. Learning to hear and name intervals is the foundation of ear training, chord building and improvisation.',
    ],
    guitar:
      'On guitar, every interval has a **fixed shape** you can move anywhere (except when crossing from the G to the B string). Once you know the shapes, you can build any chord or scale from any root.',
    practice: [
      'Play A (5th fret, low E string), then each fret above it up to A at the 17th fret. Each step is a new interval from A.',
      'Sing the first note, then the second, for the minor 3rd (fret 8), major 3rd (fret 9) and perfect 5th (fret 12).',
    ],
  },
  'E.1.2': {
    body: [
      'An interval\'s **number** counts the letter names from the lower note to the upper, **including both**. C to D is a **2nd** (C, D); C to E is a **3rd** (C, D, E); C to G is a **5th**; C to C is an **octave** (8th).',
      'The number depends only on letters, not on sharps or flats: C to E and C to E♭ are both 3rds. The quality (major, minor …) is what tells them apart.',
    ],
    guitar:
      'Count letters on the fretboard: from C, find the note that is 5 letters up (G). That is a 5th.',
  },
  'E.1.3': {
    body: [
      'An interval\'s **quality** tells you its exact size. **Unisons, 4ths, 5ths and octaves** are called **perfect**: they sound pure and stable. **2nds, 3rds, 6ths and 7ths** come in two sizes: **major** (larger) and **minor** (one half step smaller).',
      'From C: C–D = major 2nd, C–E♭ = minor 3rd, C–E = major 3rd, C–F = perfect 4th, C–G = perfect 5th, C–A = major 6th, C–B♭ = minor 7th, C–B = major 7th. In a major scale, every interval from the root is **major or perfect**.',
    ],
    guitar:
      'The difference between major and minor is **one fret**. Play a root and its major 3rd (4 frets up), then its minor 3rd (3 frets up). That one-fret difference is the difference between a major and a minor chord.',
    practice: ['From the 3rd fret of the A string (C), play every interval in the C major scale against the root: D, E, F, G, A, B, C. Name each one.'],
  },
  'E.1.4': {
    body: [
      'An **augmented** interval is one half step **larger** than a major or perfect interval; a **diminished** interval is one half step **smaller** than a minor or perfect one. C–G♯ is an augmented 5th; C–G♭ is a diminished 5th.',
      'They appear in augmented and diminished chords, in harmonic minor (the augmented 2nd between ♭6 and 7), and in chromatic harmony.',
    ],
    guitar:
      'Play C–G (perfect 5th), then move the G up one fret (augmented 5th) and down one fret (diminished 5th). These notes give augmented and diminished chords their unstable sound.',
  },
  'E.1.5': {
    body: [
      '**Doubly augmented** and **doubly diminished** intervals are two half steps larger or smaller than major/perfect or minor/perfect. They are rare and mostly appear as a result of strict spelling in chromatic passages, for example C♭ to G♯ (a doubly augmented 5th).',
    ],
  },
  'E.1.6': {
    body: [
      'A **melodic interval** is two notes played **one after another**, as in a melody. A **harmonic interval** is two notes played **at the same time**, as in a chord. The same interval feels different each way: a melodic minor 2nd is a smooth step; a harmonic minor 2nd is a sharp clash.',
    ],
    guitar:
      'Play a perfect 5th as a melody (root, then 5th) and then as a power chord (both together). Same interval, two uses.',
  },
  'E.1.7': {
    body: [
      'A **simple interval** fits within one octave. A **compound interval** is larger than an octave: a 9th is an octave plus a 2nd, an 11th is an octave plus a 4th, and a 13th is an octave plus a 6th. To convert, subtract 7: 9 → 2, 11 → 4, 13 → 6.',
      'Compound intervals give chords their extended colours: 9th, 11th and 13th chords.',
    ],
    guitar:
      'Play a C at the 3rd fret of the A string and a D at the 3rd fret of the B string: that is a **9th**, wider and more open than a 2nd.',
  },
  'E.1.8': {
    body: [
      'To **invert** an interval, flip it: put the lower note on top. The two intervals add up to **9** (a 3rd inverts to a 6th, a 2nd to a 7th, a 4th to a 5th), and the quality flips: major ↔ minor, augmented ↔ diminished, perfect stays perfect.',
      'So C up to E (major 3rd) inverts to E up to C (minor 6th). This "rule of 9" lets you work out large intervals quickly from small ones.',
    ],
    guitar:
      'Inversions give you two ways to play every interval on the neck: a major 3rd up, or a minor 6th down to the same note name.',
  },
  'E.1.9': {
    body: [
      'You can measure any interval by counting **half steps** (semitones): minor 2nd = 1, major 2nd = 2, minor 3rd = 3, major 3rd = 4, perfect 4th = 5, tritone = 6, perfect 5th = 7, minor 6th = 8, major 6th = 9, minor 7th = 10, major 7th = 11, octave = 12.',
    ],
    guitar:
      'On one string, **semitones = frets**. From any fret, count frets up to find the interval. This list is worth memorising.',
    practice: ['On the low E string, starting at the 5th fret (A), play each interval by counting frets, and say its name: 1 fret = m2, 2 = M2 … 12 = octave.'],
  },
  'E.1.10': {
    body: [
      'The **tritone** is the interval of **three whole steps** (6 semitones), exactly half an octave. It is either an **augmented 4th** (C–F♯) or a **diminished 5th** (C–G♭). It sounds tense and unstable, and was once called "the devil in music".',
      'The tritone is the engine of the **dominant 7th chord**: in G7, the B and F form a tritone that pulls strongly to C and E. That pull is why V7–I sounds so final.',
    ],
    guitar:
      'The tritone shape: from a root on the low E or A string, go one string up and one fret **higher**. Play it with distortion for an instant metal sound.',
    practice: [
      'Play B (2nd fret, A string) and F (3rd fret, D string) together: the tritone inside G7. Then move B up to C (3rd fret) and F down to E (2nd fret). Hear the tension resolve.',
      'Play the tritone shape from the low E string at fret 5 (A + D♯) and listen to its tension.',
    ],
  },
  'E.1.11': {
    body: [
      'A **unison** is two notes of exactly the same pitch. An **octave** is two notes with the same name, one at double the frequency of the other. Both are perfectly consonant: unisons blend into one sound; octaves sound like the same note in a different register.',
    ],
    guitar:
      'You can play a unison on two strings: the 5th fret of the low E and the open A. Octave shapes (two strings up, two frets over) are essential for finding notes and for Wes Montgomery-style octave melodies.',
    practice: ['Play a simple melody in octaves: root on the A string, octave two frets higher on the G string, muting the string between.'],
  },
  'E.1.12': {
    body: [
      'Two intervals are **enharmonic** when they sound identical but are spelled differently. C–F♯ (augmented 4th) and C–G♭ (diminished 5th) are both 6 semitones; C–D♯ (augmented 2nd) and C–E♭ (minor 3rd) are both 3 semitones.',
      'The spelling shows the interval\'s role: an augmented 2nd appears in harmonic minor, while a minor 3rd is a chord third.',
    ],
  },
  'E.1.13': {
    body: [
      '**Consonant** intervals sound stable and pleasing: unison, octave, perfect 5th and 4th, major and minor 3rds and 6ths. **Dissonant** intervals sound tense and want to resolve: 2nds, 7ths and the tritone.',
      'Dissonance isn\'t bad: it creates motion and emotion. Music moves from dissonance to consonance to create tension and release.',
    ],
    guitar:
      'Hold a note and play a dissonant interval against it, then move one note to make it consonant. That resolution is what makes music feel like it is going somewhere.',
  },
  'E.1.14': {
    body: [
      'Consonances come in two types. **Perfect consonances** (unison, octave, 5th, and sometimes 4th) are the most stable and "hollow". **Imperfect consonances** (major and minor 3rds and 6ths) are sweet and rich but less final.',
      'In counterpoint, voices are supposed to move to imperfect consonances freely, and approach perfect ones carefully (no parallel 5ths or octaves).',
    ],
  },
  'E.1.15': {
    body: [
      'An **interval class** treats an interval and its inversion as the same thing, and ignores octaves. So there are only six interval classes: **ic1** (m2/M7), **ic2** (M2/m7), **ic3** (m3/M6), **ic4** (M3/m6), **ic5** (P4/P5) and **ic6** (tritone). It is used in post-tonal theory.',
    ],
  },
  'E.1.16': {
    body: [
      'An **interval vector** counts how many of each interval class (ic1–ic6) appear between all the pairs of notes in a chord or scale. It is written as six digits: a major triad is **<001110>** (one minor third, one major third, one perfect fourth/fifth). It summarises the "sound" of a set of notes.',
    ],
  },
  'E.1.17': {
    body: [
      'Spelling intervals means naming the exact upper (or lower) note. Method: first count **letters** for the number, then adjust with sharps or flats for the quality. A major 3rd above D: three letters up is F; D–F is a minor 3rd, so raise it to **F♯**.',
      'Practising this until it is instant is what makes chord spelling and key signatures easy.',
    ],
    guitar:
      'Check every answer on the fretboard by counting frets, and say the correctly spelled name.',
    practice: [
      'Name the major 3rd and perfect 5th above G, D, A, E, B and F♯ (B and D, F♯ and A, C♯ and E, G♯ and B, D♯ and F♯, A♯ and C♯). Play each triad.',
      'Name the minor 3rd above A, E, B, F, C and G, and check each on the fretboard.',
    ],
  },
  'E.1.18': {
    body: [
      'Intervals are also **frequency ratios**. Octave **2:1**, perfect 5th **3:2**, perfect 4th **4:3**, major 3rd **5:4**, minor 3rd **6:5**. These simple ratios come from the harmonic series and explain why these intervals sound consonant.',
      'Modern equal temperament adjusts these slightly so every key works the same; the 5th is almost exactly 3:2, but the major 3rd is noticeably wider than 5:4.',
    ],
  },
  'E.2.1': {
    body: [
      'An easy way to recognise intervals by ear is to link each to a **song that starts with it**. Common examples: minor 2nd — "Jaws"; major 2nd — "Happy Birthday"; minor 3rd — "Smoke on the Water" (melody), "Greensleeves"; major 3rd — "When the Saints"; perfect 4th — "Here Comes the Bride"; tritone — "The Simpsons" theme; perfect 5th — "Star Wars"; minor 6th — "The Entertainer" (the leap); major 6th — "My Bonnie"; minor 7th — "Somewhere" (West Side Story); major 7th — "Take On Me" (chorus leap); octave — "Somewhere Over the Rainbow".',
      'Pick songs you actually know well: your own list will work better than anyone else\'s.',
    ],
    guitar:
      'Play each interval on the guitar, hum the song, and confirm they match. Then test yourself: play a random interval and name the song.',
    practice: [
      'Make your own reference-song list for the 12 intervals in "My notes".',
      'Have someone play random intervals (or pick random frets yourself without looking) and identify them using your songs.',
    ],
  },
  'E.2.2': {
    body: [
      'Because most guitar strings are tuned a **perfect 4th** apart, each interval has a consistent **shape** you can move anywhere on the neck. From a root on the low E string: major 3rd = one string up, one fret back; perfect 4th = same fret, one string up; perfect 5th = one string up, two frets over; octave = two strings up, two frets over.',
      'Knowing these shapes lets you build chords, scales and arpeggios from any root without memorising every position separately.',
    ],
    guitar:
      'Learn the shapes from roots on the 6th, 5th and 4th strings. Shapes that cross the G–B pair shift up by one fret (see the next topic).',
    practice: [
      'From A at the 5th fret of the low E string, play: m3 (A string, 3rd fret), M3 (A string, 4th fret), P4 (A string, 5th fret), P5 (A string, 7th fret), octave (D string, 7th fret).',
      'Move the same shapes to a root at the 8th fret (C) and name each note.',
    ],
  },
  'E.2.3': {
    body: [
      'Standard tuning is in 4ths **except** between the G and B strings, which are a **major 3rd** apart. So any interval shape that crosses from the G string to the B string must be **moved up one fret** on the B string.',
      'This is why chord and scale shapes change when they cross that string pair, and why the major scale and pentatonic boxes look slightly "broken" there.',
    ],
    guitar:
      'An octave from the D string to the B string is three frets over, not two. A perfect 5th from the G to B string is three frets over instead of two.',
    practice: [
      'Play the octave shape from the low E to the D string (2 frets over), then from the D to the B string (3 frets over). Feel the shift.',
      'Play a perfect 5th from the D string to the G string, then from the G string to the B string, and adjust by one fret.',
    ],
  },
  'E.2.4': {
    body: [
      'Singing intervals connects your ear, voice and instrument. If you can sing an interval, you can hear it; if you can hear it, you can play it. Start with the major scale from the root, then sing specific intervals up and down from any starting note.',
    ],
    guitar:
      'Play a root, sing the interval, then check by playing it. You don\'t need a good voice, just accurate pitch.',
    practice: [
      'Play C, sing C–E–G (major triad), then check on the guitar.',
      'Play any note and sing a perfect 5th above it, then a major 3rd above it. Check each one.',
    ],
  },
  'E.2.5': {
    body: [
      'On the staff, an interval\'s number is easy to see: **odd** intervals (3rds, 5ths, 7ths) are line-to-line or space-to-space; **even** intervals (2nds, 4ths, 6ths) are line-to-space. Write the lower note, count up by lines and spaces for the number, then add accidentals for the quality.',
    ],
  },
  'E.2.6': {
    body: [
      'In **just intonation**, intervals use the pure ratios of the harmonic series (5:4 for a major 3rd). In **equal temperament**, the octave is divided into 12 equal semitones of **100 cents** each, so every key sounds the same but most intervals are slightly impure.',
      'An equal-tempered major 3rd (400 cents) is about **14 cents wider** than a pure one (386 cents); the perfect 5th (700) is only about 2 cents narrower than pure (702).',
    ],
    guitar:
      'That is why a perfectly tuned guitar can still make some chords (especially major chords with a B string third, like G or E) sound slightly "off". Some players tune the B string a tiny bit flat to compensate.',
  },
} satisfies ExplanationMap
