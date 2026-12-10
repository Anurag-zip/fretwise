import type { DeepeningMap } from '../explanations'

// Section AQ · Reading guitar music: deep lessons (merged on top of explanations/AQ.ts).

export default {
  'AQ.1.1': {
    summary: 'Tablature shows six lines for the six strings (high e at the top) and fret numbers on them; read left to right, stacked numbers are played together.',
    keyPoints: ['Top line = high e.', 'Numbers = frets.', 'Stacked = together.'],
    diagrams: [{ type: 'tab', tab: 'e|0-------0-------|\nB|1-------1-------|\nG|0-------2-------|\nD|2-------2-------|\nA|3-------0-------|\nE|----------------|', caption: 'Two chords (C, then Am) as tab.', perBeat: 2, beatsPerBar: 4 }],
    mistakes: [{ mistake: 'Reading the top line as the low E.', fix: 'The top line is the highest-pitched string, as if looking down at the guitar on your lap.' }],
    related: ['AQ.1.2', 'B.2.18'],
    links: [{ label: 'Riffs & Solos tabs', to: '/solos?tab=library' }],
  },
  'AQ.1.2': {
    summary: 'Tab symbols: h hammer-on, p pull-off, / and \\ slides, b bend, r release, ~ vibrato, x dead note, PM palm mute.',
    keyPoints: ['Symbols sit between fret numbers.'],
    diagrams: [
      { type: 'table', head: ['Symbol', 'Meaning'], rows: [['5h7', 'Hammer-on'], ['7p5', 'Pull-off'], ['5/7', 'Slide up'], ['7\\5', 'Slide down'], ['7b', 'Bend'], ['7r', 'Release'], ['7~', 'Vibrato'], ['x', 'Dead note'], ['PM', 'Palm mute']], caption: 'Tab symbols.' },
      { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|5h7-7p5-5/7-7b--|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'Hammer, pull, slide, bend (original).', perBeat: 2, beatsPerBar: 4 },
    ],
    related: ['AQ.1.1', 'D.4.4'],
  },
  'AQ.1.3': { summary: 'Chord diagrams show strings vertically (low E on the left), frets horizontally, dots for fingers, x for muted and o for open strings.', keyPoints: ['Low E on the left.', 'x muted, o open.'], diagrams: [{ type: 'chord', name: 'G', frets: [3, 2, 0, 0, 0, 3], caption: 'Read: 3 2 0 0 0 3.' }], related: ['AQ.1.4'], links: [{ label: 'Chord library', to: '/chords' }] },
  'AQ.1.4': { summary: 'Scale diagrams show every note of a scale in one position; roots are highlighted so you can see the pattern.', keyPoints: ['Find the roots first.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic box.' }], related: ['AQ.1.3'], links: [{ label: 'Scale explorer', to: '/scales' }] },
  'AQ.1.5': { summary: 'Rhythm slashes show the strumming rhythm on the staff without pitches; the chord names above tell you what to play.', keyPoints: ['Slash = strum.'], diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A slash rhythm turned into a strum.' }], related: ['AQ.1.10'] },
  'AQ.1.6': { summary: 'Guitar music is written in treble clef an octave higher than it sounds; learn the notes in first position first.', keyPoints: ['Sounds an octave lower.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'], caption: 'Natural notes on the top two strings in first position, as written.' }], related: ['B.3.5', 'B.3.1'] },
  'AQ.1.7': { summary: 'Tab software (Guitar Pro, TuxGuitar, Songsterr) plays tabs back, slows them down and loops sections.', keyPoints: ['Loop and slow down.'], related: ['AT.1.14'] },
  'AQ.1.8': { summary: 'Write your own tabs: keep columns aligned, mark rhythm with spacing or note values, and add bar lines and technique symbols.', keyPoints: ['Aligned columns.', 'Show rhythm.'], related: ['AQ.1.2'] },
  'AQ.1.9': { summary: 'Fingering marks: Roman numerals for position (CII = half barre at fret 2), circled numbers for strings, 1–4 for fingers, p i m a for the picking hand.', keyPoints: ['Roman = position.', 'Circled = string.'], related: ['AH.2.5'] },
  'AQ.1.10': { summary: 'Lead sheets give melody and chord symbols; Nashville charts use numbers (1 4 5) so the band can play in any key.', keyPoints: ['Chord symbols.', 'Numbers = scale degrees.'], diagrams: [{ type: 'table', head: ['Number', 'In G', 'In D'], rows: [['1', 'G', 'D'], ['4', 'C', 'G'], ['5', 'D', 'A'], ['6-', 'Em', 'Bm']], caption: 'Nashville numbers.' }], related: ['B.2.16', 'B.2.17'], links: [{ label: 'Progression builder', to: '/progressions' }] },
} satisfies DeepeningMap
