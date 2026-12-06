// Stage 7 · Technique Expansion & Styles. Lesson content for GP-077 … GP-093.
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

const BURST = `
e|-------5-7-8-7-5-|-----------------|
B|-5-6-8-----------|-8-6-5-------5-6-|
G|-----------------|-------7-5-7-----|
D|-----------------|-----------------|
A|-----------------|-----------------|
E|-----------------|-----------------|`

const SWEEP = `
e|-------12-------.-------12-------.-|-------------12-h17-p12-------------.-|
B|----13----13---------13----13------|----------13------------13------------|
G|-14----------14---14----------14---|-------14------------------14---------|
D|-----------------------------------|----14------------------------14------|
A|-----------------------------------|-12------------------------------12---|
E|-----------------------------------|--------------------------------------|`

const HYBRID = `
e|-----------------|-----------------|
B|---5---5---5---5-|-----------5-----|
G|-4---4---6---6---|---6---6---6-----|
D|-----------------|-7---7---x-------|
A|-----------------|---------------0-|
E|-----------------|-----------------|`

const SKIP = `
e|----------------12-------|-------------------------|
B|----------13-------13----|----------------13-------|
G|----14-------14-------14-|----------14-------14----|
D|-------14----------------|----15-------15-------15-|
A|-12----------------------|-------15----------------|
E|-------------------------|-13----------------------|`

const LEGATO_3NPS = `
e|---------------------------------|---------------------------------|
B|---------------------------------|---------------------------------|
G|-------------------------5-h7-h9-|-9-p7-p5-------------------------|
D|-----------------5-h7-h9---------|---------9-p7-p5-----------------|
A|---------5-h7-h8-----------------|-----------------8-p7-p5---------|
E|-5-h7-h8-------------------------|-------------------------8-p7-p5-|`

const TAPPING = `
e|---------------------|---------------------|---------------------|-------------------|
B|-13-p5-h10-13-p5-h10-|-13-p6-h10-13-p6-h10-|-15-p8-h12-15-p8-h12-|-12-p5-h9-12-p5-h9-|
G|---------------------|---------------------|---------------------|-------------------|
D|---------------------|---------------------|---------------------|-------------------|
A|---------------------|---------------------|---------------------|-------------------|
E|---------------------|---------------------|---------------------|-------------------|`

const TREMOLO = `
e|-12-12-12-12-12-12-12-12-|-10-10-10-10-8-8-8-8-|
B|-------------------------|---------------------|
G|-------------------------|---------------------|
D|-------------------------|---------------------|
A|-------------------------|---------------------|
E|-------------------------|---------------------|`

const GALLOP = `
PM --------------------------------    ------  ------  ------  ------
e|---.-------.-------.-------.-----|---.-------.-------.-------.-----|
B|---------------------------------|---------------------------------|
G|---------------------------------|---------------------------------|
D|---------------------------------|---------------------------------|
A|---------------------------------|-5-------7-------8-------7-------|
E|-0---0-0-0---0-0-0---0-0-0---0-0-|-3---0-0-5---0-0-6---0-0-5---0-0-|`

const PEDAL_POINT = `
e|-13-12-10-12-8-12-7-12-|-5-12-4-12-5-12-7-12-|
B|-----------------------|---------------------|
G|-----------------------|---------------------|
D|-----------------------|---------------------|
A|-----------------------|---------------------|
E|-----------------------|---------------------|`

const PINCH = `
e|------------------|
B|------------------|
G|------------------|
D|-7-7-5-7-9---9~---|
A|------------------|
E|------------------|`

