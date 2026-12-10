import type { DeepeningMap } from '../explanations'

// Section Y · 20th-century & post-tonal theory: deep lessons (merged on top of explanations/Y.ts).

export default {
  // ── Y.1 Early 20th century ──────────────────────────────────
  'Y.1.1': {
    summary: 'Impressionism (Debussy, Ravel, about 1890–1920) favoured colour over function: parallel chords (planing), whole-tone and pentatonic scales, extended chords and blurred textures.',
    keyPoints: ['Colour over function.', 'Planing, whole-tone.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+E4+G4+B4', 'D4+F#4+A4+C#5', 'E4+G#4+B4+D#5'], labels: ['Cmaj7', 'Dmaj7', 'Emaj7'], caption: 'Planing: the same chord shape moved in parallel.' }],
    related: ['Y.1.2', 'F.4.2'],
    links: [{ label: 'Whole-tone scale', to: '/scales?scale=whole-tone&root=C' }],
  },
  'Y.1.2': { summary: 'Extended tonality stretches keys with chromaticism; pandiatonicism uses all notes of a diatonic scale freely without functional progressions (Stravinsky, Copland).', keyPoints: ['Diatonic notes, no function.'], related: ['Y.1.7'] },
  'Y.1.3': { summary: 'Polytonality (bitonality) sounds two or more keys at once (Milhaud, Stravinsky’s Petrushka chord).', keyPoints: ['Two keys at once.'], related: ['J.5.9'] },
  'Y.1.4': { summary: 'Atonality avoids any tonal centre: all 12 notes are equal, with no key or functional harmony.', keyPoints: ['No tonic.'], related: ['Y.1.5', 'Y.3.1'] },
  'Y.1.5': { summary: 'The Second Viennese School (Schoenberg, Berg, Webern) moved into free atonality around 1908, then twelve-tone technique in the 1920s.', keyPoints: ['Schoenberg, Berg, Webern.'], related: ['Y.3.1'] },
  'Y.1.6': { summary: 'Stravinsky used octatonic (diminished) collections and rhythmic cells that shift and repeat irregularly, as in "The Rite of Spring" (1913).', keyPoints: ['Octatonic.', 'Irregular rhythmic cells.'], related: ['F.4.3', 'C.3.10'] },
  'Y.1.7': { summary: 'Neoclassicism (1920s–50s: Stravinsky, Prokofiev, Hindemith) revived Classical and Baroque forms with modern harmony.', keyPoints: ['Old forms, new harmony.'], related: ['Y.1.2'] },
  'Y.1.8': { summary: 'Quartal harmony built from 4ths was systematised by Hindemith and Bartók, and later by jazz pianists.', keyPoints: ['Chords in 4ths.'], related: ['J.5.1'] },
  'Y.1.9': { summary: 'Ernő Lendvai’s analysis of Bartók proposes an axis system (keys a minor 3rd apart share function) and golden-section proportions in form.', keyPoints: ['Axis system.', 'Golden section.'], related: ['Y.5.2'] },

  // ── Y.2 Set theory ──────────────────────────────────────────
  'Y.2.1': { summary: 'Pitch-class set theory analyses groups of pitch classes (0–11) by their interval content, regardless of order or octave.', keyPoints: ['Sets of 0–11.', 'Interval content.'], diagrams: [{ type: 'table', head: ['Set', 'Pitch classes', 'Example'], rows: [['Major triad', '{0, 4, 7}', 'C E G'], ['Minor triad', '{0, 3, 7}', 'C E♭ G'], ['Diminished 7th', '{0, 3, 6, 9}', 'C E♭ G♭ A']], caption: 'Sets as integers.' }], related: ['Y.2.2', 'B.1.13'] },
  'Y.2.2': { summary: 'Normal form is the most compact ascending ordering of a set; prime form is the most compact of the set and its inversion, transposed to start on 0.', keyPoints: ['Compact ordering.', 'Prime form starts on 0.'], related: ['Y.2.3'] },
  'Y.2.3': { summary: 'Forte numbers (e.g. 3-11 for major and minor triads) catalogue every set class by size and order.', keyPoints: ['Catalogue labels.'], related: ['F.6.6'] },
  'Y.2.4': { summary: 'The interval-class vector counts occurrences of ic1–ic6 in a set (major triad <001110>).', keyPoints: ['Six counts.'], related: ['E.1.16'] },
  'Y.2.5': { summary: 'Tn transposes a set by n semitones; TnI inverts it and then transposes. Sets related this way belong to the same set class.', keyPoints: ['Tn and TnI.'], related: ['Y.2.2'] },
  'Y.2.6': { summary: 'Z-related sets share the same interval vector without being transpositions or inversions of each other (e.g. 4-Z15 and 4-Z29).', keyPoints: ['Same vector, different sets.'], related: ['Y.2.4'] },
  'Y.2.7': { summary: 'Combinatoriality: a row half (hexachord) combined with a transformed half of itself completes the full 12-note aggregate.', keyPoints: ['Hexachords forming all 12.'], related: ['Y.3.1'] },

  // ── Y.3 Serialism ───────────────────────────────────────────
  'Y.3.1': { summary: 'Twelve-tone technique (Schoenberg, early 1920s) orders all 12 pitch classes into a row and builds the music from it so that no note dominates.', keyPoints: ['Row of 12.', 'No tonic.'], related: ['Y.3.2', 'Y.3.3'] },
  'Y.3.2': { summary: 'A row appears in four forms: prime (P), retrograde (R, backwards), inversion (I, intervals flipped) and retrograde inversion (RI), each in 12 transpositions.', keyPoints: ['P, R, I, RI.', '48 forms.'], related: ['O.2.6', 'Y.3.3'] },
  'Y.3.3': { summary: 'The twelve-tone matrix is a 12×12 grid showing all 48 row forms: rows read P (left to right) and R (right to left), columns I (down) and RI (up).', keyPoints: ['12×12 grid.'], related: ['Y.3.2'] },
  'Y.3.4': { summary: 'Integral (total) serialism (Boulez, Stockhausen, Babbitt, 1950s) serialises not only pitch but also durations, dynamics and articulation.', keyPoints: ['Everything serialised.'], related: ['Y.3.1'] },

  // ── Y.4 After 1945 ──────────────────────────────────────────
  'Y.4.1': { summary: 'Minimalism (1960s: Terry Riley, Steve Reich, Philip Glass) uses steady pulse, repetition and gradual processes such as phasing (two loops drifting apart) and additive patterns.', keyPoints: ['Repetition, process.', 'Phasing.'], related: ['Y.4.10'], links: [{ label: 'Make phasing loops in the looper', to: '/looper' }] },
  'Y.4.2': { summary: 'Aleatoric (chance) music lets chance decide parts of the composition or performance, e.g. John Cage used the I Ching.', keyPoints: ['Chance decides.'], related: ['Y.4.3'] },
  'Y.4.3': { summary: 'Indeterminacy leaves elements up to the performer (order, pitches, timing), as in graphic scores.', keyPoints: ['Performer decides.'], related: ['B.2.20'] },
  'Y.4.4': { summary: 'Spectralism (Grisey, Murail, 1970s) builds harmony from the analysed spectrum of sounds (overtones).', keyPoints: ['Harmony from spectra.'], related: ['F.5.19'] },
  'Y.4.5': { summary: 'Microtonal composition uses intervals smaller than a semitone (Harry Partch, Ivan Wyschnegradsky, many modern composers).', keyPoints: ['Smaller than semitones.'], related: ['Z.1.10'] },
  'Y.4.6': { summary: 'Musique concrète (Pierre Schaeffer, 1948) composes with recorded sounds, manipulated on tape.', keyPoints: ['Recorded sounds.'], related: ['Y.4.7'] },
  'Y.4.7': { summary: 'Electroacoustic music combines electronic sounds, recordings and live performance (Stockhausen, studio pioneers).', keyPoints: ['Electronic + acoustic.'], related: ['Y.4.6'] },
  'Y.4.8': { summary: 'New complexity (Brian Ferneyhough, 1970s on) writes extremely dense, detailed notation that performers can only approximate.', keyPoints: ['Extreme detail.'], related: ['Y.3.4'] },
  'Y.4.9': { summary: 'Sound-mass composition (Ligeti’s "Atmosphères", Penderecki’s "Threnody") uses dense clusters where individual notes disappear into texture.', keyPoints: ['Clusters as texture.'], related: ['J.5.2'] },
  'Y.4.10': { summary: 'Post-minimalism (John Adams) and holy minimalism (Arvo Pärt, Górecki) develop minimalism with more harmony or a spiritual simplicity.', keyPoints: ['Adams, Pärt.'], related: ['Y.4.1'] },
  'Y.4.11': { summary: 'Extended techniques draw new sounds from instruments: prepared piano, multiphonics, and on guitar tapping, scratching, harmonics and prepared strings.', keyPoints: ['New sounds from old instruments.'], related: ['Y.4.9'] },
  'Y.4.12': { summary: 'Algorithmic and generative music uses rules or code to create music (from Mozart’s dice games to Brian Eno and AI).', keyPoints: ['Rules generate music.'], related: ['C.4.18'] },
  'Y.4.13': { summary: 'David Lewin’s transformational theory (1987) analyses music through transformations between objects rather than the objects themselves.', keyPoints: ['Transformations.'], related: ['N.1.14'] },
  'Y.4.14': { summary: 'Polystylism and postmodernism (Schnittke, Berio) mix styles and quotations from different eras in one work.', keyPoints: ['Style mixing.'], related: ['Y.1.7'] },
  'Y.4.15': { summary: 'Drone music (La Monte Young, later doom and ambient) sustains long tones, focusing on their slowly changing overtones.', keyPoints: ['Sustained tones.'], related: ['U.1.11'] },
  'Y.4.16': { summary: 'Noise music (Russolo’s Futurist "noise intoners" to Japanese noise) treats noise itself as musical material.', keyPoints: ['Noise as material.'], related: ['Y.4.11'] },

  // ── Y.5 Mathematics ─────────────────────────────────────────
  'Y.5.1': { summary: 'Music and mathematics meet in frequency ratios, tuning, rhythm (Euclidean rhythms), symmetry (transposition and inversion as group operations) and combinatorics.', keyPoints: ['Ratios, symmetry, counting.'], related: ['Y.5.3', 'E.1.18'] },
  'Y.5.2': { summary: 'The Fibonacci sequence and golden ratio (≈ 1.618) have been found (or proposed) in the proportions of works by Bartók, Debussy and others.', keyPoints: ['≈ 0.618 points of climax.'], related: ['Y.1.9'] },
  'Y.5.3': { summary: 'Group theory models transposition and inversion as operations in the dihedral group of order 24 acting on the 12 pitch classes.', keyPoints: ['Transpose/invert as a group.'], related: ['Y.2.5'] },
  'Y.5.4': { summary: 'The Tonnetz is a grid of notes where moves along axes are 5ths, major 3rds and minor 3rds; triads form triangles and neo-Riemannian moves flip between them.', keyPoints: ['Grid of 5ths and 3rds.'], related: ['N.1.14'] },
  'Y.5.5': { summary: 'There are 2¹² = 4096 subsets of the 12 notes, 2048 scales containing the root, and 224 set classes under transposition and inversion (352 under transposition alone), counting the empty and full sets.', keyPoints: ['4096 subsets.', '2048 scales with a root.'], related: ['F.6.5'] },
} satisfies DeepeningMap
