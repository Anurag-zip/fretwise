import type { ExplanationMap } from '../explanations'

// Section AL · Guitar: Picking-Hand Techniques
export default {
  'AL.1.1': {
    body: [
      'A **downstroke** (⊓) moves the pick toward the floor; an **upstroke** (V) moves it toward the ceiling. Downstrokes sound heavier and more accented; upstrokes are lighter. Tab and notation use the ⊓ and V symbols to show which to play.',
      'All-downstroke riffs (Metallica, punk) sound aggressive and even; mixing both directions allows much faster playing.',
    ],
    guitar:
      'Keep the motion small and from the wrist. Practise making up- and downstrokes sound equally loud.',
    practice: [
      'Play eighth notes on the open low E: all downstrokes at 120 BPM, then alternating down-up.',
      'Accent only the upstrokes for one bar, then only the downstrokes.',
    ],
  },
  'AL.1.2': {
    body: [
      '**Alternate picking** strictly alternates down and up strokes, whatever the string. It gives an even, consistent rhythm, since downstrokes land on the beat and upstrokes on the off-beats, and it is the foundation of fast single-note playing in rock, metal, jazz and bluegrass.',
      'The hard part is crossing strings cleanly; practise scales and patterns slowly with a metronome.',
    ],
    guitar:
      'Fretwise\'s speed drills are built around alternate picking at graded tempos.',
    practice: [
      'Play the chromatic 1-2-3-4 pattern across all strings with strict alternate picking at 60 BPM.',
      'Play a pentatonic box in sixteenth notes, keeping the down-up pattern unbroken.',
    ],
  },
  'AL.1.3': {
    body: [
      '**Economy picking** uses alternate picking on a single string, but when crossing to the next string in the same direction, it continues the stroke (a mini "sweep"). This saves motion, especially in 3-notes-per-string scales. Frank Gambale and Yngwie Malmsteen are famous for it.',
    ],
    guitar:
      'On a 3NPS scale ascending: down-up-down on one string, then down again as you cross to the next string.',
  },
  'AL.1.4': {
    body: [
      '**Sweep picking** plays arpeggios with one note per string by dragging the pick across the strings in a single smooth stroke, like a slow strum where each note is separate. The fretting hand must lift each note right after it is played to keep notes from ringing together.',
      'It is the technique behind the fast arpeggio runs of neoclassical and metal guitarists.',
    ],
    guitar:
      'Start with 3-string shapes, extremely slowly, focusing on muting so it never sounds like a strummed chord.',
    practice: ['Sweep a 3-string A minor arpeggio (G string 14, B string 13, E string 12) up with one downstroke and down with one upstroke, very slowly.'],
  },
  'AL.1.5': {
    body: [
      '**Hybrid picking** uses the pick (held between thumb and index) together with the **middle and ring fingers**. It lets you play non-adjacent strings at once, pluck chords like a fingerpicker while still using a pick, and play fast string-skipping licks. It is the core of country and modern rock technique.',
    ],
    guitar:
      'Pick a bass note with the pick and pluck a double stop on the B and E strings with your middle and ring fingers.',
    practice: ['Over a C chord, alternate: pick the A string (C), then pluck the G and B strings with fingers, at 70 BPM.'],
  },
  'AL.1.6': {
    body: [
      '**Crosspicking** plays rolling, arpeggio-like patterns across three strings with a pick, often in groups of three over a 4/4 beat, imitating a banjo roll. It is a bluegrass flatpicking technique (Clarence White, Tony Rice).',
    ],
  },
  'AL.1.7': {
    body: [
      '**String skipping** jumps over one or more strings between notes. It creates wide intervals and unusual, angular melodies (Paul Gilbert, Eric Johnson). It is technically challenging: the pick must travel further, and muting gets harder.',
    ],
    guitar:
      'Play a major arpeggio using only the D and B strings (skipping the G).',
  },
  'AL.1.8': {
    body: [
      '**Tremolo picking** rapidly alternate-picks a single note (or line) as fast as possible to create a sustained, shimmering sound. It is used in surf rock ("Misirlou"), black metal and classical guitar pieces.',
    ],
    guitar:
      'Keep the motion tiny, from the wrist, with a loose grip. Tension kills speed.',
    practice: ['Tremolo-pick the 5th fret of the B string for 8 beats, then move along a melody on that string while keeping the tremolo even.'],
  },
  'AL.1.9': {
    body: [
      '**Palm muting** (P.M.) rests the edge of your picking hand lightly on the strings right next to the bridge. Notes still sound, but shorter and darker with a percussive "chug". It is essential for rock and metal rhythm, and it also controls the sound in clean and acoustic playing.',
    ],
    guitar:
      'Move your palm closer to the neck for a heavier mute, closer to the bridge for a lighter one.',
    practice: [
      'Palm-mute eighth notes on an E5 power chord at 100 BPM.',
      'Alternate 2 beats palm-muted and 2 beats open, keeping the rhythm even.',
    ],
  },
  'AL.1.10': {
    body: [
      '**Pick slanting** tilts the pick so it naturally "escapes" above the strings at the end of either the downstroke (**downward pick slant**, upstrokes escape) or the upstroke (**upward pick slant**, downstrokes escape). Matching the slant to the phrase lets you cross strings without hitting the next string, which is the key to fast, clean picking. Troy Grady\'s research popularised this analysis.',
    ],
  },
  'AL.1.11': {
    body: [
      'The **angle** of the pick to the string and how much of the pick hits it change your tone and attack. A flat pick gives a fuller, louder note; an angled pick glides more easily and sounds smoother. Picking harder or softer, closer to the bridge or neck, are all part of your picking-hand "voice".',
    ],
    guitar:
      'Play the same note with the pick flat, then angled 30°, and listen to the difference in brightness and attack.',
  },
  'AL.1.12': {
    body: [
      'A **pinch harmonic** (artificial harmonic) is made by catching the string with the side of the thumb just after the pick strikes it. It produces a squealing high overtone, the signature of Billy Gibbons and Zakk Wylde. Where you pick along the string decides which harmonic sounds.',
    ],
    guitar:
      'Choke up on the pick so very little shows, use some distortion, and try picking around the neck pickup while letting your thumb brush the string.',
    practice: ['With distortion, play the 7th fret of the G string and try to make it squeal with a pinch harmonic. Move your picking position slightly until it pops out.'],
  },
  'AL.1.13': {
    body: [
      'In classical and fingerstyle playing, a **rest stroke** (apoyando) plucks the string and comes to rest on the next string, producing a fuller, louder tone ideal for melodies. A **free stroke** (tirando) plucks and moves away without touching the neighbouring string, needed for arpeggios and chords.',
    ],
  },
  'AL.1.14': {
    body: [
      '**Chicken pickin\'** is a country technique that mixes pick and fingers with **muted, snapped notes**: the fingers pluck and "snap" the string against the fretboard, or the fretting hand half-mutes notes, giving a clucking, percussive sound. Brent Mason, Albert Lee and Brad Paisley are masters of it.',
    ],
  },
  'AL.1.15': {
    body: [
      '**Burst practice** builds speed by playing a short fragment (4–6 notes) as fast as possible, then stopping and relaxing, rather than holding a fast tempo for a long time. The bursts train fast motion without tension; gradually lengthen them.',
    ],
    guitar:
      'Play one beat of fast sixteenth notes, then rest for a beat, repeatedly.',
  },
  'AL.1.16': {
    body: [
      'A **gallop** rhythm groups notes as eighth + two sixteenths (or the reverse), giving a galloping horse feel. It is the signature rhythm of Iron Maiden and much classic metal, played palm-muted with a down-down-up or down-up-down picking pattern.',
    ],
    guitar:
      'Palm-mute the open low E: "da-da-dum, da-da-dum" (two sixteenths, one eighth).',
    practice: ['Play a gallop on the open low E at 90 BPM, then move it through E5–G5–A5.'],
  },
  'AL.1.17': {
    body: [
      'In **fingerpicking**, the **thumb** usually plays the bass strings (4–6) while the **fingers** play the treble strings: index on G, middle on B, ring on E. The key skill is **thumb independence**: keeping a steady thumb pattern while the fingers play other rhythms.',
    ],
    guitar:
      'Start with simple patterns: thumb on the root, then index, middle, ring in turn (p-i-m-a).',
    practice: [
      'On a C chord, play p (A string) – i (G) – m (B) – a (E), repeating evenly at 60 BPM.',
      'Change to Am, G and F with the thumb always playing the root.',
    ],
  },
  'AL.1.18': {
    body: [
      '**Travis picking** (after Merle Travis) uses the thumb to alternate between two bass notes on every beat while the fingers play melody or chord notes on and between the beats. It creates a self-contained, "two-guitar" sound found in folk, country and fingerstyle (Chet Atkins, Paul Simon, James Taylor).',
    ],
    guitar:
      'On C: the thumb plays one bass note per beat, alternating A string (C), D string (E), low E string (fret 3, G), D string; the fingers pluck the G, B and E strings between the thumb notes.',
    practice: ['Play the thumb pattern alone on C (A, D, low E, D strings, one per beat) for 2 minutes. Then add a finger on the B string together with the thumb on beat 1.'],
  },
  'AL.1.19': {
    body: [
      'Classical guitar uses the **p-i-m-a** fingering system: p (thumb), i (index), m (middle), a (ring). Scales are typically played with alternating **i-m** strokes, arpeggios with various p-i-m-a patterns. The nails are shaped and used for tone.',
    ],
    guitar:
      'Practise alternating i-m on a single string, as evenly as possible, like walking with two legs.',
  },
  'AL.1.20': {
    body: [
      '**Rasgueado** is the flamenco strumming technique: the fingers flick out one after another across the strings (often in the order little, ring, middle, index), producing a rapid, rolling, explosive strum. Combined with accents, it creates the driving rhythms of flamenco.',
    ],
    guitar:
      'Curl your fingers into your palm and flick them out one at a time across the strings on an E chord.',
  },
  'AL.1.21': {
    body: [
      'Modern **percussive fingerstyle** uses the guitar as a drum as well as a string instrument: **thumb slaps** on the strings sound like a snare, hits on the body sound like a kick drum, and fingers continue the melody and chords. Players like Andy McKee and Ed Sheeran popularised it.',
    ],
    guitar:
      'Slap the strings over the end of the neck with the side of your thumb on beats 2 and 4 while strumming or picking a chord.',
  },
  'AL.1.22': {
    body: [
      'The most important strumming habit: keep your **strumming hand moving down and up continuously**, in time, like a pendulum: down on the beats, up on the "&"s. To play a rhythm, you simply make contact on the strums you want and miss the strings on the others.',
      'This keeps your timing steady and makes even complex rhythms easy.',
    ],
    guitar:
      'Practise "ghost strumming": move the hand in eighth notes but only hit the strings on some of them.',
    practice: [
      'With the metronome at 70 BPM, strum D-D-U-U-D-U on a G chord, keeping the hand moving all the time (the missing strums are "air" strums).',
      'Play all eighth notes, then remove the downstroke on beat 3, keeping the motion.',
    ],
  },
  'AL.1.23': {
    body: [
      '**String-skipping arpeggios** play chord tones on non-adjacent strings, so that each string carries one or two notes of a wide arpeggio. The result has large, piano-like intervals and avoids the "blur" of sweep picking (Paul Gilbert and Jason Becker used it extensively).',
    ],
  },
  'AL.1.24': {
    body: [
      '**Picado** is the flamenco technique for fast single-note runs, played with alternating index and middle fingers using rest strokes for a loud, crisp, articulate sound.',
    ],
  },
  'AL.1.25': {
    body: [
      '**Alzapúa** is a flamenco thumb technique: the thumb plays a melody note with a downward rest stroke, then strums down and up across the strings, creating a fast, rhythmic triplet pattern.',
    ],
  },
  'AL.1.26': {
    body: [
      '**Golpe** is a percussive tap on the guitar top with the ring finger (often using a protective tap plate), played on accented beats in flamenco to add a drum-like effect to strums.',
    ],
  },
  'AL.1.27': {
    body: [
      '**Banjo rolls** adapt the bluegrass banjo\'s three-finger rolling patterns to guitar: the thumb, index and middle fingers play rolling groups of three notes across the strings in steady eighth notes, creating a continuous cascade.',
    ],
    guitar:
      'On a G chord, roll: thumb (D string) – index (G) – middle (high E), repeating evenly.',
  },
} satisfies ExplanationMap