const content: Record<string, StepContent> = {
  'GP-077': {
    intro:
      'Speed comes from efficient motion, not effort. The fastest way to build alternate-picking speed is short bursts slightly faster than comfortable, followed by rest, while keeping the pick angle and the motion small. Track your tempo every week so you can see the progress.',
    steps: [
      'Find your clean speed: the fastest tempo where the burst below is perfectly even, 16th notes.',
      'Play a 4-note burst (one beat) at 10–15 BPM above that speed, then stop. Rest, repeat.',
      'Extend to 8 notes, then a full bar, as each burst becomes clean.',
      'Watch your pick: angle it slightly (the edge, not the flat face, meets the string), and keep the motion to a few millimetres.',
      'Notice string changes: the pick should “escape” the string on the side you are moving towards. Practise just those crossings.',
      'Log your clean tempo weekly in My notes.',
    ],
    mistakes: [
      { mistake: 'Practising only at maximum speed.', fix: 'Alternate fast bursts with slow, perfect repetitions. Both build speed.' },
      { mistake: 'Tensing the arm to go faster.', fix: 'Speed needs relaxation. If you tense up, drop 10 BPM.' },
      { mistake: 'Hands out of sync.', fix: 'Play slowly and listen for each note starting exactly when it is picked.' },
    ],
    tips: [
      'Downward pick slant (the pick tilted towards the floor) makes escaping on upstrokes easier, and vice versa.',
      'Anchoring lightly on the bridge or a finger on the body can steady the hand.',
      'The practice engine’s picking mode has endless bursts at every level.',
    ],
    diagrams: [{ type: 'picking', tab: BURST, picks: 'D U', perBeat: 4, beatsPerBar: 2, caption: 'A-minor burst (original), 16th notes with strict alternate picking.' }],
    exercises: [
      { kind: 'picking', label: 'Alternate-picking bursts', pattern: 'alternate', level: 4, bpm: [90, 120] },
      { kind: 'picking', label: 'Chromatic speed', pattern: 'chromatic', level: 4, bpm: [90, 120] },
    ],
  },

  'GP-078': {
    intro:
      'Economy picking uses one sweeping stroke when crossing to the next string in the same direction, instead of strict down-up. Taken to its limit, it becomes sweep picking: a single smooth stroke across several strings, one note per string, for lightning-fast arpeggios. The difficulty is not speed but muting: each note must stop as the next one starts.',
    steps: [
      'Three-string sweep: play the A minor shape on strings 3-2-1 (tab, first bar) with one slow downstroke, letting the pick “fall” through the strings.',
      'Lift each fretting finger right after its note sounds so the notes do not ring together like a chord.',
      'Come back up with one upstroke.',
      'Five-string sweep: the second bar, from the A string. The top note uses a hammer-on and pull-off.',
      'Mute with both hands: the picking-hand palm on the lower strings, fretting fingers rolling off.',
      'Practise at 60 BPM in triplets and only raise the tempo when every note is separate.',
    ],
    mistakes: [
      { mistake: 'Notes ringing together into a chord.', fix: 'Roll or lift each finger off as soon as the next note is picked.' },
      { mistake: 'Picking each note separately, so it is not a sweep.', fix: 'Think of one continuous push of the pick through the strings.' },
      { mistake: 'Rushing the turnaround at the top.', fix: 'Practise only the top three notes until the direction change is smooth.' },
    ],
    tips: [
      'Practise sweeps with distortion and clean: distortion exposes ringing notes.',
      'Rolling a single finger across two strings at the same fret is the hardest part. Isolate it.',
      'Economy picking also helps in scale runs whenever you change string in the same direction.',
    ],
    diagrams: [{ type: 'picking', tab: SWEEP, picks: 'D D D U U - D D D U U - D D D D D - - U U U U -', perBeat: 3, caption: 'A minor sweeps (original): three strings, then five strings with a hammer-on and pull-off at the top.' }],
    exercises: [{ kind: 'picking', label: 'Alternate and economy bursts', pattern: 'alternate', level: 3, bpm: [60, 80] }],
  },

  'GP-079': {
    intro:
      'Hybrid picking uses the pick and the free fingers of the picking hand together: pick on the lower strings, middle and ring fingers on the higher strings. It lets you play wide intervals cleanly, pluck chords with snap, and play “chicken pickin’”, the clucking, percussive country sound made by snapping strings with the fingers.',
    steps: [
      'Hold the pick normally. Rest the middle finger near the B string and the ring finger near the high e.',
      'Play the first bar: pick the G string, pluck the B string with the middle finger.',
      'Snap: hook the finger under the string slightly and let it snap against the fretboard. It should “pop”.',
      'Chicken pickin’: mute a string lightly with the fretting hand and snap it with a finger for a clucking sound (the x in the tab).',
      'Banjo roll: pick, middle, ring in a repeating three-note pattern across three strings.',
      'Play a country lick in time with snapped notes at 80 BPM, then faster.',
    ],
    mistakes: [
      { mistake: 'Plucking too softly with the fingers.', fix: 'Match the pick’s volume. Fingers can be louder than you think.' },
      { mistake: 'Curling the free fingers into the palm.', fix: 'Keep them relaxed and hovering just above the strings.' },
      { mistake: 'Snapping so hard the note goes sharp.', fix: 'Pull straight out from the body, not sideways along the string.' },
    ],
    tips: [
      'The bridge pickup with a compressed clean tone is the classic chicken-pickin’ sound.',
      'Hybrid picking makes string-skipping much easier (next step).',
      'In the tab, notes on the G and D strings are picked, notes on the B string are plucked.',
    ],
    diagrams: [
      { type: 'tab', tab: HYBRID, caption: 'Country hybrid lick in A (original): pick the lower note, pluck the higher one with the middle finger; the x is a snapped, muted cluck.' },
      { type: 'hand', view: 'fingerstyle', caption: 'Hybrid picking uses the same fingers as fingerstyle: m and a pluck the higher strings while the pick plays the lower ones.' },
    ],
    exercises: [{ kind: 'picking', label: 'String-crossing practice: pick the low notes, fingers on the high ones', pattern: 'string-skip', level: 3, bpm: [70, 100] }],
  },

  'GP-080': {
    intro:
      'String skipping jumps over a string between notes. It turns scales and arpeggios into wide, modern-sounding intervals, and it is a great test of picking accuracy. Crosspicking, from bluegrass, rolls the pick across three strings in a repeating pattern to sound like a banjo.',
    steps: [
      'Play the first bar of the tab slowly: an A minor arpeggio that skips strings, staying around fret 12.',
      'Use alternate picking. Watch the string you are aiming for, not the one you are leaving.',
      'Mute the skipped string with the fretting hand’s spare fingers.',
      'The second bar moves the same pattern to E minor-ish shapes a string lower.',
      'Crosspicking: pick strings 3-2-1 in a D-U-D pattern repeated, accenting the first note of each group.',
      'Build the arpeggio to 90 BPM in eighths.',
    ],
    mistakes: [
      { mistake: 'Hitting the skipped string.', fix: 'Make the picking motion slightly bigger on skips, and mute that string.' },
      { mistake: 'Picking motion getting big everywhere.', fix: 'Only the skip needs extra distance; keep other notes small.' },
      { mistake: 'Sloppy timing at the skip.', fix: 'Practise only the two notes around the skip with the metronome.' },
    ],
    tips: [
      'Hybrid picking (GP-079) makes skips easy: pick the low note, finger the high one.',
      'The famous intro in “Apply it” is a string-skipping pattern: notice how the intervals jump.',
      'The practice engine has a string-skipping mode at level 3 and above.',
    ],
    diagrams: [{ type: 'picking', tab: SKIP, picks: 'D U', caption: 'String-skipping arpeggios (original) around the 12th fret.' }],
    exercises: [{ kind: 'picking', label: 'String skipping', pattern: 'string-skip', level: 3, bpm: [70, 90] }],
  },

  'GP-081': {
    intro:
      'Legato means smooth and connected. On guitar it means playing mostly with hammer-ons and pull-offs, picking only the first note on each string, for a fluid, singing sound. Three-note-per-string scales are ideal for it, and “hammer-ons from nowhere” let you start a new string without picking at all.',
    steps: [
      'Play the first bar of the tab (A minor, 3 notes per string): pick only the first note on each string, hammer the other two.',
      'Keep every note the same volume. Hammer from a little height, right behind the fret.',
      'Descend (second bar): pick the first note on each string and pull off the next two.',
      'Hammer-on from nowhere: start a string with a hammer-on, without picking. The fretting finger alone must sound the note.',
      'Mute: the picking hand rests on the lower strings, and the fretting hand’s index lies lightly across the higher ones.',
      'Aim for one even octave of legato at 80 BPM, then extend it.',
    ],
    mistakes: [
      { mistake: 'The picked notes much louder than the legato ones.', fix: 'Pick softly and hammer firmly to balance them.' },
      { mistake: 'Open strings ringing during pull-offs.', fix: 'Mute the other strings with both hands. Legato is noisy without muting.' },
      { mistake: 'Pull-offs that only lift the finger.', fix: 'Pull slightly downwards to pluck the string as the finger leaves.' },
    ],
    tips: [
      'Gain helps legato sustain, but practise clean too to check evenness.',
      'Legato and picking sound different; good players mix both in one phrase.',
      'The pentatonic legato from Stage 4 is the same idea with two notes per string.',
    ],
    diagrams: [{ type: 'tab', tab: LEGATO_3NPS, perBeat: 3, caption: 'A minor 3-notes-per-string legato (original): hammer-ons up, pull-offs down.' }],
    exercises: [
      { kind: 'scale', label: 'A minor, 3 notes per string', scale: 'aeolian', root: 'A', level: 3, bpm: [60, 90] },
      { kind: 'picking', label: 'Finger strength permutations', pattern: 'spider', level: 3, bpm: [60, 100] },
    ],
  },

  'GP-082': {
    intro:
      'Two-hand tapping uses a finger of the picking hand to hammer notes on the fretboard, far beyond the reach of the fretting hand. Combined with pull-offs and hammer-ons, it creates fast, wide arpeggios on a single string: the tapping sound of 1980s rock and much modern instrumental guitar.',
    steps: [
      'Choose a tapping finger: the middle finger (so you can keep the pick) or the index.',
      'Fretting hand: index on fret 5 and ring on fret 10 of the B string.',
      'Tap: hammer the tapping finger onto fret 13 firmly, then pull it off slightly sideways, sounding the fret-5 note.',
      'Hammer the ring finger onto fret 10. That is one triplet: 13 (tap) – 5 (pull) – 10 (hammer). These are the notes of A minor.',
      'Loop it, then move through the progression in the tab: Am – F – G – E.',
      'Mute the other strings with the side of the picking hand and the fretting hand’s spare fingers.',
    ],
    mistakes: [
      { mistake: 'Weak tapped notes.', fix: 'Tap firmly with the fingertip right behind the fret, like a strong hammer-on.' },
      { mistake: 'Pull-off from the tap that does not sound the next note.', fix: 'Flick the tapping finger slightly down or up off the string.' },
      { mistake: 'Open strings ringing.', fix: 'Mute everything except the string you are tapping.' },
    ],
    tips: [
      'In the tab, the first note of each group (13, 15 or 12) is the tapped note.',
      'A little distortion makes tapped notes sustain.',
      'Tapped harmonics (next step) use the same motion over the 12th fret above a fretted note.',
    ],
    diagrams: [{ type: 'tab', tab: TAPPING, perBeat: 3, beatsPerBar: 2, caption: 'Tapped arpeggios on the B string (original): Am → F → G → E. The first note of each triplet is tapped.' }],
    exercises: [{ kind: 'rhythm', label: 'Lock tapped triplets to the click: count “1 trip let”', level: 3, bpm: [60, 90] }],
  },

  'GP-083': {
    intro:
      'Harmonics are bell-like overtones. Natural harmonics you know from Stage 3. Pinch harmonics (squeals) come from catching the string with the edge of your thumb right after the pick, producing a screaming high note: a staple of rock and metal. Artificial and tapped harmonics produce harmonics above any fretted note.',
    steps: [
      'Pinch harmonic: hold the pick so only a tiny tip sticks out past the thumb.',
      'Pick down on a fretted note (D string, fret 7) and let the side of the thumb brush the string immediately after.',
      'Move the picking spot between the neck pickup and the bridge until the squeal appears. Each note has sweet spots.',
      'Add vibrato to make the harmonic scream.',
      'Tapped harmonic: fret a note, then tap sharply on the fret wire exactly 12 frets higher and release.',
      'Artificial harmonic: touch lightly 12 frets above the fretted note with the index of the picking hand and pluck with the thumb or ring finger.',
    ],
    mistakes: [
      { mistake: 'Too much pick showing.', fix: 'Choke up on the pick so the thumb is almost touching the string as the pick strikes.' },
      { mistake: 'Always picking in the same place.', fix: 'The sweet spot moves with each note and fret. Slide the picking hand slowly while repeating.' },
      { mistake: 'Tapped harmonics behind the fret.', fix: 'Tap exactly on the fret wire, and release quickly.' },
    ],
    tips: [
      'Pinch harmonics are much easier with gain and the bridge pickup.',
      'Dig in: a firm pick attack helps.',
      'The tab marks the notes to try as pinch harmonics; play them normally first.',
    ],
    diagrams: [
      { type: 'tab', tab: PINCH, caption: 'Riff for pinch harmonics (original): try a squeal on the last note, with vibrato.' },
      { type: 'hand', view: 'pick-grip', caption: 'For pinch harmonics, choke up so just a sliver of pick shows past the thumb.' },
    ],
    exercises: [{ kind: 'scale', label: 'A minor pentatonic: try a pinch harmonic on every note', scale: 'minor-pent', root: 'A', level: 2, bpm: [60, 90] }],
  },

  'GP-084': {
    intro:
      'Expressive devices beyond the fingers: the whammy (tremolo) bar bends the pitch of everything at once, volume swells fade notes in like a violin or synth pad, and tremolo picking repeats one note as fast as possible for a shimmering or aggressive sustain.',
    steps: [
      'Whammy dive: play a note and push the bar down slowly; let it return. Then a quick dip for vibrato.',
      'Flutter: flick the bar so it vibrates on its own (on a floating bridge).',
      'Volume swell: turn the guitar’s volume to zero, pick a note, then roll the volume up smoothly with the little finger.',
      'Tremolo picking: pick one note in fast, even 16ths or faster, with a loose wrist (tab).',
      'Change notes while tremolo picking, keeping the picking motion constant.',
      'Use each effect in a short solo: a swell intro, a tremolo-picked melody and a whammy-bar ending.',
    ],
    mistakes: [
      { mistake: 'Going out of tune after using the bar.', fix: 'A well set up bridge returns to pitch. Stretch new strings well and lubricate the nut.' },
      { mistake: 'Swells that start with a click.', fix: 'Pick with the volume fully off; only bring the volume up after the attack.' },
      { mistake: 'Uneven tremolo picking.', fix: 'Practise it with the metronome in 16ths, then 32nds; relaxation is key.' },
    ],
    tips: [
      'No whammy bar? Volume swells and tremolo picking work on any guitar.',
      'Swells with a long delay or reverb create ambient pads.',
      'Tremolo picking is common in surf rock, metal and post-rock.',
    ],
    diagrams: [
      { type: 'picking', tab: TREMOLO, picks: 'D U', perBeat: 4, beatsPerBar: 2, caption: 'Tremolo picking (original): even 16ths on one note, then moving the melody.' },
      { type: 'anatomy', caption: 'The volume knob is used for swells; the tremolo bar (if your guitar has one) mounts at the bridge.' },
    ],
    exercises: [{ kind: 'picking', label: 'Fast, even picking', pattern: 'alternate', level: 4, bpm: [90, 140] }],
  },

  'GP-085': {
    intro:
      'Metal rhythm guitar depends on tight, consistent down-picking, endurance and precise palm muting. The gallop rhythm (one eighth plus two sixteenths: “da-da-dum”) drives countless metal riffs. The goal is two minutes of relentless, even downstrokes at 160 BPM.',
    steps: [
      'Palm-mute the low E and play steady downstrokes in 8ths at 120 BPM for one minute. Stay relaxed.',
      'Raise the tempo in 5 BPM steps over the weeks towards 160 BPM.',
      'Learn the gallop: “ONE-and-a” as an eighth then two sixteenths. Clap the grid first.',
      'Play the gallop riff in the tab: palm-muted gallops with power-chord accents.',
      'For gallops, use down-up-down or all downstrokes; try both.',
      'Add chromatic riffs: walk power chords up and down by one fret.',
    ],
    mistakes: [
      { mistake: 'A tense arm that tires after 30 seconds.', fix: 'Pick from the wrist, keep the shoulder down, and breathe. Endurance grows with relaxed repetition.' },
      { mistake: 'Gallops that sound like triplets.', fix: 'The first note is twice as long as the next two. Count “1 e & a” and play on 1, &, a.' },
      { mistake: 'Inconsistent palm-mute pressure.', fix: 'Keep the palm in one spot and check that every note sounds the same.' },
    ],
    tips: [
      'Many classic metal songs use all downstrokes even at high tempos: it is about stamina.',
      'Tighter gain (not more gain) sounds heavier and clearer.',
      'Record yourself: timing drift is obvious on playback.',
    ],
    diagrams: [
      { type: 'tab', tab: GALLOP, perBeat: 4, caption: 'Gallop riff (original): palm-muted 16th-note gallops on the low E with power-chord accents.' },
      { type: 'rhythm', grid: 'x-xxx-xxx-xxx-xx', caption: 'The gallop rhythm: one eighth note and two sixteenths, repeated.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Down-picking endurance: hit every filled box with a downstroke', level: 4, bpm: [120, 160] },
      { kind: 'picking', label: 'Chromatic warm-up', pattern: 'chromatic', level: 3, bpm: [100, 140] },
    ],
  },

  'GP-086': {
    intro:
      'Neo-classical shred borrows from classical music: harmonic minor scales, arpeggios, sequences and pedal-point licks, played with precision at high speed. A pedal point alternates a moving melody with one repeated note, a sound straight out of Baroque violin music.',
    steps: [
      'Learn the pedal-point lick in the tab: the high e string, fret 12 (E) repeats while the melody descends through A harmonic minor.',
      'Use alternate picking and stay on one string; shift the hand smoothly.',
      'Play A harmonic minor in 3-notes-per-string shapes and in sequences of 4.',
      'Combine sweeps (GP-078) of Am and E (the V) with harmonic-minor runs.',
      'Choose a short etude or write your own 8-bar piece mixing these elements.',
      'Bring it to target tempo with burst practice (GP-077).',
    ],
    mistakes: [
      { mistake: 'Speed without accuracy.', fix: 'Neo-classical playing is about precision. Practise slowly with the metronome first.' },
      { mistake: 'Using harmonic minor over every chord.', fix: 'Its leading note (G♯) belongs over the V chord (E). Use natural minor elsewhere.' },
      { mistake: 'Running scales without phrasing.', fix: 'Shape lines towards a target note with vibrato, like a violinist.' },
    ],
    tips: [
      'Listen to Baroque violin music for melodic ideas.',
      'Pedal points work on any string and with any scale.',
      'Record yourself at full speed and at half speed: both should sound clean.',
    ],
    diagrams: [
      { type: 'picking', tab: PEDAL_POINT, picks: 'D U', perBeat: 4, beatsPerBar: 2, caption: 'Pedal-point lick in A harmonic minor (original): the E at fret 12 alternates with a descending melody.' },
      { type: 'scale', scale: 'harmonic-minor', root: 'A', box: 0, nps3: true, caption: 'A harmonic minor, three notes per string.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A harmonic minor sequences', scale: 'harmonic-minor', root: 'A', level: 4, bpm: [80, 120] },
      { kind: 'picking', label: 'Speed bursts', pattern: 'alternate', level: 5, bpm: [100, 140] },
    ],
  },

  'GP-087': {
    intro:
      'Exotic and symmetrical scales open sounds outside major and minor. Symmetrical scales repeat a pattern: whole-tone (all whole steps) sounds dreamy, diminished (alternating half and whole steps) sounds tense. Phrygian dominant, Hungarian minor and double harmonic have the augmented 2nd step that evokes Spanish, Middle Eastern and Eastern European music.',
    steps: [
      'Phrygian dominant (5th mode of harmonic minor): 1 ♭2 3 4 5 ♭6 ♭7. Play E Phrygian dominant over an E drone.',
      'Double harmonic: 1 ♭2 3 4 5 ♭6 7. Two augmented 2nds; strongly Middle Eastern.',
      'Hungarian minor: 1 2 ♭3 ♯4 5 ♭6 7. Dark and dramatic.',
      'Whole-tone: six notes, all whole steps. Use it over augmented and 7♯5 chords.',
      'Diminished (half-whole): use it over dominant 7♭9 chords. The shape repeats every three frets.',
      'Improvise over a drone or vamp with three of these scales.',
    ],
    mistakes: [
      { mistake: 'Running exotic scales up and down.', fix: 'Pick 3–4 characteristic notes (including the augmented 2nd) and make phrases from them.' },
      { mistake: 'Using them over the wrong chords.', fix: 'Phrygian dominant over a major chord (the V of a minor key), diminished over 7♭9, whole-tone over 7♯5.' },
      { mistake: 'Learning too many at once.', fix: 'One scale per week, with plenty of improvising.' },
    ],
    tips: [
      'Symmetrical scales make shapes that repeat: learn one, and you know them all.',
      'The surf-rock classic in “Apply it” is built on double harmonic / Phrygian dominant.',
      'The Scales page has all of these in every key.',
    ],
    diagrams: [
      { type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'E Phrygian dominant.' },
      { type: 'scale', scale: 'double-harmonic', root: 'E', box: 0, caption: 'E double harmonic.' },
      { type: 'scale', scale: 'whole-tone', root: 'C', box: 0, caption: 'C whole-tone.' },
    ],
    exercises: [
      { kind: 'scale', label: 'E Phrygian dominant', scale: 'phrygian-dom', root: 'E', level: 2, bpm: [60, 100] },
      { kind: 'scale', label: 'A Hungarian minor', scale: 'hungarian-minor', root: 'A', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-088': {
    intro:
      'Most popular music is in 4/4, but odd meters like 5/4 and 7/8 have a distinctive limp or lilt. The secret is grouping: count 5/4 as 3+2 and 7/8 as 2+2+3, and the bar becomes a pattern you can feel. Polyrhythms layer two pulses at once, such as 3 against 4.',
    steps: [
      'Count 5/4 out loud: “1 2 3 4 5”, accenting 1 and 4 (3+2). Strum the 5/4 pattern below.',
      'Count 7/8 as “1 2, 1 2, 1 2 3” (2+2+3). Strum the 7/8 pattern.',
      'Play a two-chord vamp in each meter until it feels natural.',
      'Polyrhythm 3 over 4: tap your foot on the four beats while clapping three evenly spaced notes per bar (the triplet grid).',
      'Then play the 3-pulse on the guitar against the 4-pulse metronome.',
      'Listen to the “Apply it” songs and count along with their groupings.',
    ],
    mistakes: [
      { mistake: 'Counting all beats equally and getting lost.', fix: 'Use the groupings: feel the big pulses (1 and 4 in 5/4).' },
      { mistake: 'Turning 7/8 into 4/4 by adding an eighth note.', fix: 'Count out loud and stress the start of each group.' },
      { mistake: 'Hearing 3-over-4 as random.', fix: 'Say “1 . . 2 . . 3 . .” over twelve slots: the claps land every four slots.' },
    ],
    tips: [
      'Set the metronome to 5 or 7 beats per bar with an accent on beat 1.',
      'Other groupings exist: 5/4 as 2+3, 7/8 as 3+2+2. The music decides.',
      'Odd meters feel natural after a few days of listening.',
    ],
    diagrams: [
      { type: 'strum', pattern: '5/4 D> D D D> D', caption: '5/4 grouped 3 + 2: accents on 1 and 4.' },
      { type: 'strum', pattern: '7/8 D> U D> U D> U D', caption: '7/8 grouped 2 + 2 + 3.' },
      { type: 'rhythm', grid: 'x---x---x---', caption: '3 over 4: three evenly spaced hits across a bar of four triplet-divided beats.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: '5/4 vamp: Em ↔ G, five beats each', chords: ['Em', 'G'], beatsPerChord: 5, bpm: [70, 110] },
      { kind: 'chord-changes', label: '7-beat vamp: Am ↔ D', chords: ['Am', 'D'], beatsPerChord: 7, bpm: [70, 110] },
    ],
  },

  'GP-089': {
    intro:
      'Studying genres means learning the vocabulary and the sound of each style, not just the notes. Rock is about power and attitude, alternative about texture and dynamics, ambient about space and effects. Learning two songs per style, and copying the tone and feel closely, widens what you can play.',
    steps: [
      'Rock: pick two songs. Focus on power chords, riffs, palm muting and a crunchy amp tone.',
      'Alternative: pick two songs. Notice the open chords, sus and add9 voicings, loud/quiet dynamics and effects like chorus and fuzz.',
      'Ambient: use volume swells, long reverb and delay; let chords ring and evolve.',
      'For each song, copy the tone first: pickup, gain, effects.',
      'Then copy the feel: how hard the strums are, where the accents fall, how notes end.',
      'Perform two songs per genre from start to finish.',
    ],
    mistakes: [
      { mistake: 'Playing every genre with the same tone and touch.', fix: 'Adjust tone and dynamics for each style before learning the notes.' },
      { mistake: 'Only learning riffs.', fix: 'Learn whole songs, including the parts that are not the famous bit.' },
      { mistake: 'Ignoring the role of the guitar.', fix: 'Listen to what the guitar does in the mix: lead, rhythm, texture or hook.' },
    ],
    tips: [
      'Alternative rock often uses open-string drones over moving chord shapes.',
      'For ambient, a looper lets you layer parts on your own.',
      'Keep a list of tone settings for each song.',
    ],
    diagrams: [
      box('Asus2', [null, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0], 'Open, ringing sus chords are typical of alternative rock.'),
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'Rock and alternative strumming: the classic pattern with dynamics.' },
      { type: 'hand', view: 'palm-mute', caption: 'Palm muting is essential for rock rhythm.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Rock strumming patterns', level: 3, bpm: [90, 130] },
      { kind: 'chord-changes', label: 'Alternative colours: Asus2 → Cadd-ish (C) → G → Dsus2', chords: ['Asus2', 'C', 'G', 'Dsus2'], beatsPerChord: 4, bpm: [80, 120] },
    ],
  },

  'GP-090': {
    intro:
      'Pop, R&B, gospel and neo-soul guitar use extended chords (maj9, m9, 13), smooth voice leading and small embellishments: hammer-ons inside chords, slides into voicings and quick passing chords. The guitar often plays sparse, tasteful parts that leave room for the voice.',
    steps: [
      'Learn the extended voicings below: Cmaj9, Am9, E9.',
      'Embellish: while holding a chord, hammer one finger onto a note a step above or below and release (like the hammer-ons in Stage 3).',
      'Slide into chords from one fret below.',
      'Gospel passing chords: approach a chord from a half step above or below with the same shape.',
      'The famous neo-soul progression in “Apply it” moves maj7 → 7 → m7 chords down the neck. Learn its shape from the numbers (IVmaj7 – III7 – vim7 – vm7 – I7).',
      'Play a slow neo-soul groove with embellishments over a loop.',
    ],
    mistakes: [
      { mistake: 'Strumming extended chords hard.', fix: 'Pluck or lightly strum them. Neo-soul is delicate.' },
      { mistake: 'Too many embellishments.', fix: 'One or two per bar, well placed, sound better than constant decoration.' },
      { mistake: 'Ignoring the bass player’s space.', fix: 'Use voicings on the middle and top strings and leave the low register free.' },
    ],
    tips: [
      'A neck pickup and a clean, warm tone suit the style.',
      'Listen for small slides and hammer-ons in R&B guitar parts.',
      'Learn the progressions by numbers and transpose freely.',
    ],
    diagrams: [
      box('Cmaj9', [null, 3, 2, 4, 3, null], [0, 2, 1, 4, 3, 0], 'Cmaj9: rich and dreamy.'),
      box('Am9', [null, 0, 5, 5, 5, 7], [0, 0, 1, 1, 1, 3], 'Am9: smooth minor colour.', { baseFret: 5 }),
      box('E9', [null, 7, 6, 7, 7, 7], [0, 2, 1, 3, 3, 3], 'E9: dominant colour, also a funk staple.', { baseFret: 6 }),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Soul colours: Fmaj7 → E7 → Am7 → Em7', chords: ['Fmaj7', 'E7', 'Am7', 'Em7'], beatsPerChord: 4, bpm: [60, 90] }],
  },

  'GP-091': {
    intro:
      'Latin, Afro and Caribbean grooves are built on rhythmic keys. In Afro-Cuban music, the clave pattern organises everything; guitar parts (comping and montunos) lock to it. Afrobeats uses bright, interlocking guitar lines, and reggaeton’s dembow beat has a distinctive “boom-ch-boom-chick”.',
    steps: [
      'Clap the son clave (3-2) from the grid until it feels natural. Then clap it while counting 16ths.',
      'Comp over the clave: play short chord stabs that line up with clave hits.',
      'Montuno: a repeating, syncopated chord pattern (often two chords). Loop Am7 – D (a Latin rock vamp) in a syncopated rhythm.',
      'Dembow: clap the pattern, then play muted strums on the accents with a chord.',
      'Afrobeats: play short, high, interlocking single-note lines over a two-chord loop.',
      'Comp over son clave and over a dembow beat for two minutes each.',
    ],
    mistakes: [
      { mistake: 'Playing against the clave.', fix: 'Your accents should agree with the clave side (3 or 2). Clap clave while playing.' },
      { mistake: 'Strumming every 16th.', fix: 'Latin comping is sparse and syncopated: leave space.' },
      { mistake: 'Heavy tone.', fix: 'Use a clean, bright tone and short notes.' },
    ],
    tips: [
      'The 3-2 and 2-3 clave are the same pattern starting on different halves.',
      'Listen to the percussion: it tells you where the accents go.',
      'The Latin rock classic in “Apply it” is a two-chord vamp: perfect for montuno practice.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x--x--x---x-x---', caption: 'Son clave (3-2) across one bar of 16ths.' },
      { type: 'rhythm', grid: 'x--x--x-x--x--x-', caption: 'Dembow-style pattern: “boom-ch-boom-chick”.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Montuno vamp: Am7 ↔ D', chords: ['Am7', 'D'], beatsPerChord: 4, bpm: [90, 120] },
      { kind: 'rhythm', label: 'Syncopated 16th reading', level: 5, bpm: [70, 100] },
    ],
  },

  'GP-092': {
    intro:
      'Effects shape your sound: gain (overdrive, distortion, fuzz), modulation (chorus, phaser, flanger), time (delay, reverb), filters (wah, EQ) and utilities (tuner, compressor, looper). Learning each effect alone, then chaining them in a sensible order, gives you control instead of noise.',
    steps: [
      'Try each effect alone with a clean amp: hear what each knob does.',
      'Learn the usual order: tuner → wah/filter → compressor → overdrive/distortion → modulation → delay → reverb.',
      'Why: gain effects should process a clean signal; delay and reverb sound best at the end so their echoes are not distorted.',
      'Use a looper to record a rhythm part and practise soloing over it.',
      'Dotted-8th delay: set the delay time to a dotted eighth at the song tempo; play eighth notes and hear the rhythmic echoes fill the 16ths.',
      'Set up your pedalboard or plugin chain and save presets for clean, crunch and lead.',
    ],
    mistakes: [
      { mistake: 'Stacking too many effects.', fix: 'Most great tones use two or three effects. Remove anything you cannot hear.' },
      { mistake: 'Too much reverb and delay.', fix: 'Turn the mix down until you barely hear it, then a little more.' },
      { mistake: 'Fuzz after a wah or buffer causing odd sounds.', fix: 'Some fuzz pedals like to be first. Experiment with order.' },
    ],
    tips: [
      'A compressor makes clean funk and country parts even and punchy.',
      'A tuner pedal at the start of the chain lets you mute and tune silently.',
      'Plugins and multi-effects let you learn effects cheaply before buying pedals.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x--x--x--x--x--x', caption: 'Dotted-eighth delay: the echoes land every three 16ths, filling the gaps between your eighth notes.' },
      { type: 'anatomy', caption: 'Effects sit between the guitar’s output jack and the amp.' },
    ],
    exercises: [{ kind: 'picking', label: 'Eighth-note lines to try with a dotted-8th delay', pattern: 'alternate', level: 2, bpm: [100, 130] }],
  },

  'GP-093': {
    intro:
      'The pocket is the feeling of playing exactly with the groove: not ahead, not behind, but locked to the drums. Playing with drum loops or a drummer teaches it far better than a click alone. Half-time and double-time feels change the energy without changing the tempo.',
    steps: [
      'Play along with a drum loop. Listen to the kick and snare; lock your strums to them.',
      'Play a simple part (quarter-note chords) and focus only on timing.',
      'Try placing notes slightly behind the beat (laid back), then right on it, then slightly ahead (pushing). Hear the difference.',
      'Half-time feel: the backbeat moves to beat 3, making the groove feel slower at the same tempo.',
      'Double-time feel: strum 16ths over the same beat for twice the energy.',
      'Record yourself with a loop and check that your parts sit with the drums.',
    ],
    mistakes: [
      { mistake: 'Playing busy parts with a drummer.', fix: 'Simple parts, perfectly timed, groove harder than complex ones.' },
      { mistake: 'Listening only to yourself.', fix: 'Focus on the drums, especially the hi-hat and snare.' },
      { mistake: 'Rushing fills or changes.', fix: 'Keep the strumming hand moving in time through every change.' },
    ],
    tips: [
      'The metronome on beats 2 and 4 only trains the backbeat feel.',
      'Free drum loops and apps exist in every style.',
      'The bass and drums are the foundation: guitar decorates the groove.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x-------x-------', caption: 'Half-time feel: chords on 1 and 3 only, with the backbeat on 3.' },
      { type: 'strum', pattern: 'D> U X U D U X U', caption: 'Lock the chucks (✕) to the snare on 2 and 4.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Grooves with chucks on the backbeat', level: 3, bpm: [80, 110] },
      { kind: 'rhythm', label: 'Sixteenth-note pocket reading', level: 4, bpm: [80, 100] },
    ],
  },
}

export default content
