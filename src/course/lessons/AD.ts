import type { DeepeningMap } from '../explanations'

// Section AD · Analysis: deep lessons (merged on top of explanations/AD.ts).

const DERIVE = { label: 'Analyse a chord list', to: '/derive' }

export default {
  'AD.1.1': { summary: 'Roman numeral analysis labels each chord by scale degree and quality (I, ii, V7, ♭VII), revealing the harmonic logic of a piece.', keyPoints: ['Degree + quality.'], related: ['I.2.3', 'K.1.3'], links: [DERIVE] },
  'AD.1.2': { summary: 'Functional analysis groups chords as tonic, predominant and dominant, showing how phrases move.', keyPoints: ['T, PD, D.'], related: ['L.1.1'] },
  'AD.1.3': { summary: 'Figured-bass analysis labels inversions with figures (6, 6/4, 6/5) under the bass.', keyPoints: ['Inversion figures.'], related: ['B.2.19'] },
  'AD.1.4': { summary: 'Schenkerian analysis reduces a piece in layers to a fundamental structure (Ursatz): a descending upper line (Urlinie) over I–V–I in the bass.', keyPoints: ['Reduction.', 'Ursatz, Urlinie.'], related: ['AC.3.2'] },
  'AD.1.5': { summary: 'Formal analysis maps sections, phrases and key areas (letters, bar numbers, cadences).', keyPoints: ['Sections and keys.'], related: ['T.1.1'] },
  'AD.1.6': { summary: 'Motivic analysis traces how short motives are developed through a piece.', keyPoints: ['Follow the motive.'], related: ['S.1.6'] },
  'AD.1.7': { summary: 'Set-theory analysis identifies pitch-class sets and their relations in post-tonal music.', keyPoints: ['Sets, Forte numbers.'], related: ['Y.2.1'] },
  'AD.1.8': { summary: 'Neo-Riemannian analysis explains chromatic triadic moves with P, L, R transformations on the Tonnetz.', keyPoints: ['P, L, R.'], related: ['N.1.14'] },
  'AD.1.9': { summary: 'Spectral analysis uses spectrograms to see frequencies, overtones and timbre in recordings.', keyPoints: ['Spectrograms.'], related: ['Y.4.4'] },
  'AD.1.10': {
    summary: 'Transcription (writing down music by ear) is a powerful analysis tool: you notice every choice the player made.',
    keyPoints: ['By ear, note by note.'],
    morePractice: ['Transcribe a short guitar solo (8 bars) and analyse each note against the chord.'],
    related: ['V.2.10', 'AD.1.12'],
    links: [{ label: 'Ear training', to: '/ear?mode=path' }],
  },
  'AD.1.11': { summary: 'Pop analysis: find the key, the loop or progression, borrowed chords, section changes and how the melody fits the chords.', keyPoints: ['Key, loop, sections.'], related: ['AD.1.15'], links: [DERIVE] },
  'AD.1.12': { summary: 'To analyse a guitar solo: note the scale, chord tones on strong beats, licks, bends and their target notes, and how phrases follow the changes.', keyPoints: ['Scale, targets, phrasing.'], related: ['AD.1.10', 'S.1.11'], links: [{ label: 'Example solos', to: '/solos?tab=library' }] },
  'AD.1.13': { summary: 'Performance analysis compares recordings of the same piece (tempo, rubato, dynamics, tone).', keyPoints: ['Compare interpretations.'], related: ['D.4.5'] },
  'AD.1.14': { summary: 'Music information retrieval (MIR) uses software to extract tempo, key, chords and structure from audio.', keyPoints: ['Automated analysis.'], related: ['AC.3.11'] },
  'AD.1.15': {
    summary: 'A full song breakdown covers form (sections), harmony (progressions, key), melody (range, contour, hook), rhythm (groove, tempo) and arrangement (instruments and roles).',
    keyPoints: ['Form, harmony, melody, rhythm, arrangement.'],
    diagrams: [{ type: 'table', head: ['Layer', 'Questions'], rows: [['Form', 'What sections, how long, in what order?'], ['Harmony', 'Key, progressions, borrowed chords?'], ['Melody', 'Range, contour, hook?'], ['Rhythm', 'Tempo, feel, groove?'], ['Arrangement', 'Who plays what, how does it build?']], caption: 'Song breakdown checklist.' }],
    related: ['AD.1.11', 'T.3.1'],
  },
  'AD.1.16': { summary: 'Comparing covers shows what makes a song survive changes of key, tempo, genre and arrangement.', keyPoints: ['What stays, what changes.'], related: ['AD.1.13'] },
} satisfies DeepeningMap
