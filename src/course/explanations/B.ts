import type { ExplanationMap } from '../explanations'

// Section B · Pitch, Notes & Notation
export default {
  'B.1.1': {
    body: [
      'Western music names notes with just seven letters: **A B C D E F G**. After G, the alphabet starts again at A, one octave higher. These seven letters are the **natural notes**, the white keys on a piano.',
      'The letters are not evenly spaced. Most neighbouring letters are a **whole step** apart, but **B–C** and **E–F** are only a **half step** apart, with no note between them. That uneven pattern is the backbone of the major scale and of how keys work.',
      'Music theory usually starts from C rather than A (C D E F G A B C is the C major scale), but the letters are the same either way.',
    ],
    guitar:
      'The open strings are **E A D G B E** (low to high). From any open string, walk up the alphabet fret by fret: two frets between letters, except one fret between B–C and E–F. On the low E string: E(0) F(1) G(3) A(5) B(7) C(8) D(10) E(12).',
    practice: [
      'Say the alphabet forward and backward from any letter: "D E F G A B C D", "D C B A G F E D".',
      'Play and name the natural notes on the low E string from fret 0 to 12: E F G A B C D E.',
      'Do the same on the A string: A(0) B(2) C(3) D(5) E(7) F(8) G(10) A(12).',
    ],
  },
  'B.1.2': {
    body: [
      '**Accidentals** change a note by a half step. A **sharp (♯)** raises it, a **flat (♭)** lowers it, and a **natural (♮)** cancels a previous sharp or flat. So F♯ is one half step above F, B♭ is one half step below B.',
      'With sharps and flats, the seven letters expand to twelve different pitches. In written music, an accidental lasts until the end of the bar; the key signature sets sharps or flats for the whole piece.',
    ],
    guitar:
      'On guitar, a sharp is **one fret higher** and a flat is **one fret lower**. F is at the 1st fret of the low E string, so F♯ is at the 2nd. B is at the 7th fret, so B♭ is at the 6th.',
    practice: [
      'On the low E string, find F, F♯, G, G♯ and A, and name each one as you play it.',
      'Find B♭, E♭ and A♭ on the A string (frets 1, 6 and 11).',
    ],
  },
  'B.1.3': {
    body: [
      'A **double sharp** (𝄪) raises a note by two half steps; a **double flat** (𝄫) lowers it by two. So F𝄪 sounds the same as G, and B𝄫 sounds the same as A.',
      'Why not just write G? Because in some keys and chords, the letter name must stay the same to keep the spelling correct. In G♯ minor, for example, the raised 7th is F𝄪, not G, because each letter can only appear once in the scale. Chords work the same way: a C diminished 7th chord is C–E♭–G♭–B𝄫, because its 7th must be some kind of B.',
    ],
    guitar:
      'On the fretboard it is just two frets up or down. You will mostly see double sharps in classical music in sharp-heavy minor keys and in harmonic minor scales.',
  },
  'B.1.4': {
    body: [
      '**Enharmonic equivalents** are two names for the same pitch: C♯ and D♭, F♯ and G♭, E and F♭, B♯ and C. On a guitar or piano they are exactly the same note.',
      'The name you use depends on the **key** and the **job** the note does. In D major, the third note is F♯ (not G♭) because a scale uses each letter once. In D♭ major, the fourth note is G♭. Correct spelling makes music easier to read and shows how the notes relate.',
    ],
    guitar:
      'The 2nd fret of the low E string is both F♯ and G♭. Fretwise\'s scale and chord tools spell notes correctly for each key, so you can see which name is right.',
    practice: [
      'Find the 2nd fret of the low E string and say both of its names: F♯ and G♭.',
      'Open the scale explorer, show D major, and see F♯ spelled; then show D♭ major and see G♭.',
    ],
  },
  'B.1.5': {
    body: [
      'A **half step** (semitone) is the smallest distance in Western music: the step from one note to the very next. A **whole step** (tone) is two half steps.',
      'Every scale is a pattern of whole and half steps. The major scale is **W W H W W W H**. The natural minor is **W H W W H W W**. Once you know a scale\'s pattern, you can build it from any note.',
    ],
    guitar:
      'On guitar, **one fret = one half step**, **two frets = one whole step**. That makes the guitar a perfect tool for seeing scales: play W W H W W W H up one string from any fret and you have a major scale.',
    practice: [
      'On one string, starting at the 3rd fret of the A string (C), play the major scale using only the step pattern: 3, 5, 7, 8, 10, 12, 14, 15.',
      'Do the same from the 5th fret of the low E string (A) and say the note names.',
    ],
  },
  'B.1.6': {
    body: [
      'The **chromatic scale** contains all **12** notes, each a half step apart: C C♯ D D♯ E F F♯ G G♯ A A♯ B, then C again. These 12 **pitch classes** are every note available in Western music; every scale and chord is a selection from them.',
      'The chromatic scale has no key centre of its own. It is used for passing notes, chromatic runs, and as the "map" of all possible notes.',
    ],
    guitar:
      'Twelve frets on one string give you the whole chromatic scale, then it repeats an octave higher. The classic "1-2-3-4" finger warm-up is a chromatic scale.',
    practice: [
      'Play the chromatic scale on the low E string from fret 0 to 12, naming every note.',
      'Play the 1-2-3-4 chromatic warm-up across all six strings at 60 BPM.',
    ],
  },
  'B.1.7': {
    body: [
      '**Scientific pitch notation** gives each note an octave number, so you know exactly which C or A you mean. Octave numbers start at C, so C4 is **middle C**, and the B just below it is B3. The standard tuning note **A4 = 440 Hz**.',
      'This system is used by tuners, software, synthesisers and acoustics. It avoids confusion when talking about specific pitches, especially across different instruments.',
    ],
    guitar:
      'The open strings of a guitar are **E2 A2 D3 G3 B3 E4**. Guitar music is written an octave higher than it sounds, so the open high E string sounds as E4, the E just above middle C.',
  },
  'B.1.8': {
    body: [
      '**Helmholtz pitch notation** is an older system that marks octaves with capital and lowercase letters and primes: C, c, c′, c″. Middle C is **c′**. It is still common in German-speaking countries, organ music and older textbooks.',
      'You only need to recognise it when you meet it: c′ = C4, a′ = A4 (440 Hz).',
    ],
  },
  'B.1.9': {
    body: [
      '**Concert pitch** is the agreed tuning reference, today **A4 = 440 Hz**. All instruments tune to it so they can play together. It became an international standard in the 20th century.',
      'Before that, pitch varied a lot from place to place and era to era; Baroque music is often played today at **A = 415 Hz** (about a half step lower), and some orchestras tune a little higher (442–443 Hz) for brilliance.',
    ],
    guitar:
      'Your tuner is set to A = 440 by default. If you play along with an older recording that sounds "between notes", it may be tuned to a different reference, and you can change the tuner\'s calibration to match.',
    practice: [
      'Open the tuner and tune all six strings to standard pitch.',
      'Play the 5th fret of the high E string: this is A4 = 440 Hz, the note orchestras tune to.',
    ],
  },
  'B.1.10': {
    body: [
      '**Solfège** names notes with syllables: **do re mi fa sol la ti do**. In **fixed-do**, "do" is always C (used in France, Italy, Spain, Latin America). In **movable-do**, "do" is the tonic of whatever key you are in, so in G major, G is do.',
      'Movable-do is excellent for ear training, because each syllable represents a **scale degree** with its own feel: "ti" always wants to resolve to "do". Fixed-do works more like note names.',
    ],
    guitar:
      'Sing movable-do while you play a major scale in any key. You are training your ear to hear each note\'s role, which is exactly what you need for improvising and playing by ear.',
    practice: [
      'Play the G major scale and sing "do re mi fa sol la ti do" along with it.',
      'Play only "do" and "ti" (G and F♯) and hear how ti wants to resolve up to do.',
    ],
  },
  'B.1.11': {
    body: [
      '**Sargam** is the Indian system of note syllables: **Sa Re Ga Ma Pa Dha Ni Sa**. Like movable-do, it is relative: **Sa** is the tonic, wherever you choose to put it, and the others are scale degrees above it.',
      'Re, Ga, Dha and Ni can be **komal** (flat) or **shuddha** (natural); Ma can be shuddha or **tivra** (sharp). Sa and Pa are fixed. This gives the 12 notes from which ragas are built. Sa Re Ga Ma Pa Dha Ni with all shuddha notes equals the major scale.',
    ],
    guitar:
      'Choose an open string as your Sa (A is popular), let it ring as a drone, and play the major scale above it while singing the sargam. Then lower Ga and Ni (komal) to hear a different raga flavour.',
    practice: [
      'With the open A string as Sa, play A B C♯ D E F♯ G♯ A while singing Sa Re Ga Ma Pa Dha Ni Sa.',
      'Now play with komal Ga and komal Ni (C and G instead of C♯ and G♯) and sing again. That is Kafi thaat, the same notes as the Dorian mode.',
    ],
  },
  'B.1.12': {
    body: [
      'Note names differ by language. In German, **B natural is called H**, and B♭ is called B, which is how Bach could spell his name in notes (B♭–A–C–B). German also uses suffixes: -is for sharp (Fis = F♯) and -es for flat (Es = E♭).',
      'In French, Italian, Spanish and Portuguese, notes use fixed-do names: **do ré mi fa sol la si**. Knowing these helps when reading foreign scores, method books or software.',
    ],
  },
  'B.1.13': {
    body: [
      '**Integer notation** numbers the 12 pitch classes **0–11**, with C = 0, C♯/D♭ = 1, D = 2 … B = 11. It ignores spelling and octave, so it is handy for math-like analysis of scales, chords and 12-tone music.',
      'For example, a C major triad is {0, 4, 7}, and every major triad has the same shape: root, +4, +7. Intervals become simple subtraction.',
    ],
    guitar:
      'Fret numbers on one string work just like integer notation: on the A string at the 3rd fret (C), C = 0, the 7th fret (E) is 4 semitones above, and the 10th fret (G) is 7.',
  },
  'B.1.14': {
    body: [
      'Even though C♯ and D♭ sound the same, music is spelled to show the **function** of each note. The rule for scales is that each letter appears exactly once: A major is A B C♯ D E F♯ G♯ (not D♭, G♭ or A♭).',
      'The same applies to chords: an A major chord is A–C♯–E (a third is always two letters up), so it is C♯, not D♭. Correct spelling tells a reader instantly what is going on in the harmony, and it is why D♭ major and C♯ major look so different on paper.',
    ],
    guitar:
      'Tab hides spelling, but chord names and theory don\'t. When you work out a chord\'s notes, count letters (root, skip one, third, skip one, fifth), then adjust with sharps or flats.',
  },
  'B.2.1': {
    body: [
      'The **staff** (or stave) is the five horizontal lines on which notes are written. Each line and each space represents a pitch, and higher on the staff means higher in pitch. **Ledger lines** are short extra lines above or below the staff for notes that don\'t fit.',
      'A clef at the start tells you which pitches the lines represent. Without it, the staff is just a grid.',
    ],
    guitar:
      'Guitar music uses one staff in treble clef, sounding an octave lower than written. The low E string sits below the staff on the third ledger line down.',
  },
  'B.2.2': {
    body: [
      'The **treble clef** curls around the second line from the bottom, marking it as **G above middle C** (that is why it is also called the G clef). From there you can work out every other line and space.',
      'Lines from bottom to top are **E G B D F**; spaces are **F A C E**. The treble clef is used for higher instruments and voices: violin, flute, right hand of the piano, and guitar.',
    ],
    guitar:
      'Guitar music is written in treble clef but sounds one octave lower. The open high E string is written in the top space of the staff (E5) but sounds as E4.',
  },
  'B.2.3': {
    body: [
      'The **bass clef** (or F clef) has two dots on either side of the fourth line, marking it as **F below middle C**. It is used for low instruments: bass guitar, cello, tuba, and the left hand of the piano.',
      'Lines from bottom to top are **G B D F A**; spaces are **A C E G**.',
    ],
    guitar:
      'If you play bass, or read piano music to learn its left-hand part on guitar, you will need bass clef. Bass guitar is written an octave above where it sounds, like guitar.',
  },
  'B.2.4': {
    body: [
      'The **C clefs** mark middle C on whichever line passes through the centre of the clef. In the **alto clef**, middle C is the middle line; it is used mainly for viola. In the **tenor clef**, middle C is the fourth line; it is used for the high range of cello, bassoon and trombone.',
      'C clefs exist so that each instrument\'s range sits on the staff without too many ledger lines.',
    ],
  },
  'B.2.5': {
    body: [
      'Guitar music is written in **treble clef**, but it **sounds an octave lower** than written. This is often shown with a small **8 under the clef**. It keeps guitar music on the staff instead of below it in a forest of ledger lines.',
      'So when a guitarist and a pianist both read the same written C, the guitarist\'s note is an octave lower. It matters when you play together from the same score.',
    ],
    guitar:
      'Written middle C (one ledger line below the staff) is the C at the 3rd fret of the A string, which actually sounds as C3.',
  },
  'B.2.6': {
    body: [
      'The **grand staff** joins a treble staff and a bass staff with a brace, used for piano, harp and organ. Middle C sits on a ledger line exactly between the two staves.',
      'It shows the whole range of a keyboard at once: the right hand usually reads the top staff, the left hand the bottom.',
    ],
  },
  'B.2.7': {
    body: [
      'Drum music uses a **percussion clef** (two thick vertical lines). Each line or space stands for a **drum or cymbal**, not a pitch: the kick drum usually sits in the bottom space, the snare on the third space, and cymbals are written with x-shaped note heads above the staff.',
      'Being able to read drum notation helps when you program drum parts or read band charts.',
    ],
    guitar:
      'If you know where the kick and snare fall in a groove, you can lock your strumming with them: strum with the kick, accent with the snare.',
  },
  'B.2.8': {
    body: [
      'Ottava markings move written notes up or down by octaves without lots of ledger lines. **8va** over notes means play them **an octave higher**; **8vb** under notes means an octave lower; **15ma** means two octaves higher. A dashed line shows how long the instruction lasts, and **loco** marks the return to normal.',
    ],
    guitar:
      'You will see 8va in solos that climb high up the neck. Remember the guitar\'s own octave transposition still applies on top of the marking.',
  },
  'B.2.9': {
    body: [
      'A written note has a **note head** (filled or hollow oval), and most notes have a **stem**. Eighth notes and shorter add **flags** to the stem, or are joined by **beams** in groups. The type of head, stem and flags tells you the note\'s length.',
      'Stems point **up** when the note is below the middle line and **down** when it is on or above it. Beams group notes into beats, which makes rhythms much easier to read.',
    ],
    guitar:
      'In tab, many publishers add stems and beams under the tab numbers. That tells you the rhythm even if you can\'t read standard notation.',
  },
  'B.2.10': {
    body: [
      'The **key signature** sits right after the clef at the start of every line. It lists the sharps or flats that apply throughout the piece, so they don\'t have to be written before every note. Sharps and flats always appear in a fixed order: sharps **F C G D A E B**, flats **B E A D G C F**.',
      'The key signature tells you the likely key: one sharp is G major or E minor; two flats is B♭ major or G minor.',
    ],
    guitar:
      'Before playing any written music, check the key signature: it tells you which notes to sharpen or flatten, and which scale shapes are likely to fit.',
  },
  'B.2.11': {
    body: [
      'The **time signature** comes after the key signature at the start of a piece. The top number tells you **how many beats** are in each bar; the bottom number tells you **which note value gets one beat** (4 = quarter note, 8 = eighth note).',
      'It appears only once, unless the meter changes. 4/4 is the most common in pop and rock; 3/4 gives a waltz; 6/8 a lilting, rolling feel.',
    ],
    guitar:
      'Count the time signature out loud as you play: "1 2 3 4" for 4/4, "1 2 3" for 3/4. It keeps your strumming in the right place.',
  },
  'B.2.12': {
    body: [
      '**Bar lines** (vertical lines through the staff) divide music into **bars** or **measures**, each holding the number of beats the time signature sets. A **double bar line** (two thin lines) marks the end of a section. A **final bar line** (thin + thick) marks the end of the piece.',
      'Bars make music easier to read, count and talk about: "start from bar 17".',
    ],
    guitar:
      'Tab uses the same bar lines. Counting bars helps you find your place in a song and stay with a band.',
  },
  'B.2.13': {
    body: [
      '**Repeat signs** (thick and thin bar lines with two dots) tell you to play a passage again. If there is no opening repeat sign, go back to the beginning. **1st and 2nd endings** (volta brackets) mean: the first time through, play the bar under "1."; on the repeat, skip it and play the bar under "2." instead.',
      'This saves writing out the same music twice and is used constantly in songs for repeated verses.',
    ],
    guitar:
      'Tabs and chord sheets use repeat signs too. Before playing a piece, scan for repeat signs and endings so you know the route through the music.',
  },
  'B.2.14': {
    body: [
      'These Italian terms are road signs for jumping around a piece. **D.C.** (da capo) means go back to the beginning. **D.S.** (dal segno) means go back to the **segno** sign (𝄋). **Fine** means "the end". **Coda** (𝄌) is a closing section you jump to.',
      'Common combinations: **D.C. al Fine** (back to the start and play until Fine), **D.S. al Coda** (back to the sign, play until "To Coda", then jump to the coda).',
    ],
    guitar:
      'Lead sheets and songbooks use these a lot. Trace the route with your finger before you play: it is easy to get lost the first time.',
  },
  'B.2.15': {
    body: [
      'A **full score** shows every instrument\'s part, one staff each, used by conductors. A **short score** condenses the parts onto fewer staves. A **piano-vocal score** shows the vocal parts with a piano reduction of the accompaniment, common for musicals and songs.',
    ],
  },
  'B.2.16': {
    body: [
      'A **lead sheet** shows just the **melody** in standard notation, with **chord symbols** above and lyrics below. It is the standard format in jazz and pop: everything else (the voicings, rhythm and arrangement) is left to the players.',
      'Jazz "Real Books" are collections of lead sheets. Reading one means playing or improvising an accompaniment from the chord symbols.',
    ],
    guitar:
      'With a lead sheet you can comp the chords, play the melody, or both in a chord-melody arrangement. It is the most useful single page of music for a guitarist.',
  },
  'B.2.17': {
    body: [
      'A **chord chart** shows a song\'s chords bar by bar, often without any melody. The **Nashville Number System** writes chords as **numbers** relative to the key: in G, G = 1, C = 4, D = 5, Em = 6m. So "1 4 5 1" can be played in any key straight away.',
      'Session musicians in Nashville developed it so bands could change key on the spot for a singer.',
    ],
    guitar:
      'Combine the number system with a capo and you can play any song in any key using shapes you know.',
    practice: [
      'Write the chords of a song you know as Nashville numbers (for example G–C–D–Em = 1–4–5–6m).',
      'Play the same numbers in the key of C (C–F–G–Am), then in D (D–G–A–Bm).',
    ],
  },
  'B.2.18': {
    body: [
      '**Tablature (tab)** is a notation made for fretted instruments. Six horizontal lines stand for the six strings, with the **high E at the top**, and numbers on the lines tell you which **fret** to play. A 0 is an open string.',
      'Tab shows exactly **where** to play each note, which standard notation doesn\'t, but basic tab often leaves out rhythm. Good tabs add rhythm stems or come with standard notation above.',
    ],
    guitar:
      'Read tab from left to right; numbers stacked vertically are played together (a chord). Symbols like h (hammer-on), p (pull-off), b (bend) and / (slide) show technique.',
  },
  'B.2.19': {
    body: [
      '**Figured bass** is a Baroque shorthand: a bass line with small numbers underneath showing which intervals above the bass to play. No numbers means a root-position triad; **6** means first inversion; **6/4** means second inversion; **7** adds a seventh.',
      'Keyboard players improvised full accompaniments from it. Today, the same numbers are used in Roman numeral analysis to show inversions (V6, I64, V7).',
    ],
  },
  'B.2.20': {
    body: [
      '**Graphic notation** uses drawings, shapes, lines and colours instead of (or alongside) traditional notes. It became popular with experimental composers from the 1950s, like John Cage and Cornelius Cardew, to describe sounds that standard notation can\'t, or to give players freedom to interpret.',
    ],
  },
  'B.2.21': {
    body: [
      '**Shape-note notation** gives each scale degree a differently shaped note head (triangle, oval, square, diamond …), so singers can read relative pitch at a glance. It developed in 19th-century America for community singing and survives in **Sacred Harp** singing.',
    ],
  },
  'B.2.22': {
    body: [
      '**Neumes** are the earliest Western music notation, used for Gregorian chant from around the 9th century. At first they were just marks above the words showing the general shape of the melody; later they were placed on lines, which led to the modern staff.',
    ],
  },
  'B.2.23': {
    body: [
      '**Mensural notation** was used from about 1250 to 1600. It added precise **rhythm** to notation, with note shapes called longa, breve, semibreve and minim. Our modern whole note (semibreve) and half note (minim) come from it.',
    ],
  },
  'B.2.24': {
    body: [
      '**Notation software** lets you write, play back and print music. **MuseScore** is free and open-source; **Sibelius** and **Dorico** are professional tools. Most of them can write guitar tab alongside standard notation. **Guitar Pro** and **TuxGuitar** focus on tab.',
    ],
    guitar:
      'Writing your own riffs and songs in notation software is a great way to learn notation and rhythm: you hear immediately if what you wrote matches what you meant.',
  },
  'B.2.25': {
    body: [
      'A **tie** is a curved line joining two notes of the **same pitch**: play them as one longer note. A **slur** is a curved line over **different pitches**: play them smoothly connected (legato).',
      'They look almost identical, so check the notes: same pitch = tie, different pitches = slur.',
    ],
    guitar:
      'On guitar, slurs are usually played with **hammer-ons, pull-offs or slides**: only the first note is picked.',
  },
  'B.2.26': {
    body: [
      'Beams group notes so the **beats** are easy to see. In 4/4, eighth notes are usually beamed in groups of two or four; in 6/8, in groups of three. A good rule is that a beam should never hide where a beat starts.',
      'Clear beaming lets you read rhythms at a glance instead of counting every note.',
    ],
  },
  'B.2.27': {
    body: [
      'A **multi-measure rest** is a thick bar with a number above it, meaning "rest for this many bars". **Simile marks** (a slash between two dots, %) mean "repeat the previous bar"; with two slashes, "repeat the previous two bars".',
      'These keep parts short and easy to read, especially in rhythm-section charts.',
    ],
    guitar:
      'Rhythm guitar charts often show one bar of strumming followed by simile marks: keep playing the same pattern until something changes.',
  },
  'B.2.28': {
    body: [
      '**Rehearsal marks** are boxed letters or numbers (A, B, C or bar numbers) that mark sections, so musicians can say "from letter C". **Cue notes** are small notes showing another instrument\'s part, to help a player come in at the right time after a long rest.',
    ],
  },
  'B.3.1': {
    body: [
      'On the treble staff, the **lines** from bottom to top are **E G B D F** and the **spaces** are **F A C E**. Notes step up the staff alternately line, space, line, space, following the alphabet.',
      'Learn a few landmark notes (middle C on the first ledger line below, G on the second line, the top-line F) and read the rest by counting up or down from them.',
    ],
    guitar:
      'For guitar (which sounds an octave lower than written), the bottom line E is the open D string\'s 2nd fret; the top space E is the open high E string.',
    practice: [
      'Find any simple melody in standard notation and write the letter name under each note.',
      'Play those notes in first position on the guitar.',
    ],
  },
  'B.3.2': {
    body: [
      'Mnemonics help you memorise the staff. Treble lines (E G B D F): "**E**very **G**ood **B**oy **D**oes **F**ine". Treble spaces spell **FACE**. Bass lines (G B D F A): "**G**ood **B**oys **D**o **F**ine **A**lways". Bass spaces (A C E G): "**A**ll **C**ows **E**at **G**rass".',
      'Use them to start, but aim to recognise notes instantly with practice.',
    ],
  },
  'B.3.3': {
    body: [
      'Instead of naming every note, fluent readers read **intervals**: the distance between one note and the next. Line to the next space is a 2nd; line to the next line is a 3rd; a jump that skips a line and a space is a 4th, and so on.',
      'This lets you read melodies by their shape, which is faster and connects reading directly to playing.',
    ],
    guitar:
      'Intervals on the staff map to interval shapes on the fretboard: a 3rd on the staff is two frets or three frets up, or across one string.',
  },
  'B.3.4': {
    body: [
      '**Sight-reading rhythms** means clapping or playing rhythms correctly the first time you see them. The trick is to keep a steady pulse no matter what, count subdivisions ("1 & 2 &"), and recognise common rhythm patterns as whole shapes rather than single notes.',
    ],
    guitar:
      'You can practise rhythm reading on a single muted string or one chord. That way you focus only on timing.',
    practice: [
      'Set the metronome to 60 BPM. Clap a 4-bar rhythm from any piece of music, counting out loud.',
      'Strum the same rhythm on an E minor chord.',
    ],
  },
  'B.3.5': {
    body: [
      'On guitar, the same note can be played in several places, so reading requires choosing a **position**: a four- or five-fret area where your fingers stay. In **first position**, your first finger covers fret 1; in **fifth position**, fret 5.',
      'Classical and jazz guitarists learn to read in several positions so they can choose the best one for each passage.',
    ],
    guitar:
      'Start reading in first position (frets 0–4), then fifth position (frets 5–8). Use one finger per fret.',
  },
  'B.3.6': {
    body: [
      '**Transposition** means moving music to a different key: every note moves up or down by the same interval. A song in C moved up a whole step goes to D: every C becomes D, every E becomes F♯, and so on. The melody and chords keep their shape; only the pitch changes.',
      'Musicians transpose to suit a singer\'s range, to match other instruments, or to make a part easier to play.',
    ],
    guitar:
      'Guitarists transpose easily: move all shapes by the same number of frets, or use a **capo**. A song with G-shapes and a capo on fret 2 sounds in A.',
    practice: [
      'Play C–Am–F–G, then transpose it up a whole step (D–Bm–G–A).',
      'Play the original shapes with a capo on fret 2 and confirm it sounds like the transposed version.',
    ],
  },
  'B.3.7': {
    body: [
      'A **transposing instrument** is written at a different pitch from how it sounds. A B♭ trumpet or clarinet sounds a whole step lower than written; an E♭ alto sax sounds a major sixth lower; a horn in F sounds a fifth lower. The guitar itself transposes an **octave** down.',
      'This lets players keep the same fingering for written notes across instruments of the same family.',
    ],
    guitar:
      'If you play with a sax or trumpet player, you need to know this: when they say "concert B♭" they mean the actual pitch, which is what you play.',
  },
  'B.4.1': {
    body: [
      'The piano keyboard repeats a pattern of **7 white keys and 5 black keys** in every octave. The white keys are the natural notes (A–G); the black keys are the sharps and flats, arranged in groups of **two and three**. C is the white key just left of each group of two black keys.',
      'Because everything is visible in a straight line, the keyboard is the clearest picture of how scales and chords are built.',
    ],
  },
  'B.4.2': {
    body: [
      'On the keyboard, **C major** uses only white keys, which is why it is the starting point for theory. Every other major scale uses the same W W H W W W H pattern but needs some black keys. Seeing scales on a keyboard makes the half and whole steps obvious.',
    ],
  },
  'B.4.3': {
    body: [
      'Chords on the keyboard are easy to see as stacked thirds: C major is C–E–G, "play one, skip one, play one, skip one, play one" on the white keys. **Inversions** rearrange the same notes with a different one at the bottom: E–G–C, G–C–E.',
    ],
    guitar:
      'Guitar chord shapes contain the same notes, often doubled and spread out. A C chord in open position is C–E–G–C–E.',
  },
  'B.4.4': {
    body: [
      'The keyboard lays all 12 notes in one line; the guitar lays them out on six overlapping strings tuned mostly a fourth apart. One fret on guitar equals one key (white or black) on piano.',
      'Mapping between them helps you understand theory you read in piano-based books, and lets you see the guitar\'s unique feature: the **same note in several places**.',
    ],
    guitar:
      'Play C D E F G A B on the A string (frets 3 5 7 8 10 12 14): one fret per piano key, with no fret between E–F and B–C, just like the missing black keys.',
  },
  'B.4.5': {
    body: [
      'Even if you are a guitarist, a few piano chords are useful for songwriting and for understanding harmony. Learn the root-position triads of C, F, G and Am, then try inversions so the hands move very little between chords.',
    ],
  },
  'B.5.1': {
    body: [
      'An orchestral score lists instruments in a standard order, top to bottom: **woodwinds**, **brass**, **percussion**, **keyboards and harp**, **soloists and voices**, then **strings**. Within each group, higher instruments come first.',
      'Learning the order helps you find any part quickly when you follow a score while listening.',
    ],
  },
  'B.5.2': {
    body: [
      'Many scores show transposing instruments (clarinets, horns, trumpets) at their **written** pitch, not their sounding pitch. To know what you actually hear, you transpose each part mentally. Some modern scores are printed "in C" (concert pitch) to make this easier.',
    ],
  },
  'B.5.3': {
    body: [
      'Conductors beat time with standard patterns. **2/4**: down, up. **3/4**: down, right, up (a triangle). **4/4**: down, left, right, up. The **downbeat** (beat 1) is always a strong downward motion.',
      'Even if you never conduct, these patterns are a great way to feel the meter in your body.',
    ],
    guitar:
      'Try counting and moving your hand in the 3/4 pattern while someone plays a waltz, and you will feel where to strum each beat.',
  },
} satisfies ExplanationMap
