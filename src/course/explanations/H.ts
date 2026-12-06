import type { ExplanationMap } from '../explanations'

// Section H · Keys, Key Signatures & Tonality
export default {
  'H.1.1': {
    body: [
      'A **key** is the home base of a piece: a central note (the **tonic**) plus a scale built on it. "In the key of G major" means G feels like home, and most notes and chords come from the G major scale.',
      '**Tonality** is the system in which music is organised around a tonic, with other notes and chords feeling more or less stable in relation to it. It is the basis of almost all Western classical, pop, rock and folk music from about 1600 onward.',
    ],
    guitar:
      'Knowing a song\'s key tells you which scale to solo with and which chords are likely to appear. For a song in G, try G major or E minor pentatonic.',
    practice: [
      'Play G–C–D–G and notice that G feels like home.',
      'Play the same chords ending on D instead. Hear how it sounds unfinished.',
    ],
  },
  'H.1.2': {
    body: [
      'Keys come in two main types. **Major keys** use the major scale and generally sound bright and stable. **Minor keys** use the minor scale (natural, harmonic or melodic) and generally sound darker and more emotional.',
      'There are 12 possible tonics, so 12 major and 12 minor keys (more if you count enharmonic spellings). Each major key shares its notes with one minor key, its relative minor.',
    ],
    guitar:
      'Guitar-friendly major keys: E, A, D, G, C (lots of open strings). Guitar-friendly minor keys: Em, Am, Dm, Bm.',
  },
  'H.1.3': {
    body: [
      'A **key signature** is the group of sharps or flats written at the start of each staff. It tells you which notes are sharp or flat throughout the piece, and therefore which key it is in. C major / A minor has none; G major / E minor has one sharp (F♯); F major / D minor has one flat (B♭).',
      'Quick tricks: for **sharp keys**, the major key is a half step above the last sharp. For **flat keys**, the major key is the second-to-last flat (and F major has one flat).',
    ],
    guitar:
      'Even as a tab reader, knowing key signatures tells you instantly which scale shapes and chords fit a piece.',
    practice: ['Name the major key with 2 sharps (D), 3 sharps (A), 2 flats (B♭) and 3 flats (E♭), and play each scale.'],
  },
  'H.1.4': {
    body: [
      'Sharps are always added in this order: **F C G D A E B** ("Father Charles Goes Down And Ends Battle"). Flats are the same order backwards: **B E A D G C F** ("Battle Ends And Down Goes Charles\' Father").',
      'So a key with 3 sharps has F♯, C♯ and G♯; a key with 2 flats has B♭ and E♭. You never have a key with, say, only G♯.',
    ],
    guitar:
      'Knowing the order lets you spell any major scale instantly: E major has 4 sharps, so F♯ C♯ G♯ D♯.',
  },
  'H.1.5': {
    body: [
      'The **circle of fifths** arranges the 12 keys in a circle, each a **perfect 5th** above the last going clockwise: C, G, D, A, E, B, F♯/G♭, D♭, A♭, E♭, B♭, F, and back to C. Each step clockwise adds one sharp (or removes a flat).',
      'It shows how closely keys are related (neighbours share 6 of 7 notes), helps you find key signatures, relative minors (inner circle) and common chord progressions: moving counter-clockwise is the strong V → I motion found in ii–V–I and circle progressions.',
    ],
    guitar:
      'The I, IV and V chords of any key are neighbours on the circle: in G, they are C (left), G and D (right). Guitarists use this to find chords for a song in any key.',
    practice: [
      'Play C–G–D–A–E (clockwise) as chords, then E–A–D–G–C (counter-clockwise). The second direction sounds like it is resolving.',
      'For the key of D, find its neighbours on the circle (G and A) and play D–G–A–D.',
    ],
  },
  'H.1.6': {
    body: [
      'The **circle of fourths** is the circle of fifths read **counter-clockwise**: C, F, B♭, E♭, A♭, D♭, G♭, B, E, A, D, G. Each step is a perfect 4th up (equivalent to a 5th down).',
      'Jazz musicians often practise in this order because chord progressions naturally move this way (each chord resolving to the one a 4th above, like G7 → C).',
    ],
    guitar:
      'Practise a ii–V–I or a chord type through all 12 keys in circle-of-fourths order: it builds fretboard knowledge and mirrors real progressions.',
  },
  'H.1.7': {
    body: [
      '**Relative keys** share the same key signature and notes: every major key has a relative minor whose tonic is the major scale\'s 6th degree (three semitones down). C major / A minor, G / Em, D / Bm, F / Dm.',
      'Moving between relative keys is smooth and very common: a verse in A minor, a chorus in C major.',
    ],
    guitar:
      'One pentatonic box is both a major and a minor scale: the A minor pentatonic box is also C major pentatonic. What changes is which note you treat as home.',
  },
  'H.1.8': {
    body: [
      '**Parallel keys** share the same tonic but have different key signatures: C major and C minor, A major and A minor. They differ in the 3rd, 6th and 7th degrees.',
      'Switching between parallel keys is a dramatic mood change. Borrowing chords from the parallel key is the basis of modal interchange.',
    ],
    guitar:
      'Play a song verse in A major, then repeat it in A minor. Same root, very different emotion.',
  },
  'H.1.9': {
    body: [
      '**Closely related keys** are those whose key signatures differ by at most one sharp or flat. For C major: G major, F major, and the relative minors A minor, E minor and D minor. Modulating between them is smooth because they share most of their notes and chords.',
    ],
  },
  'H.1.10': {
    body: [
      '**Distant** or **remote keys** differ by many sharps or flats, such as C major and F♯ major. A move to a distant key is striking and dramatic, often prepared by a pivot chord or done abruptly for effect.',
    ],
  },
  'H.1.11': {
    body: [
      '**Enharmonic keys** sound identical but are spelled differently. F♯ major (6 sharps) = G♭ major (6 flats); C♯ major (7 sharps) = D♭ major (5 flats); B major (5 sharps) = C♭ major (7 flats). Composers usually choose the spelling with fewer accidentals.',
    ],
  },
  'H.1.12': {
    body: [
      'A **theoretical key** would need double sharps or double flats in its key signature, such as G♯ major (8 sharps, including F𝄪) or F♭ major. They are written instead as their simpler enharmonic equivalents (A♭ major, E major), but can appear briefly inside pieces.',
    ],
  },
  'H.1.13': {
    body: [
      'To find a song\'s key: listen for the note or chord that feels like **home**, especially at the end of sections. Check which chords appear: if you see G, C, D and Em, the key is probably G major (or E minor if Em feels like home). The **last chord** is often, but not always, the tonic.',
      'In written music, check the key signature and the final note. Remember that the key signature alone can\'t tell major from its relative minor.',
    ],
    guitar:
      'Hum the note that feels like the end of the song, then find it on the low E string. Try the major and minor pentatonic from that note and see which fits.',
    practice: [
      'Choose three songs you know and list their chords. Find the key of each.',
      'Play the major scale of that key over the song and confirm it fits.',
    ],
  },
  'H.1.14': {
    body: [
      'The **tonal centre** (or tonic) is the note that functions as home: the point of greatest stability that other notes and chords lean toward. Music creates a tonal centre by repeating it, landing on it at important moments and approaching it with strong cadences.',
    ],
    guitar:
      'Riffs that keep coming back to the open low E string are making E the tonal centre.',
  },
  'H.1.15': {
    body: [
      '**Tonality** organises music around a tonic with functional chords (especially V → I). **Modality** uses modes, drones and vamps, with a central note but weaker pull between chords. **Atonality** avoids any tonal centre at all, treating all 12 notes as equals (as in 20th-century serial music).',
    ],
  },
  'H.1.16': {
    body: [
      'Historically, keys were believed to have distinct **characters**: D major brilliant and triumphant, E♭ major heroic, F minor deep and melancholy. In older unequal tuning systems, keys did sound measurably different; in equal temperament, they differ only in register, the instruments\' open strings and associations.',
    ],
  },
  'H.1.17': {
    body: [
      '**Pitch axis theory**, popularised by Joe Satriani, keeps one root note fixed (the axis) while changing the mode above it: E Lydian, then E Mixolydian, then E Phrygian. The constant root gives continuity; the changing modes give colour.',
    ],
    guitar:
      'Keep an E pedal (low E string) going and switch between E Lydian, E Mixolydian and E Aeolian every 4 bars.',
  },
  'H.1.18': {
    body: [
      'E Dorian and D major share **exactly the same notes**, but they are not the same thing. What matters is the **tonal centre**. If E feels like home (an Em vamp), it is E Dorian. If D feels like home (D–G–A–D), it is D major.',
      'The notes are the palette; the tonic decides the painting.',
    ],
    guitar:
      'Play D major scale over an Em7–A vamp (E Dorian), then over D–G–A (D major). Same notes, different home.',
  },
  'H.1.19': {
    body: [
      'Some songs keep two possible tonics in balance and never fully settle, a **double-tonic** complex: for example, a verse that seems to be in A minor and a chorus that seems to be in C major, without either clearly winning. This ambiguity is common in pop and folk and can be very expressive.',
    ],
  },
  'H.1.20': {
    body: [
      'In Indian classical music, **Sa** (the tonic) is not a fixed pitch: performers choose a Sa that suits their voice or instrument, and a **tanpura** drone sounds Sa and Pa throughout. All other notes (swaras) are heard in relation to it.',
      'This is the same idea as movable-do in the West: it is the relationship to the tonic, not the absolute pitch, that matters.',
    ],
    guitar:
      'Choose any open string as Sa, let it ring, and sing or play Sa Re Ga Ma Pa Dha Ni Sa above it.',
  },
  'H.2.1': {
    body: [
      'To **transpose** a song, move every note and chord by the same interval. Write the chords as scale degrees or Roman numerals (I, IV, V, vi), then rebuild them in the new key. C–Am–F–G (I–vi–IV–V) in C becomes D–Bm–G–A in D.',
      'Transposing is essential for fitting a song to a singer\'s range.',
    ],
    guitar:
      'If you use barre chords, transposing is just sliding every shape the same number of frets.',
    practice: [
      'Transpose G–Em–C–D up a whole step (A–F♯m–D–E). Play both.',
      'Find a key that suits your voice for a song you like by trying it in three different keys.',
    ],
  },
  'H.2.2': {
    body: [
      'A **capo** clamps across all the strings at a fret, raising the pitch of every open string. That lets you play familiar open-chord shapes in a higher key: G shapes with a capo on fret 2 sound in A; on fret 5, in C.',
      'Rule: **sounding key = shape key + capo fret** (in semitones).',
    ],
    guitar:
      'Capos keep the ringing open-string sound of open chords in any key. Two guitarists often use different capo positions to play the same key with different voicings.',
    practice: [
      'Play G–C–D with no capo, then with a capo on fret 2. Use the tuner to confirm the sounding chord is now A.',
      'Work out where to place the capo to play C-shapes in the key of E (fret 4).',
    ],
  },
  'H.2.3': {
    body: [
      'Writing chords as numbers (**Nashville numbers** or Roman numerals) makes transposing effortless: 1–5–6m–4 is the same progression in any key. You just need to know the major scale of the new key to turn the numbers back into chords.',
    ],
    guitar:
      'Practise turning a number chart into chords in G, C, D, A and E: the five most common guitar keys.',
    practice: ['Play 1–6m–4–5 in G (G–Em–C–D), C (C–Am–F–G) and D (D–Bm–G–A).'],
  },
} satisfies ExplanationMap
