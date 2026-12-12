import type { DeepeningMap } from '../explanations'

// Section AE · Ear training & aural skills: deep lessons (merged on top of explanations/AE.ts).

const ear = (mode: string, label: string) => ({ label, to: `/ear?mode=${mode}` })

export default {
  'AE.1.1': {
    more: [
      'Many people who think they “cannot sing in tune” can learn to match pitch with practice, because the skill depends on listening and small adjustments rather than talent. Start with notes in your comfortable range and hum before singing with words.',
      'On guitar, play a single note, hum it, then sing it on “la”, checking with the tuner if needed. Move gradually through your range. This simple exercise strengthens the connection between ear, voice and instrument.',
    ],
    summary: 'Pitch matching means singing or playing back a note you hear. It is the first ear skill: hear, sing, find it on the guitar.',
    keyPoints: ['Hear → sing → play.'],
    morePractice: ['Play a random note, sing it, then check with the tuner. Then sing a note and find it on the guitar.'],
    related: ['AE.1.2', 'AE.1.18'],
    links: [{ label: 'Check your sung pitch with the tuner', to: '/tuner' }],
  },
  'AE.1.2': {
    more: [
      'Reference songs are helpful at first, but the goal is to hear intervals directly by their character: the open, hollow 5th, the sweet major 3rd, the tense tritone. Practise both ascending and descending, and harmonic intervals (played together).',
      'On guitar, use the app’s interval drill, and also play intervals on the fretboard while singing them. Learning the shapes and the sounds together makes recognition faster.',
    ], summary: 'Interval recognition: identify the distance between two notes by ear, using reference songs first and then the interval’s own colour.', keyPoints: ['Reference songs.', 'Up, down, together.'], related: ['E.2.1'], links: [ear('intervals', 'Interval trainer')] },
  'AE.1.3': {
    more: [
      'Seventh chords add more qualities: major 7 (dreamy), dominant 7 (bluesy, unresolved), minor 7 (smooth), half-diminished (dark, unresolved) and diminished 7 (tense, dramatic). Each has a recognisable colour once you have heard it enough.',
      'On guitar, play each chord type on the same root and describe its mood in your own words. Then use the chord drill to test yourself.',
    ], summary: 'Chord-quality recognition: tell major (bright), minor (dark), diminished (tense), augmented (unresolved) and seventh chords apart by ear.', keyPoints: ['Major/minor first, then dim/aug, then 7ths.'], related: ['I.1.3', 'J.1.1'], links: [ear('chords', 'Chord-quality trainer')] },
  'AE.1.4': {
    more: [
      'Modes are easiest to recognise against a drone, because the character note stands out clearly. Listening for whether the 3rd is major or minor narrows the choices, then the 2nd, 4th, 6th and 7th identify the mode.',
      'On guitar, record a drone in the looper and play each mode over it, focusing on the character note.',
    ], summary: 'Scale and mode recognition: hear the characteristic note of each mode against a drone (Dorian’s 6, Lydian’s ♯4).', keyPoints: ['Listen for the colour note.'], related: ['G.1.10'], links: [{ label: 'Compare modes on the fretboard', to: '/scales' }] },
  'AE.1.5': {
    more: [
      'Functional ear training teaches you to hear each chord in relation to the tonic, so you can recognise progressions in any key. Start with I–IV–V and add vi, ii and iii.',
      'On guitar, play progressions and name them by number, then test yourself with recordings.',
    ], summary: 'Functional ear training recognises chords by their role in the key (I, IV, V, vi) rather than their absolute names.', keyPoints: ['Hear functions.'], related: ['L.1.1', 'AE.1.6'], links: [ear('path', 'Guided ear path')] },
  'AE.1.6': {
    more: [
      'Each scale degree has a characteristic feeling: 7 leans up to 1, 4 leans down to 3, 6 sounds bittersweet. Learning these feelings lets you identify notes in a melody quickly.',
      'On guitar, play a tonic chord, then a single note, and name its degree by feeling.',
    ], summary: 'Hearing scale degrees against the tonic: each degree has a feel (7 pulls up, 5 is stable, 4 leans down). Hold a drone and sing degrees over it.', keyPoints: ['Degrees have feelings.'], related: ['F.6.8', 'B.1.10'], links: [ear('path', 'Scale-degree training')] },
  'AE.1.7': {
    more: [
      'Melodic dictation combines interval recognition, scale-degree hearing and rhythm. Start with short melodies and gradually increase length.',
      'On guitar, play short melodies from songs and write them down, checking with the original.',
    ], summary: 'Melodic dictation: hear a melody and write it down (rhythm first, then pitches, using scale degrees).', keyPoints: ['Rhythm, then pitch.'], related: ['AE.1.11'] },
  'AE.1.8': {
    more: [
      'Harmonic dictation focuses on the bass line and chord qualities. Common progressions become easier to recognise with practice.',
      'On guitar, transcribe progressions from songs, starting with the bass notes.',
    ], summary: 'Harmonic dictation: identify the bass line and chord qualities of a progression, then label with numerals.', keyPoints: ['Bass first.'], related: ['AE.1.10', 'AE.1.5'] },
  'AE.1.9': {
    more: [
      'Start by finding the beat and counting it out loud, then decide how each beat is divided: one note, two eighths, a triplet or four sixteenths. Most errors come from losing the beat, so keep tapping your foot while you listen and write.',
      'On guitar, play a rhythm on one muted string and have a friend or a recording do the same; write what you hear and compare. Practise with simple pop rhythms first, then add syncopation and ties.',
    ], summary: 'Rhythmic dictation: hear a rhythm and notate it, counting subdivisions.', keyPoints: ['Count the subdivisions.'], related: ['C.4.2', 'AE.1.19'] },
  'AE.1.10': {
    more: [
      'The bass often plays the root on the first beat of each chord, so writing down the bass notes gives you the chord roots. Then you only need to decide each chord’s quality. Bass lines also reveal inversions and passing chords.',
      'On guitar, play along with the bass line of a song on your low strings. Once you have the roots, add the chords above them and check by ear.',
    ], summary: 'Hearing bass lines: the bass tells you the chord roots and inversions; focus low and hum the bass.', keyPoints: ['Hum the bass.'], related: ['AE.1.8'] },
  'AE.1.11': {
    more: [
      'A practical order is: find the key, map the form, work out the bass line, add chord qualities, then learn the melody and riffs. Slow-down software helps with fast passages without changing pitch.',
      'On guitar, start with simple songs and gradually move to more complex ones. Write your transcriptions as chord charts or tab so you can review them later.',
    ], summary: 'Transcribing songs: find the key, the bass, the chords, then the melody; slow the audio down if needed.', keyPoints: ['Key → bass → chords → melody.'], related: ['AD.1.10'] },
  'AE.1.12': {
    more: [
      'Learning solos by ear trains your ear, fingers and musical vocabulary together. You also learn the phrasing, bends and vibrato that notation cannot capture.',
      'On guitar, loop a short phrase, sing it, find the first note, then work out the rest. Practise it slowly until it matches the recording, then speed up.',
    ], summary: 'Learning solos by ear: loop short sections, sing them, find them on the guitar, then copy the phrasing (bends, vibrato, timing).', keyPoints: ['Loop, sing, find, copy.'], related: ['AE.1.11', 'AG.1.17'], links: [{ label: 'Example solos', to: '/solos?tab=library' }] },
  'AE.1.13': {
    more: [
      'First-inversion chords sound lighter and less final; second-inversion chords sound unstable and often lead to a dominant. Listening for the lowest note is the key.',
      'On guitar, play C, C/E and C/G and listen to the bass. Then try identifying inversions in recordings of songs that use walking bass lines.',
    ], summary: 'Recognising inversions and voicings: listen to which note is in the bass and how close or spread the chord is.', keyPoints: ['Bass note decides inversion.'], related: ['I.1.10'] },
  'AE.1.14': {
    more: [
      'A modulation often brings a new dominant chord, a new accidental in the melody, or a sudden shift in mood. Pop key changes up a semitone or tone are easy to spot; subtler modulations need careful listening for a new resting point.',
      'On guitar, play along with a song and notice where your chords stop fitting: that is often a modulation. Find the new tonic by ear.',
    ], summary: 'Hearing modulations: notice when the "home" note changes; sing the old tonic and hear if it still feels like home.', keyPoints: ['Has home moved?'], related: ['R.1.1'] },
  'AE.1.15': {
    more: [
      'Absolute pitch is rare, especially in adults, but many musicians develop good pitch memory for reference notes such as their open strings or a favourite song’s first note.',
      'On guitar, try singing the open A string before checking it with the tuner each day. Over time, your pitch memory will improve, even if you do not develop full absolute pitch.',
    ], summary: 'Absolute (perfect) pitch is naming notes without a reference; it is rare and mostly develops in early childhood, but adults can improve pitch memory with practice.', keyPoints: ['Rare.', 'Relative pitch is more useful.'], related: ['A.4.5'] },
  'AE.1.16': {
    more: [
      'Edwin Gordon argued that audiation is to music what thought is to language. Musicians who audiate well can imagine melodies, harmonies and rhythms clearly, which helps them compose, improvise and read music.',
      'On guitar, practise imagining a melody before playing it, then check whether your fingers match your inner ear. Singing and playing simple melodies by ear develops audiation.',
    ], summary: 'Audiation (Edwin Gordon) is hearing and understanding music in your head without sound, the basis of musical thinking.', keyPoints: ['Inner hearing.'], related: ['AE.1.18'] },
  'AE.1.17': {
    more: [
      'Apps offer graded drills, immediate feedback and progress tracking, which keep practice focused. They work best alongside real music: transcribing and playing by ear.',
      'On guitar, use this app’s ear-training path for intervals, chords and fretboard notes, then apply the skills to songs.',
    ], summary: 'Ear-training tools: interval, chord and scale-degree drills; this app has a guided path plus interval, chord and fretboard drills.', keyPoints: ['Daily short drills.'], related: ['AE.1.2'], links: [ear('path', 'Guided ear path'), ear('fretboard', 'Fretboard note game')] },
  'AE.1.18': {
    more: [
      'Sight-singing teaches you to hear notation before playing it, which improves reading, memory and improvisation. Movable do and sargam both focus on scale degrees relative to the tonic.',
      'On guitar, sing a short melody from notation using solfège or sargam, then play it to check.',
    ], summary: 'Sight-singing reads and sings notation using solfège or sargam syllables.', keyPoints: ['Read and sing.'], related: ['B.1.10', 'B.1.11'] },
  'AE.1.19': {
    more: [
      'Rhythm reading becomes easier when you count subdivisions out loud and recognise common patterns as units rather than individual notes.',
      'On guitar, clap and count rhythms before playing them, starting slowly with a metronome.',
    ], summary: 'Rhythm reading and clapping builds reading fluency: count aloud, clap, and keep going after mistakes.', keyPoints: ['Count out loud.'], diagrams: [{ type: 'rhythm', grid: 'x-xxx-x-x--xx-x-', caption: 'Clap this rhythm counting 1 e & a.' }], related: ['B.3.4'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AE.1.20': {
    more: [
      'Timbre depends on how an instrument produces sound and its overtones. Recognising timbres helps you arrange, orchestrate and mix music.',
      'On guitar, compare the sound of different guitars, pickups and amps, and learn to describe them in words.',
    ], summary: 'Identifying instruments and timbres: recognise instruments by attack, sustain and tone colour.', keyPoints: ['Attack and colour.'], related: ['A.4.1'] },
  'AE.1.21': {
    more: [
      'Critical listening focuses on frequency balance, dynamics, stereo image and effects. It helps musicians and producers make better mixes and tone decisions.',
      'On guitar, compare your recordings with professional tracks, noting differences in tone, level and space.',
    ], summary: 'Critical listening for mixes: judge balance, panning, EQ, reverb and dynamics; compare with reference tracks.', keyPoints: ['Balance, space, tone.'], related: ['U.2.6'] },
} satisfies DeepeningMap
