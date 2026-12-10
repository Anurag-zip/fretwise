import type { DeepeningMap } from '../explanations'

// Section AC · History of music theory & music: deep lessons (merged on top of explanations/AC.ts).

export default {
  // ── AC.1 Ancient and medieval ───────────────────────────────
  'AC.1.1': { summary: 'Pythagoras (6th century BC) is credited with finding that simple string-length ratios (2:1, 3:2, 4:3) give consonant intervals, demonstrated on the monochord.', keyPoints: ['Ratios = consonance.', 'Monochord.'], diagrams: [{ type: 'harmonics', count: 4, fundamental: 'C3', caption: 'String divided into 2, 3 and 4 parts: octave, 5th, 4th.' }], related: ['Z.1.2', 'E.1.18'] },
  'AC.1.2': { summary: 'Aristoxenus (4th century BC) based theory on perception rather than ratios; Ptolemy (2nd century AD) combined mathematics with listening in his "Harmonics".', keyPoints: ['Ear vs ratio.'], related: ['G.4.4'] },
  'AC.1.3': { summary: 'The Natya Shastra (attributed to Bharata, c. 200 BC–200 AD) is the oldest Indian treatise on performing arts, describing shrutis, svaras and gramas.', keyPoints: ['Indian foundational text.'], related: ['AA.7.1'] },
  'AC.1.4': { summary: 'Sarangadeva’s Sangita Ratnakara (13th century) is the major medieval Indian music treatise, a common root of Hindustani and Carnatic theory.', keyPoints: ['13th-century treatise.'], related: ['AC.1.3'] },
  'AC.1.5': { summary: 'Boethius’ "De institutione musica" (c. 500 AD) passed Greek theory to medieval Europe, dividing music into musica mundana, humana and instrumentalis.', keyPoints: ['Greek theory to the Middle Ages.'], related: ['AC.1.2'] },
  'AC.1.6': { summary: 'Guido of Arezzo (c. 991–1033) introduced staff lines, the ut–re–mi syllables, hexachords and the Guidonian hand as a memory aid.', keyPoints: ['Staff, solmization.'], related: ['B.1.10', 'B.2.1'] },
  'AC.1.7': { summary: 'The rhythmic modes (12th–13th century, Notre-Dame school) were six repeating long–short patterns, the first system of measured rhythm.', keyPoints: ['Six patterns.'], related: ['B.2.23'] },
  'AC.1.8': { summary: 'Ars antiqua (13th century) and Ars nova (14th century: Philippe de Vitry, Machaut) developed notation, duple rhythm and isorhythm.', keyPoints: ['Ars nova = new notation.'], related: ['C.4.19'] },
  'AC.1.9': { summary: 'Islamic-world theorists such as al-Farabi (10th century) and Safi al-Din al-Urmawi (13th century) systematised scales, intervals and rhythmic cycles.', keyPoints: ['al-Farabi, Safi al-Din.'], related: ['AB.1.1'] },
  'AC.1.10': { summary: 'Chinese theory derived 12 lü (pitch pipes) by alternately cutting and extending lengths by a third (the "three-part loss and gain"), like stacked 5ths.', keyPoints: ['12 pitch pipes.'], related: ['Z.1.2'] },

  // ── AC.2 Early modern ───────────────────────────────────────
  'AC.2.1': { summary: 'Gioseffo Zarlino’s "Le istitutioni harmoniche" (1558) recognised the major and minor triads as the basic consonant chords, justified by ratios 4:5:6.', keyPoints: ['Triads, 1558.'], related: ['I.1.3'] },
  'AC.2.2': { summary: 'Tonality (major and minor keys with functional harmony) took shape during the 17th century, replacing the modal system.', keyPoints: ['17th century.'], related: ['H.1.15'] },
  'AC.2.3': { summary: 'Basso continuo (c. 1600–1750) is a bass line with figures that keyboard, lute or guitar players realised as chords.', keyPoints: ['Figured bass practice.'], related: ['B.2.19'] },
  'AC.2.4': { summary: 'Fux’s "Gradus ad Parnassum" (1725) taught species counterpoint and shaped composition teaching for centuries.', keyPoints: ['Species counterpoint.'], related: ['O.1.8'] },
  'AC.2.5': { summary: 'Rameau’s "Treatise on Harmony" (1722) introduced chord roots, inversions and the fundamental bass.', keyPoints: ['Chord roots.'], related: ['L.1.16'] },
  'AC.2.6': { summary: 'The partimento tradition (Naples, 18th century) trained composers through improvisation over bass lines.', keyPoints: ['Improvised realisation.'], related: ['N.2.4'] },
  'AC.2.7': { summary: 'Heinrich Christoph Koch (1780s–90s) described phrase structure and form in terms of punctuation, influencing later form theory.', keyPoints: ['Phrases as punctuation.'], related: ['S.2.1'] },

  // ── AC.3 Modern theory ──────────────────────────────────────
  'AC.3.1': { summary: 'Hugo Riemann (1849–1919) proposed function theory (T, S, D) and dualism between major and minor.', keyPoints: ['Function theory.'], related: ['L.1.17'] },
  'AC.3.2': { summary: 'Heinrich Schenker (1868–1935) analysed tonal music as elaborations of a simple background structure (Ursatz).', keyPoints: ['Layers of reduction.'], related: ['AD.1.4'] },
  'AC.3.3': { summary: 'Schoenberg’s "Theory of Harmony" (1911) treated tonal harmony thoroughly while questioning its limits.', keyPoints: ['1911.'], related: ['Y.1.5'] },
  'AC.3.4': { summary: 'Paul Hindemith’s "Craft of Musical Composition" (1937) ranked intervals and chords by tension based on the harmonic series.', keyPoints: ['Interval ranking.'], related: ['Y.1.8'] },
  'AC.3.5': { summary: 'V. N. Bhatkhande (1860–1936) collected Hindustani compositions and devised the thaat system and a notation for Hindustani music.', keyPoints: ['Thaat system.'], related: ['AA.2.2'] },
  'AC.3.6': { summary: 'Allen Forte’s "The Structure of Atonal Music" (1973) systematised pitch-class set theory.', keyPoints: ['Set theory.'], related: ['Y.2.1'] },
  'AC.3.7': { summary: 'George Russell’s Lydian Chromatic Concept (1953) was the first theory book to come out of jazz and influenced modal jazz.', keyPoints: ['Jazz theory, 1953.'], related: ['V.1.17'] },
  'AC.3.8': { summary: 'Lerdahl and Jackendoff’s "A Generative Theory of Tonal Music" (1983) modelled how listeners perceive grouping, meter and prolongation.', keyPoints: ['Cognitive theory.'], related: ['AC.3.2'] },
  'AC.3.9': { summary: 'Neo-Riemannian theory (David Lewin, Richard Cohn, 1980s–90s) analyses chromatic triadic progressions with P, L, R transformations.', keyPoints: ['P, L, R.'], related: ['N.1.14'] },
  'AC.3.10': { summary: 'Dmitri Tymoczko’s "A Geometry of Music" (2011) models chords and voice leading in geometric spaces.', keyPoints: ['Chord geometry.'], related: ['N.1.15'] },
  'AC.3.11': { summary: 'Computational musicology and corpus studies analyse large collections of music with software (e.g. chord statistics in pop songs).', keyPoints: ['Data-driven analysis.'], related: ['AD.1.14'] },

  // ── AC.4 Eras ───────────────────────────────────────────────
  'AC.4.1': {
    summary: 'Medieval era (c. 500–1400): Gregorian chant, early polyphony (organum), troubadours, Notre-Dame school, Machaut.',
    keyPoints: ['Chant, organum.'],
    diagrams: [{ type: 'timeline', events: [{ when: '500–1400', what: 'Medieval' }, { when: '1400–1600', what: 'Renaissance' }, { when: '1600–1750', what: 'Baroque' }, { when: '1750–1820', what: 'Classical' }, { when: '1820–1900', what: 'Romantic' }, { when: '1900–2000', what: '20th century' }, { when: '2000–', what: 'Contemporary' }], caption: 'Eras of Western classical music.' }],
    related: ['AC.4.2'],
  },
  'AC.4.2': { summary: 'Renaissance (1400–1600): smooth vocal polyphony (Josquin, Palestrina), madrigals, lute music and the printing of music.', keyPoints: ['Vocal polyphony, lute.'], related: ['AC.4.3'] },
  'AC.4.3': { summary: 'Baroque (1600–1750): opera, basso continuo, major/minor tonality, fugue, concerto (Monteverdi, Vivaldi, Bach, Handel).', keyPoints: ['Continuo, fugue.'], related: ['AC.4.4'] },
  'AC.4.4': { summary: 'Classical (1750–1820): clarity and balance, sonata form, symphony, string quartet (Haydn, Mozart, early Beethoven).', keyPoints: ['Sonata form.'], related: ['AC.4.5'] },
  'AC.4.5': { summary: 'Romantic (1820–1900): expression, chromatic harmony, virtuosity, nationalism (Chopin, Liszt, Wagner, Brahms, Tchaikovsky).', keyPoints: ['Expression, chromaticism.'], related: ['AC.4.6'] },
  'AC.4.6': { summary: '20th century: impressionism, atonality, serialism, neoclassicism, minimalism, electronic music, and jazz and popular music becoming dominant.', keyPoints: ['Many directions.'], related: ['Y.1.1'] },
  'AC.4.7': { summary: 'Contemporary (21st century): stylistic pluralism, digital production, global influences, and blurred lines between classical, popular and electronic music.', keyPoints: ['Pluralism.'], related: ['AC.4.6'] },

  // ── AC.5 Popular and instrument histories ───────────────────
  'AC.5.1': {
    summary: 'The guitar descends from lutes, the vihuela and the Baroque guitar (5 courses). The six-string classical guitar took shape in the 19th century (Antonio de Torres), then came steel-string, archtop and electric guitars.',
    keyPoints: ['Lute → vihuela → Baroque → classical → electric.'],
    diagrams: [{ type: 'timeline', events: [{ when: '1500s', what: 'Vihuela and four-course guitar in Spain' }, { when: '1600s', what: 'Five-course Baroque guitar' }, { when: 'c. 1850s', what: 'Torres designs the modern classical guitar' }, { when: '1900s–30s', what: 'Steel-string flat-tops and archtops (Martin, Gibson)' }, { when: '1930s', what: 'Electric guitar (Rickenbacker "Frying Pan", Gibson ES-150)' }, { when: '1950s', what: 'Solid bodies: Fender Telecaster (1950), Gibson Les Paul (1952), Stratocaster (1954)' }], caption: 'Guitar history.' }],
    related: ['AC.5.4'],
  },
  'AC.5.2': { summary: 'The blues grew from African-American work songs and spirituals in the late 19th century, became recorded in the 1920s and electrified in Chicago in the 1940s–50s.', keyPoints: ['Deep South to Chicago.'], related: ['W.1.1'] },
  'AC.5.3': { summary: 'Jazz developed from New Orleans (c. 1900) through swing, bebop, cool, hard bop, modal, free and fusion.', keyPoints: ['Eras of jazz.'], related: ['V.3.1'] },
  'AC.5.4': { summary: 'Rock grew from 1950s rock and roll (Chuck Berry, Elvis), through the 1960s British Invasion and psychedelia, to hard rock, punk, metal, alternative and beyond.', keyPoints: ['1950s on.'], related: ['W.1.16'] },
  'AC.5.5': { summary: 'Recording changed music: phonograph (1877), electrical recording (1925), magnetic tape (1940s), multitrack (1950s–60s), digital (1980s), DAWs and streaming.', keyPoints: ['Recording technologies.'], diagrams: [{ type: 'timeline', events: [{ when: '1877', what: 'Edison’s phonograph' }, { when: '1925', what: 'Electrical recording' }, { when: '1948', what: 'Tape and LP records' }, { when: '1960s', what: 'Multitrack studios' }, { when: '1982', what: 'Compact disc' }, { when: '2000s', what: 'DAWs, MP3, streaming' }], caption: 'Recording history.' }], related: ['AC.5.6'] },
  'AC.5.6': { summary: 'Electronic music: theremin (1920), musique concrète (1948), synthesizers (Moog, 1960s), drum machines, MIDI (1983), samplers and computer production.', keyPoints: ['Synths, MIDI, computers.'], related: ['Y.4.7'] },
} satisfies DeepeningMap
