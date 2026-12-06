// Stage 10 · Indian & World Music on Guitar (parallel track). Lesson content for GP-120 … GP-130.
// All tabs and phrases here are original exercises written for Fretwise.

import type { StepContent } from '../types'

/** Sa = C on the G string, all seven shuddh svaras up and down one string. */
const SARGAM = `
e|----------------------|----------------------|
B|----------------------|----------------------|
G|-5-7-9-10-12-14-16-17-|-17-16-14-12-10-9-7-5-|
D|----------------------|----------------------|
A|----------------------|----------------------|
E|----------------------|----------------------|`

const YAMAN = `
e|---------------.-|-----------------|
B|-----------------|-----------------|
G|---------2-4-5---|-5-4-2-0---------|
D|---0-2-4---------|---------4-2-0---|
A|-2---------------|---------------3-|
E|-----------------|-----------------|`

const BHUPALI = `
e|-------------|-------------|
B|-----------1-|-1-----------|
G|-------0-2---|---2-0-------|
D|---0-2-------|-------2-0---|
A|-3-----------|-----------3-|
E|-------------|-------------|`

const KAFI = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|---------0-2-3-5-|-5-3-2-0---------|
D|---0-1-3---------|---------3-1-0---|
A|-3---------------|---------------3-|
E|-----------------|-----------------|`

const MEEND = `
e|--------------------------|------------------|
B|-5-h7-/9-9b10-9-12-9b10-9-|-/12-11-9-7-7b9-5-|
G|--------------------------|------------------|
D|--------------------------|------------------|
A|--------------------------|------------------|
E|--------------------------|------------------|`

const JHALA = `
e|---0-0-0---0-0-0-|---0-0-0----0-0-0-|----0-0-0----0---0-|---0-0-0---0-0-0-|
B|-5-------7-------|-9-------11-------|-12-------11---9---|-7-------5-------|
G|-----------------|------------------|-------------------|-----------------|
D|-----------------|------------------|-------------------|-----------------|
A|-----------------|------------------|-------------------|-----------------|
E|-----------------|------------------|-------------------|-----------------|`

const FILM_FILL = `
e|------------------|-----------------|
B|-5-/8-8-7-5-------|-------5-6-5-----|
G|------------7-5-4-|-2-4-5-------7-5-|
D|------------------|-----------------|
A|------------------|-----------------|
E|------------------|-----------------|`

const HIJAZ = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----------------|-----------------|
A|---------------0-|-0-2-3-2-0-------|
E|-0-1-4-1-0-1-4---|-----------4-1-0-|`

const HIGHLIFE_1 = `
e|---0---0---0---0-|---1---1---3---3-|
B|-1-------1-------|-1-------3-------|
G|-----0-------0---|-----2-------0---|
D|-----------------|-----------------|
A|-----------------|-----------------|
E|-----------------|-----------------|`

const HIGHLIFE_2 = `
e|-----------------|-----------------|
B|-----------------|-----------------|
G|-----------------|-----------------|
D|-----2---0-2-----|-----------------|
A|-3-3---3-----0-2-|-----0---3-0-----|
E|-----------------|-1-1---1-----3-3-|`

const SLACK_KEY = `
e|-0-------0-------|-5-------7-------|
B|-------0-------0-|-------5-------7-|
G|---0-------0-----|---5-------7-----|
D|-----0-------0---|-----5-------7---|
A|-0-------0-------|-5-------7-------|
E|-----------------|-----------------|`

