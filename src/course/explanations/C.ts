import type { ExplanationMap } from '../explanations'

// Section C · Rhythm, Meter & Time
export default {
  'C.1.1': {
    body: [
      'Note values tell you **how long** a note lasts, relative to the beat. Each one is half the length of the one before: a **whole note** (4 beats in 4/4) = 2 **half notes** (2 beats) = 4 **quarter notes** (1 beat) = 8 **eighth notes** (½ beat) = 16 **sixteenth notes** (¼ beat).',
      'They look different: whole notes are hollow with no stem; half notes are hollow with a stem; quarters are filled with a stem; eighths add one flag (or beam), sixteenths two. The values are relative: how long a quarter note lasts in seconds depends on the tempo.',
    ],
    guitar:
      'Practise each value on one chord with a metronome: whole notes (one strum per bar), half notes (two), quarters (four), eighths (down-up), sixteenths (down-up-down-up per beat).',
    practice: [
      'Metronome at 70 BPM. Strum an E minor chord: 2 bars of whole notes, 2 of half notes, 2 of quarters, 2 of eighths, 2 of sixteenths, without stopping.',
      'Count out loud: "1 – – –", "1 – 3 –", "1 2 3 4", "1 & 2 &", "1 e & a".',
    ],
  },
  'C.1.2': {
    body: [
      '**Thirty-second notes** (three flags or beams) are half a sixteenth; **sixty-fourth notes** (four) are half a thirty-second. At most tempos they are very fast, so they mostly appear in slow pieces, ornaments and fast runs.',
    ],
    guitar:
      'In guitar music, thirty-second notes usually show up in shred runs, trills and quick legato flurries. At a slow tempo, they are just "sixteenths twice as fast".',
  },
  'C.1.3': {
    body: [
      'A **rest** is a measured silence, and each note value has a matching rest: whole rest (hangs below a line), half rest (sits on a line), quarter rest (a squiggle), eighth rest (one flag), sixteenth rest (two flags).',
      'Silence is part of rhythm. Rests are what make riffs punchy and grooves breathe; counting them is as important as counting notes.',
    ],
    guitar:
      'On guitar, a rest means **stop the sound**: lift your fretting fingers slightly or touch the strings with your picking hand. Letting chords ring through rests is the most common rhythm mistake.',
    practice: [
      'Strum a chord on beats 1 and 3, and mute the strings on beats 2 and 4. Keep it even at 80 BPM.',
      'Play a riff with an eighth rest in it and make the silence clean.',
    ],
  },
  'C.1.4': {
    body: [
      'A **dot** after a note adds **half its value**. A dotted half note lasts 2 + 1 = 3 beats; a dotted quarter lasts 1 + ½ = 1½ beats. A **double dot** adds half, then a quarter: a double-dotted half note lasts 2 + 1 + ½ = 3½ beats.',
      'The dotted-quarter + eighth rhythm ("1 – & 2") is one of the most common in all music.',
    ],
    guitar:
      'The dotted-quarter-plus-eighth pattern is the heartbeat of many pop strumming patterns: "DOWN – – up".',
    practice: ['Clap and then strum dotted quarter + eighth, twice per bar, at 70 BPM: "1 – (2) & | 3 – (4) &".'],
  },
  'C.1.5': {
    body: [
      'A **tie** joins two notes of the same pitch into one longer note. It is the only way to hold a note across a bar line, and it lets you write lengths that no single note value can, like 5 beats or a note that starts halfway through a beat.',
    ],
    guitar:
      'When a chord is tied over the bar line, **don\'t strum it again**. Let it ring. Ties across beats are the core of syncopated strumming ("push" chords).',
  },
  'C.1.6': {
    body: [
      'The **breve** (double whole note, 8 beats in 4/4) and the **longa** (twice a breve) come from medieval and Renaissance notation, when they were common. Today you see the breve occasionally in slow music or in 4/2 time; the longa almost never.',
    ],
  },
  'C.2.1': {
    body: [
      'The **pulse** is the steady, regular "heartbeat" underneath music, what you tap your foot to. Each tap is a **beat**. Everything in rhythm is measured against it: notes last a number of beats, and bars group beats together.',
      'A steady pulse is the most important rhythmic skill. It is what lets musicians play together and makes music feel good to dance to.',
    ],
    guitar:
      'Tap your foot while you play, always. If your foot stops when the music gets hard, you have lost the pulse.',
    practice: [
      'Put on a song and tap its pulse with your foot for a whole verse.',
      'Keep tapping and strum one chord on every tap. Then on every other tap.',
    ],
  },
  'C.2.2': {
    body: [
      '**Tempo** is the speed of the pulse, measured in **beats per minute (BPM)**. At 60 BPM, there is one beat per second; at 120 BPM, two. Most pop songs sit between 90 and 130 BPM.',
      'Tempo shapes mood enormously: the same melody at 60 BPM sounds calm, at 160 BPM urgent.',
    ],
    guitar:
      'Use the metronome to find the tempo of songs you are learning, practise them slowly, and speed up gradually.',
    practice: [
      'Tap along to a favourite song while the metronome plays, and adjust the BPM until they match.',
      'Practise a chord change at half that tempo, then gradually work up to full speed.',
    ],
  },
  'C.2.3': {
    body: [
      'A **metronome** clicks a steady beat at a chosen tempo. Practising with one builds an internal clock, exposes rushing and dragging, and gives you a measurable way to build speed.',
      'Good metronome practice: start **slower than you think**, play perfectly cleanly, and raise the tempo in small steps (5 BPM) only after a few clean repeats. Advanced players put the click on beats 2 and 4 only, or on one beat per bar, to develop their own sense of time.',
    ],
    guitar:
      'Use Fretwise\'s metronome for every technique, scale and chord change you practise, and write down your clean top speed so you can see progress.',
    practice: [
      'Play a scale at 60 BPM in eighth notes. If clean three times in a row, go up 5 BPM. Note your top clean speed.',
      'Set the click to 40 BPM and hear it as beats 2 and 4 of an 80 BPM bar. Strum along.',
    ],
  },
  'C.2.4': {
    body: [
      'Classical music describes tempo with Italian words, roughly from slow to fast: **Largo** (very slow, broad, ~40–60 BPM), **Adagio** (slow, ~66–76), **Andante** (walking pace, ~76–108), **Moderato** (moderate, ~108–120), **Allegro** (fast and lively, ~120–156), **Presto** (very fast, ~168+).',
      'They describe a character as much as a speed, so the exact BPM varies between pieces and performers.',
    ],
    guitar:
      'Most metronomes, including Fretwise\'s, show these names next to the BPM, so you can connect each word to a feel.',
  },
  'C.2.5': {
    body: [
      'These terms change the tempo during a piece. **Accelerando** (accel.): gradually speed up. **Ritardando** (rit.) and **rallentando** (rall.): gradually slow down. **A tempo**: return to the original speed.',
      'Slowing at the very end of a song (a "rit." into the final chord) is extremely common, and bands must watch each other to do it together.',
    ],
    guitar:
      'Practise ending a song with a ritardando: slow down over the last two bars and let the final chord ring.',
  },
  'C.2.6': {
    body: [
      '**Rubato** ("stolen time") means flexibly pushing and pulling the tempo for expression: stretching one note and catching up afterwards. It is central to Romantic piano music (Chopin) and to expressive solo playing and singing.',
      'Rubato only works if there is a clear sense of the underlying pulse to bend away from.',
    ],
    guitar:
      'Solo fingerstyle and classical guitar pieces often use rubato. In a band, it is the melody (vocal or lead guitar) that bends time while the rhythm section stays steady.',
  },
  'C.2.7': {
    body: [
      'A **fermata** (𝄐, a dot under an arc) over a note or rest means **hold it longer** than written, for as long as feels right, before continuing. It often appears at the ends of phrases or pieces.',
    ],
    guitar:
      'On a fermata at the end of a song, let the chord ring until the band leader (or the singer) cuts it off.',
  },
  'C.3.1': {
    body: [
      '**Meter** is how beats are grouped into a repeating pattern of strong and weak beats. The **time signature** writes it down: the top number is how many beats per bar, the bottom is the note value of each beat. 4/4 = four quarter-note beats; 3/4 = three; 6/8 = six eighth notes, felt as two groups of three.',
      'Meter gives music its basic "feel": march (2 or 4), waltz (3), lilting jig (6/8).',
    ],
    guitar:
      'Know the time signature before you strum. A 3/4 song played with a 4/4 strumming pattern will feel wrong immediately.',
  },
  'C.3.2': {
    body: [
      'In a **simple meter**, each beat divides naturally into **two**. 2/4 (two beats, march), 3/4 (three beats, waltz) and 4/4 (four beats, most pop and rock) are the main simple meters.',
      'You count subdivisions as "1 & 2 & 3 & …".',
    ],
    guitar:
      'For simple meters, use down strums on the beats and up strums on the "&"s.',
    practice: ['Strum one chord in 3/4 with an accent on beat 1 ("ONE two three"), then in 4/4 ("ONE two THREE four").'],
  },
  'C.3.3': {
    body: [
      'In a **compound meter**, each beat divides into **three**. **6/8** has two beats per bar (each a dotted quarter), **9/8** has three, **12/8** has four. You count 6/8 as "**1** 2 3 **4** 5 6" or "1-la-li 2-la-li".',
      'Compound meters give a rolling, swaying feel: Irish jigs, many ballads, slow blues in 12/8.',
    ],
    guitar:
      'For 6/8, try strumming D-D-U-D-D-U, with accents on 1 and 4. Slow blues and soul ballads are often in 12/8: four big beats, each split into three.',
    practice: ['Strum G–C–D in 6/8 at 60 BPM (each click = one dotted-quarter beat), counting "1 2 3 4 5 6".'],
  },
  'C.3.4': {
    body: [
      'Meters are also named by how many beats are in a bar: **duple** (2 beats: 2/4, 6/8), **triple** (3 beats: 3/4, 9/8), **quadruple** (4 beats: 4/4, 12/8). Combined with simple/compound, this describes any common meter: 6/8 is compound duple, 3/4 is simple triple.',
    ],
  },
  'C.3.5': {
    body: [
      '**Common time** (written **C**) is 4/4, the most-used meter in Western popular music. **Cut time** (**C with a vertical line**, also called alla breve) is 2/2: same notes on the page, but felt in **two** half-note beats per bar instead of four.',
      'Cut time is used for fast music, marches and up-tempo show tunes, where counting four beats would be too busy.',
    ],
  },
  'C.3.6': {
    body: [
      'Within a bar, beats are not equal. In 4/4, beat **1 is strongest**, beat 3 is next, and 2 and 4 are weaker. In 3/4, beat 1 is strong and 2 and 3 are weak. This natural pattern is **metric accent**.',
      'Melodies usually place important notes and chord changes on strong beats. When music puts accents on weak beats instead, you get syncopation and backbeat.',
    ],
    guitar:
      'Change chords on beat 1 and play slightly heavier on the strong beats. In rock and pop, the snare hits the weak beats (2 and 4), and that contrast is the groove.',
  },
  'C.3.7': {
    body: [
      'The **downbeat** is beat 1 of a bar (the conductor\'s downward stroke). An **upbeat** is the beat (or part of the beat) just before it. An **anacrusis** or **pickup** is one or more notes before the first full bar of a melody, like the "Happy" in "Happy Birthday".',
      'Many melodies start with a pickup, so the first strong note falls on the downbeat.',
    ],
    guitar:
      'When a song has a pickup, count in so your first chord lands on the downbeat right after it.',
  },
  'C.3.8': {
    body: [
      '**Odd** or **asymmetric meters** have beats of unequal lengths. **5/4** is usually felt as 3+2 or 2+3; **7/8** as 2+2+3 or 3+2+2; **11/8** as longer chains. They sound off-balance and restless in an exciting way.',
      'Famous examples: "Take Five" (5/4), "Money" by Pink Floyd (7/4), much prog rock and Balkan folk music.',
    ],
    guitar:
      'Learn odd meters by counting the groups: 7/8 = "1 2 1 2 1 2 3". Accent the first note of each group.',
    practice: ['Strum an Am chord in 7/8 counted 2+2+3: accent on 1, 3 and 5. Keep it going for 8 bars.'],
  },
  'C.3.9': {
    body: [
      '**Additive meters** build bars from short groups of 2s and 3s: 2+2+3, 3+3+2, 2+2+2+3. **Aksak** ("limping") is the Turkish term for these irregular groupings, common in Balkan, Turkish and Greek music.',
      'The famous **3+3+2** pattern (eight eighth notes grouped unevenly) is everywhere in pop, Latin and rock music too.',
    ],
    guitar:
      'Strum eight eighth notes per bar, accenting 1, 4 and 7 (3+3+2). You will recognise this rhythm from countless songs.',
  },
  'C.3.10': {
    body: [
      '**Mixed** or **changing meters** switch time signature from bar to bar, for example 4/4, 3/4, 4/4, 5/4. Stravinsky used it heavily; prog rock and metal bands love it; folk songs often add a bar of 2/4 to fit the lyrics.',
    ],
    guitar:
      'Count each bar fresh and watch for the changes. Mark them clearly in your chart or tab.',
  },
  'C.3.11': {
    body: [
      '**Polymeter** is when two parts play in different meters at the same time, with the same beat length. For example, a guitar riff in 3/4 against drums in 4/4: the riff repeats every 3 beats, the drums every 4, so they line up again only every 12 beats.',
      'It creates a hypnotic, shifting feel, common in Meshuggah-style metal, math rock and minimalism.',
    ],
    guitar:
      'Play a 3-beat riff over a 4/4 click and count how many bars it takes to line up again (3 bars of 4/4 = 4 repeats of the riff).',
  },
  'C.3.12': {
    body: [
      '**Hypermeter** is meter at a larger scale: bars group into units of 2, 4 or 8, with "strong" and "weak" bars, just as beats have strong and weak beats. Most pop songs are built in 4- and 8-bar phrases, and listeners feel the start of each phrase as a strong "hyper-downbeat".',
    ],
    guitar:
      'Count bars in groups of four ("ONE two three four, TWO two three four …") and you will always know where the next section starts.',
  },
  'C.3.13': {
    body: [
      '**Metric modulation** is a precise tempo change in which a note value in the old tempo becomes the beat of the new one. For example, if triplet eighths at 120 BPM become the new eighth notes, the new tempo is 180 BPM. The music feels like it shifts gear seamlessly.',
    ],
    guitar:
      'Prog and math-rock players use this to change tempo without stopping. Practise switching between eighth-note triplets and straight sixteenths over one click.',
  },
  'C.4.1': {
    body: [
      '**Subdivision** is dividing each beat into smaller, equal parts: **2** (eighth notes), **3** (triplets), **4** (sixteenth notes). Feeling subdivisions keeps your timing tight and is the key to playing complex rhythms accurately.',
      'Good players always feel the subdivision even when not playing it: a long note still has "1 e & a" ticking underneath.',
    ],
    guitar:
      'Your strumming hand is a built-in subdivider: move down-up continuously for eighths or sixteenths, and just make contact on the notes you want.',
    practice: [
      'Metronome at 60 BPM. Play one note per click, then 2, then 3, then 4, switching every 4 bars.',
      'Say "1 & 2 &", "1-trip-let 2-trip-let", "1 e & a" out loud as you play each.',
    ],
  },
  'C.4.2': {
    body: [
      'Counting systems give a syllable to every subdivision. The most common: eighths "**1 & 2 &**", sixteenths "**1 e & a**", triplets "**1 trip-let**" or "**1 & a**". **Takadimi** is an alternative used in many schools: "ta-di" for eighths, "ta-ka-di-mi" for sixteenths, "ta-ki-da" for triplets.',
      'Speaking rhythm out loud is the fastest way to understand it before you play it.',
    ],
    guitar:
      'Say the count out loud while strumming. It feels awkward at first, but it fixes rhythm problems faster than anything else.',
  },
  'C.4.3': {
    body: [
      'A **tuplet** fits a number of notes into a space that normally holds a different number. A **triplet** fits 3 notes in the space of 2; a **quintuplet** 5 in the space of 4; a **sextuplet** 6 in the space of 4; a **septuplet** 7 in the space of 4. They are marked with a number over the group.',
    ],
    guitar:
      'Sextuplets (six notes per beat) are common in rock solos: think of fast pentatonic "six-note loops".',
  },
  'C.4.4': {
    body: [
      '**Syncopation** places accents or notes **off the beat** or on weak beats, against the listener\'s expectation. Instead of landing on "1", a note arrives on the "&" before it and is held over. It creates energy, surprise and groove.',
      'Funk, reggae, Latin, jazz and most pop rely on syncopation. A song with none can sound stiff.',
    ],
    guitar:
      'A classic syncopated strum: D – D U – U D U ("1, 2 &, & 4 &"), where beat 3 is skipped and the "&" of 2 is held over it.',
    practice: [
      'Strum D – D U – U D U on a G chord at 80 BPM, keeping your hand moving all the time.',
      'Play a chord change "early", on the "&" of 4 instead of on beat 1 (a push), and listen to the energy it adds.',
    ],
  },
  'C.4.5': {
    body: [
      '**Swing** plays pairs of eighth notes **unevenly**: long-short, long-short, roughly like the first and third notes of a triplet. A **shuffle** is the same idea, usually with a heavier, bouncier feel, common in blues and rock.',
      'Swing feel is the foundation of jazz and blues. It is rarely written out: the music shows straight eighths, and a note says "swing".',
    ],
    guitar:
      'The classic blues shuffle rhythm (the root-5th to root-6th pattern on two strings) is played in swing feel.',
    practice: [
      'Play a 12-bar blues shuffle in A with the metronome at 80 BPM, counting "1 – a 2 – a".',
      'Play the same pattern straight, then swung, and hear the difference.',
    ],
  },
  'C.4.6': {
    body: [
      '**Straight eighths** divide the beat into two **equal** halves, as in rock and pop. **Swung eighths** divide it **unequally**: the first longer, the second shorter. The difference is huge in feel, even though they are often written the same way.',
    ],
    guitar:
      'Play a scale in straight eighths, then swing it. Many blues and jazz licks only sound right when swung.',
  },
  'C.4.7': {
    body: [
      'The **backbeat** is a strong accent on beats **2 and 4** in 4/4, usually played by the snare drum. It is the defining rhythm of rock, pop, R&B, soul and country, and why audiences in those styles clap on 2 and 4.',
    ],
    guitar:
      'Accent 2 and 4 in your strumming, or play percussive muted strums ("chucks") on them, and your rhythm guitar will lock in with the drummer.',
    practice: ['Strum eighth notes on a chord and replace the strums on beats 2 and 4 with a muted chuck.'],
  },
  'C.4.8': {
    body: [
      '**Off-beat accents** fall on the "&" between the beats. Reggae and ska guitar ("skank") plays almost only on the off-beats; disco hi-hats hit every off-beat.',
    ],
    guitar:
      'Play a short chord stab only on the "&"s, with your hand moving down on the beats (without touching the strings) and up on the off-beats. That is the reggae/ska rhythm.',
  },
  'C.4.9': {
    body: [
      'A **polyrhythm** plays two or more different, evenly spaced rhythms at once over the same span. **3:2** (three against two) means three even notes in one part and two in the other, lining up at the start. **4:3** and **5:4** are more complex.',
      'Polyrhythms are central to West African and Afro-Cuban music and appear often in jazz, prog and metal.',
    ],
    guitar:
      'Tap 2 with your foot and play triplets with your hand: that is 3:2. Then try strumming quarter notes over a dotted-quarter pulse.',
  },
  'C.4.10': {
    body: [
      'A **hemiola** briefly makes three bars of two feel like two bars of three (or two bars of 3/4 feel like one bar of 3/2) by shifting accents. It is common at cadences in Baroque music and gives a moment of rhythmic tension before the resolution.',
    ],
    guitar:
      'In 6/8, play a few bars accenting 1-3-5 (three groups of two) instead of 1-4 (two groups of three). That shift is a hemiola.',
  },
  'C.4.11': {
    body: [
      '**Cross-rhythm** is a rhythm that conflicts with the prevailing meter for a sustained stretch, so it feels like two meters at once. It is related to polyrhythm, but emphasises the sense of conflict with the main pulse.',
    ],
  },
  'C.4.12': {
    body: [
      '**Rhythmic displacement** takes a rhythmic figure and shifts it later or earlier by a fixed amount, such as an eighth note. The notes stay the same, but they land on different parts of the beat, which completely changes the feel.',
    ],
    guitar:
      'Take a riff that starts on beat 1, and start it on the "&" of 1 instead. Same notes, new groove.',
  },
  'C.4.13': {
    body: [
      '**Groove** is the feeling that makes music move; **pocket** is when a band locks into that groove perfectly together. It depends on steady time, consistent accents and players listening to each other, especially bass, drums and rhythm guitar.',
    ],
    guitar:
      'To find the pocket, play less: lock your strums to the kick and snare, keep the hand moving, and focus on feel rather than fills.',
  },
  'C.4.14': {
    body: [
      '**Ghost notes** are very quiet, often muted notes that sit between the main notes. On drums they are soft snare taps; on guitar they are **muted strums** or percussive dead notes. They fill in the subdivisions and add groove without adding pitch.',
    ],
    guitar:
      'Lay your fretting hand lightly on the strings (not pressing) and strum: that "chk" is a ghost note. Funk guitar is built on them.',
    practice: ['Strum sixteenth notes on E9 (or any chord), letting only the accented strums sound and muting the rest.'],
  },
  'C.4.15': {
    body: [
      'An **ostinato** is a short musical pattern repeated over and over, often while other things change around it. A guitar riff that loops through a whole verse is an ostinato; so is a repeated bass line in classical music.',
    ],
    guitar:
      'Riff-based songs are built on ostinatos. Write a 1-bar riff and play it under three different chords.',
  },
  'C.4.16': {
    body: [
      'The **clave** is the key rhythmic pattern of Afro-Cuban music: five strokes over two bars. In **3-2 son clave**, the first bar has 3 strokes (1, &-of-2, 4) and the second has 2 (2, 3). **2-3** clave swaps the bars. **Rumba clave** delays the third stroke of the "3" side.',
      'All other parts in salsa and son line up with the clave.',
    ],
    guitar:
      'Tap the clave with your hand, then strum chords only on clave hits. You will recognise the rhythm from salsa, Bo Diddley and many pop songs.',
  },
  'C.4.17': {
    body: [
      'The **tresillo** is a rhythm of three notes spread over eight eighth notes as **3+3+2**: hits on 1, the "&" of 2, and 4. It is the "3 side" of the clave and appears everywhere: Latin music, reggaeton, New Orleans R&B, pop and EDM.',
    ],
    guitar:
      'Strum or palm-mute on 1, the "&" of 2 and 4 only. You will instantly hear the familiar pop and dancehall feel.',
  },
  'C.4.18': {
    body: [
      '**Euclidean rhythms** spread a number of hits as evenly as possible over a number of steps. E(3,8) gives the tresillo; E(5,8) gives the cinquillo; E(5,16) gives the bossa nova pattern. Many traditional rhythms from around the world turn out to be Euclidean, and electronic musicians use them to generate grooves.',
    ],
  },
  'C.4.19': {
    body: [
      '**Isorhythm** is a technique from 14th-century motets: a repeating rhythm pattern (talea) combined with a repeating pitch pattern (color) of a different length, so they shift against each other. It is an early example of combining cycles of different lengths, like modern polymeter.',
    ],
  },
  'C.4.20': {
    body: [
      '**Augmentation** stretches a rhythm by making each note longer (often doubling it); **diminution** compresses it (often halving each note). Composers use both to vary a theme while keeping it recognisable, as in fugues.',
    ],
    guitar:
      'Take a riff and play it in half-note values (augmentation) for a heavy, half-time version, then in eighth notes (diminution) for a frantic one.',
  },
  'C.4.21': {
    body: [
      '**Microtiming** is the tiny placement of notes slightly ahead of or behind the exact beat. Playing **laid-back** (slightly behind) feels relaxed and heavy, typical of hip-hop, neo-soul and blues. Playing **pushed** (slightly ahead) feels urgent, common in punk.',
      'These small differences, often only a few milliseconds, are a big part of a player\'s "feel".',
    ],
    guitar:
      'Play along with a click and try deliberately playing just behind it, then just ahead, without losing the tempo.',
  },
  'C.4.22': {
    body: [
      '**Konnakol** is the South Indian art of speaking rhythms with syllables: "ta ka", "ta ki ta", "ta ka di mi", "ta ka ta ki ta". Each syllable group represents a rhythmic grouping, which makes complex patterns easy to remember and perform.',
      'Many Western drummers and guitarists use it to learn odd groupings and polyrhythms.',
    ],
    guitar:
      'Say "ta ka di mi" (4) and "ta ka ta ki ta" (5) while playing notes in those groups over a click.',
  },
  'C.4.23': {
    body: [
      '**Half-time feel** makes music feel twice as slow while the tempo stays the same, usually by moving the snare from beats 2 and 4 to beat 3. **Double-time feel** does the opposite: the backbeat comes twice as often, so it feels twice as fast.',
      'Both are used to change the energy of a section without changing the tempo, common in metal breakdowns, hip-hop and pop bridges.',
    ],
    guitar:
      'Strum quarter notes over a 120 BPM click, then half notes (half-time feel), then eighth notes with accents on every "&" (double-time feel).',
  },
  'C.4.24': {
    body: [
      'Grouping notes in **5s or 7s** over straight 4/4 sixteenths creates patterns that drift against the beat and only realign after several bars. It is a favourite trick of fusion and progressive players for building tension.',
    ],
    guitar:
      'Play a 5-note pattern (like a pentatonic fragment) in straight sixteenths. Accent the first note of each group and hear it move across the beats.',
  },
  'C.4.25': {
    body: [
      'The **swing ratio** describes how uneven swung eighths are. A **triplet swing** (2:1) places the second note on the last triplet; a harder **dotted swing** (3:1) places it on the last sixteenth. Real players vary the ratio with tempo: slow swing is heavier, fast swing is nearly straight.',
    ],
    guitar:
      'Try the same shuffle riff with a lazy triplet swing, then a sharper dotted feel, and notice how the mood changes.',
  },
  'C.4.26': {
    body: [
      'Tuplets don\'t have to fit inside a beat or a bar. A group of triplets can stretch across a bar line, creating a sense of floating over the meter. It is common in modern jazz, prog and orchestral music.',
    ],
  },
  'C.4.27': {
    body: [
      'A **dotted-eighth** rhythm (3 sixteenths long) repeated over a straight pulse creates a cascading, out-of-phase feel, because it lines up with the beat only every 3 beats. Set a **delay** to a dotted eighth and every note you play echoes in that rhythm.',
      'This is the signature sound of U2\'s The Edge and many ambient and worship guitar players.',
    ],
    guitar:
      'Set a delay pedal or app to a dotted eighth at your song\'s tempo (for 120 BPM, about 375 ms). Play steady eighth notes and the echoes fill in the sixteenths.',
  },
  'C.4.28': {
    body: [
      'Musicians can make the tempo **feel** like it has changed without the click changing, for example by playing triplets as the new main pulse. This "implied" tempo change creates tension and then releases when the old pulse returns.',
    ],
  },
  'C.4.29': {
    body: [
      'The **dembow** rhythm is the backbone of reggaeton and dancehall: a kick on every beat with snare hits on the "a" of 1 and the "&" of 2 (a pattern derived from the tresillo). Once you hear it, it is instantly recognisable.',
    ],
    guitar:
      'Palm-mute on 1, the "a" of 1, the "&" of 2 and repeat for each half bar. Guitar in reggaeton usually plays a simple melodic hook over this groove.',
  },
  'C.4.30': {
    body: [
      '**Afrobeat** (Fela Kuti, 1970s) is a long, interlocking groove style with polyrhythmic drums, horns and choppy, repetitive guitar patterns. **Afrobeats** (2010s Nigeria and Ghana) is a modern pop style with lighter, syncopated grooves and dancehall influences. Both rely on layered, interlocking rhythms.',
    ],
    guitar:
      'Afrobeat guitar often plays a short, muted, repeating single-note pattern high on the neck. Lock into one 1-bar pattern and keep it absolutely steady.',
  },
  'C.4.31': {
    body: [
      '**Samba** is a fast Brazilian rhythm in 2/4 with a strong, syncopated drive. **Bossa nova** (late 1950s) slowed and softened samba into a gentle, jazzy style. Its guitar pattern alternates a steady bass on beats 1 and 2 (thumb) with syncopated chord plucks (fingers).',
    ],
    guitar:
      'Bossa nova is a great fingerstyle workout: thumb on the bass notes on every beat, fingers playing chord plucks on syncopated off-beats.',
    practice: ['Over Am7–D7, play your thumb on every beat and pluck the top three strings on the "&" of 1, beat 2 … then experiment with other placements.'],
  },
  'C.5.1': {
    body: [
      'A drum kit has distinct roles. The **kick** (bass drum) gives the low pulse, usually on strong beats. The **snare** gives the backbeat (2 and 4). The **hi-hat** keeps the subdivision (eighths or sixteenths). **Cymbals** (crash, ride) mark sections and add colour; **toms** play fills.',
      'Knowing these roles helps you lock in with a drummer and program drum parts.',
    ],
    guitar:
      'Listen to the kick: a rhythm guitarist often matches their strongest strums or palm-muted notes to the kick pattern.',
  },
  'C.5.2': {
    body: [
      'Three basic beats cover a huge amount of music. **Rock/pop**: kick on 1 and 3, snare on 2 and 4, eighth notes on the hi-hat. **Pop variations** add kicks on the "&" of 3. **Funk**: sixteenths on the hi-hat, syncopated kicks, and ghost notes on the snare.',
    ],
    guitar:
      'Use a drum loop or drum machine with each beat and play along: strums for rock, chopped sixteenth notes for funk.',
  },
  'C.5.3': {
    body: [
      '**Rudiments** are the basic sticking patterns drummers practise: **single strokes** (R L R L), **double strokes** (R R L L), **paradiddles** (R L R R L R L L). They build hand control and appear inside almost every beat and fill.',
    ],
    guitar:
      'Treat your picking hand like a drummer\'s hands: paradiddle-style accent patterns with alternate picking make great right-hand exercises.',
  },
  'C.5.4': {
    body: [
      'A **drum fill** is a short burst that breaks the beat, usually in the last bar (or last beat or two) of a phrase, to lead into the next section. Fills mark structure: verse to chorus, chorus to bridge.',
    ],
    guitar:
      'Guitarists play "fills" too: a short lick at the end of a 4-bar phrase while the singer pauses. Keep them in the last bar so they lead into the next section.',
  },
  'C.5.5': {
    body: [
      'In a **DAW** (digital audio workstation), drums are programmed on a grid called a **piano roll** or **step sequencer**, placing kick, snare and hats on chosen subdivisions. Vary the **velocity** (how hard each hit is) and add slight timing changes so they sound human.',
    ],
    guitar:
      'Programming a simple drum beat to practise over is more fun and more musical than a click. Start with the basic rock beat at your practice tempo.',
  },
} satisfies ExplanationMap
