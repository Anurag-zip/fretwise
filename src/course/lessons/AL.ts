import type { DeepeningMap } from '../explanations'

// Section AL · Picking & fingerstyle technique: deep lessons (merged on top of explanations/AL.ts).

const PRACTICE = { label: 'Picking drills', to: '/practice' }
const METRO = { label: 'Metronome', to: '/metronome' }

export default {
  'AL.1.1': { summary: 'Downstrokes are strong and even; upstrokes lighter. Learn both, and keep the motion small from the wrist.', keyPoints: ['Small wrist motion.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|0-0-0-0-0-0-0-0-|', picks: 'D D D D D D D D', caption: 'All downstrokes.' }], related: ['AL.1.2'], links: [METRO] },
  'AL.1.2': { summary: 'Alternate picking strictly alternates down and up, regardless of string changes: the most consistent way to build speed.', keyPoints: ['D U D U always.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|5-6-7-8-5-6-7-8-|', picks: 'D U D U D U D U', caption: 'Chromatic alternate picking.' }], related: ['AL.1.3', 'AL.1.10'], links: [PRACTICE, METRO] },
  'AL.1.3': { summary: 'Economy picking uses alternate picking on one string but sweeps in the same direction when changing strings.', keyPoints: ['Sweep on string changes.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|------5-7-8-----|\nE|5-7-8-----------|', picks: 'D U D D U D', caption: 'Economy: D U D, then D again on the new string.' }], related: ['AL.1.4'] },
  'AL.1.4': { summary: 'Sweep picking drags the pick across strings in one motion, one note per string, muting each note after it sounds.', keyPoints: ['One motion.', 'Mute behind.'], related: ['AK.1.14'], links: [METRO] },
  'AL.1.5': { summary: 'Hybrid picking uses the pick plus the middle and ring fingers, for string skips, chord stabs and country licks.', keyPoints: ['Pick + m + a.'], related: ['AL.1.14'] },
  'AL.1.6': { summary: 'Crosspicking plays rolling patterns across three strings with the pick (often D D U), a bluegrass speciality.', keyPoints: ['Rolling patterns.'], related: ['AL.1.27'] },
  'AL.1.7': { summary: 'String skipping jumps over a string, giving wide intervals; practise muting the skipped string.', keyPoints: ['Wide intervals.', 'Mute the gap.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|------7---5-----|\nA|----------------|\nE|5-8-----8-------|', caption: 'String-skipping idea (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AL.1.23'] },
  'AL.1.8': { summary: 'Tremolo picking repeats one note very fast with tiny alternate strokes, used in surf, metal and mandolin styles.', keyPoints: ['Tiny, relaxed motion.'], related: ['AL.1.2'] },
  'AL.1.9': { summary: 'Palm muting rests the picking-hand edge lightly on the strings at the bridge: closer to the bridge = less muting.', keyPoints: ['Bridge edge.', 'Adjust the amount.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Hand position.' }, { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|0-0-0-0-0-0-3-5-|\nPM-----------    ', caption: 'Palm-muted eighths (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AJ.3.5', 'AL.1.16'] },
  'AL.1.10': { summary: 'Pick slanting angles the pick so it escapes the strings after a down- or upstroke, making string changes smoother at speed.', keyPoints: ['Downward or upward escape.'], related: ['AL.1.2'] },
  'AL.1.11': { summary: 'Pick angle changes attack: flat for a full tone, angled for a smoother glide; light vs hard attack shapes dynamics.', keyPoints: ['Angle and depth.'], related: ['AH.1.11'] },
  'AL.1.12': { summary: 'Pinch harmonics touch the string with the thumb edge just after the pick, producing a squealing harmonic.', keyPoints: ['Pick and thumb together.'], related: ['AI.1.21'] },
  'AL.1.13': { summary: 'Rest strokes push through and rest on the next string (strong, singing); free strokes lift clear of it (lighter, for arpeggios).', keyPoints: ['Apoyando vs tirando.'], related: ['AL.1.19'] },
  'AL.1.14': { summary: 'Chicken pickin’ mixes the pick with middle-finger snaps and muted notes for a clucking country sound.', keyPoints: ['Snap and mute.'], related: ['AL.1.5', 'X.1.15'] },
  'AL.1.15': { summary: 'Burst practice plays short fast groups (4–6 notes) then rests, training speed without tension.', keyPoints: ['Short bursts.', 'Stay relaxed.'], related: ['AL.1.2'], links: [{ label: 'Speed trainer', to: '/practice' }] },
  'AL.1.16': { summary: 'Gallop rhythms (eighth + two sixteenths, D D U) drive metal riffs on a palm-muted low string.', keyPoints: ['D D U.'], diagrams: [{ type: 'rhythm', grid: 'x-xxx-xxx-xxx-xx', caption: 'Gallop grid.' }], related: ['X.1.7'], links: [METRO] },
  'AL.1.17': { summary: 'Fingerpicking starts with an independent thumb keeping a steady bass while the fingers play the treble.', keyPoints: ['Steady thumb.'], diagrams: [{ type: 'hand', view: 'fingerstyle', caption: 'Hand position.' }], related: ['AL.1.18'] },
  'AL.1.18': {
    summary: 'Travis picking alternates bass notes with the thumb (root and another string) while fingers pinch melody on the off-beats.',
    keyPoints: ['Alternating thumb.'],
    diagrams: [{ type: 'tab', tab: 'e|--------1-------|\nB|----1-------1---|\nG|----------------|\nD|--2---2---2---2-|\nA|3---------------|\nG|----------------|', caption: 'Travis pattern on C (original).', perBeat: 2, beatsPerBar: 4 }],
    related: ['AL.1.17'],
  },
  'AL.1.19': { summary: 'Classical technique: thumb (p) for the bass strings, i–m–a for the treble, alternating i–m for scales.', keyPoints: ['p i m a.', 'Alternate i–m.'], related: ['AL.1.13'] },
  'AL.1.20': { summary: 'Rasgueado is flamenco strumming: fingers flicked out one after another for a rolling, explosive strum.', keyPoints: ['Flick fingers in sequence.'], related: ['AB.4.1'] },
  'AL.1.21': { summary: 'Percussive fingerstyle slaps the strings with the thumb and taps the body for a drum-like groove with the melody.', keyPoints: ['Slap and tap.'], related: ['AL.1.26'] },
  'AL.1.22': { summary: 'Keep the strumming hand moving down and up constantly; play or miss the strings to make the rhythm.', keyPoints: ['Constant motion.'], diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A common pattern, hand never stops.' }], related: ['C.2.1'], links: [METRO] },
  'AL.1.23': { summary: 'String-skipping arpeggios spread chord tones over non-adjacent strings, often with tapping, for wide intervals.', keyPoints: ['Wide arpeggios.'], related: ['AL.1.7'] },
  'AL.1.24': { summary: 'Picado is flamenco single-note runs with alternating rest strokes (i–m), crisp and fast.', keyPoints: ['Rest strokes i–m.'], related: ['AL.1.13'] },
  'AL.1.25': { summary: 'Alzapúa uses the thumb in down and up strokes on bass strings and strums, a powerful flamenco technique.', keyPoints: ['Thumb down-up.'], related: ['AL.1.20'] },
  'AL.1.26': { summary: 'Golpe is a tap with the ring finger on the guitar’s top, accenting the rhythm in flamenco.', keyPoints: ['Tap on the top.'], related: ['AL.1.21'] },
  'AL.1.27': { summary: 'Banjo rolls on guitar: thumb–index–middle patterns across three strings (forward roll T I M T I M T M) for cascading sounds.', keyPoints: ['Rolling three-finger patterns.'], related: ['AL.1.6'] },
} satisfies DeepeningMap
