// Stage 1 · First Steps. Lesson content for GP-001 … GP-008.
// All tabs here are original exercises written for Fretwise.

import type { StepContent } from '../types'

const SPIDER = `
e|-----------------|-----------------|---------1-2-3-4-|
B|-----------------|-----------------|-1-2-3-4---------|
G|-----------------|---------1-2-3-4-|-----------------|
D|-----------------|-1-2-3-4---------|-----------------|
A|---------1-2-3-4-|-----------------|-----------------|
E|-1-2-3-4---------|-----------------|-----------------|`

const READING_RIFF = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|-----------------|-0-2-3-2-0-------|
E|-0-0-3-0-5-3-2-0-|-------------3---|`

const RIFF_A = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|-----------------|-----------------|
E|-0-0-3-0-5-0-3-2-|-0-0-3-0-5-7-5-3-|`

const RIFF_B = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|-0-0-3-2-0-0-----|-0-0-3-5-3-2-0---|
E|-------------3-2-|-----------------|`

const RIFF_C = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|---------0-2-----|-----------------|
A|-----0-2-----2-0-|-------0---------|
E|-0-3-------------|-3-0-3---3---0---|`

const content: Record<string, StepContent> = {
  'GP-001': {
    intro:
      'Before you play a note, get to know the instrument. Every lesson, video and guitar tech will use the names of the parts, and a guitar that is strung and set up properly is far easier to play. This step covers the parts of the guitar, the six strings, picks, and how to change a set of strings yourself.',
    steps: [
      'Hold the guitar in front of you and point to each part in the diagram, saying its name out loud: headstock, tuners, nut, neck, frets, fret markers, body, bridge, saddle (and pickups, knobs and output jack on an electric).',
      'Learn the open strings from thickest to thinnest: E A D G B E (6th string to 1st). A sentence helps: “Eddie Ate Dynamite, Good Bye Eddie.”',
      'Look at your strings: steel strings on an acoustic or electric, nylon on a classical. Never put steel strings on a classical guitar: the tension can damage it.',
      'Restring one set: loosen and remove one old string at a time, thread the new one through the bridge, pull it up to the tuner leaving about two tuner-posts of slack, and wind it so the string wraps downwards and inwards.',
      'Stretch each new string gently along its length and retune. New strings go flat several times before they settle.',
      'Try three pick thicknesses: thin (about 0.5 mm), medium (about 0.7 mm) and heavy (1 mm or more). Strum and pick single notes with each; keep the one that feels most controlled.',
      'Fit a strap (even if you sit) and check both ends are secure on the strap buttons before you stand up.',
    ],
    mistakes: [
      { mistake: 'Taking all six strings off at once.', fix: 'Change one string at a time so the neck keeps its tension and you always have a neighbouring string to copy.' },
      { mistake: 'Too few or too many winds on the tuner post.', fix: 'Aim for 2–3 neat wraps on the wound strings and 4–5 on the plain strings, each wrap going below the previous one.' },
      { mistake: 'Picking the thinnest pick because it “feels easier”.', fix: 'Thin picks flap on single notes. A medium pick is a good all-rounder while you learn both strumming and picking.' },
    ],
    tips: [
      'Write the date you changed strings inside the case. Most players restring every 1–3 months, or when the strings sound dull or look dark.',
      'Wipe the strings with a dry cloth after playing; they will last much longer.',
      'Buy a pack of picks: they disappear. Keep one stuck between the strings at the headstock.',
    ],
    diagrams: [
      { type: 'anatomy', caption: 'The parts of an electric guitar. Acoustic guitars have the same neck and headstock, with a sound hole instead of pickups.' },
      {
        type: 'fretboard',
        notes: ['6:0:E', '5:0:A', '4:0:D', '3:0:G', '2:0:B', '1:0:E'],
        caption: 'The open strings, 6th (thickest, low E) to 1st (thinnest, high E). Click a dot to hear it.',
      },
      { type: 'hand', view: 'pick-grip', caption: 'Hold the pick between the pad of your thumb and the side of your index finger, with only the tip showing.' },
    ],
    exercises: [
      { kind: 'picking', label: 'Test your pick: a slow chromatic warm-up', pattern: 'chromatic', level: 1, bpm: [50, 70] },
    ],
  },

  'GP-002': {
    intro:
      'An out-of-tune guitar makes even perfect playing sound wrong, so tune every single time you pick it up. Start with an electronic tuner, then learn to tune by ear with the 5th-fret method and harmonics. Tuning by ear trains your ear to hear tiny differences in pitch, a skill you will use for the rest of your playing life.',
    steps: [
      'With a clip-on tuner or app, pluck the low E string and watch the display. If the note is flat (too low), tighten the string; if sharp (too high), loosen it.',
      'Always tune up to the note: if you overshoot, drop below it and come back up. The string holds its pitch better this way.',
      'Tune all six strings to E A D G B E, then check them all again: changing one string slightly changes the tension on the others.',
      '5th-fret method: with the low E in tune, press the 5th fret of the low E. That note is A, so tune the open A string until it matches.',
      'Repeat up the neck: 5th fret of A = open D, 5th fret of D = open G, 4th fret of G = open B (the one exception!), 5th fret of B = open high E.',
      'Listen for “beats”: when two notes are almost the same, you hear a slow wobble. Turn the tuner slowly until the wobble disappears.',
      'Harmonics: touch the low E string lightly (do not press) right above the 5th fret wire and pick it; then do the same on the A string over the 7th fret. Both ring the same note: match them.',
    ],
    mistakes: [
      { mistake: 'Turning the wrong tuner and snapping a string.', fix: 'Follow the string from the nut to its tuner with your finger before you turn, and turn slowly while the note rings.' },
      { mistake: 'Tuning a string while it is not ringing.', fix: 'Keep the note sounding as you turn so you can hear (and see) the pitch move.' },
      { mistake: 'Forgetting the B string uses the 4th fret.', fix: 'G to B is a smaller gap than the other strings. Say “four for B” every time you reach it.' },
    ],
    tips: [
      'Clip-on tuners read vibration, so they work even in a noisy room.',
      'Check that your tuner is set to A = 440 Hz, the standard reference pitch.',
      'After two weeks, tune by ear first and use the tuner only to check. Time yourself: the goal is under 3 minutes.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:5:A', '5:0:A', '5:5:D', '4:0:D', '4:5:G', '3:0:G', '3:4:B', '2:0:B', '2:5:E', '1:0:E'],
        frets: [0, 5],
        caption: 'The 5th-fret method: each fretted note matches the next open string. Note the 4th fret on the G string for the B.',
      },
      {
        type: 'fretboard',
        notes: ['6:5:E', '5:7:E', '5:5:A', '4:7:A', '4:5:D', '3:7:D'],
        frets: [5, 7],
        caption: 'Harmonic pairs: touch lightly over the 5th fret of one string and the 7th fret of the next. The pair should sound identical.',
      },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Tuning check: an in-tune E and Em sound smooth', chords: ['E', 'Em'], beatsPerChord: 4, bpm: [60, 70] },
    ],
  },

  'GP-003': {
    intro:
      'Good posture and relaxed hands are what let you practise for an hour without pain, and play fast later without fighting your own body. The goal is simple: a straight back, loose shoulders, a straight wrist and only as much grip as each note needs.',
    steps: [
      'Sit on a chair without arms, near the front edge, feet flat. Rest the guitar’s waist on your right leg (left leg for left-handers or classical position) with the back of the body against your torso.',
      'Angle the neck slightly upwards, with the headstock about level with your shoulder. Do not tilt the guitar back to look at the fretboard; lean your head a little instead.',
      'Rest your picking forearm on the top edge of the body so your hand falls naturally over the strings near the sound hole or pickups.',
      'Hold the pick between the pad of the thumb and the side of the index finger. Curl the other fingers loosely; only 2–3 mm of the pick should show.',
      'Place your fretting thumb on the back of the neck, roughly behind the middle finger. Keep a small gap between your palm and the neck.',
      'Look in a mirror: are your shoulders level and relaxed, is your fretting wrist only gently bent?',
      'Every 5 minutes, stop, drop both hands to your sides and shake them out for a few seconds.',
    ],
    mistakes: [
      { mistake: 'Squeezing the neck with the thumb like a clamp.', fix: 'Press the string just hard enough for a clear note. Practise lifting the thumb off the neck for a moment: if the note still rings, you were squeezing too hard.' },
      { mistake: 'Hunching over to see the fretboard.', fix: 'Glance down by tilting your head, not your whole back. Over time you will feel the frets without looking.' },
      { mistake: 'A sharply bent fretting wrist.', fix: 'Bring your elbow a little closer to your body and the neck slightly higher; this straightens the wrist.' },
    ],
    tips: [
      'Pain is a stop sign. A little fingertip soreness in the first weeks is normal; pain in the wrist, thumb or shoulder is not.',
      'Use a strap even sitting down: it keeps the guitar in the same place every time.',
      'Breathe out and drop your shoulders before every exercise.',
    ],
    diagrams: [
      { type: 'hand', view: 'posture-sitting', caption: 'Seated posture: guitar on the leg, body against your torso, neck angled slightly up, shoulders relaxed.' },
      { type: 'hand', view: 'thumb-behind-neck', caption: 'Fretting hand: thumb behind the neck, fingers arched so the tips come straight down.' },
      { type: 'hand', view: 'wrist', caption: 'Keep the wrist straight and relaxed. A sharp bend causes strain over time.' },
    ],
    exercises: [
      { kind: 'picking', label: 'Relaxed chromatic: check your posture every repeat', pattern: 'chromatic', level: 1, bpm: [50, 70] },
    ],
  },

  'GP-004': {
    intro:
      'The “spider” is the classic first finger exercise: frets 1 to 4 on every string, one finger per fret. It teaches your fingers to land in the right place, press only as hard as needed and make every note ring cleanly. Five minutes a day builds the strength and accuracy every chord and riff depends on.',
    steps: [
      'Put your index finger (1) on fret 1 of the low E string, middle (2) on fret 2, ring (3) on fret 3 and pinky (4) on fret 4. This is one finger per fret.',
      'Press with the very tip of each finger, just behind the fret wire, not in the middle of the fret.',
      'Set the metronome to 60 BPM. Play one note per click: fret 1, 2, 3, 4 on the low E, then move to the A string and repeat, across all six strings.',
      'Use alternate picking: down, up, down, up.',
      'Leave each finger down after it plays (on the same string) until you need it on the next string. This builds independence.',
      'Listen to every note: if one buzzes, stop, move that finger closer to the fret and press a little more.',
      'When it is clean 3 times in a row, try the way back down: high e to low E, 4-3-2-1.',
    ],
    mistakes: [
      { mistake: 'Fingers flying far off the strings between notes.', fix: 'Keep each finger hovering just above its fret. Small movements are faster and more accurate.' },
      { mistake: 'Buzzing notes from pressing in the middle of the fret.', fix: 'Move the fingertip until it is right behind the fret wire; you will need much less pressure there.' },
      { mistake: 'Rushing to a faster tempo.', fix: 'Clean first, fast later. Stay at 60 BPM until every note rings three times in a row.' },
    ],
    tips: [
      'If frets 1–4 are a stretch, start at frets 5–8, where the frets are closer together, and move down over time.',
      'Keep your fingernails short on the fretting hand.',
      'Say the finger numbers out loud for the first few days. It helps your brain connect each finger to its fret.',
    ],
    diagrams: [
      { type: 'picking', tab: SPIDER, picks: 'D U', caption: 'The spider: one finger per fret on every string, alternate picking (D = down, U = up).' },
      { type: 'hand', view: 'fingertip', caption: 'Press just behind the fret wire. Far from the fret, the note buzzes.' },
    ],
    exercises: [
      { kind: 'picking', label: 'Spider permutations: 1-2-3-4 and its variations', pattern: 'spider', level: 1, bpm: [60, 80] },
      { kind: 'picking', label: 'Chromatic run across all strings', pattern: 'chromatic', level: 1, bpm: [60, 90] },
    ],
  },

  'GP-005': {
    intro:
      'Tab (tablature) and chord diagrams are how guitar music is written down for guitarists. Tab shows which fret to play on which string, and chord boxes show where to put your fingers for a chord. Once you can read both, every lesson, songbook and website opens up.',
    steps: [
      'Tab has six lines, one per string. The top line is the thinnest string (high e) and the bottom line is the thickest (low E), as if you are looking down at the guitar on your lap.',
      'Numbers are frets: 0 is the open string, 3 means press the 3rd fret. Read left to right like text.',
      'Numbers stacked vertically are played at the same time (a chord or double stop).',
      'Letters show techniques: h = hammer-on, p = pull-off, / and \\ = slides, b = bend, ~ = vibrato, x = muted note, PM = palm mute.',
      'A chord box is the neck standing upright: vertical lines are strings (low E on the left), horizontal lines are frets, and the thick line at the top is the nut.',
      'Dots show where to press, and numbers (1–4) say which finger. O above a string = play it open; X = do not play it.',
      'Play the riff below from the tab, slowly. Then pick any short riff you know and write it down as tab yourself.',
    ],
    mistakes: [
      { mistake: 'Reading the tab upside-down (top line = low E).', fix: 'Remember: the top line is the string closest to the floor when you play, the high e.' },
      { mistake: 'Treating a fret number like a finger number.', fix: 'In tab, numbers are frets. In chord boxes, the numbers in the dots are fingers.' },
      { mistake: 'Strumming strings marked X in a chord box.', fix: 'Start the strum from the lowest string that is not marked X.' },
    ],
    tips: [
      'Basic tab does not show rhythm. Listen to the music to hear how long each note lasts.',
      'Click the play buttons in Fretwise: hearing the tab while you read it is the fastest way to connect the two.',
      'The songs in “Apply it” are famous single-note riffs. Find them in a licensed songbook or a lesson and read them as tab.',
    ],
    diagrams: [
      { type: 'tab', tab: READING_RIFF, caption: 'An original reading exercise on the two lowest strings. Say the fret and string for each note before playing it.' },
      { type: 'chord', name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], caption: 'E minor: middle finger on the A string 2nd fret, ring finger on the D string 2nd fret. All six strings ring.' },
      { type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0], caption: 'C major: the X means do not play the low E string; start the strum on the A string.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Read two chord boxes, then switch Em ↔ C', chords: ['Em', 'C'], beatsPerChord: 4, bpm: [50, 70] },
    ],
  },

  'GP-006': {
    intro:
      'Timing is what makes music feel like music. A metronome gives you a perfectly steady click to practise against, so you learn to place every note exactly on the beat. Players who practise with a click sound tight and confident; players who never do tend to rush and drag without noticing.',
    steps: [
      'Set the metronome to 60 BPM (one click per second) with 4 beats per bar.',
      'Clap on every click and count out loud: “1, 2, 3, 4”. Your clap should hide the click completely.',
      'Pick the open low E string on every click (quarter notes), still counting out loud.',
      'Now count “1 & 2 & 3 & 4 &” and pick on the numbers only. The “&” is exactly halfway between clicks.',
      'Then pick only on the “&”s, the off-beats. This is harder: keep your hand moving down on the numbers and up on the “&”s, and only hit the strings on the way up.',
      'Hold each exercise for 2 minutes without losing the click, then repeat at 80 and 100 BPM.',
    ],
    mistakes: [
      { mistake: 'Speeding up without noticing.', fix: 'If you stop hearing the click, you are playing on top of it, which is good, or you have drifted. Stop and restart with a count-in.' },
      { mistake: 'Counting silently.', fix: 'Count out loud. It feels silly, but it locks the count into your body much faster.' },
      { mistake: 'Only practising with the click on easy material.', fix: 'Use the metronome for every exercise in this course, starting slow enough that you never miss.' },
    ],
    tips: [
      'Tap your foot on the beat; it becomes your internal metronome.',
      'Try setting the click to beats 2 and 4 only (like a drummer’s snare) once 1-2-3-4 feels easy.',
      'The metronome in the bottom-right corner works on every page of Fretwise.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'xxxx', caption: 'Quarter notes: one note on every click, counted “1 2 3 4”.' },
      { type: 'rhythm', grid: 'x-x-x-x-', caption: 'Eighth-note count, playing on the numbers only: “1 & 2 & 3 & 4 &”.' },
      { type: 'rhythm', grid: '-x-x-x-x', caption: 'Off-beats: play only on the “&”s. Keep counting the numbers in your head.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Read and clap one bar', level: 1, bpm: [60, 100] },
      { kind: 'rhythm', label: 'Eighth notes and off-beats', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-007': {
    intro:
      'Single-note riffs on the low strings are the most fun way to put your first skills together: reading tab, clean fretting, timing and picking. Start with all downstrokes for a strong, even sound, then switch to alternate picking (down-up), which you will need for anything faster.',
    steps: [
      'Learn Riff A slowly, using only downstrokes. Say the fret numbers as you play them.',
      'Use one finger per fret: fret 2 with the middle finger, fret 3 with the ring finger, fret 5 with the pinky (or ring finger, shifting up).',
      'Mute the strings you are not playing by resting the side of your picking hand lightly near the bridge.',
      'When Riff A is clean at 70 BPM, play it again with alternate picking: down, up, down, up.',
      'Learn Riffs B and C the same way: downstrokes first, then alternate picking.',
      'Play each riff 4 times in a row without stopping, then without looking at the tab.',
      'Finally, learn the songs in “Apply it” from a lesson or songbook and play along with the recordings.',
    ],
    mistakes: [
      { mistake: 'Big, loose picking movements.', fix: 'Move the pick only a few millimetres past the string. Small motions are faster and more accurate.' },
      { mistake: 'Hitting neighbouring strings.', fix: 'Rest the picking hand on the bridge for a reference point, and anchor your eyes on the string you are playing.' },
      { mistake: 'Losing the alternate pattern after a string change.', fix: 'Keep the hand moving down-up like a pendulum even when you change strings. Practise just the two notes around the string change.' },
    ],
    tips: [
      'Downstrokes give a heavier, punchier sound; alternate picking gives speed. Good players choose deliberately.',
      'Record yourself on your phone: you will hear timing problems you do not notice while playing.',
      'Make up your own riff using only frets 0, 3 and 5 on the low E string.',
    ],
    diagrams: [
      { type: 'picking', tab: RIFF_A, picks: 'D', caption: 'Riff A (original): all downstrokes on the low E string.' },
      { type: 'picking', tab: RIFF_B, picks: 'D U', caption: 'Riff B (original): alternate picking across the A and low E strings.' },
      { type: 'picking', tab: RIFF_C, picks: 'D U', caption: 'Riff C (original): climbs across three strings and back down.' },
    ],
    exercises: [
      { kind: 'picking', label: 'Alternate-picking bursts', pattern: 'alternate', level: 1, bpm: [60, 100] },
    ],
  },

  'GP-008': {
    intro:
      'Knowing the note names on the two lowest strings is the key to the whole fretboard: the roots of power chords, barre chords and most bass lines sit on strings 6 and 5. The musical alphabet has only seven letters, A to G, and two simple rules tell you where every note is.',
    steps: [
      'The musical alphabet is A B C D E F G, then it starts again at A.',
      'Most neighbouring letters are two frets apart (a whole step). The two exceptions are B–C and E–F, which are only one fret apart (a half step).',
      'On the low E string: open = E, 1 = F, 3 = G, 5 = A, 7 = B, 8 = C, 10 = D, 12 = E again (an octave up).',
      'On the A string: open = A, 2 = B, 3 = C, 5 = D, 7 = E, 8 = F, 10 = G, 12 = A.',
      'Play each string from fret 0 to 12 saying every natural note name out loud as you play it.',
      'Then add the sharps and flats: the fret between two natural notes is the sharp of the lower one or the flat of the upper one (fret 2 on the low E is F♯ or G♭).',
      'Use the fretboard quiz below until you can find any natural note on strings 6 and 5 in under 3 seconds.',
    ],
    mistakes: [
      { mistake: 'Forgetting there is no note between B and C or between E and F.', fix: 'Say “B–C and E–F are neighbours” every time you practise. They are the only two letter pairs one fret apart.' },
      { mistake: 'Counting up from the open string every time.', fix: 'Memorise landmarks: fret 5 and fret 12 on each string, then find notes from the nearest landmark.' },
      { mistake: 'Learning only the sharp names.', fix: 'Each in-between note has two names (F♯ = G♭). Practise both; keys decide which one is used.' },
    ],
    tips: [
      'The fret markers help: on the low E string, the markers at 3, 5, 7 and 12 are G, A, B and E.',
      'Fret 12 is the octave: everything repeats from there, so learning frets 0–12 covers the whole neck.',
      'Two minutes of the quiz every day beats twenty minutes once a week.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['6:0:E*', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E*', '5:0:A', '5:2:B', '5:3:C', '5:5:D', '5:7:E', '5:8:F', '5:10:G', '5:12:A'],
        caption: 'Natural notes on the low E (6th) and A (5th) strings. The E notes are highlighted: the open string and its octave at fret 12.',
      },
    ],
    exercises: [
      { kind: 'notes', label: 'Natural notes on the low E string', strings: [0], naturalOnly: true, bpm: [60, 60] },
      { kind: 'notes', label: 'Natural notes on strings 6 and 5', strings: [0, 1], naturalOnly: true, bpm: [60, 60] },
      { kind: 'notes', label: 'All notes (sharps and flats too) on strings 6 and 5', strings: [0, 1], naturalOnly: false, bpm: [60, 60] },
    ],
  },
}

export default content
