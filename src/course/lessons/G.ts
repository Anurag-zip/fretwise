import type { DeepeningMap } from '../explanations'

// Section G · Modes: deep lessons (merged on top of explanations/G.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const DERIVE = { label: 'Chords → scales tool', to: '/derive' }

export default {
  // ── G.1 Modes of the major scale ────────────────────────────
  'G.1.1': {
    summary: 'Ionian is the major scale (1 2 3 4 5 6 7). As a mode it is the bright, resolved home of most pop and classical music, with the 4th as its one "avoid" note over the tonic chord.',
    more: ['Over Cmaj7, the 4th (F) clashes a half step above the 3rd (E), so it is used as a passing note. Lydian (G.1.4) fixes that with a ♯4.'],
    keyPoints: ['= major scale.', 'Chord: maj7.', 'Avoid holding the 4th over the I chord.'],
    diagrams: [{ type: 'scale', scale: 'ionian', root: 'C', box: 0, caption: 'C Ionian.' }],
    related: ['G.1.4', 'G.1.8', 'F.2.1'],
    links: [sc('ionian', 'C', 'Ionian on the fretboard')],
  },
  'G.1.2': {
    summary: 'Dorian (1 2 ♭3 4 5 6 ♭7) is a minor mode with a bright natural 6th. It is the sound of funk, soul, jazz minor vamps and much rock soloing.',
    more: [
      'Its characteristic note is the 6: over Am7, the F♯ (A Dorian) gives a hopeful, cool minor. The typical vamp is i–IV (Am–D or Dm7–G7). Songs: "Oye Como Va" (Santana), "So What" (Miles Davis), "Scarborough Fair" (traditional).',
    ],
    keyPoints: ['Minor with ♮6.', 'Vamp: i–IV.', 'Funk, jazz, Santana.'],
    diagrams: [{ type: 'scale', scale: 'dorian', root: 'A', box: 0, caption: 'A Dorian.' }, { type: 'steps', notes: ['A', 'B', 'C', 'D', 'E', 'F#', 'G', 'A'], steps: ['W', 'H', 'W', 'W', 'W', 'H', 'W'], labels: ['1', '2', '♭3', '4', '5', '6', '♭7', '1'], caption: 'A Dorian: the F♯ (natural 6) is its colour.' }],
    related: ['G.1.6', 'G.1.10', 'G.1.11'],
    links: [sc('dorian', 'A', 'Dorian on the fretboard'), { label: 'Jam in Dorian', to: '/solos?tab=jam' }],
  },
  'G.1.3': {
    summary: 'Phrygian (1 ♭2 ♭3 4 5 ♭6 ♭7) is the darkest common minor mode: the ♭2 half step above the root gives a Spanish and metal sound.',
    more: ['The ♭II–i move (F–Em) is its signature. Metal riffs often alternate the open E with F. Phrygian dominant (major 3rd) is its flamenco cousin.'],
    keyPoints: ['Minor with ♭2.', '♭II–i.', 'Metal and Spanish colour.'],
    diagrams: [{ type: 'scale', scale: 'phrygian', root: 'E', box: 0, caption: 'E Phrygian.' }, { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|0-0-1-0-0-0-3-1-|', caption: 'A Phrygian riff on the low E: the F (fret 1) is the ♭2 (original example).', perBeat: 2, beatsPerBar: 4 }],
    related: ['G.3.5', 'G.1.10'],
    links: [sc('phrygian', 'E', 'Phrygian on the fretboard')],
  },
  'G.1.4': {
    summary: 'Lydian (1 2 3 ♯4 5 6 7) is the brightest mode: major with a raised 4th. It sounds dreamy, floating and cinematic.',
    more: ['Over Cmaj7, the F♯ adds a sparkling ♯11. The vamp I–II (C–D) shows it off. Film music and players like Joe Satriani and Steve Vai use it often.'],
    keyPoints: ['Major with ♯4.', 'Vamp: I–II.', 'Dreamy, cinematic.'],
    diagrams: [{ type: 'scale', scale: 'lydian', root: 'F', box: 0, caption: 'F Lydian.' }],
    related: ['G.1.1', 'G.2.4', 'G.1.8'],
    links: [sc('lydian', 'F', 'Lydian on the fretboard')],
  },
  'G.1.5': {
    summary: 'Mixolydian (1 2 3 4 5 6 ♭7) is major with a flat 7: the sound of rock, blues, folk and dominant 7th chords.',
    more: ['The I–♭VII–IV progression (G–F–C in G) is its rock signature, as in "Sweet Home Alabama" (D–C–G). It fits every dominant 7 chord.'],
    keyPoints: ['Major with ♭7.', 'I–♭VII–IV.', 'Over dominant 7ths.'],
    diagrams: [{ type: 'scale', scale: 'mixolydian', root: 'G', box: 0, caption: 'G Mixolydian.' }],
    related: ['G.1.11', 'G.1.13', 'F.3.7'],
    links: [sc('mixolydian', 'G', 'Mixolydian on the fretboard')],
  },
  'G.1.6': {
    summary: 'Aeolian is the natural minor scale (1 2 ♭3 4 5 ♭6 ♭7). Its ♭6 gives a sadder, more serious minor than Dorian.',
    more: ['The i–♭VI–♭VII (Am–F–G) progression is everywhere in rock and pop. "All Along the Watchtower" uses i–♭VII–♭VI.'],
    keyPoints: ['= natural minor.', '♭6 colour.', 'i–♭VI–♭VII.'],
    diagrams: [{ type: 'scale', scale: 'aeolian', root: 'A', box: 0, caption: 'A Aeolian.' }],
    related: ['G.1.2', 'F.2.2'],
    links: [sc('aeolian', 'A', 'Aeolian on the fretboard')],
  },
  'G.1.7': {
    summary: 'Locrian (1 ♭2 ♭3 4 ♭5 ♭6 ♭7) has a diminished 5th, so its tonic chord is diminished and unstable. It is mainly used over m7♭5 chords.',
    more: ['Few songs are truly in Locrian; some metal riffs use it for its instability. In jazz, Locrian (or Locrian ♮2) is the scale for the ii chord in minor (Bm7♭5 in A minor).'],
    keyPoints: ['♭2 and ♭5.', 'Tonic chord is diminished.', 'Over m7♭5.'],
    diagrams: [{ type: 'scale', scale: 'locrian', root: 'B', box: 0, caption: 'B Locrian.' }],
    related: ['G.2.6', 'G.1.8'],
    links: [sc('locrian', 'B', 'Locrian on the fretboard')],
  },
  'G.1.8': {
    summary: 'From brightest to darkest: Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian. Each lowers one degree of the one before.',
    more: ['Play all seven from the same root (e.g. C) to hear the gradual darkening: this is the parallel approach (G.1.9).'],
    keyPoints: ['Lyd → Ion → Mix → Dor → Aeo → Phr → Loc.', 'One note lowered each time.'],
    diagrams: [{ type: 'table', head: ['Mode (on C)', 'Notes', 'Lowered note'], rows: [['Lydian', 'C D E F♯ G A B', '—'], ['Ionian', 'C D E F G A B', 'F♯ → F'], ['Mixolydian', 'C D E F G A B♭', 'B → B♭'], ['Dorian', 'C D E♭ F G A B♭', 'E → E♭'], ['Aeolian', 'C D E♭ F G A♭ B♭', 'A → A♭'], ['Phrygian', 'C D♭ E♭ F G A♭ B♭', 'D → D♭'], ['Locrian', 'C D♭ E♭ F G♭ A♭ B♭', 'G → G♭']], caption: 'Modes on C, brightest to darkest.' }],
    related: ['G.1.9', 'F.6.2'],
  },
  'G.1.9': {
    summary: 'The relative (derivative) approach sees modes as the major scale from a different degree (D Dorian = C major from D). The parallel approach compares modes on the same root (C Dorian vs C major). Use both.',
    more: ['Relative helps you find the notes with shapes you know; parallel helps you hear the colour. Over a vamp, parallel thinking is what makes modes sound distinct.'],
    keyPoints: ['Relative: parent scale.', 'Parallel: same root, compare formulas.', 'Hear modes parallel.'],
    related: ['G.1.8', 'G.1.10'],
  },
  'G.1.10': {
    summary: 'Each mode has a characteristic note that distinguishes it from the nearest major or minor: Dorian ♮6, Phrygian ♭2, Lydian ♯4, Mixolydian ♭7, Aeolian ♭6, Locrian ♭5.',
    more: ['Emphasise the colour note against the root (land on it, sustain it) and the mode becomes audible; avoid it and you just sound major or minor.'],
    keyPoints: ['Dor ♮6, Phr ♭2, Lyd ♯4, Mix ♭7, Aeo ♭6, Loc ♭5.', 'Emphasise it to hear the mode.'],
    related: ['G.1.11', 'G.1.13'],
  },
  'G.1.11': {
    summary: 'A modal vamp repeats one or two chords so the mode is unmistakable: Dorian i–IV (Dm–G), Mixolydian I–♭VII (G–F), Lydian I–II (C–D), Phrygian i–♭II (Em–F).',
    more: ['Without a V–I cadence pulling to major or minor, the tonic stays clear and the colour note shines. Use the app’s jam tracks or looper to vamp and solo.'],
    keyPoints: ['1–2 chords repeated.', 'Avoid strong V–I.', 'Each mode has a signature vamp.'],
    diagrams: [{ type: 'table', head: ['Mode', 'Vamp in a guitar key'], rows: [['Dorian', 'Am7 – D'], ['Phrygian', 'Em – F'], ['Lydian', 'D – E'], ['Mixolydian', 'G – F'], ['Aeolian', 'Am – F – G'], ['Locrian', 'Bm7♭5 – C (rare)']], caption: 'Modal vamps.' }],
    related: ['G.1.12', 'G.1.15'],
    links: [{ label: 'Build a vamp', to: '/progressions' }, { label: 'Loop it', to: '/looper' }],
  },
  'G.1.12': {
    summary: 'Tonal harmony moves through functional chords toward cadences (V–I). Modal harmony stays around a tonic using the mode’s characteristic chords, avoiding the pull of V–I.',
    more: ['Jazz from "Kind of Blue" (1959) on, and much rock and folk, is modal. A song can mix both: tonal verses, a modal bridge.'],
    keyPoints: ['Tonal = functional, cadences.', 'Modal = static, colour.', 'Mixing is common.'],
    related: ['G.1.11', 'H.1.15'],
  },
  'G.1.13': {
    summary: 'A quick mode-to-chord table: maj7 → Ionian or Lydian; m7 → Dorian, Aeolian or Phrygian; 7 → Mixolydian; m7♭5 → Locrian.',
    more: ['Choose by context: in a ii–V–I, Dm7 is Dorian, G7 Mixolydian, Cmaj7 Ionian.'],
    keyPoints: ['maj7: Ionian/Lydian.', 'm7: Dorian/Aeolian/Phrygian.', '7: Mixolydian. m7♭5: Locrian.'],
    diagrams: [{ type: 'table', head: ['Chord', 'Modes'], rows: [['maj7', 'Ionian, Lydian'], ['m7', 'Dorian, Aeolian, Phrygian'], ['7', 'Mixolydian'], ['m7♭5', 'Locrian']], caption: 'Mode over chord.' }],
    related: ['F.6.3', 'G.1.10'],
    links: [DERIVE],
  },
  'G.1.14': {
    summary: 'Songs that show each mode: Dorian "Oye Como Va", "Scarborough Fair"; Phrygian many metal riffs ("Wherever I May Roam" intro); Lydian "The Simpsons Theme", "Flying in a Blue Dream"; Mixolydian "Sweet Child O’ Mine" verse, "Norwegian Wood"; Aeolian "Stairway to Heaven" (opening), "All Along the Watchtower".',
    more: ['Songs rarely stay in one mode the whole way; these are passages that clearly use the mode. Listen while playing the mode’s colour note.'],
    keyPoints: ['Listen for the colour note.', 'Songs mix modes.'],
    related: ['G.1.15', 'G.1.10'],
  },
  'G.1.15': {
    summary: 'To write in a mode: pick a root, play its vamp (G.1.11), write a melody that leans on the colour note, and avoid chords that pull to the relative major.',
    more: ['Example in D Mixolydian: vamp D–C, melody landing on C (♭7) and F♯ (3). Avoid A major (V), which would push back to D major.', 'Keep the song short and repetitive at first: a two-chord vamp, a simple riff and a melody that returns to the colour note. The repetition is what makes a mode clear; if the harmony moves too much, the ear will hear the parent major key instead.', 'Write one short piece for each mode: Dorian (Am–D), Mixolydian (D–C), Lydian (C–D), Phrygian (E–F), Aeolian (Am–G–F), and even Locrian (Bm7♭5–C) as a challenge. Record each vamp in the looper and improvise over it to hear how the colour note shapes your melodies.'],
    keyPoints: ['Vamp + colour note.', 'Avoid the relative major’s V–I.'],
    morePractice: ['Write an 8-bar idea in Dorian and another in Lydian; record both in the looper.'],
    related: ['G.1.11', 'G.1.14'],
    links: [{ label: 'Loop a modal idea', to: '/looper' }],
  },

  // ── G.2 Melodic minor modes ─────────────────────────────────
  'G.2.1': {
    summary: 'Jazz melodic minor (1 2 ♭3 4 5 6 7) is a parent scale with seven useful modes, including Lydian dominant and the altered scale.',
    more: ['Over mMaj7 chords and as tonic minor in jazz. Its modes cover nearly every altered chord sound.'],
    keyPoints: ['Minor with ♮6 and ♮7.', 'Parent of seven jazz modes.'],
    diagrams: [{ type: 'table', head: ['Degree', 'Mode', 'Chord'], rows: [['1', 'Melodic minor', 'mMaj7'], ['2', 'Dorian ♭2', 'sus♭9'], ['3', 'Lydian augmented', 'maj7♯5'], ['4', 'Lydian dominant', '7♯11'], ['5', 'Mixolydian ♭6', '7♭13'], ['6', 'Locrian ♮2', 'm7♭5'], ['7', 'Altered', '7alt']], caption: 'Modes of melodic minor.' }],
    related: ['F.2.4', 'G.2.7'],
    links: [sc('melodic-minor', 'C', 'Melodic minor')],
  },
  'G.2.2': {
    summary: 'Dorian ♭2 (Phrygian ♮6), 1 ♭2 ♭3 4 5 6 ♭7, is mode 2 of melodic minor. It fits sus♭9 chords.',
    more: ['A dark minor with a bright 6th: a modern jazz colour.', 'The ♭2 above the root creates a tense, Spanish-flavoured start, but the natural 6th brightens the upper part of the scale. This combination makes the mode useful over suspended chords with a ♭9, such as Esus4(♭9), a common sound in modal jazz.', 'On guitar, play D melodic minor starting from E to get E Dorian ♭2. Over an Esus4(♭9) vamp or an E pedal, emphasise F (♭2) and C♯ (6) to bring out its unique character.'],
    keyPoints: ['Mode 2 of melodic minor.', 'Over sus♭9.'],
    related: ['G.2.1'],
    links: [sc('dorian-b2', 'D', 'Dorian ♭2')],
  },
  'G.2.3': {
    summary: 'Lydian augmented (1 2 3 ♯4 ♯5 6 7) is mode 3 of melodic minor, for maj7♯5 chords.',
    more: ['Even brighter than Lydian.', 'Lydian augmented has both a ♯4 and a ♯5, so its triad on the root is augmented. This makes it sound floating and unresolved, suited to dreamy or science-fiction moods. Its most useful chord is maj7♯5, which jazz players use as a substitute for a major 7th.', 'On guitar, play A melodic minor starting from C to get C Lydian augmented. Over a Cmaj7♯5 chord, emphasise G♯ (♯5) and F♯ (♯4). Compare it with plain Lydian to hear how the raised 5th intensifies the brightness.'],
    keyPoints: ['Mode 3 of melodic minor.', 'maj7♯5.'],
    related: ['G.2.1', 'G.1.4'],
    links: [sc('lydian-aug', 'C', 'Lydian augmented')],
  },
  'G.2.4': {
    summary: 'Lydian dominant (1 2 3 ♯4 5 6 ♭7), mode 4 of melodic minor, is the sound of 7♯11 chords and tritone substitutions.',
    more: ['Over a ♭II7 or IV7 in blues it sounds sophisticated. Also called the acoustic or overtone scale.'],
    keyPoints: ['Mode 4.', '7♯11.', 'Tritone subs.'],
    diagrams: [{ type: 'scale', scale: 'lydian-dom', root: 'D', box: 0, caption: 'D Lydian dominant.' }],
    related: ['F.5.11', 'G.2.1'],
    links: [sc('lydian-dom', 'D', 'Lydian dominant')],
  },
  'G.2.5': {
    summary: 'Mixolydian ♭6 (Aeolian dominant), 1 2 3 4 5 ♭6 ♭7, is mode 5 of melodic minor: a major-chord sound with a minor-key ♭6.',
    more: ['Fits V7♭13 resolving to minor, and has a bittersweet sound over a major tonic.', 'The mode has the same first five notes as the major scale, but its ♭6 and ♭7 bring a minor colour into the top half. This gives melodies a bittersweet quality: they begin bright and end dark, which suits film music and some pop and rock ballads.', 'On guitar, play it over a dominant chord resolving to minor (E7 to Am, using E Mixolydian ♭6), or over a major chord vamp such as C–A♭–B♭ to hear its mixed mood. It is the 5th mode of melodic minor, so A melodic minor starting from E gives E Mixolydian ♭6.'],
    keyPoints: ['Mode 5.', '7♭13.'],
    related: ['G.2.1'],
    links: [sc('mixo-b6', 'G', 'Mixolydian ♭6')],
  },
  'G.2.6': {
    summary: 'Locrian ♮2 (half-diminished scale), 1 2 ♭3 4 ♭5 ♭6 ♭7, is mode 6 of melodic minor. It is often preferred to Locrian over m7♭5 because the 9 is not a ♭9.',
    more: ['Use it on the ii chord of a minor ii–V–i.', 'Its natural 2nd gives melodies on the m7♭5 chord a smoother path than the harsh ♭2 of regular Locrian. That is why jazz players prefer it over half-diminished chords, especially when the 9th is part of the voicing.', 'On guitar, play C melodic minor starting from A for A Locrian ♮2. Over Am7♭5–D7–Gm, use A Locrian ♮2 on Am7♭5, then D altered on D7, then G Dorian or melodic minor on Gm. This is a classic minor ii–V–i sound.'],
    keyPoints: ['Mode 6.', 'm7♭5 with a natural 9.'],
    related: ['G.1.7', 'G.2.1'],
    links: [sc('locrian-nat2', 'B', 'Locrian ♮2')],
  },
  'G.2.7': {
    summary: 'The altered scale (mode 7 of melodic minor) gives a dominant chord ♭9, ♯9, ♯11 and ♭13 all at once: maximum tension before resolving.',
    more: ['G7alt → C: play A♭ melodic minor over G7.', 'The altered scale gives every possible alteration of a dominant chord: ♭9, ♯9, ♭5 (♯11) and ♯5 (♭13), while keeping the 3rd and ♭7 that define the chord. These tensions resolve strongly by half step into the chord tones of the next chord.', 'On guitar, play the melodic minor a half step above the dominant’s root. Over G7alt, use A♭ melodic minor. Resolve phrases to the 3rd or 5th of the next chord (E or G over C). Use it only for the dominant chord; on the tonic, switch back to major.'],
    keyPoints: ['Mode 7.', 'All altered tensions.'],
    related: ['F.5.12', 'G.2.1'],
    links: [sc('altered', 'G', 'Altered scale')],
  },

  // ── G.3 Harmonic minor and other modes ──────────────────────
  'G.3.1': {
    summary: 'Harmonic minor (Aeolian ♮7) is the parent of another seven modes, the most famous being Phrygian dominant (mode 5).',
    more: ['Its modes contain the augmented 2nd somewhere, giving exotic colours.', 'Harmonic minor appeared to give the minor key a strong dominant chord. By raising the 7th, the V chord becomes major (E in A minor) and contains the leading tone, creating a powerful pull to the tonic. The side effect is the augmented 2nd between ♭6 and 7.', 'On guitar, play A harmonic minor over Am–E7–Am. The G♯ over E7 creates the classic dramatic resolution. Neoclassical players use it for fast runs and arpeggios, especially the diminished 7th arpeggio built on the 7th degree (G♯°7).'],
    keyPoints: ['Natural minor + raised 7.', 'Seven modes with an aug 2nd.'],
    diagrams: [{ type: 'table', head: ['Degree', 'Mode'], rows: [['1', 'Harmonic minor'], ['2', 'Locrian ♮6'], ['3', 'Ionian ♯5'], ['4', 'Dorian ♯4'], ['5', 'Phrygian dominant'], ['6', 'Lydian ♯2'], ['7', 'Ultralocrian']], caption: 'Modes of harmonic minor.' }],
    related: ['F.2.3', 'G.3.5'],
    links: [sc('harmonic-minor', 'A', 'Harmonic minor')],
  },
  'G.3.2': {
    more: [
      'Locrian ♮6 contains a diminished 5th like Locrian, but its major 6th softens the darkness slightly. It is the scale of the ii chord in harmonic minor (Bm7♭5 in A harmonic minor), so it naturally fits minor ii–V–i progressions.',
      'The mode is useful in minor ii–V–i progressions: over Bm7♭5–E7–Am, it keeps your melody in the harmonic minor colour throughout.',
      'On guitar, start A harmonic minor shapes from B to play B Locrian ♮6. Emphasise G♯ (6) over Bm7♭5 to hint at the coming E7 chord, creating smooth voice leading into the dominant.',
    ], summary: 'Locrian ♮6 (1 ♭2 ♭3 4 ♭5 6 ♭7) is mode 2 of harmonic minor, a variant of Locrian over m7♭5.', keyPoints: ['Mode 2 of harmonic minor.'], related: ['G.3.1'], links: [sc('locrian-nat6', 'B', 'Locrian ♮6')] },
  'G.3.3': {
    more: [
      'Its augmented 5th makes the tonic chord augmented (C–E–G♯), giving a bright, unresolved feel. It contains the leading tone of the harmonic minor scale and appears over the III+ chord in minor keys.',
      'Use it over a maj7♯5 chord or as a colourful passing sound between a major chord and its relative minor. It adds tension that wants to resolve, often to the vi chord.',
      'On guitar, play A harmonic minor starting from C to get C Ionian ♯5. Over Cmaj7♯5 moving to Am, it sounds like a natural bridge, because the G♯ leads straight to A.',
    ], summary: 'Ionian ♯5 (1 2 3 4 ♯5 6 7) is mode 3 of harmonic minor, for maj7♯5 chords.', keyPoints: ['Mode 3.', 'maj7♯5.'], related: ['G.3.1'], links: [sc('ionian-sharp5', 'C', 'Ionian ♯5')] },
  'G.3.4': {
    more: [
      'The ♯4 combined with the minor 3rd gives this mode an intense, wailing quality. It is central to klezmer music (where the mode is often called Mi Sheberach) and to Romanian and Ukrainian folk music, where it appears in dances and laments.',
      'In practice, a vamp of Dm to E7 or Dm to G (with a ♯4 in the melody) brings out the mode. Its augmented 2nd between ♭3 and ♯4 is the key interval and is often decorated with ornaments.',
      'On guitar, play A harmonic minor starting from D for D Dorian ♯4. Use expressive slides and trills on the augmented 2nd (F to G♯) to capture the folk style, ideally over a drone on D.',
    ], summary: 'Dorian ♯4 (Ukrainian Dorian, 1 2 ♭3 ♯4 5 6 ♭7) is mode 4 of harmonic minor, heard in Eastern European and klezmer music.', keyPoints: ['Mode 4.', 'Klezmer, Ukrainian folk.'], related: ['G.3.1'], links: [sc('dorian-sharp4', 'D', 'Dorian ♯4')] },
  'G.3.5': {
    summary: 'Phrygian dominant (1 ♭2 3 4 5 ♭6 ♭7, or Mixolydian ♭9 ♭13) is mode 5 of harmonic minor: the V7 sound in minor keys and the flamenco/metal favourite.',
    more: ['In A minor, over E7 play E Phrygian dominant (A harmonic minor notes).'],
    keyPoints: ['Mode 5.', 'V7 in minor.', 'Flamenco, metal.'],
    diagrams: [{ type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'E Phrygian dominant.' }],
    related: ['F.5.1', 'G.1.3'],
    links: [sc('phrygian-dom', 'E', 'Phrygian dominant')],
  },
  'G.3.6': {
    more: [
      'Lydian ♯2 is one of the brightest and strangest major sounds: the ♯2 rubs against the major 3rd, and the ♯4 adds Lydian lift. It is used in jazz and film music for unusual colours over major 7th chords.',
      'Because the ♯2 is enharmonically a minor 3rd, the scale contains both major and minor third sounds, which gives it its exotic tension.',
      'On guitar, play A harmonic minor from F for F Lydian ♯2. Over Fmaj7♯11 or an F drone, emphasise G♯ (♯2) and B (♯4). It is also the scale of the VI chord in harmonic minor.',
    ], summary: 'Lydian ♯2 (1 ♯2 3 ♯4 5 6 7) is mode 6 of harmonic minor: very bright with an exotic ♯2.', keyPoints: ['Mode 6.'], related: ['G.3.1'], links: [sc('lydian-sharp2', 'F', 'Lydian ♯2')] },
  'G.3.7': {
    more: [
      'Its double-flat 7th is enharmonically a major 6th, and its notes form a diminished 7th chord with added tensions. That is why it fits diminished chords, especially the vii°7 of harmonic minor (G♯°7 in A minor).',
      'In practice, ultralocrian is mostly used over a diminished chord resolving to the tonic minor: G♯°7 to Am. Its very dark sound makes it suitable for dramatic, tense passages.',
      'On guitar, play A harmonic minor from G♯. Over G♯°7, focus on the chord tones G♯, B, D and F, and use the other notes as passing tones resolving to A minor chord tones.',
    ], summary: 'Ultralocrian (Super Locrian ♭♭7, 1 ♭2 ♭3 ♭4 ♭5 ♭6 𝄫7) is mode 7 of harmonic minor, over diminished 7th chords.', keyPoints: ['Mode 7.', 'dim7 sound.'], related: ['G.3.1'], links: [sc('ultralocrian', 'Ab', 'Ultralocrian')] },
  'G.3.8': {
    summary: 'Harmonic major (major with ♭6) has seven modes too, such as Dorian ♭5, Phrygian ♭4, Lydian ♭3, Mixolydian ♭2, Lydian augmented ♯2 and Locrian 𝄫7.',
    more: ['They are rare but give fresh colours over familiar chords.', 'Each mode of harmonic major is a familiar mode with one altered note, which makes them easier to understand than their names suggest. For instance, Dorian ♭5 is Dorian with a lowered 5th, useful over m7♭5 chords in a major-key context.', 'On guitar, play C harmonic major (C D E F G A♭ B) starting from different degrees. Over an Fm chord, F Lydian ♭3 (the 4th mode) gives a bright minor sound; over G7♭9, G Mixolydian ♭2 adds a darker dominant colour.'],
    keyPoints: ['Major + ♭6 parent.', 'Seven rare modes.'],
    related: ['F.5.10'],
    links: [sc('harmonic-major', 'C', 'Harmonic major')],
  },
  'G.3.9': {
    summary: 'Double harmonic major’s modes include Lydian ♯2 ♯6, Ultraphrygian, Hungarian minor, Oriental and Ionian ♯2 ♯5.',
    more: ['The 4th mode is Hungarian minor (F.5.3).', 'These modes all share the two augmented 2nds of the parent scale, so they all sound exotic. The 4th mode, Hungarian minor, is the most widely used; the others are mainly colours for composers and adventurous improvisers.', 'On guitar, play E double harmonic (E F G♯ A B C D♯) and start on A to hear A Hungarian minor. Experiment with other starting notes over drones to hear each mode’s unique mood.'],
    keyPoints: ['Mode 4 = Hungarian minor.', 'Exotic family.'],
    related: ['F.5.2', 'F.5.3'],
    links: [sc('double-harmonic', 'C', 'Double harmonic')],
  },

  // ── G.4 Historical modes ────────────────────────────────────
  'G.4.1': {
    summary: 'The church modes of medieval chant came in authentic (range above the final) and plagal (range around the final) pairs: Dorian/Hypodorian, Phrygian/Hypophrygian, Lydian/Hypolydian, Mixolydian/Hypomixolydian.',
    more: ['They were numbered 1–8 and used to classify chants. Their names were borrowed (inaccurately) from Greek theory.'],
    keyPoints: ['Eight modes in four pairs.', 'Authentic vs plagal by range.'],
    diagrams: [{ type: 'table', head: ['Mode', 'Name', 'Final', 'Range'], rows: [['1', 'Dorian', 'D', 'D–D'], ['2', 'Hypodorian', 'D', 'A–A'], ['3', 'Phrygian', 'E', 'E–E'], ['4', 'Hypophrygian', 'E', 'B–B'], ['5', 'Lydian', 'F', 'F–F'], ['6', 'Hypolydian', 'F', 'C–C'], ['7', 'Mixolydian', 'G', 'G–G'], ['8', 'Hypomixolydian', 'G', 'D–D']], caption: 'The eight church modes.' }],
    related: ['G.4.2', 'G.4.3'],
  },
  'G.4.2': {
    summary: 'In a church mode, the final is the closing note (tonic), the reciting tone (tenor or dominant) is the note sung most, and the ambitus is the range.',
    more: ['In authentic modes the reciting tone is usually a 5th above the final; in plagal modes a 3rd.', 'These three features made each mode recognisable in chant. Two modes might share the same final but differ in their reciting tone and range, and singers knew the mode by how the melody behaved, not only by its scale.', 'Modern modal music still uses the same ideas: a tonic note, a frequently repeated note (often the 5th) and a typical range. When writing a modal melody on guitar, choose a final and a reciting tone, and let the melody circle between them.'],
    keyPoints: ['Final = home.', 'Reciting tone = most sung.', 'Ambitus = range.'],
    related: ['G.4.1'],
  },
  'G.4.3': {
    more: [
      'The eight church modes came in four pairs: Dorian and Hypodorian, Phrygian and Hypophrygian, Lydian and Hypolydian, Mixolydian and Hypomixolydian. Each pair shares a final, while the plagal mode has a lower range and a different reciting tone.',
      'For example, a Hypodorian melody moves mainly between A below the final and A above it, with F as its reciting tone. The music centres on D but feels lower and more inward than authentic Dorian.',
      'For a guitarist, the plagal idea is about melodic range: a melody that sits both below and above its tonic sounds calmer than one that climbs up from the tonic. Try writing two melodies with the same final but different ranges.',
    ], summary: 'Hypo- (plagal) modes share a final with their authentic mode but have a range from a 4th below to a 5th above the final.', keyPoints: ['Same final, lower range.'], related: ['G.4.1', 'G.4.2'] },
  'G.4.4': {
    summary: 'Ancient Greek theory described octave species (different orderings of tones and semitones) and tonoi (transposition levels) with names like Dorian and Phrygian, which do not match the later church modes.',
    more: ['Greek Dorian corresponds roughly to our E–E white-note scale (Phrygian). The names were reassigned in the Middle Ages.', 'Greek theory described music using tetrachords (four-note groups spanning a perfect 4th) in different genera: diatonic, chromatic and enharmonic, the last using quarter tones. These tetrachords were combined to form the octave species.', 'Medieval writers misunderstood some Greek sources and reassigned the names, which is why our Dorian (D–D) is not the same as Greek Dorian. The historical names survive, but their meaning changed completely.'],
    keyPoints: ['Greek names ≠ modern modes.', 'Octave species and tonoi.'],
    related: ['G.4.1', 'G.4.5'],
  },
  'G.4.5': {
    summary: 'Heinrich Glarean’s "Dodecachordon" (1547) expanded the eight church modes to twelve, adding Aeolian and Ionian (and their plagal forms), recognising minor and major.',
    more: ['Locrian was described but rejected as unusable because of its diminished 5th.', 'Glarean’s system recognised what musicians were already doing: much Renaissance music was effectively in Ionian or Aeolian, our major and minor. His book gave these modes official status and helped prepare the way for the major-minor system of the Baroque period.', 'The Dodecachordon also included many musical examples, especially by Josquin des Prez, whom Glarean admired. It remains an important source for understanding how Renaissance musicians thought about modes.'],
    keyPoints: ['1547, twelve modes.', 'Added Aeolian and Ionian.'],
    related: ['G.4.1'],
  },
  'G.4.6': {
    summary: 'Musica ficta are accidentals that singers added in medieval and Renaissance music without them being written, to avoid tritones and create leading tones at cadences.',
    more: ['Modern editions show them as small accidentals above the staff.', 'The main rules were to avoid the tritone (mi contra fa) and to make cadences stronger by raising the note before the final, creating a leading tone. Singers learned these rules and applied them while reading, so the written music did not show everything they sang.', 'Editors today must decide where ficta applies, and different editions sometimes disagree. For guitarists playing Renaissance lute or vihuela music, tablature sources often show the accidentals that were actually played, which helps reconstruct the practice.'],
    keyPoints: ['Unwritten accidentals.', 'Leading tones at cadences.', 'Avoid tritones.'],
    related: ['G.4.1'],
  },
} satisfies DeepeningMap
