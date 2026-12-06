// Lick & riff library. Each phrase is written once, in scale degrees, and placed
// automatically in all 12 keys and in every position of the neck where it fits.
// Pure functions, no React.
//
// ── The mini-notation used in `line` ──────────────────────────
// Tokens are separated by spaces. A note is a scale degree relative to the key:
//   1 b3 4 #4 5 b7 …   the degree, in the octave above the key's root
//   -5  +b3            "-" one octave down, "+" one octave up (repeatable)
//   b5*                "*" a chromatic passing note: it need not be in the scale
// and may carry, in this order:
//   prefix  /  \       slide up / down into the note
//           l          legato: hammer-on or pull-off from the previous note (same string)
//           r          release a bend back down to this note (same string and fret)
//   ^N                 bend up N semitones (4^2 = bend the 4th up to the 5th)
//   &deg               notes struck together, each on a higher string (double stops, power chords)
//   :N                 lasts N slots (default 1)
//   ~  m               vibrato, palm-muted (before or after :N)
// Plus  .:N  for a rest and  x  for a dead (muted) note on the previous string.

import { defaultLabel, degreeSemis, fmt, mod, pcOf, ROOTS, scaleLabels, spell } from './notes'
import { scaleById } from './scales'
import { STANDARD_TUNING, type ExNote, type Level, type Tech } from './exercises'
import { tuningById } from './tunings'

// ── Templates ─────────────────────────────────────────────────

export type LickKind = 'lick' | 'run' | 'phrase' | 'double-stop' | 'arpeggio' | 'riff'
export type LickStyle = 'blues' | 'rock' | 'metal' | 'country' | 'jazz' | 'funk' | 'pop' | 'neoclassical' | 'fusion'
type Register = 'low' | 'mid' | 'high'

export const KINDS: { id: LickKind; label: string; one: string }[] = [
  { id: 'lick', label: 'Licks', one: 'Lick' },
  { id: 'phrase', label: 'Phrases', one: 'Phrase' },
  { id: 'run', label: 'Runs & sequences', one: 'Run' },
  { id: 'double-stop', label: 'Double stops', one: 'Double stop' },
  { id: 'arpeggio', label: 'Arpeggios', one: 'Arpeggio' },
  { id: 'riff', label: 'Riffs', one: 'Riff' },
]

export const STYLES: LickStyle[] = ['blues', 'rock', 'metal', 'country', 'jazz', 'funk', 'pop', 'neoclassical', 'fusion']

export interface LickTemplate {
  id: string
  name: string
  kind: LickKind
  styles: LickStyle[]
  level: Level
  /** Slots per beat: 2 = eighths, 3 = triplets, 4 = sixteenths, 6 = sextuplets. */
  perBeat: 2 | 3 | 4 | 6
  /** Where on the neck it sits best: low strings (riffs), middle or high strings. */
  reg: Register
  line: string
  /** Why it works: the theory behind it. */
  about: string
  /** How to play it. */
  how: string
}

const T = (
  id: string,
  name: string,
  kind: LickKind,
  styles: LickStyle[],
  level: Level,
  perBeat: LickTemplate['perBeat'],
  reg: Register,
  line: string,
  about: string,
  how: string,
): LickTemplate => ({ id, name, kind, styles, level, perBeat, reg, line, about, how })

