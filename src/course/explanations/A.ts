import type { ExplanationMap } from '../explanations'

// Section A · Sound, Acoustics & the Physics of Music
export default {
  'A.1.1': {
    body: [
      'Every sound you hear starts with something **vibrating**: a string, a drum skin, your vocal cords. The vibration pushes on the air around it, creating tiny ripples of high and low pressure that travel outward as a **sound wave**. When those ripples reach your ear, your eardrum vibrates in the same pattern and your brain turns it into sound.',
      'For music, this matters because every musical property is a property of that vibration. **How fast** it vibrates gives the pitch, **how strongly** it vibrates gives the loudness, and **the shape of the vibration** gives the tone colour (timbre). Music theory names and organises those vibrations; acoustics explains why they behave the way they do.',
      'Sound needs a medium (air, wood, water) to travel through. That is why a guitar body is hollow and made of resonant wood: the string alone moves very little air, so the body is there to pass its vibration to much more air.',
    ],
    guitar:
      'Pluck a string and watch it: you can see it blur as it vibrates back and forth. Touch it lightly and the sound stops, because you stopped the vibration. Everything about your tone (where you pick, how hard, what strings and wood) shapes that vibration.',
    practice: [
      'Pluck the open low E string and watch it vibrate. Then gently touch it with one finger and feel the vibration stop.',
      'Play the same string on an unplugged electric guitar (or with your ear on the body of an acoustic) and notice how the body makes it louder.',
      'Pluck the string softly, then hard, and look at how much wider the "blur" is when it is louder.',
    ],
  },
  'A.1.2': {
    body: [
      'A sound wave has three basic measurements. **Frequency** is how many times the vibration repeats each second, measured in **Hertz (Hz)**. **Wavelength** is the physical distance between one peak of the wave and the next. **Amplitude** is how big the vibration is, in other words how far the air pressure swings above and below normal.',
      'In music, **frequency is pitch**. The A string on a guitar vibrates 110 times per second (110 Hz); the A above middle C is 440 Hz. Double the frequency and you get the same note one **octave** higher. Every note name in music theory is really just a label for a frequency, and every interval is a **ratio** between two frequencies: an octave is 2:1, a perfect fifth is about 3:2.',
      '**Amplitude is loudness**: a bigger vibration sounds louder, but the pitch does not change. **Wavelength** is the flip side of frequency: high notes have short wavelengths, low notes have long ones. A low E on a bass is about 41 Hz with a wavelength of over 8 metres, which is why bass needs big speakers and why bass notes travel through walls.',
    ],
    guitar:
      'Shorter vibrating string = higher frequency. Fretting a note shortens the string, so each fret raises the frequency by about 6% (one semitone). The 12th fret is exactly halfway along the string, so the frequency doubles: the same note, one octave up. Picking harder increases amplitude (louder) but leaves the frequency alone.',
    practice: [
      'Open the tuner and play the open A string: it should read close to **110 Hz**. Now play the A at the 12th fret and see it read about **220 Hz** (double).',
      'Play the open A string very softly, then very hard. The tuner\'s note stays the same: you changed the **amplitude**, not the frequency.',
      'Measure your guitar from the nut to the 12th fret, then from the 12th fret to the saddle. They should be almost equal: half the length, double the frequency.',
    ],
  },
  'A.1.3': {
    body: [
      '**Frequency** is a physical measurement: how many vibrations per second, in Hertz. **Pitch** is how we perceive that: how "high" or "low" a sound seems. They are closely linked (a higher frequency sounds higher) but they are not the same thing.',
      'Our ears hear pitch **logarithmically**: each doubling of frequency sounds like the same step (an octave), whether that is 110 → 220 Hz or 880 → 1760 Hz. So the higher you go, the more Hertz there are between neighbouring notes. That is why musicians use note names and intervals instead of Hertz: the names describe what we hear, not the raw numbers.',
      'Pitch is also affected by loudness, tone and context, and some sounds (like a cymbal crash) have no clear pitch at all. In music theory, "pitch" usually means a note with a definite frequency that has a name, like A4 = 440 Hz.',
    ],
    guitar:
      'Your tuner shows both: the note name (the pitch) and often the frequency or how many **cents** you are sharp or flat. Frets are spaced closer together as you go up the neck because each one multiplies the frequency by the same amount, which matches the way we hear pitch.',
    practice: [
      'Play the open low E (about 82 Hz) and its octave at fret 12 (about 165 Hz). Then play the high E (about 330 Hz) and its octave at fret 12 (about 659 Hz). Both jumps sound like "one octave", even though the second covers four times as many Hertz.',
      'Look at your fretboard: notice the frets get closer together as you go up. That spacing is the logarithmic nature of pitch made visible.',
      'Tune one string slightly flat and watch the tuner show the cents, then bring it back to pitch.',
    ],
  },
  'A.1.4': {
    body: [
      '**Loudness** is how strong a sound seems to us. Physically, it depends on the sound wave\'s **intensity** (the energy it carries), which grows with the amplitude of the vibration. Because our ears handle an enormous range, from a whisper to a jet engine, loudness is measured on a logarithmic scale in **decibels (dB)**.',
      'Every +10 dB is about ten times the sound energy and sounds roughly **twice as loud**. A quiet room is about 30 dB, conversation about 60 dB, a rock concert 100–110 dB. Long exposure above about 85 dB can damage your hearing permanently, which is a real risk for musicians.',
      'In music notation, loudness is written as **dynamics** (pp, p, mf, f, ff). These are relative, not exact dB levels: "forte" just means "loud for this piece".',
    ],
    guitar:
      'On guitar, loudness comes from how hard you pick or strum, and on electric guitar from your volume knob and amp. Players use dynamics all the time: soft verses, big choruses. If you play loud amps or go to gigs, wear musician\'s earplugs.',
    practice: [
      'Strum a G chord at four volumes: as soft as you can, soft, medium, and as loud as you can, keeping the same rhythm.',
      'Play a verse of any song softly and the chorus loudly. Notice how much more exciting the song sounds.',
      'If you play electric, roll the guitar\'s volume knob back to 7 and play, then turn it up to 10 for a "solo boost".',
    ],
  },
  'A.1.5': {
    body: [
      '**Timbre** (pronounced "TAM-ber"), also called **tone colour**, is what makes a guitar and a piano sound different when they play the same note at the same volume. Pitch and loudness can match exactly, yet you can still tell the instruments apart. That difference is timbre.',
      'Physically, timbre comes from the **mix of overtones** (harmonics) that sound above the main note, and from how the sound **starts and fades** (its envelope). A flute has few overtones and sounds pure; a distorted guitar has many strong ones and sounds bright and gritty.',
      'In music, timbre is a huge part of style and emotion. Composers choose instruments for their colour, and producers shape timbre with EQ and effects. Two players can play the same notes and still sound completely different because of timbre.',
    ],
    guitar:
      'You control timbre constantly: **where** you pick (near the bridge is bright and twangy, near the neck is warm and round), **what** you pick with (pick or fingers), which pickup you use, and your amp and effects. Great guitarists are recognised by their tone as much as their notes.',
    practice: [
      'Play the open G string three times: picking near the bridge, over the soundhole (or middle pickup), and over the end of the neck. Describe each sound in one word.',
      'Play the same note with a pick, then with your thumb, then with your fingernail.',
      'Play the 5th fret of the B string and the open high E string. Same pitch, different timbre: which do you prefer?',
    ],
  },
  'A.1.6': {
    body: [
      'An **envelope** describes how a sound changes in loudness over time, from the moment it starts until it fades away. It is usually described in four stages, **ADSR**: **Attack** (how quickly the sound reaches full volume), **Decay** (how quickly it drops after that first peak), **Sustain** (the level it holds while the note continues) and **Release** (how long it takes to fade after the note is let go).',
      'Envelopes are a big part of what makes instruments recognisable. A piano or guitar has a sharp attack and then slowly fades; a violin or organ can swell in slowly and hold a steady sustain. If you cut off the attack of a guitar note on a recording, it can sound like an organ or a flute.',
      'Synthesisers let you set ADSR directly. In music theory, envelope ties into **articulation**: staccato, legato and accents are all ways of shaping the envelope of a note.',
    ],
    guitar:
      'A plucked guitar note has a fast attack, a quick decay and then a fading sustain. You can change it: **volume swells** (roll the volume knob up after picking) remove the attack; **palm muting** shortens the decay; compressors and distortion increase sustain; letting go of a fretted note controls the release.',
    practice: [
      'Play one note and listen to its whole life: the sharp start, the drop, the slow fade. Count how many seconds it lasts.',
      'Play the same note palm-muted, and notice how much shorter the decay and sustain are.',
      'Electric players: turn the volume knob down, pick a note, then roll the volume up to make a "violin" swell with no attack.',
    ],
  },
  'A.1.7': {
    body: [
      'Waves can move in two ways. In a **transverse wave**, the medium moves at right angles to the direction the wave travels, like a guitar string that moves up and down while the wave runs along it. In a **longitudinal wave**, the medium moves back and forth in the same direction the wave travels, squeezing and stretching as it goes.',
      'Sound in air is a **longitudinal** wave: air molecules bunch together (compression) and spread apart (rarefaction) along the path of the sound. A vibrating string, though, moves **transversely**. The instrument converts one into the other: the string\'s sideways motion pushes the bridge and body, which push the air in longitudinal pressure waves.',
      'You don\'t need this to play music, but it explains why the body, bridge and soundboard matter so much: they are the link between the string\'s motion and the air you hear.',
    ],
    guitar:
      'The string vibrates side to side (transverse). The bridge passes that energy to the top of the guitar, and the top pumps the air in and out of the soundhole, creating the longitudinal sound wave that reaches your ears.',
  },
  'A.1.8': {
    body: [
      '**Resonance** happens when an object is pushed at its own natural frequency and starts vibrating strongly. Every object has natural frequencies it "likes" to vibrate at: a wine glass, a guitar body, a room. When a sound matches one of them, that object picks up the vibration and amplifies it.',
      '**Sympathetic vibration** is resonance between instruments or strings: one vibrating string makes another start vibrating without being touched, as long as they share a pitch (or an overtone). Instruments like the sitar and the Hardanger fiddle have extra strings just for this, to create a shimmering halo of sound.',
      'In music, resonance explains why some notes ring louder on a given instrument, why rooms can boom on certain bass notes, and why open-string chords on guitar sound so rich: the other strings keep ringing along in sympathy.',
    ],
    guitar:
      'Play a note that matches an open string, and that open string will start ringing by itself. This is why open chords sound so full, and why string noise and unwanted ringing need muting in high-gain playing.',
    practice: [
      'Play the A at the 5th fret of the low E string loudly, then mute it quickly. Listen: the open A string is still ringing. Touch it to confirm.',
      'Try the same with the D at the 5th fret of the A string, and the G at the 5th fret of the D string.',
      'Play a chord with many open strings (Em, G) and then a barre chord. Notice which rings longer and fuller.',
    ],
  },
  'A.2.1': {
    body: [
      'When a string vibrates, it doesn\'t only vibrate as a whole. It also vibrates in halves, thirds, quarters and so on, all at the same time. Each of these produces a higher tone, at **2×, 3×, 4×, 5×…** the main frequency. This stack of tones is the **harmonic series** (or overtone series).',
      'Starting on a low C, the series goes: C, C (octave), G (fifth), C, E (major third), G, B♭ (slightly flat), C, D, E… The first few harmonics form a **major chord**, which is a big reason why the major triad sounds so stable and "natural", and why the **octave**, **fifth** and **fourth** feel so consonant: they are the simplest ratios in the series.',
      'The harmonic series is the physics underneath much of music theory: consonance and dissonance, chord construction, tuning systems and timbre all trace back to it. You rarely hear the overtones separately, but their balance is what gives each instrument its colour.',
    ],
    guitar:
      'You can play the harmonic series directly as **natural harmonics**: touch a string lightly (don\'t press) above the 12th fret for the 2nd harmonic, above the 7th for the 3rd, the 5th for the 4th, about 4th fret for the 5th. Each gives a bell-like note from the series.',
    practice: [
      'On the low E string, play natural harmonics at the 12th, 7th, 5th, about the 4th (slightly behind the fret wire) and about the 3rd (around 3.2) fret. You are playing E, B, E, G♯, B: harmonics 2 to 6.',
      'Play those harmonics in order and hear the major chord (E–G♯–B) appear.',
      'Use the tuner to check each harmonic\'s note name.',
    ],
  },
  'A.2.2': {
    body: [
      'The **fundamental** is the lowest frequency in a sound, the vibration of the whole string or air column. It is almost always the note we hear and name: when you play an A at 110 Hz, the fundamental is 110 Hz.',
      'All the other harmonics are whole-number multiples of the fundamental (220, 330, 440 Hz …). They blend into the fundamental so well that we hear one note with a certain tone, not a chord. The fundamental decides the **pitch**; the overtones above it decide the **timbre**.',
    ],
    guitar:
      'The open string, played normally, gives you its fundamental most strongly. Picking near the middle of the string (over the 12th fret) emphasises the fundamental for a warm, round tone; picking near the bridge emphasises the overtones for a bright tone.',
  },
  'A.2.3': {
    body: [
      '**Partials** are all the separate frequencies that make up a sound, counting the fundamental as the 1st partial. **Overtones** are the partials above the fundamental, so the 1st overtone is the 2nd partial. When all the partials are whole-number multiples of the fundamental, they are called **harmonics**.',
      'The numbering can be confusing, so most musicians just say "the 2nd harmonic", "the 3rd harmonic", and so on, counting the fundamental as harmonic 1. Strings and wind instruments have mostly harmonic partials, which is why they have a clear pitch. Bells, drums and cymbals have **inharmonic** partials, which is why their pitch is vague or strange.',
      'The strength of each partial is what the ear reads as **timbre**. A clarinet is strong in odd harmonics; a sawtooth synth wave contains all of them.',
    ],
    guitar:
      'When you play a natural harmonic, you silence the fundamental and the partials that have a vibrating point under your finger, leaving you a higher partial on its own. Pinch harmonics (catching the string with your thumb as you pick) do the same thing at the picking hand.',
  },
  'A.2.4': {
    body: [
      'A string fixed at both ends can only vibrate in patterns that fit exactly between the two ends. These patterns are **standing waves**: the wave reflects back and forth so it looks like it is vibrating in place. Points along the string that stay still are **nodes**; points that move the most are **antinodes**.',
      'The simplest pattern has nodes only at the two ends and one antinode in the middle: that is the fundamental. The next has a node in the middle as well (the string vibrates in two halves): the 2nd harmonic, an octave up. Then thirds, quarters, and so on: each pattern is one harmonic.',
      'This is why harmonics exist and why they sit exactly where they do on the neck: at the nodes.',
    ],
    guitar:
      'Lightly touching the string at a node (the 12th fret is the halfway node) stops every vibration pattern that needs to move there, and leaves the ones that have a node there: that is a natural harmonic. Picking right at a node of a harmonic also weakens that harmonic, which is part of why pick position changes tone.',
    practice: [
      'Play a harmonic at the 12th fret, then at the 7th, then at the 19th. The 7th and 19th give the same note: they are two nodes of the same standing wave (the string vibrating in thirds).',
      'Find the 5th-fret harmonic, then the 24th-fret position (over the pickup or soundhole edge) that gives the same note.',
    ],
  },
  'A.2.5': {
    body: [
      'A **natural harmonic** is played by touching a string lightly at a node, without pressing it down, while you pick. Each node divides the string into equal parts and brings out one harmonic. The strongest and easiest are at the **12th fret** (half the string, octave), **7th fret** (a third of the string, octave + fifth), **5th fret** (a quarter, two octaves) and around the **4th fret** (a fifth of the string, two octaves + major third).',
      'Because these points divide the string into simple fractions, the same harmonics appear on the other side of the halfway point too: 7th and 19th give the same note, 5th and 24th give the same note.',
      'Harmonics are used for their chiming, bell-like sound (think of intros in many rock and pop songs), for tuning, and as a way to reach very high notes.',
    ],
    guitar:
      'Touch the string directly **over** the fret wire, not between frets. Pick firmly near the bridge, then lift your fretting finger right after picking to let the harmonic ring. The 4th-fret harmonic sits slightly behind the fret wire, toward the nut.',
    practice: [
      'Play harmonics at frets 12, 7, 5 and 4 on every string. Say the note name of each.',
      'Play the 12th-fret harmonics across all strings as a chord, then the 7th-fret ones, then the 5th.',
      'Make up a short chime-like melody using only natural harmonics.',
    ],
  },
  'A.2.6': {
    body: [
      '**Consonance** is when notes sound stable and blend smoothly; **dissonance** is when they sound tense, clashing or restless. In acoustic terms, two notes sound consonant when their frequencies form **simple ratios** (2:1 octave, 3:2 fifth, 4:3 fourth), because their harmonics line up. With complex ratios (like 16:15 for a minor second), harmonics land close to each other and produce roughness and "beating".',
      'Western theory ranks intervals roughly: **perfect consonances** (unison, octave, fifth, fourth), **imperfect consonances** (major and minor thirds and sixths), and **dissonances** (seconds, sevenths, the tritone). But culture and context matter too: a dominant 7th chord was once harsh and is now ordinary in blues.',
      'Music works by moving between the two: dissonance creates tension, consonance releases it. That tension-and-release is the engine of melody and harmony.',
    ],
    guitar:
      'Play a power chord (root + fifth): very consonant, which is why it survives heavy distortion. Then play two notes a half step apart: very dissonant. Distortion makes dissonance much harsher, which is why metal players lean on fifths and octaves.',
    practice: [
      'Play these pairs and rate each from 1 (smooth) to 5 (harsh): open A + E at 7th fret of the A string (fifth); A + C♯ (major third); A + B♭ (minor second); A + D♯ (tritone).',
      'Play a dissonant pair, then move one note by a half step to make it consonant. Feel the release.',
    ],
  },
  'A.2.7': {
    body: [
      'When two notes have almost the same frequency, their waves go in and out of step, and you hear the volume pulse slowly: "wah-wah-wah". This pulsing is called **beats**. The speed of the beating equals the difference between the two frequencies: 440 Hz and 442 Hz beat twice per second.',
      'As the two notes get closer, the beating slows down; when they are exactly in tune, it stops. That makes beats a precise, ear-based tuning tool. It is also why slightly detuned notes (chorus effects, 12-string guitars, unison strings on a piano) sound wide and shimmering.',
    ],
    guitar:
      'Tune by beats: play the 5th-fret harmonic on the low E string and the 7th-fret harmonic on the A string together. If they beat, turn the A string\'s tuning peg slowly until the beating slows and stops.',
    practice: [
      'Tune your guitar normally, then detune the A string slightly. Play the 5th-fret harmonic of the E string with the 7th-fret harmonic of the A string and listen for beating.',
      'Turn the A peg slowly and listen to the beating slow down until it disappears. Check with the tuner.',
      'Repeat for the A–D and D–G pairs. For G–B, which is a major third apart, play the fretted 4th fret on G against the open B string and listen for the beating instead.',
    ],
  },
  'A.2.8': {
    body: [
      'In theory, a perfect string has overtones at exact whole-number multiples of its fundamental. Real strings are stiff, so their higher overtones come out slightly **sharp**. This is **inharmonicity**.',
      'It is strongest in thick, short, stiff strings, which is why piano tuners "stretch" the octaves (tuning high notes slightly sharp and low notes slightly flat) so the instrument sounds in tune with itself. Inharmonicity also adds a bit of shimmer to the tone.',
    ],
    guitar:
      'Thick wound strings, especially on short-scale guitars or in low tunings, show more inharmonicity. It is one reason heavy bass strings sound slightly "clangy" and why intonation is never perfectly exact on every fret.',
  },
  'A.2.9': {
    body: [
      'When two loud notes sound together, your ear can hear extra, fainter tones that are not actually being played. The best-known is the **difference tone**, at the difference between the two frequencies: 440 Hz and 660 Hz can produce a faint 220 Hz. **Summation tones** at the sum of the frequencies exist too, but are much harder to hear.',
      'These **combination tones** come partly from the way the ear itself responds to sound. They help explain why some intervals feel richer than others, and why a perfect fifth seems to imply a bass note an octave below its root.',
    ],
    guitar:
      'Play two high, loud notes a fifth apart with distortion: the "power chord" sounds bigger and lower than its notes because distortion produces strong difference tones.',
  },
  'A.2.10': {
    body: [
      'If you remove the fundamental from a sound but keep its upper harmonics, people still hear the pitch of the missing fundamental. The brain notices the pattern (200, 300, 400 Hz …) and fills in the note they all belong to (100 Hz). This is the **missing fundamental**.',
      'It is why you can recognise bass lines on tiny phone speakers that cannot physically produce low frequencies, and why organ builders could fake very low notes with combinations of higher pipes.',
    ],
    guitar:
      'Play a low riff through small headphones or a phone speaker: the low notes are barely reproduced, yet you still hear the riff\'s pitches clearly, thanks to the missing fundamental.',
  },
  'A.2.11': {
    body: [
      'A **formant** is a frequency range that an instrument or voice naturally boosts, whatever note is being played. Formants come from the shape of the resonating body: the vocal tract for a singer, the body of a guitar or violin.',
      'Formants are what let you hear the difference between vowels: "ee" and "ah" sung on the same pitch differ in their formants. They are also part of why every instrument has its own recognisable character across its range.',
    ],
    guitar:
      'A **wah pedal** works by sweeping a formant-like resonant peak, which is why it sounds like a voice saying "wah". Talk boxes go further and use your actual mouth to shape the guitar\'s formants.',
  },
  'A.3.1': {
    body: [
      'A string instrument has three parts that work together. The **string** vibrates when you pluck, bow or strike it. The **bridge** passes that vibration to the body. The **body** (soundboard and air inside) resonates and pushes enough air to make the sound loud. On an electric guitar, the **pickups** convert the string\'s vibration into an electrical signal instead.',
      'The string\'s pitch depends on its **length**, **tension** and **mass**: shorter, tighter or lighter strings vibrate faster and sound higher. Fretting shortens the string; tuning changes the tension; thicker strings are heavier and lower.',
      'The way you excite the string (pick, finger, bow, hammer) shapes the attack and the mix of overtones, which is why guitar, violin, harp and piano sound so different even though all are strings.',
    ],
    guitar:
      'On an acoustic, the top (soundboard) does most of the work and the soundhole lets the air resonance out. On an electric, pickups "hear" the string directly, so the body matters less and amps and effects matter more.',
    practice: [
      'Pluck an open string, then fret it at the 5th fret: shorter length, higher pitch.',
      'Turn a tuning peg slightly while the string rings and hear the pitch slide: tension changes pitch.',
      'Compare the open low E and the open high E: same length, very different thickness and pitch. Retune the string afterwards with the tuner.',
    ],
  },
  'A.3.2': {
    body: [
      '**Mersenne\'s laws** (1636) describe what sets a string\'s pitch: it rises when the string is **shorter**, **tighter** or **lighter**. Halve the length and the pitch goes up an octave; you need four times the tension to do the same with tension alone.',
      '**Scale length** is the vibrating length of an open string, from nut to saddle: about 25.5" (648 mm) on Fender-style guitars and 24.75" (628 mm) on Gibson-style guitars. A longer scale needs more tension for the same note, so it feels stiffer and sounds brighter and tighter. **String gauge** (thickness) adds mass: heavier strings need more tension, sound fuller and are harder to bend.',
    ],
    guitar:
      'This is why baritone guitars have longer scales (to keep tension in low tunings), why players often move to heavier strings for drop tunings, and why shorter-scale guitars feel "slinkier" for bends.',
    practice: [
      'Measure your guitar\'s scale length: from the nut to the 12th fret, then double it.',
      'Bend a note on the high E string, then the same note on the B string. Notice how the tension feels different.',
      'Check your string gauges (on the packet or the manufacturer\'s site) and note them in "My notes".',
    ],
  },
  'A.3.3': {
    body: [
      'Wind instruments make sound by vibrating a **column of air** inside a tube. The player starts the vibration with their lips (brass), a reed (clarinet, sax, oboe) or by blowing across an edge (flute). The length of the air column sets the pitch, and keys, valves or slides change that length.',
      'Whether the tube is **open at both ends** (flute) or **closed at one end** (clarinet) changes which harmonics it can produce. A closed pipe produces mainly odd harmonics, which is why a clarinet sounds hollow and woody and overblows a twelfth instead of an octave.',
    ],
    guitar:
      'Arranging for guitar with horns or flute? Wind instruments breathe, so their phrases have natural pauses. Leaving space in your guitar part for those phrases makes arrangements sound more natural.',
  },
  'A.3.4': {
    body: [
      'In a room, you hear the direct sound from the instrument plus thousands of **reflections** from walls, floor and ceiling. When reflections blend into a smooth wash, that is **reverberation**; when one reflection arrives late and clearly separate, it is an **echo**. **Reverb time (RT60)** is how long it takes the sound to fade by 60 dB.',
      'Rooms shape music hugely. Cathedrals have long reverb, which suits slow chant and organ music; small dry rooms suit fast, detailed playing. Composers have written for the rooms their music was played in.',
    ],
    guitar:
      'Reverb and delay pedals recreate rooms and echoes artificially. Fast, busy playing usually sounds better with less reverb; slow, spacious playing can take much more. Try playing the same lick in a bathroom and a carpeted bedroom.',
  },
  'A.3.5': {
    body: [
      'The **Doppler effect** is the change in pitch you hear when a sound source moves toward or away from you. A passing siren sounds higher as it approaches and lower as it leaves, because the waves are bunched up in front of it and stretched out behind it.',
      'In music, the effect is the basis of the **Leslie rotating speaker** used with organs and guitars: the spinning horn moves toward and away from you, creating a swirling pitch and volume wobble.',
    ],
    guitar:
      'Rotary-speaker and vibrato pedals imitate this effect. Run a clean guitar chord through one and you can hear the Doppler wobble.',
  },
  'A.4.1': {
    body: [
      '**Psychoacoustics** studies how we **perceive** sound, as opposed to what sound physically is. The ear and brain do not measure sound like a microphone; they interpret it. Loudness depends on frequency, pitch can be heard even when it is missing, loud sounds hide quieter ones, and expectations change what we hear.',
      'Much of music theory is really psychoacoustics: why octaves sound "the same", why some chords feel stable, why rhythms groove. Audio technology such as MP3 compression relies on it, throwing away sounds the ear would not notice anyway.',
    ],
    guitar:
      'Mixing guitar into a band is psychoacoustics in action: a guitar that sounds huge alone may disappear in a mix because bass and vocals mask it. Players and engineers cut some low end so the guitar sits in its own space.',
  },
  'A.4.2': {
    body: [
      'Our ears are not equally sensitive to all frequencies. **Equal-loudness contours** (first measured by Fletcher and Munson in 1933) show how loud each frequency has to be to sound equally loud. We are most sensitive around 2–5 kHz (the range of speech) and much less sensitive to deep bass and very high treble, especially at low volumes.',
      'This is why music sounds thin when quiet and fuller when loud: at high volume, bass and treble catch up. It is the reason for "loudness" buttons on stereos and why mixes should be checked at several volume levels.',
    ],
    guitar:
      'An amp that sounds great at bedroom volume may sound harsh at gig volume, and vice versa. Dial your tone at the volume you will actually play at.',
  },
  'A.4.3': {
    body: [
      'The inner ear analyses sound in overlapping frequency ranges called **critical bands**. When two sounds fall in the same band, they interfere: the louder one can make the quieter one inaudible. This is **auditory masking**.',
      'Masking explains why notes a semitone apart sound rough (they compete in the same band) while notes far apart blend clearly, and why low chords with close intervals sound muddy. It is also the basis of audio compression formats.',
    ],
    guitar:
      'Close-voiced chords low on the neck (like a full barre chord on the low strings) can sound muddy because the notes mask each other. Moving the voicing up the neck or spreading the notes out sounds clearer.',
  },
  'A.4.4': {
    body: [
      '**Absolute pitch** (often called **perfect pitch**) is the rare ability to name or sing a note without any reference: hear a car horn and say "that\'s an F♯". Estimates suggest well under 1% of people have it, and it is linked to early musical training, especially in childhood, and to speaking a tonal language.',
      'It is impressive, but it is **not necessary** for being a great musician. Most professionals rely on **relative pitch**, which is more useful for understanding music in context, and can be trained at any age.',
    ],
    guitar:
      'Many guitarists develop a feel for the open strings, especially low E, through daily playing. That is a kind of "anchored" pitch memory, and you can build it by humming your open E before checking it with the tuner.',
    practice: [
      'Before you pick up the guitar each day, hum what you think the open low E sounds like. Then play it and compare. Track how close you get over a week.',
    ],
  },
  'A.4.5': {
    body: [
      '**Relative pitch** is the ability to hear the **relationship** between notes: the interval between two notes, whether a chord is major or minor, or which scale degree a melody note is. With relative pitch, if someone gives you one note, you can work out the rest.',
      'This is the musical skill that matters most. It lets you play songs by ear, improvise, harmonise, transcribe and sing in tune. Unlike perfect pitch, anyone can develop it with practice, through interval recognition, singing scale degrees and working out melodies.',
    ],
    guitar:
      'Guitar is perfect for training relative pitch because intervals have fixed **shapes**. Once you can hear "that\'s a perfect fifth" and know the fifth is one string up and two frets over, you can play anything you can hear.',
    practice: [
      'Play a note on the low E string, then sing the note a fifth above. Check it at two frets higher on the A string.',
      'Pick a simple melody (Happy Birthday, a nursery rhyme) and work it out by ear starting from the open G string.',
      'Play a C chord, then sing C–E–G–C. Then try A minor and hear how the middle note changes the mood.',
    ],
  },
  'A.4.6': {
    body: [
      '**Octave equivalence** is the idea that notes an octave apart (frequency ratio 2:1) are in some sense **the same note**. We give them the same name: every C is a C, whether it is low or high. Almost every musical culture in the world shares this perception.',
      'It is why Western music has only 12 note names that repeat, why a melody sung by a man and a woman an octave apart sounds like "the same tune", and why chord names do not change when you move notes up or down an octave.',
    ],
    guitar:
      'The 12th fret is the octave of the open string, and the same shapes repeat from there. Octave shapes (two strings up and two frets over) are one of the most useful patterns for finding notes on the neck.',
    practice: [
      'Play every C you can find on the neck, from low to high. They all sound like "C", just higher.',
      'Learn the octave shape: from the low E string, go two strings up and two frets higher. Play a melody in octaves using this shape.',
    ],
  },
  'A.4.7': {
    body: [
      '**Pitch class** groups together all notes with the same name, whatever octave they are in. All Cs belong to pitch class C; all F♯s and G♭s belong to the same pitch class. There are 12 pitch classes, often numbered 0–11 (C = 0, C♯ = 1 … B = 11).',
      '**Pitch chroma** is the perceptual side of the same idea: the "C-ness" of a note, as opposed to its **height** (how high or low it is). Pitch-class thinking is essential in post-tonal theory and very handy for understanding scales and chords as patterns.',
    ],
    guitar:
      'When you learn a scale shape, you are really learning pitch classes: the same five or seven note names, wherever they appear on the neck.',
  },
  'A.4.8': {
    body: [
      'Listeners constantly predict what will come next in music, based on everything they have heard before. When music meets those **expectations**, it feels satisfying; when it delays or breaks them, it creates **tension** and **surprise**.',
      'Composers play with this all the time: a cadence that resolves to an unexpected chord (a deceptive cadence), a melody that leaps where you expect a step, a beat that drops out. Researchers like David Huron link these effects to the pleasure and chills people feel in music.',
    ],
    guitar:
      'In a solo, try stopping just before the note everyone expects, or landing on an unexpected chord tone. A well-placed surprise is far more powerful than constant novelty.',
  },
  'A.4.9': {
    body: [
      '**Groove** is the feeling that makes you want to move with music. It comes from a steady pulse plus small, consistent variations in timing and accent. **Entrainment** is the way our bodies and brains lock onto a rhythm, so we tap our feet or nod our heads without thinking.',
      'Research shows groove is strongest with a moderate amount of syncopation: too simple is boring, too complex is hard to follow. Musicians create groove by playing slightly ahead of or behind the beat and by leaving space.',
    ],
    guitar:
      'Rhythm guitar is all about groove. Keep your strumming hand moving steadily, accent the backbeat (2 and 4), and use muted strums ("chucks") to make the rhythm breathe.',
    practice: [
      'Strum one chord with the metronome at 90 BPM, accenting beats 2 and 4.',
      'Add muted "chucks" on 2 and 4 instead of chords and listen to how much more it grooves.',
      'Play along to a funk or reggae song and copy its rhythm guitar part.',
    ],
  },
  'A.4.10': {
    body: [
      'Music can express and trigger **emotions**, and some links seem widely shared: fast, loud, major-key music tends to sound happy; slow, quiet, minor-key music tends to sound sad. Tension, surprise, memory and lyrics all add to the effect.',
      'Music theory gives you tools to aim for an emotion: major vs minor, consonance vs dissonance, tempo, dynamics, register and rhythm. But culture and personal history matter: the same piece can mean very different things to different people.',
    ],
    guitar:
      'Try playing one progression in three moods: bright and fast, slow and gentle, heavy and distorted. Same chords, very different emotions.',
    practice: [
      'Play C–G–Am–F fast with a bright strum, then slowly with fingerpicking. Describe the mood of each.',
      'Play the same progression in C minor (Cm–Gm–A♭–E♭) and compare.',
    ],
  },
  'A.4.11': {
    body: [
      '**Chromesthesia** is a type of synaesthesia in which hearing sounds triggers the experience of colours. For some people a specific note, key or timbre always "looks" a certain colour.',
      'Several composers reportedly had it or something similar, including Scriabin, Messiaen and Rimsky-Korsakov, and it influenced their music. It is rare, but many musicians use colour words for sound anyway: "bright", "dark", "warm".',
    ],
  },
  'A.5.1': {
    body: [
      '**Fourier analysis** is a mathematical method that breaks any complex wave into a set of simple sine waves of different frequencies. Applied to a musical note, it shows you the **spectrum**: the fundamental and every overtone, with how loud each one is.',
      'This is the basis of nearly all modern audio technology: EQ, pitch detection, tuners, auto-tune and spectral analysis. Seeing a spectrum makes timbre concrete: a bright note has strong high partials; a dull note has weak ones.',
    ],
    guitar:
      'Fretwise\'s own tuner analyses your guitar\'s signal to find the fundamental. Spectrum-analyser apps let you see how picking position and pickups change your guitar\'s overtones.',
  },
  'A.5.2': {
    body: [
      'A **spectrogram** is a picture of sound over time: time runs left to right, frequency runs bottom to top, and brightness or colour shows how loud each frequency is. A single sustained note shows up as a stack of horizontal lines (the fundamental and its harmonics).',
      'Spectrograms are used to analyse recordings, transcribe tricky passages, study timbre and find problem frequencies when mixing. Many audio editors and free tools can show one.',
    ],
    guitar:
      'Record a single guitar note into a free audio editor with a spectrogram view. You will see the fundamental line and the harmonics above it fading out at different speeds.',
  },
  'A.5.3': {
    body: [
      '**Phase** describes where a wave is in its cycle at a given moment. When two identical waves line up (in phase), they add together and get louder. When one is exactly half a cycle behind (180° out of phase), they cancel each other out. Partial cancellation thins out certain frequencies.',
      'Phase matters a lot in recording: two microphones on one guitar amp at different distances can make the sound thin and hollow. It is also what makes some guitar effects work, like phaser pedals and out-of-phase pickup settings.',
    ],
    guitar:
      'The "quacky" in-between pickup positions on Strat-style guitars come from combining two pickups that hear the string at different points, so some frequencies cancel. Phaser pedals sweep similar cancellations up and down.',
  },
  'A.5.4': {
    body: [
      'We locate sounds mainly by comparing what each ear hears: differences in **timing** (a sound from the left reaches the left ear first) and **loudness** (the head shadows the far ear). The shape of the outer ear helps us tell front from back and up from down.',
      'Stereo recording uses these cues to create a sense of space between two speakers. Panning, stereo microphone setups and reverb all play with them.',
    ],
    guitar:
      'Many records double rhythm guitar parts and pan one hard left and one hard right, which makes the guitars sound huge and wide.',
  },
  'A.5.5': {
    body: [
      '**Noise** is sound with no clear pitch, made of many frequencies at random. Its "colour" describes how its energy is spread. **White noise** has equal energy per frequency and sounds hissy. **Pink noise** has equal energy per octave and sounds more balanced to our ears, like steady rain. **Brown noise** is even heavier in the low end, like a deep rumble.',
      'Pink noise is used to test and tune speaker systems and rooms, and noise is a raw material for synthesised drums, wind and ocean sounds.',
    ],
  },
  'A.5.6': {
    body: [
      'The voice works like a wind instrument. Air from the lungs passes through the **vocal folds** in the larynx, which vibrate to create the basic pitch. The **vocal tract** (throat, mouth, tongue, lips and nose) then acts as a filter, shaping the sound into vowels and giving each voice its timbre through **formants**.',
      'Pitch is controlled by the tension and length of the vocal folds; volume by air pressure; vowels and tone by the shape of the tract. Understanding this helps singers sing healthily and helps instrumentalists phrase in a "vocal" way.',
    ],
    guitar:
      'Great guitar solos often imitate the voice: bends that slide into notes, vibrato on long notes, and phrases that leave room to "breathe". Try singing a phrase, then playing exactly what you sang.',
  },
} satisfies ExplanationMap
