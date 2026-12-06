import type { ExplanationMap } from '../explanations'

// Section AM · Guitar: Fretting-Hand Techniques & Expression
export default {
  'AM.1.1': {
    body: [
      'A **hammer-on** (h) sounds a higher note by bringing a fretting finger down firmly onto the string **without picking**. Pick the first note, then "hammer" the next one. It produces a smooth, connected sound and is the foundation of legato playing.',
    ],
    guitar:
      'Hammer with the fingertip, close to the fret, with enough force to make the note ring as loud as the picked one.',
    practice: [
      'Pick the 5th fret of the G string and hammer onto the 7th. Repeat 20 times, aiming for equal volume.',
      'Try hammers with every finger pair: 1–2, 1–3, 1–4, 2–4, 3–4.',
    ],
  },
  'AM.1.2': {
    body: [
      'A **pull-off** (p) sounds a lower note by **plucking the string with the fretting finger** as you remove it, with the lower note already fretted (or an open string). It is the opposite of a hammer-on and, combined with it, allows smooth, fast legato phrases.',
    ],
    guitar:
      'Pull slightly downward (toward the floor) as you release, so the finger plucks the string instead of just lifting off.',
    practice: [
      'Fret frets 5 and 7 on the G string, pick 7, and pull off to 5. Repeat 20 times.',
      'Pull off to an open string: 3 → 0 on the high E.',
    ],
  },
  'AM.1.3': {
    body: [
      '**Legato** on guitar means playing many notes from one pick attack, using hammer-ons, pull-offs and slides. It sounds smooth and flowing (Joe Satriani, Allan Holdsworth). The challenge is keeping each note **equally loud** and in time.',
    ],
    guitar:
      'Fretwise\'s legato drills build the strength and accuracy you need.',
    practice: [
      'Play a 3-note-per-string scale with one pick per string, hammering ascending and pulling off descending.',
      'Practise with a metronome, making the hammered notes as loud as the picked note.',
    ],
  },
  'AM.1.4': {
    body: [
      'A **trill** (tr) is a rapid alternation between two notes, played on guitar with continuous hammer-ons and pull-offs. It is an ornament in classical music and a powerful effect in rock solos (Eddie Van Halen).',
    ],
    guitar:
      'Keep the first finger planted and hammer and pull with another finger as fast and evenly as you can.',
    practice: ['Trill between frets 7 and 9 on the G string for 4 beats, then between 7 and 10.'],
  },
  'AM.1.5': {
    body: [
      'A **slide** moves a fretted note along the string to another fret while keeping pressure. In a **legato slide**, only the first note is picked. In a **shift slide**, both notes are picked. Slides "into" a note from nowhere (from below or above) add expression.',
    ],
    guitar:
      'Keep firm pressure as you slide, or the note dies. Aim to land exactly on the target fret.',
    practice: [
      'Pick the 5th fret of the B string and slide to 7, then back to 5 (legato).',
      'Play a melody on one string, using slides to move between notes.',
    ],
  },
  'AM.1.6': {
    body: [
      '**String bending** pushes (or pulls) the string sideways to raise the pitch. A **half-step** bend raises it one fret, **whole-step** two frets, **1½ steps** three frets. A **pre-bend** bends the string before picking; a **release** lets it back down to the original pitch.',
      'Bends are the most vocal technique on the guitar, essential in blues and rock.',
    ],
    guitar:
      'Use three fingers together (ring finger supported by middle and index) and push with the wrist, not just the fingers.',
    practice: [
      'Play the 9th fret of the G string (E), then bend the 7th fret (D) up a whole step to match it.',
      'Bend the 8th fret of the B string (G) up a whole step to A (10th fret), then release.',
    ],
  },
  'AM.1.7': {
    body: [
      'A bend is only effective if it reaches the **right pitch**. Out-of-tune bends are one of the most common problems in lead guitar. Train by comparing: play the target note at the higher fret, then bend up to match it. A tuner can confirm your accuracy.',
    ],
    guitar:
      'Use Fretwise\'s tuner: bend and hold, and watch the needle reach the target note.',
    practice: [
      'Bend the 7th fret of the G string a whole step and hold it while watching the tuner: it should read E.',
      'Bend half-step, whole-step and 1½-step bends on the B string, checking each with the tuner.',
    ],
  },
  'AM.1.8': {
    body: [
      'In a **unison bend**, you bend a lower string up to match a note held on a higher string (e.g. bend the 7th fret of the G string up to the 5th fret of the B string, both E). The two notes start apart and merge into one, giving a powerful, crying sound. **Double-stop bends** bend two strings at once.',
    ],
    guitar:
      'Listen for the "beating" disappearing as the bent note reaches the held one.',
    practice: ['Play the 5th fret of the B string (E) together with the 7th fret of the G string, and bend the G string up until they match.'],
  },
  'AM.1.9': {
    body: [
      'An **oblique bend** bends one note while another note stays still, imitating a pedal steel guitar. For example, hold a note on the high E string while bending a note on the B string up into a chord tone. It is a country and Americana signature.',
    ],
  },
  'AM.1.10': {
    body: [
      '**Vibrato** gives a held note life by repeatedly varying its pitch. **Finger/wrist vibrato** (rock and blues) bends the string slightly and releases it, pivoting from the wrist. **Classical vibrato** rocks the fingertip along the string (parallel to it), giving a subtler effect. Speed and width are part of a player\'s personal voice.',
    ],
    guitar:
      'Practise vibrato in time with a metronome (e.g. 2 or 4 pulses per beat) to make it even and controlled.',
    practice: [
      'Hold the 7th fret of the G string and apply vibrato in eighth notes at 60 BPM, then sixteenth notes.',
      'Add vibrato to the end of every phrase in a short pentatonic solo.',
    ],
  },
  'AM.1.11': {
    body: [
      '**Two-hand tapping** uses a finger of the picking hand to hammer onto the fretboard, often combined with pull-offs and hammer-ons from the fretting hand. It allows wide, fast arpeggios that are impossible otherwise, made famous by Eddie Van Halen ("Eruption").',
    ],
    guitar:
      'Fret the 5th and 8th frets of the B string. Tap the 12th fret with a picking-hand finger, pull off to 8, pull off to 5, hammer back to 8, and tap again: an E minor arpeggio (B–G–E).',
  },
  'AM.1.12': {
    body: [
      'A **natural harmonic** sounds a bell-like overtone when you touch the string lightly (without pressing) directly above certain frets: 12, 7, 5, 4 and more. They are used for tuning, chiming intros and special effects.',
    ],
    guitar:
      'Touch the string directly over the fret wire, pick firmly, and remove your finger right after.',
    practice: ['Play the 12th-, 7th- and 5th-fret harmonics on all strings, then make a short melody from them.'],
  },
  'AM.1.13': {
    body: [
      '**Artificial harmonics** produce harmonics from fretted notes: fret a note, then touch the string lightly **12 frets higher** with the picking hand\'s index finger and pluck it with the thumb or ring finger. **Tapped harmonics** are made by tapping sharply 12 frets above a fretted note.',
    ],
  },
  'AM.1.14': {
    body: [
      '**Fret-hand muting** silences unwanted strings with the fretting hand: the tip of the fretting finger touches the string below it, and the underside of the finger lightly mutes the strings above. Lifting pressure slightly from a fretted note mutes it instantly. It is essential with distortion.',
    ],
    guitar:
      'When playing a note on the G string, let the tip of your finger lightly touch the D string and the flat part touch the B and E strings.',
    practice: ['Play a pentatonic lick with high gain and focus on silencing every unplayed string with the fretting hand.'],
  },
  'AM.1.15': {
    body: [
      '**Raking** drags the pick across muted strings leading into a target note, producing a percussive "rake" before the note sounds. Blues and rock players (Stevie Ray Vaughan, Albert King) use it to add attack and drama.',
    ],
    guitar:
      'Mute the B and G strings with your fretting hand and rake across them into a note on the high E string.',
  },
  'AM.1.16': {
    body: [
      '**Slide guitar** uses a glass or metal tube (**bottleneck**) worn on a finger, gliding along the strings without pressing them to the frets. Pitch is determined by the position of the slide directly **above** the fret wire. It is often played in open tunings and gives a vocal, wailing sound (Duane Allman, Derek Trucks, Elmore James).',
    ],
    guitar:
      'Rest the slide lightly on the strings, right above the fret wire, and mute behind it with the fingers behind the slide.',
  },
  'AM.1.17': {
    body: [
      'A **whammy bar** (tremolo arm) changes the pitch of all the strings by moving the bridge. Techniques: **dive bombs** (pushing the bar down for a dramatic pitch drop), **flutter** (flicking the bar so it vibrates), **dips** (quick down-and-back), and smooth vibrato.',
    ],
  },
  'AM.1.18': {
    body: [
      '**Volume swells** remove the pick attack by starting with the volume knob (or a volume pedal) at zero, picking the note, and rolling the volume up. The note "fades in" like a violin or a pad. Combined with delay and reverb, swells create ambient textures.',
    ],
    guitar:
      'Curl your little finger around the volume knob, pick, then roll it up smoothly.',
  },
  'AM.1.19': {
    body: [
      '**Dead notes** (x in tab) are muted, pitchless strums or picks: the fretting hand rests on the strings without pressing them down. They add rhythm and percussion, essential in funk ("chucks"), reggae, and between chord changes in rock.',
    ],
    guitar:
      'Relax the fretting hand pressure from a chord without lifting the fingers off: strum, and you get a perfect "chuck".',
    practice: ['Strum eighth notes on an E9 chord, releasing pressure on beats 2 and 4 to make dead-note "chucks".'],
  },
  'AM.1.20': {
    body: [
      '**Spider** and **finger-independence** exercises train each finger to move separately and precisely. The classic spider walk places pairs of fingers on alternating strings (fingers 1 and 3, then 2 and 4) while moving across the neck. Permutations of 1-2-3-4 (like 1-3-2-4, 1-4-2-3) build control.',
    ],
    guitar:
      'Fretwise\'s strength & independence drills include graded versions of these exercises.',
    practice: [
      'Do the spider walk across all six strings and back, at 60 BPM.',
      'Play the permutations 1-3-2-4 and 4-2-3-1 on each string.',
    ],
  },
  'AM.1.21': {
    body: [
      '**Thumb-over fretting** uses the fretting-hand thumb over the top of the neck to fret bass notes on the low E string (and sometimes the A string). It gives a firm grip for bends and vibrato and allows chord voicings with a bass note, as used by Hendrix, John Mayer and many blues players.',
    ],
  },
  'AM.1.22': {
    body: [
      '**Cross-string legato** links notes on different strings without picking, by hammering onto a new string ("hammer-on from nowhere"). It allows long, flowing legato lines across the whole fretboard (Allan Holdsworth, Joe Satriani).',
    ],
  },
  'AM.1.23': {
    body: [
      '**Campanella** ("little bells") is a fingering technique where consecutive scale notes are played on different strings, often using open strings, so they **ring over each other** like a harp or bells. It is used in Baroque guitar, classical music and modern fingerstyle.',
    ],
    guitar:
      'Play a scale fragment where each note is on a different string, letting them all ring.',
  },
  'AM.1.24': {
    body: [
      '**Behind-the-nut bends** press down on the string between the nut and the tuning peg to raise the pitch of an open string. It creates pedal-steel-like effects, used by players like Jeff Beck.',
    ],
  },
} satisfies ExplanationMap
