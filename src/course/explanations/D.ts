import type { ExplanationMap } from '../explanations'

// Section D · Dynamics, Articulation, Ornaments & Expression
export default {
  'D.1.1': {
    body: [
      '**Dynamics** are the volume levels in music, written as Italian abbreviations: **ppp** (as soft as possible), **pp** (pianissimo, very soft), **p** (piano, soft), **mp** (mezzo-piano, moderately soft), **mf** (mezzo-forte, moderately loud), **f** (forte, loud), **ff** (fortissimo, very loud), **fff** (as loud as possible).',
      'They are relative, not exact decibel levels. Their job is to create contrast and shape: a quiet verse makes a loud chorus feel huge.',
    ],
    guitar:
      'On guitar, dynamics come from picking or strumming force, and on electric, from the volume knob too. Practise playing the same part at **p**, **mf** and **f** without changing the rhythm.',
    practice: [
      'Strum C–G–Am–F four times through: pp, then mp, then mf, then ff.',
      'Play a single-note melody, making the highest note of each phrase the loudest.',
    ],
  },
  'D.1.2': {
    body: [
      'A **crescendo** (cresc., or an opening hairpin <) means gradually get louder. A **decrescendo** or **diminuendo** (dim., or a closing hairpin >) means gradually get softer. They create a sense of growth and release, building tension toward a climax or letting it fade.',
    ],
    guitar:
      'Build a crescendo over the last bar before a chorus by strumming harder and adding more strings. On electric, roll the volume knob up slowly while you hold a chord.',
    practice: ['Strum one chord in eighth notes for 4 bars, going from very soft to very loud, then back down over the next 4.'],
  },
  'D.1.3': {
    body: [
      '**Sforzando** (sfz or sf) means a sudden, strong accent on one note or chord. **Fortepiano** (fp) means loud, then immediately soft. **Subito** means "suddenly", as in **subito piano** (suddenly soft), with no gradual change.',
      'These are dramatic effects: a sudden hit or drop that grabs the listener\'s attention.',
    ],
    guitar:
      'An "fp" on guitar: strum a hard chord, then immediately soften the following strums. Bands use subito piano to make the vocals pop out at the start of a verse.',
  },
  'D.1.4': {
    body: [
      'An **accent** (**>**) means play that note louder than the notes around it. A **strong accent** or marcato (**^**) means even more emphasis, often with a slightly shorter note. Accents shape rhythm by highlighting certain beats.',
    ],
    guitar:
      'Accents are the heart of strumming patterns: keep the hand moving evenly and simply hit some strums harder.',
    practice: ['Strum straight eighth notes and accent only the "&" of 2 and beat 4. Keep everything else soft.'],
  },
  'D.2.1': {
    body: [
      '**Staccato** (a dot over or under the note) means play the note **short and detached**, with silence after it. **Staccatissimo** (a wedge) means even shorter and sharper. The note keeps its place in time; only its length shrinks.',
    ],
    guitar:
      'On guitar, play staccato by releasing pressure with your fretting hand right after picking, or by muting with the picking hand. Staccato chords give funk and ska their bite.',
    practice: ['Play a C major scale with every note staccato, then strum short, choppy chord stabs on beats 2 and 4.'],
  },
  'D.2.2': {
    body: [
      '**Legato** means **smooth and connected**, with no gaps between notes. In notation, a **slur** (a curve over different notes) marks a legato group. It is the opposite of staccato.',
    ],
    guitar:
      'Guitar legato uses **hammer-ons, pull-offs and slides**: pick the first note, then sound the rest with the fretting hand only. It gives fast, flowing lines.',
    practice: [
      'On the G string, pick the 5th fret and hammer onto the 7th, then pull off back to 5. Repeat for 1 minute, evenly.',
      'Play a pentatonic scale with one pick per string, hammering on the second note.',
    ],
  },
  'D.2.3': {
    body: [
      '**Tenuto** (a short horizontal line over the note) means hold the note for its **full value**, sometimes with slight emphasis. It is the opposite of a staccato: don\'t cut it short.',
    ],
    guitar:
      'On guitar, keep your fretting finger pressed down until the very end of a tenuto note, and don\'t let the next note cut in early.',
  },
  'D.2.4': {
    body: [
      '**Marcato** (^) means "marked": play strongly accented, with a hard attack, often slightly separated. It is stronger than a normal accent.',
    ],
    guitar:
      'Use a downstroke with full force for marcato chords. Power-chord stabs in rock are naturally marcato.',
  },
  'D.2.5': {
    body: [
      '**Portato** or **mezzo-staccato** (dots under a slur, or tenuto lines with dots) means **slightly separated but still smooth**: halfway between legato and staccato. Each note is gently pulsed but not cut short.',
    ],
  },
  'D.3.1': {
    body: [
      '**Ornaments** are small decorations added to a note. A **trill** rapidly alternates the note with the one above it. A **mordent** quickly flicks to the note above (or below) and back once. A **turn** circles around the note: above, the note, below, the note.',
      'They are especially common in Baroque and Classical music, and in many folk and Celtic styles.',
    ],
    guitar:
      'All three are played on guitar with hammer-ons and pull-offs. A trill is a rapid string of hammer-ons and pull-offs between two frets.',
    practice: ['Trill between frets 5 and 7 on the G string for 4 beats. Then play a mordent (5-7-5) and a turn (7-5-4-5) on the same string.'],
  },
  'D.3.2': {
    body: [
      '**Grace notes** are small notes that decorate the main note. An **acciaccatura** (small note with a slash) is crushed in as fast as possible just before the main note. An **appoggiatura** (small note without a slash) leans on the main note and takes some of its time, creating a sigh-like dissonance that resolves.',
    ],
    guitar:
      'On guitar, grace notes are usually quick hammer-ons, pull-offs or slides into the main note. Blues players do this constantly, sliding from one fret below.',
  },
  'D.3.3': {
    body: [
      'A **glissando** is a slide from one note to another through all the pitches in between. **Portamento** is a smooth, gentle slide, typical of singers and violinists, that just connects two notes.',
    ],
    guitar:
      'On guitar, a slide (/ or \\ in tab) is a glissando: keep pressure on the string while moving your finger. A long "gliss" down the neck is a classic rock move.',
  },
  'D.3.4': {
    body: [
      '**Vibrato** is a regular, slight wobble in pitch that makes a held note sound alive and expressive. Singers and string players use it on long notes. Its **speed** and **width** are a big part of a player\'s individual voice.',
    ],
    guitar:
      'On guitar, vibrato is made by bending the string slightly back and forth (rock and blues), or by rocking the finger along the string (classical). A tremolo bar gives another kind. Great vibrato is one of the most recognisable things about famous guitarists.',
    practice: [
      'Fret the 7th fret of the G string with your ring finger and push the string up and down slightly in rhythm with a 60 BPM click (two wobbles per beat).',
      'Check the bottom of each wobble with the tuner: it should come back to the original pitch.',
    ],
  },
  'D.3.5': {
    body: [
      'In notation, **tremolo** means repeating a note (or alternating between two notes) very rapidly, shown by slashes through the note stem. Confusingly, the word also refers to a volume wobble effect, and the guitar\'s "tremolo arm" actually produces pitch vibrato.',
    ],
    guitar:
      '**Tremolo picking** means picking one note as fast as possible: a staple of surf rock, metal and flamenco. The amp\'s "tremolo" effect pulses the volume.',
    practice: ['Tremolo-pick the open high E string in fast, even sixteenths, then move to a melody on one string while keeping the tremolo going.'],
  },
  'D.3.6': {
    body: [
      'A **wavy vertical line** next to a chord means **arpeggiate** (roll) it: play the notes one after another quickly, usually from low to high, instead of all together. It softens a chord and adds a harp-like effect.',
    ],
    guitar:
      'On guitar, strum slowly through the chord with the pick or roll with your thumb so each note sounds separately.',
  },
  'D.3.7': {
    body: [
      'Baroque composers like Bach, Couperin and Rameau published **ornament tables** explaining exactly how to play each sign. Performers today use them to play ornaments in the historically correct way: for example, Baroque trills usually **start on the upper note**.',
    ],
  },
  'D.4.1': {
    body: [
      'Italian expression terms describe the **character** of the music, not just its volume or speed. **Dolce**: sweetly. **Cantabile**: in a singing style. **Espressivo**: expressively. **Con brio**: with spirit. **Maestoso**: majestically. **Agitato**: agitated.',
    ],
    guitar:
      'Even without notation, think of one word like this before you play a piece. It changes how you pick, how much vibrato you use and how you shape phrases.',
  },
  'D.4.2': {
    body: [
      'A **phrase** is a musical sentence, usually 2–8 bars long, ending at a natural breathing point. **Phrase marks** (long curved lines) show where it begins and ends. A **breath mark** (a comma ’) shows a short break to breathe or separate phrases.',
      'Shaping phrases, building toward a high point and relaxing at the end, is what makes melodies sound musical rather than mechanical.',
    ],
    guitar:
      'Guitarists don\'t need to breathe, but solos sound much better when they do. Leave a short gap between phrases, as if you were singing.',
  },
  'D.4.3': {
    body: [
      'A **caesura** (//, "railroad tracks") is a short, complete break in the music: everything stops briefly before continuing. A **general pause** (G.P.) is a silent bar for the whole ensemble. Both are dramatic devices.',
    ],
  },
  'D.4.4': {
    body: [
      'Guitar music has its own symbols for technique. **P.M.**: palm mute. **let ring**: let the notes sustain. **H** and **P** (or h/p): hammer-on and pull-off. **harm.** or **N.H.**: natural harmonic; **A.H.**: artificial harmonic; **P.H.**: pinch harmonic. **/** and **\\**: slide up and down. **b**: bend; **r**: release. **~**: vibrato. **x**: muted (dead) note.',
      'These appear in both tab and standard notation for guitar.',
    ],
    guitar:
      'Learn these symbols once and you can play most tabs exactly as recorded.',
    practice: [
      'Write a short 2-bar lick in tab that uses at least four symbols (P.M., h, p, b, ~). Play it from your own tab.',
    ],
  },
  'D.4.5': {
    body: [
      '**Interpretation** is everything you add beyond the written notes: tone, dynamics, timing, phrasing and emotion. Two players with the same notes can sound completely different because of their choices.',
      'Good interpretation starts with understanding the music (its style, structure and mood), then making deliberate choices to communicate it.',
    ],
    guitar:
      'Pick a short melody and play it three ways: tender, aggressive and playful. Listen to how your choices change it.',
  },
  'D.4.6': {
    body: [
      '**Historically informed performance** (HIP) tries to play music as it would have sounded in its own time, using period instruments (gut strings, natural horns, harpsichords), historical tuning and the playing styles described in old treatises. It transformed how Baroque music is played today.',
    ],
  },
} satisfies ExplanationMap
