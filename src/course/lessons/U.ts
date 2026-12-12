import type { DeepeningMap } from '../explanations'

// Section U · Texture, arranging & orchestration: deep lessons (merged on top of explanations/U.ts).

const LOOP = { label: 'Layer parts in the looper', to: '/looper' }

export default {
  'U.1.1': {
    more: [
      'Texture also describes density and spacing: a thin texture (solo guitar) feels intimate, while a thick one (full band with strings) feels powerful. Composers change texture between sections to create contrast, often thinning out for verses and thickening for choruses.',
      'On guitar, you control texture directly: a single-note line, two-note double stops, three-string triads or full six-string chords. Practise playing the same progression in each of these textures and listen to how the mood changes.',
    ],
    summary: 'Texture describes how many layers of sound there are and how they relate: one line (monophony), melody with chords (homophony), several independent lines (polyphony).',
    keyPoints: ['Number and relation of layers.'],
    diagrams: [{ type: 'table', head: ['Texture', 'What you hear', 'Example'], rows: [['Monophony', 'One line', 'Solo chant, unaccompanied singing'], ['Homophony', 'Melody + chords', 'Singer with strummed guitar'], ['Polyphony', 'Independent lines', 'Bach fugue, rounds'], ['Heterophony', 'Variants of one melody at once', 'Folk ensembles']], caption: 'The main textures.' }],
    related: ['U.1.2', 'U.1.3', 'U.1.4'],
  },
  'U.1.2': {
    more: [
      'Monophony focuses all attention on melody and rhythm, so phrasing, ornaments and tone become very important. Many musical traditions, from chant to Indian classical improvisation over a drone, place melody at the centre.',
      'On guitar, play a melody alone without chords. Use slides, vibrato and dynamics to make it expressive. This is a great way to improve your phrasing and tone.',
    ], summary: 'Monophony is a single melodic line with no harmony, even if several people sing it in unison.', keyPoints: ['One line.'], related: ['U.1.1'] },
  'U.1.3': {
    more: [
      'In homophony, the melody stands out while the other parts support it with harmony. It is the texture of most pop, rock and folk songs, and of chorales and hymns.',
      'On guitar, homophony is the singer-songwriter texture: chords strummed or fingerpicked under a vocal melody. Practise keeping your accompaniment steady and supportive so the melody remains clear.',
    ], summary: 'Homophony is a melody supported by chords, the most common texture in popular music.', keyPoints: ['Melody + chords.'], related: ['U.1.6', 'U.1.7'] },
  'U.1.4': {
    more: [
      'Polyphony requires listeners to follow multiple lines at once, which creates richness and complexity. It flourished in Renaissance and Baroque music, but also appears in jazz and progressive rock.',
      'On guitar, polyphony appears in fingerstyle pieces where the bass and melody move independently, or in two-guitar arrangements with interweaving lines.',
    ], summary: 'Polyphony has two or more independent melodic lines at once (counterpoint).', keyPoints: ['Independent lines.'], related: ['O.1.1'] },
  'U.1.5': {
    more: [
      'Heterophony gives a rich, shimmering sound because each performer adds personal ornaments. It is common in traditional music where melodies are learned by ear and decorated freely.',
      'On guitar, play a melody with another instrument and add your own ornaments (slides, grace notes) while keeping the basic tune.',
    ], summary: 'Heterophony is several simultaneous variations of the same melody, typical of Middle-Eastern, Indian and folk music.', keyPoints: ['Same tune, varied at once.'], related: ['U.1.1'] },
  'U.1.6': {
    more: [
      'The accompaniment can be simple (block chords) or elaborate (arpeggios, rhythmic patterns), but it should support the melody rather than compete with it.',
      'On guitar, try different accompaniment patterns under the same melody: strumming, fingerpicking, arpeggios. Notice how each changes the character of the song.',
    ], summary: 'Melody and accompaniment is homophony where the accompaniment uses patterns (arpeggios, strums, comping) under a clear melody.', keyPoints: ['Clear melody, patterned support.'], related: ['U.1.8'] },
  'U.1.7': {
    more: [
      'Homorhythmic textures are strong and unified, ideal for emphasising lyrics or creating powerful moments. Hymns and choral music use them to make the words clear.',
      'On guitar, power-chord riffs played by the whole band in the same rhythm create a homorhythmic texture. Use it for impact in choruses or riffs.',
    ], summary: 'Homorhythmic (chordal) texture has all voices moving in the same rhythm, like a hymn.', keyPoints: ['Same rhythm in all parts.'], related: ['U.1.3'] },
  'U.1.8': {
    more: [
      'Accompaniment patterns give rhythmic motion and harmonic support. The Alberti bass, named after Domenico Alberti, was popular in the Classical period; other patterns include oom-pah (bass–chord–bass–chord) and arpeggiated figures.',
      'On guitar, fingerstyle patterns are similar: alternating bass with chords on top, or arpeggios across strings.',
    ],
    summary: 'Accompaniment patterns: the Alberti bass (low–high–middle–high), broken chords, arpeggios and travis picking on guitar.',
    keyPoints: ['Broken-chord patterns.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|--1---1---1---1-|\nG|----0-------0---|\nD|------2-------2-|\nA|3-------3-------|\nE|----------------|', caption: 'A broken-chord accompaniment on C (original pattern).', perBeat: 4, beatsPerBar: 4 }],
    related: ['U.1.6'],
    links: [{ label: 'Fingerpicking practice', to: '/practice' }],
  },
  'U.1.9': {
    more: [
      'Doubling strengthens a line and changes its tone colour. Unison doubling adds power; octave doubling adds weight and brightness.',
      'On guitar, double riffs with the bass player in octaves or record two guitar parts in unison for a thick sound.',
    ], summary: 'Doubling plays the same line on two instruments, in unison (thicker) or octaves (wider).', keyPoints: ['Unison or octave.'], related: ['U.2.9'] },
  'U.1.10': {
    more: [
      'Countermelodies often appear in backing vocals, strings or lead guitar parts, adding depth to the arrangement. They work best when they move while the main melody rests.',
      'On guitar, write a countermelody for a song’s chorus, filling gaps in the vocal line.',
    ], summary: 'A countermelody is a secondary melody played against the main one, adding interest without competing.', keyPoints: ['Secondary line.'], related: ['O.2.12'] },
  'U.1.11': {
    more: [
      'Drones create a sense of stability and allow melodies to explore without losing the tonal centre. They are fundamental to many musical traditions worldwide.',
      'On guitar, play open strings as drones while moving melodies or chords above them. Open tunings make this especially easy.',
    ], summary: 'A drone is a sustained note or chord under the music (bagpipes, tanpura, open-string drones on guitar).', keyPoints: ['Sustained background note.'], related: ['L.1.13'] },
  'U.1.12': {
    more: [
      'Layering creates a sense of growth and anticipation, often used in pop, post-rock and film music.',
      'On guitar, use the looper to build a piece layer by layer: start with a rhythm part, add bass, then melody and effects.',
    ], summary: 'Layering adds parts one by one to build intensity (a classic intro build-up); removing them creates breakdowns.', keyPoints: ['Add layers to build.'], related: ['T.3.5'], links: [LOOP] },
  'U.2.1': {
    more: [
      'Each instrument family has its own colour and range. Strings are flexible and expressive; woodwinds are agile and colourful; brass is powerful; percussion provides rhythm and colour.',
      'Knowing ranges helps you write parts that sound good and are playable.',
    ],
    summary: 'Instrument families: strings, woodwinds, brass, percussion, keyboards. Each has a range and a sweet spot.',
    keyPoints: ['Know ranges.', 'Write in the sweet spot.'],
    diagrams: [{ type: 'table', head: ['Instrument', 'Approx. sounding range'], rows: [['Guitar', 'E2–B5'], ['Bass guitar', 'E1–G4'], ['Violin', 'G3–A7'], ['Cello', 'C2–A5'], ['Flute', 'C4–C7'], ['Trumpet (B♭)', 'E3–C6'], ['Piano', 'A0–C8']], caption: 'Ranges.' }],
    related: ['U.2.2', 'U.2.3'],
  },
  'U.2.2': {
    more: [
      'Good orchestration balances instruments, uses registers effectively, and combines colours creatively. Composers study scores to learn how great orchestrators achieve their effects.',
      'On guitar, think about orchestration when arranging for multiple guitars: give each part its own register and role.',
    ], summary: 'Orchestration principles: give the melody a clear colour, balance loud and soft instruments, spread chords with wider intervals low and closer intervals high, and save the full ensemble for climaxes.', keyPoints: ['Clarity, balance, spacing.'], related: ['U.2.4', 'U.2.6'] },
  'U.2.3': {
    more: [
      'Transposing instruments are written in a different key from concert pitch, so arrangers must transpose their parts. The guitar sounds an octave lower than written.',
      'When writing for ensembles, always check whether each instrument transposes.',
    ], summary: 'Transposing instruments read different written notes from what sounds (B♭ trumpet, E♭ alto sax, F horn); the arranger must write their parts transposed.', keyPoints: ['Write transposed parts.'], related: ['B.3.7', 'B.5.2'] },
  'U.2.4': {
    more: [
      'Distributing chord tones well creates balanced, clear harmony. The bass usually plays the root, while inner voices provide the 3rd and 7th.',
      'On guitar, think about which notes you play when other instruments are present, avoiding clashes with the bass or keys.',
    ], summary: 'Voicing across an ensemble means assigning chord notes to instruments so the chord sounds balanced, with the 3rd and 7th clearly present.', keyPoints: ['Spread chord tones.', '3rd and 7th audible.'], related: ['U.2.2'] },
  'U.2.5': {
    more: [
      'Each instrument should have a clear role and register to avoid clutter. For example, guitar and keys can split rhythm and sustain or play in different ranges.',
      'On guitar, when playing in a band, listen to the other instruments and choose voicings that fit with them.',
    ],
    summary: 'In a band, each instrument needs its own role: drums (time), bass (roots, groove), guitar (rhythm or riffs), keys (pads or comping), vocals (melody). Avoid everyone playing the same notes in the same register.',
    keyPoints: ['Roles, not clutter.', 'Different registers.'],
    related: ['U.2.6', 'U.2.9'],
    links: [LOOP],
  },
  'U.2.6': {
    more: [
      'Managing frequency space makes mixes clear and powerful. Arrangers and mixers use EQ and voicing to separate instruments.',
      'On guitar, avoid excessive low frequencies that clash with the bass, and choose voicings that sit in the mid-range.',
    ], summary: 'Each instrument occupies frequency space: bass and kick low, guitars and keys in the middle, cymbals and vocals’ air high. Arrange (and EQ) so they do not mask each other.', keyPoints: ['Share the spectrum.'], related: ['U.2.5', 'U.2.2'] },
  'U.2.7': {
    more: [
      'Big-band arranging uses the contrast between sections, call-and-response and powerful ensemble passages.',
      'On guitar, the big-band guitarist typically plays four-to-the-bar comping, supporting the rhythm section.',
    ], summary: 'Big-band arranging uses sections (saxes, trumpets, trombones) in soli passages (harmonised melody) and a climactic shout chorus.', keyPoints: ['Sections, soli, shout chorus.'], related: ['U.2.11'] },
  'U.2.8': {
    more: [
      'Strings can provide sustained pads, rhythmic patterns or melodic lines. Divisi (dividing a section) allows rich harmonies.',
      'On guitar, try imitating string pads with volume swells and sustained chords, or arrange string parts for guitar ensemble.',
    ], summary: 'String-section writing: violins I and II, violas, cellos and basses; sustained pads, pizzicato and harmonised lines are staples.', keyPoints: ['Five-part section.'], related: ['U.2.2'] },
  'U.2.9': {
    more: [
      'Layering guitar parts creates a big, wide sound. Using different voicings, capos and tones adds depth.',
      'On guitar, record a rhythm part twice and pan left and right, or add a capoed part with different voicings.',
    ],
    summary: 'Guitarists layer parts by doubling (two takes panned left and right), using different voicings (open chords + a capo part) or complementary parts (rhythm + arpeggio).',
    keyPoints: ['Double-tracking.', 'Different voicings.', 'Complementary parts.'],
    related: ['U.1.9', 'U.2.5'],
    links: [{ label: 'Record layers in the looper', to: '/looper' }],
  },
  'U.2.10': {
    more: [
      'Woodwinds and brass add colour, power and melody. Understanding their ranges and breathing needs helps you write effective parts.',
      'On guitar, arrange a melody for woodwind or brass and play it on guitar to hear how it fits.',
    ], summary: 'Woodwinds (flute, oboe, clarinet, bassoon, sax) blend in lines; brass (trumpet, horn, trombone, tuba) is powerful and needs rests to breathe.', keyPoints: ['Breathing matters.'], related: ['U.2.11'] },
  'U.2.11': {
    more: [
      'Horn sections in pop and funk add punch and energy, often playing short, rhythmic stabs.',
      'On guitar, play horn-like stabs with short chords to imitate a horn section.',
    ], summary: 'Pop and funk horn sections (trumpet, sax, trombone) play short stabs, unison riffs and harmonised lines.', keyPoints: ['Stabs and riffs.'], related: ['U.2.10', 'U.2.7'] },
  'U.2.12': {
    more: [
      'Orchestral mock-ups require attention to articulation, dynamics and realism to sound convincing.',
      'On guitar, use a DAW to create a mock-up of an arrangement, combining sampled instruments with real guitar.',
    ], summary: 'Orchestral mock-ups in a DAW use sample libraries, with velocity, expression and articulation changes to sound realistic.', keyPoints: ['Samples + expression.'], related: ['U.2.2'] },
} satisfies DeepeningMap
