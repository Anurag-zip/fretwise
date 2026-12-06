// Stage 4 · Lead Guitar Foundations: Pentatonic & Blues. Lesson content for GP-034 … GP-045.
// All tabs here are original licks and exercises written for Fretwise.

import type { StepContent } from '../types'

const BOX1_LICK = `
e|-5-8-------------|-----------------|
B|-----5-8---------|-------5-8-5-----|
G|---------7-5-----|---5-7-------7---|
D|-------------7-5-|-7---------------|
A|-----------------|---------------5-|
E|-----------------|-----------------|`

const BENDS = `
e|--------------------|---------------------|
B|----------10-8b-8---|-9-8b9-8-------------|
G|-9-7b-7-------------|-----------7b-r7-5---|
D|--------------------|---------------------|
A|--------------------|---------------------|
E|--------------------|---------------------|`

const VIBRATO = `
e|------5-8~-|------------|
B|-8~--------|-------5----|
G|-----------|-7b~-----7~-|
D|-----------|------------|
A|-----------|------------|
E|-----------|------------|`

const SHUFFLE = `
e|-----------------|-----------------|-----------------|
B|-----------------|-----------------|-----------------|
G|-----------------|-----------------|-----------------|
D|-----------------|-2-2-4-4-2-2-4-4-|-4-4-6-6-2-2-4-4-|
A|-2-2-4-4-2-2-4-4-|-0-0-0-0-0-0-0-0-|-2-2-2-2-0-0-0-0-|
E|-0-0-0-0-0-0-0-0-|-----------------|-----------------|`

const BLUES_LICK = `
e|-5------.--------.-|----------------.-|
B|---8-8b---r8-5-----|------------------|
G|---------------7---|-5-8-7-5----------|
D|-------------------|---------7-5------|
A|-------------------|-------------7~---|
E|-------------------|------------------|`

const MAJOR_MINOR = `
e|--------5---------|------------------|
B|------5---7-5-----|------------------|
G|-5-/6---------7-6-|---6--------------|
D|------------------|-7---7---7--------|
A|------------------|-------7---5-7~---|
E|------------------|------------------|`

const DOUBLE_STOPS = `
e|-5-5----5----5-----|-5-5-3-2---------|
B|-5-5-5--5-5--5-5---|---------5-3-2---|
G|-----7b---7b---5---|-6-6-4-2-6-4-2---|
D|-----------------7-|-----------------|
A|-------------------|---------------0-|
E|-------------------|-----------------|`

const PENT_LEGATO = `
e|-8-p5----------------|---------------------|
B|------8-p5-----------|----------------5-h8-|
G|-----------7-p5------|-----------5-h7------|
D|----------------7-p5-|------5-h7-----------|
A|---------------------|-5-h7----------------|
E|---------------------|---------------------|`

const TRILL_RAKE = `
e|------------------------|----------------|
B|------------------------|-----8b-r8-5----|
G|-5-h7-p5-h7-p5-h7-p5-h7-|---x---------7~-|
D|------------------------|-x--------------|
A|------------------------|----------------|
E|------------------------|----------------|`

