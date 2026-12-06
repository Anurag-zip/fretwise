// Stage 11 · Composition, Recording & Performance. Lesson content for GP-131 … GP-136.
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

/** Guitar 2: high triads that stay out of the way of open-chord guitar 1. */
const GUITAR_2 = `
e|-----7-------7---|-----7-------7---|-----8-------8---|-----5-------5---|
B|---8---8---8---8-|---8---8---8---8-|---8---8---8---8-|---7---7---7---7-|
G|-7-------7-------|-9-------9-------|-9-------9-------|-7-------7-------|
D|-----------------|-----------------|-----------------|-----------------|
A|-----------------|-----------------|-----------------|-----------------|
E|-----------------|-----------------|-----------------|-----------------|`

const BASS_LINE = `
e|---------|---------|---------|---------|
B|---------|---------|---------|---------|
G|---------|---------|---------|---------|
D|---------|---------|---------|---------|
A|---------|-------0-|-3-3-3-4-|-5-5-5---|
E|-3-3-3-2-|-0-0-2---|---------|-------2-|`

const MOTIF = `
e|-------------|-------------|-------------|-------------|
B|-------------|-------------|-----5-5-----|-----5-------|
G|-----2-2-----|-----4-4-2---|-2-4-----4-2-|-2-4---4-----|
D|-2-4-----4-2-|-2-4-------4-|-------------|---------4-2-|
A|-------------|-------------|-------------|-------------|
E|-------------|-------------|-------------|-------------|`

