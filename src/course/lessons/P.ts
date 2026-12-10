import type { DeepeningMap } from '../explanations'

// Section P · Non-chord tones: deep lessons (merged on top of explanations/P.ts).

const LICKS = { label: 'Licks that use these notes', to: '/solos?tab=library' }

export default {
  'P.1.1': {
    summary: 'Non-chord tones are melody notes that are not in the current chord. They are classified by how they are approached and left: passing, neighbour, suspension, appoggiatura, escape tone, anticipation, pedal.',
    more: ['They create motion and expression; the tension they cause resolves into chord tones. A solo made only of chord tones sounds like an arpeggio exercise.'],
    keyPoints: ['Not in the chord.', 'Named by approach and departure.', 'Create tension and motion.'],
    diagrams: [{ type: 'table', head: ['Type', 'Approach', 'Leave'], rows: [['Passing', 'Step', 'Step, same direction'], ['Neighbour', 'Step', 'Step back'], ['Appoggiatura', 'Leap', 'Step'], ['Escape tone', 'Step', 'Leap (opposite)'], ['Suspension', 'Same note (held)', 'Step down'], ['Retardation', 'Same note (held)', 'Step up'], ['Anticipation', 'Step', 'Same note (next chord)'], ['Pedal', 'Same note', 'Same note']], caption: 'Non-chord tones by approach and departure.' }],
    related: ['P.1.2', 'P.1.3', 'P.1.6'],
  },
  'P.1.2': {
    summary: 'A passing tone fills the gap between two chord tones by step: C–D–E over a C chord (D is the passing tone). Accented passing tones fall on the beat.',
    keyPoints: ['Step in, step out, same direction.', 'Weak beat usually.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C5', 'D5', 'E5'], labels: ['C (chord)', 'D (passing)', 'E (chord)'], caption: 'A passing tone over C major.' }],
    related: ['P.1.3', 'P.1.11'],
  },
  'P.1.3': {
    summary: 'A neighbour tone steps away from a chord tone and back: E–F–E (upper neighbour) or E–D–E (lower neighbour).',
    keyPoints: ['Step away, step back.', 'Upper or lower.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['E5', 'F5', 'E5', '|', 'E5', 'D5', 'E5'], labels: ['E', 'F', 'E', 'E', 'D', 'E'], caption: 'Upper and lower neighbours.' }],
    related: ['P.1.10', 'P.1.2'],
  },
  'P.1.4': {
    summary: 'A suspension holds a note from the previous chord into the next, where it is dissonant, then resolves down by step: 4–3, 7–6, 9–8 (and 2–3 in the bass, resolving up).',
    more: ['Dsus4 → D on guitar is a 4–3 suspension.'],
    keyPoints: ['Prepare, hold, resolve down.', '4–3, 7–6, 9–8.'],
    diagrams: [{ type: 'chord', name: 'Dsus4', frets: [null, null, 0, 2, 3, 3], caption: 'Dsus4 → D: the G (4th) resolves to F♯ (3rd).' }],
    related: ['P.1.5', 'O.1.6'],
  },
  'P.1.5': { summary: 'A retardation is like a suspension that resolves up by step (e.g. 7–8).', keyPoints: ['Held, resolves up.'], related: ['P.1.4'] },
  'P.1.6': {
    summary: 'An appoggiatura is approached by leap and resolved by step, usually on a strong beat. It is the most expressive "sigh" note.',
    more: ['On guitar, a bend up to a chord tone from a note a step below is an appoggiatura in sound (P.1.13).'],
    keyPoints: ['Leap in, step out.', 'Strong beat.', 'Expressive.'],
    related: ['P.1.13', 'P.1.7'],
  },
  'P.1.7': { summary: 'An escape tone (échappée) steps away from a chord tone and then leaps in the opposite direction to the next chord tone.', keyPoints: ['Step out, leap back.'], related: ['P.1.6'] },
  'P.1.8': { summary: 'An anticipation arrives early: a note of the next chord sounds just before the chord changes.', keyPoints: ['Next chord’s note early.'], related: ['C.4.4'] },
  'P.1.9': { summary: 'A pedal tone is held (usually in the bass) while chords change above, becoming a non-chord tone against some of them.', keyPoints: ['Held note.', 'Bass usually.'], related: ['L.1.13'] },
  'P.1.10': { summary: 'Changing tones (double neighbour) visit both neighbours before returning: E–F–D–E.', keyPoints: ['Upper and lower neighbour together.'], related: ['P.1.3', 'P.1.11'] },
  'P.1.11': {
    summary: 'Chromatic approach notes come from a half step below or above a target; enclosures surround a target with notes above and below before landing on it.',
    more: ['Jazz and blues players use them to land on chord tones on the beat.'],
    keyPoints: ['Half-step approach.', 'Enclosure = above + below + target.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|5-3-4-----------|\nA|----------------|\nE|----------------|', caption: 'An enclosure on the D string: G (above) and F (below) surround the target F♯ (fret 4).', perBeat: 4, beatsPerBar: 4 }],
    related: ['P.1.2', 'P.1.10'],
    links: [LICKS],
  },
  'P.1.12': { summary: 'Chordal skips (arpeggiation) leap between chord tones: they are not non-chord tones, but they mix with them in real melodies.', keyPoints: ['Leaps within the chord.'], related: ['P.1.1'], links: [{ label: 'Arpeggio exercises', to: '/practice' }] },
  'P.1.13': {
    summary: 'In guitar solos, a bend from a non-chord tone up to a chord tone (e.g. the 4th bent to the 5th, or the 2nd to the 3rd) works like an appoggiatura: tension, then resolution.',
    more: ['That is why the classic minor-pentatonic bend from 4 to 5 sounds so vocal.'],
    keyPoints: ['Bend = tension → chord tone.', '4→5, 2→3, ♭7→1.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|7b--------------|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'A whole-step bend on the G string: D (4th in A) bent up to E (5th).', perBeat: 4, beatsPerBar: 4 }],
    related: ['P.1.6'],
    links: [LICKS],
  },
} satisfies DeepeningMap
