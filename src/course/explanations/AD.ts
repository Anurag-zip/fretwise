import type { ExplanationMap } from '../explanations'

// Section AD · Analytical Methods
export default {
  'AD.1.1': {
    body: [
      '**Roman numeral analysis** labels each chord by its scale degree in the key: upper case for major (I, IV, V), lower case for minor (ii, iii, vi), ° for diminished (vii°), plus 7ths and inversions (V7, I6). It shows how a progression works independently of key, so "I–V–vi–IV" describes hundreds of songs at once.',
    ],
    guitar:
      'Write the Roman numerals above the chords of any song you play, then transpose it to another key using the numerals alone.',
    practice: [
      'Analyse 3 songs you know in Roman numerals.',
      'Play I–vi–IV–V in G, C and D, thinking in numerals rather than chord names.',
    ],
  },
  'AD.1.2': {
    body: [
      '**Functional analysis** groups chords by role: **tonic** (rest: I, vi, iii), **subdominant / predominant** (movement away: IV, ii) and **dominant** (tension toward home: V, vii°). Most progressions cycle T → S → D → T, which is why ii–V–I and IV–V–I feel so natural.',
    ],
    practice: ['Label each chord in a song as T, S or D, and listen for where the tension rises and falls.'],
  },
  'AD.1.3': {
    body: [
      '**Figured bass** analysis uses the Baroque numbers under a bass note to show intervals above it: 6 = first inversion, 6/4 = second inversion, 7 = seventh chord, 6/5, 4/3, 4/2 = inversions of 7ths. Modern Roman numeral analysis borrows these figures for inversions.',
    ],
  },
  'AD.1.4': {
    body: [
      '**Schenkerian analysis** reduces a piece in layers to reveal its underlying structure: the **Urlinie** (a stepwise descent like 3–2–1 or 5–4–3–2–1) over the bass arpeggiation I–V–I, together forming the **Ursatz**. Surface notes are seen as elaborations (prolongations) of deeper ones.',
    ],
  },
  'AD.1.5': {
    body: [
      '**Formal analysis** maps a piece\'s sections and their relationships: labelling sections with letters (A, B, A′), identifying phrases, cadences and proportions, and naming the overall form (binary, ternary, sonata, verse-chorus).',
    ],
    guitar:
      'For any song you learn, write a form chart: intro, verse, chorus, bridge with bar counts.',
  },
  'AD.1.6': {
    body: [
      '**Motivic analysis** traces how short melodic or rhythmic ideas (motifs) are repeated, varied and developed through a piece, like the four-note motif of Beethoven\'s Fifth or a riff that returns in a song in altered forms.',
    ],
  },
  'AD.1.7': {
    body: [
      '**Set-theory analysis** identifies pitch-class sets in post-tonal music, finds their prime forms and Forte numbers, and shows how sets relate (transposition, inversion, shared subsets) to explain the music\'s coherence.',
    ],
  },
  'AD.1.8': {
    body: [
      '**Neo-Riemannian analysis** explains chromatic chord progressions using transformations (P, L, R) on the Tonnetz. It is especially useful for film music and late-Romantic harmony, where chords connect by smooth voice leading rather than function.',
    ],
  },
  'AD.1.9': {
    body: [
      '**Spectral analysis** uses software to show a recording\'s frequency content over time (a spectrogram). It reveals pitches, overtones, timbre, and mix details, and can help with transcription.',
    ],
    guitar:
      'Load a recording of your guitar into free software like Sonic Visualiser or a DAW spectrum analyser and look at the harmonics.',
  },
  'AD.1.10': {
    body: [
      '**Transcription** (writing down what you hear) is one of the best forms of analysis: you are forced to notice every note, rhythm, voicing and articulation. Many great players learned by transcribing their heroes\' solos.',
    ],
    practice: [
      'Transcribe a 4-bar melody or riff by ear, writing it as tab.',
      'Check it against the recording at half speed.',
    ],
  },
  'AD.1.11': {
    body: [
      'Analysing **pop songs**: find the key, label the chords in Roman numerals, map the form (verse, pre-chorus, chorus, bridge), and note borrowed chords, modulations and hooks. You will find that a few progressions (I–V–vi–IV, vi–IV–I–V, I–IV–V) cover a huge share of hits.',
    ],
    practice: ['Pick 5 pop songs and write their chords as Roman numerals. Which progression appears most?'],
  },
  'AD.1.12': {
    body: [
      'Analysing **guitar solos**: identify the scales and positions used, the chord tones targeted on chord changes, the licks and motifs, the phrasing (call and response, space), and techniques (bends, vibrato, slides). Learn the "why" behind the notes, not just the tab.',
    ],
    practice: [
      'Learn a short solo and mark which notes are chord tones on each chord.',
      'Find which scale or box each phrase uses in Fretwise\'s Scales page.',
    ],
  },
  'AD.1.13': {
    body: [
      '**Performance analysis** compares recordings of the same piece to understand interpretation: tempo, rubato, dynamics, articulation and tone. It shows how much a performer adds beyond the written notes.',
    ],
  },
  'AD.1.14': {
    body: [
      '**Music information retrieval** (MIR) uses computers to extract information from audio: tempo, key, chords, melody, genre. It powers chord-recognition apps, music recommendation and song identification like Shazam.',
    ],
  },
  'AD.1.15': {
    body: [
      'A **full song breakdown** covers form (sections and bar counts), harmony (key, chords, Roman numerals), melody (range, motifs, hooks), rhythm (tempo, groove) and arrangement (instruments, layers, how energy builds). It is the best way to understand how a song really works.',
    ],
    practice: ['Pick a favourite song and write a one-page breakdown: form chart, chords in numerals, melody notes on the hook, and what each instrument does.'],
  },
  'AD.1.16': {
    body: [
      'Comparing **covers** and versions of a song shows which elements are essential (melody, lyrics, core harmony) and which are interpretive (key, tempo, genre, arrangement, reharmonisation). It is great inspiration for your own arrangements.',
    ],
  },
} satisfies ExplanationMap