const content: Record<string, StepContent> = {
  'GP-131': {
    intro:
      'Home recording lets you hear yourself as others do, build songs layer by layer and share your music. You need a computer, a DAW (recording software), an audio interface, headphones, and either a direct (DI) connection for electric guitar or a microphone for acoustic.',
    steps: [
      'Connect the guitar to the interface’s instrument (Hi-Z) input; set the gain so the loudest playing peaks around −12 dB.',
      'Electric DI: record the clean signal and add an amp simulator plugin, so you can change the tone later.',
      'Acoustic: point a microphone at the 12th–14th fret, 15–30 cm away; record in a quiet room.',
      'Set the DAW’s tempo and record to the click. Use a count-in.',
      'Record several takes and comp (combine) the best parts into one.',
      'Produce a clean, in-time recorded track.',
    ],
    mistakes: [
      { mistake: 'Recording too loud and clipping.', fix: 'Leave headroom: peaks around −12 to −6 dB.' },
      { mistake: 'Latency making you play late.', fix: 'Lower the buffer size while recording, or use the interface’s direct monitoring.' },
      { mistake: 'Ignoring timing.', fix: 'Record to a click; the grid shows any drift.' },
    ],
    tips: [
      'Free DAWs are enough to start.',
      'Recording a DI track alongside the amp track lets you re-amp later.',
      'Name and save takes clearly; you will thank yourself later.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x---x---x---x---', caption: 'A one-bar count-in before recording: four clicks, then play.' },
      { type: 'anatomy', caption: 'The output jack connects to the interface’s instrument (Hi-Z) input.' },
    ],
    exercises: [
      { kind: 'rhythm', label: 'Play to the click before recording', level: 2, bpm: [70, 110] },
      { kind: 'strum', label: 'Record a strumming track', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-132': {
    intro:
      'Mixing balances your recorded tracks so everything can be heard. For guitar, the main tools are EQ (shaping the tone), compression (evening out volume), reverb (space), panning (left–right placement) and double-tracking (two separate takes panned apart for a wide sound).',
    steps: [
      'Balance volumes first, with no effects. Vocal and drums are usually the loudest.',
      'EQ: high-pass the guitar (cut below 80–100 Hz) so it does not fight the bass. Cut harsh frequencies rather than boosting.',
      'Compression: light compression on clean and acoustic guitar to even out dynamics.',
      'Double-track rhythm guitar: record the part twice and pan the takes left and right.',
      'Reverb: send tracks to a shared reverb, and keep it subtle.',
      'Mix a song with guitar, vocal and drums so every part is clear.',
    ],
    mistakes: [
      { mistake: 'Guitars full of low end.', fix: 'High-pass filter them; the bass guitar owns the low end.' },
      { mistake: 'Copy-pasting one take for double-tracking.', fix: 'Record two separate takes; tiny differences create width.' },
      { mistake: 'Mixing too loud for too long.', fix: 'Mix at a moderate volume and take breaks.' },
    ],
    tips: [
      'Compare your mix with a commercial song in the same style.',
      'Check the mix on headphones, speakers and a phone.',
      'A different voicing or capo position on the double track adds richness.',
    ],
    diagrams: [
      box('G', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3], 'Take 1 (panned left): open G.'),
      box('G', [3, 5, 5, 4, 3, 3], [1, 3, 4, 2, 1, 1], 'Take 2 (panned right): barre G at fret 3, a different voicing for width.', { barre: 3, baseFret: 3 }),
    ],
    exercises: [{ kind: 'strum', label: 'Tight strumming for double-tracking', level: 3, bpm: [80, 120] }],
  },

  'GP-133': {
    intro:
      'Arranging decides who plays what. With two guitars, the parts should complement, not copy: one plays open chords low, the other high triads or arpeggios; one plays straight rhythm, the other syncopated fills. A bass line anchors the roots and connects the chords.',
    steps: [
      'Guitar 1: open-position strummed chords: G → Em → C → D.',
      'Guitar 2: the high triads in the tab, arpeggiated in eighths, around the 7th fret.',
      'Bass: the line in the second tab, roots on the beat and walking notes into the next chord.',
      'Vary the rhythm: if one guitar strums eighths, the other plays sustained notes or syncopated stabs.',
      'Use different tones too: clean vs crunch, neck vs bridge pickup.',
      'Arrange one song for two guitars and bass, and record or play it with friends.',
    ],
    mistakes: [
      { mistake: 'Both guitars in the same register.', fix: 'Separate them: one low, one high.' },
      { mistake: 'Too many parts at once.', fix: 'Arrangement is also about leaving things out.' },
      { mistake: 'A bass line that just doubles the guitar.', fix: 'Play roots and walking notes; let the guitar have the chords.' },
    ],
    tips: [
      'Listen to bands with two guitarists and write down who plays what.',
      'A capo on guitar 2 gives instant contrasting voicings.',
      'Write the arrangement as a simple chart: sections, parts, dynamics.',
    ],
    diagrams: [
      { type: 'tab', tab: GUITAR_2, caption: 'Guitar 2 (original): high triads over G → Em → C → D while guitar 1 strums open chords.' },
      { type: 'tab', tab: BASS_LINE, perBeat: 1, caption: 'Bass line (original): roots on the beat and walking notes into each chord.' },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Guitar 1 part: G → Em → C → D', chords: ['G', 'Em', 'C', 'D'], beatsPerChord: 4, bpm: [70, 110] }],
  },

  'GP-134': {
    intro:
      'Composing an instrumental starts with a motif: a short, memorable idea of a few notes. Developing it (repeating, transposing, inverting, changing its rhythm) turns it into a whole piece. A personal cover does the same with someone else’s song: keep the melody, change the harmony, rhythm or style.',
    steps: [
      'Write a motif of 3–6 notes. The tab’s first bar is an example (E F♯ A A F♯ E).',
      'Repeat it with a small change (bar 2: one note higher).',
      'Move it to another chord or scale degree (bar 3).',
      'End with a variation that resolves home (bar 4).',
      'Build a form: A (motif), B (contrast), A (return).',
      'Write one original instrumental and one personal cover with new harmony or a new feel.',
    ],
    mistakes: [
      { mistake: 'Too many ideas in one piece.', fix: 'Develop one motif deeply instead of stringing together many.' },
      { mistake: 'Changing a cover until the song disappears.', fix: 'Keep the melody recognisable.' },
      { mistake: 'Never finishing pieces.', fix: 'Set a deadline and record a finished version, even if imperfect.' },
    ],
    tips: [
      'Record voice memos of every idea.',
      'Reharmonization tools from Stage 9 make personal covers easy.',
      'Constraints help: one key, one tempo, one motif.',
    ],
    diagrams: [{ type: 'tab', tab: MOTIF, beatsPerBar: 3, caption: 'Motif and development in E minor (original): statement, variation, transposition, resolution.' }],
    exercises: [{ kind: 'scale', label: 'E minor: improvise on a 3-note motif', scale: 'aeolian', root: 'E', level: 2, bpm: [60, 100] }],
  },

  'GP-135': {
    intro:
      'Performing is a skill of its own. Nerves, unfamiliar sound and the pressure to keep going all affect your playing. Starting small (friends and family), then moving to open mics, builds confidence. Count-ins, clear endings and recovering from mistakes without stopping are the core live skills.',
    steps: [
      'Choose three songs you can play perfectly at home, every time.',
      'Practise count-ins (“one, two, three, four”) and clear endings (a final strum, a ritardando).',
      'Practise recovery: during a run-through, if you make a mistake, keep the rhythm going and rejoin at the next chord.',
      'Play for friends or family, then at an open mic.',
      'Prepare: tuning, a set list, spare strings and picks.',
      'Give three public performances.',
    ],
    mistakes: [
      { mistake: 'Stopping after a mistake.', fix: 'Keep going: the audience rarely notices if you do not stop.' },
      { mistake: 'Choosing songs at the edge of your ability.', fix: 'Pick songs you can play when nervous.' },
      { mistake: 'Skipping soundcheck and tuning.', fix: 'Tune before each song if needed, and check your sound.' },
    ],
    tips: [
      'Practise standing up if you will perform standing.',
      'Record your rehearsal as if it were a performance.',
      'Breathe slowly before starting; nerves are normal.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x---x---x---x---', caption: 'Count-in: one bar of clicks so everyone starts together.' },
      { type: 'hand', view: 'posture-standing', caption: 'Set the strap so the guitar is at the same height as when you practise.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Set rehearsal: Em → C → G → D', chords: ['Em', 'C', 'G', 'D'], beatsPerChord: 4, bpm: [80, 120] },
      { kind: 'strum', label: 'Strumming patterns for performance', level: 2, bpm: [80, 120] },
    ],
  },

  'GP-136': {
    intro:
      'Sharing what you know deepens it. Graded exams give structured goals and feedback; teaching a beginner forces you to explain basics clearly; posting videos builds an audience and a record of your progress.',
    steps: [
      'Look at graded guitar exam syllabuses and choose a level that matches your skills.',
      'Prepare the pieces, scales and aural tests, and take the exam.',
      'Teach a beginner: start with posture, the first chords (Stage 1–2) and one simple song.',
      'Post a weekly video: a song, a lesson or a progress update.',
      'Keep each video short and focused, with good sound.',
      'Pass one exam or post 10 videos.',
    ],
    mistakes: [
      { mistake: 'Teaching too much at once.', fix: 'One skill per lesson, with a clear practice task.' },
      { mistake: 'Waiting for perfect videos.', fix: 'Consistency beats perfection; you improve as you post.' },
      { mistake: 'Ignoring sound quality in videos.', fix: 'Use your recording setup (GP-131) for the audio.' },
    ],
    tips: [
      'Use original arrangements or public-domain music in videos to avoid copyright problems.',
      'Explaining a skill shows you where your own understanding is weak.',
      'Track your progress in My notes for each step.',
    ],
    diagrams: [
      { type: 'hand', view: 'posture-sitting', caption: 'When teaching, start with posture: it prevents bad habits.' },
      box('Em', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0], 'A beginner’s first chord: Em.'),
    ],
    exercises: [{ kind: 'chord-changes', label: 'Beginner chords to teach: Em ↔ G', chords: ['Em', 'G'], beatsPerChord: 4, bpm: [60, 80] }],
  },
}

export default content
