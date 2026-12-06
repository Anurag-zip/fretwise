import type { ExplanationMap } from '../explanations'

// Section AK · Guitar: Scale Systems & Patterns
export default {
  'AK.1.1': {
    body: [
      'The minor pentatonic scale covers the whole neck in **five boxes** (positions). Each box starts on a different note of the scale, and the top of one box is the bottom of the next. **Box 1** (root on the 6th string under the index finger) is the famous one, but knowing all five frees you to solo anywhere.',
      'In A minor: box 1 at fret 5, box 2 at fret 7–8, box 3 at fret 9–10, box 4 at fret 12, box 5 at fret 14–15, then box 1 again at fret 17.',
    ],
    guitar:
      'Learn the boxes one at a time, finding the roots (A notes) in each one.',
    practice: [
      'Play A minor pentatonic boxes 1 and 2, up and down, at 70 BPM.',
      'Improvise over an A minor backing using only box 2.',
    ],
  },
  'AK.1.2': {
    body: [
      'The major pentatonic uses the **same five box shapes** as the minor pentatonic, just with a different root. C major pentatonic = A minor pentatonic (same notes). To play a major pentatonic, find the root, then use the minor box shape **three frets lower**.',
    ],
    guitar:
      'G major pentatonic uses the E minor pentatonic box at the 12th fret (or in open position): same notes, with G as home.',
    practice: [
      'Play A major pentatonic using the F♯ minor pentatonic box at the 2nd fret.',
      'Over an A major chord, alternate between A minor pentatonic (fret 5) and A major pentatonic (fret 2) and compare the sound.',
    ],
  },
  'AK.1.3': {
    body: [
      'The **blues scale** shapes are the pentatonic boxes with the **♭5** added. In each box, the ♭5 sits one fret above the 4th (or below the 5th), often on two strings. It is a passing note: slide or hammer through it.',
    ],
    guitar:
      'In A minor pentatonic box 1, the E♭ (♭5) is at the 6th fret of the A string and the 8th fret of the G string.',
    practice: ['Play the A blues scale in box 1, then in box 2, sliding through the ♭5 each time.'],
  },
  'AK.1.4': {
    body: [
      'Connecting the five pentatonic boxes lets you move freely up and down the neck. Techniques: **slide** into the next box on one string, use **shared notes** (the top notes of one box are the bottom notes of the next), and practise **diagonal** runs that shift position every two strings.',
    ],
    guitar:
      'Once connected, you stop being "stuck in the box", one of the biggest breakthroughs in lead guitar.',
    practice: [
      'Play box 1 ascending, slide into box 2 on the G string, and descend in box 2.',
      'Improvise a solo that starts in box 1 and ends in box 3.',
    ],
  },
  'AK.1.5': {
    body: [
      'The major scale can be mapped with **five CAGED shapes** (each around a CAGED chord shape, with some 2- and 4-note-per-string patterns) or **seven 3-notes-per-string shapes** (perfectly regular three notes per string). CAGED relates directly to chords; 3NPS suits speed and legato.',
      'Both systems cover the same notes; many players learn both.',
    ],
    guitar:
      'Start with the E-shape (root on the 6th string under the middle finger) and the A-shape (root on the 5th string).',
    practice: [
      'Play G major in the E-shape position (frets 2–5), then the D-shape (frets 4–8).',
      'Play G major 3NPS from G on the low E string (3-5-7, 3-5-7, 4-5-7 …).',
    ],
  },
  'AK.1.6': {
    body: [
      'Natural minor scale shapes are the same as major scale shapes (because they share notes with the relative major), but with the **root** in a different place. A minor uses the C major shapes, rooted on A. Think of them as minor pentatonic boxes with two notes (2 and ♭6) added.',
    ],
    guitar:
      'Add B and F to each A minor pentatonic box to get the full A natural minor in all five positions.',
  },
  'AK.1.7': {
    body: [
      'Harmonic minor shapes are natural minor shapes with the 7th raised one fret. The **augmented 2nd** (a 3-fret gap) between ♭6 and 7 creates unusual fingerings, sometimes with stretches or 4-note-per-string patterns.',
    ],
    guitar:
      'Start with A harmonic minor from the 5th fret, and mark the G♯ notes: that is where the shape differs from natural minor.',
  },
  'AK.1.8': {
    body: [
      'Melodic minor shapes are major scale shapes with the 3rd lowered one fret. Because its modes are so widely used in jazz, learning it in several positions pays off: one shape gives you Lydian dominant, altered and Locrian ♮2 at the same time.',
    ],
  },
  'AK.1.9': {
    body: [
      'There are two ways to play modes on the fretboard. **By position**: stay in one area and play the parent scale shape starting from a different root (D Dorian = C major shape, starting on D). **By root**: keep the same root and change the notes (A Ionian, then A Dorian, then A Mixolydian), which is better for hearing each mode\'s sound.',
    ],
    guitar:
      'Practise "by root": with A at the 5th fret of the low E, play every mode of A in one position.',
    practice: ['With the root at the 5th fret of the low E string, play A Ionian, A Dorian and A Mixolydian in one position, one after the other.'],
  },
  'AK.1.10': {
    body: [
      'Symmetric scales have repeating shapes. The **whole-tone** scale moves in 2-fret steps and repeats every 2 frets. The **diminished** scales alternate 1- and 2-fret steps and repeat every 3 frets. Learn one shape and slide it.',
    ],
    guitar:
      'Play the half-whole diminished pattern on one string (1-2-1-2 frets), then across strings in a two-notes-per-string pattern.',
  },
  'AK.1.11': {
    body: [
      'Exotic scales like **Phrygian dominant** and **Hungarian minor** contain augmented 2nds, which produce 3-fret gaps on the fretboard and give them their distinctive look and sound. Learn them as altered versions of familiar shapes (Phrygian dominant = harmonic minor starting on its 5th).',
    ],
    guitar:
      'E Phrygian dominant is A harmonic minor shape, rooted on E. Play it from the open low E string.',
  },
  'AK.1.12': {
    body: [
      '**Scale sequences** break up straight scale runs into patterns: **groups of 3** (C D E, D E F, E F G …), **groups of 4** (C D E F, D E F G …), **groups of 6**. They build technique, make scales sound musical, and are common in solos from Bach to Yngwie.',
    ],
    guitar:
      'Fretwise\'s scale practice exercises include these sequences in real keys.',
    practice: [
      'Play C major in groups of 3, ascending and descending, at 60 BPM.',
      'Play A minor pentatonic in groups of 4.',
    ],
  },
  'AK.1.13': {
    body: [
      '**Intervallic sequences** play the scale in leaps: in **3rds** (C E, D F, E G …), **4ths** (C F, D G …), **6ths** (C A, D B …). They break the "scale run" sound and are a quick way to make your lines more melodic and less predictable.',
    ],
    guitar:
      'Play C major in 3rds across one position: C–E, D–F, E–G, F–A …',
    practice: ['Play G major in 3rds up and down one position, then in 4ths.'],
  },
  'AK.1.14': {
    body: [
      'Arpeggio patterns play chord tones one after another across the neck. **Sweep** shapes are arranged with one note per string (mostly), so the pick can "sweep" across the strings in one motion. Common sweep shapes are 3-, 5- and 6-string major and minor triad arpeggios.',
    ],
    guitar:
      'Start with a 3-string minor triad sweep on the G, B and E strings: very slow, each note separate (no strumming).',
  },
  'AK.1.15': {
    body: [
      '**Extended pentatonic patterns** stretch across two or three positions, often with three notes on some strings and slides between positions. They let you play long, flowing pentatonic runs covering two octaves or more (the "Eric Johnson" or "Gilbert" approach).',
    ],
    guitar:
      'Play A minor pentatonic from the 5th fret on the low E to the 17th fret on the high E, sliding up one position every two strings.',
  },
  'AK.1.16': {
    body: [
      'Practising scales with a **metronome** builds timing, evenness and speed. Start slowly (each note perfectly clean and even), play in eighth notes, then triplets and sixteenths. Increase by 5 BPM only after several clean repetitions. Write down your progress.',
    ],
    guitar:
      'Accuracy first, speed second. Practising sloppy at a fast tempo trains sloppy playing.',
    practice: [
      'Play one scale shape in eighth notes at 60 BPM, then triplets, then sixteenths.',
      'Find your top clean tempo for sixteenth notes and record it in your notes.',
    ],
  },
  'AK.1.17': {
    body: [
      '**Harmonised scales in 3rds and 6ths** play two notes of the scale together, a 3rd or 6th apart. They produce sweet, singable double-stop lines, essential in soul, country, R&B and Allman Brothers-style twin-guitar parts.',
    ],
    guitar:
      'Play C major in 6ths on the G and high E strings, skipping the B string.',
    practice: ['Play the G major scale in 3rds on the B and high E strings, moving up the neck.'],
  },
  'AK.1.18': {
    body: [
      'Harmonising the scale as **triads on one string set** (e.g. G-B-E) shows every diatonic chord as a small three-note shape up the neck: C, Dm, Em, F, G, Am, B° in C. It links scales and chords directly, and gives great material for rhythm parts and melodies.',
    ],
    guitar:
      'Play the diatonic triads of C on the top three strings in root position, moving up the neck.',
  },
  'AK.1.19': {
    body: [
      '**Pentatonic legato** plays the pentatonic scale smoothly with hammer-ons and pull-offs. **3-note-per-string pentatonics** add a note from a neighbouring position on each string, giving fast, symmetrical patterns that flow well with legato and are popular with rock players.',
    ],
  },
  'AK.1.20': {
    body: [
      'Ragas can be mapped onto the fretboard like scales: choose a Sa (tonic), place the swaras (including komal and tivra notes) and practise **ascending** (aroha) and **descending** (avaroha) forms, which may differ. Playing on one or two strings with slides imitates the meend (glides) of Indian music.',
    ],
    guitar:
      'Try Raag Yaman (Lydian notes) on the B and high E strings with the open B string as Sa, sliding between notes.',
  },
} satisfies ExplanationMap
