// Stage 6 · Fretboard Mastery: CAGED, 3NPS, Modes & Arpeggios. Lesson content for GP-066 … GP-076.
// All tabs here are original exercises written for Fretwise.

import type { DiagramSpec, StepContent } from '../types'

const box = (name: string, frets: (number | null)[], fingers: number[], caption: string, extra: { barre?: number; baseFret?: number } = {}): DiagramSpec => ({
  type: 'chord',
  name,
  frets,
  fingers,
  caption,
  ...extra,
})

const CHORD_TONES = `
e|-----------5-|---------5-.-|-----------.-|-----------5~-|
B|---------5---|-------6-----|---------5---|---------5----|
G|-------5-----|-----7-------|-----4-7-----|-------5------|
D|-----7-------|---7---------|---6---------|-----7--------|
A|---7---------|-5-----------|-7-----------|---7----------|
E|-5-----------|-------------|-------------|-5------------|`

const SEQUENCE_3S = `
e|-------------------------|-------------------------|
B|-------------------------|-------------------------|
G|-------------------------|-----------------2---2-4-|
D|-----------------------2-|---2-4-2-4-5-4-5---5-----|
A|-----2---2-3-2-3-5-3-5---|-5-----------------------|
E|-3-5---5-----------------|-------------------------|`

// Open G (low to high D G D G B D): one finger across strings 5–2 makes a major chord.
const OPEN_G = `
D|---------|---------|
B|-0-0-5-5-|-7-5-0-0-|
G|-0-0-5-5-|-7-5-0-2-|
D|-0-0-5-5-|-7-5-0-0-|
G|-0-0-5-5-|-7-5-0-0-|
D|---------|---------|`

// DADGAD (low to high D A D G A D).
const DADGAD = `
D|---------0-------|---------0-------|---------0-------|
A|-------0---0-----|-------5---5-----|-------0---2-0---|
G|-----0-------2---|-----4-------4---|-----0---------0-|
D|---0-----------0-|---0-----------0-|---0-------------|
A|-----------------|-----------------|-0---------------|
D|-0---------------|-0---------------|-----------------|`

// Open D (low to high D A D F# A D) for slide.
const SLIDE = `
D |-/12~----12----|--------5~-|------7~---|-/12~---------|
A |------12-------|------5----|----7------|------12------|
F#|------------12-|---/5------|-/7--------|---------12---|
D |---------------|-0---------|---------0-|--------------|
A |---------------|-----------|-----------|--------------|
D |---------------|-----------|-----------|------------0-|`

