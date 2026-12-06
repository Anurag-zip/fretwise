import type { ExplanationMap } from '../explanations'

// Section AJ · Guitar: Chords & Voicings
export default {
  'AJ.1.1': {
    body: [
      'The five **open major chords** **C, A, G, E and D** use open strings and are played in the first three frets. They are the first chords most guitarists learn, the basis of the CAGED system, and enough to play thousands of songs.',
      'Their open strings ring freely, giving a full, resonant sound that barre chords can\'t quite match.',
    ],
    guitar:
      'Shapes: C x-3-2-0-1-0, A x-0-2-2-2-0, G 3-2-0-0-0-3, E 0-2-2-1-0-0, D x-x-0-2-3-2. Strum only the strings each chord uses.',
    practice: [
      'Play each chord and pick every string one at a time: each one should ring clearly. Adjust any finger that mutes a string.',
      'Practise the changes G–C, C–D, D–G, A–D, E–A for one minute each.',
    ],
  },
  'AJ.1.2': {
    body: [
      'The three open minor chords **Am, Em and Dm** add darker colours to the open major chords. Each differs from its major version by one note: the 3rd drops a half step.',
      'With G, C, D, Em and Am you can play songs in G and C; adding Dm gives you the key of F and A minor.',
    ],
    guitar:
      'Shapes: Am x-0-2-2-1-0, Em 0-2-2-0-0-0, Dm x-x-0-2-3-1.',
    practice: [
      'Switch between A and Am, E and Em, D and Dm, and notice which finger changes.',
      'Play the progression Am–Dm–Em–Am, then C–Am–Dm–G.',
    ],
  },
  'AJ.1.3': {
    body: [
      'Open **dominant 7th** chords add the ♭7 to a major chord, giving a bluesy, unresolved sound that wants to move. They are essential for blues, country, folk and for V chords that pull to the tonic: B7 → Em, D7 → G, E7 → A.',
    ],
    guitar:
      'Shapes: A7 x-0-2-0-2-0, B7 x-2-1-2-0-2, C7 x-3-2-3-1-0, D7 x-x-0-2-1-2, E7 0-2-0-1-0-0, G7 3-2-0-0-0-1.',
    practice: [
      'Play a 12-bar blues in E using E7, A7 and B7.',
      'Play G–D7–G and Em–B7–Em, hearing the 7th chord pull to its resolution.',
    ],
  },
  'AJ.1.4': {
    body: [
      'Open **sus2** and **sus4** chords replace the 3rd with a 2nd or 4th. **Dsus2** (x-x-0-2-3-0), **Dsus4** (x-x-0-2-3-3), **Asus2** (x-0-2-2-0-0), **Asus4** (x-0-2-2-3-0), **Esus4** (0-2-2-2-0-0). Alternating them with the major chord ("hammering" the sus note on and off) is a classic folk and rock sound.',
    ],
    guitar:
      'Hold D and add or lift your pinky and middle finger on the high E string: D → Dsus4 → D → Dsus2 → D.',
    practice: ['Strum a D chord in a steady pattern, adding Dsus4 on the "&" of beat 2 and Dsus2 on the "&" of beat 4.'],
  },
  'AJ.1.5': {
    body: [
      '**Add9** chords add the 9th to a major triad, keeping the 3rd. **Cadd9** (x-3-2-0-3-3) is the famous one. With G (3-2-0-0-3-3), Dsus4 (x-x-0-2-3-3) and Em7 (0-2-0-0-3-3), the ring and pinky fingers stay on the 3rd frets of the B and E strings throughout, giving a ringing, modern acoustic sound.',
    ],
    guitar:
      'This "anchored" chord family is the sound of countless acoustic pop songs.',
    practice: ['Play G–Cadd9–Dsus4–Em7 keeping fingers 3 and 4 planted on the top two strings.'],
  },
  'AJ.1.6': {
    body: [
      'A full **F** chord needs a barre, which is hard for beginners. Easier options: **Fmaj7** (x-x-3-2-1-0) sounds soft and works in most songs; the **"small F"** (x-x-3-2-1-1) is a mini barre on the top two strings; and **F/C** (x-3-3-2-1-1) adds a bass note.',
      'Use these as stepping stones while you build up to the full barre chord.',
    ],
    guitar:
      'Fmaj7 to C is a very easy, beautiful change: just move two fingers.',
    practice: ['Play C–Fmaj7–C–G, then replace Fmaj7 with the small F (x-x-3-2-1-1).'],
  },
  'AJ.1.7': {
    body: [
      'Smooth chord changes are what make songs sound like songs. The **one-minute changes** exercise (popularised by Justin Sandercoe) is simple: choose two chords, set a timer for one minute and count how many clean changes you make. Track your score daily and it rises quickly.',
      'Tips: look at the next chord before you move, move all fingers together, and keep strumming even if the chord isn\'t perfect.',
    ],
    guitar:
      'Practise slowly with a metronome too: change exactly on beat 1 every bar.',
    practice: [
      'Do one-minute changes for G–C, C–D and Am–E. Write your score in "My notes".',
      'Play G–C–D–G with the metronome at 60 BPM, changing exactly on beat 1.',
    ],
  },
  'AJ.1.8': {
    body: [
      'An **anchor finger** stays on the same fret when you change chords; a **pivot finger** stays on the same string and slides. Using them makes changes faster and smoother: from C to Am, the index and middle fingers stay put; from G to Cadd9, fingers 3 and 4 stay planted.',
    ],
    guitar:
      'For any change, ask: which finger can stay where it is? Move that one last (or not at all).',
    practice: ['Play C–Am–Dm–G and find the anchor or pivot finger in each change.'],
  },
  'AJ.2.1': {
    body: [
      '**E-shape barre chords** take the open E chord shape and move it up the neck with your index finger barring all six strings (acting as the nut). The root is on the **6th string**, so the fret number tells you the chord: fret 1 = F, fret 3 = G, fret 5 = A.',
      'Change the shape to get **minor** (Em shape), **7** (E7 shape) and **m7** (Em7 shape). Four shapes, twelve frets: 48 chords.',
    ],
    guitar:
      'F major: 1-3-3-2-1-1. F minor: 1-3-3-1-1-1. F7: 1-3-1-2-1-1. Fm7: 1-3-1-1-1-1.',
    practice: [
      'Play the E-shape major barre at frets 1, 3, 5 and 7 (F, G, A, B). Check every string rings.',
      'Play the minor, 7 and m7 versions at fret 5 (Am, A7, Am7).',
    ],
  },
  'AJ.2.2': {
    body: [
      '**A-shape barre chords** move the open A chord up the neck, with the root on the **5th string**. Fret 3 = C, fret 5 = D, fret 7 = E. Minor (Am shape), 7 and m7 versions follow the same idea.',
      'Together, E- and A-shape barre chords let you play any major or minor chord in two places near each other.',
    ],
    guitar:
      'C major: x-3-5-5-5-3 (many players barre the D, G and B strings with the ring finger). Cm: x-3-5-5-4-3. C7: x-3-5-3-5-3. Cm7: x-3-5-3-4-3.',
    practice: [
      'Play A-shape barre chords at frets 3, 5 and 7 (C, D, E).',
      'Play a progression using only barre chords: G (E-shape, fret 3) – C (A-shape, fret 3) – D (A-shape, fret 5) – Em (E-shape, fret 7).',
    ],
  },
  'AJ.2.3': {
    body: [
      'The other CAGED shapes (**C, G and D**) can be barred too, though they are harder and often played as partial versions. They complete the CAGED picture, giving five ways to play every major chord, and are great sources of smaller, colourful voicings on the top strings.',
    ],
    guitar:
      'Practise the C-shape (D major: **x-5-4-2-3-2**) and the D-shape with the root on the D string (G major: **x-x-5-7-8-7**).',
  },
  'AJ.2.4': {
    body: [
      'A **partial barre** presses only some of the strings with one finger, like the small F (barring the top two strings) or the A-shape chord (barring three strings with one finger). **Mini barres** make chords easier and leave other fingers free for melody notes.',
    ],
    guitar:
      'Practise barring just two or three strings with the index finger at fret 5 and letting the rest ring.',
  },
  'AJ.2.5': {
    body: [
      'Barre chords are hard at first. Common fixes: roll the index finger slightly onto its **bony side**; place it **close to the fret**; use your **arm weight** (pull back gently) rather than squeezing with the thumb; keep the thumb low behind the neck; check that the other fingers land on their tips. Pick each string to find the one that buzzes, then adjust.',
      'Barre chords on a well set-up guitar with light strings are much easier, so check your action if you struggle.',
    ],
    guitar:
      'Practise the barre alone first: barre all six strings at fret 5 and pick each string until all ring clearly.',
    practice: [
      'Barre fret 5 with just your index finger and pick each string. Adjust until all six ring.',
      'Play the F barre chord, pick each string, and fix any that buzz or are muted.',
      'Do one-minute changes between C (open) and F (barre).',
    ],
  },
  'AJ.3.1': {
    body: [
      '**Power chords** play just the root and 5th (often plus the octave). With the **root on the 6th string**: root, then two frets up on the 5th and 4th strings. With the **root on the 5th string**: the same shape moved over. They are movable, easy and sound massive with distortion.',
    ],
    guitar:
      'G5: 3-5-5-x-x-x. C5: x-3-5-5-x-x. Mute the unused strings with the underside of your index finger.',
    practice: [
      'Play G5–C5–D5 and E5–G5–A5 with palm-muted eighth notes at 100 BPM.',
      'Play a riff that moves between 6th- and 5th-string power chords without lifting your hand far.',
    ],
  },
  'AJ.3.2': {
    body: [
      '**Octave chords** play a note and its octave, muting the string in between: root on the 6th string, octave on the 4th string two frets higher (or 5th → 3rd string). They give a punchy, focused sound used in rock, funk and jazz (Wes Montgomery-style melodies).',
    ],
    guitar:
      'Use the index finger on the root and the ring or pinky on the octave, letting the index finger lightly mute the string between.',
  },
  'AJ.3.3': {
    body: [
      '**Thumb-over** grips use the fretting-hand thumb wrapped over the neck to fret the low E string. This frees fingers for other notes and allows chord voicings (like Hendrix-style F#m or D/F♯) that can\'t be played otherwise.',
    ],
    guitar:
      'D/F♯: thumb on the 2nd fret of the low E, then a normal D shape. It makes the progression G–D/F♯–Em smooth and beautiful.',
  },
  'AJ.3.4': {
    body: [
      'A **double stop** is two notes played together. Double stops in **3rds** or **6ths** from the scale are a classic way to add harmony to riffs and solos, used heavily in country, soul, R&B and classic rock (Hendrix\'s "Little Wing" style fills).',
    ],
    guitar:
      '6ths on the G and high E strings (mute the B string): in C, play G/E-string frets **5/5** (C–A), **7/7** (D–B), **9/8** (E–C), **10/10** (F–D) and keep moving along the scale.',
    practice: ['Play the C major scale in 3rds on the G and B strings, moving up the neck in pairs.'],
  },
  'AJ.3.5': {
    body: [
      '**Palm-muted chugging** rests the side of the picking hand lightly on the strings near the bridge while playing power chords or the low string. It gives the tight, percussive "chug" of hard rock and metal. Pressure and position control how muted it sounds.',
    ],
    guitar:
      'Find the sweet spot: too close to the neck and the notes die completely; too close to the bridge and they ring through.',
    practice: [
      'Palm-mute eighth notes on the open low E at 100 BPM, all downstrokes.',
      'Alternate palm-muted chugs with open, ringing power chord accents.',
    ],
  },
  'AJ.4.1': {
    body: [
      'Small **triads on the top three strings** (G, B, high E) are bright, clear and easy to move. Session guitarists use them to fill space in a band without clashing with bass and keyboards. Each chord has three shapes (inversions) along the neck.',
    ],
    guitar:
      'D major on top strings: 2-3-2, 7-7-5, 11-10-10. Use them to play a progression high on the neck.',
  },
  'AJ.4.2': {
    body: [
      '**Seventh-chord shapes** (maj7, 7, m7, m7♭5) with roots on the **6th, 5th and 4th strings** let you play any jazz or soul chord progression. Learn one shape per chord type per string, then mix them to keep your hand in one area of the neck.',
    ],
    guitar:
      'Root 6: Gmaj7 3-x-4-4-3-x, G7 3-x-3-4-3-x, Gm7 3-x-3-3-3-x. Root 5: Cmaj7 x-3-5-4-5-x, C7 x-3-5-3-5-x, Cm7 x-3-5-3-4-x.',
    practice: ['Play a ii–V–I in G using root-6 and root-5 shapes: Am7 (5-x-5-5-5-x) – D7 (x-5-7-5-7-x) – Gmaj7 (3-x-4-4-3-x).'],
  },
  'AJ.4.3': {
    body: [
      'A **drop-2** voicing takes a close-position seventh chord and drops the **second-highest note** down an octave. The result fits beautifully on four adjacent guitar strings (usually D-G-B-E or A-D-G-B), with a smooth, piano-like spread. Drop-2 voicings are the standard jazz guitar comping vocabulary.',
    ],
  },
  'AJ.4.4': {
    body: [
      'A **drop-3** voicing drops the **third-highest note** of a close-position chord down an octave. It produces a wide voicing with a string skipped (often root on the 6th or 5th string with the top three strings), giving a full, open jazz sound like Freddie Green\'s rhythm chords.',
    ],
  },
  'AJ.4.5': {
    body: [
      '**Shell voicings** play just the **root, 3rd and 7th** of a seventh chord. They are small, quick to move, and contain the notes that define the chord\'s quality, which is why jazz comping and big band rhythm guitar rely on them.',
    ],
    guitar:
      'Root-6 shells: Gmaj7 3-x-4-4, G7 3-x-3-4, Gm7 3-x-3-3. Root-5 shells: Cmaj7 x-3-x-4-5, C7 x-3-x-3-5, Cm7 x-3-x-3-4.',
    practice: ['Play the chords of a 12-bar blues in G using only shell voicings.'],
  },
  'AJ.4.6': {
    body: [
      'Jazz guitar uses extended and altered chords: **9** chords (x-3-2-3-3-3 for C9), **13** chords (3-x-3-4-5-x for G13), and altered dominants like **7♭9** (x-3-2-3-2-x for C7♭9) and **7#9**. These replace simple chords to add colour and tension.',
    ],
  },
  'AJ.4.7': {
    body: [
      '**Quartal voicings** stack 4ths. On guitar, three adjacent strings fretted at the same fret (on strings tuned in 4ths, not crossing G–B) give an instant quartal chord. They sound open and modern, typical of modal jazz and fusion.',
    ],
    guitar:
      'Barre the low E, A and D strings at fret 5: A–D–G, a quartal chord. Move it around within a Dorian scale.',
  },
  'AJ.4.8': {
    body: [
      '**Spread** or **open voicings** separate the chord tones widely across the strings, often skipping strings. They sound bigger and more orchestral than tight shapes and are used in fingerstyle, jazz and ambient playing.',
    ],
  },
  'AJ.4.9': {
    body: [
      '**Cluster** and **piano-style** voicings put notes a 2nd apart (C–D–E). On guitar, they often need an open string or a big stretch, creating shimmering textures used in modern jazz and ambient guitar.',
    ],
  },
  'AJ.4.10': {
    body: [
      '**Inversions** put a note other than the root in the bass. On guitar, they appear as **slash chords**: C/E (0-3-2-0-1-0), G/B (x-2-0-0-3-3), D/F♯ (2-x-0-2-3-2). Inversions make bass lines smoother and give you many ways to voice each chord.',
    ],
    guitar:
      'Play G–D/F♯–Em–C: the bass walks down G–F♯–E–C.',
    practice: ['Play C–G/B–Am–G–F–C/E–Dm–G and follow the bass line with your ear.'],
  },
  'AJ.4.11': {
    body: [
      '**Diminished 7th** chords are symmetric in minor 3rds, so any shape repeats every **3 frets** and any note can be the root. **Augmented** triads are symmetric in major 3rds, so they repeat every **4 frets**. This makes them easy to move around and very useful as passing chords.',
    ],
    guitar:
      'Play a dim7 shape (x-x-1-2-1-2) and slide it up in 3-fret jumps: same chord, new inversion each time.',
  },
  'AJ.4.12': {
    body: [
      '**Voice-led comping** chooses each chord voicing so its notes move as little as possible from the previous chord, especially the top note and the 3rds and 7ths. The result sounds smooth and professional, as if the chords were a set of singing voices.',
    ],
    guitar:
      'In a ii–V–I, the 7th of each chord moves down a half step to the 3rd of the next: Dm7 (C) → G7 (B), G7 (F) → Cmaj7 (E).',
  },
  'AJ.4.13': {
    body: [
      '**Chord melody** plays a song\'s melody and its harmony at the same time on one guitar, usually with the melody as the top note of each chord. It is a core skill for solo jazz and fingerstyle guitar.',
    ],
    guitar:
      'Start simple: play the melody of a song on the top strings, and add a chord underneath on the first beat of each bar.',
  },
  'AJ.4.14': {
    body: [
      '**Artificial-harmonic chords** (as in Lenny Breau and Chet Atkins\' playing) mix artificial harmonics, plucked an octave above the fretted notes, with normally plucked notes, creating a harp-like cascade of chord tones.',
    ],
  },
  'AJ.4.15': {
    body: [
      'Any chord can be built on the fretboard from its **formula**: find the root, then locate the 3rd, 5th, 7th and extensions nearby using interval shapes. For C7♯9: root C, 3rd E, ♭7 B♭, ♯9 D♯. Arrange them on adjacent strings within a comfortable stretch.',
      'This frees you from chord dictionaries: you can work out any chord yourself.',
    ],
    guitar:
      'Fretwise\'s chord library shows each chord\'s formula alongside the shapes: compare them to see how the formula becomes a voicing.',
    practice: [
      'Build Cmaj7 from its formula (C E G B) in a new position without a chart, then check it in the chord library.',
      'Build Am9 (A C E G B) the same way.',
    ],
  },
} satisfies ExplanationMap
