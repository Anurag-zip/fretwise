// "Pick up the guitar": the hands-on activity at the end of every Music Theory topic,
// and the capstone activity at the end of every section. Pure data + functions, no React.
//
// A topic's tasks come from its explanation (explanations/<section>.ts) when it has its own,
// otherwise from its section's defaults below. Links come from the topic title (appLinks.ts)
// first, then from the section, so the most specific tool is always offered first.

import { appLinksFor, type AppLink } from './appLinks'

/** Deep links into the app's tools. */
export const to = {
  scales: (scale?: string, root?: string) => `/scales${query({ scale, root })}`,
  practice: (cat: string, level?: string, scale?: string) => `/practice${query({ cat, level, scale })}`,
  chords: (root?: string) => `/chords${query({ root })}`,
  tuner: () => '/tuner',
  metronome: () => '/metronome',
  solos: (tab?: 'guide' | 'jam' | 'library') => `/solos${query({ tab })}`,
}

function query(params: Record<string, string | undefined>) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) if (v) p.set(k, v)
  const s = p.toString()
  return s ? `?${s}` : ''
}

const link = {
  tuner: { label: 'Open the tuner', to: to.tuner() },
  metronome: { label: 'Open the metronome', to: to.metronome() },
  chords: { label: 'Open the chord library', to: to.chords() },
  scales: { label: 'Open the scale explorer', to: to.scales() },
  chromatic: { label: 'See every note on the neck', to: to.scales('chromatic', 'C') },
  major: { label: 'C major scale on the fretboard', to: to.scales('ionian', 'C') },
  minorPent: { label: 'A minor pentatonic on the fretboard', to: to.scales('minor-pent', 'A') },
  blues: { label: 'A blues scale on the fretboard', to: to.scales('blues', 'A') },
  warmup: { label: 'Finger warm-up exercises', to: to.practice('warmup') },
  strength: { label: 'Strength & independence drills', to: to.practice('strength') },
  legato: { label: 'Legato drills', to: to.practice('legato') },
  scaleDrills: { label: 'Scale practice drills', to: to.practice('scales') },
  speed: { label: 'Speed & picking drills', to: to.practice('speed') },
  fingerpicking: { label: 'Fingerpicking patterns', to: to.practice('fingerpicking') },
  backing: { label: 'Solo over a backing track', to: to.solos('jam') },
  licks: { label: 'Lick library', to: to.solos('library') },
} satisfies Record<string, AppLink>

export interface SectionPractice {
  /** Default tasks for a topic in this section that has none of its own. */
  tasks: string[]
  links: AppLink[]
  /** The activity shown at the end of the section page. */
  capstone: { title: string; tasks: string[] }
}

const GENERAL: SectionPractice = {
  tasks: [
    'Explain this topic out loud in two sentences, as if to a friend who plays guitar. If you get stuck, re-read the explanation above.',
    'Find one song you know that shows this idea, then play or hum the part where you hear it.',
    'Write one line in "My notes": how you could use this in your own playing or songwriting.',
  ],
  links: [link.scales, link.chords],
  capstone: {
    title: 'Section project',
    tasks: [
      'Pick the three topics in this section you found most useful and write a one-line summary of each in their notes.',
      'Find a song that uses at least one idea from this section and learn a short part of it.',
      'Record yourself playing for one minute while using that idea, then listen back.',
    ],
  },
}

