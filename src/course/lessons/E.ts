import type { DeepeningMap } from '../explanations'
import type { TheoryDiagram } from '../theoryDiagrams'

// Section E · Intervals: deep lessons (merged on top of explanations/E.ts).

const EAR = { label: 'Interval ear training', to: '/ear?mode=intervals' }

const INTERVAL_TABLE: TheoryDiagram = {
  type: 'table',
  head: ['Semitones', 'Interval', 'From C', 'Guitar shape (same string)'],
  rows: [
    ['0', 'Unison (P1)', 'C', 'Same fret'],
    ['1', 'Minor 2nd (m2)', 'D♭', '1 fret'],
    ['2', 'Major 2nd (M2)', 'D', '2 frets'],
    ['3', 'Minor 3rd (m3)', 'E♭', '3 frets'],
    ['4', 'Major 3rd (M3)', 'E', '4 frets'],
    ['5', 'Perfect 4th (P4)', 'F', '5 frets'],
    ['6', 'Tritone (A4 / d5)', 'F♯ / G♭', '6 frets'],
    ['7', 'Perfect 5th (P5)', 'G', '7 frets'],
    ['8', 'Minor 6th (m6)', 'A♭', '8 frets'],
    ['9', 'Major 6th (M6)', 'A', '9 frets'],
    ['10', 'Minor 7th (m7)', 'B♭', '10 frets'],
    ['11', 'Major 7th (M7)', 'B', '11 frets'],
    ['12', 'Octave (P8)', 'C', '12 frets'],
  ],
  caption: 'All intervals within an octave.',
}

