import type { DeepeningMap } from '../explanations'

// Section AJ · Chords on the guitar: deep lessons (merged on top of explanations/AJ.ts).

const chords = (root: string) => ({ label: `${root} chords`, to: `/chords?root=${root}` })
const CHANGES = { label: 'Chord-change trainer', to: '/practice' }

export default {
  // ── AJ.1 Open chords ────────────────────────────────────────
  'AJ.1.1': {
    more: [
      'Learn them in an order that builds on shared fingerings: E and A first (similar finger groupings), then D, then G and C. Practise each chord by placing the fingers, strumming once, and picking each string to check it rings clearly. A buzzing or muted string usually means a finger is touching the wrong string or is too far from the fret.',
    ],
    summary: 'The five open major chords C, A, G, E and D are the foundation of guitar playing and the source of the CAGED system.',
    keyPoints: ['Five shapes.', 'Let open strings ring.', 'Mute the strings marked x.'],
    diagrams: [
      { type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'C.' },
      { type: 'chord', name: 'A', frets: [null, 0, 2, 2, 2, 0], caption: 'A.' },
      { type: 'chord', name: 'G', frets: [3, 2, 0, 0, 0, 3], caption: 'G.' },
      { type: 'chord', name: 'E', frets: [0, 2, 2, 1, 0, 0], caption: 'E.' },
      { type: 'chord', name: 'D', frets: [null, null, 0, 2, 3, 2], caption: 'D.' },
    ],
    morePractice: ['Strum each chord four times, then check every string rings by picking them one at a time.'],
    related: ['AJ.1.2', 'AI.1.9', 'AJ.1.7'],
    links: [chords('C'), CHANGES],
  },
  'AJ.1.2': {
    more: [
      'Comparing the pairs makes the difference audible: play E then Em, A then Am, D then Dm, and listen to the mood change when one note moves down a fret. Em is often the easiest chord of all to play, which makes it a natural first chord for many beginners.',
    ],
    summary: 'The open minor chords Am, Em and Dm differ from their majors by one note: the lowered 3rd.',
    keyPoints: ['One note changes major to minor.'],
    diagrams: [
      { type: 'chord', name: 'Am', frets: [null, 0, 2, 2, 1, 0], caption: 'Am.' },
      { type: 'chord', name: 'Em', frets: [0, 2, 2, 0, 0, 0], caption: 'Em.' },
      { type: 'chord', name: 'Dm', frets: [null, null, 0, 2, 3, 1], caption: 'Dm.' },
    ],
    related: ['AJ.1.1', 'I.1.4'],
    links: [chords('A'), CHANGES],
  },
  'AJ.1.3': {
    more: [
      'The shapes: **A7** (x-0-2-0-2-0), **B7** (x-2-1-2-0-2), **C7** (x-3-2-3-1-0), **D7** (x-x-0-2-1-2), **E7** (0-2-0-1-0-0) and **G7** (3-2-0-0-0-1). B7 is especially useful because it is the V7 chord in E major and E minor, and appears in countless folk and blues songs.',
      'Practise each one followed by the chord it resolves to: A7 to D, B7 to E, C7 to F (or Fmaj7), D7 to G, E7 to A and G7 to C. Hearing the pull of each resolution teaches you why dominant chords are so important.',
    ],
    summary: 'Open dominant 7th chords (A7, B7, C7, D7, E7, G7) add the ♭7, giving the bluesy pull used in blues and as V chords.',
    keyPoints: ['Add ♭7.', 'B7 is the V of E.'],
    diagrams: [
      { type: 'chord', name: 'E7', frets: [0, 2, 0, 1, 0, 0], caption: 'E7.' },
      { type: 'chord', name: 'A7', frets: [null, 0, 2, 0, 2, 0], caption: 'A7.' },
      { type: 'chord', name: 'B7', frets: [null, 2, 1, 2, 0, 2], caption: 'B7.' },
      { type: 'chord', name: 'D7', frets: [null, null, 0, 2, 1, 2], caption: 'D7.' },
    ],
    related: ['J.1.2', 'W.1.2'],
    links: [chords('E')],
  },
  'AJ.1.4': {
    more: [
      'Esus4 (0-2-2-2-0-0) completes the set. Suspended chords sound open and unresolved, so they are often used as decoration: play D, then lift or add a finger to get Dsus2 or Dsus4, and return to D. This movement adds motion to a chord without changing the harmony, and is heard in many folk and pop songs.',
      'On guitar, strum D–Dsus4–D–Dsus2 in a steady rhythm, then try the same with A and E. Use these movements to make simple progressions more interesting.',
    ],
    summary: 'Sus2 and sus4 chords replace the 3rd with the 2nd or 4th: open and unresolved; Dsus4–D and Asus2–A are classic embellishments.',
    keyPoints: ['No 3rd.', 'Resolve to the major.'],
    diagrams: [{ type: 'chord', name: 'Dsus4', frets: [null, null, 0, 2, 3, 3], caption: 'Dsus4.' }, { type: 'chord', name: 'Dsus2', frets: [null, null, 0, 2, 3, 0], caption: 'Dsus2.' }, { type: 'chord', name: 'Asus2', frets: [null, 0, 2, 2, 0, 0], caption: 'Asus2.' }],
    related: ['I.1.7'],
    links: [chords('D')],
  },
  'AJ.1.5': {
    more: [
      'These four chords (G, Cadd9, Dsus4 and Em7) share the same two top notes (D and G on strings 2 and 1), which keep ringing as the bass changes underneath. This makes changes between them easy and gives a full, ringing sound loved in acoustic pop and rock.',
      'On guitar, practise G–Cadd9–Dsus4–Em7, keeping the ring and pinky fingers anchored on the 3rd fret of the B and high E strings throughout. Listen to how the top notes stay fixed as a drone while the harmony moves underneath.',
    ], summary: 'Add9 chords add the 9th over a triad: Cadd9 (x32033) is a bright, ringing alternative to C that links smoothly to G.', keyPoints: ['Triad + 9.'], diagrams: [{ type: 'chord', name: 'Cadd9', frets: [null, 3, 2, 0, 3, 0], caption: 'Cadd9.' }, { type: 'chord', name: 'G', frets: [3, 2, 0, 0, 3, 3], caption: 'G.' }], related: ['J.2.3'], links: [chords('C')] },
  'AJ.1.6': {
    more: [
      'Fmaj7 also sounds good in its own right and appears in many pop and soul songs, especially in C major progressions where it replaces F. The small F works well in songs where the bass note is less important, such as strummed acoustic parts.',
    ], summary: 'Fmaj7 (xx3210) is the friendly first step towards the full F barre; a small F (xx3211) adds a mini barre on two strings.', keyPoints: ['Fmaj7 first, then mini F.'], diagrams: [{ type: 'chord', name: 'Fmaj7', frets: [null, null, 3, 2, 1, 0], caption: 'Fmaj7.' }, { type: 'chord', name: 'F (small)', frets: [null, null, 3, 2, 1, 1], caption: 'F (small).' }], related: ['AJ.2.4', 'AJ.2.1'], links: [chords('F')] },
  'AJ.1.7': {
    more: [
      'Track your scores in a notebook or in Fretwise’s Guitar Path practice tools, which record your best chord-change counts. Steady improvement over a few weeks is normal, and the scores become a motivating record of progress.',
    ], summary: 'One-minute changes: switch between two chords for 60 seconds and count; aim to raise the count each day. Look at the next chord early and move all fingers together.', keyPoints: ['Count per minute.', 'Move as a unit.'], related: ['AJ.1.8'], links: [CHANGES, { label: 'Metronome', to: '/metronome' }] },
  'AJ.1.8': {
    more: [
      'Common examples: from C to Am, the index and middle fingers stay in place (anchors) while the ring finger moves; from G to Em, the middle finger can stay; from D to A, the ring finger can slide from the 3rd to the 2nd fret on the B string as a pivot. Look for shared fingers and notes whenever you learn a new pair of chords.',
      'On guitar, choose two chords, find any shared fingers or strings, and practise changing while keeping those fingers down. You will often need to choose a different fingering for one chord to create an anchor, which is worth it for faster changes.',
    ], summary: 'Anchor fingers stay down across a change (the 3rd finger in G to D); pivot fingers slide along a string. Both make changes faster and smoother.', keyPoints: ['Keep shared fingers down.'], diagrams: [{ type: 'chord', name: 'C', frets: [null, 3, 2, 0, 1, 0], caption: 'C.' }, { type: 'chord', name: 'Am', frets: [null, 0, 2, 2, 1, 0], caption: 'Am.' }], related: ['AJ.1.7'], links: [CHANGES] },

  // ── AJ.2 Barre chords ───────────────────────────────────────
  'AJ.2.1': {
    more: [
      'Learn the roots on the low E string so you can find any chord: fret 1 = F, fret 3 = G, fret 5 = A, fret 7 = B, fret 8 = C, fret 10 = D, fret 12 = E.',
    ],
    summary: 'E-shape barre chords: barre the first finger across a fret and make the open E shape with the others; the root is on the low E string.',
    keyPoints: ['Root on string 6.', 'Major, minor, 7, m7 by lifting fingers.'],
    diagrams: [
      { type: 'chord', name: 'F', frets: [1, 3, 3, 2, 1, 1], caption: 'F.' },
      { type: 'chord', name: 'Fm', frets: [1, 3, 3, 1, 1, 1], caption: 'Fm.' },
      { type: 'chord', name: 'F7', frets: [1, 3, 1, 2, 1, 1], caption: 'F7.' },
      { type: 'chord', name: 'Fm7', frets: [1, 3, 1, 1, 1, 1], caption: 'Fm7.' },
    ],
    related: ['AJ.2.2', 'AJ.2.5', 'AI.1.2'],
    links: [chords('F')],
  },
  'AJ.2.2': {
    more: [
      'The A-shape major is often played with a mini-barre using the ring finger across strings 4, 3 and 2, muting the high E. This makes it quicker to play and common in rock and pop rhythm guitar.',
    ],
    summary: 'A-shape barre chords put the root on the A string: barre fret n and play the A shape above it (or a 3rd-finger mini barre).',
    keyPoints: ['Root on string 5.'],
    diagrams: [{ type: 'chord', name: 'B♭', frets: [null, 1, 3, 3, 3, 1], caption: 'B♭.' }, { type: 'chord', name: 'B♭m', frets: [null, 1, 3, 3, 2, 1], caption: 'B♭m.' }, { type: 'chord', name: 'B♭7', frets: [null, 1, 3, 1, 3, 1], caption: 'B♭7.' }],
    related: ['AJ.2.1'],
    links: [chords('Bb')],
  },
  'AJ.2.3': {
    more: [
      'The C-shape barre puts the root on the 5th string under the pinky; the G shape puts it on the 6th string under the pinky; the D shape puts it on the 4th string. In practice, players often use just the top three or four strings of these shapes as partial chords, which are easier and fit well in a band.',
      'On guitar, play a C chord in its open C shape, then find the A shape at fret 3, the G shape at fret 5, the E shape at fret 8 and the D shape at fret 10. Even if you play only the top strings, these shapes help you see the chord all over the neck.',
    ], summary: 'C-, G- and D-shape barres complete the CAGED set; they are stretchier and are often played as partial shapes.', keyPoints: ['Partial versions are common.'], diagrams: [{ type: 'chord', name: 'D (C shape)', frets: [null, 5, 4, 2, 3, 2], caption: 'D (C shape).' }, { type: 'chord', name: 'E (D shape)', frets: [null, null, 2, 4, 5, 4], caption: 'E (D shape).' }], related: ['AI.1.9', 'AJ.2.4'] },
  'AJ.2.4': {
    more: [
      'Partial barres are common in folk and acoustic playing, where small shapes leave some open strings ringing. They are also stepping stones to full barres, building strength gradually.',
      'On guitar, practise the small F (barring the B and high E at fret 1) and the A-shape mini-barre at fret 5 (a D chord). Then try a partial barre with the index finger at fret 2 across the top three strings, adding notes above it.',
    ], summary: 'Partial and mini barres cover only two to four strings: easier than full barres and lighter in sound.', keyPoints: ['Fewer strings, less effort.'], diagrams: [{ type: 'chord', name: 'F (mini)', frets: [null, null, 3, 2, 1, 1], caption: 'F (mini).' }, { type: 'chord', name: 'Bm (partial)', frets: [null, 2, 4, 4, 3, null], caption: 'Bm (partial).' }], related: ['AJ.1.6'] },
  'AJ.2.5': {
    more: [
      'Build barre chords gradually: start by holding the barre and plucking one string at a time to find which strings are muted, then adjust your finger. Practise for a few minutes at a time to avoid strain, and use a capo high up the neck to practise barres with less tension.',
    ], summary: 'Barre troubleshooting: roll the first finger slightly onto its bony side, keep it close to the fret, use arm weight instead of thumb squeeze, and check each string.', keyPoints: ['Side of the finger.', 'Arm weight.'], diagrams: [{ type: 'hand', view: 'barre', caption: 'Barre finger slightly rolled.' }], mistakes: [{ mistake: 'Squeezing hard with the thumb.', fix: 'Pull back gently with the arm; let weight do the work.' }], related: ['AJ.2.1'] },

  // ── AJ.3 Power chords & grips ───────────────────────────────
  'AJ.3.1': {
    more: [
      'With the **root on the 5th string**, the same shape moves over one string set. Power chords contain no 3rd, so they are neither major nor minor, which makes them work over both and sound clean with distortion. They are the backbone of rock, punk and metal rhythm guitar.',
      'On guitar, play a simple riff using power chords on the low E and A strings, such as E5–G5–A5. Mute unplayed strings with the fretting hand and practise moving smoothly with palm muting.',
    ],
    summary: 'Power chords are root and 5th (often with the octave): neither major nor minor, perfect with distortion.',
    keyPoints: ['Root + 5th.', 'Root on string 6 or 5.'],
    diagrams: [{ type: 'chord', name: 'G5', frets: [3, 5, 5, null, null, null], caption: 'G5.' }, { type: 'chord', name: 'C5', frets: [null, 3, 5, 5, null, null], caption: 'C5.' }, { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------7-7---|\nA|5-5-5-5---7-7---|\nE|3-3-3-3---5-5---|', caption: 'Power-chord riff (original).', perBeat: 2, beatsPerBar: 4 }],
    related: ['X.1.6', 'AH.3.1'],
    links: [chords('G')],
  },
  'AJ.3.2': {
    more: [
      'Octave chords are popular in rock, funk and jazz (Wes Montgomery), and they sound especially good with distortion because they contain no harmonic clash. They also make melodies sound bigger.',
      'On guitar, play a melody using octave shapes, muting the middle string with the underside of the index finger. Use a light touch and strum across all strings so only the two notes ring.',
    ], summary: 'Octave chords play the same note two strings apart with the string between muted: a bold, clear sound for melodies.', keyPoints: ['Mute the middle string.'], diagrams: [{ type: 'fretboard', notes: ['6:5:A', '4:7:A', '5:3:C', '3:5:C'], frets: [2, 8], caption: 'Octave shapes.' }], related: ['AI.1.4'] },
  'AJ.3.3': {
    more: [
      'Thumb-over grips are popular in blues, rock and soul, where players use the thumb for bass notes and the fingers to add embellishments. They need a relaxed hand and work best on necks with a slim profile.',
      'On guitar, play a D/F♯ chord with the thumb on the low E at fret 2, then try an F major chord using the thumb on fret 1 instead of a full barre.',
    ], summary: 'Thumb-over grips fret the low E string with the thumb, freeing the fingers for melody or extensions; common in folk, soul and blues.', keyPoints: ['Thumb frets the bass.'], diagrams: [{ type: 'chord', name: 'F (thumb)', frets: [1, 3, 3, 2, 1, null], caption: 'F (thumb).' }], related: ['AH.2.3'] },
  'AJ.3.4': {
    more: [
      'Double stops in 3rds and 6ths are common in country, soul and rock (Keith Richards, Steve Cropper). They create sweet, harmonised lines and can be slid between positions.',
      'On guitar, play the C major scale in 3rds on the G and B strings, then in 6ths on the D and B strings. Use them to decorate chords in a progression.',
    ], summary: 'Double stops play two notes together: 3rds and 6ths from the scale give sweet, soulful parts.', keyPoints: ['3rds and 6ths.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|5-5-7-7-8-8-7---|\nG|4-4-6-6-7-7-6---|\nD|----------------|\nA|----------------|\nE|----------------|', caption: '3rds in A on the G and B strings (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AK.1.17'] },
  'AJ.3.5': {
    more: [
      'Palm-muted chugs are central to heavy rock and metal rhythm guitar, where tight downpicking creates driving riffs. The amount of mute can be varied to change the tone.',
      'On guitar, play eighth-note downstrokes on the open low E with palm muting at different tempos, then add power chords. Practise with a metronome and the speed trainer for tight timing.',
    ], summary: 'Palm-muted chugging: rest the picking-hand edge on the strings at the bridge and pick power chords or the low string tightly.', keyPoints: ['Edge of the palm at the bridge.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Hand position.' }], related: ['AL.1.9'] },

  // ── AJ.4 Voicings ───────────────────────────────────────────
  'AJ.4.1': {
    more: [
      'Top-string triads are especially useful for funk and soul rhythm guitar (Nile Rodgers, Curtis Mayfield) and for pop parts that need to sound light. They also make it easy to play a chord in three positions on the same strings.',
      'On guitar, play C, F and G triads on the top three strings in a few positions and use them to play a progression. Add short rhythmic strums with muting between chords.',
    ], summary: 'Triads on the top three strings give light, high voicings of any chord, ideal for second guitar parts.', keyPoints: ['Three inversions on G B e.'], diagrams: [{ type: 'chord', name: 'G (top 3)', frets: [null, null, null, 7, 8, 7], caption: 'G (top 3).' }, { type: 'chord', name: 'G (top 3)', frets: [null, null, null, 4, 3, 3], caption: 'G (top 3).' }], related: ['AI.1.15', 'AI.1.16'] },
  'AJ.4.2': {
    more: [
      'Learn one shape for each chord type with the root on the 6th string, then on the 5th, then on the 4th. With these you can play any jazz standard in a small area of the neck.',
      'On guitar, play a ii–V–I in C (Dm7–G7–Cmaj7) using roots on the 5th and 6th strings. Then try it in other keys by moving the shapes.',
    ], summary: 'Seventh-chord shapes rooted on the 6th, 5th and 4th strings cover maj7, 7, m7 and m7♭5 anywhere on the neck.', keyPoints: ['Four qualities × three roots.'], diagrams: [{ type: 'chord', name: 'Gmaj7', frets: [3, null, 4, 4, 3, null], caption: 'Gmaj7.' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'G7.' }, { type: 'chord', name: 'Gm7', frets: [3, null, 3, 3, 3, null], caption: 'Gm7.' }, { type: 'chord', name: 'Gm7♭5', frets: [3, null, 3, 3, 2, null], caption: 'Gm7♭5.' }], related: ['J.1.11'] },
  'AJ.4.3': {
    more: [
      'Drop-2 voicings are the most common jazz guitar chord voicings, because they fit comfortably on four adjacent strings and voice-lead smoothly. Players such as Wes Montgomery and Joe Pass used them extensively.',
      'On guitar, learn Cmaj7, C7, Cm7 and Cm7♭5 drop-2 voicings on the top four strings, then use them in a ii–V–I.',
    ], summary: 'Drop-2 voicings drop the second-highest note of a close chord by an octave, giving playable four-string 7th chords.', keyPoints: ['Close voicing → drop the 2nd from top.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (drop 2)', frets: [null, 3, 5, 4, 5, null], caption: 'Cmaj7 (drop 2).' }], related: ['V.1.5'] },
  'AJ.4.4': {
    more: [
      'Drop-3 voicings are common in jazz rhythm playing, where they provide a strong bass note with a spread sound above. They often pair with drop-2 voicings to create smooth progressions.',
      'On guitar, play a drop-3 Cmaj7 with the root on the 6th string (8-x-9-9-8-x), then play a ii–V–I using drop-3 shapes.',
    ], summary: 'Drop-3 voicings drop the third-highest note an octave, giving wide shapes with the bass on string 6 and a skipped string.', keyPoints: ['Skip a string.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (drop 3)', frets: [8, null, 9, 9, 8, null], caption: 'Cmaj7 (drop 3).' }], related: ['AJ.4.3'] },
  'AJ.4.5': {
    more: [
      'Shell voicings are a favourite of jazz rhythm guitarists such as Freddie Green, who played mainly three-note chords in big bands. They leave room for bass and piano and can be extended with a fourth note for colour.',
      'On guitar, play a ii–V–I using shells (root, 3rd and 7th) on the low strings, then add an upper-string note to create extensions.',
    ], summary: 'Shell voicings play root, 3rd and 7th: the essential jazz comping sound, leaving space for the bass and soloist.', keyPoints: ['1 3 7.'], diagrams: [{ type: 'chord', name: 'G7 shell', frets: [3, null, 3, 4, null, null], caption: 'G7 shell.' }, { type: 'chord', name: 'C7 shell', frets: [null, 3, 2, 3, null, null], caption: 'C7 shell.' }], related: ['V.1.5'], links: [{ label: 'Jazz progressions', to: '/progressions?key=C&sev=1' }] },
  'AJ.4.6': {
    more: [
      'These chords add colour and tension, especially in ii–V–I progressions, where an altered V7 resolves strongly to I. Learn a few common shapes first and use them in standards.',
      'On guitar, try replacing a G7 with G13 or G7♭9 before Cmaj7 and listen to the change in colour.',
    ], summary: 'Jazz chords add 9ths, 13ths and altered tones (♭9, ♯9, ♯5): C9, G13 and G7♯9 are everyday colours.', keyPoints: ['Extensions on shells.'], diagrams: [{ type: 'chord', name: 'C9', frets: [null, 3, 2, 3, 3, 3], caption: 'C9.' }, { type: 'chord', name: 'G13', frets: [3, null, 3, 4, 5, null], caption: 'G13.' }, { type: 'chord', name: 'E7♯9', frets: [null, 7, 6, 7, 8, null], caption: 'E7♯9.' }], related: ['J.1.12', 'V.1.6'] },
  'AJ.4.7': {
    more: [
      'Quartal voicings sound open and modern, used in modal jazz (McCoy Tyner on piano), fusion and some rock. They can be moved through a scale for a smooth, ambiguous sound.',
      'On guitar, play a three-note quartal voicing on strings 6, 5 and 4 and move it through the D Dorian scale. Then use it to comp over a one-chord vamp.',
    ], summary: 'Quartal voicings stack 4ths, which guitar tuning makes easy: a barre across three strings is already a quartal chord.', keyPoints: ['Stacked 4ths.'], diagrams: [{ type: 'chord', name: 'Quartal on D', frets: [null, null, 12, 12, 12, null], caption: 'D G C.' }], related: ['J.5.1'] },
  'AJ.4.8': {
    more: [
      'Spread voicings are often used in fingerstyle and classical guitar, where the wider spacing gives a richer, more piano-like sound. They can be harder to play, needing stretches or string skipping.',
      'On guitar, play a C major chord with the notes spread across non-adjacent strings, then try spread shapes for minor and seventh chords.',
    ], summary: 'Spread (open) voicings place chord tones more than an octave apart, often with open strings, for a wide, piano-like sound.', keyPoints: ['Wide spacing.'], diagrams: [{ type: 'chord', name: 'Cmaj7 (spread)', frets: [null, 3, null, 4, 5, 3], caption: 'Cmaj7 (spread).' }], related: ['I.1.11'] },
  'AJ.4.9': {
    more: [
      'Cluster voicings add shimmer and tension, especially when open strings ring against fretted notes. They are popular in ambient, post-rock and modern jazz.',
      'On guitar, try fretting the D string at fret 2 (E) and the G string at fret 2 (A) while the open B and high E ring: A and B sit a whole step apart and shimmer against each other. Move the two fretted notes up the neck while the open strings keep ringing.',
    ], summary: 'Cluster voicings place seconds side by side, often using open strings against fretted notes for a shimmering effect.', keyPoints: ['Adjacent seconds.'], diagrams: [{ type: 'chord', name: 'Cluster', frets: [null, null, 7, 9, 0, 0], caption: 'Fretted notes against open strings.' }], related: ['AJ.4.8'] },
  'AJ.4.10': {
    more: [
      'Inversions and slash chords help create smooth bass lines, such as G–G/B–C or C–C/B–Am. They are common in pop, folk and gospel.',
      'On guitar, play a progression using slash chords to create a walking bass line, then compare it with the root-position version.',
    ], summary: 'Inversions and slash chords put a note other than the root in the bass (C/E, G/B), making smooth bass lines.', keyPoints: ['Chord / bass note.'], diagrams: [{ type: 'chord', name: 'C/E', frets: [0, 3, 2, 0, 1, 0], caption: 'C/E.' }, { type: 'chord', name: 'G/B', frets: [null, 2, 0, 0, 3, 3], caption: 'G/B.' }], related: ['I.1.10'] },
  'AJ.4.11': {
    more: [
      'Diminished chords are often used as passing chords, and augmented chords add tension before a resolution. Their symmetry means one shape covers many chords.',
      'On guitar, play a dim7 shape and move it up three frets at a time; then play an augmented triad and move it up four frets. Use them as passing chords between diatonic chords.',
    ], summary: 'Diminished 7th and augmented chords are symmetrical: move a dim7 shape up 3 frets or an augmented shape up 4 frets and it is the same chord.', keyPoints: ['dim7 repeats every 3 frets.', 'aug every 4.'], diagrams: [{ type: 'chord', name: 'Cdim7', frets: [null, 3, 4, 2, 4, null], caption: 'Cdim7.' }, { type: 'chord', name: 'Caug', frets: [null, 3, 2, 1, 1, null], caption: 'Caug.' }], related: ['J.4.7'] },
  'AJ.4.12': {
    more: [
      'Voice-led comping is common in jazz, where smooth movement of 3rds and 7ths connects chords. It makes progressions sound connected and professional.',
      'On guitar, play a ii–V–I using shapes where the top note moves by step or stays the same. Then comp through a blues using voice-led shapes.',
    ], summary: 'Voice-led comping moves each note of a chord as little as possible to the next chord, e.g. 7th of one chord falls to the 3rd of the next.', keyPoints: ['Smallest moves.'], diagrams: [{ type: 'chord', name: 'Dm7', frets: [null, 5, 3, 5, 6, null], caption: 'Dm7.' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'G7.' }, { type: 'chord', name: 'Cmaj7', frets: [null, 3, 2, 4, 1, null], caption: 'Cmaj7.' }], related: ['J.1.11'] },
  'AJ.4.13': {
    more: [
      'Chord melody requires knowing the melody, chord shapes and where they overlap. Start with simple melodies and gradually add more chord tones.',
      'On guitar, choose a simple melody, find it on the top strings, and add a chord shape below each melody note on the strong beats.',
    ], summary: 'Chord melody places the melody on the top string with chord shapes underneath, harmonising each melody note.', keyPoints: ['Melody on top.'], related: ['AJ.4.1'] },
  'AJ.4.14': {
    more: [
      'Artificial-harmonic chords give a harp-like effect and are a signature of players such as Lenny Breau and Tommy Emmanuel. They require precise right-hand technique.',
      'On guitar, fret a chord, then touch each string 12 frets above with the index finger while plucking with the thumb or ring finger, alternating with normal notes.',
    ], summary: 'Artificial-harmonic chords (harp harmonics) alternate harmonics touched 12 frets above fretted notes with plain notes, for a harp-like cascade.', keyPoints: ['Touch 12 frets above.'], related: ['AI.1.21'] },
  'AJ.4.15': {
    more: [
      'Practise building one new chord a day: write its formula, find the root, then the other notes nearby, and play it in two positions.',
    ],
    summary: 'Build any chord from its formula: find the root, then locate each interval (3, 5, 7, 9…) nearby and choose a playable subset.',
    keyPoints: ['Formula → find tones.', 'Omit the 5th first.'],
    diagrams: [{ type: 'table', head: ['Chord', 'Formula'], rows: [['Major', '1 3 5'], ['Minor', '1 ♭3 5'], ['Dominant 7', '1 3 5 ♭7'], ['Major 7', '1 3 5 7'], ['Minor 7', '1 ♭3 5 ♭7'], ['m7♭5', '1 ♭3 ♭5 ♭7']], caption: 'Common formulas.' }],
    related: ['I.1.1'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
} satisfies DeepeningMap
