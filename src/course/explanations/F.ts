import type { ExplanationMap } from '../explanations'

// Section F · Scales
export default {
  'F.1.1': {
    body: [
      'A **scale** is a set of notes arranged in order of pitch, usually spanning an octave and starting from a home note called the **tonic**. It is the "palette" of notes that a piece of music (or a section of it) mostly uses.',
      'Scales are defined by their **pattern of intervals**, not by their starting note. The major scale always follows W W H W W W H, whether it starts on C or F♯. Different patterns produce different moods: major, minor, pentatonic, blues, modes and many more.',
      'Knowing which scale a song uses tells you which notes will sound "right" for melodies, solos and chords.',
    ],
    guitar:
      'On guitar, scales are learned as **shapes** (patterns of dots on the neck) that move to any key. Fretwise\'s scale explorer shows any scale in any key across the whole fretboard.',
    practice: [
      'Open the scale explorer with C major and play it slowly up and down in one position.',
      'Switch to A minor pentatonic and compare the two shapes and sounds.',
      'Make up a 4-note melody using only notes from one of the scales.',
    ],
  },
  'F.1.2': {
    body: [
      'Each note of a scale is a **scale degree**, numbered 1 to 7 from the tonic. Each also has a traditional name that describes its role: **1 tonic** (home), **2 supertonic** (above the tonic), **3 mediant** (halfway to the dominant), **4 subdominant** (a 5th below the tonic), **5 dominant** (the strongest after the tonic), **6 submediant**, and **7 leading tone** (a half step below the tonic, pulling up) or **subtonic** (a whole step below, in minor).',
      'Thinking in degrees, not letter names, is what lets you understand any key at once: "5 to 1" is the same motion in every key.',
    ],
    guitar:
      'Fretwise can label scale notes by degree instead of letter name. Learn where the 1, 3 and 5 sit in each shape: those are the safe landing notes.',
    practice: [
      'Play the G major scale and say the degree numbers aloud as you go: "1 2 3 4 5 6 7 1".',
      'Play only degrees 1, 3 and 5 of the scale, then only 7 → 1. Hear the leading tone pull to the tonic.',
    ],
  },
  'F.1.3': {
    body: [
      'A **scale formula** describes a scale by its steps. Major: **W W H W W W H**. Natural minor: **W H W W H W W**. Harmonic minor: **W H W W H W+H H** (with an augmented 2nd). Major pentatonic: **W W m3 W m3**.',
      'Scales can also be written as **degree formulas** compared with major: natural minor is 1 2 ♭3 4 5 ♭6 ♭7; Dorian is 1 2 ♭3 4 5 6 ♭7. Degree formulas make it easy to see how scales differ.',
    ],
    guitar:
      'Play any formula on a single string by counting frets (W = 2, H = 1). It is the clearest way to see a scale\'s structure on the guitar.',
    practice: [
      'On the A string from the open string, play the major formula: frets 0 2 4 5 7 9 11 12.',
      'Now play the natural minor formula from the same string: 0 2 3 5 7 8 10 12.',
    ],
  },
  'F.1.4': {
    body: [
      'Three scale degrees do most of the work in tonal music. The **tonic** (1) is home: the point of rest. The **dominant** (5) is the strongest pull away from home and back to it. The **leading tone** (7) is a half step below the tonic and pulls up to it strongly.',
      'The V chord (built on the dominant) contains the leading tone, which is why V → I sounds like the strongest possible resolution.',
    ],
    guitar:
      'In G: tonic G, dominant D, leading tone F♯. Play F♯ → G on the high E string (frets 2 → 3) and hear the pull.',
  },
  'F.1.5': {
    body: [
      'A **tetrachord** is a group of four notes spanning a perfect 4th. The major scale is two identical tetrachords (W W H) joined by a whole step: C D E F + G A B C.',
      'Seeing scales as tetrachords explains a lot: the upper half of C major is the lower half of G major, which is why G major has just one new note (F♯). Greek, Arabic and Indian music theory also build scales from tetrachords.',
    ],
    guitar:
      'Play the first tetrachord (W W H) on the A string from C (frets 3 5 7 8), then repeat the same fingering on the D string from G (frets 5 7 9 10). Together they make C major.',
  },
  'F.1.6': {
    body: [
      'A seven-note scale uses **each letter exactly once**, in order, with sharps or flats as needed. So F major is F G A **B♭** C D E (not A♯, because A is already used). A scale never mixes sharps and flats in its key signature.',
      'This rule keeps notation clean, makes chord spelling consistent (thirds are always every other letter), and explains why some keys use sharps and others flats.',
    ],
    guitar:
      'When you work out a scale on the fretboard, check the spelling: list the seven letters first, then add the accidentals that match the formula.',
    practice: ['Spell the D major and B♭ major scales using one letter each (D E F♯ G A B C♯; B♭ C D E♭ F G A). Then play both.'],
  },
  'F.2.1': {
    body: [
      'The **major scale** is the reference point for most Western music theory. Its formula is **W W H W W W H**, and in C it is C D E F G A B C, all white keys on a piano. It sounds bright, stable and resolved.',
      'Everything else is described in relation to it: intervals (major 3rd, perfect 5th …), chords (I, IV, V …), keys and modes. It is also called the **Ionian mode**. "Do re mi fa sol la ti do" is the major scale.',
    ],
    guitar:
      'Learn the major scale in one position first (for example G major from the 3rd fret of the low E string), then the other CAGED or 3-notes-per-string positions.',
    practice: [
      'Play G major from the 3rd fret of the low E string, two octaves, up and down at 60 BPM.',
      'Play it in groups of three (G A B, A B C, B C D …).',
      'Make up a short melody that ends on G.',
    ],
  },
  'F.2.2': {
    body: [
      'The **natural minor scale** has the formula **W H W W H W W**, or 1 2 ♭3 4 5 ♭6 ♭7 compared with major. In A it is A B C D E F G A: the same notes as C major, starting from A. It sounds darker, sadder or more serious than major.',
      'It is also called the **Aeolian mode**. Most minor-key pop and rock melodies use it, often mixed with the harmonic minor for the V chord.',
    ],
    guitar:
      'A minor is a great starting key: from the 5th fret of the low E string, the natural minor shape contains the minor pentatonic box plus two extra notes (B and F).',
    practice: [
      'Play A natural minor from the 5th fret, then play A minor pentatonic and notice which two notes are missing.',
      'Improvise over an Am–G–F–G progression using A natural minor.',
    ],
  },
  'F.2.3': {
    body: [
      'The **harmonic minor** is natural minor with a **raised 7th**: 1 2 ♭3 4 5 ♭6 **7**. In A: A B C D E F **G♯** A. The raised 7th gives minor keys a **leading tone**, so the V chord becomes major (E instead of Em), which makes the V → i cadence much stronger.',
      'The gap between ♭6 and 7 is an **augmented 2nd** (3 semitones), which gives the scale its exotic, dramatic, classical or "Middle Eastern" flavour. Neoclassical metal (Yngwie Malmsteen) uses it heavily.',
    ],
    guitar:
      'Use A harmonic minor over the E7 chord in an Am–Dm–E7–Am progression, and hear the G♯ resolve to A.',
    practice: [
      'Play A harmonic minor slowly, focusing on the F–G♯ jump (augmented 2nd).',
      'Play Am–E7 and use the G♯ over E7, resolving to A when the chord returns to Am.',
    ],
  },
  'F.2.4': {
    body: [
      'The **melodic minor** raises both the 6th and the 7th of natural minor: 1 2 ♭3 4 5 **6 7**. In A: A B C D E **F♯ G♯** A. In **classical** music it is used ascending only; going down, it reverts to natural minor. In **jazz** (the "jazz minor"), it is used the same way in both directions.',
      'It smooths out the awkward augmented 2nd of harmonic minor. In jazz, its modes (Lydian dominant, altered, etc.) are essential improvisation scales.',
    ],
    guitar:
      'The melodic minor is basically a major scale with a flattened 3rd. Play A major, then lower every C♯ to C.',
  },
  'F.2.5': {
    body: [
      'Every major key has a **relative minor** that uses **exactly the same notes** and key signature, starting on the **6th degree**. C major ↔ A minor; G major ↔ E minor; F major ↔ D minor. The relative minor is always **three semitones below** the major tonic.',
      'They share all their notes and chords, but feel different because a different note is "home". Songs often move between relative keys, like a minor verse and a major chorus.',
    ],
    guitar:
      'The same scale shape on the fretboard works for both: it is the A minor pentatonic box, or the C major pentatonic, depending on which note you treat as home.',
    practice: [
      'Play an A minor pentatonic box over an Am chord, then the same notes over a C chord. Notice how the mood changes.',
      'Find the relative minor of G, D, A and E major (Em, Bm, F♯m, C♯m).',
    ],
  },
  'F.2.6': {
    body: [
      '**Parallel** major and minor share the **same tonic** but different notes: C major and C minor. Switching between them changes the mood instantly without changing the home note.',
      'Borrowing chords from the parallel minor (like using A♭ or Fm in C major) is called **modal interchange** and is very common in pop and rock.',
    ],
    guitar:
      'Play C major, then C minor, from the same root. Only the 3rd, 6th and 7th change (E→E♭, A→A♭, B→B♭).',
    practice: ['Play a C chord, then Cm, then the scale of each. Then try C–F–Fm–C and hear the borrowed chord.'],
  },
  'F.3.1': {
    body: [
      'The **major pentatonic** is a five-note scale: **1 2 3 5 6**. In C: C D E G A. It is the major scale without the 4th and 7th, the two notes that create half steps, so it has no dissonant intervals and almost anything you play sounds good.',
      'It is the sound of country, folk, pop melodies and sweet rock solos, and is found in traditional music all over the world.',
    ],
    guitar:
      'It uses the **same shapes as minor pentatonic**, moved: G major pentatonic is the E minor pentatonic box. Over a major chord, slide your minor pentatonic box down three frets.',
    practice: [
      'Play G major pentatonic in the box shape starting at the 2nd fret (the E minor pentatonic box).',
      'Improvise over a G–C–D progression with it, landing on G at the end of phrases.',
    ],
  },
  'F.3.2': {
    body: [
      'The **minor pentatonic** is the five-note scale **1 ♭3 4 5 ♭7**. In A: A C D E G. It is natural minor without the 2nd and 6th. Like the major pentatonic, it has no half steps, so it is very forgiving.',
      'It is the most-used scale in rock, blues and much pop: most classic guitar solos are built on it. It is usually the **first scale a lead guitarist learns**.',
    ],
    guitar:
      'The famous "box" shape: A minor pentatonic at the 5th fret, fingered with the index on fret 5 and the ring or pinky on fret 7 or 8. There are five boxes that connect up the neck.',
    practice: [
      'Play A minor pentatonic box 1 (5th fret) up and down at 60 BPM, alternate picking.',
      'Improvise over a slow A minor backing using only this box. End phrases on A.',
      'Learn box 2 (starting at the 8th fret) and connect the two.',
    ],
  },
  'F.3.3': {
    body: [
      'The **blues scale** is the minor pentatonic plus one extra note, the **♭5** (the "blue note"): **1 ♭3 4 ♭5 5 ♭7**. In A: A C D **E♭** E G. Six notes, so it is also called a hexatonic scale.',
      'The ♭5 is a passing note: slide or bend through it, rather than resting on it, and it adds the gritty, crying sound of the blues.',
    ],
    guitar:
      'In the A minor pentatonic box, the ♭5 (E♭) is at the 6th fret of the A string and the 8th fret of the G string. On the A string, play 5–6–7 (D–E♭–E) for the classic blues climb.',
    practice: [
      'Play the A blues scale in box 1, then play A–C–D–E♭–E and back, sliding into the E.',
      'Improvise over a 12-bar blues in A, using the ♭5 only as a passing note.',
    ],
  },
  'F.3.4': {
    body: [
      'The **major blues scale** is the major pentatonic plus a **♭3**: **1 2 ♭3 3 5 6**. In A: A B C C♯ E F♯. The ♭3 slides or bends up into the major 3rd, giving that country-blues, "happy blues" sound.',
      'Mixing major and minor blues scales over a dominant chord is a core skill in blues and country soloing.',
    ],
    guitar:
      'In the A major pentatonic box (F♯ minor pentatonic box at the 2nd fret), add the C and hammer from C to C♯: a classic country-blues move.',
  },
  'F.3.5': {
    body: [
      'Japanese traditional music uses several five-note scales. **Yo** (1 2 4 5 6) has no semitones and sounds open and folk-like. **In** (1 ♭2 4 5 ♭6) and **Hirajoshi** (1 2 ♭3 5 ♭6 in its common Western form) contain semitones that give a dark, poignant sound. **Iwato** (1 ♭2 4 ♭5 ♭7) is the darkest; **Kumoi** (1 2 ♭3 5 6) is gentle and melancholic.',
      'These scales are popular for creating an "East Asian" colour in film, game music and metal.',
    ],
    guitar:
      'Play Hirajoshi on two strings at a time: its wide gaps and close semitones make for beautiful, sparse melodies with lots of open-string ringing.',
  },
  'F.3.6': {
    body: [
      'The **Egyptian** or **suspended pentatonic** is **1 2 4 5 ♭7**. It has **no 3rd**, so it is neither major nor minor, sounding open, ancient and ambiguous. It is a mode of the major pentatonic (starting on its 2nd note).',
      'It fits sus4 and 7sus4 chords perfectly, and suits drone-based and modal music.',
    ],
    guitar:
      'Play it over an A7sus4 vamp or an open A drone. Because there is no 3rd, you can switch freely between major and minor feels.',
  },
  'F.3.7': {
    body: [
      'The **dominant pentatonic** is **1 2 3 5 ♭7**: major pentatonic with the 6th replaced by a ♭7. It outlines a dominant 9th chord (1 3 5 ♭7 9) exactly, so it sounds strong and funky over 7th and 9th chords.',
    ],
    guitar:
      'Use it over A7 or A9 in funk and blues: it has the major 3rd and the ♭7 that define a dominant chord, with none of the clashing notes.',
  },
  'F.3.8': {
    body: [
      'Like the major scale, the pentatonic scale has **modes**: start it from each of its five notes and you get five different scales. In C (C D E G A): from **C**, major pentatonic; from **D**, suspended (Egyptian); from **E**, "blues minor" (Man Gong); from **G**, "blues major" (Ritsusen/Yo); from **A**, minor pentatonic.',
      'On guitar, these five modes correspond to the **five pentatonic boxes**.',
    ],
    guitar:
      'Each of the five pentatonic boxes starts on a different note of the scale. When you link the boxes, you are moving through the modes of the pentatonic.',
  },
  'F.3.9': {
    body: [
      'The **minor 6 pentatonic** is **1 ♭3 4 5 6**: minor pentatonic with the ♭7 swapped for a major 6th. It gives a Dorian, jazzy minor sound that fits m6 chords. The **minor ♭6 pentatonic** (**1 ♭3 4 5 ♭6**) is darker and fits Aeolian minor.',
    ],
    guitar:
      'Over Am6 or a Dorian vamp, swap the G in your A minor pentatonic for F♯ (the major 6th) and hear the change in colour.',
  },
  'F.3.10': {
    body: [
      'Indian classical music has many five-note (**audav**) ragas. **Bhupali** uses Sa Re Ga Pa Dha (1 2 3 5 6), the same as the major pentatonic. **Durga** uses Sa Re Ma Pa Dha (1 2 4 5 6), like the Yo/suspended scale. **Malkauns** uses Sa ga ma dha ni (1 ♭3 4 ♭6 ♭7), a deep, meditative minor scale with no 5th.',
      'In ragas, the notes are only half the story: each has characteristic phrases, ornaments and a time of day it is played.',
    ],
    guitar:
      'Play Malkauns over an open A drone: A C D F G. Slide between notes to imitate the meend (glides) of Indian music.',
  },
  'F.3.11': {
    body: [
      '**Hexatonic** scales have six notes. The **minor hexatonic** (1 2 ♭3 4 5 ♭7) is minor pentatonic plus the 9th; it leaves out the 6th, so it works over both Dorian and Aeolian chords. The **major hexatonic** (1 2 3 4 5 6) is major scale without the 7th, so it works over both maj7 and dominant chords.',
      'They are "safe" scales that add colour to pentatonic playing without committing to a specific mode.',
    ],
    guitar:
      'Add the B (9th) to your A minor pentatonic box: that is A minor hexatonic, a smooth, modern minor sound.',
  },
  'F.3.12': {
    body: [
      'The **"Mixo-blues"** scale combines the major and minor blues scales (or major and minor pentatonics) into one: **1 2 ♭3 3 4 ♭5 5 6 ♭7**. It is a practical way to think about how blues and rock players mix major and minor sounds over dominant chords.',
    ],
    guitar:
      'Over an A7 chord, combine your A minor pentatonic box with the A major pentatonic box, and use the ♭3 → 3 move constantly.',
  },
  'F.4.1': {
    body: [
      'The **chromatic scale** uses all 12 notes, each a half step apart. It has no tonic or key of its own. In music, chromatic notes are used as **passing notes**, **approach notes** and for colour and tension.',
    ],
    guitar:
      'The "1-2-3-4" one-finger-per-fret warm-up is the chromatic scale. Use chromatic approach notes (one fret below the target) to make pentatonic lines sound more jazzy and fluid.',
  },
  'F.4.2': {
    body: [
      'The **whole-tone scale** is made entirely of whole steps: **1 2 3 #4 #5 ♭7**. In C: C D E F♯ G♯ A♯. With no half steps and no perfect 5th, it has no sense of home and sounds dreamy and floating, the classic "dream sequence" sound, used by Debussy.',
      'There are only **two different** whole-tone scales, because it repeats every whole step.',
    ],
    guitar:
      'The shape is very easy: two-fret steps along each string. It fits augmented and 7#5 chords.',
    practice: ['Play C whole-tone on one string (frets counting up by 2), then across strings in one position. Use it over a C7♯5 chord.'],
  },
  'F.4.3': {
    body: [
      'The **diminished** (octatonic) scales have eight notes, alternating half and whole steps. **Whole-half** (W H W H …) fits diminished 7th chords. **Half-whole** (H W H W …) fits dominant 7♭9 chords and is a jazz favourite.',
      'They are **symmetrical**: the pattern repeats every minor 3rd (3 frets), so there are only three different diminished scales, and every shape can be moved up or down 3 frets.',
    ],
    guitar:
      'Learn one fingering and move it up the neck in 3-fret jumps. Over G7♭9, the G half-whole scale gives you ♭9, ♯9, ♯11 and 13.',
  },
  'F.4.4': {
    body: [
      'The **augmented scale** is a six-note symmetric scale alternating minor 3rds and half steps: **1 #2 3 5 #5 7**. It is two augmented triads a half step apart, and repeats every major 3rd. It is used in modern jazz over maj7#5 chords.',
    ],
  },
  'F.4.5': {
    body: [
      'Olivier Messiaen identified seven **modes of limited transposition**: scales that can be transposed only a few times before they repeat the same notes, because of their symmetry. The whole-tone scale (mode 1) and the diminished scale (mode 2) are the best known. Messiaen used them to create his shimmering, colourful harmony.',
    ],
  },
  'F.4.6': {
    body: [
      'The **tritone scale** (1 ♭2 3 ♭5 5 ♭7) combines two major triads a tritone apart, like C and F♯. It is symmetric (repeats every tritone) and gives a dark, altered dominant sound.',
    ],
  },
  'F.5.1': {
    body: [
      '**Phrygian dominant** is the 5th mode of harmonic minor: **1 ♭2 3 4 5 ♭6 ♭7**. It is Phrygian with a major 3rd. In E: E F G♯ A B C D. It has the dramatic augmented 2nd between ♭2 and 3.',
      'It is the sound of flamenco, much Middle Eastern and Jewish (Freygish) music, and lots of metal. In a minor key, it fits the V7 chord (E7 in A minor).',
    ],
    guitar:
      'Play it over an E chord with an open low E drone and you have instant flamenco. The F–G♯ jump on the low strings is the signature sound.',
    practice: ['Play E Phrygian dominant over an open E drone, then use it over the E7 chord in Am–E7.'],
  },
  'F.5.2': {
    body: [
      'The **double harmonic major** has two augmented 2nds: **1 ♭2 3 4 5 ♭6 7**. In C: C D♭ E F G A♭ B C. It is strongly associated with Arabic, Byzantine and Indian music (Raag Bhairav), and with "Misirlou" in surf rock.',
    ],
    guitar:
      'Play it on one string at a time with slides between the notes for an authentic, exotic sound.',
  },
  'F.5.3': {
    body: [
      'The **Hungarian minor** (or Gypsy minor) is harmonic minor with a raised 4th: **1 2 ♭3 #4 5 ♭6 7**. It has two augmented 2nds and a dramatic, dark, Eastern European sound, used by Liszt and neoclassical metal players.',
    ],
    guitar:
      'Use it over a minor(maj7) chord or a minor drone for a dramatic, operatic sound.',
  },
  'F.5.4': {
    body: [
      'The **Hungarian major** is **1 #2 3 #4 5 6 ♭7**. It has both a ♯2 and a ♯4 over a dominant chord, giving a bright yet exotic sound. It fits 7#9 chords.',
    ],
  },
  'F.5.5': {
    body: [
      'The **Neapolitan minor** is harmonic minor with a ♭2: **1 ♭2 ♭3 4 5 ♭6 7**. The **Neapolitan major** is melodic minor with a ♭2: **1 ♭2 ♭3 4 5 6 7**. Both are named after the Neapolitan chord (♭II) and have a dramatic, operatic feel.',
    ],
  },
  'F.5.6': {
    body: [
      'The **enigmatic scale** (**1 ♭2 3 #4 #5 #6 7**) was published by Adolfo Crescentini and used by Verdi in his Ave Maria as a compositional puzzle. It is an unusual, ambiguous scale that is more of a curiosity than a common tool.',
    ],
  },
  'F.5.7': {
    body: [
      'The **Persian scale** is **1 ♭2 3 4 ♭5 ♭6 7**. It has a dark, exotic sound with several semitone clusters. It is mostly used to evoke a Middle Eastern atmosphere rather than in traditional Persian music itself, which uses the **dastgah** system with microtones.',
    ],
  },
  'F.5.8': {
    body: [
      'The **Prometheus scale** (**1 2 3 #4 6 ♭7**) comes from Scriabin\'s "mystic chord", which he used in his symphonic poem Prometheus. It has a floating, mystical sound related to the whole-tone scale.',
    ],
  },
  'F.5.9': {
    body: [
      '**Bebop scales** are 7-note scales with one extra **chromatic passing note**, making 8 notes. The extra note makes chord tones fall on the beats when you play eighth-note lines. **Bebop dominant** is Mixolydian + a major 7th; **bebop major** is major + a #5; **bebop Dorian** (minor) is Dorian + a major 3rd.',
      'They were developed by analysing the lines of bebop players like Charlie Parker.',
    ],
    guitar:
      'Run the G bebop dominant scale down from G in eighth notes over G7: the chord tones (G, F, D, B) land on the beats.',
  },
  'F.5.10': {
    body: [
      'The **harmonic major** is a major scale with a **♭6**: **1 2 3 4 5 ♭6 7**. It gives a major key the minor iv chord (Fm in C) and a bittersweet sound. It is less common than harmonic minor, but useful in film music and jazz.',
    ],
  },
  'F.5.11': {
    body: [
      'The **acoustic** (Lydian dominant, overtone) scale is **1 2 3 #4 5 6 ♭7**. It is the 4th mode of melodic minor and is close to the natural harmonic series, hence "acoustic". It fits dominant 7#11 chords and is the sound of "The Simpsons" theme.',
    ],
    guitar:
      'Use it over a dominant chord that does not resolve, or over the ♭VII7 in a rock progression. The #4 is the colour note.',
  },
  'F.5.12': {
    body: [
      'The **altered scale** (Super Locrian) is the 7th mode of melodic minor: **1 ♭2 #2 3 #4 ♭6 ♭7** (or 1 ♭9 #9 3 ♭5 ♭13 ♭7). It contains every possible alteration of a dominant chord: ♭9, #9, ♭5/#11 and ♭13/#5.',
      'Jazz players use it over dominant chords resolving to a tonic (like G7alt → C) for maximum tension before the resolution.',
    ],
    guitar:
      'Simple trick: the G altered scale is A♭ melodic minor. Play A♭ melodic minor over G7 and resolve to C.',
  },
  'F.5.13': {
    body: [
      '**Heptatonia secunda** and **tertia** are names for the families of seven-note scales beyond the major scale (heptatonia prima). Heptatonia secunda is the melodic minor family; heptatonia tertia is the Neapolitan major family. The terms are mostly used in scale theory and classification.',
    ],
  },
  'F.5.14': {
    body: [
      'In Hindustani music, Vishnu Narayan Bhatkhande classified ragas into ten parent scales called **thaats**. Several match Western modes: **Bilawal** = major (Ionian), **Kalyan** = Lydian, **Khamaj** = Mixolydian, **Kafi** = Dorian, **Asavari** = Aeolian, **Bhairavi** = Phrygian. Others, like **Bhairav**, **Purvi**, **Marwa** and **Todi**, are distinctive scales with no common Western name.',
    ],
    guitar:
      'Use a drone (open string) and play through each thaat, singing the sargam. Section AA covers these in depth.',
  },
  'F.5.15': {
    body: [
      'Arabic **maqam** (plural maqamat) are melodic modes built from small groups of notes (jins). Many use **quarter tones**, notes between the Western semitones, so they cannot be played exactly on a fretted guitar. Maqam Hijaz (with an augmented 2nd), Nahawand (like harmonic minor) and Ajam (like major) are the easiest to approximate.',
    ],
  },
  'F.5.16': {
    body: [
      '**Hijaz** is an Arabic jins (tetrachord) with an augmented 2nd: **1 ♭2 3 4**. The scale built on it resembles Phrygian dominant. "Gypsy major" is another name for the double harmonic major. Both give the classic Middle Eastern sound.',
    ],
  },
  'F.5.17': {
    body: [
      'The **Algerian scale** combines harmonic-minor-like elements with an extra raised 4th, giving a scale of more than seven notes that changes between octaves. It is mostly used as an exotic colour in Western music.',
    ],
  },
  'F.5.18': {
    body: [
      '**Raag Bhairav** uses the same notes as the double harmonic major: **Sa komal-Re Ga Ma Pa komal-Dha Ni** (1 ♭2 3 4 5 ♭6 7). It is a serious, devotional morning raga, and Bhairav is also one of the ten thaats.',
    ],
    guitar:
      'Over an open E drone: E F G♯ A B C D♯ E. Play slowly, with slides into the ♭2 and ♭6.',
  },
  'F.5.19': {
    body: [
      'A **harmonic-series scale** is built from the notes of the overtone series, typically harmonics 8–16. Its intervals are not equal-tempered: the 7th, 11th and 13th harmonics fall between piano keys. Composers in just intonation (Harry Partch, La Monte Young) use it for its pure, natural sound.',
    ],
  },
  'F.6.1': {
    body: [
      'A **mode** is a scale that starts on a different note of another scale. Take the C major scale and start on D: D E F G A B C D is **D Dorian**. Start on E: E Phrygian, and so on. Each rotation gives a different pattern of steps, and so a different mood, even though the notes are the same.',
      'This "rotation" view is the easiest way to learn the modes, but to hear them, you need to play them over their own root (a drone or chord).',
    ],
    guitar:
      'You already know all seven modes of C major if you know C major across the neck: each mode is just the same pattern with a different home note.',
    practice: [
      'Play C major from C to C, then D to D, then E to E. Each sounds different even though the notes are the same.',
      'Play D to D over a D minor drone (open D string). That is D Dorian.',
    ],
  },
  'F.6.2': {
    body: [
      'Scales and modes can be ranked by **brightness**: how many raised (sharp) degrees they have compared with the others. Among the major modes, from brightest to darkest: **Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian**. Each step lowers one note by a half step.',
      'This ordering is a great way to choose a mode for a mood, and to hear modes as a continuum rather than seven separate things.',
    ],
  },
  'F.6.3': {
    body: [
      '**Chord-scale theory** pairs each chord with a scale that fits it: maj7 → Ionian or Lydian; m7 → Dorian or Aeolian; 7 → Mixolydian; m7♭5 → Locrian; 7alt → altered scale. It is the foundation of jazz improvisation teaching.',
      'The idea is that the scale contains the chord tones plus the "available tensions" that sound good over that chord.',
    ],
    guitar:
      'Over Dm7–G7–Cmaj7 in C, the chord scales are D Dorian, G Mixolydian and C Ionian: all the same notes. When chords borrow from other keys, the scale changes.',
  },
  'F.6.4': {
    body: [
      'A **synthetic scale** is any scale invented by choosing your own set of intervals, rather than one from tradition. Composers create them for specific colours. With 12 notes there are over 2,000 possible scales (counting all subsets that include the root).',
    ],
    guitar:
      'Invent your own scale: pick five or six notes in one position, play them over a drone, and give the scale a name.',
  },
  'F.6.5': {
    body: [
      '**Cardinality** is simply the number of notes in a scale: pentatonic = 5, heptatonic = 7, octatonic = 8. **Maximal evenness** describes scales whose notes are spread as evenly as possible around the octave. The major scale and the pentatonic are both maximally even, which partly explains why they are so widespread.',
    ],
  },
  'F.6.6': {
    body: [
      '**Forte numbers**, from Allen Forte\'s set theory, catalogue every possible set of pitch classes. Each gets a label like **7-35** (the major scale / diatonic collection: 7 notes, entry 35) or **5-35** (the pentatonic). They are used in analysing post-tonal music.',
    ],
  },
  'F.6.7': {
    body: [
      'To **harmonise** a scale, build a chord on each degree by stacking every other note from the scale. Stacking three notes gives **triads**; four gives **seventh chords**. In C major, the triads are C Dm Em F G Am B°, and the sevenths are Cmaj7 Dm7 Em7 Fmaj7 G7 Am7 Bm7♭5.',
      'You can harmonise any scale this way, which is how you find the chords that belong to modes, harmonic minor, melodic minor and exotic scales.',
    ],
    guitar:
      'Use Fretwise\'s chord library to play each chord of a harmonised scale in order. Try it with A harmonic minor: Am B° C+ Dm E F G♯°.',
    practice: [
      'Play the seven triads of G major: G Am Bm C D Em F♯°.',
      'Harmonise A harmonic minor and play the chords: Am, B°, C+, Dm, E, F, G♯°.',
    ],
  },
  'F.6.8': {
    body: [
      'Scale degrees are not equal. **Stable** degrees (1, 3, 5, the notes of the tonic chord) feel at rest. **Unstable** degrees (2, 4, 6, 7) want to move: 7 pulls up to 1, 4 tends to fall to 3, 2 goes to 1 or 3, 6 falls to 5.',
      'Melodies get their sense of direction from these tendencies, and solos sound more musical when they resolve unstable notes to stable ones.',
    ],
    guitar:
      'In a solo, end phrases on 1, 3 or 5 of the chord. Use 2, 4, 6 and 7 as passing notes that move to them.',
    practice: ['Over a C chord, play F → E, B → C, D → C and A → G. Then play each unstable note alone and hold it, and feel the pull.'],
  },
  'F.6.9': {
    body: [
      'Chromatic-scale fingerings are the basis of guitar technique. The standard is **one finger per fret** (index on fret 1, middle 2, ring 3, pinky 4), playing four notes per string and shifting at the G–B string pair to stay in position.',
      'Practising them builds finger independence, synchronisation between hands and alternate picking.',
    ],
    guitar:
      'Keep your fingers close to the frets and hold each note until the next one sounds. Start slow with the metronome.',
    practice: [
      'Play 1-2-3-4 on each string from the low E to the high E and back at 60 BPM, alternate picking.',
      'Play the permutation 1-3-2-4 and 4-3-2-1 the same way.',
    ],
  },
} satisfies ExplanationMap
