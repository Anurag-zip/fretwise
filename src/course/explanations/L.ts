import type { ExplanationMap } from '../explanations'

// Section L · Diatonic & Functional Harmony
export default {
  'L.1.1': {
    body: [
      'In tonal music, chords have **functions**, roles in the story of a progression. **Tonic** (I) is home and rest. **Predominant** (ii, IV) moves away from home and prepares the dominant. **Dominant** (V, vii°) creates tension that wants to resolve back to the tonic.',
      'Most progressions follow the path **T → PD → D → T**: C → F → G → C, or C → Dm → G7 → C. Knowing functions lets you understand, predict and write progressions, and substitute one chord for another with the same function.',
    ],
    guitar:
      'In G: tonic G (or Em, Bm), predominant C or Am, dominant D or D7. Try mixing and matching within each group.',
    practice: [
      'Play G–C–D–G, then G–Am–D–G, then Em–C–D7–G. All follow T → PD → D → T.',
      'Write your own 4-chord progression in C that follows the same path.',
    ],
  },
  'L.1.2': {
    body: [
      '**vi** and **iii** share two notes with **I**, so they can act as **tonic substitutes**. Am (A C E) shares C and E with C major (C E G). Using vi instead of I gives a softer, sadder "home", as in the **deceptive cadence** V → vi.',
      'iii (Em) is a weaker substitute: it shares notes with both I and V, so it can sound tonic or dominant depending on context.',
    ],
    guitar:
      'End a progression in C on Am instead of C and hear how it feels like a twist on going home.',
  },
  'L.1.3': {
    body: [
      '**Predominant** chords prepare the dominant. The main ones are **IV** and **ii** (and ii7, IVmaj7). They contain scale degree 4, which pushes toward 5. Other predominants include **♭VI**, the **Neapolitan ♭II** and **augmented sixth** chords.',
      'ii–V is the most common predominant-to-dominant motion in jazz; IV–V in rock and folk.',
    ],
    guitar:
      'Play C–F–G–C, then C–Dm–G–C. Both predominants lead to G, but Dm sounds smoother and more jazzy.',
  },
  'L.1.4': {
    body: [
      'The **dominant** function is held by **V** (especially V7) and **vii°**. Both contain the **leading tone** (scale degree 7), which pulls up to the tonic, and V7 and vii° contain the **tritone** between 4 and 7, which resolves inward to 3 and 1.',
      'This double pull is why V7 → I is the strongest motion in tonal music.',
    ],
    guitar:
      'Play G7 → C slowly and listen: B moves up to C, and F moves down to E.',
  },
  'L.1.5': {
    body: [
      '**Tension and release** is the basic drama of music. Tension comes from dissonance, unstable chords (like V7), rising pitch, loudness, rhythmic activity and delay. Release comes from resolution: consonance, the tonic chord, falling pitch, settling rhythm.',
      'Music that never builds tension is boring; music that never releases it is exhausting. Great progressions, melodies and solos balance the two.',
    ],
    guitar:
      'In a solo, build tension by holding a non-chord tone, bending up, or playing faster and higher, then release by landing on the root of the chord.',
    practice: [
      'Play a 4-bar phrase that rises and builds (louder, faster, higher), then resolves on the root in bar 4.',
      'Hold a G7 chord for 4 beats before resolving to C. Then hold it for 8. Feel the tension grow.',
    ],
  },
  'L.1.6': {
    body: [
      'The **leading tone** (scale degree 7) is a half step below the tonic and strongly wants to move **up** to it. In C major, B → C. In voice leading, the leading tone in a V chord should resolve up to the tonic, especially when it is in the top voice.',
      'This is why minor keys borrow a raised 7th (G♯ in A minor): to get that leading-tone pull.',
    ],
    guitar:
      'Over G7 → C, play the B on the 4th fret of the G string and resolve it up to C on the 5th fret.',
  },
  'L.1.7': {
    body: [
      '**Root motion** is the interval between the roots of successive chords. Motion **down a 5th** (or up a 4th), like G → C, is the strongest and most "functional". Motion **by 3rd** (C → Am) is smooth: the chords share two notes. Motion **by step** (F → G) is energetic: the chords share no notes.',
      'Progressions get their character from their root motion: circle-of-5ths progressions feel inevitable; stepwise motion feels driving.',
    ],
  },
  'L.1.8': {
    body: [
      '**Harmonic rhythm** is how often the chords change: once per bar, twice per bar, or every few bars. Speeding up the harmonic rhythm toward a cadence builds momentum; a slow harmonic rhythm feels relaxed or static.',
    ],
    guitar:
      'Play a progression with one chord per bar, then two chords per bar for the last two bars before the end. Hear the drive toward the cadence.',
  },
  'L.1.9': {
    body: [
      'The **phrase model** is the typical shape of a tonal phrase: start on **tonic**, move to **predominant**, then **dominant**, and resolve back to **tonic**: T–PD–D–T. Many phrases expand one area (lots of tonic) or stop at the dominant (a half cadence), but the underlying shape is the same.',
    ],
    guitar:
      'Write 4-bar phrases that follow T–PD–D–T: C | F | G | C, or Am | Dm | E | Am.',
  },
  'L.1.10': {
    body: [
      '**Prolongation** means extending one harmony over a longer stretch by decorating it with other chords that don\'t change its function: I–V6–I or I–IV64–I both stay "on tonic". Schenkerian analysis builds a whole theory of music on layers of prolongation.',
    ],
  },
  'L.1.11': {
    body: [
      'The **cadential 6/4** is a tonic chord in second inversion (I64) placed just before V at a cadence: I64–V–I. Although it looks like a tonic chord, it functions as a decoration of V: the 6th and 4th above the bass are suspensions that resolve down to the 5th and 3rd of V.',
      'It is everywhere in Classical music, and in the famous "big ending" of many pop ballads.',
    ],
  },
  'L.1.12': {
    body: [
      'Besides the cadential 6/4, there are three common second-inversion chords. A **passing 6/4** connects two positions of a chord via a stepwise bass (I–V64–I6). A **neighbour (pedal) 6/4** decorates a chord over a held bass (I–IV64–I). An **arpeggiated 6/4** arises when the bass simply moves through the notes of one chord.',
    ],
  },
  'L.1.13': {
    body: [
      'A **pedal point** is a note (usually in the bass) held or repeated while the chords above change, including chords that clash with it. A **tonic pedal** grounds the music; a **dominant pedal** builds suspense before a return to the tonic.',
    ],
    guitar:
      'Keep the open low E ringing while you play D, C and A shapes above it. That is a pedal point, used in countless rock and metal riffs.',
    practice: ['Let the open A string ring as a pedal and play A–G/A–D/A–A above it.'],
  },
  'L.1.14': {
    body: [
      'A **harmonic sequence** repeats a short chord pattern at different pitch levels. The **descending-fifths** sequence (vi–ii–V–I, or a longer chain) moves roots down by 5ths. The **ascending 5–6** sequence raises each chord by a step using a 5–6 motion above the bass. Sequences create momentum and predictability.',
    ],
  },
  'L.1.15': {
    body: [
      'A **circle-of-fifths progression** moves each chord\'s root down a 5th (up a 4th): **iii–vi–ii–V–I** (Em–Am–Dm–G–C). Each chord acts like a dominant to the next, creating a satisfying chain that leads home. Diatonic versions include one diminished chord (vii° → iii, or IV → vii°).',
      'It is the harmonic backbone of jazz standards ("Autumn Leaves", "Fly Me to the Moon") and much Baroque music.',
    ],
    guitar:
      'Play Am–Dm–G–C–F–B°–E–Am in A minor. That is the full diatonic circle, the progression of "Autumn Leaves".',
    practice: ['Play Em7–Am7–Dm7–G7–Cmaj7 with one chord per bar.'],
  },
  'L.1.16': {
    body: [
      'Jean-Philippe Rameau\'s **Treatise on Harmony** (1722) introduced the **fundamental bass**: the idea that every chord has a root, whatever its inversion, and that harmony moves by the motion of those roots. It laid the foundation for modern chord theory.',
    ],
  },
  'L.1.17': {
    body: [
      'Hugo Riemann\'s **function theory** (late 19th century) reduced all chords to three functions: **Tonic, Subdominant, Dominant** (T, S, D), with other chords as their relatives or substitutes. It is still the main harmony system taught in Germany and much of Europe.',
    ],
  },
  'L.1.18': {
    body: [
      'A **passing chord** connects two more important chords, usually with smooth, stepwise motion in the bass or another voice. Diatonic passing chords stay in the key (C–Dm–Em–F); **chromatic** passing chords use notes outside it (C–C♯°7–Dm). They add movement and colour without changing the basic progression.',
    ],
    guitar:
      'Between C and Dm, slide through C♯°7: a classic jazz and old-time pop move.',
  },
  'L.1.19': {
    body: [
      '**Diatonic substitution** replaces a chord with another from the key that shares most of its notes and the same function: **vi for I** (Am for C), **ii for IV** (Dm for F), **iii for I** (Em for C), **vii° for V** (B° for G). It is the simplest way to reharmonise a song.',
    ],
    guitar:
      'Take a I–IV–V–I song and substitute one chord in each bar. You keep the structure but get new colours.',
    practice: ['Play C–F–G–C, then C–Dm–G–Am (substituting ii for IV and vi for I at the end).'],
  },
  'L.1.20': {
    body: [
      '**Non-functional** (colouristic) harmony uses chords for their sound and colour rather than their tonal function. Parallel chords moving together (C–D–E–D), chords chosen for mood, or progressions that never resolve are common in Debussy, film scores, ambient music and modern pop.',
    ],
    guitar:
      'Slide one chord shape (like a maj7 or sus2) up and down the neck: the parallel motion ignores function and creates pure colour.',
  },
  'L.1.21': {
    body: [
      'Much modern pop, hip-hop, EDM and rock is built on **loops**: a short progression (often 2 or 4 chords) repeated throughout. A **two-chord shuttle** (like I–IV or i–♭VII) creates a hypnotic, static feel, putting the focus on groove, melody and production rather than harmonic movement.',
    ],
    guitar:
      'Loop Am–G or C–F and improvise a melody over it. Many hit songs are built on exactly this.',
  },
  'L.1.22': {
    body: [
      'To **harmonise a melody**, find the key, then for each strong beat (or each bar) choose a chord that contains the main melody note. Use mostly I, IV and V; add ii, vi and iii for colour; end phrases with cadences. Non-chord tones in the melody (passing and neighbour notes) don\'t need their own chords.',
    ],
    guitar:
      'Take a simple melody like "Twinkle Twinkle" in C, and choose C, F or G for each bar based on the main notes.',
    practice: ['Harmonise the first 8 bars of a simple melody in C using only C, F, G and Am. Try two different versions and compare.'],
  },
  'L.2.1': {
    body: [
      'Natural minor has no leading tone: its 7th is a whole step below the tonic, so its v chord (Em in A minor) is minor and weak. Composers **raise the 7th** (G → G♯) to create a **major V** (E or E7) and a strong pull to the tonic. This is where the harmonic minor scale comes from.',
    ],
    guitar:
      'Play Am–Em–Am, then Am–E7–Am. The G♯ in E7 makes the return to Am far stronger.',
  },
  'L.2.2': {
    body: [
      'A **Picardy third** ends a minor-key piece on a **major** tonic chord: a piece in A minor ending on A major. The sudden brightness gives a sense of hope or transcendence. It was very common in Baroque music and still appears in film and pop.',
    ],
    guitar:
      'Play Am–Dm–E7 and end on A major instead of Am.',
  },
  'L.2.3': {
    body: [
      'In a minor key, the dominant can be a **minor v** (natural minor) or a **major V** (harmonic minor). Major V (with the leading tone) gives strong, classical-sounding resolutions. Minor v sounds softer, more modal and folky, typical of rock, folk and pop.',
    ],
    guitar:
      'Compare Am–Dm–Em–Am with Am–Dm–E–Am: same progression, different dominant.',
  },
  'L.2.4': {
    body: [
      'The **Andalusian cadence** is a descending four-chord pattern in minor: **i–♭VII–♭VI–V** (Am–G–F–E). The bass walks down by step and lands on a major V, giving a dramatic, Spanish, flamenco feel. It appears in flamenco, "Hit the Road Jack", "Stray Cat Strut" and countless rock songs.',
    ],
    guitar:
      'Play Am–G–F–E with flamenco-style strums, and use E Phrygian dominant over the E chord.',
    practice: ['Loop Am–G–F–E for 2 minutes with a strong rhythm, then improvise over it with A harmonic minor.'],
  },
  'L.2.5': {
    body: [
      'Rock and pop often use **modal** minor harmony instead of classical minor. **Aeolian** harmony uses the natural minor chords i, ♭III, iv, v, ♭VI, ♭VII, with progressions like i–♭VI–♭VII or i–♭VII–♭VI. **Dorian** harmony features a **major IV** chord (Am–D), giving a brighter minor sound.',
      'These progressions avoid the leading tone, which gives rock its distinctive, unclassical sound.',
    ],
    guitar:
      'Aeolian: Am–F–G–Am. Dorian: Am–D–Am–D. Try soloing over each and hear the 6th (F vs F♯) change.',
  },
  'L.3.1': {
    body: [
      'The **descending-fifths sequence** moves each chord root down a 5th (or up a 4th): I–IV–vii°–iii–vi–ii–V–I. Each chord acts like the dominant of the next. It is the most common sequence in Baroque music and in jazz standards.',
    ],
  },
  'L.3.2': {
    body: [
      'The **ascending-fifths sequence** moves each root up a 5th (I–V–ii–vi–iii …). It is much rarer, because each move goes "away" from home rather than toward it, but it creates a sense of rising energy.',
    ],
  },
  'L.3.3': {
    body: [
      'The **descending 5–6 sequence** (the "Pachelbel" sequence) moves the bass down by a 4th, then up by a step, repeatedly: I–V–vi–iii–IV–I–IV–V. The upper voices often move in parallel 3rds or form 5–6 motions above the bass. It is the progression of Pachelbel\'s Canon and countless pop songs.',
    ],
  },
  'L.3.4': {
    body: [
      'The **ascending 5–6 sequence** raises the music stepwise: over a bass that climbs by step, the upper voice alternates a 5th and a 6th above it, turning root-position chords into first-inversion ones and back (I–vi6–ii–vii°6–iii …). It is a way to climb smoothly.',
    ],
  },
  'L.3.5': {
    body: [
      'The **descending-thirds sequence** moves roots down by 3rds: I–vi–IV–ii (C–Am–F–Dm). Consecutive chords share two notes, so it sounds very smooth. It is the basis of the 50s progression (I–vi–IV–V).',
    ],
  },
  'L.3.6': {
    body: [
      '**Chromatic sequences** apply the sequence idea with chromatic chords, typically a chain of **dominant 7ths** (E7–A7–D7–G7–C) or chords whose roots move by half step. They are common in Romantic music, jazz turnarounds and ragtime.',
    ],
  },
} satisfies ExplanationMap
