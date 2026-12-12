import type { DeepeningMap } from '../explanations'

// Section Y · 20th-century & post-tonal theory: deep lessons (merged on top of explanations/Y.ts).

export default {
  // ── Y.1 Early 20th century ──────────────────────────────────
  'Y.1.1': {
    more: [
      'Debussy’s music often moves chords in parallel (planing), uses whole-tone and pentatonic scales, and leaves dissonances unresolved, so harmony becomes colour rather than a journey from tension to release. Pieces such as “Voiles” and “La Mer” sound like light and water rather than arguments.',
      'On guitar, move a single chord shape (a maj7, add9 or 9th) up and down the neck, play the whole-tone scale over an augmented chord, and let chords ring with reverb. Listen for how mood replaces direction.',
    ],
    summary: 'Impressionism (Debussy, Ravel, about 1890–1920) favoured colour over function: parallel chords (planing), whole-tone and pentatonic scales, extended chords and blurred textures.',
    keyPoints: ['Colour over function.', 'Planing, whole-tone.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+E4+G4+B4', 'D4+F#4+A4+C#5', 'E4+G#4+B4+D#5'], labels: ['Cmaj7', 'Dmaj7', 'Emaj7'], caption: 'Planing: the same chord shape moved in parallel.' }],
    related: ['Y.1.2', 'F.4.2'],
    links: [{ label: 'Whole-tone scale', to: '/scales?scale=whole-tone&root=C' }],
  },
  'Y.1.2': {
    more: [
      'Pandiatonic music uses the notes of a key in any combination, often stacking them freely into chords that include 2nds and 4ths. Copland and Stravinsky used it for a bright, open sound that is clearly tonal yet not built on functional progressions.',
      'On guitar, choose the C major scale and build chords from any three or four of its notes on adjacent strings, letting open strings ring. You will find many fresh, modern sounds that still feel “in C”.',
    ], summary: 'Extended tonality stretches keys with chromaticism; pandiatonicism uses all notes of a diatonic scale freely without functional progressions (Stravinsky, Copland).', keyPoints: ['Diatonic notes, no function.'], related: ['Y.1.7'] },
  'Y.1.3': {
    more: [
      'Composers such as Milhaud, Stravinsky and Ives used polytonality to create bright clashes and complex colours. The effect depends on keeping each key clear in its own layer, so the listener can hear both at once.',
      'On guitar, record a C major chord loop in the looper and play a melody in D or F♯ major over it. Keep the melody clear and simple so the bitonal effect is heard rather than random.',
    ], summary: 'Polytonality (bitonality) sounds two or more keys at once (Milhaud, Stravinsky’s Petrushka chord).', keyPoints: ['Two keys at once.'], related: ['J.5.9'] },
  'Y.1.4': {
    more: [
      'Without a tonal centre, atonal music relies on other means for structure: motifs, rhythm, texture, register and dynamics. Listeners often find it challenging at first, but it can express intense emotions and new sound worlds.',
      'On guitar, try improvising using all twelve notes without returning to any one as a home. Focus on shape, rhythm and dynamics, and notice how different the experience is from tonal improvisation.',
    ], summary: 'Atonality avoids any tonal centre: all 12 notes are equal, with no key or functional harmony.', keyPoints: ['No tonic.'], related: ['Y.1.5', 'Y.3.1'] },
  'Y.1.5': {
    more: [
      'The Second Viennese School developed free atonality in works like Schoenberg’s “Pierrot Lunaire” (1912) and Berg’s “Wozzeck”. Webern’s pieces are extremely concise, each note carefully placed in register and time.',
      'Their search for structure in atonal music led to the twelve-tone technique in the 1920s, which became one of the most influential ideas of 20th-century composition.',
    ], summary: 'The Second Viennese School (Schoenberg, Berg, Webern) moved into free atonality around 1908, then twelve-tone technique in the 1920s.', keyPoints: ['Schoenberg, Berg, Webern.'], related: ['Y.3.1'] },
  'Y.1.6': {
    more: [
      'In “The Rite of Spring” (1913), Stravinsky used irregular, shifting meters and repeating rhythmic cells that create powerful, unpredictable energy. The octatonic scale gave him harmonies that combine major and minor triads a tritone apart, as in the Petrushka chord.',
      'On guitar, practise the octatonic scale (half-whole) and play riffs with changing meters, such as 3/16 and 2/16 groupings, to experience Stravinsky’s rhythmic style.',
    ], summary: 'Stravinsky used octatonic (diminished) collections and rhythmic cells that shift and repeat irregularly, as in "The Rite of Spring" (1913).', keyPoints: ['Octatonic.', 'Irregular rhythmic cells.'], related: ['F.4.3', 'C.3.10'] },
  'Y.1.7': {
    more: [
      'Neoclassicism reacted against late-Romantic excess and atonality by returning to clearer forms and textures. Stravinsky’s “Pulcinella” and Prokofiev’s “Classical” Symphony are famous examples.',
      'For guitarists, neoclassical pieces show how old forms can be renewed with modern harmony; compare with the very different “neoclassical metal” of the 1980s, which borrows Baroque scales and arpeggios.',
    ], summary: 'Neoclassicism (1920s–50s: Stravinsky, Prokofiev, Hindemith) revived Classical and Baroque forms with modern harmony.', keyPoints: ['Old forms, new harmony.'], related: ['Y.1.2'] },
  'Y.1.8': {
    more: [
      'Quartal chords sound open and ambiguous because stacked 4ths avoid the major or minor 3rd. They became central in modal jazz (McCoy Tyner) and modern film music.',
      'On guitar, play three or four adjacent strings at the same fret (avoiding the G–B pair) for quartal chords, and move them through a mode over a bass note.',
    ], summary: 'Quartal harmony built from 4ths was systematised by Hindemith and Bartók, and later by jazz pianists.', keyPoints: ['Chords in 4ths.'], related: ['J.5.1'] },
  'Y.1.9': {
    more: [
      'The axis system suggests that keys related by minor thirds (C, E♭, F♯, A) share a function, so Bartók could substitute them freely. Lendvai also found golden-section proportions in the placement of climaxes in some works, though scholars debate how intentional this was.',
      'For guitarists, the axis idea connects to diminished symmetry: dominant chords a minor 3rd apart share notes, which explains many jazz substitutions.',
    ], summary: 'Ernő Lendvai’s analysis of Bartók proposes an axis system (keys a minor 3rd apart share function) and golden-section proportions in form.', keyPoints: ['Axis system.', 'Golden section.'], related: ['Y.5.2'] },

  // ── Y.2 Set theory ──────────────────────────────────────────
  'Y.2.1': {
    more: [
      'Set theory represents notes as numbers (C = 0, C♯ = 1 … B = 11) and studies their relationships independent of order and register. It gives analysts a precise vocabulary for atonal chords and motifs.',
      'On guitar, convert a chord you like into numbers and compare it with others; you may find that two very different voicings belong to the same set class.',
    ], summary: 'Pitch-class set theory analyses groups of pitch classes (0–11) by their interval content, regardless of order or octave.', keyPoints: ['Sets of 0–11.', 'Interval content.'], diagrams: [{ type: 'table', head: ['Set', 'Pitch classes', 'Example'], rows: [['Major triad', '{0, 4, 7}', 'C E G'], ['Minor triad', '{0, 3, 7}', 'C E♭ G'], ['Diminished 7th', '{0, 3, 6, 9}', 'C E♭ G♭ A']], caption: 'Sets as integers.' }], related: ['Y.2.2', 'B.1.13'] },
  'Y.2.2': {
    more: [
      'Normal and prime forms let analysts compare sets regardless of transposition. The prime form is the standard label, used in Forte’s catalogue.',
      'On guitar, take a three-note chord (C E G) and find its prime form ([0,3,7]); then try other triads and see which share it.',
    ], summary: 'Normal form is the most compact ascending ordering of a set; prime form is the most compact of the set and its inversion, transposed to start on 0.', keyPoints: ['Compact ordering.', 'Prime form starts on 0.'], related: ['Y.2.3'] },
  'Y.2.3': {
    more: [
      'Allen Forte published his list in “The Structure of Atonal Music” (1973). Sets are grouped by size, from trichords (3-1 to 3-12) to nonachords, and ordered roughly by their interval vectors. Analysts use the numbers as shorthand, writing “the 4-19 tetrachord” instead of spelling out the notes.',
      'For a guitarist exploring modern harmony, Forte numbers are a way to catalogue sounds you find. If you discover a chord you love, find its prime form and number, then look up other sets with similar vectors to find related colours.',
    ], summary: 'Forte numbers (e.g. 3-11 for major and minor triads) catalogue every set class by size and order.', keyPoints: ['Catalogue labels.'], related: ['F.6.6'] },
  'Y.2.4': {
    more: [
      'The vector explains why some sets sound bright or harsh. Sets rich in ic5 (fourths and fifths) sound open; sets rich in ic1 and ic6 (semitones and tritones) sound tense. The whole-tone scale’s vector <060603> has no odd intervals at all, which is why it floats.',
      'On guitar, compare a quartal chord (rich in ic5) with a cluster of semitones (rich in ic1). Count the interval classes in each and connect the numbers to what you hear.',
    ], summary: 'The interval-class vector counts occurrences of ic1–ic6 in a set (major triad <001110>).', keyPoints: ['Six counts.'], related: ['E.1.16'] },
  'Y.2.5': {
    more: [
      'Sets related by Tn or TnI form a set class, which is why analysts can say that a C major triad and an E minor triad (an inversion of a major triad) belong to the same class, 3-11. This equivalence lets them trace motifs through a piece even when they appear upside down or in different keys.',
      'On guitar, play a three-note motif, then transpose it up a few frets (Tn) and invert its intervals (TnI). The family resemblance you hear is what set theory formalises.',
    ], summary: 'Tn transposes a set by n semitones; TnI inverts it and then transposes. Sets related this way belong to the same set class.', keyPoints: ['Tn and TnI.'], related: ['Y.2.2'] },
  'Y.2.6': {
    more: [
      'The two all-interval tetrachords, 4-Z15 [0,1,4,6] and 4-Z29 [0,1,3,7], are the best-known Z-pair: each contains one of every interval class, yet neither can be transposed or inverted into the other. Elliott Carter built entire works on them.',
      'On guitar, play C–C♯–E–F♯ and C–C♯–E♭–G. They share the same interval content, so they have a similar overall colour, but their shapes and voice leading feel different.',
    ], summary: 'Z-related sets share the same interval vector without being transpositions or inversions of each other (e.g. 4-Z15 and 4-Z29).', keyPoints: ['Same vector, different sets.'], related: ['Y.2.4'] },
  'Y.2.7': {
    more: [
      'A hexachordally combinatorial row has a first hexachord that, combined with the first hexachord of a transformed row, makes all twelve notes. Schoenberg exploited this to keep the full chromatic aggregate circulating evenly while two row forms play at once.',
      'For guitarists, combinatoriality is mainly an analytical idea, but it shows how composers in the twelve-tone tradition created structure. Try writing two six-note groups that together contain all twelve notes and use them as two contrasting chord colours.',
    ], summary: 'Combinatoriality: a row half (hexachord) combined with a transformed half of itself completes the full 12-note aggregate.', keyPoints: ['Hexachords forming all 12.'], related: ['Y.3.1'] },

  // ── Y.3 Serialism ───────────────────────────────────────────
  'Y.3.1': {
    more: [
      'A row is not a theme in itself; it is a source from which melodies and chords are drawn. Composers can play several notes of the row at once as a chord, repeat notes, and use the row in any register, so the music can be lyrical (Berg) or pointillist (Webern).',
      'On guitar, write a row using all twelve notes once, then compose a short melody with it, choosing rhythms, octaves and articulation freely. You will see how much freedom remains within the system.',
    ], summary: 'Twelve-tone technique (Schoenberg, early 1920s) orders all 12 pitch classes into a row and builds the music from it so that no note dominates.', keyPoints: ['Row of 12.', 'No tonic.'], related: ['Y.3.2', 'Y.3.3'] },
  'Y.3.2': {
    more: [
      'The four forms relate like reflections: retrograde reverses time, inversion reverses pitch direction, and retrograde inversion does both. With twelve transpositions of each, a row provides 48 related versions, giving a composer a large but unified pool of material.',
      'On guitar, take a short four-note cell, play it forwards, backwards, upside down, and upside down and backwards. The same idea underlies full twelve-tone rows.',
    ], summary: 'A row appears in four forms: prime (P), retrograde (R, backwards), inversion (I, intervals flipped) and retrograde inversion (RI), each in 12 transpositions.', keyPoints: ['P, R, I, RI.', '48 forms.'], related: ['O.2.6', 'Y.3.3'] },
  'Y.3.3': {
    more: [
      'To build a matrix, write the prime row across the top, its inversion down the left side, and fill each row as a transposition of the prime starting on the note at the left. Reading the grid in four directions gives all 48 forms.',
      'On guitar, building a matrix by hand is a useful exercise in transposition and note naming; spreadsheets or online tools can also generate one for any row you invent.',
    ], summary: 'The twelve-tone matrix is a 12×12 grid showing all 48 row forms: rows read P (left to right) and R (right to left), columns I (down) and RI (up).', keyPoints: ['12×12 grid.'], related: ['Y.3.2'] },
  'Y.3.4': {
    more: [
      'Composers such as Boulez (“Structures”), Stockhausen and Milton Babbitt ordered durations, dynamics and articulations in series, just like pitches. The resulting music can sound highly fragmented and unpredictable, and it divided audiences and critics.',
      'On guitar, try serialising one parameter in a short piece: assign four dynamics or four note lengths to a repeating order and apply them to a simple melody. You will hear how structure can come from parameters other than pitch.',
    ], summary: 'Integral (total) serialism (Boulez, Stockhausen, Babbitt, 1950s) serialises not only pitch but also durations, dynamics and articulation.', keyPoints: ['Everything serialised.'], related: ['Y.3.1'] },

  // ── Y.4 After 1945 ──────────────────────────────────────────
  'Y.4.1': {
    more: [
      'Reich’s “Piano Phase” has two players repeat the same pattern, one gradually moving ahead so the patterns shift against each other. Glass adds and subtracts notes from repeated figures, and Riley’s “In C” (1964) lets players move through 53 short patterns at their own pace.',
      'On guitar, record a short pattern in the looper and play the same pattern live, slightly faster, so it gradually drifts against the loop. Or build a piece by adding one note to a repeated figure every few cycles.',
    ], summary: 'Minimalism (1960s: Terry Riley, Steve Reich, Philip Glass) uses steady pulse, repetition and gradual processes such as phasing (two loops drifting apart) and additive patterns.', keyPoints: ['Repetition, process.', 'Phasing.'], related: ['Y.4.10'], links: [{ label: 'Make phasing loops in the looper', to: '/looper' }] },
  'Y.4.2': {
    more: [
      'John Cage used chance procedures, such as the I Ching, to decide musical details, aiming to remove personal taste from composition. His famous “4′33″” (1952) presents ambient sounds as the music, framed by silence.',
      'On guitar, roll dice to choose pitches from a scale and durations from a list, then perform the result. The exercise challenges your habits and can produce surprising material.',
    ], summary: 'Aleatoric (chance) music lets chance decide parts of the composition or performance, e.g. John Cage used the I Ching.', keyPoints: ['Chance decides.'], related: ['Y.4.3'] },
  'Y.4.3': {
    more: [
      'Indeterminate pieces might give performers a set of fragments to play in any order, graphic notation to interpret, or instructions instead of notes. Composers such as Earle Brown and Morton Feldman explored these approaches.',
      'On guitar, write several short fragments and decide their order freely each time you play. Notice how the overall shape changes while the material stays the same.',
    ], summary: 'Indeterminacy leaves elements up to the performer (order, pitches, timing), as in graphic scores.', keyPoints: ['Performer decides.'], related: ['B.2.20'] },
  'Y.4.4': {
    more: [
      'Spectral composers analyse the overtones of a sound (often with computers) and orchestrate them as chords, so harmony grows directly from timbre. Grisey’s “Partiels” is based on the spectrum of a low trombone E.',
      'On guitar, play natural harmonics on the low E string (frets 12, 7, 5, 4, 3.2) and use them as a chord. You are hearing the spectrum of the string, the raw material of spectral music.',
    ], summary: 'Spectralism (Grisey, Murail, 1970s) builds harmony from the analysed spectrum of sounds (overtones).', keyPoints: ['Harmony from spectra.'], related: ['F.5.19'] },
  'Y.4.5': {
    more: [
      'Microtonal composers use quarter tones, 19- or 31-tone equal temperaments, or just intonation. Harry Partch built his own instruments for a 43-tone scale, and many contemporary musicians use microtonal guitars with special frets.',
      'On guitar, explore microtones with precise small bends, slide guitar or a fretless instrument. Try a quarter-tone bend on a minor 3rd to hear an in-between “neutral” third.',
    ], summary: 'Microtonal composition uses intervals smaller than a semitone (Harry Partch, Ivan Wyschnegradsky, many modern composers).', keyPoints: ['Smaller than semitones.'], related: ['Z.1.10'] },
  'Y.4.6': {
    more: [
      'Schaeffer’s “Étude aux chemins de fer” (1948) used recorded train sounds, cut and looped on disc and later on tape. The idea of composing with recorded sound led directly to sampling, electronic music and much of modern production.',
      'On guitar, record non-musical sounds (taps on the body, scraped strings, room noise) and loop and layer them with guitar parts in the looper.',
    ], summary: 'Musique concrète (Pierre Schaeffer, 1948) composes with recorded sounds, manipulated on tape.', keyPoints: ['Recorded sounds.'], related: ['Y.4.7'] },
  'Y.4.7': {
    more: [
      'Electroacoustic music includes fixed-media works for loudspeakers, live electronics that transform an instrument in real time, and interactive computer systems. Composers such as Stockhausen, Varèse and Kaija Saariaho made landmark works.',
      'On guitar, effects pedals and software are your electroacoustic tools: experiment with extreme delay, reverb, pitch shifting and looping to transform simple material into new sounds.',
    ], summary: 'Electroacoustic music combines electronic sounds, recordings and live performance (Stockhausen, studio pioneers).', keyPoints: ['Electronic + acoustic.'], related: ['Y.4.6'] },
  'Y.4.8': {
    more: [
      'New-complexity scores use nested tuplets, microtonal inflections and constantly changing dynamics and articulations, demanding enormous concentration from performers. Supporters value its richness; critics question how much can be heard.',
      'On guitar, practise a nested rhythm such as triplets inside quintuplets very slowly with a metronome to experience the precision this style requires.',
    ], summary: 'New complexity (Brian Ferneyhough, 1970s on) writes extremely dense, detailed notation that performers can only approximate.', keyPoints: ['Extreme detail.'], related: ['Y.3.4'] },
  'Y.4.9': {
    more: [
      'Ligeti’s micropolyphony and Penderecki’s clusters create textures in which individual lines disappear into a mass of sound. Ligeti’s music became famous through the film “2001: A Space Odyssey”.',
      'On guitar, create a dense cluster using open strings and fretted notes a semitone apart, sustained with reverb or an EBow, and slowly change one note at a time.',
    ], summary: 'Sound-mass composition (Ligeti’s "Atmosphères", Penderecki’s "Threnody") uses dense clusters where individual notes disappear into texture.', keyPoints: ['Clusters as texture.'], related: ['J.5.2'] },
  'Y.4.10': {
    more: [
      'John Adams combined minimalist repetition with rich harmony and orchestration in works such as “Short Ride in a Fast Machine”. Arvo Pärt’s tintinnabuli style pairs a melodic voice with a triad voice, creating a calm, spiritual sound.',
      'On guitar, try Pärt’s idea: play a stepwise melody on one string and accompany it with notes of a single triad on another string, letting them ring.',
    ], summary: 'Post-minimalism (John Adams) and holy minimalism (Arvo Pärt, Górecki) develop minimalism with more harmony or a spiritual simplicity.', keyPoints: ['Adams, Pärt.'], related: ['Y.4.1'] },
  'Y.4.11': {
    more: [
      'Extended techniques include tapping, harmonics, bowing the strings, prepared guitar (objects between strings), percussive body hits and playing behind the nut. Composers and players use them to expand the instrument’s sound palette.',
      'On guitar, try a few safely: harmonics, tapping, string scrapes and body percussion. Combine them in a short piece to explore new textures.',
    ], summary: 'Extended techniques draw new sounds from instruments: prepared piano, multiphonics, and on guitar tapping, scratching, harmonics and prepared strings.', keyPoints: ['New sounds from old instruments.'], related: ['Y.4.9'] },
  'Y.4.12': {
    more: [
      'Generative music uses rules or systems that produce music automatically, so each listening can differ. Brian Eno’s “Music for Airports” used tape loops of different lengths that combine unpredictably.',
      'On guitar, record loops of different lengths in the looper (for example 5 and 7 beats) and let them overlap, creating an ever-changing texture from simple parts.',
    ], summary: 'Algorithmic and generative music uses rules or code to create music (from Mozart’s dice games to Brian Eno and AI).', keyPoints: ['Rules generate music.'], related: ['C.4.18'] },
  'Y.4.13': {
    more: [
      'Lewin’s book “Generalized Musical Intervals and Transformations” (1987) treats music as a network of transformations, such as neo-Riemannian P, L and R or transpositions. It shifted analysis from what objects are to how they move.',
      'On guitar, think of chord progressions as transformations: C to Am is one small move (R), C to Cm another (P). Composing with transformations can produce smooth but surprising progressions.',
    ], summary: 'David Lewin’s transformational theory (1987) analyses music through transformations between objects rather than the objects themselves.', keyPoints: ['Transformations.'], related: ['N.1.14'] },
  'Y.4.14': {
    more: [
      'Schnittke combined Baroque pastiche, tonal and atonal music and popular styles in works like his Concerto Grosso No. 1. Postmodern composers also embrace quotation, irony and mixtures of high and low culture.',
      'On guitar, write a short piece that switches styles, for example from a Baroque-style arpeggio to a blues lick and back, and think about what the contrast expresses.',
    ], summary: 'Polystylism and postmodernism (Schnittke, Berio) mix styles and quotations from different eras in one work.', keyPoints: ['Style mixing.'], related: ['Y.1.7'] },
  'Y.4.15': {
    more: [
      'Drone music invites close listening to slow changes in timbre, overtones and beating. La Monte Young’s long pieces and Éliane Radigue’s electronic works are key examples, while bands like Sunn O))) apply the idea to amplified guitars.',
      'On guitar, sustain a low open string with an EBow, feedback or a looper and slowly change pick position or effects to bring out different overtones.',
    ], summary: 'Drone music (La Monte Young, later doom and ambient) sustains long tones, focusing on their slowly changing overtones.', keyPoints: ['Sustained tones.'], related: ['U.1.11'] },
  'Y.4.16': {
    more: [
      'Noise music challenges the boundary between sound and music, using feedback, distortion and non-musical sounds as its primary material. Luigi Russolo’s 1913 manifesto “The Art of Noises” anticipated much of it.',
      'On guitar, controlled feedback and extreme distortion can become expressive tools. Experiment at a safe volume, shaping the noise with your volume knob and pick position.',
    ], summary: 'Noise music (Russolo’s Futurist "noise intoners" to Japanese noise) treats noise itself as musical material.', keyPoints: ['Noise as material.'], related: ['Y.4.11'] },

  // ── Y.5 Mathematics ─────────────────────────────────────────
  'Y.5.1': {
    more: [
      'Pythagoras is credited with discovering that simple ratios (2:1, 3:2, 4:3) produce consonant intervals, and mathematics has been part of music theory ever since. Rhythm divides time into proportions, and scales and chords can be counted and classified.',
      'On guitar, the 12th, 7th and 5th fret harmonics show the 2:1, 3:2 and 4:3 ratios directly: they divide the string into halves, thirds and quarters.',
    ], summary: 'Music and mathematics meet in frequency ratios, tuning, rhythm (Euclidean rhythms), symmetry (transposition and inversion as group operations) and combinatorics.', keyPoints: ['Ratios, symmetry, counting.'], related: ['Y.5.3', 'E.1.18'] },
  'Y.5.2': {
    more: [
      'Analysts have proposed golden-section proportions in works by Bartók and Debussy, but the evidence is debated: proportions near 0.618 occur by chance in many structures. Some composers have used Fibonacci numbers deliberately for phrase lengths or rhythms.',
      'On guitar, try structuring a short piece so its climax falls about 62% of the way through, or use Fibonacci numbers (1, 2, 3, 5, 8) for the number of notes in successive phrases.',
    ], summary: 'The Fibonacci sequence and golden ratio (≈ 1.618) have been found (or proposed) in the proportions of works by Bartók, Debussy and others.', keyPoints: ['≈ 0.618 points of climax.'], related: ['Y.1.9'] },
  'Y.5.3': {
    more: [
      'The 24 transpositions and inversions of the twelve pitch classes form a mathematical group (the dihedral group of order 24). Group theory explains symmetries such as the limited transpositions of the whole-tone and diminished scales.',
      'On guitar, symmetry appears in shapes that repeat: diminished chords every three frets, augmented chords every four. These are the physical results of mathematical symmetry.',
    ], summary: 'Group theory models transposition and inversion as operations in the dihedral group of order 24 acting on the 12 pitch classes.', keyPoints: ['Transpose/invert as a group.'], related: ['Y.2.5'] },
  'Y.5.4': {
    more: [
      'On the Tonnetz, triads appear as triangles, and neighbouring triangles share two notes. Moving across the grid models the smooth chord changes of neo-Riemannian theory, explaining progressions common in film music.',
      'On guitar, move between chords that share two notes, such as C to Em to G to Bm, and you are walking across the Tonnetz.',
    ], summary: 'The Tonnetz is a grid of notes where moves along axes are 5ths, major 3rds and minor 3rds; triads form triangles and neo-Riemannian moves flip between them.', keyPoints: ['Grid of 5ths and 3rds.'], related: ['N.1.14'] },
  'Y.5.5': {
    more: [
      'Combinatorics shows that there are many more possible scales than any tradition uses. Musicians select a small number based on acoustics, culture and practicality, but the full set is a rich source of new sounds.',
      'On guitar, choose an unusual scale from a list or invent one by altering a familiar scale, then explore which chords fit it.',
    ], summary: 'There are 2¹² = 4096 subsets of the 12 notes, 2048 scales containing the root, and 224 set classes under transposition and inversion (352 under transposition alone), counting the empty and full sets.', keyPoints: ['4096 subsets.', '2048 scales with a root.'], related: ['F.6.5'] },
} satisfies DeepeningMap
