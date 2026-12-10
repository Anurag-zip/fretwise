import type { DeepeningMap } from '../explanations'

// Section W · Blues: deep lessons (merged on top of explanations/W.ts).

const JAM = { label: 'Blues jam track', to: '/solos?tab=jam' }
const LICKS = { label: 'Blues licks in every key', to: '/solos?tab=library' }

export default {
  'W.1.1': {
    summary: 'The blues grew from African-American work songs, field hollers and spirituals in the American South in the late 19th century, and shaped jazz, R&B, rock and roll and rock.',
    keyPoints: ['Deep South, late 1800s.', 'Root of most popular music.'],
    diagrams: [{ type: 'timeline', events: [{ when: '1890s–1900s', what: 'Blues emerges in the Deep South' }, { when: '1912', what: 'W. C. Handy publishes "Memphis Blues"' }, { when: '1920s–30s', what: 'Delta blues (Charley Patton, Robert Johnson)' }, { when: '1940s–50s', what: 'Electric Chicago blues (Muddy Waters, Howlin’ Wolf)' }, { when: '1960s', what: 'British blues boom, blues-rock' }], caption: 'Blues history.' }],
    related: ['W.1.11', 'W.1.16'],
  },
  'W.1.2': {
    summary: 'The 12-bar blues: I I I I | IV IV I I | V IV I V. The quick change puts IV in bar 2; variations add a turnaround or V in bar 10.',
    keyPoints: ['12 bars.', 'Quick change = IV in bar 2.'],
    diagrams: [{ type: 'table', head: ['Bars', '1', '2', '3', '4'], rows: [['1–4', 'E7', 'A7 (quick change)', 'E7', 'E7'], ['5–8', 'A7', 'A7', 'E7', 'E7'], ['9–12', 'B7', 'A7', 'E7', 'B7']], caption: '12-bar blues in E.' }],
    related: ['M.2.6', 'W.1.8'],
    links: [JAM],
  },
  'W.1.3': { summary: 'In blues, I, IV and V are all dominant 7ths, breaking classical rules: the ♭7 is part of the sound of home.', keyPoints: ['All chords are 7ths.'], diagrams: [{ type: 'chord', name: 'A7', frets: [null, 0, 2, 0, 2, 0], caption: 'A7 (I in A).' }], related: ['J.1.2'] },
  'W.1.4': { summary: 'Blue notes are the ♭3, ♭5 and ♭7, often bent or slid into, and sung between pitches.', keyPoints: ['♭3 ♭5 ♭7.', 'Bent, in between.'], related: ['F.3.3'] },
  'W.1.5': { summary: 'Mixing major and minor pentatonic: use major pentatonic over I (sweet) and minor pentatonic over IV or for grit, or move between them in a phrase.', keyPoints: ['Major sweet, minor gritty.'], related: ['F.3.12'], links: [JAM] },
  'W.1.6': { summary: 'Minor blues uses i7–iv7–v7 (or ♭VI7–V7 in bars 9–10): Am7–Dm7–Em7 (or F7–E7).', keyPoints: ['Minor 12-bar.'], related: ['W.1.2'], links: [JAM] },
  'W.1.7': { summary: 'Jazz blues adds ii–V movements and passing chords; "Bird" blues (Charlie Parker’s "Blues for Alice") uses a chain of ii–Vs.', keyPoints: ['ii–Vs in the blues.'], related: ['V.1.2'] },
  'W.1.8': { summary: 'Blues turnarounds (bars 11–12) lead back to the top, often a descending chromatic line over I to V; intros often use the turnaround too.', keyPoints: ['Bars 11–12.'], related: ['M.2.15'], links: [LICKS] },
  'W.1.9': { summary: 'The shuffle swings eighths long–short; the classic guitar boogie alternates the 5th and 6th over the root.', keyPoints: ['Swung eighths.', 'Boogie riff.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|2-2-4-4-2-2-4-4-|\nE|0-0-0-0-0-0-0-0-|', caption: 'E shuffle boogie (play swung).', perBeat: 2, beatsPerBar: 4 }], related: ['C.4.5'] },
  'W.1.10': { summary: 'Blues verses follow call and response: the singer’s line is answered by a guitar fill.', keyPoints: ['Vocal call, guitar answer.'], related: ['S.1.9'] },
  'W.1.11': { summary: 'Delta blues (acoustic, slide, rhythmic), Chicago blues (electric band, harmonica) and Texas blues (swinging, jazzy single-note lead, T-Bone Walker, Stevie Ray Vaughan).', keyPoints: ['Delta, Chicago, Texas.'], related: ['W.1.1'] },
  'W.1.12': { summary: 'Slide blues uses a bottleneck in open tunings (open G, open D, open E) so a straight bar gives a major chord.', keyPoints: ['Bottleneck.', 'Open tunings.'], related: ['W.1.13'] },
  'W.1.13': { summary: 'Blues phrasing depends on bends (often to the 5th or the root), slow wide vibrato and space.', keyPoints: ['Bend to target.', 'Vibrato, space.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|7b----5---------|\nD|--------7-5-----|\nA|------------7---|\nE|----------------|', caption: 'A blues phrase in A with a bend to the 5th (original example).', perBeat: 4, beatsPerBar: 4 }], related: ['P.1.13'], links: [LICKS] },
  'W.1.14': { summary: 'Boogie-woogie is a piano style with a driving left-hand bass in eighths (walking up the chord); guitarists borrow it as boogie riffs.', keyPoints: ['Driving eighth-note bass.'], related: ['W.1.9'] },
  'W.1.15': { summary: 'Signature moves: the B.B. King box (around the root on the B string, above the main pentatonic box), Albert King’s wide bends, Freddie King’s mix of major and minor.', keyPoints: ['B.B. box.', 'Wide bends.'], related: ['W.1.13'], links: [LICKS] },
  'W.1.16': { summary: 'Blues-rock (1960s on: Cream, Jimi Hendrix, Led Zeppelin, Stevie Ray Vaughan) plays blues forms and licks louder with distortion and riffs.', keyPoints: ['Blues + rock power.'], related: ['W.1.1'] },
} satisfies DeepeningMap
