// Stage 2 · Open Chords, Strumming & First Songs. Lesson content for GP-009 … GP-020.
// All tabs and patterns here are original exercises written for Fretwise.

import type { DiagramSpec, StepContent } from '../types'

const chord = (name: string, frets: (number | null)[], fingers: number[], caption: string): DiagramSpec => ({ type: 'chord', name, frets, fingers, caption })

const EM = chord('Em', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0], 'E minor: two fingers, all six strings.')
const AM = chord('Am', [null, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0], 'A minor: the Em shape moved over one string, plus the index finger on the B string. Skip the low E.')
const C = chord('C', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'C major: a diagonal line of fingers. Keep the ring finger arched so the D and G strings ring.')
const G = chord('G', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3], 'G major: a wide shape. (Many players use 3-2-0-0-3-3 with the B string at fret 3; both are fine.)')
const D = chord('D', [null, null, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2], 'D major: a small triangle on the top three strings. Strum only four strings.')

const ARPEGGIO = `
e|---------0-------|---------0-------|---------3-------|-----------------|
B|-------1---1-----|-------1---1-----|-------0---0-----|---------0-------|
G|-----2-------2---|-----0-------0---|-----0-------0---|-------0---0-----|
D|---2-----------2-|---2-----------2-|---0-----------0-|-----2-------2---|
A|-0---------------|-3---------------|-----------------|---2-----------2-|
E|-----------------|-----------------|-3---------------|-0---------------|`

const SIX_EIGHT = `
e|-------------|-------2-----|-------------|-------------|
B|-------1-----|-----3---3---|-------------|-------1-----|
G|-----2---2---|---2-------2-|-------1-----|-----2---2---|
D|---2-------2-|-0-----------|-----2---2---|---2-------2-|
A|-0-----------|-------------|---2-------2-|-0-----------|
E|-------------|-------------|-0-----------|-------------|`

const WALTZ = `
e|---3-3-|---0-0-|---2-2-|---3-3-|
B|---0-0-|---1-1-|---3-3-|---0-0-|
G|---0-0-|---0-0-|---2-2-|---0-0-|
D|-------|-------|-0-----|-------|
A|-------|-3-----|-------|-------|
E|-3-----|-------|-------|-3-----|`

const WARM_UP = `
e|-----------------|-----5-7-7-5-----|
B|-----------------|-5-7---------7-5-|
G|-------------5-7-|-----------------|
D|---------5-7-----|-----------------|
A|-----5-7---------|-----------------|
E|-5-7-------------|-----------------|`

