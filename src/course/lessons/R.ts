import type { DeepeningMap } from '../explanations'

// Section R · Modulation: deep lessons (merged on top of explanations/R.ts).

const CIRCLE = { label: 'Circle of fifths', to: '/circle' }

export default {
  'R.1.1': {
    summary: 'Modulation is changing key within a piece: the tonic moves to a new note, confirmed by a cadence in the new key.',
    more: ['It adds contrast and drama: verse in one key, bridge in another, last chorus a step higher.'],
    keyPoints: ['New tonic.', 'Confirmed by a cadence.'],
    related: ['R.1.2', 'R.1.3', 'R.1.12'],
    links: [CIRCLE],
  },
  'R.1.2': {
    summary: 'Pivot-chord modulation uses a chord that belongs to both keys: Am is vi in C and ii in G, so C – Am – D – G moves from C to G.',
    keyPoints: ['Shared chord.', 'Smooth.'],
    diagrams: [{ type: 'table', head: ['Chord', 'C', 'Am', 'D7', 'G'], rows: [['In C', 'I', 'vi (pivot)', '', ''], ['In G', '', 'ii (pivot)', 'V7', 'I']], caption: 'Pivot modulation from C to G.' }],
    related: ['R.1.9', 'R.1.1'],
  },
  'R.1.3': { summary: 'Direct (phrase) modulation simply starts the next phrase in the new key, with no preparation.', keyPoints: ['Abrupt, at a phrase boundary.'], related: ['R.1.4'] },
  'R.1.4': { summary: 'The "truck driver’s gear change" jumps up a half or whole step for the final chorus, often with a dominant chord of the new key in between.', keyPoints: ['Up a step for the last chorus.'], related: ['R.1.3'] },
  'R.1.5': { summary: 'Common-tone modulation holds one note while the harmony shifts to a remote key around it.', keyPoints: ['Held note links keys.'], related: ['R.1.14'] },
  'R.1.6': { summary: 'Chromatic modulation moves to the new key through a chromatic voice-leading step (e.g. C – C♯ in an inner voice to reach D minor).', keyPoints: ['Half-step voice motion.'], related: ['R.1.7'] },
  'R.1.7': { summary: 'Enharmonic modulation reinterprets a chord’s spelling (a °7 or German +6) so it resolves in a distant key.', keyPoints: ['Respell to change key.'], related: ['Q.2.9', 'J.4.6'] },
  'R.1.8': { summary: 'Sequential modulation repeats a passage at successive pitch levels, arriving in a new key.', keyPoints: ['Sequence leads to new key.'], related: ['L.1.14'] },
  'R.1.9': { summary: 'Closely related keys (dominant, subdominant, relative and their relatives) are the easiest modulation targets.', keyPoints: ['One accidental away.'], related: ['H.1.9', 'R.1.2'], links: [CIRCLE] },
  'R.1.10': { summary: 'Moving to the relative key (C ↔ Am) changes mood with the same notes; to the parallel key (C ↔ Cm) changes mood on the same tonic.', keyPoints: ['Relative: same notes.', 'Parallel: same tonic.'], related: ['H.1.7', 'H.1.8'] },
  'R.1.11': { summary: 'Modal modulation changes mode on the same tonic (E Mixolydian → E Dorian), a colour shift common in rock and film.', keyPoints: ['Same root, new mode.'], related: ['H.1.17'] },
  'R.1.12': { summary: 'Tonicization is a brief visit (a secondary dominant and its target); modulation establishes a new key with a cadence and some length.', keyPoints: ['Brief vs established.'], related: ['Q.1.4', 'R.1.1'] },
  'R.1.13': { summary: 'Large forms plan key areas: a sonata exposition moves from tonic to dominant (or relative major in minor), and the recapitulation returns home.', keyPoints: ['Key plan.', 'I → V → I.'], related: ['R.1.1'] },
  'R.1.14': { summary: 'Pivot-note modulation uses one melody note shared by the old and new chords to pivot to a new key.', keyPoints: ['Shared note pivots.'], related: ['R.1.5'] },
  'R.1.15': { summary: 'Third-relation modulation moves to a key a 3rd away (C → E or A♭), a Romantic and cinematic favourite.', keyPoints: ['Keys a 3rd apart.'], related: ['Q.2.6'] },
} satisfies DeepeningMap
