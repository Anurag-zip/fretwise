import type { DeepeningMap } from '../explanations'

// Section O · Counterpoint: deep lessons (merged on top of explanations/O.ts).

export default {
  'O.1.1': {
    summary: 'Counterpoint is the art of combining independent melodies so they sound good together. Each line makes sense on its own, and together they form harmony.',
    more: ['From Renaissance masses to Bach fugues, counterpoint is the foundation of Western composition. On guitar, a melody against a moving bass line is two-voice counterpoint.', 'In counterpoint, harmony emerges from the interaction of melodies rather than from blocks of chords. Composers balance two goals: each line must be a good melody, and the lines together must create pleasing intervals and clear harmony.', 'Learning counterpoint improves melodic writing, bass lines, arranging and improvisation. Even in pop and rock, the interplay of bass, guitar and vocal lines follows contrapuntal principles.'],
    keyPoints: ['Independent lines.', 'Harmony from melodies.'],
    related: ['O.1.2', 'O.2.10'],
  },
  'O.1.2': {
    more: [
      'The cantus firmus was originally a plainchant melody used as the basis for medieval and Renaissance polyphonic compositions, such as masses and motets. Composers wrote new voices around it, creating complex textures.',
      'In species counterpoint, the cantus firmus is usually 8 to 16 notes long, moves mostly by step, and begins and ends on the tonic. Its simplicity lets students focus on writing good counterpoint above or below it.',
      'On guitar, write a slow cantus firmus on the low strings and practise adding a second voice above it on the higher strings. This develops two-voice playing.',
    ], summary: 'A cantus firmus is a given melody (often slow, whole notes) to which other voices are added in counterpoint exercises.', keyPoints: ['Given melody.', 'Basis of species exercises.'], related: ['O.1.3', 'O.1.8'] },
  'O.1.3': {
    more: [
      'First species teaches the basics of consonance, contrary motion and good melodic shape. Each interval between the voices must be consonant, and the counterpoint should move mostly by step with occasional leaps.',
      'Perfect intervals (unison, 5th, octave) are allowed at the beginning and end but used sparingly in the middle; imperfect consonances (3rds and 6ths) give variety and should be the majority.',
      'On guitar, play a cantus firmus on the A string and a counterpoint on the G or B string, one note against one. Check that each interval sounds consonant and that the lines move independently.',
    ],
    summary: 'First species writes one note against each note of the cantus firmus, using only consonances, with contrary motion preferred and no parallel 5ths or octaves.',
    keyPoints: ['1:1.', 'Consonances only.', 'Contrary motion.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+C5', 'D4+B4', 'E4+C5', 'F4+A4', 'E4+G4', 'D4+F4', 'C4+E4'], caption: 'A short first-species example: upper line against a cantus firmus (original).' }],
    related: ['O.1.4', 'N.1.7'],
  },
  'O.1.4': {
    more: [
      'Second species introduces dissonance in a controlled way: passing tones on the weak beat move by step between consonances. This adds motion while keeping the harmony clear.',
      'The strong-beat notes must still follow first-species rules, so parallel fifths and octaves are also checked between strong beats.',
      'On guitar, play a cantus firmus in half notes and a counterpoint in quarter notes. Make sure the downbeats are consonant and the weak-beat notes move by step.',
    ], summary: 'Second species puts two notes against each cantus note: the first consonant, the second may be a passing dissonance.', keyPoints: ['2:1.', 'Passing dissonance on the weak beat.'], related: ['O.1.5'] },
  'O.1.5': {
    more: [
      'Third species allows more varied melodic figures, including neighbour tones, passing tones and the cambiata (a figure with a leap away from a dissonance). It trains melodic fluency and rhythmic flow.',
      'The first note of each group must be consonant, while the others may be dissonant if they move by step or follow standard figures.',
      'On guitar, practise writing and playing four eighth notes against each half note of a cantus firmus. This develops smooth single-line playing.',
    ], summary: 'Third species puts four notes against each cantus note, allowing passing and neighbour tones on weak beats.', keyPoints: ['4:1.', 'Passing and neighbour tones.'], related: ['O.1.6'] },
  'O.1.6': {
    more: [
      'Suspensions create expressive tension: a note held over from a consonance becomes dissonant when the other voice moves, then resolves down by step. Common types are 7–6, 4–3 and 9–8 in the upper voice, and 2–3 in the lower voice.',
      'Suspensions are central to Renaissance and Baroque music, and they appear in modern pop as sus chords resolving to major or minor.',
      'On guitar, play a sus4 chord resolving to major (Dsus4 to D) to hear a 4–3 suspension. In two-voice writing, tie a note over the beat and resolve it down by step.',
    ],
    summary: 'Fourth species uses syncopated ties to create suspensions: a note held over the beat becomes dissonant, then resolves down by step (7–6, 4–3).',
    keyPoints: ['Ties across the beat.', 'Prepare, suspend, resolve.'],
    diagrams: [{ type: 'table', head: ['Stage', 'What happens'], rows: [['Preparation', 'Note is consonant'], ['Suspension', 'Held while the other voice moves: dissonance'], ['Resolution', 'Falls a step to a consonance']], caption: 'How a suspension works.' }],
    related: ['O.1.7'],
  },
  'O.1.7': {
    more: [
      'Florid counterpoint combines whole notes, half notes, quarters, ties and ornaments, giving a natural, varied rhythm. It prepares students for free composition in the style of Palestrina or Bach.',
      'The challenge is to balance variety with clarity: the line should have a clear shape, a climax and a good relationship to the cantus firmus.',
      'On guitar, write a florid counterpoint over a simple bass line and play it slowly, listening to how the dissonances resolve and how the voices interact.',
    ], summary: 'Fifth species (florid) mixes all the previous species freely, creating a natural-sounding melody.', keyPoints: ['Mix of species.'], related: ['O.1.8'] },
  'O.1.8': {
    more: [
      'Fux’s book presents counterpoint step by step through five species, using examples and corrections in the form of a conversation between Aloysius (the teacher, representing Palestrina) and Josephus (the student).',
      'Its clarity made it the standard text for centuries. Beethoven’s and Mozart’s exercises from the book survive, showing how great composers learned the craft.',
      'Modern students still use Fux’s method or adaptations of it. Working through the species on guitar improves your understanding of melody, harmony and voice independence.',
    ], summary: 'Johann Joseph Fux’s "Gradus ad Parnassum" (1725) taught counterpoint through the five species; Haydn, Mozart and Beethoven studied it.', keyPoints: ['Fux 1725.', 'Five species.'], related: ['O.1.3'] },
  'O.2.1': {
    more: [
      'Each invention develops a short motif through imitation, inversion and sequence, showing how much music can grow from a small idea. Bach wrote them for his son Wilhelm Friedemann as keyboard studies.',
      'On guitar, many inventions can be arranged for two guitars, one playing each voice, or for solo guitar in simplified forms. Playing them improves reading, finger independence and understanding of counterpoint.',
    ], summary: 'Bach’s two-part inventions (1723) are short keyboard pieces where two voices imitate and develop a motive, a model of two-voice counterpoint.', keyPoints: ['Bach, 15 inventions.'], related: ['O.2.2', 'O.2.10'] },
  'O.2.2': {
    more: [
      'Imitation can be strict (exact copy) or free (similar shape or rhythm). It can occur at any interval and after any time delay, giving composers many options for creating dialogue between voices.',
      'In rock and pop, imitation appears when a guitar riff echoes a vocal phrase or when two guitars play the same motif at different times.',
      'On guitar, record a short phrase in the looper, then play it again two beats later at a different pitch over the loop. You will hear the effect of imitation.',
    ], summary: 'Imitation is when a voice repeats a melody just played by another, possibly at a different pitch.', keyPoints: ['Echo between voices.'], related: ['O.2.3'] },
  'O.2.3': {
    more: [
      'Canons can be at the unison, octave or other intervals, and the delay between voices can vary. Some canons are very complex, using inversion, augmentation or several voices.',
      'Rounds are simple canons that everyone can sing, while composers such as Bach wrote elaborate canons in works like the Goldberg Variations.',
      'On guitar, use the looper to create a round: record a melody, then play the same melody starting two bars later on top. Choose a melody that fits a repeating chord progression.',
    ], summary: 'A canon is strict imitation throughout; a round ("Frère Jacques", "Row, Row, Row Your Boat") is a canon at the unison that can repeat endlessly.', keyPoints: ['Strict imitation.', 'Round = circular canon.'], related: ['O.2.2'], links: [{ label: 'Make a round with the looper', to: '/looper' }] },
  'O.2.4': {
    more: [
      'Fugues often include stretto, where entries of the subject overlap closely, building tension near the end. A fugue usually has an exposition (all voices state the subject), development (episodes and entries in other keys) and a final section with a return to the home key.',
      'Bach’s Well-Tempered Clavier and The Art of Fugue are the most famous examples.',
      'On guitar, you can explore simple two- or three-voice fugues by arranging them for multiple guitars or by studying fugues from Bach’s lute and violin works.',
    ],
    summary: 'A fugue states a subject, which is answered in another voice (usually at the 5th), with a countersubject against it, episodes in between, and stretto (overlapping entries) near the end.',
    keyPoints: ['Subject, answer, countersubject.', 'Episodes, stretto.'],
    diagrams: [{ type: 'table', head: ['Part', 'Role'], rows: [['Subject', 'Main theme'], ['Answer', 'Subject at the 5th in another voice'], ['Countersubject', 'Accompanying line against the answer'], ['Episode', 'Development between entries'], ['Stretto', 'Entries overlapping']], caption: 'Fugue terms.' }],
    related: ['O.2.9', 'O.2.5'],
  },
  'O.2.5': {
    more: [
      'Writing invertible counterpoint requires care: intervals change when voices swap (a 5th becomes a 4th when inverted at the octave), so composers avoid intervals that become dissonant after inversion.',
      'This technique allows composers to reuse material in different textures, giving coherence to long works such as fugues.',
      'On guitar, write a two-voice phrase and then swap the voices, playing the top line as the bass and vice versa. Check that it still sounds good.',
    ], summary: 'Invertible counterpoint works with either voice on top: double (two voices) or triple (three).', keyPoints: ['Voices can swap.'], related: ['O.2.4'] },
  'O.2.6': {
    more: [
      'These transformations keep a melody recognisable while giving it a new shape. Inversion turns rising lines into falling ones; retrograde reverses the order of notes.',
      'Composers such as Bach used them in fugues, and twelve-tone composers used them systematically to develop tone rows.',
      'On guitar, take a short riff and play it inverted, reversed and both. You will discover new ideas while keeping a connection to the original.',
    ], summary: 'Melodic inversion flips intervals (up becomes down); retrograde plays it backwards; retrograde inversion does both.', keyPoints: ['Inversion, retrograde, RI.'], related: ['O.2.7'] },
  'O.2.7': {
    more: [
      'Augmentation can make a theme sound grand and solemn, while diminution makes it lively and urgent. Using both at once creates a rich texture in which the same idea appears at different speeds.',
      'In fugues, augmentation often appears near the end for a climactic statement of the subject.',
      'On guitar, play a riff in eighth notes, then in quarter notes (augmented) and sixteenths (diminished). Combine versions in the looper to hear them together.',
    ], summary: 'Augmentation and diminution present a theme in longer or shorter note values.', keyPoints: ['Same theme, new speed.'], related: ['O.2.6', 'C.4.20'] },
  'O.2.8': {
    more: [
      'Palestrina’s music balances rising and falling motion, avoids large leaps, and treats dissonance carefully, preparing and resolving it by step. This creates a calm, flowing sound suited to sacred vocal music.',
      'Studying Palestrina’s style teaches you how to write smooth, singable melodies and well-controlled harmony.',
      'On guitar, try arranging a short Renaissance motet for guitar or two guitars. Focus on the smooth lines and the way voices weave around each other.',
    ], summary: 'Renaissance (Palestrina-style) counterpoint is smooth, mostly stepwise, with carefully prepared dissonances in vocal polyphony.', keyPoints: ['Stepwise vocal lines.'], related: ['O.1.8'] },
  'O.2.9': {
    more: [
      'Baroque counterpoint uses clearer harmonic progressions, sequences and more instrumental figures, such as arpeggios and wide leaps. The bass line plays a stronger role, supporting functional harmony.',
      'Bach’s works for lute, violin and cello include implied counterpoint, where a single line outlines several voices through register changes.',
      'On guitar, play Bach’s lute suites or cello suite arrangements to experience Baroque counterpoint directly. Listen for the separate voices within single-line passages.',
    ], summary: 'Baroque (Bach-style) counterpoint is driven by harmony and motives, with more leaps, sequences and chromaticism.', keyPoints: ['Harmonic, motivic.'], related: ['O.2.4'] },
  'O.2.10': {
    more: [
      'The challenge on guitar is to make each voice clear and independent: the bass should sustain while the melody moves, and both should have their own phrasing and dynamics.',
      'Practise by playing a simple bass line with the thumb and a melody with the fingers, slowly, making sure both voices are heard. Arrangements of Bach’s two-part inventions or simple folk melodies with bass lines are excellent material.',
    ],
    summary: 'Two-voice counterpoint on guitar: play a bass line with the thumb and a melody with the fingers, as in Baroque lute and classical guitar pieces.',
    keyPoints: ['Thumb bass + finger melody.'],
    diagrams: [{ type: 'tab', tab: 'e|0---1---3---1---|\nB|----------------|\nG|----------------|\nD|----------------|\nA|3---2---0---2---|\nE|----------------|', caption: 'Two voices in contrary motion: melody up, bass down (original example).', perBeat: 1, beatsPerBar: 4 }],
    related: ['O.2.1', 'N.2.5'],
  },
  'O.2.11': {
    more: [
      'Chorale preludes often begin with a short introduction, and the chorale melody enters in a prominent voice, sometimes ornamented. The surrounding counterpoint may develop motifs from the chorale or contrasting ideas.',
      'They were used in church services to introduce the congregation’s hymn and to display the organist’s skill.',
      'On guitar, arrange a simple chorale melody in long notes and add a moving bass or inner voice. It is a good exercise in combining melody with counterpoint.',
    ], summary: 'A chorale prelude is an organ piece based on a hymn (chorale) melody, decorated or surrounded by counterpoint (Bach wrote many).', keyPoints: ['Hymn + counterpoint.'], related: ['N.2.2'] },
  'O.2.12': {
    more: [
      'Bass lines that move independently of the vocal melody make songs richer. Paul McCartney, James Jamerson and others created melodic bass lines that act as counter-melodies, often in contrary motion to the vocals.',
      'Guitar parts often answer the vocal line, filling gaps with short riffs, like call and response.',
      'On guitar, try writing a counter-melody that fits between vocal phrases or a bass line that moves in contrary motion to a melody. Use the looper to layer them and hear the counterpoint.',
    ], summary: 'In pop and rock, counterpoint appears between the bass line and the vocal melody, or between a guitar riff and the vocal: e.g. Paul McCartney’s melodic bass lines.', keyPoints: ['Bass vs vocal.', 'Riff vs melody.'], related: ['O.1.1'] },
} satisfies DeepeningMap
