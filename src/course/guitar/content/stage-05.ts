// Stage 5 · Theory on the Guitar: Scales, Keys & Progressions. Lesson content for GP-046 … GP-065.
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

const TRIADS_IN_C = `
e|---------|-------------|
B|---------|-------------|
G|-0-2-4-5-|-7--9--10-12-|
D|-2-3-5-7-|-9--10-12-14-|
A|-3-5-7-8-|-10-12-14-15-|
E|---------|-------------|`

const HARMONIC_MINOR = `
e|-------------4-5~-|
B|-------5-6-5------|
G|---4-5------------|
D|-6----------------|
A|------------------|
E|------------------|`

const NON_CHORD_TONES = `
e|-----------------|-5-7-5-4-5------------|
B|-------5-6-5-----|-------------8b-r8-5~-|
G|-5-6-7-------7-5-|----------------------|
D|-----------------|----------------------|
A|-----------------|----------------------|
E|-----------------|----------------------|`

const content: Record<string, StepContent> = {
  'GP-046': {
    intro:
      'The major scale is the reference point for nearly all Western music theory: chords, keys and other scales are all described in relation to it. Its formula is a pattern of whole (W) and half (H) steps, W W H W W W H, and on the guitar that pattern becomes a shape you can move to any key.',
    steps: [
      'Learn the formula: W W H W W W H. From C: C D E F G A B C. No sharps or flats.',
      'Spell a scale from any note by following the formula. G major: G A B C D E F♯ G (the F needs a sharp to make the last step a half step).',
      'Learn the two-octave G major shape in the diagram, starting with the middle finger on the low E string, fret 3.',
      'Play it up and down slowly with alternate picking, saying the note names, then the degrees (1 2 3 4 5 6 7 8).',
      'Move the same shape so the root is on a different fret: A (fret 5), C (fret 8), D (fret 10), F (fret 1).',
      'Sing the scale as do-re-mi (or Sa Re Ga Ma Pa Dha Ni in Indian sargam) while you play it.',
      'Play a simple melody you know, such as “Happy Birthday”, by ear using the G major shape.',
    ],
    mistakes: [
      { mistake: 'Using the wrong accidentals when spelling.', fix: 'Every letter appears once. Fix each step with ♯ or ♭ to fit the formula; never skip or repeat a letter.' },
      { mistake: 'Losing the shape on the B string.', fix: 'The shape shifts up one fret when it crosses from the G to the B string. Learn that spot carefully.' },
      { mistake: 'Practising only ascending.', fix: 'Always play up and back down; most melodies descend as much as they rise.' },
    ],
    tips: [
      'The half steps fall between degrees 3–4 and 7–8. Those two spots give the scale its sound.',
      'The Scales page shows the major scale (Ionian) in every key and position.',
      'Singing what you play is the fastest way to link your ear with the fretboard.',
    ],
    diagrams: [
      { type: 'scale', scale: 'ionian', root: 'G', box: 0, caption: 'G major scale: a movable shape. The root is highlighted.' },
      { type: 'fretboard', notes: ['3:0:G*', '3:2:A', '3:4:B', '3:5:C', '3:7:D', '3:9:E', '3:11:F#', '3:12:G*'], caption: 'G major on one string: whole, whole, half, whole, whole, whole, half.' },
    ],
    exercises: [
      { kind: 'scale', label: 'G major scale', scale: 'ionian', root: 'G', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'C major scale', scale: 'ionian', root: 'C', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-047': {
    intro:
      'A key is a family of notes and chords centred on one note. Each major key has a key signature (its sharps or flats), and the circle of fifths arranges all twelve keys in order: each step clockwise adds one sharp, each step anticlockwise adds one flat. On the guitar, a fifth is one string up and two frets higher, so the circle is easy to walk.',
    steps: [
      'Learn the order of sharps: F C G D A E B. G has 1 (F♯), D has 2 (F♯ C♯), A has 3, E has 4, B has 5.',
      'Learn the order of flats: B E A D G C F. F has 1 (B♭), B♭ has 2, E♭ has 3, A♭ has 4.',
      'Walk the circle on the fretboard: C (string 5, fret 3) → G (string 6, fret 3) → D (string 5, fret 5) → A → E → B → F♯… each next key is a 5th higher.',
      'For each key, play the root, the major scale and the I, IV and V chords.',
      'The I, IV and V of a key are neighbours on the circle: in G, they are G, C (one step left) and D (one step right).',
      'Quiz yourself: name a key, say its signature and its I–IV–V.',
    ],
    mistakes: [
      { mistake: 'Memorising each key separately.', fix: 'Learn the two orders (sharps and flats) and the circle. Every key follows from them.' },
      { mistake: 'Confusing the key signature with the chords.', fix: 'The signature tells you the notes; the chords are built from those notes (next step).' },
      { mistake: 'Forgetting the enharmonic keys.', fix: 'F♯ and G♭ are the same key at the bottom of the circle, spelled two ways.' },
    ],
    tips: [
      'The last sharp in a key signature is one half step below the key name (F♯ → G major).',
      'The second-to-last flat names the key (B♭ E♭ → B♭ major).',
      'Fretwise’s roadmap includes a dedicated circle-of-fifths page.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['5:3:C*', '6:3:G', '5:5:D', '6:5:A', '5:7:E', '6:7:B', '5:9:F#'],
        frets: [3, 9],
        caption: 'Walking the circle of fifths: C → G → D → A → E → B → F♯, zig-zagging between strings 5 and 6.',
      },
    ],
    exercises: [
      { kind: 'scale', label: 'Major scale in a random key', scale: 'ionian', root: 'D', level: 1, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'I–IV–V in G: G → C → D', chords: ['G', 'C', 'D'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-048': {
    intro:
      'Stack every other note of the major scale (1-3-5, 2-4-6, 3-5-7…) and you get the seven diatonic chords of the key. The pattern of qualities is always the same: major, minor, minor, major, major, minor, diminished. Those seven chords are the raw material of most songs.',
    steps: [
      'In C major, build triads from each scale note: C (C E G), Dm (D F A), Em (E G B), F (F A C), G (G B D), Am (A C E), B° (B D F).',
      'Learn the Roman numerals: I ii iii IV V vi vii°. Uppercase = major, lowercase = minor, ° = diminished.',
      'Play the triads on strings 5-4-3 as in the tab, moving up the neck. Say each numeral as you play.',
      'Play them on strings 4-3-2 as well.',
      'Repeat in G and D major. The qualities stay the same; only the notes change.',
      'Play I–IV–V–I and I–vi–ii–V in each key using these shapes.',
    ],
    mistakes: [
      { mistake: 'Thinking the chord qualities change from key to key.', fix: 'They never do in major keys: I, IV and V are major; ii, iii and vi minor; vii° diminished.' },
      { mistake: 'Skipping the diminished chord.', fix: 'vii° is rare as a chord on its own but important: it works like a V7 without the root.' },
      { mistake: 'Learning the shapes without the sound.', fix: 'Play each chord and listen to how it relates to the I chord.' },
    ],
    tips: [
      'The three major chords (I, IV, V) alone are enough for thousands of songs.',
      'The relative minor (vi) gives the same key a sad colour.',
      'Diatonic chords are also on the Chords page, by key.',
    ],
    diagrams: [
      { type: 'tab', tab: TRIADS_IN_C, perBeat: 1, caption: 'The diatonic triads of C major on strings 5-4-3: C Dm Em F G Am B° C.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'I–vi–ii–V in C: C → Am → Dm → G', chords: ['C', 'Am', 'Dm', 'G'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'I–IV–V–vi in G: G → C → D → Em', chords: ['G', 'C', 'D', 'Em'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-049': {
    intro:
      'Writing chords as numbers instead of letters (I–V–vi–IV, or 1–5–6–4 in the Nashville Number System) describes the shape of a progression regardless of key. Session musicians use it to change key instantly: if a singer wants it lower, the numbers stay the same and only the letters change.',
    steps: [
      'Take a song you know in G: G – D – Em – C. In G, that is I – V – vi – IV (Nashville: 1 – 5 – 6m – 4).',
      'Write ten favourite songs as numbers in your notes.',
      'Play each one in three keys: work out the chords from the numbers (in C: C – G – Am – F; in D: D – A – Bm – G).',
      'Use the circle of fifths and the diatonic qualities to convert quickly.',
      'In Nashville charts, a minus or “m” marks a minor chord (6m or 6-), and each number usually means one bar.',
      'Practise transposing on the spot: someone names a key, you play the song in it.',
    ],
    mistakes: [
      { mistake: 'Counting the chord numbers from A instead of from the key.', fix: 'Number 1 is always the key’s root. Count up the scale of that key.' },
      { mistake: 'Forgetting which numbers are minor.', fix: '2, 3 and 6 are minor in a major key.' },
      { mistake: 'Transposing by moving each chord separately.', fix: 'Transpose the key, then rebuild the chords from the numbers.' },
    ],
    tips: [
      'A capo is a quick way to transpose too (Stage 2), but numbers work on any instrument.',
      'Many songs share number patterns. You will start hearing “that’s a 1–5–6–4” everywhere.',
      'Learn the I, IV and V roots as shapes on strings 6 and 5: the shape is the same in every key.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:3:I', '5:3:IV', '5:5:V', '5:7:vi'],
        frets: [3, 7],
        caption: 'Roots of I, IV, V and vi in G. Move the same pattern to any fret to change key.',
      },
    ],
    exercises: [
      { kind: 'chord-changes', label: '1–5–6–4 in C: C → G → Am → F', chords: ['C', 'G', 'Am', 'F'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'chord-changes', label: '1–5–6–4 in D: D → A → Bm → G', chords: ['D', 'A', 'Bm', 'G'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-050': {
    intro:
      'Chords have jobs. The tonic (I, vi) feels like home, predominant chords (IV, ii) lead away, and the dominant (V, V7) creates tension that wants to resolve home. A cadence is the chord move at the end of a phrase, and like punctuation it can be a full stop, a comma or a surprise.',
    steps: [
      'Play C, then F, then G7, then C. Hear: home → away → tension → home.',
      'Authentic cadence (V–I): G7 → C. The strongest “full stop”.',
      'Plagal cadence (IV–I): F → C. The softer “amen” ending.',
      'Half cadence (ending on V): C → G. Sounds like a comma, unfinished.',
      'Deceptive cadence (V–vi): G7 → Am. You expect home and get a surprise.',
      'Close your eyes while a friend (or a looper) plays cadences; name each one.',
    ],
    mistakes: [
      { mistake: 'Hearing V–I and V–vi as the same.', fix: 'Focus on the bass: in V–vi it moves up a step instead of a 5th, and the mood turns minor.' },
      { mistake: 'Ignoring the 7th in V7.', fix: 'The 7th (F in G7) pulls down to E: that is where much of the tension comes from.' },
      { mistake: 'Treating theory as only labels.', fix: 'Play and listen every time; the goal is to hear function, not just name it.' },
    ],
    tips: [
      'Songs often end verses with a half cadence and choruses with an authentic cadence.',
      'Hum the melody of a song you know and notice where it feels finished.',
      'The deceptive cadence is a songwriter’s favourite trick for extending a section.',
    ],
    diagrams: [
      box('G7', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1], 'V7 in C: the dominant, full of tension.'),
      box('C', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'I: home. G7 → C is the authentic cadence.'),
      box('Am', [null, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0], 'vi: G7 → Am is the deceptive cadence.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Authentic cadence: F → G7 → C', chords: ['F', 'G7', 'C'], beatsPerChord: 4, bpm: [60, 90] },
      { kind: 'chord-changes', label: 'Deceptive cadence: Dm → G7 → Am', chords: ['Dm', 'G7', 'Am'], beatsPerChord: 4, bpm: [60, 90] },
    ],
  },

  'GP-051': {
    intro:
      'A handful of progressions power a huge share of popular music. Once you can play them in any key without thinking, you can accompany most songs after one listen, and you will recognise them everywhere: in pop, soul, jazz and flamenco.',
    steps: [
      'I–V–vi–IV (the “pop progression”). In C: C – G – Am – F.',
      'I–vi–IV–V (the “50s progression”). In C: C – Am – F – G.',
      'ii–V–I (the jazz cadence). In C: Dm – G – C; with 7ths: Dm7 – G7 – Cmaj7.',
      '12-bar blues (Stage 4): I–I–I–I–IV–IV–I–I–V–IV–I–V.',
      'Andalusian (minor, descending): Am – G – F – E. The flamenco sound.',
      'Play each one in C, G, D, A and E, using open and barre shapes.',
      'Listen to the “Apply it” songs and identify which progression each uses.',
    ],
    mistakes: [
      { mistake: 'Learning progressions only as letters in one key.', fix: 'Think in numbers so you can move them to any key.' },
      { mistake: 'Big jumps between chords.', fix: 'Use barre and A-shape chords to keep progressions in one area of the neck.' },
      { mistake: 'Playing the Andalusian progression with E minor at the end.', fix: 'It needs E major: the G♯ leading note is the whole point.' },
    ],
    tips: [
      'The Riffs & Solos jam planner builds backing tracks for these progressions in any key.',
      'Many songs just loop one progression and change rhythm, melody and dynamics.',
      'Write the numbers above each song chart you learn.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'Use one steady pattern while you learn the progressions; change chords each bar.' },
      box('E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], 'The Andalusian progression ends on E major, the V of A minor.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'I–V–vi–IV in C', chords: ['C', 'G', 'Am', 'F'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: 'ii–V–I in C (with 7ths)', chords: ['Dm', 'G7', 'Cmaj7'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: 'Andalusian: Am → G → F → E', chords: ['Am', 'G', 'F', 'E'], beatsPerChord: 4, bpm: [70, 110] },
    ],
  },

  'GP-052': {
    intro:
      'Every major key has a relative minor that uses exactly the same notes, starting on the 6th degree. C major and A minor share all seven notes; what changes is which note feels like home. The natural minor scale (1 2 ♭3 4 5 ♭6 ♭7) gives the darker, more serious sound of minor keys.',
    steps: [
      'Play C major from C to C, then A natural minor from A to A, on the same notes. Hear how the home note changes the mood.',
      'Find the relative minor: count down three frets (a minor 3rd) from the major root. C → A, G → E, D → B.',
      'Learn the A natural minor shape in the diagram and compare it with A minor pentatonic: the scale adds the 2nd (B) and ♭6 (F).',
      'Play over an A drone (open A string ringing) and then a C drone. The same notes sound different over each.',
      'In minor keys, the diatonic chords are i ii° ♭III iv v ♭VI ♭VII (Am Bdim C Dm Em F G).',
      'Play Am – G – F – G and Am – Dm – Em – Am and feel the minor home.',
    ],
    mistakes: [
      { mistake: 'Thinking relative keys are “the same key”.', fix: 'Same notes, different home. The chords and melody decide which one you are in.' },
      { mistake: 'Counting the relative minor the wrong way.', fix: 'Minor is three half steps below the major root (or the 6th note of the major scale).' },
      { mistake: 'Confusing relative and parallel minor.', fix: 'Parallel minor shares the root (C major / C minor), not the notes.' },
    ],
    tips: [
      'Natural minor is also called Aeolian, the 6th mode (Stage 6).',
      'The key signature of A minor is the same as C major: no sharps or flats.',
      'Minor pentatonic is natural minor with the 2nd and ♭6 removed.',
    ],
    diagrams: [
      { type: 'scale', scale: 'aeolian', root: 'A', box: 0, caption: 'A natural minor: the same notes as C major, starting on A.' },
      { type: 'scale', scale: 'ionian', root: 'C', box: 0, caption: 'C major: compare the shapes and the roots.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A natural minor', scale: 'aeolian', root: 'A', level: 1, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'Minor key: Am → Dm → Em → Am', chords: ['Am', 'Dm', 'Em', 'Am'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-053': {
    intro:
      'Natural minor has a weak V chord (minor v). Raising the 7th degree gives harmonic minor, which turns v into a major V7 (E7 in A minor) with a powerful pull to the tonic. Melodic minor also raises the 6th to smooth out the large gap that creates. Both give minor keys their classical, dramatic edge.',
    steps: [
      'A harmonic minor: A B C D E F G♯. Raise the G of natural minor to G♯.',
      'Play E7 → Am and listen: the G♯ (in E7) leads up to A, the strongest pull in minor keys.',
      'Learn the harmonic minor shape and play the lick in the tab over E7 → Am. It ends on the root.',
      'Hear the exotic step between F and G♯ (an augmented 2nd): that gap is the sound of harmonic minor.',
      'A melodic minor (jazz minor): A B C D E F♯ G♯. It smooths the gap by also raising the 6th.',
      'Play harmonic minor only over the V7 chord in a minor key, and natural minor over the rest.',
    ],
    mistakes: [
      { mistake: 'Using harmonic minor over every chord.', fix: 'Its G♯ clashes with chords that contain G (like C or G). Save it for the V7.' },
      { mistake: 'Forgetting the raised 7th in the V chord.', fix: 'In A minor, the V is E or E7, not Em.' },
      { mistake: 'Confusing melodic minor with the major scale.', fix: 'Melodic minor keeps the minor 3rd: only the 6th and 7th are raised.' },
    ],
    tips: [
      'The 5th mode of harmonic minor (Phrygian dominant) gives the Spanish and Middle Eastern sound in “Apply it”.',
      'Neoclassical rock players use harmonic minor heavily over the V chord.',
      'Melodic minor and its modes are the core of jazz soloing (Stage 9).',
    ],
    diagrams: [
      { type: 'scale', scale: 'harmonic-minor', root: 'A', box: 0, caption: 'A harmonic minor: natural minor with a raised 7th (G♯).' },
      { type: 'tab', tab: HARMONIC_MINOR, caption: 'Harmonic minor lick over E7 → Am (original): G♯ leads up into A.' },
      { type: 'scale', scale: 'melodic-minor', root: 'A', box: 0, caption: 'A melodic minor: raised 6th and 7th.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A harmonic minor', scale: 'harmonic-minor', root: 'A', level: 1, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'Minor with a real V: Am → Dm → E7 → Am', chords: ['Am', 'Dm', 'E7', 'Am'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-054': {
    intro:
      'Seventh chords add a fourth note (the 7th) to a triad, giving richer colours: maj7 is dreamy, 7 is bluesy, m7 is smooth and m7♭5 is dark. They are essential for jazz, soul, R&B and bossa nova. Learn movable shapes with the root on strings 6 and 5 and you can play every diatonic 7th chord in any key.',
    steps: [
      'Learn the four root-6 shapes at fret 3 (G): Gmaj7, G7, Gm7, Gm7♭5. Mute the A string with the underside of the finger on string 6.',
      'Learn the four root-5 shapes at fret 3 (C): Cmaj7, C7, Cm7, Cm7♭5.',
      'Notice how little changes between shapes: maj7 → 7 lowers one note a fret; 7 → m7 lowers another.',
      'The diatonic 7th chords of a major key: Imaj7 iim7 iiim7 IVmaj7 V7 vim7 viim7♭5.',
      'Play all seven in C, alternating root-5 and root-6 shapes so the hand barely moves.',
      'Play ii–V–I with 7ths: Dm7 – G7 – Cmaj7.',
    ],
    mistakes: [
      { mistake: 'Letting muted strings ring.', fix: 'These shapes skip strings. Mute the gaps with the underside of the fretting fingers.' },
      { mistake: 'Strumming hard like rock chords.', fix: 'Seventh chords sound best played lightly or plucked, all four notes even.' },
      { mistake: 'Mixing up maj7 and 7.', fix: 'maj7 has the 7th one fret below the octave; 7 has it two frets below.' },
    ],
    tips: [
      'These shapes are called “shell-friendly” voicings: in Stage 9 you will cut them down to three notes.',
      'Jazz standards like those in “Apply it” are mostly ii–V–I progressions.',
      'The Chords page shows these voicings in every key.',
    ],
    diagrams: [
      box('Gmaj7', [3, null, 4, 4, 3, null], [2, 0, 3, 4, 1, 0], 'Major 7, root on string 6.'),
      box('G7', [3, null, 3, 4, 3, null], [2, 0, 3, 4, 1, 0], 'Dominant 7, root on string 6.'),
      box('Gm7', [3, null, 3, 3, 3, null], [2, 0, 3, 3, 3, 0], 'Minor 7, root on string 6.'),
      box('Gm7♭5', [3, null, 3, 3, 2, null], [2, 0, 3, 4, 1, 0], 'Half-diminished, root on string 6.'),
      box('Cmaj7', [null, 3, 5, 4, 5, 3], [0, 1, 3, 2, 4, 1], 'Major 7, root on string 5.', { barre: 3, baseFret: 3 }),
      box('C7', [null, 3, 5, 3, 5, 3], [0, 1, 3, 1, 4, 1], 'Dominant 7, root on string 5.', { barre: 3, baseFret: 3 }),
      box('Cm7', [null, 3, 5, 3, 4, 3], [0, 1, 3, 1, 2, 1], 'Minor 7, root on string 5.', { barre: 3, baseFret: 3 }),
      box('Cm7♭5', [null, 3, 4, 3, 4, null], [0, 1, 3, 2, 4, 0], 'Half-diminished, root on string 5.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Open 7ths: Am7 → Dm → G7 → Cmaj7', chords: ['Am7', 'Dm', 'G7', 'Cmaj7'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'Colour pair: Cmaj7 ↔ Fmaj7', chords: ['Cmaj7', 'Fmaj7'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-055': {
    intro:
      'A triad has three notes, and each can be on the bottom: root position (1-3-5), first inversion (3-5-1) and second inversion (5-1-3). On the top three strings, the three inversions of one chord cover the whole neck. These small shapes are what session players use to add bright parts that never clash with other instruments.',
    steps: [
      'C major on strings 3-2-1: root position at fret 5, first inversion at fret 8, second inversion at fret 12 (or 0).',
      'Play them in order up the neck and back: the top note goes G → C → E.',
      'Learn the minor versions by lowering the 3rd one fret.',
      'Repeat for F and G. Now play C – F – G staying in one area of the neck using whichever inversion is closest.',
      'Do the same on strings 4-3-2.',
      'Play a song you know using only top-string triads.',
    ],
    mistakes: [
      { mistake: 'Learning inversions as unrelated shapes.', fix: 'Watch which note is on top. Each inversion moves one note up to the next chord tone.' },
      { mistake: 'Jumping across the neck for every chord change.', fix: 'Pick the inversion of the next chord that is closest. This is called voice leading.' },
      { mistake: 'Strumming more than three strings.', fix: 'Aim the strum at the three strings only, or pick the notes.' },
    ],
    tips: [
      'Triads on the top strings sound great with a clean tone and a little chorus.',
      'Funk and reggae parts are often top-string triads.',
      'Knowing where the root, 3rd and 5th are in each shape is the key to Stage 6’s CAGED system.',
    ],
    diagrams: [
      box('C (root position)', [null, null, null, 5, 5, 3], [0, 0, 0, 3, 4, 1], 'Root position on strings 3-2-1: C E G, root on the bottom.', { baseFret: 3 }),
      box('C (1st inversion)', [null, null, null, 9, 8, 8], [0, 0, 0, 2, 1, 1], 'First inversion: E G C, the 3rd on the bottom.', { baseFret: 8 }),
      box('C (2nd inversion)', [null, null, null, 12, 13, 12], [0, 0, 0, 1, 2, 1], 'Second inversion: G C E, the 5th on the bottom.', { baseFret: 12 }),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Change C → F → G using the closest shapes (try top-string triads)', chords: ['C', 'F', 'G'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'scale', label: 'C major across the neck: find the triad notes', scale: 'ionian', root: 'C', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-056': {
    intro:
      'Sus, add, 6 and 9 chords are quick ways to add colour to plain chords. Sus chords replace the 3rd with the 2nd or 4th (open and unresolved). Add9 keeps the 3rd and adds the 9th (shimmering). 6 chords add the 6th (sweet, vintage). Swapping them in for plain chords makes a familiar song sound new.',
    steps: [
      'Review sus2 and sus4 from Stage 2 (Dsus2, Dsus4, Asus2, Asus4).',
      'Learn Cadd9 and the 6 chords in the diagrams.',
      'Take a song with C – G – Am – F and swap: Cadd9 for C, G6 for G, Fmaj7 for F.',
      'Use sus chords as movement: D → Dsus4 → D, or A → Asus2 → A, within a bar.',
      'Try 9 chords: in jazz and funk, a dominant 9 (like E9) replaces a plain 7.',
      'Recolour a whole song with three new chord types and record both versions.',
    ],
    mistakes: [
      { mistake: 'Using sus chords where the melody sings the 3rd.', fix: 'If the melody has the 3rd, a sus chord will clash. Use add9 instead.' },
      { mistake: 'Adding colour to every chord.', fix: 'One or two coloured chords per progression is usually enough.' },
      { mistake: 'Confusing add9 with 9.', fix: 'add9 has no 7th; a 9 chord includes the ♭7 as well.' },
    ],
    tips: [
      'Cadd9 → G → Dsus4 → Em7 is a favourite acoustic progression: the top two strings never move.',
      'The arpeggiated intro in “Apply it” is built from add9 chords.',
      'Name the colour you hear: “that’s a sus4 resolving”.',
    ],
    diagrams: [
      box('Cadd9', [null, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0], 'Cadd9: C with the 9th (D) on top.'),
      box('C6', [null, 3, 2, 2, 1, 0], [0, 4, 2, 3, 1, 0], 'C6: C with the 6th (A).'),
      box('G6', [3, 2, 0, 0, 0, 0], [3, 2, 0, 0, 0, 0], 'G6: G with the high e string open (E, the 6th).'),
      box('Asus2', [null, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0], 'Asus2: the 3rd replaced by the 2nd.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Sus movement: A → Asus2 → A → Asus4', chords: ['A', 'Asus2', 'Asus4'], beatsPerChord: 2, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'Colour swap: Cmaj7 → G → Am7 → Fmaj7', chords: ['Cmaj7', 'G', 'Am7', 'Fmaj7'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-057': {
    intro:
      'Songs are built from sections: intro, verse, pre-chorus, chorus, bridge, outro. Each has its own progression and energy. Analysing songs (mapping the sections, the chords as numbers and the dynamics) teaches you how songs work and makes them much faster to learn and remember.',
    steps: [
      'Choose a song you love. Listen once just to mark where sections change (write the times).',
      'Name the sections: verse (story, lower energy), chorus (title, highest energy), bridge (contrast, usually once).',
      'Write the chord progression of each section in Roman numerals.',
      'Write the form: for example Intro – V – C – V – C – Bridge – C – C – Outro.',
      'Note what changes between sections: strumming pattern, dynamics, instruments.',
      'Make a one-page breakdown and use it to play the song from memory.',
      'Repeat for four more songs and compare: you will find common forms.',
    ],
    mistakes: [
      { mistake: 'Writing out every bar instead of the structure.', fix: 'Write each section once, then the order of sections. That is far easier to remember.' },
      { mistake: 'Ignoring dynamics.', fix: 'Note where the song gets louder or quieter: that is half of a good performance.' },
      { mistake: 'Confusing pre-chorus with verse.', fix: 'A pre-chorus has its own progression that builds tension into the chorus.' },
    ],
    tips: [
      'Many pop songs follow Verse – Chorus – Verse – Chorus – Bridge – Chorus.',
      'Choruses often start on the IV or I chord; verses often on the vi.',
      'Your breakdown is a perfect “My notes” entry for this step.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - D - D - D U', caption: 'A verse feel: sparse, leaves room for the voice.' },
      { type: 'strum', pattern: 'D U D U D U D U', caption: 'A chorus feel: busier and louder. Changing the pattern marks the new section.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Verse (vi–IV–I–V) in G: Em → C → G → D', chords: ['Em', 'C', 'G', 'D'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'strum', label: 'Find a verse pattern and a chorus pattern', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-058': {
    intro:
      'Playing melodies by ear is the most musical skill you can build: it connects the tunes in your head directly to your fingers. Start with melodies you can sing perfectly (nursery rhymes, film themes, folk songs) and find them one note at a time.',
    steps: [
      'Choose a simple melody you can sing from memory.',
      'Find the first note: sing it and search on the G or B string until you match it.',
      'For each next note, decide: higher or lower? Step (next scale note) or leap?',
      'Most simple melodies use the major scale. Once you know the key, the next note is usually a scale step away.',
      'Phrase structure: melodies are often 4-bar phrases in pairs (question and answer). Learn one phrase at a time.',
      'When you have it, play it in a second key using the same shape, starting on a different fret.',
      'Collect five melodies, and write them as tab in your notes.',
    ],
    mistakes: [
      { mistake: 'Searching randomly for each note.', fix: 'Work out the key first; then try scale notes only.' },
      { mistake: 'Learning the notes but not the rhythm.', fix: 'Sing and tap the rhythm before finding notes.' },
      { mistake: 'Starting with hard melodies.', fix: 'Begin with melodies that move mostly by step. Leaps are harder to hear.' },
    ],
    tips: [
      'Playing a melody on one string makes the distances (frets) easy to see and hear.',
      'Hum each note before you play it.',
      'Ear training (Stages 3 and 4) makes this much faster.',
    ],
    diagrams: [
      { type: 'fretboard', notes: ['3:0:G*', '3:2:A', '3:4:B', '3:5:C', '3:7:D', '3:9:E', '3:11:F#', '3:12:G*'], caption: 'G major on one string: a simple way to find melodies by ear.' },
      { type: 'scale', scale: 'ionian', root: 'G', box: 0, caption: 'The same notes in one position: play the melody here once you have found it.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Major scale: hear the steps', scale: 'ionian', root: 'G', level: 1, bpm: [60, 90] },
      { kind: 'notes', label: 'Find notes on the G and B strings', strings: [3, 4], naturalOnly: true, bpm: [60, 60] },
    ],
  },

  'GP-059': {
    intro:
      'Writing a song brings everything together: chords, rhythm, melody and form. It does not have to be complicated or perfect; the goal of this step is one finished, recorded song. Constraints help: choose a key, a progression and a strumming pattern, and build from there.',
    steps: [
      'Pick a key and a progression for the verse, for example vi–IV–I–V in G (Em C G D).',
      'Pick a contrasting progression for the chorus, for example I–V–vi–IV (G D Em C), with a busier strum.',
      'Write a riff or melody over the verse. Hum over the chords until something sticks, then find it on the guitar.',
      'Write a chorus melody that is higher and simpler than the verse.',
      'Arrange it: Intro – Verse – Chorus – Verse – Chorus – Outro. Add a bridge later if you like.',
      'Add lyrics if you want, or keep it instrumental.',
      'Record it on your phone from start to finish. Done is better than perfect.',
    ],
    mistakes: [
      { mistake: 'Starting many songs and finishing none.', fix: 'Set a deadline. Finish this one, even if it is simple.' },
      { mistake: 'Verse and chorus feeling the same.', fix: 'Change at least two things: chords, rhythm, register or dynamics.' },
      { mistake: 'Waiting for inspiration.', fix: 'Use constraints and work every day. Ideas come while you play.' },
    ],
    tips: [
      'Record every idea immediately, even a 10-second hum.',
      'Borrow a progression from a song you like: progressions are not owned.',
      'The Riffs & Solos jam planner gives you backing tracks to write over.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'Choose one pattern for the verse…' },
      { type: 'strum', pattern: 'D> U X U D U X U', caption: '…and a more driving one for the chorus.' },
      { type: 'fretboard', notes: ['6:3:I', '5:3:IV', '5:5:V', '5:7:vi'], frets: [3, 7], caption: 'I, IV, V and vi in G: the four chords behind countless songs.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Verse: Em → C → G → D', chords: ['Em', 'C', 'G', 'D'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: 'Chorus: G → D → Em → C', chords: ['G', 'D', 'Em', 'C'], beatsPerChord: 4, bpm: [70, 110] },
    ],
  },

  'GP-060': {
    intro:
      'Secondary dominants and borrowed chords add colour from outside the key. A secondary dominant is the V7 of a chord other than I: in C, D7 (V of V) leads to G and E7 (V of vi) leads to Am. A borrowed chord comes from the parallel minor key, like F minor (iv) in C major, which sounds bittersweet.',
    steps: [
      'In C, play C → Am. Now play C → E7 → Am. The E7 (with G♯) pulls strongly into Am. That is V/vi.',
      'Play C → G. Now play C → D7 → G. The D7 (with F♯) points at G. That is V/V.',
      'Borrowed iv: play C → F → Fm → C. The Fm’s A♭ melts down to G in the C chord.',
      'Find each secondary dominant: for any chord, the dominant 7 a 5th above it (the chord’s V) leads into it.',
      'Add one secondary dominant and one borrowed chord to a song you know.',
      'Listen to the “Apply it” songs and spot the out-of-key chords by ear.',
    ],
    mistakes: [
      { mistake: 'Using secondary dominants that do not resolve.', fix: 'A secondary dominant should usually go to its target chord next.' },
      { mistake: 'Using the key’s scale over them in solos.', fix: 'Over E7 in C, play G♯ instead of G; follow the chord’s notes.' },
      { mistake: 'Overusing borrowed chords.', fix: 'One borrowed chord in the right place is far stronger than many.' },
    ],
    tips: [
      'A sudden major chord where you expect a minor one (like E instead of Em) is usually a secondary dominant.',
      'The iv–I (Fm → C) move is the “sad ending” of many ballads.',
      '♭VII (B♭ in C) and ♭VI (A♭ in C) are other common borrowed chords in rock.',
    ],
    diagrams: [
      box('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'V/vi in C: E7 leads to Am.'),
      box('D7', [null, null, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3], 'V/V in C: D7 leads to G.'),
      box('Fm', [1, 3, 3, 1, 1, 1], [1, 3, 4, 1, 1, 1], 'Borrowed iv in C: F minor, from C minor.', { barre: 1 }),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'V/vi: C → E7 → Am', chords: ['C', 'E7', 'Am'], beatsPerChord: 4, bpm: [60, 100] },
      { kind: 'chord-changes', label: 'V/V: C → D7 → G', chords: ['C', 'D7', 'G'], beatsPerChord: 4, bpm: [60, 100] },
    ],
  },

  'GP-061': {
    intro:
      'A key change (modulation) lifts a song’s energy, most famously when the last chorus jumps up a half or whole step. More subtle changes use a pivot chord that belongs to both keys, so the move feels smooth instead of sudden.',
    steps: [
      'Play a chorus in G: G – D – Em – C. Repeat it in A: A – E – F♯m – D (up a whole step).',
      'Add a “push” chord before the new key: the V7 of the new key (E7 before A).',
      'Try a half-step change: G to A♭ using barre chords.',
      'Pivot chord: find a chord in both keys. Em is vi in G and ii in D. Play G – C – Em, then treat Em as ii in D: Em – A7 – D.',
      'Write a key change into your own song.',
      'Listen to the “Apply it” song: count how many times the key goes up.',
    ],
    mistakes: [
      { mistake: 'Losing track of chords after the change.', fix: 'Think in numbers: the progression is the same, only the key changes.' },
      { mistake: 'Modulating without preparation.', fix: 'Even a direct change sounds better with the new key’s V7 just before it.' },
      { mistake: 'Singing in a key that becomes too high.', fix: 'Plan the change so the final key still fits the voice.' },
    ],
    tips: [
      'A capo can help: play the same shapes and move the capo up for the final chorus.',
      'Modulating to the relative minor or the IV key is gentle; up a half step is dramatic.',
      'Barre chords make transposing on the fly easy: same shapes, new fret.',
    ],
    diagrams: [
      { type: 'fretboard', notes: ['6:3:G*', '6:5:A*', '5:5:D', '5:7:E'], frets: [3, 7], caption: 'Up a whole step: every root moves two frets. G → A, D → E.' },
      box('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'E7: the V7 of A. Play it just before the key change from G to A.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Chorus in G: G → D → Em → C', chords: ['G', 'D', 'Em', 'C'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: 'Push and new key: E7 → A → E → D', chords: ['E7', 'A', 'E', 'D'], beatsPerChord: 4, bpm: [70, 110] },
    ],
  },

  'GP-062': {
    intro:
      'Dynamics (loud and soft) and articulation (short, long, accented) bring music to life. The same notes played with shape and contrast sound like a performance; played flat, they sound like an exercise. Your hands are a volume knob and a tone control.',
    steps: [
      'Play one song very softly all the way through. Then very loudly. Notice how your picking changes.',
      'Now give it shape: soft verses, louder choruses, a quiet bridge, a big last chorus.',
      'Staccato: cut notes short by releasing fretting pressure right after picking. Legato: let notes ring into each other.',
      'Accents: play some strums or notes clearly louder than the rest. Use them to mark the beat or a syncopation.',
      'Change tone with picking position: near the bridge for bright and aggressive, over the neck for soft and warm.',
      'Record the song with a clear dynamic shape, then listen back.',
    ],
    mistakes: [
      { mistake: 'Playing everything at the same volume.', fix: 'Plan the dynamics like a map: write p (soft) and f (loud) on your chart.' },
      { mistake: 'Getting faster when getting louder.', fix: 'Practise crescendos with the metronome on.' },
      { mistake: 'Soft playing that loses rhythm.', fix: 'Soft does not mean weak. Keep the time strong and precise.' },
    ],
    tips: [
      'Strum with fewer strings for softer parts, all six for big moments.',
      'Silence before a chorus makes it hit harder.',
      'Even single-note riffs benefit from accents and short notes.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D U D U D U D U', caption: 'Play this softly, then…' },
      { type: 'strum', pattern: 'D> U D U D> U D U', caption: '…with accents on 1 and 3. Same strokes, different shape.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Accented patterns', level: 3, bpm: [70, 110] },
      { kind: 'rhythm', label: 'Short and long notes: play the filled boxes staccato', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-063': {
    intro:
      'Non-chord tones are notes outside the current chord used on purpose for melody and tension. Passing tones connect two chord tones by step, neighbour tones step away and come back, and appoggiaturas lean on a dissonant note before resolving. Using them deliberately makes solos sound melodic instead of scale-like.',
    steps: [
      'Over Am, the chord tones are A, C and E. Everything else is a non-chord tone.',
      'Passing tone: C → C♯ → D → E connects chord tones by step (the first phrase of the tab).',
      'Neighbour tone: A → B → A, or A → G♯ → A (the second phrase).',
      'Appoggiatura: bend into a note from below and release, or land on a dissonant note on the beat and resolve by step.',
      'Rule of thumb: put chord tones on strong beats, non-chord tones on weak beats, unless you want deliberate tension.',
      'Record a solo over Am – Dm – E7 using passing and neighbour tones on purpose.',
    ],
    mistakes: [
      { mistake: 'Resting on a non-chord tone by accident.', fix: 'Know the chord tones of each chord and land on them at the end of phrases.' },
      { mistake: 'Only using scale notes.', fix: 'Chromatic passing notes (like C♯ between C and D) are fine on weak beats.' },
      { mistake: 'Resolving by a leap.', fix: 'Non-chord tones usually resolve by step to a chord tone.' },
    ],
    tips: [
      'Arpeggios (Stage 6) make chord tones visible, so you always know the targets.',
      'Jazz players call deliberate chromatic approach notes “enclosures”.',
      'A bend from a non-chord tone into a chord tone is one of the most vocal sounds on guitar.',
    ],
    diagrams: [
      { type: 'tab', tab: NON_CHORD_TONES, caption: 'Over Am (original): a chromatic passing tone, a neighbour-tone turn and a bend resolving into E.' },
      { type: 'fretboard', notes: ['5:12:A*', '4:10:C', '4:14:E', '3:9:E', '3:14:A*', '2:10:A*', '2:13:C', '1:12:E'], frets: [9, 14], caption: 'A minor chord tones (A, C, E) around the 12th fret: your landing notes.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A natural minor: aim for A, C and E', scale: 'aeolian', root: 'A', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-064': {
    intro:
      'Funk rhythm guitar is all about the 16th-note groove. The strumming hand moves down-up in 16ths without stopping, most strokes are muted “scratches”, and only a few hit ringing chord stabs. Tight muting and a relaxed, steady hand are what make it lock in with the drums.',
    steps: [
      'Hold a small chord such as E9 (top four strings) and relax the fretting hand so the strings are muted.',
      'Strum constant 16ths at 70 BPM: down-up-down-up for every beat, all muted. Count “1 e & a”.',
      'Now squeeze the chord for single strokes in the pattern (the arrows without ✕). Release immediately after for a short stab.',
      'Keep the wrist loose and the motion small. The forearm barely moves.',
      'Add ghost notes: very light muted strums between the accents.',
      'Build up to 100 BPM and hold the groove for 2 minutes.',
    ],
    mistakes: [
      { mistake: 'Stopping the hand between stabs.', fix: 'The 16th motion never stops. Only the fretting hand decides what rings.' },
      { mistake: 'Stabs that ring too long.', fix: 'Release the fretting pressure right after the strum.' },
      { mistake: 'A tense, tiring strumming arm.', fix: 'Use a small wrist motion and a loose grip; let the pick glide.' },
    ],
    tips: [
      'Funk uses small chord shapes on the top strings: 9ths, 7#9s and triads.',
      'The neck or middle pickup with a clean tone gives the classic funk sound.',
      'Practise with a drum loop: lock your scratches to the hi-hat.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D> x X x X U X x D> x X U X x X U', caption: 'Funk 16ths: muted scratches (✕) with chord stabs on the accents.' },
      box('E9', [null, 7, 6, 7, 7, 7], [0, 2, 1, 3, 3, 3], 'E9: the classic funk chord. Barre the top three strings with the ring finger.', { baseFret: 6 }),
    ],
    exercises: [
      { kind: 'strum', label: 'Sixteenth-note grooves', level: 4, bpm: [70, 100] },
      { kind: 'strum', label: 'Syncopated sixteenths', level: 5, bpm: [70, 100] },
    ],
  },

  'GP-065': {
    intro:
      'Reggae and ska rhythm guitar plays short, choppy chords on the off-beats, leaving the beats to the bass and drums. In reggae the “skank” falls on beats 2 and 4 at a relaxed tempo; in ska it hits every “&” with a bouncy, faster feel. Both depend on cutting each chord off short.',
    steps: [
      'Hold an A major chord on the top strings (or a barre chord) for easy muting.',
      'Reggae: count “1 & 2 & 3 & 4 &” at 70 BPM. Strum a short chord on beats 2 and 4 only, and mute it immediately.',
      'Ska: at 120 BPM or faster, strum a short up-stroke on every “&”.',
      'Mute by releasing the fretting pressure right after the strum, like a choke.',
      'Play a three-chord loop (A – D – E) with the reggae skank.',
      'Play along with the “Apply it” song, keeping the chops short and right on the off-beat.',
    ],
    mistakes: [
      { mistake: 'Chords ringing too long.', fix: 'Each chop should be short and dry. Release the chord the moment it sounds.' },
      { mistake: 'Rushing the off-beats.', fix: 'Count out loud and feel the space on the beat. Reggae is relaxed.' },
      { mistake: 'Strumming too many strings.', fix: 'Use the top 3–4 strings for a bright, tight chop.' },
    ],
    tips: [
      'Many reggae guitarists double the skank with a second, even shorter chop on the “&” after.',
      'A bright tone with the treble turned up cuts through the mix.',
      'Ska is reggae’s faster, earlier cousin.',
    ],
    diagrams: [
      { type: 'strum', pattern: '- - D - - - D -', caption: 'Reggae skank: short chops on beats 2 and 4.' },
      { type: 'strum', pattern: '- U - U - U - U', caption: 'Ska: an up-stroke on every off-beat.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Reggae loop: A → D → E', chords: ['A', 'D', 'E'], beatsPerChord: 4, bpm: [60, 80] },
      { kind: 'rhythm', label: 'Off-beat reading', level: 3, bpm: [70, 120] },
    ],
  },
}

export default content
