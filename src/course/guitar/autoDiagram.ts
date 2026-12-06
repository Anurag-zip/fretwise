// A relevant diagram for any guitar topic, chosen from keywords in its title. Used for the
// Guitar Knowledge Library and as a fallback for steps whose lesson has no diagrams.
// Pure data, no React.

import type { DiagramSpec } from './types'

const TAB_TECHNIQUES = `e|----------------------|
B|-----------8b10---r8---|
G|--5h7p5--7----------7~-|
D|-7---------------------|
A|-----------------------|
E|-----------------------|`

const TAB_RIFF = `e|------------------|
B|------------------|
G|------------------|
D|-----------2--0----|
A|-----0--3-------3--|
E|--0----------------|`

const TAB_PICKING = `e|------------------|
B|------------------|
G|------------------|
D|------------------|
A|-------------5-6-7-8-|
E|-5-6-7-8------------|`

const TAB_ARPEGGIO = `e|-----------0-------|
B|---------1---1-----|
G|-------0-------0---|
D|-----2-----------2-|
A|---3---------------|
E|-------------------|`

const TAB_POWER = `PM----------
e|-------------------|
B|-------------------|
G|-------------------|
D|-----------5---3---|
A|-0-0-0-0---5---3---|
E|-----------3---1---|`

const NATURAL_LOW = ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E', '5:0:A', '5:2:B', '5:3:C', '5:5:D', '5:7:E', '5:8:F', '5:10:G', '5:12:A']

