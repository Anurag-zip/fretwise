// Stage 9 · Advanced Harmony & Jazz Guitar. Lesson content for GP-104 … GP-119.
// All tabs and lines here are original exercises written for Fretwise.

import type { DiagramSpec, StepContent } from '../types'

const box = (name: string, frets: (number | null)[], fingers: number[], caption: string, extra: { barre?: number; baseFret?: number } = {}): DiagramSpec => ({
  type: 'chord',
  name,
  frets,
  fingers,
  caption,
  ...extra,
})

const II_V_I_LINE = `
e|-----------------|-----------------|-----------------|
B|---------6-------|-------6---------|---------5-------|
G|-------5---7-5---|---4-7---7-4-----|-------4---4-5---|
D|---3-7---------7-|-5-----------5-3-|---2-5---------5-|
A|-5---------------|-----------------|-3---------------|
E|-----------------|-----------------|-----------------|`

const BEBOP = `
e|-----------------|-----------------|
B|-8-7-6-5---------|-6-4-5-----------|
G|---------7-5-4-2-|-------5---------|
D|-----------------|---------5-2-----|
A|-----------------|-------------3-3-|
E|-----------------|-----------------|`

const OCTAVES = `
e|--------------------|
B|--------------------|
G|-5-7-9-12-14-12-9-7-|
D|--------------------|
A|-3-5-7-10-12-10-7-5-|
E|--------------------|`

const TWO_VOICE = `
e|-3-2-0---|---------|---------|-----0-|
B|-------3-|-0-3-1-0-|-----1-0-|-0-----|
G|---------|---------|-2-4-----|-------|
D|---------|---------|---------|---2---|
A|---------|-----0---|-2---2---|-------|
E|-0---2---|-3-------|---------|-0---0-|`

const SIDE_SLIP = `
e|-----------------|-----------------|---------5-8-5---|
B|-------5-8-5-----|-------6-9-6-----|-------5-------8-|
G|---5-7-------7-5-|---6-8-------8-6-|---5-7-----------|
D|-7---------------|-8---------------|-7---------------|
A|-----------------|-----------------|-----------------|
E|-----------------|-----------------|-----------------|`

