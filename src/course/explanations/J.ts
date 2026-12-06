import type { ExplanationMap } from '../explanations'

// Section J · Chords: Sevenths, Extensions, Alterations & Other Types
export default {
  'J.1.1': {
    body: [
      'A **major 7th chord** (maj7, Δ7) is a major triad plus a **major 7th**: **1 3 5 7**. Cmaj7 = C E G B. The 7th sits a half step below the octave, giving a soft, dreamy, sophisticated sound.',
      'It is the I and IV chord in jazz and appears constantly in soul, bossa nova, neo-soul and lush pop ballads.',
    ],
    guitar:
      'Open Cmaj7 (x-3-2-0-0-0) and Fmaj7 (x-x-3-2-1-0) are easy first shapes. Movable shapes for Cmaj7: root on the 6th string **8-x-9-9-8-x**, or on the 5th string **x-3-5-4-5-x**.',
    practice: [
      'Play C then Cmaj7, and Fmaj7 then F. Hear the 7th soften the chord.',
      'Play Cmaj7–Fmaj7 back and forth with a gentle strum or fingerpicking.',
    ],
  },
  'J.1.2': {
    body: [
      'A **dominant 7th chord** (7) is a major triad plus a **minor 7th**: **1 3 5 ♭7**. G7 = G B D F. It occurs naturally on the 5th degree (V7) of a major key.',
      'Its 3rd and ♭7 form a **tritone**, which creates strong tension that resolves to the tonic: G7 → C. In blues, though, dominant 7ths are used on every chord (I7, IV7, V7) as stable sounds in their own right.',
    ],
    guitar:
      'Open shapes: E7, A7, D7, G7, C7, B7. Movable: E-shape 7th barre (G7 = 3-5-3-4-3-3) and A-shape (C7 = x-3-5-3-5-3).',
    practice: [
      'Play G7 → C and D7 → G. Hear the resolution.',
      'Play a 12-bar blues in E with E7, A7 and B7.',
    ],
  },
  'J.1.3': {
    body: [
      'A **minor 7th chord** (m7, −7) is a minor triad plus a **minor 7th**: **1 ♭3 5 ♭7**. Am7 = A C E G. It is mellow and smooth, less sad than a plain minor triad.',
      'It is the ii, iii and vi chord in a major key, the heart of the jazz ii–V–I, and a staple of funk and R&B.',
    ],
    guitar:
      'Open Am7 (x-0-2-0-1-0), Em7 (0-2-0-0-0-0) and Dm7 (x-x-0-2-1-1). Movable: E-shape (Am7 = 5-7-5-5-5-5) and A-shape (Dm7 = x-5-7-5-6-5).',
    practice: ['Play Am7–D7 as a funky Dorian vamp, with sixteenth-note strumming.'],
  },
  'J.1.4': {
    body: [
      'The **half-diminished 7th** (m7♭5, ø7) is a diminished triad plus a **minor 7th**: **1 ♭3 ♭5 ♭7**. Bm7♭5 = B D F A. It occurs on the 7th degree of a major key and the 2nd degree of a minor key.',
      'It is the **ii chord in a minor ii–V–i** (Bm7♭5–E7–Am), giving minor-key jazz its dark, yearning sound.',
    ],
    guitar:
      'Movable shape with root on the 5th string: x-2-3-2-3-x (Bm7♭5). Root on the 6th string: 7-x-7-7-6-x.',
    practice: ['Play Bm7♭5–E7–Am a few times, then improvise over it with A harmonic minor.'],
  },
  'J.1.5': {
    body: [
      'The **fully diminished 7th** (°7) stacks three minor thirds: **1 ♭3 ♭5 𝄫7**. B°7 = B D F A♭. It is completely **symmetric**: every note is three semitones from the next, so the same shape repeats every 3 frets and any of its notes can be the root.',
      'It occurs on the 7th degree of harmonic minor (vii°7) and works as a powerful dominant-type chord, a passing chord or a dramatic, suspenseful sound (silent-movie villains).',
    ],
    guitar:
      'Shape: x-x-0-1-0-1 (D°7), or the movable x-2-3-1-3-x. Slide any dim7 shape up 3 frets and it is the same chord with a different note on the bottom.',
    practice: [
      'Play a dim7 shape and slide it up the neck in 3-fret jumps: it is the same four notes each time.',
      'Play C–C♯°7–Dm7–G7 (a classic passing diminished).',
    ],
  },
  'J.1.6': {
    body: [
      'The **minor-major 7th** (m(maj7), mΔ7) is a minor triad plus a **major 7th**: **1 ♭3 5 7**. Am(maj7) = A C E G♯. It sounds mysterious and dramatic: the "spy movie" or film-noir chord.',
      'It is the i chord of harmonic and melodic minor, and often appears as a passing chord in the line cliché Am–Am(maj7)–Am7–Am6.',
    ],
    guitar:
      'Open Am(maj7): x-0-2-1-1-0. Try the line cliché: Am (x-0-2-2-1-0), Am(maj7) (x-0-2-1-1-0), Am7 (x-0-2-0-1-0), Am6 (x-0-2-2-1-2).',
  },
  'J.1.7': {
    body: [
      'The **augmented major 7th** (maj7#5, +maj7) is an augmented triad plus a major 7th: **1 3 #5 7**. It is the ♭III chord of harmonic and melodic minor, with a bright, unsettled, modern jazz sound.',
    ],
  },
  'J.1.8': {
    body: [
      'The **augmented 7th** (7#5, +7, aug7) is an augmented triad plus a minor 7th: **1 3 #5 ♭7**. It is a dominant chord with a raised 5th, adding extra pull toward the tonic\'s 3rd (G7#5: the D♯ resolves up to E in C).',
    ],
    guitar:
      'Movable shape: root on the 6th string 3-x-3-4-4-x (G7#5). Use it as a V chord: G7#5 → C.',
  },
  'J.1.9': {
    body: [
      'The **7sus4** chord replaces the 3rd of a dominant 7th with a 4th: **1 4 5 ♭7**. G7sus4 = G C D F. It keeps the ♭7 but loses the tritone, so it sounds open and floating. It often resolves to the regular 7th chord (G7sus4 → G7) or works as a V chord on its own in modern jazz, gospel and pop.',
    ],
    guitar:
      'Open A7sus4: x-0-2-0-3-0. Try A7sus4 → A7 for a classic folk/rock move.',
  },
  'J.1.10': {
    body: [
      'Seventh chords have four notes, so they have **three inversions**: root position (**7**), first inversion with the 3rd in the bass (**6/5**), second inversion with the 5th in the bass (**4/3**), and third inversion with the 7th in the bass (**4/2**, often just 2). The numbers come from figured bass.',
      'The third inversion, with the 7th in the bass, wants to resolve with the bass stepping down (V4/2 → I6).',
    ],
    guitar:
      'On the middle four strings (D G B E), learn Cmaj7 in all four inversions up the neck: a powerful way to master the fretboard.',
  },
  'J.1.11': {
    body: [
      'Building seventh chords on each degree of the major scale gives: **Imaj7, ii7, iii7, IVmaj7, V7, vi7, viiø7**. In C: Cmaj7, Dm7, Em7, Fmaj7, G7, Am7, Bm7♭5. In natural minor: **i7, iiø7, ♭IIImaj7, iv7, v7, ♭VImaj7, ♭VII7** (plus V7 and vii°7 from harmonic minor).',
      'Only one chord in a major key is a dominant 7th (V7), which is why it so clearly points to the tonic.',
    ],
    guitar:
      'Play the diatonic sevenths of C with roots on the 5th and 6th strings: it is the core vocabulary of jazz and soul guitar.',
    practice: [
      'Play Cmaj7–Dm7–Em7–Fmaj7–G7–Am7–Bm7♭5–Cmaj7 slowly, naming each chord quality.',
      'Play the ii–V–I: Dm7–G7–Cmaj7.',
    ],
  },
  'J.1.12': {
    body: [
      '**Chord tones** are the 1, 3, 5 and 7 that define a chord. **Tensions** (extensions) are the notes stacked above: the **9th, 11th and 13th** (the 2nd, 4th and 6th up an octave). Chord tones give the chord its identity; tensions add colour.',
      'When improvising, landing on chord tones sounds "inside"; tensions sound colourful and sophisticated, as long as they don\'t clash with the chord.',
    ],
    guitar:
      'Over Cmaj7, play C E G B as the "safe" notes, then try D (9th) and A (13th) as colours.',
  },
  'J.2.1': {
    body: [
      'A **major 6 chord** (6) adds a **major 6th** to a major triad: **1 3 5 6** (C6 = C E G A). A **minor 6** (m6) adds a major 6th to a minor triad: **1 ♭3 5 6** (Am6 = A C E F♯).',
      'The 6 chord is a sweet, retro-sounding tonic chord in swing, Western swing and Beatles-era pop. The m6 has a dark, sophisticated, jazzy sound (and a strong Dorian flavour).',
    ],
    guitar:
      'C6: x-3-2-2-1-0. Am6: x-0-2-2-1-2. Note that C6 has the same notes as Am7: the bass note decides the name.',
  },
  'J.2.2': {
    body: [
      'A **6/9 chord** adds both the **6th and the 9th** to a major triad: **1 3 5 6 9** (C6/9 = C E G A D). It has no 7th, so it sounds open, warm and final. It is a favourite final chord in jazz and bossa nova.',
    ],
    guitar:
      'Movable shape, root on the 5th string: x-3-2-2-3-3 (C6/9).',
  },
  'J.2.3': {
    body: [
      'An **add9** (or add2) chord adds a 9th (2nd) to a triad **without** a 7th: **1 3 5 9** (Cadd9 = C E G D). An **add11** (add4) chord adds an 11th (4th): **1 3 5 11**. Unlike sus chords, they **keep the 3rd**.',
      'They add shimmer and openness and are extremely common in acoustic pop and rock.',
    ],
    guitar:
      'Cadd9: x-3-2-0-3-3 (often played with G and Dsus4 shapes keeping the ring and pinky fingers anchored).',
    practice: ['Play G (3-2-0-0-3-3)–Cadd9 (x-3-2-0-3-3)–Dsus4 (x-x-0-2-3-3)–Em7 (0-2-0-0-3-3), keeping fingers 3 and 4 on the top strings.'],
  },
  'J.2.4': {
    body: [
      'The **mu major chord** is a major triad with an added 2nd placed right next to the 3rd: **1 2 3 5** in close position. It was made famous by **Steely Dan** and gives a lush, slightly clustered sound.',
    ],
  },
  'J.3.1': {
    body: [
      'A **9th chord** adds the 9th on top of a seventh chord. **Major 9** (maj9) = 1 3 5 7 9; **dominant 9** (9) = 1 3 5 ♭7 9; **minor 9** (m9) = 1 ♭3 5 ♭7 9. They are richer versions of maj7, 7 and m7.',
      'The dominant 9 is the classic funk chord; maj9 and m9 are central to jazz, soul and neo-soul.',
    ],
    guitar:
      'E9 funk shape: x-7-6-7-7-7 (root on the 5th string). Am9: x-0-5-5-0-0 or 5-x-5-5-5-7. On guitar, the 5th is usually left out.',
    practice: ['Play E9 with sixteenth-note funk strumming, sliding into it from one fret below (x-6-5-6-6-6 → x-7-6-7-7-7).'],
  },
  'J.3.2': {
    body: [
      '**11th chords** stack a 4th (11th) on top of the 9th: dominant 11 = 1 3 5 ♭7 9 11; minor 11 = 1 ♭3 5 ♭7 9 11. In a **major or dominant** chord, the natural 11 clashes with the major 3rd, so it is usually raised (#11) or the 3rd is dropped (making it like a 9sus4).',
      'The **minor 11** works beautifully, giving the open, modern sound of much jazz and R&B.',
    ],
    guitar:
      'Am11 open-ish voicing: x-0-5-5-3-3. The 11th (D) next to the ♭3 (C) creates the shimmer.',
  },
  'J.3.3': {
    body: [
      '**13th chords** are the largest tertian chords: 1 3 5 7 9 11 13. In practice, guitarists and pianists play only a few notes: typically root, 3rd, ♭7 and 13 for a **dominant 13** (the 13th is the 6th, an octave up).',
      'Dominant 13ths are big in blues, jazz, funk and soul: rich, but still clearly "dominant".',
    ],
    guitar:
      'G13 shape: 3-x-3-4-5-x (root, ♭7, 3, 13). Slide into it from a half step below.',
  },
  'J.3.4': {
    body: [
      'Extended chords have too many notes to play them all, so some are **omitted**. The **5th** is usually the first to go (it adds little colour). The **root** can be left out if the bass player has it. The **11th** is usually omitted in major and dominant chords because it clashes with the 3rd. Keep the **3rd and 7th**: they define the chord quality.',
    ],
    guitar:
      'Guitar voicings of 9ths and 13ths usually skip the 5th and sometimes the root, so you can play them with four fingers.',
  },
  'J.3.5': {
    body: [
      '**Available tensions** are the extensions that sound good on a chord: on maj7, the 9, #11 and 13; on m7, the 9, 11 and 13 (in Dorian); on 7, the 9, #11 and 13 (or altered ones). **Avoid notes** clash with chord tones (usually by forming a ♭9 with them): the natural 4th over a maj7 (F over Cmaj7) or the ♭6 over a m7 in Dorian contexts.',
      'Avoid notes are not forbidden in melodies, but they shouldn\'t be held or used as chord tensions.',
    ],
  },
  'J.3.6': {
    body: [
      'An **upper-structure triad** is a simple triad played on top of a chord\'s basic tones (usually the 3rd and 7th), producing a complex extended or altered chord. For example, a D major triad over C7\'s tritone (E and B♭) gives C13#11. It is a powerful shortcut used by jazz pianists and guitarists.',
    ],
    guitar:
      'Play the 3rd and ♭7 of C7 on the low strings, and a D major triad on the top strings: instant C13#11.',
  },
  'J.4.1': {
    body: [
      '**Altered dominants** change the 5th or 9th of a dominant chord by a half step: **7♭9, 7#9, 7♭5, 7#5, 7#11, 7♭13**. These altered notes lead strongly by half step into notes of the tonic chord, adding extra tension and colour to the V → I resolution.',
      'They are typical of jazz, but 7♭9 also appears in classical harmony, and 7#9 is a rock and blues sound.',
    ],
    guitar:
      'G7♭9: 3-x-3-4-3-4. E7#9: x-7-6-7-8-x. Use them as the V chord in a ii–V–I.',
  },
  'J.4.2': {
    body: [
      'The **"Hendrix chord"** is the **7#9**: **1 3 ♭7 #9** (E7#9 = E G♯ D G). It contains both the major 3rd (G♯) and the #9, which sounds like a minor 3rd (G), so it is major and minor at once: raw, bluesy and aggressive.',
      'It is famous from Jimi Hendrix\'s "Purple Haze", and also common in funk.',
    ],
    guitar:
      'Shape: x-7-6-7-8-x for E7#9, played with the open low E ringing beneath.',
    practice: ['Play E7#9 with a funky, syncopated rhythm, then slide the shape up to G7#9 and A7#9.'],
  },
  'J.4.3': {
    body: [
      'A **7alt** ("altered") chord symbol means a dominant 7th with **altered** 5ths and 9ths: any combination of ♭9, #9, ♭5/#11 and #5/♭13, but no natural 5th or 9th. The player chooses which ones. The matching scale is the **altered scale** (Super Locrian).',
    ],
  },
  'J.4.4': {
    body: [
      'A **Lydian chord** is a maj7 with a **#11**: **1 3 5 7 #11**. Cmaj7#11 = C E G B F♯. It is the I or IV chord with Lydian colour: bright, open and floating, much loved in film music and modern jazz.',
    ],
  },
  'J.4.5': {
    body: [
      'In modern jazz, gospel and pop, a **sus dominant** like **G7sus4** or **G9sus4** (often written F/G, a chord over a bass note) is used as the **V chord** without ever resolving the suspension. It softens the dominant: the pull to the tonic is there, but gentler and more modern.',
    ],
    guitar:
      'Play F/G (F triad on the top strings over a G bass) and resolve to C. This is a classic gospel/pop V chord.',
  },
  'J.4.6': {
    body: [
      'A **diminished 7th chord** is built from three stacked minor thirds. Lower any one of its notes by a half step and you get a **dominant 7th** chord. So each dim7 chord contains **four** related dominant 7♭9 chords, a minor 3rd apart: B°7 relates to G7♭9, B♭7♭9, D♭7♭9 and E7♭9.',
      'This is why the diminished scale works over all four of them, and why the dim7 chord is such a flexible modulating tool.',
    ],
  },
  'J.4.7': {
    body: [
      'The diminished 7th chord has several jobs. **Passing**: it connects two chords a whole step apart (C–C♯°7–Dm7). **Common-tone**: it decorates a chord while keeping one note the same (C–C°7–C). **Secondary (leading-tone)**: it acts as vii°7 of another chord, resolving to it (C♯°7 → Dm).',
    ],
    guitar:
      'Try C–C♯°7–Dm7–G7: the classic passing diminished, found in jazz standards and old pop songs.',
  },
  'J.5.1': {
    body: [
      '**Quartal chords** are built from stacked **4ths** instead of 3rds (D–G–C–F); **quintal chords** from stacked **5ths**. They sound open, ambiguous and modern, with no clear major or minor quality. McCoy Tyner and Miles Davis\'s modal jazz use them extensively.',
    ],
    guitar:
      'Since guitar strings are tuned in 4ths, quartal chords are very natural: barre across three adjacent strings (except G–B) for an instant quartal sound.',
  },
  'J.5.2': {
    body: [
      '**Secundal harmony** builds chords from stacked **2nds**. Tight stacks of seconds are called **tone clusters**. They range from shimmering (in a soft, wide voicing) to aggressive (piano forearm clusters in Henry Cowell\'s music).',
    ],
    guitar:
      'Clusters with open strings, like a fretted note ringing against an adjacent open string a half step away, create beautiful, harp-like textures.',
  },
  'J.5.3': {
    body: [
      'A **slash chord** is written **chord/bass note**: C/E means a C major chord with E in the bass. It can show an **inversion** (C/E, C/G) or a chord over a **different bass note** (D/C, F/G).',
      'Slash chords are used for smooth bass lines (C–G/B–Am) and for colourful sounds (D/C, F/G).',
    ],
    guitar:
      'G/B: x-2-0-0-3-3. Play C–G/B–Am–G for a descending bass line.',
    practice: ['Play C – G/B – Am – Am/G – F, and listen to the bass walk down step by step.'],
  },
  'J.5.4': {
    body: [
      'A **polychord** is two chords stacked on top of each other, written as a fraction with a horizontal line (D over C). The combination creates a complex sound beyond a single chord: D over C makes a C Lydian sound (C E G + D F♯ A).',
      'Stravinsky (the Petrushka chord) and jazz arrangers use them for rich, layered colours.',
    ],
  },
  'J.5.5': {
    body: [
      'A **hybrid chord** is a triad over a bass note that is **not** part of it, like D/C, B♭/C or F/G. It creates a sound that is neither the triad nor a normal chord on the bass: B♭/C sounds like a C9sus4, a soft, open dominant.',
    ],
    guitar:
      'Hybrid chords are easy on guitar: play a triad on the top three strings and a different bass note on the A or low E string.',
  },
  'J.5.6': {
    body: [
      'The **"So What" chord**, named after Miles Davis\'s tune and Bill Evans\'s voicing, stacks three perfect **4ths** and a major **3rd**: E–A–D–G–B. It sounds open and modal, and is used for Dorian or m11 sounds.',
    ],
    guitar:
      'Strum the five lowest open strings (E A D G B, leaving out the high E): that is exactly the So What chord on E.',
  },
  'J.5.7': {
    body: [
      'The **mystic chord** (Prometheus chord) is a six-note chord built from 4ths: C–F♯–B♭–E–A–D. Scriabin used it as the harmonic basis of his late music. It sounds mysterious, shimmering and unresolved.',
    ],
  },
  'J.5.8': {
    body: [
      'The **Tristan chord** is the opening chord of Wagner\'s opera **Tristan und Isolde** (1859): F–B–D♯–G♯. Its ambiguous, unresolved sound and its delayed resolution became a symbol of Romantic longing and of the beginning of the breakdown of traditional tonality.',
    ],
  },
  'J.5.9': {
    body: [
      'The **Petrushka chord** is two major triads a tritone apart played together (C major and F♯ major), from Stravinsky\'s ballet Petrushka (1911). It is a famous early polychord: bright and clashing.',
    ],
  },
  'J.5.10': {
    body: [
      'The **Elektra chord**, from Richard Strauss\'s opera Elektra (1909), is a dense polychord (often described as an E major triad over a D♭ major triad). It represents the opera\'s psychological intensity.',
    ],
  },
  'J.5.11': {
    body: [
      'The **Farben chord** (C–G♯–B–E–A) comes from Schoenberg\'s orchestral piece "Farben" ("Colours"). The chord is held while the instruments playing it constantly change, so the music is about changing **timbre**, not changing harmony.',
    ],
  },
  'J.5.12': {
    body: [
      'The **Dream chord** is a sustained chord (G, C, C♯, D) by minimalist composer La Monte Young, used as the basis of long drone pieces in just intonation.',
    ],
  },
  'J.5.13': {
    body: [
      'The **Kenny Barron voicing** is a wide, two-handed voicing of a minor 11 chord built from two stacked 5ths in each hand: for Dm11, D–A–E in the left hand and F–C–G in the right. It sounds spacious and modern.',
    ],
  },
} satisfies ExplanationMap