const content: Record<string, StepContent> = {
  'GP-120': {
    intro:
      'Indian classical music names its notes with sargam: Sa Re Ga Ma Pa Dha Ni. Sa is the tonic and can be any pitch you choose, so sargam is movable, like do-re-mi. Re, Ga, Dha and Ni can be komal (flat), and Ma can be tivra (sharp). Sa and Pa never change. Singing sargam while playing links your ear to the fretboard.',
    steps: [
      'Choose Sa: C on the G string, fret 5.',
      'Play the shuddh (natural) svaras up one string: Sa (5) Re (7) Ga (9) Ma (10) Pa (12) Dha (14) Ni (16) Sa (17). These match the major scale degrees 1 to 7.',
      'Sing each svara name as you play it, then sing it before you play it.',
      'Komal svaras: Re, Ga, Dha and Ni one fret lower. Tivra Ma: one fret higher.',
      'Move Sa to another fret (D on fret 7) and repeat the whole sargam.',
      'Play and sing sargam starting from any fret as Sa.',
    ],
    mistakes: [
      { mistake: 'Thinking of Sa as fixed at C.', fix: 'Sa is wherever you put it; practise from many starting frets.' },
      { mistake: 'Singing out of tune with the guitar.', fix: 'Play a Sa drone (open string or app) and sing against it slowly.' },
      { mistake: 'Moving Sa or Pa when using komal or tivra notes.', fix: 'Sa and Pa are always fixed (achal).' },
    ],
    tips: [
      'Playing on one string makes the intervals visible and prepares you for meend (slides).',
      'A tanpura app or drone is the ideal practice partner.',
      'In written sargam, komal notes are often underlined and tivra Ma has a mark above it.',
    ],
    diagrams: [
      { type: 'tab', tab: SARGAM, caption: 'Sargam on one string with Sa = C: Sa Re Ga Ma Pa Dha Ni Sa and back.' },
      {
        type: 'fretboard',
        notes: ['3:5:Sa', '3:7:Re', '3:9:Ga', '3:10:Ma', '3:12:Pa', '3:14:Dha', '3:16:Ni', '3:17:Sa'],
        frets: [4, 17],
        caption: 'The shuddh svaras with Sa on fret 5 of the G string.',
      },
    ],
    exercises: [{ kind: 'scale', label: 'C major (Bilawal): sing sargam while playing', scale: 'ionian', root: 'C', level: 1, bpm: [50, 80] }],
  },

  'GP-121': {
    intro:
      'A thaat is a parent scale in Hindustani music: a seven-note set from which ragas are drawn. Ten thaats cover most ragas. Several match Western modes, so you can use the shapes you already know; others contain combinations (like komal Re with tivra Ma) that Western modes do not have.',
    steps: [
      'Bilawal = major (Ionian). Kalyan = Lydian (tivra Ma). Khamaj = Mixolydian (komal Ni).',
      'Kafi = Dorian (komal Ga, Ni). Asavari = natural minor (komal Ga, Dha, Ni). Bhairavi = Phrygian (all four komal).',
      'Bhairav: komal Re and Dha (S r G M P d N), the same as the double harmonic scale.',
      'Purvi: S r G M♯ P d N. Marwa: S r G M♯ P D N. Todi: S r g M♯ P d N.',
      'Play each thaat from the same Sa (C) on one string, then in one position.',
      'Play all 10 thaats from memory.',
    ],
    mistakes: [
      { mistake: 'Confusing thaats and ragas.', fix: 'A thaat is just the note set; a raga adds rules for movement, emphasis and phrases.' },
      { mistake: 'Rushing through the scales.', fix: 'Play slowly over a drone and listen to each note’s colour.' },
      { mistake: 'Ignoring the three non-Western thaats.', fix: 'Write out Purvi, Marwa and Todi on one string and practise them daily.' },
    ],
    tips: [
      'The Scales page has Lydian, Dorian, Phrygian and double harmonic in every key.',
      'Compare each thaat with the major scale: which svaras change?',
      'A drone on Sa makes the character of each thaat obvious.',
    ],
    diagrams: [
      { type: 'scale', scale: 'lydian', root: 'C', box: 0, caption: 'Kalyan thaat = C Lydian (tivra Ma = F♯).' },
      { type: 'scale', scale: 'double-harmonic', root: 'C', box: 0, caption: 'Bhairav thaat = C double harmonic (komal Re and Dha).' },
      {
        type: 'fretboard',
        notes: ['3:5:Sa', '3:6:re', '3:8:ga', '3:11:Ma♯', '3:12:Pa', '3:13:dha', '3:16:Ni', '3:17:Sa'],
        frets: [4, 17],
        caption: 'Todi thaat from Sa = C: S r g M♯ P d N (lower case = komal).',
      },
    ],
    exercises: [
      { kind: 'scale', label: 'Kalyan (C Lydian)', scale: 'lydian', root: 'C', level: 2, bpm: [50, 90] },
      { kind: 'scale', label: 'Bhairav (C double harmonic)', scale: 'double-harmonic', root: 'C', level: 2, bpm: [50, 90] },
      { kind: 'scale', label: 'Bhairavi (C Phrygian)', scale: 'phrygian', root: 'C', level: 2, bpm: [50, 90] },
    ],
  },

  'GP-122': {
    intro:
      'A raga is more than a scale: it has an ascending form (aaroh), a descending form (avaroh), a characteristic phrase (pakad) and typical movements (chalan). Yaman (Kalyan thaat, evening), Bhupali (pentatonic) and Kafi (Dorian-like) are classic first ragas: each has a clear mood and is easy to hear on guitar.',
    steps: [
      'Yaman, Sa = C: aaroh N R G M♯ D N S’ (often starting from the lower Ni), avaroh S’ N D P M♯ G R S (tab).',
      'Bhupali: S R G P D S’; no Ma, no Ni. It sounds like the major pentatonic but is played with its own phrases.',
      'Kafi: S R g M P D n S’, with komal Ga and Ni.',
      'Learn a short pakad for each from a recording or teacher, and play it over a tanpura drone.',
      'Explore each raga slowly: stay near Sa, then reach out to other svaras and always return.',
      'Spend 5 minutes on a slow exploration of each raga.',
    ],
    mistakes: [
      { mistake: 'Playing ragas as fast scales.', fix: 'Ragas unfold slowly; linger on important svaras.' },
      { mistake: 'Ignoring the aaroh–avaroh rules.', fix: 'Yaman often skips Sa and Pa going up; respect the shape of each raga.' },
      { mistake: 'Playing without a drone.', fix: 'Always play ragas over Sa (and Pa) to hear the intervals.' },
    ],
    tips: [
      'Ragas are traditionally linked to times of day: Yaman is an evening raga.',
      'Listen to vocal and instrumental recordings of each raga before playing.',
      'Use the Indian classical terms in the Music Theory section to go deeper.',
    ],
    diagrams: [
      { type: 'tab', tab: YAMAN, caption: 'Raga Yaman, Sa = C: aaroh (N R G M♯ D N S’) and avaroh (S’ N D P M♯ G R S).' },
      { type: 'tab', tab: BHUPALI, beatsPerBar: 3, caption: 'Raga Bhupali, Sa = C: S R G P D S’ and back.' },
      { type: 'tab', tab: KAFI, caption: 'Raga Kafi, Sa = C: S R g M P D n S’ and back.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Yaman (C Lydian)', scale: 'lydian', root: 'C', level: 2, bpm: [40, 70] },
      { kind: 'scale', label: 'Bhupali (C major pentatonic)', scale: 'major-pent', root: 'C', level: 2, bpm: [40, 70] },
      { kind: 'scale', label: 'Kafi (C Dorian)', scale: 'dorian', root: 'C', level: 2, bpm: [40, 70] },
    ],
  },

  'GP-123': {
    intro:
      'Indian music lives between the notes. Meend is a smooth glide from one svara to another; gamaka is an oscillation or ornament on a note; kan svar is a quick grace note touched before the main note. On guitar, slides and bends make meend, vibrato and fast bends make gamakas, and hammer-ons or quick slides make kan.',
    steps: [
      'Meend by slide: on the B string (Sa = E at fret 5), glide from Ga (9) to Pa (12) slowly, without picking again.',
      'Meend by bend: bend Ga (9) up a half step to the pitch of tivra Ma (10) and back. Listen: the pitch should land exactly.',
      'Kan svar: hammer from Re (7) to Ga (9) very quickly, so Re is just a touch.',
      'Gamaka: a slow, wide vibrato that swings between two neighbouring svaras.',
      'Play the original Yaman phrase in the tab with slides, bends and kan.',
      'Ornament a raga phrase convincingly over a drone.',
    ],
    mistakes: [
      { mistake: 'Bends that overshoot or undershoot the target svara.', fix: 'Play the target note first, then bend to match it.' },
      { mistake: 'Fast, rock-style slides.', fix: 'Meend is slow and singing; take your time.' },
      { mistake: 'Too many ornaments.', fix: 'Each raga has typical ornaments; learn them from recordings.' },
    ],
    tips: [
      'Light strings and higher action make long slides easier.',
      'A slide (bottleneck) gives a smooth, sitar-like meend.',
      'Sing the phrase first; then copy your voice on the guitar.',
    ],
    diagrams: [
      { type: 'tab', tab: MEEND, caption: 'Yaman phrase with Sa = E (original): kan (h), meend by slide (/) and half-step bends (9b10).' },
      { type: 'hand', view: 'fingertip', caption: 'Bend with two or three fingers together for pitch control.' },
    ],
    exercises: [{ kind: 'scale', label: 'E Lydian (Yaman with Sa = E)', scale: 'lydian', root: 'E', level: 2, bpm: [40, 70] }],
  },

  'GP-124': {
    intro:
      'A taal is a rhythmic cycle. Teentaal has 16 beats (4+4+4+4), Keherwa 8 (4+4). The first beat is sam, the strongest point, where phrases resolve. A tihai is a phrase played three times so that its last note lands exactly on sam: a dramatic ending used throughout Indian music.',
    steps: [
      'Count Teentaal: 16 beats, clapping on 1, 5 and 13 and waving on 9 (khali, the empty section).',
      'Play a simple phrase that ends on sam (beat 1).',
      'Build a tihai: a 3-beat phrase plus a 1-beat gap, three times (no gap after the last) = 11 beats. Start on beat 7 so the last note lands on sam (the grid).',
      'Try other lengths: work out the starting beat by counting back from sam.',
      'Keherwa: an 8-beat cycle common in light music and film songs.',
      'Land three different tihais on sam with a tabla loop.',
    ],
    mistakes: [
      { mistake: 'Miscounting and missing sam.', fix: 'Write out the beats and the tihai, then clap it before playing.' },
      { mistake: 'Losing the cycle during long phrases.', fix: 'Count the beats out loud or use a tabla app that shows the cycle.' },
      { mistake: 'Rushing the gaps.', fix: 'The gaps are part of the tihai; give them their exact length.' },
    ],
    tips: [
      'Tabla apps play the theka (basic pattern) of each taal.',
      'The khali (empty) beat helps you know where you are in the cycle.',
      'Tihais are great endings for Western solos too.',
    ],
    diagrams: [
      { type: 'rhythm', grid: '------xxx-xxx-xx', caption: 'Teentaal tihai: a 3-note phrase three times from beat 7, with one-beat gaps. The final note lands on sam (beat 1 of the next cycle).' },
      { type: 'rhythm', grid: 'x---x-------x---', caption: 'Teentaal claps on beats 1 (sam), 5 and 13; beat 9 is khali (the wave).' },
    ],
    exercises: [{ kind: 'rhythm', label: 'Count and play cycles', level: 3, bpm: [60, 90] }],
  },

  'GP-125': {
    intro:
      'A raga performance unfolds in stages. Alap is slow and without pulse: the raga is introduced note by note. Jor adds a steady pulse. Jhala is fast and energetic, alternating melody notes with a strummed drone string (chikari). Playing all three on guitar shows deep control of a raga.',
    steps: [
      'Alap: over a drone, start on Sa, slowly reach Re, Ga and back to Sa. Add one new svara at a time.',
      'Use meend and long sustain; silence is part of alap.',
      'Jor: introduce a steady pulse, still in the low and middle register.',
      'Jhala: alternate a melody note with the open high e string (the chikari) in a fast, even rhythm (tab).',
      'Shape the whole performance: slow, steady, then fast, ending on Sa.',
      'Play a 10-minute alap–jor–jhala in Yaman.',
    ],
    mistakes: [
      { mistake: 'Starting the alap too high or too fast.', fix: 'Begin in the lower octave near Sa and take your time.' },
      { mistake: 'A jhala where the drone covers the melody.', fix: 'Play the melody note firmly and the drone lightly.' },
      { mistake: 'Breaking the raga’s rules at speed.', fix: 'Keep the aaroh–avaroh shape, even in the jhala.' },
    ],
    tips: [
      'With Sa = E, the open E strings act as natural drones.',
      'Record a 10-minute tanpura drone and play along.',
      'Listen to sitar and sarod alaps for structure.',
    ],
    diagrams: [
      { type: 'picking', tab: JHALA, picks: 'D U', perBeat: 4, beatsPerBar: 2, caption: 'Jhala in Yaman, Sa = E (original): melody on the B string, the open high e as the chikari drone.' },
    ],
    exercises: [{ kind: 'scale', label: 'E Lydian (Yaman) for alap', scale: 'lydian', root: 'E', level: 2, bpm: [40, 70] }],
  },

  'GP-126': {
    intro:
      'Indian film songs combine Western chords with raga-based melodies, strings, and guitar intros, interludes and fills. Learning them builds repertoire for jamming and performing, and analysing which raga or thaat a melody uses connects them with the classical steps in this stage.',
    steps: [
      'Choose five songs you love. Learn the chords and the strumming pattern first.',
      'Learn the intro and interlude melodies by ear (Stage 6 skills).',
      'Identify the raga or thaat of each melody: which svaras does it use?',
      'Add lead fills between vocal lines, using the same scale as the melody.',
      'Practise the original fill in the tab: an A minor (Asavari-like) interlude with slides.',
      'Perform five film songs with intro and interlude leads.',
    ],
    mistakes: [
      { mistake: 'Playing every song with the same strumming.', fix: 'Copy each song’s rhythm: many use Keherwa or Dadra feels.' },
      { mistake: 'Learning the leads from tabs with wrong notes.', fix: 'Check by ear against the recording.' },
      { mistake: 'Fills over the vocal.', fix: 'Fill only the gaps between lines.' },
    ],
    tips: [
      'Many film songs use Kafi, Bhairavi or Yaman.',
      'Capo the guitar to match the singer’s key.',
      'A clean tone with chorus and reverb suits most film-song leads.',
    ],
    diagrams: [
      { type: 'tab', tab: FILM_FILL, caption: 'Interlude-style fill in A minor (original), with a slide.' },
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'A common pop and film-song strum (Keherwa feel).' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Film-style progression: Am → G → F → E', chords: ['Am', 'G', 'F', 'E'], beatsPerChord: 4, bpm: [70, 110] },
      { kind: 'strum', label: 'Pop strumming patterns', level: 2, bpm: [70, 110] },
    ],
  },

  'GP-127': {
    intro:
      'Carnatic music, from South India, uses 72 melakarta (parent) scales and rich gamakas (ornaments) that bend almost every note. Konnakol is its spoken rhythm system (“ta ka di mi”), used to compose complex rhythmic patterns. Fusion combines these with Western harmony, jazz and rock.',
    steps: [
      'Some melakartas match familiar scales: Shankarabharanam = major, Kalyani = Lydian, Kharaharapriya = Dorian, Mayamalavagowla = double harmonic.',
      'Play Mayamalavagowla (C double harmonic), the scale taught first in Carnatic music.',
      'Apply gamakas: wide, oscillating bends and slides on most notes.',
      'Konnakol: speak groups of 3 (ta ki ta), 4 (ta ka di mi) and 5 (ta di gi na tom) over a steady pulse.',
      'Play groups of 5 over a 4/4 pulse (the grid) until they cycle back to beat 1.',
      'Compose one fusion piece that mixes a raga with Western chords.',
    ],
    mistakes: [
      { mistake: 'Playing Carnatic scales without ornaments.', fix: 'Gamakas are essential; listen to veena and violin recordings.' },
      { mistake: 'Losing the pulse in konnakol groupings.', fix: 'Tap the beat with your foot and speak the groups slowly.' },
      { mistake: 'Chords that clash with the raga.', fix: 'Build chords only from the raga’s notes, or use a drone.' },
    ],
    tips: [
      'Fusion groups combine Carnatic music with jazz; listen for the rhythmic ideas.',
      'Konnakol is great for any odd-meter or polyrhythm practice.',
      'A drone plus a single chord is often enough harmony.',
    ],
    diagrams: [
      { type: 'scale', scale: 'double-harmonic', root: 'C', box: 0, caption: 'Mayamalavagowla (= C double harmonic).' },
      { type: 'rhythm', grid: 'x----x----x----x', caption: 'Groups of five (ta di gi na tom) across 16th notes: they drift against the beat.' },
    ],
    exercises: [
      { kind: 'scale', label: 'Mayamalavagowla (C double harmonic)', scale: 'double-harmonic', root: 'C', level: 2, bpm: [50, 90] },
      { kind: 'rhythm', label: 'Odd groupings on the 16th grid', level: 5, bpm: [60, 90] },
    ],
  },

  'GP-128': {
    intro:
      'Middle-Eastern music uses maqam (modal systems) with characteristic intervals, including the augmented 2nd and quarter tones that fall between Western notes. On guitar, Phrygian dominant (close to maqam Hijaz) and double harmonic give the sound, and small bends suggest quarter tones.',
    steps: [
      'E Phrygian dominant (E F G♯ A B C D) ≈ Hijaz. Play the original phrase in the tab on the low strings.',
      'Emphasise the augmented 2nd (F → G♯) and the half step down to the root (F → E).',
      'Add ornaments: quick trills and grace notes from above.',
      'Quarter tones: bend a note a quarter step (half the half-step distance) for maqam colours like Rast and Bayati.',
      'Improvise over an E drone with Hijaz phrases.',
      'Improvise in Hijaz/Phrygian-dominant style for two minutes.',
    ],
    mistakes: [
      { mistake: 'Running the scale up and down.', fix: 'Maqam improvisation stays in small areas (a few notes) and moves gradually.' },
      { mistake: 'Over-bent quarter tones.', fix: 'A quarter tone is a tiny bend; check against a tuner.' },
      { mistake: 'Strumming full chords.', fix: 'Use a drone or simple power chords; let the melody carry the harmony.' },
    ],
    tips: [
      'The surf-rock classic in “Apply it” uses this sound at high speed with tremolo picking.',
      'Fretless guitars and oud play real quarter tones.',
      'Listen to oud players for phrasing.',
    ],
    diagrams: [
      { type: 'tab', tab: HIJAZ, caption: 'Hijaz-style phrase in E (original): the F → G♯ augmented 2nd is the signature.' },
      { type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'E Phrygian dominant (≈ Hijaz).' },
    ],
    exercises: [
      { kind: 'scale', label: 'E Phrygian dominant', scale: 'phrygian-dom', root: 'E', level: 2, bpm: [60, 100] },
      { kind: 'picking', label: 'Tremolo-style alternate picking', pattern: 'alternate', level: 3, bpm: [90, 130] },
    ],
  },

  'GP-129': {
    intro:
      'African guitar styles like highlife (Ghana, Nigeria) and soukous (Congo) use bright, picked patterns that interlock with each other and with percussion. A 12/8 bell pattern is often the timeline that everything fits around. Caribbean and Latin styles share these ideas of interlocking parts.',
    steps: [
      'Clap the bell pattern (grid) until it is steady.',
      'Guitar 1: play the high, arpeggiated pattern in the first tab over C → F → G.',
      'Guitar 2: play the lower counter-line in the second tab.',
      'Record one part and play the other along with it.',
      'Soukous: fast, bright single-note patterns on the top strings, often in thirds.',
      'Play an interlocking 2-guitar groove with a recording or a friend.',
    ],
    mistakes: [
      { mistake: 'Both guitars playing the same thing.', fix: 'Each part should fill the other’s gaps: different registers and rhythms.' },
      { mistake: 'Heavy, sustained notes.', fix: 'Short, bright, clean notes.' },
      { mistake: 'Ignoring the bell timeline.', fix: 'Keep the bell pattern going (app or recording) while you play.' },
    ],
    tips: [
      'Many highlife and soukous parts use only the top three strings.',
      'A looper is perfect for interlocking practice.',
      'Listen to the bass too: it often outlines the same progression.',
    ],
    diagrams: [
      { type: 'tab', tab: HIGHLIFE_1, caption: 'Guitar 1 (original): a high, picked pattern over C → F → G.' },
      { type: 'tab', tab: HIGHLIFE_2, caption: 'Guitar 2 (original): a lower counter-line that fills the gaps.' },
      { type: 'rhythm', grid: 'x-x-xx-x-x-x', caption: 'The standard 12/8 bell pattern.' },
    ],
    exercises: [
      { kind: 'chord-changes', label: 'Highlife changes: C → F → G → C', chords: ['C', 'F', 'G', 'C'], beatsPerChord: 4, bpm: [90, 120] },
      { kind: 'rhythm', label: 'Syncopated reading', level: 4, bpm: [80, 110] },
    ],
  },

  'GP-130': {
    intro:
      'Folk traditions around the world have their own guitar sounds: Japanese pentatonic scales (like in-sen and hirajoshi), Celtic DADGAD (Stage 8), Portuguese fado, Hawaiian slack-key (open tunings with alternating thumb bass) and Mexican mariachi strums. Learning one piece from three of them broadens your musical vocabulary.',
    steps: [
      'Japanese: play the in-sen scale on E over a drone. Slow, sparse phrases with space.',
      'Slack-key: retune to open G (D G D G B D) and play the alternating-thumb pattern in the tab.',
      'Mariachi-style strum: a lively 6/8 strum with accents (strum diagram).',
      'Fado: listen to the Portuguese guitar’s ornamented melodies and arpeggiated accompaniment.',
      'Choose three traditions and learn one piece from each from recordings or published arrangements.',
      'Perform one piece from three different traditions.',
    ],
    mistakes: [
      { mistake: 'Playing folk music without its rhythm.', fix: 'Each tradition has its own feel; listen a lot before playing.' },
      { mistake: 'Forgetting to retune after open tunings.', fix: 'Use the Tuner page to switch tunings both ways.' },
      { mistake: 'Treating traditions as exotic flavours.', fix: 'Learn the context and history behind each style.' },
    ],
    tips: [
      'Slack-key tunings are often called “ki ho’alu”; open G is a common one.',
      'Pentatonic scales are found in folk music worldwide.',
      'Field recordings and folk archives are great sources.',
    ],
    diagrams: [
      { type: 'tab', tab: SLACK_KEY, tuning: 'open-g', caption: 'Slack-key style pattern in open G (original): alternating thumb with G → C → D shapes.' },
      { type: 'scale', scale: 'in-sen', root: 'E', box: 0, caption: 'E in-sen: a Japanese pentatonic scale.' },
      { type: 'strum', pattern: '6/8 D> U D D> U D', caption: 'A lively 6/8 strum in the mariachi spirit.' },
    ],
    exercises: [
      { kind: 'scale', label: 'E in-sen', scale: 'in-sen', root: 'E', level: 2, bpm: [50, 80] },
      { kind: 'strum', label: 'Strumming in different feels', level: 3, bpm: [80, 120] },
    ],
  },
}

export default content
