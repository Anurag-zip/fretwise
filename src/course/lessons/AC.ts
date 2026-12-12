import type { DeepeningMap } from '../explanations'

// Section AC · History of music theory & music: deep lessons (merged on top of explanations/AC.ts).

export default {
  // ── AC.1 Ancient and medieval ───────────────────────────────
  'AC.1.1': {
    more: [
      'The monochord, a single string stretched over a soundbox with a movable bridge, let Pythagoreans demonstrate that halving a string gives the octave (2:1), two-thirds gives the fifth (3:2) and three-quarters gives the fourth (4:3). These discoveries linked music to number and influenced philosophy, astronomy and science for two thousand years.',
      'You can reproduce the experiment on guitar: the 12th fret halves the string (octave), the 7th fret is close to two-thirds (fifth) and the 5th fret is three-quarters (fourth). Touch the harmonics at those points to hear the pure ratios.',
    ], summary: 'Pythagoras (6th century BC) is credited with finding that simple string-length ratios (2:1, 3:2, 4:3) give consonant intervals, demonstrated on the monochord.', keyPoints: ['Ratios = consonance.', 'Monochord.'], diagrams: [{ type: 'harmonics', count: 4, fundamental: 'C3', caption: 'String divided into 2, 3 and 4 parts: octave, 5th, 4th.' }], related: ['Z.1.2', 'E.1.18'] },
  'AC.1.2': {
    more: [
      'Ptolemy, writing in the 2nd century CE, combined mathematical ratios with listening, proposing tunings that included pure thirds. Greek theory also described the three genera of tetrachords (diatonic, chromatic and enharmonic) and named modes after regions.',
      'These debates between reason and the ear continue today: should tuning follow mathematics or perception? For guitarists, the answer is practical: equal temperament is a compromise between the two.',
    ], summary: 'Aristoxenus (4th century BC) based theory on perception rather than ratios; Ptolemy (2nd century AD) combined mathematics with listening in his "Harmonics".', keyPoints: ['Ear vs ratio.'], related: ['G.4.4'] },
  'AC.1.3': {
    more: [
      'The Natya Shastra covers drama, dance and music together, describing svaras, shrutis, jatis (early melodic types), rhythm and the theory of rasa (aesthetic emotion). It treats music as part of a complete performing art.',
      'For guitarists exploring Indian music, the text explains why mood (rasa) is central to raga performance. Its ideas still shape how Indian musicians think about expression.',
    ], summary: 'The Natya Shastra (attributed to Bharata, c. 200 BC–200 AD) is the oldest Indian treatise on performing arts, describing shrutis, svaras and gramas.', keyPoints: ['Indian foundational text.'], related: ['AA.7.1'] },
  'AC.1.4': {
    more: [
      'Sarangadeva’s treatise bridges ancient and later Indian music, written before the division into Hindustani and Carnatic traditions. Both traditions consider it a key source.',
      'It describes hundreds of ragas, as well as instruments, dance and the qualities of good singers. Studying it shows how long Indian music theory has been developing.',
    ], summary: 'Sarangadeva’s Sangita Ratnakara (13th century) is the major medieval Indian music treatise, a common root of Hindustani and Carnatic theory.', keyPoints: ['13th-century treatise.'], related: ['AC.1.3'] },
  'AC.1.5': {
    more: [
      'Boethius described three kinds of music: musica mundana (the harmony of the cosmos), musica humana (harmony of body and soul) and musica instrumentalis (actual sounding music). This idea that music reflects universal order shaped medieval thinking.',
      'His book was a standard university text for centuries, ensuring that Pythagorean ratios remained the basis of European music theory.',
    ], summary: 'Boethius’ "De institutione musica" (c. 500 AD) passed Greek theory to medieval Europe, dividing music into musica mundana, humana and instrumentalis.', keyPoints: ['Greek theory to the Middle Ages.'], related: ['AC.1.2'] },
  'AC.1.6': {
    more: [
      'Guido’s hexachords (six-note groups ut re mi fa sol la) and syllables, taken from a hymn, helped singers learn chants quickly. The Guidonian hand used the joints of the hand as a memory aid for pitches.',
      'These ideas evolved into modern solfège (do re mi) and the staff notation we use today. For guitarists, solfège is still a powerful way to train the ear.',
    ], summary: 'Guido of Arezzo (c. 991–1033) introduced staff lines, the ut–re–mi syllables, hexachords and the Guidonian hand as a memory aid.', keyPoints: ['Staff, solmization.'], related: ['B.1.10', 'B.2.1'] },
  'AC.1.7': {
    more: [
      'The rhythmic modes were patterns of long and short values, similar to poetic meters, used in the polyphony of Léonin and Pérotin at Notre Dame in Paris. They were an early step towards notating rhythm precisely.',
      'These patterns gave medieval polyphony a strong, dance-like pulse and led to later developments in rhythmic notation.',
    ], summary: 'The rhythmic modes (12th–13th century, Notre-Dame school) were six repeating long–short patterns, the first system of measured rhythm.', keyPoints: ['Six patterns.'], related: ['B.2.23'] },
  'AC.1.8': {
    more: [
      'Ars nova introduced new notation for duple and triple divisions, syncopation and more complex rhythms, allowing composers such as Machaut to write intricate secular and sacred music.',
      'The period also saw the rise of isorhythm and secular song forms, laying foundations for Renaissance polyphony.',
    ], summary: 'Ars antiqua (13th century) and Ars nova (14th century: Philippe de Vitry, Machaut) developed notation, duple rhythm and isorhythm.', keyPoints: ['Ars nova = new notation.'], related: ['C.4.19'] },
  'AC.1.9': {
    more: [
      'Al-Farabi described instruments, tunings and modes; Safi al-Din al-Urmawi (13th century) systematised scales and rhythmic cycles, influencing Arabic, Persian and Turkish music.',
      'These works preserved and expanded Greek theory, adding new observations on microtonal intervals and modes.',
    ], summary: 'Islamic-world theorists such as al-Farabi (10th century) and Safi al-Din al-Urmawi (13th century) systematised scales, intervals and rhythmic cycles.', keyPoints: ['al-Farabi, Safi al-Din.'], related: ['AB.1.1'] },
  'AC.1.10': {
    more: [
      'The lü system generated pitches with a cycle of fifths, similar to Pythagorean tuning. Chinese theorists also faced the problem that the cycle does not close exactly.',
      'In 1584, Zhu Zaiyu calculated equal temperament precisely, one of the earliest known accurate descriptions of the system.',
    ], summary: 'Chinese theory derived 12 lü (pitch pipes) by alternately cutting and extending lengths by a third (the "three-part loss and gain"), like stacked 5ths.', keyPoints: ['12 pitch pipes.'], related: ['Z.1.2'] },

  // ── AC.2 Early modern ───────────────────────────────────────
  'AC.2.1': {
    more: [
      'Zarlino argued that the major and minor triads are the foundation of harmony, explaining them through the harmonic series and just intonation. His ideas helped shape the transition to tonal harmony.',
      'He also described rules for counterpoint and treated the major and minor modes as two basic types, anticipating the modern major–minor system.',
    ], summary: 'Gioseffo Zarlino’s "Le istitutioni harmoniche" (1558) recognised the major and minor triads as the basic consonant chords, justified by ratios 4:5:6.', keyPoints: ['Triads, 1558.'], related: ['I.1.3'] },
  'AC.2.2': {
    more: [
      'During the 17th century, composers increasingly built music on chord progressions and functional harmony, with clear cadences and key relationships. Opera, sonatas and concertos developed alongside this new tonal language.',
      'The shift from modes to major and minor keys created the framework that still shapes most Western music today.',
    ], summary: 'Tonality (major and minor keys with functional harmony) took shape during the 17th century, replacing the modal system.', keyPoints: ['17th century.'], related: ['H.1.15'] },
  'AC.2.3': {
    more: [
      'Basso continuo allowed keyboard and lute players to improvise accompaniments from a bass line and figures. It was the foundation of Baroque ensemble music.',
      'For guitarists, continuo practice on Baroque guitar or theorbo is an important historical skill and a great way to learn harmony.',
    ], summary: 'Basso continuo (c. 1600–1750) is a bass line with figures that keyboard, lute or guitar players realised as chords.', keyPoints: ['Figured bass practice.'], related: ['B.2.19'] },
  'AC.2.4': {
    more: [
      'Fux’s method used a dialogue between teacher and student and focused on Palestrina’s style. It became the standard counterpoint text for generations of composers.',
      'Its systematic approach is still used in teaching today.',
    ], summary: 'Fux’s "Gradus ad Parnassum" (1725) taught species counterpoint and shaped composition teaching for centuries.', keyPoints: ['Species counterpoint.'], related: ['O.1.8'] },
  'AC.2.5': {
    more: [
      'Rameau’s idea of chord roots and inversions simplified harmony and introduced functional thinking. His fundamental bass concept explains why certain progressions sound strong.',
      'His theory laid the foundation for modern harmony teaching.',
    ], summary: 'Rameau’s "Treatise on Harmony" (1722) introduced chord roots, inversions and the fundamental bass.', keyPoints: ['Chord roots.'], related: ['L.1.16'] },
  'AC.2.6': {
    more: [
      'Partimenti were bass lines given to students to realise at the keyboard, teaching harmony, counterpoint and improvisation through patterns.',
      'Recent research has revived interest in partimenti as a practical way to learn composition.',
    ], summary: 'The partimento tradition (Naples, 18th century) trained composers through improvisation over bass lines.', keyPoints: ['Improvised realisation.'], related: ['N.2.4'] },
  'AC.2.7': {
    more: [
      'Koch described how phrases combine into periods and larger forms, influencing later theories of musical form.',
      'His work provides insight into how 18th-century musicians thought about melody and structure.',
    ], summary: 'Heinrich Christoph Koch (1780s–90s) described phrase structure and form in terms of punctuation, influencing later form theory.', keyPoints: ['Phrases as punctuation.'], related: ['S.2.1'] },

  // ── AC.3 Modern theory ──────────────────────────────────────
  'AC.3.1': {
    more: [
      'Riemann’s theory groups chords by function, explaining substitutions and progressions. It remains central to music education in German-speaking countries.',
      'His ideas also inspired neo-Riemannian theory in the late 20th century.',
    ], summary: 'Hugo Riemann (1849–1919) proposed function theory (T, S, D) and dualism between major and minor.', keyPoints: ['Function theory.'], related: ['L.1.17'] },
  'AC.3.2': {
    more: [
      'Schenkerian analysis reveals how surface details elaborate deep structures, offering a powerful way to understand tonal music.',
      'Though complex, its ideas about prolongation and structure have shaped music theory worldwide.',
    ], summary: 'Heinrich Schenker (1868–1935) analysed tonal music as elaborations of a simple background structure (Ursatz).', keyPoints: ['Layers of reduction.'], related: ['AD.1.4'] },
  'AC.3.3': {
    more: [
      'Schoenberg’s textbook covers traditional harmony but also suggests that tonality could be extended, foreshadowing his later atonal and twelve-tone works.',
      'It remains a respected harmony text.',
    ], summary: 'Schoenberg’s "Theory of Harmony" (1911) treated tonal harmony thoroughly while questioning its limits.', keyPoints: ['1911.'], related: ['Y.1.5'] },
  'AC.3.4': {
    more: [
      'Hindemith’s theory ranks intervals by tension and provides a method for analysing and composing music beyond traditional tonality.',
      'His approach influenced 20th-century composition and teaching.',
    ], summary: 'Paul Hindemith’s "Craft of Musical Composition" (1937) ranked intervals and chords by tension based on the harmonic series.', keyPoints: ['Interval ranking.'], related: ['Y.1.8'] },
  'AC.3.5': {
    more: [
      'Bhatkhande travelled widely, collecting compositions from hereditary musicians who often guarded them closely, and published them in notation in his multi-volume Kramik Pustak Malika. He also founded music schools and conferences to make classical music teachable outside family lineages.',
      'His thaat system is a simplification, and some ragas fit awkwardly, but it remains the standard entry point for students. For guitarists, it is the easiest bridge between ragas and Western scales.',
    ], summary: 'V. N. Bhatkhande (1860–1936) collected Hindustani compositions and devised the thaat system and a notation for Hindustani music.', keyPoints: ['Thaat system.'], related: ['AA.2.2'] },
  'AC.3.6': {
    more: [
      'Before Forte, there was little consistent vocabulary for analysing atonal music. His system of prime forms, interval vectors and set-class numbers gave analysts precise tools to compare chords and motifs in composers like Schoenberg, Webern and Stravinsky.',
      'His work became central to American music-theory teaching. For a curious guitarist, it offers a way to name and compare unusual chords that have no traditional label.',
    ], summary: 'Allen Forte’s "The Structure of Atonal Music" (1973) systematised pitch-class set theory.', keyPoints: ['Set theory.'], related: ['Y.2.1'] },
  'AC.3.7': {
    more: [
      'Russell developed his concept partly while recovering from illness in the 1940s, and his ideas influenced Miles Davis, Bill Evans and the modal jazz of the late 1950s. He argued that the Lydian scale best represents a chord’s natural tonal gravity.',
      'His book offers a different view of tonality from the major-scale tradition. On guitar, compare Lydian and major over a maj7 chord to hear why he considered Lydian more stable.',
    ], summary: 'George Russell’s Lydian Chromatic Concept (1953) was the first theory book to come out of jazz and influenced modal jazz.', keyPoints: ['Jazz theory, 1953.'], related: ['V.1.17'] },
  'AC.3.8': {
    more: [
      'The theory describes four kinds of structure that listeners build: grouping (phrases), metrical structure (beats and bars), time-span reduction and prolongational reduction (tension and relaxation). It uses rules similar to those in linguistics.',
      'Their work was a milestone in music cognition and influenced research into how people perceive and remember music.',
    ], summary: 'Lerdahl and Jackendoff’s "A Generative Theory of Tonal Music" (1983) modelled how listeners perceive grouping, meter and prolongation.', keyPoints: ['Cognitive theory.'], related: ['AC.3.2'] },
  'AC.3.9': {
    more: [
      'Neo-Riemannian theory revived Riemann’s ideas about triad relationships and focused on the parsimonious voice leading of chromatic progressions. Cohn showed that many late-Romantic progressions follow hexatonic and octatonic cycles.',
      'It is now a standard tool for analysing film music, where chromatic mediants and smooth triad shifts are common. On guitar, P, L and R moves are easy to hear on the top three strings.',
    ], summary: 'Neo-Riemannian theory (David Lewin, Richard Cohn, 1980s–90s) analyses chromatic triadic progressions with P, L, R transformations.', keyPoints: ['P, L, R.'], related: ['N.1.14'] },
  'AC.3.10': {
    more: [
      'Tymoczko shows that chords can be seen as points in geometric spaces called orbifolds, where nearby chords are connected by small voice-leading moves. This explains why certain progressions recur across styles from Renaissance to jazz.',
      'His book also offers practical advice for composers about voice leading and scale choice, linking abstract mathematics with musical practice.',
    ], summary: 'Dmitri Tymoczko’s "A Geometry of Music" (2011) models chords and voice leading in geometric spaces.', keyPoints: ['Chord geometry.'], related: ['N.1.15'] },
  'AC.3.11': {
    more: [
      'Corpus studies have tested ideas such as how often certain chord progressions occur in pop, how melodies end, and how styles change over time. Large datasets reveal patterns that individual analysis might miss.',
      'For musicians, these findings confirm practical intuitions, for example that I–V–vi–IV and its rotations dominate modern pop, and they offer data-driven insights into style.',
    ], summary: 'Computational musicology and corpus studies analyse large collections of music with software (e.g. chord statistics in pop songs).', keyPoints: ['Data-driven analysis.'], related: ['AD.1.14'] },

  // ── AC.4 Eras ───────────────────────────────────────────────
  'AC.4.1': {
    more: [
      'Medieval music developed in monasteries and courts, with Gregorian chant at its centre. Organum added parallel and then independent voices, and secular songs by troubadours and trouvères flourished.',
      'Notation developed from neumes to the staff and rhythmic modes. For guitarists, medieval melodies can be arranged with open-string drones and simple modal harmony.',
    ],
    summary: 'Medieval era (c. 500–1400): Gregorian chant, early polyphony (organum), troubadours, Notre-Dame school, Machaut.',
    keyPoints: ['Chant, organum.'],
    diagrams: [{ type: 'timeline', events: [{ when: '500–1400', what: 'Medieval' }, { when: '1400–1600', what: 'Renaissance' }, { when: '1600–1750', what: 'Baroque' }, { when: '1750–1820', what: 'Classical' }, { when: '1820–1900', what: 'Romantic' }, { when: '1900–2000', what: '20th century' }, { when: '2000–', what: 'Contemporary' }], caption: 'Eras of Western classical music.' }],
    related: ['AC.4.2'],
  },
  'AC.4.2': {
    more: [
      'The Renaissance saw rich vocal polyphony by Josquin, Palestrina and Byrd, the rise of printed music and a growing repertoire for instruments, especially the lute and vihuela. Music became more harmonically oriented, with triads at its core.',
      'Guitarists can explore Renaissance music through lute transcriptions by Dowland and Milán, which fit the guitar well with the G string tuned to F♯.',
    ], summary: 'Renaissance (1400–1600): smooth vocal polyphony (Josquin, Palestrina), madrigals, lute music and the printing of music.', keyPoints: ['Vocal polyphony, lute.'], related: ['AC.4.3'] },
  'AC.4.3': {
    more: [
      'The Baroque era established tonality, basso continuo, opera, the concerto and the fugue. Composers like Monteverdi, Bach, Handel and Vivaldi created music with strong rhythms, ornamented melodies and functional harmony.',
      'Guitarists often play Bach’s lute suites and Baroque guitar music by Sanz and de Visée, and continuo practice offers a deep understanding of harmony.',
    ], summary: 'Baroque (1600–1750): opera, basso continuo, major/minor tonality, fugue, concerto (Monteverdi, Vivaldi, Bach, Handel).', keyPoints: ['Continuo, fugue.'], related: ['AC.4.4'] },
  'AC.4.4': {
    more: [
      'The Classical era favoured clarity, balance and elegant melodies over simpler harmonies. Haydn, Mozart and early Beethoven developed the sonata, symphony and string quartet.',
      'The guitar flourished in this period with composers such as Fernando Sor, Mauro Giuliani and Matteo Carcassi, whose studies and sonatas are core repertoire.',
    ], summary: 'Classical (1750–1820): clarity and balance, sonata form, symphony, string quartet (Haydn, Mozart, early Beethoven).', keyPoints: ['Sonata form.'], related: ['AC.4.5'] },
  'AC.4.5': {
    more: [
      'Romantic composers expanded harmony, form and orchestral colour to express intense emotions and stories, from Schubert and Chopin to Wagner and Brahms. Nationalist composers drew on folk music.',
      'For guitar, Francisco Tárrega and later Romantic-style composers wrote expressive pieces, and many Romantic piano works have been transcribed for guitar.',
    ], summary: 'Romantic (1820–1900): expression, chromatic harmony, virtuosity, nationalism (Chopin, Liszt, Wagner, Brahms, Tchaikovsky).', keyPoints: ['Expression, chromaticism.'], related: ['AC.4.6'] },
  'AC.4.6': {
    more: [
      'The 20th century saw impressionism, atonality, serialism, neoclassicism, minimalism and electronic music, alongside jazz, blues and rock. Recording and radio spread music globally.',
      'The guitar became central to popular music and also gained a modern classical repertoire through composers like Villa-Lobos, Britten and Brouwer.',
    ], summary: '20th century: impressionism, atonality, serialism, neoclassicism, minimalism, electronic music, and jazz and popular music becoming dominant.', keyPoints: ['Many directions.'], related: ['Y.1.1'] },
  'AC.4.7': {
    more: [
      'Contemporary music blends classical, popular and global traditions, using technology for composition and performance. Composers write for traditional ensembles, electronics and mixed media.',
      'Guitarists today work across styles, from classical concert repertoire to experimental, ambient and production-based music.',
    ], summary: 'Contemporary (21st century): stylistic pluralism, digital production, global influences, and blurred lines between classical, popular and electronic music.', keyPoints: ['Pluralism.'], related: ['AC.4.6'] },

  // ── AC.5 Popular and instrument histories ───────────────────
  'AC.5.1': {
    more: [
      'The guitar’s ancestors include the Renaissance four-course guitar and vihuela, followed by the five-course Baroque guitar. Six single strings became standard around 1800, and Antonio de Torres designed the modern classical guitar in the mid-19th century.',
      'In the 20th century, C.F. Martin developed steel-string acoustics, and electric guitars from Gibson and Fender transformed popular music. Today, the guitar is one of the world’s most widely played instruments.',
    ],
    summary: 'The guitar descends from lutes, the vihuela and the Baroque guitar (5 courses). The six-string classical guitar took shape in the 19th century (Antonio de Torres), then came steel-string, archtop and electric guitars.',
    keyPoints: ['Lute → vihuela → Baroque → classical → electric.'],
    diagrams: [{ type: 'timeline', events: [{ when: '1500s', what: 'Vihuela and four-course guitar in Spain' }, { when: '1600s', what: 'Five-course Baroque guitar' }, { when: 'c. 1850s', what: 'Torres designs the modern classical guitar' }, { when: '1900s–30s', what: 'Steel-string flat-tops and archtops (Martin, Gibson)' }, { when: '1930s', what: 'Electric guitar (Rickenbacker "Frying Pan", Gibson ES-150)' }, { when: '1950s', what: 'Solid bodies: Fender Telecaster (1950), Gibson Les Paul (1952), Stratocaster (1954)' }], caption: 'Guitar history.' }],
    related: ['AC.5.4'],
  },
  'AC.5.2': {
    more: [
      'The blues grew from African American work songs, spirituals and field hollers, spread through recordings in the 1920s and moved north with the Great Migration, becoming electric in Chicago.',
      'It shaped jazz, R&B, rock and roll and rock, and its guitar language of bends, vibrato and call-and-response is still fundamental for guitarists.',
    ], summary: 'The blues grew from African-American work songs and spirituals in the late 19th century, became recorded in the 1920s and electrified in Chicago in the 1940s–50s.', keyPoints: ['Deep South to Chicago.'], related: ['W.1.1'] },
  'AC.5.3': {
    more: [
      'Jazz developed from New Orleans ensembles through swing, bebop, cool, hard bop, modal, free and fusion styles, each expanding harmony, rhythm and improvisation.',
      'Guitarists such as Django Reinhardt, Charlie Christian, Wes Montgomery, Jim Hall and Pat Metheny shaped jazz guitar at each stage.',
    ], summary: 'Jazz developed from New Orleans (c. 1900) through swing, bebop, cool, hard bop, modal, free and fusion.', keyPoints: ['Eras of jazz.'], related: ['V.3.1'] },
  'AC.5.4': {
    more: [
      'Rock grew from blues, R&B and country in the 1950s and diversified into many styles: psychedelic, hard rock, punk, metal, alternative and more.',
      'The electric guitar became its symbol, with players like Chuck Berry, Jimi Hendrix, Jimmy Page and Eddie Van Halen redefining what the instrument could do.',
    ], summary: 'Rock grew from 1950s rock and roll (Chuck Berry, Elvis), through the 1960s British Invasion and psychedelia, to hard rock, punk, metal, alternative and beyond.', keyPoints: ['1950s on.'], related: ['W.1.16'] },
  'AC.5.5': {
    more: [
      'Recording changed music from a live experience to something that could be repeated, edited and shared worldwide. Multitrack recording allowed studio creativity, and digital technology made home recording possible.',
      'For guitarists, recording knowledge is now part of musicianship: you can produce, record and release music from home.',
    ], summary: 'Recording changed music: phonograph (1877), electrical recording (1925), magnetic tape (1940s), multitrack (1950s–60s), digital (1980s), DAWs and streaming.', keyPoints: ['Recording technologies.'], diagrams: [{ type: 'timeline', events: [{ when: '1877', what: 'Edison’s phonograph' }, { when: '1925', what: 'Electrical recording' }, { when: '1948', what: 'Tape and LP records' }, { when: '1960s', what: 'Multitrack studios' }, { when: '1982', what: 'Compact disc' }, { when: '2000s', what: 'DAWs, MP3, streaming' }], caption: 'Recording history.' }], related: ['AC.5.6'] },
  'AC.5.6': {
    more: [
      'Early electronic instruments such as the theremin were followed by tape studios, synthesizers (Moog, Buchla) and digital sampling. Electronic music influenced pop, dance and film music.',
      'Guitarists use electronic effects, MIDI and software to expand their sound, and many modern styles blend guitars with electronic production.',
    ], summary: 'Electronic music: theremin (1920), musique concrète (1948), synthesizers (Moog, 1960s), drum machines, MIDI (1983), samplers and computer production.', keyPoints: ['Synths, MIDI, computers.'], related: ['Y.4.7'] },
} satisfies DeepeningMap