export const SECTION_PRACTICE: Record<string, SectionPractice> = {
  A: {
    tasks: [
      'Tune up with the tuner, then pluck the open low E and watch the frequency the tuner shows. Now play the 12th fret on the same string: the number doubles.',
      'Play one note softly, then hard. Listen for what changes (loudness, brightness) and what stays the same (the pitch).',
      'Pick the same note near the bridge, then over the neck. Same pitch, different timbre: describe the difference in one word each.',
    ],
    links: [link.tuner],
    capstone: {
      title: 'Hear the physics',
      tasks: [
        'Play natural harmonics at the 12th, 7th, 5th and 4th frets on every string, and name the note each one gives.',
        'Tune your guitar by ear using 5th- and 7th-fret harmonics: listen for the "beating" to slow down and stop. Check yourself with the tuner afterwards.',
        'Play one chord three ways (near the bridge, over the soundhole, over the neck) and record it. Listen back for the change in tone colour.',
      ],
    },
  },
  B: {
    tasks: [
      'Name every note on the low E string from fret 0 to 12, out loud, without looking anything up. Check yourself on the fretboard.',
      'Find this topic in a real piece of music or tab, and point to it.',
      'Play the C major scale slowly and say each note name as you play it.',
    ],
    links: [link.chromatic, link.major],
    capstone: {
      title: 'Read and name it',
      tasks: [
        'Name every natural note (A–G) on all six strings up to the 12th fret. Time yourself and try to beat it tomorrow.',
        'Take a short melody in standard notation (a nursery rhyme is fine) and find it on the guitar in one position.',
        'Write the same melody out as tab, then play it from your own tab.',
      ],
    },
  },
  C: {
    tasks: [
      'Set the metronome to 60 BPM and clap the rhythm from this topic for one minute without drifting.',
      'Now play it on one muted string (or one chord) with the click, counting out loud ("1 & 2 & …").',
      'Raise the tempo by 5 BPM only when you can play it cleanly three times in a row.',
    ],
    links: [link.metronome],
    capstone: {
      title: 'Lock in with the click',
      tasks: [
        'Strum a single chord with the metronome at 70 BPM: 4 bars of quarter notes, 4 bars of eighths, 4 bars of triplets, 4 bars of sixteenths, without stopping.',
        'Set the click to beats 2 and 4 only (half the tempo, hear it as the backbeat) and keep strumming in time.',
        'Play a song you know in 3/4 and one in 6/8, and count the bars out loud as you play.',
      ],
    },
  },
  D: {
    tasks: [
      'Play a C major scale at three volumes: very soft (pp), medium (mf) and loud (ff). Keep the rhythm exactly the same.',
      'Play the scale again, first all short notes (staccato), then all smooth and connected (legato).',
      'Play a short melody you know and add one expressive touch: a slide, a bend or a crescendo.',
    ],
    links: [link.major, link.legato],
    capstone: {
      title: 'Make one phrase sing',
      tasks: [
        'Choose a 4-bar melody. Play it flat and even, then play it with dynamics, accents and a slide or vibrato on the long notes.',
        'Record both versions and listen back. Write down which choices made it sound more musical.',
      ],
    },
  },
  E: {
    tasks: [
      'From a note on the low E string, play the interval from this topic, then sing it.',
      'Find the same interval starting from a note on the A string. Notice the shape is the same (except when you cross the G→B strings).',
      'Name a song that starts with this interval, and play its first two notes.',
    ],
    links: [link.chromatic, link.major],
    capstone: {
      title: 'Interval map',
      tasks: [
        'From the root at the 5th fret of the low E string (A), play every interval from minor 2nd to octave, and name each one.',
        'Do the same from the root on the D string, adjusting by one fret when you cross onto the B string.',
        'Ask a friend (or use a random note) to play two notes, and name the interval by ear. Aim for 10 in a row.',
      ],
    },
  },
  F: {
    tasks: [
      'Play this scale slowly, up and down, in one position. Say the scale degree of each note (1, 2, ♭3 …) as you play it.',
      'Play it over a backing drone or chord and listen for which notes sound "at rest" and which want to move.',
      'Improvise a 4-bar phrase using only this scale, and end it on the root.',
    ],
    links: [link.scales, link.scaleDrills],
    capstone: {
      title: 'Scale workout',
      tasks: [
        'Play A minor pentatonic in all five positions, linking each to the next one up the neck.',
        'Play C major in groups of three (C D E, D E F, E F G …) with the metronome at 70 BPM.',
        'Pick one exotic scale from this section, find it in the scale explorer, and write a short riff with it.',
      ],
    },
  },
  G: {
    tasks: [
      'Play this mode over a drone on its root (let the open string ring, or loop a single chord).',
      'Find its "colour note", the one that makes it different from plain major or minor, and lean on it.',
      'Improvise a 4-bar phrase in this mode and end on the root.',
    ],
    links: [link.scales, link.scaleDrills],
    capstone: {
      title: 'Hear all seven modes',
      tasks: [
        'Over an open A string drone, play A Ionian, A Dorian, A Phrygian, A Lydian, A Mixolydian, A Aeolian and A Locrian, one after another.',
        'Write one word for the mood of each mode.',
        'Make a two-chord vamp for your favourite mode (for example Am7–D for Dorian) and improvise over it for two minutes.',
      ],
    },
  },
  H: {
    tasks: [
      'Pick a key and play its scale, then its I, IV and V chords.',
      'Name the sharps or flats in that key without looking, then check by playing the scale.',
      'Play a song you know and work out which key it is in.',
    ],
    links: [link.major, link.chords],
    capstone: {
      title: 'Find the key',
      tasks: [
        'Take three songs you know. For each, list the chords and work out the key (look for the chord that feels like home).',
        'Play the I–IV–V–I progression in C, G, D, A and E.',
        'Play C major, then A minor (its relative minor), and hear how the same notes can feel different.',
      ],
    },
  },
  I: {
    tasks: [
      'Build the chord from this topic from its root on the low E string, and name each note in it (root, 3rd, 5th).',
      'Play the chord in two different places on the neck.',
      'Switch between this chord and a chord you already know for one minute without stopping.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Chord builder',
      tasks: [
        'Build C major, C minor, C diminished and C augmented triads on the top three strings, and say how each differs by one note.',
        'Play the chords of C major in order (C Dm Em F G Am B°) and name each one major, minor or diminished.',
        'Play a C major triad in root position, 1st inversion and 2nd inversion, moving up the neck.',
      ],
    },
  },
  J: {
    tasks: [
      'Find this chord in the chord library and play it with the root on the 6th string, then on the 5th string.',
      'Play it next to the plain triad it is built on, and listen to the colour the extra note adds.',
      'Use it in a short progression, for example as the last chord of a ii–V–I.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Colour your chords',
      tasks: [
        'Play Cmaj7, C7, Cm7 and Cm7♭5, and name the one note that changes between each pair.',
        'Turn a simple C–Am–F–G progression into Cmaj7–Am7–Fmaj7–G7.',
        'Add a 9th to each chord of that progression and compare the two versions.',
      ],
    },
  },
  K: {
    tasks: [
      'Write the chords of a song you know in two systems: letter names (C, Am, G) and Roman numerals (I, vi, V).',
      'Look up three chord symbols from this topic in the chord library and play each one.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Read any chart',
      tasks: [
        'Write a 4-chord progression as chord symbols, Roman numerals and Nashville numbers.',
        'Transpose it to another key using only the numbers, then play both versions.',
      ],
    },
  },
  L: {
    tasks: [
      'Play the chords of C major in order and label each with its Roman numeral.',
      'Play the progression from this topic in C, then in G.',
      'Hum the root of the chord you are playing, and listen to where each chord "wants" to go next.',
    ],
    links: [link.chords, link.major],
    capstone: {
      title: 'Tonic, subdominant, dominant',
      tasks: [
        'Sort the chords of G major into tonic (I, iii, vi), subdominant (ii, IV) and dominant (V, vii°) groups.',
        'Write an 8-bar progression that goes tonic → subdominant → dominant → tonic twice, and play it.',
        'Swap one chord in each group for another from the same group, and listen to how the function stays the same.',
      ],
    },
  },
  M: {
    tasks: [
      'Play the progression from this topic in C, G and A.',
      'Strum it with the metronome at 80 BPM, one chord per bar, for 2 minutes without stopping.',
      'Find a song that uses this progression, and play along with a recording.',
    ],
    links: [link.chords, link.metronome],
    capstone: {
      title: 'Write a progression',
      tasks: [
        'Play I–V–vi–IV, ii–V–I, and 12-bar blues in the key of G.',
        'Write your own 4-bar progression that ends with a perfect cadence (V–I) and loop it.',
        'Hum or improvise a melody over your progression and record it.',
      ],
    },
  },
  N: {
    tasks: [
      'Play C–F–G–C using voicings where the top note moves by step or stays the same.',
      'Play the same progression with big jumps on the top string, and compare how smooth each version sounds.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Smooth voice leading',
      tasks: [
        'Play a ii–V–I (Dm7–G7–Cmaj7) using only the top four strings, moving each voice as little as possible.',
        'Find the "guide tones" (3rd and 7th) of each chord and play only those two notes through the progression.',
      ],
    },
  },
  O: {
    tasks: [
      'Play a slow melody on the high strings while letting an open bass string ring underneath.',
      'Write a second line that moves in the opposite direction to the first, one note against one note.',
    ],
    links: [link.fingerpicking],
    capstone: {
      title: 'Two voices on one guitar',
      tasks: [
        'Play a simple bass line with your thumb and a melody with your fingers at the same time.',
        'Write 8 notes of melody and add a second line below it in contrary motion, using only 3rds, 6ths, 5ths and octaves.',
      ],
    },
  },
  P: {
    tasks: [
      'Hold a C chord and play a melody that steps between chord tones using passing and neighbour notes.',
      'Play the melody again and point out which notes are chord tones and which are embellishments.',
    ],
    links: [link.major, link.chords],
    capstone: {
      title: 'Decorate a melody',
      tasks: [
        'Take a melody made only of chord tones and add one passing note, one neighbour note and one suspension.',
        'Play the plain and the decorated versions, and record both.',
      ],
    },
  },
  Q: {
    tasks: [
      'Play a diatonic progression in C, then replace one chord with the chromatic chord from this topic.',
      'Listen for the moment the "outside" note appears, and find it on the fretboard.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Borrow and substitute',
      tasks: [
        'Play C–Am–Dm–G7–C, then add a secondary dominant (A7) before Dm.',
        'Borrow Fm from C minor in a C major progression (C–F–Fm–C) and describe how it feels.',
        'Swap G7 for D♭7 (tritone substitution) and listen to the bass move by half step.',
      ],
    },
  },
  R: {
    tasks: [
      'Play a progression in C that moves to G through a pivot chord, and stay in G for 4 bars.',
      'Find a song that changes key, and note where it happens.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Change key',
      tasks: [
        'Write an 8-bar progression in C that modulates to G using a pivot chord (Am or Em).',
        'Play a chorus of a song, then repeat it one whole step higher (a "truck driver" key change).',
      ],
    },
  },
  S: {
    tasks: [
      'Make up a short motif (3–5 notes) using the major or minor pentatonic scale.',
      'Repeat it, then change it once: move it up a step, change its rhythm, or turn it upside down.',
    ],
    links: [link.minorPent, link.major],
    capstone: {
      title: 'Write a melody',
      tasks: [
        'Write a 4-bar question phrase and a 4-bar answer phrase built from the same motif.',
        'Make the question end on a note that is not the root, and the answer end on the root.',
        'Record it on guitar, then sing it back.',
      ],
    },
  },
  T: {
    tasks: [
      'Listen to a song you like and write down its form with letters (A, B, A …) or section names (verse, chorus).',
      'Count how many bars each section lasts.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Map a song',
      tasks: [
        'Map the full form of three songs: intro, verse, pre-chorus, chorus, bridge, outro.',
        'Write your own song skeleton (verse and chorus progressions) in verse–chorus form and play it start to finish.',
      ],
    },
  },
  U: {
    tasks: [
      'Play the same chord progression as a full strum, as arpeggios, and as just root notes. Listen to how the texture changes.',
      'Play a chord on the top three strings only, then on the bottom three, and compare.',
    ],
    links: [link.chords, link.fingerpicking],
    capstone: {
      title: 'Arrange for one guitar',
      tasks: [
        'Arrange a 4-chord progression with three textures: strummed, fingerpicked, and single-note riff.',
        'If you can multitrack, record two guitar parts that stay out of each other\'s range.',
      ],
    },
  },
  V: {
    tasks: [
      'Play a ii–V–I in C (Dm7–G7–Cmaj7) using shell voicings (root, 3rd, 7th).',
      'Improvise over it using only chord tones, then add one approach note before each chord tone.',
      'Play along with a swing backing track and focus on the feel.',
    ],
    links: [link.chords, { label: 'Bebop dominant scale', to: to.scales('bebop-dominant', 'G') }],
    capstone: {
      title: 'Jazz starter kit',
      tasks: [
        'Learn shell voicings for maj7, 7 and m7 with the root on the 6th and 5th strings.',
        'Play the ii–V–I in all 12 keys around the circle of fifths.',
        'Learn the head (melody) of one jazz standard and comp its chords.',
      ],
    },
  },
  W: {
    tasks: [
      'Play a 12-bar blues in A with the metronome at 80 BPM using a shuffle rhythm.',
      'Improvise over it with the A minor pentatonic, then the blues scale.',
    ],
    links: [link.blues, link.minorPent, link.metronome],
    capstone: {
      title: 'Play the blues',
      tasks: [
        'Play a full 12-bar blues in E and in A with dominant 7th chords and a shuffle feel.',
        'Solo over it for three choruses: minor pentatonic, then blues scale, then mix in the major 3rd.',
        'Add a turnaround in the last two bars.',
      ],
    },
  },
  X: {
    tasks: [
      'Play the riff or progression from this topic with power chords, then with full chords.',
      'Palm-mute it, then let it ring, and compare.',
      'Play along with a song in this style.',
    ],
    links: [link.chords, link.minorPent, link.speed],
    capstone: {
      title: 'Write a riff',
      tasks: [
        'Write a 2-bar riff with power chords and the minor pentatonic scale.',
        'Turn it into a verse and chorus with a different progression for each.',
        'Record it with a click at a tempo you can play cleanly.',
      ],
    },
  },
  Y: {
    tasks: [
      'Play a whole-tone scale and a chromatic scale, and describe how they sound with no clear key.',
      'Make a short phrase that avoids sounding like any major or minor key.',
    ],
    links: [{ label: 'Whole-tone scale', to: to.scales('whole-tone', 'C') }, link.chromatic],
    capstone: {
      title: 'Beyond keys',
      tasks: [
        'Write a 12-note row (each note once) and play it on the guitar.',
        'Play it backwards and upside down, and use one version as the basis of a short piece.',
      ],
    },
  },
  Z: {
    tasks: [
      'Tune your guitar with the tuner, then play a G major chord and an E major chord. Listen for any chord that sounds slightly "off".',
      'Try a slight bend on the out-of-tune note to hear how small pitch changes affect the sound.',
    ],
    links: [link.tuner],
    capstone: {
      title: 'Listen to tuning',
      tasks: [
        'Tune by ear using harmonics, then check with the tuner: how far off were you, in cents?',
        'Try an alternate tuning (Drop D or DADGAD) and write a short riff in it.',
      ],
    },
  },
  AA: {
    tasks: [
      'Let an open string ring as a drone (Sa) and play the notes of this raga or concept slowly above it.',
      'Sing "Sa Re Ga Ma Pa Dha Ni Sa" while playing the major scale from the same root.',
    ],
    links: [link.major, { label: 'Double harmonic (Raag Bhairav\'s notes)', to: to.scales('double-harmonic', 'E') }],
    capstone: {
      title: 'Raga on the guitar',
      tasks: [
        'Choose a raga, find its notes over an E or A drone, and play its ascending (aroha) and descending (avaroha) forms.',
        'Improvise for 3 minutes using slides (meend) between notes instead of picking each one.',
      ],
    },
  },
  AB: {
    tasks: [
      'Find a scale from this tradition in the scale explorer, or build it on the fretboard yourself.',
      'Listen to a recording from this tradition and play along with the scale you found.',
    ],
    links: [link.scales],
    capstone: {
      title: 'Around the world',
      tasks: [
        'Learn one scale from three different traditions (for example Hirajoshi, Phrygian dominant and a pentatonic).',
        'Write a short melody in each one.',
      ],
    },
  },
  AC: GENERAL,
  AD: {
    tasks: [
      'Choose a song and label each chord with its Roman numeral and function.',
      'Mark where the cadences fall and what kind they are.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Analyse a song',
      tasks: [
        'Analyse a full song: form, key, chords in Roman numerals, cadences and any borrowed chords.',
        'Write a one-paragraph summary of what makes it work.',
      ],
    },
  },
  AE: {
    tasks: [
      'Play two notes and sing them back. Then name the interval before you check on the fretboard.',
      'Play a simple melody you know by ear, starting on the open G string.',
      'Do 5 minutes of ear practice like this every day this week.',
    ],
    links: [link.chromatic, link.tuner],
    capstone: {
      title: 'Ear check',
      tasks: [
        'Name 10 random intervals in a row by ear.',
        'Tell major, minor, diminished and augmented chords apart by ear.',
        'Transcribe the first 4 bars of a melody you like and play it.',
      ],
    },
  },
  AF: {
    tasks: [
      'Write a 4-chord progression and hum a melody over it.',
      'Record the idea on your phone so you do not lose it.',
    ],
    links: [link.chords, link.metronome],
    capstone: {
      title: 'Write a song',
      tasks: [
        'Write a verse and a chorus with different progressions and melodies.',
        'Add lyrics to one section, even if they are rough.',
        'Record a full demo on guitar and voice.',
      ],
    },
  },
  AG: {
    tasks: [
      'Loop a chord or backing track and improvise with the scale from this topic for 3 minutes.',
      'Limit yourself to three notes, and focus on rhythm and phrasing.',
      'Record the improvisation and pick your favourite 2-bar idea from it.',
    ],
    links: [link.backing, link.minorPent, link.blues, link.licks],
    capstone: {
      title: 'Tell a story with a solo',
      tasks: [
        'Improvise for 12 bars using a single motif: state it, repeat it, change it.',
        'Target the 3rd of each chord on beat 1 of every bar.',
        'Record a 2-minute solo and write down one thing to improve.',
      ],
    },
  },
  AH: {
    tasks: [
      'Tune up with the tuner, then do 5 minutes of finger warm-ups.',
      'Check your posture: guitar close to your body, fretting thumb behind the neck, shoulders relaxed.',
    ],
    links: [link.tuner, link.warmup],
    capstone: {
      title: 'Daily setup routine',
      tasks: [
        'Tune all six strings by ear, then check them with the tuner.',
        'Play the chromatic warm-up (1-2-3-4 on each string) at 60 BPM, up and down.',
        'Change between G, C and D chords for one minute, and count how many clean changes you make.',
      ],
    },
  },
  AI: {
    tasks: [
      'Name every note on the low E and A strings up to the 12th fret.',
      'Find the same note (for example C) in as many places on the neck as you can in one minute.',
    ],
    links: [link.chromatic, link.major],
    capstone: {
      title: 'Know your neck',
      tasks: [
        'Find every C on the neck in under 30 seconds. Then every G, then every F♯.',
        'Play C major in five CAGED positions, linking them up the neck.',
        'Play the octave shape from every note on the 6th and 5th strings.',
      ],
    },
  },
  AJ: {
    tasks: [
      'Play this chord shape in two keys by moving it up the neck.',
      'Switch between it and a chord you know well for one minute, counting clean changes.',
    ],
    links: [link.chords],
    capstone: {
      title: 'Chord vocabulary',
      tasks: [
        'Play all open chords (C A G E D, Am Em Dm) cleanly, with every string ringing.',
        'Play E-shape and A-shape barre chords for every major and minor chord in the key of G.',
        'Play a song using only barre chords.',
      ],
    },
  },
  AK: {
    tasks: [
      'Play this scale pattern up and down with alternate picking at 60 BPM.',
      'Connect it to the next pattern up the neck.',
    ],
    links: [link.minorPent, link.major, link.scaleDrills],
    capstone: {
      title: 'Scale systems',
      tasks: [
        'Play the five pentatonic boxes in A, linked one after another.',
        'Play C major using the 3-notes-per-string system across the neck.',
        'Improvise over one chord and move through at least three positions.',
      ],
    },
  },
  AL: {
    tasks: [
      'Run the picking exercise below at a slow tempo with the metronome. Keep your picking motion small and relaxed.',
      'Speed up by 5 BPM only after three clean repetitions.',
    ],
    links: [link.speed, link.metronome],
    capstone: {
      title: 'Picking workout',
      tasks: [
        'Alternate-pick a chromatic run at 80 BPM in sixteenth notes.',
        'Play a string-skipping pattern and an economy-picking run.',
        'Write down your clean top speed so you can track it next week.',
      ],
    },
  },
  AM: {
    tasks: [
      'Practise this technique on one string at a slow tempo, aiming for clean, even notes.',
      'Use it in a short lick with the minor pentatonic scale.',
    ],
    links: [link.legato, link.licks, link.minorPent],
    capstone: {
      title: 'Expressive lead playing',
      tasks: [
        'Play a lick that uses a bend, a slide, a hammer-on, a pull-off and vibrato.',
        'Check your bends with the tuner: is the bent note exactly in tune?',
        'Record a slow blues solo focused on making each note sing.',
      ],
    },
  },
  AN: {
    tasks: [
      'Strum the pattern from this topic on one chord with the metronome at 70 BPM.',
      'Keep your strumming hand moving down and up all the time, even when you skip a strum.',
    ],
    links: [link.metronome, link.chords],
    capstone: {
      title: 'Groove workout',
      tasks: [
        'Play the same progression with three strumming patterns: straight eighths, a pop pattern (D-DU-UDU), and a swing feel.',
        'Add muted "chucks" on beats 2 and 4.',
        'Play along with a recording for a full song without stopping.',
      ],
    },
  },
  AO: {
    tasks: [
      'Practise the pattern from this topic slowly on a C chord: thumb (p) on the bass strings, fingers (i m a) on the top three.',
      'Keep the thumb steady while the fingers play, then change chords.',
    ],
    links: [link.fingerpicking],
    capstone: {
      title: 'Fingerstyle piece',
      tasks: [
        'Play Travis picking over C–Am–F–G with a steady alternating bass.',
        'Learn a short fingerstyle piece or arrangement of a song you like.',
      ],
    },
  },
  AP: {
    tasks: [
      'Listen to three songs in this style and note the typical chords, rhythm and scale.',
      'Play a progression and a short lick in this style.',
    ],
    links: [link.chords, link.minorPent],
    capstone: {
      title: 'Style study',
      tasks: [
        'Learn one signature riff or progression from the style.',
        'Write your own 8-bar piece that uses its typical rhythm and scale.',
      ],
    },
  },
  AQ: {
    tasks: [
      'Read the tab or notation symbol from this topic in a real song and play that part.',
      'Write a short lick in tab using the symbol, then play it from your own tab.',
    ],
    links: [link.chromatic],
    capstone: {
      title: 'Tab fluency',
      tasks: [
        'Learn a full song from tab, including its bends, slides and rhythm.',
        'Write out one of your own riffs as tab so someone else could play it.',
      ],
    },
  },
  AR: {
    tasks: [
      'Play the same riff with different tone settings (or pickup positions) and describe the difference.',
      'Record a short clip with each setting and compare them.',
    ],
    links: [link.tuner],
    capstone: {
      title: 'Dial in your tone',
      tasks: [
        'Make three presets: clean, crunch and lead. Play the same riff through each.',
        'Write down your settings so you can come back to them.',
      ],
    },
  },
  AS: {
    tasks: [
      'Plan a 20-minute practice session: 5 minutes warm-up, 10 minutes on one goal, 5 minutes playing for fun.',
      'Write today\'s goal in your notes and tick it off when done.',
    ],
    links: [link.warmup, link.metronome],
    capstone: {
      title: 'Your practice plan',
      tasks: [
        'Write a weekly plan with technique, theory, repertoire and ear training slots.',
        'Follow it for 7 days and log your BPM and progress each day.',
        'Record a short video at the start and end of the week and compare.',
      ],
    },
  },
  AT: {
    tasks: [
      'Record yourself playing for 30 seconds using a phone or DAW.',
      'Listen back and note one thing about your timing and one about your tone.',
    ],
    links: [link.metronome, link.tuner],
    capstone: {
      title: 'Make a demo',
      tasks: [
        'Record a rhythm part to a click, then add a lead part on a second track.',
        'Balance the two tracks and export a finished demo.',
      ],
    },
  },
  AU: {
    tasks: [
      'Play a chord and sing its root note, then its 3rd and its 5th.',
      'Strum a simple song and sing the melody at the same time, slowly.',
    ],
    links: [link.tuner, link.chords],
    capstone: {
      title: 'Sing and play',
      tasks: [
        'Learn one song all the way through, singing and playing at the same time.',
        'Find a key that suits your voice, and use a capo to play it with the same shapes.',
      ],
    },
  },
  AV: GENERAL,
}

export const sectionPractice = (sectionId: string): SectionPractice => SECTION_PRACTICE[sectionId] ?? GENERAL

export interface PracticeActivity {
  tasks: string[]
  links: AppLink[]
}

/**
 * The hands-on activity for a topic: its own tasks if it has them, otherwise its
 * section's; links from the title first, then the section's, without duplicates.
 */
export function practiceFor(topic: { title: string }, sectionId: string, ownTasks?: string[], ownLinks: AppLink[] = []): PracticeActivity {
  const section = sectionPractice(sectionId)
  const links: AppLink[] = []
  for (const l of [...ownLinks, ...appLinksFor(topic.title), ...section.links]) if (!links.some((x) => x.to === l.to)) links.push(l)
  // a topic's own links all show; the automatic ones fill up to four
  return { tasks: ownTasks?.length ? ownTasks : section.tasks, links: links.slice(0, Math.max(4, ownLinks.length)) }
}
