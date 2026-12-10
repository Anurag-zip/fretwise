import type { DeepeningMap } from '../explanations'

// Section AA · Indian classical music: deep lessons (merged on top of explanations/AA.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const TUNER = { label: 'Check your intonation with the tuner', to: '/tuner' }

export default {
  // ── AA.1 Foundations ────────────────────────────────────────
  'AA.1.1': { summary: 'Nāda is musical sound (from the Sanskrit for resonance); shruti is the smallest audible pitch step, with 22 shrutis per octave in classical theory.', keyPoints: ['Nāda = musical sound.', '22 shrutis.'], related: ['Z.1.13', 'AA.1.2'] },
  'AA.1.2': {
    summary: 'The seven svaras are Sa Re Ga Ma Pa Dha Ni, the Indian equivalent of do re mi with Sa as a movable tonic.',
    keyPoints: ['Seven svaras.', 'Sa = tonic.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'Sa'], caption: 'Shuddha svaras with Sa = C (Bilawal thaat).' }],
    related: ['B.1.11', 'AA.1.3'],
  },
  'AA.1.3': { summary: 'Shuddha = natural; komal = flattened (Re, Ga, Dha, Ni); tivra = sharpened (only Ma). Together they give 12 notes.', keyPoints: ['Komal Re Ga Dha Ni.', 'Tivra Ma.'], related: ['AA.1.2', 'AA.1.5'] },
  'AA.1.4': { summary: 'Saptak means octave: mandra (low), madhya (middle) and taar (high). Notation marks mandra with a dot below and taar with a dot above.', keyPoints: ['Low, middle, high octave.'], related: ['AA.1.2'] },
  'AA.1.5': { summary: 'Sa and Pa are achal (immovable): never komal or tivra. They are the drone notes of the tanpura.', keyPoints: ['Sa and Pa fixed.'], related: ['AA.6.5'] },
  'AA.1.6': {
    summary: 'Alankars (paltas) are pattern exercises on svaras, e.g. Sa Re Ga, Re Ga Ma, Ga Ma Pa… They build fluency, intonation and speed, like guitar sequences.',
    keyPoints: ['Sequenced patterns.'],
    diagrams: [{ type: 'tab', tab: 'e|------------------|\nB|------------------|\nG|------------------|\nD|----------------5-|\nA|3-5-7-5-7-8-7-8---|\nE|------------------|', caption: 'Alankar "Sa Re Ga, Re Ga Ma, Ga Ma Pa" with Sa = C (original adaptation).', perBeat: 3, beatsPerBar: 3 }],
    related: ['S.1.7'],
    links: [{ label: 'Sequence practice', to: '/practice' }],
  },

  // ── AA.2 Raga ───────────────────────────────────────────────
  'AA.2.1': { summary: 'A raga is a melodic framework: a set of notes, ascending and descending rules, characteristic phrases, emphasised notes, ornaments, a mood and often a time of day.', keyPoints: ['More than a scale.', 'Phrases, mood, time.'], related: ['AA.2.14', 'AA.2.4'] },
  'AA.2.2': { summary: 'V. N. Bhatkhande (early 20th c.) classified Hindustani ragas into 10 thaats (parent scales) of seven notes each.', keyPoints: ['10 parent scales.'], related: ['AA.2.3'] },
  'AA.2.3': {
    summary: 'The 10 thaats with Western equivalents: Bilawal (Ionian), Kalyan (Lydian), Khamaj (Mixolydian), Kafi (Dorian), Asavari (Aeolian), Bhairavi (Phrygian), Bhairav (double harmonic), Poorvi, Marwa and Todi (with ♭2 and ♯4).',
    keyPoints: ['Ten parent scales.'],
    diagrams: [{ type: 'table', head: ['Thaat', 'Degrees', 'Western'], rows: [['Bilawal', '1 2 3 4 5 6 7', 'Ionian'], ['Kalyan', '1 2 3 ♯4 5 6 7', 'Lydian'], ['Khamaj', '1 2 3 4 5 6 ♭7', 'Mixolydian'], ['Kafi', '1 2 ♭3 4 5 6 ♭7', 'Dorian'], ['Asavari', '1 2 ♭3 4 5 ♭6 ♭7', 'Aeolian'], ['Bhairavi', '1 ♭2 ♭3 4 5 ♭6 ♭7', 'Phrygian'], ['Bhairav', '1 ♭2 3 4 5 ♭6 7', 'Double harmonic'], ['Poorvi', '1 ♭2 3 ♯4 5 ♭6 7', '—'], ['Marwa', '1 ♭2 3 ♯4 5 6 7', '—'], ['Todi', '1 ♭2 ♭3 ♯4 5 ♭6 7', '—']], caption: 'The 10 thaats.' }],
    related: ['AA.2.2', 'AA.6.2'],
  },
  'AA.2.4': { summary: 'Aaroh is the ascending line of a raga and avaroh the descending; they can differ (notes skipped or ornamented differently).', keyPoints: ['Up and down can differ.'], related: ['AA.2.7'] },
  'AA.2.5': { summary: 'Vadi is the most important note of a raga and samvadi the second, usually a 4th or 5th apart.', keyPoints: ['Main and second notes.'], related: ['AA.2.6'] },
  'AA.2.6': { summary: 'Pakad is a short catch phrase that identifies a raga; chalan is its typical melodic movement.', keyPoints: ['Identifying phrase.'], related: ['AA.2.5'] },
  'AA.2.7': { summary: 'Jati counts notes: audav (5), shadav (6), sampurna (7), and combinations like audav-sampurna (5 up, 7 down).', keyPoints: ['5, 6, 7 notes.'], related: ['AA.2.4'] },
  'AA.2.8': { summary: 'Raga samay assigns ragas to times of day (Bhairav at dawn, Yaman in the evening, Darbari late at night).', keyPoints: ['Ragas by time of day.'], related: ['AA.2.9'] },
  'AA.2.9': { summary: 'Rasa is the emotional flavour a raga evokes (devotion, love, longing, heroism, peace).', keyPoints: ['Emotional essence.'], related: ['AA.2.8'] },
  'AA.2.10': { summary: 'Gamaka is ornamentation (oscillations, slides); meend is a smooth glide between notes, essential to raga identity.', keyPoints: ['Ornaments and glides.'], related: ['AA.6.3'] },
  'AA.2.11': { summary: 'Murki is a fast ornamental cluster, khatka a quick turn, kan svar a grace note touched before the main note.', keyPoints: ['Fast ornaments.'], related: ['AA.2.10', 'D.3.2'] },
  'AA.2.12': { summary: 'Beginner ragas: Yaman (Kalyan, evening), Bhupali (pentatonic), Bhairav (morning), Kafi (Dorian-like), Durga (pentatonic).', keyPoints: ['Start with Yaman and Bhupali.'], related: ['AA.6.2'], links: [sc('lydian', 'C', 'Yaman ≈ Lydian'), sc('major-pent', 'C', 'Bhupali ≈ major pentatonic')] },
  'AA.2.13': { summary: 'Raga families (ang) group ragas sharing characteristic phrases, like Kanada ang or Malhar ang.', keyPoints: ['Shared phrase families.'], related: ['AA.2.6'] },
  'AA.2.14': { summary: 'A raga is more than a scale: two ragas with the same notes (Bhupali and Deshkar) differ in emphasis, phrases and ornaments.', keyPoints: ['Same notes ≠ same raga.'], related: ['AA.2.1'] },
  'AA.2.15': { summary: 'Important ragas: Bihag, Desh, Bageshree, Malkauns (pentatonic, night), Darbari (grave, late night), Todi (morning), Marwa (sunset).', keyPoints: ['Core repertoire.'], related: ['AA.2.3'] },
  'AA.2.16': { summary: 'Many Bollywood songs are based on ragas (Yaman, Bhairavi, Darbari, Pahadi), giving classical colour to film music.', keyPoints: ['Ragas in film songs.'], related: ['X.1.22'] },

  // ── AA.3 Tala ───────────────────────────────────────────────
  'AA.3.1': {
    summary: 'Tala is the rhythmic cycle: matra = beat, vibhag = section, sam = first beat (strongest), tali = clap, khali = wave (empty section).',
    keyPoints: ['Cycle of matras.', 'Sam, tali, khali.'],
    diagrams: [{ type: 'table', head: ['Teentaal', 'Vibhag 1', 'Vibhag 2', 'Vibhag 3', 'Vibhag 4'], rows: [['Matras', '1–4', '5–8', '9–12', '13–16'], ['Gesture', 'Sam (X)', 'Tali (2)', 'Khali (0)', 'Tali (3)']], caption: 'Teentaal: 16 beats in 4 sections.' }],
    related: ['AA.3.2'],
  },
  'AA.3.2': { summary: 'Common talas: Teentaal (16 = 4+4+4+4), Ektaal (12), Jhaptaal (10 = 2+3+2+3), Rupak (7 = 3+2+2), Dadra (6 = 3+3), Keherwa (8 = 4+4).', keyPoints: ['16, 12, 10, 7, 6, 8 beats.'], related: ['AA.3.1', 'AA.3.7'], links: [{ label: 'Practise cycles with the metronome', to: '/metronome' }] },
  'AA.3.3': { summary: 'Laya is tempo: vilambit (slow), madhya (medium), drut (fast).', keyPoints: ['Slow, medium, fast.'], related: ['C.2.2'] },
  'AA.3.4': { summary: 'Theka is the basic tabla pattern of a tala, written in bols (syllables like dha, dhin, na, tin, ta).', keyPoints: ['Tabla syllables.'], related: ['AA.3.1'] },
  'AA.3.5': { summary: 'A tihai is a phrase played three times so the last note lands exactly on sam: a signature ending.', keyPoints: ['×3, lands on sam.'], related: ['AA.3.6'] },
  'AA.3.6': { summary: 'Layakari is rhythmic play: dividing the beat into 2, 3, 4 or unusual groups against the tala.', keyPoints: ['Rhythmic subdivision play.'], related: ['C.4.24'] },
  'AA.3.7': {
    summary: 'On guitar, Keherwa (8) and Dadra (6) map to familiar strums: Keherwa ≈ 4/4 with a lilt, Dadra ≈ 6/8.',
    keyPoints: ['Keherwa ≈ 4/4.', 'Dadra ≈ 6/8.'],
    diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A Keherwa-style strum (8 beats).' }, { type: 'strum', pattern: '6/8 D - U D - U', caption: 'A Dadra-style strum (6 beats).' }],
    related: ['AA.3.2'],
    links: [{ label: 'Strumming practice', to: '/practice' }],
  },

  // ── AA.4 Performance ────────────────────────────────────────
  'AA.4.1': { summary: 'Alap is the slow, unmetered opening exploring the raga; jor adds a pulse; jhala is the fast, rhythmic climax (especially on sitar and sarod).', keyPoints: ['Alap → jor → jhala.'], related: ['T.3.10'] },
  'AA.4.2': { summary: 'A bandish is a fixed composition; its sthayi (first part, lower register) and antara (second part, higher) frame improvisation.', keyPoints: ['Sthayi and antara.'], related: ['AA.4.3'] },
  'AA.4.3': { summary: 'A gat is an instrumental composition set to a tala, played with tabla after the alap.', keyPoints: ['Instrumental composition.'], related: ['AA.4.2'] },
  'AA.4.4': { summary: 'Vocal forms: Dhrupad (oldest, austere), Khayal (main modern form, improvisatory), Thumri (light, romantic), Tarana (fast, syllables).', keyPoints: ['Four vocal forms.'], related: ['AA.4.8'] },
  'AA.4.5': { summary: 'Taans are fast melodic runs; sargam improvisation sings the svara names themselves.', keyPoints: ['Fast runs.', 'Singing note names.'], related: ['B.1.11'] },
  'AA.4.6': { summary: 'Gharanas are lineages or schools of style (e.g. Gwalior, Kirana, Jaipur-Atrauli, Agra for khayal; Maihar for instruments).', keyPoints: ['Stylistic lineages.'], related: ['AA.4.4'] },
  'AA.4.7': { summary: 'Light classical forms: bhajan (devotional song), ghazal (Urdu poetry), qawwali (Sufi devotional, group singing).', keyPoints: ['Devotional and poetic forms.'], related: ['AA.4.8'] },
  'AA.4.8': { summary: 'Semi-classical forms: thumri, dadra, kajri and chaiti, often romantic or seasonal, freer with ragas.', keyPoints: ['Romantic, seasonal.'], related: ['AA.4.4'] },

  // ── AA.5 Carnatic ───────────────────────────────────────────
  'AA.5.1': { summary: 'The melakarta system organises 72 parent (sampurna) ragas from combinations of svara positions with fixed Sa and Pa.', keyPoints: ['72 parent ragas.'], related: ['AA.5.2', 'AA.5.8'] },
  'AA.5.2': { summary: 'Janya ragas are derived from a melakarta by omitting or reordering notes.', keyPoints: ['Derived ragas.'], related: ['AA.5.1'] },
  'AA.5.3': { summary: 'Carnatic music names 16 svarasthanas (positions) for 12 pitches, so some share a pitch (e.g. R2 = G1).', keyPoints: ['16 names, 12 pitches.'], related: ['AA.5.1'] },
  'AA.5.4': { summary: 'The suladi sapta talas are seven tala families combined with five jatis (35 talas); chapu talas are short folk-derived cycles (e.g. Misra chapu, 7).', keyPoints: ['35 talas.', 'Chapu talas.'], related: ['AA.3.1'] },
  'AA.5.5': { summary: 'Forms: kriti (main composition), varnam (study piece), alapana (free exposition), kalpanaswaram (improvised svara passages), niraval (improvised melodic variations of a line).', keyPoints: ['Composition and improvisation forms.'], related: ['AA.4.2'] },
  'AA.5.6': { summary: 'Carnatic gamakas (kampita, jaru, etc.) are integral to every note; a raga cannot be sung "plain".', keyPoints: ['Ornament is essential.'], related: ['AA.2.10'] },
  'AA.5.7': { summary: 'Konnakol and solkattu speak rhythms with syllables (ta ka di mi), used to learn and perform rhythm.', keyPoints: ['Spoken rhythm.'], related: ['C.4.22'] },
  'AA.5.8': { summary: 'The katapayadi formula encodes the melakarta number in the first two syllables of the raga’s name.', keyPoints: ['Name encodes number.'], related: ['AA.5.1'] },
  'AA.5.9': { summary: 'Carnatic (South) vs Hindustani (North): Carnatic is more composition-centred with heavier gamakas and the melakarta system; Hindustani emphasises long improvised alap and the thaat system.', keyPoints: ['Composition vs improvisation emphasis.'], related: ['AA.5.10'] },
  'AA.5.10': { summary: 'The Trinity of Carnatic music: Tyagaraja, Muthuswami Dikshitar and Syama Sastri (late 18th–early 19th century).', keyPoints: ['Three great composers.'], related: ['AA.5.9'] },

  // ── AA.6 On guitar ──────────────────────────────────────────
  'AA.6.1': {
    summary: 'Map svaras to scale degrees with Sa = 1: Re 2, Ga 3, Ma 4, Pa 5, Dha 6, Ni 7; komal = ♭, tivra Ma = ♯4.',
    keyPoints: ['Sa = 1.', 'Komal = ♭, tivra = ♯.'],
    diagrams: [{ type: 'fretboard', notes: ['5:3:Sa', '5:5:Re', '4:2:Ga', '4:3:Ma', '4:5:Pa', '3:2:Dha', '3:4:Ni', '3:5:Sa'], frets: [0, 6], caption: 'Bilawal (major) svaras with Sa = C.' }],
    related: ['AA.1.2', 'AA.6.2'],
  },
  'AA.6.2': { summary: 'On guitar: Yaman ≈ Lydian, Kafi ≈ Dorian, Bilawal ≈ major, Bhairavi ≈ Phrygian, Bhupali ≈ major pentatonic. Then add the raga’s phrases and ornaments.', keyPoints: ['Start from the Western mode.', 'Add phrases.'], related: ['AA.2.3'], links: [sc('lydian', 'D', 'Yaman (Lydian) on D'), sc('dorian', 'D', 'Kafi (Dorian) on D')] },
  'AA.6.3': { summary: 'Slides and bends imitate meend and gamaka: slide between notes rather than picking each, and bend slowly with oscillation.', keyPoints: ['Slide and bend instead of picking.'], related: ['AA.2.10', 'D.3.3'] },
  'AA.6.4': { summary: 'The Mohan veena (developed by Vishwa Mohan Bhatt) is a modified archtop guitar with sympathetic strings, played lap-style with a slide.', keyPoints: ['Slide guitar with sympathetic strings.'], related: ['W.1.12'] },
  'AA.6.5': { summary: 'Practise ragas against a Sa–Pa drone: it trains intonation and makes each svara’s colour against the tonic audible.', keyPoints: ['Drone for intonation.'], related: ['U.1.11'], links: [TUNER, { label: 'Make a drone in the looper', to: '/looper' }] },

  // ── AA.7 History and instruments ────────────────────────────
  'AA.7.1': { summary: 'Indian music traces its roots to Vedic chant, especially the Samaveda (sung hymns, over 3000 years old), and to the Natya Shastra treatise.', keyPoints: ['Samaveda.', 'Natya Shastra.'], related: ['AA.1.1'] },
  'AA.7.2': { summary: 'Key instruments: sitar and sarod (melody), tabla (rhythm), tanpura (drone), veena (Carnatic melody), harmonium (accompaniment).', keyPoints: ['Melody, rhythm, drone.'], related: ['AA.6.5'] },
  'AA.7.3': { summary: 'Indian film music grew from the 1930s talkies; composers like S. D. Burman, R. D. Burman, Naushad, Ilaiyaraaja and A. R. Rahman blended classical, folk and Western styles.', keyPoints: ['From 1930s talkies.'], related: ['X.1.22'] },
  'AA.7.4': { summary: 'Indian folk traditions vary by region: bhangra (Punjab), Baul (Bengal), lavani (Maharashtra), Rajasthani folk, and many more.', keyPoints: ['Regional styles.'], related: ['AA.7.3'] },
} satisfies DeepeningMap