const content: Record<string, StepContent> = {
  'GP-009': {
    intro:
      'Five open chords, Em, Am, C, G and D, are enough to play hundreds of songs. “Open” means they use open strings, which makes them ring and sound full. Learn them two at a time and check every string: a chord only counts when every note is clear.',
    steps: [
      'Start with Em and Am: they use the same finger shape, moved across one string.',
      'Build the shape one finger at a time, pressing with the fingertips just behind the frets.',
      'Strum once slowly from the lowest string the chord uses (look for the X marks).',
      'Then pick each string one at a time, low to high. If a string buzzes or is silent, find which finger is touching it and arch that finger more.',
      'Lift your hand off, shake it out, and build the chord again. Do this 10 times per chord.',
      'Add C and G next, then D. Keep practising the earlier chords as you add new ones.',
      'Test yourself: name a chord, close your eyes, build it, open your eyes and check.',
    ],
    mistakes: [
      { mistake: 'A flat finger muting the string below it.', fix: 'Arch the finger so it comes down on its very tip, like a hammer. Trimmed nails help.' },
      { mistake: 'Strumming strings the chord does not use (low E on C and D).', fix: 'Aim the strum: start on the A string for C and Am, and on the D string for D.' },
      { mistake: 'Pressing so hard your hand tires after one minute.', fix: 'Squeeze until the note rings cleanly, then back off slightly. That is all the pressure you need.' },
    ],
    tips: [
      'The chord boxes play when you click “Strum”: compare your sound with them.',
      'Em and G share a lot: the shape changes, but both have open G and B strings.',
      'Sore fingertips are normal for the first 2–3 weeks. Short, frequent sessions toughen them up fastest.',
    ],
    diagrams: [EM, AM, C, G, D],
    exercises: [
      { kind: 'chord-changes', label: 'First pair: Em ↔ Am', chords: ['Em', 'Am'], beatsPerChord: 4, bpm: [50, 70] },
      { kind: 'chord-changes', label: 'Second pair: C ↔ G', chords: ['C', 'G'], beatsPerChord: 4, bpm: [50, 70] },
    ],
  },

  'GP-010': {
    intro:
      'Knowing chords is not enough: songs need you to change between them in time. “One-minute changes” is the most effective drill there is: pick two chords, switch between them for 60 seconds and count only the clean changes. Write the score down every day and watch it climb.',
    steps: [
      'Choose a pair: G–C, Em–D, Am–C, D–G or C–Em.',
      'Start the one-minute test below. Strum each chord once and change as fast as you can while staying clean.',
      'Press the “Clean change” button (or Space) only when the new chord rings properly.',
      'Write your score in “My notes” with the date.',
      'Look for “anchor” fingers that stay put between chords (Am–C keeps two fingers in place) and “guide” fingers that slide along a string.',
      'Move all fingers together as one shape rather than placing them one by one.',
      'Once a pair reaches 30 clean changes, play it in time: four beats per chord, then two.',
    ],
    mistakes: [
      { mistake: 'Counting sloppy changes.', fix: 'Be strict. A change only counts if every note rings. Fewer clean changes beat many messy ones.' },
      { mistake: 'Practising only the pairs you are already good at.', fix: 'Practise your worst pair first, while you are fresh.' },
      { mistake: 'Looking at each finger as it lands.', fix: 'Look at the target shape in your mind and move all fingers at once; your hand will learn the shape faster.' },
    ],
    tips: [
      'Fretwise saves your best score for every pair: the number next to the button.',
      'Lift the fingers only a few millimetres off the strings when changing.',
      'Five minutes a day on changes improves songs faster than anything else at this stage.',
    ],
    diagrams: [G, C, { type: 'strum', pattern: 'D D D D', caption: 'Change between chords while strumming four steady downstrokes per bar.' }],
    exercises: [
      { kind: 'chord-changes', label: 'One-minute changes: G ↔ C', chords: ['G', 'C'], beatsPerChord: 4, bpm: [60, 90] },
      { kind: 'chord-changes', label: 'One-minute changes: Em ↔ D', chords: ['Em', 'D'], beatsPerChord: 4, bpm: [60, 90] },
      { kind: 'chord-changes', label: 'One-minute changes: Am ↔ C', chords: ['Am', 'C'], beatsPerChord: 2, bpm: [60, 90] },
    ],
  },

  'GP-011': {
    intro:
      'With E, A and Dm plus the dominant 7th, sus and add9 chords, you will have about 20 open chords: enough for almost any pop, rock, folk or country song in an open key. The 7ths add a bluesy pull, while sus and add9 chords add colour and movement to plain major chords.',
    steps: [
      'Learn E, A and Dm first. E is the Am shape moved up one string; A puts three fingers side by side on fret 2.',
      'Learn the dominant 7ths: A7, B7, C7, D7, E7 and G7. Most are a major chord with one finger moved or lifted (E7 = E with the D string open).',
      'Play each major chord, then its 7th, and listen: the 7th sounds like it wants to move somewhere.',
      'Add sus2 and sus4: Dsus2, Dsus4, Asus2, Asus4. Play D → Dsus4 → D → Dsus2 → D, moving only one finger.',
      'Learn Cadd9: a C chord with the ring and pinky on fret 3 of the B and high E strings. It moves easily to G.',
      'Make a list of all 20 chords and play through them every day, building each from memory.',
    ],
    mistakes: [
      { mistake: 'Muting the open G string in A major.', fix: 'Squeeze fingers 1-2-3 into fret 2 on an angle, or try barring them with one finger.' },
      { mistake: 'Hitting the low strings on B7 and D7.', fix: 'B7 starts on the A string; D7 starts on the D string. Aim the strum.' },
      { mistake: 'Learning all 20 at once.', fix: 'Add two or three chords a day and review the old ones; spaced practice sticks.' },
    ],
    tips: [
      'Sus chords sound “unresolved” and usually return to the major chord. Use them to decorate strummed chords.',
      'E7 → A and B7 → E are the classic blues moves you will use in Stage 4.',
      'Write your own chord chart on paper: drawing the shapes helps you remember them.',
    ],
    diagrams: [
      chord('E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], 'E major: the Am shape moved across to the bottom strings.'),
      chord('A', [null, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0], 'A major: three fingers side by side on fret 2.'),
      chord('Dm', [null, null, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1], 'D minor: the D shape with the high e string lowered to fret 1.'),
      chord('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'E7: E major with the ring finger lifted.'),
      chord('A7', [null, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0], 'A7: A major with the G string open.'),
      chord('D7', [null, null, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3], 'D7: an upside-down D shape.'),
      chord('G7', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1], 'G7: high e string at fret 1.'),
      chord('C7', [null, 3, 2, 3, 1, 0], [0, 3, 2, 4, 1, 0], 'C7: C major plus the pinky on the G string, fret 3.'),
      chord('B7', [null, 2, 1, 2, 0, 2], [0, 2, 1, 3, 0, 4], 'B7: the one four-finger shape here. Practise it slowly.'),
      chord('Dsus4', [null, null, 0, 2, 3, 3], [0, 0, 0, 1, 3, 4], 'Dsus4: D with the pinky added on the high e, fret 3.'),
      chord('Dsus2', [null, null, 0, 2, 3, 0], [0, 0, 0, 1, 3, 0], 'Dsus2: D with the high e string open.'),
      chord('Cadd9', [null, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0], 'Cadd9: ring and pinky stay on fret 3 when you move to G.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'E ↔ A ↔ D', chords: ['E', 'A', 'D'], beatsPerChord: 4, bpm: [60, 80] },
      { kind: 'chord-changes', label: 'The 7ths: E7 ↔ A7 ↔ B7', chords: ['E7', 'A7', 'B7'], beatsPerChord: 4, bpm: [60, 80] },
      { kind: 'chord-changes', label: 'Sus colours: D → Dsus4 → D → Dsus2', chords: ['D', 'Dsus4', 'Dsus2'], beatsPerChord: 2, bpm: [60, 90] },
    ],
  },

  'GP-012': {
    intro:
      'Eighth-note strumming is the engine of most songs. The secret is that your strumming hand never stops: it swings down on every beat and up on every “&”, like a pendulum. A pattern is simply a choice of which swings touch the strings.',
    steps: [
      'Count “1 & 2 & 3 & 4 &” out loud with the metronome at 60 BPM.',
      'Move your hand down on the numbers and up on the “&”s, without touching the strings. This is the pendulum.',
      'Now strum every swing: D U D U D U D U. Keep the motion loose from the wrist.',
      'Learn the classic pattern D – D U – U D U: the hand keeps moving, but misses the strings on the “&” of 1 and the 3.',
      'Hold Em and loop the pattern for 2 minutes. Then do it on G, C and D.',
      'Change chords at the end of each bar. Let the last up-strum be on open strings if you need time to change.',
      'Raise the tempo in 5 BPM steps to 80 BPM.',
    ],
    mistakes: [
      { mistake: 'Stopping the hand on the missed strums.', fix: 'Keep the pendulum going: the hand moves through the air instead of stopping. That is what keeps the rhythm steady.' },
      { mistake: 'Strumming from the elbow with a stiff wrist.', fix: 'Let the wrist rotate loosely, like shaking water off your hand.' },
      { mistake: 'Up-strums hitting all six strings hard.', fix: 'Up-strums naturally catch the top 3–4 strings and sound lighter. That is correct.' },
    ],
    tips: [
      'Hold the pick loosely enough that it gives a little on the strings.',
      'Strum near where the neck meets the body for a warmer sound, nearer the bridge for a brighter one.',
      'The songs in “Apply it” use variations of these eighth-note patterns. Listen for where the up-strums fall.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'The classic: down, down-up, up-down-up. The hand never stops.' },
      { type: 'strum', pattern: 'D U D U D U D U', caption: 'Straight eighths: every swing hits the strings.' },
      { type: 'strum', pattern: 'D - D - D U D U', caption: 'A variation: steady at the start, busy at the end of the bar.' },
      { type: 'rhythm', grid: 'x-xx-xxx', caption: 'The classic pattern as a rhythm: clap it while counting before you strum it.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Eighth-note patterns', level: 2, bpm: [60, 80] },
      { kind: 'chord-changes', label: 'Strum the pattern while changing G → C → D → Em', chords: ['G', 'C', 'D', 'Em'], beatsPerChord: 4, bpm: [60, 80] },
    ],
  },

  'GP-013': {
    intro:
      'Accents and muted strums give strumming its groove. A “chuck” is a percussive strum where the fretting hand (or the side of the picking hand) mutes the strings, so you hear a click like a snare drum. Put chucks on beats 2 and 4 and accent beat 1, and a lone acoustic guitar suddenly sounds like a whole band.',
    steps: [
      'Hold an Em chord. To mute, relax the fretting fingers so they still touch the strings but no longer press them down.',
      'Strum down while muted: you should hear a dry “chk”, with no notes.',
      'Play four downstrokes: open chord on 1 and 3, muted on 2 and 4. Say “boom, chk, boom, chk”.',
      'Now add up-strums: D> – X U – U X U (accent the first strum, chucks on beats 2 and 4).',
      'Practise switching between pressed and relaxed in time. It is a small squeeze-and-release, not lifting the fingers off.',
      'Alternative: chuck with the picking hand by slapping the side of the palm onto the strings as you strum down.',
    ],
    mistakes: [
      { mistake: 'Chucks that still ring with notes.', fix: 'Relax the fretting hand more, or lay an extra finger across the strings to deaden them.' },
      { mistake: 'Every strum the same volume.', fix: 'Exaggerate: strum the accent twice as hard as the others, then make it subtle later.' },
      { mistake: 'Rushing the beat after a chuck.', fix: 'Count out loud and let the metronome sit on the chuck: it is the backbeat.' },
    ],
    tips: [
      'Open chords with many open strings (G, D) are harder to mute with the fretting hand. Use the picking-hand palm for those.',
      'Record yourself: a good chuck pattern sounds like a drum groove with chords on top.',
      'Listen to the “Apply it” songs for the percussive strums on 2 and 4.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D> - X U - U X U', caption: 'Accent on 1, chucks (X) on beats 2 and 4.' },
      { type: 'strum', pattern: 'D> U X U D U X U', caption: 'Busier: every swing touches the strings, chucks on the backbeat.' },
      { type: 'hand', view: 'palm-mute', caption: 'For a picking-hand chuck, bring the side of your palm onto the strings as you strum.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Patterns with chucks and accents', level: 3, bpm: [70, 100] },
    ],
  },

  'GP-014': {
    intro:
      'Not all music counts in four. A waltz (3/4) has three beats per bar: “1-2-3, 1-2-3”. 6/8 has six quick eighth notes grouped in two sets of three: “1-2-3-4-5-6”, with strong pulses on 1 and 4. Ballads and folk songs use both, and they feel completely different from 4/4.',
    steps: [
      'Count “1 2 3, 1 2 3” with the metronome, stressing every 1. Clap on the 1 and tap on 2 and 3.',
      'Waltz strum: bass note on 1, chord on 2 and 3 (“oom-pah-pah”). Use the tab below with G, C and D.',
      'Then strum 3/4 with eighths: D – D U D U.',
      'For 6/8, count “1 2 3 4 5 6” evenly, stressing 1 and 4. The metronome clicks on 1 and 4 (the dotted quarter beat).',
      'Arpeggiate in 6/8: bass note on 1, then up and back down over the next five notes, as in the tab.',
      'Strum 6/8: D> – U D> – U, accenting 1 and 4.',
    ],
    mistakes: [
      { mistake: 'Turning 3/4 into 4/4 by adding a beat.', fix: 'Count out loud and stress the 1 strongly; each bar must end after “3”.' },
      { mistake: 'Making 6/8 sound like two bars of 3/4.', fix: '6/8 is felt in two big beats (1 and 4). Tap your foot only on 1 and 4.' },
      { mistake: 'A heavy, even waltz.', fix: 'Make the bass on 1 strong and the “pah-pah” chords light and short.' },
    ],
    tips: [
      'Set the metronome to 3 beats per bar with an accent on 1 for waltzes.',
      'For 6/8, try a slow metronome (50–60 BPM) where each click is the 1 or the 4.',
      'Each song in “Apply it” is labelled with its time signature: listen and count along.',
    ],
    diagrams: [
      { type: 'tab', tab: WALTZ, perBeat: 1, beatsPerBar: 3, caption: 'Waltz in G (original): bass on 1, chord on 2 and 3. G → C → D → G.' },
      { type: 'strum', pattern: '3/4 D - D U D U', caption: '3/4 strum with eighth notes: “1 & 2 & 3 &”.' },
      { type: 'tab', tab: SIX_EIGHT, perBeat: 3, beatsPerBar: 2, caption: '6/8 arpeggio (original): Am → D → E → Am, six notes per bar.' },
      { type: 'strum', pattern: '6/8 D> - U D> - U', caption: '6/8 strum: accents on 1 and 4.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Waltz changes: G → C → D, three beats each', chords: ['G', 'C', 'D'], beatsPerChord: 3, bpm: [70, 100] },
      { kind: 'chord-changes', label: '6/8 changes: Am → D → E', chords: ['Am', 'D', 'E'], beatsPerChord: 6, bpm: [80, 120] },
    ],
  },

  'GP-015': {
    intro:
      'Keherwa and Dadra are the two rhythm cycles (taals) behind most Hindi film and folk songs. Keherwa has 8 beats (matras), grouped 4 + 4; Dadra has 6, grouped 3 + 3. On guitar we copy the tabla’s pattern with strums: the heavy “dha” strokes become accented downstrokes and the lighter strokes become ups and muted strums.',
    steps: [
      'Say the Keherwa bols (syllables) slowly: “Dha Ge Na Ti | Na Ka Dhi Na”, 8 beats. The first beat (sam) is the strongest.',
      'Map it to eighth notes: one slot per matra. Strum the Keherwa pattern below: D> – D U – U D U.',
      'Add a chuck on the 5th beat (“Na”, the khali, the “empty” beat) to mark the second half.',
      'Say the Dadra bols: “Dha Dhi Na | Dha Tu Na”, 6 beats.',
      'Strum Dadra as 6/8: D> – U D – U, with the strongest accent on beat 1.',
      'Put on a film song with tabla. Find the sam (the big “1”), then strum along in Keherwa or Dadra.',
    ],
    mistakes: [
      { mistake: 'Starting the pattern in the wrong place.', fix: 'Listen for the strongest tabla stroke: that is sam (beat 1). Start your accented downstroke there.' },
      { mistake: 'Playing Dadra like a Western waltz.', fix: 'Dadra flows in two groups of three with a lilt; keep it light and swinging, not “oom-pah-pah”.' },
      { mistake: 'Strumming too loud over the tabla.', fix: 'The guitar supports the rhythm; let the accents line up with the tabla’s strong strokes.' },
    ],
    tips: [
      'Many slow film songs are in Dadra; most upbeat ones are in Keherwa.',
      'Clap the cycle: claps on beat 1 (and 5 for a light clap in Keherwa), a wave of the hand on the khali.',
      'The same patterns work for many Punjabi, Bengali and folk songs.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D> - D U - U D U', caption: 'Keherwa (8 matras): accent on sam (beat 1). Counted 1 & 2 & 3 & 4 & here: one slot per matra.' },
      { type: 'strum', pattern: 'D> - D U X U D U', caption: 'Keherwa with a chuck on matra 5, the khali (empty beat).' },
      { type: 'strum', pattern: '6/8 D> - U D - U', caption: 'Dadra (6 matras, 3 + 3) played as 6/8.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Keherwa groove over Am → G → C → Em', chords: ['Am', 'G', 'C', 'Em'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'strum', label: 'Eighth-note patterns for Keherwa grooves', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-016': {
    intro:
      'Instead of strumming all the strings at once, you can pick the notes of a chord one at a time. This “arpeggiated” or fingerpicked sound is perfect for ballads and intros. The trick is to hold the whole chord down so every note keeps ringing into the next.',
    steps: [
      'Hold Am. Pick the bass note (A string), then the D, G, B and high e strings one at a time, then back down.',
      'Keep all fingers down for the whole bar so the notes overlap and ring.',
      'Use downstrokes going up across the strings and upstrokes coming back, or pick with your fingers (thumb for the bass).',
      'Follow the tab: Am → C → G → Em, eight notes per chord.',
      'Find the right bass note for each chord: the lowest root (A for Am, A string fret 3 for C, low E fret 3 for G, open low E for Em).',
      'Play it at 50 BPM, then raise it in small steps to 70 BPM without the notes stopping between chords.',
    ],
    mistakes: [
      { mistake: 'Lifting fingers too early, so the chord stops ringing.', fix: 'Keep the shape down until the very last note before the next chord.' },
      { mistake: 'Wrong bass note.', fix: 'Each chord has its own lowest string: check the tab or the chord box before you start.' },
      { mistake: 'Uneven volume between notes.', fix: 'Pick softly and evenly. Practise with the metronome so every note is equally long.' },
    ],
    tips: [
      'A gentle palm on the bridge is not needed here: let everything ring.',
      'The “Apply it” intros are all arpeggiated: listen for the bass note starting each chord.',
      'In Stage 8 you will learn proper fingerstyle with p-i-m-a. This is the first step.',
    ],
    diagrams: [
      { type: 'picking', tab: ARPEGGIO, picks: 'D D D D D U U U', caption: 'Arpeggio pattern (original): Am → C → G → Em, down across the strings and back up.' },
      AM,
      C,
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Pick through Am → C → G → Em, one bar each', chords: ['Am', 'C', 'G', 'Em'], beatsPerChord: 4, bpm: [50, 70] },
      { kind: 'picking', label: 'String-crossing warm-up', pattern: 'alternate', level: 2, bpm: [60, 90] },
    ],
  },

  'GP-017': {
    intro:
      'A capo is a clamp that presses all six strings at one fret, acting like a movable nut. It lets you keep the easy open shapes you know but play in a different key, so a song fits your voice or matches a recording. Each fret you move the capo up raises everything by a half step.',
    steps: [
      'Clip the capo just behind a fret (not on top of it), straight across all strings. Retune if needed: capos can pull strings sharp.',
      'Chord shapes are named relative to the capo: a “G shape” with the capo on fret 2 sounds as A.',
      'Play G – C – D – Em shapes with the capo on fret 2, 3 and 5. Notice the mood changes as the key rises.',
      'Work out the real key: count half steps up from the shape. G shape + capo 3 = B♭; C shape + capo 5 = F.',
      'To fit your voice, sing the song’s highest and lowest notes with the capo in different places; pick the position where both are comfortable.',
      'To play along with a recording, try the capo on each fret until the open shapes match the record.',
    ],
    mistakes: [
      { mistake: 'Capo placed in the middle of the fret, causing buzz.', fix: 'Put it right behind the fret wire, like a fingertip.' },
      { mistake: 'Calling the shape by the sounding chord (and confusing bandmates).', fix: 'Say both: “G shape, capo 3, so it sounds B♭.”' },
      { mistake: 'Capo too tight, pulling the strings sharp.', fix: 'Use just enough pressure for clean notes and retune after clamping.' },
    ],
    tips: [
      'Songs with capos high up (7th fret and above) get a bright, chiming sound.',
      'Write the capo position at the top of every song sheet.',
      'In Stage 5 (keys and the circle of fifths) the capo maths becomes automatic.',
    ],
    diagrams: [
      { type: 'chord', name: 'G shape, capo 3 = B♭', frets: [6, 5, 3, 3, 3, 6], fingers: [2, 1, 0, 0, 0, 3], baseFret: 3, barre: 3, caption: 'The capo acts as a new nut at fret 3. The G shape now sounds B♭.' },
      { type: 'chord', name: 'C shape, capo 2 = D', frets: [null, 5, 4, 2, 3, 2], fingers: [0, 3, 2, 0, 1, 0], baseFret: 2, barre: 2, caption: 'The C shape with the capo on fret 2 sounds as D.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Same shapes, new key: G → C → D → Em (try capo 2, 3 and 5)', chords: ['G', 'C', 'D', 'Em'], beatsPerChord: 4, bpm: [60, 90] },
    ],
  },

  'GP-018': {
    intro:
      'Singing while you play feels impossible at first, because your brain is trying to run two rhythms at once. The fix is to make the guitar part completely automatic first, so all your attention can go to the voice. Work up in layers: strum, then hum, then sing.',
    steps: [
      'Choose a song with two to four chords and a simple strum (four downstrokes per bar is fine).',
      'Play the whole song until you can do it while talking to someone or looking around the room.',
      'Hum the melody over the strumming. Do not stop the strum when the humming gets hard.',
      'Speak the lyrics in rhythm over the strumming.',
      'Now sing, starting with just the chorus. Mark in your lyric sheet which word lands on each chord change.',
      'Only when that works, swap in a more complex strum pattern.',
    ],
    mistakes: [
      { mistake: 'The strum follows the singing rhythm.', fix: 'The strum is the steady base. Practise saying the words over a strum that does not change.' },
      { mistake: 'Stopping when you make a mistake.', fix: 'Keep strumming no matter what. Rejoin the vocal at the next line.' },
      { mistake: 'A key that is too high or low.', fix: 'Use a capo (GP-017) to find a key that suits your voice.' },
    ],
    tips: [
      'Practise in short bursts: one verse plus one chorus, 5 times a day.',
      'Write the chords above the exact syllable where they change.',
      'Recording yourself shows whether the guitar keeps steady when you sing.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D D D D', caption: 'Start with the simplest strum so it runs on autopilot.' },
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'Then the classic pattern, once the singing is secure.' },
    ],
    exercises: [
      { kind: 'strum', label: 'Autopilot strumming: hum over it', level: 1, bpm: [70, 100] },
      { kind: 'chord-changes', label: 'Song loop: G → D → Am → C', chords: ['G', 'D', 'Am', 'C'], beatsPerChord: 4, bpm: [70, 100] },
    ],
  },

  'GP-019': {
    intro:
      'Ten songs played from start to finish is a real milestone: it turns exercises into music and gives you a set to play for friends. Choose songs you love that use only the open chords you know, and learn them completely, intro to ending.',
    steps: [
      'Pick 10 songs from “Apply it” or your own favourites. Check that every chord is one you know (use a capo if needed).',
      'For each song, write a one-page chart: chords, strum pattern, capo position and song structure (verse, chorus, bridge).',
      'Learn the chord progression first, then the strum, then the structure.',
      'Play along with the recording. If it is too fast, slow it down with a video player speed setting.',
      'Play the song from start to finish without stopping, even if you make mistakes.',
      'Memorise it: play once with the chart, once without, and repeat over a few days.',
      'Keep a list. Play every song on it at least once a week so you do not forget them.',
    ],
    mistakes: [
      { mistake: 'Learning only the chorus.', fix: 'A song counts when you can play it all the way through, including the intro and ending.' },
      { mistake: 'Choosing songs with barre chords too early.', fix: 'Find open-chord versions with a capo, or save those songs for after Stage 3.' },
      { mistake: 'Never playing with the recording.', fix: 'Playing along trains your timing and shows you the real tempo.' },
    ],
    tips: [
      'Learn songs from licensed songbooks or lessons. Chord charts for songs are widely available; learn the chords and listen for the rhythm.',
      'Mix tempos: a few slow ballads, a few upbeat strummers, one in 6/8.',
      'Play your list for someone at the end of this stage. Performing is a skill too.',
    ],
    diagrams: [G, D, EM, C, { type: 'strum', pattern: 'D - D U - U D U', caption: 'Most of your first ten songs can use this pattern or a close variation.' }],
    exercises: [
      { kind: 'chord-changes', label: 'The four-chord loop: G → D → Em → C', chords: ['G', 'D', 'Em', 'C'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: 'Minor-key loop: Am → G → C → E', chords: ['Am', 'G', 'C', 'E'], beatsPerChord: 4, bpm: [70, 110] },
    ],
  },

  'GP-020': {
    intro:
      'Progress on guitar comes from regular, focused practice much more than from long sessions. A routine with a few fixed parts makes sure you work on everything (technique, theory and songs) and a log shows how far you have come, which keeps you motivated on slow weeks.',
    steps: [
      'Choose a daily length you can actually keep: even 20 minutes every day beats 2 hours once a week.',
      'Split it into parts. For 30 minutes: 5 min warm-up, 10 min technique, 5 min theory, 10 min songs.',
      'Warm up with the spider or the 5th-position warm-up below at an easy tempo.',
      'For technique, pick one Must Know step you are working on and use its practice exercises.',
      'Spend the last part on songs and fun: that is what keeps you coming back.',
      'Log every session: date, minutes, what you worked on, tempos reached. Fretwise logs practice-engine minutes for you in the weekly chart.',
      'Once a week, record yourself playing one song or exercise. Compare with last week.',
    ],
    mistakes: [
      { mistake: 'Only playing what you already know.', fix: 'Give at least a third of your time to something you cannot do yet.' },
      { mistake: 'Practising without a goal.', fix: 'Start each session with one sentence: “Today I will…” (for example, get G–C to 35 changes).' },
      { mistake: 'Skipping days and trying to catch up with one marathon session.', fix: 'Short and regular wins. If time is short, do just the warm-up and one song.' },
    ],
    tips: [
      'Practise at the same time every day, with the guitar out of its case and in reach.',
      'Use “My notes” on each step as your log: tempos, scores and what felt hard.',
      'Take a day off every week or two. Your hands and brain consolidate during rest.',
    ],
    diagrams: [
      { type: 'picking', tab: WARM_UP, picks: 'D U', caption: 'A two-bar warm-up in 5th position (original). Start slow and keep it relaxed.' },
      { type: 'rhythm', grid: 'x-x-x-x-', caption: 'Begin every session with a minute of counting and clapping at your slowest tempo.' },
    ],
    exercises: [
      { kind: 'picking', label: 'Warm-up: finger permutations', pattern: 'spider', level: 2, bpm: [60, 90] },
      { kind: 'strum', label: 'Rhythm block: a fresh strum pattern', level: 2, bpm: [70, 100] },
      { kind: 'notes', label: 'Theory block: notes on strings 6 and 5', strings: [0, 1], naturalOnly: true, bpm: [60, 60] },
    ],
  },
}

export default content
