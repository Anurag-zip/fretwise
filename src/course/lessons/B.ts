import type { DeepeningMap } from '../explanations'

// Section B · Pitch, Notes & Notation: deep lessons (merged on top of explanations/B.ts).
// Guitar music is written an octave above how it sounds; staff examples for guitar say so.

export default {
  // ── B.1 Note names ──────────────────────────────────────────
  'B.1.1': {
    summary: 'Western music names notes with seven letters, A B C D E F G, which repeat in every octave. The five notes between some of them are named with sharps and flats.',
    more: [
      'The letters cycle: after G comes A again, one octave higher than the last A. Between most neighbouring letters there is a whole step (two frets), but between **E and F** and between **B and C** there is only a half step (one fret). These two "missing" black keys on the piano are the most important fact about the musical alphabet: everything else follows from them.',
      'On the guitar the alphabet runs up each string one or two frets at a time. On the low E string: E (open), F (1), G (3), A (5), B (7), C (8), D (10), E (12). The jump from E to F and from B to C is a single fret; every other step is two frets. Learn the natural notes on the low E and A strings first: they are the roots of most chord shapes.',
      'Many musicians start the alphabet from C rather than A, because C major uses only the natural notes (the white keys). Letters alone also name **keys** (the key of G), **chords** (a G chord) and **scales** (G major), so context tells you which is meant.',
    ],
    keyPoints: [
      'Seven letters: A B C D E F G, then repeat.',
      'Half steps (1 fret) only between E–F and B–C; whole steps (2 frets) elsewhere.',
      'The same letter an octave up is the "same note" higher.',
    ],
    diagrams: [
      { type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], caption: 'The natural notes from C to C: whole steps (W, two frets) everywhere except E–F and B–C (H, one fret).' },
      { type: 'fretboard', notes: ['6:0:E', '6:1:F', '6:3:G', '6:5:A', '6:7:B', '6:8:C', '6:10:D', '6:12:E', '5:0:A', '5:2:B', '5:3:C', '5:5:D', '5:7:E', '5:8:F', '5:10:G', '5:12:A'], frets: [0, 12], caption: 'The natural notes on the low E and A strings, from the open string to the octave at fret 12.' },
      { type: 'keyboard', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'], range: ['C4', 'B4'], caption: 'The white keys are the natural notes. No black key sits between E–F or B–C.' },
    ],
    history: ['Letter names go back to Greek and early medieval theory: around 1000 AD the treatise "Dialogus de musica" (once attributed to Odo of Cluny) used the letters A–G for the notes of the scale, with the octave repeating the letters. German-speaking countries still call B natural "H" and B flat "B" (see B.1.12).'],
    mistakes: [
      { mistake: 'Thinking every pair of letters is two frets apart.', fix: 'E–F and B–C are one fret apart. Say "E-F, B-C: no sharp between" until it is automatic.' },
    ],
    morePractice: [
      'Say the note names out loud as you play up and down the low E string: E, F, G, A, B, C, D, E.',
      'Name a random natural note and find it on the E and A strings in under 3 seconds.',
    ],
    related: ['B.1.2', 'B.1.5', 'B.4.1', 'AI.1.1'],
    links: [{ label: 'Fretboard note game', to: '/ear?mode=fretboard' }],
  },
  'B.1.2': {
    summary: 'A sharp (♯) raises a note by one half step, a flat (♭) lowers it by one half step, and a natural (♮) cancels a sharp or flat. These signs are called accidentals.',
    more: [
      'On the guitar, a sharp is one fret higher and a flat one fret lower. F♯ is fret 2 on the low E string (one above F at fret 1); B♭ is fret 1 on the A string (one below B at fret 2). The same fret can be named two ways: fret 1 on the A string is both A♯ and B♭ (enharmonic notes, B.1.4). Which name is correct depends on the key and the scale (B.1.14).',
      'In written music an accidental placed before a note lasts **until the end of that bar** and applies only to that line or space (that octave). A **key signature** at the start of each line applies sharps or flats to every octave throughout the piece, so accidentals in the music only mark exceptions. A **courtesy** (cautionary) accidental in brackets reminds you that a note has gone back to normal in the next bar.',
      'Sharps and flats exist because the natural notes are not evenly spaced: to build the same scale pattern from any starting note, some notes must be raised or lowered. G major needs an F♯ to keep the half step between its 7th and 8th notes; F major needs a B♭ to keep the half step between its 3rd and 4th notes.',
    ],
    keyPoints: [
      '♯ = up one half step (one fret). ♭ = down one half step. ♮ = back to the natural note.',
      'In notation an accidental lasts until the bar line, in that octave only.',
      'Key signatures apply to the whole piece; accidentals mark exceptions.',
    ],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['F4', 'F#4', 'F4', '|', 'B4', 'Bb4', 'B4'], labels: ['F', 'F♯', 'F (♮)', 'B', 'B♭', 'B (♮)'], caption: 'A sharp raises F by a half step and a flat lowers B by a half step. After the accidental, a natural sign is needed to get back within the same bar.' },
      { type: 'fretboard', notes: ['6:1:F', '6:2:F#', '5:2:B', '5:1:Bb'], frets: [0, 4], caption: 'One fret up for a sharp, one fret down for a flat.' },
    ],
    history: ['The flat and sharp signs grew out of two shapes of the letter b in medieval chant notation: a round b ("b rotundum", soft) for B♭ and a square b ("b quadratum", hard) for B♮. The round b became the flat sign ♭; the square b developed into both the natural ♮ and the sharp ♯.'],
    mistakes: [
      { mistake: 'Thinking a sharp in bar 3 still applies in bar 4.', fix: 'Accidentals end at the bar line (ties across the bar line are the only exception).' },
      { mistake: 'Thinking sharps and flats are only the black keys.', fix: 'E♯ is the same key as F, and C♭ the same as B. They appear in keys like F♯ major and G♭ major.' },
    ],
    morePractice: ['On the A string, play A, A♯, B, C, C♯, D (frets 0–5) saying the names; then go down saying flats: D, D♭, C, B, B♭, A.'],
    related: ['B.1.3', 'B.1.4', 'B.1.14', 'H.1.1'],
  },
  'B.1.3': {
    summary: 'A double sharp (𝄪) raises a note by two half steps and a double flat (𝄫) lowers it by two. They are needed to keep the correct letter names in some keys and chords.',
    more: [
      'F𝄪 sounds like G and B𝄫 sounds like A, so why not just write G or A? Because every note of a scale or chord must have its own letter. In **G♯ minor** the leading note is a raised 7th: the 7th letter is F, F is already F♯ in the key, so raising it gives **F𝄪**. Writing G would give two G-letter notes (G♯ and G) and no F at all. The same happens in the augmented 5th of chords like D♯+ (D♯–F𝄪–A𝄪) and in diminished 7ths such as C dim7 (C–E♭–G♭–B𝄫).',
      'Guitarists rarely meet these signs because guitar music tends to stay in friendly keys, and chord charts often spell chords loosely. But they appear in classical guitar repertoire and in theory exercises, and understanding them makes interval and chord spelling consistent.',
    ],
    keyPoints: [
      '𝄪 = up two half steps; 𝄫 = down two half steps.',
      'Used so each scale or chord note keeps its proper letter.',
      'Common spots: harmonic/melodic minor in sharp keys, augmented and diminished chords.',
    ],
    diagrams: [
      { type: 'steps', notes: ['G#', 'A#', 'B', 'C#', 'D#', 'E', 'F##', 'G#'], steps: ['W', 'H', 'W', 'W', 'H', 'W+H', 'H'], labels: ['1', '2', '♭3', '4', '5', '♭6', '7', '8'], caption: 'G♯ harmonic minor: its raised 7th is F𝄪 (sounds like G), keeping one note for every letter.' },
      { type: 'table', head: ['Chord', 'Spelling', 'Why the double accidental'], rows: [['C dim7', 'C E♭ G♭ B𝄫', 'The 7th of C must be a B; diminished 7th = B lowered twice'], ['D♯ augmented', 'D♯ F𝄪 A♯', 'The 3rd of D♯ is an F; major 3rd = F𝄪'], ['E♭ dim7', 'E♭ G♭ B𝄫 D♭', 'The 5th of E♭ is a B; diminished 5th = B𝄫']], caption: 'Chords that need double accidentals.' },
    ],
    mistakes: [{ mistake: 'Writing G in G♯ harmonic minor.', fix: 'Use F𝄪: one note per letter keeps the scale readable and the intervals correctly named.' }],
    related: ['B.1.2', 'B.1.14', 'F.1.1'],
  },
  'B.1.4': {
    summary: 'Enharmonic notes are two names for the same pitch, like C♯ and D♭ or E♯ and F. They sound identical in equal temperament but are written differently depending on their musical role.',
    more: [
      'On the guitar and piano, enharmonic notes are the same fret and the same key. In theory they are different, because the name tells you the note’s function: in A major the third is **C♯** (the 3rd letter after A is C), in A♭ major the tonic is **A♭** not G♯. Writing the right name makes scales and chords read as patterns instead of puzzles.',
      'Enharmonic thinking is also a tool. A **G7** chord and a **D♭7** chord share the same tritone (B–F and F–C♭/B), which is why one can replace the other (tritone substitution in jazz). The diminished 7th chord can be respelled four ways, which lets it lead to four different keys. And keys can be enharmonic too: F♯ major and G♭ major are the same sounds written with 6 sharps or 6 flats.',
      'In **just intonation** and on fretless instruments and voices, enharmonic notes can be tuned slightly differently (a C♯ leading up to D may be played a little higher than a D♭ falling to C). Equal temperament, used by frets and keyboards, makes them identical.',
    ],
    keyPoints: [
      'Same pitch, different name: C♯ = D♭, E♯ = F, B♯ = C, F♭ = E.',
      'The name follows the key and the note’s role.',
      'Enharmonic respelling is a tool: tritone subs, diminished chords, key choices.',
    ],
    diagrams: [
      { type: 'table', head: ['Fret on the A string', 'Sharp name', 'Flat name'], rows: [['1', 'A♯', 'B♭'], ['3', 'B♯ (rare)', 'C'], ['4', 'C♯', 'D♭'], ['6', 'D♯', 'E♭'], ['9', 'F♯', 'G♭'], ['11', 'G♯', 'A♭']], caption: 'Enharmonic names on the A string.' },
      { type: 'circle', highlight: ['F#', 'Gb', 'Db', 'C#'], caption: 'At the bottom of the circle of fifths, keys overlap enharmonically: F♯ major = G♭ major, D♭ major = C♯ major.' },
    ],
    mistakes: [{ mistake: 'Writing the A major scale as A B D♭ D E G♭ A♭.', fix: 'Use each letter once: A B C♯ D E F♯ G♯.' }],
    morePractice: ['For each fret 1–11 on the A string, say both names. Then say which name you would use in the keys of E major and B♭ major.'],
    related: ['B.1.2', 'B.1.14', 'E.1.12', 'H.1.1'],
  },
  'B.1.5': {
    summary: 'A half step (semitone) is the smallest step in Western music: one fret on the guitar, one key to the next on the piano. A whole step (tone) is two half steps: two frets.',
    more: [
      'Every scale and chord is a pattern of half and whole steps. The **major scale** is W W H W W W H; the **natural minor** is W H W W H W W. If you know the pattern and the alphabet you can build any scale on any note: start on G, go up W W H W W W H and you get G A B C D E F♯ G.',
      'On one guitar string, a half step is the next fret and a whole step skips one fret. Across strings it is less obvious: the next string up is 5 half steps higher (4 between G and B), so a whole step "up" can also be a shift back 3 frets on the next string. Thinking in steps makes it possible to play scales along a single string, a great way to understand them.',
    ],
    keyPoints: [
      'Half step = 1 fret; whole step = 2 frets.',
      'Major scale: W W H W W W H. Natural minor: W H W W H W W.',
      'E–F and B–C are natural half steps.',
    ],
    diagrams: [
      { type: 'steps', notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F#', 'G'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['1', '2', '3', '4', '5', '6', '7', '8'], caption: 'G major from its step pattern. The F needs a sharp to make the last step a half step.' },
      { type: 'fretboard', notes: ['3:0:G', '3:2:A', '3:4:B', '3:5:C', '3:7:D', '3:9:E', '3:11:F#', '3:12:G'], frets: [0, 12], caption: 'G major played along one string: two frets for each whole step, one fret for each half step.' },
    ],
    morePractice: ['Play the major scale pattern (W W H W W W H) up one string starting from any fret, and name the notes.', 'Do the same with the natural minor pattern.'],
    related: ['B.1.1', 'B.1.6', 'F.1.1', 'E.1.9'],
    links: [{ label: 'See any scale on the fretboard', to: '/scales' }],
  },
  'B.1.6': {
    summary: 'The chromatic scale is all twelve notes in half steps. They are the twelve pitch classes from which every Western scale, chord and melody is chosen.',
    more: [
      'Starting on C: C, C♯/D♭, D, D♯/E♭, E, F, F♯/G♭, G, G♯/A♭, A, A♯/B♭, B, then C again. By convention, write it with **sharps going up** and **flats coming down**, though in a key you follow the key’s spelling.',
      'On the guitar the chromatic scale is every fret in a row, and the classic **1-2-3-4 finger exercise** (one finger per fret, string by string) is a chromatic workout. It builds finger independence, synchronisation between the hands and a feel for the fretboard as a grid of half steps. Chromatic notes are also used musically as **passing tones**, **approach notes** and **chromatic runs** in blues, jazz and metal.',
    ],
    keyPoints: [
      '12 notes per octave, each a half step apart.',
      'Up with sharps, down with flats (outside a key).',
      'The 1-2-3-4 exercise is the chromatic scale on the guitar.',
    ],
    diagrams: [
      { type: 'keyboard', notes: ['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'A#4', 'B4'], range: ['C4', 'B4'], caption: 'All twelve keys of one octave: the chromatic scale.' },
      { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|--------1-2-3-4-|\nE|1-2-3-4---------|', caption: 'The chromatic 1-2-3-4 exercise: one finger per fret, alternate picking.', perBeat: 4, beatsPerBar: 2 },
    ],
    morePractice: ['Play the 1-2-3-4 exercise across all six strings and back at 60 BPM in 8th notes, then raise the tempo by 5 BPM each day.'],
    related: ['B.1.5', 'A.4.7', 'B.1.13', 'AM.1.20'],
    links: [{ label: 'Chromatic and spider exercises', to: '/practice' }],
  },
  'B.1.7': {
    summary: 'Scientific pitch notation adds an octave number to the note name: C4 is middle C, A4 is 440 Hz. The number goes up at each C.',
    more: [
      'Octave numbers change at **C**, not at A: B3 is followed by C4. So the guitar’s open strings are E2, A2, D3, G3, B3, E4, and the 12th fret of the high e string is E5. The piano’s lowest key is A0 and its highest C8. This system makes it easy to say exactly which E you mean, which is vital for describing ranges, tunings and frequencies.',
      'Guitar music is written **one octave higher than it sounds** to keep the notes on the treble staff: the open low E is written as the E on the third ledger line below the staff (E3 written) but sounds E2. MIDI uses the same numbering with middle C (C4) = note 60, though some software (notably older Yamaha conventions) calls middle C "C3", so always check.',
    ],
    keyPoints: [
      'Octave numbers change at C. Middle C = C4; A4 = 440 Hz.',
      'Guitar open strings: E2 A2 D3 G3 B3 E4.',
      'Guitar is written an octave above its sounding pitch.',
      'MIDI note 60 = C4 (in most software).',
    ],
    diagrams: [
      { type: 'keyboard', notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'], range: ['C2', 'B4'], caption: 'The guitar’s open strings on the piano, with their octave numbers: E2 A2 D3 G3 B3 E4.' },
      { type: 'table', head: ['Note', 'Where', 'MIDI', 'Frequency'], rows: [['E2', 'Guitar open low E', '40', '82.4 Hz'], ['C4', 'Middle C (B string fret 1)', '60', '261.6 Hz'], ['A4', 'Tuning A (high e fret 5)', '69', '440 Hz'], ['E5', 'High e, fret 12', '76', '659.3 Hz'], ['E6', 'High e, fret 24', '88', '1318.5 Hz']], caption: 'Reference notes in scientific pitch notation.' },
    ],
    mistakes: [{ mistake: 'Calling the note after B3 "B4" or thinking A3 comes after G4.', fix: 'The number goes up at C: …A3, B3, C4, D4…' }],
    related: ['B.1.8', 'B.2.5', 'A.1.3', 'AT.1.3'],
  },
  'B.1.8': {
    summary: 'Helmholtz pitch notation shows the octave with letter case and marks: C (great octave), c (small octave), c′ (middle C), c″, and so on. It is still used in German-speaking countries and older books.',
    more: [
      'From low to high: C₁ or C, (contra octave), C (great octave), c (small octave), c′ ("one-line", which contains middle C), c″ ("two-line"), c‴. So middle C is c′ and A440 is a′. Guitar tunings in older texts are given as E A d g b e′.',
      'It is less common in English-language teaching today, but you will meet it in organ music, choral range charts, German and Scandinavian books, and when people write a″ for the A two octaves above the guitar’s A string.',
    ],
    keyPoints: [
      'Uppercase = low octaves, lowercase = small octave, primes (′ ″) = above.',
      'Middle C = c′ = C4; A440 = a′ = A4.',
      'Guitar strings: E A d g b e′.',
    ],
    diagrams: [
      { type: 'table', head: ['Scientific', 'Helmholtz', 'Example'], rows: [['C2', 'C', 'Bass guitar, A string fret 3'], ['E2', 'E', 'Guitar low E'], ['C3', 'c', 'Guitar A string, fret 3'], ['C4', 'c′', 'Middle C'], ['A4', 'a′', 'Tuning A, 440 Hz'], ['C5', 'c″', 'High e string, fret 8']], caption: 'Scientific and Helmholtz names compared.' },
    ],
    history: ['Named after Hermann von Helmholtz, who used it in "On the Sensations of Tone" (1863), though similar systems existed earlier in German organ tablature.'],
    related: ['B.1.7'],
  },
  'B.1.9': {
    summary: 'Concert pitch is the agreed tuning reference: today A4 = 440 Hz. It lets instruments tuned separately play together, and it means "the actual sounding pitch" as opposed to a transposed written pitch.',
    more: [
      'Without an agreed A, a guitarist and a pianist could each be perfectly in tune with themselves and badly out of tune with each other. Standard pitch fixes that. Many orchestras tune slightly higher (A = 442–443 Hz) for brilliance, while early-music groups use historical pitches such as A = 415 Hz (about a semitone lower, "baroque pitch") or 430 Hz (classical era).',
      'The phrase **concert pitch** has a second meaning: the real sounding pitch, as opposed to the written pitch of a **transposing instrument**. A B♭ trumpet playing a written C sounds a concert B♭. Guitar is an octave transposing instrument, but because the note names stay the same, guitarists rarely think of it that way. When a band says "in concert E♭", they mean the sounding key, so a guitarist tuned down a half step plays E shapes.',
    ],
    keyPoints: [
      'Standard: A4 = 440 Hz (sometimes 442–443 in orchestras).',
      'Baroque pitch ≈ 415 Hz, a semitone lower.',
      '"Concert pitch" = sounding pitch, vs written pitch for transposing instruments.',
    ],
    diagrams: [
      { type: 'timeline', events: [{ when: '1711', what: 'John Shore invents the tuning fork (his fork is about A ≈ 423.5 Hz).' }, { when: '1700s', what: 'Pitch varies widely: roughly A = 400–430 Hz in much of Europe.' }, { when: '1859', what: 'France makes A = 435 Hz the legal standard ("diapason normal").' }, { when: '1939', what: 'An international conference in London adopts A = 440 Hz.' }, { when: '1955 / 1975', what: 'ISO 16 confirms A = 440 Hz as standard tuning pitch.' }], caption: 'A short history of the tuning A.' },
    ],
    morePractice: ['Change your tuner’s reference from 440 to 442 Hz and retune: notice how little the strings move (about 8 cents).'],
    related: ['A.1.3', 'B.3.7', 'Z.1.17'],
    links: [{ label: 'Set the reference pitch in the tuner', to: '/tuner' }],
  },
  'B.1.10': {
    summary: 'Solfège sings notes as syllables: do re mi fa sol la ti do. In fixed do, "do" is always C; in movable do, "do" is the tonic of whatever key you are in, so the syllables name scale degrees.',
    more: [
      'In **movable do** (common in English-speaking and Hungarian, Kodály-based teaching), "do re mi" always means 1-2-3 of the current key. The same melody sung in any key uses the same syllables, which trains relative pitch and hearing functions: "ti" always wants to go up to "do", "fa" leans down to "mi". Minor keys are sung either as "la-based" (the minor scale from la: la ti do re mi fa sol) or "do-based" with altered syllables (do re me fa sol le te).',
      'In **fixed do** (standard in France, Italy, Spain, Latin America and much of Eastern Europe) the syllables are simply note names: do = C, re = D, and so on, whatever the key. Musicians from these countries say "sol" for G and "si" for B. Chromatic syllables exist for sharps and flats: di, ri, fi, si, li (raised) and ra, me, se, le, te (lowered).',
    ],
    keyPoints: [
      'Movable do: syllables = scale degrees (do = tonic). Great for ear training.',
      'Fixed do: syllables = note names (do = C). Used in Romance-language countries.',
      'Raised: di ri fi si li. Lowered: ra me se le te.',
    ],
    diagrams: [
      { type: 'steps', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'], steps: ['W', 'W', 'H', 'W', 'W', 'W', 'H'], labels: ['do', 're', 'mi', 'fa', 'sol', 'la', 'ti', 'do'], caption: 'C major sung in solfège. In movable do, the same syllables fit G major (G = do), D major (D = do) and every other key.' },
    ],
    history: ['Guido of Arezzo (about 991–1033) took the syllables ut, re, mi, fa, sol, la from the first syllables of the lines of the hymn "Ut queant laxis", each of which starts one step higher. "Ut" became "do" in the 17th century (it is easier to sing) and "si" (from the hymn’s last line, Sancte Iohannes) was added for the seventh; Sarah Glover and John Curwen in 19th-century England changed it to "ti" so every syllable starts with a different letter, and added hand signs.'],
    morePractice: ['Play a major scale in any key and sing it in movable do. Then sing a simple tune (like Twinkle Twinkle) in solfège: do do sol sol la la sol.'],
    related: ['B.1.11', 'AE.1.18', 'AE.1.6'],
    links: [{ label: 'Hear scale degrees in the guided ear path', to: '/ear?mode=path' }],
  },
  'B.1.11': {
    summary: 'Sargam is the Indian system of singing notes: Sa Re Ga Ma Pa Dha Ni. Like movable do, Sa is the tonic and can be any pitch.',
    more: [
      'The seven **swaras** are Shadja (Sa), Rishabh (Re), Gandhar (Ga), Madhyam (Ma), Pancham (Pa), Dhaivat (Dha) and Nishad (Ni). **Sa** and **Pa** are fixed (achal); the others can be **komal** (flat: Re, Ga, Dha, Ni) or, for Ma, **tivra** (sharp). That gives the same twelve notes as the chromatic scale. In Hindustani notation komal notes are often marked with a line underneath and tivra Ma with a line above; Carnatic music uses a related system with names like R1, R2, G2, G3.',
      'Because Sa is chosen to suit the singer or instrument, sargam is a system of **relative** pitch, like movable do. A tanpura drone on Sa and Pa provides the reference throughout a performance, which is why Indian classical musicians develop very precise intonation, including microtonal shrutis (Z.1.13).',
    ],
    keyPoints: [
      'Sa Re Ga Ma Pa Dha Ni = do re mi fa sol la ti (movable).',
      'Sa and Pa never change; Re Ga Dha Ni can be komal (flat); Ma can be tivra (sharp).',
      'Sa is chosen for the performer; a drone holds it.',
    ],
    diagrams: [
      { type: 'table', head: ['Sargam', 'Full name', 'Degree', 'In C'], rows: [['Sa', 'Shadja', '1', 'C'], ['Re (komal / shuddh)', 'Rishabh', '♭2 / 2', 'D♭ / D'], ['Ga (komal / shuddh)', 'Gandhar', '♭3 / 3', 'E♭ / E'], ['Ma (shuddh / tivra)', 'Madhyam', '4 / ♯4', 'F / F♯'], ['Pa', 'Pancham', '5', 'G'], ['Dha (komal / shuddh)', 'Dhaivat', '♭6 / 6', 'A♭ / A'], ['Ni (komal / shuddh)', 'Nishad', '♭7 / 7', 'B♭ / B']], caption: 'The twelve swaras with Sa = C.' },
    ],
    related: ['B.1.10', 'AA.1.1', 'Z.1.13'],
  },
  'B.1.12': {
    summary: 'Note names differ between languages. German calls B natural "H" and B flat "B"; Romance languages use fixed-do syllables (do re mi fa sol la si).',
    more: [
      'In **German** and much of Central and Northern Europe, the notes are C D E F G A H, and B means B♭. Sharps add "-is" (Cis, Dis, Fis) and flats add "-es" (Des, Ges; but Es for E♭, As for A♭, and B for B♭). This is how Bach could spell his name in notes: B–A–C–H = B♭–A–C–B♮, a motif used by him and many later composers.',
      'In **French, Italian, Spanish and Portuguese**, notes are do (ut in older French), ré, mi, fa, sol, la, si. Sharp is dièse / diesis / sostenido; flat is bémol / bemolle / bemol. So C♯ minor is "do dièse mineur" in French. Knowing these helps when reading scores, method books or song sheets from other countries.',
    ],
    keyPoints: [
      'German: H = B natural, B = B flat; -is = sharp, -es = flat.',
      'Romance languages: do ré mi fa sol la si (fixed do).',
      'B–A–C–H = B♭ A C B♮.',
    ],
    diagrams: [
      { type: 'table', head: ['English', 'German', 'French / Italian'], rows: [['C', 'C', 'do (ut)'], ['C♯', 'Cis', 'do dièse / do diesis'], ['D', 'D', 'ré / re'], ['E♭', 'Es', 'mi bémol / mi bemolle'], ['E', 'E', 'mi'], ['F', 'F', 'fa'], ['F♯', 'Fis', 'fa dièse / fa diesis'], ['G', 'G', 'sol'], ['A', 'A', 'la'], ['B♭', 'B', 'si bémol / si bemolle'], ['B', 'H', 'si']], caption: 'Note names in English, German and French/Italian.' },
      { type: 'staff', clef: 'treble', items: ['Bb4', 'A4', 'C5', 'B4'], labels: ['B', 'A', 'C', 'H'], caption: 'The BACH motif: B♭–A–C–B♮ in English names.' },
    ],
    related: ['B.1.10', 'B.1.1'],
  },
  'B.1.13': {
    summary: 'Pitch-class integer notation numbers the twelve notes from C = 0 to B = 11. It ignores spelling and octave, which makes transposition and set comparisons simple arithmetic.',
    more: [
      'Transposing is adding and wrapping around 12 ("mod 12"): E (4) up a perfect fifth (7 semitones) is 4 + 7 = 11 = B; A (9) up a fifth is 16 → 16 − 12 = 4 = E. A C major triad is {0, 4, 7}; every major triad is the same shape: {x, x + 4, x + 7}. That is exactly how this app’s theory engine works internally.',
      'Integer notation is the language of **post-tonal set theory** (Section Y): a set like {0, 1, 4} is compared with others by intervals, not names. For tonal music, note names remain more useful because they show function (C♯ and D♭ are both 1, but they behave differently).',
    ],
    keyPoints: ['C = 0 … B = 11; enharmonics share a number.', 'Transpose by adding semitones mod 12.', 'Major triad = {0, 4, 7} from its root.'],
    diagrams: [{ type: 'table', head: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'], rows: [['C', 'C♯ D♭', 'D', 'D♯ E♭', 'E', 'F', 'F♯ G♭', 'G', 'G♯ A♭', 'A', 'A♯ B♭', 'B']], caption: 'Pitch classes as integers.' }],
    morePractice: ['Write the integers for A minor (A C E) and E major (E G♯ B); check that the minor has gaps 3, 4 and the major 4, 3.'],
    related: ['A.4.7', 'E.1.15', 'B.1.6'],
  },
  'B.1.14': {
    summary: 'Which name you give a note (C♯ or D♭) depends on the key and its function: use each letter once in a scale, and spell chords in stacked letters (root, 3rd, 5th).',
    more: [
      'Rule 1, **scales**: a seven-note scale uses each letter exactly once. E major is E F♯ G♯ A B C♯ D♯, never with A♭ or D♭. Rule 2, **chords**: a triad is built on every other letter, so an E major chord is E–G♯–B (letters E, G, B), never E–A♭–B. Rule 3, **chromatic notes**: rising chromatic notes are usually sharps (they lead upward), falling ones flats (C–C♯–D going up, D–D♭–C going down). Rule 4, **key signature**: follow it; in flat keys prefer flats.',
      'Good spelling shows the music’s logic: a C♯ in the key of D is the leading note pulling up to D; a D♭ in the key of C is a flattened second, part of a Neapolitan chord or a tritone substitution. Chord charts in pop and rock are often careless ("A♭m" written for G♯m in E major), but reading and writing correctly makes theory much clearer.',
    ],
    keyPoints: ['One letter per scale degree.', 'Chords stack every other letter.', 'Rising chromatic = sharps, falling = flats (usually).', 'Follow the key signature.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['E4', 'F#4', 'G#4', 'A4', 'B4', 'C#5', 'D#5', 'E5'], labels: ['E', 'F♯', 'G♯', 'A', 'B', 'C♯', 'D♯', 'E'], caption: 'E major spelled correctly: each letter once, all sharps.' },
      { type: 'staff', clef: 'treble', items: ['C4', 'C#4', 'D4', '|', 'D4', 'Db4', 'C4'], labels: ['C', 'C♯', 'D', 'D', 'D♭', 'C'], caption: 'Chromatic notes: sharps on the way up, flats on the way down.' },
    ],
    mistakes: [{ mistake: 'Spelling a B major chord as B–E♭–G♭.', fix: 'Stack every other letter from B: B–D–F; make it major: B–D♯–F♯.' }],
    morePractice: ['Spell the major scales of A, E and B♭ with one letter each, then the triads on their first, fourth and fifth notes.'],
    related: ['B.1.4', 'H.1.1', 'I.1.1', 'F.1.1'],
    links: [{ label: 'See correctly spelled scales on the fretboard', to: '/scales' }],
  },

  // ── B.2 The staff and notation ──────────────────────────────
  'B.2.1': {
    summary: 'The staff is five lines and four spaces; each line or space is one letter of the musical alphabet. Ledger lines extend the staff above or below for notes that do not fit.',
    more: [
      'Going up the staff, notes alternate line, space, line, space, each a step of the alphabet higher. A clef at the start of the line fixes which letter belongs to which line (B.2.2). Notes higher or lower than the staff sit on short **ledger lines**, each one continuing the line-space pattern. Middle C, for example, sits on one ledger line below the treble staff and one above the bass staff.',
      'Several ledger lines are hard to read quickly, so music for high or low instruments uses a different clef or an ottava mark (B.2.8) instead of piling them up. Guitar music typically uses up to three or four ledger lines below the staff (down to the low E) and three or four above.',
    ],
    keyPoints: ['Five lines, four spaces, read bottom to top.', 'Each line or space is the next letter.', 'Ledger lines continue the pattern above and below.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5'], labels: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'A'], caption: 'Each step up the staff is the next letter. The lowest C and the highest A need ledger lines.' },
    ],
    history: ['Early chant notation used a single red line for F, later adding a yellow line for C. Guido of Arezzo (11th century) popularised a staff of four lines; the five-line staff became standard for most music by the 16th century, while chant books still use four.'],
    morePractice: ['Write the letters of the five lines and four spaces of the treble staff from memory, then check.'],
    related: ['B.2.2', 'B.3.1', 'B.3.2'],
  },
  'B.2.2': {
    summary: 'The treble clef (G clef) curls around the second line from the bottom and marks it as the G above middle C. It is the clef for guitar, violin, flute, voice and the piano’s right hand.',
    more: [
      'The spiral of the treble clef is a stylised letter G, and its centre sits on the **G line**. From there everything else follows: lines E G B D F, spaces F A C E. Guitar music uses the treble clef but sounds one octave lower than written (B.2.5).',
      'The guitar’s open strings are written E (three ledger lines below the staff), A (just under the second ledger line below), D (just below the staff), G (second line), B (middle line) and E (top space). The written range reaches to about the B or C several ledger lines above the staff (fret 19–20 on the high e).',
    ],
    keyPoints: ['The curl marks G4 on line 2.', 'Lines E G B D F; spaces F A C E.', 'Guitar is written in treble clef an octave higher than it sounds.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['E3', 'A3', 'D4', 'G4', 'B4', 'E5'], labels: ['E', 'A', 'D', 'G', 'B', 'e'], caption: 'The guitar’s six open strings as written in treble clef (they sound an octave lower).' },
      { type: 'staff', clef: 'treble', items: ['E4', 'G4', 'B4', 'D5', 'F5', '|', 'F4', 'A4', 'C5', 'E5'], labels: ['E', 'G', 'B', 'D', 'F', 'F', 'A', 'C', 'E'], caption: 'Treble clef lines (E G B D F) and spaces (F A C E).' },
    ],
    history: ['Clefs began as plain letters (G, F, C) written at the start of a line in medieval manuscripts; over the centuries the G became the familiar spiral.'],
    related: ['B.2.1', 'B.2.5', 'B.3.1', 'B.3.2'],
  },
  'B.2.3': {
    summary: 'The bass clef (F clef) puts its two dots around the fourth line, marking it as the F below middle C. It is used for bass guitar, cello, bassoon, tuba and the piano’s left hand.',
    more: [
      'Lines from the bottom: G B D F A ("Good Boys Do Fine Always"); spaces: A C E G ("All Cows Eat Grass"). Middle C sits on the first ledger line above the bass staff. The clef is a stylised F, and its dots straddle the F line.',
      'Bass guitar is written in bass clef an octave above its sounding pitch, just as guitar is in treble clef. Guitarists who learn to read bass clef can read bass lines, piano left hands and cello parts, which is handy for arranging and for keyboard-based theory.',
    ],
    keyPoints: ['Dots around line 4 = F3.', 'Lines G B D F A; spaces A C E G.', 'Middle C is one ledger line above.'],
    diagrams: [
      { type: 'staff', clef: 'bass', items: ['G2', 'B2', 'D3', 'F3', 'A3', '|', 'A2', 'C3', 'E3', 'G3'], labels: ['G', 'B', 'D', 'F', 'A', 'A', 'C', 'E', 'G'], caption: 'Bass clef lines (G B D F A) and spaces (A C E G).' },
      { type: 'staff', clef: 'bass', items: ['E2', 'A2', 'D3', 'G3'], labels: ['E', 'A', 'D', 'G'], caption: 'The bass guitar’s open strings as written (they sound an octave lower).' },
    ],
    related: ['B.2.2', 'B.2.6', 'B.2.4'],
  },
  'B.2.4': {
    summary: 'C clefs mark middle C on a chosen line. The alto clef puts middle C on the middle line (viola); the tenor clef puts it on the fourth line (high cello, bassoon and trombone parts).',
    more: [
      'The C clef can move: wherever its centre points is C4. That lets an instrument whose range sits between treble and bass stay on the staff with few ledger lines. The **alto clef** is the viola’s normal clef; the **tenor clef** is used for the upper range of cello, bassoon and trombone.',
      'Before the 19th century, vocal music used many C clefs (soprano clef on the bottom line, mezzo-soprano on the second, and so on) so that each voice fitted the staff. Today singers read treble or bass clef, but C clefs appear in early-music editions and orchestral scores.',
    ],
    keyPoints: ['C clef centre = middle C.', 'Alto: middle line (viola).', 'Tenor: fourth line (upper cello, bassoon, trombone).'],
    diagrams: [
      { type: 'table', head: ['Clef', 'Line that is C4', 'Main use'], rows: [['Soprano', 'Line 1 (bottom)', 'Early vocal music'], ['Mezzo-soprano', 'Line 2', 'Early vocal music'], ['Alto', 'Line 3 (middle)', 'Viola'], ['Tenor', 'Line 4', 'Upper cello, bassoon, trombone'], ['Baritone', 'Line 5 (top)', 'Rare, early music']], caption: 'The family of C clefs.' },
    ],
    related: ['B.2.2', 'B.2.3', 'B.5.1'],
  },
  'B.2.5': {
    summary: 'Guitar music is written in treble clef but sounds one octave lower. Some editions show this with a small 8 under the clef (the "guitar clef" or octave treble clef).',
    more: [
      'If guitar were written at its real pitch, most of its notes would sit far below the treble staff on many ledger lines, or need two clefs. Writing it an octave higher keeps it on one staff. The same trick is used for tenor voice, bass guitar (in bass clef) and double bass. The marking is a treble clef with a small **8 below**; many guitar books leave it out and simply assume it.',
      'This matters when you read a piano or vocal part, which is written at real pitch. The C in the third space of a piano part is C5; on guitar that pitch is the C at fret 8 of the high e string, an octave above where a guitarist would play a written third-space C (fret 1 of the B string). When transcribing, remember the written guitar part will look an octave above what a tuner shows.',
    ],
    keyPoints: ['Written an octave higher than it sounds.', 'A clef with a small 8 underneath marks this.', 'Same idea for tenor voice, bass guitar and double bass.'],
    diagrams: [
      { type: 'table', head: ['String', 'Written', 'Sounds'], rows: [['6 (low E)', 'E3', 'E2'], ['5 (A)', 'A3', 'A2'], ['4 (D)', 'D4', 'D3'], ['3 (G)', 'G4', 'G3'], ['2 (B)', 'B4', 'B3'], ['1 (high e)', 'E5', 'E4']], caption: 'Open strings: written pitch vs sounding pitch.' },
    ],
    mistakes: [{ mistake: 'Playing a piano part note-for-note on guitar and finding everything an octave too low.', fix: 'Piano is written at concert pitch. Read it an octave higher than you would a guitar part, or accept the octave difference.' }],
    related: ['B.2.2', 'B.1.7', 'B.3.7'],
  },
  'B.2.6': {
    summary: 'The grand staff joins a treble and a bass staff with a brace, so one player can read a wide range. Middle C sits between them, on a ledger line belonging to either staff.',
    more: [
      'Piano, harp, organ and marimba music use the grand staff: normally the right hand reads the treble staff and the left hand the bass staff, though notes can cross over. Middle C is drawn on a ledger line below the treble staff or above the bass staff, depending on which hand plays it.',
      'Guitarists meet the grand staff when reading piano arrangements. To turn one into a guitar part, take the melody from the treble staff and the bass line from the bass staff, then fill in chord tones that fit under your fingers.',
    ],
    keyPoints: ['Treble + bass staff joined by a brace.', 'Middle C between them.', 'Used for piano, harp, organ.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['C4', 'E4', 'G4', 'C5'], labels: ['C (middle)', 'E', 'G', 'C'], caption: 'Upper staff of a grand staff: middle C on the ledger line below.' },
      { type: 'staff', clef: 'bass', items: ['C3', 'G3', 'C4'], labels: ['C', 'G', 'C (middle)'], caption: 'Lower staff: the same middle C on the ledger line above.' },
    ],
    related: ['B.2.2', 'B.2.3', 'B.4.1'],
  },
  'B.2.7': {
    summary: 'Drum music uses a neutral (percussion) clef: each line or space stands for a drum or cymbal rather than a pitch. Cymbals usually get x noteheads; drums get normal ones.',
    more: [
      'A common drum-set key: kick drum in the bottom space, snare in the third space, hi-hat with an x above the staff, ride cymbal with an x on the top line, toms in between, crash with an x on a ledger line above. Hi-hat played with the foot is an x below the staff. Publishers vary, so drum charts usually include a key.',
      'Drum notation usually splits the hands (stems up) from the feet (stems down). Guitarists benefit from reading it because the kick and snare pattern shows where to lock in strumming or riff accents. This app’s rhythm grids (x and -) are a simplified version of the same idea.',
    ],
    keyPoints: ['Neutral clef: lines and spaces = instruments.', 'x noteheads for cymbals, normal heads for drums.', 'Hands stems up, feet stems down.'],
    diagrams: [
      { type: 'rhythm', grid: 'x-x-x-x-x-x-x-x-', caption: 'Hi-hat in 8th notes over one bar of 16 slots.' },
      { type: 'table', head: ['Instrument', 'Usual position', 'Notehead'], rows: [['Kick drum', 'Bottom space', 'Normal'], ['Snare', 'Third space', 'Normal'], ['Hi-hat (sticks)', 'Above the staff', 'x'], ['Ride cymbal', 'Top line', 'x'], ['High / mid tom', 'Top space / fourth line', 'Normal'], ['Floor tom', 'Second space', 'Normal'], ['Hi-hat (foot)', 'Below the staff', 'x']], caption: 'A typical drum-set key (positions vary by publisher).' },
    ],
    related: ['B.2.9', 'B.2.11'],
    links: [{ label: 'Hear drum grooves in the looper', to: '/looper' }],
  },
  'B.2.8': {
    summary: 'Ottava marks avoid long stacks of ledger lines: 8va means play an octave higher than written, 8vb an octave lower, and 15ma two octaves higher. A dashed line shows how long the mark lasts.',
    more: [
      '"8va" (all’ottava) above the notes = up an octave. "8vb" (ottava bassa) below the notes = down an octave. "15ma" (quindicesima) = two octaves up. The end of the dashed bracket, or the word "loco", means back to normal.',
      'In guitar music you see 8va over high solos, especially in rock transcriptions where a solo climbs above fret 15. Do not confuse it with the small 8 under the guitar clef (B.2.5), which applies to the whole part all the time.',
    ],
    keyPoints: ['8va = up an octave; 8vb = down an octave; 15ma = two up.', 'A dashed line shows the duration; "loco" ends it.', 'Different from the 8 under the guitar clef.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['C6', 'D6', 'E6', '|', 'C5', 'D5', 'E5'], labels: ['C', 'D', 'E', 'C (8va)', 'D (8va)', 'E (8va)'], caption: 'The same pitches written with ledger lines (left) or on the staff under an 8va mark (right).' },
    ],
    related: ['B.2.1', 'B.2.5'],
  },
  'B.2.9': {
    summary: 'A written note is a notehead (its pitch, filled or hollow), a stem, and for short notes flags or beams. Together they show the note’s length.',
    more: [
      'Whole notes are hollow with no stem; half notes are hollow with a stem; quarter notes are filled with a stem; eighth notes add one flag; sixteenth notes add two. When several flagged notes fall in the same beat they are joined by **beams** instead: one beam for 8ths, two for 16ths.',
      'Stem direction: notes below the middle line usually have stems **up** (on the right of the head); notes on or above it have stems **down** (on the left). In guitar parts with two voices, the melody may have stems up and the bass stems down, so one staff shows two lines of music at once (very common in classical guitar).',
    ],
    keyPoints: ['Hollow vs filled head + stem + flags = duration.', 'Beams replace flags within a beat.', 'Stems up below the middle line, down on or above it.'],
    diagrams: [
      { type: 'table', head: ['Note', 'Look', 'Beats in 4/4', 'Rest'], rows: [['Whole', 'Hollow, no stem', '4', 'Block hanging under line 4'], ['Half', 'Hollow + stem', '2', 'Block sitting on line 3'], ['Quarter', 'Filled + stem', '1', 'Squiggle'], ['Eighth', 'Filled + stem + 1 flag', '½', '7-shape with one hook'], ['Sixteenth', 'Filled + stem + 2 flags', '¼', 'Two hooks']], caption: 'Note values and their rests.' },
      { type: 'rhythm', grid: 'x-x-x-x-', caption: 'Four 8th notes: written beamed in pairs, one pair per beat.' },
    ],
    related: ['B.2.26', 'B.3.4', 'B.2.25'],
  },
  'B.2.10': {
    summary: 'The key signature, right after the clef on every line, lists the sharps or flats that apply all through the music. Sharps and flats always appear in a fixed order.',
    more: [
      'Sharps always go F♯ C♯ G♯ D♯ A♯ E♯ B♯ ("Father Charles Goes Down And Ends Battle"); flats go B♭ E♭ A♭ D♭ G♭ C♭ F♭ (the same backwards). A signature never mixes sharps and flats. To name a sharp key, go a half step above the last sharp (last sharp C♯ → D major). For flat keys, the second-to-last flat names the key (B♭ E♭ A♭ → E♭ major); one flat is F major.',
      'Each key signature belongs to a major key and its **relative minor** (a minor third lower): one sharp = G major or E minor. To tell which, look at the first and last chords and for a raised leading note (D♯ appearing in one-sharp music suggests E minor).',
    ],
    keyPoints: ['Order of sharps: F C G D A E B. Flats: B E A D G C F.', 'Sharp keys: a half step above the last sharp.', 'Flat keys: the next-to-last flat.', 'Each signature = one major + its relative minor.'],
    diagrams: [
      { type: 'staff', clef: 'treble', key: 1, items: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'], labels: ['G', 'A', 'B', 'C', 'D', 'E', 'F♯', 'G'], caption: 'G major with a one-sharp key signature: every F is F♯ without writing it each time.' },
      { type: 'circle', highlight: ['G', 'D', 'A', 'E', 'F', 'Bb', 'Eb'], caption: 'Each step clockwise adds a sharp; each step counter-clockwise adds a flat.' },
    ],
    morePractice: ['Name the major and minor key for each signature from 0 to 4 sharps and 0 to 4 flats.'],
    related: ['B.2.11', 'B.1.2', 'B.1.14'],
    links: [{ label: 'Explore key signatures on the circle of fifths', to: '/circle' }],
  },
  'B.2.11': {
    summary: 'The time signature appears once at the start (after the key signature) and wherever the meter changes. The top number counts beats per bar; the bottom says which note gets one beat.',
    more: [
      '4/4 = four quarter-note beats per bar (also written C, "common time"). 3/4 = three quarter beats (waltz). 6/8 = six eighth notes, felt as two dotted-quarter beats. 2/2 or ¢ ("cut time") = two half-note beats. Unlike the key signature, the time signature is not repeated on every line.',
      'Changing meters (5/4 to 7/8, for example) are common in progressive rock and metal; each change is marked where it happens. A bar whose total does not match the time signature is a notation error, the same check this app runs on every tab in its lessons.',
    ],
    keyPoints: ['Top = beats per bar; bottom = beat unit.', 'C = 4/4; ¢ = 2/2.', 'Written once, and again only when it changes.'],
    diagrams: [
      { type: 'strum', pattern: '3/4 D - D U D U', caption: 'A 3/4 strumming pattern: three beats in each bar.' },
      { type: 'strum', pattern: '6/8 D - U D - U', caption: 'A 6/8 pattern: two big beats, each split into three.' },
    ],
    related: ['B.2.10', 'B.2.26', 'B.2.12'],
    links: [{ label: 'Practise meters with the metronome', to: '/metronome' }],
  },
  'B.2.12': {
    summary: 'Bar lines divide music into bars (measures). A double bar marks the end of a section; a thin-and-thick final bar line ends the piece.',
    more: [
      'A single bar line closes each bar. A thin double bar line marks a new section, a key change or a time-signature change. A **final bar line** (thin then thick) ends the music. A dashed bar line sometimes subdivides long bars (in 7/8 or 12/8) to show the grouping. Bars are numbered so musicians can say "from bar 17" in rehearsal.',
      'Counting bars is a core band skill: knowing that a verse is 8 bars and a chorus 16 lets you hit changes without looking at anyone. Song forms such as the 12-bar blues are named after their bar count.',
    ],
    keyPoints: ['Single bar line: between bars.', 'Double bar: new section.', 'Thin–thick: end of the piece.'],
    diagrams: [
      { type: 'tab', tab: 'e|--------|--------|\nB|--------|--------|\nG|--------|--------|\nD|--2---2-|--------|\nA|3---3---|2-2-0-0-|\nE|--------|--------|', caption: 'Two bars of four beats each, separated by bar lines (original example).', perBeat: 1, beatsPerBar: 4 },
    ],
    related: ['B.2.13', 'B.2.11', 'B.2.14'],
  },
  'B.2.13': {
    summary: 'Repeat signs (a thick and thin bar line with two dots) mean play the passage again. First and second endings (volta brackets) let the repeat finish differently.',
    more: [
      'A start-repeat sign (dots facing right) and an end-repeat sign (dots facing left) enclose the section to repeat. If there is no start sign, go back to the beginning. With **1st and 2nd endings**, play the bar under the "1." bracket the first time, then repeat; the second time through, skip the first ending and play the "2." ending instead. Sometimes there are more, such as "1.–3." and "4.".',
      'Repeats save a lot of paper in songs, which repeat sections constantly. A verse played twice with a different last bar leading into the chorus is a classic first/second-ending situation.',
    ],
    keyPoints: ['The dots face the music to be repeated.', 'No start sign = repeat from the top.', '1st ending the first time, 2nd ending on the repeat.'],
    diagrams: [
      { type: 'table', head: ['Pass', 'Bars played'], rows: [['First time', '1 → 2 → 3 → 4 (1st ending) → repeat'], ['Second time', '1 → 2 → 3 → 5 (2nd ending) → 6 …']], caption: 'Bars 1–3 with a repeat, bar 4 as the 1st ending and bar 5 as the 2nd.' },
    ],
    related: ['B.2.14', 'B.2.12', 'B.2.27'],
  },
  'B.2.14': {
    summary: 'Navigation marks send the player elsewhere: D.C. (da capo) = from the beginning, D.S. (dal segno) = from the sign 𝄋, al Coda = jump to the coda 𝄌, Fine = the end.',
    more: [
      'Common combinations: **D.C. al Fine** (back to the start, stop at Fine), **D.S. al Coda** (back to the segno sign, play until "To Coda", then jump to the coda), **D.C. al Coda** (from the beginning, then to the coda). Repeats are usually not taken again after a D.C. or D.S. unless marked.',
      'These marks map naturally to song forms: verse–chorus–verse–chorus with an outro can be written as one verse and one chorus, a D.S. and a coda. Before playing any chart, trace the road map with your finger so you know where you are going.',
    ],
    keyPoints: ['D.C. = from the top; D.S. = from 𝄋.', 'Fine = end; al Coda = jump to 𝄌.', 'Trace the road map before you play.'],
    diagrams: [
      { type: 'table', head: ['Sign', 'Meaning', 'Example route'], rows: [['D.C. al Fine', 'Back to the start, end at Fine', 'A B → A (Fine)'], ['D.S. al Fine', 'Back to 𝄋, end at Fine', 'Intro A B → A (Fine)'], ['D.S. al Coda', 'Back to 𝄋; at "To Coda" jump to 𝄌', 'Intro Verse Chorus → Verse → Coda'], ['D.C. al Coda', 'Back to the start, then to 𝄌', 'A B → A → Coda']], caption: 'Navigation marks at a glance.' },
    ],
    related: ['B.2.13', 'B.2.16', 'B.2.28'],
  },
  'B.2.15': {
    summary: 'A full score shows every instrument on its own staff; a short (condensed) score squeezes the parts onto a few staves; a piano-vocal score gives the vocal line with a piano reduction.',
    more: [
      'Conductors and arrangers use **full scores**; each player reads a **part** containing only their own line. **Short scores** are sketches or conductor scores for bands. **Piano-vocal** (vocal score) editions are used in opera and musical theatre rehearsals and in pop songbooks, where the piano part is often topped with **chord symbols and guitar boxes** (piano/vocal/guitar, "PVG").',
      'For guitarists, PVG songbooks are a source of chord changes but rarely of the actual guitar part; tab books and transcriptions show what the guitarist really played.',
    ],
    keyPoints: ['Full score = every part.', 'Parts = one player’s line.', 'PVG = vocal + piano + chord boxes.'],
    related: ['B.5.1', 'B.2.16', 'B.2.6'],
  },
  'B.2.16': {
    summary: 'A lead sheet gives the melody on one staff with chord symbols above it (and sometimes lyrics). It is the standard way to write songs and jazz tunes.',
    more: [
      'Lead sheets show the essentials and leave the arrangement to the players: the melody tells the singer or soloist what to play, the chord symbols tell the rhythm section what harmony to use. Jazz musicians learn tunes from "fake books" full of lead sheets. Guitarists read the chord symbols and choose voicings, rhythm and feel themselves.',
      'To read a lead sheet as a guitarist: first trace the form (repeats, codas), then play the chords in time with simple voicings, then add rhythm and better voicings. Reading the melody as well lets you play chord-melody arrangements (melody on top, chords underneath).',
    ],
    keyPoints: ['Melody + chord symbols (+ lyrics).', 'The players create the arrangement.', 'Standard in jazz (fake books) and songwriting.'],
    diagrams: [
      { type: 'table', head: ['Bar', '1', '2', '3', '4'], rows: [['Chords', 'Cmaj7', 'Am7', 'Dm7', 'G7'], ['Melody', 'E – G', 'C – A', 'F – A', 'B – D']], caption: 'A lead sheet in table form: one chord per bar above a simple melody (original example).' },
    ],
    related: ['B.2.17', 'B.2.15', 'B.2.14'],
    links: [{ label: 'Build a chord progression', to: '/progressions' }],
  },
  'B.2.17': {
    summary: 'A chord chart lists only the chords, bar by bar. The Nashville Number System writes them as numbers (1 = the key’s tonic chord), so the same chart works in any key.',
    more: [
      'In Nashville numbers, the key of G gives 1 = G, 4 = C, 5 = D, 6m (or 6-) = Em. A chart reading "1 1 4 5 | 6- 4 1 5" can be played straight away in G, A or E. A diamond marks a chord to let ring, and slash numbers (1/3) show bass notes. Studio musicians in Nashville developed the system in the late 1950s (Neal Matthews Jr. of the Jordanaires is usually credited) so sessions could change key for a singer without rewriting charts.',
      'Thinking in numbers is the same as thinking in **Roman numerals** (I IV V vi), the theory version. It trains you to hear chord function: a 4 chord feels like moving away, a 5 like wanting to come home.',
    ],
    keyPoints: ['Chord charts = chords per bar.', 'Nashville: numbers relative to the key; minor = "m" or "-".', 'The same chart works in any key.'],
    diagrams: [
      { type: 'table', head: ['Number', '1', '2m', '3m', '4', '5', '6m'], rows: [['Key of C', 'C', 'Dm', 'Em', 'F', 'G', 'Am'], ['Key of G', 'G', 'Am', 'Bm', 'C', 'D', 'Em'], ['Key of D', 'D', 'Em', 'F♯m', 'G', 'A', 'Bm'], ['Key of E', 'E', 'F♯m', 'G♯m', 'A', 'B', 'C♯m']], caption: 'Nashville numbers in four guitar-friendly keys.' },
    ],
    morePractice: ['Write any song you know as Nashville numbers, then play it in two other keys.'],
    related: ['B.2.16', 'B.3.6'],
    links: [{ label: 'Progression builder with numerals', to: '/progressions' }],
  },
  'B.2.18': {
    summary: 'Tablature (tab) shows guitar music as six lines, one per string, with fret numbers on them. It tells you exactly where to play, but plain tab does not show rhythm.',
    more: [
      'The top line is the high e string and the bottom line the low E. A 0 is an open string, 3 means fret 3. Numbers stacked vertically are played together (a chord). Symbols add technique: h hammer-on, p pull-off, / slide up, \\ slide down, b bend, r release, ~ vibrato, x muted note, PM palm mute.',
      'Tab’s weakness is rhythm: plain ASCII tab gives the order of notes, not their timing. Good transcriptions combine tab with standard notation, or add rhythm stems above the tab. In this app’s tabs the spacing is proportional (each note has a fixed share of a beat), so the layout shows the rhythm too.',
    ],
    keyPoints: ['Six lines: top = high e, bottom = low E.', 'Numbers = frets; vertical stacks = chords.', 'h p / \\ b ~ x PM mark techniques.', 'Classic tab omits rhythm: listen, or check the notation.'],
    diagrams: [
      { type: 'tab', tab: 'e|-----------0----|\nB|---------1------|\nG|-------0--------|\nD|-----2----------|\nA|0h3-------------|\nE|----------------|', caption: 'Reading tab: a hammer-on from the open A to fret 3, then a C major chord played one string at a time (original example).', perBeat: 4, beatsPerBar: 4 },
    ],
    history: ['Tablature is far older than rock: lute and vihuela music of the 15th–17th centuries was written in tablature (Italian, French and German systems used numbers or letters for frets). Modern guitar tab spread through guitar magazines and, from the 1990s, internet tab sites.'],
    mistakes: [{ mistake: 'Reading the top line as the low E string.', fix: 'The top line is the high e (the thinnest string).' }],
    related: ['B.3.5', 'B.2.9', 'B.2.25'],
    links: [{ label: 'Read and play tab in Riffs & Solos', to: '/solos?tab=library' }],
  },
  'B.2.19': {
    summary: 'Figured bass is a Baroque shorthand: a bass line with small numbers under it that say which intervals above the bass to play. Keyboard and lute players improvised the chords from it.',
    more: [
      'No number means a root-position triad (implied 5/3). **6** = first inversion (a 6th and 3rd above the bass). **6/4** = second inversion. **7** = seventh chord; **6/5**, **4/3**, **4/2** = its inversions. An accidental alone alters the third above the bass; an accidental beside a number alters that interval. The "continuo" players filled in the harmony in style.',
      'Figured bass survives in **harmony exercises** and in the names of inversions: V6/5 means a dominant seventh in first inversion. Guitarists play the same thing as **slash chords** (C/E = C with E in the bass = C6 in figures).',
    ],
    keyPoints: ['Numbers = intervals above the bass.', '(none) root position; 6 first inversion; 6/4 second inversion.', '7, 6/5, 4/3, 4/2 = seventh chords and their inversions.'],
    diagrams: [
      { type: 'table', head: ['Figure', 'Meaning', 'Notes from the bass', 'Chord symbol'], rows: [['(5/3)', 'Root position', 'C–E–G', 'C'], ['6', 'First inversion', 'E–G–C', 'C/E'], ['6/4', 'Second inversion', 'G–C–E', 'C/G'], ['7', 'Seventh chord', 'G–B–D–F', 'G7'], ['6/5', 'Seventh, first inversion', 'B–D–F–G', 'G7/B'], ['4/3', 'Seventh, second inversion', 'D–F–G–B', 'G7/D'], ['4/2', 'Seventh, third inversion', 'F–G–B–D', 'G7/F']], caption: 'Common figures.' },
    ],
    history: ['Figured bass (basso continuo) appeared around 1600, with the birth of opera, and was the backbone of Baroque music until about 1750. Bach taught harmony through it.'],
    related: ['B.4.3', 'B.2.15'],
  },
  'B.2.20': {
    summary: 'Graphic notation uses drawings, shapes and colours instead of (or as well as) standard symbols, to show sounds that ordinary notation cannot capture, or to invite improvisation.',
    more: [
      'Composers from the 1950s on used graphics to describe textures, clusters, glissandi and free timing. Earle Brown’s "December 1952" is a page of horizontal and vertical lines for any instruments to interpret; Cornelius Cardew’s "Treatise" (1963–67) is 193 pages of graphics; Krzysztof Penderecki used black bands for string clusters. Each score usually comes with instructions about how to read it.',
      'Graphic notation is a good creative exercise: draw a shape, then play it on guitar (high on the page = high notes, dense = many notes, thick = loud). It is also how a DAW shows music: the piano roll and audio waveforms are graphic notation.',
    ],
    keyPoints: ['Shapes and graphics represent sound.', 'Common in 20th-century experimental music.', 'Players interpret it, usually with instructions.'],
    history: ['Key names: John Cage, Earle Brown, Morton Feldman (grid scores), Cornelius Cardew and Krzysztof Penderecki.'],
    morePractice: ['Draw a 10-second "score" of lines and dots, then improvise it on guitar three different ways.'],
    related: ['B.2.24', 'B.2.22'],
  },
  'B.2.21': {
    summary: 'Shape-note notation gives each scale degree a differently shaped notehead (triangle, oval, square, diamond) so singers can read relative pitch easily. It is still used in Sacred Harp singing.',
    more: [
      'The **four-shape** system (fa sol la fa sol la mi) used a triangle for fa, an oval for sol, a rectangle for la and a diamond for mi. A **seven-shape** system later gave every degree of do re mi its own shape. The shape tells you the degree in the key, so singers who cannot read the staff fluently can still sing in tune.',
      'It is a visual form of movable do (B.1.10), with the same goal: reading scale degrees rather than absolute pitches.',
    ],
    keyPoints: ['Notehead shape = scale degree.', 'Four-shape (fa sol la mi) and seven-shape systems.', 'Sacred Harp and gospel singing traditions.'],
    history: ['William Little and William Smith introduced four-shape notes in "The Easy Instructor" (1801) in the United States. "The Sacred Harp" (1844) collection keeps the tradition alive today.'],
    related: ['B.1.10', 'B.2.22'],
  },
  'B.2.22': {
    summary: 'Neumes are the signs of early chant notation: marks above the words that show the shape of the melody. Over centuries they moved onto lines and became the ancestors of our notes.',
    more: [
      'The earliest neumes (9th century) were written above the text with no staff, reminding singers of a melody they already knew by ear: a rising stroke, a falling one, a group of notes. Heighted neumes then placed marks at different heights, and staff lines (B.2.1) fixed exact pitches. **Square notation**, still used in Gregorian chant books, writes neumes as square heads on a four-line staff.',
      'Neumes show pitch but little rhythm, because chant follows the rhythm of the words. That gap led to mensural notation (B.2.23).',
    ],
    keyPoints: ['The earliest Western notation, for chant.', 'Showed melodic shape; staff lines added exact pitch.', 'Square notation on four lines survives in chant books.'],
    diagrams: [
      { type: 'timeline', events: [{ when: 'c. 850', what: 'Staffless neumes above chant texts.' }, { when: 'c. 1000', what: 'Heighted neumes and the first staff lines (Guido of Arezzo).' }, { when: 'c. 1200', what: 'Square notation on four lines.' }, { when: 'c. 1250–1600', what: 'Mensural notation adds precise rhythm.' }, { when: 'c. 1600 on', what: 'Modern notation: bar lines, time signatures, five lines.' }], caption: 'From neumes to modern notation.' },
    ],
    related: ['B.2.23', 'B.2.1', 'B.2.21'],
  },
  'B.2.23': {
    summary: 'Mensural notation (about 1250–1600) was the first system to show exact rhythm, using note shapes such as the longa, breve, semibreve and minim. Our whole note comes from the semibreve.',
    more: [
      'Each note value could divide into three ("perfect") or two ("imperfect") smaller values, and signs at the start (a full circle for perfect time, a half circle for imperfect) told the singer which. The half circle survives as our **C** for 4/4, and the slashed half circle as **¢** for cut time.',
      'Mensural notation was used for polyphony, where several voices had to stay together. Parts were written separately in choirbooks, with no bar lines and no score; singers counted carefully. Modern editions transcribe it into regular notation.',
    ],
    keyPoints: ['The first precise rhythmic notation.', 'Values: maxima, longa, breve, semibreve, minim…', 'Origin of the C and ¢ time signatures.'],
    related: ['B.2.22', 'B.2.11', 'B.2.9'],
  },
  'B.2.24': {
    summary: 'Notation software lets you write, play back and print scores. MuseScore is free and open source; Sibelius and Dorico are professional paid programs; Guitar Pro and TuxGuitar specialise in tab.',
    more: [
      '**MuseScore** handles standard notation and tab, guitar-specific symbols and playback. **Sibelius** (Avid) is a long-standing industry standard; **Dorico** (Steinberg) is a newer professional program with excellent engraving. **Guitar Pro** and the free **TuxGuitar** focus on tab with notation and are widely used for lessons and transcriptions. Most can import and export **MusicXML**, so files move between programs.',
      'Writing your own exercises and riffs in notation software is a fast way to learn notation: you see rhythm and pitch side by side and hear the result. Start with a simple 4-bar riff and add notation and tab staves together.',
    ],
    keyPoints: ['MuseScore (free), Sibelius, Dorico.', 'Guitar Pro / TuxGuitar for tab.', 'MusicXML moves files between programs.'],
    morePractice: ['Enter a 4-bar riff of your own in notation software with both notation and tab, and check the playback against your guitar.'],
    related: ['B.2.18', 'B.2.20'],
  },
  'B.2.25': {
    summary: 'A tie joins two notes of the same pitch into one longer note. A slur joins different pitches to show they are played smoothly (legato); on guitar that usually means hammer-ons and pull-offs.',
    more: [
      'A **tie** connects identical pitches, usually across a bar line or to make a length that no single note can show (a quarter tied to an eighth). Play the first note and hold it for both values. A **slur** curves over different pitches: for wind players one breath, for bowed strings one bow, for guitarists **pick only the first note** and sound the rest with hammer-ons, pull-offs or slides.',
      'They look alike (curved lines), so check the notes: same pitch = tie, different pitches = slur. In tab, slurred notes are marked h, p or /.',
    ],
    keyPoints: ['Tie = same pitch, lengths added.', 'Slur = different pitches, played legato.', 'On guitar a slur usually means hammer-on / pull-off.'],
    diagrams: [
      { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|5h7p5---5h7-----|\nD|------7-----7---|\nA|----------------|\nE|----------------|', caption: 'A slurred phrase on guitar: pick the first note of each group, then hammer and pull (original example).', perBeat: 4, beatsPerBar: 4 },
    ],
    related: ['B.2.9', 'B.2.18', 'B.2.26'],
  },
  'B.2.26': {
    summary: 'Beaming groups short notes so the beats are visible: in 4/4, eighth notes are beamed in twos or fours (not across the middle of the bar); in 6/8, in groups of three.',
    more: [
      'The rule of thumb: **beam within the beat**, and in 4/4 keep the middle of the bar visible. In 6/8 the beat is a dotted quarter, so eighths go in threes; beaming them in pairs would make the music look like 3/4. Sixteenths are beamed in fours in simple time. Rests inside a beamed group are fine if the beat stays clear.',
      'Good beaming makes reading faster because your eye sees beats, not single notes. When writing your own riffs, beam them to the meter and rhythmic errors become obvious.',
    ],
    keyPoints: ['Beam within the beat.', '4/4: show the middle of the bar.', '6/8: groups of three eighths.'],
    diagrams: [
      { type: 'rhythm', grid: 'x-x-x-x-x-x-x-x-', caption: '4/4 in eighths: beamed 2+2 | 2+2 (or 4 | 4), never across beat 3.' },
      { type: 'strum', pattern: '6/8 D U D D U D', caption: '6/8: two groups of three eighths.' },
    ],
    related: ['B.2.9', 'B.2.11', 'B.3.4'],
  },
  'B.2.27': {
    summary: 'A multi-measure rest is one bar with a number above it showing how many bars to rest. Simile or repeat-bar marks (a slash between dots) mean "play the previous bar again".',
    more: [
      'In band parts you often see a thick bar with "16" above it: count 16 bars of rest. Counting the bar numbers helps ("1-2-3-4, 2-2-3-4, 3-2-3-4…"). A **one-bar repeat** sign (a slash with two dots) repeats the last bar; a **two-bar repeat** repeats the last two. "Simile" (sim.) means continue in the same way, for strumming patterns or articulation.',
      'Rhythm guitar charts use these all the time: the strumming pattern is written once, then repeat signs follow, with chord symbols above showing the changes.',
    ],
    keyPoints: ['Multi-measure rest: the number = bars to wait.', 'Repeat-bar sign: repeat the previous bar(s).', 'Sim.: continue the same way.'],
    related: ['B.2.13', 'B.2.28'],
  },
  'B.2.28': {
    summary: 'Rehearsal marks (boxed letters or bar numbers) label points in the music for quick reference. Cue notes are small notes from another part, printed so you know where you are after a long rest.',
    more: [
      '"From letter C" saves counting bars. Pop charts often label sections Intro, Verse, Chorus, Bridge instead of letters. **Cue notes** in a guitar part might show the vocal melody just before your entry, printed small so you do not play them.',
      'When you write charts for a band, add rehearsal marks at every section and bar numbers at the start of each line: rehearsals get much faster.',
    ],
    keyPoints: ['Boxed letters, numbers or section names mark places.', 'Cue notes are small, not played, and help you come in.'],
    related: ['B.2.27', 'B.2.15', 'B.2.14'],
  },

  // ── B.3 Reading ─────────────────────────────────────────────
  'B.3.1': {
    summary: 'Reading the treble staff means turning each line or space into a letter quickly. Learn a few landmark notes by heart and read the rest as steps and skips from them.',
    more: [
      'Good landmarks: **middle C** (one ledger line below), **G** (line 2, where the clef curls), **B** (middle line), **top F** (line 5) and **high C** (two ledger lines above, or the C in the third space). From any landmark, a step goes to the next line or space, a skip jumps from line to line or space to space.',
      'For guitar, link each landmark to a fret: written G on line 2 = open G string; written B on the middle line = open B string; written E in the top space = open high e; written C in the third space = fret 1 on the B string. Reading becomes a matter of "landmark → string → count frets".',
    ],
    keyPoints: ['Learn landmarks: middle C, G, B, top F, high C.', 'Read steps and skips from the landmarks.', 'Tie landmarks to open strings on the guitar.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['C4', 'G4', 'B4', 'F5', 'C6'], labels: ['C (middle)', 'G', 'B', 'F', 'C (high)'], caption: 'Landmark notes on the treble staff.' },
      { type: 'fretboard', notes: ['5:3:C', '3:0:G', '2:0:B', '1:1:F', '1:8:C'], frets: [0, 9], caption: 'The same landmarks where a guitarist reads them (one octave lower in sound): C on the A string, open G and B, F and C on the high e.' },
    ],
    morePractice: ['Five minutes a day: name 20 random notes on the treble staff, then find each on the guitar.'],
    related: ['B.3.2', 'B.3.3', 'B.3.5', 'B.2.2'],
    links: [{ label: 'Fretboard note-finding game', to: '/ear?mode=fretboard' }],
  },
  'B.3.2': {
    summary: 'Mnemonics help you learn the staff: treble lines E G B D F ("Every Good Boy Deserves Fruit"), spaces F A C E; bass lines G B D F A ("Good Boys Do Fine Always"), spaces A C E G ("All Cows Eat Grass").',
    more: [
      'Mnemonics get you started, but reciting a sentence for every note is slow. Use them to learn the positions, then switch to landmarks (B.3.1) and interval reading (B.3.3) so you recognise notes at sight. A good test: if you still need the sentence after a month, practise with flashcards or a note-reading app daily.',
      'Make up your own sentences if they stick better. Many teachers prefer phrases like "Elephants Got Big Dirty Feet" for treble lines, or skip sentences entirely and teach the spaces as the word FACE.',
    ],
    keyPoints: ['Treble lines EGBDF, spaces FACE.', 'Bass lines GBDFA, spaces ACEG.', 'Mnemonics are a start; landmarks and intervals are faster.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['E4', 'G4', 'B4', 'D5', 'F5'], labels: ['Every', 'Good', 'Boy', 'Deserves', 'Fruit'], caption: 'Treble clef lines.' },
      { type: 'staff', clef: 'bass', items: ['A2', 'C3', 'E3', 'G3'], labels: ['All', 'Cows', 'Eat', 'Grass'], caption: 'Bass clef spaces.' },
    ],
    related: ['B.3.1', 'B.2.2', 'B.2.3'],
  },
  'B.3.3': {
    summary: 'Reading by interval shape means seeing the distance between notes (step, skip, leap) rather than naming every note. Fluent readers read the shape of a melody, like reading words instead of letters.',
    more: [
      'A **step** (2nd) moves line to space or space to line. A **3rd** moves line to line or space to space. A **5th** jumps line to line with one line between them (or space to space with one space between). Once you see that a melody goes "up a step, up a step, down a third", you can play it without naming the notes, as long as you know the first note and the key.',
      'On the guitar, every interval has a fixed shape on the fretboard (two frets = a 2nd, a 4th = same fret on the next string except G→B, a 5th = two frets up on the next string). Connecting staff shapes to fretboard shapes is how good sight-readers play quickly.',
    ],
    keyPoints: ['2nd: line ↔ space. 3rd: line → line or space → space.', 'Read the contour, not every letter.', 'Link staff intervals to fretboard shapes.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['E4', 'F4', '|', 'E4', 'G4', '|', 'E4', 'B4', '|', 'E4', 'E5'], labels: ['', '2nd', '', '3rd', '', '5th', '', 'octave'], caption: 'Intervals as shapes on the staff: step, skip, bigger leaps.' },
      { type: 'table', head: ['Interval', 'On the staff', 'On the guitar (same string / next string)'], rows: [['2nd', 'Line → next space', '1–2 frets up'], ['3rd', 'Line → next line', '3–4 frets up, or back 1–2 frets on the next string'], ['4th', 'Line → space beyond the next line', 'Same fret on the next string (not G→B)'], ['5th', 'Line → line two lines up', '2 frets up on the next string (not G→B)'], ['Octave', 'Line → space 3½ lines up', '2 strings up, 2 frets higher (3 if crossing B)']], caption: 'Interval shapes on the staff and the fretboard.' },
    ],
    related: ['B.3.1', 'B.3.5', 'B.1.5'],
    links: [{ label: 'Interval ear training', to: '/ear?mode=intervals' }],
  },
  'B.3.4': {
    summary: 'Sight-reading rhythm means counting steadily and seeing beats in groups. Count out loud ("1 and 2 and"), keep going after mistakes, and practise rhythm on its own before adding pitches.',
    more: [
      'Use a counting system: "1 e & a" for sixteenths, "1 & 2 &" for eighths, "1 trip let" for triplets. Find the beats first (beaming helps, B.2.26), then fit the notes into them. Tap or clap the rhythm while counting before you play it.',
      'The rule of real sight-reading is **never stop**: a wrong note on time is better than the right note late. Set a slow metronome, look one beat ahead of what you are playing, and keep the pulse. Rhythm reading on one muted string is a great guitar exercise.',
    ],
    keyPoints: ['Count out loud with a system (1 e & a).', 'Find the beats first, then the notes.', 'Keep going; time comes first.'],
    diagrams: [
      { type: 'rhythm', grid: 'x-x-xxx-x---x-xx', caption: 'A mixed 16th-note rhythm: count "1 e & a 2 e & a…" and clap the x slots.' },
      { type: 'rhythm', grid: 'x--x--x-', caption: 'The 3+3+2 pattern: count 1 e & a 2 e & a and clap on 1, a, and the & of 2.' },
    ],
    morePractice: ['Clap each rhythm grid in this lesson with the metronome at 60, counting out loud, then play it on one muted string.'],
    related: ['B.2.9', 'B.2.26', 'B.3.5'],
    links: [{ label: 'Metronome', to: '/metronome' }],
  },
  'B.3.5': {
    summary: 'Sight-reading on guitar works best in positions: stay in one four- or five-fret area (one finger per fret), so each written note has a fixed place. Start in open position, then move to 2nd, 5th and 7th position.',
    more: [
      'Because the same note exists in several places on the guitar, reading is harder than on piano. Positions solve it: in **5th position** your first finger covers fret 5 and your fourth finger fret 8, and every note from A on the low E string up to C on the high e (fret 8) has one obvious place. Learn one position thoroughly, then the next.',
      'Classic method: open position first (C major, notes on frets 0–3), then 2nd position (D and A major), then 5th and 7th positions. Read simple melodies, duets and etudes slightly below your level every day; regular short sessions work better than occasional long ones.',
    ],
    keyPoints: ['One finger per fret in a fixed position.', 'Order: open → 2nd → 5th → 7th position.', 'Read easy material daily.'],
    diagrams: [
      { type: 'fretboard', notes: ['6:5:A', '6:7:B', '6:8:C', '5:5:D', '5:7:E', '5:8:F', '4:5:G', '4:7:A', '3:5:C', '3:7:D', '2:5:E', '2:6:F', '2:8:G', '1:5:A', '1:7:B', '1:8:C', '4:6:G#', '3:4:B'], frets: [3, 9], caption: '5th position: natural notes (plus G♯ and B for A minor reading) within frets 4–8.' },
      { type: 'scale', scale: 'ionian', root: 'C', box: 0, caption: 'C major in one position: learn the notes, not only the shape.' },
    ],
    morePractice: ['Choose a position and read a short melody slowly, naming each note before you play it.'],
    related: ['B.3.1', 'B.3.3', 'B.3.4', 'B.2.18'],
    links: [{ label: 'Scale positions', to: '/scales' }],
  },
  'B.3.6': {
    summary: 'Transposing means moving music to a different key while keeping all the intervals the same. Every note moves by the same interval; the key signature changes; chord qualities stay the same.',
    more: [
      'Method 1, **interval**: decide the distance (C to D = up a whole step) and move every note and chord by it. C–Am–F–G becomes D–Bm–G–A. Method 2, **numbers**: write the song in degrees or Nashville numbers (1–6m–4–5) and read them in the new key. Method 3 on guitar, **capo**: keep the shapes and move the capo; a capo at fret 2 turns C shapes into D sound.',
      'Singers often need a song a few semitones up or down. Guitarists can also transpose to make chords easier: a song in B♭ is awkward in open chords, but the same song with a capo on fret 1 can be played with A shapes, or with a capo on fret 3 using G shapes.',
    ],
    keyPoints: ['Move every note by the same interval.', 'Chord qualities (major/minor) stay the same.', 'Use numbers or a capo to transpose quickly.'],
    diagrams: [
      { type: 'table', head: ['Key', 'I', 'vi', 'IV', 'V'], rows: [['C', 'C', 'Am', 'F', 'G'], ['D (up a whole step)', 'D', 'Bm', 'G', 'A'], ['G (up a 5th)', 'G', 'Em', 'C', 'D'], ['A', 'A', 'F♯m', 'D', 'E']], caption: 'One progression in four keys.' },
      { type: 'circle', highlight: ['C', 'G', 'D', 'A'], caption: 'Keys next to each other on the circle share most notes, so transposing a fifth changes only one note in the scale.' },
    ],
    morePractice: ['Take a 4-chord song and play it in C, G, D and A without a capo, then with a capo using only G shapes.'],
    related: ['B.2.17', 'B.3.7', 'B.1.13'],
    links: [{ label: 'Transpose a progression', to: '/progressions' }, { label: 'Circle of fifths', to: '/circle' }],
  },
  'B.3.7': {
    summary: 'A transposing instrument reads written notes that sound at a different pitch. A B♭ clarinet or trumpet sounds a whole step below written; an alto sax in E♭ sounds a major sixth below; a horn in F sounds a fifth below.',
    more: [
      'The instrument’s name tells you the sounding pitch of its written C: a **B♭ trumpet** playing written C sounds B♭. To write for it, transpose **up** by the same distance (concert C → written D). Common transposing instruments: B♭ clarinet, trumpet, tenor sax (B♭ an octave and a whole step down); E♭ alto sax (a major 6th down); F horn and English horn (a perfect 5th down). **Octave transposers** sound an octave away: guitar, bass, double bass and piccolo (an octave up).',
      'The reason is historical and practical: players can switch between sizes of the same instrument (soprano, alto, tenor sax) using the same fingerings for the same written notes. When you jam with horn players, they think in their written key: if the band plays in concert E♭, a B♭ trumpeter reads in F and an alto sax in C.',
    ],
    keyPoints: ['Written C sounds as the instrument’s name.', 'B♭ instruments: sound a whole step lower. E♭ alto: a major 6th lower. F horn: a 5th lower.', 'Guitar and bass: an octave lower.'],
    diagrams: [
      { type: 'table', head: ['Instrument', 'Written C sounds', 'Concert E♭ is written in'], rows: [['Guitar / bass', 'C an octave lower', 'E♭'], ['B♭ trumpet / clarinet', 'B♭ (a whole step lower)', 'F'], ['B♭ tenor sax', 'B♭ an octave + whole step lower', 'F'], ['E♭ alto sax', 'E♭ (a major 6th lower)', 'C'], ['F horn', 'F (a perfect 5th lower)', 'B♭'], ['Piccolo', 'C an octave higher', 'E♭']], caption: 'Common transposing instruments.' },
    ],
    mistakes: [{ mistake: 'Telling a trumpet player "it’s in C" when the band is in concert C.', fix: 'Say "concert C", or give them their key: D for B♭ instruments, A for E♭ alto.' }],
    related: ['B.3.6', 'B.1.9', 'B.5.2', 'B.2.5'],
  },

  // ── B.4 The keyboard ───────────────────────────────────────
  'B.4.1': {
    summary: 'The piano keyboard repeats a pattern of 7 white and 5 black keys every octave. The black keys come in groups of two and three; C is just left of the group of two.',
    more: [
      'Find any C by locating a group of **two black keys**: C is the white key just left of it. F is just left of the group of **three**. White keys are the natural notes; black keys are sharps and flats. Between E–F and B–C there is no black key, which is the keyboard picture of the natural half steps (B.1.1). A full piano has 88 keys from A0 to C8.',
      'For a guitarist, the keyboard is the clearest picture of the twelve notes in a row: scales, intervals and chords are visible at a glance, which is why theory is often taught at the keyboard. Many guitarists keep a small keyboard or app around for that reason.',
    ],
    keyPoints: ['Groups of 2 and 3 black keys repeat every octave.', 'C = left of the two black keys; F = left of the three.', 'No black key between E–F and B–C.'],
    diagrams: [
      { type: 'keyboard', notes: ['C4', 'F4', 'C5'], labels: ['C', 'F', 'C'], range: ['C4', 'B5'], caption: 'C sits left of each pair of black keys; F left of each group of three.' },
    ],
    history: ['The modern pattern of seven naturals and five raised keys was established on organs and harpsichords by the 15th century. The piano was invented by Bartolomeo Cristofori in Florence around 1700; the 88-key standard dates from the late 19th century.'],
    related: ['B.4.2', 'B.4.4', 'B.1.1', 'B.2.6'],
  },
  'B.4.2': {
    summary: 'On the keyboard, scales are easy to see: C major is all white keys, and every other major scale adds black keys in the pattern W W H W W W H.',
    more: [
      'G major replaces F with F♯ (one black key); D major uses F♯ and C♯; F major uses B♭. A natural minor scale from A uses only white keys. The pentatonic scale is easy to find too: the **five black keys** form a G♭ (F♯) major or E♭ minor pentatonic scale.',
      'Seeing scales on the keyboard helps explain the guitar’s patterns: the "box" shapes on the fretboard are just these same notes laid across strings. Compare a scale on the keyboard with the same scale on the fretboard in this app’s Scales page.',
    ],
    keyPoints: ['C major = white keys.', 'Each new key adds black keys following W W H W W W H.', 'The black keys alone = a pentatonic scale.'],
    diagrams: [
      { type: 'keyboard', notes: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'], range: ['C4', 'B5'], caption: 'G major on the keyboard: white keys plus F♯.' },
      { type: 'keyboard', notes: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4'], range: ['C4', 'B4'], caption: 'The five black keys: a pentatonic scale (F♯/G♭ major pentatonic, or D♯/E♭ minor pentatonic).' },
    ],
    related: ['B.4.1', 'B.4.4', 'B.1.5'],
    links: [{ label: 'Scales on the fretboard', to: '/scales' }],
  },
  'B.4.3': {
    summary: 'Triads on the keyboard are "every other white key" shapes: C–E–G, D–F–A, and so on. Inversions put the 3rd or 5th on the bottom while keeping the same notes.',
    more: [
      'Root position: root at the bottom (C–E–G). **First inversion**: 3rd at the bottom (E–G–C). **Second inversion**: 5th at the bottom (G–C–E). On the keyboard, inversions let the hand move very little between chords: C (C–E–G) to F in second inversion (C–F–A) to G in first inversion (B–D–G) keeps the hand almost still. That is **voice leading** in practice.',
      'Guitar chord shapes are also inversions and voicings: an open C chord is C–E–G–C–E (root in the bass); the "C/G" with G on the low E string is a second inversion. Triad shapes on the top three strings are the guitar’s equivalent of the keyboard’s close inversions.',
    ],
    keyPoints: ['Root position: root lowest.', '1st inversion: 3rd lowest. 2nd inversion: 5th lowest.', 'Inversions make smooth chord changes.'],
    diagrams: [
      { type: 'keyboard', notes: ['C4', 'E4', 'G4', 'E5', 'G5', 'C6'], labels: ['C', 'E', 'G', 'E', 'G', 'C'], range: ['C4', 'C6'], caption: 'C major on the keyboard: root position on the left (C–E–G, every other white key) and first inversion on the right (E–G–C).' },
      { type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'E4+G4+C5', 'G4+C5+E5'], labels: ['Root', '1st inv.', '2nd inv.'], caption: 'C major in root position and its two inversions.' },
      { type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'], labels: ['C', 'F/C', 'G/B', 'C'], caption: 'I–IV–V–I with inversions: the hand barely moves.' },
    ],
    related: ['B.4.5', 'B.4.4', 'B.2.19'],
    links: [{ label: 'Chord shapes and inversions on guitar', to: '/chords' }],
  },
  'B.4.4': {
    summary: 'The keyboard lays the twelve notes in one line; the guitar lays them on six overlapping lines (strings) tuned mostly a fourth apart. Each fret is one key; moving one string higher moves five keys (four from G to B).',
    more: [
      'Each string is a small keyboard starting at its open note. Fret 5 on the low E is A, the same pitch as the open A string; that overlap is why the same note appears in several places on the guitar, unlike on the piano. An interval is a distance in keys on the piano and a shape on the guitar, which is why guitarists can move shapes up and down the neck, a big advantage for transposing.',
      'A practical mapping: middle C (C4) is fret 1 on the B string (it sounds C4, written C5 on guitar staff). The low E string is E2, the lowest E on many basses is E1, and the piano goes down to A0.',
    ],
    keyPoints: ['One fret = one key (a half step).', 'Next string = 5 half steps higher (4 from G to B).', 'Same pitch in several places on the guitar.'],
    diagrams: [
      { type: 'keyboard', notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'], labels: ['6', '5', '4', '3', '2', '1'], range: ['C2', 'B4'], caption: 'The six open strings on the keyboard, labelled with string numbers.' },
      { type: 'fretboard', notes: ['6:5:A', '5:0:A', '5:5:D', '4:0:D', '4:5:G', '3:0:G', '3:4:B', '2:0:B', '2:5:E', '1:0:E'], frets: [0, 6], caption: 'Unisons: fret 5 equals the next open string, except fret 4 on the G string equals the open B.' },
    ],
    related: ['B.4.1', 'B.1.7', 'B.3.3'],
    links: [{ label: 'Tuner (check unisons by ear)', to: '/tuner' }],
  },
  'B.4.5': {
    summary: 'A few keyboard chords go a long way for songwriting: the major and minor triads of a key, played with the right hand while the left hand plays the root. Learn I, IV, V and vi in C, G and F first.',
    more: [
      'In C: C (C–E–G), F (F–A–C), G (G–B–D) and Am (A–C–E). Play them in close inversions (B.4.3) so the right hand hardly moves, and play the root with the left hand an octave or two lower. That alone accompanies a huge number of songs.',
      'Guitarists who write songs often sketch on keyboard because seeing the notes makes voice leading and melody notes obvious. Bring the idea back to guitar by matching the keyboard voicing with a triad shape on the top strings.',
    ],
    keyPoints: ['Left hand: root. Right hand: triad in close position.', 'I IV V vi in C: C F G Am.', 'Use inversions to keep the hand still.'],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'B3+D4+G4', 'C4+E4+A4', 'C4+F4+A4'], labels: ['C', 'G/B', 'Am', 'F/C'], caption: 'I–V–vi–IV in C with smooth right-hand voicings.' },
      { type: 'table', head: ['Key', 'I', 'IV', 'V', 'vi'], rows: [['C', 'C E G', 'F A C', 'G B D', 'A C E'], ['G', 'G B D', 'C E G', 'D F♯ A', 'E G B'], ['F', 'F A C', 'B♭ D F', 'C E G', 'D F A']], caption: 'Triads for I, IV, V and vi in three keys.' },
    ],
    related: ['B.4.3', 'B.4.2', 'B.3.6'],
    links: [{ label: 'Try progressions with the builder', to: '/progressions' }],
  },

  // ── B.5 Scores ───────────────────────────────────────────────
  'B.5.1': {
    summary: 'An orchestral score lists instruments in a fixed order from top to bottom: woodwinds, brass, percussion, keyboards and harp, soloists or voices, then strings. Within each family, high instruments come first.',
    more: [
      'Standard order: flutes, oboes, clarinets, bassoons; horns, trumpets, trombones, tuba; timpani and percussion; harp, piano, celesta; soloists and choir; first violins, second violins, violas, cellos, double basses. Brackets group each family. Horns are placed above trumpets (an old convention because horns blend with woodwinds).',
      'Reading a score is easier if you follow one line (melody) and glance at the rest. Watch where the melody passes between instruments, how the bass is doubled, and how chords are spread across the orchestra; guitarists learn a lot about arranging and voicing this way.',
    ],
    keyPoints: ['Woodwinds → brass → percussion → keyboards/harp → voices → strings.', 'High to low within each family.', 'Follow the melody, glance at the rest.'],
    diagrams: [
      { type: 'table', head: ['Family', 'Instruments, top to bottom'], rows: [['Woodwinds', 'Piccolo, flutes, oboes, cor anglais, clarinets, bass clarinet, bassoons'], ['Brass', 'Horns, trumpets, trombones, tuba'], ['Percussion', 'Timpani, other percussion'], ['Keyboards & harp', 'Harp, piano, celesta'], ['Voices / soloists', 'Solo instrument or choir'], ['Strings', 'Violins I, violins II, violas, cellos, double basses']], caption: 'Standard orchestral score order.' },
    ],
    related: ['B.5.2', 'B.2.15', 'B.2.4'],
  },
  'B.5.2': {
    summary: 'In most scores, transposing instruments are written as they read (transposed), so the clarinet and horn lines look in a different key from the strings. Some modern scores are printed "in C" (concert pitch) instead.',
    more: [
      'To read a transposed score, transpose each part back to concert pitch in your head: B♭ clarinet down a whole step, F horn down a fifth, E♭ alto sax down a major sixth. Their key signatures give a hint: if the strings are in C (no sharps), the B♭ clarinets have two sharps (D major) and the horns one sharp (G major).',
      'Many 20th-century and film scores are written in concert pitch to make study easier; the parts handed to players are still transposed.',
    ],
    keyPoints: ['Transposed scores show what each player reads.', 'Translate each part back to concert pitch.', 'Key signatures differ between instruments.'],
    diagrams: [
      { type: 'table', head: ['Instrument', 'Concert C major written in', 'Key signature'], rows: [['Strings, flute, oboe', 'C major', 'none'], ['B♭ clarinet / trumpet', 'D major', '2 sharps'], ['F horn', 'G major', '1 sharp'], ['E♭ alto sax', 'A major', '3 sharps']], caption: 'One concert key, four written keys.' },
    ],
    related: ['B.3.7', 'B.5.1', 'B.3.6'],
  },
  'B.5.3': {
    summary: 'Conducting patterns show the beat with the hand: beat 1 always goes down, the last beat always goes up. In 2 the hand goes down–up; in 3 down–right–up; in 4 down–left–right–up.',
    more: [
      'The **downbeat** (beat 1) is the strongest and always falls straight down; the **upbeat** (last beat) rises to prepare the next bar. In 4/4 beat 2 moves inward (left for the right hand) and beat 3 outward (right). Fast 6/8 is conducted in 2, slow 6/8 in 6; fast 3/4 waltzes in 1. The size of the gesture shows dynamics, and its shape shows articulation.',
      'Guitarists benefit from conducting while listening: it makes the bar structure physical. Conduct along with a song to find where the downbeats fall, especially in pieces that start with a pickup.',
    ],
    keyPoints: ['Beat 1 down, last beat up.', '2: down–up. 3: down–out–up. 4: down–in–out–up.', 'Gesture size shows dynamics.'],
    diagrams: [
      { type: 'table', head: ['Meter', 'Beat 1', 'Beat 2', 'Beat 3', 'Beat 4'], rows: [['2/4', 'Down', 'Up', '', ''], ['3/4', 'Down', 'Out (right)', 'Up', ''], ['4/4', 'Down', 'In (left)', 'Out (right)', 'Up']], caption: 'Conducting patterns for the right hand.' },
    ],
    morePractice: ['Conduct in 3 and in 4 with a metronome, then conduct along with a recording and say "one" at each downbeat.'],
    related: ['B.2.11', 'B.3.4'],
    links: [{ label: 'Metronome with accents', to: '/metronome' }],
  },
} satisfies DeepeningMap
