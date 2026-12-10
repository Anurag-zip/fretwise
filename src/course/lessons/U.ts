import type { DeepeningMap } from '../explanations'

// Section U · Texture, arranging & orchestration: deep lessons (merged on top of explanations/U.ts).

const LOOP = { label: 'Layer parts in the looper', to: '/looper' }

export default {
  'U.1.1': {
    summary: 'Texture describes how many layers of sound there are and how they relate: one line (monophony), melody with chords (homophony), several independent lines (polyphony).',
    keyPoints: ['Number and relation of layers.'],
    diagrams: [{ type: 'table', head: ['Texture', 'What you hear', 'Example'], rows: [['Monophony', 'One line', 'Solo chant, unaccompanied singing'], ['Homophony', 'Melody + chords', 'Singer with strummed guitar'], ['Polyphony', 'Independent lines', 'Bach fugue, rounds'], ['Heterophony', 'Variants of one melody at once', 'Folk ensembles']], caption: 'The main textures.' }],
    related: ['U.1.2', 'U.1.3', 'U.1.4'],
  },
  'U.1.2': { summary: 'Monophony is a single melodic line with no harmony, even if several people sing it in unison.', keyPoints: ['One line.'], related: ['U.1.1'] },
  'U.1.3': { summary: 'Homophony is a melody supported by chords, the most common texture in popular music.', keyPoints: ['Melody + chords.'], related: ['U.1.6', 'U.1.7'] },
  'U.1.4': { summary: 'Polyphony has two or more independent melodic lines at once (counterpoint).', keyPoints: ['Independent lines.'], related: ['O.1.1'] },
  'U.1.5': { summary: 'Heterophony is several simultaneous variations of the same melody, typical of Middle-Eastern, Indian and folk music.', keyPoints: ['Same tune, varied at once.'], related: ['U.1.1'] },
  'U.1.6': { summary: 'Melody and accompaniment is homophony where the accompaniment uses patterns (arpeggios, strums, comping) under a clear melody.', keyPoints: ['Clear melody, patterned support.'], related: ['U.1.8'] },
  'U.1.7': { summary: 'Homorhythmic (chordal) texture has all voices moving in the same rhythm, like a hymn.', keyPoints: ['Same rhythm in all parts.'], related: ['U.1.3'] },
  'U.1.8': {
    summary: 'Accompaniment patterns: the Alberti bass (low–high–middle–high), broken chords, arpeggios and travis picking on guitar.',
    keyPoints: ['Broken-chord patterns.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|--1---1---1---1-|\nG|----0-------0---|\nD|------2-------2-|\nA|3-------3-------|\nE|----------------|', caption: 'A broken-chord accompaniment on C (original pattern).', perBeat: 4, beatsPerBar: 4 }],
    related: ['U.1.6'],
    links: [{ label: 'Fingerpicking practice', to: '/practice' }],
  },
  'U.1.9': { summary: 'Doubling plays the same line on two instruments, in unison (thicker) or octaves (wider).', keyPoints: ['Unison or octave.'], related: ['U.2.9'] },
  'U.1.10': { summary: 'A countermelody is a secondary melody played against the main one, adding interest without competing.', keyPoints: ['Secondary line.'], related: ['O.2.12'] },
  'U.1.11': { summary: 'A drone is a sustained note or chord under the music (bagpipes, tanpura, open-string drones on guitar).', keyPoints: ['Sustained background note.'], related: ['L.1.13'] },
  'U.1.12': { summary: 'Layering adds parts one by one to build intensity (a classic intro build-up); removing them creates breakdowns.', keyPoints: ['Add layers to build.'], related: ['T.3.5'], links: [LOOP] },
  'U.2.1': {
    summary: 'Instrument families: strings, woodwinds, brass, percussion, keyboards. Each has a range and a sweet spot.',
    keyPoints: ['Know ranges.', 'Write in the sweet spot.'],
    diagrams: [{ type: 'table', head: ['Instrument', 'Approx. sounding range'], rows: [['Guitar', 'E2–B5'], ['Bass guitar', 'E1–G4'], ['Violin', 'G3–A7'], ['Cello', 'C2–A5'], ['Flute', 'C4–C7'], ['Trumpet (B♭)', 'E3–C6'], ['Piano', 'A0–C8']], caption: 'Ranges.' }],
    related: ['U.2.2', 'U.2.3'],
  },
  'U.2.2': { summary: 'Orchestration principles: give the melody a clear colour, balance loud and soft instruments, spread chords with wider intervals low and closer intervals high, and save the full ensemble for climaxes.', keyPoints: ['Clarity, balance, spacing.'], related: ['U.2.4', 'U.2.6'] },
  'U.2.3': { summary: 'Transposing instruments read different written notes from what sounds (B♭ trumpet, E♭ alto sax, F horn); the arranger must write their parts transposed.', keyPoints: ['Write transposed parts.'], related: ['B.3.7', 'B.5.2'] },
  'U.2.4': { summary: 'Voicing across an ensemble means assigning chord notes to instruments so the chord sounds balanced, with the 3rd and 7th clearly present.', keyPoints: ['Spread chord tones.', '3rd and 7th audible.'], related: ['U.2.2'] },
  'U.2.5': {
    summary: 'In a band, each instrument needs its own role: drums (time), bass (roots, groove), guitar (rhythm or riffs), keys (pads or comping), vocals (melody). Avoid everyone playing the same notes in the same register.',
    keyPoints: ['Roles, not clutter.', 'Different registers.'],
    related: ['U.2.6', 'U.2.9'],
    links: [LOOP],
  },
  'U.2.6': { summary: 'Each instrument occupies frequency space: bass and kick low, guitars and keys in the middle, cymbals and vocals’ air high. Arrange (and EQ) so they do not mask each other.', keyPoints: ['Share the spectrum.'], related: ['U.2.5', 'U.2.2'] },
  'U.2.7': { summary: 'Big-band arranging uses sections (saxes, trumpets, trombones) in soli passages (harmonised melody) and a climactic shout chorus.', keyPoints: ['Sections, soli, shout chorus.'], related: ['U.2.11'] },
  'U.2.8': { summary: 'String-section writing: violins I and II, violas, cellos and basses; sustained pads, pizzicato and harmonised lines are staples.', keyPoints: ['Five-part section.'], related: ['U.2.2'] },
  'U.2.9': {
    summary: 'Guitarists layer parts by doubling (two takes panned left and right), using different voicings (open chords + a capo part) or complementary parts (rhythm + arpeggio).',
    keyPoints: ['Double-tracking.', 'Different voicings.', 'Complementary parts.'],
    related: ['U.1.9', 'U.2.5'],
    links: [{ label: 'Record layers in the looper', to: '/looper' }],
  },
  'U.2.10': { summary: 'Woodwinds (flute, oboe, clarinet, bassoon, sax) blend in lines; brass (trumpet, horn, trombone, tuba) is powerful and needs rests to breathe.', keyPoints: ['Breathing matters.'], related: ['U.2.11'] },
  'U.2.11': { summary: 'Pop and funk horn sections (trumpet, sax, trombone) play short stabs, unison riffs and harmonised lines.', keyPoints: ['Stabs and riffs.'], related: ['U.2.10', 'U.2.7'] },
  'U.2.12': { summary: 'Orchestral mock-ups in a DAW use sample libraries, with velocity, expression and articulation changes to sound realistic.', keyPoints: ['Samples + expression.'], related: ['U.2.2'] },
} satisfies DeepeningMap