export const TEMPLATES: LickTemplate[] = [
  // ── Minor pentatonic & blues ────────────────────────────────
  T('bend-release-root', 'Bend, release, resolve', 'lick', ['blues', 'rock'], 'beginner', 2, 'mid',
    '4^2:2 r4 b3 1:4~',
    'The 4th bent up a whole step becomes the 5th; the release falls back through the ♭3 and the phrase lands on the root. Tension (the bend), release (letting it down), resolution (the root): the shape of almost every blues phrase.',
    'Bend with the ring finger, with the middle finger behind it helping to push. Pick once, push until you hear the 5th, let it down without picking again, then play the ♭3 and the root with vibrato.'),
  T('squeeze-b7', 'Squeeze the ♭7 up to the root', 'lick', ['blues', 'rock'], 'intermediate', 2, 'high',
    'b7^2:3~ rb7 5:2 4 b3 1:6~ .:2',
    'The ♭7 bent a whole step arrives on the root an octave up, the strongest note there is. Releasing it and walking down 5–4–♭3–1 makes a complete sentence that any listener can sing.',
    'Bend the ♭7 with the ring finger (two fingers behind it), add vibrato at the top, release, then walk down the box.'),
  T('berry-double-stops', 'Rock ’n’ roll double stops', 'double-stop', ['rock', 'blues'], 'intermediate', 3, 'high',
    'b3&5 b3&5 b3&5 b3&5 b3&5 b3&5 4&b7:3 b3&5:3',
    'Two notes from the pentatonic box struck together. The ♭3 and 5 make a minor fragment that rubs against the major backing chord, and that rub is the rock ’n’ roll sound.',
    'Flatten one finger across both strings. Play the triplets with a swing, down-strokes only, and let the last double stop ring.'),
  T('triplet-cascade', 'Pentatonic triplet cascade', 'run', ['rock', 'blues'], 'intermediate', 3, 'high',
    '+1 b7 5 b7 5 4 5 4 b3 4 b3 1 -b7:2 1:7~ .:3',
    'Groups of three falling down the box, each group starting one scale step lower. A sequence sounds purposeful because the ear learns the pattern after two groups and enjoys following it.',
    'Alternate-pick, accenting the first note of every triplet. Everything stays in one position, so keep the fingers hovering just over the strings.'),
  T('blue-note-walk', 'Blue-note walk-up', 'lick', ['blues'], 'beginner', 2, 'mid',
    '4 b5* 5:2 b3 1:3~',
    'The ♭5 (the blue note) used the right way: as a chromatic step between the 4th and the 5th, never as a note to rest on.',
    'Play 4–♭5–5 on one string with three fingers, land firmly on the 5th, then drop to the ♭3 and the root.'),
  T('call-and-response', 'Call and response', 'phrase', ['blues', 'rock', 'pop'], 'beginner', 2, 'mid',
    '1 b3 4:2 4^2:4 5 4 b3 1 -b7:2 1:2',
    'Bar 1 asks a question that hangs in the air on a bent note; bar 2 answers it and comes home to the root. Thinking in questions and answers is the quickest way to make a solo sound like speech.',
    'Hold the bend for its full length and do not rush the answer: the gap between the two halves is part of the phrase.'),
  T('repeating-16ths', 'Repeating sixteenth-note cell', 'run', ['rock'], 'advanced', 4, 'high',
    '+1 b7 5 b7 +1 b7 5 b7 +1 b7 5 b7 +1:4~',
    'A four-note cell played three times: repetition builds excitement, the long root releases it. Rock players use cells like this to drive up to the climax of a solo.',
    'Strict alternate picking (down-up). Start at 60 BPM and only speed up when every note is the same volume.'),
  T('six-note-loop', 'Six-note pentatonic loop', 'run', ['rock', 'metal'], 'super', 6, 'high',
    '+1 b7 5 4 5 b7 +1 b7 5 4 5 b7 +1 b7 5 4 5 b7 +1 b7 5 4 5 b7',
    'A loop of six notes over two or three strings: the most famous rock speed idiom. Because it repeats every six notes it can be played as sextuplets, or as sixteenths so the accent moves around the bar.',
    'Use pull-offs where two notes share a string to save pick strokes, or alternate-pick everything for more attack. Loop it four times without dropping the beat.'),
  T('unison-bend', 'Unison bend', 'double-stop', ['rock'], 'intermediate', 2, 'high',
    '4^2&5:4~ 4^2&5:4~',
    'Bend the 4th up to the 5th while fretting the 5th on the next string: the two pitches meet and lock together. The beating you hear as they meet is a huge rock sound.',
    'Ring finger bends on the lower string, index frets the higher one. Keep bending until the wobble between the two notes stops.'),
  T('half-step-blue-bend', 'Half-step bend to the blue note', 'phrase', ['blues'], 'intermediate', 2, 'mid',
    '/1:3~ b3 4 4^1:3 r4 b3 1:6~',
    'A slow-blues opening: slide into the root, climb to the 4th and bend it only a half step, up to the ♭5 blue note. A half-step bend sounds like a cry; full bends sound triumphant.',
    'Slide into the root from two frets below. On the half bend push only a little: compare it to the pitch one fret higher.'),
  T('octave-descent', 'Two-octave descent', 'run', ['rock', 'blues'], 'intermediate', 4, 'high',
    '+b3 +1 b7 5 b7 5 4 b3 4 b3 1 -b7 1:4~',
    'Down the whole box with a little turn-back every few notes, so it rolls instead of falling straight down. It ends with the classic ♭7–1 resolution from below.',
    'Alternate-pick, one finger per fret. Practise it slowly in eighths first, then in sixteenths.'),
  T('trill-b3-4', 'Trill to a resolution', 'lick', ['rock', 'blues'], 'intermediate', 4, 'mid',
    'b3 l4 lb3 l4 lb3 l4 lb3 l4 b3:2 1:2 -b7:2 1:2',
    'A trill (fast hammer-ons and pull-offs between two notes) creates a shimmer of tension; resolving to the root releases it.',
    'Pick only the first note. Hammer the 4th hard with the ring finger and pull off downward so every note sounds.'),
  T('threes-down', 'Descending threes', 'run', ['rock'], 'intermediate', 3, 'high',
    '+b3 +1 b7 +1 b7 5 b7 5 4 5 4 b3 4 b3 1 b3 1 -b7 1:6',
    'The scale in groups of three, each group starting a step lower: a sequence. It turns a plain scale into a melodic line and trains you to see the box as a ladder.',
    'Pick every note. Say “one-two-three” with each group so the accent stays on the beat.'),
  T('fours-up', 'Ascending fours', 'run', ['rock', 'fusion'], 'advanced', 4, 'mid',
    '1 b3 4 5 b3 4 5 b7 4 5 b7 +1 5 b7 +1 +b3',
    'Four notes up, start one note higher, repeat. Four-note groups fit sixteenths exactly, so each group starts on a beat.',
    'Alternate-pick. When it is clean, play it back down (the reverse sequence) as a loop.'),
  T('bb-box', 'The B.B. box: bend the 2nd to the 3rd', 'lick', ['blues'], 'intermediate', 2, 'high',
    '4 2 1 2^2:3~ 1:2',
    'A small box just above the root, loved by B.B. King: 1, 2 and 4 under the hand, and a bend from the 2nd up to the major 3rd, which sounds sweet over a dominant 7th chord.',
    'Bend the 2nd with the ring finger and let your wrist do the work. Add a fast, narrow vibrato on the root.'),
  T('albert-big-bend', 'One-and-a-half-step bend', 'lick', ['blues'], 'advanced', 2, 'high',
    '5^3:3~ r5 b3 1:3~',
    'Bending the 5th up three semitones lands on the ♭7: the big, vocal bend of Albert King and Stevie Ray Vaughan. Huge bends sound desperate and expressive, but only if they arrive exactly in tune.',
    'Use three fingers behind the bend and push with the wrist. Check the target first by fretting the ♭7 three frets up, then bend until you match it.'),
  T('pedal-5-shred', 'Pedal-point sequence', 'run', ['rock', 'metal'], 'advanced', 4, 'high',
    '+b3 5 +1 5 b7 5 +1 5 +b3 5 +1 5 b7 5 4 5',
    'Every second note is the same pitch (the pedal) while a melody moves above it. The repeated note makes the moving notes stand out.',
    'Keep the pedal note on one string and finger; move only the other finger. Alternate-pick throughout.'),
  T('funk-ghost', 'Funky sixteenths with ghost notes', 'lick', ['funk'], 'intermediate', 4, 'mid',
    '1 x . 1 b3 x 4 . 5 x b7 5 4 x b3 1',
    'In funk, the rhythm is the melody. Dead notes (x) keep the sixteenth-note groove going between the real notes and act like a hi-hat.',
    'Keep the picking hand moving in constant sixteenths. For an x, relax the fretting finger so the string is muted but still touched.'),
  T('pulloff-triplets', 'Pull-off triplet loop', 'lick', ['rock'], 'intermediate', 3, 'high',
    '+b3 l+1 b7 +b3 l+1 b7 +b3 l+1 b7 +b3 l+1 b7 +1:6~ .:6',
    'Pick, pull off, pick the next string: a three-note loop on the top two strings that sounds much faster than it is.',
    'Pick the first note, pull off to the second, pick the third on the next string. Repeat with the same motion.'),
  T('stutter-bends', 'Stuttered bends', 'lick', ['rock'], 'beginner', 2, 'mid',
    '4^2 4^2 4^2 4^2 4^2:2 b3 1',
    'The same bend picked again and again: a rock way to build intensity. The bend has to reach the same pitch every time.',
    'Hold the bend up between picks, or let it down and re-bend each time for a different flavour.'),
  T('rock-climb', 'Two-octave climb', 'run', ['rock'], 'advanced', 4, 'low',
    '-5 -b7 1 b3 4 5 b7 +1 +b3 +4 +5:6~',
    'A rising line through the whole box. Climbing in pitch raises the energy of a solo: save it for the build-up before a climax.',
    'Alternate-pick, keep one finger per fret and let the last note ring with vibrato.'),
  T('minor-sigh', 'Minor sigh', 'phrase', ['pop', 'rock'], 'beginner', 2, 'high',
    '5:2 b7 5 4 b3:3',
    'A short falling phrase that ends on the ♭3, the note that makes a chord minor. Falling lines sound like sighs: melancholy and vocal.',
    'Play it slowly with vibrato on the long notes, and leave a gap before the next phrase.'),
  T('chromatic-root', 'Chromatic approach to the root', 'lick', ['blues', 'jazz'], 'intermediate', 2, 'mid',
    '4 5 b7 7* +1:4~',
    'The major 7th is not in the minor pentatonic, but as a passing note it leads up into the root by a half step. Half-step approaches make any target note sound inevitable.',
    'Play the last three notes on one string with three fingers so they connect smoothly.'),

  // ── Major pentatonic & country ──────────────────────────────
  T('major-pent-climb', 'Major pentatonic climb', 'lick', ['pop', 'country'], 'beginner', 2, 'mid',
    '1 2 3 5 6 +1:3~',
    'The major pentatonic leaves out the 4th and 7th, the two notes that can clash with chords, so every note sounds sweet over a major key.',
    'Play it evenly with the metronome; then try swapping the order of the middle notes.'),
  T('bend-2-to-3', 'Bend the 2nd up to the 3rd', 'lick', ['country', 'rock'], 'beginner', 2, 'high',
    '2^2:2 1 -6 1:4~',
    'Bending the 2nd up to the 3rd lands on the note that makes the chord major: a bright, happy country and southern-rock sound.',
    'Ring finger bends; check that the top of the bend matches the 3rd two frets up.'),
  T('bend-5-to-6', 'Bend the 5th up to the 6th', 'lick', ['country', 'pop'], 'beginner', 2, 'high',
    '5^2:2 3 2 1:4~',
    'The 6th is the sweetest note of the major pentatonic. Bending up into it from the 5th, then walking down to the root, is a stock country phrase.',
    'Bend with the ring finger, release fully before playing the 3rd.'),
  T('thirds-walkdown', 'Harmonised thirds walk-down', 'double-stop', ['country', 'pop'], 'intermediate', 2, 'high',
    '5&7 4&6 3&5:2 2&4 1&3:3',
    'Each step of the major scale with the note a third above it: two-part harmony from one guitar, the sound of country and soul fills.',
    'Use two fingers for each pair and pick both strings together, or hybrid-pick (pick plus middle finger).'),
  T('thirds-walkdown-mixo', 'Mixolydian thirds walk-down', 'double-stop', ['country', 'rock'], 'intermediate', 2, 'high',
    '5&b7 4&6 3&5:2 2&4 1&3:3',
    'The same harmonised walk-down, but with the ♭7 of Mixolydian on top: it fits a dominant 7th chord and sounds bluesier.',
    'Same fingering idea as the major version, one finger per note.'),
  T('sixths-major', 'Major sixths', 'double-stop', ['country', 'pop', 'funk'], 'intermediate', 2, 'high',
    '5&+3 4&+2 3&+1:2 2&7 1&6:3',
    'Pairs of notes a sixth apart, played on strings with one string between them. Sixths are warmer than thirds and are all over soul and country guitar.',
    'Mute the string in between with the underside of the finger fretting the lower note.'),
  T('b3-hammer-3', 'Minor-to-major 3rd hammer-on', 'lick', ['country', 'blues'], 'beginner', 2, 'mid',
    '1 b3* l3 5 6 5 3 1',
    'Hammering from the ♭3 to the 3rd is the heart of the major-blues sound: the “blue” note resolving to the bright one.',
    'Pick the ♭3 and hammer the next fret with the next finger without picking.'),
  T('major-pent-run', 'Major pentatonic sixteenth run', 'run', ['country', 'rock'], 'advanced', 4, 'mid',
    '1 2 3 5 6 5 3 2 3 5 6 +1 +2 +1 6 +1',
    'Up, a turn back, then up again: a rolling major-pentatonic run used by southern-rock and country players.',
    'Alternate-pick or hybrid-pick. Keep it relaxed: it is about flow, not force.'),
  T('motif-echo', 'Motif and echo', 'phrase', ['pop'], 'beginner', 2, 'mid',
    '3 2 1:2 2 3:3 5 3 2:2 3 5:3',
    'A small motif played, then repeated starting higher with the same rhythm. Repeating a rhythm while changing the notes is the simplest way to sound composed rather than random.',
    'Keep the rhythm exactly the same in both bars; only the notes change.'),
  T('octaves-melody', 'Octave melody', 'double-stop', ['jazz', 'pop', 'funk'], 'intermediate', 2, 'mid',
    '1&+1:2 2&+2 3&+3:2 5&+5:3',
    'A melody played in octaves (two strings apart): the Wes Montgomery sound. Octaves make a simple melody fat and clear.',
    'Index on the lower note, ring or pinky on the upper; let the index finger’s underside mute the string between.'),
  T('pop-hook-bend', 'Singable hook with a bend', 'phrase', ['pop', 'rock'], 'beginner', 2, 'high',
    '1:2 2 3:2 2^2:3~',
    'A melody simple enough to sing, ending on a bend up to the 3rd. Good solos often start with something this simple.',
    'Sing it first, then play it. Let the bend ring with vibrato.'),

  // ── Mixolydian & dominant ───────────────────────────────────
  T('climb-to-b7', 'Climb to the ♭7', 'lick', ['rock', 'blues'], 'beginner', 2, 'mid',
    '3 4 5 6 b7:2 6 5',
    'Mixolydian is the major scale with a ♭7. Leaning on the ♭7 is what makes it sound bluesy and rock rather than sweet.',
    'Play it on one or two strings; slow down and give the ♭7 its full length.'),
  T('dom7-arpeggio', 'Dominant 7th arpeggio', 'arpeggio', ['blues', 'jazz', 'funk'], 'intermediate', 2, 'mid',
    '1 3 5 b7 +1:2 b7 5',
    'Only the chord tones of a dominant 7th: root, 3rd, 5th, ♭7. Over a 7th chord every note is a perfect fit, which is why arpeggios sound so “inside” the harmony.',
    'Play one note per string where you can; let the notes ring into each other.'),
  T('mix-thirds', 'Mix the minor and major 3rd', 'lick', ['blues', 'rock'], 'intermediate', 2, 'mid',
    '1 b3* l3 5 b7 5 b3* 1',
    'The essence of blues: the ♭3 and the major 3rd in the same phrase. Over a dominant chord the ♭3 is tension and the 3rd is release.',
    'Hammer from the ♭3 to the 3rd. On the way down, slide or bend the ♭3 slightly sharp.'),
  T('bebop-descent', 'Bebop descent (passing major 7th)', 'run', ['jazz'], 'advanced', 2, 'high',
    '+1 7* b7 6 5 4 3 2 1:8',
    'The bebop dominant scale adds a passing major 7th so that, in running eighth notes, the chord tones fall on the beats.',
    'Swing the eighths slightly. Accent the notes on the beats: they are the chord tones.'),
  T('enclosure-3', 'Enclosure of the 3rd', 'lick', ['jazz'], 'advanced', 2, 'mid',
    '4 #2* 3:2 5 6 5:2',
    'An enclosure surrounds the target note: the scale note above, the chromatic note below, then the target. Jazz players aim enclosures at the 3rd of each chord.',
    'Practise the target first (the 3rd of the chord), then add the two surrounding notes.'),
  T('dom9-arpeggio', 'Dominant 9th arpeggio', 'arpeggio', ['funk', 'jazz'], 'intermediate', 2, 'mid',
    '1 3 5 b7 +2:2 b7 5',
    'A dominant 7th arpeggio with the 9th on top: the James Brown chord as a melody.',
    'Let each note ring into the next, then cut it short with the fretting hand for a funky ending.'),

  // ── Dorian & natural minor ──────────────────────────────────
  T('dorian-6th', 'The Dorian 6th', 'lick', ['rock', 'funk', 'fusion'], 'intermediate', 2, 'mid',
    '1 2 b3 4 5 6:2 5',
    'Dorian is minor with a major 6th. Resting on the 6th is what makes a minor solo sound Dorian (Santana, funk, “Oye Como Va”).',
    'Hold the 6th and add vibrato; that is the colour note.'),
  T('dorian-sigh', 'Dorian sigh: 5–6–♭7 and back', 'lick', ['rock', 'fusion'], 'beginner', 2, 'high',
    '5 6 b7 6 5 4 b3:2',
    'A small wave around the 6th and ♭7, falling to the ♭3: smooth, vocal and unmistakably Dorian.',
    'Use slides between notes on the same string for a vocal feel.'),
  T('minor9-arpeggio', 'Minor 9th arpeggio', 'arpeggio', ['jazz', 'funk', 'fusion'], 'intermediate', 2, 'mid',
    '1 b3 5 b7 +2:4~',
    'The chord tones of a m9 chord: a lush, modern sound that fits any minor 7th chord in Dorian or natural minor.',
    'Play one note per string and let them ring, like a slow harp.'),
  T('b6-lament', '♭6 to 5 lament', 'phrase', ['rock', 'metal', 'pop'], 'beginner', 2, 'high',
    '5 b6 5 4 b3 2 1:2',
    'The ♭6 falling a half step to the 5th is the saddest sound in natural minor: it gives the scale its dark, serious mood.',
    'Lean on the ♭6 with vibrato before resolving it.'),
  T('minor-scale-fours', 'Natural-minor sequence in fours', 'run', ['metal', 'neoclassical'], 'advanced', 4, 'high',
    '+1 b7 b6 5 b7 b6 5 4 b6 5 4 b3 5 4 b3 2 1:8',
    'A four-note descending sequence through natural minor: a staple of melodic metal.',
    'Alternate-pick with the metronome; accent the first note of each group.'),

  // ── Harmonic minor, Phrygian & neoclassical ─────────────────
  T('leading-tone', 'Leading-tone resolution', 'lick', ['neoclassical', 'metal'], 'intermediate', 2, 'mid',
    'b3 2 1 -7 1:4~',
    'Harmonic minor raises the 7th so it sits a half step below the root: a leading tone that pulls hard into the tonic, like in classical music.',
    'Lean on the 7th slightly before resolving: the pull is the point.'),
  T('neo-pedal', 'Neoclassical pedal point', 'run', ['neoclassical', 'metal'], 'super', 4, 'high',
    'b6 5 7 5 +1 5 +2 5 +b3 5 +2 5 +1 5 7 5',
    'A Bach-style pedal: the 5th repeats while a harmonic-minor melody climbs and falls above it.',
    'Keep the pedal note under one finger. Alternate-pick, staying light and close to the strings.'),
  T('dim7-arpeggio', 'Diminished 7th arpeggio on the V chord', 'arpeggio', ['neoclassical', 'metal'], 'advanced', 3, 'mid',
    '-7 2 4 b6 4 2 -7 2 1:3',
    'The notes 7–2–4–♭6 form a diminished 7th chord: in harmonic minor it is the V7♭9 without its root. It resolves powerfully to the tonic.',
    'Each note is a minor third apart, so the shape repeats every three frets.'),
  T('phrygian-dom-run', 'Phrygian-dominant run', 'run', ['metal', 'neoclassical'], 'advanced', 4, 'mid',
    '1 b2 3 4 5 b6 b7 +1 b7 b6 5 4 3 b2 1:2',
    'Phrygian dominant (the 5th mode of harmonic minor) has a ♭2 and a major 3rd: the augmented 2nd between them gives the Spanish and Middle-Eastern flavour.',
    'Fingers 1-2 for the ♭2 half step, then reach the 3rd with the ring or pinky.'),
  T('minor-sweep', 'Minor triad sweep', 'arpeggio', ['metal', 'neoclassical'], 'super', 6, 'mid',
    '1 b3 5 +1 +b3 +5 +b3 +1 5 b3 1:2',
    'A minor triad over five strings, swept with one pick motion each way. Arpeggios are just chords played one note at a time.',
    'One downstroke through the rising notes and one upstroke back. Lift each finger as soon as its note has sounded so the notes do not ring together.'),
  T('phrygian-hook', 'Phrygian ♭2 hook', 'lick', ['metal'], 'intermediate', 4, 'mid',
    '1 b2 1 b2 1:2 b3 4 5:4 b6 5 4 b3:2',
    'The half step from the root to the ♭2 is the menacing sound of Phrygian and of a lot of metal.',
    'Palm mute lightly and accent the ♭2.'),

  // ── Lydian ──────────────────────────────────────────────────
  T('lydian-float', 'Float on the ♯4', 'lick', ['fusion', 'pop'], 'intermediate', 2, 'high',
    '3 #4 5:2 3 2 1:2',
    'Lydian is the major scale with a ♯4. Stepping 3–♯4–5 shows off its dreamy, floating colour (film music, Joe Satriani).',
    'Hold the ♯4 a little longer than feels safe; let it ring against the chord.'),
  T('lydian-arpeggio', 'maj7♯11 arpeggio', 'arpeggio', ['fusion', 'jazz'], 'advanced', 2, 'mid',
    '1 3 5 7 +2 +#4:3~',
    'A major 7th arpeggio with the 9th and ♯11 on top: the full Lydian chord, played one note at a time.',
    'One note per string where possible; let the top note ring.'),

  // ── Riffs ───────────────────────────────────────────────────
  T('riff-I-bVII-IV', 'I–♭VII–IV power-chord riff', 'riff', ['rock'], 'beginner', 2, 'low',
    '-1&-5:2 -1&-5:2 -b7&4:2 -4&1:2',
    'The I–♭VII–IV progression borrows the ♭7 of Mixolydian: the sound of classic rock. Power chords (root and 5th) have no 3rd, so they suit major and minor alike.',
    'Fret the root with the index and the 5th with the ring finger, two strings, and slide the shape between chords.'),
  T('gallop', 'Palm-muted gallop', 'riff', ['metal'], 'intermediate', 4, 'low',
    '-1m:2 -1m -1m -1m:2 -1m -1m -b3&-b7:4 -1m:2 -1m -1m',
    'The gallop rhythm (an eighth and two sixteenths) on a palm-muted root, broken up by a power chord on the ♭3: classic heavy metal.',
    'Rest the edge of the picking hand on the strings by the bridge. Down-up-down for each gallop.'),
  T('phrygian-chug', 'Phrygian chug', 'riff', ['metal'], 'intermediate', 4, 'low',
    '-1m -1m -b2 -1m -1m -b3 -1m -b2 -1m -1m -4 -1m -b3 -b2 -1m:2',
    'A palm-muted root with the ♭2, ♭3 and 4 of Phrygian thrown in between. The ♭2 half step above the root gives the riff its menace.',
    'Keep the root chugging with down-strokes; the other notes are single accents.'),
  T('boogie-shuffle', 'Boogie shuffle (5–6)', 'riff', ['blues', 'rock'], 'beginner', 3, 'low',
    '-1&-5:2 -1&-5 -1&-6:2 -1&-6 -1&-5:2 -1&-5 -1&-6:2 -1&-6',
    'The root with the 5th, then the 6th, in a shuffle rhythm: the rhythm-guitar part of thousands of blues and rock ’n’ roll songs.',
    'Index on the root, ring finger for the 5th, pinky stretches to the 6th. Palm-mute lightly and swing it.'),
  T('boogie-b7', 'Boogie shuffle with the ♭7', 'riff', ['blues', 'rock'], 'intermediate', 3, 'low',
    '-1&-5:2 -1&-5 -1&-6:2 -1&-6 -1&-b7:2 -1&-b7 -1&-6:2 -1&-6',
    'The boogie with the ♭7 added on top: it outlines a dominant 7th chord, which is why it fits every chord of a 12-bar blues.',
    'The ♭7 is a big stretch for the pinky; slide the hand slightly if you need to.'),
  T('pentatonic-riff', 'Low-string pentatonic riff', 'riff', ['rock', 'blues'], 'beginner', 2, 'low',
    '-1:2 -1 -b3 -4:2 -b3 -1 -1:2 -1 -b3 -4 -5 -4 -b3',
    'A single-note riff from the minor pentatonic on the low strings. Riffs repeat, so they need a strong rhythm more than many notes.',
    'Down-strokes for weight. Mute the strings you are not playing with the fretting hand.'),
  T('dorian-funk-riff', 'Dorian funk riff', 'riff', ['funk'], 'intermediate', 4, 'low',
    '-1 . -1 x -b3 . -4 x -1 . -6 -b7 -1 . x x',
    'Funk riffs use the Dorian 6th and lots of space and dead notes. The rests are as important as the notes.',
    'Keep the strumming hand moving in sixteenths even through the rests.'),
  T('octave-riff', 'Octave riff', 'riff', ['funk', 'rock', 'pop'], 'intermediate', 2, 'low',
    '-1&1:2 -1&1 -b3&b3:2 -4&4 -5&5:2',
    'A riff in octaves (disco, funk, Hendrix): two strings apart, the same shape everywhere on the neck.',
    'Index on the low note, ring finger on the high note; mute the middle string with the index.'),
  T('power-b2', 'Chromatic ♭II power-chord riff', 'riff', ['metal'], 'intermediate', 4, 'low',
    '-1m -1m -1m -1m -1&-5:4 -1m -1m -b2&-b6:4 -1m:2',
    'Chugging on the root, then a power chord on the ♭2: the Phrygian move of thrash and modern metal.',
    'Tight palm muting on the chugs, release it for the chords.'),
  T('epic-minor', 'Epic minor i–♭VI–♭VII', 'riff', ['rock', 'metal'], 'beginner', 2, 'low',
    '-1&-5:4 -b6&b3:2 -b7&4:2',
    'The natural-minor progression i–♭VI–♭VII: the “epic” sound of power ballads, metal and film music.',
    'Two-finger power chords; let the first one ring for two beats.'),
  T('four-chord-power', 'I–V–vi–IV power chords', 'riff', ['rock', 'pop'], 'beginner', 2, 'low',
    '-1&-5:4 -5&2:4 -6&3:4 -4&1:4',
    'The four-chord pop progression as power chords: the backbone of pop-punk and arena rock.',
    'Eighth-note down-strokes on each chord, palm-muted in the verse and open in the chorus.'),
  T('turnaround', 'Chromatic turnaround', 'phrase', ['blues'], 'intermediate', 3, 'mid',
    '+1:3 b7*:3 6*:3 b6*:3 5:6~ .:6',
    'The last two bars of a blues: a chromatic walk down from the root to the 5th, ending on the V chord, which sends the music back to the top.',
    'One finger per fret on a single string; let the 5th ring.'),
  T('country-walk', 'Country bass walk', 'riff', ['country'], 'beginner', 2, 'low',
    '-1:2 -3 -5 -6:2 -5 -3',
    'A bass line that walks up the major arpeggio plus the 6th: country and rockabilly rhythm guitar.',
    'Alternate the bass note with a strum on the higher strings if you like (boom-chick).'),
  T('blues-scale-riff', 'Blues-scale riff with a stab', 'riff', ['blues', 'rock'], 'intermediate', 2, 'low',
    '-1 -b3 -4 -b5* -5:2 -b7&4:2',
    'Up the blues scale through the ♭5, then a power-chord stab on the ♭7: tension, then a punch.',
    'Single notes with the fingers 1-3-1-2-3, then jump to the power chord.'),
  T('funk-mixo-riff', 'Funky dominant riff', 'riff', ['funk'], 'intermediate', 4, 'low',
    '-1 . -3 -5 -b7 . -1 x . -1 -b7 -5 -3 . -1 x',
    'A single-note riff on the notes of a dominant 7th chord, with space and dead notes. It fits a one-chord funk vamp.',
    'Short, clipped notes: release each one as soon as it sounds.'),
  T('chug-stab', 'Chug and stab', 'riff', ['rock', 'metal'], 'beginner', 2, 'low',
    '-1m -1m -1m -1m -1&-5:2 -b7&4:2',
    'Four palm-muted roots, then two power chords: the simplest hard-rock riff shape. Change the last chord and you have a new riff.',
    'All down-strokes. Release the palm mute for the chords.'),
]

