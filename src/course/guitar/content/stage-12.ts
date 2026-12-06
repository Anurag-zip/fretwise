// Stage 12 · Mastery & Lifelong Study. Lesson content for GP-137 … GP-142.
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

const MINIMAL = `
e|-------0---------|-------2---------|-------2---------|-------2---------|
B|-----3-----3-----|-----3-----3-----|-----3-----3-----|-----5-----5-----|
G|---2-----2-----2-|---2-----2-----2-|---4-----4-----4-|---4-----4-----4-|
D|-----------------|-----------------|-----------------|-----------------|
A|-----------------|-----------------|-----------------|-----------------|
E|-0-----------0---|-0-----------0---|-0-----------0---|-0-----------0---|`

const PLANING = `
e|-------------|-----------|
B|-8--9--10-9--|-6-7-8--8--|
G|-9--10-11-10-|-7-8-9--9--|
D|-10-11-12-11-|-8-9-10-10-|
A|-------------|-----------|
E|-------------|-----------|`

const NASHVILLE = `
e|-------3-----|-------0-----|-------2-----|-------3-----|
B|-0---0-----0-|-1---1-----1-|-3---3-----3-|-0---0---0---|
G|---0-----0---|---0-----0---|---2-----2---|---0-------0-|
D|-0-----------|-2-----------|-0-----------|-0-----------|
A|-------------|-------------|-------------|-------------|
E|-------------|-------------|-------------|-------------|`

