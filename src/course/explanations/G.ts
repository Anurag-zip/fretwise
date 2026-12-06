import type { ExplanationMap } from '../explanations'

// Section G · Modes
export default {
  'G.1.1': {
    body: [
      '**Ionian** is the 1st mode of the major scale, which is simply the **major scale** itself: **1 2 3 4 5 6 7**. C Ionian = C D E F G A B. It is bright, happy and resolved.',
      'In modal thinking, Ionian is the reference point: every other mode is described by how it differs from it. Its characteristic notes are the major 3rd and major 7th, and the natural 4th, which sits a half step above the 3rd and creates a gentle "avoid note" tension over a major chord.',
    ],
    guitar:
      'Use it over major and maj7 chords that act as the I chord. Most pop melodies over major chords are Ionian.',
    practice: [
      'Play C Ionian over a Cmaj7 chord and land phrases on C, E, G or B.',
      'Hold the F (4th) over a C chord and hear how it wants to fall to E.',
    ],
  },
  'G.1.2': {
    body: [
      '**Dorian** is the 2nd mode of the major scale: **1 2 ♭3 4 5 6 ♭7**. D Dorian uses the notes of C major starting from D. It is a minor scale with a **major 6th**, and that bright 6th is its colour note.',
      'Dorian sounds minor but hopeful, soulful and funky, rather than sad. It is everywhere in funk, jazz, Santana-style rock and folk: "Oye Como Va", "So What", "Scarborough Fair".',
    ],
    guitar:
      'Over a m7 chord (especially a two-chord vamp like Dm7–G or Am7–D), play Dorian and lean on the 6th. Think "minor pentatonic plus 2 and 6".',
    practice: [
      'Loop Am7–D (two bars each). Improvise with A minor pentatonic, then add F♯ (the 6th) and B (the 2nd): that is A Dorian.',
      'Play A Dorian over an open A drone and compare it with A natural minor (F instead of F♯).',
    ],
  },
  'G.1.3': {
    body: [
      '**Phrygian** is the 3rd mode: **1 ♭2 ♭3 4 5 ♭6 ♭7**. E Phrygian uses the notes of C major from E. Its colour note is the **♭2**, a half step above the root, which gives it a dark, Spanish, menacing sound.',
      'It is the favourite mode of flamenco-influenced music and heavy metal, where a riff alternating between the root and the ♭2 (E–F) is instantly recognisable.',
    ],
    guitar:
      'Riff on the low E string: 0–1–0, then 0–3–1–0. That E–F movement is pure Phrygian. With a major 3rd, it becomes Phrygian dominant (flamenco).',
    practice: [
      'Play an E5 power chord, then F5 (one fret up), and back. That is the Phrygian sound.',
      'Play E Phrygian over an open low E drone and lean on the F.',
    ],
  },
  'G.1.4': {
    body: [
      '**Lydian** is the 4th mode: **1 2 3 #4 5 6 7**. F Lydian uses the notes of C major from F. It is a major scale with a **raised 4th**, and that #4 is its colour note.',
      'Lydian sounds dreamy, floating and magical, the brightest of all the modes. It is a favourite of film composers (John Williams) and players like Joe Satriani and Steve Vai, and it fits the IV chord of any major key.',
    ],
    guitar:
      'Play over a maj7 or maj7#11 chord, or a vamp like D–E (I–II, a typical Lydian progression). Stress the #4.',
    practice: [
      'Loop D–E (one bar each) and improvise in D Lydian, stressing the G♯.',
      'Play D Lydian, then D major, over an open D drone. Only one note changes (G♯ vs G).',
    ],
  },
  'G.1.5': {
    body: [
      '**Mixolydian** is the 5th mode: **1 2 3 4 5 6 ♭7**. G Mixolydian uses C major\'s notes from G. It is a major scale with a **flat 7th**, which fits a **dominant 7th chord** exactly.',
      'It is the sound of classic rock, blues-rock, folk and funk: bright like major, but with a bluesy, relaxed edge. Many rock songs use the ♭VII chord (D–C–G in D: I–♭VII–IV), which is the Mixolydian signature.',
    ],
    guitar:
      'Use it over dominant 7 chords, and over rock progressions like A–G–D or D–C–G. Combine it with minor pentatonic for a blues-rock sound.',
    practice: [
      'Loop A–G–D–A (I–♭VII–IV–I) and improvise in A Mixolydian.',
      'Play A major, then A Mixolydian, over an A7 chord. The G natural makes Mixolydian fit.',
    ],
  },
  'G.1.6': {
    body: [
      '**Aeolian** is the 6th mode: **1 2 ♭3 4 5 ♭6 ♭7**, which is the **natural minor scale**. A Aeolian uses C major\'s notes from A. Its colour note is the **♭6**, which makes it sadder and darker than Dorian.',
      'It is the default minor sound of rock, pop and metal: progressions like Am–F–C–G or Am–G–F–E (with a borrowed E) are Aeolian.',
    ],
    guitar:
      'Play over minor chords that are the i chord (or vi of a major key). Learn it as minor pentatonic plus 2 and ♭6.',
    practice: [
      'Loop Am–F–G–Am and improvise in A Aeolian, leaning on F over the Am chord.',
      'Play A Aeolian, then A Dorian. Only the 6th changes (F vs F♯).',
    ],
  },
  'G.1.7': {
    body: [
      '**Locrian** is the 7th mode: **1 ♭2 ♭3 4 ♭5 ♭6 ♭7**. B Locrian uses C major\'s notes from B. Its ♭5 makes its tonic chord **diminished**, so it has no stable home: it sounds tense and unresolved.',
      'It is rarely used as the key of a whole song, but it is the right scale over a **m7♭5** (half-diminished) chord, like the ii chord in a minor ii–V–i. Some metal bands exploit its instability.',
    ],
    guitar:
      'Use B Locrian over Bm7♭5 in Bm7♭5–E7–Am. Or play a riff alternating between the root and ♭5 for a dark metal sound.',
  },
  'G.1.8': {
    body: [
      'The seven modes of the major scale can be ordered from brightest to darkest. Starting from **Lydian** (#4), lower one note at a time: **Lydian → Ionian** (♮4) **→ Mixolydian** (♭7) **→ Dorian** (♭3) **→ Aeolian** (♭6) **→ Phrygian** (♭2) **→ Locrian** (♭5).',
      'This order (each mode is a 4th apart: F C G D A E B) shows the modes as a smooth spectrum of moods rather than seven unrelated scales.',
    ],
    guitar:
      'Play all seven modes from the same root (for example A) over an A drone, in this order, and listen to the light gradually fade.',
    practice: ['Over an open A drone, play A Lydian, A Ionian, A Mixolydian, A Dorian, A Aeolian, A Phrygian, A Locrian, one after another. Write one mood word for each.'],
  },
  'G.1.9': {
    body: [
      'There are two ways to think about modes. The **relative** (derivative) approach: D Dorian is "C major starting on D". It is easy to find on the neck. The **parallel** approach: D Dorian is "D minor with a raised 6th", compared with other scales from the **same root**.',
      'The parallel approach is better for **hearing** and using modes, because what matters is the sound over a root, not the parent scale. Use the relative approach to find the notes, and the parallel approach to understand the sound.',
    ],
    guitar:
      'Practise both: play D Dorian as "C major shapes over a D bass", then as "D natural minor with B instead of B♭".',
  },
  'G.1.10': {
    body: [
      'Each mode has a **colour note** (characteristic note) that distinguishes it from plain major or minor: **Dorian**: major 6. **Phrygian**: ♭2. **Lydian**: #4. **Mixolydian**: ♭7. **Aeolian**: ♭6. **Locrian**: ♭5 (and ♭2).',
      'To make a mode sound like itself, **emphasise its colour note** in melodies and chords. If you avoid it, the mode just sounds like ordinary major or minor.',
    ],
    guitar:
      'In a solo, land on the colour note at strong moments: hold the F♯ in A Dorian, the G♯ in D Lydian.',
  },
  'G.1.11': {
    body: [
      'A **modal vamp** is a short chord loop (often two chords) that keeps one mode clearly in focus. Classic vamps: **Dorian** i–IV (Am–D); **Mixolydian** I–♭VII (A–G); **Lydian** I–II (D–E); **Phrygian** i–♭II (Em–F); **Aeolian** i–♭VI–♭VII (Am–F–G).',
      'The second chord contains the mode\'s colour note, so the vamp itself tells the listener which mode it is.',
    ],
    guitar:
      'Record each vamp (or loop it) and improvise over it for a few minutes. It is the best way to hear and learn the modes.',
    practice: [
      'Loop Am–D for Dorian, A–G for Mixolydian and D–E for Lydian, and improvise in each mode for 2 minutes.',
    ],
  },
  'G.1.12': {
    body: [
      '**Tonal harmony** is built on functional chord progressions, especially V → I resolution, and a strong sense of key. **Modal harmony** avoids that strong pull: it uses vamps, pedal notes and drones to keep the focus on a mode\'s colour, rather than on cadences.',
      'In modal music, a V7 chord would pull everything back into major or minor, so modal pieces typically avoid it or use chords that contain the colour note instead.',
    ],
  },
  'G.1.13': {
    body: [
      'A quick guide to which mode fits which chord: **maj7** → Ionian (or Lydian for #11); **m7** → Dorian (or Aeolian, Phrygian); **7** → Mixolydian; **m7♭5** → Locrian; **maj7 as IV** → Lydian; **m7 as iii** → Phrygian; **m7 as vi** → Aeolian.',
      'In a diatonic progression, all the chords share one parent scale, so you can often use one scale throughout. The modes matter more when chords come from outside the key.',
    ],
    guitar:
      'Over Dm7–G7–Cmaj7, you can play C major throughout, but thinking D Dorian → G Mixolydian → C Ionian helps you target each chord\'s tones.',
  },
  'G.1.14': {
    body: [
      'Hearing the modes in real songs makes them stick. Commonly cited examples: **Ionian**: "Let It Be" (The Beatles). **Dorian**: "Oye Como Va" (Santana), "Scarborough Fair", "So What" (Miles Davis). **Phrygian**: "Wherever I May Roam" (Metallica), many flamenco pieces. **Lydian**: "The Simpsons" theme, "Flying in a Blue Dream" (Satriani). **Mixolydian**: "Sweet Home Alabama", "Norwegian Wood". **Aeolian**: "Stairway to Heaven" (intro), "All Along the Watchtower". **Locrian**: rare, but Björk\'s "Army of Me" is often cited.',
      'Listen for the colour note in each song.',
    ],
    guitar:
      'Learn the main riff or progression of one song in each mode, and play the mode over it.',
  },
  'G.1.15': {
    body: [
      'Writing in a mode is the best way to understand it. Choose a mode, a vamp that shows its colour note, and a melody that emphasises the colour note on strong beats. Avoid the chord that would pull it back into major or minor (usually the V7).',
    ],
    guitar:
      'Start with Dorian or Mixolydian; they are the easiest modes to write in.',
    practice: [
      'Write an 8-bar Dorian piece over Am7–D, with a melody that uses F♯ on beat 1 at least twice.',
      'Write a Lydian piece over D–E, highlighting G♯.',
    ],
  },
  'G.2.1': {
    body: [
      'The **melodic minor** (jazz minor) is **1 2 ♭3 4 5 6 7**: a major scale with a flat 3rd. In jazz, it is used in both directions, and its seven modes give some of the most important improvising scales: Lydian dominant, altered, Locrian ♮2 and more.',
      'Over a minor chord, it gives a sophisticated, bittersweet sound that fits m6 and m(maj7) chords.',
    ],
    guitar:
      'Play A melodic minor over Am6 or Am(maj7). Then play the same notes over D7 (Lydian dominant) and G♯7alt (altered).',
  },
  'G.2.2': {
    body: [
      '**Dorian ♭2** (Phrygian ♮6) is the 2nd mode of melodic minor: **1 ♭2 ♭3 4 5 6 ♭7**. It mixes Phrygian\'s dark ♭2 with Dorian\'s major 6th. It fits sus4(♭9) chords and gives an exotic, modern minor sound.',
    ],
  },
  'G.2.3': {
    body: [
      '**Lydian augmented** is the 3rd mode of melodic minor: **1 2 3 #4 #5 6 7**. It is Lydian with a raised 5th, giving an extremely bright, futuristic sound. It fits maj7#5 chords.',
    ],
  },
  'G.2.4': {
    body: [
      '**Lydian dominant** (also Lydian ♭7, overtone or acoustic scale) is the 4th mode of melodic minor: **1 2 3 #4 5 6 ♭7**. It is Mixolydian with a #4. It fits **7#11** chords, and dominant chords that don\'t resolve down a 5th, like the ♭VII7 or a tritone substitution.',
      'It is the sound of "The Simpsons" theme and much jazz and fusion.',
    ],
    guitar:
      'Over D7, play A melodic minor (= D Lydian dominant). Highlight the G♯.',
  },
  'G.2.5': {
    body: [
      '**Mixolydian ♭6** (Aeolian dominant, or "Hindu" scale) is the 5th mode of melodic minor: **1 2 3 4 5 ♭6 ♭7**. It starts major and ends minor, giving a bittersweet sound. It fits 7♭13 chords and appears in film music and some rock ballads.',
    ],
  },
  'G.2.6': {
    body: [
      '**Locrian ♮2** (the half-diminished scale) is the 6th mode of melodic minor: **1 2 ♭3 4 ♭5 ♭6 ♭7**. It is Locrian with a natural 2nd, which removes the harsh ♭2 and makes it smoother. It is the standard jazz choice over **m7♭5** chords, especially the ii in a minor ii–V–i.',
    ],
    guitar:
      'Over Bm7♭5–E7–Am, play B Locrian ♮2 (D melodic minor) over the first chord.',
  },
  'G.2.7': {
    body: [
      'The **altered scale** (Super Locrian) is the 7th mode of melodic minor: **1 ♭9 #9 3 ♭5 ♭13 ♭7**. It contains the root, 3rd and ♭7 of a dominant chord plus every altered tension. It is the jazz sound of maximum tension on a V7 chord just before it resolves.',
    ],
    guitar:
      'Over G7 → C, play A♭ melodic minor (= G altered) on the G7, then resolve to a chord tone of C.',
  },
  'G.3.1': {
    body: [
      '**Harmonic minor** (Aeolian ♮7) is **1 2 ♭3 4 5 ♭6 7**: natural minor with a raised 7th. Its modes give several famous exotic sounds, most of all **Phrygian dominant** (its 5th mode). It is the scale of neoclassical metal and much classical minor-key music.',
    ],
    guitar:
      'Practise A harmonic minor across the neck and use it over Am–E7. The G♯ over E7 is the key note.',
  },
  'G.3.2': {
    body: [
      '**Locrian ♮6** is the 2nd mode of harmonic minor: **1 ♭2 ♭3 4 ♭5 6 ♭7**. It is Locrian with a major 6th. It fits m7♭5 chords in harmonic-minor contexts.',
    ],
  },
  'G.3.3': {
    body: [
      '**Ionian #5** (Ionian augmented) is the 3rd mode of harmonic minor: **1 2 3 4 #5 6 7**. It is the major scale with a raised 5th and fits maj7#5 chords, with a bright but unsettled sound.',
    ],
  },
  'G.3.4': {
    body: [
      '**Dorian #4** (Ukrainian Dorian, Romanian minor) is the 4th mode of harmonic minor: **1 2 ♭3 #4 5 6 ♭7**. It is common in klezmer and Eastern European folk music, with a haunting, plaintive sound.',
    ],
    guitar:
      'Over a Dm chord, play D Dorian #4 (D E F G♯ A B C) and dwell on the G♯–A movement.',
  },
  'G.3.5': {
    body: [
      '**Phrygian dominant** (Mixolydian ♭9 ♭13, Spanish Phrygian, Freygish) is the 5th mode of harmonic minor: **1 ♭2 3 4 5 ♭6 ♭7**. It is the V chord\'s scale in a minor key: E Phrygian dominant over E7 in A minor.',
      'It is the signature sound of flamenco, Middle Eastern and klezmer music, and of countless metal riffs.',
    ],
    guitar:
      'Strum E–F–E with an open E drone and play E F G♯ A B C D. Instant flamenco.',
    practice: ['Loop E–F (one bar each) and improvise in E Phrygian dominant.'],
  },
  'G.3.6': {
    body: [
      '**Lydian #2** is the 6th mode of harmonic minor: **1 #2 3 #4 5 6 7**. It is a very bright, exotic major sound with both a #2 and a #4, fitting maj7#11 chords for unusual colour.',
    ],
  },
  'G.3.7': {
    body: [
      '**Ultralocrian** (Super Locrian 𝄫7) is the 7th mode of harmonic minor: **1 ♭2 ♭3 ♭4 ♭5 ♭6 𝄫7**. It is extremely dark and fits diminished 7th chords.',
    ],
  },
  'G.3.8': {
    body: [
      '**Harmonic major** (1 2 3 4 5 ♭6 7) has seven modes too, including **Dorian ♭5**, **Phrygian ♭4**, **Lydian ♭3**, **Mixolydian ♭2**, **Lydian augmented #2** and **Locrian 𝄫7**. They are rare, but they offer distinctive colours for composers and jazz players.',
    ],
  },
  'G.3.9': {
    body: [
      'The **double harmonic major** (1 ♭2 3 4 5 ♭6 7) also has seven modes. The best known is its 4th mode, **Hungarian minor** (1 2 ♭3 #4 5 ♭6 7). The others (Lydian #2 #6, Ultraphrygian, Oriental, Ionian #2 #5, Locrian 𝄫3 𝄫7) are exotic and rarely used.',
    ],
  },
  'G.4.1': {
    body: [
      'The **church modes** organised medieval chant into eight modes: four **authentic** modes (Dorian, Phrygian, Lydian, Mixolydian), whose range runs from the final note up an octave, and four **plagal** modes (Hypodorian, etc.), whose range runs from a 4th below the final to a 5th above.',
      'They share names with the modern modes, but they were defined by range and melodic behaviour, not just by a step pattern.',
    ],
  },
  'G.4.2': {
    body: [
      'In a church mode, the **final** is the note the chant ends on (like a tonic). The **reciting tone** (or dominant, tenor) is the note on which much of the text is chanted. The **ambitus** is the range of the melody. Together they define the mode.',
    ],
  },
  'G.4.3': {
    body: [
      'The **hypo-** (plagal) modes share a final with their authentic partner, but their range is shifted down a 4th: Hypodorian runs from A to A with D as its final, rather than D to D. The melody circles around the final rather than rising from it.',
    ],
  },
  'G.4.4': {
    body: [
      'Ancient Greek music theory described **octave species** (different arrangements of tones and semitones within an octave), **tonoi** (transposition levels) and named them after Greek peoples: Dorian, Phrygian, Lydian. Medieval theorists borrowed the names but applied them to different scales, which is why the Greek and church Dorian are not the same.',
    ],
  },
  'G.4.5': {
    body: [
      'In 1547, Heinrich Glarean\'s book **Dodecachordon** expanded the eight church modes to **twelve**, adding **Aeolian** and **Ionian** (and their plagal forms). These are our natural minor and major scales: the modes that eventually took over Western music.',
    ],
  },
  'G.4.6': {
    body: [
      '**Musica ficta** ("false music") was the medieval and Renaissance practice of adding sharps and flats that were not written in the music, following unwritten rules: raising the 7th at cadences, avoiding tritones. It was an early step from the modes toward major and minor keys.',
    ],
  },
} satisfies ExplanationMap
