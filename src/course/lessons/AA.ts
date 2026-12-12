import type { DeepeningMap } from '../explanations'

// Section AA · Indian classical music: deep lessons (merged on top of explanations/AA.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const TUNER = { label: 'Check your intonation with the tuner', to: '/tuner' }

export default {
  // ── AA.1 Foundations ────────────────────────────────────────
  'AA.1.1': {
    more: [
      'Ancient texts such as the Natyashastra (attributed to Bharata, roughly 200 BCE–200 CE) and later the Sangita Ratnakara (13th century) describe the shrutis and how notes are placed among them. Nāda is divided into āhata (struck, audible sound) and anāhata (unstruck, inner sound), linking music with spiritual practice.',
      'For a guitarist, the practical meaning of shruti is careful intonation: the same svara may be pitched slightly differently in different ragas. Practising slowly against a drone and adjusting notes by ear trains this sensitivity.',
    ], summary: 'Nāda is musical sound (from the Sanskrit for resonance); shruti is the smallest audible pitch step, with 22 shrutis per octave in classical theory.', keyPoints: ['Nāda = musical sound.', '22 shrutis.'], related: ['Z.1.13', 'AA.1.2'] },
  'AA.1.2': {
    more: [
      'Each svara has a full name and an associated character in traditional texts, and singers learn them through sargam: singing the note names while practising scales and phrases. Unlike Western fixed notes, Sa can be any pitch; the performer chooses it to suit voice or instrument.',
      'On guitar, choose a Sa (for example the open D or E string) and sing Sa Re Ga Ma Pa Dha Ni Sa while playing the major scale from it. This movable-do approach links your ear and fretboard.',
    ],
    summary: 'The seven svaras are Sa Re Ga Ma Pa Dha Ni, the Indian equivalent of do re mi with Sa as a movable tonic.',
    keyPoints: ['Seven svaras.', 'Sa = tonic.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'Sa'], caption: 'Shuddha svaras with Sa = C (Bilawal thaat).' }],
    related: ['B.1.11', 'AA.1.3'],
  },
  'AA.1.3': {
    more: [
      'With the shuddha, komal and tivra forms, there are twelve svaras in the octave, matching the twelve semitones of Western music. Ragas choose from these twelve, often using both forms of a note in different phrases (for example both Ni and komal Ni in Khamaj).',
      'On guitar, practise naming each fret relative to Sa: from Sa on the 5th fret of the low E (A), komal Re is the 6th fret, shuddha Re the 7th, and so on. Use the fretboard game to drill this.',
    ], summary: 'Shuddha = natural; komal = flattened (Re, Ga, Dha, Ni); tivra = sharpened (only Ma). Together they give 12 notes.', keyPoints: ['Komal Re Ga Dha Ni.', 'Tivra Ma.'], related: ['AA.1.2', 'AA.1.5'] },
  'AA.1.4': {
    more: [
      'Notation marks registers with dots: a dot below a svara for mandra, a dot above for taar. Most raga performances begin by exploring the middle register, descend into mandra and then gradually rise to taar saptak as the performance builds.',
      'On guitar, the three saptaks span roughly the low strings, middle strings and high strings. Practise a raga phrase in all three registers to build range and a sense of shape.',
    ], summary: 'Saptak means octave: mandra (low), madhya (middle) and taar (high). Notation marks mandra with a dot below and taar with a dot above.', keyPoints: ['Low, middle, high octave.'], related: ['AA.1.2'] },
  'AA.1.5': {
    more: [
      'Because Sa and Pa never change, they act as the anchor of every raga and are the notes sounded by the tanpura. All other svaras are heard in relation to them, which is why intonation against Sa–Pa is so important.',
      'On guitar, tune a drone to Sa and Pa (for example open D and A strings) and practise each svara against it, listening for consonance and colour.',
    ], summary: 'Sa and Pa are achal (immovable): never komal or tivra. They are the drone notes of the tanpura.', keyPoints: ['Sa and Pa fixed.'], related: ['AA.6.5'] },
  'AA.1.6': {
    more: [
      'Alankars train fluency, accuracy and familiarity with the raga’s notes, and they are the first exercises given to Indian music students. They are practised in different speeds and with different note groupings.',
      'On guitar, play alankars on one string and across strings in the major scale (Bilawal) and then in other thaats. They are an excellent technical warm-up that also builds musical vocabulary.',
    ],
    summary: 'Alankars (paltas) are pattern exercises on svaras, e.g. Sa Re Ga, Re Ga Ma, Ga Ma Pa… They build fluency, intonation and speed, like guitar sequences.',
    keyPoints: ['Sequenced patterns.'],
    diagrams: [{ type: 'tab', tab: 'e|------------------|\nB|------------------|\nG|------------------|\nD|----------------5-|\nA|3-5-7-5-7-8-7-8---|\nE|------------------|', caption: 'Alankar "Sa Re Ga, Re Ga Ma, Ga Ma Pa" with Sa = C (original adaptation).', perBeat: 3, beatsPerBar: 3 }],
    related: ['S.1.7'],
    links: [{ label: 'Sequence practice', to: '/practice' }],
  },

  // ── AA.2 Raga ───────────────────────────────────────────────
  'AA.2.1': {
    more: [
      'Beyond the notes, a raga includes characteristic phrases, important notes (vadi, samvadi), typical ornaments, a mood (rasa) and sometimes a time of day. Performers improvise within these rules, so two performances of the same raga can be very different yet recognisably the same raga.',
      'On guitar, start learning a raga by memorising its aaroh, avaroh and pakad, then improvise slowly over a drone, returning often to the pakad phrase.',
    ], summary: 'A raga is a melodic framework: a set of notes, ascending and descending rules, characteristic phrases, emphasised notes, ornaments, a mood and often a time of day.', keyPoints: ['More than a scale.', 'Phrases, mood, time.'], related: ['AA.2.14', 'AA.2.4'] },
  'AA.2.2': {
    more: [
      'Bhatkhande travelled across India collecting compositions and systematised Hindustani theory, publishing notation and textbooks used to this day. His thaat system simplified classification, although some ragas do not fit neatly into any thaat.',
      'For guitarists, thaats are a convenient bridge to Western modes and scales, making it easy to find the notes of a raga on the fretboard.',
    ], summary: 'V. N. Bhatkhande (early 20th c.) classified Hindustani ragas into 10 thaats (parent scales) of seven notes each.', keyPoints: ['10 parent scales.'], related: ['AA.2.3'] },
  'AA.2.3': {
    more: [
      'Asavari corresponds to Aeolian (komal Ga, Dha, Ni), Bhairavi to Phrygian (all four komal notes), Bhairav to the double harmonic major, Poorvi and Marwa have tivra Ma with komal Re, and Todi has komal Re, Ga, Dha with tivra Ma.',
      'On guitar, play each thaat from the same Sa over a drone and listen to how each changes the mood. This exercise is like playing the Western modes in parallel.',
    ],
    summary: 'The 10 thaats with Western equivalents: Bilawal (Ionian), Kalyan (Lydian), Khamaj (Mixolydian), Kafi (Dorian), Asavari (Aeolian), Bhairavi (Phrygian), Bhairav (double harmonic), Poorvi, Marwa and Todi (with ♭2 and ♯4).',
    keyPoints: ['Ten parent scales.'],
    diagrams: [{ type: 'table', head: ['Thaat', 'Degrees', 'Western'], rows: [['Bilawal', '1 2 3 4 5 6 7', 'Ionian'], ['Kalyan', '1 2 3 ♯4 5 6 7', 'Lydian'], ['Khamaj', '1 2 3 4 5 6 ♭7', 'Mixolydian'], ['Kafi', '1 2 ♭3 4 5 6 ♭7', 'Dorian'], ['Asavari', '1 2 ♭3 4 5 ♭6 ♭7', 'Aeolian'], ['Bhairavi', '1 ♭2 ♭3 4 5 ♭6 ♭7', 'Phrygian'], ['Bhairav', '1 ♭2 3 4 5 ♭6 7', 'Double harmonic'], ['Poorvi', '1 ♭2 3 ♯4 5 ♭6 7', '—'], ['Marwa', '1 ♭2 3 ♯4 5 6 7', '—'], ['Todi', '1 ♭2 ♭3 ♯4 5 ♭6 7', '—']], caption: 'The 10 thaats.' }],
    related: ['AA.2.2', 'AA.6.2'],
  },
  'AA.2.4': {
    more: [
      'Different aaroh and avaroh give ragas their shape: for example, a raga might omit Re in ascent but include it in descent, or use a zig-zag (vakra) movement. These rules are as important as the note set.',
      'On guitar, practise the aaroh and avaroh of a raga slowly, paying attention to omitted notes and the order of notes.',
    ], summary: 'Aaroh is the ascending line of a raga and avaroh the descending; they can differ (notes skipped or ornamented differently).', keyPoints: ['Up and down can differ.'], related: ['AA.2.7'] },
  'AA.2.5': {
    more: [
      'The vadi and samvadi are usually a 4th or 5th apart, and their placement suggests whether the raga emphasises the lower or upper half of the octave (purvang or uttarang).',
      'On guitar, when improvising, linger on the vadi and samvadi, using them as resting points.',
    ], summary: 'Vadi is the most important note of a raga and samvadi the second, usually a 4th or 5th apart.', keyPoints: ['Main and second notes.'], related: ['AA.2.6'] },
  'AA.2.6': {
    more: [
      'The pakad helps listeners and performers identify the raga quickly, while the chalan describes its typical movement. Learning these is essential to playing a raga convincingly.',
      'On guitar, memorise the pakad of a raga and use it as a recurring motif in improvisation.',
    ], summary: 'Pakad is a short catch phrase that identifies a raga; chalan is its typical melodic movement.', keyPoints: ['Identifying phrase.'], related: ['AA.2.5'] },
  'AA.2.7': {
    more: [
      'Ragas can have different jati in ascent and descent, such as audav-sampurna (5 up, 7 down). The number of notes affects the raga’s character and phrasing.',
      'On guitar, compare a pentatonic raga like Bhupali with a sampurna raga like Yaman.',
    ], summary: 'Jati counts notes: audav (5), shadav (6), sampurna (7), and combinations like audav-sampurna (5 up, 7 down).', keyPoints: ['5, 6, 7 notes.'], related: ['AA.2.4'] },
  'AA.2.8': {
    more: [
      'The time theory connects ragas with the natural cycle of the day and the seasons, reflecting moods associated with different times. Though not always followed strictly today, it remains a part of tradition.',
      'On guitar, try playing dawn ragas like Bhairav in the morning and evening ragas like Yaman at night to feel their mood.',
    ], summary: 'Raga samay assigns ragas to times of day (Bhairav at dawn, Yaman in the evening, Darbari late at night).', keyPoints: ['Ragas by time of day.'], related: ['AA.2.9'] },
  'AA.2.9': {
    more: [
      'Rasa theory comes from ancient Indian aesthetics, describing emotional states evoked by art. Each raga is associated with particular rasas, guiding the performer’s expression.',
      'On guitar, choose a raga and think about its mood as you play, adjusting tone and phrasing.',
    ], summary: 'Rasa is the emotional flavour a raga evokes (devotion, love, longing, heroism, peace).', keyPoints: ['Emotional essence.'], related: ['AA.2.8'] },
  'AA.2.10': {
    more: [
      'Gamakas and meend give Indian music its fluid, vocal quality. They are essential to each raga’s identity and are learned by listening and imitation.',
      'On guitar, use slides and bends to imitate meend and gamaka, practising slowly over a drone.',
    ], summary: 'Gamaka is ornamentation (oscillations, slides); meend is a smooth glide between notes, essential to raga identity.', keyPoints: ['Ornaments and glides.'], related: ['AA.6.3'] },
  'AA.2.11': {
    more: [
      'These ornaments are especially important in light classical, thumri and film singing, where they add sparkle and emotion to a phrase. Kan svar is a very short touch of a neighbouring note before the main note; murki is a quick turn of two or three notes; khatka is stronger and more emphatic.',
      'On guitar, imitate kan svar with a quick hammer-on or slide from the note above or below, murki with a fast hammer-on/pull-off group, and khatka with a crisp trill-like figure. Practise them slowly first so each note is clear.',
    ], summary: 'Murki is a fast ornamental cluster, khatka a quick turn, kan svar a grace note touched before the main note.', keyPoints: ['Fast ornaments.'], related: ['AA.2.10', 'D.3.2'] },
  'AA.2.12': {
    more: [
      'Yaman uses all shuddha notes except tivra Ma and is usually performed in the early evening; Bhupali (Sa Re Ga Pa Dha) is a bright pentatonic raga; Bhairav, with komal Re and Dha, is a solemn dawn raga; Kafi, with komal Ga and Ni, has a folk-like warmth; Durga (Sa Re Ma Pa Dha) is a gentle pentatonic raga.',
      'On guitar, choose Sa on the open D string with a D drone. Learn each raga’s aaroh, avaroh and pakad, then improvise short phrases. Yaman and Bhupali are especially guitar-friendly because many notes fall on open strings in D.',
    ], summary: 'Beginner ragas: Yaman (Kalyan, evening), Bhupali (pentatonic), Bhairav (morning), Kafi (Dorian-like), Durga (pentatonic).', keyPoints: ['Start with Yaman and Bhupali.'], related: ['AA.6.2'], links: [sc('lydian', 'C', 'Yaman ≈ Lydian'), sc('major-pent', 'C', 'Bhupali ≈ major pentatonic')] },
  'AA.2.13': {
    more: [
      'A raga’s ang is a recognisable movement shared by a family: Kanada ang has a characteristic oblique movement around komal Ga, Malhar ang has a special phrase linking Ma, Re and Pa, Sarang ang emphasises Re and Pa. Knowing the ang helps you recognise related ragas quickly.',
      'On guitar, compare two ragas of one family, such as Darbari Kanada and Adana, and notice the shared characteristic phrase. Learning families instead of isolated ragas makes the system easier to remember.',
    ], summary: 'Raga families (ang) group ragas sharing characteristic phrases, like Kanada ang or Malhar ang.', keyPoints: ['Shared phrase families.'], related: ['AA.2.6'] },
  'AA.2.14': {
    more: [
      'Bhupali and Deshkar use the same five notes but emphasise different notes and move differently: Bhupali centres on Ga and the lower half, while Deshkar emphasises Dha and the upper half and avoids certain phrases. The mood changes completely.',
      'On guitar, play the same five notes with Bhupali’s pakad and then with Deshkar’s. This exercise shows why learning ragas requires listening to phrases, not only memorising scales.',
    ], summary: 'A raga is more than a scale: two ragas with the same notes (Bhupali and Deshkar) differ in emphasis, phrases and ornaments.', keyPoints: ['Same notes ≠ same raga.'], related: ['AA.2.1'] },
  'AA.2.15': {
    more: [
      'Bihag is a romantic night raga with both Ma forms, Desh has a monsoon mood with komal Ni in descent, Bageshree a tender late-night feel, Malkauns a deep pentatonic sound (komal Ga, Dha, Ni, no Re or Pa), Darbari a grave, majestic Kanada raga, Todi an intense morning raga, and Marwa a restless sunset raga.',
      'On guitar, choose one raga at a time and listen to several recordings before playing it. Note its main phrases and slow ornaments, then transfer them to the fretboard over a drone.',
    ], summary: 'Important ragas: Bihag, Desh, Bageshree, Malkauns (pentatonic, night), Darbari (grave, late night), Todi (morning), Marwa (sunset).', keyPoints: ['Core repertoire.'], related: ['AA.2.3'] },
  'AA.2.16': {
    more: [
      'Film composers such as Naushad, Madan Mohan, Shankar–Jaikishan and later A.R. Rahman used ragas to give songs emotional depth. Listeners may not know the raga’s name but respond to its mood.',
      'On guitar, learning raga-based film songs is a friendly path into Indian classical music: you already know the melody, and the raga explains its notes and phrasing. Try identifying the raga of songs you know.',
    ], summary: 'Many Bollywood songs are based on ragas (Yaman, Bhairavi, Darbari, Pahadi), giving classical colour to film music.', keyPoints: ['Ragas in film songs.'], related: ['X.1.22'] },

  // ── AA.3 Tala ───────────────────────────────────────────────
  'AA.3.1': {
    more: [
      'In Teentaal, the 16 matras are grouped 4+4+4+4: tali (clap) on beats 1, 5 and 13, and khali (wave) on beat 9. Sam is marked with an X in notation and khali with a 0. Musicians always know where sam is, because phrases and improvisations aim to land there.',
      'On guitar, count Teentaal while strumming: accent beat 1 strongly, play lighter on beat 9 (khali), and feel the cycle as a circle rather than a line of bars.',
    ],
    summary: 'Tala is the rhythmic cycle: matra = beat, vibhag = section, sam = first beat (strongest), tali = clap, khali = wave (empty section).',
    keyPoints: ['Cycle of matras.', 'Sam, tali, khali.'],
    diagrams: [{ type: 'table', head: ['Teentaal', 'Vibhag 1', 'Vibhag 2', 'Vibhag 3', 'Vibhag 4'], rows: [['Matras', '1–4', '5–8', '9–12', '13–16'], ['Gesture', 'Sam (X)', 'Tali (2)', 'Khali (0)', 'Tali (3)']], caption: 'Teentaal: 16 beats in 4 sections.' }],
    related: ['AA.3.2'],
  },
  'AA.3.2': {
    more: [
      'Teentaal is used for most instrumental and vocal compositions; Ektaal is common in slow khayal; Jhaptaal and Rupak have asymmetric groupings; Dadra (6 beats) and Keherwa (8 beats) are used in light, folk and film music. Each tala also has a typical tempo range and mood.',
      'On guitar, practise strumming patterns for Dadra (3+3) and Keherwa (4+4), then count Rupak (3+2+2) and Jhaptaal (2+3+2+3) to feel their asymmetry.',
    ], summary: 'Common talas: Teentaal (16 = 4+4+4+4), Ektaal (12), Jhaptaal (10 = 2+3+2+3), Rupak (7 = 3+2+2), Dadra (6 = 3+3), Keherwa (8 = 4+4).', keyPoints: ['16, 12, 10, 7, 6, 8 beats.'], related: ['AA.3.1', 'AA.3.7'], links: [{ label: 'Practise cycles with the metronome', to: '/metronome' }] },
  'AA.3.3': {
    more: [
      'Many performances move from vilambit to madhya to drut, building excitement. In vilambit khayal, a single cycle of Ektaal can last over a minute, giving singers space for long, detailed phrases.',
      'On guitar, play a raga phrase at three tempos with a metronome or tabla app. Notice how slow tempos invite ornaments and fast tempos invite rhythmic patterns.',
    ], summary: 'Laya is tempo: vilambit (slow), madhya (medium), drut (fast).', keyPoints: ['Slow, medium, fast.'], related: ['C.2.2'] },
  'AA.3.4': {
    more: [
      'Each bol represents a stroke on the tabla: “dha” combines bass and treble drums, “ta” or “na” is a treble stroke. Teentaal’s theka is: dha dhin dhin dha | dha dhin dhin dha | dha tin tin ta | ta dhin dhin dha.',
      'On guitar, speak the theka while strumming, using a fuller strum for “dha” and a lighter or muted stroke for “ta”. This helps you feel the tala as a tabla player does.',
    ], summary: 'Theka is the basic tabla pattern of a tala, written in bols (syllables like dha, dhin, na, tin, ta).', keyPoints: ['Tabla syllables.'], related: ['AA.3.1'] },
  'AA.3.5': {
    more: [
      'A tihai can be short (a few beats) or long and elaborate, but its three repetitions must be calculated so the final note lands precisely on sam. Musicians use tihais to end improvisations dramatically.',
      'On guitar, compose a simple tihai in Keherwa: a 2-beat phrase plus a 1-beat gap, repeated three times, adjusted to land on beat 1. Count carefully and practise with a metronome.',
    ], summary: 'A tihai is a phrase played three times so the last note lands exactly on sam: a signature ending.', keyPoints: ['×3, lands on sam.'], related: ['AA.3.6'] },
  'AA.3.6': {
    more: [
      'Layakari includes playing at twice (dugun), three times (tigun) and four times (chaugun) the base speed, as well as more complex ratios. It shows the performer’s command of rhythm against a steady tala.',
      'On guitar, play a raga phrase at one note per beat, then two, three and four notes per beat while the drone and metronome stay steady.',
    ], summary: 'Layakari is rhythmic play: dividing the beat into 2, 3, 4 or unusual groups against the tala.', keyPoints: ['Rhythmic subdivision play.'], related: ['C.4.24'] },
  'AA.3.7': {
    more: [
      'Common strums include Keherwa (D – D U – U D U) and Dadra (D – U D U –), with accents on the first beat of each half. Teentaal strums are longer patterns with lighter strokes on the khali section.',
      'On guitar, practise these strums with simple chord progressions, then accompany songs that use them, such as many film and folk songs.',
    ],
    summary: 'On guitar, Keherwa (8) and Dadra (6) map to familiar strums: Keherwa ≈ 4/4 with a lilt, Dadra ≈ 6/8.',
    keyPoints: ['Keherwa ≈ 4/4.', 'Dadra ≈ 6/8.'],
    diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A Keherwa-style strum (8 beats).' }, { type: 'strum', pattern: '6/8 D - U D - U', caption: 'A Dadra-style strum (6 beats).' }],
    related: ['AA.3.2'],
    links: [{ label: 'Strumming practice', to: '/practice' }],
  },

  // ── AA.4 Performance ────────────────────────────────────────
  'AA.4.1': {
    more: [
      'In alap, the performer introduces the raga note by note, gradually expanding the range and revealing its characteristic phrases. Jor adds a steady pulse without tabla, and jhala brings fast, rhythmic patterns using the drone strings. These stages build the performance like a slow sunrise.',
      'On guitar, play a short alap over a drone: start around Sa, introduce one new note at a time, and use slides. Then add a pulse with repeated notes for jor, and finish with fast strumming between melody notes and an open string for jhala.',
    ], summary: 'Alap is the slow, unmetered opening exploring the raga; jor adds a pulse; jhala is the fast, rhythmic climax (especially on sitar and sarod).', keyPoints: ['Alap → jor → jhala.'], related: ['T.3.10'] },
  'AA.4.2': {
    more: [
      'The sthayi establishes the raga’s lower and middle register; the antara rises to the upper register. Singers improvise around the bandish, returning to its opening phrase (the mukhda) to meet the sam of the tala.',
      'On guitar, learn a simple bandish melody in Yaman or Bhupali and play it over a Teentaal count. Return to the mukhda after each improvisation, landing on sam.',
    ], summary: 'A bandish is a fixed composition; its sthayi (first part, lower register) and antara (second part, higher) frame improvisation.', keyPoints: ['Sthayi and antara.'], related: ['AA.4.3'] },
  'AA.4.3': {
    more: [
      'Gats are composed for plucked instruments, with strokes (da, ra) indicating picking directions. Masitkhani gats are slow, and Razakhani gats are fast. Improvisations such as todas and taans are built around the gat.',
      'On guitar, choose a simple gat, assign downstrokes to “da” and upstrokes to “ra”, and practise it slowly. Then improvise short phrases that return to the gat’s opening.',
    ], summary: 'A gat is an instrumental composition set to a tala, played with tabla after the alap.', keyPoints: ['Instrumental composition.'], related: ['AA.4.2'] },
  'AA.4.4': {
    more: [
      'Dhrupad is the oldest surviving form, with a slow, meditative alap and strict compositions. Khayal is more ornate and flexible. Thumri is lighter and romantic, emphasising lyrics and emotion. Tarana uses rhythmic syllables instead of words, often at fast tempo.',
      'On guitar, listen to examples of each form and notice differences in tempo, ornamentation and mood. Try imitating the slow, sustained style of dhrupad alap with long slides.',
    ], summary: 'Vocal forms: Dhrupad (oldest, austere), Khayal (main modern form, improvisatory), Thumri (light, romantic), Tarana (fast, syllables).', keyPoints: ['Four vocal forms.'], related: ['AA.4.8'] },
  'AA.4.5': {
    more: [
      'Taans demonstrate speed and control, ranging from straight scalar runs to complex patterns. Sargam improvisation helps listeners follow the melody and adds rhythmic interest.',
      'On guitar, practise fast scale runs within a raga using alternate picking or legato, respecting the raga’s rules for ascending and descending notes.',
    ], summary: 'Taans are fast melodic runs; sargam improvisation sings the svara names themselves.', keyPoints: ['Fast runs.', 'Singing note names.'], related: ['B.1.11'] },
  'AA.4.6': {
    more: [
      'Gharanas developed in the courts of different regions, each with distinct approaches to voice production, ornamentation, repertoire and improvisation. Famous examples include Gwalior (the oldest khayal gharana), Agra, Kirana (known for slow, introspective alap) and Jaipur-Atrauli.',
      'On guitar, listen to recordings from different gharanas to understand how style varies even within one raga.',
    ], summary: 'Gharanas are lineages or schools of style (e.g. Gwalior, Kirana, Jaipur-Atrauli, Agra for khayal; Maihar for instruments).', keyPoints: ['Stylistic lineages.'], related: ['AA.4.4'] },
  'AA.4.7': {
    more: [
      'Bhajans are devotional songs, ghazals set Urdu poetry with expressive melodies, and qawwali is Sufi devotional music with powerful vocals and handclaps. These forms use ragas more freely than classical music.',
      'On guitar, accompany a ghazal or bhajan with simple chords and Keherwa or Dadra strums, adding melodic fills between lines.',
    ], summary: 'Light classical forms: bhajan (devotional song), ghazal (Urdu poetry), qawwali (Sufi devotional, group singing).', keyPoints: ['Devotional and poetic forms.'], related: ['AA.4.8'] },
  'AA.4.8': {
    more: [
      'Thumri and dadra are romantic and expressive, while kajri and chaiti are seasonal songs associated with the monsoon and spring. They blend classical ornaments with folk melodies.',
      'On guitar, play a semi-classical melody with slides and grace notes, focusing on expression rather than strict raga rules.',
    ], summary: 'Semi-classical forms: thumri, dadra, kajri and chaiti, often romantic or seasonal, freer with ragas.', keyPoints: ['Romantic, seasonal.'], related: ['AA.4.4'] },

  // ── AA.5 Carnatic ───────────────────────────────────────────
  'AA.5.1': {
    more: [
      'The melakarta system was formalised by Venkatamakhi in the 17th century and later refined. The 72 scales are divided into two halves by Ma (shuddha or prati), and each half is organised in groups of six by their Re–Ga and Dha–Ni combinations.',
      'On guitar, play a few melakartas over a drone, for example Mayamalavagowla (similar to Bhairav) and Shankarabharanam (major scale).',
    ], summary: 'The melakarta system organises 72 parent (sampurna) ragas from combinations of svara positions with fixed Sa and Pa.', keyPoints: ['72 parent ragas.'], related: ['AA.5.2', 'AA.5.8'] },
  'AA.5.2': {
    more: [
      'Janya ragas create variety: Mohanam (like Bhupali) is a janya of Harikambhoji, and Hindolam (like Malkauns) is a janya of Natabhairavi. Each janya has its own phrases and gamakas.',
      'On guitar, learn a janya raga and its parent melakarta, noticing which notes are omitted or used differently.',
    ], summary: 'Janya ragas are derived from a melakarta by omitting or reordering notes.', keyPoints: ['Derived ragas.'], related: ['AA.5.1'] },
  'AA.5.3': {
    more: [
      'The extra names allow theorists to show function: for example, chatushruti Rishabham and shuddha Gandharam share a pitch but serve different roles in different melakartas.',
      'On guitar, practise naming notes in a raga using Carnatic names to understand its structure.',
    ], summary: 'Carnatic music names 16 svarasthanas (positions) for 12 pitches, so some share a pitch (e.g. R2 = G1).', keyPoints: ['16 names, 12 pitches.'], related: ['AA.5.1'] },
  'AA.5.4': {
    more: [
      'Each tala family has five versions depending on the length of its laghu component, creating 35 talas. Adi tala (8 beats) is the most common, while chapu talas use asymmetric groupings like 3+4.',
      'On guitar, practise counting Adi tala (4+2+2) with claps and waves, then strum a raga melody over it.',
    ], summary: 'The suladi sapta talas are seven tala families combined with five jatis (35 talas); chapu talas are short folk-derived cycles (e.g. Misra chapu, 7).', keyPoints: ['35 talas.', 'Chapu talas.'], related: ['AA.3.1'] },
  'AA.5.5': {
    more: [
      'The kriti is the central composition form, often with improvised sections. Alapana explores the raga without rhythm, niraval improvises melodic variations on a lyric line, and kalpanaswaram improvises sargam passages.',
      'On guitar, listen to a Carnatic concert and identify these sections; try an alapana-style improvisation over a drone.',
    ], summary: 'Forms: kriti (main composition), varnam (study piece), alapana (free exposition), kalpanaswaram (improvised svara passages), niraval (improvised melodic variations of a line).', keyPoints: ['Composition and improvisation forms.'], related: ['AA.4.2'] },
  'AA.5.6': {
    more: [
      'Carnatic gamakas are wider and more continuous than many Hindustani ornaments, and some notes are almost always sung with oscillation. Learning them requires careful listening and imitation.',
      'On guitar, practise wide bends and oscillating vibrato on specific notes, imitating recordings of Carnatic singers or veena players.',
    ], summary: 'Carnatic gamakas (kampita, jaru, etc.) are integral to every note; a raga cannot be sung "plain".', keyPoints: ['Ornament is essential.'], related: ['AA.2.10'] },
  'AA.5.7': {
    more: [
      'Konnakol allows musicians to compose and communicate complex rhythms by speaking them. Western musicians, including guitarists like John McLaughlin, have studied konnakol to improve rhythmic skills.',
      'On guitar, recite “ta ka di mi” while playing sixteenth notes, then group syllables in 3s and 5s over a steady beat.',
    ], summary: 'Konnakol and solkattu speak rhythms with syllables (ta ka di mi), used to learn and perform rhythm.', keyPoints: ['Spoken rhythm.'], related: ['C.4.22'] },
  'AA.5.8': {
    more: [
      'For example, the first two syllables of a melakarta name encode digits that, reversed, give its number. This clever system made it easier to remember the 72 scales.',
      'On guitar, use the formula to identify a melakarta’s number and then find its notes on the fretboard.',
    ], summary: 'The katapayadi formula encodes the melakarta number in the first two syllables of the raga’s name.', keyPoints: ['Name encodes number.'], related: ['AA.5.1'] },
  'AA.5.9': {
    more: [
      'Carnatic music uses the melakarta system, more composed repertoire and dense gamakas, while Hindustani music emphasises improvisation and gradual raga development. Instruments, forms and talas also differ.',
      'On guitar, listen to a raga that exists in both traditions, such as Mohanam and Bhupali, and compare their phrasing.',
    ], summary: 'Carnatic (South) vs Hindustani (North): Carnatic is more composition-centred with heavier gamakas and the melakarta system; Hindustani emphasises long improvised alap and the thaat system.', keyPoints: ['Composition vs improvisation emphasis.'], related: ['AA.5.10'] },
  'AA.5.10': {
    more: [
      'Tyagaraja’s devotional kritis, Dikshitar’s scholarly compositions and Syama Sastri’s rhythmically intricate works form the core of Carnatic repertoire.',
      'On guitar, learn a simple kriti melody and accompany it with a drone.',
    ], summary: 'The Trinity of Carnatic music: Tyagaraja, Muthuswami Dikshitar and Syama Sastri (late 18th–early 19th century).', keyPoints: ['Three great composers.'], related: ['AA.5.9'] },

  // ── AA.6 On guitar ──────────────────────────────────────────
  'AA.6.1': {
    more: [
      'With these mappings, any raga can be translated to the fretboard. Choose a Sa that suits the guitar, such as D or E, so open strings can serve as drones.',
      'On guitar, practise playing svaras in different positions and sing the names as you play.',
    ],
    summary: 'Map svaras to scale degrees with Sa = 1: Re 2, Ga 3, Ma 4, Pa 5, Dha 6, Ni 7; komal = ♭, tivra Ma = ♯4.',
    keyPoints: ['Sa = 1.', 'Komal = ♭, tivra = ♯.'],
    diagrams: [{ type: 'fretboard', notes: ['5:3:Sa', '5:5:Re', '4:2:Ga', '4:3:Ma', '4:5:Pa', '3:2:Dha', '3:4:Ni', '3:5:Sa'], frets: [0, 6], caption: 'Bilawal (major) svaras with Sa = C.' }],
    related: ['AA.1.2', 'AA.6.2'],
  },
  'AA.6.2': {
    more: [
      'The mapping is a starting point; true raga playing requires learning phrases and ornaments. Western modes do not have the same rules or important notes.',
      'On guitar, compare improvising in Lydian with playing Yaman’s characteristic phrases to hear the difference.',
    ], summary: 'On guitar: Yaman ≈ Lydian, Kafi ≈ Dorian, Bilawal ≈ major, Bhairavi ≈ Phrygian, Bhupali ≈ major pentatonic. Then add the raga’s phrases and ornaments.', keyPoints: ['Start from the Western mode.', 'Add phrases.'], related: ['AA.2.3'], links: [sc('lydian', 'D', 'Yaman (Lydian) on D'), sc('dorian', 'D', 'Kafi (Dorian) on D')] },
  'AA.6.3': {
    more: [
      'Slides and bends allow the guitar to approach the fluid quality of Indian music. Meend slides between notes, while subtle bends imitate andolan and gamaka.',
      'On guitar, practise slow slides and bends with precise intonation over a drone.',
    ], summary: 'Slides and bends imitate meend and gamaka: slide between notes rather than picking each, and bend slowly with oscillation.', keyPoints: ['Slide and bend instead of picking.'], related: ['AA.2.10', 'D.3.3'] },
  'AA.6.4': {
    more: [
      'Vishwa Mohan Bhatt won a Grammy in 1994 for “A Meeting by the River” with Ry Cooder. His Mohan veena combines slide guitar technique with Indian classical music.',
      'On guitar, try lap-steel or slide guitar to explore similar sounds.',
    ], summary: 'The Mohan veena (developed by Vishwa Mohan Bhatt) is a modified archtop guitar with sympathetic strings, played lap-style with a slide.', keyPoints: ['Slide guitar with sympathetic strings.'], related: ['W.1.12'] },
  'AA.6.5': {
    more: [
      'A drone provides a constant reference for intonation and helps you hear each note’s relationship to Sa. It is the foundation of raga practice.',
      'On guitar, play scales and ragas over a tanpura app or recorded drone.',
    ], summary: 'Practise ragas against a Sa–Pa drone: it trains intonation and makes each svara’s colour against the tonic audible.', keyPoints: ['Drone for intonation.'], related: ['U.1.11'], links: [TUNER, { label: 'Make a drone in the looper', to: '/looper' }] },

  // ── AA.7 History and instruments ────────────────────────────
  'AA.7.1': {
    more: [
      'Vedic chant used a few pitches with precise intonation and rhythm. It influenced later Indian music theory and practice.',
      'On guitar, try playing simple melodies with three or four notes over a drone.',
    ], summary: 'Indian music traces its roots to Vedic chant, especially the Samaveda (sung hymns, over 3000 years old), and to the Natya Shastra treatise.', keyPoints: ['Samaveda.', 'Natya Shastra.'], related: ['AA.1.1'] },
  'AA.7.2': {
    more: [
      'Each instrument plays a specific role: melody, rhythm or drone. The interplay creates the texture of Indian classical music.',
      'On guitar, imitate sitar sounds with slides and drones, or play tabla rhythms on muted strings.',
    ], summary: 'Key instruments: sitar and sarod (melody), tabla (rhythm), tanpura (drone), veena (Carnatic melody), harmonium (accompaniment).', keyPoints: ['Melody, rhythm, drone.'], related: ['AA.6.5'] },
  'AA.7.3': {
    more: [
      'Film music drew on classical, folk and Western styles, creating a uniquely Indian popular music. The golden era from the 1950s to the 1970s produced many classics.',
      'On guitar, learn songs from different eras and notice how styles change.',
    ], summary: 'Indian film music grew from the 1930s talkies; composers like S. D. Burman, R. D. Burman, Naushad, Ilaiyaraaja and A. R. Rahman blended classical, folk and Western styles.', keyPoints: ['From 1930s talkies.'], related: ['X.1.22'] },
  'AA.7.4': {
    more: [
      'Each region has its own instruments, rhythms and melodies, reflecting local culture.',
      'On guitar, learn folk songs from different regions and adapt their rhythms to the guitar.',
    ], summary: 'Indian folk traditions vary by region: bhangra (Punjab), Baul (Bengal), lavani (Maharashtra), Rajasthani folk, and many more.', keyPoints: ['Regional styles.'], related: ['AA.7.3'] },
} satisfies DeepeningMap
