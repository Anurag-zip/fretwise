import type { DeepeningMap } from '../explanations'

// Section D · Dynamics, Articulation & Expression: deep lessons (merged on top of explanations/D.ts).

export default {
  'D.1.1': {
    summary: 'Dynamic markings tell you how loud to play, from ppp (as soft as possible) to fff (as loud as possible). They come from Italian: piano = soft, forte = loud, mezzo = moderately.',
    more: [
      'The common scale: pp, p, mp, mf, f, ff. Dynamics are relative to the piece and the instrument; mf in a ballad is quieter than mf in a rock anthem. They describe intention more than decibels.',
      'On guitar, dynamics come from picking force, pick angle, where you pick (near the bridge is brighter and feels louder), and fingers vs pick. Even with distortion (which compresses), playing softer cleans up the sound, and the volume knob is a dynamic control.',
    ],
    keyPoints: ['ppp pp p mp mf f ff fff.', 'Relative, not absolute.', 'Guitar: picking force, position, volume knob.'],
    diagrams: [{ type: 'table', head: ['Mark', 'Italian', 'Meaning'], rows: [['pp', 'pianissimo', 'Very soft'], ['p', 'piano', 'Soft'], ['mp', 'mezzo-piano', 'Moderately soft'], ['mf', 'mezzo-forte', 'Moderately loud'], ['f', 'forte', 'Loud'], ['ff', 'fortissimo', 'Very loud']], caption: 'The dynamic scale.' }],
    history: ['The piano is named after dynamics: Cristofori’s "gravicembalo col piano e forte" (about 1700) was a harpsichord that could play soft and loud.'],
    morePractice: ['Strum one chord for 8 bars, playing two bars each at p, mp, mf and f, keeping the tempo steady.'],
    related: ['D.1.2', 'D.1.3', 'D.4.5'],
    links: [{ label: 'Strumming practice', to: '/practice' }],
  },
  'D.1.2': {
    summary: 'A crescendo (cresc., <) gradually gets louder; a decrescendo or diminuendo (dim., >) gradually gets softer. The wedge shapes are called hairpins.',
    more: [
      'Hairpins show where the change starts and ends. A swell (< >) rises and falls within a phrase. A long crescendo is a classic build into a chorus: strum lighter at the start of the pre-chorus and dig in gradually. On electric guitar, a volume-pedal or volume-knob swell turns plucked notes into violin-like attacks.',
    ],
    keyPoints: ['< = cresc., > = dim./decresc.', 'Gradual, over the length of the hairpin.', 'Great for builds into choruses.'],
    related: ['D.1.1', 'D.1.3'],
  },
  'D.1.3': {
    summary: 'Sforzando (sfz) is a sudden strong accent on one note; fortepiano (fp) means loud then immediately soft; subito means suddenly (subito p = suddenly soft).',
    more: [
      'These are sharp contrasts, not gradual changes. An fp chord followed by a crescendo is a classic orchestral build. On guitar, a hard strum then a quick palm-mute or volume drop imitates fp.',
    ],
    keyPoints: ['sfz = sudden accent.', 'fp = loud, then soft.', 'subito = suddenly.'],
    related: ['D.1.2', 'D.1.4'],
  },
  'D.1.4': {
    summary: 'Accent marks make single notes stand out: > (accent) means louder attack; ^ (marcato) is stronger and often shorter.',
    more: [
      'Accents create rhythm inside a pattern: accenting beats 2 and 4 of a strum gives a backbeat; accenting every third eighth creates a cross-rhythm. Accent with picking force, not by rushing.',
    ],
    keyPoints: ['> = accent.', '^ = marcato, stronger.', 'Accents shape rhythm.'],
    diagrams: [{ type: 'strum', pattern: 'D U >D U D U >D U', caption: 'Accents on beats 2 and 4 of an eighth-note strum.' }],
    related: ['D.2.4', 'D.1.3'],
    links: [{ label: 'Strumming practice', to: '/practice' }],
  },
  'D.2.1': {
    summary: 'Staccato (a dot over or under the note) means short and detached; staccatissimo (a wedge) means very short.',
    more: [
      'Staccato shortens the note, usually to about half its value, leaving silence after. On guitar, release fretting pressure right after picking (or mute with the palm) to stop the note. Funk rhythm guitar and ska are full of staccato chords.',
    ],
    keyPoints: ['Dot = short.', 'Wedge = very short.', 'Guitar: release pressure or palm mute.'],
    diagrams: [{ type: 'strum', pattern: 'D X D X D X D X', caption: 'Staccato chords: strum, then choke (X) straight away.' }],
    related: ['D.2.2', 'D.2.5'],
  },
  'D.2.2': {
    summary: 'Legato means smooth and connected, with no gaps; a slur over different notes marks a legato group. On guitar, legato is hammer-ons, pull-offs and slides.',
    more: [
      'For a guitarist, legato means one pick attack for several notes. It sounds fluid and saves picking effort, which is why fast rock and fusion players use it. Even when picking each note, keep fingers down until the next note sounds to avoid gaps.',
    ],
    keyPoints: ['Smooth, connected.', 'Slur = legato group.', 'Guitar: h, p, slides.'],
    diagrams: [{ type: 'tab', tab: 'e|5h7p5h8p5h7p5---|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'A legato phrase on the high e: one pick stroke, the rest hammered and pulled (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['D.2.1', 'B.2.25'],
    links: [{ label: 'Legato licks in Riffs & Solos', to: '/solos?tab=library' }],
  },
  'D.2.3': {
    summary: 'Tenuto (a short line over the note) means hold the note for its full value, often with slight weight.',
    more: [
      'It can also mean a slight emphasis or a slight lengthening. On guitar, keep the fretting finger down and let the note ring for its whole value before moving.',
    ],
    keyPoints: ['Line = full length.', 'Slight weight.', 'Do not cut short.'],
    related: ['D.2.1', 'D.2.5'],
  },
  'D.2.4': {
    summary: 'Marcato (^) means strongly marked: a heavy accent, often slightly detached.',
    more: [
      'It is stronger than a normal accent (>). Power-chord stabs at the end of a rock riff are marcato in feel.',
    ],
    keyPoints: ['^ = strong, marked.', 'Stronger than >.', 'Often slightly separated.'],
    related: ['D.1.4', 'D.2.1'],
  },
  'D.2.5': {
    summary: 'Portato (mezzo-staccato), shown as dots under a slur or a line plus dot, is between legato and staccato: gently separated notes.',
    more: [
      'Think "slightly detached but singing". On guitar, pick each note and release a fraction early, without full muting.',
    ],
    keyPoints: ['Dots under a slur or line + dot.', 'Gently separated.', 'Between legato and staccato.'],
    related: ['D.2.1', 'D.2.2', 'D.2.3'],
  },
  'D.3.1': {
    summary: 'Ornaments decorate a note. A trill (tr) alternates rapidly with the note above; a mordent flicks once to a neighbour and back; a turn circles the note (above, note, below, note).',
    more: [
      'On guitar, trills are fast hammer-on/pull-off pairs; mordents are a quick hammer-pull; turns can be done with legato too. They are central to Baroque music and to Celtic and bluegrass melodies.',
    ],
    keyPoints: ['Trill = rapid alternation.', 'Mordent = one quick neighbour.', 'Turn = above–note–below–note.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|5h7p5h7p5h7p5---|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'A trill on the G string with hammer-ons and pull-offs.', perBeat: 4, beatsPerBar: 4 }],
    related: ['D.3.2', 'D.3.7'],
  },
  'D.3.2': {
    summary: 'Grace notes are small notes before a main note. An acciaccatura (slashed) is crushed in very quickly; an appoggiatura (unslashed) takes real time from the main note and leans on it.',
    more: [
      'On guitar, an acciaccatura is a quick hammer-on or slide into the note, a staple of blues and country. Appoggiaturas are expressive dissonances that resolve: they shape melody and harmony.',
    ],
    keyPoints: ['Slashed = quick (acciaccatura).', 'Unslashed = leaning (appoggiatura).', 'Guitar: grace hammer-ons and slides.'],
    related: ['D.3.1', 'D.3.3'],
  },
  'D.3.3': {
    summary: 'A glissando slides through the pitches between two notes; portamento is a smooth, expressive slide (as a singer or violinist does). On guitar, both are slides.',
    more: [
      'Written as a line (sometimes wavy) with "gliss.". On guitar, a slide (/ or \\ in tab) with the fretting finger or a bottleneck slide; on the whammy bar, a dive. Harps and pianos do glissandi over the white keys or strings.',
    ],
    keyPoints: ['Line + gliss.', 'Portamento = expressive slide.', 'Guitar: /, \\, bottleneck, whammy.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|/7---7\\5--------|\nD|------------/7--|\nA|----------------|\nE|----------------|', caption: 'Slides into and out of notes (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['D.3.2', 'D.3.4'],
  },
  'D.3.4': {
    summary: 'Vibrato is a regular, small wavering of pitch that makes a sustained note sing. On guitar it is done by bending the string slightly back and forth, or by rocking the finger along the string (classical style).',
    more: [
      'Width (how far the pitch moves) and speed define the character: narrow and fast sounds nervous; wide and slow sounds bluesy. Practise with a metronome: two or three pushes per beat in time with the music. In tab it is shown with ~.',
    ],
    keyPoints: ['Pitch wobble.', 'Width and speed define the style.', 'Practise in time.'],
    diagrams: [{ type: 'wave', waves: [{ cycles: 6, amp: 0.8, label: 'Pitch over time with vibrato' }], caption: 'Vibrato as a regular wave in pitch.' }],
    related: ['D.3.5', 'D.3.3'],
    links: [{ label: 'Check pitch movement on the tuner', to: '/tuner' }],
  },
  'D.3.5': {
    summary: 'Tremolo has two meanings: rapid repetition of one note (tremolo picking) or a rapid fluctuation in volume (an amp tremolo effect). The "tremolo bar" on guitars actually produces vibrato.',
    more: [
      'In notation, slashes through the stem mean repeated notes (one slash = eighths, two = sixteenths, three = as fast as possible). Tremolo picking is a metal and surf staple; amp tremolo (volume pulses) is a vintage sound.',
    ],
    keyPoints: ['Repeated notes (slashes on the stem).', 'Or volume pulsing (effect).', 'The whammy bar is really vibrato.'],
    related: ['D.3.4'],
    links: [{ label: 'Tremolo picking drills', to: '/practice' }],
  },
  'D.3.6': {
    summary: 'A wavy vertical line before a chord means arpeggiate it: roll the notes quickly from bottom to top (or top to bottom with an arrow).',
    more: [
      'On guitar, a slow strum with the thumb or pick does it naturally. Classical guitar scores use it often to soften chords.',
    ],
    keyPoints: ['Wavy line = roll the chord.', 'Bottom to top by default.', 'Slow strum on guitar.'],
    related: ['D.3.1'],
    links: [{ label: 'Arpeggio patterns', to: '/practice' }],
  },
  'D.3.7': {
    summary: 'Baroque composers listed ornament symbols with their realisations in ornament tables, such as Bach’s for his son Wilhelm Friedemann (1720) and François Couperin’s (1713).',
    more: [
      'Baroque trills usually start on the upper note and on the beat, unlike later trills. Performers were expected to add ornaments in repeats. Modern editions often include such a table.',
    ],
    keyPoints: ['Tables explain symbols.', 'Baroque trills start on the upper note.', 'Add ornaments in repeats.'],
    related: ['D.3.1', 'D.4.6'],
  },
  'D.4.1': {
    summary: 'Italian expression words describe character: dolce (sweetly), cantabile (singing), espressivo (expressively), con brio (with spirit), agitato (agitated), maestoso (majestic).',
    more: [
      'They tell you how a passage should feel, which affects touch, vibrato, tone and timing. On guitar, cantabile may mean playing the melody nearer the neck for a warmer tone, with vibrato.',
    ],
    keyPoints: ['Words describe mood.', 'Affect tone, touch and timing.'],
    diagrams: [{ type: 'table', head: ['Term', 'Meaning'], rows: [['dolce', 'Sweetly'], ['cantabile', 'In a singing style'], ['espressivo', 'Expressively'], ['con brio', 'With vigour'], ['agitato', 'Agitated'], ['maestoso', 'Majestic'], ['sotto voce', 'In an undertone']], caption: 'Common expression terms.' }],
    related: ['D.4.5', 'D.1.1'],
  },
  'D.4.2': {
    summary: 'Phrase marks are long curves over a musical sentence; breath marks (’ or ✓) show where to take a breath or a tiny break.',
    more: [
      'Guitarists do not breathe through their instrument, but phrasing like a singer (and actually breathing with the phrase) makes solos sound vocal. Short pauses between phrases let the music breathe.',
    ],
    keyPoints: ['Phrase curve = musical sentence.', 'Breath mark = small break.', 'Phrase solos like a singer.'],
    related: ['D.4.3', 'D.4.5'],
  },
  'D.4.3': {
    summary: 'A caesura (//, "railroad tracks") is a short silence where time stops briefly; G.P. (general pause) means the whole ensemble is silent.',
    more: [
      'Rock bands use the same effect: everyone stops dead for a beat before the final chorus. Count through it unless a leader cues the restart.',
    ],
    keyPoints: ['// = break in time.', 'G.P. = everyone silent.'],
    related: ['D.4.2', 'C.2.7'],
  },
  'D.4.4': {
    summary: 'Guitar notation adds its own symbols: P.M. (palm mute), let ring, H and P (hammer-on, pull-off), sl. (slide), harm. (harmonic), b (bend), ~ (vibrato), x (dead note), circled numbers (strings).',
    more: [
      'Natural harmonics are often written with diamond noteheads and "harm." or "N.H."; artificial harmonics "A.H.", pinch harmonics "P.H.". Fingerstyle uses p i m a for the picking-hand fingers (thumb, index, middle, ring). Roman numerals above the staff give the position (V = 5th position).',
    ],
    keyPoints: ['P.M., let ring, H/P, sl., harm.', 'Circled numbers = strings; Roman numerals = position.', 'p i m a = picking fingers.'],
    diagrams: [
      { type: 'tab', tab: 'PM------\ne|--------|\nB|--------|\nG|--------|\nD|--------|\nA|--------|\nE|0-0-0-0-|', caption: 'Palm-muted eighths on the low E (P.M. line above the tab).', perBeat: 2, beatsPerBar: 4 },
      { type: 'table', head: ['Symbol', 'Meaning'], rows: [['P.M.', 'Palm mute'], ['H / P', 'Hammer-on / pull-off'], ['sl. or /', 'Slide'], ['harm. / N.H.', 'Natural harmonic'], ['A.H. / P.H.', 'Artificial / pinch harmonic'], ['b, r', 'Bend, release'], ['x', 'Dead (muted) note'], ['let ring', 'Let notes sustain'], ['p i m a', 'Thumb, index, middle, ring']], caption: 'Guitar-specific symbols.' },
    ],
    related: ['B.2.18', 'D.2.2'],
    links: [{ label: 'Tabs with techniques', to: '/solos?tab=library' }],
  },
  'D.4.5': {
    summary: 'Interpretation is everything the notes do not say: tone, timing, dynamics and phrasing choices that make a performance personal and convincing.',
    more: [
      'Ask: where is the phrase going? What is the high point? What is the mood? Listen to several versions of the same piece and notice what changes. Record yourself and compare.',
    ],
    keyPoints: ['Shape each phrase toward a goal.', 'Use dynamics and timing deliberately.', 'Listen, compare, record.'],
    related: ['D.4.1', 'D.4.2', 'C.2.6'],
    links: [{ label: 'Record yourself in the looper', to: '/looper' }],
  },
  'D.4.6': {
    summary: 'Historically informed performance (HIP) tries to play older music as it was played in its time: period instruments, tunings, ornaments and styles.',
    more: [
      'It uses lower pitches (A = 415 Hz for Baroque), gut strings, little vibrato, and evidence from treatises. For guitarists, it means lute and Baroque guitar practice: re-entrant tunings, rasgueado, ornaments.',
    ],
    keyPoints: ['Period instruments and pitch.', 'Evidence from treatises.', 'Baroque guitar and lute practice.'],
    related: ['D.3.7', 'B.1.9'],
  },
} satisfies DeepeningMap