// ── Parsing ───────────────────────────────────────────────────

interface Pitch {
  semis: number
  label: string
  passing: boolean
}

type Ev =
  | { type: 'rest'; dur: number }
  | { type: 'dead'; dur: number }
  | { type: 'note'; dur: number; pitch: Pitch; bend: number; prefix?: '/' | '\\' | 'l' | 'r'; vibrato: boolean; pm: boolean; with: Pitch[] }

const NOTE = String.raw`[-+]*[b#]*\d+\*?`
const TOKEN = new RegExp(String.raw`^([/\\lr])?(${NOTE})(?:\^(\d))?((?:&${NOTE})*)([~m]*)(?::(\d+))?([~m]*)$`)

function parsePitch(s: string): Pitch {
  const m = /^([-+]*)([b#]*\d+)(\*?)$/.exec(s)
  if (!m) throw new Error(`Bad lick note: ${s}`)
  const oct = [...m[1]].reduce((a, c) => a + (c === '+' ? 1 : -1), 0)
  return { semis: degreeSemis(m[2]) + 12 * oct, label: m[2], passing: m[3] === '*' }
}

export function parseLine(line: string): Ev[] {
  return line.trim().split(/\s+/).map((tok): Ev => {
    const rest = /^([.x])(?::(\d+))?$/.exec(tok)
    if (rest) return { type: rest[1] === '.' ? 'rest' : 'dead', dur: Number(rest[2] ?? 1) }
    const m = TOKEN.exec(tok)
    if (!m) throw new Error(`Bad lick token: ${tok}`)
    const marks = m[5] + (m[7] ?? '')
    return {
      type: 'note',
      dur: Number(m[6] ?? 1),
      prefix: (m[1] as '/' | '\\' | 'l' | 'r' | undefined) || undefined,
      pitch: parsePitch(m[2]),
      bend: Number(m[3] ?? 0),
      with: m[4] ? m[4].slice(1).split('&').map(parsePitch) : [],
      vibrato: marks.includes('~'),
      pm: marks.includes('m'),
    }
  })
}

/** Pitch classes (semitones above the key root) a scale must contain for the lick to fit. */
export function requiredPcs(evs: Ev[]): Set<number> {
  const out = new Set<number>()
  for (const e of evs) {
    if (e.type !== 'note') continue
    for (const p of [e.pitch, ...e.with]) if (!p.passing) out.add(mod(p.semis, 12))
    // a whole-step (or bigger) bend lands on a scale note; half-step "curls" may land between
    if (e.bend >= 2) out.add(mod(e.pitch.semis + e.bend, 12))
  }
  return out
}

// ── Placing a lick on the neck ────────────────────────────────

const TUNING = STANDARD_TUNING

/** Display names of the standard-tuning strings, lowest first. */
export const STRING_NAMES = tuningById('standard').notes.map((n) => fmt(n.replace(/\d+$/, '')))
const MAX_FRET = 20

interface Cand {
  s: number
  f: number
  with: { string: number; fret: number; midi: number }[]
  cost: number
}

/** Cost of a fret inside a 5-fret hand position (null = out of reach). */
function fretCost(f: number, lo: number, hi: number): number | null {
  if (f < 0 || f > MAX_FRET) return null
  if (f === 0) return lo <= 1 ? 0 : null
  if (f >= lo && f <= hi) return 0
  if (f === lo - 1 || f === hi + 1) return 2.5 // a one-fret stretch
  return null
}

const regCost = (s: number, reg: Register) => (reg === 'low' ? s * 0.6 : reg === 'high' ? (5 - s) * 0.3 : Math.abs(s - 2.5) * 0.3)

function candidates(e: Extract<Ev, { type: 'note' }>, anchor: number, lo: number, hi: number, reg: Register): Cand[] {
  const base = anchor + e.pitch.semis
  const out: Cand[] = []
  for (let s = 0; s < TUNING.length; s++) {
    const f = base - TUNING[s]
    const fc = fretCost(f, lo, hi)
    if (fc === null) continue
    if (e.bend && (s < 2 || f < 1)) continue // bend on the G, B, e (or D) strings, never an open string
    let prev = s
    let cost = fc + regCost(s, reg)
    const withNotes: Cand['with'] = []
    for (const p of e.with) {
      const midi = anchor + p.semis
      let placed = false
      for (let t = prev + 1; t < TUNING.length && !placed; t++) {
        const g = midi - TUNING[t]
        const gc = fretCost(g, lo, hi)
        if (gc === null || (e.bend && g === 0)) continue
        withNotes.push({ string: t, fret: g, midi })
        cost += gc + (t - prev - 1) * 0.5
        prev = t
        placed = true
      }
      if (!placed) {
        cost = Infinity
        break
      }
    }
    if (cost < Infinity) out.push({ s, f, with: withNotes, cost })
  }
  return out
}

interface Placed {
  cands: Cand[]
  cost: number
}

/** Best fingering of the notes for one anchor root inside a hand position, by dynamic programming. */
function placeAt(evs: Ev[], anchor: number, lo: number, hi: number, reg: Register): Placed | null {
  const notes = evs.filter((e): e is Extract<Ev, { type: 'note' }> => e.type === 'note')
  const layers = notes.map((e) => candidates(e, anchor, lo, hi, reg))
  if (layers.some((l) => l.length === 0)) return null
  let best = layers[0].map((c) => ({ cost: c.cost, path: [c] }))
  for (let i = 1; i < notes.length; i++) {
    const e = notes[i]
    best = layers[i].map((c) => {
      let top: { cost: number; path: Cand[] } = { cost: Infinity, path: [] }
      for (const b of best) {
        if (b.cost === Infinity) continue
        const p = b.path[b.path.length - 1]
        const d = Math.abs(c.s - p.s)
        let step = d + (d > 1 ? 1.5 : 0) + Math.abs(c.f - p.f) * 0.15
        if (e.prefix === 'r' && (c.s !== p.s || c.f !== p.f)) step = Infinity // release where you bent
        else if (e.prefix && e.prefix !== 'r' && c.s !== p.s) step += 4 // slides and legato want one string
        const total = b.cost + step + c.cost
        if (total < top.cost) top = { cost: total, path: [...b.path, c] }
      }
      return top
    })
  }
  const win = best.reduce((a, b) => (b.cost < a.cost ? b : a))
  return win.cost < Infinity ? { cands: win.path, cost: win.cost } : null
}

/** Hand positions on the neck for a key: the five pentatonic boxes, and their octave-up copies. */
export function positions(rootPc: number, minor: boolean): { box: number; lo: number; hi: number }[] {
  const pent = minor ? [0, 3, 5, 7, 10] : [0, 2, 4, 7, 9]
  const out: { box: number; lo: number; hi: number }[] = []
  pent.forEach((iv, i) => {
    const start = mod(rootPc + iv - TUNING[0], 12)
    const lo = start === 0 ? 0 : start - 1
    out.push({ box: i + 1, lo, hi: lo + 4 })
    if (lo + 12 <= 15) out.push({ box: i + 1, lo: lo + 12, hi: lo + 16 })
  })
  return out.sort((a, b) => a.box - b.box || a.lo - b.lo)
}

/** Lay a template out for one key and hand position. Null if it does not fit there. */
export function layOut(t: LickTemplate, rootPc: number, lo: number, hi: number): { slots: (ExNote | null)[]; degrees: (string | null)[] } | null {
  const evs = parseLine(t.line)
  let best: Placed | null = null
  let bestAnchor = 0
  for (let anchor = TUNING[0] + mod(rootPc - TUNING[0], 12); anchor <= TUNING[TUNING.length - 1] + MAX_FRET; anchor += 12) {
    const p = placeAt(evs, anchor, lo, hi, t.reg)
    if (p && (!best || p.cost < best.cost)) {
      best = p
      bestAnchor = anchor
    }
  }
  if (!best) return null
  const slots: (ExNote | null)[] = []
  const degrees: (string | null)[] = []
  const finger = (f: number) => (f === 0 ? 0 : Math.min(4, Math.max(1, f - lo)))
  let k = 0
  let prev: ExNote | null = null
  for (const e of evs) {
    if (e.type === 'rest') {
      slots.push(...Array<null>(e.dur).fill(null))
      degrees.push(...Array<null>(e.dur).fill(null))
      continue
    }
    if (e.type === 'dead') {
      if (prev) {
        slots.push({ string: prev.string, fret: prev.fret, midi: TUNING[prev.string] + prev.fret, finger: prev.finger, tech: 'x', palmMute: prev.palmMute })
        degrees.push('x')
      } else {
        slots.push(null)
        degrees.push(null)
      }
      slots.push(...Array<null>(e.dur - 1).fill(null))
      degrees.push(...Array<null>(e.dur - 1).fill(null))
      continue
    }
    const c = best.cands[k++]
    let tech: Tech | undefined
    if (e.bend) tech = 'b'
    else if (e.prefix === 'r' || e.prefix === '/' || e.prefix === '\\') tech = e.prefix
    else if (e.prefix === 'l' && prev && prev.tech !== 'x' && prev.string === c.s && prev.fret !== c.f) tech = c.f > prev.fret ? 'h' : 'p'
    const note: ExNote = {
      string: c.s,
      fret: c.f,
      midi: bestAnchor + e.pitch.semis + e.bend,
      finger: finger(c.f),
      ...(tech ? { tech } : {}),
      ...(e.bend ? { bend: e.bend } : {}),
      ...(e.vibrato ? { vibrato: true } : {}),
      ...(e.pm ? { palmMute: true } : {}),
      ...(c.with.length ? { with: c.with } : {}),
    }
    slots.push(note, ...Array<null>(e.dur - 1).fill(null))
    const label = [e.pitch, ...e.with].map((p) => p.label).join('+') + (e.bend ? `→${defaultLabel(e.pitch.semis + e.bend)}` : '')
    degrees.push(label, ...Array<null>(e.dur - 1).fill(null))
    prev = note
  }
  // pad to whole bars
  const bar = t.perBeat * 4
  while (slots.length % bar) {
    slots.push(null)
    degrees.push(null)
  }
  return { slots, degrees }
}

// ── The catalogue ─────────────────────────────────────────────

/** Scales a lick is checked against, in the order they are listed. */
export const SOLO_SCALES = [
  'minor-pent', 'blues', 'major-pent', 'major-blues', 'dominant-pent', 'minor-hex', 'major-hex',
  'ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian',
  'harmonic-minor', 'melodic-minor', 'phrygian-dom', 'hungarian-minor', 'lydian-dom', 'altered', 'dim-hw', 'bebop-dominant',
]

export interface Lick {
  /** Stable id: template.root.position, e.g. "bend-release-root.Cs.2". */
  id: string
  /** Catalogue number, 1-based. */
  n: number
  template: LickTemplate
  /** Key root, spelled. */
  root: string
  /** Which pentatonic box of the key the hand position is. */
  box: number
  frets: [number, number]
  slots: (ExNote | null)[]
  /** Scale-degree label of each slot (null for rests and held notes). */
  degrees: (string | null)[]
  /** Ids of scales (from SOLO_SCALES) that contain every note of the lick. */
  scales: string[]
  /** Chord symbols it sounds best over. */
  chords: string[]
  techniques: string[]
  search: string
}

export const rootSlug = (root: string) => root.replace('#', 's')
export const rootFromSlug = (slug: string) => ROOTS.find((r) => rootSlug(r) === slug)

const TECH_NAMES: [(n: ExNote) => boolean, string][] = [
  [(n) => n.tech === 'b', 'bend'],
  [(n) => n.tech === 'r', 'release'],
  [(n) => n.tech === 'h' || n.tech === 'p', 'hammer-on pull-off legato'],
  [(n) => n.tech === '/' || n.tech === '\\', 'slide'],
  [(n) => !!n.vibrato, 'vibrato'],
  [(n) => !!n.with?.length, 'double stop'],
  [(n) => !!n.palmMute, 'palm mute'],
  [(n) => n.tech === 'x', 'dead notes'],
]

/** Chord symbols a lick with these required pitch classes sounds best over. */
export function chordsFor(root: string, req: Set<number>): string[] {
  const r = fmt(root)
  const has = (pc: number) => req.has(pc)
  if (has(4) && has(10)) return [`${r}7`, `${r}9`]
  if (has(4) && has(11)) return [`${r}maj7`, r]
  if (has(4) && has(6)) return [`${r}maj7♯11`, r]
  if (has(4)) return has(9) ? [r, `${r}6`] : [r, `${r}7`]
  if (has(3) && has(11)) return [`${r}m(maj7)`, `${r}m`]
  if (has(3) && has(1)) return [`${r}m`, `${r}5`]
  if (has(3)) return has(9) ? [`${r}m7`, `${r}m6`] : [`${r}m`, `${r}m7`]
  return [`${r}5`, r, `${r}m`]
}

let library: Lick[] | null = null

/** Every lick in every key and position. Built once, on first use (≈ tens of milliseconds). */
export function lickLibrary(): Lick[] {
  if (library) return library
  const out: Lick[] = []
  for (const t of TEMPLATES) {
    const evs = parseLine(t.line)
    const req = requiredPcs(evs)
    const minor = req.has(3) || (!req.has(4) && t.reg === 'low')
    for (const root of ROOTS) {
      const rootPc = pcOf(root)
      const scales = SOLO_SCALES.filter((id) => [...req].every((pc) => scaleById(id).intervals.includes(pc)))
      const chords = chordsFor(root, req)
      const seen = new Set<string>()
      let k = 0
      for (const pos of positions(rootPc, minor)) {
        if (t.kind === 'riff' && pos.lo > 12) continue
        const laid = layOut(t, rootPc, pos.lo, pos.hi)
        if (!laid) continue
        const sig = laid.slots.map((n) => (n ? `${n.string}:${n.fret}` : '')).join(',')
        if (seen.has(sig)) continue
        seen.add(sig)
        const played = laid.slots.filter((n): n is ExNote => !!n)
        const frets = played.flatMap((n) => [n.fret, ...(n.with ?? []).map((w) => w.fret)]).filter((f) => f > 0)
        const lo = frets.length ? Math.min(...frets) : 0
        const hi = frets.length ? Math.max(...frets) : 0
        const techniques = TECH_NAMES.filter(([test]) => played.some(test)).map(([, name]) => name)
        const n = out.length + 1
        const scaleNames = scales.map((id) => `${root} ${scaleById(id).name}`)
        out.push({
          id: `${t.id}.${rootSlug(root)}.${++k}`,
          n,
          template: t,
          root,
          box: pos.box,
          frets: [lo, hi],
          slots: laid.slots,
          degrees: laid.degrees,
          scales,
          chords,
          techniques,
          search: [
            `#${n}`, t.name, t.kind, ...t.styles, t.level, `box ${pos.box}`, `fret ${lo}`, ...techniques, ...scaleNames, ...chords,
            ...scaleNames.map(fmt), ...chords.map((c) => c.replace('♯', '#').replace('♭', 'b')),
          ].join(' ').toLowerCase(),
        })
      }
    }
  }
  library = out
  return out
}

export const lickById = (id: string) => lickLibrary().find((l) => l.id === id)

export interface LickQuery {
  q?: string
  kind?: LickKind
  style?: LickStyle
  level?: Level
  /** Key root (any spelling). */
  root?: string
  /** Scale id the lick must fit. */
  scale?: string
}

const NOTE_TOKEN = /^[a-g](#|b|♯|♭)?$/i

/**
 * Scale names a search can mention, longest first: "major pentatonic", "natural minor",
 * "dorian"… Single words that are also styles or moods ("blues", "major", "minor") are left
 * out, so they still match as plain words.
 */
const SCALE_PHRASES: { phrase: string; id: string }[] = SOLO_SCALES.flatMap((id) => {
  const s = scaleById(id)
  const names = [s.name, ...(s.aka ?? [])].flatMap((n) => {
    const m = /^(.*?)\s*\((.*)\)$/.exec(n)
    return m ? [m[1], m[2], n] : [n]
  })
  return names
    .map((n) => n.toLowerCase())
    .filter((n) => n.includes(' ') || !['blues', 'major', 'minor'].includes(n))
    .map((phrase) => ({ phrase, id }))
}).sort((a, b) => b.phrase.length - a.phrase.length)

/**
 * Search the library. A scale name in `q` (“major pentatonic”, “dorian”) must be a scale the
 * lick fits; of the other words, a note name (“G”, “F#”) matches the key, “#123” or “123” the
 * lick number, anything else the name, style, technique, scale or chord.
 */
export function searchLicks(query: LickQuery, lib = lickLibrary()): Lick[] {
  let text = ` ${(query.q ?? '').toLowerCase()} `
  const scales = query.scale ? [query.scale] : []
  for (const { phrase, id } of SCALE_PHRASES) {
    if (text.includes(` ${phrase} `)) {
      scales.push(id)
      text = text.replace(` ${phrase} `, ' ')
    }
  }
  const words = text.split(/\s+/).filter((w) => w && w !== 'scale')
  const rootPc = query.root ? pcOf(query.root) : null
  return lib.filter((l) => {
    if (query.kind && l.template.kind !== query.kind) return false
    if (query.style && !l.template.styles.includes(query.style)) return false
    if (query.level && l.template.level !== query.level) return false
    if (rootPc !== null && pcOf(l.root) !== rootPc) return false
    if (!scales.every((id) => l.scales.includes(id))) return false
    return words.every((w) => {
      if (NOTE_TOKEN.test(w)) return pcOf(w.toUpperCase().replace('♯', '#').replace('♭', 'b')) === pcOf(l.root)
      if (/^#?\d+$/.test(w)) return l.n === Number(w.replace('#', ''))
      return l.search.includes(w)
    })
  })
}

/** The notes of a lick as a sequence for the audio engine (rests and dead notes are silent). */
export function lickSequence(slots: (ExNote | null)[]): (number | number[] | null)[] {
  return slots.map((n) => (!n || n.tech === 'x' ? null : n.with?.length ? [n.midi, ...n.with.map((w) => w.midi)] : n.midi))
}

/** The note names of a lick's degrees in its key, e.g. "b3" in A → "C". */
export const degreeNote = (root: string, label: string) => spell(root, label)

/** Pitch class → note name, spelled for a scale in a key. */
export function scaleNoteNames(scaleId: string, root: string): Map<number, string> {
  const s = scaleById(scaleId)
  return new Map(scaleLabels(s.intervals, s.labels).map((l) => [pcOf(spell(root, l)), spell(root, l)]))
}

/** Scale display name in a key, e.g. "A Minor Pentatonic". */
export const scaleInKey = (id: string, root: string) => `${fmt(root)} ${scaleById(id).name}`
