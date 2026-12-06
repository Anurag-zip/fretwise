// The guided ear-training path: stages in order, each with the why, the how, practice away from
// the screen and (for most) a drill on the Ear training page with a goal. A stage with a drill is
// completed by reaching its goal (that many right answers in a row); the others are ticked off by hand.

export type EarDrillMode = 'intervals' | 'chords' | 'fretboard' | 'name'

export interface EarStage {
  id: string
  part: number
  title: string
  /** Why this stage matters, in a sentence or two. */
  why: string
  /** How to work through it, step by step. */
  how: string[]
  /** Practice with the guitar or your voice, away from the screen. */
  away: string[]
  /** The drill and its settings (URL parameters of /ear), or null for a stage done by hand. */
  drill: { mode: EarDrillMode; params: Record<string, string> } | null
  /** Right answers in a row that complete the stage. */
  goal: number | null
  /** Links to other pages that help with this stage. */
  links?: { label: string; to: string }[]
}

export const EAR_PARTS = [
  { n: 1, title: 'Foundations', blurb: 'Hear the big, clear differences first: wide intervals, major against minor, and where the notes are on your guitar.' },
  { n: 2, title: 'Building the ear', blurb: 'Fill in the smaller intervals, start naming notes against a reference, and hear all four kinds of triad.' },
  { n: 3, title: 'Harmony', blurb: 'All twelve intervals, seventh chords, and naming chords by root and quality.' },
  { n: 4, title: 'Real music', blurb: 'Put it to work: progressions, melodies, and a routine that keeps your ear growing.' },
] as const