const content: Record<string, StepContent> = {
  'GP-104': {
    intro:
      'Shell voicings are the backbone of jazz rhythm guitar: just the root, 3rd and 7th of each chord. The 3rd and 7th define the chord’s quality, the root anchors it, and leaving out everything else keeps the sound clean and light so it sits under a soloist. Comping means accompanying with short, rhythmic chord stabs.',
    steps: [
      'Learn the six shells: maj7, 7 and m7 with the root on the low E (strings 6-4-3) and on the A string (strings 5-4-3).',
      'Notice how one note changes the chord: lower the 7th from maj7 to 7; lower the 3rd from 7 to m7.',
      'Play a ii–V–I in C with shells: Dm7 (root on A) → G7 (root on E) → Cmaj7 (root on A). The hand barely moves.',
      'Comp in the Charleston rhythm (beat 1 and the “and” of 2), keeping chords short.',
      'Try Freddie Green-style quarter-note comping: four even strums per bar with a light touch.',
      'Comp through a jazz standard with shell voicings over a backing track.',
    ],
    mistakes: [
      { mistake: 'Letting the open strings ring under shells.', fix: 'Mute the unused strings with the fretting fingers and the side of the index.' },
      { mistake: 'Comping too often and too loud.', fix: 'Jazz comping supports; leave space for the soloist.' },
      { mistake: 'Jumping around the neck between chords.', fix: 'Alternate root-on-E and root-on-A shapes so changes stay close.' },
    ],
    tips: [
      'Shells are the first thing to learn for any standard: get the changes under your fingers before adding colour.',
      'Play shells with the fingers (thumb on the root, fingers on 3 and 7) for a soft, piano-like sound.',
      'Learn the tunes in “Apply it” with shells first.',
    ],
    diagrams: [
      box('Gmaj7', [3, null, 4, 4, null, null], [2, 0, 3, 4, 0, 0], 'Root on E, R-7-3: maj7 shell.'),
      box('G7', [3, null, 3, 4, null, null], [2, 0, 3, 4, 0, 0], 'Dominant 7 shell: the 7th drops a half step.'),
      box('Gm7', [3, null, 3, 3, null, null], [2, 0, 3, 4, 0, 0], 'Minor 7 shell: the 3rd drops too.'),
      box('Cmaj7', [null, 3, 2, 4, null, null], [0, 2, 1, 4, 0, 0], 'Root on A, R-3-7: maj7 shell.'),
      box('C7', [null, 3, 2, 3, null, null], [0, 2, 1, 3, 0, 0], 'Root on A: dominant 7 shell.'),
      { type: 'rhythm', grid: 'x-----x---------', caption: 'The Charleston comping rhythm: beat 1 and the “and” of beat 2.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'ii–V–I in C: Dm7 → G7 → Cmaj7', chords: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'], beatsPerChord: 4, bpm: [60, 120] },
      { kind: 'rhythm', label: 'Syncopated comping rhythms', level: 3, bpm: [80, 140] },
    ],
  },

  'GP-105': {
    intro:
      'Drop-2 and drop-3 voicings are four-note 7th chords that spread the notes so they fit the guitar’s strings. Each chord has four inversions (root, 3rd, 5th or 7th in the bass), and choosing the nearest inversion for each chord lets you voice-lead: every note moves by the smallest step to the next chord, like a choir.',
    steps: [
      'A drop-2 voicing takes a close chord (C E G B) and drops the second-highest note an octave: G C E B. On guitar, strings 4-3-2-1 or 5-4-3-2.',
      'Learn the four inversions of Cmaj7 drop-2 on strings 4-3-2-1. Then C7, Cm7 and Cm7♭5 by lowering single notes.',
      'Voice-lead a ii–V–I: Dm7 (frets 10-10-10-10) → G7 (9-10-8-10) → Cmaj7 (9-9-8-8), in the diagrams. Each note moves a step or stays.',
      'Learn the same on strings 5-4-3-2.',
      'Drop-3 voicings (strings 6-4-3-2) skip the 5th string: a fuller sound with the bass on the low E.',
      'Play voice-led ii–V–Is in drop-2 in five keys.',
    ],
    mistakes: [
      { mistake: 'Jumping to root-position shapes for every chord.', fix: 'Choose the inversion closest to the previous chord.' },
      { mistake: 'Learning shapes without knowing the chord tones.', fix: 'Name the interval under each finger (R, 3, 5, 7).' },
      { mistake: 'Buzzing on stretched voicings.', fix: 'Adjust the thumb position and arch the fingers; some shapes need practice to sound cleanly.' },
    ],
    tips: [
      'In voice-led ii–V–Is, the 7th of each chord falls a half step to the 3rd of the next.',
      'Drop-2 voicings on the top four strings are perfect for chord melody (Stage 8).',
      'Learning one inversion per day keeps it manageable.',
    ],
    diagrams: [
      box('Dm7', [null, null, 10, 10, 10, 10], [0, 0, 1, 1, 1, 1], 'Dm7 drop-2 (7th in the bass).', { baseFret: 8, barre: 10 }),
      box('G7', [null, null, 9, 10, 8, 10], [0, 0, 2, 3, 1, 4], 'G7 drop-2 (3rd in the bass): C drops to B.', { baseFret: 8 }),
      box('Cmaj7', [null, null, 9, 9, 8, 8], [0, 0, 3, 4, 1, 2], 'Cmaj7 drop-2: F drops to E, D drops to C.', { baseFret: 8 }),
      box('Cmaj7', [null, null, 10, 12, 12, 12], [0, 0, 1, 3, 3, 3], 'Cmaj7 drop-2, root position on strings 4-3-2-1.', { baseFret: 10 }),
    ],
    exercises: [{ kind: 'chord-changes', label: 'ii–V–I in G: Am7 → D7 → Gmaj7', chords: ['Am7', 'D7', 'Gmaj7', 'Gmaj7'], beatsPerChord: 4, bpm: [60, 110] }],
  },

  'GP-106': {
    intro:
      'Extended chords add the 9th, 11th or 13th on top of a 7th chord for a richer colour. Altered dominants add tension by raising or lowering the 5th and 9th (♭9, ♯9, ♭5, ♯5), so the resolution to the next chord feels stronger. Swapping them into a blues or a ii–V makes ordinary progressions sound jazzy.',
    steps: [
      'Learn C9 and G13 (diagrams). The 9th and 13th replace the root or 5th, which are often left out.',
      'Learn the 7♯9 (the “Hendrix chord”) and 7♭9 shapes on E.',
      'Play a 12-bar blues in A with 9th chords (A9, D9, E9) instead of plain 7ths.',
      'In a ii–V–I, replace the V with V7♭9 or V7♯9 and hear the stronger pull to I.',
      'Learn a 7alt voicing (♯9 and ♭13): the most tense dominant.',
      'Use three different altered dominants musically in a tune.',
    ],
    mistakes: [
      { mistake: 'Altering every dominant chord.', fix: 'Altered dominants want to resolve; use them on V chords that go somewhere.' },
      { mistake: 'Using altered chords against an unaltered melody note.', fix: 'Check the melody: if it holds the natural 9 or 5, do not alter that note.' },
      { mistake: 'Big, muddy voicings.', fix: 'Four notes are enough; leave out the root if the bass plays it.' },
    ],
    tips: [
      '7♯9 is also a blues-rock and funk sound.',
      'Altered chords go with the altered scale (GP-110).',
      'The 13 chord is the classic sound of swing and soul.',
    ],
    diagrams: [
      box('C9', [null, 3, 2, 3, 3, null], [0, 2, 1, 3, 3, 0], 'C9: 3rd, 7th and 9th over the root.', { barre: 3 }),
      box('G13', [3, null, 3, 4, 5, null], [1, 0, 2, 3, 4, 0], 'G13: R, 7, 3, 13.'),
      box('E7#9', [null, 7, 6, 7, 8, null], [0, 2, 1, 3, 4, 0], 'E7♯9: the “Hendrix chord”.', { baseFret: 6 }),
      box('E7b9', [null, 7, 6, 7, 6, null], [0, 3, 1, 4, 2, 0], 'E7♭9: dark tension that pulls to A minor.', { baseFret: 6 }),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Dominant blues: A7 → D7 → A7 → E7', chords: ['A7', 'D7', 'A7', 'E7'], beatsPerChord: 4, bpm: [70, 120] },
      { kind: 'scale', label: 'G altered scale (for altered dominants)', scale: 'altered', root: 'G', level: 3, bpm: [60, 100] },
    ],
  },

  'GP-107': {
    intro:
      'The ii–V–I is the most important progression in jazz: hundreds of standards are built from chains of them. In major it is m7 → 7 → maj7; in minor it is m7♭5 → 7♭9 → m. Being able to play both, with chords and lines, in all 12 keys is the jazz guitarist’s core skill.',
    steps: [
      'Play the major ii–V–I in C with shells, then drop-2.',
      'Play the minor ii–V–i in A: Bm7♭5 → E7(♭9) → Am.',
      'Move both around the cycle of fourths: C, F, B♭, E♭, A♭… one key a day.',
      'Learn the original line in the tab: Dm7 arpeggio → G7 arpeggio → Cmaj7, each targeting chord tones on the beat.',
      'Transpose the line to other keys by moving it to the new root.',
      'Play ii–V–Is in all 12 keys, chords and lines.',
    ],
    mistakes: [
      { mistake: 'Practising only in C and G.', fix: 'Follow the cycle of fourths so every key gets attention.' },
      { mistake: 'Running scales without hitting chord tones.', fix: 'Land on the 3rd or 7th of each chord on the downbeat when the chord changes.' },
      { mistake: 'Forgetting the minor ii–V.', fix: 'Minor ii–Vs are just as common in standards; practise both every day.' },
    ],
    tips: [
      'The 7th of the ii chord falls a half step to the 3rd of the V chord: a guide-tone line.',
      'In the two songs in “Apply it”, mark every ii–V–I you can find.',
      'The Music Theory section covers ii–V–I harmony in detail.',
    ],
    diagrams: [
      { type: 'tab', tab: II_V_I_LINE, caption: 'ii–V–I line in C (original): Dm7 → G7 → Cmaj7, chord tones on the beats.' },
      box('Bm7b5', [null, 2, 3, 2, 3, null], [0, 1, 3, 2, 4, 0], 'Bm7♭5: the ii chord of A minor.'),
      box('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'E7 (add ♭9 for extra tension) → Am.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Major ii–V–I in C', chords: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'], beatsPerChord: 4, bpm: [60, 120] },
      { kind: 'chord-changes', label: 'Minor ii–V–i in A', chords: ['Bm7b5', 'E7', 'Am', 'Am'], beatsPerChord: 4, bpm: [60, 120] },
    ],
  },

  'GP-108': {
    intro:
      'Two forms appear constantly at jam sessions. The jazz blues is a 12-bar blues with extra ii–Vs and passing chords (F7 | B♭7 | F7 | Cm7 F7 | B♭7 | B°7 | F7 | D7 | Gm7 | C7 | F7 D7 | Gm7 C7). Rhythm changes is a 32-bar AABA form in B♭ based on a classic swing tune’s chords: fast I–vi–ii–V turnarounds in the A sections and a cycle of dominants in the bridge.',
    steps: [
      'Learn the F jazz blues chords with shells (in the intro above), slowly, over a backing track.',
      'Solo over the blues with the F blues scale, then add chord tones on each chord.',
      'Learn the rhythm changes A section: B♭ G7 | Cm7 F7, repeated, with a turnaround.',
      'Bridge: D7 (2 bars) → G7 (2) → C7 (2) → F7 (2): a cycle of dominants.',
      'Solo over rhythm changes with arpeggios: outline each chord change.',
      'Solo one chorus over each form with a backing track.',
    ],
    mistakes: [
      { mistake: 'Playing only the blues scale over the jazz blues.', fix: 'Mix blues phrases with chord-tone lines on the ii–Vs.' },
      { mistake: 'Getting lost in the 32-bar form.', fix: 'Count sections (A A B A) and memorise the bridge separately.' },
      { mistake: 'Fast tempo too soon.', fix: 'Rhythm changes are often fast: start at 120 BPM and build.' },
    ],
    tips: [
      'Bebop heads in “Apply it” use these exact forms.',
      'In rhythm changes, playing B♭ major pentatonic over the A sections is a good start.',
      'The bridge is four dominants: use their arpeggios or the Mixolydian scale on each.',
    ],
    diagrams: [
      box('F7', [1, 3, 1, 2, 1, 1], [1, 3, 1, 2, 1, 1], 'F7: the I chord of the F jazz blues.', { barre: 1 }),
      box('Bb7', [null, 1, 3, 1, 3, 1], [0, 1, 3, 1, 4, 1], 'B♭7: the IV chord (and the I of rhythm changes).', { barre: 1 }),
      { type: 'scale', scale: 'blues', root: 'F', box: 0, caption: 'F blues scale for the jazz blues.' },
    ],
    exercises: [
      { kind: 'scale', label: 'F blues scale', scale: 'blues', root: 'F', level: 3, bpm: [80, 140] },
      { kind: 'chord-changes', label: 'Bridge-style cycle of dominants: D7 → G7 → C7 → E7', chords: ['D7', 'G7', 'C7', 'E7'], beatsPerChord: 8, bpm: [80, 140] },
    ],
  },

  'GP-109': {
    intro:
      'Bebop is the language of modern jazz: fast eighth-note lines that land chord tones on the beat, using chromatic passing tones and enclosures (approaching a target note from above and below). Bebop scales add one chromatic passing note to a 7-note scale so that chord tones fall on the downbeats when you run them in eighths.',
    steps: [
      'Bebop dominant scale: Mixolydian plus the major 7th (G A B C D E F F♯ G). Descend it in eighths from the root: chord tones fall on beats 1-2-3-4.',
      'Enclosure: target a note by playing the note above it, then the note below, then the target (F → D♯ → E).',
      'Play the original line in the tab: bebop scale down over G7, then an enclosure onto E (the 3rd of C).',
      'Add chromatic passing tones between chord tones in your own lines.',
      'Learn a bebop head from a recording, slowly.',
      'Play the head and one chorus of your own bebop lines over the form.',
    ],
    mistakes: [
      { mistake: 'Chromatic notes on the downbeat.', fix: 'Chromatic and passing notes go on off-beats; chord tones on the beat.' },
      { mistake: 'Straight eighths.', fix: 'Swing them: long-short, with accents on the off-beats.' },
      { mistake: 'Learning licks without context.', fix: 'Learn where each lick comes from in a solo and over which chords.' },
    ],
    tips: [
      'Transcribing (Stage 11) is the best way to learn bebop language.',
      'Practise lines at slow tempos with swing feel and ghosted notes.',
      'Bebop heads are excellent technique studies.',
    ],
    diagrams: [
      { type: 'tab', tab: BEBOP, caption: 'Bebop line (original): G bebop dominant descending, then an enclosure (F → D♯ → E) onto the 3rd of C.' },
      { type: 'scale', scale: 'bebop-dominant', root: 'G', box: 0, caption: 'G bebop dominant: Mixolydian plus the passing F♯.' },
    ],
    exercises: [
      { kind: 'scale', label: 'G bebop dominant in eighths', scale: 'bebop-dominant', root: 'G', level: 3, bpm: [80, 160] },
      { kind: 'picking', label: 'Chromatic passing-tone technique', pattern: 'chromatic', level: 4, bpm: [80, 140] },
    ],
  },

  'GP-110': {
    intro:
      'The modes of melodic minor and harmonic minor give jazz its modern colours. Lydian dominant (4th mode of melodic minor) suits dominant chords that do not resolve; the altered scale (7th mode) suits V7alt chords that do. Phrygian dominant (5th mode of harmonic minor) suits V7♭9 in minor keys, and Locrian ♮2 suits m7♭5.',
    steps: [
      'Learn the melodic minor scale: a major scale with a ♭3 (C D E♭ F G A B).',
      'Lydian dominant: 1 2 3 ♯4 5 6 ♭7. Play G Lydian dominant over a G7 that stays put or moves to a non-tonic chord.',
      'Altered: 1 ♭9 ♯9 3 ♭5 ♯5 ♭7. Play G altered over G7alt → C.',
      'Phrygian dominant over E7♭9 → Am; Locrian ♮2 over Bm7♭5.',
      'Shortcut: G altered = A♭ melodic minor. G Lydian dominant = D melodic minor.',
      'Use the altered scale on V7alt and Lydian dominant on a non-resolving 7th in a tune.',
    ],
    mistakes: [
      { mistake: 'Thinking of them as new shapes to memorise.', fix: 'They are modes of melodic minor; learn melodic minor well and shift the start.' },
      { mistake: 'Using altered over every dominant.', fix: 'Altered wants to resolve; Lydian dominant or Mixolydian on static dominants.' },
      { mistake: 'Running the whole scale.', fix: 'Aim for the colour notes: ♯4 in Lydian dominant, ♭9/♯9/♯5 in altered.' },
    ],
    tips: [
      'Melodic minor on guitar has neat 3-notes-per-string shapes.',
      'Record a vamp of G7 and practise each scale over it.',
      'All these scales are on the Scales page in every key.',
    ],
    diagrams: [
      { type: 'scale', scale: 'lydian-dom', root: 'G', box: 0, caption: 'G Lydian dominant: the ♯4 (C♯) is the colour note.' },
      { type: 'scale', scale: 'altered', root: 'G', box: 0, caption: 'G altered: every tension (♭9 ♯9 ♭5 ♯5).' },
      { type: 'scale', scale: 'melodic-minor', root: 'C', box: 0, caption: 'C melodic minor: the parent of these modes.' },
    ],
    exercises: [
      { kind: 'scale', label: 'G Lydian dominant', scale: 'lydian-dom', root: 'G', level: 3, bpm: [60, 110] },
      { kind: 'scale', label: 'G altered', scale: 'altered', root: 'G', level: 3, bpm: [60, 110] },
      { kind: 'scale', label: 'B Locrian ♮2', scale: 'locrian-nat2', root: 'B', level: 3, bpm: [60, 110] },
    ],
  },

  'GP-111': {
    intro:
      'Reharmonization replaces a song’s chords with new ones that still fit the melody. Common tools: the tritone sub (replace V7 with the 7th chord a tritone away: D♭7 for G7), the backdoor ii–V (Fm7 → B♭7 → C), diminished passing chords between diatonic chords (C → C♯°7 → Dm7), and adding ii–Vs before any chord.',
    steps: [
      'Tritone sub: in Dm7 → G7 → Cmaj7, play D♭7 instead of G7. The bass now moves chromatically: D → D♭ → C.',
      'Backdoor ii–V: replace Dm7 → G7 with Fm7 → B♭7 before Cmaj7.',
      'Diminished passing chords: C → C♯°7 → Dm7 and D♯°7 → Em7.',
      'Add a ii–V before any important chord (Em7 → A7 → Dm7).',
      'Check each change against the melody: the melody note should still fit the new chord.',
      'Reharmonize one jazz standard and one pop song.',
    ],
    mistakes: [
      { mistake: 'Clashing with the melody.', fix: 'Check the melody note on each beat against the new chord tones.' },
      { mistake: 'Reharmonizing everything.', fix: 'One or two changes per phrase are usually enough.' },
      { mistake: 'Losing the song’s character.', fix: 'Keep the main cadences recognisable.' },
    ],
    tips: [
      'The tritone sub works because G7 and D♭7 share the same 3rd and 7th (B and F).',
      'Diminished passing chords are a quick way to make pop songs sound like old standards.',
      'Write your reharmonizations down; they become your arranging vocabulary.',
    ],
    diagrams: [
      box('G7', [3, null, 3, 4, null, null], [2, 0, 3, 4, 0, 0], 'G7 shell: 3rd B and 7th F.'),
      box('Db7', [null, 4, 3, 4, null, null], [0, 2, 1, 3, 0, 0], 'D♭7 shell: the same two notes (F and C♭ = B) swap roles.', { baseFret: 3 }),
      box('C#dim7', [null, 4, 5, 3, 5, null], [0, 2, 3, 1, 4, 0], 'C♯°7: a passing chord from C to Dm7.', { baseFret: 3 }),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Reharm drill: C → A7 → Dm7 → G7', chords: ['C', 'A7', 'Dm7', 'G7'], beatsPerChord: 4, bpm: [60, 110] }],
  },

  'GP-112': {
    intro:
      'Modern jazz voicings avoid the stacked-3rds sound. Upper structures put a simple triad over a bass note or chord to imply extensions (a D triad over C7 gives the 9, ♯11 and 13). Quartal voicings stack 4ths for an open, modal sound, like the famous “So What” voicing (three 4ths and a major 3rd). Triad pairs use two neighbouring triads for modern lines.',
    steps: [
      'Quartal voicing: the open strings E-A-D-G-B are already a “So What” voicing over E.',
      'Move the shape: the same intervals at fret 10 on strings 6–2 give a D minor modal voicing.',
      'Comp over a D Dorian vamp by moving quartal shapes up and down the scale.',
      'Upper structure: play a D triad over a C bass (D/C) for a C7(♯11)-type sound.',
      'Triad pairs: alternate C and D triads in lines over a D7sus or Lydian sound.',
      'Comp a modal tune with quartal voicings.',
    ],
    mistakes: [
      { mistake: 'Using quartal voicings on fast ii–Vs.', fix: 'They shine on modal, static harmony.' },
      { mistake: 'Upper structures without the bass in mind.', fix: 'The bass note or bass player defines the chord: the triad only adds colour.' },
      { mistake: 'Thinking of these as new chord names.', fix: 'Think in shapes over roots and let your ear judge.' },
    ],
    tips: [
      'Modal comping often moves the same voicing through the scale.',
      'Triad pairs work best with triads a whole step apart.',
      'The modal classic in “Apply it” is the textbook example.',
    ],
    diagrams: [
      box('Em11', [0, 0, 0, 0, 0, null], [0, 0, 0, 0, 0, 0], 'Quartal “So What”-type voicing from open strings: E A D G B.'),
      box('Dm11', [10, 10, 10, 10, 10, null], [1, 1, 1, 1, 1, 0], 'The same stack of 4ths at fret 10: D G C F A.', { baseFret: 10, barre: 10 }),
      box('D/C', [null, 3, null, 2, 3, 2], [0, 3, 0, 1, 4, 2], 'Upper structure: a D triad over a C bass.'),
      { type: 'scale', scale: 'dorian', root: 'D', box: 0, caption: 'D Dorian: move quartal voicings through these notes.' },
    ],
    exercises: [{ kind: 'scale', label: 'D Dorian for modal comping', scale: 'dorian', root: 'D', level: 3, bpm: [60, 110] }],
  },

  'GP-113': {
    intro:
      'Octave playing doubles a melody at the octave for a big, round sound, famously used by jazz guitarists playing with the thumb. The shape spans two frets across one muted string, so it moves easily, and the thumb gives a warm attack.',
    steps: [
      'Octave shape on strings 5 and 3: index on the A string, ring or little finger two frets higher on the G string.',
      'Mute the D string between them with the underside of the index finger.',
      'Strum all three strings with the thumb (or pick): only the two octave notes sound.',
      'Play the melody in the tab (original) in octaves.',
      'Use the strings 6 and 4 shape as well; on strings 4 and 2 or 3 and 1 the stretch is three frets.',
      'Play a melody in octaves at tempo with a swing feel.',
    ],
    mistakes: [
      { mistake: 'The middle string sounding.', fix: 'Press the underside of the index lightly on it so it is fully muted.' },
      { mistake: 'Stiff shifts.', fix: 'Keep the shape relaxed and shift the whole hand as one.' },
      { mistake: 'Thin sound.', fix: 'Use the thumb and the neck pickup for a warm tone.' },
    ],
    tips: [
      'Octaves are also great in rock and funk melodies.',
      'The thumb can strum down and up for fast octave lines.',
      'Try combining octaves and chords in solos for a big climax.',
    ],
    diagrams: [
      { type: 'tab', tab: OCTAVES, caption: 'Octave melody in C (original): strings 5 and 3, the D string muted.' },
      {
        type: 'fretboard',
        notes: ['5:3:C', '3:5:C', '6:5:A', '4:7:A', '4:5:G', '2:8:G'],
        frets: [2, 9],
        caption: 'Octave shapes: two frets apart on strings 6/4 and 5/3, three frets on 4/2.',
      },
    ],
    exercises: [{ kind: 'scale', label: 'C major: play each note as an octave', scale: 'ionian', root: 'C', level: 2, bpm: [60, 120] }],
  },

  'GP-114': {
    intro:
      'Gypsy jazz (jazz manouche) is swing played on acoustic guitars with a driving rhythm called la pompe and fiery, arpeggio-based lead lines. Lead players use a rest-stroke picking technique: the pick goes through the string and rests on the next one, which gives power and volume on an unamplified guitar.',
    steps: [
      'La pompe: a short, percussive downstroke on beats 1 and 3, and an up-down “pump” into beats 2 and 4 (strum pattern).',
      'Release the chord pressure immediately after each strum so the chord is short.',
      'Learn minor-6 and 7th chord shapes (Am6, Dm6, E7).',
      'Rest-stroke picking: downstrokes rest on the next string. Use downstrokes on every string change towards the floor.',
      'Play arpeggios of Am6 and E7 as lead lines.',
      'Play a minor-swing style rhythm and a head.',
    ],
    mistakes: [
      { mistake: 'Long, ringing pompe strums.', fix: 'Choke every strum short by releasing the fretting pressure.' },
      { mistake: 'Even accents on all beats.', fix: 'Beats 2 and 4 get the accent.' },
      { mistake: 'Picking from the fingers.', fix: 'Gypsy picking comes from the wrist with a floating hand.' },
    ],
    tips: [
      'A thick pick improves the tone and volume.',
      'Most gypsy jazz tunes use minor-6, 6/9 and dominant-7 chords.',
      'Listen to recordings of the tune in “Apply it” for the swing feel.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - U D> D - U D>', caption: 'La pompe: short downstrokes on 1 and 3, a pumped up-down into accented 2 and 4.' },
      box('Am6', [null, 0, 2, 2, 1, 2], [0, 0, 2, 3, 1, 4], 'Am6: the classic gypsy-jazz minor chord.'),
      box('Dm6', [null, null, 0, 2, 0, 1], [0, 0, 0, 2, 0, 1], 'Dm6: the iv chord.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Minor swing-style changes: Am → Dm → E7 → Am', chords: ['Am', 'Dm', 'E7', 'Am'], beatsPerChord: 8, bpm: [100, 180] },
      { kind: 'strum', label: 'Swing strumming', level: 3, bpm: [100, 160] },
    ],
  },

  'GP-115': {
    intro:
      'Bossa nova combines samba rhythm with jazz harmony, played softly with the thumb and fingers. The thumb plays the bass on beats 1 and 3 (often root and 5th) while the fingers pluck syncopated chord stabs. Latin jazz adds samba and other Afro-Cuban rhythms to jazz standards.',
    steps: [
      'Thumb: alternate root and 5th on beats 1 and 3 (half notes) – steady as a clock.',
      'Fingers: pluck the chord (i-m-a together) in the syncopated rhythm on the grid.',
      'Combine slowly, then loop a two-bar pattern over Am7 → D7.',
      'Use jazz voicings: m7, maj7, 7(9), m7♭5.',
      'Samba: faster, with a more driving feel and 16th-note syncopation.',
      'Comp a bossa standard, and sing or play the melody over it.',
    ],
    mistakes: [
      { mistake: 'Playing too hard.', fix: 'Bossa is gentle: soft thumb, soft fingers.' },
      { mistake: 'The thumb following the fingers’ syncopation.', fix: 'Practise the thumb alone until it is automatic.' },
      { mistake: 'Heavy, rushed tempo.', fix: 'Bossa is relaxed: around 120–140 BPM in half time.' },
    ],
    tips: [
      'A nylon-string guitar is the classic bossa sound.',
      'Listen to recordings of the standards in “Apply it” for the rhythm.',
      'The same pattern works over any two-chord vamp.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x---x---x---x---', caption: 'Thumb: steady bass notes, alternating root and 5th.' },
      { type: 'rhythm', grid: 'x--x--x---x--x--', caption: 'Fingers: a syncopated bossa chord rhythm (the bass keeps going underneath).' },
      box('Am7', [null, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0], 'Am7: a common bossa colour.'),
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Bossa vamp: Am7 ↔ D7', chords: ['Am7', 'D7'], beatsPerChord: 8, bpm: [100, 140] },
      { kind: 'rhythm', label: 'Syncopation reading', level: 4, bpm: [80, 120] },
    ],
  },

  'GP-116': {
    intro:
      'Jazz repertoire is the shared set of tunes (standards) that musicians call at jam sessions. Knowing tunes from memory, melody and chords, is what lets you play with anyone. Standards come in a handful of forms (AABA, ABAC, 12-bar blues) from different eras: swing, bebop, cool jazz, modal and bossa.',
    steps: [
      'Pick 10 standards across forms: blues, AABA, ABAC, minor, bossa, a waltz and an odd-meter tune.',
      'For each tune, learn the melody by ear from a recording, then the chords with shells.',
      'Identify the form and mark the ii–V–Is.',
      'Play each tune from memory over a backing track.',
      'Trade fours: alternate 4-bar solos with the backing track (or a friend).',
      'Build to 10 standards from memory over six months.',
    ],
    mistakes: [
      { mistake: 'Relying on lead sheets.', fix: 'Memorise tunes; reading prevents you from listening.' },
      { mistake: 'Learning only the chords.', fix: 'The melody is the tune. Learn it first.' },
      { mistake: 'Learning all tunes in one key.', fix: 'Learn them in their usual keys, then transpose one or two.' },
    ],
    tips: [
      'Learn tunes from vocal versions to understand the melody and the words’ phrasing (sing along, no need to learn lyrics by heart).',
      'One tune per two weeks gets you 10 in five months.',
      'Keep a list of your tunes with keys and forms.',
    ],
    diagrams: [
      box('Cmaj7', [null, 3, 2, 4, null, null], [0, 2, 1, 4, 0, 0], 'Shell voicings get you through any standard quickly.'),
      { type: 'rhythm', grid: 'x-----x---------', caption: 'Comp with the Charleston rhythm when learning a new tune.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Practice form: Am7 → D7 → Gmaj7 → Cmaj7', chords: ['Am7', 'D7', 'Gmaj7', 'Cmaj7'], beatsPerChord: 4, bpm: [80, 160] },
      { kind: 'chord-changes', label: 'Minor ii–V–i', chords: ['Bm7b5', 'E7', 'Am', 'Am'], beatsPerChord: 4, bpm: [80, 160] },
    ],
  },

  'GP-117': {
    intro:
      'Outside playing deliberately leaves the key for tension, then resolves back in. Side-slipping moves a phrase up a half step and back; superimposition plays one chord’s sound over another. Coltrane changes cycle through three keys a major 3rd apart (B, G, E♭) at high speed, and the Barry Harris 6th-diminished system links chords with diminished passing chords.',
    steps: [
      'Side-slipping: play an A minor pentatonic phrase, then the same phrase a half step up (B♭ minor), then back (tab).',
      'Keep the rhythm strong when going outside: tension sounds deliberate when the time is solid.',
      'Learn the three key centres of Coltrane changes: B, G and E♭, a major 3rd apart.',
      'Play the cycle slowly with maj7 chords, then add the V7 of each: Bmaj7 D7 | Gmaj7 B♭7 | E♭maj7.',
      'Barry Harris: play C6 and B°7 alternately in a scale for a moving 6th-diminished sound.',
      'Navigate the Giant Steps changes slowly with arpeggios.',
    ],
    mistakes: [
      { mistake: 'Outside notes with no resolution.', fix: 'Always come back in: tension needs release.' },
      { mistake: 'Learning Giant Steps at tempo.', fix: 'Start at 60 BPM with arpeggios only.' },
      { mistake: 'Over-using outside playing.', fix: 'A little goes a long way.' },
    ],
    tips: [
      'The three key centres form an augmented triad: they divide the octave equally.',
      'Practise 1-2-3-5 digital patterns through the changes.',
      'Side-slipping works in rock and blues too.',
    ],
    diagrams: [
      { type: 'tab', tab: SIDE_SLIP, caption: 'Side-slipping (original): an A minor pentatonic phrase, the same phrase a half step up, then back home.' },
      box('Bmaj7', [7, null, 8, 8, 7, null], [1, 0, 3, 4, 2, 0], 'Bmaj7: first key centre of the cycle.', { baseFret: 7 }),
      box('Ebmaj7', [null, 6, 8, 7, 8, null], [0, 1, 3, 2, 4, 0], 'E♭maj7: a major 3rd below G.', { baseFret: 6 }),
      { type: 'fretboard', notes: ['6:7:B', '6:3:G', '5:6:E♭'], frets: [0, 9], caption: 'Key centres B, G and E♭: a major 3rd apart, an augmented triad.' },
    ],
    exercises: [{ kind: 'scale', label: 'A minor pentatonic: practise phrases, then slip them a half step up', scale: 'minor-pent', root: 'A', level: 3, bpm: [70, 120] }],
  },

  'GP-118': {
    intro:
      'Chromatic harmony uses chords outside the key for colour and drama. Chromatic mediants move between chords a 3rd apart with an unexpected note (C → A♭), the Neapolitan chord is a major chord on the ♭2 (B♭ in A minor), augmented sixth chords resolve outward to V, and planing moves one chord shape in parallel.',
    steps: [
      'Chromatic mediant: play C → A♭ → C; hear the cinematic shift.',
      'Neapolitan: in A minor, play Am → B♭ → E7 → Am.',
      'Augmented sixth: in A minor, F7 (spelled F A C D♯) → E: the outer notes move outward by half steps.',
      'Planing: slide one chord shape (e.g. a maj7 or 9 voicing) up and down by half steps.',
      'Sequences: repeat a short progression starting on different scale degrees.',
      'Write a progression that uses three chromatic devices and play it.',
    ],
    mistakes: [
      { mistake: 'Random chromatic chords without direction.', fix: 'Each device has a purpose: colour (mediant), dominant prep (Neapolitan, aug 6th), or motion (planing).' },
      { mistake: 'Too many devices in a row.', fix: 'Return to the key between them.' },
      { mistake: 'Not hearing the resolution.', fix: 'Play slowly and sing the moving voices.' },
    ],
    tips: [
      'Film scores use chromatic mediants all the time.',
      'Planing 9th chords is a classic funk and soul sound.',
      'The Music Theory section explains each device in depth.',
    ],
    diagrams: [
      box('Ab', [4, 6, 6, 5, 4, 4], [1, 3, 4, 2, 1, 1], 'A♭: a chromatic mediant of C.', { barre: 4, baseFret: 4 }),
      box('Bb', [null, 1, 3, 3, 3, 1], [0, 1, 2, 3, 4, 1], 'B♭: the Neapolitan chord in A minor.', { barre: 1 }),
      box('F7', [1, 3, 1, 2, 1, 1], [1, 3, 1, 2, 1, 1], 'F7 sounds like the German augmented sixth in A minor (resolves to E).', { barre: 1 }),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Chromatic colours: C → Am → F → E7', chords: ['C', 'Am', 'F', 'E7'], beatsPerChord: 4, bpm: [60, 100] }],
  },

  'GP-119': {
    intro:
      'Counterpoint is two or more independent melodies played together. On guitar, the thumb plays a bass line and the fingers play a melody, each with its own rhythm and direction. Baroque music, especially Bach’s lute and cello pieces, is the classic study material.',
    steps: [
      'Play the bass line of the tab (original) alone with the thumb: E F♯ G A B E.',
      'Play the melody alone with the fingers.',
      'Combine slowly. Notice contrary motion: the bass rises while the melody falls.',
      'Let each voice sustain for its full length; do not cut bass notes short when the melody moves.',
      'Learn a two-voice Baroque piece from a classical edition.',
      'Record yourself and check that both voices are clearly heard.',
    ],
    mistakes: [
      { mistake: 'One voice drowning the other.', fix: 'Balance volume: often the melody slightly louder.' },
      { mistake: 'Bass notes cut short by fingering.', fix: 'Plan fingerings so bass notes can ring.' },
      { mistake: 'Rushing hard passages.', fix: 'Practise hands-together slowly with a metronome.' },
    ],
    tips: [
      'Sing one voice while playing the other to hear them separately.',
      'The Baroque piece in “Apply it” is a classic first goal and is in the public domain.',
      'Counterpoint thinking improves chord melody and arranging.',
    ],
    diagrams: [
      { type: 'tab', tab: TWO_VOICE, perBeat: 1, caption: 'Two-voice study in E minor (original): the bass rises while the melody falls.' },
      { type: 'hand', view: 'fingerstyle', caption: 'Thumb for the bass voice, fingers for the melody.' },
    ],
    exercises: [{ kind: 'scale', label: 'E harmonic minor for Baroque lines', scale: 'harmonic-minor', root: 'E', level: 2, bpm: [60, 100] }],
  },
}

export default content