const C: Record<string, Omit<Extract<DiagramSpec, { type: 'chord' }>, 'caption' | 'type'>> = {
  C: { name: 'C', frets: [null, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  G: { name: 'G', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  Am: { name: 'Am', frets: [null, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  A7: { name: 'A7', frets: [null, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0] },
  F: { name: 'F (barre)', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: 1 },
  G5: { name: 'G5', frets: [3, 5, 5, null, null, null], fingers: [1, 3, 4, 0, 0, 0] },
  Dsus4: { name: 'Dsus4', frets: [null, null, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 3, 4] },
  Cmaj7: { name: 'Cmaj7', frets: [null, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0] },
  Am7: { name: 'Am7 (5th fret)', frets: [5, null, 5, 5, 5, null], fingers: [2, 0, 3, 3, 3, 0], baseFret: 5 },
}
const chord = (k: keyof typeof C, caption: string): DiagramSpec => ({ type: 'chord', ...C[k], caption })

interface Rule {
  test: RegExp
  spec: DiagramSpec
}

// first match wins, so the most specific rules come first
const RULES: Rule[] = [
  { test: /\bpower chords?\b|\bdrop[- ]d\b|\bpalm[- ]?mut/, spec: { type: 'tab', tab: TAB_POWER, caption: 'Palm-muted root notes and power chords (root + 5th).' } },
  { test: /\bbarre/, spec: chord('F', 'The F barre chord: the index finger presses all six strings at the 1st fret.') },
  { test: /\bsus|suspended|add9|added/, spec: chord('Dsus4', 'Dsus4: the 4th replaces the 3rd for an open, unresolved sound.') },
  { test: /\bjazz|seventh|7th|extended|9th|11th|13th|shell|drop[- ]2|voicings?\b/, spec: chord('Am7', 'A movable m7 voicing (root on the 6th string).') },
  { test: /\bchords?\b|triad|inversion|capo|open position|cowboy/, spec: chord('C', 'An open C chord: numbers are fingers, ○ open strings, ✕ muted strings.') },
  { test: /fingerstyle|fingerpick|classical|travis|p-?i-?m-?a|nylon|flamenco|rasgueado|tremolo picking/, spec: { type: 'hand', view: 'fingerstyle', caption: 'Picking-hand fingers: p (thumb), i (index), m (middle), a (ring).' } },
  { test: /arpeggio|sweep/, spec: { type: 'tab', tab: TAB_ARPEGGIO, caption: 'An arpeggio: the notes of a chord played one at a time.' } },
  { test: /strum|groove|funk rhythm|reggae|ska|rhythm guitar|comping|chuck/, spec: { type: 'strum', pattern: 'D - D U - U D U', caption: 'A strum pattern: the hand keeps moving down-up; strike only where an arrow is shown.' } },
  { test: /\brhythm|time signature|metronome|tempo|subdivision|count|syncopat|swing|shuffle|note values|timing/, spec: { type: 'rhythm', grid: 'x-x-xxx-', caption: 'One bar of eighth notes: play the filled boxes, count every box.' } },
  { test: /\btab\b|tablature|notation|reading|standard notation|chord (chart|diagram)/, spec: { type: 'tab', tab: TAB_RIFF, caption: 'Tab: each line is a string (high e on top), numbers are frets.' } },
  { test: /\bbend|vibrato|slide|hammer|pull-?off|legato|trill|tapping|harmonics?|expression/, spec: { type: 'tab', tab: TAB_TECHNIQUES, caption: 'Techniques in tab: h hammer-on, p pull-off, b bend, r release, ~ vibrato.' } },
  { test: /alternate picking|economy|hybrid picking|picking|string skipping|speed|shred|tremolo|crosspicking|rest stroke/, spec: { type: 'picking', tab: TAB_PICKING, picks: 'D U', caption: 'Alternate picking: down (↓), up (↑), down, up, even when changing strings.' } },
  { test: /pentatonic|blues scale|blues/, spec: { type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic, box 1 (5th fret): the first lead-guitar shape.' } },
  { test: /\bmodes?\b|dorian|phrygian|lydian|mixolydian|aeolian|locrian/, spec: { type: 'scale', scale: 'dorian', root: 'D', box: 0, caption: 'D Dorian in one position: the major-scale shape, heard from its 2nd degree.' } },
  { test: /caged|3 ?nps|three notes per string|scale|major key|keys?\b|positions?/, spec: { type: 'scale', scale: 'ionian', root: 'G', box: 0, caption: 'G major in one position (root on the 3rd fret of the low E string).' } },
  { test: /posture|sitting|standing|strap|hold(ing)? the guitar|ergonomic/, spec: { type: 'hand', view: 'posture-sitting', caption: 'Sitting posture: guitar close to the body, neck slightly up, shoulders relaxed.' } },
  { test: /pick grip|holding the pick|plectrum|pick angle/, spec: { type: 'hand', view: 'pick-grip', caption: 'Pick grip: pick between the thumb pad and the side of the index finger.' } },
  { test: /thumb/, spec: { type: 'hand', view: 'thumb-behind-neck', caption: 'Fretting thumb behind the neck, roughly behind the middle finger.' } },
  { test: /wrist|tension|relax|injur|health|warm-?up|stretch/, spec: { type: 'hand', view: 'wrist', caption: 'A straight, relaxed wrist: no sharp bend, no squeezing.' } },
  { test: /fretting|fingertip|buzz|clean notes|finger independence|one finger per fret|spider/, spec: { type: 'hand', view: 'fingertip', caption: 'Press with the fingertip just behind the fret wire.' } },
  { test: /note names|fretboard|octave|musical alphabet|notes on|landmark|inlay|natural notes/, spec: { type: 'fretboard', notes: NATURAL_LOW, frets: [0, 12], caption: 'The natural notes on the 6th and 5th strings: landmarks for finding any root.' } },
  { test: /pickup|amp|effects?|pedal|distortion|overdrive|reverb|delay|tone|gear|signal chain|eq\b|recording|string gauge|strings?\b|setup|set-?up|restring|tuners?|truss|intonation|action|nut|bridge|anatomy|parts|types of guitar|acoustic|electric|construction|maintenance|tun(e|ing)/, spec: { type: 'anatomy', caption: 'The parts of the guitar.' } },
]

const FALLBACK: DiagramSpec = { type: 'fretboard', notes: NATURAL_LOW, frets: [0, 12], caption: 'The natural notes on the low strings: the map every guitar skill is built on.' }

/** A diagram that fits a topic or step, from keywords in its text. Always returns one. */
export function autoDiagram(text: string): DiagramSpec {
  const t = text.toLowerCase()
  return RULES.find((r) => r.test.test(t))?.spec ?? FALLBACK
}