export const EAR_PATH: EarStage[] = [
  // ── Part 1 ──
  {
    id: 'listen',
    part: 1,
    title: 'How to practise: listen, sing, play',
    why: 'Ear training is not a test you pass by guessing. You are teaching your brain to recognise sounds, and that happens fastest when you listen closely, sing what you hear, and find it on the guitar.',
    how: [
      'Practise 10 to 15 minutes a day. A short daily session beats one long session a week, because the ear learns while you sleep on it.',
      'Before answering any question, replay it and sing or hum it. If you can sing it, you can name it.',
      'Answer slowly at first. Speed comes by itself; guessing quickly only trains you to guess.',
      'When you get one wrong, play the right answer and your answer one after the other and listen to the difference.',
      'Move on when you reach a stage’s goal (a number of right answers in a row), not before. Come back to earlier stages for a warm-up.',
    ],
    away: [
      'Play any note on your guitar, hum it, then play it again to check. Do this for five different notes.',
      'Hum a note first, then search for it on the low E string until the guitar matches your voice.',
      'Play two notes one after the other and say which is higher. Then make them closer together until it gets hard.',
    ],
    drill: null,
    goal: null,
  },
  {
    id: 'wide-up',
    part: 1,
    title: 'Wide intervals going up: major 3rd, 5th, octave',
    why: 'An interval is the distance between two notes, and it is the building block of every melody and chord. These three are the easiest to tell apart and they are the notes of a major chord.',
    how: [
      'Press Play and listen to both notes. Replay as often as you like.',
      'Sing the two notes, then compare them with the reference songs below.',
      'Choose the answer. If it was wrong, read the explanation and replay.',
      'Goal: 10 right in a row.',
    ],
    away: [
      'Reference songs (the first notes): major 3rd = "When the Saints Go Marching In"; perfect 5th = "Twinkle, Twinkle, Little Star" (between the 2nd and 3rd notes) or the "Star Wars" theme; octave = "Somewhere Over the Rainbow".',
      'On one string: play fret 0, then fret 4 (major 3rd), fret 7 (5th) and fret 12 (octave). Sing each one.',
    ],
    drill: { mode: 'intervals', params: { level: 'easy', dir: 'up' } },
    goal: 10,
  },
  {
    id: 'wide-down',
    part: 1,
    title: 'The same intervals going down',
    why: 'Melodies move down as often as up, and a falling interval sounds different from a rising one. Learn both directions separately.',
    how: ['Listen and sing both notes, high then low.', 'Think of the lower note as home and ask how far above it the first note was.', 'Goal: 10 right in a row.'],
    away: [
      'Reference songs: falling major 3rd = "Swing Low, Sweet Chariot"; falling 5th = "The Flintstones" theme.',
      'On one string: play fret 12, then fret 7, then fret 0. Sing the falling 5th and the falling octave.',
    ],
    drill: { mode: 'intervals', params: { level: 'easy', dir: 'down' } },
    goal: 10,
  },
  {
    id: 'major-minor',
    part: 1,
    title: 'Major or minor?',
    why: 'Telling major from minor chords is the single most useful thing an ear can do: it lets you work out songs and hear which chord a band is playing.',
    how: [
      'Listen to the whole chord, not the separate notes. Major sounds bright and settled; minor sounds darker and more serious.',
      'If unsure, sing the middle note: in a minor chord it is a half step lower than in the major one.',
      'Goal: 10 right in a row.',
    ],
    away: ['Strum E then Em, A then Am, D then Dm on your guitar. Only one note changes each time: find it.', 'Play a song you know and say for each chord whether it is major or minor.'],
    drill: { mode: 'chords', params: { q: 'major,minor' } },
    goal: 10,
  },
  {
    id: 'low-strings',
    part: 1,
    title: 'Natural notes on the low strings',
    why: 'Ear training only helps your playing when you can find what you hear on the neck. The 6th and 5th strings hold the roots of most chords and riffs.',
    how: [
      'Learn the natural notes on the 6th string: E F G A B C D E at frets 0 1 3 5 7 8 10 12.',
      'Then the 5th string: A B C D E F G A at frets 0 2 3 5 7 8 10 12.',
      'Say the note name as you click. You will hear each note too.',
      'Goal: 15 right in a row.',
    ],
    away: ['Play the C major scale on the 6th string only, saying each note name out loud.', 'Ask a friend (or yourself) for a random note and find it on both strings within three seconds.'],
    drill: { mode: 'fretboard', params: { strings: '0,1' } },
    goal: 15,
  },
  // ── Part 2 ──
  {
    id: 'name-naturals',
    part: 2,
    title: 'Name the note against a C',
    why: 'Most musicians do not have "perfect pitch". They hear notes relative to something they know. Here you always hear C first, so each question is really "which interval above C?".',
    how: [
      'Use Name it with a single note and the reference C turned on.',
      'Listen to the C, then the note. Sing up the major scale from C (do re mi…) until you reach it.',
      'Pick the note on the keyboard and press Submit. Compare your answer and the right one if you missed.',
      'Goal: 8 right in a row.',
    ],
    away: ['Play C on the guitar (5th string, fret 3), then sing the C major scale up and down slowly.', 'Play C and then a random natural note; sing from C to find it before you look at your fingers.'],
    drill: { mode: 'name', params: { kind: 'note', ref: '1' } },
    goal: 8,
  },
  {
    id: 'medium-up',
    part: 2,
    title: 'More intervals: 2nds, 3rds, 4ths and 6ths',
    why: 'Melodies move mostly by small steps. The 2nd and the minor 3rd are everywhere; the 4th and 6th give melodies their shape.',
    how: ['Start with the ones you know (3rd, 5th, octave) and listen for what is different.', 'A 2nd sounds like the next step of a scale; a 4th sounds open and "unfinished"; a major 6th sounds wide and warm.', 'Goal: 15 right in a row.'],
    away: [
      'Reference songs: major 2nd = "Happy Birthday" (2nd to 3rd note); minor 3rd = "Greensleeves" or the "Smoke on the Water" riff; perfect 4th = "Here Comes the Bride" or "Amazing Grace"; major 6th = "My Bonnie Lies Over the Ocean".',
      'On one string, play fret 0 then 2, 3, 5 and 9, singing each interval.',
    ],
    drill: { mode: 'intervals', params: { level: 'medium', dir: 'up' } },
    goal: 15,
  },
  {
    id: 'medium-down',
    part: 2,
    title: 'Medium intervals going down',
    why: 'Falling steps and 3rds end most phrases. Hearing them is what lets you sing back a melody accurately.',
    how: ['Listen, then sing the second note and hold it: that is the "home" note; how far above it was the first?', 'Goal: 12 right in a row.'],
    away: ['Reference songs: falling major 2nd = "Mary Had a Little Lamb"; falling minor 3rd = "Hey Jude" (the first two notes).', 'Play a C major scale downwards and stop on random notes; name the last step you played.'],
    drill: { mode: 'intervals', params: { level: 'medium', dir: 'down' } },
    goal: 12,
  },
  {
    id: 'medium-together',
    part: 2,
    title: 'Intervals played together',
    why: 'In chords and double stops the notes sound at the same time. Hearing intervals "stacked" is the step from melody to harmony.',
    how: ['Listen to the colour of the sound: 3rds and 6ths are sweet, 4ths and 5ths hollow, 2nds rub against each other.', 'Try to sing the lower note, then the upper one.', 'Goal: 12 right in a row.'],
    away: ['Play double stops on the G and B strings at the same fret (a major 3rd) and one fret apart (a 4th). Listen to the difference.', 'Play power chords (a 5th) and then add the octave.'],
    drill: { mode: 'intervals', params: { level: 'medium', dir: 'together' } },
    goal: 12,
  },
  {
    id: 'triads',
    part: 2,
    title: 'The four triads',
    why: 'Every chord is built on one of four triads: major, minor, diminished or augmented. The last two are rarer, but they are the tense chords that make music move.',
    how: ['Major: bright. Minor: dark. Diminished: tense and small, wants to fall somewhere. Augmented: dreamy and stretched, wants to rise.', 'Replay and listen to the top note: diminished has a lowered top (♭5), augmented a raised one (♯5).', 'Goal: 12 right in a row.'],
    away: ['Play C, Cm, Cdim and Caug in the chord library and listen one after another.', 'Find a diminished chord in a song you know (it often sits between two other chords).'],
    drill: { mode: 'chords', params: { q: 'major,minor,dim,aug' } },
    goal: 12,
    links: [{ label: 'C chords in the chord library', to: '/chords' }],
  },
  // ── Part 3 ──
  {
    id: 'all-up',
    part: 3,
    title: 'All twelve intervals',
    why: 'Now add the remaining intervals: the minor 2nd, the tritone, the minor 6th and both 7ths. With these you can hear any distance between two notes.',
    how: ['Use the reference songs for the new ones, and the ones you know as landmarks: a minor 7th is one step short of the octave, a minor 6th one half step above the 5th.', 'Goal: 15 right in a row.'],
    away: [
      'Reference songs: minor 2nd = the "Jaws" theme; tritone = "The Simpsons" theme or "Maria" (West Side Story); minor 6th = "The Entertainer"; minor 7th = the original "Star Trek" theme; major 7th = "Take On Me" (chorus).',
      'On one string, play every fret from 0 to 12 against the open string and name each interval.',
    ],
    drill: { mode: 'intervals', params: { level: 'all', dir: 'up' } },
    goal: 15,
  },
  {
    id: 'sevenths',
    part: 3,
    title: 'Seventh chords',
    why: 'Seventh chords give blues, soul, funk and jazz their sound. Telling a dominant 7th from a major 7th tells you whether a chord wants to move on or rest.',
    how: ['Dominant 7th: bluesy and restless. Major 7th: soft and dreamy. Minor 7th: mellow.', 'Listen for the top note against the root: a major 7th is a half step below the octave and rubs gently against it.', 'Goal: 12 right in a row.'],
    away: ['Play A7, Amaj7 and Am7 (open shapes: x02020, x02120, x02010) and listen to the one note that changes.', 'Play a 12-bar blues: every chord is a dominant 7th.'],
    drill: { mode: 'chords', params: { q: 'major,minor,7,maj7,m7' } },
    goal: 12,
  },
  {
    id: 'name-chords',
    part: 3,
    title: 'Name the chord: root and major or minor',
    why: 'To play a song by ear you need two things for each chord: its root and its quality. This drill asks for both.',
    how: [
      'Listen to the reference C, then the chord. Sing the lowest note of the chord: that is the root.',
      'Find the root by singing up from C, then decide major or minor.',
      'Pick both and press Submit. You get feedback on each part separately.',
      'Goal: 8 right in a row.',
    ],
    away: ['Hum the bass note of each chord in a song you like, then find it on the 6th or 5th string.', 'Play a random open chord with your eyes closed and name it before looking.'],
    drill: { mode: 'name', params: { kind: 'chord', q: 'major,minor', ref: '1' } },
    goal: 8,
  },
  {
    id: 'all-strings',
    part: 3,
    title: 'Every note on every string',
    why: 'Once you can hear a note, you should find it anywhere on the neck. Sharps and flats included.',
    how: ['Use octave shapes: from the 6th or 5th string, the same note is two strings up and two frets up (three frets up when the shape crosses the B string).', 'Goal: 20 right in a row.'],
    away: ['Pick one note a day (say F♯) and find it on every string, saying the fret numbers.'],
    drill: { mode: 'fretboard', params: { strings: '0,1,2,3,4,5', all: '1' } },
    goal: 20,
  },
  {
    id: 'name-all',
    part: 3,
    title: 'Name any note',
    why: 'Now with all twelve notes. This is what you do when you work out a melody: hear a note and know where it is.',
    how: ['Keep the reference C on. Sharps and flats are the black keys of the keyboard.', 'If the note is between two you know, sing both neighbours and decide which is closer.', 'Goal: 10 right in a row.'],
    away: ['Play a chromatic scale from C, singing each half step. Then sing it without the guitar and check every few notes.'],
    drill: { mode: 'name', params: { kind: 'note', all: '1', ref: '1' } },
    goal: 10,
  },
  // ── Part 4 ──
  {
    id: 'all-down',
    part: 4,
    title: 'All intervals, falling',
    why: 'The last interval challenge: all twelve going down. When you can do these, you can follow any melody.',
    how: ['Goal: 12 right in a row. Then try them played together for extra practice.'],
    away: ['Sing a falling interval, then play it on the guitar to check. Make a game of it while you warm up.'],
    drill: { mode: 'intervals', params: { level: 'all', dir: 'down' } },
    goal: 12,
  },
  {
    id: 'name-any-chord',
    part: 4,
    title: 'Name any chord',
    why: 'Root and quality together for every chord type, including 7ths, sus4, diminished and augmented.',
    how: ['Find the root first, then the quality: is it major or minor, and is there a 7th on top?', 'Goal: 8 right in a row.'],
    away: ['Ask someone to play chords for you, or play chords from the library with your eyes closed and name them.'],
    drill: { mode: 'name', params: { kind: 'chord', q: 'major,minor,dim,aug,7,maj7,m7,sus4', all: '1', ref: '1' } },
    goal: 8,
  },
  {
    id: 'progressions',
    part: 4,
    title: 'Hearing chord progressions',
    why: 'Songs use the same few progressions again and again. Recognise I, IV, V and vi by ear and you can play along with most pop, rock and folk songs after one listen.',
    how: [
      'Open the progression builder, choose a key and play I – IV – V – I. Listen to how each chord feels: I is home, IV moves away, V wants to go home.',
      'Play I – V – vi – IV and listen for the minor vi chord.',
      'Ask someone to play one of the presets without telling you which, or pick one at random with your eyes closed, and name it.',
      'Sing the bass notes (the roots). Hearing the bass line is the easiest way to follow chord changes.',
    ],
    away: ['Take a song you know and write its chords as Roman numerals. Then play it in another key.', 'Listen to the radio and say "I" whenever the song lands on its home chord.'],
    drill: null,
    goal: null,
    links: [
      { label: 'Progression builder', to: '/progressions' },
      { label: 'Circle of fifths: cadences', to: '/circle#learn-movement' },
    ],
  },
  {
    id: 'transcribe',
    part: 4,
    title: 'Work out a melody by ear',
    why: 'Transcribing is where everything comes together: intervals, note names and the fretboard. It is also the fastest way to learn a style.',
    how: [
      'Choose a short, simple melody you can sing (a children’s song, a TV theme, a vocal hook).',
      'Sing the first note and find it on the guitar.',
      'Sing the next note: is it higher or lower, a step or a jump? Find it. Repeat.',
      'Write it down as tab as you go, a phrase at a time.',
      'Check by playing it along with the recording. Then try a guitar riff, then a short solo.',
    ],
    away: ['Do one short melody a week. Keep the tabs: in a few months you will hear how much faster you got.'],
    drill: null,
    goal: null,
    links: [{ label: 'Riffs & Solos', to: '/solos' }],
  },
  {
    id: 'routine',
    part: 4,
    title: 'Your daily ear routine',
    why: 'An ear keeps improving as long as you use it. A short routine keeps everything you have learned sharp.',
    how: [
      '2 minutes: intervals (all twelve, mixed directions).',
      '2 minutes: chord qualities (everything).',
      '3 minutes: Name it, notes or chords.',
      '3 minutes: fretboard notes, one 60-second round.',
      '5 minutes: work out part of a melody or a riff by ear.',
    ],
    away: ['Sing along with everything you play, and play along with music you hear.'],
    drill: null,
    goal: null,
  },
]

/** Progress key of a stage in the ear-training store (synced with the other bests). */
export const stageKey = (id: string) => `path:${id}`

/** Link to a stage's drill with its settings. */
export function stageHref(stage: EarStage): string {
  if (!stage.drill) return `/ear?mode=path#stage-${stage.id}`
  return `/ear?${new URLSearchParams({ mode: stage.drill.mode, ...stage.drill.params, stage: stage.id }).toString()}`
}

export const stageById = (id: string | null) => EAR_PATH.find((s) => s.id === id)

/** The first stage not done yet, or undefined when the path is complete. */
export const nextStage = (done: (id: string) => boolean) => EAR_PATH.find((s) => !done(s.id))
