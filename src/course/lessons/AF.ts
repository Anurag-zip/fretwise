import type { DeepeningMap } from '../explanations'

// Section AF · Songwriting, composition & arranging: deep lessons (merged on top of explanations/AF.ts).

const PROG = { label: 'Sketch progressions', to: '/progressions' }
const LOOP = { label: 'Record your idea in the looper', to: '/looper' }

export default {
  // ── AF.1 Songwriting ────────────────────────────────────────
  'AF.1.1': {
    more: [
      'A practical habit is to capture ideas immediately: record voice memos of melodies, riffs and lyric lines, then return to the best ones. Finishing songs, even imperfect ones, teaches more than polishing one idea forever.',
    ],
    summary: 'A song combines lyrics, melody, harmony, rhythm and structure around one central idea or feeling. Start small: a title, a hook, a riff or a progression.',
    keyPoints: ['One central idea.', 'Start from any element.'],
    morePractice: ['Write one 4-line verse and one 4-line chorus over I–V–vi–IV this week.'],
    related: ['AF.1.4', 'AF.1.5'],
    links: [PROG, LOOP],
  },
  'AF.1.2': {
    more: [
      'Prosody means matching the natural stress of words to the strong beats of the music, so lyrics sound natural when sung. A word like “beautiful” has its stress on the first syllable; placing that syllable on a weak beat makes the line feel awkward.',
      'On guitar, speak your lyric in rhythm over a strum before adding a melody. Mark the stressed syllables and place them on beats 1 and 3 or on accented notes, then fit the melody to that rhythm.',
    ], summary: 'Lyric writing: rhyme (perfect, slant), meter (syllable stresses) and prosody (stressed syllables falling on strong beats and important notes).', keyPoints: ['Rhyme, meter, prosody.'], related: ['AF.2.9'] },
  'AF.1.3': {
    more: [
      'Melody-first writing often produces more singable, memorable tunes because the melody is not limited by chord shapes. Chord-first writing is quick and guitar-friendly but can lead to melodies that simply follow the chords.',
      'Try both: write a melody by humming over a drum loop, then find chords that fit it; or write a progression and sing over it. Alternating methods keeps your songs varied.',
    ], summary: 'Chord-first writing finds a progression and sings over it; melody-first writing hums a tune and harmonises it later. Both work; melody-first often gives more singable tunes.', keyPoints: ['Two starting points.'], related: ['L.1.22'], links: [PROG] },
  'AF.1.4': {
    more: [
      'Contrast with the verse is key: if the verse is low and wordy, the chorus can be high and simple. Placing the title in the first or last line of the chorus makes it memorable.',
      'On guitar, try raising the chorus melody by a third or more, simplifying the rhythm, and moving to a stronger chord (such as IV or I) at the start of the chorus.',
    ], summary: 'A strong chorus has a simple, repeated hook, usually higher and more rhythmic than the verse, often landing on the title.', keyPoints: ['Higher, simpler, repeated.'], related: ['S.1.10'] },
  'AF.1.5': {
    more: [
      'Energy can be shaped by instrumentation, dynamics, register and rhythm as well as by form. A quiet first verse, a fuller second verse and a big final chorus create an arc.',
      'On guitar, plan your arrangement: fingerpicking for verse 1, strumming for chorus 1, added parts in verse 2, a stripped-down bridge and a full final chorus.',
    ], summary: 'The energy arc of a song builds from intro to final chorus: add layers, raise the melody, increase rhythm density, drop back before the last chorus.', keyPoints: ['Build, release, build.'], related: ['T.3.1', 'U.1.12'] },
  'AF.1.6': {
    more: [
      'Repetition creates familiarity; contrast creates interest. Songs often repeat the chorus exactly but vary verses with new lyrics, and add a bridge for contrast.',
      'On guitar, repeat a riff or chorus but change one element each time: a new chord, a different rhythm, or a higher melody note.',
    ], summary: 'Balance contrast and repetition: repeat enough to be memorable, contrast enough (new section, key, rhythm) to keep interest.', keyPoints: ['Repeat and contrast.'], related: ['S.1.8'] },
  'AF.1.7': {
    more: [
      'Writing in a genre teaches you its conventions, which you can then follow or bend. Studying several songs in a genre reveals common chord progressions, rhythms and lyric themes.',
      'On guitar, choose a genre, analyse three songs, and write one song using their common elements.',
    ], summary: 'Writing in a genre means using its typical tempo, harmony, rhythm, instrumentation and form; study several songs first.', keyPoints: ['Learn the conventions.'], related: ['X.1.5'] },
  'AF.1.8': {
    more: [
      'Many famous songs were co-written: Lennon and McCartney, Elton John and Bernie Taupin, and most modern pop songs have several writers. Each writer brings strengths, and good co-writers build on each other’s ideas rather than defending their own.',
      'Agree early on how credits and royalties will be split, often equally among everyone in the room. On guitar, try a session where one person brings a progression and the other improvises melodies and lyrics, then swap roles.',
    ], summary: 'Co-writing splits roles (lyrics, melody, track) and needs open, non-judgmental idea sharing; agree on credits early.', keyPoints: ['Roles and openness.'], related: ['AF.1.1'] },
  'AF.1.9': {
    more: [
      'When analysing a hit, measure concrete things: tempo, key, section lengths, the time until the first chorus, the melody’s range in verse and chorus, the hook’s rhythm, and the chord progression. Patterns quickly emerge.',
      'Then write a new song using the same skeleton (form, tempo, energy arc) with your own melody, chords and lyrics. This “model composition” is how many songwriters and composers learned their craft.',
    ], summary: 'Reverse-engineering hits: map their structure, progression, melody range and arrangement, then write something new with the same blueprint.', keyPoints: ['Learn the blueprint.'], related: ['AD.1.15'] },

  // ── AF.2 Composition techniques ─────────────────────────────
  'AF.2.1': {
    more: [
      'A motif becomes memorable through repetition and recognisable through its rhythm and contour. Development keeps it fresh: change one element at a time so the listener still recognises it.',
      'On guitar, take a three-note motif such as E–G–A in a rhythm, then repeat it, sequence it up a step, invert it, play it twice as fast and finally extend its ending. String these versions together into a short piece.',
    ], summary: 'Developing a motif: repeat, transpose, invert, extend or fragment a short idea to build a whole section.', keyPoints: ['Grow from a cell.'], related: ['S.1.6'] },
  'AF.2.2': {
    more: [
      'Liszt and Wagner transformed themes to follow a drama: a love theme might return slow and tender, then fast and triumphant. Film composers do the same, so a hero’s theme can sound heroic, tragic or nostalgic.',
      'On guitar, play a theme as a bright major strum, then as a slow minor fingerstyle piece, then as a distorted riff. The theme stays recognisable while the character changes completely.',
    ], summary: 'Thematic transformation (Liszt) changes a theme’s character (tempo, mode, rhythm) while keeping it recognisable.', keyPoints: ['Same theme, new character.'], related: ['AF.2.3'] },
  'AF.2.3': {
    more: [
      'Classical variation sets often move from simple ornamentation to more distant transformations, ending with a grand or reflective variation. Jazz improvisation can be heard as variation on a song’s melody and harmony.',
      'On guitar, take a folk melody and write five variations: ornamented, rhythmic, minor, reharmonised and with a new accompaniment pattern. Play them in sequence as a complete piece.',
    ], summary: 'Variation techniques: ornament the melody, change the harmony, rhythm, mode, register, or texture.', keyPoints: ['Change one thing at a time.'], related: ['T.1.9'] },
  'AF.2.4': {
    more: [
      'Bass lines can be simple (roots on beat 1), melodic (walking through chord tones and passing notes) or rhythmic (syncopated, locking with the kick drum). The best bass lines support the harmony while adding their own character.',
      'On guitar, write a bass line for a song on the low strings: roots on strong beats, chord tones in between and a step or chromatic note leading to the next chord. Record it in the looper and play chords over it.',
    ], summary: 'Writing bass lines: roots on strong beats, connect with passing notes, lock with the kick drum.', keyPoints: ['Roots + passing notes.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------0-2-3-|\nE|3---3-2---------|', caption: 'A simple walking bass from G to C (original example).', perBeat: 2, beatsPerBar: 4 }], related: ['V.2.14'] },
  'AF.2.5': {
    more: [
      'Countermelodies fill gaps in the main melody and can move in contrary motion to it. They appear in strings, backing vocals, guitar fills and horn lines.',
      'On guitar, write a countermelody that moves during the long notes of a vocal line, using chord tones and stepwise motion. Avoid doubling the main melody’s rhythm so the two lines stay independent.',
    ], summary: 'Countermelodies move against the main melody (often in contrary motion or filling its gaps).', keyPoints: ['Fill the gaps.'], related: ['U.1.10'] },
  'AF.2.6': {
    more: [
      'Reharmonising can change a song’s mood from bright to melancholic or from simple to sophisticated. Common techniques include substituting relative chords, adding secondary dominants and using borrowed chords.',
      'On guitar, take a familiar melody and try three reharmonisations: a simple one, a jazzy one with 7ths and ii–Vs, and a dark one with minor and borrowed chords.',
    ], summary: 'Reharmonising a melody: keep the melody, choose new chords where each melody note is a chord tone or tension.', keyPoints: ['New chords, same tune.'], related: ['V.1.12'], links: [PROG] },
  'AF.2.7': {
    more: [
      'A modal tonic needs reinforcement: repeat it, put it in the bass, use a drone or vamp, and avoid chords that create a strong pull to the relative major or minor. The character note should appear on strong beats.',
      'On guitar, write a short piece in Dorian over a i–IV vamp (Am–D), or in Mixolydian over I–♭VII (G–F), emphasising the character note in the melody.',
    ], summary: 'Composing in modes: use a vamp, emphasise the colour note and avoid V–I in the relative major.', keyPoints: ['Vamp + colour note.'], related: ['G.1.15'] },
  'AF.2.8': {
    more: [
      'Ostinato-based music creates hypnotic momentum, with changes in harmony, melody and texture above a repeated pattern. Many rock riffs, minimalist pieces and film cues work this way.',
      'On guitar, record a short ostinato in the looper, then add a bass line, a melody and chord changes above it, keeping the ostinato constant.',
    ], summary: 'Ostinato-based composition builds a piece over a repeating pattern, changing harmony, melody or texture above it.', keyPoints: ['Repeat, change above.'], related: ['C.4.15'], links: [LOOP] },
  'AF.2.9': {
    more: [
      'Word painting has been used since the Renaissance madrigal and remains common in songs and film. It can be literal (rising for “up”, falling for “down”, a long held note for “forever”) or emotional (a dissonant chord on a painful word). Used sparingly it makes a lyric vivid; used on every line it becomes a gimmick.',
      'On guitar, write a short song and look for chances to illustrate key words with melody, harmony or rhythm.',
    ], summary: 'Word painting matches music to words: rising melody on "up", dissonance on "pain", a pause on "stop".', keyPoints: ['Music illustrates text.'], related: ['T.2.14'] },
  'AF.2.10': {
    more: [
      'Film composers use music to support emotion, pace and story, often working to precise timings. Common techniques include leitmotifs, ostinatos, pedal points and chromatic mediants. The music often has to leave room for dialogue and sound effects, so texture and register matter as much as the notes.',
      'On guitar, compose a short cue for an imagined scene, using a motif and changing harmony to follow the drama.',
    ], summary: 'Film-scoring techniques: leitmotifs, ostinatos, pedal points, chromatic mediants and timing to picture.', keyPoints: ['Serve the picture.'], related: ['X.1.18'] },
  'AF.2.11': {
    more: [
      'A good riff combines a memorable rhythm with a simple melodic shape, often using the pentatonic scale, power chords or open strings. Rhythm usually matters more than pitch: a riff you can clap and still recognise is a strong one. Leaving a gap, such as a rest on beat one, gives it space to breathe.',
      'On guitar, write several one-bar riffs, choose the strongest, and build a song around it with variations for different sections.',
    ], summary: 'Composing riffs: start with a rhythm, use a pedal or power chords, repeat with small variations, end with a hook.', keyPoints: ['Rhythm first.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|------3-5-------|\nE|0-0-0-----0-3-0-|', caption: 'A riff idea in E minor pentatonic (original example).', perBeat: 2, beatsPerBar: 4 }], related: ['X.1.2'], links: [LOOP] },
  'AF.2.12': {
    more: [
      'Instrumental pieces rely on melody, texture and dynamics to hold attention without lyrics. Contrast between sections is important, because there are no new words to carry the listener forward. Changes of register, key, rhythm and density do the job that verses and choruses do in a song.',
      'On guitar, write a short instrumental with an A section (fingerstyle), a B section (strummed) and a return to A with variation.',
    ], summary: 'Instrumental guitar pieces need a strong melody, contrast between sections and idiomatic writing (open strings, harmonics, techniques).', keyPoints: ['Melody first.', 'Use the instrument.'], related: ['AF.3.1'] },

  // ── AF.3 Arranging for guitar ───────────────────────────────
  'AF.3.1': {
    more: [
      'Chord-melody arrangements keep the melody on top and add harmony below, often using partial chords and inversions. Simplify where needed so the melody stays clear and playable.',
      'On guitar, arrange a simple song: find the melody on the top strings, add bass notes on the low strings, and fill in chord tones where possible.',
    ], summary: 'Chord-melody arranging puts the melody on top with chords below on one guitar; start with the melody on the top strings and add bass notes on beat 1.', keyPoints: ['Melody on top.'], related: ['N.2.5'] },
  'AF.3.2': {
    more: [
      'Two-guitar arrangements work best when parts complement each other in register, rhythm and texture. One guitar can play open chords while the other plays high voicings or riffs.',
      'On guitar, arrange a song for two guitars: one playing rhythm, the other playing melody and fills. Try putting the second guitar in a capo position so the same chords sound in a different register and the parts do not clash.',
    ], summary: 'Two-guitar arrangements split roles: one rhythm, one lead or arpeggios; use different voicings or a capo so they do not clash.', keyPoints: ['Different roles and registers.'], related: ['U.2.9'] },
  'AF.3.3': {
    more: [
      'Creative covers reveal new aspects of a song by changing style, tempo or harmony while keeping its identity. Usually the melody and lyric stay, while everything underneath is free to change. A fast rock song slowed into a ballad, or a sad ballad turned into a bright groove, can make listeners hear the words afresh.',
      'On guitar, choose a song and arrange it in a different genre, such as an acoustic version of a rock song.',
    ], summary: 'Cover arrangements change genre, tempo, key or harmony while keeping the song recognisable.', keyPoints: ['Keep the melody.'], related: ['AD.1.16'] },
  'AF.3.4': {
    more: [
      'Intros, outros and transitions frame a song and connect its sections smoothly. They often use material from the song’s main riff or chorus.',
      'On guitar, write an intro using the chorus chords, a transition with a short fill, and an outro that repeats the hook and ends on the tonic.',
    ], summary: 'Intros set up the song (often from the chorus or riff), outros wind down or fade, and transitions (fills, pickups, builds) connect sections.', keyPoints: ['Set up, connect, finish.'], related: ['T.3.4', 'T.3.7'] },
} satisfies DeepeningMap
