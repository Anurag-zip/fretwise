// The scale catalogue. Intervals are semitones above the root.
// Seven-note scales are spelled automatically (one letter per degree);
// others may pass explicit degree labels where the default would read badly.

export type ScaleFamily =
  | 'Major modes'
  | 'Melodic minor modes'
  | 'Harmonic minor modes'
  | 'Harmonic major modes'
  | 'Double harmonic modes'
  | 'Pentatonic & blues'
  | 'Bebop'
  | 'Symmetric'
  | 'World & exotic'

export interface Scale {
  id: string
  name: string
  aka?: string[]
  family: ScaleFamily
  intervals: number[]
  labels?: string[]
  /** One-line character of the sound. */
  mood: string
  /** Chords / situations it is typically played over. */
  useOver: string
  /** Short explanation of how the scale is built and where it comes from. */
  about: string
}

export const FAMILY_ORDER: ScaleFamily[] = [
  'Major modes',
  'Pentatonic & blues',
  'Melodic minor modes',
  'Harmonic minor modes',
  'Harmonic major modes',
  'Double harmonic modes',
  'Bebop',
  'Symmetric',
  'World & exotic',
]

export const FAMILY_INFO: Record<ScaleFamily, string> = {
  'Major modes':
    'The seven modes of the major scale. Each one starts the same set of notes from a different degree, which changes where the half steps fall and therefore the mood. Learn these first — everything else is described relative to them.',
  'Pentatonic & blues':
    'Five- and six-note scales with no half-step clashes, which is why they sound good over almost anything. The minor pentatonic and blues scale are the backbone of rock, blues and pop lead guitar.',
  'Melodic minor modes':
    'Modes of the "jazz" melodic minor (natural minor with a raised 6th and 7th). They supply the colours jazz players use over altered dominants, half-diminished and Lydian-dominant chords.',
  'Harmonic minor modes':
    'Modes of harmonic minor (natural minor with a raised 7th). The augmented 2nd between ♭6 and 7 gives the classical, neoclassical-metal and Middle-Eastern flavour.',
  'Harmonic major modes':
    'Modes of harmonic major (major scale with a lowered 6th). Less common but very useful for bright-but-dark colours and film-music harmony.',
  'Double harmonic modes':
    'Scales with two augmented 2nds. Strongly associated with Arabic, Byzantine, Indian and Eastern-European music.',
  Bebop:
    'Seven-note scales with one extra chromatic passing tone so that chord tones land on the downbeats when you play running eighth notes.',
  Symmetric:
    'Scales built from a repeating interval pattern, so the same shape repeats up the neck every few frets.',
  'World & exotic':
    'Scales from Japanese, Hungarian, Spanish, Persian, Chinese and other traditions, plus a few "named" exotic scales.',
}

