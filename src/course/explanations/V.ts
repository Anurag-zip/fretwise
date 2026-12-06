import type { ExplanationMap } from '../explanations'

// Section V · Jazz Theory
export default {
  'V.1.1': {
    body: [
      'Jazz harmony is built on **seventh chords** and their extensions (9ths, 11ths, 13ths), with frequent **ii–V–I** progressions, secondary dominants, substitutions and altered dominants. Chords change often, and each chord implies a scale for improvising.',
      'Rather than fixed voicings, jazz musicians choose and vary voicings freely, guided by voice leading and the sound they want.',
    ],
    guitar:
      'Start jazz guitar with shell voicings and the ii–V–I in a few keys; then learn one standard.',
    practice: ['Play Dm7–G7–Cmaj7–A7 (I–VI–ii–V turnaround) in C with shell voicings.'],
  },
  'V.1.2': {
    body: [
      'The **major ii–V–I** is iim7–V7–Imaj7 (Dm7–G7–Cmaj7). The **minor ii–V–i** is iiø7–V7(♭9)–im (Dm7♭5–G7♭9–Cm6 or Cm(maj7)). These two progressions make up a huge part of every jazz standard, often moving through several keys in one tune.',
    ],
    guitar:
      'Learn both with the root on the 6th string and on the 5th string, so you can play them anywhere.',
    practice: [
      'Play Dm7–G7–Cmaj7 and Dm7♭5–G7♭9–Cm6.',
      'Improvise over each using chord tones only, then add the scale notes between.',
    ],
  },
  'V.1.3': {
    body: [
      '**Chord-scale theory** pairs each chord with a scale: m7 → Dorian, 7 → Mixolydian (or altered, Lydian dominant, diminished), maj7 → Ionian or Lydian, m7♭5 → Locrian ♮2, dim7 → whole-half diminished. It gives improvisers a note set for each chord, though great players also think in lines and chord tones.',
    ],
  },
  'V.1.4': {
    body: [
      '**Guide tones** are the 3rd and 7th of each chord. In ii–V–I, they form smooth lines (the 7th of one chord moves down a half step to the 3rd of the next). Improvising or comping with guide tones makes the changes clearly audible.',
    ],
    guitar:
      'Play just the 3rd and 7th of each chord in a ii–V–I on two adjacent strings.',
  },
  'V.1.5': {
    body: [
      '**Shell voicings** play the root, 3rd and 7th (1-3-7 or 1-7-3). They are small, easy to move, and contain the notes that define each chord\'s quality, making them the foundation of jazz guitar comping.',
    ],
    guitar:
      'Root-6 shells: maj7 (1-x-7-3), 7 (1-x-♭7-3), m7 (1-x-♭7-♭3). Root-5 shells: the same idea one string over.',
    practice: ['Comp a 12-bar jazz blues in F using only shell voicings.'],
  },
  'V.1.6': {
    body: [
      '**Rootless voicings** leave out the root (the bass player covers it) and use the 3rd, 7th and extensions (9th, 13th) instead. Pianists like Bill Evans developed them; they sound modern and smooth, and leave room in the band.',
    ],
  },
  'V.1.7': {
    body: [
      '**Drop-2** and **drop-3** voicings are the standard four-note jazz guitar chords, derived by dropping a voice of a close-position chord down an octave. Drop-2 voicings sit on four adjacent strings; drop-3 voicings skip a string, with the root usually on the 6th or 5th string.',
    ],
  },
  'V.1.8': {
    body: [
      'An **upper-structure triad** is a triad placed above a chord\'s 3rd and 7th, producing extensions. Over C7 (E, B♭), a D major triad (D, F♯, A) gives 9, #11 and 13; an A♭ triad (A♭, C, E♭) gives ♭13, root and #9.',
    ],
  },
  'V.1.9': {
    body: [
      '**Tritone substitution** replaces a V7 chord with the dominant 7th a tritone away (D♭7 for G7). They share the same tritone (B/C♭ and F), so they have the same function, but the substitute creates a chromatic bass line (Dm7–D♭7–Cmaj7).',
    ],
    guitar:
      'Play Dm7 (x-5-7-5-6-5) – D♭7 (x-4-6-4-6-4) – Cmaj7 (x-3-5-4-5-3).',
  },
  'V.1.10': {
    body: [
      'The **backdoor ii–V** is iv7–♭VII7–I (Fm7–B♭7–Cmaj7). It approaches the tonic from a whole step below instead of from the dominant, with a soft, soulful sound.',
    ],
  },
  'V.1.11': {
    body: [
      '**Diminished passing chords** connect diatonic chords chromatically: Cmaj7–C♯°7–Dm7, or Fmaj7–F♯°7–C/G. They add movement and a classic swing-era sound.',
    ],
  },
  'V.1.12': {
    body: [
      '**Reharmonisation** changes the chords under a melody while keeping the melody the same. Techniques include adding ii–Vs, tritone substitutions, diminished passing chords, modal interchange and chromatic approach chords. It can make a familiar tune sound completely new.',
    ],
    guitar:
      'Take a simple I–IV–V song and reharmonise one bar with a ii–V.',
  },
  'V.1.13': {
    body: [
      '**Chord substitution** replaces a chord with another that has a similar function or shares key notes: diatonic substitution (iii or vi for I), tritone substitution (♭II7 for V7), diminished substitution (vii°7 for V7) and modal interchange (iv for IV).',
    ],
  },
  'V.1.14': {
    body: [
      '**Coltrane changes**, from "Giant Steps" (1959), cycle through three tonal centres a major 3rd apart (B, G, E♭), each approached by its own V7. The rapidly changing keys make it one of the most challenging progressions to improvise over.',
    ],
  },
  'V.1.15': {
    body: [
      '**Modal jazz** (late 1950s: Miles Davis\'s "Kind of Blue", John Coltrane) uses few chords that last a long time, each associated with a mode (often Dorian). Improvisers focus on melodic development within a mode instead of navigating fast chord changes.',
    ],
    guitar:
      'Improvise over a long Dm7 vamp in D Dorian, then shift to E♭m7 (E♭ Dorian), like "So What".',
  },
  'V.1.16': {
    body: [
      'Barry Harris\'s **6th-diminished** system harmonises a scale that alternates the notes of a major 6 chord with those of a diminished 7th chord (C E G A + D F A♭ B). Moving between them creates smooth, bebop-style chord movement.',
    ],
  },
  'V.1.17': {
    body: [
      'George Russell\'s **Lydian Chromatic Concept** (1953) is a theory of tonal organisation that treats the **Lydian** scale, rather than major, as the most natural, "tonic" scale, built from stacked 5ths. It influenced modal jazz and Miles Davis.',
    ],
  },
  'V.1.18': {
    body: [
      '**Negative harmony**, popularised by Jacob Collier from Ernst Levy\'s theory, reflects chords around an axis between the tonic and the dominant (in C, between E and E♭). Major chords become minor and vice versa: G7 becomes Fm6 (or Dm7♭5), for example, giving fresh, often dark-sounding substitutions.',
    ],
  },
  'V.1.19': {
    body: [
      '**Constant-structure** harmony moves the same chord type (e.g. maj7 or m11) to non-diatonic roots, ignoring key: Cmaj7–E♭maj7–A♭maj7. It is common in modern jazz and gives a floating, unpredictable colour.',
    ],
  },
  'V.2.1': {
    body: [
      '**Bebop scales** add a chromatic passing note to a 7-note scale, making 8 notes. Played in eighth notes from a chord tone on a beat, they keep chord tones on the beats. The bebop dominant scale (Mixolydian + major 7th) is the most used.',
    ],
    guitar:
      'Play the G bebop dominant scale descending from G over G7, in eighth notes.',
  },
  'V.2.2': {
    body: [
      '**Enclosures** surround a target note with notes above and below before landing on it (e.g. D–B–C to land on C). **Approach notes** come from a half step below or above. They are the most characteristic features of bebop language.',
    ],
    guitar:
      'Target the 3rd of each chord with an enclosure: one scale note above, one chromatic note below, then the target.',
  },
  'V.2.3': {
    body: [
      '**Chromatic passing tones** fill in the gaps between scale notes, making lines smoother and more "jazzy". In bebop, they are placed so chord tones still fall on strong beats.',
    ],
  },
  'V.2.4': {
    body: [
      '**Chord-tone soloing** uses arpeggios (1-3-5-7) of each chord to make the changes clearly audible. It is the best way to learn to play "through" changes before adding scales and chromaticism.',
    ],
    guitar:
      'Over Dm7–G7–Cmaj7, play only the arpeggio of each chord, changing exactly with the harmony.',
    practice: ['Over a ii–V–I in C, improvise using only the four chord tones of each chord.'],
  },
  'V.2.5': {
    body: [
      '**Digital patterns** are short, number-based melodic cells like **1-2-3-5** or **1-3-5-7**, applied to each chord. Coltrane famously used 1-2-3-5 cells to navigate "Giant Steps". They are practical building blocks for lines.',
    ],
    guitar:
      'Play 1-2-3-5 on each chord of a ii–V–I: D-E-F-A, G-A-B-D, C-D-E-G.',
  },
  'V.2.6': {
    body: [
      '**Motivic development** in jazz solos takes a short idea and repeats, transposes, extends and varies it, giving the solo coherence. Sonny Rollins was a master of it.',
    ],
  },
  'V.2.7': {
    body: [
      '**Outside playing** deliberately uses notes outside the harmony to create tension before resolving back "inside". **Side-slipping** moves a line up or down a half step from the expected key, then returns.',
    ],
  },
  'V.2.8': {
    body: [
      '**Pentatonic superimposition** plays a pentatonic scale from a different root over a chord to get colourful extensions. Over Cmaj7, D major pentatonic gives 9, #11, 13 and 7 (Lydian sound); over Dm7, F major pentatonic gives a smooth Dorian colour.',
    ],
    guitar:
      'Over a Cmaj7 vamp, play D major pentatonic patterns and hear the Lydian colour.',
  },
  'V.2.9': {
    body: [
      '**Triad pairs** alternate two triads with no common notes (often a whole step apart, like D and E over an A Lydian sound) to create angular, modern six-note lines.',
    ],
  },
  'V.2.10': {
    body: [
      'Jazz is a **language**: you learn it by imitating the masters. Learn licks and phrases from recordings (transcription), practise them in all keys and fit them into your own solos. This builds vocabulary, phrasing and swing feel.',
    ],
  },
  'V.2.11': {
    body: [
      '**Swing phrasing** plays eighth notes unevenly (long-short), often accenting the **upbeats** and slurring from offbeat to downbeat. Ghost notes and articulation (legato with accented notes) give lines their swing.',
    ],
    guitar:
      'Practise a scale in swung eighths, accenting the upbeats (the "&"s).',
  },
  'V.2.12': {
    body: [
      '**Jazz standards** are the common repertoire of jazz musicians: Broadway and Tin Pan Alley songs ("Autumn Leaves", "All the Things You Are") and jazz compositions ("Blue Bossa", "Footprints"). The **Real Book** is the best-known collection of lead sheets for them.',
    ],
  },
  'V.2.13': {
    body: [
      '**Comping** (accompanying) supports soloists with chords, rhythmically varied and voiced to fit the music. Good comping listens and responds, leaves space, and avoids clashing with the soloist or piano.',
    ],
    guitar:
      'Comp with shell or drop-2 voicings, using short, syncopated rhythms rather than strumming every beat.',
  },
  'V.2.14': {
    body: [
      'A **walking bass line** plays one note per beat, typically the root on beat 1, chord tones and scale notes in between, and a chromatic approach note on beat 4 leading to the next chord. It drives swing music.',
    ],
    guitar:
      'Play a walking bass line on the low strings of the guitar over a 12-bar blues in F.',
    practice: ['Walk a bass line through Dm7–G7–Cmaj7: root on beat 1, chord tones in between, a half-step approach note on beat 4.'],
  },
  'V.2.15': {
    body: [
      '**Trading fours** is when soloists (often with the drummer) alternate 4-bar solos, creating a musical conversation. It requires keeping track of the form and responding to the previous player\'s ideas.',
    ],
  },
  'V.2.16': {
    body: [
      '**Free jazz** (1960s: Ornette Coleman, Albert Ayler, late Coltrane) abandons fixed chord progressions, forms and sometimes tempo, focusing on collective improvisation, sound and emotional intensity.',
    ],
  },
  'V.2.17': {
    body: [
      '**Bossa nova** and **samba** use jazz harmony (maj7, m7, 9th, 13th and altered chords) with Brazilian rhythms. Songs like "The Girl from Ipanema" and "Wave" are part of the jazz standard repertoire.',
    ],
  },
  'V.2.18': {
    body: [
      '**Gypsy jazz**, created by Django Reinhardt, combines swing with Roma musical traditions: fast arpeggio-based solos, minor 6 chords, diminished runs, and the percussive "la pompe" rhythm guitar.',
    ],
  },
  'V.2.19': {
    body: [
      '**Wes Montgomery** famously played melodies in **octaves** with his thumb, producing a warm, powerful sound. On guitar, octave shapes (two strings apart with one string muted) make this easy to try.',
    ],
    guitar:
      'Play a melody in octaves on the A and G strings with your thumb, muting the D string.',
  },
  'V.2.20': {
    body: [
      'Bebop **heads** (melodies by Charlie Parker, Dizzy Gillespie and others) are fast, complex lines full of jazz language. Learning them builds technique, vocabulary and an understanding of how melody fits fast-moving harmony.',
    ],
  },
  'V.2.21': {
    body: [
      'Good first jazz standards: **"Autumn Leaves"** (ii–V–Is in major and minor), **"Blue Bossa"** (minor ii–V–i), **"Summertime"** (minor), **"Blues for Alice"** or a **jazz blues in F**, **"All of Me"** (secondary dominants), **"Fly Me to the Moon"** (circle of fifths) and **"So What"** (modal).',
    ],
    guitar:
      'Pick one, learn its melody and chords, then improvise over it.',
  },
  'V.2.22': {
    body: [
      '**Latin jazz** combines jazz harmony and improvisation with Afro-Cuban rhythms (clave, montuno) or Brazilian rhythms (samba, bossa nova). Dizzy Gillespie and Tito Puente were key figures.',
    ],
  },
  'V.2.23': {
    body: [
      '**Jazz fusion** (late 1960s onward: Miles Davis\'s "Bitches Brew", Mahavishnu Orchestra, Weather Report) blends jazz improvisation with rock, funk and electronic sounds, often with electric guitar at the front.',
    ],
  },
  'V.3.1': {
    body: [
      '**Early jazz** emerged in **New Orleans** around 1900–1920, blending blues, ragtime, brass bands and Creole music. Groups featured collective improvisation (trumpet, clarinet, trombone) over a rhythm section. Louis Armstrong and Jelly Roll Morton are key figures.',
    ],
  },
  'V.3.2': {
    body: [
      'The **swing era** (1930s–40s) was jazz\'s most popular period, with big bands (Duke Ellington, Count Basie, Benny Goodman) playing danceable music with a swinging rhythm section, arranged sections and solos. Charlie Christian brought electric guitar to the front.',
    ],
  },
  'V.3.3': {
    body: [
      '**Bebop** (1940s: Charlie Parker, Dizzy Gillespie, Thelonious Monk) made jazz faster, more harmonically complex and more virtuosic, focusing on small groups and improvisation over chord changes.',
    ],
  },
  'V.3.4': {
    body: [
      '**Cool jazz** (late 1940s–50s: Miles Davis\'s "Birth of the Cool", Chet Baker, Dave Brubeck) offered a more relaxed, lyrical and arranged alternative to bebop, often on the US West Coast.',
    ],
  },
  'V.3.5': {
    body: [
      '**Hard bop** (1950s–60s: Art Blakey, Horace Silver) brought gospel, blues and soul influences back into bebop, with strong grooves and memorable melodies.',
    ],
  },
  'V.3.6': {
    body: [
      '**Modal jazz** (Miles Davis\'s "Kind of Blue", 1959) and **post-bop** (Wayne Shorter, Herbie Hancock, McCoy Tyner) explored modes, open forms and new harmonic ideas, expanding beyond the bebop language.',
    ],
  },
  'V.3.7': {
    body: [
      '**Contemporary jazz** is very diverse: modern straight-ahead, fusion, jazz with hip-hop and electronic influences (Robert Glasper, Snarky Puppy), and global fusions. Guitarists like Pat Metheny, Kurt Rosenwinkel and Julian Lage push the instrument forward.',
    ],
  },
} satisfies ExplanationMap
