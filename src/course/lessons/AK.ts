import type { DeepeningMap } from '../explanations'

// Section AK · Scales on the guitar: deep lessons (merged on top of explanations/AK.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const METRO = { label: 'Metronome', to: '/metronome' }

export default {
  'AK.1.1': {
    more: [
      'Learn box 1 thoroughly first, because it is the shape behind most blues and rock solos, then add box 2 above it and box 5 below it. Practise each new box by itself, then link it with the one you already know so the neck becomes one connected map rather than five separate patterns.',
    ],
    summary: 'The minor pentatonic has five boxes that tile the neck; box 1 (root on the 6th string under the first finger) is the most used shape in rock and blues.',
    keyPoints: ['Five boxes.', 'Box 1 first.'],
    diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic box 1.' }, { type: 'scale', scale: 'minor-pent', root: 'A', box: 1, caption: 'Box 2.' }],
    related: ['AK.1.2', 'AK.1.4', 'F.3.2'],
    links: [sc('minor-pent', 'A', 'A minor pentatonic'), { label: 'Licks', to: '/solos?tab=library' }],
  },
  'AK.1.2': {
    more: [
      'To play a major pentatonic, find the major key’s root and use the box whose root matches it. For G major pentatonic, play the minor pentatonic shapes of E minor (its relative minor): box 1 at fret 12 or, more conveniently, box 1 at the open position. The fingering is identical; what changes is which note you treat as home.',
      'Practise by playing the same box over a major backing track and a minor backing track. Over G major, land on G and B; over E minor, land on E and G. The ear quickly learns that resolving to different notes changes the mood completely, even though the fingers do not move.',
    ], summary: 'Major pentatonic uses the same five shapes as its relative minor, with the root moved: A minor pentatonic box 1 = C major pentatonic box 2.', keyPoints: ['Same shapes, new root.'], diagrams: [{ type: 'scale', scale: 'major-pent', root: 'C', box: 0, caption: 'C major pentatonic.' }], related: ['AK.1.1'], links: [sc('major-pent', 'C', 'C major pentatonic')] },
  'AK.1.3': {
    more: [
      'The ♭5, often called the “blue note”, is a passing tone: it sounds great when slid through or bent toward, but rarely as a resting note. In A, the ♭5 is E♭ (or D♯), found at fret 6 on the A string and fret 8 on the G string in box 1.',
      'On guitar, play box 1 of A minor pentatonic, then add the ♭5 on the A and G strings. Use it in short phrases that move 4–♭5–5 or 5–♭5–4, and listen for the bluesy crunch.',
    ], summary: 'The blues scale adds the ♭5 to minor pentatonic; in each box it fills the gap between the 4th and 5th.', keyPoints: ['Add ♭5.'], diagrams: [{ type: 'scale', scale: 'blues', root: 'A', box: 0, caption: 'A blues scale.' }], related: ['W.1.5'], links: [sc('blues', 'A', 'A blues')] },
  'AK.1.4': {
    more: [
      'Another approach is to think of the boxes as overlapping: the top note of each string in one box is the bottom note of the next box on that string. Sliding from one to the next on a single string carries your hand smoothly into the new position.',
      'On guitar, improvise in box 1 of A minor pentatonic, then slide up on the G string from fret 7 to fret 9 to enter box 2, and continue. Practise moving through all five boxes up the neck and back down in one long phrase.',
    ], summary: 'Connect the boxes by playing up one box and down the next, and by sliding between shared notes; learn them in order up the neck.', keyPoints: ['Shared notes link boxes.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 2, caption: 'Box 3.' }, { type: 'scale', scale: 'minor-pent', root: 'A', box: 3, caption: 'Box 4.' }, { type: 'scale', scale: 'minor-pent', root: 'A', box: 4, caption: 'Box 5.' }], related: ['AK.1.15'], links: [sc('minor-pent', 'A', 'All five boxes')] },
  'AK.1.5': {
    more: [
      'The CAGED approach links naturally to chord shapes, while 3NPS gives consistent picking patterns. Choose one to start, and use the other later as a cross-check.',
    ], summary: 'Major scale shapes: five CAGED positions or seven 3-notes-per-string patterns; both cover the whole neck.', keyPoints: ['5 CAGED or 7 3NPS.'], diagrams: [{ type: 'scale', scale: 'ionian', root: 'G', box: 0, caption: 'G major (CAGED).' }, { type: 'scale', scale: 'ionian', root: 'G', box: 0, nps3: true, caption: 'G major 3NPS.' }], related: ['AI.1.11', 'AI.1.12'], links: [sc('ionian', 'G', 'G major')] },
  'AK.1.6': {
    more: [
      'A minor and C major share every note, so the shape you know for C major also plays A minor; only the starting point and the notes you emphasise change. Learn to see the A root inside each C major shape, and to treat A, C and E as the strong notes.',
      'On guitar, play a C major scale shape over an A minor backing track, starting and ending on A. Then compare it with the same shape over a C major track, ending on C, and notice how the mood changes.',
    ], summary: 'Natural minor shares the shapes of its relative major: A minor uses the C major patterns with A as the root.', keyPoints: ['Relative-major shapes.'], diagrams: [{ type: 'scale', scale: 'aeolian', root: 'A', box: 0, caption: 'A natural minor.' }], related: ['F.2.2'], links: [sc('aeolian', 'A', 'A natural minor')] },
  'AK.1.7': {
    more: [
      'Harmonic minor is often used over the V chord (E7 in A minor), where its raised 7th (G♯) gives a strong pull to the tonic. Many players use natural minor most of the time and switch to harmonic minor over the V chord.',
      'On guitar, play A harmonic minor in one position and practise the 3-fret gap between F and G♯ with fingers 1 and 4. Then improvise over Am–E7 and switch to harmonic minor on E7.',
    ], summary: 'Harmonic minor raises the 7th: in each natural-minor shape, move the ♭7 up a fret, creating the exotic augmented 2nd.', keyPoints: ['Raise the 7th.'], diagrams: [{ type: 'scale', scale: 'harmonic-minor', root: 'A', box: 0, caption: 'A harmonic minor.' }], related: ['F.2.3'], links: [sc('harmonic-minor', 'A', 'A harmonic minor')] },
  'AK.1.8': {
    more: [
      'Melodic minor sounds like major with a darker 3rd, and its modes give the Lydian dominant and altered scales used in jazz. Learning one position well helps you find all its modes later.',
      'On guitar, play A melodic minor in one position, then compare it with A major and A natural minor in the same position. Listen to how each changes the colour.',
    ], summary: 'Melodic minor (jazz minor) raises the 6th and 7th: a major scale with a ♭3.', keyPoints: ['Major with ♭3.'], diagrams: [{ type: 'scale', scale: 'melodic-minor', root: 'A', box: 0, caption: 'A melodic minor.' }], related: ['G.2.1'], links: [sc('melodic-minor', 'A', 'A melodic minor')] },
  'AK.1.9': {
    more: [
      '**By root**: keep the root the same and change the scale shape, for example playing A Ionian, A Dorian and A Mixolydian in the same position. This highlights the character notes and is better for hearing each mode’s colour.',
      'On guitar, play A Ionian, A Dorian and A Mixolydian in one position over a drone on A. Then play the C major scale in one position over different bass notes to hear the modes as positions.',
    ], summary: 'Modes on the fretboard: by position (the same shapes, a different root) or by root (one root, change the scale) – the second teaches each mode’s sound.', keyPoints: ['Parallel is better for sound.'], diagrams: [{ type: 'scale', scale: 'dorian', root: 'A', box: 0, caption: 'A Dorian.' }, { type: 'scale', scale: 'mixolydian', root: 'A', box: 0, caption: 'A Mixolydian.' }], related: ['G.1.1'], links: [sc('dorian', 'A', 'A Dorian'), sc('mixolydian', 'A', 'A Mixolydian')] },
  'AK.1.10': {
    more: [
      'Because these scales are symmetrical, one small pattern repeats all the way up the neck: the whole-tone shape can move two frets and still be the same scale, and the half-whole diminished shape can move three frets. This makes them easy to learn but easy to overuse, so jazz players save them for particular chords: whole-tone over augmented or 7♯5 chords, half-whole diminished over 7♭9 chords.',
      'On guitar, play the G whole-tone scale on the low E string and move the shape up two frets to hear that nothing changes. Then play a G half-whole diminished pattern over a G7♭9 chord, and resolve each phrase to a C chord tone to hear the tension release.',
    ], summary: 'Whole-tone and diminished scales are symmetrical: their fingering repeats every 2 frets (whole-tone) or every 3 frets (diminished).', keyPoints: ['Shapes repeat.'], diagrams: [{ type: 'scale', scale: 'whole-tone', root: 'C', box: 0, caption: 'Scale shape.' }, { type: 'scale', scale: 'dim-hw', root: 'C', box: 0, caption: 'Scale shape.' }], related: ['F.4.2'], links: [sc('dim-hw', 'C', 'Half-whole diminished')] },
  'AK.1.11': {
    more: [
      'Phrygian dominant (1 ♭2 3 4 5 ♭6 ♭7) is the fifth mode of harmonic minor and the sound of flamenco and much Middle Eastern-flavoured rock and metal. Hungarian minor (1 2 ♭3 ♯4 5 ♭6 7) has two augmented 2nds, giving it an even more dramatic character used in Eastern European folk and neoclassical metal. On the fretboard, each 3-fret gap usually needs fingers 1 and 4, or a quick position shift.',
      'On guitar, play E Phrygian dominant in open position over an E chord: E F G♯ A B C D. Listen to how the F–G♯ step instantly sounds exotic. Then try A Hungarian minor in one position and find the two gaps.',
    ], summary: 'Exotic scales like Phrygian dominant and Hungarian minor are just altered major/minor shapes with augmented 2nds.', keyPoints: ['Augmented 2nds.'], diagrams: [{ type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'Scale shape.' }, { type: 'scale', scale: 'hungarian-minor', root: 'A', box: 0, caption: 'Scale shape.' }], related: ['F.5.1'], links: [sc('phrygian-dom', 'E', 'E Phrygian dominant')] },
  'AK.1.12': {
    more: [
      'Sequences turn a scale from a list of notes into musical phrases, and they train your fingers and ear to jump in and out of the scale at any point. Groups of 4 sound like the classic “shred” run; groups of 3 create cross-rhythms when played in sixteenth notes, because the pattern repeats every three notes while the beat repeats every four.',
      'On guitar, play the C major scale in groups of 3 and then groups of 4, ascending and descending, with a metronome at a slow tempo. When each feels comfortable, take one short sequence and use it to connect two phrases in a solo.',
    ], summary: 'Scale sequences group notes in 3s, 4s or 6s (1-2-3, 2-3-4…), turning scales into musical runs.', keyPoints: ['Groups of 3, 4, 6.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2-3---3-5---|\nE|3-5-----5-------|', caption: 'G major in groups of three (start).', perBeat: 2, beatsPerBar: 4 }], related: ['AK.1.13'], links: [METRO] },
  'AK.1.13': {
    more: [
      'Playing in intervals stretches the ear: 3rds sound sweet and arpeggio-like, 4ths sound open and modern, and 6ths sound wide and vocal. Leaps also force the picking hand to cross strings and skip strings, which builds accuracy that plain scale runs never test.',
      'On guitar, play the C major scale in 3rds (C–E, D–F, E–G …), then 4ths and 6ths, in one position with a metronome. Then improvise a short solo that uses only leaps, which immediately sounds different from scale-based playing.',
    ], summary: 'Intervallic sequences play the scale in 3rds, 4ths or 6ths (1-3, 2-4, 3-5…), breaking up scale-step patterns.', keyPoints: ['Diatonic intervals.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2---3-2-5-3-|\nE|3-----5---------|', caption: 'G major in 3rds (start).', perBeat: 2, beatsPerBar: 4 }], related: ['AK.1.12'], links: [METRO] },
  'AK.1.14': {
    more: [
      'Sweep picking moves the pick in one continuous motion across several strings, like a slow strum, while the fretting hand lifts each note as soon as the next one sounds so they do not ring together. It was popularised in neoclassical and metal guitar by players such as Yngwie Malmsteen and Jason Becker, though jazz players such as Frank Gambale also built a style around it.',
      'On guitar, start with a three-string A minor arpeggio on strings 3–1 (G string fret 14, B string fret 13, high E fret 12, with a pull-off and back). Practise very slowly with a metronome, checking that each note is separate, before adding strings.',
    ], summary: 'Arpeggio and sweep shapes play one note per string across the strings in one motion; five-string major and minor shapes are the core.', keyPoints: ['One note per string.', 'One motion.'], diagrams: [{ type: 'tab', tab: 'e|--------8-------|\nB|------8---8-----|\nG|----9-------9---|\nD|--10----------10|\nA|12--------------|\nE|----------------|', caption: 'A minor sweep arpeggio (A string root, original).', perBeat: 2, beatsPerBar: 4 }], related: ['AL.1.4', 'AI.1.17'] },
  'AK.1.15': {
    more: [
      'Extended patterns connect two boxes by sliding or adding a third note on some strings, so a single phrase can travel from the middle of the neck to the top. They are a signature of players such as Eric Johnson and Zakk Wylde, and they make long, flowing runs possible without awkward position jumps.',
      'On guitar, start in box 1 of A minor pentatonic at fret 5 and play up the neck using three notes on each string, sliding into the next box until you reach fret 15 or so. Then use the pattern in a solo to move from a low phrase to a high climax.',
    ], summary: 'Extended pentatonic patterns span two boxes with slides, covering two octaves horizontally.', keyPoints: ['Slide between boxes.'], related: ['AK.1.4'], links: [sc('minor-pent', 'E', 'E minor pentatonic')] },
  'AK.1.16': {
    more: [
      'Speed comes from accuracy repeated at gradually higher tempos, not from rushing. Use the Fretwise Metronome’s speed trainer to raise the tempo automatically by a few BPM after each set of bars, and stop raising it as soon as the notes start to blur. Mixing note values (eighths, triplets, sixteenths) at the same tempo builds control as well as speed.',
      'On guitar, choose one scale shape and play it in eighth notes at a comfortable tempo, then triplets, then sixteenths. Record a short take every week at the same settings, so you can hear your progress rather than guessing it.',
    ], summary: 'Practise scales with a metronome: start slow (60 bpm, eighth notes), play evenly, raise 4–5 bpm when clean.', keyPoints: ['Clean first, then faster.'], related: ['C.2.3'], links: [METRO, { label: 'Speed trainer', to: '/practice' }] },
  'AK.1.17': {
    more: [
      'Harmonised lines give a melody a fuller, sweeter sound, and twin-guitar bands such as Thin Lizzy and Iron Maiden built signature sounds by playing in 3rds and 6ths. As one player, you can get the same effect with double stops, sliding the shapes between positions.',
      'On guitar, play the C major scale in 3rds on the G and B strings, then in 6ths on the D and B strings, keeping each pair inside the scale. Use the 6ths to decorate a C–F–G progression with soul-style fills between strums.',
    ], summary: 'Harmonized scales in 3rds and 6ths play two scale notes together, the basis of many melodic double-stop parts.', keyPoints: ['Pairs of scale tones.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|1-1-3-3-5-5-6-6-|\nG|----------------|\nD|2-2-3-3-5-5-7-7-|\nA|----------------|\nE|----------------|', caption: 'C major in 6ths on the D and B strings.', perBeat: 2, beatsPerBar: 4 }], related: ['AJ.3.4'] },
  'AK.1.18': {
    more: [
      'Seeing the diatonic triads on one string set shows how close the chords of a key really are: each chord is only a fret or two away from the next. Session players use this to play whole progressions high on the neck with small, bright voicings that stay out of the way of bass and keyboards.',
      'On guitar, play the C major diatonic triads on the G-B-E strings from C at fret 5 (G string 5, B string 5, high E string 3) up the neck through Dm, Em, F, G, Am and B°. Then use them to play a I–vi–IV–V progression in one area of the neck.',
    ], summary: 'Harmonize the scale with triads on one string set: move each triad up to the next scale degree for I ii iii IV V vi vii°.', keyPoints: ['Diatonic triads along the neck.'], diagrams: [{ type: 'chord', name: 'C', frets: [null, null, null, 5, 5, 3], caption: 'C.' }, { type: 'chord', name: 'Dm', frets: [null, null, null, 7, 6, 5], caption: 'Dm.' }, { type: 'chord', name: 'Em', frets: [null, null, null, 9, 8, 7], caption: 'Em.' }], related: ['I.2.1'] },
  'AK.1.19': {
    more: [
      'Pentatonic legato reduces picking and smooths out runs, giving a flowing, vocal quality. 3-note-per-string pentatonic patterns combine notes from two neighbouring boxes on each string, which makes repeated hammer-on and pull-off patterns possible and is heard in the playing of Eric Johnson and many fusion guitarists.',
      'On guitar, play A minor pentatonic box 1 using a pick stroke only on the first note of each string, with hammer-ons going up and pull-offs coming down. Then try three notes on each string by adding a note from the next box, using a stretch.',
    ], summary: 'Pentatonic legato with three notes per string (adding slides) gives fast, fluid pentatonic runs.', keyPoints: ['Hammer, pull, slide.'], related: ['AM.1.1'] },
  'AK.1.20': {
    more: [
      'A raga is more than a scale: it has its own ascending (aroha) and descending (avaroha) forms, characteristic phrases (pakad), important notes (vadi and samvadi), and often a time of day or mood associated with it. On guitar, slides and bends are useful for the ornaments (meend and gamak) that connect notes in Indian music.',
      'On guitar, set a drone on Sa and play the aroha and avaroha of a simple raga such as Bhupali (Sa Re Ga Pa Dha, the same notes as the major pentatonic). Then explore it slowly, sliding between notes, before trying ragas with komal or tivra notes.',
    ], summary: 'Raga scales mapped on the fretboard: many match Western scales (Bilawal = major, Kafi = Dorian, Bhairav = double harmonic).', keyPoints: ['Thaat → scale shape.'], diagrams: [{ type: 'scale', scale: 'double-harmonic', root: 'E', box: 0, caption: 'Bhairav-like double harmonic.' }], related: ['AA.2.3'], links: [sc('double-harmonic', 'E', 'Double harmonic')] },
} satisfies DeepeningMap
