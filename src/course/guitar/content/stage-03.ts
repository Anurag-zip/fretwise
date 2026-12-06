// Stage 3 · Power Chords, Barre Chords & the Fretboard. Lesson content for GP-021 … GP-033.
// All tabs here are original exercises written for Fretwise.

import type { DiagramSpec, StepContent } from '../types'

const POWER_RIFF = `
e|-----.-----.-----|-----.---.-----.-|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-------------5-7-|-----------------|
A|-5-5---7-7---3-5-|-5-5---7---8-7---|
E|-3-3---5-5-------|-3-3---5---6-5---|`

const CHUG = `
PM --------  ----    --------
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|---------5-----7-|---------9-8-7-5-|
E|-0-0-0-0-3-0-0-5-|-0-0-0-0-7-6-5-3-|`

const ROCK_RIFF = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|-------2-5-2-----|-------5---7-5---|
E|-0-3-5-------5-3-|-0---0-3---5-3-0-|`

const DROP_D = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-0-0-3-0-5-3-----|-7-5-3-----------|
A|-0-0-3-0-5-3-----|-7-5-3-----------|
D|-0-0-3-0-5-3-0-0-|-7-5-3-0-0-1-2-3-|`

const LEGATO = `
e|---------------------|---------------------|
B|---------------------|---------------------|
G|-5-h7-5-h7-7-p5-7-p5-|-----------5-/7-7-/9-|
D|---------------------|-5-h7-7-p5-----------|
A|---------------------|---------------------|
E|---------------------|---------------------|`

const LEGATO_OPEN = `
e|-0-h3-p0--------------|----------------3-/5~-|
B|---------1-h3-p1------|-----------3-/5-------|
G|-----------------0-h2-|-2-/4-4-/5------------|
D|----------------------|----------------------|
A|----------------------|----------------------|
E|----------------------|----------------------|`

const box = (name: string, frets: (number | null)[], fingers: number[], caption: string, barre?: number, baseFret?: number): DiagramSpec => ({
  type: 'chord',
  name,
  frets,
  fingers,
  caption,
  ...(barre ? { barre } : {}),
  ...(baseFret ? { baseFret } : {}),
})

