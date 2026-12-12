import type { DeepeningMap } from '../explanations'

// Section AD · Analysis: deep lessons (merged on top of explanations/AD.ts).

const DERIVE = { label: 'Analyse a chord list', to: '/derive' }

export default {
  'AD.1.1': {
    more: [
      'Roman numerals show the relationship of each chord to the key, so the same analysis works in any key: I–IV–V–I describes C–F–G–C and G–C–D–G alike. Additional symbols mark sevenths (V7), inversions (I6, V6/5), secondary dominants (V/V) and borrowed chords (♭VI).',
      'On guitar, write numerals above the chords of a song you are learning. You will start seeing the same patterns everywhere, and transposing becomes trivial. The progression builder shows numerals for any key.',
    ], summary: 'Roman numeral analysis labels each chord by scale degree and quality (I, ii, V7, ♭VII), revealing the harmonic logic of a piece.', keyPoints: ['Degree + quality.'], related: ['I.2.3', 'K.1.3'], links: [DERIVE] },
  'AD.1.2': {
    more: [
      'Functional analysis asks what each chord does, not just what it is. A ii chord and a IV chord both prepare the dominant, so they share a function; vi can replace I in a deceptive cadence because both are tonic-function chords.',
      'On guitar, label the functions in a progression (T, PD, D) and then try swapping chords with the same function. Hearing the result confirms that function, not the exact chord, drives the progression.',
    ], summary: 'Functional analysis groups chords as tonic, predominant and dominant, showing how phrases move.', keyPoints: ['T, PD, D.'], related: ['L.1.1'] },
  'AD.1.3': {
    more: [
      'Figured-bass analysis is especially useful for Baroque and Classical music, where the bass line and its intervals define the harmony. It shows not only inversions but also suspensions (4–3, 7–6) and passing motion.',
      'On guitar, try reading a simple figured bass and realising it with chord shapes above the bass note. You will learn inversions and voice leading in a hands-on way.',
    ], summary: 'Figured-bass analysis labels inversions with figures (6, 6/4, 6/5) under the bass.', keyPoints: ['Inversion figures.'], related: ['B.2.19'] },
  'AD.1.4': {
    more: [
      'Schenkerian analysis builds reductions in layers: the foreground (the actual notes), the middleground (main structural events) and the background (the Ursatz). Each layer removes decorations to reveal what the music is “about”.',
      'For performers, Schenkerian thinking helps decide which notes to emphasise and how to shape long phrases. Even a simple reduction of a melody to its main notes can improve your phrasing.',
    ], summary: 'Schenkerian analysis reduces a piece in layers to a fundamental structure (Ursatz): a descending upper line (Urlinie) over I–V–I in the bass.', keyPoints: ['Reduction.', 'Ursatz, Urlinie.'], related: ['AC.3.2'] },
  'AD.1.5': {
    more: [
      'Formal analysis also notes phrase lengths, cadences, key areas and how sections begin and end. It answers questions like: where is the climax, how is contrast created, and how does the music return home?',
      'On guitar, create a song map with sections, bar counts and keys for each piece you learn. This speeds up memorisation and helps you play with others.',
    ], summary: 'Formal analysis maps sections, phrases and key areas (letters, bar numbers, cadences).', keyPoints: ['Sections and keys.'], related: ['T.1.1'] },
  'AD.1.6': {
    more: [
      'Motivic analysis shows how composers create unity: Beethoven’s Fifth Symphony builds an entire movement from a four-note rhythm. Pop songs also repeat and vary hooks to create cohesion.',
      'On guitar, find the main motif of a solo or riff you like and trace how it reappears. Then use the same technique in your own improvisations.',
    ], summary: 'Motivic analysis traces how short motives are developed through a piece.', keyPoints: ['Follow the motive.'], related: ['S.1.6'] },
  'AD.1.7': {
    more: [
      'Set-theory analysis is used for music without a tonal centre, where traditional harmony labels do not apply. Analysts identify recurring sets and show how composers transform them.',
      'For guitarists exploring modern music, it provides a vocabulary to describe unusual chords and motifs.',
    ], summary: 'Set-theory analysis identifies pitch-class sets and their relations in post-tonal music.', keyPoints: ['Sets, Forte numbers.'], related: ['Y.2.1'] },
  'AD.1.8': {
    more: [
      'Neo-Riemannian analysis is especially useful for film scores and late-Romantic music, where chords often move by thirds or common tones rather than by function.',
      'On guitar, analyse a cinematic progression like C–A♭–Fm–C as transformations, and use similar moves in your own writing.',
    ], summary: 'Neo-Riemannian analysis explains chromatic triadic moves with P, L, R transformations on the Tonnetz.', keyPoints: ['P, L, R.'], related: ['N.1.14'] },
  'AD.1.9': {
    more: [
      'Spectrograms show how overtones, attack and decay create timbre, and they help identify pitches, vibrato and effects. Analysts and producers use them to study performances and mixes.',
      'On guitar, record a note and view its spectrogram in free software to see its harmonics, and compare different pickups or picking positions.',
    ], summary: 'Spectral analysis uses spectrograms to see frequencies, overtones and timbre in recordings.', keyPoints: ['Spectrograms.'], related: ['Y.4.4'] },
  'AD.1.10': {
    more: [
      'Transcribing forces you to notice details of pitch, rhythm and articulation that casual listening misses. It also builds your ear and vocabulary.',
      'On guitar, transcribe a short solo or riff regularly, writing it in tab or notation, and analyse what makes it effective.',
    ],
    summary: 'Transcription (writing down music by ear) is a powerful analysis tool: you notice every choice the player made.',
    keyPoints: ['By ear, note by note.'],
    morePractice: ['Transcribe a short guitar solo (8 bars) and analyse each note against the chord.'],
    related: ['V.2.10', 'AD.1.12'],
    links: [{ label: 'Ear training', to: '/ear?mode=path' }],
  },
  'AD.1.11': {
    more: [
      'Pop analysis also considers production, arrangement and the relationship between lyrics and music, since these shape the song’s impact as much as harmony.',
      'On guitar, analyse a favourite song’s chords, form and hooks, and try writing a song with a similar structure.',
    ], summary: 'Pop analysis: find the key, the loop or progression, borrowed chords, section changes and how the melody fits the chords.', keyPoints: ['Key, loop, sections.'], related: ['AD.1.15'], links: [DERIVE] },
  'AD.1.12': {
    more: [
      'Solo analysis reveals how great players combine scales, chord tones, motifs and technique. It helps you understand why a solo works and borrow its ideas.',
      'On guitar, learn a solo, then analyse its note choices over each chord and the structure of its phrases.',
    ], summary: 'To analyse a guitar solo: note the scale, chord tones on strong beats, licks, bends and their target notes, and how phrases follow the changes.', keyPoints: ['Scale, targets, phrasing.'], related: ['AD.1.10', 'S.1.11'], links: [{ label: 'Example solos', to: '/solos?tab=library' }] },
  'AD.1.13': {
    more: [
      'Performance analysis compares choices of tempo, dynamics and phrasing between recordings, showing how interpretation shapes music.',
      'On guitar, compare two recordings of the same piece and try performing it in both styles.',
    ], summary: 'Performance analysis compares recordings of the same piece (tempo, rubato, dynamics, tone).', keyPoints: ['Compare interpretations.'], related: ['D.4.5'] },
  'AD.1.14': {
    more: [
      'MIR powers recommendation systems, automatic chord detection and music apps. It combines signal processing, machine learning and music theory.',
      'On guitar, try chord-detection software on a song and check its results against your own ear.',
    ], summary: 'Music information retrieval (MIR) uses software to extract tempo, key, chords and structure from audio.', keyPoints: ['Automated analysis.'], related: ['AC.3.11'] },
  'AD.1.15': {
    more: [
      'A full breakdown provides a complete picture of a song, useful for covers, arrangements and learning songwriting.',
      'On guitar, choose a song and write a breakdown covering form, harmony, melody and arrangement.',
    ],
    summary: 'A full song breakdown covers form (sections), harmony (progressions, key), melody (range, contour, hook), rhythm (groove, tempo) and arrangement (instruments and roles).',
    keyPoints: ['Form, harmony, melody, rhythm, arrangement.'],
    diagrams: [{ type: 'table', head: ['Layer', 'Questions'], rows: [['Form', 'What sections, how long, in what order?'], ['Harmony', 'Key, progressions, borrowed chords?'], ['Melody', 'Range, contour, hook?'], ['Rhythm', 'Tempo, feel, groove?'], ['Arrangement', 'Who plays what, how does it build?']], caption: 'Song breakdown checklist.' }],
    related: ['AD.1.11', 'T.3.1'],
  },
  'AD.1.16': {
    more: [
      'Comparing versions shows how arrangement, tempo and style can transform a song while keeping its identity.',
      'On guitar, create your own version of a song by changing its arrangement while keeping the melody and lyrics.',
    ], summary: 'Comparing covers shows what makes a song survive changes of key, tempo, genre and arrangement.', keyPoints: ['What stays, what changes.'], related: ['AD.1.13'] },
} satisfies DeepeningMap
