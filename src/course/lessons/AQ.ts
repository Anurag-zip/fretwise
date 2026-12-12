import type { DeepeningMap } from '../explanations'

// Section AQ · Reading guitar music: deep lessons (merged on top of explanations/AQ.ts).

export default {
  'AQ.1.1': {
    more: [
      'Tab became popular because it shows exactly where to play each note, which standard notation does not: the same pitch can be played in several places on the guitar. Its weakness is rhythm, since plain text tab usually shows only the order of notes, not their length. That is why good tabs include rhythm notation above, or why you should listen to the music while reading.',
      'On guitar, read a short tab slowly, saying the string and fret of each note aloud before playing it. Then play along with a recording, so you connect what you see with what you hear and learn the rhythm the tab leaves out.',
    ],
    summary: 'Tablature shows six lines for the six strings (high e at the top) and fret numbers on them; read left to right, stacked numbers are played together.',
    keyPoints: ['Top line = high e.', 'Numbers = frets.', 'Stacked = together.'],
    diagrams: [{ type: 'tab', tab: 'e|0-------0-------|\nB|1-------1-------|\nG|0-------2-------|\nD|2-------2-------|\nA|3-------0-------|\nE|----------------|', caption: 'Two chords (C, then Am) as tab.', perBeat: 2, beatsPerBar: 4 }],
    mistakes: [{ mistake: 'Reading the top line as the low E.', fix: 'The top line is the highest-pitched string, as if looking down at the guitar on your lap.' }],
    related: ['AQ.1.2', 'B.2.18'],
    links: [{ label: 'Riffs & Solos tabs', to: '/solos?tab=library' }],
  },
  'AQ.1.2': {
    more: [
      'Other common markings include **t** for a tapped note, **PH** or **A.H.** for pinch and artificial harmonics, **<12>** for a natural harmonic at the 12th fret, **pb** for a pre-bend and **let ring** over notes that should sustain. Different books and websites vary slightly, so check the key at the start of a tab if a symbol is unfamiliar.',
      'On guitar, take a short tab with several symbols and play it slowly, focusing on each technique as you reach it. Then write a short riff yourself using at least four different symbols, as practice for writing your own ideas down clearly.',
    ],
    summary: 'Tab symbols: h hammer-on, p pull-off, / and \\ slides, b bend, r release, ~ vibrato, x dead note, PM palm mute.',
    keyPoints: ['Symbols sit between fret numbers.'],
    diagrams: [
      { type: 'table', head: ['Symbol', 'Meaning'], rows: [['5h7', 'Hammer-on'], ['7p5', 'Pull-off'], ['5/7', 'Slide up'], ['7\\5', 'Slide down'], ['7b', 'Bend'], ['7r', 'Release'], ['7~', 'Vibrato'], ['x', 'Dead note'], ['PM', 'Palm mute']], caption: 'Tab symbols.' },
      { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|5h7-7p5-5/7-7b--|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'Hammer, pull, slide, bend (original).', perBeat: 2, beatsPerBar: 4 },
    ],
    related: ['AQ.1.1', 'D.4.4'],
  },
  'AQ.1.3': {
    more: [
      'Above the top line, an **o** means play the string open and an **x** means do not play (or mute) it. Numbers in or below the dots show which finger to use, a curved line or bar across several strings shows a barre, and a number beside the diagram (such as “5fr”) shows the starting fret when the chord is higher up the neck.',
      'On guitar, read three chord diagrams you do not know, place your fingers from the diagram alone, then check by strumming each string separately. Fretwise chord diagrams follow this standard layout, so you can practise with any chord on the Chords page.',
    ], summary: 'Chord diagrams show strings vertically (low E on the left), frets horizontally, dots for fingers, x for muted and o for open strings.', keyPoints: ['Low E on the left.', 'x muted, o open.'], diagrams: [{ type: 'chord', name: 'G', frets: [3, 2, 0, 0, 0, 3], caption: 'Read: 3 2 0 0 0 3.' }], related: ['AQ.1.4'], links: [{ label: 'Chord library', to: '/chords' }] },
  'AQ.1.4': {
    more: [
      'Scale diagrams can be drawn horizontally (like looking down at the neck) or vertically (like a chord box), so always check which string is which first. Highlighted roots are the most important landmarks: learn where they are in each shape so you can move it to any key.',
      'On guitar, read a scale diagram and play it slowly from the lowest root to the highest, then back. Use the Fretwise Scales page to show a shape with degrees, and say each degree aloud as you play.',
    ], summary: 'Scale diagrams show every note of a scale in one position; roots are highlighted so you can see the pattern.', keyPoints: ['Find the roots first.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic box.' }], related: ['AQ.1.3'], links: [{ label: 'Scale explorer', to: '/scales' }] },
  'AQ.1.5': {
    more: [
      'Slashes with stems and flags show rhythms exactly (rhythmic notation), while plain slashes leave the rhythm to the player’s judgement. Accents, ties and rests can appear too, telling you to hit or hold a chord at specific points with the band.',
      'On guitar, read a chart with slashes, play the chords in time, and then add your own strumming pattern within the beats shown. Try a chart with rhythmic notation and match the exact rhythms.',
    ], summary: 'Rhythm slashes show the strumming rhythm on the staff without pitches; the chord names above tell you what to play.', keyPoints: ['Slash = strum.'], diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A slash rhythm turned into a strum.' }], related: ['AQ.1.10'] },
  'AQ.1.6': {
    more: [
      'First position covers frets 0–4 and contains the notes from low E to G♯ on the high E string. Learning to read in this area first, then moving to higher positions, builds a solid foundation for sight-reading.',
      'On guitar, play a simple melody from standard notation in first position, naming each note. Then try reading the same melody in 5th position.',
    ], summary: 'Guitar music is written in treble clef an octave higher than it sounds; learn the notes in first position first.', keyPoints: ['Sounds an octave lower.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'], caption: 'Natural notes on the top two strings in first position, as written.' }], related: ['B.3.5', 'B.3.1'] },
  'AQ.1.7': {
    more: [
      'Guitar Pro (since the late 1990s) and the free, open-source TuxGuitar let you write and edit tabs with standard notation, rhythm and playback, and export them to print or share. Songsterr plays tabs in the browser alongside a synthesised or real recording. All three let you slow a passage down, loop it and transpose it, which makes learning a hard part much easier.',
      'The accuracy of user-submitted tabs varies a great deal, so always check them against the recording with your ears. On guitar, load a tricky passage, loop two bars at 60% speed, then raise the tempo in small steps until you can play it at full speed.',
    ], summary: 'Tab software (Guitar Pro, TuxGuitar, Songsterr) plays tabs back, slows them down and loops sections.', keyPoints: ['Loop and slow down.'], related: ['AT.1.14'] },
  'AQ.1.8': {
    more: [
      'A good tab states the tuning at the start, the tempo, and the rhythm of each note (with rhythm notation above or spacing that shows duration), and marks every technique clearly. Keep the columns aligned so notes that sound together line up vertically, and add bar lines so the reader can count.',
      'On guitar, write a tab for a riff you have composed, including the tuning, technique symbols and bar lines, then hand it to a friend or come back to it a week later and check that it plays exactly as you meant.',
    ], summary: 'Write your own tabs: keep columns aligned, mark rhythm with spacing or note values, and add bar lines and technique symbols.', keyPoints: ['Aligned columns.', 'Show rhythm.'], related: ['AQ.1.2'] },
  'AQ.1.9': {
    more: [
      'In classical guitar music, a Roman numeral (often with C or ½C for a full or half barre) shows the fret of a barre or position, circled numbers show which string to play a note on, and small numbers next to the notes show left-hand fingers (1–4). Right-hand fingers are marked p, i, m and a. These marks matter because the same pitch can be played on several strings, each with a different tone and fingering.',
      'On guitar, read a short classical study that includes fingering, and follow every mark exactly, even where another fingering seems easier. You will usually discover that the written fingering makes the next passage smoother or keeps a melody on one string for a consistent tone.',
    ], summary: 'Fingering marks: Roman numerals for position (CII = half barre at fret 2), circled numbers for strings, 1–4 for fingers, p i m a for the picking hand.', keyPoints: ['Roman = position.', 'Circled = string.'], related: ['AH.2.5'] },
  'AQ.1.10': {
    more: [
      'A lead sheet gives the melody and chord symbols; the guitarist decides the voicings, rhythm and texture to suit the style, from strummed open chords in pop to shell voicings in jazz. A Nashville chart replaces chord names with numbers (1, 4, 5, 6m), so the band can play the song in any key a singer asks for, which is why it is standard in Nashville studios.',
      'On guitar, take a lead sheet and play it first with open chords and strumming, then with small triads or jazz voicings. Then rewrite it as a Nashville chart and play it in two different keys from the numbers alone.',
    ], summary: 'Lead sheets give melody and chord symbols; Nashville charts use numbers (1 4 5) so the band can play in any key.', keyPoints: ['Chord symbols.', 'Numbers = scale degrees.'], diagrams: [{ type: 'table', head: ['Number', 'In G', 'In D'], rows: [['1', 'G', 'D'], ['4', 'C', 'G'], ['5', 'D', 'A'], ['6-', 'Em', 'Bm']], caption: 'Nashville numbers.' }], related: ['B.2.16', 'B.2.17'], links: [{ label: 'Progression builder', to: '/progressions' }] },
} satisfies DeepeningMap
