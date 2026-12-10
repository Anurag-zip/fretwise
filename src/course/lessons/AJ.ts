import type { DeepeningMap } from '../explanations'

// Section AJ · Chords on the guitar: deep lessons (merged on top of explanations/AJ.ts).

const chords = (root: string) => ({ label: `${root} chords`, to: `/chords?root=${root}` })
const CHANGES = { label: 'Chord-change trainer', to: '/practice' }

export default {
  // ── AJ.1 Open chords ────────────────────────────────────────
  'AJ.1.1': {
    summary: 'The five open major chords C, A, G, E and D are the foundation of guitar playing and the source of the CAGED system.',
    keyPoints: ['Five shapes.', 'Let open strings ring.', 'Mute the strings marked x.'],
    diagrams: [
      { type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'C.' },
      { type: 'chord', name: 'A', frets: [null, 0, 2, 2, 2, 0], caption: 'A.' },
      { type: 'chord', name: 'G', frets: [3, 2, 0, 0, 0, 3], caption: 'G.' },
      { type: 'chord', name: 'E', frets: [0, 2, 2, 1, 0, 0], caption: 'E.' },
      { type: 'chord', name: 'D', frets: [null, null, 0, 2, 3, 2], caption: 'D.' },
    ],
    morePractice: ['Strum each chord four times, then check every string rings by picking them one at a time.'],
    related: ['AJ.1.2', 'AI.1.9', 'AJ.1.7'],
    links: [chords('C'), CHANGES],
  },
  'AJ.1.2': {
    summary: 'The open minor chords Am, Em and Dm differ from their majors by one note: the lowered 3rd.',
    keyPoints: ['One note changes major to minor.'],
    diagrams: [
      { type: 'chord', name: 'Am', frets: [null, 0, 2, 2, 1, 0], caption: 'Am.' },
      { type: 'chord', name: 'Em', frets: [0, 2, 2, 0, 0, 0], caption: 'Em.' },
      { type: 'chord', name: 'Dm', frets: [null, null, 0, 2, 3, 1], caption: 'Dm.' },
    ],
    related: ['AJ.1.1', 'I.1.4'],
    links: [chords('A'), CHANGES],
  },
  'AJ.1.3': {
    summary: 'Open dominant 7th chords (A7, B7, C7, D7, E7, G7) add the ♭7, giving the bluesy pull used in blues and as V chords.',
    keyPoints: ['Add ♭7.', 'B7 is the V of E.'],
    diagrams: [
      { type: 'chord', name: 'E7', frets: [0, 2, 0, 1, 0, 0], caption: 'E7.' },
      { type: 'chord', name: 'A7', frets: [null, 0, 2, 0, 2, 0], caption: 'A7.' },
      { type: 'chord', name: 'B7', frets: [null, 2, 1, 2, 0, 2], caption: 'B7.' },
      { type: 'chord', name: 'D7', frets: [null, null, 0, 2, 1, 2], caption: 'D7.' },
    ],
    related: ['J.1.2', 'W.1.2'],
    links: [chords('E')],
  },
  'AJ.1.4': {
    summary: 'Sus2 and sus4 chords replace the 3rd with the 2nd or 4th: open and unresolved; Dsus4–D and Asus2–A are classic embellishments.',
    keyPoints: ['No 3rd.', 'Resolve to the major.'],
    diagrams: [{ type: 'chord', name: 'Dsus4', frets: [null, null, 0, 2, 3, 3], caption: 'Dsus4.' }, { type: 'chord', name: 'Dsus2', frets: [null, null, 0, 2, 3, 0], caption: 'Dsus2.' }, { type: 'chord', name: 'Asus2', frets: [null, 0, 2, 2, 0, 0], caption: 'Asus2.' }],
    related: ['I.1.7'],
    links: [chords('D')],
  },
  'AJ.1.5': { summary: 'Add9 chords add the 9th over a triad: Cadd9 (x32033) is a bright, ringing alternative to C that links smoothly to G.', keyPoints: ['Triad + 9.'], diagrams: [{ type: 'chord', name: 'Cadd9', frets: [null, 3, 2, 0, 3, 0], caption: 'Cadd9.' }, { type: 'chord', name: 'G', frets: [3, 2, 0, 0, 3, 3], caption: 'G.' }], related: ['J.2.3'], links: [chords('C')] },
  'AJ.1.6': { summary: 'Fmaj7 (xx3210) is the friendly first step towards the full F barre; a small F (xx3211) adds a mini barre on two strings.', keyPoints: ['Fmaj7 first, then mini F.'], diagrams: [{ type: 'chord', name: 'Fmaj7', frets: [null, null, 3, 2, 1, 0], caption: 'Fmaj7.' }, { type: 'chord', name: 'F (small)', frets: [null, null, 3, 2, 1, 1], caption: 'F (small).' }], related: ['AJ.2.4', 'AJ.2.1'], links: [chords('F')] },
  'AJ.1.7': { summary: 'One-minute changes: switch between two chords for 60 seconds and count; aim to raise the count each day. Look at the next chord early and move all fingers together.', keyPoints: ['Count per minute.', 'Move as a unit.'], related: ['AJ.1.8'], links: [CHANGES, { label: 'Metronome', to: '/metronome' }] },
  'AJ.1.8': { summary: 'Anchor fingers stay down across a change (the 3rd finger in G to D); pivot fingers slide along a string. Both make changes faster and smoother.', keyPoints: ['Keep shared fingers down.'], diagrams: [{ type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'C.' }, { type: 'chord', name: 'Am', frets: [null, 0, 2, 2, 1, 0], caption: 'Am.' }], related: ['AJ.1.7'], links: [CHANGES] },

  // ── AJ.2 Barre chords ───────────────────────────────────────
  'AJ.2.1': {
    summary: 'E-shape barre chords: barre the first finger across a fret and make the open E shape with the others; the root is on the low E string.',
    keyPoints: ['Root on string 6.', 'Major, minor, 7, m7 by lifting fingers.'],
    diagrams: [
      { type: 'chord', name: 'F', frets: [1, 3, 3, 2, 1, 1], caption: 'F.' },
      { type: 'chord', name: 'Fm', frets: [1, 3, 3, 1, 1, 1], caption: 'Fm.' },
      { type: 'chord', name: 'F7', frets: [1, 3, 1, 2, 1, 1], caption: 'F7.' },
      { type: 'chord', name: 'Fm7', frets: [1, 3, 1, 1, 1, 1], caption: 'Fm7.' },
    ],
    related: ['AJ.2.2', 'AJ.2.5', 'AI.1.2'],
    links: [chords('F')],
  },
  'AJ.2.2': {
    summary: 'A-shape barre chords put the root on the A string: barre fret n and play the A shape above it (or a 3rd-finger mini barre).',
    keyPoints: ['Root on string 5.'],
    diagrams: [{ type: 'chord', name: 'B♭', frets: [null, 1, 3, 3, 3, 1], caption: 'B♭.' }, { type: 'chord', name: 'B♭m', frets: [null, 1, 3, 3, 2, 1], caption: 'B♭m.' }, { type: 'chord', name: 'B♭7', frets: [null, 1, 3, 1, 3, 1], caption: 'B♭7.' }],
    related: ['AJ.2.1'],
    links: [chords('Bb')],
  },
  'AJ.2.3': { summary: 'C-, G- and D-shape barres complete the CAGED set; they are stretchier and are often played as partial shapes.', keyPoints: ['Partial versions are common.'], diagrams: [{ type: 'chord', name: 'D (C shape)', frets: [null, 5, 4, 2, 3, 2], caption: 'D (C shape).' }, { type: 'chord', name: 'E (D shape)', frets: [null, null, 2, 4, 5, 4], caption: 'E (D shape).' }], related: ['AI.1.9', 'AJ.2.4'] },
  'AJ.2.4': { summary: 'Partial and mini barres cover only two to four strings: easier than full barres and lighter in sound.', keyPoints: ['Fewer strings, less effort.'], diagrams: [{ type: 'chord', name: 'F (mini)', frets: [null, null, 3, 2, 1, 1], caption: 'F (mini).' }, { type: 'chord', name: 'Bm (partial)', frets: [null, 2, 4, 4, 3, null], caption: 'Bm (partial).' }], related: ['AJ.1.6'] },
  'AJ.2.5': { summary: 'Barre troubleshooting: roll the first finger slightly onto its bony side, keep it close to the fret, use arm weight instead of thumb squeeze, and check each string.', keyPoints: ['Side of the finger.', 'Arm weight.'], diagrams: [{ type: 'hand', view: 'barre', caption: 'Barre finger slightly rolled.' }], mistakes: [{ mistake: 'Squeezing hard with the thumb.', fix: 'Pull back gently with the arm; let weight do the work.' }], related: ['AJ.2.1'] },

  // ── AJ.3 Power chords & grips ───────────────────────────────
  'AJ.3.1': {
    summary: 'Power chords are root and 5th (often with the octave): neither major nor minor, perfect with distortion.',
    keyPoints: ['Root + 5th.', 'Root on string 6 or 5.'],
    diagrams: [{ type: 'chord', name: 'G5', frets: [3, 5, 5, null, null, null], caption: 'G5.' }, { type: 'chord', name: 'C5', frets: [null, 3, 5, 5, null, null], caption: 'C5.' }, { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------7-7---|\nA|5-5-5-5---7-7---|\nE|3-3-3-3---5-5---|', caption: 'Power-chord riff (original).', perBeat: 2, beatsPerBar: 4 }],
    related: ['X.1.6', 'AH.3.1'],
    links: [chords('G')],
  },
  'AJ.3.2': { summary: 'Octave chords play the same note two strings apart with the string between muted: a bold, clear sound for melodies.', keyPoints: ['Mute the middle string.'], diagrams: [{ type: 'fretboard', notes: ['6:5:A', '4:7:A', '5:3:C', '3:5:C'], frets: [2, 8], caption: 'Octave shapes.' }], related: ['AI.1.4'] },
  'AJ.3.3': { summary: 'Thumb-over grips fret the low E string with the thumb, freeing the fingers for melody or extensions; common in folk, soul and blues.', keyPoints: ['Thumb frets the bass.'], diagrams: [{ type: 'chord', name: 'F (thumb)', frets: [1, 3, 3, 2, 1, null], caption: 'F (thumb).' }], related: ['AH.2.3'] },
  'AJ.3.4': { summary: 'Double stops play two notes together: 3rds and 6ths from the scale give sweet, soulful parts.', keyPoints: ['3rds and 6ths.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|5-5-7-7-8-8-7---|\nG|4-4-6-6-7-7-6---|\nD|----------------|\nA|----------------|\nE|----------------|', caption: '3rds in A on the G and B strings (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AK.1.17'] },
  'AJ.3.5': { summary: 'Palm-muted chugging: rest the picking-hand edge on the strings at the bridge and pick power chords or the low string tightly.', keyPoints: ['Edge of the palm at the bridge.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Hand position.' }], related: ['AL.1.9'] },

  // ── AJ.4 Voicings ───────────────────────────────────────────
  'AJ.4.1': { summary: 'Triads on the top three strings give light, high voicings of any chord, ideal for second guitar parts.', keyPoints: ['Three inversions on G B e.'], diagrams: [{ type: 'chord', name: 'G (top 3)', frets: [null, null, null, 7, 8, 7], caption: 'G (top 3).' }, { type: 'chord', name: 'G (top 3)', frets: [null, null, null, 4, 3, 3], caption: 'G (top 3).' }], related: ['AI.1.15', 'AI.1.16'] },
  'AJ.4.2': { summary: 'Seventh-chord shapes rooted on the 6th, 5th and 4th strings cover maj7, 7, m7 and m7♭5 anywhere on the neck.', keyPoints: ['Four qualities × three roots.'], diagrams: [{ type: 'chord', name: 'Gmaj7', frets: [3, null, 4, 4, 3, null], caption: 'Gmaj7.' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'G7.' }, { type: 'chord', name: 'Gm7', frets: [3, null, 3, 3, 3, null], caption: 'Gm7.' }, { type: 'chord', name: 'Gm7♭5', frets: [3, null, 3, 3, 2, null], caption: 'Gm7♭5.' }], related: ['J.1.11'] },
  'AJ.4.3': { summary: 'Drop-2 voicings drop the second-highest note of a close chord by an octave, giving playable four-string 7th chords.', keyPoints: ['Close voicing → drop the 2nd from top.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (drop 2)', frets: [null, 3, 5, 4, 5, null], caption: 'Cmaj7 (drop 2).' }], related: ['V.1.5'] },
  'AJ.4.4': { summary: 'Drop-3 voicings drop the third-highest note an octave, giving wide shapes with the bass on string 6 and a skipped string.', keyPoints: ['Skip a string.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (drop 3)', frets: [8, null, 9, 9, 8, null], caption: 'Cmaj7 (drop 3).' }], related: ['AJ.4.3'] },
  'AJ.4.5': { summary: 'Shell voicings play root, 3rd and 7th: the essential jazz comping sound, leaving space for the bass and soloist.', keyPoints: ['1 3 7.'], diagrams: [{ type: 'chord', name: 'G7 shell', frets: [3, null, 3, 4, null, null], caption: 'G7 shell.' }, { type: 'chord', name: 'C7 shell', frets: [null, 3, 2, 3, null, null], caption: 'C7 shell.' }], related: ['V.1.5'], links: [{ label: 'Jazz progressions', to: '/progressions?key=C&sev=1' }] },
  'AJ.4.6': { summary: 'Jazz chords add 9ths, 13ths and altered tones (♭9, ♯9, ♯5): C9, G13 and G7♯9 are everyday colours.', keyPoints: ['Extensions on shells.'], diagrams: [{ type: 'chord', name: 'C9', frets: [null, 3, 2, 3, 3, 3], caption: 'C9.' }, { type: 'chord', name: 'G13', frets: [3, null, 3, 4, 5, null], caption: 'G13.' }, { type: 'chord', name: 'E7♯9', frets: [null, 7, 6, 7, 8, null], caption: 'E7♯9.' }], related: ['J.1.12', 'V.1.6'] },
  'AJ.4.7': { summary: 'Quartal voicings stack 4ths, which guitar tuning makes easy: a barre across three strings is already a quartal chord.', keyPoints: ['Stacked 4ths.'], diagrams: [{ type: 'chord', name: 'Quartal on D', frets: [null, null, 12, 12, 12, null], caption: 'D G C.' }], related: ['J.5.1'] },
  'AJ.4.8': { summary: 'Spread (open) voicings place chord tones more than an octave apart, often with open strings, for a wide, piano-like sound.', keyPoints: ['Wide spacing.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (spread)', frets: [null, 3, null, 4, 5, 3], caption: 'Cmaj7 (spread).' }], related: ['I.1.11'] },
  'AJ.4.9': { summary: 'Cluster voicings place seconds side by side, often using open strings against fretted notes for a shimmering effect.', keyPoints: ['Adjacent seconds.'], diagrams: [{ type: 'chord', name: 'Cluster', frets: [null, null, 7, 9, 0, 0], caption: 'Fretted notes against open strings.' }], related: ['AJ.4.8'] },
  'AJ.4.10': { summary: 'Inversions and slash chords put a note other than the root in the bass (C/E, G/B), making smooth bass lines.', keyPoints: ['Chord / bass note.'], diagrams: [{ type: 'chord', name: 'C/E', frets: [0, 3, 2, 0, 1, 0], caption: 'C/E.' }, { type: 'chord', name: 'G/B', frets: [null, 2, 0, 0, 3, 3], caption: 'G/B.' }], related: ['I.1.10'] },
  'AJ.4.11': { summary: 'Diminished 7th and augmented chords are symmetrical: move a dim7 shape up 3 frets or an augmented shape up 4 frets and it is the same chord.', keyPoints: ['dim7 repeats every 3 frets.', 'aug every 4.'], diagrams: [{ type: 'chord', name: 'Cdim7', frets: [null, 3, 4, 2, 4, null], caption: 'Cdim7.' }, { type: 'chord', name: 'Caug', frets: [null, 3, 2, 1, 1, null], caption: 'Caug.' }], related: ['J.4.7'] },
  'AJ.4.12': { summary: 'Voice-led comping moves each note of a chord as little as possible to the next chord, e.g. 7th of one chord falls to the 3rd of the next.', keyPoints: ['Smallest moves.'], diagrams: [{ type: 'chord', name: 'Dm7', frets: [null, 5, 3, 5, 6, null], caption: 'Dm7.' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'G7.' }, { type: 'chord', name: 'Cmaj7', frets: [null, 3, 2, 4, 1, null], caption: 'Cmaj7.' }], related: ['J.1.11'] },
  'AJ.4.13': { summary: 'Chord melody places the melody on the top string with chord shapes underneath, harmonising each melody note.', keyPoints: ['Melody on top.'], related: ['AJ.4.1'] },
  'AJ.4.14': { summary: 'Artificial-harmonic chords (harp harmonics) alternate harmonics touched 12 frets above fretted notes with plain notes, for a harp-like cascade.', keyPoints: ['Touch 12 frets above.'], related: ['AI.1.21'] },
  'AJ.4.15': {
    summary: 'Build any chord from its formula: find the root, then locate each interval (3, 5, 7, 9…) nearby and choose a playable subset.',
    keyPoints: ['Formula → find tones.', 'Omit the 5th first.'],
    diagrams: [{ type: 'table', head: ['Chord', 'Formula'], rows: [['Major', '1 3 5'], ['Minor', '1 ♭3 5'], ['Dominant 7', '1 3 5 ♭7'], ['Major 7', '1 3 5 7'], ['Minor 7', '1 ♭3 5 ♭7'], ['m7♭5', '1 ♭3 ♭5 ♭7']], caption: 'Common formulas.' }],
    related: ['I.1.1'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
} satisfies DeepeningMap
