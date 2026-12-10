import type { DeepeningMap } from '../explanations'
import type { TheoryDiagram } from '../theoryDiagrams'

// Section M · Cadences & common progressions: deep lessons (merged on top of explanations/M.ts).

const PROG = { label: 'Build it in the progression builder', to: '/progressions' }
const JAM = { label: 'Jam over a backing track', to: '/solos?tab=jam' }
const LOOP = { label: 'Loop it with drums', to: '/looper' }

/** A progression shown in three guitar keys. */
const keys = (numerals: string[], rows: [string, string[]][], caption: string): TheoryDiagram => ({
  type: 'table',
  head: ['Key', ...numerals],
  rows: rows.map(([k, cs]) => [k, ...cs]),
  caption,
})

export default {
  // ── M.1 Cadences ────────────────────────────────────────────
  'M.1.1': {
    summary: 'A cadence is the chord ending of a phrase, like punctuation: some feel final (a full stop), others open (a comma or question mark).',
    more: ['The main types: authentic (V–I), half (ends on V), plagal (IV–I), deceptive (V–vi). Listening for cadences helps you hear the structure of a song.'],
    keyPoints: ['Phrase endings.', 'Final vs open.', 'Authentic, half, plagal, deceptive.'],
    diagrams: [{ type: 'table', head: ['Cadence', 'Chords', 'Feel'], rows: [['Authentic', 'V–I', 'Final'], ['Half', '…–V', 'Open, questioning'], ['Plagal', 'IV–I', 'Soft "Amen"'], ['Deceptive', 'V–vi', 'Surprise']], caption: 'The four main cadences.' }],
    related: ['M.1.2', 'M.1.4', 'M.1.6', 'M.1.7'],
    links: [PROG],
  },
  'M.1.2': {
    summary: 'A perfect authentic cadence (PAC) is V–I with both chords in root position and the tonic in the melody at the end: the strongest close.',
    more: ['In G: D (or D7) → G with the melody ending on G.'],
    keyPoints: ['V–I root position.', 'Melody ends on 1.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['D4+F#4+A4', 'D4+G4+B4+G5'], labels: ['V', 'I'], caption: 'V–I in G with G on top.' }],
    related: ['M.1.3', 'M.1.1'],
  },
  'M.1.3': { summary: 'An imperfect authentic cadence (IAC) is V–I but weaker: an inversion is used or the melody ends on the 3rd or 5th instead of the tonic.', keyPoints: ['V–I, weaker.', 'Melody on 3 or 5, or inversions.'], related: ['M.1.2'] },
  'M.1.4': {
    summary: 'A half cadence ends a phrase on V, leaving it open, like a question waiting for an answer.',
    more: ['Very common at the end of a verse or first phrase: the next phrase answers with V–I.'],
    keyPoints: ['Ends on V.', 'Open.'],
    related: ['M.1.5', 'M.1.1'],
  },
  'M.1.5': { summary: 'The Phrygian half cadence in minor moves iv6 → V (Dm/F → E in A minor): the bass falls a half step.', keyPoints: ['iv6–V in minor.', 'Bass half step down.'], related: ['M.1.4'] },
  'M.1.6': {
    summary: 'A plagal ("Amen") cadence is IV–I: a soft, warm ending heard at the end of hymns and many rock songs.',
    more: ['The minor plagal iv–I (Fm–C) is even more emotional.'],
    keyPoints: ['IV–I.', 'iv–I variant.'],
    diagrams: [{ type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'G → C (IV–I in G): the "Amen".' }],
    related: ['M.1.12', 'M.2.27'],
  },
  'M.1.7': {
    summary: 'A deceptive (interrupted) cadence goes V–vi instead of V–I: the expected home chord is replaced by its relative minor.',
    more: ['It extends the phrase and adds emotion before the real ending.'],
    keyPoints: ['V–vi.', 'Surprise and extension.'],
    related: ['M.1.8', 'L.1.2'],
  },
  'M.1.8': { summary: 'An evaded cadence sets up V–I but avoids the resolution (e.g. V–V7/IV or V–I6), pushing the music on.', keyPoints: ['Avoided resolution.'], related: ['M.1.7'] },
  'M.1.9': {
    summary: 'The backdoor cadence resolves ♭VII7 → I (B♭7 → C), often as iv7–♭VII7–I. It sounds warm and soulful.',
    more: ['Common in jazz standards and soul.'],
    keyPoints: ['♭VII7–I.', 'iv7–♭VII7–I.'],
    related: ['M.1.12', 'M.1.13'],
  },
  'M.1.10': { summary: 'The Landini cadence (14th century) decorates the leading tone falling to the 6th before rising to the tonic: 7–6–8.', keyPoints: ['7–6–8 melody.', 'Medieval.'], related: ['M.1.1'] },
  'M.1.11': {
    summary: 'Galant schemata are stock patterns used by 18th-century composers: the Romanesca (descending bass), Prinner (4–3–2–1 in the melody over 6–5–4–3 bass), Monte (rising sequence) and Fonte (falling sequence).',
    more: ['Robert Gjerdingen’s "Music in the Galant Style" (2007) catalogued them.'],
    keyPoints: ['Stock 18th-century patterns.', 'Prinner, Romanesca, Monte, Fonte.'],
    related: ['M.2.19'],
  },
  'M.1.12': { summary: 'The double-plagal cadence ♭VII–IV–I (D–A–E in E) is two plagal moves in a row, a big rock ending.', keyPoints: ['♭VII–IV–I.'], related: ['M.1.6', 'M.2.11'] },
  'M.1.13': {
    summary: 'Rock cadences: ♭VII–I (D–E), ♭VI–♭VII–I (C–D–E), and in minor ♭VI–♭VII–i. They use borrowed or modal chords instead of V.',
    keyPoints: ['♭VII–I.', '♭VI–♭VII–I.'],
    diagrams: [{ type: 'chord', name: 'D', frets: [null, null, 0, 2, 3, 2], caption: 'D (♭VII) → E (I) in E.' }],
    related: ['M.2.11', 'M.2.26'],
    links: [PROG],
  },
  'M.1.14': { summary: 'Secondary dominants can resolve deceptively, e.g. V7/vi (E7) going to IV (F) instead of vi (Am).', keyPoints: ['V/x not to x.'], related: ['M.1.7'] },

  // ── M.2 Progressions ────────────────────────────────────────
  'M.2.1': {
    summary: 'I–IV–V–I is the basic progression of folk, country, rock and roll: it touches all three primary chords and returns home.',
    keyPoints: ['Three primary chords.', 'T–PD–D–T.'],
    diagrams: [keys(['I', 'IV', 'V', 'I'], [['G', ['G', 'C', 'D', 'G']], ['D', ['D', 'G', 'A', 'D']], ['A', ['A', 'D', 'E', 'A']]], 'I–IV–V–I in three keys.')],
    related: ['M.2.6', 'L.1.9'],
    links: [PROG],
  },
  'M.2.2': {
    summary: 'I–V–vi–IV is the most famous pop progression: hundreds of hits use it (e.g. "Let It Be", "With or Without You", "Someone Like You").',
    more: ['Its rotations (vi–IV–I–V, M.2.3) are just as common.'],
    keyPoints: ['I–V–vi–IV.', 'Pop staple.'],
    diagrams: [keys(['I', 'V', 'vi', 'IV'], [['C', ['C', 'G', 'Am', 'F']], ['G', ['G', 'D', 'Em', 'C']], ['D', ['D', 'A', 'Bm', 'G']]], 'The pop progression.')],
    related: ['M.2.3', 'M.2.4'],
    links: [PROG, LOOP],
  },
  'M.2.3': { summary: 'vi–IV–I–V is the same loop starting on the minor chord, giving a more melancholy, emotional feel.', keyPoints: ['Rotation of I–V–vi–IV.', 'Minor start.'], diagrams: [keys(['vi', 'IV', 'I', 'V'], [['C', ['Am', 'F', 'C', 'G']], ['G', ['Em', 'C', 'G', 'D']]], 'vi–IV–I–V.')], related: ['M.2.2'], links: [PROG] },
  'M.2.4': { summary: 'I–vi–IV–V is the 1950s doo-wop progression ("Stand by Me", "Earth Angel").', keyPoints: ['50s / doo-wop.'], diagrams: [keys(['I', 'vi', 'IV', 'V'], [['C', ['C', 'Am', 'F', 'G']], ['A', ['A', 'F♯m', 'D', 'E']]], 'Doo-wop progression.')], related: ['M.2.2', 'M.2.15'], links: [PROG] },
  'M.2.5': {
    summary: 'ii–V–I is the central progression of jazz: Dm7–G7–Cmaj7. Learning it in all keys is the core of jazz guitar.',
    more: ['Guide tones (3rds and 7ths) move by half step: F→F→E and C→B→B.'],
    keyPoints: ['ii7–V7–Imaj7.', 'All 12 keys.', 'Guide tones.'],
    diagrams: [{ type: 'chord', name: 'Dm7', frets: [null, 5, 7, 5, 6, 5], caption: 'Dm7 (A-string root).' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'G7 (E-string root).' }, { type: 'chord', name: 'Cmaj7', frets: [null, 3, 5, 4, 5, null], caption: 'Cmaj7.' }],
    related: ['M.2.24', 'N.1.13'],
    links: [{ label: 'Build ii–V–I with sevenths', to: '/progressions?key=C&sev=1' }],
  },
  'M.2.6': {
    summary: 'The 12-bar blues: I (4 bars), IV (2), I (2), V (1), IV (1), I (1), V (1 turnaround). Usually all dominant 7ths.',
    more: ['Quick-change version: IV in bar 2. The form underlies blues, rock and roll, and jazz blues.'],
    keyPoints: ['12 bars.', 'I7 IV7 V7.', 'Bar 12 turnaround.'],
    diagrams: [{ type: 'table', head: ['Bars', '1', '2', '3', '4'], rows: [['1–4', 'A7', 'A7 (or D7)', 'A7', 'A7'], ['5–8', 'D7', 'D7', 'A7', 'A7'], ['9–12', 'E7', 'D7', 'A7', 'E7']], caption: '12-bar blues in A.' }],
    related: ['M.2.7', 'M.2.15'],
    links: [JAM, LOOP],
  },
  'M.2.7': { summary: '8-bar blues (e.g. I–V–IV–IV–I–V–I–V) and 16-bar blues (12-bar with an extended I or IV section) are shorter or longer variants.', keyPoints: ['8 and 16 bars.'], related: ['M.2.6'], links: [JAM] },
  'M.2.8': { summary: 'The Pachelbel progression: I–V–vi–iii–IV–I–IV–V, from Pachelbel’s Canon in D (c. 1680), reused in many pop songs.', keyPoints: ['I–V–vi–iii–IV–I–IV–V.'], related: ['L.3.3', 'M.2.2'], links: [{ label: 'Build it in D', to: '/progressions?key=D' }] },
  'M.2.9': { summary: 'The circle progression vi–ii–V–I (Am–Dm–G–C) moves by descending 5ths, the backbone of jazz standards.', keyPoints: ['Descending 5ths.'], related: ['L.1.15', 'M.2.15'], links: [PROG] },
  'M.2.10': { summary: 'The Andalusian progression i–♭VII–♭VI–V (Am–G–F–E) is flamenco’s signature and appears in "Hit the Road Jack" and "Walk Don’t Run".', keyPoints: ['Descending bass.'], related: ['L.2.4'], links: [{ label: 'Build it in A minor', to: '/progressions?key=A&mode=minor' }] },
  'M.2.11': { summary: 'The Mixolydian rock progression I–♭VII–IV (D–C–G) powers "Sweet Home Alabama" and countless rock songs.', keyPoints: ['I–♭VII–IV.'], diagrams: [keys(['I', '♭VII', 'IV'], [['D', ['D', 'C', 'G']], ['A', ['A', 'G', 'D']], ['E', ['E', 'D', 'A']]], 'Mixolydian rock.')], related: ['G.1.5', 'M.1.12'], links: [PROG] },
  'M.2.12': { summary: 'Rhythm changes is the 32-bar AABA form based on Gershwin’s "I Got Rhythm" (1930): A = I–vi–ii–V loops, B = a chain of dominants (III7–VI7–II7–V7).', keyPoints: ['AABA 32 bars.', 'Bebop staple.'], related: ['M.2.14', 'M.2.15'] },
  'M.2.13': { summary: 'The Royal Road progression IV–V–iii–vi (F–G–Em–Am) is hugely popular in J-pop and anime music.', keyPoints: ['IV–V–iii–vi.', 'J-pop.'], related: ['M.2.2'], links: [PROG] },
  'M.2.14': { summary: 'The ragtime progression III7–VI7–II7–V7–I (E7–A7–D7–G7–C) chains secondary dominants round the circle.', keyPoints: ['Chain of dominants.'], related: ['L.3.6', 'M.2.12'] },
  'M.2.15': {
    summary: 'A turnaround is a short progression at the end of a section that leads back to the start: I–vi–ii–V or iii–VI7–ii–V.',
    more: ['Blues turnarounds use a descending line over I and V in the last two bars.'],
    keyPoints: ['Leads back to I.', 'I–vi–ii–V.'],
    diagrams: [{ type: 'tab', tab: 'e|5-4-3-2-|0-------|\nB|5-5-5-5-|0-------|\nG|--------|1-------|\nD|--------|2-------|\nA|--------|2-------|\nE|--------|0-------|', caption: 'A simple blues turnaround in A ending on E (original example).', perBeat: 1, beatsPerBar: 4 }],
    related: ['M.2.6', 'M.2.9'],
    links: [JAM],
  },
  'M.2.16': { summary: 'A line cliché moves one inner voice chromatically while the chord stays: Am – Am(maj7) – Am7 – Am6.', keyPoints: ['Moving inner voice.'], diagrams: [{ type: 'fretboard', notes: ['4:7:A', '4:6:G#', '4:5:G', '4:4:F#'], frets: [3, 8], caption: 'The moving voice on the D string under an Am chord: A – G♯ – G – F♯.' }], related: ['M.2.17', 'J.1.6'] },
  'M.2.17': { summary: 'A descending bass line under chords (C – G/B – Am – G – F) or the minor "lament bass" (A–G–F–E) gives music a sense of motion and sadness.', keyPoints: ['Stepwise bass down.', 'Lament bass.'], related: ['M.2.10', 'M.2.16'] },
  'M.2.18': { summary: 'La Folia is a Renaissance/Baroque chord pattern (i–V–i–♭VII–♭III–♭VII–i–V in D minor) used for variations by Corelli, Vivaldi and many others.', keyPoints: ['Variation ground.'], related: ['M.2.19'] },
  'M.2.19': { summary: 'The Romanesca is a descending-bass pattern (I–V–vi–iii…) related to the Pachelbel sequence, popular in the 16th–18th centuries.', keyPoints: ['Descending bass.'], related: ['M.2.8', 'M.1.11'] },
  'M.2.20': { summary: 'Coltrane changes divide the octave into three major 3rds: Bmaj7 – D7 – Gmaj7 – B♭7 – E♭maj7 – F♯7 – Bmaj7 ("Giant Steps", 1959).', keyPoints: ['Three tonal centres a major 3rd apart.'], related: ['M.2.5'] },
  'M.2.21': { summary: 'The Montgomery-Ward bridge goes I7 – IV – II7 – V7 (or similar), a common jazz bridge pattern.', keyPoints: ['Jazz bridge.'], related: ['M.2.12'] },
  'M.2.22': {
    summary: 'To write your own progressions: start from the key’s diatonic chords, decide where tension (V, IV) and rest (I) fall, then add a borrowed chord or secondary dominant for colour.',
    more: ['Loop your progression with drums and try melodies over it.'],
    keyPoints: ['Diatonic first.', 'Plan tension and rest.', 'One colour chord.'],
    morePractice: ['Write three 4-chord progressions in G: one happy, one sad, one tense.'],
    related: ['M.2.23'],
    links: [PROG, LOOP],
  },
  'M.2.23': { summary: 'To analyse a progression: find the key, label each chord with a numeral, mark functions and cadences, and note any chord from outside the key.', keyPoints: ['Key → numerals → functions → outsiders.'], related: ['M.2.22', 'K.1.3'], links: [{ label: 'Analyse chords with the derive tool', to: '/derive' }] },
  'M.2.24': { summary: 'The minor ii–V–i: iiø7–V7♭9–i (Bm7♭5–E7♭9–Am). The ♭9 comes from harmonic minor.', keyPoints: ['ø7 – 7♭9 – m.'], related: ['M.2.5', 'J.1.4'], links: [{ label: 'Find scales for it', to: '/derive' }] },
  'M.2.25': { summary: 'The "epic" minor progression i–♭VI–♭III–♭VII (Am–F–C–G) is a staple of film, game and pop music.', keyPoints: ['i–♭VI–♭III–♭VII.'], related: ['M.2.26'], links: [{ label: 'Build it in A minor', to: '/progressions?key=A&mode=minor' }] },
  'M.2.26': { summary: 'Aeolian rock: i–♭VII–♭VI–♭VII (Am–G–F–G) loops, as in "All Along the Watchtower"-style riffs.', keyPoints: ['Aeolian loop.'], related: ['L.2.5', 'M.2.25'], links: [JAM] },
  'M.2.27': { summary: 'Plagal loops alternate I and IV (E–A–E–A), giving a gospel or anthem feel without any V.', keyPoints: ['I–IV.'], related: ['M.1.6', 'L.1.21'], links: [LOOP] },
  'M.2.28': { summary: 'The "Just the Two of Us" progression IVmaj7–III7–vi7–(v7–I7) (D♭maj7–C7–Fm7–E♭m7–A♭7) is a neo-soul and lo-fi favourite.', keyPoints: ['IVmaj7–III7–vi7.', 'Neo-soul.'], related: ['M.2.14'] },
  'M.2.29': { summary: 'Common Bollywood/filmi progressions often use minor keys with i–♭VII–♭VI and i–iv–♭VII–♭III, with melodies drawn from raga-like scales.', keyPoints: ['Minor loops.', 'Raga-flavoured melodies.'], related: ['M.2.25'] },
} satisfies DeepeningMap
