import type { DeepeningMap } from '../explanations'

// Section T · Form & structure: deep lessons (merged on top of explanations/T.ts).

const JAM = { label: 'Jam over a backing track', to: '/solos?tab=jam' }

export default {
  'T.1.1': {
    summary: 'Form is the large-scale structure of a piece. Sections are labelled with letters: A for the first idea, B for a contrast, A′ for a varied return.',
    more: ['Hearing form lets you predict what comes next and learn songs faster. Write song maps as letters before learning the details.', 'Letters describe musical content, not time: a long verse and a short verse with the same music both get the same letter. Prime marks (A′, A″) show that a section returns with changes, such as a new ending, different instrumentation or a key change.', 'On guitar, practise writing song maps for pieces you know, for example Intro–A–A–B–A–B–C–B–Outro. Then play through the song by following only the map. This is how session musicians learn songs quickly.'],
    keyPoints: ['Letters for sections.', 'A′ = varied A.'],
    related: ['T.1.2', 'T.1.3', 'T.1.4', 'T.3.1'],
  },
  'T.1.2': {
    more: [
      'Because the music repeats, strophic songs rely on lyrics, performance and small variations to keep interest: a change in strumming, dynamics or instrumentation from verse to verse. Many traditional ballads have dozens of verses.',
      'Strophic form is ideal for storytelling, where the words matter most. Folk singers often use it with simple, repeated chord patterns.',
      'On guitar, play a strophic folk song and vary your accompaniment each verse: fingerpicking, then strumming, then a fuller pattern. This keeps the repetition engaging.',
    ], summary: 'Strophic form (AAA) repeats the same music for each verse with new words: folk songs, hymns, many ballads.', keyPoints: ['Same music, new words.'], related: ['T.1.10'] },
  'T.1.3': {
    more: [
      'In Baroque binary form, the A section modulates to the dominant (or relative major in minor keys), and the B section begins there, often exploring other keys before returning to the tonic. Both sections usually end with similar cadential material.',
      'Bach’s dance suites and Scarlatti’s sonatas use binary form extensively.',
      'On guitar, many Baroque lute and guitar pieces are in binary form with repeats. When learning them, notice the cadence at the end of A in the new key and the return home at the end of B.',
    ], summary: 'Binary form (AB) has two contrasting sections, each often repeated (AABB): Baroque dances use it.', keyPoints: ['Two parts.', 'AABB.'], related: ['T.1.5', 'T.2.7'] },
  'T.1.4': {
    more: [
      'The B section usually contrasts in key, mood, texture or tempo, making the return of A feel like a homecoming. Ternary form is simple and satisfying, which is why it appears in many styles.',
      'The da capo aria of Baroque opera is a ternary form in which the singer ornaments the return of A.',
      'On guitar, write a short ternary piece: an A section in a major key, a B section in the relative minor, and a return to A.',
    ], summary: 'Ternary form (ABA) states an idea, contrasts it, then returns: da capo arias, minuet-trio-minuet.', keyPoints: ['Statement, contrast, return.'], related: ['T.2.4'] },
  'T.1.5': {
    more: [
      'The return of A material in the second half gives rounded binary a sense of closure similar to ternary form, while the repeats and key structure keep it binary. It became the basis for sonata form.',
      'Many Classical minuets and trios use rounded binary form.',
      'On guitar, look for the return of opening material near the end of the second half in Classical pieces. Recognising it helps you memorise and phrase the music.',
    ], summary: 'Rounded binary is AB with part of A returning at the end of B (A | B A′).', keyPoints: ['AB with a return.'], related: ['T.1.3'] },
  'T.1.6': {
    more: [
      'Through-composed music follows the narrative of the text or programme, so each section responds to new events or emotions. This makes it ideal for dramatic songs and film music.',
      'Because there is little repetition, through-composed pieces rely on motifs, harmony and orchestration for unity.',
      'On guitar, try composing a through-composed piece that follows a short story, with each section reflecting a different scene or mood.',
    ], summary: 'Through-composed form has no repeating sections: the music follows the text or story continuously.', keyPoints: ['No repeats.'], related: ['T.2.17'] },
  'T.1.7': {
    more: [
      'The rondo theme is usually catchy and lively, and the episodes provide contrast in key and mood. The returning theme gives a sense of familiarity and fun.',
      'Rondos are common in the final movements of Classical sonatas and concertos, often in a fast tempo.',
      'On guitar, write a short rondo: a catchy main theme (A), contrasting episodes (B and C), and returns of A between them.',
    ], summary: 'Rondo alternates a recurring refrain (A) with contrasting episodes: ABACA or ABACABA.', keyPoints: ['A keeps returning.'], diagrams: [{ type: 'table', head: ['Section', 'A', 'B', 'A', 'C', 'A', 'B', 'A'], rows: [['Role', 'Refrain', 'Episode', 'Refrain', 'Episode', 'Refrain', 'Episode', 'Refrain']], caption: 'Seven-part rondo.' }], related: ['T.2.2'] },
  'T.1.8': {
    more: [
      'Arch form creates a sense of symmetry and balance, with the central section as the climax. It can apply to a whole piece or to a single movement.',
      'Bartók’s string quartets and concertos use arch form, and some progressive rock pieces have similar symmetrical structures.',
      'On guitar, plan a piece with sections mirrored around a central climax, such as A–B–C–B–A.',
    ], summary: 'Arch form is symmetrical: ABCBA.', keyPoints: ['Mirror structure.'], related: ['T.1.7'] },
  'T.1.9': {
    more: [
      'Variations can change melody (ornamentation), harmony (new chords), rhythm (new metre), texture (accompaniment) or character (minor version). Composers often save the most dramatic variation for last.',
      'Famous examples include Bach’s Goldberg Variations and Mozart’s variations on “Twinkle Twinkle”. Fernando Sor’s variations on a theme by Mozart is a classic for guitar.',
      'On guitar, take a simple melody and create variations by changing rhythm, harmony or adding ornaments. This is a great improvisation exercise.',
    ], summary: 'Theme and variations states a theme then alters it repeatedly (melody, harmony, rhythm, texture) while keeping it recognisable.', keyPoints: ['Theme, then variations.'], related: ['T.2.9'] },
  'T.1.10': {
    more: [
      'Modified strophic form combines the simplicity of repetition with the flexibility to respond to dramatic moments in the text. Schubert often used it in his songs.',
      'In popular music, a last verse might change key, accompaniment or melody to give an emotional climax.',
      'On guitar, play a song with repeated verses and change the last one, perhaps with a new chord or a different rhythm.',
    ], summary: 'Modified strophic form repeats the verse music with changes, often in the last verse.', keyPoints: ['Mostly the same, some changes.'], related: ['T.1.2'] },
  'T.1.11': {
    more: [
      'Cyclic form gives a sense of unity and narrative to multi-movement works, as listeners recognise themes returning in new contexts. César Franck and Berlioz used it extensively.',
      'Concept albums in rock, such as those with recurring musical motifs, use similar techniques.',
      'On guitar, compose a set of short pieces that share a motif, transforming it in each piece.',
    ], summary: 'Cyclic form brings themes back across several movements of a larger work.', keyPoints: ['Themes recur across movements.'], related: ['T.2.12'] },
  'T.1.12': {
    more: [
      'Riff-based songs build energy through repetition and arrangement: adding or removing instruments, changing dynamics and varying the vocal melody. Many blues, rock and funk songs are built this way.',
      'Hook-based pop and hip-hop often repeat the same short loop throughout, with interest coming from vocals and production.',
      'On guitar, write a riff and build a song around it, varying the arrangement rather than the chords.',
    ], summary: 'Many rock and pop songs are built around a riff or hook that repeats through sections, with the arrangement changing around it.', keyPoints: ['Riff as backbone.'], related: ['S.1.10'], links: [{ label: 'Riffs library', to: '/solos?tab=library' }] },
  'T.2.1': {
    more: [
      'Sonata form creates drama through key contrast: the exposition sets up a tension between tonic and dominant themes, the development intensifies it, and the recapitulation resolves it by bringing both themes back in the tonic.',
      'Many sonata-form movements include an introduction and a coda.',
      'On guitar, study the form of a classical sonata movement (such as one by Sor or Giuliani) and identify the exposition, development and recapitulation.',
    ],
    summary: 'Sonata form: exposition (first theme in the tonic, second theme in the dominant or relative major), development (themes fragmented through keys), recapitulation (both themes in the tonic).',
    keyPoints: ['Exposition, development, recapitulation.', 'Key conflict and resolution.'],
    diagrams: [{ type: 'table', head: ['Section', 'Content', 'Key'], rows: [['Exposition', 'Theme 1, transition, theme 2, closing', 'I → V'], ['Development', 'Fragments, sequences', 'Many keys'], ['Recapitulation', 'Theme 1, theme 2', 'I'], ['Coda', 'Ending', 'I']], caption: 'Sonata form.' }],
    related: ['T.2.2', 'R.1.13'],
  },
  'T.2.2': {
    more: [
      'Sonata-rondo combines the returning theme of rondo with the key structure and development of sonata form, creating both familiarity and drama. Beethoven and Mozart used it in many finales.',
      'Its typical layout is A–B–A–C (development)–A–B–A, with B returning in the tonic.',
      'On guitar, listen to Classical finales and try to identify the returning main theme and the development section.',
    ], summary: 'Sonata-rondo combines rondo’s returning refrain with sonata’s key plan and development (ABACABA with C as a development).', keyPoints: ['Rondo + sonata.'], related: ['T.2.1', 'T.1.7'] },
  'T.2.3': {
    more: [
      'Fugues vary widely in structure, but most include an exposition where each voice enters with the subject, episodes that develop motifs, and entries in different keys. Many end with a stretto and a pedal point.',
      'Bach’s Well-Tempered Clavier contains 48 preludes and fugues, a cornerstone of Western music.',
      'On guitar, play simple fugues arranged for guitar or study Bach’s lute fugues to understand the procedure.',
    ], summary: 'A fugue is less a fixed form than a procedure: entries of a subject alternate with episodes, through several keys, ending in the tonic.', keyPoints: ['Procedure based on a subject.'], related: ['O.2.4'] },
  'T.2.4': {
    more: [
      'The minuet was a courtly dance in moderate triple time; the trio was originally played by three instruments, hence its name. The scherzo, introduced by Beethoven, is faster and more energetic.',
      'Both use ternary form, with the minuet or scherzo returning after the trio.',
      'On guitar, play a minuet by Sor or Bach and notice the ternary structure.',
    ], summary: 'Minuet and trio is a ternary dance movement in 3/4 (Minuet–Trio–Minuet); Beethoven turned it into the faster scherzo.', keyPoints: ['ABA in 3/4.', 'Scherzo is faster.'], related: ['T.1.4'] },
  'T.2.5': {
    more: [
      'Ritornello form contrasts the full orchestra with the soloist, creating dialogue and variety. Vivaldi’s concertos, such as The Four Seasons, are famous examples.',
      'In Classical concertos, the soloist often has a cadenza, an improvised or written solo passage near the end of the first movement.',
      'On guitar, listen to Vivaldi’s Concerto in D (originally for lute) or Rodrigo’s Concierto de Aranjuez, and identify the ritornello and solo sections.',
    ], summary: 'Baroque concertos use ritornello form: a recurring orchestral refrain (ritornello) alternates with soloist episodes.', keyPoints: ['Tutti refrain, solo episodes.'], related: ['T.2.13'] },
  'T.2.6': {
    more: [
      'The symphony developed in the 18th century and grew in size and ambition through Haydn, Mozart, Beethoven and later composers. Romantic symphonies often break the traditional structure.',
      'Each movement contrasts in tempo and character, creating a balanced, varied work.',
      'On guitar, listen to a Classical symphony and identify each movement’s form and character.',
    ], summary: 'A Classical symphony typically has four movements: fast (sonata form), slow, minuet/scherzo, fast finale.', keyPoints: ['Fast, slow, dance, fast.'], related: ['T.2.12'] },
  'T.2.7': {
    more: [
      'Each dance has a distinct character and rhythm, and composers stylised them for listening rather than dancing. Suites often begin with a prelude and include optional dances like minuets, gavottes and bourrées.',
      'Bach’s cello and lute suites are often played on guitar and are excellent examples.',
      'On guitar, play a Baroque suite movement and notice its dance rhythm and binary form.',
    ], summary: 'The Baroque suite is a set of dances in the same key: allemande, courante, sarabande, gigue, often with optional dances (minuet, bourrée, gavotte). Bach’s lute and cello suites are guitar favourites.', keyPoints: ['A-C-S-G.', 'Binary dances.'], related: ['T.1.3'] },
  'T.2.8': {
    more: [
      'These genres developed in the 18th and 19th centuries, often for piano. Chopin’s preludes, études and nocturnes are famous examples, as are Villa-Lobos’s études and preludes for guitar.',
      'Each genre has typical features: études focus on a technical challenge, nocturnes on lyrical melody.',
      'On guitar, play an étude by Sor, Carcassi or Villa-Lobos, focusing on its technical goal.',
    ], summary: 'Genres: a prelude introduces, an étude studies a technique, a nocturne is a lyrical night piece, an overture opens an opera or concert.', keyPoints: ['Names describe purpose.'], related: ['T.2.18'] },
  'T.2.9': {
    more: [
      'Passacaglias and chaconnes create continuous variation over a repeating bass or harmony, building intensity through changes in melody, texture and rhythm.',
      'Bach’s Chaconne in D minor is one of the greatest works for solo instrument and is a pinnacle of the guitar repertoire in transcription.',
      'On guitar, create a short chaconne by repeating a four-bar progression and improvising variations above it.',
    ], summary: 'Passacaglia and chaconne are variations over a repeating bass line or chord pattern (ground bass), e.g. Bach’s Chaconne in D minor.', keyPoints: ['Variations over a ground.'], related: ['T.1.9', 'C.4.15'] },
  'T.2.10': {
    more: [
      'Opera combines music, drama and staging; oratorio and cantata focus on music and text without staging. The Mass is a setting of the Catholic liturgy, with sections such as Kyrie, Gloria and Credo.',
      'These large vocal forms include recitatives, arias, choruses and instrumental sections.',
      'On guitar, listen to excerpts from operas and oratorios, and try arranging an aria melody for guitar.',
    ], summary: 'Opera (staged drama), oratorio (unstaged sacred drama), cantata (shorter vocal work) and Mass (liturgical setting) are large vocal genres.', keyPoints: ['Large vocal forms.'], related: ['T.2.17'] },
  'T.2.11': {
    more: [
      'Caplin’s approach focuses on how musical passages function: as beginnings, middles or endings. This helps explain why music feels like it starts, develops or concludes.',
      'The theory has become influential in music theory teaching and analysis.',
      'On guitar, analyse a Classical piece using Caplin’s categories, identifying sentences, periods and cadential functions.',
    ], summary: 'William Caplin’s theory of formal functions (1998) describes how passages begin, continue and end (presentation, continuation, cadential) in Classical music.', keyPoints: ['Beginning, middle, end functions.'], related: ['S.2.4'] },
  'T.2.12': {
    more: [
      'The cycle’s contrasting movements create variety in tempo, mood and form. Composers sometimes link movements thematically or play them without pause.',
      'Many guitar sonatas follow this structure, such as those by Sor and Ponce.',
      'On guitar, play a multi-movement sonata and notice the contrasts between movements.',
    ], summary: 'The multi-movement sonata cycle (sonata, symphony, quartet, concerto) groups contrasting movements into one work.', keyPoints: ['3–4 movements.'], related: ['T.2.6'] },
  'T.2.13': {
    more: [
      'The concerto grosso’s contrast between soloists and full orchestra creates variety and texture. Corelli’s Op. 6 concertos are classic examples.',
      'Bach’s Brandenburg Concertos feature various solo groups and instruments.',
      'On guitar, listen to a concerto grosso and identify the soloist group and orchestra.',
    ], summary: 'The concerto grosso (Corelli, Handel) contrasts a small group of soloists (concertino) with the full orchestra (ripieno).', keyPoints: ['Small group vs orchestra.'], related: ['T.2.5'] },
  'T.2.14': {
    more: [
      'Madrigals often used vivid word painting: rising lines for “ascending”, chromaticism for “grief”. They were popular entertainment for amateur singers.',
      'Composers such as Monteverdi and Gesualdo pushed the madrigal towards expressive extremes.',
      'On guitar, arrange a madrigal for guitar ensemble, with each guitarist playing one voice.',
    ], summary: 'The madrigal is a Renaissance secular song for several voices, often painting words with music.', keyPoints: ['Secular, word painting.'], related: ['T.2.15'] },
  'T.2.15': {
    more: [
      'Motets evolved from medieval polyphony with multiple texts to Renaissance works with smooth imitative counterpoint. They were central to church music.',
      'Josquin and Palestrina’s motets are models of Renaissance counterpoint.',
      'On guitar, arrange a motet for guitar ensemble to explore its polyphony.',
    ], summary: 'A motet is a polyphonic vocal work, usually sacred, from medieval to Baroque times.', keyPoints: ['Polyphonic, sacred.'], related: ['T.2.14'] },
  'T.2.16': {
    more: [
      'Symphonic poems often depict literature, nature or historical events, using leitmotifs and orchestration to tell the story.',
      'Famous examples include Strauss’s “Also sprach Zarathustra” and Smetana’s “Vltava”.',
      'On guitar, compose a short piece that tells a story or depicts a scene.',
    ], summary: 'A symphonic poem (tone poem) is a single-movement orchestral work telling a story or depicting a scene (Liszt, Strauss).', keyPoints: ['Programme music.'], related: ['T.2.6'] },
  'T.2.17': {
    more: [
      'Art songs set poetry with close attention to the text, using the piano to depict mood and imagery. Schubert’s “Erlkönig” is a dramatic example.',
      'Many art songs have been arranged for voice and guitar.',
      'On guitar, accompany a singer in an art song arrangement, focusing on the interplay between voice and instrument.',
    ], summary: 'The art song (German Lied) sets a poem for voice and piano (Schubert, Schumann), strophic or through-composed.', keyPoints: ['Poem + voice + piano.'], related: ['T.1.6'] },
  'T.2.18': {
    more: [
      'These forms give the performer freedom to display virtuosity and imagination, often with free tempo and changing textures.',
      'Bach’s Toccata and Fugue in D minor and Mozart’s fantasias are famous examples.',
      'On guitar, improvise a fantasia using arpeggios, scales and free rhythm.',
    ], summary: 'Toccata (display piece) and fantasia (free form) sound improvised, with virtuoso passages and free structure.', keyPoints: ['Free, virtuosic.'], related: ['T.2.8'] },
  'T.3.1': {
    more: [
      'Verse–chorus form contrasts storytelling verses with a repeated, catchy chorus. Variations add a pre-chorus, bridge or post-chorus.',
      'On guitar, map songs you know as Intro–Verse–Chorus–Verse–Chorus–Bridge–Chorus–Outro and play them following the map.',
    ],
    summary: 'Verse–chorus form alternates verses (story, changing lyrics) with a repeated chorus (the hook), often with a bridge before the last chorus.',
    keyPoints: ['Verse tells, chorus repeats.', 'Bridge for contrast.'],
    diagrams: [{ type: 'table', head: ['Section', 'Intro', 'V1', 'Ch', 'V2', 'Ch', 'Bridge', 'Ch', 'Outro'], rows: [['Bars (typical)', '4', '16', '8', '16', '8', '8', '8–16', '4']], caption: 'A common verse–chorus map.' }],
    related: ['T.3.4', 'T.3.2'],
  },
  'T.3.2': {
    more: [
      'AABA form was the standard for popular songs in the early 20th century and remains central to jazz. The bridge provides contrast before the final return of A.',
      'On guitar, play a jazz standard in AABA form and notice how the bridge changes key or harmony.',
    ], summary: 'AABA (32-bar) form: two 8-bar A sections, an 8-bar contrasting bridge (B), and a final A. Standard for Tin Pan Alley songs and jazz standards.', keyPoints: ['8+8+8+8.', 'Bridge = B.'], related: ['M.2.12', 'T.3.8'] },
  'T.3.3': {
    more: [
      'The 12-bar blues form is the foundation of blues, rock and roll and many other styles. Variations include the quick change (IV in bar 2) and different turnarounds.',
      'On guitar, play a 12-bar blues in A and improvise over it.',
    ], summary: 'The 12-bar blues form repeats a 12-bar chord cycle (I–IV–I–V–IV–I) for verses and solos, often with AAB lyrics.', keyPoints: ['12-bar cycle.', 'AAB lyrics.'], related: ['M.2.6'], links: [JAM] },
  'T.3.4': {
    more: [
      'Each section has a role: intros set the mood, verses tell the story, pre-choruses build tension, choruses deliver the hook, bridges provide contrast and outros end the song.',
      'On guitar, play a song and label each section, noting how the arrangement changes.',
    ], summary: 'Song sections: intro (sets the mood), verse (story), pre-chorus (build), chorus (hook), bridge (contrast), outro (ending).', keyPoints: ['Each section has a job.'], related: ['T.3.1', 'T.3.5'] },
  'T.3.5': {
    more: [
      'Middle eights and breakdowns provide contrast and allow the song to build towards the final chorus or drop.',
      'On guitar, add a middle eight with new chords to one of your songs.',
    ], summary: 'A middle eight is an 8-bar contrasting section; a breakdown strips the arrangement down; a drop (EDM) is the high-energy release after a build.', keyPoints: ['Contrast and energy changes.'], related: ['T.3.9'] },
  'T.3.6': {
    more: [
      'Solos often follow the chord progression of the verse or chorus and should build in intensity.',
      'On guitar, plan a solo with a clear beginning, middle and end, using motifs and dynamics.',
    ], summary: 'Instrumental solos usually go over a verse or chorus progression, giving space between vocal sections.', keyPoints: ['Solo over existing changes.'], related: ['T.3.8'], links: [JAM] },
  'T.3.7': {
    more: [
      'Codas and tags give songs a satisfying conclusion. Fade-outs are common in recorded music but harder to perform live.',
      'On guitar, practise ending songs with a tag or a strong final chord.',
    ], summary: 'A coda is an ending section; a tag repeats the last line or phrase (often three times) to finish.', keyPoints: ['Ending section.', 'Tag = repeated last line.'], related: ['B.2.14'] },
  'T.3.8': {
    more: [
      'This structure allows each musician to improvise, with the head providing a familiar framework.',
      'On guitar, play the head of a jazz standard, take a solo, and play the head again.',
    ], summary: 'Jazz form: play the head (melody), take turns soloing over the chorus form, then play the head again.', keyPoints: ['Head–solos–head.'], related: ['T.3.2'] },
  'T.3.9': {
    more: [
      'EDM structure focuses on building and releasing energy, with the drop as the climax.',
      'On guitar, create a build-up and drop using the looper, adding layers and then cutting them for contrast.',
    ], summary: 'EDM structure: intro, build-up (rising tension, snare rolls, filters), drop (full beat), breakdown, second build and drop, outro, usually in 8/16/32-bar blocks.', keyPoints: ['Build → drop.', 'Blocks of 8 bars.'], related: ['T.3.5'], links: [{ label: 'Build loops in the looper', to: '/looper' }] },
  'T.3.10': {
    more: [
      'Raga performances can last a long time, with gradual development of the raga’s character.',
      'On guitar, explore a raga with a slow alap over a drone, then add rhythm.',
    ], summary: 'A Hindustani raga performance often moves from alap (slow, free, no rhythm), to jor (pulse), jhala (fast), then gat (composition with tabla).', keyPoints: ['Alap → jor → jhala → gat.'], related: ['T.3.12'] },
  'T.3.11': {
    more: [
      'Medleys and mashups combine familiar songs in new ways, often for live performance or remixing.',
      'On guitar, create a medley of songs in the same key, linking them with smooth transitions.',
    ], summary: 'A medley strings songs together; a mashup layers parts of different songs at once (matched in key and tempo).', keyPoints: ['Sequence vs overlay.'], related: ['T.1.12'] },
  'T.3.12': {
    more: [
      'Bollywood song structure emphasises the mukhda as a recurring hook, with antaras and interludes providing variety.',
      'On guitar, play a Bollywood song and identify the mukhda, antaras and interludes.',
    ], summary: 'Bollywood songs often follow mukhda (refrain/opening), antara (verse), and instrumental interludes between them, returning to the mukhda.', keyPoints: ['Mukhda, antara, interludes.'], related: ['T.3.10', 'M.2.29'] },
} satisfies DeepeningMap
