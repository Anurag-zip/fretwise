import type { DeepeningMap } from '../explanations'

// Section W · Blues: deep lessons (merged on top of explanations/W.ts).

const JAM = { label: 'Blues jam track', to: '/solos?tab=jam' }
const LICKS = { label: 'Blues licks in every key', to: '/solos?tab=library' }

export default {
  'W.1.1': {
    more: [
      'Early blues was performed by solo singers with guitar or piano, travelling musicians and in juke joints. The first published blues compositions appeared around 1912, and W.C. Handy’s “St. Louis Blues” (1914) became widely popular. Recordings in the 1920s by singers such as Bessie Smith and Ma Rainey, and later by Delta guitarists like Charley Patton and Robert Johnson, spread the style.',
      'The blues became the root of jazz, rhythm and blues, rock and roll, soul and much of modern popular music. As a guitarist, studying the blues teaches you phrasing, bending, vibrato, call and response and the 12-bar form, which are the core of rock and many other styles.',
    ],
    summary: 'The blues grew from African-American work songs, field hollers and spirituals in the American South in the late 19th century, and shaped jazz, R&B, rock and roll and rock.',
    keyPoints: ['Deep South, late 1800s.', 'Root of most popular music.'],
    diagrams: [{ type: 'timeline', events: [{ when: '1890s–1900s', what: 'Blues emerges in the Deep South' }, { when: '1912', what: 'W. C. Handy publishes "Memphis Blues"' }, { when: '1920s–30s', what: 'Delta blues (Charley Patton, Robert Johnson)' }, { when: '1940s–50s', what: 'Electric Chicago blues (Muddy Waters, Howlin’ Wolf)' }, { when: '1960s', what: 'British blues boom, blues-rock' }], caption: 'Blues history.' }],
    related: ['W.1.11', 'W.1.16'],
  },
  'W.1.2': {
    more: [
      'Variations include the quick change, a V–IV–I or V–V–I in bars 9–10, and a turnaround in bars 11–12 (often I–V). Lyrics usually follow an AAB pattern over each 12-bar chorus, with the first line repeated and the third line answering.',
      'On guitar, practise the form in A with A7, D7 and E7, counting bars out loud. Then play it with the quick change and different turnarounds. Use the looper to record a backing and improvise over many choruses until the form feels automatic.',
    ],
    summary: 'The 12-bar blues: I I I I | IV IV I I | V IV I V. The quick change puts IV in bar 2; variations add a turnaround or V in bar 10.',
    keyPoints: ['12 bars.', 'Quick change = IV in bar 2.'],
    diagrams: [{ type: 'table', head: ['Bars', '1', '2', '3', '4'], rows: [['1–4', 'E7', 'A7 (quick change)', 'E7', 'E7'], ['5–8', 'A7', 'A7', 'E7', 'E7'], ['9–12', 'B7', 'A7', 'E7', 'B7']], caption: '12-bar blues in E.' }],
    related: ['M.2.6', 'W.1.8'],
    links: [JAM],
  },
  'W.1.3': {
    more: [
      'Because every chord is a dominant 7th, the blues sits between major and minor keys: the ♭7 of the I chord and the ♭3 of the melody give it a characteristic tension that never fully resolves. This ambiguity is part of the blues sound.',
      'On guitar, play A7 (x-0-2-0-2-0), D7 (x-x-0-2-1-2) and E7 (0-2-0-1-0-0), then 9th chords (A9, D9, E9) for a jazzier or funkier blues. Notice how the C♯ of A7 changes to C natural in the D7 chord, a natural guide-tone line.',
    ], summary: 'In blues, I, IV and V are all dominant 7ths, breaking classical rules: the ♭7 is part of the sound of home.', keyPoints: ['All chords are 7ths.'], diagrams: [{ type: 'chord', name: 'A7', frets: [null, 0, 2, 0, 2, 0], caption: 'A7 (I in A).' }], related: ['J.1.2'] },
  'W.1.4': {
    more: [
      'Blue notes are often sung or played between pitches: a ♭3 bent slightly towards the major 3rd, or a ♭5 used as a passing note. They come from the African American vocal tradition and do not fit exactly into equal temperament.',
      'On guitar, bend the ♭3 slightly sharp (a quarter-tone curl) over a major chord, use the ♭5 as a passing note between 4 and 5, and land on the ♭7 for a bluesy colour. The blues scale contains all these notes.',
    ], summary: 'Blue notes are the ♭3, ♭5 and ♭7, often bent or slid into, and sung between pitches.', keyPoints: ['♭3 ♭5 ♭7.', 'Bent, in between.'], related: ['F.3.3'] },
  'W.1.5': {
    more: [
      'Mixing the two scales gives a richer palette: the minor pentatonic’s ♭3 and ♭7 add grit, while the major pentatonic’s 3rd and 6th add sweetness. Many players use major over the I chord and minor over the IV chord.',
      'On guitar, in A, play F♯ minor pentatonic shapes (A major pentatonic) and A minor pentatonic shapes in the same solo. Practise moving between them on the same phrase, such as hammering from C to C♯.',
    ], summary: 'Mixing major and minor pentatonic: use major pentatonic over I (sweet) and minor pentatonic over IV or for grit, or move between them in a phrase.', keyPoints: ['Major sweet, minor gritty.'], related: ['F.3.12'], links: [JAM] },
  'W.1.6': {
    more: [
      'Minor blues follows the same 12-bar form but with minor chords, giving a darker, more melancholic mood. Variations include ♭VI7–V7 in bars 9–10 (F7–E7 in A minor), which add a dramatic touch.',
      'On guitar, play Am7–Dm7–E7 with a slow shuffle or a straight-eighths feel. Use the A minor pentatonic, A natural minor or A Dorian for improvising, and target the chord tones of each chord.',
    ], summary: 'Minor blues uses i7–iv7–v7 (or ♭VI7–V7 in bars 9–10): Am7–Dm7–Em7 (or F7–E7).', keyPoints: ['Minor 12-bar.'], related: ['W.1.2'], links: [JAM] },
  'W.1.7': {
    more: [
      'Jazz blues keeps the 12-bar form but adds jazz harmony, giving improvisers more changes to navigate. Charlie Parker’s “Blues for Alice” is a famous example of the “Bird” blues, with a descending sequence of ii–Vs.',
      'On guitar, learn the jazz blues in F and practise comping with shell voicings. Then try the Bird blues, playing arpeggios and guide-tone lines through the changes.',
    ], summary: 'Jazz blues adds ii–V movements and passing chords; "Bird" blues (Charlie Parker’s "Blues for Alice") uses a chain of ii–Vs.', keyPoints: ['ii–Vs in the blues.'], related: ['V.1.2'] },
  'W.1.8': {
    more: [
      'Turnarounds and intros often use chromatic lines over a static bass or a descending chord progression. Many blues songs begin with a turnaround as the intro, setting the key and feel.',
      'On guitar, learn a few standard turnarounds in E and A, such as the descending chromatic line on the G and high E strings over an open bass. Use them at the end of each chorus.',
    ], summary: 'Blues turnarounds (bars 11–12) lead back to the top, often a descending chromatic line over I to V; intros often use the turnaround too.', keyPoints: ['Bars 11–12.'], related: ['M.2.15'], links: [LICKS] },
  'W.1.9': {
    more: [
      'The shuffle feel comes from swung eighth notes, usually close to a triplet. The classic guitar shuffle pattern alternates the root and 5th with the root and 6th on the low strings, sometimes adding the ♭7.',
      'On guitar, play the shuffle in A using the open A string and the 2nd and 4th frets on the D string. Practise with a metronome set to swing or with the looper, focusing on a steady, relaxed feel.',
    ], summary: 'The shuffle swings eighths long–short; the classic guitar boogie alternates the 5th and 6th over the root.', keyPoints: ['Swung eighths.', 'Boogie riff.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|2-2-4-4-2-2-4-4-|\nE|0-0-0-0-0-0-0-0-|', caption: 'E shuffle boogie (play swung).', perBeat: 2, beatsPerBar: 4 }], related: ['C.4.5'] },
  'W.1.10': {
    more: [
      'Call and response gives blues its conversational quality: the singer states a line, and the guitar answers with a fill. Guitarists use this space between vocal lines for short, expressive licks.',
      'On guitar, practise singing a line and answering it with a short lick, or record a call in the looper and answer it. Keep fills short and leave space for the next vocal line.',
    ], summary: 'Blues verses follow call and response: the singer’s line is answered by a guitar fill.', keyPoints: ['Vocal call, guitar answer.'], related: ['S.1.9'] },
  'W.1.11': {
    more: [
      'Delta blues is raw and rhythmic, often played solo with slide and open tunings. Chicago blues electrified the sound, adding bands with drums, bass and harmonica. Texas blues features single-note lead lines and swing influences.',
      'On guitar, listen to Robert Johnson, Muddy Waters and T-Bone Walker, and practise licks in each style. Notice the differences in rhythm, tone and phrasing.',
    ], summary: 'Delta blues (acoustic, slide, rhythmic), Chicago blues (electric band, harmonica) and Texas blues (swinging, jazzy single-note lead, T-Bone Walker, Stevie Ray Vaughan).', keyPoints: ['Delta, Chicago, Texas.'], related: ['W.1.1'] },
  'W.1.12': {
    more: [
      'Slide guitar creates a vocal, gliding sound, using a slide on the finger and open tunings that make chords easy. Players mute behind the slide to avoid unwanted noise.',
      'On guitar, tune to open G or open E and practise sliding to the 12th fret for the octave chord. Learn simple slide licks and keep the slide directly above the fret wire for good intonation.',
    ], summary: 'Slide blues uses a bottleneck in open tunings (open G, open D, open E) so a straight bar gives a major chord.', keyPoints: ['Bottleneck.', 'Open tunings.'], related: ['W.1.13'] },
  'W.1.13': {
    more: [
      'Bending and vibrato are key to expressive blues playing. B.B. King’s wide, slow vibrato and Albert King’s large bends are iconic examples.',
      'On guitar, practise bends to target notes, checking intonation, and experiment with vibrato speed and width. Use quarter-tone bends on the ♭3 for a bluesy sound.',
    ], summary: 'Blues phrasing depends on bends (often to the 5th or the root), slow wide vibrato and space.', keyPoints: ['Bend to target.', 'Vibrato, space.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|7b----5---------|\nD|--------7-5-----|\nA|------------7---|\nE|----------------|', caption: 'A blues phrase in A with a bend to the 5th (original example).', perBeat: 4, beatsPerBar: 4 }], related: ['P.1.13'], links: [LICKS] },
  'W.1.14': {
    more: [
      'Boogie-woogie patterns drive the rhythm with a repeated bass line. Guitarists play similar patterns on the low strings, often with a shuffle feel.',
      'On guitar, practise a boogie pattern in E or A, walking through root, 3rd, 5th, 6th and ♭7.',
    ], summary: 'Boogie-woogie is a piano style with a driving left-hand bass in eighths (walking up the chord); guitarists borrow it as boogie riffs.', keyPoints: ['Driving eighth-note bass.'], related: ['W.1.9'] },
  'W.1.15': {
    more: [
      'Signature licks help define the blues vocabulary. The B.B. King box and Albert King’s bends are widely studied and used by blues and rock players.',
      'On guitar, learn a few classic licks, practise them in different keys and incorporate them into your solos.',
    ], summary: 'Signature moves: the B.B. King box (around the root on the B string, above the main pentatonic box), Albert King’s wide bends, Freddie King’s mix of major and minor.', keyPoints: ['B.B. box.', 'Wide bends.'], related: ['W.1.13'], links: [LICKS] },
  'W.1.16': {
    more: [
      'Blues-rock adds volume, distortion and rock energy to the blues, with extended solos and riffs. It influenced hard rock and heavy metal.',
      'On guitar, practise blues licks with distortion and explore the playing of Jimi Hendrix, Stevie Ray Vaughan and Gary Moore.',
    ], summary: 'Blues-rock (1960s on: Cream, Jimi Hendrix, Led Zeppelin, Stevie Ray Vaughan) plays blues forms and licks louder with distortion and riffs.', keyPoints: ['Blues + rock power.'], related: ['W.1.1'] },
} satisfies DeepeningMap
