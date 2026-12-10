import type { DeepeningMap } from '../explanations'

// Section O · Counterpoint: deep lessons (merged on top of explanations/O.ts).

export default {
  'O.1.1': {
    summary: 'Counterpoint is the art of combining independent melodies so they sound good together. Each line makes sense on its own, and together they form harmony.',
    more: ['From Renaissance masses to Bach fugues, counterpoint is the foundation of Western composition. On guitar, a melody against a moving bass line is two-voice counterpoint.'],
    keyPoints: ['Independent lines.', 'Harmony from melodies.'],
    related: ['O.1.2', 'O.2.10'],
  },
  'O.1.2': { summary: 'A cantus firmus is a given melody (often slow, whole notes) to which other voices are added in counterpoint exercises.', keyPoints: ['Given melody.', 'Basis of species exercises.'], related: ['O.1.3', 'O.1.8'] },
  'O.1.3': {
    summary: 'First species writes one note against each note of the cantus firmus, using only consonances, with contrary motion preferred and no parallel 5ths or octaves.',
    keyPoints: ['1:1.', 'Consonances only.', 'Contrary motion.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+C5', 'D4+B4', 'E4+C5', 'F4+A4', 'E4+G4', 'D4+F4', 'C4+E4'], caption: 'A short first-species example: upper line against a cantus firmus (original).' }],
    related: ['O.1.4', 'N.1.7'],
  },
  'O.1.4': { summary: 'Second species puts two notes against each cantus note: the first consonant, the second may be a passing dissonance.', keyPoints: ['2:1.', 'Passing dissonance on the weak beat.'], related: ['O.1.5'] },
  'O.1.5': { summary: 'Third species puts four notes against each cantus note, allowing passing and neighbour tones on weak beats.', keyPoints: ['4:1.', 'Passing and neighbour tones.'], related: ['O.1.6'] },
  'O.1.6': {
    summary: 'Fourth species uses syncopated ties to create suspensions: a note held over the beat becomes dissonant, then resolves down by step (7–6, 4–3).',
    keyPoints: ['Ties across the beat.', 'Prepare, suspend, resolve.'],
    diagrams: [{ type: 'table', head: ['Stage', 'What happens'], rows: [['Preparation', 'Note is consonant'], ['Suspension', 'Held while the other voice moves: dissonance'], ['Resolution', 'Falls a step to a consonance']], caption: 'How a suspension works.' }],
    related: ['O.1.7'],
  },
  'O.1.7': { summary: 'Fifth species (florid) mixes all the previous species freely, creating a natural-sounding melody.', keyPoints: ['Mix of species.'], related: ['O.1.8'] },
  'O.1.8': { summary: 'Johann Joseph Fux’s "Gradus ad Parnassum" (1725) taught counterpoint through the five species; Haydn, Mozart and Beethoven studied it.', keyPoints: ['Fux 1725.', 'Five species.'], related: ['O.1.3'] },
  'O.2.1': { summary: 'Bach’s two-part inventions (1723) are short keyboard pieces where two voices imitate and develop a motive, a model of two-voice counterpoint.', keyPoints: ['Bach, 15 inventions.'], related: ['O.2.2', 'O.2.10'] },
  'O.2.2': { summary: 'Imitation is when a voice repeats a melody just played by another, possibly at a different pitch.', keyPoints: ['Echo between voices.'], related: ['O.2.3'] },
  'O.2.3': { summary: 'A canon is strict imitation throughout; a round ("Frère Jacques", "Row, Row, Row Your Boat") is a canon at the unison that can repeat endlessly.', keyPoints: ['Strict imitation.', 'Round = circular canon.'], related: ['O.2.2'], links: [{ label: 'Make a round with the looper', to: '/looper' }] },
  'O.2.4': {
    summary: 'A fugue states a subject, which is answered in another voice (usually at the 5th), with a countersubject against it, episodes in between, and stretto (overlapping entries) near the end.',
    keyPoints: ['Subject, answer, countersubject.', 'Episodes, stretto.'],
    diagrams: [{ type: 'table', head: ['Part', 'Role'], rows: [['Subject', 'Main theme'], ['Answer', 'Subject at the 5th in another voice'], ['Countersubject', 'Accompanying line against the answer'], ['Episode', 'Development between entries'], ['Stretto', 'Entries overlapping']], caption: 'Fugue terms.' }],
    related: ['O.2.9', 'O.2.5'],
  },
  'O.2.5': { summary: 'Invertible counterpoint works with either voice on top: double (two voices) or triple (three).', keyPoints: ['Voices can swap.'], related: ['O.2.4'] },
  'O.2.6': { summary: 'Melodic inversion flips intervals (up becomes down); retrograde plays it backwards; retrograde inversion does both.', keyPoints: ['Inversion, retrograde, RI.'], related: ['O.2.7'] },
  'O.2.7': { summary: 'Augmentation and diminution present a theme in longer or shorter note values.', keyPoints: ['Same theme, new speed.'], related: ['O.2.6', 'C.4.20'] },
  'O.2.8': { summary: 'Renaissance (Palestrina-style) counterpoint is smooth, mostly stepwise, with carefully prepared dissonances in vocal polyphony.', keyPoints: ['Stepwise vocal lines.'], related: ['O.1.8'] },
  'O.2.9': { summary: 'Baroque (Bach-style) counterpoint is driven by harmony and motives, with more leaps, sequences and chromaticism.', keyPoints: ['Harmonic, motivic.'], related: ['O.2.4'] },
  'O.2.10': {
    summary: 'Two-voice counterpoint on guitar: play a bass line with the thumb and a melody with the fingers, as in Baroque lute and classical guitar pieces.',
    keyPoints: ['Thumb bass + finger melody.'],
    diagrams: [{ type: 'tab', tab: 'e|0---1---3---1---|\nB|----------------|\nG|----------------|\nD|----------------|\nA|3---2---0---2---|\nE|----------------|', caption: 'Two voices in contrary motion: melody up, bass down (original example).', perBeat: 1, beatsPerBar: 4 }],
    related: ['O.2.1', 'N.2.5'],
  },
  'O.2.11': { summary: 'A chorale prelude is an organ piece based on a hymn (chorale) melody, decorated or surrounded by counterpoint (Bach wrote many).', keyPoints: ['Hymn + counterpoint.'], related: ['N.2.2'] },
  'O.2.12': { summary: 'In pop and rock, counterpoint appears between the bass line and the vocal melody, or between a guitar riff and the vocal: e.g. Paul McCartney’s melodic bass lines.', keyPoints: ['Bass vs vocal.', 'Riff vs melody.'], related: ['O.1.1'] },
} satisfies DeepeningMap
