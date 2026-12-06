import type { ExplanationMap } from '../explanations'

// Section AI · Guitar: Fretboard Knowledge & Navigation
export default {
  'AI.1.1': {
    body: [
      'Every fret on every string is one of the 12 notes. Knowing where they are lets you find chords, scales and keys anywhere on the neck instead of memorising shapes blindly. Start from the open strings (E A D G B E) and count up the musical alphabet, remembering there is **no fret between B–C and E–F**.',
      'The pattern repeats from the **12th fret** up, because 12 frets is an octave.',
    ],
    guitar:
      'Learn the natural notes first (no sharps or flats), string by string, then fill in sharps and flats.',
    practice: [
      'Name all the natural notes on the low E string from fret 0 to 12. Then on the A string.',
      'Find every C on the neck (there are 2 on each string up to fret 15) in under 30 seconds.',
    ],
  },
  'AI.1.2': {
    body: [
      'The **6th (low E)** and **5th (A)** strings matter most, because most movable chords (E-shape and A-shape barre chords, power chords) have their **root** there. Low E string: E(0) F(1) G(3) A(5) B(7) C(8) D(10) E(12). A string: A(0) B(2) C(3) D(5) E(7) F(8) G(10) A(12).',
      'Once you know these two strings, you can play any major, minor or power chord anywhere.',
    ],
    guitar:
      'Use landmarks: the dots at frets 3, 5, 7 and 12. On the low E: G, A, B, E. On the A: C, D, E, A.',
    practice: [
      'Call out a random note (say, D) and find it on both the 6th and 5th strings. Repeat for 2 minutes.',
      'Play the F major barre chord, then move it to the root of B♭, D and G on the 6th string.',
    ],
  },
  'AI.1.3': {
    body: [
      'Effective methods for memorising the fretboard: learn **one note at a time** everywhere on the neck (all the Cs, then all the Gs); use **octave shapes** to jump between strings; learn the **natural notes** string by string; say the names out loud while playing scales; and practise for a few minutes every day rather than once a week.',
    ],
    guitar:
      'A daily 5-minute "note of the day" drill is more effective than an hour of cramming.',
    practice: [
      'Pick today\'s note. Find it on every string from low to high and back, saying the string name each time, with the metronome at 40 BPM (one note per click).',
      'Tomorrow, add another note, and keep reviewing the old ones.',
    ],
  },
  'AI.1.4': {
    body: [
      'An **octave shape** connects the same note on two different strings. From the **6th or 5th string**: two strings up, two frets higher. From the **4th or 3rd string**: two strings up, **three** frets higher (because of the G–B string shift). And the low and high E strings are two octaves apart, so the same fret on both gives the same note.',
      'Octave shapes are the fastest way to find a note anywhere, and to play melodies in octaves like Wes Montgomery.',
    ],
    guitar:
      'From G at the 3rd fret of the low E: G at the 5th fret of the D string, G at the 3rd fret of the high E.',
    practice: [
      'Play every note on the low E string together with its octave on the D string.',
      'Play a simple melody (like "Ode to Joy") in octaves on the A and G strings, muting the D string in between.',
    ],
  },
  'AI.1.5': {
    body: [
      'Because the strings overlap in range, the **same pitch** (unison) appears in up to five places. The 5th fret of the low E string = the open A string; the 10th fret of the low E = the 5th fret of the A = the open D (all D). Knowing these unisons helps you choose the best position for a passage.',
    ],
    guitar:
      'Play E4 (open high E) in all its positions: open 1st string, 5th fret of the B, 9th fret of the G, 14th fret of the D, 19th fret of the A.',
  },
  'AI.1.6': {
    body: [
      'Intervals have consistent **shapes** on the fretboard (as long as you don\'t cross the G–B pair). From a root: **major 3rd** = one string up, one fret down; **minor 3rd** = one string up, two frets down; **perfect 4th** = one string up, same fret; **perfect 5th** = one string up, two frets higher; **octave** = two strings up, two frets higher.',
      'These shapes let you build chords and arpeggios from any root.',
    ],
    guitar:
      'Practise interval shapes from roots on the low E and A strings, and then adjust them when they cross to the B string.',
    practice: ['From C at the 8th fret of the low E, play every interval up to the octave using shapes, and name each one.'],
  },
  'AI.1.7': {
    body: [
      'Every adjacent string pair is tuned a **perfect 4th** apart **except G–B**, a **major 3rd**. So any shape that crosses from the G (or a lower string) to the B string must shift **one fret higher** on the B and E strings. This is why scale boxes and chord shapes look "broken" in the middle.',
    ],
    guitar:
      'Once you understand the G–B shift, you can work out any shape yourself instead of memorising them all.',
    practice: [
      'Play a major scale in one position and notice where the pattern shifts at the B string.',
      'Play the octave shape from the D string to the B string (3 frets over instead of 2).',
    ],
  },
  'AI.1.8': {
    body: [
      'A **position** is the area of the neck your hand covers, named after the fret of the first finger: **5th position** = index finger on fret 5, covering frets 5–8 (one finger per fret). Playing "in position" means staying in that area, which makes reading and fast playing efficient.',
    ],
    guitar:
      'Practise one scale in different positions: C major in 2nd, 5th, 7th and 10th positions.',
  },
  'AI.1.9': {
    body: [
      'The **CAGED system** is based on the five open major chord shapes: **C, A, G, E and D**. Each can be moved up the neck as a barre chord, and the five shapes interlock in that order (C → A → G → E → D → C …) to cover the whole fretboard for any chord.',
      'Each shape also has its own scale and arpeggio pattern, so CAGED becomes a map for chords, arpeggios and scales together.',
    ],
    guitar:
      'For C major: C shape (open), A shape (3rd fret), G shape (5th fret), E shape (8th fret), D shape (10th fret).',
    practice: [
      'Play C major using all five CAGED shapes, moving up the neck: open C, A-shape barre at fret 3, G-shape at 5, E-shape at 8, D-shape at 10.',
      'Do the same for G major: E shape (3), D shape (5), C shape (7), A shape (10), G shape (12).',
    ],
  },
  'AI.1.10': {
    body: [
      'The five CAGED shapes connect: the top of one shape is the bottom of the next, and they share root notes. Learning to move smoothly from one shape to the next lets you play any chord in five places and travel the whole neck in any key.',
    ],
    guitar:
      'Find the root in each shape first; the root notes are the "anchors" that link the shapes together.',
  },
  'AI.1.11': {
    body: [
      'Each CAGED chord shape has a matching **scale shape** (the major scale or pentatonic around it) and an **arpeggio shape** (just the chord tones). Playing the arpeggio, then the scale around it, connects chord knowledge directly to lead playing.',
    ],
    guitar:
      'Over a C chord, play the E-shape C arpeggio (8th fret), then the C major scale around it.',
  },
  'AI.1.12': {
    body: [
      'The **3-notes-per-string** (3NPS) system plays every 7-note scale with exactly three notes on each string. The patterns are very regular, cover a wide range and suit fast alternate picking and legato, so they are a favourite of rock and fusion shredders. There are seven 3NPS patterns, one starting on each scale degree.',
    ],
    guitar:
      'Each 3NPS shape stretches more than a CAGED shape, so start in the middle of the neck where frets are closer together.',
    practice: [
      'Play G major 3NPS starting at the 3rd fret of the low E (G A B, C D E, F♯ G A …) at 60 BPM.',
      'Play it in groups of three, alternate picking.',
    ],
  },
  'AI.1.13': {
    body: [
      '**Horizontal** playing means moving **along** a single string instead of across the neck. It shows scale patterns as a linear sequence of steps, makes slides and position shifts natural, and gives a singing, vocal quality to melodies.',
    ],
    guitar:
      'Play a major scale on one string from root to octave. Then improvise a melody on just the B string.',
    practice: ['Play A minor pentatonic on the G string only, from the 2nd fret to the 14th, sliding between notes.'],
  },
  'AI.1.14': {
    body: [
      '**Diagonal** scale patterns move across the strings while climbing the neck, combining vertical boxes with horizontal movement. They let you cover two or three octaves in one fluid run, and connect positions without stopping.',
    ],
    guitar:
      'Play A minor pentatonic starting at the 5th fret of the low E, but shift up one position every two strings, ending at the 17th fret on the high E.',
  },
  'AI.1.15': {
    body: [
      'A **string set** is a group of three adjacent strings: **E-A-D**, **A-D-G**, **D-G-B** and **G-B-E**. Playing major and minor **triads** on each string set gives you small, clear chord voicings everywhere on the neck. They are the secret weapon of funk, soul, pop and session guitar.',
    ],
    guitar:
      'Start with triads on the top three strings (G-B-E), then the D-G-B set.',
    practice: [
      'Play C major triads on the G-B-E strings in three positions (frets 5-5-3, 9-8-8, 12-13-12).',
      'Do the same for A minor: 2-1-0, 5-5-5 and 9-10-8.',
    ],
  },
  'AI.1.16': {
    body: [
      'Each triad has **three inversions** on each string set (root position, 1st and 2nd inversion), each a different shape. Moving through them up the neck plays the same chord in three places. This is one of the best ways to understand the fretboard deeply, and gives you smooth voice leading between chords.',
    ],
    guitar:
      'Move C–F–G using the closest inversions on the top three strings: you will barely need to move your hand.',
    practice: [
      'Play C major inversions on all four string sets.',
      'Play C–F–G–C on the top three strings staying around the 5th–8th frets, choosing the inversion closest to the previous chord.',
    ],
  },
  'AI.1.17': {
    body: [
      'An **arpeggio** plays a chord\'s notes one at a time. Arpeggio shapes cover the chord tones across the neck: **major** (1 3 5), **minor** (1 ♭3 5), **dominant 7** (1 3 5 ♭7), **minor 7** (1 ♭3 5 ♭7), **major 7** (1 3 5 7) and others.',
      'Arpeggios help you hear and target chord tones in solos, which makes lines sound clearly connected to the harmony.',
    ],
    guitar:
      'Learn arpeggios from the root on the 6th and 5th strings first. Sweep-picking players play them very fast; jazz players use them to outline changes.',
    practice: [
      'Play an A minor arpeggio (A C E) from the 5th fret of the low E string, two octaves, up and down.',
      'Play a G7 arpeggio (G B D F) from the 3rd fret.',
    ],
  },
  'AI.1.18': {
    body: [
      '**Mapping chord tones** means knowing where the 1, 3, 5 (and 7) of each chord in a progression lie in your current position. Over Am–F–C–G, you would see which notes in your A minor pentatonic box are chord tones for each chord, and target them as the chords change.',
    ],
    guitar:
      'Over a slow progression, play only the 3rd of each chord as it changes, staying in one position.',
  },
  'AI.1.19': {
    body: [
      'Seeing a scale as **degrees** (1, 2, ♭3 …) rather than just dots lets you understand what each note does. You learn that the 3rd and 7th define the chord quality, the 1 and 5 are stable, and the 4 or ♭6 creates tension.',
    ],
    guitar:
      'Fretwise\'s scale explorer can show degree labels instead of note names: use it to learn where the 1, 3 and 5 sit in each shape.',
  },
  'AI.1.20': {
    body: [
      'Because every fret is a semitone and most strings are a 4th apart, chord and scale shapes are **movable**: slide a shape up two frets and it becomes the same chord or scale a whole step higher. The neck also repeats itself every **12 frets**. Symmetric shapes (diminished, whole-tone, augmented) repeat even more often.',
      'This symmetry is the guitar\'s great advantage: learn a shape once and use it in all 12 keys.',
    ],
    guitar:
      'Take any barre chord or scale box and play it in three different keys just by sliding it.',
    practice: ['Play the E-shape barre chord at frets 1, 3, 5, 7 and 8. Name the chord each time (F, G, A, B, C).'],
  },
  'AI.1.21': {
    body: [
      'Natural harmonics on each string fall at frets **12** (octave), **7 and 19** (octave + 5th), **5 and 24** (two octaves), around **4, 9 and 16** (two octaves + major 3rd) and around **3.2** (two octaves + 5th). Knowing the map lets you play bell-like melodies and chords with harmonics.',
    ],
    guitar:
      'At the 7th fret, harmonics give the notes a 5th above each open string: B E A D F♯ B.',
    practice: ['Play the 12th-, 7th- and 5th-fret harmonics on all six strings, naming each note.'],
  },
  'AI.1.22': {
    body: [
      'Games make fretboard learning stick. Ideas: call a random note and find it on every string; play a note and name it as fast as possible; find a note on one string, then its octave; trace a single note across the neck in time with a metronome. Short, frequent sessions work best.',
    ],
    guitar:
      'Turn it into a challenge: time yourself finding all six Cs (or Fs, or B♭s) and try to beat your time.',
    practice: [
      'Set a 1-minute timer: find as many A notes as you can across the neck.',
      'With a metronome at 40 BPM, play C on the low E string, then the A string, D, G, B and high E, one per click.',
    ],
  },
} satisfies ExplanationMap
