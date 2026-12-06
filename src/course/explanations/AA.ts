import type { ExplanationMap } from '../explanations'

// Section AA · Indian Classical Music Theory (Hindustani & Carnatic)
export default {
  'AA.1.1': {
    body: [
      '**Nāda** is musical sound, understood in Indian philosophy as the vibration underlying all music (and, spiritually, the universe). **Shruti** is the smallest perceptible interval of pitch; traditional theory places **22 shrutis** in the octave, from which the svaras are chosen.',
    ],
  },
  'AA.1.2': {
    body: [
      'The seven **svaras** (notes) of Indian music are **Sa, Re, Ga, Ma, Pa, Dha, Ni** (short for Shadja, Rishabh, Gandhar, Madhyam, Pancham, Dhaivat, Nishad). Like movable-do, they are relative: Sa is the tonic, wherever it is placed. Sa Re Ga Ma Pa Dha Ni with all natural notes matches the major scale.',
    ],
    guitar:
      'Pick an open string as Sa (A is common), and play the major scale from it while singing the sargam.',
    practice: [
      'With the open A string ringing as Sa, play A B C♯ D E F♯ G♯ A while singing Sa Re Ga Ma Pa Dha Ni Sa.',
      'Sing each svara before you play it, then check.',
    ],
  },
  'AA.1.3': {
    body: [
      '**Shuddha** svaras are natural notes. **Komal** (flat) versions exist for **Re, Ga, Dha and Ni** (♭2, ♭3, ♭6, ♭7). **Tivra** (sharp) exists only for **Ma** (#4). Together with Sa and Pa, this gives the 12 notes from which every raga is built.',
    ],
    guitar:
      'With Sa = A: komal Re = B♭, komal Ga = C, tivra Ma = D♯, komal Dha = F, komal Ni = G.',
    practice: ['Over an A drone, play the 12 svaras in order: Sa, komal Re, Re, komal Ga, Ga, Ma, tivra Ma, Pa, komal Dha, Dha, komal Ni, Ni, Sa.'],
  },
  'AA.1.4': {
    body: [
      'A **saptak** is an octave. **Madhya saptak** is the middle register, **mandra saptak** the lower octave (marked with a dot below the note) and **taar saptak** the upper octave (a dot above). Most melodies move mainly in madhya, dipping into mandra and rising to taar for climaxes.',
    ],
    guitar:
      'With Sa = open A string (mandra/madhya boundary), play the same phrase in three octaves.',
  },
  'AA.1.5': {
    body: [
      '**Sa** and **Pa** are **achal** (immovable) svaras: they never take komal or tivra forms. They form the stable framework (tonic and 5th) that the tanpura drone sounds, and every raga includes Sa (almost all include Pa, but a few, like Malkauns, omit it).',
    ],
  },
  'AA.1.6': {
    body: [
      '**Alankars** (or **paltas**) are pattern exercises on the scale, like Western scale sequences: "Sa Re Ga, Re Ga Ma, Ga Ma Pa …" or "Sa Re Sa Re Ga, Re Ga Re Ga Ma …". They build vocal and instrumental agility and intonation, and every Indian music student practises them daily.',
    ],
    guitar:
      'Alankars are scale sequences: play the major scale in groups of 3 and 4 while singing the sargam.',
    practice: [
      'Play "Sa Re Ga, Re Ga Ma, Ga Ma Pa …" ascending and descending over an A drone at 60 BPM.',
      'Play "Sa Ga, Re Ma, Ga Pa, Ma Dha …" (in 3rds).',
    ],
  },
  'AA.2.1': {
    body: [
      'A **raga** is a melodic framework for improvisation and composition. It specifies a set of notes, but also **ascending and descending** rules, important notes (vadi, samvadi), characteristic phrases (pakad), ornaments, a mood (rasa) and often a time of day. Two ragas with the same notes can sound completely different.',
    ],
    guitar:
      'Think of a raga as a scale plus a vocabulary of phrases. Learn the pakad (signature phrase) and you have the raga\'s identity.',
  },
  'AA.2.2': {
    body: [
      'Vishnu Narayan **Bhatkhande** (early 20th century) classified Hindustani ragas into **10 thaats** (parent scales), each a seven-note scale. Every raga is assigned to a thaat based on its notes, though some ragas fit only loosely.',
    ],
  },
  'AA.2.3': {
    body: [
      'The 10 thaats, with Western equivalents: **Bilawal** (major / Ionian), **Kalyan** (Lydian, tivra Ma), **Khamaj** (Mixolydian, komal Ni), **Kafi** (Dorian), **Asavari** (Aeolian), **Bhairavi** (Phrygian, all komal), **Bhairav** (komal Re and Dha: double harmonic major), **Poorvi** (komal Re and Dha, tivra Ma), **Marwa** (komal Re, tivra Ma), **Todi** (komal Re, Ga, Dha, tivra Ma).',
    ],
    guitar:
      'Over an E drone, play each thaat and compare the moods.',
    practice: ['Over an open E drone, play Bilawal, Kalyan, Khamaj, Kafi, Asavari and Bhairavi one after another, and note the change in mood.'],
  },
  'AA.2.4': {
    body: [
      '**Aaroh** is the ascending form of a raga; **avaroh** is the descending form. They can differ: a raga might skip notes going up but use them coming down, or use different versions of a note. Raag Bhupali is the same both ways (Sa Re Ga Pa Dha), while many others are not.',
    ],
  },
  'AA.2.5': {
    body: [
      'The **vadi** is the most important note of a raga, emphasised and returned to often. The **samvadi** is the second most important, usually a 4th or 5th from the vadi. They help distinguish ragas with the same notes.',
    ],
  },
  'AA.2.6': {
    body: [
      'The **pakad** is a short, characteristic phrase that identifies a raga, like a melodic fingerprint. **Chalan** is the general way a raga moves: its typical melodic paths and turns.',
    ],
  },
  'AA.2.7': {
    body: [
      '**Jati** describes how many notes a raga uses: **audav** (5 notes, pentatonic), **shadav** (6 notes), **sampurna** (all 7). A raga can have different jatis in ascent and descent, e.g. audav–sampurna (5 up, 7 down).',
    ],
  },
  'AA.2.8': {
    body: [
      'Hindustani tradition associates ragas with **times of day** (samay): Bhairav at dawn, Yaman in the evening, Malkauns late at night. The theory links note choices to the time (for instance, ragas with komal Re and Dha around sunrise and sunset).',
    ],
  },
  'AA.2.9': {
    body: [
      '**Rasa** is the emotional flavour a raga evokes: shringar (love), karuna (pathos), veer (heroism), shant (peace) and others. Performers aim to bring out the rasa of a raga through note choices, ornaments and pacing.',
    ],
  },
  'AA.2.10': {
    body: [
      '**Gamaka** is the general term for ornaments, oscillations and inflections of a note. **Meend** is a smooth glide from one note to another, central to the vocal style of Indian music and imitated on sitar and sarod by pulling the string.',
    ],
    guitar:
      'On guitar, meend becomes a slow slide or a bend between notes.',
  },
  'AA.2.11': {
    body: [
      '**Murki** is a quick, delicate cluster of notes around a main note. **Khatka** is a fast, forceful ornament touching neighbouring notes. **Kan svar** is a grace note, a light touch of another note before the main one.',
    ],
  },
  'AA.2.12': {
    body: [
      'Good beginner ragas: **Yaman** (Kalyan thaat, tivra Ma, evening), **Bhupali** (pentatonic: Sa Re Ga Pa Dha), **Bhairav** (komal Re and Dha, morning), **Kafi** (Dorian-like, folk-flavoured) and **Durga** (pentatonic: Sa Re Ma Pa Dha). Each has clear rules and recognisable phrases.',
    ],
    guitar:
      'Start with Bhupali: it is the major pentatonic, so it is already familiar on guitar.',
    practice: ['Over an A drone, play Bhupali (A B C♯ E F♯) and then Durga (A B D E F♯), with slides between notes.'],
  },
  'AA.2.13': {
    body: [
      'Ragas can be grouped into **families** that share a characteristic movement or note set, called an **ang** (e.g. Kanada ang, Malhar ang, Sarang ang). Ragas in a family share signature phrases.',
    ],
  },
  'AA.2.14': {
    body: [
      'A **raga is more than a scale**: two ragas with exactly the same notes (like Bhupali and Deshkar) can sound completely different because they emphasise different notes, use different phrases, ornaments and resting points. A raga is closer to a musical personality than a set of notes.',
    ],
  },
  'AA.2.15': {
    body: [
      'Some important ragas by thaat: **Bihag** and **Desh** (Bilawal/Khamaj, romantic), **Bageshree** (Kafi, night), **Malkauns** (Bhairavi, pentatonic, late night), **Darbari Kanada** (Asavari, deep and serious), **Todi** (Todi, morning), **Marwa** (Marwa, sunset, without Pa).',
    ],
  },
  'AA.2.16': {
    body: [
      'Many Bollywood songs are based on ragas: songs in **Yaman**, **Bhairavi**, **Darbari**, **Kafi**, **Pahadi** and many others. Recognising the raga behind a song helps you understand its mood and learn its melody.',
    ],
    guitar:
      'Pick a raga-based film song you know and find its notes on the guitar over a drone.',
  },
  'AA.3.1': {
    body: [
      '**Tala** is the rhythmic cycle of Indian music. A **matra** is one beat; a **vibhag** is a section of the cycle; **sam** is the first beat (the most important, where phrases resolve); **tali** (clap) marks stressed sections and **khali** (wave, "empty") marks the unstressed one.',
    ],
  },
  'AA.3.2': {
    body: [
      'Common talas: **Teentaal** (16 beats: 4+4+4+4, the most common), **Ektaal** (12 beats), **Jhaptaal** (10 beats: 2+3+2+3), **Rupak** (7 beats: 3+2+2, starting on khali), **Dadra** (6 beats: 3+3), **Keherwa** (8 beats: 4+4, used in most light and film music).',
    ],
    guitar:
      'Count each tala out loud while strumming, clapping on the tali beats.',
  },
  'AA.3.3': {
    body: [
      '**Laya** is tempo. **Vilambit** is slow (allowing elaborate improvisation), **madhya** is medium, and **drut** is fast. Performances often move from vilambit to drut, building intensity.',
    ],
  },
  'AA.3.4': {
    body: [
      'A **theka** is the basic pattern of **bols** (drum syllables like "dha", "dhin", "ta", "na") that defines a tala on the tabla. For Teentaal: "dha dhin dhin dha | dha dhin dhin dha | dha tin tin ta | ta dhin dhin dha".',
    ],
  },
  'AA.3.5': {
    body: [
      'A **tihai** is a phrase repeated **three times** so that its final note lands exactly on **sam**. It is a dramatic way to end a section or improvisation, used by all instruments.',
    ],
    guitar:
      'Play a short phrase three times so the last note lands on beat 1 of the next cycle.',
  },
  'AA.3.6': {
    body: [
      '**Layakari** is rhythmic play: performing a phrase at different speeds (double, triple, quadruple) or in cross-rhythms against the tala, while keeping track of the cycle and landing on sam.',
    ],
  },
  'AA.3.7': {
    body: [
      'On guitar, talas become strumming patterns. **Keherwa** (8 beats) is the most common: D – D U – U D U with accents on beats 1 and 5. **Dadra** (6 beats) uses D – D U D U. **Teentaal** (16 beats) can be strummed as four groups of four with the khali section played lighter.',
    ],
    guitar:
      'Copy the accent pattern of the tabla in your strumming.',
    practice: [
      'Strum Keherwa on Am–G for 2 minutes, accenting beats 1 and 5.',
      'Strum Dadra on G–C–D, accenting beat 1.',
    ],
  },
  'AA.4.1': {
    body: [
      'An instrumental raga performance typically opens with **alap** (slow, unmetered exploration of the raga), then **jor** (a steady pulse enters, no tabla yet), then **jhala** (fast, rhythmic climax with drone strings), before the composed gat with tabla.',
    ],
  },
  'AA.4.2': {
    body: [
      'A **bandish** is a composed song in a raga and tala. It has two main parts: the **sthayi** (the first part, in the lower and middle register, which returns as a refrain) and the **antara** (the second part, rising to the upper register).',
    ],
  },
  'AA.4.3': {
    body: [
      'A **gat** is an instrumental composition in a raga and tala, played on sitar, sarod or similar instruments, serving as the basis for improvisation (much like a bandish for vocalists).',
    ],
  },
  'AA.4.4': {
    body: [
      'Main Hindustani vocal forms: **Dhrupad** (ancient, austere and meditative), **Khayal** (the main modern classical form, more flexible and ornamented), **Thumri** (light classical, romantic, expressive) and **Tarana** (fast, using meaningless syllables like "na", "dir", "tom").',
    ],
  },
  'AA.4.5': {
    body: [
      '**Taans** are fast melodic runs in a raga, showcasing virtuosity. **Sargam** improvisation sings the note names (Sa Re Ga …) as part of the performance, a great way to learn and internalise ragas.',
    ],
    guitar:
      'Play a fast run through a raga\'s notes, then sing the same notes in sargam.',
  },
  'AA.4.6': {
    body: [
      'A **gharana** is a school or lineage of Hindustani music, with its own style passed from teacher to student: e.g. Gwalior, Agra, Kirana, Jaipur-Atrauli and Patiala in vocal music, and Maihar and Senia in instrumental music.',
    ],
  },
  'AA.4.7': {
    body: [
      '**Light classical** forms use ragas in a lighter, more accessible way: **bhajan** (devotional song), **ghazal** (Urdu poetry set to music, romantic and melancholic), and **qawwali** (Sufi devotional music with call and response, clapping and building intensity).',
    ],
    guitar:
      'Ghazals and bhajans are often accompanied with harmonium; try playing their melodies and simple chords on guitar.',
  },
  'AA.4.8': {
    body: [
      '**Semi-classical** forms include **thumri** and **dadra** (romantic, expressive), and seasonal folk-based forms like **kajri** (monsoon songs) and **chaiti** (spring songs), mainly from Uttar Pradesh and Bihar.',
    ],
  },
  'AA.5.1': {
    body: [
      'The Carnatic **melakarta** system organises **72 parent ragas**, each a seven-note scale containing Sa and Pa, generated systematically by combining the possible forms of Re, Ga, Ma, Dha and Ni. It covers every possible seven-note scale of this type.',
    ],
  },
  'AA.5.2': {
    body: [
      '**Janya** ragas are "derived" from a melakarta: they omit notes, use different notes in ascent and descent, or add zig-zag movements. Most Carnatic ragas in performance are janya ragas.',
    ],
  },
  'AA.5.3': {
    body: [
      'Carnatic music names **16 svarasthanas** (note positions) for 12 pitches, because some pitches have two names depending on context (e.g. the same pitch can be Chatushruti Rishabham or Shuddha Gandharam). This allows every melakarta to be spelled with each note letter once.',
    ],
  },
  'AA.5.4': {
    body: [
      'The **suladi sapta talas** are seven basic Carnatic tala families (Dhruva, Matya, Rupaka, Jhampa, Triputa, Ata, Eka), each with five variants (jatis), giving 35 talas. **Adi tala** (8 beats) is the most common. **Chapu talas** are asymmetric folk-derived talas (e.g. Misra Chapu, 7 beats).',
    ],
  },
  'AA.5.5': {
    body: [
      'Carnatic forms: the **kriti** (main composed song form), **varnam** (an étude-like composition, often a concert opener), **alapana** (unmetered raga exploration), **kalpanaswaram** (improvised sargam passages) and **niraval** (improvised melodic variations on one line of lyrics).',
    ],
  },
  'AA.5.6': {
    body: [
      'Carnatic music is dense with **gamakas**: oscillations, slides and deflections that are an essential part of each note\'s identity in a raga. Many notes are almost never sung "plain", which is why Carnatic music sounds so ornate.',
    ],
  },
  'AA.5.7': {
    body: [
      '**Konnakol** is the art of reciting rhythms with syllables ("ta ka di mi", "ta ka ta ki ta"). **Solkattu** are the syllables themselves, used by percussionists to learn and communicate patterns.',
    ],
    guitar:
      'Recite "ta ka di mi" (4) and "ta ka ta ki ta" (5) while playing notes in those groupings.',
  },
  'AA.5.8': {
    body: [
      'The **Katapayadi** formula encodes numbers in the first syllables of melakarta raga names, so the name tells you the raga\'s number in the 72-raga system (e.g. Mayamalavagowla is number 15).',
    ],
  },
  'AA.5.9': {
    body: [
      '**Hindustani** (North Indian) music uses the thaat system, emphasises slow, gradual raga development, has Persian and Mughal influences, and features instruments like sitar and tabla. **Carnatic** (South Indian) music uses the melakarta system, emphasises composed songs (kritis) and dense gamakas, and features veena, mridangam and violin.',
    ],
  },
  'AA.5.10': {
    body: [
      'The **Trinity of Carnatic music** are three 18th–19th-century composers: **Tyagaraja**, **Muthuswami Dikshitar** and **Syama Sastri**. Their kritis form the core of the Carnatic concert repertoire.',
    ],
  },
  'AA.6.1': {
    body: [
      'Mapping svaras to scale degrees: **Sa = 1**, **komal Re = ♭2**, **Re = 2**, **komal Ga = ♭3**, **Ga = 3**, **Ma = 4**, **tivra Ma = #4**, **Pa = 5**, **komal Dha = ♭6**, **Dha = 6**, **komal Ni = ♭7**, **Ni = 7**. This lets you play any raga with Western scale knowledge.',
    ],
    guitar:
      'Use Fretwise\'s scale explorer with degree labels to see where each svara falls on the neck.',
  },
  'AA.6.2': {
    body: [
      'Several ragas map onto Western modes (but remember their phrases differ): **Yaman ≈ Lydian**, **Kafi ≈ Dorian**, **Khamaj ≈ Mixolydian**, **Bilawal ≈ Ionian**, **Asavari ≈ Aeolian**, **Bhairavi ≈ Phrygian**, **Bhupali ≈ major pentatonic**.',
    ],
    guitar:
      'Play E Lydian over an E drone, then use Yaman\'s typical phrase (Ni Re Ga, Ma Dha Ni Sa) to make it sound like the raga.',
    practice: ['Over an open D string drone, play D Lydian (Yaman) and D Dorian (Kafi), using slides between notes.'],
  },
  'AA.6.3': {
    body: [
      'To imitate Indian ornaments on guitar: **slides** for meend (gliding between notes), **bends** for subtle pitch inflections and andolan (slow oscillation), quick **hammer-on/pull-off** clusters for murki, and **vibrato** for gamaka.',
    ],
    guitar:
      'Play a raga phrase entirely on one string, sliding between every note.',
  },
  'AA.6.4': {
    body: [
      'The **Mohan veena**, created by Vishwa Mohan Bhatt, is a modified archtop guitar with extra sympathetic and drone strings, played in the slide (lap steel) style. It allows the smooth meend and gamakas of Hindustani music.',
    ],
  },
  'AA.6.5': {
    body: [
      'A **tanpura** drone (Sa and Pa, sometimes Ma or Ni) sounds continuously during Indian music. Practising against a drone trains precise intonation and the feel of each svara relative to Sa, and it is the best way to "hear" a raga.',
    ],
    guitar:
      'Use a tanpura app or an open string drone, and play slow phrases, holding each note to hear how it sits against the drone.',
    practice: [
      'Play a tanpura drone (or let your open A string ring) and hold each note of the A major scale for 4 beats, listening to its relationship with Sa.',
      'Repeat with komal Ga (C) and tivra Ma (D♯), and describe how each feels against the drone.',
    ],
  },
  'AA.7.1': {
    body: [
      'Indian music traces its roots to the **Samaveda** (around 1200–1000 BCE), a collection of Vedic hymns set to chant. These chants, based on a few pitches, are considered the origin of the Indian musical tradition.',
    ],
  },
  'AA.7.2': {
    body: [
      'Key Indian instruments: **sitar** and **sarod** (plucked string melody instruments), **tabla** (pair of hand drums for rhythm), **tanpura** (drone), **veena** (Carnatic plucked instrument), **harmonium** (keyboard accompaniment), **bansuri** (bamboo flute), **sarangi** and **violin** (bowed).',
    ],
  },
  'AA.7.3': {
    body: [
      'Indian film music developed from the 1930s, blending classical, folk, and Western orchestral and pop styles. Composers like S.D. Burman, R.D. Burman, Laxmikant–Pyarelal, Ilaiyaraaja and A.R. Rahman shaped its sound, and playback singers like Lata Mangeshkar and Kishore Kumar became icons.',
    ],
  },
  'AA.7.4': {
    body: [
      'India has rich **folk traditions**: Baul songs of Bengal, Rajasthani folk, Punjabi bhangra, Lavani from Maharashtra, Bihu from Assam and many more, each with its own instruments, rhythms and melodic styles, often feeding into film and popular music.',
    ],
  },
} satisfies ExplanationMap
