import type { DeepeningMap } from '../explanations'

// Section F · Scales: deep lessons (merged on top of explanations/F.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })

export default {
  // ── F.1 Foundations ─────────────────────────────────────────
  'F.1.1': {
    summary: 'A scale is a set of notes arranged in order of pitch, defined by its pattern of intervals from a starting note (the tonic). It is the palette a melody or a key draws its notes from.',
    more: [
      'The same pattern can start on any of the 12 notes: C major and E major sound alike, only higher or lower. Scales differ in how many notes they have (5 = pentatonic, 7 = heptatonic, 8 = octatonic) and in the order of whole and half steps, which gives each its colour.',
      'For guitarists, a scale is a sound first and a fretboard shape second. Learn shapes to find the notes, but always hear the scale against a drone or backing chord so you know what each note feels like.',
    ],
    keyPoints: ['A pattern of intervals from a tonic.', 'Movable to any root.', 'Sound first, shape second.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['1', '2', '3', '4', '5', '6', '7', '8'], caption: 'The C major scale and its step pattern.' }],
    related: ['F.1.2', 'F.1.3', 'F.2.1'],
    links: [sc('ionian', 'C', 'C major on the fretboard')],
  },
  'F.1.2': {
    summary: 'Each scale degree has a number and a name: 1 tonic, 2 supertonic, 3 mediant, 4 subdominant, 5 dominant, 6 submediant, 7 leading tone (or subtonic if a whole step below the tonic).',
    more: [
      'The names describe positions: the dominant is a 5th above the tonic, the subdominant a 5th below; the mediant is halfway between tonic and dominant, the submediant halfway between tonic and subdominant (going down). Chords built on these degrees take the same names.',
    ],
    keyPoints: ['1 tonic, 4 subdominant, 5 dominant.', '7 leading tone (half step below) or subtonic (whole step).', 'Chords share the names.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['Tonic', 'Supertonic', 'Mediant', 'Subdominant', 'Dominant', 'Submediant', 'Leading tone', 'Tonic'], caption: 'Scale-degree names in C major.' }],
    related: ['F.1.4', 'F.6.8'],
  },
  'F.1.3': {
    summary: 'A scale formula is its step pattern (W W H W W W H for major) or its degrees compared with major (1 2 ♭3 4 5 ♭6 ♭7 for natural minor). With a formula you can build the scale on any root.',
    more: [
      'Degree formulas are the most practical: they show how a scale differs from major. Dorian = 1 2 ♭3 4 5 6 ♭7 (natural minor with a natural 6). Use the alphabet first (one letter per degree), then adjust accidentals.',
    ],
    keyPoints: ['Step formula: W/H pattern.', 'Degree formula: compared with major.', 'Letters first, then accidentals.'],
    diagrams: [{ type: 'table', head: ['Scale', 'Steps', 'Degrees'], rows: [['Major', 'W W H W W W H', '1 2 3 4 5 6 7'], ['Natural minor', 'W H W W H W W', '1 2 ♭3 4 5 ♭6 ♭7'], ['Harmonic minor', 'W H W W H W+H H', '1 2 ♭3 4 5 ♭6 7'], ['Major pentatonic', 'W W W+H W W+H', '1 2 3 5 6'], ['Minor pentatonic', 'W+H W W W+H W', '1 ♭3 4 5 ♭7']], caption: 'Scale formulas.' }],
    related: ['F.1.6', 'F.2.1'],
  },
  'F.1.4': {
    summary: 'The tonic is home; the dominant (5th) is the strongest pull back home; the leading tone (7th, a half step below the tonic) leans hard upward into it.',
    more: [
      'These three notes define tonality: the V chord contains the leading tone and resolves to I. Natural minor has no leading tone (its 7th is a whole step below), which is why harmonic minor raises it.',
    ],
    keyPoints: ['Tonic = rest.', 'Dominant = pull home.', 'Leading tone → tonic, a half step up.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['G4+B4+D5', 'G4+C5+E5'], labels: ['V (G)', 'I (C)'], caption: 'The leading tone B rises to C as G resolves to C.' }],
    related: ['F.1.2', 'F.6.8', 'F.2.3'],
  },
  'F.1.5': {
    summary: 'A tetrachord is four notes spanning a perfect 4th. The major scale is two identical tetrachords (W W H) joined by a whole step.',
    more: [
      'C–D–E–F + G–A–B–C. Because the upper tetrachord of C major (G A B C) is the lower one of G major, keys related by a 5th share half their notes; that is the logic of the circle of fifths. Greek theory built its scales from tetrachords.',
    ],
    keyPoints: ['4 notes in a P4.', 'Major = W W H + W + W W H.', 'Explains the circle of fifths.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['T1', 'T1', 'T1', 'T1', 'T2', 'T2', 'T2', 'T2'], caption: 'Two tetrachords (T1, T2) joined by a whole step.' }],
    related: ['F.2.1'],
    links: [{ label: 'Circle of fifths', to: '/circle' }],
  },
  'F.1.6': {
    summary: 'Spell scales with one letter per degree: F major is F G A B♭ C D E (not A♯), and never mix sharps and flats in a major or natural minor scale.',
    more: [
      'Write the seven letters from the root, then add accidentals to fit the formula. This keeps chords readable (F major’s IV is B♭, not A♯) and matches key signatures.',
    ],
    keyPoints: ['Seven letters, one each.', 'Then accidentals.', 'Major keys never mix ♯ and ♭.'],
    related: ['B.1.14', 'F.1.3'],
  },

  // ── F.2 Major and minor ─────────────────────────────────────
  'F.2.1': {
    summary: 'The major scale (Ionian) is W W H W W W H: bright, stable and the reference for all other scales and chords in Western music.',
    more: [
      'Its triads are I ii iii IV V vi vii°, the foundation of most pop and folk harmony. On guitar, learn it in the CAGED shapes or 3-notes-per-string, and practise in thirds and sequences, not just up and down.',
    ],
    keyPoints: ['W W H W W W H.', 'Reference for all degree formulas.', 'Triads: I ii iii IV V vi vii°.'],
    diagrams: [{ type: 'scale', scale: 'ionian', root: 'G', box: 0, caption: 'G major, one position.' }, { type: 'scale', scale: 'ionian', root: 'G', box: 0, nps3: true, caption: 'G major, three notes per string.' }],
    related: ['F.2.2', 'F.6.7', 'F.1.3'],
    links: [sc('ionian', 'G', 'Major scale on the fretboard')],
  },
  'F.2.2': {
    summary: 'The natural minor scale (Aeolian) is W H W W H W W, or 1 2 ♭3 4 5 ♭6 ♭7: darker, the basis of minor keys in rock and pop.',
    more: [
      'A natural minor has the same notes as C major, starting from A. Its chords are i ii° III iv v VI VII. Rock uses it constantly: i–VI–VII (Am–F–G) is a classic.',
    ],
    keyPoints: ['1 2 ♭3 4 5 ♭6 ♭7.', 'Same notes as its relative major.', 'Chords i ii° III iv v VI VII.'],
    diagrams: [{ type: 'scale', scale: 'aeolian', root: 'A', box: 0, caption: 'A natural minor.' }],
    related: ['F.2.3', 'F.2.5'],
    links: [sc('aeolian', 'A', 'Natural minor on the fretboard')],
  },
  'F.2.3': {
    summary: 'Harmonic minor raises the 7th of natural minor (1 2 ♭3 4 5 ♭6 7) to create a leading tone and a major V chord. The gap ♭6–7 (augmented 2nd) gives its exotic sound.',
    more: [
      'In A minor: G♯ instead of G gives E major (V) and E7, which resolve strongly to Am. Neoclassical metal uses it heavily, especially its 5th mode, Phrygian dominant.',
    ],
    keyPoints: ['Natural minor + raised 7.', 'Major V chord.', 'Augmented 2nd between ♭6 and 7.'],
    diagrams: [{ type: 'steps', notes: ['A', 'B', 'C', 'D', 'E', 'F', 'G#', 'A'], steps: ['W', 'H', 'W', 'W', 'H', 'W+H', 'H'], caption: 'A harmonic minor.' }, { type: 'scale', scale: 'harmonic-minor', root: 'A', box: 0, caption: 'A harmonic minor on the fretboard.' }],
    related: ['F.2.4', 'F.5.1'],
    links: [sc('harmonic-minor', 'A', 'Harmonic minor on the fretboard')],
  },
  'F.2.4': {
    summary: 'Melodic minor raises both the 6th and 7th (1 2 ♭3 4 5 6 7). Classically it uses natural minor on the way down; in jazz it stays the same both ways.',
    more: [
      'Jazz melodic minor ("jazz minor") is a parent scale whose modes include Lydian dominant and the altered scale. Over a minor-major 7th chord, or as a bright minor sound, it is very useful.',
    ],
    keyPoints: ['Raised 6 and 7.', 'Classical: natural minor descending.', 'Jazz: same both ways; parent of altered and Lydian dominant.'],
    diagrams: [{ type: 'steps', notes: ['A', 'B', 'C', 'D', 'E', 'F#', 'G#', 'A'], steps: ['W', 'H', 'W', 'W', 'W', 'W', 'H'], caption: 'A melodic minor (ascending).' }],
    related: ['F.2.3', 'F.5.11', 'F.5.12'],
    links: [sc('melodic-minor', 'A', 'Melodic minor on the fretboard')],
  },
  'F.2.5': {
    summary: 'Relative major and minor keys share the same notes and key signature: the relative minor starts on the 6th degree of the major (C major ↔ A minor).',
    more: [
      'Find the relative minor three semitones (a minor 3rd) below the major tonic. On guitar, the minor pentatonic box 1 at fret 5 (A minor) is also C major pentatonic: same shape, different home note.',
    ],
    keyPoints: ['Same notes, different tonic.', 'Minor 3rd below the major tonic.', 'Same key signature.'],
    diagrams: [{ type: 'circle', highlight: ['C', 'Am'], caption: 'C major and A minor share a place on the circle.' }],
    related: ['F.2.6', 'F.2.2'],
    links: [{ label: 'Circle of fifths', to: '/circle' }],
  },
  'F.2.6': {
    summary: 'Parallel major and minor keys share the same tonic but different notes: C major and C minor. Borrowing between them is a powerful colour (modal mixture).',
    more: [
      'C minor has E♭, A♭ and B♭. Borrowing the ♭VI (A♭) or iv (Fm) into C major gives the bittersweet sound of countless rock and pop songs.',
    ],
    keyPoints: ['Same tonic, different scale.', 'C minor = C major with ♭3 ♭6 ♭7.', 'Basis of borrowed chords.'],
    related: ['F.2.5'],
    links: [{ label: 'Borrowed chords in the progression builder', to: '/progressions' }],
  },

  // ── F.3 Pentatonic and blues ────────────────────────────────
  'F.3.1': {
    summary: 'The major pentatonic is the major scale without the 4th and 7th (1 2 3 5 6). With no half steps, every note sounds good over the major chord.',
    more: [
      'It sounds open and sweet: country, folk and Southern rock lean on it. The same shape as minor pentatonic, three frets lower for the same key (G major pentatonic = E minor pentatonic notes).',
    ],
    keyPoints: ['1 2 3 5 6.', 'No half steps.', 'Same notes as the relative minor pentatonic.'],
    diagrams: [{ type: 'scale', scale: 'major-pent', root: 'G', box: 0, caption: 'G major pentatonic.' }],
    related: ['F.3.2', 'F.3.4', 'F.3.8'],
    links: [sc('major-pent', 'G', 'Major pentatonic on the fretboard'), { label: 'Pentatonic licks', to: '/solos?tab=library' }],
  },
  'F.3.2': {
    summary: 'The minor pentatonic (1 ♭3 4 5 ♭7) is the most-used guitar scale in rock and blues. Its first box shape is the first scale most guitarists learn.',
    more: [
      'Five shapes cover the neck; box 1 starts on the root on the low E string. Bends from 4 to 5 and from ♭7 to the root are its classic moves. Over a major blues, the ♭3 against the major chord gives the bluesy tension.',
    ],
    keyPoints: ['1 ♭3 4 5 ♭7.', 'Five boxes.', 'Classic bends: 4→5, ♭7→1.'],
    diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic, box 1 (fret 5).' }, { type: 'scale', scale: 'minor-pent', root: 'A', box: 1, caption: 'Box 2.' }],
    related: ['F.3.3', 'F.3.8', 'F.3.1'],
    links: [sc('minor-pent', 'A', 'Minor pentatonic on the fretboard'), { label: 'Jam over a backing track', to: '/solos?tab=jam' }],
  },
  'F.3.3': {
    summary: 'The blues scale adds the ♭5 ("blue note") to the minor pentatonic: 1 ♭3 4 ♭5 5 ♭7.',
    more: [
      'Use the ♭5 as a passing note between 4 and 5, not a place to rest. It is the sound of blues, rock and jazz licks.',
    ],
    keyPoints: ['Minor pentatonic + ♭5.', 'Pass through the ♭5.'],
    diagrams: [{ type: 'scale', scale: 'blues', root: 'A', box: 0, caption: 'A blues scale.' }],
    related: ['F.3.2', 'F.3.4', 'F.3.12'],
    links: [sc('blues', 'A', 'Blues scale on the fretboard'), { label: 'Blues backing track', to: '/solos?tab=jam' }],
  },
  'F.3.4': {
    summary: 'The major blues scale adds the ♭3 to the major pentatonic: 1 2 ♭3 3 5 6. The ♭3→3 slide is its signature.',
    more: [
      'Great for country, rockabilly and major blues. Mix it with the minor blues scale for the classic B.B. King sound (F.3.12).',
    ],
    keyPoints: ['Major pentatonic + ♭3.', 'Slide or hammer ♭3→3.'],
    diagrams: [{ type: 'scale', scale: 'major-blues', root: 'A', box: 0, caption: 'A major blues scale.' }],
    related: ['F.3.1', 'F.3.12'],
    links: [sc('major-blues', 'A', 'Major blues on the fretboard')],
  },
  'F.3.5': {
    summary: 'Japanese pentatonics include half steps, giving a distinctive sound: In (1 ♭2 4 5 ♭6), Yo (1 2 4 5 6), Hirajoshi (1 2 ♭3 5 ♭6), Iwato (1 ♭2 4 ♭5 ♭7), Kumoi (1 2 ♭3 5 6).',
    more: [
      'They come from koto tunings and traditional Japanese music; metal and film composers use them for an "Eastern" colour. Hirajoshi over a minor chord is an easy way in.',
    ],
    keyPoints: ['Pentatonics with half steps.', 'From koto tunings.', 'Hirajoshi: 1 2 ♭3 5 ♭6.'],
    diagrams: [{ type: 'scale', scale: 'hirajoshi', root: 'A', box: 0, caption: 'A Hirajoshi.' }],
    related: ['F.3.8', 'F.6.4'],
    links: [sc('hirajoshi', 'A', 'Hirajoshi'), sc('in-sen', 'A', 'In-sen'), sc('iwato', 'A', 'Iwato'), sc('kumoi', 'A', 'Kumoi')],
  },
  'F.3.6': {
    summary: 'The Egyptian (suspended) pentatonic is 1 2 4 5 ♭7: no 3rd, so it is neither major nor minor. It is the 2nd mode of the major pentatonic.',
    more: [
      'It fits sus chords and modal vamps well. On guitar it is box 2 of the minor pentatonic played from its own root.',
    ],
    keyPoints: ['1 2 4 5 ♭7.', 'No 3rd.', 'Fits sus chords.'],
    diagrams: [{ type: 'scale', scale: 'egyptian', root: 'D', box: 0, caption: 'D Egyptian pentatonic.' }],
    related: ['F.3.8'],
    links: [sc('egyptian', 'D', 'Egyptian pentatonic')],
  },
  'F.3.7': {
    summary: 'The dominant pentatonic is 1 2 3 5 ♭7: major pentatonic with the 6 replaced by ♭7. It outlines a dominant 9th chord.',
    more: [
      'Perfect over dominant 7th chords in blues, funk and jazz: it contains the 3 and ♭7 (the chord’s defining tritone) plus the 9.', 'Because it lacks the 4th, the dominant pentatonic avoids the one note that clashes with the 3rd of a dominant chord. Every note is a chord tone or the 9th, so it sounds “inside” even when played fast. Jazz players often use it to outline a dominant chord melodically.', 'On guitar, start from a major pentatonic shape and move the 6th up one fret to the ♭7. Over an A7 vamp, play A B C♯ E G in one position and resolve phrases to C♯ or G. It also works a whole step up from a minor chord’s root for a Dorian-flavoured sound.'],
    keyPoints: ['1 2 3 5 ♭7.', 'Outlines a 9 chord.', 'Great over dominants.'],
    diagrams: [{ type: 'scale', scale: 'dominant-pent', root: 'A', box: 0, caption: 'A dominant pentatonic.' }],
    related: ['F.3.1', 'F.3.12'],
    links: [sc('dominant-pent', 'A', 'Dominant pentatonic')],
  },
  'F.3.8': {
    summary: 'The major pentatonic has five modes: major pentatonic (1), Egyptian/suspended (2), Blues minor / Man Gong (3), Ritsusen / Yo (4) and minor pentatonic (5).',
    more: [
      'They are the same five notes started from each note, which is why the five pentatonic boxes connect across the neck. Each has a different home note and colour.',
    ],
    keyPoints: ['Five rotations of one set.', 'Major and minor pentatonic are modes 1 and 5.', 'Five boxes = five modes’ starting points.'],
    diagrams: [{ type: 'table', head: ['Mode', 'Degrees', 'From C D E G A'], rows: [['1 Major pentatonic', '1 2 3 5 6', 'C'], ['2 Egyptian', '1 2 4 5 ♭7', 'D'], ['3 Man Gong', '1 ♭3 4 ♭6 ♭7', 'E'], ['4 Ritsusen (Yo)', '1 2 4 5 6', 'G'], ['5 Minor pentatonic', '1 ♭3 4 5 ♭7', 'A']], caption: 'The five pentatonic modes.' }],
    related: ['F.3.1', 'F.3.2', 'F.6.1'],
  },
  'F.3.9': {
    summary: 'Minor 6 pentatonic (1 ♭3 4 5 6) swaps the ♭7 for a natural 6: a Dorian flavour. Minor ♭6 pentatonic (1 ♭3 4 5 ♭6) has an Aeolian, darker flavour.',
    more: [
      'They are useful over m6 chords and to imply Dorian or Aeolian without all seven notes.', 'These scales are small enough to be easy to finger but colourful enough to imply a full mode. The minor 6 pentatonic contains the major 6th that defines Dorian, while the minor ♭6 pentatonic contains the ♭6 that defines Aeolian, so swapping one note changes the whole mood.', 'On guitar, take the minor pentatonic box and replace each ♭7 with the note one fret lower (the 6). Over an Am6 or a Dorian vamp, it sounds smooth and sophisticated. Use the ♭6 version over an Am–F progression, where the F chord contains the ♭6.'],
    keyPoints: ['m6 pentatonic = Dorian colour.', 'm♭6 pentatonic = Aeolian colour.'],
    related: ['F.3.2', 'G.1.2'],
  },
  'F.3.10': {
    summary: 'Many Indian ragas are pentatonic: Bhupali (Sa Re Ga Pa Dha, like major pentatonic), Durga (Sa Re Ma Pa Dha), Malkauns (Sa ga Ma dha ni, 1 ♭3 4 ♭6 ♭7).',
    more: [
      'A raga is more than a scale: it has characteristic phrases, emphasised notes, ornaments and a mood or time of day. See Section AA for more.',
    ],
    keyPoints: ['Bhupali = major pentatonic.', 'Malkauns = 1 ♭3 4 ♭6 ♭7.', 'Ragas include phrases and mood.'],
    related: ['B.1.11', 'F.3.8'],
  },
  'F.3.11': {
    summary: 'Hexatonic scales have six notes. Major hexatonic = 1 2 3 4 5 6 (major without the 7); minor hexatonic = 1 2 ♭3 4 5 ♭7 (Dorian/Aeolian without the 6).',
    more: [
      'They avoid the most "loaded" note so they fit more chords. Minor hexatonic is a favourite of rock players to extend minor pentatonic with the 2.',
    ],
    keyPoints: ['Six notes.', 'Leave out one ambiguous degree.', 'Minor hexatonic = pentatonic + 2.'],
    diagrams: [{ type: 'scale', scale: 'minor-hex', root: 'A', box: 0, caption: 'A minor hexatonic.' }],
    related: ['F.3.2', 'F.6.5'],
    links: [sc('minor-hex', 'A', 'Minor hexatonic'), sc('major-hex', 'C', 'Major hexatonic')],
  },
  'F.3.12': {
    summary: 'The "Mixo-blues" scale combines major and minor blues: 1 2 ♭3 3 4 ♭5 5 6 ♭7. It is the full blues vocabulary over a dominant chord.',
    more: [
      'Think of it as a menu: rest on 1, 3, 5, ♭7; use ♭3, ♭5 and 2 as passing tones and bend targets. Players like B.B. King and Eric Clapton mix both pentatonic sounds freely.', 'This scale is not a formal scale in the textbooks; it is a practical way of seeing all the notes blues players use. The key is in the phrasing: minor 3rds are often bent slightly towards major, the ♭5 is a passing tone, and phrases resolve to chord tones.', 'Practise by playing major pentatonic over the I chord of a blues and minor pentatonic over the IV chord, then mixing them within one phrase. The ♭3-to-3 movement (a hammer-on or small bend) is the signature sound. The Riffs & Solos library contains licks that use this mix.'],
    keyPoints: ['Major + minor blues.', 'Rest on chord tones.', 'Bluesy passing tones.'],
    related: ['F.3.3', 'F.3.4', 'F.3.7'],
    links: [{ label: 'Blues jam', to: '/solos?tab=jam' }],
  },

  // ── F.4 Symmetric scales ────────────────────────────────────
  'F.4.1': {
    summary: 'The chromatic scale contains all twelve semitones. It is used for passing notes, runs and as a technical exercise.',
    more: ['Every scale is a subset of it. On guitar, one finger per fret across the strings (shifting one fret at the B string or using a 5-fret span).', 'In notation, chromatic notes are written with accidentals, and their spelling depends on direction: sharps usually when rising, flats when falling. This keeps each note’s function clear and avoids too many naturals in the score.', 'For technique, the chromatic scale is the classic warm-up because it uses all four fingers equally. Play one finger per fret, four notes per string, alternate picking, slowly with a metronome. Musically, use chromatic notes sparingly as passing or approach tones between scale notes.'],
    keyPoints: ['All 12 notes.', 'Passing and approach tones.', 'Technique builder.'],
    diagrams: [{ type: 'scale', scale: 'chromatic', root: 'A', box: 0, caption: 'Chromatic scale from A.' }],
    related: ['B.1.6', 'F.6.9'],
    links: [{ label: 'Chromatic exercises', to: '/practice' }],
  },
  'F.4.2': {
    summary: 'The whole-tone scale is six notes all a whole step apart (1 2 3 ♯4 ♯5 ♭7). There are only two different ones, and it sounds dreamy and unresolved.',
    more: [
      'Debussy used it for its floating colour. It fits augmented chords and dominant 7♯5 chords (aug 5th and 9th).',
    ],
    keyPoints: ['All whole steps.', 'Only two transpositions.', 'Over 7♯5 / augmented.'],
    diagrams: [{ type: 'steps', notes: ['C', 'D', 'E', 'F#', 'G#', 'A#', 'C'], steps: ['W', 'W', 'W', 'W', 'W', 'W'], caption: 'C whole-tone scale.' }],
    related: ['F.4.5', 'F.4.4'],
    links: [sc('whole-tone', 'C', 'Whole-tone scale')],
  },
  'F.4.3': {
    summary: 'Diminished (octatonic) scales alternate whole and half steps. Half-whole fits dominant 7♭9 chords; whole-half fits diminished 7th chords.',
    more: [
      'Eight notes, only three different transpositions; patterns repeat every three frets (a minor 3rd), so any lick can be moved up or down three frets and still fit.',
    ],
    keyPoints: ['Alternating H/W or W/H.', 'Three transpositions.', 'Licks repeat every 3 frets.'],
    diagrams: [{ type: 'steps', notes: ['G', 'Ab', 'Bb', 'B', 'C#', 'D', 'E', 'F', 'G'], steps: ['H', 'W', 'H', 'W', 'H', 'W', 'H', 'W'], caption: 'G half-whole diminished (over G7♭9).' }],
    related: ['F.4.5', 'F.6.3'],
    links: [sc('dim-hw', 'G', 'Half-whole diminished'), sc('dim-wh', 'G', 'Whole-half diminished')],
  },
  'F.4.4': {
    summary: 'The augmented scale alternates minor 3rds and half steps (1 ♯2 3 5 ♯5 7): two augmented triads a half step apart.',
    more: ['Jazz players (and Oliver Nelson, Coltrane-era) use it over major 7♯5 sounds. Its patterns repeat every four frets.', 'The augmented scale is built from two interlocking augmented triads, so it contains three major triads and three minor triads a major 3rd apart. This makes it attractive for modern jazz and film writing, where chords move by major thirds, as in Coltrane’s “Giant Steps” changes.', 'On guitar, a convenient pattern is to play the scale in groups of three notes on each string, repeating the shape every four frets. Over a maj7♯5 chord or in a progression moving by major thirds, it provides a single scale that fits all the chords.'],
    keyPoints: ['m3–H alternation.', 'Two augmented triads.', 'Repeats every 4 frets.'],
    related: ['F.4.2', 'F.4.5'],
    links: [sc('augmented', 'C', 'Augmented scale')],
  },
  'F.4.5': {
    summary: 'Olivier Messiaen described seven "modes of limited transposition": symmetric scales that repeat after fewer than 12 transpositions. Whole-tone and octatonic are modes 1 and 2.',
    more: ['Their symmetry blurs a single tonic, giving a static, colourful harmony. Messiaen set them out in "The Technique of My Musical Language" (1944).', 'Messiaen’s seven modes include the whole-tone scale (two transpositions), the octatonic scale (three transpositions) and others with up to six. Their limited transpositions mean that the same note set returns quickly, which gives the music a feeling of standing still while colours shift.', 'Messiaen used them in pieces such as the Quartet for the End of Time (1941), together with his complex rhythms. For guitarists, the octatonic and whole-tone modes are the most practical; others can be explored as unusual colours over static chords or pedal notes.'],
    keyPoints: ['Symmetric scales.', 'Mode 1 = whole-tone, mode 2 = octatonic.', 'Few transpositions.'],
    related: ['F.4.2', 'F.4.3'],
  },
  'F.4.6': {
    summary: 'The tritone scale (1 ♭2 3 ♭5 5 ♭7) combines two major triads a tritone apart, e.g. C and F♯. It fits altered dominant chords.',
    more: ['It repeats every six frets, like the tritone itself.', 'The tritone scale contains two major triads a tritone apart and many notes of an altered dominant, so it works over a dominant chord that is about to resolve. It is related to the octatonic scale, of which it is a subset.', 'On guitar, find the two triads first (C and F♯), then play them as arpeggios together, which gives you all six notes. Use it over C7 resolving to F, or as a way to imply the tritone substitution (G♭7) while the band plays C7.'],
    keyPoints: ['Two major triads a tritone apart.', 'Over altered dominants.'],
    related: ['F.4.5', 'E.1.10'],
    links: [sc('tritone', 'C', 'Tritone scale')],
  },

  // ── F.5 Exotic and jazz scales ──────────────────────────────
  'F.5.1': {
    summary: 'Phrygian dominant (1 ♭2 3 4 5 ♭6 ♭7) is the 5th mode of harmonic minor. Its ♭2–3 gap gives the flamenco, klezmer (Freygish) and Middle-Eastern sound.',
    more: ['Over E7 in A minor, play E Phrygian dominant (the notes of A harmonic minor). Metal players use it over a pedal E.'],
    keyPoints: ['Mode 5 of harmonic minor.', '♭2 and major 3.', 'Flamenco and metal.'],
    diagrams: [{ type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'E Phrygian dominant.' }],
    related: ['F.2.3', 'F.5.16'],
    links: [sc('phrygian-dom', 'E', 'Phrygian dominant')],
  },
  'F.5.2': {
    summary: 'Double harmonic major (1 ♭2 3 4 5 ♭6 7) has two augmented seconds, giving a strongly Arabic or Byzantine sound.',
    more: ['It is symmetric around its tonic and appears as maqam Hijaz Kar and raga Bhairav (F.5.18).', 'Its symmetry is striking: the lower and upper tetrachords are identical (half step, augmented 2nd, half step), separated by a whole step. This gives a strong, balanced sound and makes it easy to remember as two identical four-note groups.', 'On guitar, play E double harmonic (E F G♯ A B C D♯ E) on one or two strings to hear the augmented 2nds clearly. Over an E major chord or a drone on the low E string it sounds powerful and dramatic, as in many surf and film themes.'],
    keyPoints: ['Two augmented 2nds.', 'Byzantine / Arabic colour.'],
    diagrams: [{ type: 'steps', notes: ['C', 'Db', 'E', 'F', 'G', 'Ab', 'B', 'C'], steps: ['H', 'W+H', 'H', 'W', 'H', 'W+H', 'H'], caption: 'C double harmonic major.' }],
    related: ['F.5.18', 'F.5.3'],
    links: [sc('double-harmonic', 'C', 'Double harmonic major')],
  },
  'F.5.3': {
    summary: 'Hungarian (Gypsy) minor is 1 2 ♭3 ♯4 5 ♭6 7: harmonic minor with a raised 4th, giving two augmented seconds.',
    more: ['Liszt and other Romantic composers used it in "Hungarian" style pieces; metal players like its drama.', 'The two augmented 2nds (♭3 to ♯4 and ♭6 to 7) make it sound very exotic. Its chord on the tonic is a minor triad with a major 7th, and the ♯4 gives it an even more tense flavour than harmonic minor.', 'On guitar, start with a harmonic minor shape and raise the 4th by one fret. Play it over an Am(maj7) chord or a drone on A. Neoclassical players like to sweep through its arpeggios and use it for dramatic, fast runs.'],
    keyPoints: ['Harmonic minor + ♯4.', 'Two aug 2nds.'],
    diagrams: [{ type: 'scale', scale: 'hungarian-minor', root: 'A', box: 0, caption: 'A Hungarian minor.' }],
    related: ['F.5.4', 'F.2.3'],
    links: [sc('hungarian-minor', 'A', 'Hungarian minor')],
  },
  'F.5.4': {
    summary: 'Hungarian major is 1 ♯2 3 ♯4 5 6 ♭7: a bright but unusual scale with an augmented 2nd at the bottom.',
    more: ['It fits dominant 7♯9♯11 sounds.', 'Its intervals start with an augmented 2nd, which makes the bottom of the scale sound like a blues ♯9 over a dominant chord, and the ♯4 adds a Lydian brightness. The combination is unusual but useful for colourful dominant sounds.', 'On guitar, play it over a 7♯9 chord such as E7♯9, emphasising the G (♯9) and A♯ (♯11). It is the 6th mode of harmonic minor’s relative, so you can also think of it as a mode of a familiar scale.'],
    keyPoints: ['1 ♯2 3 ♯4 5 6 ♭7.', 'Dominant with ♯9 and ♯11.'],
    related: ['F.5.3'],
    links: [sc('hungarian-major', 'C', 'Hungarian major')],
  },
  'F.5.5': {
    summary: 'Neapolitan minor (1 ♭2 ♭3 4 5 ♭6 7) and Neapolitan major (1 ♭2 ♭3 4 5 6 7) are minor-flavoured scales with a ♭2, named after the Neapolitan chord.',
    more: ['Both have a leading tone (7) and a ♭2, giving strong pull from both sides onto the tonic.', 'The ♭2 in these scales gives a dark, dramatic colour, reminiscent of the Phrygian mode, while the raised 7th keeps a strong pull to the tonic. Romantic composers used the Neapolitan chord (♭II) extensively in cadences, and these scales put that sound inside the melody.', 'On guitar, play C Neapolitan minor (C D♭ E♭ F G A♭ B) over a C minor chord and try the cadence D♭–G7–Cm. Its operatic, tragic sound is also found in some neoclassical metal.'],
    keyPoints: ['Both have ♭2 and 7.', 'Named after the Neapolitan chord.'],
    related: ['F.5.1'],
    links: [sc('neapolitan-minor', 'C', 'Neapolitan minor'), sc('neapolitan-major', 'C', 'Neapolitan major')],
  },
  'F.5.6': {
    summary: 'The enigmatic scale (1 ♭2 3 ♯4 ♯5 ♯6 7) was used by Verdi in his "Ave Maria" (1889), set as a harmonisation puzzle.',
    more: ['It is mostly a curiosity, useful for unusual colours over a pedal.', 'The scale was published in the late 19th century in a newspaper puzzle, and Verdi accepted the challenge of harmonising it. Its odd intervals make it hard to build normal chords, so it is used more for melody over a pedal or for experimental colour.', 'On guitar, try playing it slowly over a C pedal tone, letting each unusual interval ring. It can be a starting point for composing: pick some of its notes to make unusual chords and see how they sound.'],
    keyPoints: ['1 ♭2 3 ♯4 ♯5 ♯6 7.', 'Verdi’s puzzle scale.'],
    related: ['F.6.4'],
    links: [sc('enigmatic', 'C', 'Enigmatic scale')],
  },
  'F.5.7': {
    summary: 'The Persian scale (1 ♭2 3 4 ♭5 ♭6 7) has a very dark, exotic sound with a ♭2, ♭5 and leading tone.',
    more: ['It is a Western approximation; Persian music itself uses dastgah systems with microtones.', 'The Persian scale has two semitone clusters (♭2 next to the root and 4 to ♭5) that give it a dark, exotic feel. It is closely related to the double harmonic major, differing by a lowered 5th.', 'On guitar, play it over a drone or a pedal note to hear its unusual colour. It is popular in metal and film music for creating tension, though for authentic Persian music, you would study the dastgah system and use microtonal instruments.'],
    keyPoints: ['1 ♭2 3 4 ♭5 ♭6 7.', 'Western approximation.'],
    related: ['F.5.2'],
    links: [sc('persian', 'C', 'Persian scale')],
  },
  'F.5.8': {
    summary: 'The Prometheus scale (1 2 3 ♯4 6 ♭7) is a six-note scale from Scriabin’s "mystic chord", used in his "Prometheus" (1910).',
    more: ['It is close to Lydian dominant without the 5th, and to the whole-tone scale.', 'Scriabin built harmonies from fourths, such as C–F♯–B♭–E–A–D, and the Prometheus scale collects those notes into a scale. Its ambiguous, mystical sound was part of his search for music that could express spiritual ideas.', 'On guitar, play the mystic chord as a voicing of fourths and use the scale over it. It also fits a dominant 9♯11 chord without the 5th, so you can try it over a static D9♯11 vamp for a modern sound.'],
    keyPoints: ['Scriabin’s mystic chord.', '1 2 3 ♯4 6 ♭7.'],
    related: ['F.5.11', 'F.4.2'],
    links: [sc('prometheus', 'C', 'Prometheus scale')],
  },
  'F.5.9': {
    summary: 'Bebop scales add one chromatic passing note to a seven-note scale so that, in running eighths, chord tones fall on the beats. Bebop dominant adds a major 7 to Mixolydian.',
    more: ['Starting on a chord tone on the beat and running eighths down the scale, the extra note keeps 1, 3, 5, ♭7 on downbeats. Major bebop adds ♯5; Dorian bebop adds the 3.'],
    keyPoints: ['8 notes.', 'Chord tones on the beats.', 'Bebop dominant = Mixolydian + 7.'],
    diagrams: [{ type: 'steps', notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F', 'F#', 'G'], steps: ['W', 'W', 'H', 'W', 'W', 'H', 'H', 'H'], caption: 'G bebop dominant.' }],
    related: ['F.6.3', 'G.1.5'],
    links: [sc('bebop-dominant', 'G', 'Bebop dominant')],
  },
  'F.5.10': {
    summary: 'Harmonic major is the major scale with a ♭6 (1 2 3 4 5 ♭6 7). It gives a minor iv chord in a major key.',
    more: ['Its iv (Fm in C) and vii°7 (B°7) add drama without leaving major.', 'The harmonic major has the same tension as harmonic minor (an augmented 2nd between ♭6 and 7) but in a major context. Its most useful chord is the minor iv, which creates the warm, nostalgic progression I–iv–I often heard in film scores and ballads.', 'On guitar, play C harmonic major (C D E F G A♭ B) over C–Fm–C. The A♭ in the Fm chord and the scale makes the melody sound bittersweet. Its modes, such as Dorian ♭5 and Lydian minor, are also used in modern jazz.'],
    keyPoints: ['Major with ♭6.', 'Minor iv in major.'],
    related: ['F.2.6', 'F.2.3'],
    links: [sc('harmonic-major', 'C', 'Harmonic major')],
  },
  'F.5.11': {
    summary: 'The acoustic (Lydian dominant, overtone) scale is 1 2 3 ♯4 5 6 ♭7, the 4th mode of melodic minor. It approximates harmonics 8–14 of the harmonic series.',
    more: ['It fits 7♯11 chords and tritone substitutions. Bartók used it often.', 'The name “acoustic scale” comes from its similarity to the overtone series of a low note: harmonics 8 to 14 approximate the notes 1, 2, 3, ♯4, 5, 6 and ♭7. That is why it sounds natural and bright despite the raised 4th.', 'On guitar, play it over a dominant 7♯11 chord or as the scale for a tritone substitution: over G7 played as D♭7, use D♭ Lydian dominant. It is the 4th mode of melodic minor, so if you know melodic minor shapes, you already know it.'],
    keyPoints: ['Mode 4 of melodic minor.', 'Over 7♯11.', 'Close to the harmonic series.'],
    diagrams: [{ type: 'scale', scale: 'lydian-dom', root: 'C', box: 0, caption: 'C Lydian dominant.' }],
    related: ['F.2.4', 'F.5.19'],
    links: [sc('lydian-dom', 'C', 'Lydian dominant')],
  },
  'F.5.12': {
    summary: 'The altered scale (Super Locrian), 1 ♭2 ♯2 3 ♭5 ♯5 ♭7, is the 7th mode of melodic minor. Over a dominant chord it gives all four altered tensions: ♭9 ♯9 ♯11 ♭13.',
    more: ['G altered = A♭ melodic minor. Use it on V7 resolving to a minor or major I in jazz.'],
    keyPoints: ['Mode 7 of melodic minor.', 'All altered tensions.', 'G altered = A♭ melodic minor.'],
    diagrams: [{ type: 'scale', scale: 'altered', root: 'G', box: 0, caption: 'G altered.' }],
    related: ['F.2.4', 'F.6.3'],
    links: [sc('altered', 'G', 'Altered scale')],
  },
  'F.5.13': {
    summary: 'Heptatonia secunda (the melodic minor family) and tertia (a scale with three whole steps in a row and two half steps, like 1 ♭2 ♭3 4 5 6 7) are the parent scale families after the diatonic (prima).',
    more: ['The names come from Eastern European theory. Each family has seven modes.', 'The idea behind these names is that there are only a few families of seven-note scales made only of whole and half steps without two half steps in a row: the major-scale family, the melodic-minor family and a few others. Each family has seven modes, one starting on each degree.', 'Learning by families makes modes easier: you only need one set of shapes per family, and each mode is that shape with a new root. For guitarists, the major and melodic minor families give most of the modes used in rock and jazz.'],
    keyPoints: ['Prima = diatonic.', 'Secunda = melodic minor.', 'Tertia = Neapolitan major family.'],
    related: ['F.2.4', 'F.5.5'],
  },
  'F.5.14': {
    summary: 'Hindustani music organises scales into ten thaats (parent scales) such as Bilawal (major), Kafi (Dorian), Bhairav (double harmonic) and Todi.',
    more: ['Ragas derive from thaats. See Section AA for details.', 'Each thaat is a seven-note scale; ragas built on it may use all or only some of its notes, and add rules about ascending and descending movement, important phrases and the time of day. A thaat is a classification, not a performance.', 'On guitar, you can explore thaats as modes: Kalyan as Lydian, Bhairav as double harmonic, Todi as a scale with ♭2, ♭3, ♯4 and ♭6. Play them over a drone on the tonic, as in Indian music, to hear their full colour.'],
    keyPoints: ['Ten parent scales.', 'Bilawal = major, Kafi = Dorian.'],
    related: ['F.3.10', 'F.5.18'],
  },
  'F.5.15': {
    summary: 'Arabic maqam use scales built from jins (groups of 3–5 notes), often with quarter tones. Approximations on guitar include Hijaz (Phrygian dominant-like).',
    more: ['True maqam need microtones (fretless or bending). See Section AB.', 'A maqam is defined not only by its notes but also by typical phrases, which jins (tetrachord) is emphasised, and how the melody moves through registers. Quarter-tone notes such as the “half-flat” E in Maqam Rast give an unmistakable sound.', 'On guitar, approximate quarter tones by bending slightly, or explore fretless guitars and oud. Maqamat without quarter tones, such as Hijaz or Nahawand, are easier to play and fit well over a drone on the tonic.'],
    keyPoints: ['Built from ajnas.', 'Quarter tones.', 'Hijaz ≈ Phrygian dominant.'],
    related: ['F.5.16', 'F.5.1'],
  },
  'F.5.16': {
    summary: 'Hijaz (Gypsy major) uses a ♭2 and major 3rd near the tonic (1 ♭2 3 4 5 ♭6 ♭7 in Western approximation), the same as Phrygian dominant.',
    more: ['Hijaz tetrachord (♭2–3 augmented 2nd) is the core.', 'On guitar, the Hijaz sound is created by playing the ♭2 and major 3rd over a major chord on the tonic: in E, the notes E F G♯ A. The augmented 2nd from F to G♯ is the defining interval and should be clearly heard.', 'This sound is common in flamenco, klezmer and Middle Eastern music. Practise it over an E major chord, then move to the F chord (♭II) and back to E, which is the classic Andalusian cadence.'],
    keyPoints: ['♭2–3 aug 2nd.', '≈ Phrygian dominant.'],
    related: ['F.5.1', 'F.5.15'],
    links: [sc('phrygian-dom', 'D', 'D Phrygian dominant (Hijaz)')],
  },
  'F.5.17': {
    summary: 'The Algerian scale is an eight-note scale (1 2 ♭3 ♯4 5 ♭6 7 + the 4 an octave up) combining Hungarian minor features.',
    more: ['Its upper octave uses a natural 4, giving a different shape in each octave.', 'Because its lower and upper octaves differ, the Algerian scale is unusual among Western-named scales, which usually repeat exactly every octave. It shows how scales in many traditions behave more like modes with registers than fixed sets of notes.', 'For guitarists, this scale is a useful example of a different scale shape in each octave. Learn the lower octave as a harmonic-minor-like pattern with a raised 4th, then switch to a natural 4th in the upper octave.'],
    keyPoints: ['Different in each octave.', 'Hungarian minor colour.'],
    related: ['F.5.3'],
  },
  'F.5.18': {
    summary: 'Bhairav is an Indian thaat and raga with ♭2 and ♭6 (1 ♭2 3 4 5 ♭6 7), the same as double harmonic major. It is a morning raga.',
    more: ['In performance, the ♭2 and ♭6 are often sung with slow oscillation (andolan).', 'Bhairav is traditionally performed at dawn, and its mood is solemn and devotional. Its slow oscillations on komal Re and komal Dha are essential; simply playing the notes as a Western scale misses much of the raga’s character.', 'On guitar, use slow bends or slides to imitate andolan on the ♭2 and ♭6. Play over a drone on the tonic and its 5th, and keep phrases gentle and slow. Compare it with the double harmonic scale used in surf and metal to hear how phrasing changes the mood.'],
    keyPoints: ['= double harmonic.', 'Morning raga.'],
    related: ['F.5.2', 'F.5.14'],
  },
  'F.5.19': {
    summary: 'The harmonic-series scale takes harmonics 8–16 of a fundamental: roughly 1 2 3 ♯4 5 6 ♭7 7, with several notes noticeably out of equal temperament.',
    more: ['The 7th harmonic is 31 cents flat of ♭7; the 11th is halfway between 4 and ♯4. Lydian dominant is its equal-tempered approximation.', 'Harmonic-series scales sound smooth because their notes match the overtones of the tonic. Composers such as Harry Partch, La Monte Young and Ben Johnston used just intonation to build music on these pure ratios rather than equal temperament.', 'On guitar, you can hear these notes with natural harmonics: the 7th harmonic (fret 2.7, just before the 3rd fret) is the flat ♭7, and the 11th harmonic falls between frets. Playing a melody using only natural harmonics on one string gives you a harmonic-series scale.'],
    keyPoints: ['Harmonics 8–16.', 'Microtonal differences.', 'Lydian dominant is close.'],
    diagrams: [{ type: 'harmonics', count: 8, fundamental: 'C2', caption: 'The first eight harmonics of C.' }],
    related: ['F.5.11', 'E.1.18'],
  },

  // ── F.6 Scale theory ────────────────────────────────────────
  'F.6.1': {
    summary: 'Modes are rotations of a parent scale: start the same notes on a different degree and you get a new scale with a new home. The seven modes of major run from Ionian to Locrian.',
    more: ['D Dorian = C major from D. Think of each mode by its formula too (Dorian = minor with a natural 6), so you can play it over any root.'],
    keyPoints: ['Same notes, new tonic.', 'Seven modes of major.', 'Learn formulas, not only parent scales.'],
    diagrams: [{ type: 'table', head: ['Mode', 'From C major', 'Formula'], rows: [['Ionian', 'C', '1 2 3 4 5 6 7'], ['Dorian', 'D', '1 2 ♭3 4 5 6 ♭7'], ['Phrygian', 'E', '1 ♭2 ♭3 4 5 ♭6 ♭7'], ['Lydian', 'F', '1 2 3 ♯4 5 6 7'], ['Mixolydian', 'G', '1 2 3 4 5 6 ♭7'], ['Aeolian', 'A', '1 2 ♭3 4 5 ♭6 ♭7'], ['Locrian', 'B', '1 ♭2 ♭3 4 ♭5 ♭6 ♭7']], caption: 'The modes of the major scale.' }],
    related: ['F.6.2', 'F.3.8'],
    links: [sc('dorian', 'D', 'D Dorian')],
  },
  'F.6.2': {
    summary: 'Ordering modes by "brightness" (how many raised degrees) gives Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian: each lowers one note from the previous.',
    more: ['Ionian → Mixolydian lowers 7; → Dorian lowers 3; → Aeolian lowers 6; → Phrygian lowers 2; → Locrian lowers 5. Lydian is brighter than Ionian with its ♯4.'],
    keyPoints: ['Lydian brightest, Locrian darkest.', 'Each step lowers one degree.'],
    diagrams: [{ type: 'table', head: ['Mode', 'Change from previous'], rows: [['Lydian', '♯4'], ['Ionian', '4'], ['Mixolydian', '♭7'], ['Dorian', '♭3'], ['Aeolian', '♭6'], ['Phrygian', '♭2'], ['Locrian', '♭5']], caption: 'Modes from brightest to darkest.' }],
    related: ['F.6.1'],
  },
  'F.6.3': {
    summary: 'Chord-scale theory matches each chord with a scale whose notes fit it: Dm7 → Dorian, G7 → Mixolydian, Cmaj7 → Ionian or Lydian, G7alt → altered.',
    more: ['It is a jazz-education approach (popularised by George Russell and the Berklee school). It tells you available notes, but good lines still target chord tones on strong beats. The app’s Chords → Scales tool does exactly this.'],
    keyPoints: ['A scale per chord.', 'Chord tones on strong beats.', 'Avoid notes exist.'],
    diagrams: [{ type: 'table', head: ['Chord', 'Common scale'], rows: [['maj7', 'Ionian, Lydian'], ['m7', 'Dorian, Aeolian'], ['7', 'Mixolydian, Lydian dominant'], ['m7♭5', 'Locrian, Locrian ♮2'], ['7alt', 'Altered'], ['dim7', 'Whole-half diminished']], caption: 'Chord–scale pairs.' }],
    related: ['F.6.7', 'F.5.12'],
    links: [{ label: 'Chords → scales tool', to: '/derive' }],
  },
  'F.6.4': {
    summary: 'Synthetic scales are invented or derived scales outside the standard families, made by choosing any set of intervals.',
    more: ['Composers and guitarists create them for specific colours: take a chord you like and fill it with passing notes, or alter one degree of a known scale.', 'Inventing scales is a long tradition: Scriabin, Messiaen and many jazz musicians built scales for specific harmonic colours. The process often starts with a chord: take its notes and add the most interesting passing tones between them.', 'Guitarists can invent scales by altering one note of a familiar scale and seeing which chords now fit. For example, a major scale with a ♯5 gives a bright, unusual sound over maj7♯5. Write down the notes and test them over different chords.'],
    keyPoints: ['Invented scales.', 'Build from chords or alterations.'],
    related: ['F.5.6', 'F.6.5'],
  },
  'F.6.5': {
    summary: 'Cardinality is the number of notes in a scale (5, 6, 7, 8). Maximally even scales spread their notes as evenly as possible across the octave; the diatonic and pentatonic scales are both maximally even.',
    more: ['Maximal evenness explains why these scales feel balanced and are found in many cultures.', 'Maximally even scales exist for any number of notes in twelve-tone equal temperament. Theorists have suggested that such balanced scales are easier to learn and remember, because every interval appears in only two sizes, one large and one small.', 'Practically, this explains why major and pentatonic scales sound balanced and easy to play melodies in. Unbalanced scales, such as those with clusters, sound more exotic and need more care to use musically.'],
    keyPoints: ['Cardinality = note count.', 'Diatonic and pentatonic are maximally even.'],
    related: ['F.6.6', 'C.4.18'],
  },
  'F.6.6': {
    summary: 'Forte numbers label every pitch-class set: the diatonic scale is 7-35, the pentatonic 5-35, the whole-tone 6-35, the octatonic 8-28.',
    more: ['Allen Forte’s 1973 catalogue organises sets by size and interval vector (Section Y).', 'Forte numbers are useful because they give a unique name to every set of pitch classes regardless of transposition or inversion. Analysts use them to compare sets in atonal music and to find relationships between chords that do not fit normal tonal names.', 'For most guitarists, Forte numbers are a reference rather than a daily tool. If you explore modern composition, however, they help you catalogue unusual chords or scales you invent and find related sets with similar interval content.'],
    keyPoints: ['Catalogue numbers for sets.', 'Diatonic = 7-35.'],
    related: ['E.1.16', 'F.6.5'],
  },
  'F.6.7': {
    summary: 'Harmonising a scale stacks thirds on each degree using only scale notes. In major: I ii iii IV V vi vii° (triads) or Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7.',
    more: ['Do this for any scale to discover its chords: harmonic minor gives i ii° III+ iv V VI vii°7.'],
    keyPoints: ['Stack every other note.', 'Major: I ii iii IV V vi vii°.', 'Works for any scale.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'D4+F4+A4', 'E4+G4+B4', 'F4+A4+C5', 'G4+B4+D5', 'A4+C5+E5', 'B4+D5+F5'], labels: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], caption: 'C major harmonised in triads.' }],
    related: ['F.2.1', 'F.6.3'],
    links: [{ label: 'Diatonic chords in the progression builder', to: '/progressions' }],
  },
  'F.6.8': {
    summary: 'In a key, 1, 3 and 5 are stable (rest notes); 2, 4, 6 and 7 are unstable and tend to move: 7 → 1, 4 → 3, 6 → 5, 2 → 1 or 3.',
    more: ['Melodies ending on unstable degrees sound unfinished. Use tendencies to create and resolve tension in solos.'],
    keyPoints: ['Stable: 1 3 5.', '7→1, 4→3, 6→5.', 'Unstable = tension.'],
    related: ['F.1.4', 'F.1.2'],
    links: [{ label: 'Scale degrees by ear', to: '/ear?mode=path' }],
  },
  'F.6.9': {
    summary: 'Chromatic scale fingerings on guitar: one finger per fret with a shift, or a 5-fret span (fingers 1-2-3-4 and a stretch) to avoid shifting at the B string.',
    more: ['Practise slowly with strict alternate picking and minimal finger movement. Chromatic runs are a speed and accuracy builder.'],
    keyPoints: ['One finger per fret.', 'Shift or stretch at the B string.', 'Alternate pick.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|--------5-6-7-8-|\nE|5-6-7-8---------|', caption: 'Chromatic one-finger-per-fret pattern.', perBeat: 4, beatsPerBar: 2 }],
    related: ['F.4.1'],
    links: [{ label: 'Chromatic drills', to: '/practice' }],
  },
} satisfies DeepeningMap