const content: Record<string, StepContent> = {
  'GP-066': {
    intro:
      'CAGED is a map of the fretboard built from the five open chord shapes you already know: C, A, G, E and D. Any chord can be played with each of the five shapes at different places on the neck, and the shapes link together in that order (C-A-G-E-D) like puzzle pieces. Once you see them, the neck stops being 22 frets of mystery.',
    steps: [
      'Play an open C chord. That is the C shape.',
      'Find the next C going up: the A shape barred at fret 3 (root on string 5).',
      'Then the G shape around frets 5–8 (root on strings 6 and 1), usually played as a partial chord.',
      'Then the E shape barred at fret 8 (root on string 6).',
      'Then the D shape at frets 10–13 (root on string 4). After that, the C shape returns at fret 12.',
      'Find the root of each shape and notice how each shape shares notes with the next one.',
      'Repeat for G, D, A and E, and then for the minor versions (Cm, Am, Gm, Em, Dm shapes).',
    ],
    mistakes: [
      { mistake: 'Treating the shapes as full six-string chords you must play cleanly.', fix: 'The shapes are a map. Partial versions (3–4 strings) are fine and often more useful.' },
      { mistake: 'Losing the order.', fix: 'Say C-A-G-E-D as you go up the neck. After D comes C again.' },
      { mistake: 'Not knowing where the roots are.', fix: 'Mark the roots in every shape first; they connect the system.' },
    ],
    tips: [
      'The order changes with the key but always cycles C-A-G-E-D. For G, it starts with the E shape at fret 3.',
      'The G and D shapes are awkward as full barres: play just the top 3–4 strings.',
      'CAGED is the foundation for the scales and arpeggios in the next step.',
    ],
    diagrams: [
      box('C (C shape)', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'C shape: the open C chord.'),
      box('C (A shape)', [null, 3, 5, 5, 5, 3], [0, 1, 2, 3, 4, 1], 'A shape at fret 3.', { barre: 3, baseFret: 3 }),
      box('C (G shape)', [8, 7, 5, 5, 5, 8], [4, 3, 1, 1, 1, 4], 'G shape around fret 5: often played on the top four strings only.', { baseFret: 5 }),
      box('C (E shape)', [8, 10, 10, 9, 8, 8], [1, 3, 4, 2, 1, 1], 'E shape at fret 8.', { barre: 8, baseFret: 8 }),
      box('C (D shape)', [null, null, 10, 12, 13, 12], [0, 0, 1, 2, 4, 3], 'D shape at fret 10.', { baseFret: 10 }),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'CAGED roots: find C, A, G, E and D shapes of one chord', chords: ['C', 'A', 'G', 'E', 'D'], beatsPerChord: 4, bpm: [60, 90] },
    ],
  },

  'GP-067': {
    intro:
      'Each CAGED chord shape has a major scale and an arpeggio built around it. The arpeggio is just the chord’s notes (1-3-5) played one at a time across the shape; the scale fills in the notes between. Learn them together and you will always know where the chord tones are while you improvise.',
    steps: [
      'Choose the E shape of C at fret 8. Play the chord, then its notes one at a time: that is the arpeggio (C E G).',
      'Fill in the gaps with the C major scale around the same shape.',
      'Play scale and arpeggio alternately: one octave of scale, then the arpeggio in the same area.',
      'Repeat for the A shape at fret 3.',
      'Then the C, G and D shapes. That gives five positions of C major across the neck.',
      'Move the whole system to G, D, A and E.',
      'Connect neighbouring positions by sliding between them.',
    ],
    mistakes: [
      { mistake: 'Learning scale shapes without the chord inside them.', fix: 'Always start by playing the chord shape, then its arpeggio, then the scale.' },
      { mistake: 'Trying to learn all five positions in one week.', fix: 'One position per week, plus review. Six weeks is the suggested time for a reason.' },
      { mistake: 'Ignoring the roots.', fix: 'Start and end every run on the root.' },
    ],
    tips: [
      'The pentatonic boxes from Stage 4 sit inside these same five positions.',
      'Say “1, 3, 5” as you play arpeggios to learn the degrees.',
      'Practise slowly with the metronome; position changes are where mistakes hide.',
    ],
    diagrams: [
      { type: 'fretboard', notes: ['6:8:C*', '5:7:E', '5:10:G', '4:10:C*', '3:9:E', '2:8:G', '1:8:C*'], frets: [7, 10], caption: 'C major arpeggio around the E shape (fret 8): root, 3rd and 5th.' },
      { type: 'fretboard', notes: ['6:3:G', '5:3:C*', '4:2:E', '4:5:G', '3:5:C*', '2:5:E', '1:3:G'], frets: [2, 5], caption: 'C major arpeggio around the A shape (fret 3).' },
      { type: 'scale', scale: 'ionian', root: 'C', box: 1, caption: 'C major scale in another position: find the chord tones inside it.' },
    ],
    exercises: [
      { kind: 'scale', label: 'C major in all positions', scale: 'ionian', root: 'C', level: 2, bpm: [60, 100] },
      { kind: 'scale', label: 'G major in all positions', scale: 'ionian', root: 'G', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-068': {
    intro:
      'Three-notes-per-string (3NPS) scales put exactly three notes on every string. The pattern is regular, so it suits fast alternate picking and legato, and it runs diagonally across the neck, covering more range than a box shape. There are seven shapes, one starting on each note of the scale.',
    steps: [
      'Start with G major, shape 1: G A B on the low E string (frets 3-5-7), then C D E on the A string, and so on.',
      'Use fingers 1-2-4 or 1-3-4 depending on the gaps (whole step + whole step, or half + whole).',
      'Play it up and down with strict alternate picking: down-up-down, up-down-up on each string.',
      'Learn the next shape starting on A, then on B. Each starts on the second note of the previous one.',
      'Horizontal runs: play up one string with a slide to shift position, connecting shapes.',
      'Build to a three-octave run at 100 BPM.',
    ],
    mistakes: [
      { mistake: 'Stretching with tense hands.', fix: 'Let the thumb move behind the neck, and pivot the hand slightly on the wider stretches.' },
      { mistake: 'Picking direction falling apart on string changes.', fix: 'Practise only the string crossings slowly (the last note of one string to the first of the next).' },
      { mistake: 'Learning 3NPS only and forgetting boxes.', fix: '3NPS and CAGED show the same notes in different shapes. Learn both and connect them.' },
    ],
    tips: [
      'Three notes per string makes sextuplets and triplets fall naturally under the fingers.',
      'In the practice engine, scale exercises above level 1 use 3NPS shapes for 7-note scales.',
      'Shape 1 of G major starts on G; shape 6 of G major is shape 1 of E minor.',
    ],
    diagrams: [
      { type: 'scale', scale: 'ionian', root: 'G', box: 0, nps3: true, caption: 'G major, three notes per string, shape 1.' },
      { type: 'scale', scale: 'ionian', root: 'G', box: 1, nps3: true, caption: 'G major, three notes per string, shape 2.' },
    ],
    exercises: [
      { kind: 'scale', label: 'G major, 3 notes per string', scale: 'ionian', root: 'G', level: 3, bpm: [70, 100] },
      { kind: 'picking', label: 'Alternate picking bursts', pattern: 'alternate', level: 3, bpm: [80, 120] },
    ],
  },

  'GP-069': {
    intro:
      'The seven modes are seven scales made from the major scale by starting on each of its notes. The best way to learn them is by sound: play each mode from the same root (E Ionian, E Dorian, E Phrygian…) over an E drone, and listen for the one “colour note” that makes it different.',
    steps: [
      'Let the open low E ring as a drone. Play E Ionian (E major) over it.',
      'E Dorian: minor with a natural 6th (C♯). Colour: hopeful, funky minor.',
      'E Phrygian: minor with a ♭2 (F). Colour: dark, Spanish.',
      'E Lydian: major with a ♯4 (A♯). Colour: dreamy, floating.',
      'E Mixolydian: major with a ♭7 (D). Colour: bluesy, rock major.',
      'E Aeolian: natural minor. E Locrian: minor with ♭2 and ♭5. Colour: unstable.',
      'For each mode, hold the colour note over the drone until you can hear it, then improvise a short phrase.',
    ],
    mistakes: [
      { mistake: 'Thinking “D Dorian is just C major”.', fix: 'Same notes, different home. Over a D drone or Dm7 vamp, it sounds Dorian; the context decides.' },
      { mistake: 'Practising modes without a drone or backing.', fix: 'Without a root underneath, every mode sounds like the major scale. Always use a drone or vamp.' },
      { mistake: 'Avoiding the colour note.', fix: 'The colour note is the point. Use it, and land on it.' },
    ],
    tips: [
      'Order from brightest to darkest: Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian.',
      'The songs in “Apply it” are textbook examples of Dorian, Mixolydian and Lydian.',
      'The Scales page shows every mode in every key with its formula and mood.',
    ],
    diagrams: [
      { type: 'scale', scale: 'dorian', root: 'E', box: 0, caption: 'E Dorian: minor with a natural 6th (C♯).' },
      { type: 'scale', scale: 'mixolydian', root: 'E', box: 0, caption: 'E Mixolydian: major with a ♭7 (D).' },
      { type: 'scale', scale: 'lydian', root: 'E', box: 0, caption: 'E Lydian: major with a ♯4 (A♯).' },
      { type: 'scale', scale: 'phrygian', root: 'E', box: 0, caption: 'E Phrygian: minor with a ♭2 (F).' },
    ],
    exercises: [
      { kind: 'scale', label: 'E Dorian', scale: 'dorian', root: 'E', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'E Mixolydian', scale: 'mixolydian', root: 'E', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'E Lydian', scale: 'lydian', root: 'E', level: 1, bpm: [60, 100] },
    ],
  },

  'GP-070': {
    intro:
      'Every chord type has scales that fit it. Over a maj7 chord, Ionian or Lydian; over m7, Dorian or Aeolian; over a dominant 7, Mixolydian; over m7♭5, Locrian. Knowing these relationships lets you choose the right notes for any chord instantly.',
    steps: [
      'Learn the basic pairs: maj7 → Ionian / Lydian, m7 → Dorian (or Aeolian), 7 → Mixolydian, m7♭5 → Locrian.',
      'In a key, each diatonic chord gets the mode built on its root: in C, Dm7 → D Dorian, G7 → G Mixolydian.',
      'Make a one-chord vamp (loop or backing track) of Am7 and solo with A Dorian.',
      'Switch the vamp to Cmaj7 (C Ionian or Lydian), then G7 (G Mixolydian).',
      'Play the chord, then the scale starting from its root, then improvise.',
      'Quiz yourself: name a chord, say the scale, play it.',
    ],
    mistakes: [
      { mistake: 'Changing scale shapes for every chord in a diatonic progression.', fix: 'In a diatonic progression all these modes share the parent scale. Think “target the chord tones”, not “new shape”.' },
      { mistake: 'Using Ionian over a dominant 7.', fix: 'The major 7th clashes with the chord’s ♭7. Use Mixolydian.' },
      { mistake: 'Learning the theory without vamping.', fix: 'Spend at least five minutes improvising over each chord type.' },
    ],
    tips: [
      'Chord tones (1 3 5 7) are always safe; the scale adds colour around them.',
      'For non-diatonic chords (secondary dominants), use the scale of that chord, not the key.',
      'The jam planner on Riffs & Solos suggests scales for each chord.',
    ],
    diagrams: [
      box('Am7', [null, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0], 'm7 → Dorian or Aeolian.'),
      box('Cmaj7', [null, 3, 2, 0, 0, 0], [0, 3, 2, 0, 0, 0], 'maj7 → Ionian or Lydian.'),
      box('G7', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1], '7 → Mixolydian.'),
    ],
    exercises: [
      { kind: 'scale', label: 'A Dorian over Am7', scale: 'dorian', root: 'A', level: 2, bpm: [60, 100] },
      { kind: 'scale', label: 'G Mixolydian over G7', scale: 'mixolydian', root: 'G', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-071': {
    intro:
      'Arpeggios play a chord’s notes one at a time. Soloing with chord tones (1, 3, 5, 7) makes your lines follow the harmony so clearly that a listener could hear the chords without a backing. Targeting the 3rd of each chord on beat 1 is the single most effective way to sound like you know the changes.',
    steps: [
      'Take the progression Am – Dm – E7 – Am.',
      'Play each chord’s arpeggio in 5th position, as in the tab: Am (A C E), Dm (D F A), E7 (E G♯ B D).',
      'Solo using only chord tones of the current chord. It will sound plain, but every note will fit.',
      'Now target the 3rd of each chord on beat 1: C over Am, F over Dm, G♯ over E7.',
      'Connect chord tones with scale notes between them, always landing on a chord tone on strong beats.',
      'Record a solo over the progression that clearly outlines the chord changes.',
    ],
    mistakes: [
      { mistake: 'Ignoring the chord changes and playing one scale throughout.', fix: 'Count the bars and switch your target notes exactly when the chord changes.' },
      { mistake: 'Running arpeggios mechanically up and down.', fix: 'Use them as note choices, not patterns. Skip around and add rhythm.' },
      { mistake: 'Missing the leading note.', fix: 'G♯ over E7 is the note that makes the change audible. Lean on it.' },
    ],
    tips: [
      'The 3rd and 7th of each chord define its quality. Aim for those.',
      'Moving by step from the 7th of one chord to the 3rd of the next is the classic voice-leading line.',
      'CAGED arpeggio shapes (GP-067) make chord tones easy to find in any position.',
    ],
    diagrams: [
      { type: 'tab', tab: CHORD_TONES, beatsPerBar: 3, caption: 'Arpeggios in 5th position (original): Am → Dm → E7 → Am.' },
      { type: 'fretboard', notes: ['5:7:E*', '4:6:G#', '3:4:B', '3:7:D', '2:5:E*'], frets: [4, 7], caption: 'E7 chord tones in 5th position. G♯, the 3rd, is the note to target.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Progression to outline: Am → Dm → E7 → Am', chords: ['Am', 'Dm', 'E7', 'Am'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'scale', label: 'A harmonic minor (fits all three chords)', scale: 'harmonic-minor', root: 'A', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-072': {
    intro:
      'Scale sequences turn a straight scale into melodic patterns: groups of 3 or 4 notes, or intervals like 3rds and 6ths. They train your fingers and your ear, break the habit of running up and down, and give you ready-made phrases for solos.',
    steps: [
      'In 3s: play notes 1-2-3, then 2-3-4, then 3-4-5, and so on (the tab shows G major).',
      'In 4s: 1-2-3-4, 2-3-4-5, 3-4-5-6…',
      'In 3rds: 1-3, 2-4, 3-5, 4-6…',
      'In 6ths: 1-6, 2-7, 3-8… (big string skips).',
      'Play each ascending, then descending (8-7-6, 7-6-5…).',
      'Do them in three positions of the scale at 100 BPM.',
      'Use a short piece of a sequence as a lick in a solo.',
    ],
    mistakes: [
      { mistake: 'Losing the pattern in the middle.', fix: 'Say the scale degrees out loud: “one-two-three, two-three-four”.' },
      { mistake: 'Playing sequences only in one key.', fix: 'They are shapes too: move them to every key you know.' },
      { mistake: 'Sounding like an exercise when soloing.', fix: 'Use only 4–6 notes of a sequence, and vary its rhythm.' },
    ],
    tips: [
      'The practice engine’s scale exercises at levels 3–5 generate these sequences in any key.',
      'Sequences in 3rds sound especially musical; they are all over classical and country music.',
      'Practise with accents on the first note of each group to keep your place.',
    ],
    diagrams: [
      { type: 'picking', tab: SEQUENCE_3S, picks: 'D U', perBeat: 3, caption: 'G major in groups of three (original): G A B, A B C, B C D…' },
    ],
    exercises: [
      { kind: 'scale', label: 'Sequences in G major', scale: 'ionian', root: 'G', level: 3, bpm: [70, 100] },
      { kind: 'scale', label: 'Sequences in A minor', scale: 'aeolian', root: 'A', level: 4, bpm: [70, 100] },
    ],
  },

  'GP-073': {
    intro:
      'Thinking in scale degrees (1, 2, ♭3, 4…) instead of note names lets you use the same knowledge in every key. The goal is to see, around any root, where the 3rds, 5ths and 7ths are, so you can find chord tones, colour notes and intervals instantly.',
    steps: [
      'Choose a root on string 5 (C at fret 3) and play the major scale around it, saying the degree of every note (1, 2, 3…).',
      'Over a C drone, find every 3rd (E) in that position. Then every 5th (G). Then every 7th (B).',
      'Find the 3rds above and below the root: one string up and one fret down, or on the same string four frets up.',
      'Repeat with a root on string 6 and on string 4.',
      'Do it in minor: find every ♭3 and ♭7.',
      'Daily: pick a random root and degree; find all its locations within two seconds each.',
    ],
    mistakes: [
      { mistake: 'Converting from note names every time.', fix: 'Think in shapes around the root: “the 3rd is here”, not “the 3rd of C is E, which is…”.' },
      { mistake: 'Only finding degrees above the root.', fix: 'Find them below too; most positions have notes on both sides of the root.' },
      { mistake: 'Forgetting the B-string shift.', fix: 'Degree shapes that cross the G–B pair move up one fret.' },
    ],
    tips: [
      'Degrees are how musicians talk: “bend the 2 up to the 3”, “land on the 5”.',
      'The fretboard diagram labels below are degrees, not note names.',
      'This skill makes modes, arpeggios and chord-scale theory click.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:3:5', '6:5:6', '5:2:7', '5:3:1*', '5:5:2', '4:2:3', '4:3:4', '4:5:5', '3:2:6', '3:4:7', '3:5:1*', '2:3:2', '2:5:3', '1:3:5'],
        frets: [2, 5],
        caption: 'C major around fret 3, labelled with scale degrees.',
      },
    ],
    exercises: [
      { kind: 'notes', label: 'Note names everywhere (the base for degrees)', strings: [0, 1, 2, 3, 4, 5], naturalOnly: false, bpm: [60, 60] },
      { kind: 'scale', label: 'Major scale: say the degree of each note', scale: 'ionian', root: 'C', level: 2, bpm: [60, 90] },
    ],
  },

  'GP-074': {
    intro:
      'Improvising over a modal vamp (one or two chords for a long time) and over changes (chords that move every bar) need different approaches. Over a vamp, you explore one mode and its colour notes. Over changes, you follow the chords with target notes. Motifs, short ideas you repeat and develop, hold both together.',
    steps: [
      'Modal vamp: loop Am7 – D (A Dorian). Improvise using A Dorian, featuring the F♯ colour note.',
      'Build a motif: a 3–5 note phrase. Repeat it, then vary only its rhythm.',
      'Then vary its notes: start on a different degree, or answer it with an inverted version.',
      'Changes: loop Dm7 – G7 – Cmaj7 – A7. Target a chord tone on beat 1 of each chord.',
      'Take your motif and adapt it to each chord as it changes.',
      'Record two minutes over the vamp and two minutes over the changes.',
    ],
    mistakes: [
      { mistake: 'Playing a new idea every bar.', fix: 'Repeat and develop. A good solo has a few ideas, not dozens.' },
      { mistake: 'Over changes, ignoring when chords move.', fix: 'Count the bars and prepare your target note before the chord arrives.' },
      { mistake: 'Over a vamp, avoiding the colour note.', fix: 'Land on it deliberately; that is the sound of the mode.' },
    ],
    tips: [
      'Varying only rhythm is a powerful exercise: same notes, totally different phrases.',
      'Listen to how singers repeat melodic ideas with small changes.',
      'Riffs & Solos backing tracks are good for both modal vamps and changes.',
    ],
    diagrams: [
      { type: 'scale', scale: 'dorian', root: 'A', box: 0, caption: 'A Dorian for the Am7 – D vamp. F♯ is the colour note.' },
      { type: 'rhythm', grid: 'x-x-x---x-x-x---', caption: 'A motif rhythm: play it with three notes, then change the notes but keep the rhythm.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Modal vamp: Am7 ↔ D', chords: ['Am7', 'D'], beatsPerChord: 4, bpm: [80, 110] },
      { kind: 'chord-changes', label: 'Changes: Dm → G7 → Cmaj7 → A7', chords: ['Dm', 'G7', 'Cmaj7', 'A7'], beatsPerChord: 4, bpm: [80, 110] },
    ],
  },

  'GP-075': {
    intro:
      'Open tunings retune the guitar so the open strings form a chord. In Open G (D G D G B D), strumming the open strings gives G major and one finger across the strings makes any major chord. DADGAD (D A D G A D) is an open sus4 sound loved in Celtic and folk music. Both make droning open strings and new chord shapes easy.',
    steps: [
      'Open G: from standard, lower the low E to D, the A to G and the high e to D.',
      'Strum the open strings (skip the low D or include it). One finger barred at fret 5 gives C; at fret 7 gives D.',
      'Play the Open G tab: chords from a single barre, with a hammer-on decoration.',
      'DADGAD: from standard, lower the low E to D, the B to A and the high e to D.',
      'Play the DADGAD tab, letting the open strings ring against fretted notes.',
      'Find new shapes: in open tunings, your standard shapes do not work. Explore by ear.',
    ],
    mistakes: [
      { mistake: 'Breaking strings by tuning up.', fix: 'Both tunings only lower strings. Never tune a string higher than standard without checking.' },
      { mistake: 'Trying to use standard chord shapes.', fix: 'Start from the open chord and the one-finger barre, then explore.' },
      { mistake: 'Strings going out of tune after retuning.', fix: 'Retune twice: the neck tension changes when several strings move.' },
    ],
    tips: [
      'The tabs here are labelled with the open strings of each tuning.',
      'Open G is the classic tuning for rock rhythm and slide; DADGAD for fingerstyle and Celtic.',
      'The Tuner page includes Open G, DADGAD and many more.',
    ],
    diagrams: [
      { type: 'tab', tab: OPEN_G, perBeat: 1, tuning: 'open-g', caption: 'Open G (original): one-finger barres at frets 5 and 7 make C and D.' },
      { type: 'tab', tab: DADGAD, tuning: 'dadgad', caption: 'DADGAD (original): fretted notes ringing against open strings.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Strum patterns on the open chord', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-076': {
    intro:
      'Slide guitar uses a glass or metal tube on a finger instead of pressing the strings, so notes glide smoothly and can be tuned between the frets. It is the voice of Delta blues, and open tunings make it easy: the slide laid straight across all strings at any fret plays a major chord.',
    steps: [
      'Tune to Open D (D A D F♯ A D) or Open E. Put the slide on your ring or little finger.',
      'Rest the slide lightly on the strings: do not press them down to the fretboard.',
      'Position the slide directly over the fret wire, not between frets, or it will be out of tune.',
      'Mute behind the slide with the fingers trailing behind it, and mute unused strings with the picking hand.',
      'Add vibrato by moving the slide slightly back and forth over the fret.',
      'Play the tab: slides into frets 12, 5 and 7 (the I, IV and V chords in Open D).',
    ],
    mistakes: [
      { mistake: 'Pressing the slide down onto the frets.', fix: 'The slide only touches the strings. Let its weight do the work.' },
      { mistake: 'Slide between the frets, sounding flat.', fix: 'Line the slide up with the fret wire and check with your ears.' },
      { mistake: 'Unwanted ringing behind the slide.', fix: 'Let one or two fretting fingers drag lightly on the strings behind the slide.' },
    ],
    tips: [
      'Glass slides sound warmer, brass and steel brighter.',
      'Raising the action slightly makes slide easier on a dedicated guitar.',
      'In Open D, fret 12 = D (I), 5 = G (IV), 7 = A (V).',
    ],
    diagrams: [
      { type: 'tab', tab: SLIDE, perBeat: 1, tuning: 'open-d', caption: 'Slide blues in Open D (original): slides into the I, IV and V positions.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Shuffle rhythms for slide blues', level: 3, bpm: [70, 100] },
    ],
  },
}

export default content
