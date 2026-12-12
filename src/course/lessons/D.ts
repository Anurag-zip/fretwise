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
      'Hairpins show where the change starts and ends. A swell (< >) rises and falls within a phrase. A long crescendo is a classic build into a chorus: strum lighter at the start of the pre-chorus and dig in gradually. On electric guitar, a volume-pedal or volume-knob swell turns plucked notes into violin-like attacks.', 'A good crescendo is planned: decide the starting and ending dynamic, then spread the change evenly so you do not reach full volume too early. A common mistake is to jump straight to loud at the start of the hairpin, leaving nowhere to go. Save the biggest increase for the last bar.', 'On guitar you have several tools for a crescendo: strum harder, strum more strings, move the pick towards the bridge, roll up the volume knob, or switch from single notes to full chords. Combining two or three of these gives a much more convincing build than force alone.'],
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
      'Accents create rhythm inside a pattern: accenting beats 2 and 4 of a strum gives a backbeat; accenting every third eighth creates a cross-rhythm. Accent with picking force, not by rushing.', 'Accents only work relative to the notes around them. To accent clearly, keep the unaccented notes lighter rather than making the accent extremely loud. This contrast, not sheer volume, is what makes rhythms such as a reggae skank or a funk groove come alive.', 'Practise accenting by playing steady eighth notes on one string and moving one accent through every position in the bar: beat 1, the “&” of 1, beat 2, and so on. Then try two accents per bar, such as 1 and the “&” of 2. You will discover many classic rhythm patterns this way.'],
    keyPoints: ['> = accent.', '^ = marcato, stronger.', 'Accents shape rhythm.'],
    diagrams: [{ type: 'strum', pattern: 'D U >D U D U >D U', caption: 'Accents on beats 2 and 4 of an eighth-note strum.' }],
    related: ['D.2.4', 'D.1.3'],
    links: [{ label: 'Strumming practice', to: '/practice' }],
  },
  'D.2.1': {
    summary: 'Staccato (a dot over or under the note) means short and detached; staccatissimo (a wedge) means very short.',
    more: [
      'Staccato shortens the note, usually to about half its value, leaving silence after. On guitar, release fretting pressure right after picking (or mute with the palm) to stop the note. Funk rhythm guitar and ska are full of staccato chords.', 'Staccato does not mean faster: the notes still start exactly on time; only their length shrinks. A classic error is to rush staccato passages because the gaps feel like empty time. Keep counting the subdivisions in the silences.', 'For chords, staccato is done by releasing pressure with the fretting hand immediately after the strum, so the strings stop ringing. For single notes, lift the finger slightly or touch the string with the picking hand. Practising both gives you control over the length of every note you play.'],
    keyPoints: ['Dot = short.', 'Wedge = very short.', 'Guitar: release pressure or palm mute.'],
    diagrams: [{ type: 'strum', pattern: 'D X D X D X D X', caption: 'Staccato chords: strum, then choke (X) straight away.' }],
    related: ['D.2.2', 'D.2.5'],
  },
  'D.2.2': {
    summary: 'Legato means smooth and connected, with no gaps; a slur over different notes marks a legato group. On guitar, legato is hammer-ons, pull-offs and slides.',
    more: [
      'For a guitarist, legato means one pick attack for several notes. It sounds fluid and saves picking effort, which is why fast rock and fusion players use it. Even when picking each note, keep fingers down until the next note sounds to avoid gaps.', 'A slur over notes of different pitch is not the same as a tie, which joins two notes of the same pitch into one longer note. On guitar, slurred notes are usually played with hammer-ons, pull-offs or slides, so only the first note is picked.', 'For legato to sound smooth, the hammered and pulled notes must be about as loud as the picked ones. Practise slowly, listening for any dips in volume, and use firm, accurate finger strikes right behind the fret. Strong pull-offs need a slight sideways flick, not just lifting the finger.'],
    keyPoints: ['Smooth, connected.', 'Slur = legato group.', 'Guitar: h, p, slides.'],
    diagrams: [{ type: 'tab', tab: 'e|5h7p5h8p5h7p5---|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'A legato phrase on the high e: one pick stroke, the rest hammered and pulled (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['D.2.1', 'B.2.25'],
    links: [{ label: 'Legato licks in Riffs & Solos', to: '/solos?tab=library' }],
  },
  'D.2.3': {
    summary: 'Tenuto (a short line over the note) means hold the note for its full value, often with slight weight.',
    more: [
      'It can also mean a slight emphasis or a slight lengthening. On guitar, keep the fretting finger down and let the note ring for its whole value before moving.', 'Tenuto is often used to tell players not to shorten a note that would otherwise be played detached, for example in a passage of staccato notes. It can also ask for a slight stress, so the note feels weighted and important without being accented sharply.', 'In practice, tenuto notes on guitar need two things: keep the fretting finger pressed until exactly the next note, and avoid muting the string early with the picking hand. Playing a melody with tenuto on every note is a good exercise in sustain and smooth connection.'],
    keyPoints: ['Line = full length.', 'Slight weight.', 'Do not cut short.'],
    related: ['D.2.1', 'D.2.5'],
  },
  'D.2.4': {
    summary: 'Marcato (^) means strongly marked: a heavy accent, often slightly detached.',
    more: [
      'It is stronger than a normal accent (>). Power-chord stabs at the end of a rock riff are marcato in feel.', 'Marcato appears where composers want a forceful, declamatory sound: the opening of a march, a big orchestral hit, or a strong rhythmic figure. The notes are usually separated slightly, so each attack stands out on its own.', 'On guitar, play marcato with a strong, decisive pick attack and a short release, often with downstrokes only. Power-chord stabs, accented single notes in a riff, and big final chords are natural marcato moments. Be careful not to rush: forceful playing tends to push the tempo.'],
    keyPoints: ['^ = strong, marked.', 'Stronger than >.', 'Often slightly separated.'],
    related: ['D.1.4', 'D.2.1'],
  },
  'D.2.5': {
    summary: 'Portato (mezzo-staccato), shown as dots under a slur or a line plus dot, is between legato and staccato: gently separated notes.',
    more: [
      'Think "slightly detached but singing". On guitar, pick each note and release a fraction early, without full muting.', 'Portato is common in slow, lyrical music where the composer wants each note to have a soft pulse, almost like speaking each syllable gently. String players produce it by gently re-pressing the bow without stopping it; pianists by lifting the hand slightly between notes.', 'On guitar, the effect comes from picking every note with a soft attack and releasing pressure just before the next note, so there is a tiny breath between them. It is useful in ballads and fingerstyle pieces where pure legato sounds too smooth and staccato too dry.'],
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
      'On guitar, an acciaccatura is a quick hammer-on or slide into the note, a staple of blues and country. Appoggiaturas are expressive dissonances that resolve: they shape melody and harmony.', 'The appoggiatura is especially expressive because it is a dissonance on a strong beat that resolves by step. In many melodies, the emotional “sigh” comes from exactly this: a note outside the chord landing on the beat and then falling into a chord tone.', 'On guitar, try the difference on a simple melody: play a quick hammer-on from the note below (acciaccatura), then instead hold the note above on the beat and step down to the chord tone (appoggiatura). The first sounds like an ornament; the second sounds like a sigh.'],
    keyPoints: ['Slashed = quick (acciaccatura).', 'Unslashed = leaning (appoggiatura).', 'Guitar: grace hammer-ons and slides.'],
    related: ['D.3.1', 'D.3.3'],
  },
  'D.3.3': {
    summary: 'A glissando slides through the pitches between two notes; portamento is a smooth, expressive slide (as a singer or violinist does). On guitar, both are slides.',
    more: [
      'Written as a line (sometimes wavy) with "gliss.". On guitar, a slide (/ or \\ in tab) with the fretting finger or a bottleneck slide; on the whammy bar, a dive. Harps and pianos do glissandi over the white keys or strings.', 'On instruments with frets or keys, a true continuous glissando is impossible, so players either slide through every semitone (guitar, harp) or play a very fast scale. On fretless instruments, trombone and voice, portamento produces a truly smooth pitch change.', 'For guitarists, slides need steady pressure and a relaxed hand. Practise sliding between two notes with a metronome, arriving exactly on the beat. Long slides into a chord are a classic way to start a phrase, and slides with a bottleneck give true portamento between pitches.'],
    keyPoints: ['Line + gliss.', 'Portamento = expressive slide.', 'Guitar: /, \\, bottleneck, whammy.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|/7---7\\5--------|\nD|------------/7--|\nA|----------------|\nE|----------------|', caption: 'Slides into and out of notes (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['D.3.2', 'D.3.4'],
  },
  'D.3.4': {
    summary: 'Vibrato is a regular, small wavering of pitch that makes a sustained note sing. On guitar it is done by bending the string slightly back and forth, or by rocking the finger along the string (classical style).',
    more: [
      'Width (how far the pitch moves) and speed define the character: narrow and fast sounds nervous; wide and slow sounds bluesy. Practise with a metronome: two or three pushes per beat in time with the music. In tab it is shown with ~.', 'Vibrato became a standard part of string and vocal playing during the 20th century; earlier musicians often used it more sparingly, as an ornament. Today, vibrato style is strongly linked to genre: classical guitarists move along the string, while rock and blues players bend across it.', 'To develop vibrato, start slowly: push the string up a little and let it return, in time with a metronome at about 60 BPM, two cycles per beat. Increase speed gradually and make sure the pitch returns to the true note each time. Then practise different widths to suit different styles.'],
    keyPoints: ['Pitch wobble.', 'Width and speed define the style.', 'Practise in time.'],
    diagrams: [{ type: 'wave', waves: [{ cycles: 6, amp: 0.8, label: 'Pitch over time with vibrato' }], caption: 'Vibrato as a regular wave in pitch.' }],
    related: ['D.3.5', 'D.3.3'],
    links: [{ label: 'Check pitch movement on the tuner', to: '/tuner' }],
  },
  'D.3.5': {
    summary: 'Tremolo has two meanings: rapid repetition of one note (tremolo picking) or a rapid fluctuation in volume (an amp tremolo effect). The "tremolo bar" on guitars actually produces vibrato.',
    more: [
      'In notation, slashes through the stem mean repeated notes (one slash = eighths, two = sixteenths, three = as fast as possible). Tremolo picking is a metal and surf staple; amp tremolo (volume pulses) is a vintage sound.', 'Notated tremolo between two different notes (written with beams between two notes) means alternating them quickly, similar to a trill but often wider. Orchestral strings use it for tension and excitement, and it is a common texture in film music.', 'On guitar, tremolo picking needs a relaxed hand and a tiny motion from the wrist. Start with sixteenth notes at a comfortable tempo and increase gradually. Avoid tensing the forearm, which causes fatigue. Combine it with a melody on one string for a mandolin-like or surf sound.'],
    keyPoints: ['Repeated notes (slashes on the stem).', 'Or volume pulsing (effect).', 'The whammy bar is really vibrato.'],
    related: ['D.3.4'],
    links: [{ label: 'Tremolo picking drills', to: '/practice' }],
  },
  'D.3.6': {
    summary: 'A wavy vertical line before a chord means arpeggiate it: roll the notes quickly from bottom to top (or top to bottom with an arrow).',
    more: [
      'On guitar, a slow strum with the thumb or pick does it naturally. Classical guitar scores use it often to soften chords.', 'The wavy line can also show direction: an arrow pointing up or down sometimes tells the player to roll from low to high or high to low. Without an arrow, the default is to roll upwards, starting from the bass note, usually so the top note lands on the beat.', 'On guitar, rolled chords are natural with fingers: play p, i, m, a in quick succession. With a pick, slow down the strum so each string is heard individually. Rolled chords are useful at the end of ballads, in classical pieces and anywhere you want a softer attack.'],
    keyPoints: ['Wavy line = roll the chord.', 'Bottom to top by default.', 'Slow strum on guitar.'],
    related: ['D.3.1'],
    links: [{ label: 'Arpeggio patterns', to: '/practice' }],
  },
  'D.3.7': {
    summary: 'Baroque composers listed ornament symbols with their realisations in ornament tables, such as Bach’s for his son Wilhelm Friedemann (1720) and François Couperin’s (1713).',
    more: [
      'Baroque trills usually start on the upper note and on the beat, unlike later trills. Performers were expected to add ornaments in repeats. Modern editions often include such a table.', 'These tables were needed because ornament signs were a kind of shorthand and their meaning changed between countries and composers. A sign that meant a short trill in one French table might mean a mordent in a German one, so the table was the key.', 'For a guitarist playing Baroque music, the general rules are: trills start on the upper note and on the beat, mordents alternate quickly with the note below, and turns circle around the main note. Add ornaments more freely on repeats, as Baroque players did.'],
    keyPoints: ['Tables explain symbols.', 'Baroque trills start on the upper note.', 'Add ornaments in repeats.'],
    related: ['D.3.1', 'D.4.6'],
  },
  'D.4.1': {
    summary: 'Italian expression words describe character: dolce (sweetly), cantabile (singing), espressivo (expressively), con brio (with spirit), agitato (agitated), maestoso (majestic).',
    more: [
      'They tell you how a passage should feel, which affects touch, vibrato, tone and timing. On guitar, cantabile may mean playing the melody nearer the neck for a warmer tone, with vibrato.', 'These terms date mostly from the 17th to 19th centuries, when Italian was the language of music throughout Europe. Composers from other countries sometimes used their own languages instead, such as German (“zart”, tender) or French (“doux”, soft), so a small multilingual vocabulary is useful.', 'To bring these terms to life on guitar, think about tone colour and touch. Dolce: warm tone near the neck, soft attack. Con brio: brighter tone, firmer attack, energetic rhythm. Maestoso: broad tempo, full chords, rich sustain. Each changes how the same notes are heard.'],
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
      'Rock bands use the same effect: everyone stops dead for a beat before the final chorus. Count through it unless a leader cues the restart.', 'A caesura’s length is not specified; it depends on the drama of the moment and the acoustics. In a large hall, a pause may need to be longer for the echo to clear. The silence is part of the music and builds anticipation for what comes next.', 'In bands, a sudden full stop before a final chorus or drop is one of the most effective arrangement tricks. Make sure everyone mutes completely, including ringing strings and cymbals. Practise counting through the gap or follow a clear visual cue from the band leader.'],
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
      'It uses lower pitches (A = 415 Hz for Baroque), gut strings, little vibrato, and evidence from treatises. For guitarists, it means lute and Baroque guitar practice: re-entrant tunings, rasgueado, ornaments.', 'The HIP movement grew strongly from the 1960s onwards, led by performers such as Gustav Leonhardt, Nikolaus Harnoncourt and later many period-instrument orchestras. They studied old treatises, instruments and manuscripts to rediscover playing styles, tempos and ornamentation.', 'For guitarists, HIP means exploring the lute, vihuela and Baroque guitar, with gut strings, re-entrant tunings and strummed (rasgueado) textures mixed with plucked lines. Even on a modern guitar, ideas such as lighter vibrato, clearer articulation and ornamented repeats can make early music sound more authentic.'],
    keyPoints: ['Period instruments and pitch.', 'Evidence from treatises.', 'Baroque guitar and lute practice.'],
    related: ['D.3.7', 'B.1.9'],
  },
} satisfies DeepeningMap
