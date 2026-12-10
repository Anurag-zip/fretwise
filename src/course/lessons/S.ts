import type { DeepeningMap } from '../explanations'

// Section S · Melody & phrase: deep lessons (merged on top of explanations/S.ts).

const SOLOS = { label: 'Study phrases in Riffs & Solos', to: '/solos?tab=library' }
const JAM = { label: 'Improvise over a backing track', to: '/solos?tab=jam' }

export default {
  'S.1.1': {
    summary: 'A melody is a sequence of pitches in rhythm that the ear hears as one line: the part you sing or hum.',
    more: ['Good melodies balance repetition and surprise, steps and leaps, tension and release. For a guitarist, melodic thinking turns scale runs into music.'],
    keyPoints: ['Pitch + rhythm = melody.', 'Balance repetition and surprise.'],
    related: ['S.1.2', 'S.1.6', 'S.1.14'],
    links: [SOLOS],
  },
  'S.1.2': {
    summary: 'Contour is the shape of a melody: arch (rise then fall), ascending, descending, wave or inverted arch.',
    keyPoints: ['Shape over time.', 'Arch is the most common.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'E4', 'G4', 'C5', 'A4', 'F4', 'D4', 'C4'], caption: 'An arch contour: up to a peak, then down (original example).' }],
    related: ['S.1.13', 'S.1.1'],
  },
  'S.1.3': { summary: 'Range is the span from lowest to highest note; tessitura is where most of the melody sits. Comfortable vocal melodies usually span about an octave to a tenth.', keyPoints: ['Range = extremes.', 'Tessitura = centre of gravity.'], related: ['S.1.17'] },
  'S.1.4': {
    summary: 'Conjunct motion moves by step; disjunct motion leaps. Most melodies are mostly stepwise with occasional leaps for interest.',
    keyPoints: ['Steps = smooth.', 'Leaps = energy.'],
    related: ['S.1.5'],
  },
  'S.1.5': { summary: 'Gap-fill: after a big leap, a melody tends to move back in the opposite direction by step, filling in the gap. It gives balance.', keyPoints: ['Leap, then step back.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'A4', 'G4', 'F4', 'E4'], caption: 'Leap up a 6th, then fill the gap stepwise downward.' }], related: ['S.1.4'] },
  'S.1.6': {
    summary: 'A motif is a short, recognisable idea (a few notes or a rhythm). Composers develop it by repeating, transposing, inverting, extending or changing its rhythm.',
    more: ['Beethoven’s Fifth grows from four notes. In solos, repeating and varying a small lick sounds more musical than endless scales.'],
    keyPoints: ['Short idea.', 'Develop by repetition and variation.'],
    morePractice: ['Take a 3-note lick and play it 8 ways: higher, lower, reversed, faster, slower, displaced, with a bend, with a different ending.'],
    related: ['S.1.7', 'S.1.8'],
    links: [JAM],
  },
  'S.1.7': { summary: 'A melodic sequence repeats a pattern at a different pitch level, e.g. a 4-note pattern starting on each scale degree.', keyPoints: ['Pattern repeated higher/lower.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|3-5-7---5-7-8---|\nE|----------------|', caption: 'A 3-note sequence moving up the scale (original example).', perBeat: 4, beatsPerBar: 4 }], related: ['S.1.6', 'L.1.14'], links: [{ label: 'Sequence exercises', to: '/practice' }] },
  'S.1.8': { summary: 'Repetition makes a melody memorable; variation keeps it interesting. A common pattern: state, repeat, vary, conclude.', keyPoints: ['Repeat, then vary.'], related: ['S.1.6', 'S.2.4'] },
  'S.1.9': { summary: 'Call and response is a phrase answered by another (voice and guitar, leader and choir), rooted in African and African-American music and central to blues.', keyPoints: ['Question and answer.', 'Blues tradition.'], related: ['S.2.2'], links: [JAM] },
  'S.1.10': { summary: 'A hook is the catchiest part of a song (often the chorus melody or a riff); a riff is a repeated instrumental figure.', keyPoints: ['Memorable.', 'Repeated.'], related: ['T.1.12'], links: [SOLOS] },
  'S.1.11': {
    summary: 'Target notes are chord tones placed on strong beats; a melody that lands on 3rds and 7ths of each chord outlines the harmony.',
    keyPoints: ['Chord tones on strong beats.', '3rds and 7ths.'],
    related: ['S.1.14', 'N.1.13'],
    links: [{ label: 'See chord tones per chord', to: '/derive' }],
  },
  'S.1.12': { summary: 'Melodic rhythm is the rhythm of the melody notes. A strong melody often has a distinctive rhythm you could clap and recognise.', keyPoints: ['Clap-able rhythm.'], related: ['C.4.4'] },
  'S.1.13': { summary: 'A melody usually has one climax (highest or most intense point), often about two-thirds of the way through.', keyPoints: ['One peak.', 'Late in the phrase.'], related: ['S.1.2'] },
  'S.1.14': {
    summary: 'To write a melody over chords: start with chord tones on the downbeats, connect them with passing and neighbour notes, and shape the contour toward a peak.',
    keyPoints: ['Chord tones first.', 'Connect by step.'],
    related: ['S.1.11', 'P.1.2'],
    links: [{ label: 'Loop chords and write over them', to: '/looper' }],
  },
  'S.1.15': { summary: 'A leitmotif is a recurring musical idea tied to a character or idea (Wagner, film scores like Star Wars).', keyPoints: ['Theme = character.'], related: ['S.1.6'] },
  'S.1.16': { summary: 'In melodies, 7 tends to rise to 1, 4 to fall to 3, 6 to fall to 5, and 2 to fall to 1: using these tendencies creates natural lines.', keyPoints: ['7→1, 4→3, 6→5, 2→1.'], related: ['F.6.8'] },
  'S.1.17': { summary: 'Topline writing is creating the vocal melody (and often lyrics) over a finished track, common in modern pop production.', keyPoints: ['Vocal melody over a track.'], related: ['S.1.14', 'S.1.3'] },
  'S.1.18': { summary: 'A compound melody alternates between two registers so one line implies two voices, as in Bach’s solo violin and cello works and fingerstyle guitar.', keyPoints: ['One line, two implied voices.'], related: ['O.2.10'] },
  'S.2.1': { summary: 'A phrase is a musical sentence ending in a cadence, often 4 bars; sub-phrases are its smaller parts.', keyPoints: ['Ends with a cadence.', 'Often 4 bars.'], related: ['S.2.2', 'M.1.1'] },
  'S.2.2': {
    summary: 'A period is two phrases: the antecedent ends with a weak cadence (a question), the consequent with a strong one (the answer).',
    keyPoints: ['Question (half cadence) + answer (authentic cadence).'],
    diagrams: [{ type: 'table', head: ['Phrase', 'Bars', 'Ends on'], rows: [['Antecedent', '1–4', 'V (half cadence)'], ['Consequent', '5–8', 'I (authentic cadence)']], caption: 'An 8-bar period.' }],
    related: ['S.2.3', 'S.1.9'],
  },
  'S.2.3': { summary: 'In a parallel period both phrases start alike; in a contrasting period they start differently.', keyPoints: ['Parallel: same start.', 'Contrasting: different.'], related: ['S.2.2'] },
  'S.2.4': { summary: 'A sentence states a basic idea, repeats it (presentation), then speeds up and fragments it (continuation) toward a cadence: 2 + 2 + 4 bars.', keyPoints: ['Idea, repeat, continuation, cadence.'], related: ['S.2.2', 'T.2.11'] },
  'S.2.5': { summary: 'Phrases can be extended (adding bars), elided (the end of one is the start of the next) or truncated (shortened).', keyPoints: ['Extension, elision, truncation.'], related: ['S.2.6'] },
  'S.2.6': { summary: 'Most popular music uses 4-bar phrases grouped into 8 and 16 bars, which listeners and dancers feel instinctively.', keyPoints: ['4, 8, 16 bars.'], related: ['C.3.12'] },
  'S.2.7': { summary: 'Phrase rhythm is how phrases align with hypermeter (strong and weak bars), including overlaps and irregular lengths.', keyPoints: ['Phrases vs bar groups.'], related: ['C.3.12', 'S.2.5'] },
} satisfies DeepeningMap
