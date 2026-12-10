import type { DeepeningMap } from '../explanations'

// Section AM · Lead & expressive techniques: deep lessons (merged on top of explanations/AM.ts).

const LICKS = { label: 'Lick library', to: '/solos?tab=library' }
const TUNER = { label: 'Check bend pitch with the tuner', to: '/tuner' }
const tab = (lines: string, caption: string) => ({ type: 'tab' as const, tab: lines, caption, perBeat: 2, beatsPerBar: 4 })

export default {
  'AM.1.1': {
    summary: 'A hammer-on sounds a higher note by bringing a fretting finger down hard onto the string, without picking it again.',
    keyPoints: ['Pick once, hammer the next note.', 'Hit just behind the fret.'],
    diagrams: [tab('e|----------------|\nB|----------------|\nG|5h7---5h7---5h7-|\nD|----------------|\nA|----------------|\nE|----------------|', 'Hammer-ons on the G string (original).')],
    related: ['AM.1.2', 'AM.1.3'],
    links: [LICKS],
  },
  'AM.1.2': {
    summary: 'A pull-off sounds a lower note by flicking the fretting finger slightly down off the string, with the lower note already fretted.',
    keyPoints: ['Pre-fret the lower note.', 'Flick, do not lift.'],
    diagrams: [tab('e|----------------|\nB|8p5---8p5---8p5-|\nG|----------------|\nD|----------------|\nA|----------------|\nE|----------------|', 'Pull-offs on the B string (original).')],
    related: ['AM.1.1', 'AM.1.3'],
    links: [LICKS],
  },
  'AM.1.3': { summary: 'Legato combines hammer-ons and pull-offs so only the first note on each string is picked: smooth and fluid.', keyPoints: ['Even volume across picked and legato notes.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|5h7h9-------9p7p|\nA|------5h7h9-----|\nE|----------------|', 'Three-note-per-string legato (original).')], related: ['AK.1.19', 'AM.1.22'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AM.1.4': { summary: 'A trill alternates rapidly between two notes with hammer-ons and pull-offs.', keyPoints: ['Relaxed and even.'], related: ['AM.1.1', 'AM.1.2'] },
  'AM.1.5': { summary: 'A legato slide moves to a new fret and sounds it without picking; a shift slide picks the target note again.', keyPoints: ['Keep pressure while sliding.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|5/7---7\\5---5/9-|\nD|----------------|\nA|----------------|\nE|----------------|', 'Slides up and down (original).')], related: ['AM.1.16'] },
  'AM.1.6': {
    summary: 'Bending pushes the string across the fret to raise its pitch: a half step (1 fret), whole step (2 frets) or 1½ steps; pre-bends start bent and release down.',
    keyPoints: ['Use 2–3 fingers together.', 'Push from the wrist.'],
    diagrams: [tab('e|----------------|\nB|----------------|\nG|7b--7b8-7-5-----|\nD|------------7---|\nA|----------------|\nE|----------------|', 'Whole and half-step bends (original).')],
    related: ['AM.1.7', 'AM.1.8'],
    links: [TUNER, LICKS],
  },
  'AM.1.7': { summary: 'Bend accuracy: fret the target note, listen, then bend to match it; check with a tuner.', keyPoints: ['Hear the target first.'], related: ['AM.1.6'], links: [TUNER] },
  'AM.1.8': { summary: 'Unison bends bend a lower string up to a fretted note on the next string; double-stop bends bend two strings together.', keyPoints: ['Match pitches.'], related: ['AM.1.6', 'AM.1.9'] },
  'AM.1.9': { summary: 'Oblique (pedal-steel-style) bends bend one note while another holds still, imitating the pedal steel guitar.', keyPoints: ['One moves, one holds.'], related: ['X.1.15'] },
  'AM.1.10': { summary: 'Vibrato varies pitch slightly: finger vibrato (small), wrist vibrato (blues, rotating from the wrist) or classical (along the string).', keyPoints: ['Even speed and width.'], diagrams: [{ type: 'hand', view: 'wrist', caption: 'Wrist vibrato pivots from the wrist.' }], related: ['AM.1.6'] },
  'AM.1.11': { summary: 'Two-hand tapping hammers notes with a picking-hand finger on the fretboard, combined with pull-offs and hammer-ons.', keyPoints: ['Tap, pull off, hammer.'], diagrams: [{ ...tab('e|12p5h8-12p5h8-12p5h8-12p5h8-|\nB|----------------------------|\nG|----------------------------|\nD|----------------------------|\nA|----------------------------|\nE|----------------------------|', 'Tapped triplet figure on the high e (original): 12 is tapped.'), perBeat: 3 }], related: ['AM.1.13'] },
  'AM.1.12': { summary: 'Natural harmonics: touch (not press) the string directly over frets 12, 7 or 5 and pick, then release.', keyPoints: ['Touch over the fret wire.'], related: ['AI.1.21'] },
  'AM.1.13': { summary: 'Artificial harmonics: fret a note, touch 12 frets higher with the picking hand and pluck; tapped harmonics strike 12 frets above.', keyPoints: ['+12 frets.'], related: ['AM.1.12', 'AL.1.12'] },
  'AM.1.14': { summary: 'Fret-hand muting: lift pressure to stop a note, and use spare fingers and the thumb to rest on unplayed strings.', keyPoints: ['Lift and rest.'], related: ['AH.2.9'] },
  'AM.1.15': { summary: 'Raking drags the pick across muted strings before the target note for a percussive lead-in.', keyPoints: ['Mute, rake, target.'], related: ['AM.1.19'] },
  'AM.1.16': { summary: 'Slide guitar uses a bottleneck on the finger, touching the string directly over the fret; usually in open tuning with muting behind the slide.', keyPoints: ['Over the fret wire.', 'Mute behind.'], related: ['W.1.12', 'AH.3.3'] },
  'AM.1.17': { summary: 'Whammy (tremolo) bar techniques: dive-bombs, flutters and gentle dips for vibrato.', keyPoints: ['Return to pitch.'], related: ['AM.1.10'] },
  'AM.1.18': { summary: 'Volume swells pick a note with the volume down and roll it up, removing the attack for a violin-like sound.', keyPoints: ['No attack.'], related: ['AP.1.20'] },
  'AM.1.19': { summary: 'Dead notes (x) are muted strings picked for rhythm; percussive mutes add groove in funk and fingerstyle.', keyPoints: ['Pitchless rhythm.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|7-x-x-7-x-7-x-x-|\nA|----------------|\nE|----------------|', 'Dead notes around a fretted note (original).')], related: ['AN.1.7'] },
  'AM.1.20': { summary: 'Spider exercises place each finger on its own fret and move across strings in patterns, building independence.', keyPoints: ['One finger per fret.', 'Slow and even.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2---4-------|\nE|1-------3-------|', 'Spider pattern (original variation).')], related: ['AH.2.4'], links: [{ label: 'Spider drill', to: '/practice' }] },
  'AM.1.21': { summary: 'Thumb-over fretting uses the thumb on the low E for bass notes while the fingers play chords or melody.', keyPoints: ['Thumb as a fifth finger.'], related: ['AJ.3.3'] },
  'AM.1.22': { summary: 'Cross-string legato hammers onto a new string without picking it ("hammer-on from nowhere").', keyPoints: ['Hammer from nowhere.'], related: ['AM.1.3'] },
  'AM.1.23': { summary: 'Campanella fingerings put consecutive scale notes on different strings so they ring into each other like bells.', keyPoints: ['Let notes ring.'], diagrams: [tab('e|--------0-------|\nB|------0---------|\nG|----2-----------|\nD|--4-------------|\nA|----------------|\nE|----------------|', 'Ringing notes over several strings (original).')], related: ['AO.1.1'] },
  'AM.1.24': { summary: 'Behind-the-nut bends press a string between the nut and tuner to raise an open string’s pitch (common on Telecaster-style guitars).', keyPoints: ['Press behind the nut.'], related: ['AM.1.6'] },
} satisfies DeepeningMap
