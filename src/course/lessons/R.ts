import type { DeepeningMap } from '../explanations'

// Section R · Modulation: deep lessons (merged on top of explanations/R.ts).

const CIRCLE = { label: 'Circle of fifths', to: '/circle' }

export default {
  'R.1.1': {
    summary: 'Modulation is changing key within a piece: the tonic moves to a new note, confirmed by a cadence in the new key.',
    more: ['It adds contrast and drama: verse in one key, bridge in another, last chorus a step higher.', 'Modulations are usually prepared so that the new key sounds convincing: a pivot chord, a new dominant and a cadence in the new key. Without confirmation, a short move to another chord is only a tonicization.', 'On guitar, practise modulating from C to G: C–Am–D7–G, ending with a cadence in G. Then try C to F (C–C7–F) and C to Am (C–E7–Am).'],
    keyPoints: ['New tonic.', 'Confirmed by a cadence.'],
    related: ['R.1.2', 'R.1.3', 'R.1.12'],
    links: [CIRCLE],
  },
  'R.1.2': {
    more: [
      'Pivot chords are found by comparing the chords of both keys. From C to G, the shared chords are C, Em, G and Am; choose one that leads naturally to the new dominant.',
      'On guitar, try C–F–Am–D7–G, then G–Em–Am–D7–G. Both use Am as a pivot. Practise finding pivots between other key pairs.',
    ],
    summary: 'Pivot-chord modulation uses a chord that belongs to both keys: Am is vi in C and ii in G, so C – Am – D – G moves from C to G.',
    keyPoints: ['Shared chord.', 'Smooth.'],
    diagrams: [{ type: 'table', head: ['Chord', 'C', 'Am', 'D7', 'G'], rows: [['In C', 'I', 'vi (pivot)', '', ''], ['In G', '', 'ii (pivot)', 'V7', 'I']], caption: 'Pivot modulation from C to G.' }],
    related: ['R.1.9', 'R.1.1'],
  },
  'R.1.3': {
    more: [
      'Direct modulation works best at section boundaries, where a new phrase can start fresh in the new key. It is common in pop and rock, where a bridge or final chorus starts in a new key without preparation.',
      'On guitar, play a verse in G and then start the chorus in B♭ without transition. The sudden change gives energy and surprise.',
    ], summary: 'Direct (phrase) modulation simply starts the next phrase in the new key, with no preparation.', keyPoints: ['Abrupt, at a phrase boundary.'], related: ['R.1.4'] },
  'R.1.4': {
    more: [
      'The name comes from the image of a truck shifting gears to climb a hill. It became popular in the 1960s to 1990s pop ballads and is sometimes criticised as a cheap trick, but audiences still respond to it.',
      'On guitar, play the last chorus of a song a half step or whole step higher. Use a capo or move barre chords up two frets to do it quickly.',
    ], summary: 'The "truck driver’s gear change" jumps up a half or whole step for the final chorus, often with a dominant chord of the new key in between.', keyPoints: ['Up a step for the last chorus.'], related: ['R.1.3'] },
  'R.1.5': {
    more: [
      'Common-tone modulation allows smooth movement to distant keys, especially chromatic mediants. Schubert used it often, holding a note while the harmony shifts to a new key.',
      'On guitar, hold the note E and move from C major to E major (E is the 3rd of C and the root of E). Then try C to A♭ holding C.',
    ], summary: 'Common-tone modulation holds one note while the harmony shifts to a remote key around it.', keyPoints: ['Held note links keys.'], related: ['R.1.14'] },
  'R.1.6': {
    more: [
      'Chromatic modulation moves one or two voices by half step to create a new chord that leads to a new key. It is common in Romantic music and jazz.',
      'On guitar, play C–C♯°7–Dm (moving the root up) to modulate to D minor, or C–C7–F (adding B♭) to move to F major.',
    ], summary: 'Chromatic modulation moves to the new key through a chromatic voice-leading step (e.g. C – C♯ in an inner voice to reach D minor).', keyPoints: ['Half-step voice motion.'], related: ['R.1.7'] },
  'R.1.7': {
    more: [
      'The diminished 7th chord’s symmetry allows it to resolve to four different keys, depending on how it is spelled. The German sixth can also be respelled as a dominant 7th, leading to distant keys.',
      'On guitar, play B°7 and resolve it to C, then respell it as D°7 and resolve to E♭, F°7 to G♭, A♭°7 to A. The same shape leads to four keys.',
    ], summary: 'Enharmonic modulation reinterprets a chord’s spelling (a °7 or German +6) so it resolves in a distant key.', keyPoints: ['Respell to change key.'], related: ['Q.2.9', 'J.4.6'] },
  'R.1.8': {
    more: [
      'Sequential modulation is effective because the listener hears the pattern and accepts each new key as part of a logical sequence. It is common in Baroque music and in pop songs that move sections up step by step.',
      'On guitar, play a short phrase in C, then repeat it in D and E, each time a whole step higher. You will hear the sequential modulation.',
    ], summary: 'Sequential modulation repeats a passage at successive pitch levels, arriving in a new key.', keyPoints: ['Sequence leads to new key.'], related: ['L.1.14'] },
  'R.1.9': {
    more: [
      'Closely related keys allow smooth modulations because many chords are shared. They are the default choice for modulations in classical music, such as moving from tonic to dominant or relative minor.',
      'On guitar, practise modulating from C to G, F, Am, Em and Dm using pivot chords. This develops your understanding of key relationships.',
    ], summary: 'Closely related keys (dominant, subdominant, relative and their relatives) are the easiest modulation targets.', keyPoints: ['One accidental away.'], related: ['H.1.9', 'R.1.2'], links: [CIRCLE] },
  'R.1.10': {
    more: [
      'Relative modulations are common in pop songs, where verses in minor and choruses in major (or vice versa) create contrast. Parallel modulations change the mood dramatically while keeping the same tonic.',
      'On guitar, play a verse in Am and a chorus in C (relative). Then play a verse in C and a bridge in Cm (parallel).',
    ], summary: 'Moving to the relative key (C ↔ Am) changes mood with the same notes; to the parallel key (C ↔ Cm) changes mood on the same tonic.', keyPoints: ['Relative: same notes.', 'Parallel: same tonic.'], related: ['H.1.7', 'H.1.8'] },
  'R.1.11': {
    more: [
      'Modal modulation creates colour changes while keeping the same tonic, which is common in rock, jazz and film music. Satriani’s pitch axis approach is a clear example.',
      'On guitar, play A Dorian, A Mixolydian and A Aeolian over an A pedal, changing every few bars. Listen to how the colour changes.',
    ], summary: 'Modal modulation changes mode on the same tonic (E Mixolydian → E Dorian), a colour shift common in rock and film.', keyPoints: ['Same root, new mode.'], related: ['H.1.17'] },
  'R.1.12': {
    more: [
      'Distinguishing tonicization from modulation depends on context: how long the new key lasts and whether it is confirmed by a cadence. Analysts sometimes disagree, especially in short passages.',
      'On guitar, play C–A7–Dm–G–C (tonicization of Dm) and C–A7–Dm–A7–Dm (modulation to Dm). The second sounds like a key change.',
    ], summary: 'Tonicization is a brief visit (a secondary dominant and its target); modulation establishes a new key with a cadence and some length.', keyPoints: ['Brief vs established.'], related: ['Q.1.4', 'R.1.1'] },
  'R.1.13': {
    more: [
      'Key areas give structure to large forms, creating tension and release on a large scale. In sonata form, the move to the dominant in the exposition creates tension, resolved when the second theme returns in the tonic in the recapitulation.',
      'On guitar, study the form of a classical sonata or a long song, identifying key areas. This helps you understand and memorise the piece.',
    ], summary: 'Large forms plan key areas: a sonata exposition moves from tonic to dominant (or relative major in minor), and the recapitulation returns home.', keyPoints: ['Key plan.', 'I → V → I.'], related: ['R.1.1'] },
  'R.1.14': {
    more: [
      'Pivot-note modulation is effective when the melody holds a note and the harmony shifts underneath, giving a magical effect. It is often used in film music and Romantic songs.',
      'On guitar, hold a melody note on the top string and change the chords underneath to move to a new key.',
    ], summary: 'Pivot-note modulation uses one melody note shared by the old and new chords to pivot to a new key.', keyPoints: ['Shared note pivots.'], related: ['R.1.5'] },
  'R.1.15': {
    more: [
      'Third-relation modulations create a sense of surprise and colour, often used for dramatic effect. Schubert’s songs and symphonies are full of them.',
      'On guitar, play C to E to A♭ and back to C, each a major third apart. Listen to the colourful shifts.',
    ], summary: 'Third-relation modulation moves to a key a 3rd away (C → E or A♭), a Romantic and cinematic favourite.', keyPoints: ['Keys a 3rd apart.'], related: ['Q.2.6'] },
} satisfies DeepeningMap