const content: Record<string, StepContent> = {
  'GP-021': {
    intro:
      'A power chord is just two notes, the root and the 5th (often with the octave on top). It is neither major nor minor, which is why it works in almost any rock song, and it is the same shape everywhere on the neck. Learn it with the root on the low E string and on the A string and you can play hundreds of riffs.',
    steps: [
      'Root on string 6: index finger on the low E string, ring finger two frets higher on the A string. At fret 3 this is G5.',
      'Add the pinky on the D string, same fret as the ring finger, for the fuller three-note version.',
      'Root on string 5: the same shape moved over one string. Index on the A string fret 3 gives C5.',
      'Mute all other strings: let the underside of the index finger touch the strings below, and the tip of the index lightly touch the low E when the root is on the A string.',
      'Strum only the strings in the shape. Thanks to the muting you can strum harder without extra noise.',
      'Slide the shape between frets in time, keeping it locked: the fingers should not change shape while moving.',
      'Play the riff below, then move between any two power chords at 100 BPM.',
    ],
    mistakes: [
      { mistake: 'Open strings ringing under the chord.', fix: 'Flatten the index finger slightly so it lightly touches the unused strings. Muting is half of a good power chord.' },
      { mistake: 'Lifting the hand off the neck between chords.', fix: 'Release the pressure but keep the fingers in contact with the strings as you slide.' },
      { mistake: 'Finding the fret by counting every time.', fix: 'Use the root names from GP-008: G5 at fret 3 on string 6, A5 at fret 5, C5 at fret 3 on string 5.' },
    ],
    tips: [
      'With distortion, power chords sound bigger than full chords; use them for crunchy rock parts.',
      'The 5 in “G5” means root and 5th only.',
      'Root-6 and root-5 versions of the same chord are only a string apart: G5 at fret 3 on string 6, or fret 10 on string 5.',
    ],
    diagrams: [
      box('G5 (root 6)', [3, 5, 5, null, null, null], [1, 3, 4, 0, 0, 0], 'Root on the low E string. Index on the root, ring and pinky two frets up.'),
      box('C5 (root 5)', [null, 3, 5, 5, null, null], [0, 1, 3, 4, 0, 0], 'The same shape with the root on the A string.'),
      { type: 'tab', tab: POWER_RIFF, caption: 'Power-chord riff (original): G5 – A5 – C5 – D5, then G5 – A5 – B♭5 – A5.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Rhythms to play on one power chord', level: 2, bpm: [80, 100] },
      { kind: 'strum', label: 'Strum patterns on a single power chord', level: 3, bpm: [80, 100] },
    ],
  },

  'GP-022': {
    intro:
      'Palm muting gives rock and metal rhythm its tight “chug”. You rest the edge of your picking hand on the strings right where they leave the bridge, so notes sound short and percussive instead of ringing. Switching between muted and open notes is what makes a riff punch.',
    steps: [
      'Rest the fleshy edge of your picking hand (below the little finger) on the low strings, right on top of the bridge saddles.',
      'Pick the open low E. You should hear a short, thick “chug”, still with a clear pitch.',
      'Move the hand a little towards the neck: more muted. Back over the bridge: more open. Find the spot that sounds tight but still has a note.',
      'Play eight palm-muted downstrokes per bar at 80 BPM, keeping them even.',
      'Lift the palm for the accented power chords in the riff below, then drop it back for the chugs.',
      'Build to 120 BPM. At higher speeds switch to alternate picking but keep the palm in place.',
    ],
    mistakes: [
      { mistake: 'Hand too far forward, killing the note completely.', fix: 'Slide the palm back until it sits right on the edge of the bridge.' },
      { mistake: 'Pressing down hard with the palm.', fix: 'Just rest the weight of the hand. Pressing pulls the strings sharp.' },
      { mistake: 'Chugs getting louder and faster.', fix: 'Use the metronome and keep every chug the same volume; add accents only where planned.' },
    ],
    tips: [
      'Palm muting sounds strongest with some distortion, but practise it clean too: problems are easier to hear.',
      'Downstrokes only gives a heavier, more aggressive chug.',
      '“PM ----” above the tab shows which notes are palm-muted.',
    ],
    diagrams: [
      { type: 'hand', view: 'palm-mute', caption: 'The edge of the picking hand rests on the strings right at the bridge saddles.' },
      { type: 'picking', tab: CHUG, picks: 'D', caption: 'Chug riff (original): palm-muted low E with open power-chord stabs.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Chug these rhythms palm-muted on the low E', level: 3, bpm: [80, 120] },
      { kind: 'picking', label: 'Alternate picking with a palm mute', pattern: 'alternate', level: 2, bpm: [80, 120] },
    ],
  },

  'GP-023': {
    intro:
      'Classic rock riffs combine everything so far: single notes, power chords, palm muting and timing. Learning famous riffs by ear and from licensed sources, and playing them with the recording, is how most rock players learned. Here you practise the building blocks with original riffs, then apply them to the songs.',
    steps: [
      'Learn the original riff below: single notes from the E minor pentatonic scale, then power chords.',
      'Play it slowly with downstrokes, then at tempo with the metronome.',
      'Notice the rests: stopping a note on time (by lifting fretting pressure or touching the string) is as important as playing it.',
      'Choose five classic riffs, starting with those in “Apply it”. Find them in a licensed songbook or lesson.',
      'Listen to each riff many times before playing it. Sing it, then find it on the guitar.',
      'Play each riff along with the recording, starting at a slower playback speed if needed.',
    ],
    mistakes: [
      { mistake: 'Learning riffs only from tab, without listening.', fix: 'The groove is in the recording. Listen until you can sing the riff before you play it.' },
      { mistake: 'Letting notes ring into each other.', fix: 'Mute between notes with the fretting hand: release the pressure without lifting off the string.' },
      { mistake: 'Speeding up in the easy parts.', fix: 'Practise with the click; record yourself against the original.' },
    ],
    tips: [
      'Many classic riffs use the minor pentatonic scale: you will learn it properly in Stage 4.',
      'Video players let you slow a recording to 75% without changing the pitch.',
      'Play riffs standing up with a strap sometimes; it changes how your hands feel.',
    ],
    diagrams: [
      { type: 'tab', tab: ROCK_RIFF, caption: 'Rock riff (original): single notes, then power chords.' },
      { type: 'scale', scale: 'minor-pent', root: 'E', box: 0, caption: 'E minor pentatonic in open position: the notes most rock riffs come from.' },
    ],
    exercises: [
      { kind: 'scale', label: 'E minor pentatonic in open position', scale: 'minor-pent', root: 'E', level: 1, bpm: [70, 110] },
      { kind: 'rhythm', label: 'Rock rhythms with rests', level: 3, bpm: [80, 120] },
    ],
  },

  'GP-024': {
    intro:
      'Drop D tuning lowers only the low E string by a whole step, to D. That gives a heavier bass and lets you play a power chord on the bottom three strings with one finger. Many rock, grunge and metal songs use it, and others tune all six strings down a half step for a darker sound and easier bends.',
    steps: [
      'Pluck the open D string (4th string). Then lower the low E string until it matches the D, one octave lower. Use a tuner to confirm.',
      'Check it with harmonics: the 12th-fret harmonic on the 6th string should match the open 4th string.',
      'Barre the bottom three strings with one finger at any fret. That is a power chord (root on string 6). Open = D5, fret 3 = F5, fret 5 = G5.',
      'Play the riff below, moving the one-finger shape and mixing in open-string chugs.',
      'Tune back to standard E, then practise switching between tunings quickly with the tuner.',
      'Try E♭ standard too: all six strings down a half step. Shapes stay the same but everything sounds a half step lower.',
    ],
    mistakes: [
      { mistake: 'Tuning the low string down too far or not enough.', fix: 'Compare it with the open 4th string: the two D notes should blend with no wobble.' },
      { mistake: 'Forgetting the low string is now D and using old note names.', fix: 'Every note on string 6 is two frets higher than before: fret 5 is now G, not A.' },
      { mistake: 'A floppy, buzzing low string.', fix: 'Pick a little lighter, or use a slightly heavier gauge for low tunings.' },
    ],
    tips: [
      'Tune down to below the note and then up to it, so the string stays in tune.',
      'The tab below is written for Drop D: the bottom line is labelled D.',
      'The Tuner page in Fretwise has Drop D, E♭ standard and many other tunings.',
    ],
    diagrams: [
      { type: 'tab', tab: DROP_D, tuning: 'drop-d', caption: 'Drop D riff (original): one-finger power chords on the bottom three strings.' },
      box('D5 in Drop D', [0, 0, 0, null, null, null], [0, 0, 0, 0, 0, 0], 'In Drop D, the open bottom three strings are a D5 power chord. (Chord boxes here show standard-tuning pitches; the tab plays in Drop D.)'),
    ],
    exercises: [
      { kind: 'rhythm', label: 'Drop D chug rhythms', level: 3, bpm: [80, 120] },
    ],
  },

  'GP-025': {
    intro:
      'A barre chord uses the index finger as a movable nut, laid across all six strings, with an open-chord shape played by the other fingers. The E-shape barre (an E chord shape moved up the neck) lets you play every major and minor chord with the root on the low E string. F major at fret 1 is the famous hard one: it takes weeks, and everyone gets there.',
    steps: [
      'Start with the barre alone: lay the index finger flat across all six strings at fret 5 (easier than fret 1). Pick each string; adjust until most ring.',
      'Roll the index finger slightly onto its bony outer edge, and keep it right behind the fret.',
      'Pull back gently with the arm rather than squeezing with the thumb. The thumb sits low behind the neck.',
      'Add the E shape: middle finger on string 3 one fret up, ring and pinky on strings 5 and 4 two frets up. At fret 5 this is A major.',
      'Remove the middle finger for the minor version (E-minor shape). Remove the pinky for the 7 version; remove both for m7.',
      'Move the shape to fret 1 for F, fret 3 for G, fret 5 for A. The root is the note under the index on string 6.',
      'Hold F for 10 seconds with every string clean, then release and rebuild it 10 times.',
    ],
    mistakes: [
      { mistake: 'Squeezing harder with the thumb until it hurts.', fix: 'Use arm weight: pull the neck slightly towards you. Pressure comes from the arm, not the thumb.' },
      { mistake: 'Strings under the index finger’s creases going dead.', fix: 'Shift the index finger slightly up or down so a crease is not on a string, and roll it onto its side.' },
      { mistake: 'Practising only at fret 1.', fix: 'Start higher up the neck where it is easier, and work down over the weeks.' },
    ],
    tips: [
      'Only strings 1, 2 and 6 actually need the index for an E-shape major; the other fingers cover the rest.',
      'A guitar with high action makes barres much harder. A setup at a shop can fix it.',
      'Short, frequent attempts build barre strength without strain.',
    ],
    diagrams: [
      box('F', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], 'F major: E-shape barre at fret 1. The root (F) is on the low E string.', 1),
      box('Fm', [1, 3, 3, 1, 1, 1], [1, 3, 4, 1, 1, 1], 'F minor: lift the middle finger. The barre now covers the G string too.', 1),
      box('F7', [1, 3, 1, 2, 1, 1], [1, 3, 1, 2, 1, 1], 'F7: lift the pinky.', 1),
      box('A (E-shape at 5)', [5, 7, 7, 6, 5, 5], [1, 3, 4, 2, 1, 1], 'The same shape at fret 5 is A major.', 5, 5),
      { type: 'hand', view: 'barre', caption: 'Index straight across the strings, rolled onto its bony side, right behind the fret.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Open to barre: C ↔ F', chords: ['C', 'F'], beatsPerChord: 4, bpm: [50, 80] },
      { kind: 'chord-changes', label: 'F → C → G → Am', chords: ['F', 'C', 'G', 'Am'], beatsPerChord: 4, bpm: [60, 90] },
    ],
  },

  'GP-026': {
    intro:
      'The A-shape barre takes the open A chord up the neck, with the root on the A string. Together with the E shape it means you can play any major or minor chord in two places, and you can play a whole progression in one area of the neck without big jumps.',
    steps: [
      'Barre strings 5 to 1 with the index finger at fret 1. Do not play the low E (let the index tip mute it).',
      'For major: put fingers 2, 3 and 4 on strings 4, 3 and 2, two frets up (B♭ at fret 1). Or flatten the ring finger across all three.',
      'For minor: keep the barre, put the middle finger on string 2 one fret up, and the ring and pinky on strings 4 and 3 two frets up (Bm at fret 2).',
      'The root is the note under the index finger on the A string: fret 2 = B, fret 3 = C, fret 5 = D.',
      'Combine shapes: play G (E-shape, fret 3), C (A-shape, fret 3) and D (A-shape, fret 5) without leaving that area of the neck.',
      'Practise every major and minor chord in two places: E-shape on string 6 and A-shape on string 5.',
    ],
    mistakes: [
      { mistake: 'The high e string muted by the flattened ring finger.', fix: 'Arch the ring finger’s first joint backwards, or use three separate fingers.' },
      { mistake: 'The low E string ringing.', fix: 'Let the tip of the index finger touch the low E to mute it.' },
      { mistake: 'Forgetting which string holds the root.', fix: 'Say it as you play: “A-shape, root on string 5, fret 3, C”.' },
    ],
    tips: [
      'Bm is the most common A-shape chord in open keys (D, G and A major).',
      'The A-shape major is often played with only the top four strings ringing: lighter and brighter.',
      'Use GP-027 to find roots on string 5 fast.',
    ],
    diagrams: [
      box('B♭', [null, 1, 3, 3, 3, 1], [0, 1, 2, 3, 4, 1], 'B♭ major: A-shape barre at fret 1.', 1),
      box('Bm', [null, 2, 4, 4, 3, 2], [0, 1, 3, 4, 2, 1], 'B minor: A-minor shape barred at fret 2.', 2),
      box('C (A-shape at 3)', [null, 3, 5, 5, 5, 3], [0, 1, 2, 3, 4, 1], 'C major as an A-shape barre at fret 3: the root C is on the A string.', 3, 3),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Bm ↔ G ↔ D ↔ A', chords: ['Bm', 'G', 'D', 'A'], beatsPerChord: 4, bpm: [60, 90] },
      { kind: 'chord-changes', label: 'Barre pair: F ↔ Bm', chords: ['F', 'Bm'], beatsPerChord: 4, bpm: [50, 80] },
    ],
  },

  'GP-027': {
    intro:
      'Once you know strings 6 and 5, octave shapes give you every other string for free. An octave is the same note, higher: from any note on string 6 or 5, the octave is two strings up and two frets higher. From string 4 or 3 it is three frets higher (because of the B string).',
    steps: [
      'Root on string 6: octave on string 4, two frets higher (G at fret 3 → G at fret 5 on the D string).',
      'Root on string 5: octave on string 3, two frets higher (C at fret 3 → C at fret 5 on the G string).',
      'Root on string 4: octave on string 2, three frets higher (G at fret 5 → G at fret 8 on the B string).',
      'Root on string 3: octave on string 1, three frets higher (C at fret 5 → C at fret 8 on the high e).',
      'The high e string has the same notes as the low E. Two strings learned already!',
      'Play each octave shape and say the note name. Mute the string in between with the underside of the index finger.',
      'Quiz yourself daily on all strings below until any note takes under 3 seconds.',
    ],
    mistakes: [
      { mistake: 'Using the 2-fret shape across the B string.', fix: 'Any shape that crosses from the G to the B string needs one extra fret.' },
      { mistake: 'Learning sharps only.', fix: 'Practise both names (C♯ / D♭).' },
      { mistake: 'Counting from the nut.', fix: 'Jump from the nearest note you know with an octave shape.' },
    ],
    tips: [
      'Octaves are also a great sound: played with the string in between muted, they are a jazz and funk classic.',
      'Turn on “All strings” in the notes quiz once strings 6 and 5 are solid.',
      'Fret 12 is the open string again: notes above it repeat the first 12 frets.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:3:G*', '4:5:G', '2:8:G', '5:3:C*', '3:5:C', '1:8:C'],
        frets: [3, 8],
        caption: 'Octave shapes: two frets up from strings 6 and 5, three frets up from strings 4 and 3.',
      },
    ],
    exercises: [
      { kind: 'notes', label: 'Strings 4, 3 and 2', strings: [2, 3, 4], naturalOnly: true, bpm: [60, 60] },
      { kind: 'notes', label: 'Every note on every string', strings: [0, 1, 2, 3, 4, 5], naturalOnly: false, bpm: [60, 60] },
    ],
  },

  'GP-028': {
    intro:
      'An interval is the distance between two notes, and every interval has a fixed shape on the fretboard. Learning these shapes, and how each one sounds, is the link between theory and playing: chords, scales and melodies are all built from intervals.',
    steps: [
      'Pick a root, for example C on string 5, fret 3.',
      'Learn the shapes in the diagram: minor and major 2nd, 3rd, perfect 4th and 5th, minor and major 6th and 7th, and the octave.',
      'Play the root, then the interval, and name it out loud (“C to E, major third”).',
      'Sing the interval: play the root, sing the second note, then play it to check.',
      'Move the root to strings 6 and 4. Shapes stay the same, except when they cross the B string (one fret higher).',
      'Link each interval to a song you know: a perfect 4th starts many anthems, a perfect 5th sounds like a fanfare.',
    ],
    mistakes: [
      { mistake: 'Learning shapes without the sound.', fix: 'Always play and sing. The ear is the point; the shape is the tool.' },
      { mistake: 'Forgetting the B-string shift.', fix: 'Any interval shape that crosses from the G string to the B string moves up one fret.' },
      { mistake: 'Only ascending intervals.', fix: 'Practise descending too: root, then the note below.' },
    ],
    tips: [
      'The perfect 5th shape is the power chord: you already know one interval.',
      'Major 3rd + minor 3rd stacked = a major chord. You will use this in Stage 5.',
      'Ear-training apps and the step GP-033 drill the sound of each interval.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['5:3:1*', '5:4:♭2', '5:5:2', '5:6:♭3', '4:2:3', '4:3:4', '4:4:♭5', '4:5:5', '4:6:♭6', '3:2:6', '3:3:♭7', '3:4:7', '3:5:8'],
        frets: [2, 6],
        caption: 'Every interval from C (string 5, fret 3) up to the octave.',
      },
    ],
    exercises: [
      { kind: 'scale', label: 'C major scale: name each note’s interval from C', scale: 'ionian', root: 'C', level: 1, bpm: [60, 90] },
    ],
  },

  'GP-029': {
    intro:
      'Hammer-ons, pull-offs and slides let you play notes without picking them. They give a smooth, singing sound called legato and they are faster than picking every note. Every style uses them, from folk fingerpicking to rock solos.',
    steps: [
      'Hammer-on: pick fret 5 on the G string, then slam the ring finger down on fret 7 without picking. The second note should be almost as loud as the first.',
      'Pull-off: with both fingers down (5 and 7), pick fret 7, then pull the ring finger slightly down and off the string, plucking it as it leaves.',
      'Keep the first finger pressed on fret 5 during the pull-off so the lower note sounds.',
      'Slide: pick fret 5, keep pressing, and slide the same finger to fret 7. Keep pressure on the whole way or the note dies.',
      'Play the two exercises below with the metronome at 60, then raise to 80 BPM, keeping every note equally loud and in time.',
      'Do the same on every string.',
    ],
    mistakes: [
      { mistake: 'Weak hammer-ons that barely sound.', fix: 'Hammer from a little higher and land on the fingertip, right behind the fret.' },
      { mistake: 'Pull-offs that just lift the finger straight up.', fix: 'Flick slightly sideways (towards the floor) to pluck the string as you let go.' },
      { mistake: 'Slides that overshoot or stop short.', fix: 'Look at the target fret before you slide, and slide in time with the click.' },
    ],
    tips: [
      'In tab, h = hammer-on, p = pull-off, / = slide up, \\ = slide down.',
      'Hammer-ons and pull-offs from open strings are the easiest place to start.',
      'Legato is uneven at first: the metronome is your friend.',
    ],
    diagrams: [
      { type: 'tab', tab: LEGATO, caption: 'Legato drill (original): hammer-ons, pull-offs and slides on the G and D strings.' },
      { type: 'tab', tab: LEGATO_OPEN, caption: 'Open-string legato (original): hammer-ons and pull-offs from open strings, then slides up to a vibrato.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Minor pentatonic: try it with hammer-ons going up', scale: 'minor-pent', root: 'A', level: 1, bpm: [60, 80] },
    ],
  },

  'GP-030': {
    intro:
      'Reading rhythm is what lets you play a part exactly as written and lock in with other musicians. Sixteenth notes divide each beat into four (“1 e & a”), dotted notes last one and a half times their normal length, ties join two notes into one, and rests are measured silences.',
    steps: [
      'Count sixteenths out loud: “1 e & a 2 e & a 3 e & a 4 e & a” at 60 BPM.',
      'Clap all sixteen, then only the ones in the grid below. Keep counting all of them out loud.',
      'A dotted eighth = three sixteenths. In the grid, a hit followed by two empty boxes.',
      'A tie joins two notes: you play the first and hold through the second. In the grid it looks like a long gap after a hit.',
      'Rests are just as important: count them with the same energy as notes.',
      'Play each rhythm on a muted string, then on a chord. Read 8 bars a day.',
    ],
    mistakes: [
      { mistake: 'Counting only the beats and guessing the rest.', fix: 'Count every sixteenth out loud until the patterns become familiar.' },
      { mistake: 'Shortening rests.', fix: 'Rests are part of the rhythm. Keep the hand moving through them.' },
      { mistake: 'Rushing dotted rhythms.', fix: 'Count “1 e & a” and place the second note exactly on the “a”.' },
    ],
    tips: [
      'Keep your strumming hand moving in sixteenths (down-up-down-up per beat) and hit only on the notes.',
      'Common 16th patterns repeat in many songs: you will start recognising them.',
      'The practice engine’s rhythm mode at level 4 and 5 creates endless 16th-note bars.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x-xxx-x-xx-xx-x-', caption: 'Sixteenth notes: count “1 e & a” and clap only the filled boxes.' },
      { type: 'rhythm', grid: 'x--xx--xx-x-x---', caption: 'Dotted eighths: a note and two empty sixteenths.' },
      { type: 'rhythm', grid: 'x---x--x--x-x---', caption: 'Syncopation with ties: notes that start between beats and hold over them.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Sixteenth-note reading', level: 4, bpm: [50, 70] },
      { kind: 'rhythm', label: 'Syncopated sixteenths', level: 5, bpm: [50, 70] },
    ],
  },

  'GP-031': {
    intro:
      'A vibrating string makes many pitches at once: the main note plus higher “harmonics”. Touching a string lightly at exactly half, a third or a quarter of its length silences the main note and lets one harmonic ring, with a bell-like sound. Understanding this explains tuning by ear, why picking position changes tone, and why sustain varies.',
    steps: [
      'Touch the low E string very lightly directly above the 12th fret wire (do not press it down) and pick. Lift your finger right after: a clear bell tone is the octave harmonic.',
      'Do the same above fret 7 (an octave and a 5th up) and fret 5 (two octaves up).',
      'Try fret 4 too: two octaves and a major 3rd up. It is quieter and needs exact placement.',
      'Find the harmonics at 12, 7, 5 and 4 on every string.',
      'Pick the open low E close to the bridge, then over the end of the neck. Bridge = brighter and thinner, neck = warmer and rounder.',
      'Play two strings slightly out of tune together and listen to the “beats”, the wobble that slows down as they get closer.',
    ],
    mistakes: [
      { mistake: 'Pressing the string down.', fix: 'Barely touch it: just enough weight to stop the main note, right over the metal fret wire.' },
      { mistake: 'Leaving the finger on the string too long.', fix: 'Lift the finger just after picking so the harmonic rings freely.' },
      { mistake: 'Touching over the middle of the fret.', fix: 'Harmonics are exactly over the fret wire, not behind it.' },
    ],
    tips: [
      'Harmonics ring longer with a bit of gain or with the bridge pickup.',
      'The 7th-fret harmonic is a 5th above the 12th: the basis of the harmonics tuning method from GP-002.',
      'Pick lightly near the bridge for the clearest harmonics.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:12:E', '6:7:B', '6:5:E', '5:12:A', '5:7:E', '5:5:A', '4:12:D', '4:7:A', '4:5:D', '3:12:G', '3:7:D', '3:5:G', '2:12:B', '2:7:F#', '2:5:B', '1:12:E', '1:7:B', '1:5:E'],
        frets: [5, 12],
        caption: 'Natural harmonic spots at frets 5, 7 and 12, labelled with the note each harmonic sounds.',
      },
    ],
    exercises: [
      { kind: 'notes', label: 'Harmonics sound the notes of the open strings: find E, A, D, G and B everywhere', strings: [0, 1, 2, 3, 4, 5], naturalOnly: true, bpm: [60, 60] },
    ],
  },

  'GP-032': {
    intro:
      'Your tone comes from three places: your hands, your guitar’s pickups and your amp. Electric guitars have pickup selectors (neck = warm, bridge = bright), and amps shape the sound with gain and EQ. Learning a clean, a crunch and a lead tone covers most music.',
    steps: [
      'Play the same chord and single notes on every pickup position. Describe each sound in one word.',
      'Set the amp EQ flat: bass, mid and treble at 12 o’clock (5 out of 10). Gain low, volume at a comfortable level.',
      'Clean tone: low gain, neck or middle pickup. Adjust treble until chords sound clear but not harsh.',
      'Crunch tone: raise the gain until hard strums break up but soft playing is almost clean. Try the bridge pickup.',
      'Lead tone: more gain for sustain, a bit more mids so notes cut through, neck pickup for smooth solos or bridge for bite.',
      'Change one knob at a time and listen. Save or write down settings you like.',
      'Use the guitar’s volume knob: rolling it back cleans up a crunchy amp.',
    ],
    mistakes: [
      { mistake: 'Too much gain on everything.', fix: 'Gain hides mistakes and blurs chords. Use the least gain the music needs.' },
      { mistake: 'Scooping all the mids.', fix: 'Mids make a guitar audible in a band. Keep them around halfway or higher.' },
      { mistake: 'Changing many settings at once.', fix: 'One knob at a time, then play the same phrase to compare.' },
    ],
    tips: [
      'Acoustic players: tone comes from where and how you pick, string type and the room.',
      'A tuner and a small amp with built-in effects is all you need for years.',
      'The Guitar Knowledge Library covers pickups, amps and effects in detail.',
    ],
    diagrams: [
      { type: 'anatomy', caption: 'Pickups (neck and bridge), the pickup selector and the volume and tone knobs shape your sound before the amp.' },
      { type: 'strum', pattern: 'D> - D U X U D U', caption: 'A test pattern: play it with your clean, crunch and lead settings and compare.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Tone test: strum with each pickup and amp setting', level: 3, bpm: [80, 110] },
      { kind: 'scale', label: 'Lead tone test: A minor pentatonic', scale: 'minor-pent', root: 'A', level: 1, bpm: [70, 100] },
    ],
  },

  'GP-033': {
    intro:
      'Ear training connects what you hear to what you play. Recognising intervals and chord qualities (major, minor, diminished, augmented) lets you work out songs by ear, play with others and improvise. Ten focused minutes a day makes a huge difference within a few weeks.',
    steps: [
      'Use an ear-training app (or a friend) to play random intervals. Name each one before checking.',
      'Link every interval to the start of a song you know. Make your own list in “My notes”.',
      'Sing intervals: play a note, sing the interval above, then check on the guitar.',
      'Chord quality: major sounds bright and stable, minor sad or serious, diminished tense and unstable, augmented dreamy and unresolved.',
      'Play the four chords below on the same root (A) and listen to the differences.',
      'Track your score daily until you reach 90% on intervals and chord quality.',
    ],
    mistakes: [
      { mistake: 'Guessing fast without listening.', fix: 'Sing the interval back in your head before you answer.' },
      { mistake: 'Practising only ascending intervals.', fix: 'Mix ascending, descending and harmonic (played together).' },
      { mistake: 'Long, irregular sessions.', fix: 'Ten minutes daily is far more effective than an hour once a week.' },
    ],
    tips: [
      'Start with just two intervals (perfect 4th and 5th) and add one at a time.',
      'Chord quality is easiest to hear with the chord arpeggiated slowly, then strummed.',
      'Fretwise’s roadmap lists ear training as a future feature; for now, apps and the chord boxes here work well.',
    ],
    diagrams: [
      box('A', [null, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0], 'Major: bright and stable.'),
      box('Am', [null, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0], 'Minor: darker; one note (the 3rd) is a fret lower.'),
      box('Adim', [null, 0, 1, 2, 1, null], [0, 0, 1, 3, 2, 0], 'Diminished: tense. Both the 3rd and the 5th are lowered.'),
      box('Aaug', [null, 0, 3, 2, 2, 1], [0, 0, 4, 2, 3, 1], 'Augmented: dreamy and unresolved. The 5th is raised.'),
    ],
    exercises: [
      { kind: 'scale', label: 'Sing then play: the major scale in A', scale: 'ionian', root: 'A', level: 1, bpm: [60, 80] },
    ],
  },
}

export default content
