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
    more: ['In G: D (or D7) → G with the melody ending on G.', 'Three conditions make a cadence “perfect”: V and I both in root position, the bass moving from 5 to 1, and the melody arriving on the tonic. Remove any one and the cadence becomes imperfect. Adding the 7th to V (V7) strengthens the pull, because its tritone resolves inward to the tonic’s root and 3rd.', 'On guitar, end a phrase on G with D7 (x-x-0-2-1-2) to G (3-2-0-0-0-3) and make sure the highest note of the G chord is G. Compare it with ending on a G chord whose top note is B: the second sounds less final. Listen for PACs at the ends of songs you know.'],
    keyPoints: ['V–I root position.', 'Melody ends on 1.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['D4+F#4+A4', 'D4+G4+B4+G5'], labels: ['V', 'I'], caption: 'V–I in G with G on top.' }],
    related: ['M.1.3', 'M.1.1'],
  },
  'M.1.3': {
    more: [
      'IACs are used at the ends of phrases inside a section, where the music should sound closed but not completely finished. The final PAC is saved for the end of the section or piece, which makes it feel more conclusive by contrast.',
      'Classical composers often pair an IAC with a later PAC: the first phrase ends with the melody on the 3rd, and the repeat ends with the melody on the tonic. Listening for this pattern helps you understand the structure of a piece.',
      'On guitar, play D7–G with the melody ending on B (the 3rd) and then on G. Or play D/F♯–G, where the inverted V weakens the bass motion. Use these softer endings in the middle of songs and save the strong one for the end.',
    ], summary: 'An imperfect authentic cadence (IAC) is V–I but weaker: an inversion is used or the melody ends on the 3rd or 5th instead of the tonic.', keyPoints: ['V–I, weaker.', 'Melody on 3 or 5, or inversions.'], related: ['M.1.2'] },
  'M.1.4': {
    summary: 'A half cadence ends a phrase on V, leaving it open, like a question waiting for an answer.',
    more: ['Very common at the end of a verse or first phrase: the next phrase answers with V–I.', 'Half cadences create expectation: the listener knows V wants to go to I, so the phrase sounds like a question. In classical periods, an antecedent phrase ends on a half cadence and the consequent phrase answers with an authentic cadence.', 'On guitar, play C–F–G and stop on G, then play C–F–G–C. Hear how the first sounds open and the second closed. In songwriting, end a verse on V to lead strongly into the chorus.'],
    keyPoints: ['Ends on V.', 'Open.'],
    related: ['M.1.5', 'M.1.1'],
  },
  'M.1.5': {
    more: [
      'The Phrygian half cadence often ends the slow movement of a Baroque sonata or concerto, setting up the fast final movement in the same key. The half-step descent in the bass gives it a distinctive, sighing character.',
      'In A minor, the chords are Dm/F to E. The F–E bass motion is the same as the ♭2–1 movement of the Phrygian mode, which is why the cadence carries that name.',
      'On guitar, play x-x-3-2-3-1 (Dm/F) moving to 0-2-2-1-0-0 (E). The movement of the bass and the inner voices gives a dramatic, old-world sound. It is also the heart of the flamenco cadence.',
    ], summary: 'The Phrygian half cadence in minor moves iv6 → V (Dm/F → E in A minor): the bass falls a half step.', keyPoints: ['iv6–V in minor.', 'Bass half step down.'], related: ['M.1.4'] },
  'M.1.6': {
    summary: 'A plagal ("Amen") cadence is IV–I: a soft, warm ending heard at the end of hymns and many rock songs.',
    more: ['The minor plagal iv–I (Fm–C) is even more emotional.'],
    keyPoints: ['IV–I.', 'iv–I variant.'],
    diagrams: [{ type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'G → C (IV–I in G): the "Amen".' }],
    related: ['M.1.12', 'M.2.27'],
  },
  'M.1.7': {
    summary: 'A deceptive (interrupted) cadence goes V–vi instead of V–I: the expected home chord is replaced by its relative minor.',
    more: ['It extends the phrase and adds emotion before the real ending.', 'Because vi shares two notes with I (Am: A C E; C: C E G), the deceptive cadence still feels related to home, but its minor colour adds surprise and emotion. Songwriters often use it before the final chorus or to extend a song’s ending.', 'On guitar, play C–F–G7–Am instead of C–F–G7–C. Then extend the phrase: G7–Am–F–G7–C. The deceptive cadence delays the final resolution and makes the eventual arrival on C more satisfying.'],
    keyPoints: ['V–vi.', 'Surprise and extension.'],
    related: ['M.1.8', 'L.1.2'],
  },
  'M.1.8': {
    more: [
      'The evaded cadence differs from the deceptive one because it avoids closure by changing the bass or inversion rather than substituting vi. The melody often reaches the expected tonic, but the harmony moves on, so the phrase continues.',
      'Mozart and Haydn used evaded cadences to extend phrases before a final, emphatic cadence. They make music feel spontaneous and unpredictable while keeping its direction.',
      'On guitar, try G7 resolving to C/E (a first-inversion tonic) and then continuing to F, followed by another G7–C. The first arrival feels like a near miss, the second like the true ending.',
    ], summary: 'An evaded cadence sets up V–I but avoids the resolution (e.g. V–V7/IV or V–I6), pushing the music on.', keyPoints: ['Avoided resolution.'], related: ['M.1.7'] },
  'M.1.9': {
    summary: 'The backdoor cadence resolves ♭VII7 → I (B♭7 → C), often as iv7–♭VII7–I. It sounds warm and soulful.',
    more: ['Common in jazz standards and soul.', 'The backdoor dominant contains the ♭7 and ♭6 of the key (B♭ and A♭ in C), notes borrowed from the parallel minor. Its resolution to I is soft and warm, like a plagal cadence with added colour, and avoids the strong leading-tone pull of V.', 'On guitar, play Fm7 (1-x-1-1-1-x) – B♭7 (x-1-3-1-3-1) – Cmaj7 (x-3-2-0-0-0). This sound is common in jazz standards, Motown and soul ballads. Try replacing a V7–I at the end of a song with this backdoor approach.'],
    keyPoints: ['♭VII7–I.', 'iv7–♭VII7–I.'],
    related: ['M.1.12', 'M.1.13'],
  },
  'M.1.10': {
    more: [
      'The Landini cadence decorates the resolution from the leading tone to the tonic by inserting the 6th degree: B–A–C in C. In the polyphonic music of the 14th and 15th centuries, it gave cadences a characteristic grace.',
      'It is named after Francesco Landini, a blind Florentine composer and organist, although many composers used it. It is one of the most recognisable features of Ars Nova and early Renaissance music.',
      'On guitar, play a melody line B–A–C over a G to C cadence, or use the pattern in a medieval-style piece. It sounds archaic and elegant.',
    ], summary: 'The Landini cadence (14th century) decorates the leading tone falling to the 6th before rising to the tonic: 7–6–8.', keyPoints: ['7–6–8 melody.', 'Medieval.'], related: ['M.1.1'] },
  'M.1.11': {
    summary: 'Galant schemata are stock patterns used by 18th-century composers: the Romanesca (descending bass), Prinner (4–3–2–1 in the melody over 6–5–4–3 bass), Monte (rising sequence) and Fonte (falling sequence).',
    more: ['Robert Gjerdingen’s "Music in the Galant Style" (2007) catalogued them.', 'Composers learned these schemata as part of their training, often through partimenti (bass-line exercises). Knowing the patterns helped them compose quickly and gave listeners familiar landmarks in the music.', 'The Monte climbs by step through two secondary dominants (C7–F, D7–G), and the Fonte descends (A7–Dm, G7–C). Together with the Romanesca and Prinner, they describe much of the music of Haydn and Mozart.'],
    keyPoints: ['Stock 18th-century patterns.', 'Prinner, Romanesca, Monte, Fonte.'],
    related: ['M.2.19'],
  },
  'M.1.12': {
    more: [
      'The double-plagal cadence comes from rock rather than classical tradition. It moves by fourths: B♭ to F, then F to C. The progression sounds triumphant and open, without the strong leading-tone pull of a dominant.',
      'It is common in rock anthems and singalong outros, where the band repeats the progression over and over. The ♭VII chord is borrowed from Mixolydian, giving a bright yet rough sound.',
      'On guitar, play D–A–E in E major (♭VII–IV–I), or B♭–F–C in C. Use big open chords and let them ring. It works well as a song ending or a loop for a long outro.',
    ], summary: 'The double-plagal cadence ♭VII–IV–I (D–A–E in E) is two plagal moves in a row, a big rock ending.', keyPoints: ['♭VII–IV–I.'], related: ['M.1.6', 'M.2.11'] },
  'M.1.13': {
    more: [
      'These cadences reflect rock’s modal roots, particularly in blues, folk and Celtic music, where the ♭VII is a natural chord. The lack of a leading tone makes them sound strong but not classical.',
      'The ♭VI–♭VII–i cadence is especially effective in minor keys, where its rising bass line (F–G–A) gives a powerful arrival. It is widely used in heavy metal, film music and power ballads.',
      'On guitar, play D–E (♭VII–I in E) with power chords, then F–G–Am with full chords. Compare them with a V–I (B7–E, E–Am). You will hear why rock players prefer the modal versions for a big, open sound.',
    ],
    summary: 'Rock cadences: ♭VII–I (D–E), ♭VI–♭VII–I (C–D–E), and in minor ♭VI–♭VII–i. They use borrowed or modal chords instead of V.',
    keyPoints: ['♭VII–I.', '♭VI–♭VII–I.'],
    diagrams: [{ type: 'chord', name: 'D', frets: [null, null, 0, 2, 3, 2], caption: 'D (♭VII) → E (I) in E.' }],
    related: ['M.2.11', 'M.2.26'],
    links: [PROG],
  },
  'M.1.14': {
    more: [
      'Deceptive resolutions of secondary dominants work the same way as the main deceptive cadence: the expected target is replaced by a chord that shares notes with it or moves by step. A7 might go to B♭ (a half step up from A) instead of Dm.',
      'In jazz and Romantic music, these surprises are often used to modulate or to extend a progression. They keep the listener engaged and create colourful harmonic journeys.',
      'On guitar, play C–A7–B♭–C or C–A7–F–G–C, and compare with C–A7–Dm–G–C. Listen to how the deceptive resolution changes the emotional direction of the phrase.',
    ], summary: 'Secondary dominants can resolve deceptively, e.g. V7/vi (E7) going to IV (F) instead of vi (Am).', keyPoints: ['V/x not to x.'], related: ['M.1.7'] },

  // ── M.2 Progressions ────────────────────────────────────────
  'M.2.1': {
    more: [
      'Because I, IV and V together contain all seven notes of the major scale, any diatonic melody can be harmonised with just these three chords. That is why folk singers can accompany so many songs with three chords.',
      'On guitar, learn I–IV–V in the common keys: G–C–D, C–F–G, D–G–A, A–D–E, E–A–B7. Practise switching between them with a steady strum. With these, you can play thousands of songs.',
    ],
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
  'M.2.3': {
    more: [
      'Starting on vi makes the progression sound minor and introspective, even though it uses the same chords as I–V–vi–IV. The first chord sets the tonal centre in the listener’s mind, so the same loop can feel happy or sad depending on where it starts.',
      'Many hit songs of the 2000s and 2010s use this loop, often throughout the whole song. Its emotional quality comes from the balance between the minor start and the bright I and V chords.',
      'On guitar, play Am–F–C–G with a steady strum, then C–G–Am–F. Notice the change in mood. Try writing a melody over each version and see how the starting chord influences your melody.',
    ], summary: 'vi–IV–I–V is the same loop starting on the minor chord, giving a more melancholy, emotional feel.', keyPoints: ['Rotation of I–V–vi–IV.', 'Minor start.'], diagrams: [keys(['vi', 'IV', 'I', 'V'], [['C', ['Am', 'F', 'C', 'G']], ['G', ['Em', 'C', 'G', 'D']]], 'vi–IV–I–V.')], related: ['M.2.2'], links: [PROG] },
  'M.2.4': {
    more: [
      'The progression was the backbone of 1950s doo-wop, often sung with vocal harmonies over a simple piano or guitar part. Its gentle descent from I to vi to IV and its rise to V make it sound nostalgic and warm.',
      'A variant replaces IV with ii (C–Am–Dm–G), giving a jazzier sound and stronger root motion. Both versions work as loops for entire songs.',
      'On guitar, play C–Am–F–G with a swung eighth-note strum or an arpeggiated 12/8 feel. Then try C–Am–Dm–G7. Both are great for practising smooth chord changes.',
    ], summary: 'I–vi–IV–V is the 1950s doo-wop progression ("Stand by Me", "Earth Angel").', keyPoints: ['50s / doo-wop.'], diagrams: [keys(['I', 'vi', 'IV', 'V'], [['C', ['C', 'Am', 'F', 'G']], ['A', ['A', 'F♯m', 'D', 'E']]], 'Doo-wop progression.')], related: ['M.2.2', 'M.2.15'], links: [PROG] },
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
  'M.2.7': {
    more: [
      'The 8-bar blues is common in early blues and folk blues; its shorter form makes songs feel compact. The 16-bar blues extends the form, often by repeating the first four bars or adding an extra four-bar section before the turnaround.',
      'Learn all three forms by counting bars while listening to blues recordings. Knowing which form a song uses helps you follow changes in jam sessions.',
      'On guitar, practise an 8-bar blues in A: A–E–D–D–A–E–A–E, one chord per bar. Then play a 16-bar version by repeating the first four bars before the 12-bar form.',
    ], summary: '8-bar blues (e.g. I–V–IV–IV–I–V–I–V) and 16-bar blues (12-bar with an extended I or IV section) are shorter or longer variants.', keyPoints: ['8 and 16 bars.'], related: ['M.2.6'], links: [JAM] },
  'M.2.8': {
    more: [
      'The progression’s bass line descends in fourths and rises in steps, creating a sense of gentle, inevitable movement. Above it, the chords alternate major and minor, giving variety without leaving the key.',
      'Its popularity in pop comes from its emotional familiarity and its smooth chord movement. Many songs use only the first four or eight chords, looping them for a verse or chorus.',
      'On guitar, play D–A–Bm–F♯m–G–D–G–A with simple strums, then create a melody using the top notes of each chord. Try it in other keys with a capo.',
    ], summary: 'The Pachelbel progression: I–V–vi–iii–IV–I–IV–V, from Pachelbel’s Canon in D (c. 1680), reused in many pop songs.', keyPoints: ['I–V–vi–iii–IV–I–IV–V.'], related: ['L.3.3', 'M.2.2'], links: [{ label: 'Build it in D', to: '/progressions?key=D' }] },
  'M.2.9': {
    more: [
      'Each chord in the circle progression is the dominant of the next (Am to Dm, Dm to G, G to C), so the progression has a strong forward pull. With 7th chords (Am7–Dm7–G7–Cmaj7), it becomes the classic jazz ii–V–I approach preceded by vi.',
      'It appears in turnarounds, standards and soul songs. Learning it in several keys gives you a powerful tool for ending phrases and songs.',
      'On guitar, practise Am7–Dm7–G7–Cmaj7 with shell voicings: 5-x-5-5-x-x, x-5-3-5-x-x, 3-x-3-4-x-x, x-3-2-4-x-x. The smooth voice leading will help you play jazz standards.',
    ], summary: 'The circle progression vi–ii–V–I (Am–Dm–G–C) moves by descending 5ths, the backbone of jazz standards.', keyPoints: ['Descending 5ths.'], related: ['L.1.15', 'M.2.15'], links: [PROG] },
  'M.2.10': {
    more: [
      'The progression descends stepwise in the bass and ends on a major chord, which creates a strong pull back to the start. In flamenco, the final E chord is often heard as the tonic (E Phrygian), so the progression is both a cadence and a key.',
      'On guitar, play Am–G–F–E with a strong strum and a rasgueado on the E chord. Use E Phrygian dominant to improvise over the E chord, and A minor or A harmonic minor over the rest.',
    ], summary: 'The Andalusian progression i–♭VII–♭VI–V (Am–G–F–E) is flamenco’s signature and appears in "Hit the Road Jack" and "Walk Don’t Run".', keyPoints: ['Descending bass.'], related: ['L.2.4'], links: [{ label: 'Build it in A minor', to: '/progressions?key=A&mode=minor' }] },
  'M.2.11': {
    more: [
      'The ♭VII chord gives the progression a bright but rebellious sound, as if the key were major but with a lowered 7th. It is a staple of classic rock, Southern rock and Britpop.',
      'On guitar, play D–C–G (I–♭VII–IV in D) or A–G–D with open chords and a driving rhythm. Use the Mixolydian scale or major pentatonic for improvising over it.',
    ], summary: 'The Mixolydian rock progression I–♭VII–IV (D–C–G) powers "Sweet Home Alabama" and countless rock songs.', keyPoints: ['I–♭VII–IV.'], diagrams: [keys(['I', '♭VII', 'IV'], [['D', ['D', 'C', 'G']], ['A', ['A', 'G', 'D']], ['E', ['E', 'D', 'A']]], 'Mixolydian rock.')], related: ['G.1.5', 'M.1.12'], links: [PROG] },
  'M.2.12': {
    more: [
      'Rhythm changes became one of the most important forms in jazz after Gershwin’s song (1930). Bebop musicians wrote many new melodies over its chords, such as “Anthropology” and “Oleo”, and it remains a standard test piece in jam sessions.',
      'The A sections cycle I–vi–ii–V quickly, often with substitutions, while the bridge moves through III7–VI7–II7–V7 (E7–A7–D7–G7 in C), each for two bars.',
      'On guitar, practise the A section in B♭: B♭–Gm–Cm–F7 twice, then the bridge D7–G7–C7–F7. Use shell voicings at first and improvise with arpeggios to follow the changes.',
    ], summary: 'Rhythm changes is the 32-bar AABA form based on Gershwin’s "I Got Rhythm" (1930): A = I–vi–ii–V loops, B = a chain of dominants (III7–VI7–II7–V7).', keyPoints: ['AABA 32 bars.', 'Bebop staple.'], related: ['M.2.14', 'M.2.15'] },
  'M.2.13': {
    more: [
      'The progression’s Japanese name, ōdō shinkō, means “royal road progression”. Its popularity in Japanese pop and anime soundtracks is thanks to its emotional, yearning quality, which suits dramatic and romantic scenes.',
      'It moves from the bright IV and V chords to the minor iii and vi, creating a sense of longing. Often it continues to a I chord or loops back to IV.',
      'On guitar, play Fmaj7–G7–Em7–Am in C with rich voicings. Then try writing a melody over it. You will hear the characteristic J-pop sound immediately.',
    ], summary: 'The Royal Road progression IV–V–iii–vi (F–G–Em–Am) is hugely popular in J-pop and anime music.', keyPoints: ['IV–V–iii–vi.', 'J-pop.'], related: ['M.2.2'], links: [PROG] },
  'M.2.14': {
    more: [
      'Each chord in the ragtime progression is a secondary dominant, creating a chain of strong resolutions. The progression often appears in the bridge or turnaround of a song, adding energy and a vintage flavour.',
      'It was a defining feature of ragtime and early jazz, and remains popular in swing, Western swing and rockabilly.',
      'On guitar, play E7–A7–D7–G7–C, each for one or two bars. Use first-position or shell voicings and practise smooth transitions. Many old-time and jazz tunes use this progression.',
    ], summary: 'The ragtime progression III7–VI7–II7–V7–I (E7–A7–D7–G7–C) chains secondary dominants round the circle.', keyPoints: ['Chain of dominants.'], related: ['L.3.6', 'M.2.12'] },
  'M.2.15': {
    summary: 'A turnaround is a short progression at the end of a section that leads back to the start: I–vi–ii–V or iii–VI7–ii–V.',
    more: ['Blues turnarounds use a descending line over I and V in the last two bars.', 'Turnarounds keep the music moving at the end of a section, preventing a full stop and leading back to the start. In jazz, they often use substitutions, such as tritone subs or chromatic chords, to add colour.', 'On guitar, learn a few blues turnarounds in A and E, and the jazz I–vi–ii–V in several keys. Use them at the end of choruses or sections when jamming.'],
    keyPoints: ['Leads back to I.', 'I–vi–ii–V.'],
    diagrams: [{ type: 'tab', tab: 'e|5-4-3-2-|0-------|\nB|5-5-5-5-|0-------|\nG|--------|1-------|\nD|--------|2-------|\nA|--------|2-------|\nE|--------|0-------|', caption: 'A simple blues turnaround in A ending on E (original example).', perBeat: 1, beatsPerBar: 4 }],
    related: ['M.2.6', 'M.2.9'],
    links: [JAM],
  },
  'M.2.16': {
    more: [
      'Line clichés create movement within one chord, so the harmony feels static but alive. The moving voice usually descends chromatically, giving a nostalgic or mysterious mood.',
      'In major, the cliché often rises: C–C+–C6–C7, moving the 5th up by half steps. In minor, it often falls: Am–Am(maj7)–Am7–Am6, moving the root down.',
      'On guitar, play x-0-2-2-1-0 (Am), x-0-2-1-1-0 (Am(maj7)), x-0-2-0-1-0 (Am7), x-0-2-2-1-2 (Am6). Hear the chromatic line on the G string. Use it in intros and ballads.',
    ], summary: 'A line cliché moves one inner voice chromatically while the chord stays: Am – Am(maj7) – Am7 – Am6.', keyPoints: ['Moving inner voice.'], diagrams: [{ type: 'fretboard', notes: ['4:7:A', '4:6:G#', '4:5:G', '4:4:F#'], frets: [3, 8], caption: 'The moving voice on the D string under an Am chord: A – G♯ – G – F♯.' }], related: ['M.2.17', 'J.1.6'] },
  'M.2.17': {
    more: [
      'Descending bass lines create a sense of gentle movement and inevitability, as each chord falls naturally to the next. They are common in folk, pop and classical music, often using inversions to keep the line stepwise.',
      'The lament bass is one of the oldest patterns in Western music, used in Baroque opera, folk ballads and modern songs to express sorrow and resignation.',
      'On guitar, play C–G/B–Am–Am/G–F, keeping the bass on the A and low E strings. For the lament, play Am–E/G♯–G–D/F♯–F–E with a chromatic bass. Both work beautifully in fingerstyle arrangements.',
    ], summary: 'A descending bass line under chords (C – G/B – Am – G – F) or the minor "lament bass" (A–G–F–E) gives music a sense of motion and sadness.', keyPoints: ['Stepwise bass down.', 'Lament bass.'], related: ['M.2.10', 'M.2.16'] },
  'M.2.18': {
    more: [
      'La Folia originated as a Portuguese or Spanish dance and became one of the most famous variation themes in Western music. Its fixed harmony allowed composers to show their creativity in melody and texture.',
      'Corelli’s violin sonata variations (1700) and Rachmaninoff’s piano variations (1931) are well-known examples. Guitarists also play variations on Folia, such as Fernando Sor’s.',
      'On guitar, play Dm–A–Dm–C–F–C–Dm–A slowly in 3/4 time, then improvise melodic variations above it. This is a great exercise in creativity over a fixed progression.',
    ], summary: 'La Folia is a Renaissance/Baroque chord pattern (i–V–i–♭VII–♭III–♭VII–i–V in D minor) used for variations by Corelli, Vivaldi and many others.', keyPoints: ['Variation ground.'], related: ['M.2.19'] },
  'M.2.19': {
    more: [
      'The Romanesca was a popular improvisation framework in the 16th and 17th centuries, used for singing poetry and for instrumental variations. Its descending bass gave a stable foundation for melodies.',
      'In the Galant style of the 18th century, the Romanesca often opened a piece, followed by other schemata such as the Prinner. Its bass descends by steps or alternates fourths and steps.',
      'On guitar, try a descending bass G–F♯–E–D with chords G–D/F♯–Em–Bm/D, a common Romanesca variant. Use it as a basis for improvising simple melodies.',
    ], summary: 'The Romanesca is a descending-bass pattern (I–V–vi–iii…) related to the Pachelbel sequence, popular in the 16th–18th centuries.', keyPoints: ['Descending bass.'], related: ['M.2.8', 'M.1.11'] },
  'M.2.20': {
    more: [
      'Coltrane changes divide the octave into three equal parts (major 3rds), so the progression moves between three tonal centres rapidly. Each tonic is preceded by its own V7, making the harmony dense and demanding for improvisers.',
      'Coltrane used similar progressions in other tunes and as substitutions over standard progressions such as ii–V–I. They became a milestone in jazz harmony.',
      'On guitar, start by playing the chords slowly: Bmaj7–D7–Gmaj7–B♭7–E♭maj7 and so on. Then practise arpeggios over each chord, targeting chord tones on the beat.',
    ], summary: 'Coltrane changes divide the octave into three major 3rds: Bmaj7 – D7 – Gmaj7 – B♭7 – E♭maj7 – F♯7 – Bmaj7 ("Giant Steps", 1959).', keyPoints: ['Three tonal centres a major 3rd apart.'], related: ['M.2.5'] },
  'M.2.21': {
    more: [
      'The progression is effectively two dominant-to-tonic moves, one a whole step higher than the other. It adds energy to a bridge by moving away from the home key and then back.',
      'The name is jazz slang, and its origin story is uncertain, but the progression is common in swing-era tunes. It is useful for learning how to handle dominant chords in different keys.',
      'On guitar, play C7–F, D7–G with simple voicings, then return to the A section. Improvise using Mixolydian over each dominant and major over each tonic.',
    ], summary: 'The Montgomery-Ward bridge goes I7 – IV – II7 – V7 (or similar), a common jazz bridge pattern.', keyPoints: ['Jazz bridge.'], related: ['M.2.12'] },
  'M.2.22': {
    summary: 'To write your own progressions: start from the key’s diatonic chords, decide where tension (V, IV) and rest (I) fall, then add a borrowed chord or secondary dominant for colour.',
    more: ['Loop your progression with drums and try melodies over it.'],
    keyPoints: ['Diatonic first.', 'Plan tension and rest.', 'One colour chord.'],
    morePractice: ['Write three 4-chord progressions in G: one happy, one sad, one tense.'],
    related: ['M.2.23'],
    links: [PROG, LOOP],
  },
  'M.2.23': {
    more: [
      'Good analysis also looks at rhythm and form: where the chords change, how long each lasts, and where cadences mark the ends of phrases. These details explain why a progression feels the way it does.',
      'Ask questions such as: is the progression tonal or modal? Are there borrowed chords or secondary dominants? What creates tension and release? Answering these helps you understand and write better music.',
      'On guitar, choose a song you like, write out its chords, label them with Roman numerals and functions, and note any surprises. The progression builder can help you hear and transpose them.',
    ], summary: 'To analyse a progression: find the key, label each chord with a numeral, mark functions and cadences, and note any chord from outside the key.', keyPoints: ['Key → numerals → functions → outsiders.'], related: ['M.2.22', 'K.1.3'], links: [{ label: 'Analyse chords with the derive tool', to: '/derive' }] },
  'M.2.24': {
    more: [
      'The minor ii–V–i uses the half-diminished ii chord, which contains the ♭6 of the key, and the V7♭9, which contains the leading tone and the ♭6. Together they create a dark, rich progression typical of minor jazz standards.',
      'Improvisers often use Locrian ♮2 over iiø7, the altered or Phrygian dominant scale over V7♭9, and melodic or Dorian minor over the i chord.',
      'On guitar, play Bm7♭5 (x-2-3-2-3-x), E7♭9 (0-x-0-1-0-1) and Am6 (5-x-4-5-5-x). Practise resolving from G♯ or F on E7♭9 to A or C on Am.',
    ], summary: 'The minor ii–V–i: iiø7–V7♭9–i (Bm7♭5–E7♭9–Am). The ♭9 comes from harmonic minor.', keyPoints: ['ø7 – 7♭9 – m.'], related: ['M.2.5', 'J.1.4'], links: [{ label: 'Find scales for it', to: '/derive' }] },
  'M.2.25': {
    more: [
      'The epic minor progression uses the same chords as the axis progression in major, but starting on i gives it a darker, more dramatic sound. Its large, open chords and rising bass are perfect for cinematic moments.',
      'It appears in film trailers, video-game soundtracks and EDM anthems, often with big drums and orchestral layers.',
      'On guitar, play Am–F–C–G with power chords or full chords, building intensity through the song. Try it with a capo or in drop tuning for a heavier version.',
    ], summary: 'The "epic" minor progression i–♭VI–♭III–♭VII (Am–F–C–G) is a staple of film, game and pop music.', keyPoints: ['i–♭VI–♭III–♭VII.'], related: ['M.2.26'], links: [{ label: 'Build it in A minor', to: '/progressions?key=A&mode=minor' }] },
  'M.2.26': {
    more: [
      'The i–♭VII–♭VI–♭VII progression shuttles between the tonic and two major chords, creating a driving, heroic feel. It is typical of hard rock and heavy metal, where it gives energy to choruses and riffs.',
      'The absence of a dominant V keeps the music modal and rough rather than classical. Its descending and rising bass lines create a sense of motion without strong resolution.',
      'On guitar, play Am–G–F–G with power chords and palm-muted eighth notes. Use A natural minor or A minor pentatonic for solos.',
    ], summary: 'Aeolian rock: i–♭VII–♭VI–♭VII (Am–G–F–G) loops, as in "All Along the Watchtower"-style riffs.', keyPoints: ['Aeolian loop.'], related: ['L.2.5', 'M.2.25'], links: [JAM] },
  'M.2.27': {
    more: [
      'Plagal loops avoid the tension of V, so they feel relaxed and spiritual, like a gospel “Amen”. Many songs use only I and IV, relying on melody, groove and arrangement for interest.',
      'On guitar, play C–F–C–F with a reggae skank, a gospel feel or a rock strum. Experiment with adding colour: Cmaj7–Fmaj7 or C–F/C. This simple loop is ideal for practising improvisation.',
    ], summary: 'Plagal loops alternate I and IV (E–A–E–A), giving a gospel or anthem feel without any V.', keyPoints: ['I–IV.'], related: ['M.1.6', 'L.1.21'], links: [LOOP] },
  'M.2.28': {
    more: [
      'The progression’s chromatic descent (IVmaj7 to III7 to vi7) and its use of dominant chords on III and I create a smooth, soulful sound. Neo-soul and lo-fi hip-hop musicians use it extensively.',
      'It is often transposed and reharmonised, but its core movement is the same: a major 7th chord falling to a dominant a half step below, then resolving to the minor tonic.',
      'On guitar, play D♭maj7–C7–Fm7–E♭m7–A♭7 with rich voicings and a laid-back groove. Try it with a neo-soul strumming pattern and hammer-on embellishments.',
    ], summary: 'The "Just the Two of Us" progression IVmaj7–III7–vi7–(v7–I7) (D♭maj7–C7–Fm7–E♭m7–A♭7) is a neo-soul and lo-fi favourite.', keyPoints: ['IVmaj7–III7–vi7.', 'Neo-soul.'], related: ['M.2.14'] },
  'M.2.29': {
    more: [
      'Many filmi songs mix Western chords with melodies based on ragas, so the harmony is often simple and supports the melody rather than leading it. Drone sections allow singers and instruments to explore raga phrases freely.',
      'Common progressions include i–♭VII–♭VI–♭VII in minor keys and I–V–vi–IV in pop-style songs. Modern Bollywood music also uses EDM-style loops and synth-heavy arrangements.',
      'On guitar, play Am–G–F–G with a Keherwa strum, then try a melody using A Aeolian or A Phrygian. Add a drone on the open A string to evoke the Indian classical sound.',
    ], summary: 'Common Bollywood/filmi progressions often use minor keys with i–♭VII–♭VI and i–iv–♭VII–♭III, with melodies drawn from raga-like scales.', keyPoints: ['Minor loops.', 'Raga-flavoured melodies.'], related: ['M.2.25'] },
} satisfies DeepeningMap
