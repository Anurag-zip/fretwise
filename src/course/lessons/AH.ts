import type { DeepeningMap } from '../explanations'

// Section AH · The guitar: instrument, setup, posture & tunings: deep lessons (merged on top of explanations/AH.ts).

const TUNER = { label: 'Tuner', to: '/tuner' }
const GUITAR = { label: 'Guitar Path', to: '/guitar' }
const tuning = (label: string) => ({ label, to: '/tuner' })

export default {
  // ── AH.1 The instrument ─────────────────────────────────────
  'AH.1.1': {
    summary: 'The guitar’s main parts: headstock with tuners, nut, neck with frets and fretboard, body, bridge and saddle, and on electrics pickups and controls.',
    more: ['Strings run from the tuners over the nut, along the fretboard, to the saddle on the bridge. The vibrating length between nut and saddle is the scale length (about 25.5" on Fender-style, 24.75" on Gibson-style guitars). Pickups turn string vibration into an electrical signal.'],
    keyPoints: ['Nut to saddle = scale length.', 'Frets divide the string in semitones.', 'Pickups on electrics.'],
    diagrams: [{ type: 'anatomy', caption: 'Parts of the guitar.' }],
    related: ['AH.1.2', 'AH.1.9'],
    links: [GUITAR],
  },
  'AH.1.2': {
    more: [
      'Each type also has a different feel under the fingers. Electric guitars usually have lighter strings and lower action, which makes bends and barre chords easier; steel-string acoustics need firmer fretting but build strength quickly; classical guitars have soft nylon strings and a wide, flat neck suited to fingerstyle. Many players start on one and add the others later, and skills transfer between all three.',
    ],
    summary: 'Acoustic steel-string (bright, loud, strummed), classical (nylon strings, wide neck, warm) and electric (thin strings, needs an amp, easy bends).',
    keyPoints: ['Steel acoustic: bright.', 'Classical: nylon, warm.', 'Electric: amp, low tension.'],
    diagrams: [{ type: 'table', head: ['Type', 'Strings', 'Neck', 'Typical styles'], rows: [['Steel acoustic', 'Steel', 'Medium', 'Folk, pop, singer-songwriter'], ['Classical', 'Nylon', 'Wide, flat', 'Classical, flamenco, bossa'], ['Electric', 'Light steel', 'Slim', 'Rock, blues, jazz, metal']], caption: 'Guitar types.' }],
    related: ['AH.1.3', 'AH.1.4'],
  },
  'AH.1.3': {
    more: [
      'Electric guitars come in three main body types. A **solid body** has no hollow space, so it sustains well and resists feedback at high volume, which suits rock and metal. A **hollow body** (the classic jazz archtop) is warm and woody but feeds back easily when loud. A **semi-hollow** has a solid centre block inside a hollow body, giving some of the warmth with much less feedback, which is why it is popular in blues, jazz and indie.',
      'When choosing, try the guitar sitting and standing. A large dreadnought can feel awkward for a small player, while a concert-size body may lack the bass punch a strummer wants. Comfort matters as much as tone, because you will practise more on a guitar that feels good to hold.',
    ], summary: 'Body types: dreadnought (big, bassy), concert/OM (balanced, fingerstyle), solid body (sustain, no feedback), hollow (warm, jazzy) and semi-hollow (between).', keyPoints: ['Size shapes tone.'], related: ['AH.1.2'] },
  'AH.1.4': {
    more: [
      '**Coated** strings have a thin polymer layer that keeps out sweat and dirt, so they stay bright several times longer, at a higher price and with a slightly smoother feel. Whatever you choose, never put steel strings on a classical guitar: its neck and bridge are not built for the much higher tension and can be damaged.',
    ], summary: 'Strings come in steel (acoustic and electric), nylon (classical) and coated versions (last longer). Gauge is the thickness of the high e: 9s and 10s for electric, 11s–12s for acoustic.', keyPoints: ['Lighter = easier bends.', 'Heavier = more volume and tone.'], diagrams: [{ type: 'table', head: ['Set', 'High e', 'Low E', 'Feel'], rows: [['Extra light electric', '.009', '.042', 'Easy bends'], ['Regular electric', '.010', '.046', 'Standard'], ['Light acoustic', '.012', '.053', 'Standard acoustic'], ['Medium acoustic', '.013', '.056', 'Louder, harder']], caption: 'Common string gauges.' }], related: ['AH.1.5'] },
  'AH.1.5': {
    more: [
      'Change one string at a time if you are nervous, so the neck tension stays balanced and you can copy how the old string was wound. On an acoustic, push the bridge pin firmly home with the ball end seated against the bridge plate; on an electric, thread the string through the bridge or tailpiece. Leave enough slack for two or three winds around the tuning post on the wound strings and a few more on the plain ones, and wind so the string comes off the inside of the post.',
      'New strings stretch, so after tuning up, gently pull each string away from the fretboard along its length and retune. Repeat two or three times and the guitar will stay in tune much better. Trim the excess with cutters, keeping a little tail so the string cannot slip.',
    ], summary: 'Change strings one at a time (keeps neck tension), wind 2–3 turns on the post, stretch the new strings and retune. Change every 1–3 months or when dull.', keyPoints: ['One at a time.', 'Stretch and retune.'], related: ['AH.1.4', 'AH.1.10'], links: [TUNER] },
  'AH.1.6': {
    more: [
      'Notice that the gaps between strings are all perfect 4ths (five frets) except between G and B, which is a major 3rd (four frets). That one irregularity is why scale and chord shapes shift by one fret when they cross onto the B string, a fact worth knowing from the start because it explains many fretboard patterns.',
    ],
    summary: 'Standard tuning, low to high: E A D G B E (E2 A2 D3 G3 B3 E4). Each string is a 4th above the last, except G to B (a major 3rd).',
    keyPoints: ['E A D G B E.', '4ths, except G–B.'],
    diagrams: [{ type: 'keyboard', notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'], range: ['C2', 'B4'], caption: 'Standard tuning on the keyboard.' }],
    related: ['AH.1.7', 'AH.1.8'],
    links: [TUNER],
  },
  'AH.1.7': {
    more: [
      'Both methods rely on comparing two pitches and listening for beats, the slow pulsing you hear when two notes are almost but not quite in tune. As you get closer, the beats slow down and finally disappear. Tuning by ear trains your hearing, and it is worth checking afterwards with a tuner to see how close you got.',
    ],
    summary: 'Tuning by ear: the 5th-fret method (fret 5 of one string = next open string, fret 4 on the G string = open B), or matching harmonics (5th-fret harmonic = 7th-fret harmonic of the next string).',
    keyPoints: ['Fret 5 = next string (fret 4 for B).', 'Listen for beats to disappear.'],
    diagrams: [{ type: 'fretboard', notes: ['6:5:A', '5:5:D', '4:5:G', '3:4:B', '2:5:E'], frets: [0, 6], caption: 'Unison points for tuning by ear.' }],
    related: ['AH.1.6', 'A.2.1'],
    links: [TUNER],
  },
  'AH.1.8': {
    more: [
      '**App** tuners use your phone’s microphone, which works well in a quiet room but struggles with background noise. **Pedal** tuners sit in an electric guitar’s signal chain and usually mute the output while you tune, which is why they are standard on stage. All three types are accurate enough; the main difference is how well they cope with the environment you play in.',
      'Tune up to the note rather than down to it: if a string is sharp, lower it below the target and then bring it back up. This keeps the string from slipping flat at the tuning post. The Fretwise Tuner works like an app tuner and shows how many cents you are away from the note.',
    ], summary: 'Tuners: clip-on (vibration sensor, good on stage), apps (microphone), pedal (for electric rigs). Pick the note, adjust until the needle centres, tune up to the note.', keyPoints: ['Tune up to the note.'], related: ['AH.1.6'], links: [TUNER] },
  'AH.1.9': {
    more: [
      '**Intonation** is whether notes stay in tune as you play up the neck. It is checked by comparing the 12th-fret harmonic with the fretted note at the 12th fret: if the fretted note is sharp, the saddle is moved back; if flat, it is moved forward. Truss rod adjustments should be made in small turns (about a quarter turn at a time) with time for the neck to settle, so if you are unsure, leave it to a technician.',
    ],
    summary: 'A setup adjusts action (string height), neck relief (truss rod) and intonation (saddle position) so the guitar plays easily and in tune.',
    keyPoints: ['Action = height.', 'Relief = neck bow.', 'Intonation = saddle.'],
    diagrams: [{ type: 'table', head: ['Adjustment', 'Tool', 'Effect'], rows: [['Truss rod', 'Allen key', 'Neck relief (bow)'], ['Saddle height', 'Screwdriver / sanding', 'Action'], ['Saddle position', 'Screw (electric)', 'Intonation'], ['Nut slots', 'Files', 'Action at first frets']], caption: 'Setup adjustments.' }],
    related: ['Z.1.14', 'AH.1.12'],
    links: [{ label: 'Check intonation with the tuner', to: '/tuner' }],
  },
  'AH.1.10': {
    more: [
      'Store the guitar away from heaters, radiators and direct sun, and avoid leaving it in a hot or freezing car. Wood reacts to humidity: very dry air can shrink the fretboard and make fret ends stick out, or even crack the top of an acoustic, while damp air can swell the wood and raise the action. A case with a humidifier pack helps in dry winters.',
      'Polish the body with a cloth made for guitars, and avoid household cleaners, which can damage some finishes. A good routine is a quick wipe after every session, a fretboard clean at each string change, and a check of the strap buttons and loose screws every few months.',
    ], summary: 'Maintenance: wipe strings after playing, clean the fretboard and oil rosewood/ebony occasionally, keep humidity around 45–55% for acoustics, and check hardware.', keyPoints: ['Wipe, humidify, check.'], related: ['AH.1.5'] },
  'AH.1.11': {
    more: [
      'Shape and material matter too. The standard teardrop shape suits most players; small jazz picks with a sharp point give precision for fast lines; triangle picks are easy to hold and have three usable tips. Materials range from soft celluloid to stiffer nylon and very rigid acrylic or metal, each with a slightly different attack and tone.',
      'Picks are cheap, so buy a mixed pack and try them all. Notice how thickness changes your strumming (thin picks give a light, even sound) and your single-note playing (heavier picks give more control). Many players end up using one pick for everything, but some switch depending on the song.',
    ], summary: 'Picks: thin (0.5 mm, strumming), medium (0.7 mm, all-round), heavy (1 mm+, lead and precision); shape and material change attack and tone.', keyPoints: ['Thin strums, heavy leads.'], diagrams: [{ type: 'hand', view: 'pick-grip', caption: 'Hold the pick between the thumb and the side of the index finger.' }], related: ['AH.2.2'] },
  'AH.1.12': {
    more: [
      'To find where buzz comes from, play each string at every fret and note where it happens. Buzz only in the first few frets often means too little neck relief, buzz high up the neck often means too much relief or a high fret, and buzz everywhere suggests the action is too low. A technician can level frets or adjust the setup if your technique is not the cause.',
    ], summary: 'Fret buzz comes from fretting too far from the fret, light pressure, low action, too little relief or a high fret. Fix technique first, then setup.', keyPoints: ['Technique first.', 'Then action, relief, frets.'], related: ['AH.2.8', 'AH.1.9'] },
  'AH.1.13': {
    more: [
      'Famous left-handed players show every option: Jimi Hendrix played right-handed Stratocasters flipped and restrung, while Albert King and Dick Dale played flipped guitars without restringing, so the low strings were at the bottom. Left-handed models are now widely available, although the choice in shops is smaller and some models cost more.',
      'Some left-handed beginners also learn right-handed, because the fretting hand does much of the complex work. There is no single right answer: choose the way that feels most natural and stick with it, since switching later means relearning everything.',
    ], summary: 'Left-handed players can use a left-handed guitar (mirror image), restring a right-handed one, or learn right-handed; chord diagrams must be mirrored.', keyPoints: ['Mirror instruments.'], related: ['AH.1.1'] },
  'AH.1.14': {
    more: [
      'The octave strings on a 12-string add a bright, high layer above the normal notes, and because the paired strings are never perfectly in tune with each other, they create a natural shimmer. The extra strings mean more tension, so 12-strings are often tuned down a semitone or more, and they are harder to fret than a 6-string.',
      'Strumming open chords and arpeggios sound especially good on a 12-string, as do folk and jangle-pop parts. Changing strings takes twice as long, and tuning needs care, so many players own one alongside a regular 6-string and use it on particular songs.',
    ], summary: 'A 12-string guitar pairs each string with a second (octave for the lower four, unison for the top two), giving a shimmering, chorus-like sound.', keyPoints: ['Doubled courses.'], related: ['AH.1.2'] },
  'AH.1.15': {
    more: [
      'A resonator guitar has one or more metal cones inside the body that act like loudspeakers, making the guitar much louder than ordinary acoustics before amplification existed. Square-neck resonators are played on the lap with a bar, and round-neck models can be played normally or with a slide on the finger.',
      'Both instruments are usually tuned to open chords such as open G or open D, so a straight slide across one fret produces a full major chord. Try using a glass or metal slide on a regular guitar in open G to get a feel for the sound before buying a specialised instrument.',
    ], summary: 'Lap steel guitars are played flat with a steel bar; resonator guitars (Dobro, National) use metal cones for volume, common in blues and bluegrass.', keyPoints: ['Steel bar.', 'Metal resonator cones.'], related: ['W.1.12'] },
  'AH.1.16': {
    more: [
      'The bass also has a longer neck and much thicker strings, so many players pluck it with two alternating fingers rather than a pick, although both are common. Listening to the bass part in songs you know is a good first step: you will hear how it moves between chord roots and adds rhythmic drive.',
    ], summary: 'Bass guitar is tuned E A D G, an octave below the guitar’s lowest four strings. Its role is roots and groove with the drums.', keyPoints: ['E A D G, an octave lower.'], diagrams: [{ type: 'staff', clef: 'bass', items: ['E2', 'A2', 'D3', 'G3'], caption: 'Bass open strings as written (sounding an octave lower).' }], related: ['AF.2.4'] },

  // ── AH.2 Body and hands ─────────────────────────────────────
  'AH.2.1': {
    more: [
      '**Standing** with a strap: adjust it so the guitar sits at roughly the same height as when you sit, which keeps your wrists in the same position. Avoid hunching over to look at the fretboard; glance with your eyes rather than leaning your whole body.',
      'Check your posture in a mirror from time to time. Shoulders creeping up toward your ears, a twisted back or a bent fretting wrist are all signs of tension that slow you down and can lead to pain. Short breaks every 20–30 minutes help keep posture relaxed.',
    ], summary: 'Posture: sit or stand upright, guitar close to the body, neck angled slightly up, shoulders relaxed. Keep the same guitar position sitting and standing.', keyPoints: ['Upright, relaxed.'], diagrams: [{ type: 'hand', view: 'posture-sitting', caption: 'Sitting posture.' }, { type: 'hand', view: 'posture-standing', caption: 'Standing posture.' }], related: ['AH.2.10', 'AH.2.6'], links: [GUITAR] },
  'AH.2.2': {
    more: [
      'For strumming, let the pick move with a relaxed wrist and a slightly looser grip, so it glides across the strings. For single-note picking, grip a little more firmly and keep the movement small, mainly from the wrist rather than the elbow or fingers.',
      'A common beginner problem is the pick rotating or slipping. Textured picks or a slightly firmer grip help, but most of the time the pick settles once you stop digging deep into the strings. Aim for the tip to brush the strings, not plunge into them.',
    ], summary: 'Hold the pick between the thumb pad and the side of the first finger, with only a little tip showing; grip firmly but loosely.', keyPoints: ['Little tip showing.', 'Loose grip.'], diagrams: [{ type: 'hand', view: 'pick-grip', caption: 'Pick grip.' }], related: ['AH.1.11'] },
  'AH.2.3': {
    more: [
      'Some players wrap the thumb over the top of the neck for open chords, using it to mute the low E string or even fret bass notes, as Jimi Hendrix famously did. This position gives a strong grip for bends and vibrato but limits finger reach, so many players switch between thumb-behind and thumb-over depending on the passage.',
      'Whichever position you use, keep the thumb relaxed. Squeezing hard tires the hand quickly and does not improve the sound. Test by lightly releasing pressure until the note buzzes, then add just enough to make it clean again.',
    ], summary: 'Keep the fretting thumb behind the neck (around the middle) for reach and stretches; wrap it over the top for bends and blues vibrato.', keyPoints: ['Behind for reach.', 'Over for bends.'], diagrams: [{ type: 'hand', view: 'thumb-behind-neck', caption: 'Thumb behind the neck.' }], related: ['AH.2.4'] },
  'AH.2.4': {
    more: [
      'Strength comes from consistent, relaxed practice rather than force. Spider exercises, in which fingers move across strings in a set pattern, train each finger to move on its own, and simple hammer-on and pull-off drills build the muscles used in legato playing.',
      'Practise slowly and keep fingers close to the strings. Short daily sessions of 5–10 minutes are better than long occasional ones, and the Practice page’s finger exercises and speed trainer give you a structure to follow.',
    ], summary: 'Build finger independence with one-finger-per-fret exercises, spider patterns and slow trills between finger pairs.', keyPoints: ['Spider and 1-2-3-4 drills.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2-------4---|\nE|1-------3-------|', caption: 'A spider-style independence pattern (original variation).', perBeat: 2, beatsPerBar: 4 }], related: ['AM.1.20'], links: [{ label: 'Spider exercise', to: '/practice' }] },
  'AH.2.5': {
    more: [
      'The picking-hand letters continue with **i** (índice, index), **m** (medio, middle) and **a** (anular, ring); the little finger is rarely used but is sometimes marked **c** or **e**. These letters appear in classical and fingerstyle music, while fretting fingers appear as numbers above notes or inside chord diagrams.',
      'Learning the numbering makes chord diagrams and tabs easier to read, and helps you follow lessons and arrangements that specify which fingers to use. Practise naming fingers aloud when learning new chords so the numbers become automatic.',
    ], summary: 'Fretting fingers are numbered 1 (index) to 4 (pinky), thumb T; picking-hand fingers are p (thumb), i (index), m (middle), a (ring).', keyPoints: ['1–4 fretting.', 'p i m a picking.'], diagrams: [{ type: 'hand', view: 'fingerstyle', caption: 'p i m a.' }], related: ['D.4.4'] },
  'AH.2.6': {
    more: [
      'Simple daily habits reduce the risk: warm up before playing, keep your wrist as straight as is practical, use the lightest pressure that gives a clean note, and take a break every 20–30 minutes. Shaking out your hands and stretching gently between sessions helps too.',
    ], summary: 'Avoid injury: warm up, take breaks every 20–30 minutes, keep wrists straight, use light pressure and stop if you feel pain.', keyPoints: ['Breaks, light pressure, straight wrists.'], diagrams: [{ type: 'hand', view: 'wrist', caption: 'Keep the wrist neutral.' }], related: ['AH.2.7'] },
  'AH.2.7': {
    more: [
      'A typical routine: a minute of gentle stretches, two minutes of slow chromatic patterns, two minutes of a scale you know, and a few slow chord changes. Keep tempos comfortable and focus on relaxed hands, not speed.',
      'On cold days or after a long break, warm up longer. Warming up also helps you focus mentally, so treat it as the first part of practice rather than an extra chore.',
    ], summary: 'A 5–10 minute warm-up: stretches, slow chromatic runs, a few chord changes and a scale at a comfortable tempo.', keyPoints: ['Slow and gentle.'], related: ['AH.2.6'], links: [{ label: 'Practice routines', to: '/practice' }] },
  'AH.2.8': {
    more: [
      'Pressing in the middle of the fret space or too close to the previous fret needs more pressure and often buzzes. Pressing right on top of the fret wire mutes the note. Arch your fingers so the tips press down without touching neighbouring strings, and keep fingernails short.',
      'Practise by playing a slow chromatic pattern, placing each finger just behind the fret and using the lightest pressure that sounds clean. This builds accuracy and saves effort, which pays off when chords and fast lines get harder.',
    ], summary: 'Fret just behind the fret wire with the fingertip, using the least pressure that gives a clean note.', keyPoints: ['Behind the fret.', 'Fingertips.', 'Light pressure.'], diagrams: [{ type: 'hand', view: 'fingertip', caption: 'Fingertip just behind the fret.' }], related: ['AH.1.12'] },
  'AH.2.9': {
    more: [
      'Practise muting by playing a single string and making sure nothing else rings, then switching strings and checking again. Over time it becomes automatic, and your playing will sound much cleaner and more professional.',
    ], summary: 'Mute unwanted strings with the fretting fingers’ undersides and pads, and with the picking hand’s palm and fingers.', keyPoints: ['Both hands mute.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Picking-hand muting.' }], related: ['D.4.4'] },
  'AH.2.10': {
    more: [
      'A strap that is too high can cramp the picking arm and shoulder. Try a few positions, play for several minutes in each, and choose the one where both wrists stay fairly straight and comfortable. Many players settle on a moderate height and keep it the same for every guitar.',
      'Use a wide, padded strap for heavy guitars to spread the weight across the shoulder, and add strap locks so the guitar cannot fall. Good ergonomics lets you practise longer without pain.',
    ], summary: 'Strap height: wear the guitar at about the same height standing as when sitting, so your hands work the same way.', keyPoints: ['Same height sitting and standing.'], related: ['AH.2.1'] },

  // ── AH.3 Tunings ────────────────────────────────────────────
  'AH.3.1': {
    more: [
      '**Drop C** (C G C F A D) and **Drop B** (B F♯ B E G♯ C♯) keep the same shapes but lower everything further for heavier riffs, often with thicker strings to keep tension. Retuning only the low string is quick, so many players switch to Drop D between songs on stage.',
    ], summary: 'Drop D lowers the low E to D, giving one-finger power chords and a heavier sound; Drop C and Drop B lower everything further for metal.', keyPoints: ['Low string down a whole step.', 'One-finger power chords.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|5-5---3-3---0---|\nA|5-5---3-3---0---|\nD|5-5---3-3---0---|', caption: 'One-finger power chords in drop D (original example).', perBeat: 2, beatsPerBar: 4, tuning: 'drop-d' }], related: ['X.1.23'], links: [tuning('Tune to drop D')] },
  'AH.3.2': {
    more: [
      'These tunings make bending easier, because the strings are slacker, and suit singers who find standard pitch too high. Many classic rock and blues guitarists, including Jimi Hendrix and Stevie Ray Vaughan, tuned down a half step.',
      'On guitar, try playing familiar chords in half-step down: they sound darker and fuller. If you play with others, remember that a G shape now sounds as G♭ (F♯), so tell the band which key you are actually playing in.',
    ], summary: 'Half-step down (E♭ standard) and whole-step down (D standard) lower all strings, easing bends and suiting singers’ ranges.', keyPoints: ['All strings down.', 'Same shapes.'], related: ['AH.3.1'], links: [tuning('Tune down')] },
  'AH.3.3': {
    more: [
      'Open tunings also invite new chord shapes and drones that would be impossible in standard. Experiment by fretting simple shapes on two or three strings while the open strings ring, and you will find many fresh sounds quickly.',
    ], summary: 'Open tunings make a chord when strummed open: open G (D G D G B D), open D (D A D F♯ A D), open E, open A, open C. Great for slide.', keyPoints: ['Open strings = chord.', 'Slide friendly.'], diagrams: [{ type: 'table', head: ['Tuning', 'Low → high'], rows: [['Open G', 'D G D G B D'], ['Open D', 'D A D F♯ A D'], ['Open E', 'E B E G♯ B E'], ['Open A', 'E A E A C♯ E'], ['Open C', 'C G C G C E']], caption: 'Open tunings.' }], related: ['W.1.12'], links: [tuning('Tune to an open tuning')] },
  'AH.3.4': {
    more: [
      'The tuning makes open strings ring against fretted notes, creating rich drones and modal sounds. Many players use it for Celtic melodies, fingerstyle pieces and atmospheric rock.',
      'On guitar, retune to DADGAD and strum the open strings, then fret simple shapes on the top strings while the open strings ring. Try a D5 and a G chord with open strings, and listen for the shimmering quality.',
    ], summary: 'DADGAD (D A D G A D) is a suspended tuning loved in Celtic and modern folk fingerstyle.', keyPoints: ['Dsus4 open.'], related: ['AB.4.2'], links: [tuning('Tune to DADGAD')] },
  'AH.3.5': {
    more: [
      'Nashville tuning is often used to double a normal guitar part in the studio, creating a 12-string-like shimmer when the two are mixed together. It appears in country, pop and rock recordings.',
      'On guitar, if you have a spare guitar, string it with the thin strings of a 12-string set and tune to the octave pitches. Play the same chords as a normal guitar and listen to how bright and airy they sound.',
    ], summary: 'Nashville (high-strung) tuning replaces the lower four strings with thin strings tuned an octave higher, for a shimmering 12-string-like sound.', keyPoints: ['High octave strings.'], related: ['AH.1.14'] },
  'AH.3.6': {
    more: [
      'Fripp developed it in the 1980s and taught it in his Guitar Craft courses. The fifths tuning makes scale and chord shapes consistent and gives open-voiced, wide-sounding chords, but standard chord shapes no longer work.',
      'Experimenting with it can refresh your ear and challenge habits. It is usually tried with a dedicated guitar and lighter strings, since the top string is tuned higher than usual.',
    ], summary: 'Robert Fripp’s New Standard Tuning (C G D A E G) uses 5ths and a minor 3rd at the top.', keyPoints: ['Mostly 5ths.'], related: ['AH.3.8'] },
  'AH.3.7': {
    more: [
      'Extended-range guitars are common in progressive metal and djent, where low riffs and wide-range arpeggios are central. They also appear in jazz, where seven-string players such as George Van Eps and Bucky Pizzarelli used the low string for bass lines.',
      'On guitar, if you try a 7-string, start by playing your usual shapes on the top six strings and use the low B only for bass notes and power chords. Muting becomes more important, because the extra string rings easily.',
    ], summary: '7-string (low B), 8-string (low F♯ and B) and baritone guitars (longer scale, tuned lower, e.g. B to B) extend the range downward.', keyPoints: ['Extended low range.'], related: ['X.1.8'] },
  'AH.3.8': {
    more: [
      'All-fourths tuning makes the fretboard symmetrical, so a pattern learned on one pair of strings works everywhere. Jazz guitarists such as Stanley Jordan have used it, though common open-chord shapes change.',
      'On guitar, try retuning the B and E strings up a semitone (to C and F) and play scales. You will notice that shapes stay the same across all strings, which can help you visualise the fretboard.',
    ], summary: 'All-fourths tuning (E A D G C F) makes every string a 4th apart, so every shape is the same on every string set.', keyPoints: ['Symmetric shapes.'], related: ['AI.1.7'], links: [tuning('Tune to all fourths')] },
  'AH.3.9': {
    more: [
      'A partial capo covers only some strings, for example strings 3–5 at fret 2, so the open strings sound E B E A B E: an Esus4 drone that feels like an open tuning without retuning. Capos are used to match a singer’s range or to keep open-string resonance in higher keys.',
      'On guitar, try a capo at the 2nd, 4th and 7th frets with G, C and D shapes, and listen to how the colour changes. Use the rule “shape + capo fret” to work out which shapes give the key you need.',
    ],
    summary: 'A capo clamps across a fret to raise the pitch of all open strings; a partial capo covers only some strings for open-tuning sounds in standard tuning.',
    keyPoints: ['Raises key, keeps shapes.'],
    diagrams: [{ type: 'table', head: ['Capo', 'G shape sounds as'], rows: [['1', 'A♭'], ['2', 'A'], ['3', 'B♭'], ['4', 'B'], ['5', 'C']], caption: 'Capo and key.' }],
    related: ['H.2.2'],
    links: [{ label: 'Chord shapes', to: '/chords' }],
  },
} satisfies DeepeningMap
