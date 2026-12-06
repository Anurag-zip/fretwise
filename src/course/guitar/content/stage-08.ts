// Stage 8 · Fingerstyle, Classical & Acoustic (parallel track). Lesson content for GP-094 … GP-103.
// All tabs here are original exercises written for Fretwise.

import type { DiagramSpec, StepContent } from '../types'

const box = (name: string, frets: (number | null)[], fingers: number[], caption: string, extra: { barre?: number; baseFret?: number } = {}): DiagramSpec => ({
  type: 'chord',
  name,
  frets,
  fingers,
  caption,
  ...extra,
})

const PIMA = `
e|-------0---------|-------0---------|-------3---------|-------0---------|
B|-----1---1-------|-----1---1-------|-----0---0-------|-----0---0-------|
G|---2-------2---2-|---0-------0---0-|---0-------0---0-|---1-------1---1-|
D|-----------------|-----------------|-----------------|-----------------|
A|-0-----------0---|-3-----------3---|-----------------|-----------------|
E|-----------------|-----------------|-3-----------3---|-0-----------0---|`

const TRAVIS = `
e|-0-----0-------0-|-3-----3-------3-|
B|---1---1---1-----|---0---0---0-----|
G|-----------------|-----------------|
D|-----2-------2---|-----0-------0---|
A|-3---------------|-----------------|
E|---------3-------|-3-------3-------|`

const STUDY = `
e|-------0-----|-------0-----|-------2-----|-------0-----|
B|-----0---0---|-----1---1---|-----0---0---|-----0---0---|
G|---0-------0-|---2-------2-|---2-------2-|---0-------0-|
D|-------------|-------------|-------------|-------------|
A|-------------|-0-----------|-2-----------|-------------|
E|-0-----------|-------------|-------------|-0-----------|`

const C_MAJOR_FIRST = `
e|-----------------|-----------------|
B|-------------0-1-|-1-0-------------|
G|---------0-2-----|-----2-0---------|
D|---0-2-3---------|---------3-2-0---|
A|-3---------------|---------------3-|
E|-----------------|-----------------|`

const CHORD_MELODY = `
e|-0-1-3-1-|-0---1-0-|-3-1-0---|-0-|
B|-1-------|-1-3-----|-0-----3-|-1-|
G|---------|-2-------|-0-------|-0-|
D|-2-------|-3-------|---------|-2-|
A|-3-------|---------|---------|-3-|
E|---------|---------|-3-------|---|`

const PERCUSSIVE = `
e|-----------------|-----------3---0-|
B|---0---0-------3-|---0---0---------|
G|---0---0---------|---0---0---------|
D|-----x-------x---|-----x-------x---|
A|-----x-------x---|-----x-------x---|
E|-0-------0-0-----|-0-------0-------|`

const TREMOLO = `
e|---5-5-5---5-5-5-|---3-3-3---3-3-3-|---1-1-1---1-1-1-|---0-0-0---0-0-0-|
B|-----------------|-----------------|-----------------|-----------------|
G|-----------------|-----------------|-----------------|-----------------|
D|---------2-------|---------2-------|---------2-------|---------2-------|
A|-0---------------|-0---------------|-3---------------|-----------------|
E|-----------------|-----------------|-----------------|-0---------------|`

const CAMPANELLA = `
e|-----------0---3-|
B|-----0---3---7---|
G|-0-----5---------|
D|---7-------------|
A|-----------------|
E|-----------------|`

const FIDDLE = `
e|-----------0-----|-----------------|-----------------|-----------------|
B|-----0-1-3---3-1-|-0---------------|---------0-------|-------0---------|
G|-0-2-------------|---2-0-----------|-----0-2---2-0---|-----0---2---0-0-|
D|-----------------|-------4-2-0-----|-0-2-----------4-|-0-2-------4-----|
A|-----------------|-------------2-3-|-----------------|-----------------|
E|-----------------|-----------------|-----------------|-----------------|`

const DADGAD = `
e|-0-----0-----|-0-----0-----|-5-----5-----|-0-----------|
B|-----0-----0-|-----2-----2-|---5-----5---|---0-------0-|
G|---0-----0---|---2-----2---|-----0-----0-|-----0---0---|
D|-0-----------|-------------|-0-----------|-------0-----|
A|-------------|-0-----------|-------------|-------------|
E|-------------|-------------|-------------|-0-----------|`

