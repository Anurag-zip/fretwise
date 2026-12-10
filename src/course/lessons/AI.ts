import type { DeepeningMap } from '../explanations'

// Section AI · Fretboard knowledge: deep lessons (merged on top of explanations/AI.ts).

const GAME = { label: 'Fretboard note game', to: '/ear?mode=fretboard' }
const SCALES = { label: 'Scale shapes', to: '/scales' }

export default {
  'AI.1.1': {
    summary: 'Every fret is one semitone, so notes follow the chromatic scale up each string; fret 12 repeats the open string an octave higher.',
    keyPoints: ['1 fret = 1 semitone.', 'Fret 12 = octave.', 'No sharp between E–F and B–C.'],
    diagrams: [{ type: 'fretboard', notes: ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E'], frets: [0, 12], caption: 'Natural notes on the low E string.' }],
    related: ['AI.1.2', 'AI.1.3', 'B.1.1'],
    links: [GAME],
  },
  'AI.1.2': {
    summary: 'Learn the 6th and 5th strings first: they hold the roots of most movable chords and scales.',
    keyPoints: ['Roots live here.'],
    diagrams: [{ type: 'fretboard', notes: ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E', '5:0:A', '5:2:B', '5:3:C', '5:5:D', '5:7:E', '5:8:F', '5:10:G', '5:12:A'], frets: [0, 12], caption: 'Natural notes on the E and A strings.' }],
    related: ['AI.1.1', 'AI.1.4'],
    links: [GAME],
  },
  'AI.1.3': { summary: 'Memorising every note: learn one note at a time on all strings (all the Cs, then all the Gs), use octave shapes, and drill daily for a few minutes.', keyPoints: ['One note at a time.', 'Octaves link strings.'], morePractice: ['Each day pick a note and find it on all six strings in under 10 seconds.'], related: ['AI.1.4', 'AI.1.22'], links: [GAME] },
  'AI.1.4': {
    summary: 'Octave shapes connect the same note across strings: two strings up and two frets higher (three when crossing the B string), or three strings up and three frets lower.',
    keyPoints: ['+2 strings, +2 frets (+3 over B).'],
    diagrams: [{ type: 'fretboard', notes: ['6:3:G', '4:5:G', '2:8:G', '5:3:C', '3:5:C', '1:8:C'], frets: [2, 9], caption: 'Octaves of G and C.' }],
    related: ['E.1.11', 'AI.1.7'],
  },
  'AI.1.5': { summary: 'The same pitch appears in up to five places on the neck (unisons), e.g. fret 5 on the low E = open A; and the same fret has two names (A♯/B♭).', keyPoints: ['Unisons across strings.'], diagrams: [{ type: 'fretboard', notes: ['6:15:G', '5:10:G', '4:5:G', '3:0:G'], frets: [0, 15], caption: 'The same G (G3) in four places.' }], related: ['B.1.4'] },
  'AI.1.6': { summary: 'Interval shapes: same fret next string = 4th; +2 frets = 5th; −1 fret = major 3rd; two strings up +2 = octave (adjust across G–B).', keyPoints: ['Fixed shapes.'], diagrams: [{ type: 'fretboard', notes: ['6:5:R', '5:4:3', '5:5:4', '5:7:5', '4:7:8'], frets: [3, 8], caption: 'Interval shapes from A on the low E.' }], related: ['E.2.2'], links: [{ label: 'Interval ear training', to: '/ear?mode=intervals' }] },
  'AI.1.7': { summary: 'The G–B pair is a major 3rd apart (all others a 4th), so shapes crossing it move up one fret.', keyPoints: ['+1 fret across G–B.'], related: ['E.2.3'] },
  'AI.1.8': { summary: 'Position playing keeps the hand in a four- or five-fret area (one finger per fret); "5th position" means the first finger at fret 5.', keyPoints: ['One finger per fret.'], related: ['B.3.5'] },
  'AI.1.9': {
    summary: 'CAGED: the open shapes C, A, G, E and D can be moved up the neck as barre shapes; in that order they link into one map of any chord across the fretboard.',
    keyPoints: ['Five movable shapes.', 'C–A–G–E–D order up the neck.'],
    diagrams: [{ type: 'chord', name: 'C (C shape)', frets: [null, 3, 2, 0, 1, 0], caption: 'C shape.' }, { type: 'chord', name: 'C (A shape)', frets: [null, 3, 5, 5, 5, 3], caption: 'A shape at fret 3.' }, { type: 'chord', name: 'C (E shape)', frets: [8, 10, 10, 9, 8, 8], caption: 'E shape at fret 8.' }],
    related: ['AI.1.10', 'AI.1.11'],
    links: [{ label: 'Chord shapes', to: '/chords' }],
  },
  'AI.1.10': { summary: 'Connect CAGED shapes: each shape shares notes with the next one up the neck; play one chord in all five shapes from low to high.', keyPoints: ['Shapes overlap.'], morePractice: ['Play G in all five CAGED shapes, from the open G shape to the E shape at fret 3, then up the neck.'], related: ['AI.1.9'] },
  'AI.1.11': { summary: 'Each CAGED chord shape has a matching scale and arpeggio shape around it: learn the scale as a frame around the chord.', keyPoints: ['Scale around the chord.'], diagrams: [{ type: 'scale', scale: 'ionian', root: 'C', box: 0, caption: 'A major-scale box around its chord shape.' }], related: ['AI.1.9', 'AI.1.17'], links: [SCALES] },
  'AI.1.12': { summary: '3-notes-per-string patterns cover seven-note scales with exactly three notes on each string, ideal for speed and legato.', keyPoints: ['3 notes each string.', 'Seven patterns.'], diagrams: [{ type: 'scale', scale: 'ionian', root: 'G', box: 0, nps3: true, caption: 'G major 3NPS.' }], related: ['AI.1.14'], links: [SCALES] },
  'AI.1.13': { summary: 'Horizontal (single-string) playing moves along one string, showing intervals as distances and freeing you from boxes.', keyPoints: ['Along one string.'], diagrams: [{ type: 'fretboard', notes: ['2:1:C', '2:3:D', '2:5:E', '2:6:F', '2:8:G', '2:10:A', '2:12:B', '2:13:C'], frets: [0, 13], caption: 'C major on the B string.' }], related: ['B.1.5'] },
  'AI.1.14': { summary: 'Diagonal patterns cross the neck at an angle, combining position and horizontal playing for long, fluid runs.', keyPoints: ['Move across and along.'], related: ['AI.1.12'] },
  'AI.1.15': { summary: 'Triads on string sets (e.g. G–B–e, D–G–B, A–D–G, E–A–D) give compact chord shapes all over the neck.', keyPoints: ['Three-string shapes.'], diagrams: [{ type: 'chord', name: 'C (top 3)', frets: [null, null, null, 5, 5, 3], caption: 'C triad on G B e.' }, { type: 'chord', name: 'C (D G B)', frets: [null, null, 10, 9, 8, null], caption: 'C triad on D G B.' }], related: ['AI.1.16'] },
  'AI.1.16': { summary: 'Triad inversions across the neck: on one string set, root position, 1st and 2nd inversions follow each other up the neck.', keyPoints: ['Three inversions per set.'], diagrams: [{ type: 'fretboard', notes: ['3:0:G', '2:1:C', '1:0:E', '3:5:C', '2:5:E', '1:3:G', '3:9:E', '2:8:G', '1:8:C'], frets: [0, 10], caption: 'C triad inversions on G B e: 2nd inversion (open), root position (frets 3–5) and 1st inversion (frets 8–9).' }], related: ['I.1.10'] },
  'AI.1.17': { summary: 'Arpeggio shapes play chord tones one at a time: learn major, minor, dominant 7, maj7 and m7 shapes from E- and A-string roots.', keyPoints: ['1 3 5 (7) shapes.'], diagrams: [{ type: 'fretboard', notes: ['6:8:R', '5:7:3', '5:10:5', '4:10:R', '3:9:3', '2:8:5', '1:8:R'], frets: [6, 11], caption: 'C major arpeggio from the low E string.' }], related: ['AG.1.12'], links: [{ label: 'Arpeggio drills', to: '/practice' }] },
  'AI.1.18': { summary: 'Map chord tones over a progression: find the 3rd and 7th of each chord in one position so you can target them while soloing.', keyPoints: ['Targets in one position.'], related: ['S.1.11'], links: [{ label: 'Chords → scales', to: '/derive' }] },
  'AI.1.19': { summary: 'Visualise scale degrees, not just dots: know where the root, 3rd and 5th are in every shape.', keyPoints: ['Think in degrees.'], related: ['AI.1.11'], links: [SCALES] },
  'AI.1.20': { summary: 'Because guitar tuning is regular, every shape is movable: move a chord, scale or lick up or down and it works in a new key.', keyPoints: ['Shapes = transposition.'], related: ['H.2.2'] },
  'AI.1.21': { summary: 'Natural harmonics sound at frets 12 (octave), 7 and 19 (octave + 5th), 5 and 24 (two octaves), 4, 9 and 16 (two octaves + 3rd).', keyPoints: ['12, 7, 5, 4 frets.'], diagrams: [{ type: 'table', head: ['Fret', 'Harmonic', 'On the low E'], rows: [['12', '2nd (octave)', 'E3'], ['7 / 19', '3rd (octave + 5th)', 'B3'], ['5 / 24', '4th (2 octaves)', 'E4'], ['4 / 9 / 16', '5th (2 octaves + M3)', 'G♯4']], caption: 'Natural harmonics.' }], related: ['A.3.1'] },
  'AI.1.22': { summary: 'Fretboard drills: name random notes, find all of one note, say notes as you play scales; the app’s fretboard game times you.', keyPoints: ['Short daily drills.'], related: ['AI.1.3'], links: [GAME] },
} satisfies DeepeningMap
