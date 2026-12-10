import type { DeepeningMap } from '../explanations'

// Section Z · Tuning & temperament: deep lessons (merged on top of explanations/Z.ts).

const TUNER = { label: 'Tuner (cents and reference pitch)', to: '/tuner' }

export default {
  'Z.1.1': {
    summary: 'A tuning system decides the exact frequencies of the notes. Pure intervals (simple ratios) cannot all fit into a 12-note octave, so every system compromises.',
    keyPoints: ['Pure ratios do not close the circle.', 'Every system compromises.'],
    diagrams: [{ type: 'timeline', events: [{ when: 'Ancient Greece', what: 'Pythagorean tuning (pure 5ths)' }, { when: '16th c.', what: 'Meantone (pure 3rds)' }, { when: '17th–18th c.', what: 'Well temperaments (Werckmeister)' }, { when: '19th c. on', what: '12-tone equal temperament standard' }], caption: 'A short history of tuning.' }],
    related: ['Z.1.2', 'Z.1.3', 'Z.1.6'],
    links: [TUNER],
  },
  'Z.1.2': { summary: 'Pythagorean tuning stacks pure 3:2 fifths. 5ths and 4ths are perfect, but major 3rds are wide (408 cents) and 12 fifths overshoot 7 octaves by the Pythagorean comma.', keyPoints: ['Pure 5ths.', 'Wide 3rds.'], related: ['Z.1.8'] },
  'Z.1.3': { summary: 'Just intonation uses simple whole-number ratios for every interval (5:4 major 3rd, 3:2 5th). Chords sound beatless in one key, but other keys go out of tune.', keyPoints: ['Pure ratios.', 'One key only.'], diagrams: [{ type: 'harmonics', count: 6, fundamental: 'C3', caption: 'Just intervals come from the harmonic series.' }], related: ['E.2.6', 'Z.1.16'] },
  'Z.1.4': { summary: 'Meantone temperament (16th–17th c.) narrows the 5ths so major 3rds are pure; a few keys sound beautiful, remote keys are unusable (wolf 5th).', keyPoints: ['Pure 3rds, narrow 5ths.'], related: ['Z.1.9'] },
  'Z.1.5': { summary: 'Well temperaments (Werckmeister, Kirnberger, 17th–18th c.) let every key be usable but with different colours: the context of Bach’s "Well-Tempered Clavier" (1722).', keyPoints: ['All keys usable.', 'Keys differ in colour.'], related: ['Z.1.6', 'H.1.16'] },
  'Z.1.6': { summary: '12-tone equal temperament divides the octave into 12 equal semitones (each a frequency ratio of the 12th root of 2, 100 cents). All keys are identical; only the octave is pure.', keyPoints: ['12 equal semitones.', '100 cents each.'], diagrams: [{ type: 'table', head: ['Interval', 'Just (cents)', '12-TET (cents)'], rows: [['Major 3rd', '386', '400'], ['Perfect 4th', '498', '500'], ['Perfect 5th', '702', '700']], caption: 'Equal vs just.' }], related: ['Z.1.7', 'E.2.6'], links: [TUNER] },
  'Z.1.7': { summary: 'Cents measure pitch logarithmically: 1200 per octave, 100 per equal semitone. Cents = 1200 × log₂(f₂ / f₁).', keyPoints: ['1200 per octave.', 'Formula with log₂.'], related: ['E.2.6'], links: [TUNER] },
  'Z.1.8': { summary: 'The Pythagorean comma (≈ 23.5 cents) is the gap between 12 pure 5ths and 7 octaves; the syntonic comma (≈ 21.5 cents) is between a Pythagorean and a just major 3rd.', keyPoints: ['≈ 23.5 c and ≈ 21.5 c.'], related: ['Z.1.2'] },
  'Z.1.9': { summary: 'A wolf interval is a badly out-of-tune interval left over in unequal tunings (e.g. G♯–E♭ in meantone), howling like a wolf.', keyPoints: ['Leftover bad interval.'], related: ['Z.1.4'] },
  'Z.1.10': { summary: 'Microtones are intervals smaller than a semitone; quarter tones (50 cents) are used in Arabic maqam and contemporary music.', keyPoints: ['< 100 cents.', 'Quarter tone = 50 c.'], related: ['Z.1.11', 'Y.4.5'] },
  'Z.1.11': { summary: 'Other equal temperaments: 19-TET and 31-TET approximate meantone, 24-TET adds quarter tones, 53-TET approximates just intonation very closely.', keyPoints: ['19, 24, 31, 53 divisions.'], related: ['Z.1.12'] },
  'Z.1.12': { summary: 'Xenharmonic music explores tunings outside 12-TET, often on custom fretted guitars and synths.', keyPoints: ['Beyond 12-TET.'], related: ['Z.1.11'] },
  'Z.1.13': { summary: 'Indian theory divides the octave into 22 shrutis (microtonal positions), from which the svaras of each raga are chosen.', keyPoints: ['22 shrutis.'], related: ['B.1.11', 'AA.1.1'] },
  'Z.1.14': {
    summary: 'Guitar intonation is set at the saddle: the 12th-fret note should match the 12th-fret harmonic. Adjust the saddle back if the fretted note is sharp, forward if flat.',
    keyPoints: ['12th fret = 12th harmonic.', 'Sharp → saddle back.'],
    morePractice: ['With a tuner, compare the 12th-fret harmonic and fretted note on each string.'],
    related: ['Z.1.15'],
    links: [TUNER],
  },
  'Z.1.15': { summary: 'True Temperament frets are wiggly to correct each note’s intonation; fanned frets give each string its own scale length for better low-string tension.', keyPoints: ['Wavy frets.', 'Multi-scale.'], related: ['Z.1.14'] },
  'Z.1.16': { summary: 'Sweetened tunings (e.g. tuning the B string a few cents flat) make common open chords sound smoother at the cost of others.', keyPoints: ['Small cent offsets.'], related: ['Z.1.3'], links: [TUNER] },
  'Z.1.17': { summary: 'Historical pitch standards varied: Baroque about A = 415 Hz, Classical about 430 Hz, today 440 Hz (some orchestras 442–443).', keyPoints: ['A415, A430, A440.'], related: ['B.1.9'], links: [TUNER] },
} satisfies DeepeningMap
