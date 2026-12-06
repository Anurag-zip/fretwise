import type { ExplanationMap } from '../explanations'

// Section M · Chord Progressions & Cadences
export default {
  'M.1.1': {
    body: [
      'A **cadence** is a harmonic "punctuation mark" at the end of a phrase: a chord progression (usually two chords) that gives a sense of pause or ending. A strong cadence is like a full stop; a weak one is like a comma or a question mark.',
      'The main types are the **authentic** (V–I, full stop), **half** (ending on V, a comma), **plagal** (IV–I, "Amen") and **deceptive** (V–vi, a surprise). Recognising cadences helps you hear the structure of any piece.',
    ],
    guitar:
      'Listen for where phrases end in songs you play: usually the last two chords before a pause or a new section are a cadence.',
    practice: [
      'Play C–F–G–C (authentic), C–F–C–G (half), C–G–F–C (plagal ending) and C–F–G–Am (deceptive). Describe how each one ends.',
    ],
  },
  'M.1.2': {
    body: [
      'A **perfect authentic cadence** (PAC) is **V–I** with both chords in root position and the **tonic in the melody** on the final chord. It is the strongest, most final cadence in tonal music, used at the end of pieces and major sections.',
    ],
    guitar:
      'Play G7 → C with the high E string landing on C (1st fret of the B string or 8th fret of the high E). The melody resolving to the root makes it "perfect".',
  },
  'M.1.3': {
    body: [
      'An **imperfect authentic cadence** (IAC) is still V–I, but weaker: either a chord is inverted (V6–I) or the melody ends on the 3rd or 5th instead of the tonic. It closes a phrase, but leaves a sense that more is coming.',
    ],
    guitar:
      'Play G → C with the top note ending on E (open high E string) instead of C. It resolves, but less finally.',
  },
  'M.1.4': {
    body: [
      'A **half cadence** ends on the **V chord** (approached from I, ii, IV or vi). It sounds like a question or a comma: unfinished, waiting for an answer. Half cadences often end the first phrase of a pair, with the second phrase ending on I.',
    ],
    guitar:
      'Play a 4-bar phrase C–Am–F–G and stop. Then answer with C–Am–G–C. That question-and-answer pair is the most common phrase structure in music.',
    practice: ['Write two 4-bar phrases: the first ends on V (half cadence), the second on I (authentic cadence). Play them back to back.'],
  },
  'M.1.5': {
    body: [
      'The **Phrygian half cadence** is a special half cadence in minor: **iv6–V** (Dm/F–E in A minor). The bass moves down by a half step (F → E), echoing the Phrygian mode. It was very common in Baroque music, often at the end of slow movements.',
    ],
  },
  'M.1.6': {
    body: [
      'The **plagal cadence** is **IV–I** (F–C). It is gentler than V–I and has a warm, hymn-like sound, which is why it is called the **"Amen" cadence** (sung at the end of hymns). It often follows an authentic cadence as an extra ending.',
      'In rock and gospel, IV–I is also used as a powerful main cadence.',
    ],
    guitar:
      'Play D–A (IV–I in A). Then try the minor plagal: Dm–A (iv–I), a beautifully emotional variation.',
  },
  'M.1.7': {
    body: [
      'A **deceptive cadence** (or interrupted cadence) goes **V → vi** instead of V → I: G7 → Am in C. The ear expects home, but gets a minor-key surprise. It delays the real ending and creates emotion, often extending a phrase before the final cadence.',
    ],
    guitar:
      'Play C–F–G7 and go to Am instead of C. Then repeat F–G7 and finally resolve to C.',
    practice: ['Play C–F–G7–Am | F–G7–C. Notice how the deceptive cadence makes the final resolution stronger.'],
  },
  'M.1.8': {
    body: [
      'An **evaded cadence** sets up a strong V–I, but at the last moment the expected tonic is replaced by something else, often V6/5 of IV or a first-inversion I, so the phrase keeps going instead of ending. It is a way of extending phrases.',
    ],
  },
  'M.1.9': {
    body: [
      'The **backdoor cadence** is **♭VII7–I** (B♭7 → C), often preceded by iv (Fm7–B♭7–Cmaj7). Instead of resolving from V, it resolves from a dominant chord a whole step below the tonic, giving a soft, soulful, slightly unexpected sound common in jazz standards and soul.',
    ],
    guitar:
      'Play Fm7–B♭7–Cmaj7 and compare with Dm7–G7–Cmaj7.',
  },
  'M.1.10': {
    body: [
      'The **Landini cadence**, named after the 14th-century composer Francesco Landini, has the melody step down from the leading tone to the 6th degree and then leap up to the tonic (7–6–1), a characteristic decoration of medieval and early Renaissance cadences.',
    ],
  },
  'M.1.11': {
    body: [
      '**Galant schemata** are stock musical patterns that 18th-century composers learned and combined, described by Robert Gjerdingen. The **Romanesca** has a descending bass; the **Prinner** is a soft "answer" with a 6-5-4-3 melody; the **Monte** climbs by step; the **Fonte** descends by step. They are building blocks of Classical style.',
    ],
  },
  'M.1.12': {
    body: [
      'The **double-plagal cadence** is **♭VII–IV–I** (B♭–F–C), two plagal (4th-up) motions in a row. It is a big rock sound, used in "Hey Jude" (the outro) and many anthems.',
    ],
    guitar:
      'Play D–A–E in E (♭VII–IV–I) with big open chords.',
  },
  'M.1.13': {
    body: [
      'Rock music has its own cadences, built from **modal** chords. **♭VII–I** (D–E in E) gives a triumphant, Mixolydian ending. **♭VI–♭VII–i** (F–G–Am) is an epic, Aeolian "rising" cadence common in metal and power ballads. Both avoid the classical leading tone.',
    ],
    guitar:
      'Play F–G–Am with power chords, then C–D–E. Both are huge, anthemic rock endings.',
  },
  'M.1.14': {
    body: [
      'Secondary dominants can also resolve **deceptively**: V7/ii (A7) might move to something other than Dm, such as B♭ or F. This keeps the progression moving and adds surprise, common in Romantic music and jazz.',
    ],
  },
  'M.2.1': {
    body: [
      '**I–IV–V–I** uses the three primary chords: tonic, subdominant, dominant, home. It is the foundation of folk, blues, country, rock \'n\' roll and early pop: "La Bamba", "Twist and Shout" and thousands of others.',
      'It contains every note of the major scale, so it fully defines the key.',
    ],
    guitar:
      'In the five main guitar keys: G–C–D–G, C–F–G–C, D–G–A–D, A–D–E–A, E–A–B7–E.',
    practice: [
      'Play I–IV–V–I in G, A and E with a steady strum at 90 BPM.',
      'Play it as a rock \'n\' roll riff with power chords and a shuffle feel.',
    ],
  },
  'M.2.2': {
    body: [
      '**I–V–vi–IV** (C–G–Am–F) is one of the most-used progressions in modern pop, sometimes called the **"axis" progression**. Its rotations are equally common: vi–IV–I–V, IV–I–V–vi. Songs from "Let It Be" to "Someone Like You" use it.',
      'It balances happy (I, V, IV) and sad (vi), which makes it emotionally flexible.',
    ],
    guitar:
      'In G: G–D–Em–C. In C: C–G–Am–F. In D: D–A–Bm–G.',
    practice: [
      'Play G–D–Em–C with a pop strum (D–DU–UDU) at 90 BPM.',
      'Sing or hum a melody over it, then find a song that uses it.',
    ],
  },
  'M.2.3': {
    body: [
      '**vi–IV–I–V** (Am–F–C–G) is a rotation of the axis progression starting on the minor chord. Starting on vi gives it a more melancholic, emotional character, often called the "sensitive female chord progression". It is huge in 2000s pop and rock.',
    ],
    guitar:
      'Em–C–G–D in G, or Am–F–C–G in C.',
    practice: ['Play Am–F–C–G and then C–G–Am–F. Same chords, different starting point, different mood.'],
  },
  'M.2.4': {
    body: [
      '**I–vi–IV–V** (C–Am–F–G) is the **50s** or **doo-wop progression**: "Stand by Me", "Earth Angel", "Every Breath You Take". Its roots descend by 3rds then rise to V, giving a nostalgic, romantic feel. A common variant uses ii instead of IV (I–vi–ii–V).',
    ],
    guitar:
      'G–Em–C–D, the classic 50s sound. Try it with a 12/8 doo-wop feel.',
    practice: ['Play G–Em–C–D in 12/8 (four slow beats, each divided in three), arpeggiating each chord.'],
  },
  'M.2.5': {
    body: [
      '**ii–V–I** (Dm7–G7–Cmaj7) is **the** progression of jazz. The ii (predominant) leads to V (dominant), which resolves to I (tonic), all by root motion of descending 5ths. Jazz standards are built from chains of ii–V–Is in different keys.',
      'Learning to play, hear and improvise over ii–V–I in all keys is the core of jazz study.',
    ],
    guitar:
      'Learn ii–V–I with roots on the 6th and 5th strings: Dm7 (x-5-7-5-6-5) – G7 (3-5-3-4-3-3) – Cmaj7 (x-3-5-4-5-3).',
    practice: [
      'Play Dm7–G7–Cmaj7 slowly with smooth voice leading.',
      'Move it to other keys: Am7–D7–Gmaj7, Em7–A7–Dmaj7.',
    ],
  },
  'M.2.6': {
    body: [
      'The **12-bar blues** is a 12-bar chord pattern using I, IV and V (usually all dominant 7ths): **I I I I | IV IV I I | V IV I V**. In A: A7 ×4, D7 ×2, A7 ×2, E7, D7, A7, E7 (turnaround). Variations include the "quick change" (IV in bar 2).',
      'It is the foundation of blues, rock \'n\' roll, and much jazz and rock, and the most common jam format in the world.',
    ],
    guitar:
      'Play the classic shuffle pattern: on the A and D strings, alternate root–5th and root–6th (A5 to A6). Move the pattern to D and E for the IV and V.',
    practice: [
      'Play a 12-bar blues in A with the shuffle pattern at 80 BPM.',
      'Solo over it for one chorus with A minor pentatonic.',
    ],
  },
  'M.2.7': {
    body: [
      'Shorter and longer blues forms exist too. The **8-bar blues** compresses the form (e.g. I–V–IV–IV–I–V–I–V; "Key to the Highway"). The **16-bar blues** extends it, often by repeating the first four bars or adding a longer IV section ("Watermelon Man").',
    ],
  },
  'M.2.8': {
    body: [
      'Pachelbel\'s Canon uses **I–V–vi–iii–IV–I–IV–V** (D–A–Bm–F♯m–G–D–G–A in D). It is a descending pattern that sounds noble and inevitable, and has been reused in countless pop songs ("Basket Case", "Memories", "Graduation").',
    ],
    guitar:
      'Play D–A–Bm–F♯m–G–D–G–A with fingerpicking. The descending bass line D–C♯–B–A–G–F♯–G–A is the key.',
  },
  'M.2.9': {
    body: [
      'The **circle progression** **vi–ii–V–I** (Am–Dm–G–C) moves each root down a 5th to the tonic. It is a powerful, satisfying way to approach home, common in jazz, Motown and old standards ("I Got Rhythm" turnarounds).',
    ],
    guitar:
      'Am7–Dm7–G7–Cmaj7, then loop it. It is also a great turnaround.',
  },
  'M.2.10': {
    body: [
      'The **Andalusian progression** is **i–♭VII–♭VI–V** (Am–G–F–E). A descending minor progression ending on a major V, it carries a dramatic, Spanish flavour. It is found in flamenco, "Hit the Road Jack", "Sultans of Swing" (verse) and much more.',
    ],
    guitar:
      'Play Am–G–F–E with flamenco-style rasgueado (fanned strums).',
  },
  'M.2.11': {
    body: [
      'The **Mixolydian rock progression** **I–♭VII–IV–I** (A–G–D–A) uses the ♭VII chord borrowed from Mixolydian. It sounds bright but rough, a classic rock anthem sound ("Sweet Home Alabama", "Sympathy for the Devil").',
    ],
    guitar:
      'D–C–G–D or A–G–D–A, played with open chords and a driving strum.',
    practice: ['Play A–G–D–A with a rock strum, then improvise with A Mixolydian (or A minor + major pentatonic).'],
  },
  'M.2.12': {
    body: [
      '**Rhythm changes** is the chord progression of George Gershwin\'s "I Got Rhythm": an AABA form whose A sections are fast I–vi–ii–V turnarounds and whose B section (bridge) is a chain of dominant 7ths moving round the circle of fifths (III7–VI7–II7–V7). After the blues, it is the most common form in jazz.',
    ],
  },
  'M.2.13': {
    body: [
      'The **Royal Road** progression **IV–V–iii–vi** (Fmaj7–G7–Em7–Am in C) is hugely popular in J-pop, anime and Japanese game music. It has an emotional, yearning quality, leading from bright chords to the minor vi.',
    ],
    guitar:
      'Play Fmaj7–G–Em7–Am, then loop it.',
  },
  'M.2.14': {
    body: [
      'The **ragtime progression** is a chain of dominant 7ths around the circle of fifths: **III7–VI7–II7–V7–I** (E7–A7–D7–G7–C). Each chord is a secondary dominant of the next. It is the sound of ragtime, early jazz and old-time music ("Salty Dog", "Alice\'s Restaurant").',
    ],
    guitar:
      'Play E7–A7–D7–G7–C in open position: very guitar-friendly.',
  },
  'M.2.15': {
    body: [
      'A **turnaround** is a short progression at the end of a section that leads back to the beginning. Common ones: **I–vi–ii–V** (C–Am–Dm–G7) and **iii–VI–ii–V** (Em7–A7–Dm7–G7). In blues, the last two bars often use a chromatic turnaround lick.',
    ],
    guitar:
      'At the end of each chorus, play a I–vi–ii–V turnaround to send the song back to the start.',
  },
  'M.2.16': {
    body: [
      'A **line cliché** keeps a chord in place while one inner voice moves chromatically: **Am–Am(maj7)–Am7–Am6** (A–G♯–G–F♯) or C–C+–C6–C7. It creates gentle motion over a static harmony, as in "Stairway to Heaven", "My Funny Valentine" and "Something".',
    ],
    guitar:
      'Am (x-0-2-2-1-0) → Am(maj7) (x-0-2-1-1-0) → Am7 (x-0-2-0-1-0) → Am6 (x-0-2-2-1-2).',
    practice: ['Play the Am line cliché slowly, letting the moving note on the G string sing out.'],
  },
  'M.2.17': {
    body: [
      'A **descending bass** line walks down by step under changing chords: C–G/B–Am–Am/G–F. The **lament bass** is a descending minor tetrachord (A–G–F–E, often chromatic: A–G♯–G–F♯–F–E), used since the Baroque to express grief ("Dido\'s Lament") and in many pop songs.',
    ],
    guitar:
      'Play C–G/B–Am–Am/G–F–C/E–Dm–G: a beautiful descending bass line for guitar.',
  },
  'M.2.18': {
    body: [
      '**La Folia** is a famous Renaissance and Baroque chord pattern in minor: i–V–i–♭VII–♭III–♭VII–i–V (Dm–A–Dm–C–F–C–Dm–A). Over 150 composers, from Corelli to Rachmaninoff, wrote variations on it.',
    ],
  },
  'M.2.19': {
    body: [
      'The **Romanesca** is a Renaissance and Galant pattern with a **descending bass**, often down by 4ths and up by steps (I–V–vi–iii …), the same ancestor as Pachelbel\'s Canon. It was used as a basis for improvisation and variation.',
    ],
  },
  'M.2.20': {
    body: [
      '**Coltrane changes** (from "Giant Steps", 1959) move the tonic through three keys a **major 3rd apart** (B, G, E♭), each approached by its own V7. The tonal centres divide the octave into three equal parts, creating a famously fast and challenging progression for improvisers.',
    ],
  },
  'M.2.21': {
    body: [
      'The **Montgomery-Ward bridge** is a jazz bridge progression: I7–IV, II7–V (C7–F, D7–G), climbing a whole step. It appears in tunes like "Rosetta", and its name supposedly comes from the old Montgomery Ward store, as a nickname among musicians.',
    ],
  },
  'M.2.22': {
    body: [
      'To write your own progression: choose a key, pick a **tonic** start, wander through **predominant** chords (IV, ii, vi), build tension with **V** and end with a cadence. Add colour with a borrowed chord (♭VI, iv), a secondary dominant (V/vi) or an unexpected bass note.',
      'Don\'t worry about rules: if it sounds good to you, it works. Loops of four chords are a great starting point.',
    ],
    guitar:
      'Try writing with chord shapes you love the sound of, then check them against the key to understand why they work.',
    practice: [
      'Write a 4-chord loop in G using at least one minor chord. Play it for 2 minutes.',
      'Add one borrowed chord (like E♭ or Cm in G) and see how the mood changes.',
    ],
  },
  'M.2.23': {
    body: [
      'To **analyse a progression**: find the key, label each chord with a Roman numeral, mark functions (T, PD, D), identify cadences, and look for chords outside the key (secondary dominants, borrowed chords). Then ask: why does this progression feel the way it does?',
    ],
    guitar:
      'Analyse the songs you play: you will quickly see how few progressions underpin most of popular music.',
    practice: ['Analyse the chord progression of a favourite song with Roman numerals and functions.'],
  },
  'M.2.24': {
    body: [
      'The **minor ii–V–i** is **iiø7–V7♭9–i** (Bm7♭5–E7♭9–Am). It is darker and more dramatic than the major version. The ♭9 on the V7 comes from harmonic minor and leads smoothly to the tonic\'s 5th.',
    ],
    guitar:
      'Bm7♭5 (x-2-3-2-3-x) – E7♭9 (x-7-6-7-6-x) – Am7 (x-0-2-0-1-0).',
  },
  'M.2.25': {
    body: [
      'The **"epic" minor** progression **i–♭VI–♭III–♭VII** (Am–F–C–G) is the minor-key rotation of the axis progression. It sounds grand, cinematic and heroic, used in film trailers, power ballads and EDM anthems.',
    ],
    guitar:
      'Play Am–F–C–G with big open chords and a steady eighth-note strum.',
  },
  'M.2.26': {
    body: [
      'The **Aeolian rock** progression **i–♭VII–♭VI–♭VII** (Am–G–F–G) shuttles between the tonic and the ♭VII–♭VI pair. It sounds dark, driving and heroic, typical of hard rock and metal ("All Along the Watchtower" uses i–♭VII–♭VI).',
    ],
    guitar:
      'Am–G–F–G with power chords and palm muting.',
  },
  'M.2.27': {
    body: [
      'A **plagal loop** alternates **I and IV** (C–F–C–F). With no dominant, it feels relaxed, gospel-like or hypnotic. Rock, soul, reggae and pop often loop I–IV or I–IV–I–V for whole songs.',
    ],
    guitar:
      'Loop A–D or E–A with a groove and solo over it with the major pentatonic.',
    practice: ['Loop E–A with a reggae or soul groove for 2 minutes. Then solo over it with E major pentatonic.'],
  },
  'M.2.28': {
    body: [
      'The **"Just the Two of Us" progression** (from Grover Washington Jr. and Bill Withers) is **IVmaj7–III7–vi7–v7–I7** (in F minor: D♭maj7–C7–Fm7–E♭m7–A♭7). Its chromatic descent and dominant chords make it the signature sound of neo-soul and lo-fi hip-hop.',
    ],
  },
  'M.2.29': {
    body: [
      'Bollywood and filmi music often blend Western harmony with Indian melody. Common patterns include **minor-key progressions** like i–♭VII–♭VI–♭VII and i–iv–♭VII–♭III, I–V–vi–IV in pop-style songs, and long **drone** sections where a raga-based melody unfolds over one chord. Harmonic minor and Phrygian dominant colours are frequent.',
    ],
    guitar:
      'Play Am–G–F–G and improvise a melody with slides and bends, imitating a filmi vocal line.',
  },
} satisfies ExplanationMap
