import type { DeepeningMap } from '../explanations'

// Section S · Melody & phrase: deep lessons (merged on top of explanations/S.ts).

const SOLOS = { label: 'Study phrases in Riffs & Solos', to: '/solos?tab=library' }
const JAM = { label: 'Improvise over a backing track', to: '/solos?tab=jam' }

export default {
  'S.1.1': {
    summary: 'A melody is a sequence of pitches in rhythm that the ear hears as one line: the part you sing or hum.',
    more: ['Good melodies balance repetition and surprise, steps and leaps, tension and release. For a guitarist, melodic thinking turns scale runs into music.', 'Melody works together with harmony and rhythm: the same notes can sound happy or sad depending on the chords underneath, and the same pitches with a different rhythm can become a completely different tune. Great melodies use all three elements deliberately.', 'On guitar, practise singing or humming a phrase before playing it. If you can sing it, it is a melody; if you cannot, it may just be a pattern. Recording short improvised melodies in the looper and listening back trains your melodic sense quickly.'],
    keyPoints: ['Pitch + rhythm = melody.', 'Balance repetition and surprise.'],
    related: ['S.1.2', 'S.1.6', 'S.1.14'],
    links: [SOLOS],
  },
  'S.1.2': {
    more: [
      'Contour shapes the emotion of a melody. An arch builds to a climax and relaxes, like a story. An ascending line builds tension, often in a pre-chorus. A descending line feels like release or sadness. A wave gives a calm, flowing feel.',
      'Composers often use different contours for different sections: a low, narrow verse melody, a rising pre-chorus and a high, wide chorus. This contrast makes songs feel dynamic.',
      'On guitar, sketch the contour of a melody as a line before playing it. Then improvise phrases with a specific shape: one arch, one ascending line, one wave. This makes your solos more varied and intentional.',
    ],
    summary: 'Contour is the shape of a melody: arch (rise then fall), ascending, descending, wave or inverted arch.',
    keyPoints: ['Shape over time.', 'Arch is the most common.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'E4', 'G4', 'C5', 'A4', 'F4', 'D4', 'C4'], caption: 'An arch contour: up to a peak, then down (original example).' }],
    related: ['S.1.13', 'S.1.1'],
  },
  'S.1.3': {
    more: [
      'Choosing the right range is essential for vocal music: a melody that is too high or low for the singer will sound strained or weak. For instruments, range affects tone: the guitar sounds warm in the middle and bright and cutting high up the neck.',
      'Tessitura matters more than extreme notes: a melody that sits high for a long time is tiring, even if its highest note is not extreme.',
      'On guitar, play the same melody in different octaves and positions. Notice how the tone and mood change. When writing for a singer, check the melody’s range against their comfortable notes.',
    ], summary: 'Range is the span from lowest to highest note; tessitura is where most of the melody sits. Comfortable vocal melodies usually span about an octave to a tenth.', keyPoints: ['Range = extremes.', 'Tessitura = centre of gravity.'], related: ['S.1.17'] },
  'S.1.4': {
    more: [
      'Steps create smooth, connected lines and are easy to sing. Leaps add drama and emphasis, especially when they reach important notes. Too many leaps make a melody hard to follow; too few can make it bland.',
      'Many famous melodies begin with a leap to grab attention and then continue mainly by step.',
      'On guitar, practise improvising with only steps for a few bars, then add one leap per phrase. Listen to how the leap stands out and gives energy.',
    ],
    summary: 'Conjunct motion moves by step; disjunct motion leaps. Most melodies are mostly stepwise with occasional leaps for interest.',
    keyPoints: ['Steps = smooth.', 'Leaps = energy.'],
    related: ['S.1.5'],
  },
  'S.1.5': {
    more: [
      'Gap-fill creates balance and a sense of logic in melody. A leap creates tension, and the stepwise return releases it. Melodies that leap repeatedly in the same direction feel unstable and dramatic.',
      'Research in music cognition suggests listeners expect this pattern, which is why it feels natural.',
      'On guitar, play a leap of a 6th upward and then descend stepwise. Compare it with continuing upward. You will hear the difference in balance.',
    ], summary: 'Gap-fill: after a big leap, a melody tends to move back in the opposite direction by step, filling in the gap. It gives balance.', keyPoints: ['Leap, then step back.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'A4', 'G4', 'F4', 'E4'], caption: 'Leap up a 6th, then fill the gap stepwise downward.' }], related: ['S.1.4'] },
  'S.1.6': {
    summary: 'A motif is a short, recognisable idea (a few notes or a rhythm). Composers develop it by repeating, transposing, inverting, extending or changing its rhythm.',
    more: ['Beethoven’s Fifth grows from four notes. In solos, repeating and varying a small lick sounds more musical than endless scales.', 'Motifs give music unity: a whole piece can be built from one small idea transformed in many ways. Common techniques include repetition, sequence, inversion, rhythmic change and fragmentation.', 'On guitar, invent a three- or four-note motif and develop it: repeat it, move it up a step, change its rhythm, play it backwards. Use these variations in a solo to create a coherent story.'],
    keyPoints: ['Short idea.', 'Develop by repetition and variation.'],
    morePractice: ['Take a 3-note lick and play it 8 ways: higher, lower, reversed, faster, slower, displaced, with a bend, with a different ending.'],
    related: ['S.1.7', 'S.1.8'],
    links: [JAM],
  },
  'S.1.7': {
    more: [
      'Sequences create momentum because the listener recognises the pattern and expects it to continue. However, too many repetitions become predictable; composers usually stop after two or three.',
      'Sequences can be diatonic (staying in the key) or chromatic (exact intervals, often moving out of the key).',
      'On guitar, take a four-note phrase and repeat it starting on each scale degree. This is a great way to build both technique and melodic ideas.',
    ], summary: 'A melodic sequence repeats a pattern at a different pitch level, e.g. a 4-note pattern starting on each scale degree.', keyPoints: ['Pattern repeated higher/lower.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|3-5-7---5-7-8---|\nE|----------------|', caption: 'A 3-note sequence moving up the scale (original example).', perBeat: 4, beatsPerBar: 4 }], related: ['S.1.6', 'L.1.14'], links: [{ label: 'Sequence exercises', to: '/practice' }] },
  'S.1.8': {
    more: [
      'A common structure is AABA or ABAB, where A is repeated and B provides contrast. In pop songs, the chorus repeats while verses vary.',
      'On guitar, play a short phrase twice, then change the ending the third time. This simple technique makes solos and melodies sound intentional and memorable.',
      'Variation can be subtle (a new rhythm or ornament) or significant (a new harmony or key). Balancing repetition and variation is one of the core skills of composition.',
    ], summary: 'Repetition makes a melody memorable; variation keeps it interesting. A common pattern: state, repeat, vary, conclude.', keyPoints: ['Repeat, then vary.'], related: ['S.1.6', 'S.2.4'] },
  'S.1.9': {
    more: [
      'In blues, the singer’s line is often answered by the guitar, creating a conversation. In gospel, the preacher’s call is answered by the congregation. In jazz, soloists trade phrases with each other.',
      'On guitar, practise playing a two-bar phrase and then answering it with a different two-bar phrase. You can also record calls in the looper and answer them live.',
    ], summary: 'Call and response is a phrase answered by another (voice and guitar, leader and choir), rooted in African and African-American music and central to blues.', keyPoints: ['Question and answer.', 'Blues tradition.'], related: ['S.2.2'], links: [JAM] },
  'S.1.10': {
    more: [
      'Hooks and riffs are central to popular music: they make songs instantly recognisable. A great hook is simple, rhythmically distinctive and repeated often.',
      'Riffs are especially important in rock and metal, where they often form the core of the song, while hooks are more associated with vocal melodies in pop.',
      'On guitar, try writing a one-bar riff using a pentatonic scale and a distinctive rhythm. Repeat it and build a song around it.',
    ], summary: 'A hook is the catchiest part of a song (often the chorus melody or a riff); a riff is a repeated instrumental figure.', keyPoints: ['Memorable.', 'Repeated.'], related: ['T.1.12'], links: [SOLOS] },
  'S.1.11': {
    more: [
      'Landing on chord tones gives melodies a sense of purpose and connection to the harmony. Non-chord tones can then add tension between these targets.',
      'On guitar, choose a progression and identify the 3rd of each chord. Improvise phrases that land on these notes when the chords change. This instantly makes your solos sound more musical.',
    ],
    summary: 'Target notes are chord tones placed on strong beats; a melody that lands on 3rds and 7ths of each chord outlines the harmony.',
    keyPoints: ['Chord tones on strong beats.', '3rds and 7ths.'],
    related: ['S.1.14', 'N.1.13'],
    links: [{ label: 'See chord tones per chord', to: '/derive' }],
  },
  'S.1.12': {
    more: [
      'Melodic rhythm can be simple or syncopated, steady or varied. A memorable rhythm often defines the melody’s character as much as its pitches.',
      'On guitar, clap the rhythm of a melody before playing it. Then improvise with a fixed rhythm and different notes, or fixed notes and different rhythms.',
    ], summary: 'Melodic rhythm is the rhythm of the melody notes. A strong melody often has a distinctive rhythm you could clap and recognise.', keyPoints: ['Clap-able rhythm.'], related: ['C.4.4'] },
  'S.1.13': {
    more: [
      'The climax often coincides with important lyrics, harmonic tension or a dynamic peak. Placing it too early leaves nowhere to go; placing it too late can feel rushed.',
      'On guitar, plan your solos with a climax in mind: start low and simple, build gradually, and reach your highest or most intense moment near the end.',
    ], summary: 'A melody usually has one climax (highest or most intense point), often about two-thirds of the way through.', keyPoints: ['One peak.', 'Late in the phrase.'], related: ['S.1.2'] },
  'S.1.14': {
    more: [
      'Start by identifying chord tones for each chord and placing them on strong beats. Then connect them with passing and neighbour tones, adding rhythm and contour. Repeat and vary a motif to give unity.',
      'On guitar, use the progression builder to create a progression, then write a melody over it. Record it in the looper and refine it.',
    ],
    summary: 'To write a melody over chords: start with chord tones on the downbeats, connect them with passing and neighbour notes, and shape the contour toward a peak.',
    keyPoints: ['Chord tones first.', 'Connect by step.'],
    related: ['S.1.11', 'P.1.2'],
    links: [{ label: 'Loop chords and write over them', to: '/looper' }],
  },
  'S.1.15': {
    more: [
      'Leitmotifs help audiences follow a story by linking music to characters or ideas. They can be transformed to reflect changes in the story, such as a hero’s theme becoming darker.',
      'On guitar, create a short theme for a character or mood, then vary it to show different emotions. This is a great exercise in motivic development.',
    ], summary: 'A leitmotif is a recurring musical idea tied to a character or idea (Wagner, film scores like Star Wars).', keyPoints: ['Theme = character.'], related: ['S.1.6'] },
  'S.1.16': {
    more: [
      'Understanding these tendencies helps you write melodies that feel natural and satisfying. Breaking them deliberately, such as leaving 7 unresolved, creates tension and surprise.',
      'On guitar, play melodies that resolve 7 to 1 and 4 to 3, then try avoiding these resolutions. Listen to how the mood changes.',
    ], summary: 'In melodies, 7 tends to rise to 1, 4 to fall to 3, 6 to fall to 5, and 2 to fall to 1: using these tendencies creates natural lines.', keyPoints: ['7→1, 4→3, 6→5, 2→1.'], related: ['F.6.8'] },
  'S.1.17': {
    more: [
      'Toplining is common in modern pop, where producers create tracks and topliners write melodies and lyrics over them. Successful toplines often have strong hooks, simple rhythms and memorable phrases.',
      'On guitar, record a chord progression in the looper and improvise vocal melodies over it, focusing on catchy hooks and natural phrasing.',
    ], summary: 'Topline writing is creating the vocal melody (and often lyrics) over a finished track, common in modern pop production.', keyPoints: ['Vocal melody over a track.'], related: ['S.1.14', 'S.1.3'] },
  'S.1.18': {
    more: [
      'Compound melodies create the illusion of harmony from a single line, a technique used by Bach in his solo violin and cello works. The listener hears separate voices because of the register changes.',
      'On guitar, play a melody that alternates between a low bass note and higher melody notes, as in fingerstyle arrangements. This creates a sense of two voices.',
    ], summary: 'A compound melody alternates between two registers so one line implies two voices, as in Bach’s solo violin and cello works and fingerstyle guitar.', keyPoints: ['One line, two implied voices.'], related: ['O.2.10'] },
  'S.2.1': {
    more: [
      'Phrases are defined by cadences, which act like punctuation. Sub-phrases are smaller units, often repeated or varied within the phrase.',
      'On guitar, identify phrases in songs you know by listening for cadences. Practise improvising in four-bar phrases, ending each with a clear resolution.',
    ], summary: 'A phrase is a musical sentence ending in a cadence, often 4 bars; sub-phrases are its smaller parts.', keyPoints: ['Ends with a cadence.', 'Often 4 bars.'], related: ['S.2.2', 'M.1.1'] },
  'S.2.2': {
    more: [
      'Periods create a sense of balance and completion: the antecedent asks a question, the consequent answers it. They are common in Classical music and folk songs.',
      'On guitar, write a four-bar phrase ending on the V chord, then a second phrase ending on I. You will hear the question-and-answer effect.',
    ],
    summary: 'A period is two phrases: the antecedent ends with a weak cadence (a question), the consequent with a strong one (the answer).',
    keyPoints: ['Question (half cadence) + answer (authentic cadence).'],
    diagrams: [{ type: 'table', head: ['Phrase', 'Bars', 'Ends on'], rows: [['Antecedent', '1–4', 'V (half cadence)'], ['Consequent', '5–8', 'I (authentic cadence)']], caption: 'An 8-bar period.' }],
    related: ['S.2.3', 'S.1.9'],
  },
  'S.2.3': {
    more: [
      'Parallel periods are easy to remember because they repeat material. Contrasting periods offer more variety and surprise.',
      'On guitar, write a parallel period by starting both phrases the same way, then a contrasting period with different beginnings.',
    ], summary: 'In a parallel period both phrases start alike; in a contrasting period they start differently.', keyPoints: ['Parallel: same start.', 'Contrasting: different.'], related: ['S.2.2'] },
  'S.2.4': {
    more: [
      'The sentence builds momentum: the presentation establishes an idea, the continuation develops it and the cadence concludes it. It is common in Classical music and in many pop melodies.',
      'On guitar, create a two-bar idea, repeat it, then develop it with shorter fragments and a faster rhythm leading to a cadence.',
    ], summary: 'A sentence states a basic idea, repeats it (presentation), then speeds up and fragments it (continuation) toward a cadence: 2 + 2 + 4 bars.', keyPoints: ['Idea, repeat, continuation, cadence.'], related: ['S.2.2', 'T.2.11'] },
  'S.2.5': {
    more: [
      'These techniques make music less predictable and more natural. Elision, for example, creates a seamless flow between phrases, while extension builds anticipation.',
      'On guitar, try extending a phrase by repeating its last bar or delaying the cadence. Listen to how it changes the music’s flow.',
    ], summary: 'Phrases can be extended (adding bars), elided (the end of one is the start of the next) or truncated (shortened).', keyPoints: ['Extension, elision, truncation.'], related: ['S.2.6'] },
  'S.2.6': {
    more: [
      'Four-bar phrases provide a regular structure that listeners find easy to follow. Composers often use irregular phrases for surprise or to match lyrics.',
      'On guitar, count bars in songs you know and notice how phrases align with four- or eight-bar groupings. Practise improvising within this structure.',
    ], summary: 'Most popular music uses 4-bar phrases grouped into 8 and 16 bars, which listeners and dancers feel instinctively.', keyPoints: ['4, 8, 16 bars.'], related: ['C.3.12'] },
  'S.2.7': {
    more: [
      'Phrase rhythm affects how music feels on a large scale: regular hypermeter creates stability, while irregular phrases create tension and interest.',
      'On guitar, practise playing phrases of different lengths over a steady beat, noticing how they interact with the hypermeter.',
    ], summary: 'Phrase rhythm is how phrases align with hypermeter (strong and weak bars), including overlaps and irregular lengths.', keyPoints: ['Phrases vs bar groups.'], related: ['C.3.12', 'S.2.5'] },
} satisfies DeepeningMap