const TRANSCRIBE = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|---------2-0-----|-----------------|
A|-0-0-3-5-----3-2-|-0---0-7-5-3-2---|
E|-----------------|---------------3-|`

const content: Record<string, StepContent> = {
  'GP-034': {
    intro:
      'The minor pentatonic is the first scale every lead guitarist learns. It has just five notes (1 ♭3 4 5 ♭7) and no notes that clash, so almost anything you play from it over a minor or blues backing sounds good. Box 1 in A sits at the 5th fret, two notes per string, and fits the hand perfectly.',
    steps: [
      'Put your index finger at fret 5. In box 1, every string has two notes: frets 5 and 8 on the outer strings, 5 and 7 on the middle strings (5 and 8 on the B string).',
      'Use the index for fret 5, ring for fret 7 and pinky (or ring) for fret 8.',
      'Play the box from the low E up to the high e and back down, one note per click at 60 BPM, alternate picking.',
      'Find the roots (A): low E fret 5, D string fret 7, high e fret 5. Start and end your phrases on them.',
      'Play the lick below, then make up your own short phrases using the box.',
      'Put on an A minor backing track (the Riffs & Solos page has backing tracks) and improvise for one minute.',
      'Build up to 100 BPM in eighth notes.',
    ],
    mistakes: [
      { mistake: 'Running up and down the scale and calling it a solo.', fix: 'Play short phrases of 3–5 notes, then stop. Music is phrases, not scales.' },
      { mistake: 'Ending phrases on random notes.', fix: 'Land on the root A, or the 5th (E), to make phrases sound finished.' },
      { mistake: 'Fretting each note with the same finger.', fix: 'Keep one finger per fret: the hand stays still and the notes stay clean.' },
    ],
    tips: [
      'The same shape works in any key: move it so the index sits on the new root on the low E string.',
      'Mute strings you are not playing with the side of the picking hand and the fretting fingers.',
      'The Riffs & Solos page has thousands of pentatonic licks in every key.',
    ],
    diagrams: [
      { type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic, box 1 (5th position). Roots highlighted.' },
      { type: 'tab', tab: BOX1_LICK, caption: 'Box 1 lick (original): down the box and back, ending on the root.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A minor pentatonic, box 1', scale: 'minor-pent', root: 'A', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'Pentatonic sequences', scale: 'minor-pent', root: 'A', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-035': {
    intro:
      'Bending a string, pushing it across the fretboard to raise its pitch, is the most expressive sound in rock and blues: it imitates the human voice. A bend only sounds good when it reaches the exact target note, so practise every bend against a reference.',
    steps: [
      'Play the target note first: G string, fret 9 (E). Listen to it.',
      'Now play fret 7 on the G string with the ring finger, with the middle and index fingers behind it on the same string helping.',
      'Push the string upwards (towards the ceiling) by turning your wrist, like turning a door handle, until it matches the fret-9 note. That is a whole-step bend.',
      'For a half step, the target is just one fret up: fret 8 bent to sound like fret 9 on the B string.',
      'Release: bend up, pick, then lower the string back to its normal pitch (marked r in tab) in time.',
      'Bend on the B string the same way. On the G and B strings push up; on the low strings you can pull down.',
      'Check with a tuner: play the target, then bend to the same reading. Aim for 9 out of 10.',
    ],
    mistakes: [
      { mistake: 'Bending with one finger only.', fix: 'Use two or three fingers together on the string. The wrist does the work, not the finger.' },
      { mistake: 'Bends that fall short of the note (out of tune).', fix: 'Always compare with the fretted target first. Bend slowly until it matches.' },
      { mistake: 'Other strings ringing during the bend.', fix: 'The bending finger mutes the string above; the picking hand mutes the lower strings.' },
    ],
    tips: [
      'Hook your thumb over the top of the neck when bending: it gives leverage.',
      'Lighter string gauges (9s or 10s on electric) make bending much easier.',
      'In tab: 7b = bend a whole step, 8b9 = bend a half step (to the sound of fret 9).',
    ],
    diagrams: [
      { type: 'tab', tab: BENDS, beatsPerBar: 3, caption: 'Bend drill (original): play the target note, then bend to it. Whole steps on the G and B strings, a half step, then bend and release.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Box 1: bend the notes on the G and B strings', scale: 'minor-pent', root: 'A', level: 1, bpm: [60, 80] },
    ],
  },

  'GP-036': {
    intro:
      'Vibrato is a regular, repeated small bend that makes a held note sing. It is the most personal part of a guitarist’s sound: you can recognise many famous players from their vibrato alone. Good vibrato is even and in time, not a nervous shake.',
    steps: [
      'Play the B string, fret 8 with the ring finger, supported by the middle and index fingers.',
      'Bend it slightly up and let it back down, again and again, using the wrist (rotating like a door handle).',
      'Make it rhythmic: one bend per beat at 60 BPM, then two per beat (eighths), then three (triplets).',
      'Try it wide (almost a half step) and narrow. Wide and slow suits blues and rock; narrow and fast suits other styles.',
      'Add vibrato at the top of a bend: bend up, then shake slightly below the target and back, without going sharp.',
      'Compare wrist vibrato with finger vibrato (side-to-side along the string, as classical players do).',
    ],
    mistakes: [
      { mistake: 'Fast, uneven, nervous vibrato.', fix: 'Slow down and play it with the metronome until it is perfectly even.' },
      { mistake: 'Vibrato on a bend that goes above the target note.', fix: 'At the top of a bend, relax down a little and return to the target; never push past it.' },
      { mistake: 'Starting vibrato immediately on every note.', fix: 'Hold the note straight for a moment, then add vibrato: it sounds more vocal.' },
    ],
    tips: [
      'Listen closely to your favourite players and copy the speed and width of their vibrato.',
      'Vibrato with the index finger is the hardest: practise it too.',
      'In tab, ~ after a note means vibrato.',
    ],
    diagrams: [
      { type: 'tab', tab: VIBRATO, perBeat: 1, beatsPerBar: 3, caption: 'Vibrato practice (original): on fretted notes, then at the top of a bend.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Vibrato in rhythm: one shake per filled box', level: 2, bpm: [60, 80] },
    ],
  },

  'GP-037': {
    intro:
      'The 12-bar blues is the most important chord progression in popular music: blues, rock and roll, jazz and funk are built on it. It uses three chords, I, IV and V, over 12 bars, and is often played with the shuffle (boogie) rhythm, a swinging long-short feel.',
    steps: [
      'Learn the form in E: | E | E | E | E | A | A | E | E | B | A | E | B |. That is one chorus.',
      'Count the bars out loud while strumming one chord per bar, until you can play three choruses without losing your place.',
      'Learn the shuffle pattern: power chord (root and 5th) for two eighths, then reach to the 6th with the ring finger for two eighths. Repeat.',
      'Play it in E (low E string), A (A string) and B (A string, fret 2) as in the tab.',
      'Swing it: the first of each pair of eighths is longer, the second shorter (“DAH-da DAH-da”).',
      'Play the whole 12-bar with the shuffle, then move it to A (A, D and E chords).',
    ],
    mistakes: [
      { mistake: 'Getting lost in the form.', fix: 'Learn landmarks: the change to IV at bar 5, the V at bar 9, and the turnaround at bar 12.' },
      { mistake: 'Straight (even) eighths.', fix: 'Say “DAH-da” and exaggerate the swing until it feels natural.' },
      { mistake: 'Fretting hand tension when reaching for the 6th.', fix: 'Keep the index anchored on the root and only stretch the ring finger.' },
    ],
    tips: [
      'I, IV and V in E are E, A and B; in A they are A, D and E.',
      'The last bar (the turnaround) goes to the V chord to bring you back to the top.',
      'Riffs & Solos has 12-bar blues backing tracks in every key.',
    ],
    diagrams: [
      { type: 'tab', tab: SHUFFLE, caption: 'Shuffle pattern on E, A and B: root + 5th, then root + 6th. Swing the eighths.' },
      { type: 'rhythm', grid: 'x-xx-xx-', caption: 'The swing feel sits between straight eighths and triplets: long-short, long-short.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: '12-bar changes in E: E → A → B7', chords: ['E', 'A', 'B7'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'chord-changes', label: '12-bar changes in A with 7ths: A7 → D7 → E7', chords: ['A7', 'D7', 'E7'], beatsPerChord: 4, bpm: [70, 110] },
    ],
  },

  'GP-038': {
    intro:
      'The blues scale is the minor pentatonic plus one extra note: the ♭5, the “blue note”. Used as a passing note between the 4th and 5th, it gives the gritty, crying sound of the blues. Combine it with bends, vibrato and call-and-response phrasing to tell a story over the 12 bars.',
    steps: [
      'Add the ♭5 to box 1 in A: fret 6 on the A string and fret 8 on the G string.',
      'Use it as a passing note: 4 → ♭5 → 5 or 5 → ♭5 → 4. Do not end phrases on it.',
      'Learn the lick below: bend, release, then descend through the blues scale to the root.',
      'Call and response: play a short phrase (the call), wait, then play an answer that ends on the root.',
      'Follow the chords: when the 12-bar moves to IV (D), target D; on V (E), target E or G♯.',
      'End each chorus with a turnaround lick and land on the root when the form restarts.',
      'Record three choruses over a backing track and listen back.',
    ],
    mistakes: [
      { mistake: 'Sitting on the ♭5.', fix: 'It is a tension note. Slide through it to the 4th or 5th.' },
      { mistake: 'Ignoring the chord changes.', fix: 'Count the bars while soloing and aim phrases at notes of the current chord.' },
      { mistake: 'Playing constantly.', fix: 'Leave space after each phrase, like a singer breathing.' },
    ],
    tips: [
      'Many blues solos repeat a phrase over I, then the same phrase over IV: the change of chord changes how it sounds.',
      'Start your first chorus quietly and simply; build up over the next two.',
      'The “Apply it” solos are full of call-and-response: listen for it.',
    ],
    diagrams: [
      { type: 'scale', scale: 'blues', root: 'A', box: 0, caption: 'A blues scale, box 1: the minor pentatonic plus the ♭5 (E♭).' },
      { type: 'tab', tab: BLUES_LICK, caption: 'Blues lick (original): bend and release on the B string, then down the scale to the root with vibrato.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A blues scale', scale: 'blues', root: 'A', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'E blues scale', scale: 'blues', root: 'E', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-039': {
    intro:
      'Box 1 is only one of five pentatonic shapes. The five boxes join together like puzzle pieces to cover the whole neck, so you can play the same scale anywhere. Connecting them lets you move around while soloing instead of being trapped in one spot.',
    steps: [
      'Learn box 2: it starts on the top note of box 1 on each string (frets 7–10 in A).',
      'Learn boxes 3, 4 and 5 the same way, each starting where the previous one ends. Box 5 connects back to box 1 an octave higher (frets 17–20) or lower (frets 3–5).',
      'Find the roots in each box: they are the landmarks that keep you oriented.',
      'Slide between boxes: play up box 1, slide with the ring finger on the G string into box 2, and come down box 2.',
      'Take one short lick and play it in all five positions.',
      'Improvise over a backing track using two neighbouring boxes, then three.',
    ],
    mistakes: [
      { mistake: 'Learning all five boxes as unrelated shapes.', fix: 'Each box shares its edge with the next one. Learn the connection, not just the shape.' },
      { mistake: 'Forgetting where the root is.', fix: 'Say “root” out loud whenever you play an A.' },
      { mistake: 'Only ever playing boxes 1 and 2.', fix: 'Spend a whole practice session in one unfamiliar box at a time.' },
    ],
    tips: [
      'The scale exercise below can show any box: use “New exercise” to rotate positions.',
      'In other keys, the five boxes are the same shapes, just in different places.',
      'The same five shapes also give the major pentatonic, starting from a different root (next step).',
    ],
    diagrams: [
      { type: 'scale', scale: 'minor-pent', root: 'A', box: 1, caption: 'A minor pentatonic, box 2.' },
      { type: 'scale', scale: 'minor-pent', root: 'A', box: 2, caption: 'A minor pentatonic, box 3.' },
      { type: 'scale', scale: 'minor-pent', root: 'A', box: 3, caption: 'A minor pentatonic, box 4.' },
      { type: 'scale', scale: 'minor-pent', root: 'A', box: 4, caption: 'A minor pentatonic, box 5.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A minor pentatonic, all positions', scale: 'minor-pent', root: 'A', level: 2, bpm: [60, 100] },
      { kind: 'scale', label: 'E minor pentatonic sequences', scale: 'minor-pent', root: 'E', level: 3, bpm: [60, 100] },
    ],
  },

  'GP-040': {
    intro:
      'The major pentatonic (1 2 3 5 6) sounds sweet and bright: country, Southern rock and happy blues. It uses exactly the same shapes as the minor pentatonic, three frets lower: A major pentatonic is box 1 of F♯ minor pentatonic. Mixing the major and minor pentatonic over a blues is the classic sound of rock and roll lead.',
    steps: [
      'Take your A minor pentatonic box 1 at fret 5 and move it down three frets to fret 2. That is A major pentatonic.',
      'Find the root A in the new position (low E fret 5 is still A, now under your pinky).',
      'Play A major pentatonic over an A major or A7 backing and hear how bright it sounds.',
      'Now mix: over the I chord (A7), slide from the minor 3rd (C) to the major 3rd (C♯) as in the lick below.',
      'Over a 12-bar in A, use major pentatonic over the I chord and minor pentatonic over the IV and V, then mix freely.',
      'Do it on purpose: play one chorus all major, one all minor, one mixed.',
    ],
    mistakes: [
      { mistake: 'Using the major pentatonic over a minor chord.', fix: 'Major pentatonic needs a major or dominant chord. Over minor chords, stay minor.' },
      { mistake: 'Losing the root after moving the shape.', fix: 'The shape moves, the root stays: A is still on fret 5 of the low E.' },
      { mistake: 'Landing on the minor 3rd over a major chord.', fix: 'Use the minor 3rd as a passing note into the major 3rd.' },
    ],
    tips: [
      'The relative minor (F♯m) and major (A) share the same five notes.',
      'Country players often bend the 2nd up to the 3rd: a sweet, steel-guitar sound.',
      'Mixing major and minor is the heart of the “Apply it” solos.',
    ],
    diagrams: [
      { type: 'scale', scale: 'major-pent', root: 'A', box: 0, caption: 'A major pentatonic: the minor pentatonic shape moved three frets down.' },
      { type: 'tab', tab: MAJOR_MINOR, caption: 'Major/minor mix (original): minor 3rd sliding to the major 3rd, ending on the root.' },
    ],
    exercises: [
      { kind: 'scale', label: 'A major pentatonic', scale: 'major-pent', root: 'A', level: 1, bpm: [60, 100] },
      { kind: 'scale', label: 'A major blues (mix of both)', scale: 'major-blues', root: 'A', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-041': {
    intro:
      'Phrasing is what turns notes into a musical statement. Great solos use space, rhythm and repetition like speech: a phrase, a pause, an answer. Limiting yourself to just a few notes forces you to make the rhythm and expression do the talking.',
    steps: [
      'Pick three notes from box 1 (for example, A, C and D on the G and B strings).',
      'Improvise over a backing track using only those three notes. Vary rhythm, length, bends and vibrato.',
      'Leave at least as much silence as playing. Count a full bar of rest between phrases.',
      'Call and response: play a short “question” that ends on a note other than the root, then an “answer” that ends on the root.',
      'Repeat a phrase and change only its ending. Repetition makes a solo memorable.',
      'Play the rhythm in the grid on one note, then on your three notes.',
      'Record a one-minute solo and listen: does it sound like someone speaking?',
    ],
    mistakes: [
      { mistake: 'Filling every beat.', fix: 'Silence is part of the music. Force yourself to rest a bar between phrases.' },
      { mistake: 'Every phrase starting on beat 1.', fix: 'Start phrases on the “&” of 1, on beat 2 or even beat 4.' },
      { mistake: 'Never repeating an idea.', fix: 'Play an idea twice, then develop it. Listeners need repetition to follow.' },
    ],
    tips: [
      'Sing a phrase, then play it: singing makes you breathe, which creates natural phrasing.',
      'Think of each phrase as a sentence with a full stop on the root.',
      'Try soloing with one string only: it makes you think about rhythm and slides.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x-x---x-x-x-----', caption: 'A phrase and its space: play your three notes in this rhythm, then rest.' },
      { type: 'fretboard', notes: ['3:5:C', '3:7:D', '2:5:E', '2:8:G', '1:5:A*'], frets: [5, 8], caption: 'A small set of notes from box 1. Make a whole solo from these.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Rhythm ideas for phrases', level: 3, bpm: [70, 90] },
      { kind: 'scale', label: 'Box 1 for improvising', scale: 'minor-pent', root: 'A', level: 1, bpm: [70, 90] },
    ],
  },

  'GP-042': {
    intro:
      'Learning complete solos by your heroes teaches you phrasing, technique and vocabulary that no exercise can. Learn them as close to the recording as you can: the exact bends, the vibrato, the timing, even the pick attack. Work mainly by ear and use tab only to check.',
    steps: [
      'Choose a solo from “Apply it” or one you love. Listen to it many times until you can sing it.',
      'Split it into short phrases (2–4 seconds each). Learn one phrase at a time.',
      'Find each phrase by ear: sing it, find the first note, then the rest. Check a licensed transcription if stuck.',
      'Copy the details: is that note bent or slid? How wide is the vibrato? Does it start on the beat?',
      'Slow the recording down (to 50–75%) and play along. Raise the speed as it gets comfortable.',
      'Join the phrases into sections, then play the whole solo with the record.',
    ],
    mistakes: [
      { mistake: 'Learning the notes but not the feel.', fix: 'Play along with the recording again and again; match the bends and timing exactly.' },
      { mistake: 'Trying the whole solo at once.', fix: 'Master phrase by phrase and join them only when each one is clean.' },
      { mistake: 'Trusting a tab blindly.', fix: 'Tabs are often wrong. Your ear and the recording are the final word.' },
    ],
    tips: [
      'Most classic solos use the pentatonic boxes you know: identify which box each phrase is in.',
      'Keep a “licks I stole” list in your notes. Reuse them in your own solos.',
      'Licensed tabs, official songbooks and lessons are the right sources for the exact notes.',
    ],
    diagrams: [
      { type: 'scale', scale: 'minor-pent', root: 'B', box: 0, caption: 'B minor pentatonic, box 1 (7th position): a common home for classic rock solos.' },
      { type: 'tab', tab: BLUES_LICK, caption: 'Use a lick like this (original) to practise copying bends and vibrato exactly from a recording.' },
    ],
    exercises: [
      { kind: 'scale', label: 'B minor pentatonic in all positions', scale: 'minor-pent', root: 'B', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-043': {
    intro:
      'Double stops are two notes played together, usually on neighbouring strings. They are the sound of early rock and roll and country lead: bright, rhythmic and bluesy. Pairs of notes a 3rd or a 6th apart sound sweet; a bent note held against an unbent one sounds raw and exciting.',
    steps: [
      'In A, barre the B and high e strings at fret 5 with the index finger. Strike both together.',
      'Bend-and-hold: put the ring finger on the G string at fret 7 and bend it up a whole step while the index holds the B string at fret 5. Strike both.',
      'Alternate between the barred pair and the bend, in rhythm, as in the tab.',
      'Learn 6ths on the G and high e strings (one string skipped): fret 6 + 5, fret 4 + 3, fret 2 + 2. Mute the B string with the underside of a finger.',
      'Learn 3rds on the G and B strings: frets 6 + 5, 4 + 3, 2 + 2.',
      'Play the tab below, then write your own rock and roll intro using these shapes.',
    ],
    mistakes: [
      { mistake: 'Only one note of the pair sounding.', fix: 'Pick both strings with one motion, angled across both.' },
      { mistake: 'The bent string pushing the other one out of tune.', fix: 'Keep the index flat and firm on the B string while the ring finger bends the G string.' },
      { mistake: 'The middle string ringing during 6ths.', fix: 'Let the fretting finger on the G string lightly touch the B string to mute it.' },
    ],
    tips: [
      'Pick double stops with short, fast, rhythmic strokes; they should sound like a horn section.',
      'Move the same shapes up the neck to follow the chords of a 12-bar.',
      'Sixths and thirds are all over soul and country guitar too.',
    ],
    diagrams: [
      { type: 'tab', tab: DOUBLE_STOPS, caption: 'Double-stop intro (original): barred pairs, a bend-and-hold, then 6ths and 3rds walking down.' },
      { type: 'fretboard', notes: ['3:6:C#', '1:5:A*', '3:4:B', '1:3:G', '3:2:A*', '1:2:F#'], frets: [2, 6], caption: '6ths on the G and high e strings in A (skip the B string).' },
    ],
    exercises: [
      { kind: 'scale', label: 'A major pentatonic (the notes behind the double stops)', scale: 'major-pent', root: 'A', level: 1, bpm: [80, 140] },
    ],
  },

  'GP-044': {
    intro:
      'Trills, rakes and legato runs add speed and drama to pentatonic playing. A trill is a rapid hammer-on and pull-off between two notes. A rake drags the pick across muted strings into a target note. Pentatonic legato uses hammer-ons going up and pull-offs coming down for fast, smooth runs.',
    steps: [
      'Trill: fret 5 on the G string with the index, then hammer and pull fret 7 with the ring finger as fast and evenly as you can for 10 seconds.',
      'Do it with every finger pair: 1–2, 1–3, 1–4, 2–3, 2–4, 3–4.',
      'Rake: mute the lower strings with the fretting hand, then drag the pick through them in one motion into a bent note on the B string.',
      'Legato descending: pick the top note of each string in box 1 and pull off to the lower one.',
      'Legato ascending: pick the low note on each string and hammer the higher one.',
      'Play the tabs below at 60 BPM, keeping hammered and picked notes the same volume, then build speed.',
    ],
    mistakes: [
      { mistake: 'Uneven trills that slow down.', fix: 'Trill with the metronome in triplets or sixteenths so the rhythm stays exact.' },
      { mistake: 'Rakes with ringing notes.', fix: 'The muted strings must be completely dead: the fretting fingers rest lightly on them.' },
      { mistake: 'Legato notes much quieter than picked notes.', fix: 'Hammer harder and pull off with a slight flick down.' },
    ],
    tips: [
      'Your pinky is weakest: give the 3–4 and 1–4 trills extra time.',
      'Rakes sound great into a note with vibrato at the end of a phrase.',
      'Legato runs feel easier with a little gain; check them clean for evenness too.',
    ],
    diagrams: [
      { type: 'tab', tab: TRILL_RAKE, caption: 'Trill, then a rake into a bend and release (original).' },
      { type: 'tab', tab: PENT_LEGATO, caption: 'Box 1 legato runs (original): pull-offs coming down, hammer-ons going up.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Box 1 runs: play them legato', scale: 'minor-pent', root: 'A', level: 2, bpm: [60, 100] },
      { kind: 'picking', label: 'Finger strength permutations', pattern: 'spider', level: 2, bpm: [60, 100] },
    ],
  },

  'GP-045': {
    intro:
      'Transcribing means working out music by ear and writing it down. It is the best ear training there is, because it connects real music to your fretboard. Start with short riffs and bass lines: they are usually one note at a time and repeat often.',
    steps: [
      'Choose a short riff or bass line (4–8 notes) from a song you like.',
      'Listen to it several times, then sing it until you know it by heart.',
      'Find the first note: sing it and search on the low strings until it matches. Most riffs start on the key’s root.',
      'Find each next note: is it higher or lower? By a little or a lot? Try the pentatonic notes first.',
      'Work out the rhythm: count along and write which beat each note falls on.',
      'Write it as tab, then play along with the recording to check. Correct anything that clashes.',
      'Do one riff per week. Try the original bass-line exercise below as a warm-up: play it, then check it by ear against the audio.',
    ],
    mistakes: [
      { mistake: 'Looking up the tab when it gets hard.', fix: 'Struggling is the training. Only check a tab after you have a full attempt.' },
      { mistake: 'Getting stuck on one note.', fix: 'Skip it, finish the rest, and come back. Context often makes it obvious.' },
      { mistake: 'Ignoring rhythm.', fix: 'Notes in the wrong rhythm are not the riff. Count while you listen.' },
    ],
    tips: [
      'Bass lines are easiest to hear with headphones or by boosting the bass.',
      'Most rock riffs use the minor pentatonic: guess from it first.',
      'Keep your transcriptions in a notebook. After a year, you will have your own riff library.',
    ],
    diagrams: [
      { type: 'tab', tab: TRANSCRIBE, caption: 'Bass-line style exercise (original): play it, then try to sing it back from memory.' },
      { type: 'scale', scale: 'minor-pent', root: 'E', box: 0, caption: 'E minor pentatonic in open position: try it first when working out a rock riff.' },
    ],
    exercises: [
      { kind: 'notes', label: 'Know your note names: it makes writing transcriptions faster', strings: [0, 1, 2], naturalOnly: false, bpm: [60, 60] },
      { kind: 'scale', label: 'E minor pentatonic', scale: 'minor-pent', root: 'E', level: 1, bpm: [60, 100] },
    ],
  },
}

export default content
