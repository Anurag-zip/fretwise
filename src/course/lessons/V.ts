import type { DeepeningMap } from '../explanations'

// Section V · Jazz: deep lessons (merged on top of explanations/V.ts).

const DERIVE = { label: 'Chords → scales tool', to: '/derive' }
const PROG = { label: 'Progression builder (sevenths)', to: '/progressions?sev=1' }
const CHORDS = { label: 'Chord library', to: '/chords' }

export default {
  // ── V.1 Harmony ─────────────────────────────────────────────
  'V.1.1': {
    more: [
      'Learning jazz harmony is easiest in stages: first the four main seventh-chord types, then the ii–V–I in major and minor, then extensions and substitutions. Each new idea builds on chord tones and voice leading.',
      'On guitar, start with shell voicings on the low strings and a few standards such as “Autumn Leaves”. Use the progression builder with sevenths turned on to hear each progression before learning it.',
    ],
    summary: 'Jazz harmony is built on seventh chords and extensions, the ii–V–I progression, substitutions and chromatic movement. Every chord has at least four notes and colour tones.',
    keyPoints: ['Seventh chords as basics.', 'ii–V–I everywhere.', 'Substitution and extensions.'],
    related: ['V.1.2', 'V.1.3', 'V.1.12'],
    links: [PROG],
  },
  'V.1.2': {
    more: [
      'The ii–V–I is the backbone of jazz: most standards are chains of ii–V–Is in different keys. Recognising them on a chart lets you treat long progressions as a few familiar units rather than many separate chords.',
      'On guitar, learn the major ii–V–I as Dm7 (x-5-7-5-6-5), G7 (3-x-3-4-3-x) and Cmaj7 (x-3-5-4-5-3), and the minor version Dm7♭5 (x-5-6-5-6-x), G7♭9 (3-x-3-1-0-x) and Cm6 (x-3-1-2-1-3). Practise both in all twelve keys.',
    ],
    summary: 'Major ii–V–I: Dm7–G7–Cmaj7. Minor ii–V–i: Dm7♭5–G7♭9–Cm(maj7) or Cm7. Learn both in every key.',
    keyPoints: ['Major: m7–7–maj7.', 'Minor: ø7–7♭9–m.'],
    diagrams: [{ type: 'table', head: ['', 'ii', 'V', 'I'], rows: [['C major', 'Dm7', 'G7', 'Cmaj7'], ['C minor', 'Dm7♭5', 'G7♭9', 'Cm7']], caption: 'ii–V–I in major and minor.' }],
    related: ['M.2.5', 'M.2.24'],
    links: [PROG, DERIVE],
  },
  'V.1.3': {
    more: [
      'Chord-scale theory was developed in jazz education, notably at Berklee, to give improvisers a practical note choice for each chord. Its limitation is that it can lead to scale-running; great players use it as a map but still aim for chord tones and melody.',
      'On guitar, practise each chord’s scale from its root over a vamp, then from the nearest note in the previous scale, so the line moves smoothly through the changes.',
    ], summary: 'Chord-scale theory assigns a scale to each chord for improvising: Dm7 Dorian, G7 Mixolydian, Cmaj7 Ionian, G7alt altered.', keyPoints: ['A scale per chord.'], related: ['F.6.3'], links: [DERIVE] },
  'V.1.4': {
    more: [
      'Guide tones form the core of jazz voice leading. In a ii–V–I they move by half step or stay put: C (7 of Dm7) to B (3 of G7), F (3 of Dm7) stays as F (7 of G7), then F to E (3 of Cmaj7).',
      'On guitar, play only the 3rd and 7th of each chord on the D and G strings through a progression. Then use those notes as targets in your solos.',
    ], summary: 'Guide tones are the 3rds and 7ths of each chord; linking them by step gives a smooth line that outlines the changes.', keyPoints: ['3rds and 7ths.'], related: ['N.1.13'] },
  'V.1.5': {
    more: [
      'Shell voicings are the first jazz chords most guitarists learn because they work for any chord quality and move easily through progressions. Freddie Green’s big-band comping used similar three-note shapes.',
      'On guitar, learn shells with roots on the sixth string (1-7-3) and fifth string (1-3-7), and use them to comp through a 12-bar jazz blues.',
    ],
    summary: 'Shell voicings play only root, 3rd and 7th (1-3-7 or 1-7-3): the essential jazz guitar comping shapes.',
    keyPoints: ['3 notes, clear harmony.'],
    diagrams: [{ type: 'chord', name: 'G7 shell', frets: [3, null, 3, 4, null, null], caption: 'G7 shell: root, 7th, 3rd.' }, { type: 'chord', name: 'Cmaj7 shell', frets: [null, 3, null, 4, 5, null], caption: 'Cmaj7 shell: root, 7th, 3rd.' }],
    related: ['V.1.6', 'V.2.13'],
    links: [CHORDS],
  },
  'V.1.6': {
    more: [
      'Rootless voicings sound lighter and more modern, leaving the low register to the bass and adding colourful extensions. They are standard for pianists and guitarists in small groups.',
      'On guitar, a classic rootless G13 is x-x-3-4-5-5 (F B E A: the 7th, 3rd, 13th and 9th). Experiment with the 3rd, 7th and one extension on the middle four strings, and let the bass player supply the root.',
    ], summary: 'Rootless voicings leave the root to the bassist and use 3, 7 and extensions (9, 13), common on piano and jazz guitar.', keyPoints: ['No root.', '3 7 + tensions.'], related: ['V.1.5', 'J.3.4'] },
  'V.1.7': {
    more: [
      'Drop-2 voicings are compact and spread across four adjacent strings, ideal for comping and chord melody. Drop-3 voicings place the bass on the sixth or fifth string with a skipped string, giving a fuller, piano-like sound.',
      'On guitar, learn a drop-2 maj7, 7, m7 and m7♭5 on the top four strings, then move them through all inversions along the neck.',
    ],
    summary: 'Drop-2 voicings take a close four-note chord and drop the second-highest note an octave: very playable on four adjacent guitar strings. Drop-3 drops the third-highest.',
    keyPoints: ['Close voicing, drop one note.', 'Four adjacent strings.'],
    diagrams: [{ type: 'chord', name: 'Cmaj7 drop 2', frets: [null, null, 10, 12, 12, 12], caption: 'Cmaj7 drop-2 on D G B e.' }],
    related: ['V.1.5'],
    links: [CHORDS],
  },
  'V.1.8': {
    more: [
      'Upper-structure triads let you think of complex chords as simple triads over a shell. Different triads give different tension combinations over the same dominant.',
      'On guitar, play the C7 shell (C, E, B♭) on lower strings and add D, E♭ or A triads on the top strings to hear different upper structures.',
    ], summary: 'Upper-structure triads put a major triad over a dominant’s 3rd and 7th to produce chosen tensions (e.g. D/C7 = 9 ♯11 13).', keyPoints: ['Triad over a tritone.'], related: ['J.3.6'] },
  'V.1.9': {
    more: [
      'The substitute creates a chromatic bass line (D–D♭–C) and introduces new colour tones. Jazz players use it in ii–V–Is, turnarounds and blues.',
      'On guitar, replace G7 with D♭7 in a ii–V–I and play shell voicings. Try soloing with D♭ Lydian dominant over the substitute.',
    ], summary: 'Tritone substitution replaces V7 with the dominant a tritone away (D♭7 for G7), giving a chromatic bass into I.', keyPoints: ['Same tritone.'], related: ['Q.1.5'] },
  'V.1.10': {
    more: [
      'The backdoor progression borrows both chords from the parallel minor (Fm7 and B♭7 in C). Instead of the leading tone B rising to C, the A♭ falls to G and the B♭ resolves to the tonic’s 7th or root, so the resolution feels warm and relaxed rather than tense. It appears in standards such as “Lady Bird” and in countless soul ballads.',
      'On guitar, play Fm7 (1-x-1-1-1-x), B♭7 (x-1-3-1-3-1) and Cmaj7 (x-3-2-0-0-0), then compare the sound with Dm7–G7–Cmaj7. Over B♭7, try B♭ Mixolydian or C minor pentatonic, and land on E or G when Cmaj7 arrives.',
    ], summary: 'The backdoor ii–V is iv7–♭VII7 → I (Fm7–B♭7–C).', keyPoints: ['iv7–♭VII7–I.'], related: ['M.1.9'] },
  'V.1.11': {
    more: [
      'These chords work because a diminished 7th built a half step below a target is really a dominant 7♭9 without its root: C♯°7 equals A7♭9 minus the A, so it leads naturally to Dm7. The bass moves chromatically (C–C♯–D), which gives swing and gospel progressions their smooth, walking motion.',
      'On guitar, use the movable diminished shape x-4-5-3-5-x for C♯°7 between Cmaj7 and Dm7, and practise Fmaj7–F♯°7–C/G–A7–Dm7–G7. Keep the passing chord short, usually one or two beats, so it sounds like a connection rather than a destination.',
    ], summary: 'Diminished passing chords connect diatonic chords chromatically (Cmaj7 – C♯°7 – Dm7).', keyPoints: ['Chromatic links.'], related: ['Q.2.13'] },
  'V.1.12': {
    more: [
      'A reharmonisation must still fit the melody: each melody note should be a chord tone or a pleasing extension of the new chord. Arrangers often start with the main structural chords (the cadences) and then add colour between them with ii–Vs, substitutions and chromatic approaches.',
      'On guitar, take a simple tune such as a folk melody in C. First harmonise it with C, F and G only, then replace some chords: Am7 for C, Dm7 for F, D♭7 for G7, and add C♯°7 between C and Dm. Record both versions and compare them.',
    ], summary: 'Reharmonization changes the chords under a melody (substitutions, added ii–Vs, new bass lines) while keeping the melody notes as chord tones or tensions.', keyPoints: ['New chords, same melody.'], related: ['V.1.13'], links: [PROG] },
  'V.1.13': {
    more: [
      'Substitution works because chords that share their most important notes, especially the 3rd and 7th, can stand in for each other. Diatonic substitutes (Em7 or Am7 for Cmaj7), tritone substitutes (D♭7 for G7) and diminished substitutes (B°7 for G7) each change the colour while keeping the direction.',
      'On guitar, play a ii–V–I and try one substitution at a time, listening to how each changes the bass line and the mood. Over time, you will build a personal menu of substitutions that you can use when comping or arranging.',
    ], summary: 'Chord substitution swaps a chord for one with similar function: diatonic subs (vi for I), tritone subs, secondary dominants and related ii–Vs.', keyPoints: ['Same function, new colour.'], related: ['L.1.19', 'V.1.9'] },
  'V.1.14': {
    more: [
      'Practising Coltrane changes is a rite of passage for jazz improvisers. Because the key changes every two beats, scales are less useful than arpeggios and small cells that outline each chord clearly. Coltrane himself used 1-2-3-5 patterns to move through the changes at speed.',
      'On guitar, play the chords slowly with shell voicings first: Bmaj7–D7–Gmaj7–B♭7–E♭maj7. Then play the 1-2-3-5 pattern on each chord, and finally connect each chord’s pattern to the next by the smallest possible step.',
    ], summary: 'Coltrane changes cycle through three keys a major 3rd apart with dominants between ("Giant Steps", 1959).', keyPoints: ['Major-3rd cycle.'], related: ['M.2.20'] },
  'V.1.15': {
    more: [
      'Modal jazz shifted the focus from fast chord changes to melody, space and texture. Pianists used quartal voicings (stacked fourths) that avoid strong major or minor colours, and soloists explored the full range of one mode for many bars, building intensity through motifs and dynamics.',
      'On guitar, play a Dm7 vamp for 16 bars and then E♭m7 for 8 bars, as in “So What”. Improvise using D Dorian and E♭ Dorian, emphasising the natural 6th (B over Dm7), and comp with quartal shapes moving through the mode.',
    ], summary: 'Modal jazz (late 1950s, "Kind of Blue") uses few chords for long stretches, each treated as a mode, encouraging melodic improvisation.', keyPoints: ['Few chords, modes.'], related: ['G.1.12', 'J.5.6'] },
  'V.1.16': {
    more: [
      'In the system, the C6-diminished scale is C D E F G G♯ A B: harmonising it alternates C6 chords (on C, E, G, A) with diminished 7th chords (on D, F, G♯, B). The result is a scale of chords where every step is a chord, creating smooth, moving harmony behind melodies.',
      'On guitar, play drop-2 C6 and B°7 voicings on the top four strings and move up the scale, alternating them. Use the movement under a sustained melody note or as a moving accompaniment at the end of a phrase, as pianists do.',
    ], summary: 'Barry Harris’s 6th-diminished system alternates a major 6th chord with a diminished 7th on each note of a scale, generating moving voicings.', keyPoints: ['6th + dim alternation.'], related: ['V.1.11'] },
  'V.1.17': {
    more: [
      'Russell argued that the Lydian scale, built from stacked fifths, is the most stable scale for a major chord, because its 4th does not clash with the 3rd. From this he developed a system of tonal gravity that classifies scales by their distance from the Lydian tonic.',
      'His ideas influenced Miles Davis and Bill Evans and helped shape modal jazz. On guitar, compare C major and C Lydian over a sustained Cmaj7 chord: notice how F sounds like it wants to resolve, while F♯ sits comfortably over the chord.',
    ], summary: 'George Russell’s Lydian Chromatic Concept (1953) treats Lydian as the most consonant scale and organises all harmony by distance from it.', keyPoints: ['Lydian as centre.'], related: ['G.1.4'] },
  'V.1.18': {
    more: [
      'Negative harmony reflects every note around the axis between the tonic and the dominant (between E and E♭ in C). Under this mirror, G7 becomes Dm7♭5 or Fm6, and the major tonic becomes a minor chord, so progressions acquire a darker, often beautiful character.',
      'On guitar, try replacing G7 with Fm6 (1-x-0-1-1-1) before C, or turn a C–Am–F–G progression into Cm–A♭–Fm–Dm7♭5. The theory has historical roots in Ernst Levy’s work and became widely known through Jacob Collier’s videos.',
    ], summary: 'Negative harmony mirrors chords around the axis between the tonic and dominant (between E and E♭ in C), turning G7 into Fm6 and so on: a source of fresh substitutions.', keyPoints: ['Mirror around an axis.'], related: ['V.1.13'] },
  'V.1.19': {
    more: [
      'Constant-structure harmony is common in modern jazz and film music, where the colour of a chord matters more than its role in a key. Herbie Hancock, Wayne Shorter and Pat Metheny use moving maj7, m11 and sus chords to create floating, unpredictable progressions.',
      'On guitar, choose one shape (a maj7♯11 or m11 voicing) and move it to roots a minor 3rd, major 3rd or whole step apart. Write a melody using notes common to several chords so that it connects the shifting harmony.',
    ], summary: 'Constant-structure harmony moves the same chord type through unrelated roots (e.g. all maj7♯11 chords), as in Joe Henderson and modern jazz.', keyPoints: ['Same chord type, new roots.'], related: ['Q.2.12'] },

  // ── V.2 Improvising and playing ─────────────────────────────
  'V.2.1': {
    more: [
      'Bebop scales solve a rhythmic problem: a seven-note scale played in eighth notes from a chord tone drifts so that non-chord tones land on beats. Adding one chromatic passing note keeps chord tones on the downbeats, so long lines outline the harmony clearly.',
      'On guitar, practise the G dominant bebop scale (G A B C D E F F♯) descending from G on beat 1 over G7, checking that G, F, D and B fall on the beats. Then start from other chord tones and resolve to the 3rd of Cmaj7.',
    ], summary: 'Bebop scales add a chromatic note so chord tones fall on the downbeats in running eighths.', keyPoints: ['8 notes, chord tones on beats.'], related: ['F.5.9'], links: [{ label: 'Bebop dominant scale', to: '/scales?scale=bebop-dominant&root=G' }] },
  'V.2.2': {
    more: [
      'Enclosures make a target note sound inevitable by approaching it from both sides. Common forms are scale-step above then half-step below, or two chromatic notes above and below. Bebop players placed the target on a strong beat so that the line resolves clearly.',
      'On guitar, choose the 3rd of each chord in a ii–V–I as a target and enclose it: for E over Cmaj7, play F–D♯–E. Practise slowly with a metronome, then build longer lines that end with enclosures.',
    ], summary: 'Enclosures surround a target note with notes above and below; approach notes come from a half step away. Both make lines land on chord tones.', keyPoints: ['Surround the target.'], related: ['P.1.11'] },
  'V.2.3': {
    more: [
      'Chromatic passing tones fill gaps between scale notes, giving lines the smooth, slippery sound of bebop. The art is in their placement: they usually fall on weak parts of the beat, so the chord tones still land on strong beats.',
      'On guitar, take a simple scale run and add a chromatic note between two scale steps, making sure the line still lands on a chord tone on the next beat. Listen to how the line gains a jazz character.',
    ], summary: 'Chromatic passing tones connect scale notes by half step, keeping rhythm flowing and chord tones on beats.', keyPoints: ['Half-step connections.'], related: ['P.1.2'] },
  'V.2.4': {
    more: [
      'Chord-tone soloing builds the foundation for all jazz improvisation. Before adding scales and chromatic notes, playing only 1-3-5-7 of each chord makes you hear and see how the harmony moves.',
      'On guitar, play the arpeggios of a standard in one position, connecting each to the nearest note of the next chord. Then play them in rhythm, with eighth-note lines that start on different chord tones.',
    ],
    summary: 'Chord-tone soloing outlines each chord with its arpeggio (1 3 5 7), connecting arpeggios smoothly at each change.',
    keyPoints: ['Arpeggio per chord.', 'Connect at the change.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|5-8-------------|\nE|------3---5-7-8-|', caption: 'Line idea over ii–V: Dm7 arpeggio fragment into a G7 scale run (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['V.2.5'],
    links: [{ label: 'Arpeggio practice', to: '/practice' }],
  },
  'V.2.5': {
    more: [
      'Digital patterns are short and easy to transpose, making them ideal for fast-moving or unusual changes. They can be played ascending, descending or in inversions (3-5-1-2) to create variety.',
      'On guitar, apply 1-2-3-5 to each chord in a ii–V–I and practise it in all keys. Then try 5-3-2-1 descending and combine both into longer lines.',
    ], summary: 'Digital patterns use scale-degree cells like 1-2-3-5 (Coltrane) on each chord, giving modern-sounding lines.', keyPoints: ['1-2-3-5 cells.'], related: ['V.2.4'] },
  'V.2.6': {
    more: [
      'Motivic development gives solos a story: listeners hear an idea, recognise it and follow its changes. Sonny Rollins’s long solos are classic examples, built from small motifs developed over many choruses.',
      'On guitar, choose a three-note motif and develop it over a blues chorus: repeat it, move it to fit each chord, change its rhythm and extend it. Record yourself and listen for how the motif holds the solo together.',
    ], summary: 'Motivic development in solos takes a short idea and transforms it through the changes, building a coherent story.', keyPoints: ['Develop one idea.'], related: ['S.1.6'] },
  'V.2.7': {
    more: [
      'Outside playing works best when it clearly resolves: the tension is satisfying only if the line returns inside. Side-slipping (moving a pattern up or down a half step and back) is the simplest technique.',
      'On guitar, play an A minor pentatonic lick over an Am7 vamp, then play the same lick in B♭ minor pentatonic for one beat, and return to A. Keep the rhythm strong so the outside notes sound intentional.',
    ], summary: 'Outside playing steps away from the key on purpose; side-slipping moves a phrase a half step up or down, then back inside.', keyPoints: ['Tension by leaving the key.'], related: ['V.2.8'] },
  'V.2.8': {
    more: [
      'Pentatonic superimposition gives sophisticated sounds with familiar shapes. Over Cmaj7, D major pentatonic gives 9, ♯11, 13, 3 and 7; over Dm7, C major pentatonic gives 9, 11 and 13 colours.',
      'On guitar, practise superimposing different pentatonics over a static chord and note which ones sound inside or outside. Use them in solos for a modern jazz sound.',
    ], summary: 'Pentatonic superimposition plays pentatonics on other roots over a chord (D minor pentatonic over Cmaj7 gives 9, 11, 13 colours).', keyPoints: ['Pentatonic on other roots.'], related: ['F.3.2'] },
  'V.2.9': {
    more: [
      'Triad pairs give angular lines because each triad is a strong, simple shape, and alternating them creates wide intervals and fresh patterns. Together they form a six-note hexatonic scale.',
      'On guitar, alternate D and E triads (D F♯ A and E G♯ B) over an A Lydian vamp in different inversions. Then try C and D triads over Dm7 or Am7 for a modern Dorian sound.',
    ], summary: 'Triad pairs use two adjacent triads with no shared notes as a hexatonic improvising sound.', keyPoints: ['Two triads.'], related: ['I.2.7'] },
  'V.2.10': {
    more: [
      'Transcription builds your ear, vocabulary and feel at the same time. Learning phrases by ear from records captures details of rhythm and articulation that written examples miss.',
      'On guitar, choose a short phrase from a recording, learn it by ear, transpose it to other keys and use it in your own solos. Slow-down tools can help without changing pitch.',
    ], summary: 'Jazz language is learned by transcribing: learn solos by ear, extract licks, and use them in your own playing.', keyPoints: ['Transcribe.', 'Extract licks.'], related: ['V.2.20'] },
  'V.2.11': {
    more: [
      'Swing phrasing includes accents on upbeats, slurs (hammer-ons or legato) from offbeats to downbeats, and ghost notes that keep lines flowing. These details give jazz its characteristic bounce.',
      'On guitar, practise eighth-note lines with a swung feel, accenting the upbeats and slurring into the downbeats. Listen to recordings of Wes Montgomery and Grant Green for reference.',
    ], summary: 'Swing phrasing: swung eighths, accents on off-beats, ghosted notes and legato lines.', keyPoints: ['Swing feel, off-beat accents.'], related: ['C.4.5'] },
  'V.2.12': {
    more: [
      'Standards come from Broadway, Tin Pan Alley and jazz composers, and they form the shared repertoire of jam sessions. Knowing them lets you play with musicians you have never met.',
      'On guitar, learn standards thoroughly: melody, chords, form and a few voicings. Start with simpler tunes and gradually build a repertoire list.',
    ], summary: 'Jazz standards are the shared repertoire (from Broadway, Tin Pan Alley and jazz composers); the Real Book is the classic collection of lead sheets.', keyPoints: ['Shared repertoire.'], related: ['V.2.21', 'K.1.9'] },
  'V.2.13': {
    more: [
      'Comping is a conversation with the soloist: varied rhythms, voicings and dynamics support and respond to their ideas. Good comping leaves space and avoids clashing with the soloist’s notes.',
      'On guitar, practise comping with short, syncopated chords using shell and drop-2 voicings. Listen to Jim Hall and Freddie Green for different comping styles.',
    ], summary: 'Comping is accompanying a soloist with chords in rhythmic, conversational patterns, leaving space.', keyPoints: ['Rhythmic, sparse.'], related: ['V.1.5'], links: [CHORDS] },
  'V.2.14': {
    more: [
      'Walking bass lines combine chord tones, scale notes and chromatic approaches, creating a steady quarter-note pulse that outlines the harmony.',
      'On guitar, practise walking lines on the low strings through a blues or ii–V–I, aiming for the root on beat 1 and a chromatic approach on beat 4.',
    ], summary: 'Walking bass lines move in quarter notes, hitting the root on beat 1 and using chord tones and approach notes to reach the next root.', keyPoints: ['Quarters, root on 1.', 'Approach the next root.'], related: ['V.2.2'] },
  'V.2.15': {
    more: [
      'Trading fours builds interaction and listening: each soloist responds to the previous phrase, often borrowing ideas. Keeping track of the form is essential.',
      'On guitar, play along with recordings and practise trading fours with the drummer or another soloist.',
    ], summary: 'Trading fours: soloists (often with the drummer) alternate four-bar phrases.', keyPoints: ['Alternate 4 bars.'], related: ['S.1.9'] },
  'V.2.16': {
    more: [
      'Free jazz challenged conventions of harmony, form and tempo, focusing on collective improvisation, texture and emotion. Ornette Coleman’s “Free Jazz” (1961) gave the movement its name.',
      'On guitar, try improvising without a fixed progression, responding to other musicians or to a recorded texture.',
    ], summary: 'Free jazz (Ornette Coleman, late 1950s on) abandons fixed chord changes and forms in favour of collective improvisation.', keyPoints: ['No fixed changes.'], related: ['V.3.6'] },
  'V.2.17': {
    more: [
      'Brazilian harmony uses rich jazz chords with smooth voice leading and syncopated rhythms. The guitar plays a central role, often providing both bass and chords.',
      'On guitar, learn a bossa nova standard with its typical voicings and rhythm, keeping the thumb steady and the chords light.',
    ], summary: 'Bossa nova and samba harmony use rich chords (maj7, m9, 7♭9), chromatic bass lines and syncopated guitar patterns.', keyPoints: ['Rich chords, syncopation.'], related: ['C.4.31'] },
  'V.2.18': {
    more: [
      'Django Reinhardt developed a virtuosic style despite injuries to his left hand, using arpeggios, chromatic runs and fast tremolo. The rhythm guitar plays la pompe, a percussive swing pattern.',
      'On guitar, practise la pompe rhythm and minor 6 and diminished arpeggios, the foundation of gypsy jazz soloing.',
    ], summary: 'Gypsy jazz (Django Reinhardt, 1930s) features a driving "la pompe" rhythm, minor 6 chords, arpeggios and fast rest-stroke picking.', keyPoints: ['La pompe.', 'm6 chords.'], related: ['V.3.2'] },
  'V.2.19': {
    more: [
      'Wes Montgomery played octaves with his thumb, giving a warm, round tone. Octaves make melodies stand out and are easier to phrase than chords.',
      'On guitar, practise octave shapes, muting the string between the two notes, and play melodies with your thumb or pick.',
    ], summary: 'Wes Montgomery played melodies in octaves with his thumb, producing a warm, thick sound.', keyPoints: ['Octave melodies.'], diagrams: [{ type: 'fretboard', notes: ['5:3:C', '3:5:C', '5:5:D', '3:7:D'], frets: [2, 8], caption: 'Octave shape: same finger pattern, skipping one string.' }], related: ['E.1.11'] },
  'V.2.20': {
    more: [
      'Bebop heads are dense, fast melodies that contain the language of bebop. Learning them improves technique, ear and vocabulary.',
      'On guitar, learn a simple head such as “Blues for Alice” or “Billie’s Bounce” slowly, then gradually increase the tempo.',
    ], summary: 'Bebop heads (Charlie Parker, Dizzy Gillespie tunes) are fast, intricate melodies; learning them builds the bebop vocabulary.', keyPoints: ['Learn heads by ear.'], related: ['V.2.10', 'V.3.3'] },
  'V.2.21': {
    more: [
      'These tunes cover common forms and progressions, giving a foundation for further study.',
      'On guitar, learn the melody, chords and form of each tune, and practise soloing over the changes.',
    ], summary: 'Good starter standards: "Autumn Leaves", "Blue Bossa", "Summertime", "All the Things You Are", "Take the A Train", "So What", "Fly Me to the Moon", a 12-bar blues in F.', keyPoints: ['Start with a few.'], related: ['V.2.12'] },
  'V.2.22': {
    more: [
      'Latin jazz combines jazz harmony and improvisation with Latin rhythms such as clave and montuno. Dizzy Gillespie and Chano Pozo were pioneers.',
      'On guitar, practise montuno patterns and clave-based comping.',
    ], summary: 'Latin jazz combines jazz harmony with Afro-Cuban and Brazilian rhythms (clave, montuno).', keyPoints: ['Jazz + Latin rhythm.'], related: ['C.4.16'] },
  'V.2.23': {
    more: [
      'Fusion blends jazz with rock, funk and electronic music, often featuring electric instruments and complex rhythms.',
      'On guitar, listen to John McLaughlin, Pat Metheny and Allan Holdsworth, and explore jazz harmony with rock tones.',
    ], summary: 'Jazz fusion (late 1960s on: Miles Davis, Mahavishnu Orchestra, Weather Report) mixes jazz with rock and funk, electric instruments and odd meters.', keyPoints: ['Jazz + rock/funk.'], related: ['V.3.7'] },

  // ── V.3 History ─────────────────────────────────────────────
  'V.3.1': {
    more: [
      'Early jazz bands featured trumpet, clarinet and trombone improvising together over a rhythm section of banjo, tuba or bass and drums. Louis Armstrong’s recordings in the 1920s made the soloist central.',
      'On guitar, the banjo and later guitar played steady chords; listen to early jazz recordings to hear their role.',
    ],
    summary: 'Jazz began in New Orleans around 1900, mixing blues, ragtime, brass bands and African rhythms, with collective improvisation (Louis Armstrong, Jelly Roll Morton).',
    keyPoints: ['New Orleans, c. 1900.'],
    diagrams: [{ type: 'timeline', events: [{ when: 'c. 1900', what: 'New Orleans jazz' }, { when: '1930s', what: 'Swing era' }, { when: '1940s', what: 'Bebop' }, { when: '1950s', what: 'Cool jazz, hard bop' }, { when: '1959', what: 'Modal jazz ("Kind of Blue")' }, { when: '1960s', what: 'Free jazz, post-bop' }, { when: '1970s', what: 'Fusion' }], caption: 'Jazz eras.' }],
    related: ['V.3.2'],
  },
  'V.3.2': {
    more: [
      'The swing era brought jazz to dance halls and radio, with big bands playing arranged music and featuring soloists. Charlie Christian brought the electric guitar to the front as a solo instrument.',
      'On guitar, practise four-to-the-bar comping in the style of Freddie Green and listen to Charlie Christian’s solos.',
    ], summary: 'The swing era (1930s–40s) was big-band dance music: Duke Ellington, Count Basie, Benny Goodman; guitarist Charlie Christian pioneered the electric guitar solo.', keyPoints: ['Big bands.', 'Charlie Christian.'], related: ['V.3.3'] },
  'V.3.3': {
    more: [
      'Bebop musicians played fast tempos and complex harmonies in small groups, emphasising virtuosity and improvisation. They often wrote new melodies over existing chord progressions.',
      'On guitar, study bebop heads and solos, focusing on chord tones, chromaticism and swing phrasing.',
    ], summary: 'Bebop (1940s: Charlie Parker, Dizzy Gillespie, Thelonious Monk) brought fast tempos, complex harmony and virtuoso improvisation.', keyPoints: ['Fast, complex.'], related: ['V.2.20'] },
  'V.3.4': {
    more: [
      'Cool jazz featured relaxed tempos, lyrical melodies and arranged textures, often associated with the West Coast. Miles Davis’s “Birth of the Cool” sessions (1949–50) were influential.',
      'On guitar, listen to Jim Hall and practise lyrical, understated playing.',
    ], summary: 'Cool jazz (1950s: Miles Davis, Chet Baker, Dave Brubeck) was more relaxed, lighter and arranged.', keyPoints: ['Relaxed, arranged.'], related: ['V.3.5'] },
  'V.3.5': {
    more: [
      'Hard bop combined bebop with blues and gospel influences, creating a soulful, groove-oriented style. Art Blakey’s Jazz Messengers and Horace Silver were key figures.',
      'On guitar, listen to Grant Green and Kenny Burrell and practise bluesy, soulful lines.',
    ], summary: 'Hard bop (1950s: Art Blakey, Horace Silver) added blues and gospel feeling to bebop.', keyPoints: ['Blues + bebop.'], related: ['V.3.4'] },
  'V.3.6': {
    more: [
      'Post-bop musicians explored modal harmony, open forms and new chord structures, influenced by Miles Davis’s second quintet and John Coltrane.',
      'On guitar, practise modal improvisation and explore modern harmony in post-bop compositions.',
    ], summary: 'Modal jazz and post-bop (1959 on: Miles Davis, John Coltrane, Wayne Shorter, Herbie Hancock) explored modes and freer harmony.', keyPoints: ['Modes, freedom.'], related: ['V.1.15'] },
  'V.3.7': {
    more: [
      'Contemporary jazz includes many styles, from straight-ahead to fusion and genre-blending projects, reflecting global influences.',
      'On guitar, explore contemporary players and incorporate their ideas into your playing.',
    ], summary: 'Contemporary jazz spans fusion, smooth jazz, neo-bop and global influences; guitarists include Pat Metheny, John Scofield, Kurt Rosenwinkel and Julian Lage.', keyPoints: ['Many directions.'], related: ['V.2.23'] },
} satisfies DeepeningMap
