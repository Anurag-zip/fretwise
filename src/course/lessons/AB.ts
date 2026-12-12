import type { DeepeningMap } from '../explanations'

// Section AB · World music theory: deep lessons (merged on top of explanations/AB.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const LOOP = { label: 'Build the rhythm in the looper', to: '/looper' }

export default {
  // ── AB.1 Middle East and Mediterranean ──────────────────────
  'AB.1.1': {
    more: [
      'A maqam is defined by its lower jins (which sets the basic character), its upper jins, its typical melodic path (sayr), its important notes and its habitual modulations to related maqamat. A performance often travels through several maqamat and returns home, much like a raga performance explores its phrases.',
      'On guitar, start with maqamat that do not need quarter tones, such as Nahawand (similar to harmonic minor) and Hijaz (similar to Phrygian dominant on the tonic). Play over a drone on the tonic and focus on the characteristic jins at the bottom of the scale.',
    ], summary: 'An Arabic maqam is a melodic mode built from ajnas (small note groups), with a tonic, typical phrases, modulation paths and often quarter tones (e.g. Rast, Bayati, Hijaz, Saba).', keyPoints: ['Modes from ajnas.', 'Quarter tones.'], related: ['AB.1.2', 'AB.1.5'] },
  'AB.1.2': {
    more: [
      'Common ajnas include Rast (with a half-flat 3rd), Bayati (half-flat 2nd), Hijaz (augmented 2nd), Nahawand (minor) and Ajam (major). Combining a lower and an upper jins gives a maqam: for example, Hijaz on D plus Nahawand on G gives maqam Hijaz.',
      'On guitar, learn the ajnas without quarter tones first (Hijaz, Nahawand, Ajam, Kurd) as four-note shapes on one string. Then combine them in different orders to build scales and notice how each combination changes the mood.',
    ], summary: 'A jins (plural ajnas) is a 3–5 note building block (Rast, Bayati, Hijaz, Nahawand, Kurd, Saba). A maqam joins a lower and an upper jins.', keyPoints: ['3–5 note cells.'], diagrams: [{ type: 'table', head: ['Jins', 'Intervals (approx.)', 'Western approximation'], rows: [['Ajam', 'W W H', 'Major tetrachord'], ['Nahawand', 'W H W', 'Minor tetrachord'], ['Kurd', 'H W W', 'Phrygian tetrachord'], ['Hijaz', 'H +1½ H', 'Phrygian dominant'], ['Rast', 'W ¾ ¾', 'Needs quarter tones'], ['Bayati', '¾ ¾ W', 'Needs quarter tones']], caption: 'Common ajnas.' }], related: ['AB.1.1', 'F.1.5'] },
  'AB.1.3': {
    more: [
      'Turkish theory divides the whole tone into nine commas, allowing several kinds of semitones and microtonal steps that are written with special accidentals. Makams also have defined seyir (melodic paths), ascending, descending or both.',
      'On guitar, Turkish makam requires microtonal frets or a fretless instrument for authenticity, but you can explore makams like Hicaz and Nihavend on a standard guitar to learn their phrasing.',
    ], summary: 'Turkish makam theory divides the whole tone into 9 commas, giving many microtonal shades; makams have characteristic seyir (melodic paths).', keyPoints: ['9 commas per tone.', 'Seyir.'], related: ['AB.1.1'] },
  'AB.1.4': {
    more: [
      'The radif is a large collection of traditional melodies (gushehs) that musicians memorise and use as the basis for improvisation. Each dastgah is a journey through several gushehs, moving through different notes and moods.',
      'On guitar, listen to Persian tar or setar recordings and imitate the phrasing with slides and trills. Dastgah Shur and Homayoun are good starting points.',
    ], summary: 'Persian classical music uses 12 dastgahs (modal systems) whose melodies (gushehs) are collected in the radif, learned by heart.', keyPoints: ['Dastgah and radif.'], related: ['F.5.7'] },
  'AB.1.5': {
    more: [
      'Quarter tones give Arabic melodies their distinctive colour. The half-flat third in maqam Rast sits between major and minor, sounding neither happy nor sad but uniquely expressive. Exact intonation varies by region and performer.',
      'On guitar, approximate a half-flat note by bending a semitone below up halfway, or use a fretless guitar. Practise against a drone and listen carefully to recordings.',
    ], summary: 'Arabic music uses neutral intervals (roughly quarter tones), e.g. the "half-flat" E in maqam Rast, sitting between E♭ and E.', keyPoints: ['Neutral 3rds and 2nds.'], related: ['Z.1.10'] },
  'AB.1.6': {
    more: [
      'Common iqa’at include Maqsum (8 beats: dum tak – tak dum – tak –), Baladi, Saidi, Wahda and Samai Thaqil (10/8). Percussionists decorate the basic dum and tak pattern with fills.',
      'On guitar, practise strumming or tapping the Maqsum rhythm, using a bass note for dum and a muted strum for tak, and play maqam melodies over it.',
    ], summary: 'Iqa’at are Arabic rhythmic modes made of dum (low) and tak (high) strokes, e.g. Maqsum (4/4), Saidi, Wahda, Samai (10/8).', keyPoints: ['Dum and tak.'], diagrams: [{ type: 'table', head: ['Beat', '1', '&', '2', '&', '3', '&', '4', '&'], rows: [['Maqsum', 'Dum', 'Tak', '', 'Tak', 'Dum', '', 'Tak', '']], caption: 'Maqsum rhythm.' }], related: ['C.3.9'], links: [LOOP] },
  'AB.1.7': {
    more: [
      'Freygish is the same as Phrygian dominant, giving klezmer its distinctive, emotional sound. Misheberakh is similar to Ukrainian Dorian (Dorian with a raised 4th). Klezmer melodies use ornaments such as krekhts (sobs) and trills.',
      'On guitar, play D Freygish (D E♭ F♯ G A B♭ C) over a D drone or a D–Cm chord vamp, and add slides and grace notes.',
    ], summary: 'Klezmer uses modes such as Freygish (Phrygian dominant) and Misheberakh (Dorian ♯4), with crying ornaments.', keyPoints: ['Freygish.', 'Misheberakh.'], related: ['G.3.4', 'G.3.5'], links: [sc('phrygian-dom', 'D', 'Freygish on D')] },
  'AB.1.8': {
    more: [
      'Qawwali performances build intensity gradually, with repeated phrases, handclaps and improvised vocal passages, aiming to bring listeners to spiritual ecstasy. The harmonium and tabla accompany the singers.',
      'On guitar, listen to Nusrat Fateh Ali Khan and practise accompanying a qawwali-style melody with Keherwa strumming and simple drones.',
    ], summary: 'Qawwali is Sufi devotional music from South Asia (Nusrat Fateh Ali Khan), with lead and chorus singers, harmonium, tabla and handclaps building to ecstatic climaxes.', keyPoints: ['Sufi devotion.', 'Call and response.'], related: ['AA.4.7'] },

  // ── AB.2 Africa and the Americas ────────────────────────────
  'AB.2.1': {
    more: [
      'In 3-against-2, one rhythm divides a cycle into three and another into two, and both repeat together. Many African traditions layer several such patterns so that listeners can hear the music in different ways.',
      'On guitar, play a pattern in groups of three eighth notes while tapping your foot in groups of two. When you can keep both steady, try switching your attention between them.',
    ], summary: 'Sub-Saharan African music layers several rhythms in different groupings (3 against 2, 4 against 3) to create polyrhythm and cross-rhythm.', keyPoints: ['Layered cycles.'], related: ['C.4.9', 'C.4.11'] },
  'AB.2.2': {
    more: [
      'The 12-pulse standard bell pattern (x-x-xx-x-x-x) appears across West and Central Africa and in Afro-Cuban music. It acts as a reference for all other parts.',
      'On guitar, play the bell pattern on a muted string, then improvise a melody that fits around it.',
    ], summary: 'A timeline (often played on a bell) is a fixed asymmetric pattern that orients all other parts, like the 12-pulse standard bell pattern.', keyPoints: ['Bell pattern guides the ensemble.'], diagrams: [{ type: 'rhythm', grid: 'x-x-xx-x-x-x', caption: 'The standard 12-pulse bell pattern.' }], related: ['C.4.16'], links: [LOOP] },
  'AB.2.3': {
    more: [
      'Hocket divides a melody between several players, each playing only some notes. The result is a single line that no one plays alone, found in African, Indonesian and medieval European music.',
      'On guitar, with a friend, split a melody so each plays alternate notes, or use the looper to record two interlocking parts.',
    ], summary: 'Interlocking parts (hocket) split a melody between players, each playing only some notes, which combine into one line.', keyPoints: ['Shared melody.'], related: ['AB.2.8'] },
  'AB.2.4': {
    more: [
      'Clave organises the rhythm of son, salsa and rumba: every instrument’s part must fit with it. Playing “against” the clave is considered a serious error.',
      'On guitar, play a montuno or tumbao pattern aligned with 2-3 son clave.',
    ], summary: 'Afro-Cuban music (son, rumba, mambo, salsa) is organised by the clave pattern, with tumbao bass and montuno piano.', keyPoints: ['Clave-based.'], related: ['C.4.16', 'X.1.17'] },
  'AB.2.5': {
    more: [
      'Samba features a strong surdo pulse and syncopated tamborim; bossa nova softens it with jazz chords; choro is an instrumental style with virtuosic melodies.',
      'On guitar, learn a basic samba and bossa nova pattern and a simple choro melody.',
    ], summary: 'Brazilian music: samba (Rio, 2/4, percussion-led), bossa nova (cool jazz harmony, gentle guitar), choro (virtuosic instrumental, 19th-century origin).', keyPoints: ['Samba, bossa, choro.'], related: ['C.4.31', 'V.2.17'] },
  'AB.2.6': {
    more: [
      'Highlife guitar uses clean, bright, interlocking lines, while soukous features fast, high-pitched melodic lines over danceable grooves.',
      'On guitar, practise highlife-style arpeggios and soukous runs on the high strings.',
    ], summary: 'Highlife (Ghana) and soukous (Congo) feature bright, interlocking guitar lines in high positions over dance grooves.', keyPoints: ['Bright interlocking guitars.'], related: ['AB.2.3'] },
  'AB.2.7': {
    more: [
      'Afrobeat songs are long, with layered grooves and horn sections. Guitars play short, interlocking patterns.',
      'On guitar, practise a muted, percussive single-note pattern over a funk groove.',
    ], summary: 'Afrobeat (Fela Kuti, 1970s Lagos) fuses highlife, funk and jazz with long grooves, horns and political lyrics.', keyPoints: ['Fela Kuti.'], related: ['C.4.30'] },
  'AB.2.8': {
    more: [
      'Mbira music uses cyclical patterns where the left and right thumbs interlock, creating complex melodies from simple parts.',
      'On guitar, imitate mbira patterns by playing alternating notes on two strings with fingerpicking.',
    ], summary: 'The mbira (thumb piano) of the Shona people of Zimbabwe plays cyclic, interlocking patterns between two parts (kushaura and kutsinhira).', keyPoints: ['Interlocking cycles.'], related: ['AB.2.3'] },

  // ── AB.3 East and Southeast Asia ────────────────────────────
  'AB.3.1': {
    more: [
      'Gongche notation uses Chinese characters for pitches and was widely used for instrumental and operatic music. The five-note scale can be rotated to form five modes, each beginning on a different note.',
      'On guitar, play the major pentatonic and its rotations, and listen to Chinese folk melodies to hear the characteristic ornamentation and phrasing.',
    ], summary: 'Chinese music is often pentatonic (gong, shang, jue, zhi, yu ≈ 1 2 3 5 6); gongche notation uses characters for pitches.', keyPoints: ['Pentatonic modes.'], related: ['F.3.8'], links: [sc('major-pent', 'C', 'Pentatonic on the fretboard')] },
  'AB.3.2': {
    more: [
      'The concept of ma, meaningful space or silence, is central to Japanese music. Gagaku, the ancient court music, uses slow tempos and sustained sounds. Shakuhachi and koto music emphasise tone colour and space.',
      'On guitar, play the in scale (E F A B C) slowly, leaving silences between phrases, and let notes ring.',
    ], summary: 'Japanese traditional music uses In and Yo scales, values ma (meaningful silence), and includes gagaku (court music).', keyPoints: ['In/Yo scales.', 'Ma = space.'], related: ['F.3.5'], links: [sc('in-sen', 'E', 'In-sen scale')] },
  'AB.3.3': {
    more: [
      'Gamelan instruments are tuned in pairs slightly apart, creating a shimmering effect called ombak. Each gamelan has its own tuning, so slendro and pelog vary between ensembles.',
      'On guitar, approximate pelog with the scale E F G B C, and play interlocking patterns with a looper.',
    ], summary: 'Javanese and Balinese gamelan use two tuning systems: slendro (5 roughly equal steps) and pelog (7 unequal steps, 5 often used), which differ between ensembles.', keyPoints: ['Slendro and pelog.'], related: ['Z.1.12'], links: [sc('pelog', 'C', 'Pelog approximation')] },
  'AB.3.4': {
    more: [
      'Jangdan cycles underpin Korean folk and traditional music, often in compound meters with a characteristic swing.',
      'On guitar, practise strumming in 12/8 and 9/8 to imitate jangdan rhythms.',
    ], summary: 'Korean jangdan are rhythmic cycles (e.g. semachi, gutgeori) played on the janggu drum, often in compound triple feel.', keyPoints: ['Cyclic rhythms.'], related: ['AA.3.1'] },
  'AB.3.5': {
    more: [
      'The guqin is associated with scholars and philosophy, and its music is slow and meditative, emphasising subtle timbres and slides.',
      'On guitar, use slides, harmonics and gentle plucking to imitate guqin sounds.',
    ], summary: 'The guqin is a seven-string Chinese zither; its tablature notation describes finger actions rather than pitches.', keyPoints: ['Action-based tablature.'], related: ['B.2.18'] },
  'AB.3.6': {
    more: [
      'The seven-tone equal temperament gives Thai music a unique sound, with intervals between Western ones.',
      'On guitar, listen to Thai music and experiment with pentatonic melodies.',
    ], summary: 'Thai music traditionally uses a 7-tone roughly equal tuning; much Southeast Asian music is pentatonic and heterophonic.', keyPoints: ['7-TET-like tuning.'], related: ['U.1.5'] },

  // ── AB.4 Europe and the Americas ────────────────────────────
  'AB.4.1': {
    more: [
      'Flamenco palos (styles) include soleá, bulerías, alegrías and seguiriyas, each with its own compás, mood and tempo. Guitarists accompany singers and dancers with rasgueado, picado and falsetas.',
      'On guitar, practise the 12-beat compás of soleá, accenting 3, 6, 8, 10 and 12, and play the Andalusian cadence (Am–G–F–E) in its rhythm.',
    ],
    summary: 'Flamenco is organised by compás (rhythmic cycles, often 12 beats with accents on 3, 6, 8, 10, 12) and palos (styles: soleá, bulerías, alegrías). Harmony favours the Phrygian mode and the Andalusian cadence.',
    keyPoints: ['12-beat compás.', 'Phrygian, Andalusian cadence.'],
    diagrams: [{ type: 'table', head: ['Beat', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], rows: [['Soleá accents', '', '', 'X', '', '', 'X', '', 'X', '', 'X', '', 'X']], caption: 'The 12-beat soleá compás.' }],
    related: ['L.2.4', 'G.1.3'],
    links: [sc('phrygian-dom', 'E', 'E Phrygian dominant')],
  },
  'AB.4.2': {
    more: [
      'Celtic tunes are usually in binary form (AABB), with jigs in 6/8, reels in 4/4 and hornpipes with a dotted feel. Melodies use ornaments such as cuts, taps and rolls.',
      'On guitar, learn a simple jig and reel and accompany them with DADGAD chords.',
    ], summary: 'Celtic music uses modes (Ionian, Mixolydian, Dorian, Aeolian), dance tunes in jig (6/8) and reel (4/4) time, and drones.', keyPoints: ['Modes.', 'Jigs and reels.'], diagrams: [{ type: 'strum', pattern: '6/8 D U D D U D', caption: 'Jig feel in 6/8.' }], related: ['AB.4.7', 'G.1.5'] },
  'AB.4.3': {
    more: [
      'Balkan dances use asymmetric meters like 7/8 and 11/8, creating a lively, uneven pulse that is natural to local musicians.',
      'On guitar, practise strumming 7/8 (3+2+2) and 9/8 (2+2+2+3) patterns.',
    ], summary: 'Balkan folk music uses additive (aksak) meters: 7/8, 9/8, 11/8 grouped in 2s and 3s.', keyPoints: ['Aksak meters.'], related: ['C.3.9'], links: [{ label: 'Practise odd meters', to: '/metronome' }] },
  'AB.4.4': {
    more: [
      'Bluegrass guitar features fast flatpicking, bass runs and crosspicking. The guitar provides rhythm with a strong “boom-chuck” pattern.',
      'On guitar, practise bass runs and a simple fiddle tune with alternate picking.',
    ], summary: 'Bluegrass (Bill Monroe, 1940s) uses acoustic string bands, fast tempos, Travis-style and flatpicking guitar, and the G-run; Appalachian music preserves older ballads and fiddle tunes.', keyPoints: ['Flatpicking.', 'G-run.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|------------0---|\nD|--------0-2-----|\nA|--0-2-3---------|\nE|3---------------|', caption: 'A G-major run in bluegrass style (original example).', perBeat: 4, beatsPerBar: 2 }], related: ['X.1.15'] },
  'AB.4.5': {
    more: [
      'Tango combines European and African influences, with dramatic rhythms and the bandoneón’s distinctive sound. Astor Piazzolla modernised it with jazz and classical elements.',
      'On guitar, practise a tango rhythm with strong accents.',
    ], summary: 'Tango (Buenos Aires, late 19th century) has a dramatic 2/4 or 4/4 rhythm, minor keys and the bandoneón.', keyPoints: ['Argentine dance.'], related: ['C.4.17'] },
  'AB.4.6': {
    more: [
      'Slack-key guitar features fingerstyle playing with open tunings, often with a steady bass and melody.',
      'On guitar, tune to Taro Patch and play a simple fingerstyle pattern.',
    ], summary: 'Hawaiian slack-key guitar (kī hō‘alu) uses open tunings and fingerstyle patterns with a steady thumb bass.', keyPoints: ['Open tunings, thumb bass.'], related: ['W.1.12'] },
  'AB.4.7': {
    more: [
      'Irish ornaments decorate melodies and add rhythmic emphasis. Rolls combine cuts and taps around a note.',
      'On guitar, practise cuts and taps with hammer-ons and pull-offs.',
    ], summary: 'Irish ornaments: cuts (quick upper grace note), taps (quick lower note), rolls (note–cut–note–tap–note).', keyPoints: ['Cuts, taps, rolls.'], related: ['D.3.2'] },
  'AB.4.8': {
    more: [
      'Fado expresses longing and melancholy, with expressive vocals and intricate guitar accompaniment.',
      'On guitar, learn a fado accompaniment pattern in a minor key.',
    ], summary: 'Fado is Portuguese song of longing (saudade), accompanied by the Portuguese guitar and classical guitar.', keyPoints: ['Saudade.'], related: ['AB.4.9'] },
  'AB.4.9': {
    more: [
      'Rebetiko uses modes called dromoi, similar to Middle Eastern scales, and is associated with urban life and hardship.',
      'On guitar, play a dromos like Hijaz over a drone.',
    ], summary: 'Rebetiko is Greek urban folk music (early 20th century) with bouzouki and dromoi (modes similar to maqams).', keyPoints: ['Bouzouki, dromoi.'], related: ['AB.1.1'] },
  'AB.4.10': {
    more: [
      'Mariachi features festive and romantic songs with rich harmonies and lively rhythms.',
      'On guitar, practise a mariachi strumming pattern in 3/4 or 6/8.',
    ], summary: 'Mariachi (Mexico) combines violins, trumpets, guitar, vihuela and guitarrón, often in 3/4 and 6/8 with hemiola.', keyPoints: ['Hemiola.'], related: ['C.4.10'] },
  'AB.4.11': {
    more: [
      'Andean music uses pentatonic melodies and distinctive instruments like panpipes and charango.',
      'On guitar, play pentatonic melodies and strum in a huayno rhythm.',
    ], summary: 'Andean music uses pentatonic melodies, panpipes (siku), quena flute and charango (small 10-string guitar).', keyPoints: ['Pentatonic, charango.'], related: ['AB.3.1'] },
} satisfies DeepeningMap