const content: Record<string, StepContent> = {
  'GP-137': {
    intro:
      'Advanced ear training means hearing whole harmonies, not just single intervals: chord qualities and inversions, bass lines, key changes and melodies, so that you can transcribe a complete song. Sight-singing (singing written melodies at first sight) connects your inner ear with notation.',
    steps: [
      'Harmonic dictation: listen to a progression and write down the bass line first, then identify each chord’s quality.',
      'Inversions: play a triad in root position, 1st and 2nd inversion; hear how the bass note changes the colour.',
      'Modulations: in songs, notice where the key changes and identify the new key by its tonic.',
      'Sight-sing simple melodies daily with sargam or solfège.',
      'Transcribe the chords and melody of a full song, then check with your guitar.',
      'Transcribe a complete song (chords and melody) by ear.',
    ],
    mistakes: [
      { mistake: 'Guessing chords from the melody.', fix: 'Find the bass note first: it usually tells you the chord root or inversion.' },
      { mistake: 'Relying on the guitar to find notes.', fix: 'Sing first, then check on the guitar.' },
      { mistake: 'Choosing songs that are too complex.', fix: 'Start with songs that have few chords and clear production.' },
    ],
    tips: [
      'Slow-down tools keep the pitch while reducing the tempo.',
      'Ear training apps help with daily interval and chord drills.',
      'The fretboard note quiz keeps the note–fret link sharp.',
    ],
    diagrams: [
      {
        type: 'fretboard',
        notes: ['5:3:R', '5:7:3', '4:2:3', '4:5:5', '3:4:7', '3:5:R', '2:5:3', '4:3:4', '3:2:6', '4:4:♯4'],
        frets: [1, 8],
        caption: 'Intervals around a C root (R): know the shapes, then hear them without looking.',
      },
      box('C/E', [0, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'C in 1st inversion (E in the bass): hear how the bass changes the colour.'),
    ],
    exercises: [
      { kind: 'notes', label: 'Fretboard notes on all strings, sharps and flats too', strings: [0, 1, 2, 3, 4, 5], naturalOnly: false, bpm: [60, 60] },
      { kind: 'chord-changes', label: 'Dictation practice: play C → Am → F → G, then identify each by ear', chords: ['C', 'Am', 'F', 'G'], beatsPerChord: 4, bpm: [60, 90] },
    ],
  },

  'GP-138': {
    intro:
      '20th-century and experimental music broke the rules of tonal harmony. Impressionist planing moves chord shapes in parallel; polytonality uses two keys at once; minimalism repeats short patterns that change slowly; drone and noise music explore texture; extended techniques (prepared guitar, bowing, tapping behind the nut) create new sounds.',
    steps: [
      'Planing: slide one triad shape up and down in parallel (tab).',
      'Minimalism: repeat the pattern in the tab, changing one note every few bars. Let it hypnotise.',
      'Polytonality: play a D major triad over a C bass drone; hear the clash and the colour.',
      'Drones: use an open string and play melodies against it with an EBow, slide or volume swells.',
      'Extended techniques: play behind the nut, use a slide on the strings above the pickups, or weave paper through the strings (prepared guitar).',
      'Compose one experimental piece and record it.',
    ],
    mistakes: [
      { mistake: 'Random noise without a plan.', fix: 'Set a rule (one pattern, one technique) and follow it.' },
      { mistake: 'Damaging the guitar with preparations.', fix: 'Use soft materials only and never force anything between strings and frets.' },
      { mistake: 'Abandoning pieces when they sound strange.', fix: 'Strange is the point; listen for the shape of the piece.' },
    ],
    tips: [
      'Listen to impressionist piano music and minimalist ensembles for ideas.',
      'Loopers and delay pedals are natural minimalism tools.',
      'Record long improvisations and edit them into pieces.',
    ],
    diagrams: [
      { type: 'tab', tab: PLANING, perBeat: 1, caption: 'Planing (original): one major-triad shape moved in parallel.' },
      { type: 'tab', tab: MINIMAL, perBeat: 2, caption: 'Minimalist pattern (original): the bass stays; one note changes every bar.' },
      { type: 'scale', scale: 'whole-tone', root: 'E', box: 0, caption: 'Whole-tone scale: the impressionist sound.' },
    ],
    exercises: [{ kind: 'scale', label: 'E whole-tone', scale: 'whole-tone', root: 'E', level: 2, bpm: [50, 90] }],
  },

  'GP-139': {
    intro:
      'Guitars are fretted in 12-tone equal temperament (12-TET): every half step is exactly the same size. That makes all keys equally usable but means some intervals are slightly “off” compared with the pure (just) intervals of the harmonic series. Major thirds are the worst: an equal-tempered major third is about 14 cents wider than a pure one, which is why some chords sound out of tune even on a well-tuned guitar.',
    steps: [
      'Play an open E chord, tuned perfectly with a tuner. Listen to the G♯ on the G string: it often sounds slightly sharp.',
      'Lower the G string a few cents until the E chord sounds sweet. Now play a C chord: the E on the D string now sounds wrong.',
      'This is the temperament compromise: tuning one chord sweetly makes others worse.',
      'Learn about sweetened tunings and compensated nuts, which shift the compromise.',
      'Quarter tones: bend a note a quarter step and compare it with the fretted half step.',
      'Explain, and hear, why guitars sound “out” on some chords.',
    ],
    mistakes: [
      { mistake: 'Blaming the guitar for temperament effects.', fix: 'Check the intonation first; if it is right, the difference is the temperament.' },
      { mistake: 'Retuning for one chord before a gig.', fix: 'Tune to the tuner; adjust only for a song that needs it.' },
      { mistake: 'Confusing intonation problems with temperament.', fix: 'If the 12th fret note differs from the harmonic, it is intonation (GP-141).' },
    ],
    tips: [
      'Harmonics follow pure intervals, so they reveal the difference from frets.',
      'Players with a sensitive ear often tune the G string very slightly flat.',
      'Microtonal guitars use different fret layouts for other tuning systems.',
    ],
    diagrams: [
      box('E', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], 'E major: the G♯ (3rd) on the G string is where the equal-tempered major third sounds sharp.'),
      {
        type: 'fretboard',
        notes: ['6:0:E', '6:4:G♯', '4:2:E', '3:1:G♯'],
        frets: [0, 5],
        caption: 'Major 3rds (E → G♯): each is about 14 cents wider than the pure third.',
      },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Compare chord tuning: E → C → G → D', chords: ['E', 'C', 'G', 'D'], beatsPerChord: 4, bpm: [50, 70] }],
  },

  'GP-140': {
    intro:
      'Unusual tunings and instruments change how you think about the fretboard. Nashville (high-strung) tuning replaces the four lower strings with thin strings an octave up, for a shimmering, 12-string-like sound. New Standard Tuning (C G D A E G) is all fifths with a raised top string. All-fourths tuning makes shapes identical across strings. 7- and 8-string guitars extend the range down; 12-strings double each string.',
    steps: [
      'Nashville tuning: use a high-strung string set (or the thin octave strings from a 12-string set).',
      'Play normal chord shapes: the sound is bright and chiming. Try the pattern in the tab.',
      'All-fourths: tune the B and E strings up a half step (E A D G C F); scale shapes no longer shift at the B string.',
      '7-string: an extra low B string; learn the scale patterns down to it.',
      '12-string: strum chords to hear the octave and unison pairs.',
      'Learn one piece in an unusual tuning or on an unusual instrument.',
    ],
    mistakes: [
      { mistake: 'Using normal strings for Nashville tuning.', fix: 'The octave-up strings need special light gauges; normal strings may snap.' },
      { mistake: 'Forgetting that chord shapes change in all-fourths.', fix: 'Open chord shapes do not work; learn new voicings.' },
      { mistake: 'Neglecting setup for heavier or extra strings.', fix: 'Extended-range guitars and new gauges need a setup (GP-141).' },
    ],
    tips: [
      'Nashville tuning sounds great layered under a normal acoustic track.',
      'The Tuner page includes these tunings.',
      'Unusual tunings encourage new musical ideas.',
    ],
    diagrams: [
      { type: 'tab', tab: NASHVILLE, perBeat: 2, beatsPerBar: 3, tuning: 'nashville', caption: 'Nashville tuning pattern (original): normal G → C → D → G shapes, high and chiming.' },
      {
        type: 'fretboard',
        notes: ['6:0:E', '5:0:A', '4:0:D', '3:0:G', '2:1:C', '1:1:F'],
        frets: [0, 4],
        caption: 'All-fourths tuning from standard: raise the B and E strings a half step.',
      },
    ],
    exercises: [{ kind: 'chord-changes', label: 'Same shapes, new tuning: G → C → D → G', chords: ['G', 'C', 'D', 'G'], beatsPerChord: 4, bpm: [70, 110] }],
  },

  'GP-141': {
    intro:
      'A good setup makes any guitar easier to play and keeps it in tune. The four main adjustments are the truss rod (neck relief), action (string height), intonation (saddle position so fretted notes are in tune) and pickup height. Learning them lets you fix fret buzz, high action and tuning problems yourself.',
    steps: [
      'Neck relief: hold the string at the 1st and last fret; check the gap at the 8th fret. Adjust the truss rod a quarter turn at a time.',
      'Action: measure the string height at the 12th fret and adjust the bridge saddles (or the bridge).',
      'Intonation: compare the 12th-fret harmonic with the fretted 12th-fret note. If the fretted note is sharp, move the saddle back; if flat, forward.',
      'Pickup height: set the pickups so strings do not pull against the magnets.',
      'Fret buzz: identify where it happens (low frets: too little relief; high frets: too much, or low action).',
      'Do a full setup on your own guitar, in that order.',
    ],
    mistakes: [
      { mistake: 'Turning the truss rod too far.', fix: 'Small turns (a quarter at most), and wait a day to check.' },
      { mistake: 'Setting intonation with old strings.', fix: 'Fit fresh strings first.' },
      { mistake: 'Adjusting everything at once.', fix: 'Follow the order: relief → action → intonation → pickups.' },
    ],
    tips: [
      'Write down the measurements before and after.',
      'Change string gauges or tunings, and you need a new setup.',
      'If anything feels wrong (stuck truss rod, cracks), see a technician.',
    ],
    diagrams: [
      { type: 'anatomy', caption: 'Truss rod access (headstock or neck heel), saddles at the bridge, and pickups: the parts you adjust in a setup.' },
      {
        type: 'fretboard',
        notes: ['6:12:12', '1:12:12'],
        frets: [10, 14],
        caption: 'Intonation check: the 12th-fret harmonic and fretted note must match on every string.',
      },
    ],
    exercises: [{ kind: 'notes', label: 'Check your tuning ear: notes at the 12th fret area', strings: [0, 5], naturalOnly: true, bpm: [60, 60] }],
  },

  'GP-142': {
    intro:
      'Knowing where guitar styles come from makes you a better player. Each era built on the last: Delta and Chicago blues led to rock and roll, then rock; jazz guitar grew from swing to bebop and fusion; classical guitar developed from Renaissance lutes; Indian classical, African and Latin traditions developed alongside. Listening widely and in order shows how the language evolved.',
    steps: [
      'Make a blues playlist: acoustic Delta blues, electric Chicago blues, blues-rock.',
      'Rock: 1950s rock and roll, 60s rock, 70s hard rock, 80s metal, 90s alternative, modern rock.',
      'Jazz guitar: swing, bebop, cool, soul jazz, fusion, modern.',
      'Classical guitar: Renaissance and Baroque, Romantic, 20th-century and contemporary composers.',
      'World traditions: Indian classical, flamenco, highlife, bossa nova, Celtic.',
      'Build one playlist per era, with a note on what changed in each.',
    ],
    mistakes: [
      { mistake: 'Listening only to the famous hits.', fix: 'Include the influences of your favourite players.' },
      { mistake: 'Passive listening.', fix: 'Write one sentence about the guitar’s role in each track.' },
      { mistake: 'Ignoring styles you do not like.', fix: 'Learn one thing from every style, even if you never play it.' },
    ],
    tips: [
      'Read interviews with players about their influences.',
      'Many early recordings are in the public domain and freely available.',
      'Revisit the stages in this path and match each with its history.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x-xx-xx-xx-x', caption: 'The shuffle, the rhythm that links blues, early rock and roll and swing.' },
      box('E7', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'E7: the sound of the blues, the root of much of guitar history.'),
    ],
    exercises: [{ kind: 'chord-changes', label: 'A 12-bar blues tour: E7 → A7 → E7 → B7', chords: ['E7', 'A7', 'E7', 'B7'], beatsPerChord: 4, bpm: [70, 110] }],
  },
}

export default content
