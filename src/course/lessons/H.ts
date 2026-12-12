import type { DeepeningMap } from '../explanations'

// Section H · Keys & Tonality: deep lessons (merged on top of explanations/H.ts).

const CIRCLE = { label: 'Circle of fifths', to: '/circle' }
const PROG = { label: 'Progression builder', to: '/progressions' }

export default {
  'H.1.1': {
    summary: 'A key is a group of notes and chords centred on one note, the tonic, which feels like home. "In the key of G" means G is home and the G major scale supplies most notes.',
    more: [
      'Tonality is the system of relationships that makes the tonic feel like home: the V chord pulls to I, the leading tone pulls up to the tonic, and phrases end there. A song can leave its key temporarily (modulation) and come back.',
      'Knowing the key tells a guitarist which scale to solo with, which chords are likely next, and where a capo might help.',
    ],
    keyPoints: ['Tonic = home.', 'Scale + chords around it.', 'Tells you what to play.'],
    diagrams: [{ type: 'table', head: ['Degree', 'I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], rows: [['Key of G', 'G', 'Am', 'Bm', 'C', 'D', 'Em', 'F♯°']], caption: 'The chords of G major.' }],
    related: ['H.1.2', 'H.1.14', 'H.1.13'],
    links: [PROG],
  },
  'H.1.2': {
    summary: 'There are 12 major and 12 minor keys (plus enharmonic spellings). Major keys sound bright and settled; minor keys darker, with the minor tonic chord as home.',
    more: ['Minor keys usually borrow a major V (from harmonic minor) for a strong cadence.'],
    keyPoints: ['12 major + 12 minor.', 'Minor keys often use major V.'],
    related: ['H.1.7', 'H.1.8'],
  },
  'H.1.3': {
    summary: 'A key signature lists the sharps or flats of a key at the start of each staff line. Each signature serves one major and its relative minor.',
    more: ['0 = C/Am, 1♯ = G/Em, 2♯ = D/Bm, 3♯ = A/F♯m, 4♯ = E/C♯m, 1♭ = F/Dm, 2♭ = B♭/Gm, 3♭ = E♭/Cm.'],
    keyPoints: ['Applies throughout.', 'One major + relative minor.'],
    diagrams: [{ type: 'table', head: ['Signature', 'Major', 'Minor'], rows: [['none', 'C', 'Am'], ['1♯', 'G', 'Em'], ['2♯', 'D', 'Bm'], ['3♯', 'A', 'F♯m'], ['4♯', 'E', 'C♯m'], ['1♭', 'F', 'Dm'], ['2♭', 'B♭', 'Gm'], ['3♭', 'E♭', 'Cm']], caption: 'Common key signatures.' }],
    related: ['H.1.4', 'B.2.10'],
    links: [CIRCLE],
  },
  'H.1.4': {
    summary: 'Sharps are added in the order F C G D A E B; flats in the reverse order B E A D G C F. Each new key on the circle of fifths adds the next one.',
    more: ['Mnemonic: "Father Charles Goes Down And Ends Battle" and backwards for flats.'],
    keyPoints: ['♯: F C G D A E B.', '♭: B E A D G C F.'],
    diagrams: [{ type: 'staff', clef: 'treble', key: 7, items: ['C#5'], labels: ['C♯ major'], caption: 'All seven sharps in order: C♯ major.' }],
    related: ['H.1.3', 'H.1.5'],
  },
  'H.1.5': {
    summary: 'The circle of fifths arranges the 12 keys so each is a perfect 5th above the previous (clockwise): C G D A E B F♯… Neighbours share all but one note.',
    more: [
      'Clockwise adds a sharp; anticlockwise a flat. The relative minors sit inside. Chords next to a key on the circle (IV and V) are its strongest partners, and many progressions move round the circle (vi–ii–V–I).',
    ],
    keyPoints: ['Clockwise: +1 sharp.', 'Neighbours = I, IV, V.', 'Progressions move round it.'],
    diagrams: [{ type: 'circle', highlight: ['C', 'G', 'F'], caption: 'C with its neighbours F (IV) and G (V).' }],
    history: ['Nikolai Diletsky described a circle of keys in his "Grammatika" (1679); Johann David Heinichen published one in 1711 and 1728.'],
    related: ['H.1.6', 'H.1.9'],
    links: [CIRCLE],
  },
  'H.1.6': {
    summary: 'The circle of fourths is the circle of fifths read anticlockwise: C F B♭ E♭… Jazz and blues musicians practise in fourths because progressions often move that way (V–I).',
    more: ['ii–V–I and blues changes (I7–IV7) move by 4ths; practising scales round the circle of 4ths prepares you.'],
    keyPoints: ['Anticlockwise circle.', 'Motion of V–I.', 'Jazz practice order.'],
    diagrams: [{ type: 'circle', highlight: ['C', 'F', 'Bb', 'Eb'], caption: 'Moving by 4ths: C → F → B♭ → E♭.' }],
    related: ['H.1.5'],
    links: [CIRCLE],
  },
  'H.1.7': {
    summary: 'Relative keys share a key signature: every major has a relative minor on its 6th degree (C major ↔ A minor).',
    more: ['Songs often move between them (verse in Am, chorus in C).'],
    keyPoints: ['Same notes.', 'Minor tonic = 6th degree of major.'],
    related: ['F.2.5', 'H.1.8'],
    links: [CIRCLE],
  },
  'H.1.8': {
    summary: 'Parallel keys share a tonic: C major and C minor. Switching between them changes the mood instantly.',
    more: ['Borrowing chords from the parallel minor (♭VI, ♭VII, iv) is common in rock and pop.'],
    keyPoints: ['Same tonic.', 'Source of borrowed chords.'],
    related: ['F.2.6', 'H.1.7'],
    links: [PROG],
  },
  'H.1.9': {
    summary: 'Closely related keys differ by at most one sharp or flat: the relative, the dominant and subdominant keys and their relatives. For C: Am, G, Em, F, Dm.',
    more: ['They correspond to the major and minor chords of the key (ii, iii, IV, V, vi); modulations usually go to these.', 'On the circle of fifths, closely related keys are the neighbours on each side plus the relative minors of all three. Because they share six of seven notes with the home key, moving to them needs only one new accidental, which is why classical music modulates to them most often.', 'On guitar, try this: play a progression in C, then move to G by using a D7 chord (the V of G) and resolve to G. The F♯ in D7 is the only new note. Doing the same towards F (using C7) shows how small and smooth these moves are.'],
    keyPoints: ['±1 accidental.', 'Keys of the diatonic chords.'],
    related: ['H.1.10', 'H.1.5'],
    links: [CIRCLE],
  },
  'H.1.10': {
    summary: 'Distant (remote) keys are far apart on the circle, sharing few notes, like C and F♯. Moving to them sounds dramatic.',
    more: ['Pop "truck driver" modulations (up a semitone) jump to a distant key for energy.', 'Distant modulations are common in Romantic music, jazz and film scores, where composers want surprise or a sense of travel. They are often achieved through chromatic mediants (moving a major 3rd), enharmonic pivots or simply a dramatic pause before the new key.', 'On guitar, try moving from C major to E major via a direct jump: play C–G–C, then suddenly E–B–E. The effect is bright and striking. Then try a semitone shift from C to D♭ for the classic pop final-chorus key change.'],
    keyPoints: ['Far on the circle.', 'Dramatic modulations.'],
    related: ['H.1.9'],
  },
  'H.1.11': {
    summary: 'Enharmonic keys sound the same but are written differently: F♯ major (6♯) = G♭ major (6♭), C♯ major (7♯) = D♭ major (5♭), B = C♭.',
    more: ['Choose the spelling with fewer accidentals or the one that suits instruments (guitarists prefer sharp keys).', 'Enharmonic spelling depends on context. A piece in D♭ major reads more easily than C♯ major, but a modulation from A major to C♯ minor would be spelled with sharps. Writers choose the spelling that keeps the music most readable and shows the relationships between keys.', 'For guitarists, the sound is the same; only the names change. When you read a chord chart in G♭, just remember G♭ = F♯ and use the same shapes. Knowing both names helps you communicate with keyboard players and horn players, who often prefer flat keys.'],
    keyPoints: ['Same sound, different signature.', 'Prefer fewer accidentals.'],
    related: ['H.1.12', 'B.1.4'],
    links: [CIRCLE],
  },
  'H.1.12': {
    summary: 'Theoretical keys need double sharps or flats in the signature (G♯ major has 8 sharps). They are written enharmonically instead (A♭ major).',
    more: ['They appear briefly in modulations, then are respelled.', 'Theoretical keys can appear temporarily inside a piece when music modulates far around the circle of fifths. For instance, a piece in E major moving to its dominant’s dominant’s dominant could technically reach G♯ major; composers usually respell it as A♭ major.', 'Knowing about these keys mainly helps you read complicated scores. On guitar, the practical solution is always to think of the enharmonic key with fewer accidentals and play the same shapes.'],
    keyPoints: ['Need double accidentals.', 'Respelled in practice.'],
    related: ['H.1.11'],
  },
  'H.1.13': {
    summary: 'To find a song’s key: look at the first and last chords, which chord feels like home, which chords appear (fit them to a major scale), and the melody’s final note.',
    more: ['Hum the note that feels like the end; find it on the guitar. Check whether the chords fit that major or minor key. The app’s Chords → Scales tool detects the key from a chord list.'],
    keyPoints: ['Last chord and "home" feel.', 'Fit the chords to a scale.', 'Hum the resting note.'],
    morePractice: ['Take five songs you know and find their key from the chord list.'],
    related: ['H.1.14', 'H.1.1'],
    links: [{ label: 'Detect the key from chords', to: '/derive' }],
  },
  'H.1.14': {
    summary: 'The tonal centre (tonic) is the note everything gravitates to. It can be established by repetition, cadences or a drone even without traditional harmony.',
    more: ['A pedal or drone (common in metal and Indian music) is the most direct way to set a tonic.', 'Music establishes a tonic in many ways: starting and ending on it, putting it on strong beats, placing it in the bass, using V–I cadences, or simply repeating it as a drone. Even without chords, a melody that keeps returning to one note makes that note feel like home.', 'Try this on guitar: play the open A string as a drone and improvise with notes from C major. The music will sound like A minor (Aeolian) because the drone defines the tonic. Change the drone to D and the same notes sound Dorian.'],
    keyPoints: ['Gravitational centre.', 'Cadences, repetition, drones.'],
    related: ['H.1.1', 'H.1.20'],
  },
  'H.1.15': {
    summary: 'Tonality centres on a key with functional chords; modality centres on a mode without strong V–I pull; atonality avoids any tonal centre.',
    more: ['Most popular music is tonal or modal; atonality is mainly 20th-century concert music (Section Y).', 'These approaches are not completely separate. Many songs are tonal in the chorus and modal in the verse; jazz uses both functional harmony and modal vamps. Even atonal music often uses tonal gestures, like a strong bass note, for structure.', 'On guitar, compare: a G–C–D–G progression (tonal, strong V–I), a Dm–G vamp (Dorian, modal) and a melody using all twelve notes without repeating a centre (atonal). Hearing all three side by side makes the difference clear.'],
    keyPoints: ['Tonal: functional.', 'Modal: colour.', 'Atonal: no centre.'],
    related: ['G.1.12', 'H.1.14'],
  },
  'H.1.16': {
    summary: 'Before equal temperament, keys sounded different, and writers like Christian Schubart (1780s) assigned characters to them: C major pure, D major triumphant, E♭ major heroic.',
    more: ['With equal temperament, differences are mostly instrument-related (open strings ring in E, A, D, G on guitar).', 'Writers such as Christian Schubart (late 18th century) described each key’s character in detail. Some of these ideas came from real tuning differences in unequal temperaments, where intervals varied in purity from key to key; others came from tradition and the music written in each key.', 'On guitar, keys still feel different for practical reasons: E, A, D and G allow open strings to ring and give bright, resonant chords, while flat keys need more barre chords and sound darker on the instrument. Using a capo changes the key but keeps the open-string resonance.'],
    keyPoints: ['Historic key characters.', 'Today: instrument resonance.'],
    related: ['Z.1.1'],
  },
  'H.1.17': {
    summary: 'Pitch axis theory (named by Joe Satriani) keeps one root note while changing modes over it, e.g. E Lydian → E Mixolydian → E Phrygian, for dramatic colour shifts.',
    more: ['The pedal root stays; the scale around it changes. Great over a drone or bass pedal.', 'Satriani’s “Not of This Earth” is a famous example, where the pedal stays on one note and the mode changes every few bars. The constant root keeps the music grounded, while each mode change gives a new colour, like changing the lighting on the same scene.', 'On guitar, record an E pedal in the looper (palm-muted low E) and play E Lydian, E Mixolydian, E Dorian and E Phrygian for four bars each. Focus on each mode’s colour note: ♯4, ♭7, 6 and ♭2. This trains your ear and fretboard knowledge at the same time.'],
    keyPoints: ['Fixed root, changing modes.', 'Satriani’s term.'],
    related: ['G.1.9'],
    links: [{ label: 'Compare modes on the fretboard', to: '/scales' }],
  },
  'H.1.18': {
    summary: 'E Dorian and D major share the same notes but are different: the key is defined by the tonic. A vamp on Em–A is E Dorian; a progression resolving to D is D major.',
    more: ['That is why a "D major scale" solo over an E Dorian vamp must still resolve to E.'],
    keyPoints: ['Same notes ≠ same key.', 'The tonic decides.'],
    related: ['G.1.9', 'G.1.11'],
  },
  'H.1.19': {
    summary: 'Some songs are tonally ambiguous or "double-tonic": they hover between two centres, often relative keys (Am and C), without settling.',
    more: ['Many pop songs loop vi–IV–I–V, making it unclear whether Am or C is home.', 'This ambiguity can be a powerful songwriting tool: a song that never fully resolves keeps the listener in suspense, and choosing which tonic to end on changes the song’s final emotion. Many modern pop songs exploit it by looping the same four chords throughout.', 'On guitar, play Am–F–C–G in a loop and stop on Am, then stop on C. Notice how each ending changes the song’s mood. When writing, decide whether you want to resolve the ambiguity at the end or leave it open.'],
    keyPoints: ['Two possible centres.', 'Common with relative keys.'],
    related: ['H.1.7'],
  },
  'H.1.20': {
    summary: 'In Indian music Sa is the movable tonic, set by the performer and held by a drone (tanpura); all swaras relate to it.',
    more: ['This makes Indian music strongly tonal (centred) without Western harmony.'],
    keyPoints: ['Sa = tonic, chosen freely.', 'Drone holds it.'],
    related: ['B.1.11', 'H.1.14'],
  },
  'H.2.1': {
    summary: 'Transposing moves every note and chord by the same interval: C–Am–F–G up a whole step becomes D–Bm–G–A.',
    more: ['Use numbers (I–vi–IV–V) or the circle of fifths. The app’s progression builder can transpose any progression.'],
    keyPoints: ['Same interval for everything.', 'Chord qualities stay.'],
    diagrams: [{ type: 'table', head: ['Key', 'I', 'vi', 'IV', 'V'], rows: [['C', 'C', 'Am', 'F', 'G'], ['D', 'D', 'Bm', 'G', 'A'], ['E', 'E', 'C♯m', 'A', 'B']], caption: 'One progression, three keys.' }],
    related: ['H.2.2', 'H.2.3'],
    links: [PROG],
  },
  'H.2.2': {
    summary: 'A capo raises all strings by the same number of frets, so you keep familiar chord shapes but sound in a higher key: G shapes with capo 2 sound in A.',
    more: ['Sounding key = shape key + capo frets (in semitones). To play in E♭ with C shapes: capo 3. Capo is also used for tone (brighter, more open strings).'],
    keyPoints: ['Shapes stay, key rises.', 'Capo n = n semitones up.'],
    diagrams: [{ type: 'table', head: ['Capo', 'C shapes sound', 'G shapes sound', 'D shapes sound'], rows: [['1', 'C♯/D♭', 'A♭', 'E♭'], ['2', 'D', 'A', 'E'], ['3', 'E♭', 'B♭', 'F'], ['5', 'F', 'C', 'G'], ['7', 'G', 'D', 'A']], caption: 'Capo chart.' }],
    related: ['H.2.1'],
    links: [{ label: 'Chord shapes', to: '/chords' }],
  },
  'H.2.3': {
    summary: 'Writing charts in numbers (1 4 5 6m or I IV V vi) makes transposing instant: just name the new key’s 1.',
    more: ['This is the Nashville Number System (B.2.17).', 'The number system is especially useful in studio and live work, where a singer may ask to change key at the last moment. The band simply keeps playing the same numbers in the new key, without rewriting any charts.', 'Practise by writing a progression as numbers, for example 1–4–5–1 or 1–6m–4–5, and playing it in G, then A, then D. Use the progression builder to check the chords. Soon you will think in numbers and transpose instantly.'],
    keyPoints: ['Numbers are key-free.', 'Pick a new 1.'],
    related: ['B.2.17', 'H.2.1'],
    links: [PROG],
  },
} satisfies DeepeningMap
