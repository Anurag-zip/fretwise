import type { DeepeningMap } from '../explanations'

// Section AI · Fretboard knowledge: deep lessons (merged on top of explanations/AI.ts).

const GAME = { label: 'Fretboard note game', to: '/ear?mode=fretboard' }
const SCALES = { label: 'Scale shapes', to: '/scales' }

export default {
  'AI.1.1': {
    more: [
      'Start with the natural notes (A B C D E F G) and remember the two places where there is no fret between them: E–F and B–C are only a semitone apart. Every other pair of natural notes has one fret between them, which holds a sharp or flat. With that rule and the open-string names you can work out any note, and with practice you will simply know them.',
    ],
    summary: 'Every fret is one semitone, so notes follow the chromatic scale up each string; fret 12 repeats the open string an octave higher.',
    keyPoints: ['1 fret = 1 semitone.', 'Fret 12 = octave.', 'No sharp between E–F and B–C.'],
    diagrams: [{ type: 'fretboard', notes: ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E'], frets: [0, 12], caption: 'Natural notes on the low E string.' }],
    related: ['AI.1.2', 'AI.1.3', 'B.1.1'],
    links: [GAME],
  },
  'AI.1.2': {
    more: [
      'A useful landmark trick is the dot inlays: on the low E string the 3rd, 5th, 7th, 9th and 12th frets are G, A, B, C♯ and E; on the A string they are C, D, E, F♯ and A. Learn those first, then fill in the frets between them by counting a semitone at a time.',
    ],
    summary: 'Learn the 6th and 5th strings first: they hold the roots of most movable chords and scales.',
    keyPoints: ['Roots live here.'],
    diagrams: [{ type: 'fretboard', notes: ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E', '5:0:A', '5:2:B', '5:3:C', '5:5:D', '5:7:E', '5:8:F', '5:10:G', '5:12:A'], frets: [0, 12], caption: 'Natural notes on the E and A strings.' }],
    related: ['AI.1.1', 'AI.1.4'],
    links: [GAME],
  },
  'AI.1.3': {
    more: [
      'Short daily drills work far better than long cramming sessions. Spend two or three minutes a day finding one note on every string, saying its name aloud as you play it. Use landmarks such as the dot inlays and the 12th-fret octave, and link new knowledge to chords you already know: the root of an F barre chord is F on the low E at fret 1, the root of a Bm barre is B on the A string at fret 2.',
      'Test yourself with the Fretwise fretboard drill in Ear Training, which shows a position and asks for the note name. Track your speed over a few weeks: when you can name any note in under two seconds, you have learned the fretboard.',
    ], summary: 'Memorising every note: learn one note at a time on all strings (all the Cs, then all the Gs), use octave shapes, and drill daily for a few minutes.', keyPoints: ['One note at a time.', 'Octaves link strings.'], morePractice: ['Each day pick a note and find it on all six strings in under 10 seconds.'], related: ['AI.1.4', 'AI.1.22'], links: [GAME] },
  'AI.1.4': {
    more: [
      'Octave shapes also make it easy to check a note you are unsure of: if you know one octave of it, the shape gives you the other. On the G and B strings the shape stretches one fret further because of the G–B major 3rd, so watch for that shift.',
    ],
    summary: 'Octave shapes connect the same note across strings: two strings up and two frets higher (three when crossing the B string), or three strings up and three frets lower.',
    keyPoints: ['+2 strings, +2 frets (+3 over B).'],
    diagrams: [{ type: 'fretboard', notes: ['6:3:G', '4:5:G', '2:8:G', '5:3:C', '3:5:C', '1:8:C'], frets: [2, 9], caption: 'Octaves of G and C.' }],
    related: ['E.1.11', 'AI.1.7'],
  },
  'AI.1.5': {
    more: [
      'These unisons are useful in several ways. They let you tune by ear, because each fretted note can be compared with the next open string. They let you choose where to play a melody, trading an easy position for a different tone, since the same note sounds warmer on a thicker string higher up the neck. And they help you find a note quickly when you already know a neighbouring string well.',
      'Enharmonic names (C♯ and D♭, for example) are the same pitch on the guitar, but the correct spelling depends on the key. In D major the note at the 4th fret of the A string is C♯; in A♭ major the same fret is D♭. Fretwise always spells notes for the key.',
    ], summary: 'The same pitch appears in up to five places on the neck (unisons), e.g. fret 5 on the low E = open A; and the same fret has two names (A♯/B♭).', keyPoints: ['Unisons across strings.'], diagrams: [{ type: 'fretboard', notes: ['6:15:G', '5:10:G', '4:5:G', '3:0:G'], frets: [0, 15], caption: 'The same G (G3) in four places.' }], related: ['B.1.4'] },
  'AI.1.6': {
    more: [
      'Once you know the shapes for 3rds, 5ths and octaves, you can build any triad from any root, and adding 7ths gives you seventh chords. Learn the shapes from a root on the low E and A strings first, then learn how they shift by one fret when they cross the G–B pair.',
    ], summary: 'Interval shapes: same fret next string = 4th; +2 frets = 5th; −1 fret = major 3rd; two strings up +2 = octave (adjust across G–B).', keyPoints: ['Fixed shapes.'], diagrams: [{ type: 'fretboard', notes: ['6:5:R', '5:4:3', '5:5:4', '5:7:5', '4:7:8'], frets: [3, 8], caption: 'Interval shapes from A on the low E.' }], related: ['E.2.2'], links: [{ label: 'Interval ear training', to: '/ear?mode=intervals' }] },
  'AI.1.7': {
    more: [
      'This irregularity exists because standard tuning is a compromise. If every string were a 4th apart, the high E would be an F, and the common open chords would be harder to play. The B string brings the top strings back into a tuning that suits open chords, at the cost of making shapes shift.',
      'In practice, every shape (octaves, intervals, scales, arpeggios) moves up one fret when it crosses from G onto B. Learn this as soon as possible, and practise one interval shape (for example a major 3rd) across every pair of strings until the shift becomes automatic.',
    ], summary: 'The G–B pair is a major 3rd apart (all others a 4th), so shapes crossing it move up one fret.', keyPoints: ['+1 fret across G–B.'], related: ['E.2.3'] },
  'AI.1.8': {
    more: [
      'Position playing reduces hand movement, makes fast passages easier and helps you see the notes in one area of the neck. Classical guitarists use Roman numerals for positions (V = 5th position), and many method books teach the first five positions one at a time.',
      'On guitar, choose a position (say 5th) and play the C major scale from the lowest to the highest note without moving your hand, using one finger per fret. Then improvise a melody in the same position before moving to another.',
    ], summary: 'Position playing keeps the hand in a four- or five-fret area (one finger per fret); "5th position" means the first finger at fret 5.', keyPoints: ['One finger per fret.'], related: ['B.3.5'] },
  'AI.1.9': {
    more: [
      'The system gives you five overlapping places to play the same chord, so you can choose a voicing in any region of the neck. For example, C can be played as an open C shape, an A shape at fret 3, a G shape at fret 5, an E shape at fret 8 and a D shape at fret 10, after which the cycle repeats at fret 12.',
    ],
    summary: 'CAGED: the open shapes C, A, G, E and D can be moved up the neck as barre shapes; in that order they link into one map of any chord across the fretboard.',
    keyPoints: ['Five movable shapes.', 'C–A–G–E–D order up the neck.'],
    diagrams: [{ type: 'chord', name: 'C (C shape)', frets: [null, 3, 2, 0, 1, 0], caption: 'C shape.' }, { type: 'chord', name: 'C (A shape)', frets: [null, 3, 5, 5, 5, 3], caption: 'A shape at fret 3.' }, { type: 'chord', name: 'C (E shape)', frets: [8, 10, 10, 9, 8, 8], caption: 'E shape at fret 8.' }],
    related: ['AI.1.10', 'AI.1.11'],
    links: [{ label: 'Chord shapes', to: '/chords' }],
  },
  'AI.1.10': {
    more: [
      'To practise connecting the shapes, choose a chord such as G and play it in all five CAGED shapes up the neck, one after another, and then back down. Say the name of each shape as you play it, and notice where the root falls in each one.',
      'Then apply this to a progression. Play G–C–D using only shapes within one area of the neck, choosing the nearest shape for each chord. This trains you to change chords smoothly without big jumps, which is how many rhythm players find voicings.',
    ], summary: 'Connect CAGED shapes: each shape shares notes with the next one up the neck; play one chord in all five shapes from low to high.', keyPoints: ['Shapes overlap.'], morePractice: ['Play G in all five CAGED shapes, from the open G shape to the E shape at fret 3, then up the neck.'], related: ['AI.1.9'] },
  'AI.1.11': {
    more: [
      'Each chord shape contains its arpeggio, and the matching major scale shape is the arpeggio with the passing notes filled in. Seeing it this way helps you understand why some notes sound strong and others need resolving.',
      'On guitar, play the E-shape G major chord at fret 3, then its arpeggio, then the G major scale shape around it. Repeat for each CAGED shape. The Scales page lets you show scale boxes and highlight chord tones together.',
    ], summary: 'Each CAGED chord shape has a matching scale and arpeggio shape around it: learn the scale as a frame around the chord.', keyPoints: ['Scale around the chord.'], diagrams: [{ type: 'scale', scale: 'ionian', root: 'C', box: 0, caption: 'A major-scale box around its chord shape.' }], related: ['AI.1.9', 'AI.1.17'], links: [SCALES] },
  'AI.1.12': {
    more: [
      'The 3NPS patterns are popular with shred and fusion players such as John Petrucci and Paul Gilbert, because the same picking pattern repeats on each string. Each mode of the major scale has its own pattern, so seven patterns cover the whole neck, and their wider reach often needs a stretch.',
      'On guitar, learn the 3NPS G major pattern from the 3rd fret and practise it slowly with alternate picking. Use the Scales page with the 3-notes-per-string option to see each pattern, and connect them by sliding into the next one.',
    ], summary: '3-notes-per-string patterns cover seven-note scales with exactly three notes on each string, ideal for speed and legato.', keyPoints: ['3 notes each string.', 'Seven patterns.'], diagrams: [{ type: 'scale', scale: 'ionian', root: 'G', box: 0, nps3: true, caption: 'G major 3NPS.' }], related: ['AI.1.14'], links: [SCALES] },
  'AI.1.13': {
    more: [
      'Playing on one string makes the intervals visible as distances: a whole step is two frets and a half step one fret. This helps you understand scale construction and hear melodies the way singers think of them. Players such as Pat Metheny and Joe Satriani often use single-string runs for smooth, vocal phrasing.',
      'On guitar, play the major scale on the G string from the open string up to the 12th fret, saying each degree as you play it. Then improvise a melody on one string, using slides to move between notes.',
    ], summary: 'Horizontal (single-string) playing moves along one string, showing intervals as distances and freeing you from boxes.', keyPoints: ['Along one string.'], diagrams: [{ type: 'fretboard', notes: ['2:1:C', '2:3:D', '2:5:E', '2:6:F', '2:8:G', '2:10:A', '2:12:B', '2:13:C'], frets: [0, 13], caption: 'C major on the B string.' }], related: ['B.1.5'] },
  'AI.1.14': {
    more: [
      'Diagonal patterns are useful in solos because they let you sweep across a large range in one line, connecting low and high registers smoothly. They often combine two adjacent boxes, using slides or position shifts to move between them.',
      'On guitar, play an A minor pentatonic scale starting on the low E string at fret 5, and shift up one position every two strings so you finish near fret 17. Practise ascending and descending, and use this pattern in solos to build climaxes.',
    ], summary: 'Diagonal patterns cross the neck at an angle, combining position and horizontal playing for long, fluid runs.', keyPoints: ['Move across and along.'], related: ['AI.1.12'] },
  'AI.1.15': {
    more: [
      'Triads on string sets are useful in funk, pop and soul rhythm playing, where small, high voicings cut through without clashing with bass and keyboards. They also make chord tones easy to see for soloing.',
      'On guitar, learn the C major triad on the G-B-E strings in all three inversions, then move to the D-G-B set. Use them to play a I–IV–V progression in one area of the neck.',
    ], summary: 'Triads on string sets (e.g. G–B–e, D–G–B, A–D–G, E–A–D) give compact chord shapes all over the neck.', keyPoints: ['Three-string shapes.'], diagrams: [{ type: 'chord', name: 'C (top 3)', frets: [null, null, null, 5, 5, 3], caption: 'C triad on G B e.' }, { type: 'chord', name: 'C (D G B)', frets: [null, null, 10, 9, 8, null], caption: 'C triad on D G B.' }], related: ['AI.1.16'] },
  'AI.1.16': {
    more: [
      'Moving through the inversions up the neck lets you play the same chord in three registers on each string set, connecting them into a map of the whole neck. Voice-leading between chords using the nearest inversion makes progressions sound smooth.',
      'On guitar, play C–F–G using triads on the top three strings, choosing the inversion of each chord that is closest to the last. Then try the same on the middle string sets.',
    ], summary: 'Triad inversions across the neck: on one string set, root position, 1st and 2nd inversions follow each other up the neck.', keyPoints: ['Three inversions per set.'], diagrams: [{ type: 'fretboard', notes: ['3:0:G', '2:1:C', '1:0:E', '3:5:C', '2:5:E', '1:3:G', '3:9:E', '2:8:G', '1:8:C'], frets: [0, 10], caption: 'C triad inversions on G B e: 2nd inversion (open), root position (frets 3–5) and 1st inversion (frets 8–9).' }], related: ['I.1.10'] },
  'AI.1.17': {
    more: [
      'Practise arpeggios slowly, saying the chord degree of each note, then use them in improvisation by starting phrases on chord tones. The Fretwise Scales page can highlight arpeggio notes within a scale.',
    ], summary: 'Arpeggio shapes play chord tones one at a time: learn major, minor, dominant 7, maj7 and m7 shapes from E- and A-string roots.', keyPoints: ['1 3 5 (7) shapes.'], diagrams: [{ type: 'fretboard', notes: ['6:8:R', '5:7:3', '5:10:5', '4:10:R', '3:9:3', '2:8:5', '1:8:R'], frets: [6, 11], caption: 'C major arpeggio from the low E string.' }], related: ['AG.1.12'], links: [{ label: 'Arpeggio drills', to: '/practice' }] },
  'AI.1.18': {
    more: [
      'Mapping chord tones helps you see where the strong notes for each chord lie and plan lines that move smoothly between them. Over Am–F–C–G, for example, the note C is a chord tone of Am, F and C, so it works for three of the four chords.',
      'On guitar, choose a position and find the chord tones of each chord in a progression. Play only those tones in time with the changes, then add passing notes between them.',
    ], summary: 'Map chord tones over a progression: find the 3rd and 7th of each chord in one position so you can target them while soloing.', keyPoints: ['Targets in one position.'], related: ['S.1.11'], links: [{ label: 'Chords → scales', to: '/derive' }] },
  'AI.1.19': {
    more: [
      'Thinking in degrees lets you transfer melodies, licks and solos to any key, because the relationships stay the same. It also explains why a note sounds tense or resolved.',
      'On guitar, play a scale shape and say the degree of each note aloud. Then improvise and aim for specific degrees, such as the 3rd on a chord change or the 7th for a bluesy sound.',
    ], summary: 'Visualise scale degrees, not just dots: know where the root, 3rd and 5th are in every shape.', keyPoints: ['Think in degrees.'], related: ['AI.1.11'], links: [SCALES] },
  'AI.1.20': {
    more: [
      'Open strings are the exception: shapes that use open strings cannot be moved without changing their sound, which is why barre chords and closed scale shapes are the movable versions of open shapes.',
    ], summary: 'Because guitar tuning is regular, every shape is movable: move a chord, scale or lick up or down and it works in a new key.', keyPoints: ['Shapes = transposition.'], related: ['H.2.2'] },
  'AI.1.21': {
    more: [
      'Natural harmonics are played by lightly touching the string directly above the fret wire and picking, then lifting the finger. They are useful for tuning, for chime-like sounds in songs, and for artificial harmonics and pinch harmonics in rock.',
      'On guitar, play the natural harmonics at frets 12, 7 and 5 on each string and listen to the different pitches. Then use them in a short melody, mixing harmonics and normal notes.',
    ], summary: 'Natural harmonics sound at frets 12 (octave), 7 and 19 (octave + 5th), 5 and 24 (two octaves), 4, 9 and 16 (two octaves + 3rd).', keyPoints: ['12, 7, 5, 4 frets.'], diagrams: [{ type: 'table', head: ['Fret', 'Harmonic', 'On the low E'], rows: [['12', '2nd (octave)', 'E3'], ['7 / 19', '3rd (octave + 5th)', 'B3'], ['5 / 24', '4th (2 octaves)', 'E4'], ['4 / 9 / 16', '5th (2 octaves + M3)', 'G♯4']], caption: 'Natural harmonics.' }], related: ['A.2.1'] },
  'AI.1.22': {
    more: [
      'Short, regular drills are better than long sessions, and games keep learning fun. Fretwise includes a fretboard game in Ear Training that tests note names, and you can use a metronome to set a time limit for each answer.',
      'On guitar, try a daily five-minute drill: name and play one note on all six strings in time with the metronome at a slow tempo, and increase the tempo as you get faster.',
    ], summary: 'Fretboard drills: name random notes, find all of one note, say notes as you play scales; the app’s fretboard game times you.', keyPoints: ['Short daily drills.'], related: ['AI.1.3'], links: [GAME] },
} satisfies DeepeningMap