const content: Record<string, StepContent> = {
  'GP-094': {
    intro:
      'Fingerpicking replaces the pick with the thumb and fingers, so you can play bass, chords and melody at the same time. Each finger has a job and a name from classical guitar: p (thumb) plays the bass strings, i (index), m (middle) and a (ring) play the G, B and high e strings.',
    steps: [
      'Rest your picking hand over the sound hole. Thumb on the bass string of the chord, i on G, m on B, a on high e.',
      'Hold Am and play p-i-m-a-m-i, one note at a time, slowly (first bar of the tab).',
      'Keep each finger over “its” string: the hand barely moves.',
      'The thumb moves to the chord’s root: A string for Am and C, low E for G and E.',
      'Play the whole tab, Am → C → G → E, one bar of eighth notes per chord, with a metronome at 50 BPM.',
      'Choose a four-chord song and fingerpick it at 70 BPM using this pattern.',
    ],
    mistakes: [
      { mistake: 'The thumb playing with the fingers’ motion.', fix: 'The thumb pushes down and forward, the fingers pull up into the palm. They move in opposite directions.' },
      { mistake: 'Fingers flying away from the strings.', fix: 'Keep them close: pluck from the knuckle with small movements.' },
      { mistake: 'Uneven volume between fingers.', fix: 'Play slowly and listen; the ring finger needs extra attention.' },
    ],
    tips: [
      'Rest the little finger lightly on the guitar top if it helps stability (many players do, classical players do not).',
      'Short nails or light fingertip calluses give a clear tone.',
      'Once the pattern is automatic, try p-i-m-a with p and a together (a “pinch”).',
    ],
    diagrams: [
      { type: 'tab', tab: PIMA, perBeat: 2, caption: 'p-i-m-a-m-i-p-i pattern (original) over Am → C → G → E. The thumb plays the lowest note of each bar.' },
      { type: 'hand', view: 'fingerstyle', caption: 'p on the bass strings; i, m and a on the G, B and high e strings.' },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Fingerpick Am → C → G → E', chords: ['Am', 'C', 'G', 'E'], beatsPerChord: 4, bpm: [50, 70] }],
  },

  'GP-095': {
    intro:
      'Travis picking is the steady, rolling fingerstyle of country and folk: the thumb alternates between two bass strings on every beat, like a bass player, while the fingers add melody notes in between. Once the thumb runs on autopilot, the fingers can play syncopated melodies on top.',
    steps: [
      'Hold C. Thumb only: A string (fret 3), D string, low E (move the ring finger to fret 3 of the low E), D string. Repeat for 2 minutes.',
      'The thumb plays all four beats. Keep it absolutely steady; palm-mute lightly for a thumpy bass.',
      'Add the index finger on the B string on the “and” of each beat.',
      'Add pinches: thumb and middle finger together on beats 1 and 3 (tab).',
      'Change to G: thumb alternates between the low E (fret 3) and the D string.',
      'Play the tab for 2 minutes without the thumb stumbling. Then add melody notes on the high e.',
    ],
    mistakes: [
      { mistake: 'The thumb stops when the fingers play.', fix: 'Practise the thumb alone until it is automatic, then add one finger note at a time.' },
      { mistake: 'Rushing the off-beat notes.', fix: 'Count “1 & 2 &” out loud: fingers only on the “&”, unless pinching.' },
      { mistake: 'Bass notes too loud.', fix: 'Palm-mute the bass lightly; the melody should sit on top.' },
    ],
    tips: [
      'A thumb pick gives the bass extra punch, as in many country recordings.',
      'The alternating bass is the same idea as the boom-chick strum from Stage 4.',
      'Folk classics in “Apply it” use this exact pattern; listen for the steady thumb.',
    ],
    diagrams: [
      { type: 'tab', tab: TRAVIS, perBeat: 2, caption: 'Travis picking in C and G (original): the thumb alternates bass strings on every beat; fingers fill the off-beats.' },
      box('C', [null, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'C: move the ring finger to the low E (fret 3) for the alternate bass note.'),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Travis picking C ↔ G', chords: ['C', 'G'], beatsPerChord: 4, bpm: [60, 90] }],
  },

  'GP-096': {
    intro:
      'Classical guitar technique gives the clearest, most controlled tone on a nylon-string guitar. It uses a specific posture (guitar on the left leg, raised with a footstool or support), fingernails shaped for tone, and two kinds of stroke: rest strokes, where the finger comes to rest on the next string, and free strokes, where it clears it.',
    steps: [
      'Posture: sit forward, guitar on the left leg (raised by a footstool) so the headstock is near eye height.',
      'Free stroke (tirando): pluck the string and follow through above the next string. Used for arpeggios and chords.',
      'Rest stroke (apoyando): pluck and let the finger land on the next string. A fuller tone for melodies and scales.',
      'Alternate i and m on one string with rest strokes, then free strokes.',
      'Play the arpeggio study in the tab: an original E minor piece in 3/4, p-i-m-a-m-i.',
      'Learn two short classical studies or pieces and perform them from start to finish.',
    ],
    mistakes: [
      { mistake: 'Hunching over the guitar to see the fingerboard.', fix: 'Keep the back straight; tilt the guitar slightly, not your body.' },
      { mistake: 'Plucking with the same finger twice in a row.', fix: 'Always alternate fingers (i-m, m-i) on melodies and scales.' },
      { mistake: 'Rough, scratchy tone.', fix: 'Shape and smooth your nails, and pluck with nail and flesh together.' },
    ],
    tips: [
      'Rest strokes on melody notes make the melody stand out from the accompaniment.',
      'Classical method books have graded studies; start with the easiest and play them musically.',
      'The two pieces in “Apply it” are popular first goals.',
    ],
    diagrams: [
      { type: 'tab', tab: STUDY, perBeat: 2, beatsPerBar: 3, caption: 'Arpeggio study in E minor, 3/4 (original): Em → Am → B7 → Em, p-i-m-a-m-i.' },
      { type: 'hand', view: 'posture-sitting', caption: 'Classical players rest the guitar on the left leg, raised with a footstool.' },
      { type: 'hand', view: 'fingerstyle', caption: 'Right-hand finger names: p, i, m, a.' },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Study chords: Em → Am → B7 → Em', chords: ['Em', 'Am', 'B7', 'Em'], beatsPerChord: 3, bpm: [50, 80] }],
  },

  'GP-097': {
    intro:
      'Standard notation tells you exactly which pitch and rhythm to play, which tab cannot. Reading it opens classical, jazz and session music. Guitar music is written an octave higher than it sounds, on the treble clef. Ten minutes of sight-reading every day, starting in first position, is all it takes.',
    steps: [
      'Learn the natural notes in first position (frets 0–3) on all strings: the fretboard below.',
      'Treble clef: lines E G B D F, spaces F A C E. Guitar notes go below the staff on ledger lines (the low E has three).',
      'Play the C major scale in first position (tab) while saying each note name.',
      'Sight-read simple melodies daily: say the note, then play it, then add rhythm.',
      'Learn rhythm values: whole, half, quarter, eighth notes and rests, and dotted notes.',
      'After first position, learn the 5th and 7th positions so you can read higher up the neck.',
    ],
    mistakes: [
      { mistake: 'Reading notes but ignoring rhythm.', fix: 'Clap the rhythm first, then play the notes.' },
      { mistake: 'Looking at the hands while reading.', fix: 'Keep your eyes on the music; trust your position.' },
      { mistake: 'Reading too fast and stopping at every mistake.', fix: 'Choose a tempo slow enough to keep going without stopping.' },
    ],
    tips: [
      'Easy reading books for other instruments (violin, flute) are great sight-reading material.',
      'The fretboard note quiz trains the note-to-fret link you need for reading.',
      'Reading a little every day beats a long session once a week.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['5:3:C', '4:0:D', '4:2:E', '4:3:F', '3:0:G', '3:2:A', '2:0:B', '2:1:C', '2:3:D', '1:0:E', '1:1:F', '1:3:G', '6:0:E', '6:1:F', '6:3:G', '5:0:A', '5:2:B'],
        frets: [0, 4],
        caption: 'Natural notes in first position, all six strings.',
      },
      { type: 'tab', tab: C_MAJOR_FIRST, caption: 'C major in first position, up and down: say each note name as you play it.' },
    ],
    exercises: [
      { kind: 'notes', label: 'Natural notes on the G, B and high e strings', strings: [3, 4, 5], naturalOnly: true, bpm: [60, 60] },
      { kind: 'notes', label: 'Natural notes on all six strings', strings: [0, 1, 2, 3, 4, 5], naturalOnly: true, bpm: [60, 60] },
      { kind: 'rhythm', label: 'Rhythm reading', level: 2, bpm: [60, 90] },
    ],
  },

  'GP-098': {
    intro:
      'Chord melody plays the melody and the harmony at once, so a single guitar can perform a song without a singer or band. The melody goes on the highest string of each voicing, and a chord sits under each melody note that falls on a strong beat. Notes between chords are played as single melody notes.',
    steps: [
      'Learn the melody on its own, on the top two strings.',
      'Find a chord shape for each strong-beat melody note with that note on top (first beat of each bar in the tab).',
      'Play the chord on the strong beat, then the next melody notes alone.',
      'Simplify where needed: three-note voicings are enough; drop the low strings.',
      'Play the original chord-melody sketch in the tab: C → Fmaj7 → G → C.',
      'Arrange a jazz standard or a simple song yourself and play it from start to finish.',
    ],
    mistakes: [
      { mistake: 'The melody disappears in the chord.', fix: 'Pluck the top note slightly harder than the rest of the chord.' },
      { mistake: 'Big, hard shapes for every note.', fix: 'Use small voicings on the top 3–4 strings.' },
      { mistake: 'Losing the melody’s rhythm when changing chords.', fix: 'Learn the melody rhythm first and keep it, even if a chord is shortened.' },
    ],
    tips: [
      'Drop-2 voicings (Stage 9) are ideal for chord melody.',
      'Fingerstyle makes chord melody much easier than using a pick.',
      'Start with melodies that move slowly, like ballads.',
    ],
    diagrams: [
      { type: 'tab', tab: CHORD_MELODY, perBeat: 1, caption: 'Chord-melody sketch (original): each bar starts with a chord that has the melody note on top.' },
      box('Fmaj7', [null, null, 3, 2, 1, 0], [0, 0, 3, 2, 1, 0], 'Fmaj7: a small voicing with the melody (E) on the high e string.'),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Chord-melody changes: C → Fmaj7 → G → C', chords: ['C', 'Fmaj7', 'G', 'C'], beatsPerChord: 4, bpm: [50, 80] }],
  },

  'GP-099': {
    intro:
      'Percussive fingerstyle turns the acoustic guitar into a one-person band: the thumb slaps the strings like a snare, the palm or knuckles tap the body like a kick drum, and harp harmonics add sparkling melody notes. It is a modern acoustic style that needs slow, careful practice to sound clean.',
    steps: [
      'Thumb slap: let the side of the thumb fall onto the bass strings near the end of the fingerboard so they click against the frets (the x notes in the tab).',
      'Body tap: tap the top of the guitar near the bridge with the heel of the hand or the fingers for a kick drum.',
      'Combine: bass note on 1, slap on 2, bass on 3, slap on 4. Then play the chord notes on the off-beats (tab).',
      'Harp harmonics: touch the string 12 frets above a fretted note with the index of the picking hand and pluck behind it with the ring finger or thumb.',
      'Practise each technique slowly with a metronome before putting them together.',
      'Build a percussive groove and add a simple melody on top.',
    ],
    mistakes: [
      { mistake: 'Slaps that are too loud or ring with pitches.', fix: 'Mute with the fretting hand and keep the slap short and dry.' },
      { mistake: 'Damaging the guitar’s top with hard taps.', fix: 'Tap with the soft part of the hand, and not on the thin areas of the top.' },
      { mistake: 'Groove falling apart when melody is added.', fix: 'Loop the groove until it is automatic before adding notes.' },
    ],
    tips: [
      'Practise with a drum loop to make the groove convincing.',
      'Open and alternate tunings are common in this style.',
      'Record yourself: percussive playing is easy to rush.',
    ],
    diagrams: [
      { type: 'tab', tab: PERCUSSIVE, caption: 'Percussive groove in E minor (original): x = thumb slap on the bass strings, on beats 2 and 4.' },
      { type: 'rhythm', grid: 'x-------x-x-----', caption: 'Bass (“kick”) notes from the thumb.' },
      { type: 'rhythm', grid: '----x-------x---', caption: 'Slaps (“snare”) on beats 2 and 4.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Groove reading: slap the filled boxes', level: 3, bpm: [60, 90] },
      { kind: 'strum', label: 'Grooves with percussive chucks', level: 3, bpm: [70, 100] },
    ],
  },

  'GP-100': {
    intro:
      'Classical tremolo makes a single melody note sound sustained: the thumb plays a bass note, then the ring, middle and index fingers (p-a-m-i) repeat the melody note rapidly. Campanella (“little bells”) plays scales across different strings so every note rings into the next, like a harp.',
    steps: [
      'Tremolo pattern: p on the bass, then a-m-i on the same treble note. Four even notes per beat.',
      'Start very slowly. The three finger notes must be identical in volume and spacing.',
      'Play the tremolo study in the tab: A minor with the melody descending on the high e.',
      'Practise on one open string for a minute: keep it even.',
      'Campanella: play the G major scale in the tab, each note on a different string, letting all notes ring.',
      'Aim for an even tremolo at a slow tempo for one full minute.',
    ],
    mistakes: [
      { mistake: 'Galloping, uneven tremolo.', fix: 'Practise with a metronome at a slow tempo, accenting each finger in turn.' },
      { mistake: 'Tension in the hand.', fix: 'Small movements from the knuckle; keep the wrist still and relaxed.' },
      { mistake: 'Campanella notes cut short.', fix: 'Keep every fretted finger down until the next note is played.' },
    ],
    tips: [
      'Tremolo is a long-term project; a few minutes daily for months works best.',
      'Nails help tremolo sound clear and even.',
      'The famous tremolo study in “Apply it” is a lifetime goal for many classical players.',
    ],
    diagrams: [
      { type: 'tab', tab: TREMOLO, perBeat: 4, beatsPerBar: 2, caption: 'Tremolo study (original), p-a-m-i: bass note then three repeated melody notes.' },
      { type: 'tab', tab: CAMPANELLA, perBeat: 2, caption: 'G major campanella (original fingering): every note on a new string, all ringing.' },
    ],
    exercises: [{ kind: 'rhythm', label: 'Even 16th notes (four notes per beat)', level: 3, bpm: [50, 70] }],
  },

  'GP-101': {
    intro:
      'Flamenco guitar is fiery and rhythmic, built on the compás (the rhythmic cycle). Its techniques include rasgueado (rapid strums with the fingers flicking out one after another), picado (fast rest-stroke scales with i-m), alzapúa (thumb strokes up and down) and golpe (tapping the top). Soleá and many other forms use a 12-beat cycle with accents on 3, 6, 8, 10 and 12.',
    steps: [
      'Count the 12-beat compás out loud, accenting 3, 6, 8, 10 and 12 (rhythm grid).',
      'Rasgueado: curl the fingers into the palm, then flick them out one after another (a, m, i) across the strings for a rolling strum.',
      'Golpe: tap the top below the strings with the ring finger on accents.',
      'Picado: fast, strong rest strokes alternating i and m on scale runs.',
      'Play the Andalusian cadence Am → G → F → E in the compás, strumming accents with rasgueado.',
      'Play a short soleá or rumba pattern from start to finish.',
    ],
    mistakes: [
      { mistake: 'Rasgueado notes blurring into one strum.', fix: 'Flick each finger separately and slowly at first; listen for distinct strokes.' },
      { mistake: 'Losing the compás count.', fix: 'Clap the 12-beat cycle until it feels natural before playing.' },
      { mistake: 'Playing too softly.', fix: 'Flamenco needs strong, confident attack.' },
    ],
    tips: [
      'A flamenco guitar (or a golpeador on a classical) protects the top from golpes.',
      'The rumba strum works in 4/4 and is a good place to start.',
      'Phrygian mode and the Andalusian cadence give flamenco its sound.',
    ],
    diagrams: [
      { type: 'rhythm', grid: '--x--x-x-x-x', caption: 'The 12-beat compás of soleá: accents on beats 3, 6, 8, 10 and 12.' },
      box('E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], 'E: the home chord of the Andalusian cadence (Am → G → F → E).'),
      { type: 'strum', pattern: 'D> U X U D U X U', caption: 'Rumba strum: the ✕ chucks imitate the golpe.' },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Andalusian cadence: Am → G → F → E', chords: ['Am', 'G', 'F', 'E'], beatsPerChord: 3, bpm: [70, 110] }],
  },

  'GP-102': {
    intro:
      'Folk, bluegrass and Celtic acoustic styles share a love of melody and open strings. Bluegrass players flatpick fast fiddle tunes in eighth notes; folk players accompany singers with steady strumming and bass runs; Celtic players often use DADGAD tuning for drone-rich accompaniment.',
    steps: [
      'Fiddle tune: learn the original tune in the tab in G, flatpicked with strict alternate picking, eighth notes.',
      'Play it slowly with a metronome, then raise the tempo to 100 BPM and beyond.',
      'Folk accompaniment: strum with bass-note runs between chords (G → C via G-A-B on the bass strings).',
      'Retune to DADGAD (6th string D, 5th A, 4th D, 3rd G, 2nd A, 1st D).',
      'Play the DADGAD pattern in the tab: drones on open strings with a moving top line.',
      'Perform one fiddle tune and one folk song.',
    ],
    mistakes: [
      { mistake: 'Fiddle tunes played too fast too soon.', fix: 'Clean at 70 BPM before pushing; bluegrass is all about clarity.' },
      { mistake: 'Accompaniment too busy for the singer.', fix: 'Leave space and keep the rhythm steady.' },
      { mistake: 'Forgetting to retune after DADGAD.', fix: 'Use the tuner page (it has DADGAD) both ways.' },
    ],
    tips: [
      'A heavier pick helps bluegrass flatpicking tone and volume.',
      'Many fiddle tunes are traditional and free to learn from many sources.',
      'DADGAD chord shapes are easy: many sound good with just one or two fretted notes.',
    ],
    diagrams: [
      { type: 'picking', tab: FIDDLE, picks: 'D U', perBeat: 2, caption: 'Fiddle-style tune in G (original), alternate picking in eighth notes.' },
      { type: 'tab', tab: DADGAD, perBeat: 3, beatsPerBar: 2, tuning: 'dadgad', caption: 'DADGAD drone pattern (original), 6/8 feel.' },
    ],
    exercises: [
      { kind: 'scale', label: 'G major for fiddle tunes', scale: 'ionian', root: 'G', level: 2, bpm: [70, 110] },
      { kind: 'picking', label: 'Alternate-picking eighths', pattern: 'alternate', level: 2, bpm: [80, 120] },
    ],
  },

  'GP-103': {
    intro:
      'An acoustic guitar has to be amplified for most live situations. You can use a microphone (natural sound, but prone to feedback), an under-saddle piezo pickup (feedback-resistant, but can sound “quacky”), or a blend of both. EQ and feedback control make the difference between a good and a harsh live sound.',
    steps: [
      'Mic: place a condenser or dynamic mic around the 12th to 14th fret, 15–30 cm away. Move it until the sound is balanced.',
      'Piezo: plug into a DI box or acoustic preamp; use the EQ to tame harsh mids.',
      'Feedback: turn down the low end (around 80–200 Hz), use a notch filter or a sound-hole cover, and keep the guitar away from speakers.',
      'EQ for the room: cut what is harsh or boomy rather than boosting.',
      'Blend mic and pickup if you have both.',
      'Soundcheck by strumming your loudest and softest parts.',
    ],
    mistakes: [
      { mistake: 'Too much bass, causing boom and feedback.', fix: 'Roll off the low end; the room adds bass.' },
      { mistake: 'Boosting EQ everywhere.', fix: 'Cut first, boost only slightly where needed.' },
      { mistake: 'Standing in front of the speakers.', fix: 'Stand behind or beside them to avoid feedback.' },
    ],
    tips: [
      'A phase switch on an acoustic preamp often fixes feedback.',
      'Fresh strings make amplified acoustics sound much better.',
      'Record your soundcheck to hear what the audience hears.',
    ],
    diagrams: [
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'Soundcheck with your normal strumming at both your softest and loudest dynamics.' },
      box('G', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3], 'Ring an open G: big open chords reveal boomy low end and feedback.'),
    ],
    exercises: [{ kind: 'strum', label: 'Strum at different dynamics', level: 2, bpm: [70, 100] }],
  },
}

export default content