export const SCALES: Scale[] = [
  // ── Major modes ───────────────────────────────────────────
  { id: 'ionian', name: 'Major (Ionian)', aka: ['Ionian', 'Major'], family: 'Major modes', intervals: [0, 2, 4, 5, 7, 9, 11], mood: 'Bright, happy, resolved', useOver: 'Major and maj7 chords (I chord)', about: 'Whole-whole-half-whole-whole-whole-half. The reference scale every other scale is compared to.' },
  { id: 'dorian', name: 'Dorian', family: 'Major modes', intervals: [0, 2, 3, 5, 7, 9, 10], mood: 'Minor but hopeful, funky, soulful', useOver: 'm7 chords, minor vamps (Santana, funk, "So What")', about: '2nd mode of major. A natural minor scale with a raised 6th — that major 6th is the colour note.' },
  { id: 'phrygian', name: 'Phrygian', family: 'Major modes', intervals: [0, 1, 3, 5, 7, 8, 10], mood: 'Dark, Spanish, heavy', useOver: 'Minor chords in metal and flamenco; Em with an F in the riff', about: '3rd mode of major. Natural minor with a ♭2 — the half step above the root gives its menace.' },
  { id: 'lydian', name: 'Lydian', family: 'Major modes', intervals: [0, 2, 4, 6, 7, 9, 11], mood: 'Dreamy, floating, cinematic', useOver: 'maj7(#11) chords, the IV chord of a major key', about: '4th mode of major. A major scale with a raised 4th (#4), the "film score" sound.' },
  { id: 'mixolydian', name: 'Mixolydian', family: 'Major modes', intervals: [0, 2, 4, 5, 7, 9, 10], mood: 'Bluesy major, rock, classic rock', useOver: 'Dominant 7 chords (V chord), rock riffs, blues', about: '5th mode of major. A major scale with a ♭7. Fits a dominant 7th chord exactly.' },
  { id: 'aeolian', name: 'Natural Minor (Aeolian)', aka: ['Aeolian', 'Minor'], family: 'Major modes', intervals: [0, 2, 3, 5, 7, 8, 10], mood: 'Sad, serious, emotional', useOver: 'Minor and m7 chords (vi chord), most minor-key songs', about: '6th mode of major. The relative minor: A minor uses the same notes as C major.' },
  { id: 'locrian', name: 'Locrian', family: 'Major modes', intervals: [0, 1, 3, 5, 6, 8, 10], mood: 'Unstable, tense, unresolved', useOver: 'm7♭5 (half-diminished) chords', about: '7th mode of major. Has a ♭5, so its tonic chord is diminished — rarely used as a home key.' },

  // ── Pentatonic & blues ────────────────────────────────────
  { id: 'minor-pent', name: 'Minor Pentatonic', family: 'Pentatonic & blues', intervals: [0, 3, 5, 7, 10], mood: 'Bluesy, rock, vocal', useOver: 'Minor chords, blues, rock — the first lead scale to learn', about: 'Natural minor with the 2nd and 6th removed: 1 ♭3 4 5 ♭7. No half steps, so it never clashes.' },
  { id: 'major-pent', name: 'Major Pentatonic', family: 'Pentatonic & blues', intervals: [0, 2, 4, 7, 9], mood: 'Sweet, country, open', useOver: 'Major chords, country, pop, major blues', about: 'Major scale without the 4th and 7th: 1 2 3 5 6. Same shapes as minor pentatonic three frets lower.' },
  { id: 'blues', name: 'Blues (minor)', aka: ['Blues scale'], family: 'Pentatonic & blues', intervals: [0, 3, 5, 6, 7, 10], labels: ['1', 'b3', '4', 'b5', '5', 'b7'], mood: 'Gritty, bluesy', useOver: 'Blues, rock, minor and dominant chords', about: 'Minor pentatonic plus the ♭5 "blue note". Use the ♭5 as a passing note, not a resting note.' },
  { id: 'major-blues', name: 'Major Blues', family: 'Pentatonic & blues', intervals: [0, 2, 3, 4, 7, 9], labels: ['1', '2', 'b3', '3', '5', '6'], mood: 'Happy blues, country swing', useOver: 'Major and dominant chords in blues and country', about: 'Major pentatonic plus the ♭3, which you slide or bend into the major 3rd.' },
  { id: 'minor-hex', name: 'Minor Hexatonic', family: 'Pentatonic & blues', intervals: [0, 2, 3, 5, 7, 10], labels: ['1', '2', 'b3', '4', '5', 'b7'], mood: 'Smooth minor, modal', useOver: 'm7 / m9 chords; works for both Dorian and Aeolian contexts', about: 'Minor pentatonic plus the 9th (2). Leaves out the 6th, so it fits Dorian and Aeolian.' },
  { id: 'major-hex', name: 'Major Hexatonic', family: 'Pentatonic & blues', intervals: [0, 2, 4, 5, 7, 9], labels: ['1', '2', '3', '4', '5', '6'], mood: 'Bright, folk', useOver: 'Major and dominant chords (fits Ionian and Mixolydian)', about: 'Major scale without the 7th, so it works over both maj7 and dominant 7 sounds.' },
  { id: 'dominant-pent', name: 'Dominant Pentatonic', family: 'Pentatonic & blues', intervals: [0, 2, 4, 7, 10], labels: ['1', '2', '3', '5', 'b7'], mood: 'Bluesy major, funky', useOver: 'Dominant 7 and 9 chords', about: 'Major pentatonic with the 6th swapped for a ♭7 — outlines a dominant 9 chord.' },
  { id: 'egyptian', name: 'Suspended Pentatonic (Egyptian)', aka: ['Egyptian'], family: 'Pentatonic & blues', intervals: [0, 2, 5, 7, 10], labels: ['1', '2', '4', '5', 'b7'], mood: 'Open, ambiguous, ancient', useOver: '7sus4 chords, drone music', about: 'Has neither a major nor minor 3rd, so it feels suspended.' },
  { id: 'ritsusen', name: 'Ritsusen (Yo)', aka: ['Yo scale'], family: 'Pentatonic & blues', intervals: [0, 2, 5, 7, 9], labels: ['1', '2', '4', '5', '6'], mood: 'Open, Japanese folk', useOver: 'sus chords, folk melodies', about: 'A Japanese folk pentatonic — a mode of the major pentatonic.' },

  // ── Melodic minor modes ───────────────────────────────────
  { id: 'melodic-minor', name: 'Melodic Minor', aka: ['Jazz minor'], family: 'Melodic minor modes', intervals: [0, 2, 3, 5, 7, 9, 11], mood: 'Sophisticated, smooth minor', useOver: 'm(maj7) and m6 chords', about: 'Natural minor with raised 6th and 7th (the ascending classical form, used both ways in jazz).' },
  { id: 'dorian-b2', name: 'Dorian ♭2', aka: ['Phrygian ♮6'], family: 'Melodic minor modes', intervals: [0, 1, 3, 5, 7, 9, 10], mood: 'Dark and exotic', useOver: 'sus4(♭9) chords', about: '2nd mode of melodic minor: Dorian with a ♭2.' },
  { id: 'lydian-aug', name: 'Lydian Augmented', family: 'Melodic minor modes', intervals: [0, 2, 4, 6, 8, 9, 11], mood: 'Bright, futuristic', useOver: 'maj7(#5) chords', about: '3rd mode of melodic minor: Lydian with a raised 5th.' },
  { id: 'lydian-dom', name: 'Lydian Dominant', aka: ['Overtone', 'Acoustic'], family: 'Melodic minor modes', intervals: [0, 2, 4, 6, 7, 9, 10], mood: 'Bright dominant, "Simpsons theme"', useOver: '7(#11) chords, non-resolving dominants, tritone subs', about: '4th mode of melodic minor: Mixolydian with a #4.' },
  { id: 'mixo-b6', name: 'Mixolydian ♭6', aka: ['Aeolian dominant', 'Hindu'], family: 'Melodic minor modes', intervals: [0, 2, 4, 5, 7, 8, 10], mood: 'Bittersweet', useOver: '7(♭13) chords', about: '5th mode of melodic minor: Mixolydian with a ♭6.' },
  { id: 'locrian-nat2', name: 'Locrian ♮2', aka: ['Half-diminished'], family: 'Melodic minor modes', intervals: [0, 2, 3, 5, 6, 8, 10], mood: 'Dark but smoother than Locrian', useOver: 'm7♭5 chords (ii of a minor ii–V–i)', about: '6th mode of melodic minor: Locrian with a natural 2nd.' },
  { id: 'altered', name: 'Altered (Super Locrian)', aka: ['Super Locrian', 'Diminished whole-tone'], family: 'Melodic minor modes', intervals: [0, 1, 3, 4, 6, 8, 10], mood: 'Maximum tension', useOver: '7alt chords (V7 resolving to I) in jazz', about: '7th mode of melodic minor. Contains every alteration: ♭9, #9, #11, ♭13.' },

  // ── Harmonic minor modes ──────────────────────────────────
  { id: 'harmonic-minor', name: 'Harmonic Minor', family: 'Harmonic minor modes', intervals: [0, 2, 3, 5, 7, 8, 11], mood: 'Classical, dramatic, neoclassical', useOver: 'Minor chords with a V7 (E7 → Am); m(maj7)', about: 'Natural minor with a raised 7th, creating a leading tone and an augmented 2nd.' },
  { id: 'locrian-nat6', name: 'Locrian ♮6', family: 'Harmonic minor modes', intervals: [0, 1, 3, 5, 6, 9, 10], mood: 'Tense, dark', useOver: 'm7♭5 chords', about: '2nd mode of harmonic minor.' },
  { id: 'ionian-sharp5', name: 'Ionian #5', aka: ['Augmented major'], family: 'Harmonic minor modes', intervals: [0, 2, 4, 5, 8, 9, 11], mood: 'Bright and strange', useOver: 'maj7(#5) chords', about: '3rd mode of harmonic minor.' },
  { id: 'dorian-sharp4', name: 'Dorian #4', aka: ['Ukrainian Dorian', 'Romanian minor'], family: 'Harmonic minor modes', intervals: [0, 2, 3, 6, 7, 9, 10], mood: 'Eastern-European, klezmer', useOver: 'm7(#11) chords', about: '4th mode of harmonic minor.' },
  { id: 'phrygian-dom', name: 'Phrygian Dominant', aka: ['Spanish Phrygian', 'Freygish'], family: 'Harmonic minor modes', intervals: [0, 1, 4, 5, 7, 8, 10], mood: 'Flamenco, Middle-Eastern, metal', useOver: 'The V7 chord in a minor key (E7 in A minor)', about: '5th mode of harmonic minor: Phrygian with a major 3rd.' },
  { id: 'lydian-sharp2', name: 'Lydian #2', family: 'Harmonic minor modes', intervals: [0, 3, 4, 6, 7, 9, 11], mood: 'Exotic bright', useOver: 'maj7(#9,#11) colours', about: '6th mode of harmonic minor.' },
  { id: 'ultralocrian', name: 'Ultralocrian', aka: ['Super Locrian 𝄫7'], family: 'Harmonic minor modes', intervals: [0, 1, 3, 4, 6, 8, 9], mood: 'Very dark, diminished', useOver: 'dim7 chords', about: '7th mode of harmonic minor.' },

  // ── Harmonic major modes ──────────────────────────────────
  { id: 'harmonic-major', name: 'Harmonic Major', family: 'Harmonic major modes', intervals: [0, 2, 4, 5, 7, 8, 11], mood: 'Bright with a dark twist', useOver: 'maj7 chords moving to minor iv', about: 'Major scale with a ♭6.' },
  { id: 'dorian-b5', name: 'Dorian ♭5', family: 'Harmonic major modes', intervals: [0, 2, 3, 5, 6, 9, 10], mood: 'Dark Dorian', useOver: 'm7♭5 chords', about: '2nd mode of harmonic major.' },
  { id: 'phrygian-b4', name: 'Phrygian ♭4', family: 'Harmonic major modes', intervals: [0, 1, 3, 4, 7, 8, 10], mood: 'Dark, ambiguous third', useOver: 'Altered sounds over minor/major', about: '3rd mode of harmonic major.' },
  { id: 'lydian-b3', name: 'Lydian ♭3', aka: ['Melodic minor #4'], family: 'Harmonic major modes', intervals: [0, 2, 3, 6, 7, 9, 11], mood: 'Mysterious minor', useOver: 'm(maj7#11) chords', about: '4th mode of harmonic major.' },
  { id: 'mixo-b2', name: 'Mixolydian ♭2', family: 'Harmonic major modes', intervals: [0, 1, 4, 5, 7, 9, 10], mood: 'Exotic dominant', useOver: '7(♭9) chords', about: '5th mode of harmonic major.' },
  { id: 'lydian-aug-sharp2', name: 'Lydian Augmented #2', family: 'Harmonic major modes', intervals: [0, 3, 4, 6, 8, 9, 11], mood: 'Very bright, unusual', useOver: 'maj7(#5) colour', about: '6th mode of harmonic major.' },
  { id: 'locrian-bb7', name: 'Locrian 𝄫7', family: 'Harmonic major modes', intervals: [0, 1, 3, 5, 6, 8, 9], mood: 'Diminished, dark', useOver: 'dim7 chords', about: '7th mode of harmonic major.' },

  // ── Double harmonic modes ─────────────────────────────────
  { id: 'double-harmonic', name: 'Double Harmonic Major', aka: ['Byzantine', 'Arabic', 'Gypsy major'], family: 'Double harmonic modes', intervals: [0, 1, 4, 5, 7, 8, 11], mood: 'Middle-Eastern, snake-charmer', useOver: 'Major and maj7 chords for exotic colour', about: 'Two augmented 2nds (♭2→3 and ♭6→7). Famous from "Misirlou".' },
  { id: 'lydian-sharp2-sharp6', name: 'Lydian #2 #6', family: 'Double harmonic modes', intervals: [0, 3, 4, 6, 7, 10, 11], mood: 'Exotic, bright', useOver: 'Experimental major colour', about: '2nd mode of double harmonic major.' },
  { id: 'ultraphrygian', name: 'Ultraphrygian', family: 'Double harmonic modes', intervals: [0, 1, 3, 4, 7, 8, 9], mood: 'Dark, exotic', useOver: 'Experimental minor/diminished colour', about: '3rd mode of double harmonic major.' },
  { id: 'hungarian-minor', name: 'Hungarian Minor', aka: ['Double harmonic minor', 'Gypsy minor'], family: 'Double harmonic modes', intervals: [0, 2, 3, 6, 7, 8, 11], mood: 'Dramatic, gypsy, dark', useOver: 'm(maj7) chords, neoclassical metal', about: '4th mode of double harmonic: harmonic minor with a #4.' },
  { id: 'oriental', name: 'Oriental', family: 'Double harmonic modes', intervals: [0, 1, 4, 5, 6, 9, 10], mood: 'Exotic dominant', useOver: '7(♭5) colour', about: '5th mode of double harmonic major.' },
  { id: 'ionian-sharp2-sharp5', name: 'Ionian #2 #5', family: 'Double harmonic modes', intervals: [0, 3, 4, 5, 8, 9, 11], mood: 'Bright and unusual', useOver: 'Experimental', about: '6th mode of double harmonic major.' },
  { id: 'locrian-bb3-bb7', name: 'Locrian 𝄫3 𝄫7', family: 'Double harmonic modes', intervals: [0, 1, 2, 5, 6, 8, 9], mood: 'Very dark, clustered', useOver: 'Experimental', about: '7th mode of double harmonic major.' },

  // ── Bebop ─────────────────────────────────────────────────
  { id: 'bebop-dominant', name: 'Bebop Dominant', family: 'Bebop', intervals: [0, 2, 4, 5, 7, 9, 10, 11], labels: ['1', '2', '3', '4', '5', '6', 'b7', '7'], mood: 'Swinging jazz', useOver: 'Dominant 7 chords', about: 'Mixolydian plus a passing major 7th.' },
  { id: 'bebop-major', name: 'Bebop Major', family: 'Bebop', intervals: [0, 2, 4, 5, 7, 8, 9, 11], labels: ['1', '2', '3', '4', '5', '#5', '6', '7'], mood: 'Swinging major', useOver: 'Major 6 and maj7 chords', about: 'Major scale plus a passing #5.' },
  { id: 'bebop-dorian', name: 'Bebop Dorian', aka: ['Bebop minor'], family: 'Bebop', intervals: [0, 2, 3, 4, 5, 7, 9, 10], labels: ['1', '2', 'b3', '3', '4', '5', '6', 'b7'], mood: 'Swinging minor', useOver: 'm7 chords', about: 'Dorian plus a passing major 3rd.' },
  { id: 'bebop-melodic-minor', name: 'Bebop Melodic Minor', family: 'Bebop', intervals: [0, 2, 3, 5, 7, 8, 9, 11], labels: ['1', '2', 'b3', '4', '5', '#5', '6', '7'], mood: 'Swinging, sophisticated minor', useOver: 'm6 and m(maj7) chords', about: 'Melodic minor plus a passing #5.' },

  // ── Symmetric ─────────────────────────────────────────────
  { id: 'whole-tone', name: 'Whole Tone', family: 'Symmetric', intervals: [0, 2, 4, 6, 8, 10], labels: ['1', '2', '3', '#4', '#5', 'b7'], mood: 'Dreamy, unresolved, "dream sequence"', useOver: '7(#5) / aug7 chords', about: 'Six whole steps. Only two different whole-tone scales exist; the shape repeats every 2 frets.' },
  { id: 'dim-wh', name: 'Diminished (Whole–Half)', family: 'Symmetric', intervals: [0, 2, 3, 5, 6, 8, 9, 11], labels: ['1', '2', 'b3', '4', 'b5', '#5', '6', '7'], mood: 'Tense, mysterious', useOver: 'dim7 chords', about: 'Alternating whole and half steps. The pattern repeats every 3 frets.' },
  { id: 'dim-hw', name: 'Dominant Diminished (Half–Whole)', family: 'Symmetric', intervals: [0, 1, 3, 4, 6, 7, 9, 10], labels: ['1', 'b2', '#2', '3', '#4', '5', '6', 'b7'], mood: 'Jazzy tension', useOver: '7(♭9) and 13(♭9) chords', about: 'Alternating half and whole steps. Gives ♭9, #9, #11 and 13 over a dominant chord.' },
  { id: 'augmented', name: 'Augmented', family: 'Symmetric', intervals: [0, 3, 4, 7, 8, 11], labels: ['1', '#2', '3', '5', '#5', '7'], mood: 'Floating, modern jazz', useOver: 'maj7(#5) chords', about: 'Alternating minor 3rds and half steps — two interlocking augmented triads.' },
  { id: 'tritone', name: 'Tritone Scale', family: 'Symmetric', intervals: [0, 1, 4, 6, 7, 10], labels: ['1', 'b2', '3', 'b5', '5', 'b7'], mood: 'Dark dominant', useOver: '7(♭9,♭5) chords', about: 'Two major triads a tritone apart combined.' },
  { id: 'prometheus', name: 'Prometheus', family: 'Symmetric', intervals: [0, 2, 4, 6, 9, 10], labels: ['1', '2', '3', '#4', '6', 'b7'], mood: 'Mystic', useOver: '9(#11) chords', about: 'Scriabin\'s "mystic chord" laid out as a scale.' },
  { id: 'chromatic', name: 'Chromatic', family: 'Symmetric', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], labels: ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'], mood: 'Every note', useOver: 'Passing tones, finger exercises', about: 'All twelve notes. Great for warm-up and finger-independence drills.' },

  // ── World & exotic ────────────────────────────────────────
  { id: 'hungarian-major', name: 'Hungarian Major', family: 'World & exotic', intervals: [0, 3, 4, 6, 7, 9, 10], mood: 'Exotic dominant', useOver: '7(#9) chords', about: 'Has an augmented 2nd and #4 — sounds major and dominant at once.' },
  { id: 'gypsy', name: 'Hungarian Gypsy', family: 'World & exotic', intervals: [0, 2, 3, 6, 7, 8, 10], mood: 'Gypsy, dark', useOver: 'Minor chords', about: 'Natural minor with a #4.' },
  { id: 'neapolitan-major', name: 'Neapolitan Major', family: 'World & exotic', intervals: [0, 1, 3, 5, 7, 9, 11], mood: 'Dark start, bright end', useOver: 'm(maj7) with ♭9', about: 'Melodic minor with a ♭2.' },
  { id: 'neapolitan-minor', name: 'Neapolitan Minor', family: 'World & exotic', intervals: [0, 1, 3, 5, 7, 8, 11], mood: 'Dramatic, operatic', useOver: 'Minor with Neapolitan ♭II chord', about: 'Harmonic minor with a ♭2.' },
  { id: 'enigmatic', name: 'Enigmatic', family: 'World & exotic', intervals: [0, 1, 4, 6, 8, 10, 11], mood: 'Strange, puzzling', useOver: 'Experimental', about: 'Verdi\'s "scala enigmatica".' },
  { id: 'persian', name: 'Persian', family: 'World & exotic', intervals: [0, 1, 4, 5, 6, 8, 11], mood: 'Persian, intense', useOver: 'Exotic major colour', about: 'Double harmonic with a ♭5.' },
  { id: 'arabian', name: 'Arabian (Major Locrian)', aka: ['Major Locrian'], family: 'World & exotic', intervals: [0, 2, 4, 5, 6, 8, 10], mood: 'Exotic, whole-tone flavoured', useOver: '7(♭5,♭13) chords', about: 'Major lower half, Locrian upper half.' },
  { id: 'spanish-8', name: 'Spanish 8-tone', aka: ['Spanish Phrygian'], family: 'World & exotic', intervals: [0, 1, 3, 4, 5, 6, 8, 10], labels: ['1', 'b2', '#2', '3', '4', 'b5', 'b6', 'b7'], mood: 'Flamenco', useOver: 'Phrygian / flamenco progressions', about: 'Phrygian with both minor and major 3rd plus ♭5.' },
  { id: 'hirajoshi', name: 'Hirajoshi', family: 'World & exotic', intervals: [0, 2, 3, 7, 8], labels: ['1', '2', 'b3', '5', 'b6'], mood: 'Japanese, melancholy', useOver: 'Minor chords', about: 'A Japanese pentatonic used for the koto.' },
  { id: 'in-sen', name: 'In Sen', family: 'World & exotic', intervals: [0, 1, 5, 7, 10], labels: ['1', 'b2', '4', '5', 'b7'], mood: 'Japanese, sparse', useOver: 'sus4 and m7 chords', about: 'Japanese pentatonic, popular for atmospheric metal.' },
  { id: 'iwato', name: 'Iwato', family: 'World & exotic', intervals: [0, 1, 5, 6, 10], labels: ['1', 'b2', '4', 'b5', 'b7'], mood: 'Dark Japanese', useOver: 'm7♭5 chords', about: 'Japanese pentatonic with a ♭2 and ♭5.' },
  { id: 'kumoi', name: 'Kumoi', family: 'World & exotic', intervals: [0, 2, 3, 7, 9], labels: ['1', '2', 'b3', '5', '6'], mood: 'Gentle Japanese minor', useOver: 'm6 chords', about: 'Japanese pentatonic — melodic minor without 4th and 7th.' },
  { id: 'japanese', name: 'Japanese (In)', family: 'World & exotic', intervals: [0, 1, 5, 7, 8], labels: ['1', 'b2', '4', '5', 'b6'], mood: 'Mournful, Japanese', useOver: 'Minor / Phrygian contexts', about: 'The "In" scale of Japanese traditional music.' },
  { id: 'pelog', name: 'Pelog', aka: ['Balinese'], family: 'World & exotic', intervals: [0, 1, 3, 7, 8], labels: ['1', 'b2', 'b3', '5', 'b6'], mood: 'Gamelan, Indonesian', useOver: 'Minor / Phrygian contexts', about: 'A Western approximation of the Indonesian gamelan scale.' },
  { id: 'chinese', name: 'Chinese', family: 'World & exotic', intervals: [0, 4, 6, 7, 11], labels: ['1', '3', '#4', '5', '7'], mood: 'Bright, oriental', useOver: 'maj7(#11) chords', about: 'Lydian pentatonic.' },
  { id: 'leading-whole-tone', name: 'Leading Whole Tone', family: 'World & exotic', intervals: [0, 2, 4, 6, 8, 10, 11], mood: 'Dreamy, rising', useOver: 'Experimental', about: 'Whole tone scale plus a leading tone.' },
]

export const scaleById = (id: string) => SCALES.find((s) => s.id === id) ?? SCALES[0]
