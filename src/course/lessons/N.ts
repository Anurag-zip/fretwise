import type { DeepeningMap } from '../explanations'

// Section N · Voice leading & part writing: deep lessons (merged on top of explanations/N.ts).

export default {
  'N.1.1': {
    summary: 'Voice leading is how the individual notes (voices) of one chord move to the next. Good voice leading moves each voice smoothly, keeps common tones and resolves tendency tones.',
    more: ['Think of a chord progression as several melodies sung together. On guitar, it means choosing voicings where fingers move as little as possible and the top note forms a nice line.'],
    keyPoints: ['Chords as moving lines.', 'Small moves, common tones.', 'Resolve tendency tones.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'], labels: ['C', 'F/C', 'G/B', 'C'], caption: 'I–IV–V–I with smooth voice leading: most notes move by step or stay.' }],
    related: ['N.1.4', 'N.1.5', 'N.1.12'],
  },
  'N.1.2': {
    summary: 'SATB (soprano, alto, tenor, bass) is four-part writing, the standard model for harmony study. Each voice has a range.',
    more: ['Soprano about C4–G5, alto G3–C5, tenor C3–G4, bass E2–C4.'],
    keyPoints: ['Four voices.', 'Respect ranges.'],
    diagrams: [{ type: 'table', head: ['Voice', 'Range', 'Clef'], rows: [['Soprano', 'C4–G5', 'Treble'], ['Alto', 'G3–C5', 'Treble'], ['Tenor', 'C3–G4', 'Bass (or treble 8vb)'], ['Bass', 'E2–C4', 'Bass']], caption: 'SATB ranges.' }],
    related: ['N.1.3', 'N.2.1'],
  },
  'N.1.3': { summary: 'Keep adjacent upper voices within an octave (spacing), avoid voices crossing above or below each other, and avoid a voice moving past where its neighbour just was (overlap).', keyPoints: ['Upper voices ≤ octave apart.', 'No crossing or overlap.'], related: ['N.1.2'] },
  'N.1.4': { summary: 'Common-tone retention keeps notes shared by two chords in the same voice (C and E stay when moving C → Am).', keyPoints: ['Hold shared notes.'], related: ['N.1.5', 'N.1.1'] },
  'N.1.5': { summary: 'Stepwise voice leading moves the other voices to the nearest available note, usually by step.', keyPoints: ['Nearest note.', 'By step.'], related: ['N.1.4'] },
  'N.1.6': {
    summary: 'Two voices can move in contrary motion (opposite directions), oblique (one stays), similar (same direction, different intervals) or parallel (same direction, same interval).',
    more: ['Contrary motion between bass and melody is the strongest and most independent.'],
    keyPoints: ['Contrary > oblique > similar > parallel for independence.'],
    related: ['N.1.7'],
  },
  'N.1.7': {
    summary: 'Parallel 5ths and octaves (two voices moving in the same perfect interval) are avoided in classical part writing because the voices lose independence.',
    more: ['Rock power chords are deliberately parallel 5ths: a stylistic choice, not an error.'],
    keyPoints: ['Avoided in classical style.', 'Fine in rock.'],
    related: ['N.1.8', 'N.1.6'],
  },
  'N.1.8': { summary: 'Hidden (direct) 5ths or octaves happen when outer voices reach a perfect interval by similar motion with a leap in the soprano; they are avoided in strict style.', keyPoints: ['Similar motion into P5/P8.', 'Soprano leap.'], related: ['N.1.7'] },
  'N.1.9': { summary: 'Tendency tones resolve: the leading tone 7 rises to 1, the 4th falls to 3 (especially as the 7th of V7).', keyPoints: ['7→1, 4→3.'], related: ['N.1.10', 'L.1.6'] },
  'N.1.10': { summary: 'The 7th of a seventh chord resolves down by step (the F of G7 falls to E).', keyPoints: ['Chord 7th down a step.'], related: ['N.1.9'] },
  'N.1.11': { summary: 'In four parts, double the root (best), then the 5th; avoid doubling the leading tone or tendency tones.', keyPoints: ['Double root first.', 'Never the leading tone.'], related: ['N.1.2'] },
  'N.1.12': {
    summary: 'On guitar, voice leading means choosing chord shapes close together on the neck so notes move little, and watching the top note as a melody.',
    more: ['Triads on the top three strings let you move through a progression in one area with tiny finger moves.'],
    keyPoints: ['Close voicings.', 'Top note = melody.'],
    diagrams: [{ type: 'chord', name: 'C (top 3)', frets: [null, null, null, 5, 5, 3], caption: 'C triad on G B e (G C E top to bottom).' }, { type: 'chord', name: 'F (top 3)', frets: [null, null, null, 5, 6, 5], caption: 'F triad nearby (C F A): only two notes move.' }],
    related: ['N.1.13', 'N.2.5'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
  'N.1.13': {
    summary: 'Guide-tone lines connect the 3rds and 7ths of each chord: in ii–V–I (Dm7–G7–Cmaj7) the line F–F–E or C–B–B moves by half step or not at all.',
    more: ['Playing just guide tones outlines the harmony; soloists target them.'],
    keyPoints: ['3rds and 7ths.', 'Half-step motion.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['F4+C5', 'F4+B4', 'E4+B4'], labels: ['Dm7', 'G7', 'Cmaj7'], caption: 'Guide tones through ii–V–I.' }],
    related: ['N.1.12', 'M.2.5'],
  },
  'N.1.14': {
    summary: 'Neo-Riemannian transformations move between triads by changing one note: P (parallel: C → Cm), L (leading-tone exchange: C → Em), R (relative: C → Am).',
    more: ['They explain chromatic film-music harmony (moves like C → A♭ → E).'],
    keyPoints: ['P, L, R.', 'One note changes.'],
    related: ['N.1.15'],
  },
  'N.1.15': { summary: 'Dmitri Tymoczko’s "A Geometry of Music" (2011) models chords as points in space and voice leadings as paths, showing why smooth voice leading is efficient.', keyPoints: ['Chords as geometry.'], related: ['N.1.14'] },
  'N.2.1': { summary: 'Harmonising a melody in four parts: choose chords for each melody note, write the bass, fill alto and tenor with good spacing and voice leading.', keyPoints: ['Melody → bass → inner voices.'], related: ['N.2.2', 'N.1.2'] },
  'N.2.2': { summary: 'Bach’s 371 chorale harmonisations are the classic model of four-part writing; students study and imitate them.', keyPoints: ['Bach chorales.'], related: ['N.2.1', 'O.2.11'] },
  'N.2.3': { summary: 'Figured-bass realisation exercises turn a bass line and figures into four-part harmony.', keyPoints: ['Bass + figures → four parts.'], related: ['K.1.4', 'B.2.19'] },
  'N.2.4': { summary: 'Partimento exercises (18th-century Naples) give an unfigured bass; the student infers the harmony from stock rules like the rule of the octave.', keyPoints: ['Unfigured bass.', 'Rule of the octave.'], related: ['N.2.3', 'M.1.11'] },
  'N.2.5': {
    summary: 'To harmonise a melody on guitar: find the melody on the top string(s), then add chord tones below it on lower strings, keeping the melody on top.',
    more: ['This is chord-melody playing. Start with triads under each melody note.'],
    keyPoints: ['Melody on top.', 'Chord tones below.'],
    morePractice: ['Play a simple tune on the B and e strings and add one bass note per bar.'],
    related: ['N.1.12'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
} satisfies DeepeningMap