export default {
  'E.1.1': {
    summary: 'An interval is the distance between two notes. It has a number (how many letter names it spans) and a quality (the exact size), like "major third".',
    more: [
      'Intervals are the building blocks of melody (notes one after another) and harmony (notes together). Every chord is a stack of intervals, every scale a sequence of them. Learning to see and hear intervals is the single most useful theory skill for a guitarist, because the fretboard is a grid of interval shapes.',
    ],
    keyPoints: ['Distance between two notes.', 'Number + quality.', 'Basis of melody, chords and scales.'],
    diagrams: [INTERVAL_TABLE],
    related: ['E.1.2', 'E.1.3', 'E.2.2'],
    links: [EAR],
  },
  'E.1.2': {
    summary: 'The interval number counts letter names from the lower to the upper note, including both: C to E is C-D-E = a 3rd; C to G is a 5th.',
    more: [
      'Count letters, not frets: C to E♭ and C to E are both 3rds (both span C-D-E), but differ in quality. The numbers go unison (1), 2nd … 7th, octave (8). Accidentals never change the number.',
    ],
    keyPoints: ['Count letters inclusively.', 'Accidentals do not change the number.', '1 to 8 within an octave.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+D4', 'C4+E4', 'C4+F4', 'C4+G4', 'C4+A4', 'C4+B4', 'C4+C5'], labels: ['2nd', '3rd', '4th', '5th', '6th', '7th', '8ve'], caption: 'Interval numbers above C.' }],
    related: ['E.1.3', 'E.1.1'],
  },
  'E.1.3': {
    summary: 'Interval quality gives the exact size. Unisons, 4ths, 5ths and octaves are perfect; 2nds, 3rds, 6ths and 7ths are major or minor (minor = one semitone smaller).',
    more: [
      'In a major scale, every interval up from the tonic is major or perfect: C–D M2, C–E M3, C–F P4, C–G P5, C–A M6, C–B M7. Lower the top note a semitone and a major interval becomes minor. Lowering or raising a perfect interval makes it diminished or augmented (E.1.4).',
    ],
    keyPoints: ['Perfect: 1, 4, 5, 8.', 'Major/minor: 2, 3, 6, 7.', 'Major scale from the tonic = all major or perfect.'],
    diagrams: [INTERVAL_TABLE],
    related: ['E.1.4', 'E.1.9'],
    links: [EAR],
  },
  'E.1.4': {
    summary: 'Augmented intervals are a semitone larger than perfect or major; diminished intervals are a semitone smaller than perfect or minor.',
    more: [
      'C–G♯ is an augmented 5th (8 semitones, like a minor 6th but spelled as a 5th). C–G♭ is a diminished 5th (6 semitones). C–B𝄫 is a diminished 7th (9 semitones). They appear in augmented and diminished chords and in harmonic minor.',
    ],
    keyPoints: ['Aug = major/perfect + 1 semitone.', 'Dim = minor/perfect − 1 semitone.', 'Spelling decides the name.'],
    diagrams: [{ type: 'table', head: ['Interval', 'Semitones', 'Example from C', 'Sounds like'], rows: [['Aug 2nd', '3', 'D♯', 'Minor 3rd'], ['Aug 4th', '6', 'F♯', 'Tritone'], ['Dim 5th', '6', 'G♭', 'Tritone'], ['Aug 5th', '8', 'G♯', 'Minor 6th'], ['Dim 7th', '9', 'B𝄫', 'Major 6th']], caption: 'Augmented and diminished intervals.' }],
    related: ['E.1.5', 'E.1.12', 'E.1.10'],
  },
  'E.1.5': {
    summary: 'Doubly augmented and doubly diminished intervals go one more semitone beyond augmented or diminished. They are rare and mainly appear in chromatic harmony and theory exercises.',
    more: [
      'Example: C♭ to G♯ is a doubly augmented 5th (9 semitones); C♯ to G♭ a doubly diminished 5th (4 semitones). You will rarely need them, but they show that interval names follow spelling strictly.', 'These intervals appear when a melody or chord is altered twice in the same direction while keeping its letter names. In chromatic harmony, for instance, an augmented sixth chord with a raised root can create a doubly augmented fourth against the bass. Composers spell it that way to show which way each voice moves.', 'For guitarists the practical point is that the fret distance tells you the sound, but the spelling tells you the function. When you see a strange interval name in a score, count the semitones to hear it, then look at the letters to understand where the notes are heading.'],
    keyPoints: ['One semitone beyond aug/dim.', 'Rare; theory and chromatic music.'],
    related: ['E.1.4'],
  },
  'E.1.6': {
    summary: 'A melodic interval is two notes one after another; a harmonic interval is two notes sounding together.',
    more: [
      'Melodic intervals make tunes; harmonic intervals make double stops and chords. On guitar, play an interval melodically first (one note then the other), then harmonically (both together) to learn its sound both ways.', 'Harmonic intervals are judged as consonant or dissonant mainly by how they sound together: thirds and sixths blend sweetly, fifths and octaves sound open, seconds and sevenths rub. Melodic intervals are judged more by how easy they are to sing: steps are smooth, large leaps are dramatic.', 'Good melodies usually mix the two ideas: mostly steps, with occasional leaps that are then balanced by a step in the opposite direction. Good accompaniments use harmonic intervals to support the melody. Practise both: sing a melody in steps and leaps, then play it in thirds as double stops.'],
    keyPoints: ['Melodic = in sequence.', 'Harmonic = together.', 'Practise both.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'E4', '|', 'C4+E4'], labels: ['C', 'E', 'C+E'], caption: 'A major 3rd melodic (left) and harmonic (right).' }],
    related: ['E.1.1', 'E.2.1'],
    links: [EAR],
  },
  'E.1.7': {
    summary: 'Compound intervals are larger than an octave: a 9th is an octave plus a 2nd, an 11th an octave plus a 4th, a 13th an octave plus a 6th. Subtract 7 to find the simple interval.',
    more: [
      'Chord extensions use compound names: C9 contains D (the 9th), C11 the F, C13 the A. They name the same pitch class as 2, 4 and 6, but placed above the 7th in the chord.',
    ],
    keyPoints: ['Above an octave.', 'Simple = compound − 7.', '9, 11, 13 = chord extensions.'],
    diagrams: [{ type: 'table', head: ['Compound', 'Simple', 'From C'], rows: [['9th', '2nd', 'D'], ['10th', '3rd', 'E'], ['11th', '4th', 'F'], ['12th', '5th', 'G'], ['13th', '6th', 'A']], caption: 'Compound intervals.' }],
    related: ['E.1.2', 'E.1.11'],
    links: [{ label: 'Extended chords', to: '/chords' }],
  },
  'E.1.8': {
    summary: 'Inverting an interval moves the lower note up an octave. The numbers add up to 9 (3rd ↔ 6th) and the quality flips: major ↔ minor, augmented ↔ diminished, perfect stays perfect.',
    more: [
      'C–E (M3) inverts to E–C (m6); C–G (P5) to G–C (P4). Semitones add to 12. This explains why a power chord with the root on top (5th below) is a 4th, and why chord inversions keep their character.',
    ],
    keyPoints: ['Numbers add to 9.', 'Semitones add to 12.', 'M↔m, A↔d, P stays P.'],
    diagrams: [{ type: 'table', head: ['Interval', 'Inversion'], rows: [['M2', 'm7'], ['m3', 'M6'], ['M3', 'm6'], ['P4', 'P5'], ['A4', 'd5'], ['M7', 'm2']], caption: 'Interval inversions.' }],
    related: ['E.1.3', 'E.1.15'],
  },
  'E.1.9': {
    summary: 'Counting semitones is the fastest way to measure an interval on the guitar: one fret = one semitone. 3 = minor 3rd, 4 = major 3rd, 7 = perfect 5th, 12 = octave.',
    more: [
      'Memorise the 0–12 table. Combine semitone counting with letter counting to name the interval correctly (6 semitones can be A4 or d5).', 'On the guitar, semitone counting is especially easy because one fret equals one semitone. On a single string, the interval between two notes is simply the number of frets between them. Across strings you must add the interval between the strings (usually 5 semitones, or 4 between G and B).', 'Use the table to check your intervals quickly. For example, from A (5th fret of the low E) to E (7th fret of the A string): the string gap is 5 semitones plus 2 frets = 7 semitones, a perfect 5th. With a little practice you will see these shapes without counting.'],
    keyPoints: ['1 fret = 1 semitone.', 'Learn the 0–12 table.', 'Letters decide the spelling.'],
    diagrams: [INTERVAL_TABLE],
    related: ['E.1.3', 'E.2.2'],
  },
  'E.1.10': {
    summary: 'The tritone spans three whole tones (6 semitones), exactly half an octave. It is the most unstable interval and drives the dominant seventh chord.',
    more: [
      'In G7 (G–B–D–F), B–F is a tritone; it resolves inward to C–E. On guitar, a tritone is 6 frets on one string, or one fret up on the next string. It was called "diabolus in musica" in later theory and is a favourite of metal and blues.',
    ],
    keyPoints: ['6 semitones.', 'Splits the octave in half.', 'Heart of V7 → I.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['B3+F4', 'C4+E4'], labels: ['B–F (tritone)', 'C–E'], caption: 'The tritone of G7 resolves inward to the 3rd of C.' }, { type: 'fretboard', notes: ['5:3:C', '4:4:F#'], frets: [0, 6], caption: 'A tritone: C on the A string to F♯ on the D string, one fret higher.' }],
    related: ['E.1.12', 'E.1.13'],
    links: [EAR],
  },
  'E.1.11': {
    summary: 'A unison is two notes of the same pitch; an octave is the same letter 12 semitones higher, with double the frequency.',
    more: [
      'Guitarists use unisons for tuning (fret 5 against the next open string) and octaves everywhere: the octave shape two strings up, two frets higher (three when crossing the B string). Octave melodies are a jazz (Wes Montgomery) and rock staple.', 'Octaves are perfectly consonant because the higher note vibrates exactly twice as fast. Their wave patterns line up every cycle, so the ear hears them as the same note in a different register. This is why almost every musical culture treats notes an octave apart as equivalent.', 'On guitar, octaves are useful for melodies because they sound thick and clear even with distortion. Mute the string between the two fretted notes by lightly touching it with the underside of your first finger, and strum all three strings for an easy, powerful octave sound.'],
    keyPoints: ['Unison = same pitch.', 'Octave = 2:1 frequency.', 'Octave shape: 2 strings up, 2 frets up (3 over B).'],
    diagrams: [{ type: 'fretboard', notes: ['6:3:G', '4:5:G', '5:3:C', '3:5:C', '3:7:D', '1:10:D'], frets: [2, 11], caption: 'Octave shapes: two strings up and two frets higher, or three frets when the B string is crossed.' }],
    related: ['E.1.7', 'E.2.2'],
  },
  'E.1.12': {
    summary: 'Enharmonic intervals sound the same but are spelled differently, like an augmented 4th (C–F♯) and a diminished 5th (C–G♭).',
    more: [
      'The spelling tells you its function: A4 tends to resolve outward (to a 6th), d5 inward (to a 3rd). The same pairs: A2/m3, A5/m6, d7/M6.',
    ],
    keyPoints: ['Same sound, different name.', 'Spelling shows function.', 'A4 out, d5 in.'],
    related: ['E.1.4', 'E.1.10', 'B.1.4'],
  },
  'E.1.13': {
    summary: 'Consonant intervals sound stable (unison, 3rds, 5ths, 6ths, octaves); dissonant intervals sound tense and want to move (2nds, 7ths, tritone).',
    more: [
      'The 4th is a special case: consonant between upper voices, but treated as dissonant above the bass in common-practice harmony. Consonance and dissonance are also cultural and stylistic: jazz treats 9ths and 13ths as colour, not tension needing resolution.',
    ],
    keyPoints: ['Consonant: P1 P8 P5 3rds 6ths.', 'Dissonant: 2nds, 7ths, tritone.', 'The 4th depends on context.'],
    diagrams: [{ type: 'table', head: ['Category', 'Intervals'], rows: [['Perfect consonance', 'Unison, octave, 5th'], ['Imperfect consonance', 'Major/minor 3rds and 6ths'], ['Context-dependent', 'Perfect 4th'], ['Dissonance', '2nds, 7ths, tritone']], caption: 'Consonance and dissonance.' }],
    related: ['E.1.14', 'E.1.18', 'E.1.6'],
    links: [EAR],
  },
  'E.1.14': {
    summary: 'Perfect consonances (unison, 5th, octave) sound hollow and very stable; imperfect consonances (3rds and 6ths) sound sweet and full.',
    more: [
      'In counterpoint, parallel perfect consonances (parallel 5ths and octaves) are avoided because voices lose independence, while parallel 3rds and 6ths are fine. Power chords are perfect consonances, which is why they stay clear under distortion.',
    ],
    keyPoints: ['Perfect: P1, P5, P8.', 'Imperfect: 3rds, 6ths.', 'Power chords = perfect, clean under distortion.'],
    related: ['E.1.13', 'E.1.18'],
  },
  'E.1.15': {
    summary: 'Interval class (ic) treats an interval and its inversion as the same and ignores octaves, giving just six classes: ic1 (m2/M7) to ic6 (tritone).',
    more: [
      'It is used in set theory (Section Y) to compare chords independent of voicing. A major triad contains ic3, ic4 and ic5.', 'Interval classes simplify comparison. Because a major 3rd up is the same pitch classes as a minor 6th down, theory that is interested only in which notes are present, not their order or register, treats them as one class. This is why there are only six classes for twelve semitones.', 'For a guitarist, interval classes explain why different voicings of the same chord sound related. Whether you play C–E (a major 3rd) or E–C (a minor 6th), the same two pitch classes create the same basic colour. Interval classes are the building blocks of interval vectors.'],
    keyPoints: ['Six classes ic1–ic6.', 'Interval = its inversion.', 'Used in set theory.'],
    diagrams: [{ type: 'table', head: ['ic', 'Intervals'], rows: [['1', 'm2, M7'], ['2', 'M2, m7'], ['3', 'm3, M6'], ['4', 'M3, m6'], ['5', 'P4, P5'], ['6', 'Tritone']], caption: 'Interval classes.' }],
    related: ['E.1.16', 'E.1.8'],
  },
  'E.1.16': {
    summary: 'An interval vector counts how many of each interval class (ic1–ic6) a chord or scale contains, as six numbers. The major triad is <001110>.',
    more: [
      'It shows a set’s sound at a glance: the major scale <254361> is rich in ic5 (fourths/fifths), which makes it smooth; whole-tone scale <060603> has no ic1 or ic5, giving its floating quality.', 'To compute a vector, list every pair of notes in the set, find each pair’s interval class and count them. A three-note chord has three pairs; a seven-note scale has twenty-one. The totals in each of the six slots always add up to the number of pairs.', 'Vectors make the “character” of a sound visible. A set with many ic1 and ic6 (semitones and tritones) sounds tense; one with many ic5 sounds open and stable. Comparing the vectors of different chords helps composers choose sounds with similar or contrasting colours.'],
    keyPoints: ['Six counts for ic1–ic6.', 'Major triad <001110>.', 'Summarises a set’s colour.'],
    related: ['E.1.15'],
  },
  'E.1.17': {
    summary: 'Spelling intervals means naming the exact upper or lower note: a major 3rd above A♭ is C, a minor 6th below E is G♯.',
    more: [
      'Method: count letters first (3rd above A = C), then adjust accidentals to get the right number of semitones (A♭–C = 4 = major 3rd). Below: count letters downward, then adjust. Practise daily for five minutes until it is automatic.',
    ],
    keyPoints: ['Letters first, then semitones.', 'Same method above and below.', 'Drill until automatic.'],
    morePractice: ['Spell a M3, P5 and m7 above each of C, F, B♭, E♭, G, D, A and E.'],
    related: ['E.1.2', 'E.1.9', 'E.2.5'],
  },
  'E.1.18': {
    summary: 'Simple frequency ratios produce consonant intervals: octave 2:1, fifth 3:2, fourth 4:3, major third 5:4, minor third 6:5.',
    more: [
      'These ratios come from the harmonic series (A.3). Equal temperament adjusts them slightly so all keys work: the fifth is 2 cents narrow, the major third 14 cents wide.',
    ],
    keyPoints: ['2:1, 3:2, 4:3, 5:4, 6:5.', 'From the harmonic series.', 'Equal temperament adjusts them.'],
    diagrams: [{ type: 'harmonics', count: 6, fundamental: 'C2', caption: 'The harmonic series: the intervals between neighbours are 2:1, 3:2, 4:3, 5:4, 6:5.' }],
    related: ['E.2.6', 'E.1.13'],
  },
  'E.2.1': {
    summary: 'Linking each interval to a familiar tune helps you recognise it by ear: e.g. a perfect 4th opens "Here Comes the Bride", a perfect 5th "Twinkle Twinkle" (2nd note), an octave "Somewhere Over the Rainbow".',
    more: [
      'Use tunes you know well; the list is personal. After a while, recognise the interval’s own colour without the song. The app’s interval trainer lets you pick which intervals to practise.',
    ],
    keyPoints: ['One song per interval.', 'Ascending and descending separately.', 'Eventually hear the colour directly.'],
    diagrams: [{ type: 'table', head: ['Interval', 'Ascending reference'], rows: [['m2', '"Jaws" theme'], ['M2', '"Happy Birthday" (1st to 2nd note)'], ['m3', '"Greensleeves"'], ['M3', '"When the Saints Go Marching In"'], ['P4', '"Here Comes the Bride"'], ['Tritone', '"The Simpsons" theme'], ['P5', '"Twinkle Twinkle Little Star"'], ['M6', '"My Bonnie Lies Over the Ocean"'], ['m7', '"Somewhere" (West Side Story)'], ['P8', '"Somewhere Over the Rainbow"']], caption: 'Common reference songs (openings only).' }],
    related: ['E.2.4', 'E.1.6'],
    links: [EAR, { label: 'Guided ear path', to: '/ear?mode=path' }],
  },
  'E.2.2': {
    summary: 'On the guitar every interval has a fixed shape you can move anywhere (except when crossing the G–B pair). Learn the shapes for 3rds, 5ths, octaves and 7ths first.',
    more: [
      'On adjacent strings (not G–B): same fret = P4, one fret up = tritone, two frets up = P5, one back = M3, two back = m3. Two strings up: two frets up = octave. These shapes build chords and let you find notes quickly.',
    ],
    keyPoints: ['Shapes are movable.', 'Same fret next string = P4; +2 = P5.', 'Adjust across G–B.'],
    diagrams: [{ type: 'fretboard', notes: ['6:5:R', '5:4:3', '5:5:4', '5:7:5', '4:7:8', '4:5:m7'], frets: [3, 8], caption: 'Interval shapes from a root on the low E string at fret 5 (A): 3 = major 3rd, 4 = 4th, 5 = 5th, m7 = minor 7th, 8 = octave.' }],
    related: ['E.2.3', 'E.1.9'],
    links: [{ label: 'Fretboard game', to: '/ear?mode=fretboard' }],
  },
  'E.2.3': {
    summary: 'The B string is tuned a major 3rd above G (not a 4th like the others), so any interval shape that crosses from the G to the B string moves up one fret.',
    more: [
      'Octave shape from the D to the B string: three frets up instead of two. A 5th from G to B: three frets up. This is the main reason scale shapes "shift" at the B string.',
    ],
    keyPoints: ['G–B = major 3rd.', 'Shapes crossing G→B shift +1 fret.', 'Why scale boxes bend.'],
    diagrams: [{ type: 'fretboard', notes: ['4:5:G', '2:8:G', '5:5:D', '3:7:D'], frets: [3, 9], caption: 'Octaves: D string → B string needs 3 frets; A string → G string only 2.' }],
    related: ['E.2.2'],
  },
  'E.2.4': {
    summary: 'Singing intervals connects your ear to your instrument. Play a note, sing it, then sing the interval and check it on the guitar.',
    more: [
      'Start with the major scale from do: do–re, do–mi, do–sol. Then sing intervals above random notes. Singers and guitarists who sing intervals improvise more melodically.', 'Use reference songs as memory hooks for each interval, but always check them against an instrument, because memory can drift. Many players also use solfège or sargam syllables, which link each scale degree to a sound and make singing intervals within a key much easier.', 'Combine singing with guitar: play a root, sing the target interval, then play the note to check. Over time, you will find you can sing a phrase and then find it immediately on the fretboard, which is the foundation of playing by ear and improvising melodically.'],
    keyPoints: ['Play, sing, check.', 'Start with do–mi, do–sol.', 'Builds inner hearing.'],
    related: ['E.2.1', 'B.1.10'],
    links: [{ label: 'Check your pitch with the tuner', to: '/tuner' }],
  },
  'E.2.5': {
    summary: 'On the staff, 2nds go line→space, 3rds line→line, 5ths line→line skipping one; then add accidentals for the quality.',
    more: [
      'Odd intervals (3rd, 5th, 7th) have both notes on lines or both on spaces; even intervals (2nd, 4th, 6th, octave) mix a line and a space.', 'To write a specific interval, first count letters for the number, then adjust with accidentals for the quality. For a major 6th above E: count six letters (E F G A B C) to get C, then check: E to C is a minor 6th, so raise it to C♯ for a major 6th.', 'Practise by writing intervals above and below given notes and then checking them on the guitar. Seeing intervals on the staff and on the fretboard at the same time makes both reading and theory easier, and it prepares you for harmony exercises later in the course.'],
    keyPoints: ['Odd numbers: line–line or space–space.', 'Even numbers: line–space.', 'Accidentals set quality.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['E4+G4', 'E4+B4', 'E4+D5', '|', 'E4+F4', 'E4+A4', 'E4+C5'], labels: ['3rd', '5th', '7th', '2nd', '4th', '6th'], caption: 'Odd intervals line–line; even intervals line–space.' }],
    related: ['E.1.17', 'B.3.3'],
  },
  'E.2.6': {
    summary: 'Cents measure small pitch differences: 100 cents = one equal-tempered semitone. Just intervals (pure ratios) differ from equal-tempered ones by a few cents.',
    more: [
      'Equal-tempered 5th = 700 cents vs just 702; major 3rd 400 vs 386 (14 cents wide); minor 3rd 300 vs 316. This is why sustained thirds on a distorted guitar can sound rough: they are slightly out of tune with physics.',
    ],
    keyPoints: ['100 cents = 1 semitone.', 'ET 5th ≈ just (−2 c).', 'ET major 3rd +14 c sharp.'],
    diagrams: [{ type: 'table', head: ['Interval', 'Just ratio', 'Just (cents)', 'Equal (cents)', 'Difference'], rows: [['m3', '6:5', '316', '300', '−16'], ['M3', '5:4', '386', '400', '+14'], ['P4', '4:3', '498', '500', '+2'], ['P5', '3:2', '702', '700', '−2'], ['M6', '5:3', '884', '900', '+16']], caption: 'Just vs equal temperament.' }],
    related: ['E.1.18', 'B.1.9'],
    links: [{ label: 'Tuner (shows cents)', to: '/tuner' }],
  },
} satisfies DeepeningMap
