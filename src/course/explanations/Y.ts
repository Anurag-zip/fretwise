import type { ExplanationMap } from '../explanations'

// Section Y · Post-Tonal & 20th/21st-Century Theory
export default {
  'Y.1.1': {
    body: [
      '**Impressionism** (Debussy, Ravel, around 1890–1920) focused on colour and atmosphere rather than functional harmony. Typical devices: **planing** (parallel chords sliding together), the **whole-tone** and pentatonic scales, extended chords (9ths, 11ths) left unresolved, and modal melodies.',
    ],
    guitar:
      'Slide a maj9 or 6/9 shape up and down the neck in parallel, then try a whole-tone scale melody over it.',
  },
  'Y.1.2': {
    body: [
      '**Extended tonality** keeps a tonal centre but uses much more chromaticism and dissonance. **Pandiatonicism** uses all seven notes of a scale freely, without functional chord progressions, so any combination of diatonic notes can sound together (Stravinsky, Copland).',
    ],
  },
  'Y.1.3': {
    body: [
      '**Polytonality** (or **bitonality** with two keys) plays music in two or more keys at once, like a melody in C major over a harmony in F♯ major. It creates bright, clashing layers (Milhaud, Stravinsky\'s Petrushka chord, Ives).',
    ],
  },
  'Y.1.4': {
    body: [
      '**Atonality** is music without a tonal centre: no key, no tonic, and all 12 notes treated as equal. It avoids the tension-and-release patterns of tonal harmony and often sounds unstable or expressionistic.',
    ],
  },
  'Y.1.5': {
    body: [
      '**Free atonality** (around 1908–1923) abandoned keys without yet using a strict system. The **Second Viennese School** (Schoenberg, Berg, Webern) pioneered it, then developed twelve-tone serialism to organise it.',
    ],
  },
  'Y.1.6': {
    body: [
      '**Stravinsky** used the **octatonic** (diminished) scale for many of his harmonies, and built rhythms from short, irregular **cells** that repeat and shift accents unpredictably, most famously in The Rite of Spring (1913).',
    ],
  },
  'Y.1.7': {
    body: [
      '**Neoclassicism** (1920s–50s: Stravinsky, Prokofiev, Hindemith) revived Baroque and Classical forms and clarity with modern harmony and rhythm, as a reaction against Romantic excess.',
    ],
  },
  'Y.1.8': {
    body: [
      '**Quartal harmony** builds chords from stacked **4ths** rather than 3rds. Hindemith and Bartók used it in classical music; it later became a core sound of modal jazz (McCoy Tyner) and modern guitar.',
    ],
    guitar:
      'Strings tuned in 4ths make quartal chords easy: barre three adjacent strings (avoiding the G–B pair) at the same fret.',
  },
  'Y.1.9': {
    body: [
      'Ernő Lendvai\'s analysis of **Bartók** proposed an **axis system** (keys a minor 3rd or tritone apart share a function) and the use of the **golden section** (about 0.618) to place climaxes and structural points. Both ideas are debated, but influential.',
    ],
  },
  'Y.2.1': {
    body: [
      '**Pitch-class set theory** analyses post-tonal music by treating groups of notes as **sets** of pitch classes (numbers 0–11), ignoring octave and spelling. It allows comparison of chords and motifs by their interval content, independent of key.',
    ],
  },
  'Y.2.2': {
    body: [
      'The **normal form** is the most compact ascending arrangement of a set. The **prime form** is the most compact version transposed to start on 0, choosing between the set and its inversion. For example, a major and a minor triad both have the prime form [0,3,7].',
    ],
  },
  'Y.2.3': {
    body: [
      '**Forte numbers** label each prime form with a two-part code: the number of notes and a list position. **3-11** is the major/minor triad; **7-35** the diatonic (major) scale; **4-28** the diminished 7th chord.',
    ],
  },
  'Y.2.4': {
    body: [
      'The **interval-class vector** counts how many of each interval class (1–6) occur between all pairs of notes in a set. A major triad is **<001110>**. It summarises a set\'s "sound" (how many 2nds, 3rds, 4ths, tritones).',
    ],
  },
  'Y.2.5': {
    body: [
      '**Tn** (transposition) adds n semitones to every note of a set; **TnI** inverts the set and then transposes it. Sets related by Tn or TnI belong to the same **set class** and share interval content.',
    ],
  },
  'Y.2.6': {
    body: [
      'Two sets are **Z-related** when they have the same interval-class vector but are not related by transposition or inversion: they "sound" similar in interval content but are different collections (for example, 4-Z15 and 4-Z29).',
    ],
  },
  'Y.2.7': {
    body: [
      '**Combinatoriality** is a property of some twelve-tone rows: the first half of a row can combine with the first half of a transformed version of it to make all 12 notes, allowing composers to build complete chromatic textures from two rows at once (used by Schoenberg).',
    ],
  },
  'Y.3.1': {
    body: [
      'The **twelve-tone technique** (dodecaphony), developed by Schoenberg around 1921, orders all 12 pitch classes into a **row** (each used once) that serves as the basis for a whole piece. It ensures no note becomes a tonic.',
    ],
    guitar:
      'Write a 12-note row (each note once) and play it on the guitar as a melody.',
  },
  'Y.3.2': {
    body: [
      'A twelve-tone row has four basic forms: **P** (prime, original), **R** (retrograde, backwards), **I** (inversion, intervals flipped) and **RI** (retrograde inversion). Each can start on any of the 12 notes, giving 48 versions.',
    ],
  },
  'Y.3.3': {
    body: [
      'A **twelve-tone matrix** is a 12×12 grid showing all 48 forms of a row: primes read left to right, retrogrades right to left, inversions top to bottom and retrograde inversions bottom to top.',
    ],
  },
  'Y.3.4': {
    body: [
      '**Integral** or **total serialism** (1950s: Boulez, Stockhausen, Babbitt) applies serial ordering to other parameters as well as pitch: rhythm, dynamics, articulation and timbre.',
    ],
  },
  'Y.4.1': {
    body: [
      '**Minimalism** (1960s onward: Steve Reich, Philip Glass, Terry Riley) uses repetition of short patterns, slow gradual change and steady pulse. **Phasing** (Reich) has two identical patterns gradually drift out of sync; **additive process** (Glass) adds or removes notes from a repeating pattern.',
    ],
    guitar:
      'Use a looper: record a short pattern, then play the same pattern slightly faster over it and listen to the phasing.',
  },
  'Y.4.2': {
    body: [
      '**Aleatoric** (chance) music leaves some elements to chance or the performer\'s choice. John Cage used methods like the I Ching to decide pitches and durations; his 4\'33" consists of the ambient sounds heard while performers stay silent.',
    ],
  },
  'Y.4.3': {
    body: [
      '**Indeterminacy** means the score leaves some aspects undetermined, such as the order of sections, the pitches or the durations, so each performance is different.',
    ],
  },
  'Y.4.4': {
    body: [
      '**Spectralism** (1970s France: Gérard Grisey, Tristan Murail) builds music from the analysis of sound **spectra**: chords and textures are based on the overtones of a sound, often using microtones.',
    ],
  },
  'Y.4.5': {
    body: [
      '**Microtonal composition** uses intervals smaller than a semitone, such as quarter tones or just-intonation intervals (Harry Partch, Ivan Wyschnegradsky, and modern bands like King Gizzard & the Lizard Wizard on microtonal guitars).',
    ],
  },
  'Y.4.6': {
    body: [
      '**Musique concrète** (Pierre Schaeffer, 1940s France) builds music from recorded real-world sounds, manipulated by tape editing, looping, speed changes and reversal. It is the ancestor of sampling.',
    ],
  },
  'Y.4.7': {
    body: [
      '**Electroacoustic** music uses electronic technology to create, process or perform sound: synthesisers, tape, computers, live electronics. It includes musique concrète and elektronische Musik.',
    ],
  },
  'Y.4.8': {
    body: [
      '**New complexity** (Brian Ferneyhough, Michael Finnissy) writes extremely complex, densely notated music with layered tuplets and rapidly changing parameters, deliberately at the limits of performability.',
    ],
  },
  'Y.4.9': {
    body: [
      '**Sound mass** music (Ligeti\'s "Atmosphères", Penderecki\'s "Threnody") uses dense clusters and textures where individual pitches blur into a single evolving mass of sound.',
    ],
  },
  'Y.4.10': {
    body: [
      '**Post-minimalism** extends minimalist techniques with more harmonic and melodic variety (John Adams). **Holy minimalism** (Arvo Pärt, Henryk Górecki, John Tavener) uses slow, spiritual, simple textures; Pärt\'s **tintinnabuli** technique pairs a melody with notes of a triad.',
    ],
  },
  'Y.4.11': {
    body: [
      '**Extended techniques** are unconventional ways of playing an instrument: on guitar, tapping, scraping the strings, prepared guitar (objects between the strings), playing behind the nut, using a bow or a screwdriver.',
    ],
    guitar:
      'Try a prepared guitar: put a paper clip on a string or weave paper between the strings, and explore the sounds.',
  },
  'Y.4.12': {
    body: [
      '**Algorithmic** and **generative** music uses rules, processes or programs to create music, from Mozart\'s dice games to Brian Eno\'s generative ambient works and modern AI composition.',
    ],
  },
  'Y.4.13': {
    body: [
      'David **Lewin**\'s **transformational theory** focuses on the operations (transformations) that connect musical objects, rather than the objects themselves. It underpins neo-Riemannian theory.',
    ],
  },
  'Y.4.14': {
    body: [
      '**Polystylism** (Alfred Schnittke) combines several musical styles in one work. **Postmodernism** in music mixes high and low culture, quotation, irony and stylistic eclecticism.',
    ],
  },
  'Y.4.15': {
    body: [
      '**Drone music** emphasises sustained tones and very slow change (La Monte Young, Éliane Radigue, Sunn O))), Earth). It focuses listening on subtle changes of timbre and overtone.',
    ],
  },
  'Y.4.16': {
    body: [
      '**Noise music** uses noise, feedback, distortion and non-musical sounds as its main material (Luigi Russolo\'s intonarumori, Merzbow, parts of Sonic Youth).',
    ],
  },
  'Y.5.1': {
    body: [
      'Music and mathematics are closely linked: frequency **ratios** define intervals, tuning systems are arithmetic, rhythm is division of time, and scales and chords can be analysed with set theory and symmetry. Pythagoras first linked musical intervals to number ratios.',
    ],
  },
  'Y.5.2': {
    body: [
      'Some composers (Bartók, Debussy according to some analyses) placed climaxes at **golden-ratio** points (about 61.8% of the way through), and Fibonacci numbers (1, 1, 2, 3, 5, 8, 13 …) appear in some rhythmic structures. Many of these claims are debated.',
    ],
  },
  'Y.5.3': {
    body: [
      '**Group theory** describes musical operations (transposition, inversion) and their symmetries mathematically. The 12 transpositions and 12 inversions form a group, which helps explain set classes and twelve-tone operations.',
    ],
  },
  'Y.5.4': {
    body: [
      'The **Tonnetz** ("tone network"), first described by Euler, arranges pitches on a grid where one axis is 5ths and others are major and minor 3rds. Triads appear as triangles, and neo-Riemannian transformations are moves between neighbouring triangles.',
    ],
  },
  'Y.5.5': {
    body: [
      'Combinatorics counts the possible scales and chords: 12 notes allow 2,048 subsets containing a given root (4,096 in total), 351 distinct scales up to transposition including the root, and 224 set classes in pitch-class set theory.',
    ],
  },
} satisfies ExplanationMap
