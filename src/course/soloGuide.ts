// "Riffs & Solos" guide: hand-written chapters on designing solos and riffs, with
// example licks from the lick library (theory/licks.ts) and links into the app.
// Text supports **bold**. Pure data, no React.

export type GuideBlock =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'steps'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'tip'; text: string }
  /** An example from the lick library: template id, key, and (optionally) the box. */
  | { kind: 'lick'; template: string; root: string; box?: number; caption: string }
  /** A scale position as tab: scale id, root, box index (0-based, as in the Scales page). */
  | { kind: 'scale'; scale: string; root: string; box: number; caption: string }
  | { kind: 'links'; links: { label: string; to: string }[] }

export interface GuideChapter {
  id: string
  title: string
  summary: string
  blocks: GuideBlock[]
}

const p = (text: string): GuideBlock => ({ kind: 'p', text })
const list = (...items: string[]): GuideBlock => ({ kind: 'list', items })
const steps = (...items: string[]): GuideBlock => ({ kind: 'steps', items })
const tip = (text: string): GuideBlock => ({ kind: 'tip', text })
const table = (head: string[], ...rows: string[][]): GuideBlock => ({ kind: 'table', head, rows })
const lick = (template: string, root: string, caption: string, box?: number): GuideBlock => ({ kind: 'lick', template, root, box, caption })
const scale = (id: string, root: string, box: number, caption: string): GuideBlock => ({ kind: 'scale', scale: id, root, box, caption })
const links = (...l: [string, string][]): GuideBlock => ({ kind: 'links', links: l.map(([label, to]) => ({ label, to })) })

export const jamLink = (backing: string, key: string) => `/solos?tab=jam&backing=${backing}&key=${encodeURIComponent(key)}`
export const libraryLink = (q: string) => `/solos?tab=library&q=${encodeURIComponent(q)}`

export const GUIDE: GuideChapter[] = [
  {
    id: 'anatomy',
    title: 'What a solo is made of',
    summary: 'Notes, rhythm, expression and shape: the four ingredients, and why the last three matter more than the first.',
    blocks: [
      p('A guitar solo is a **melody you make up**, played over a backing (chords, bass and drums). Listeners do not hear scales; they hear phrases, the way they hear sentences in speech. Every good solo, from a three-note blues to a shred epic, is built from four ingredients:'),
      list(
        '**Notes**: which pitches you choose. The scale gives you the notes that fit the key; chord tones are the notes that fit the chord playing right now.',
        '**Rhythm**: when the notes start and stop, and the silences between them. Rhythm is what makes a phrase catchy.',
        '**Expression**: how each note is played: bends, slides, vibrato, hammer-ons, dynamics (loud and soft), tone.',
        '**Shape**: how the solo develops: where it starts, how it builds, where the climax is, how it ends.',
      ),
      p('Beginners spend all their energy on the first ingredient (learning scales) and wonder why their solos sound like exercises. A scale only tells you which notes will not sound wrong. **The music comes from the other three.** B.B. King could make one note sound like a complete sentence because of its rhythm, its bend and its vibrato.'),
      p('This guide follows the order you need: find the key and a scale (the safe notes), learn which notes to land on (chord tones), make phrases (rhythm and repetition), add expression, then mix scales, use modes, cover the neck and shape a whole solo. Riffs, a different kind of guitar part, get a chapter of their own.'),
      tip('Use the **Backing tracks** tab while you read: pick a progression and a key, press play, and try each idea for real. Every lick in this guide can be played back and opened in the **Lick library**.'),
    ],
  },
  {
    id: 'key-scale',
    title: 'Step 1: find the key, pick a scale',
    summary: 'How to work out the key of a backing track and choose the scale that fits it: pentatonic first, then the full scale.',
    blocks: [
      p('Before you play a note you need the **key**: the note that feels like home, plus whether the music is major or minor. Backing-track titles usually tell you (“Slow blues in A”, “Rock ballad in E minor”). If not:'),
      steps(
        'Listen for the chord that feels like the end of the story, the one the music keeps returning to. That is usually the I chord (major key) or the i chord (minor key). It is very often the first and the last chord.',
        'Is that chord major (bright) or minor (dark)? That tells you whether you are in a major or a minor key.',
        'Check with one note: play the root of that chord on the low E string and hold it over the backing. If it sounds “at rest” over most of the track, you have found the key.',
        'Write down the other chords and check they belong to the key (the Chords page and the Music Theory course show which chords each key contains).',
      ),
      p('Then choose a scale. Always start with the **pentatonic** (five-note) scale of the key: major pentatonic for a major key, minor pentatonic for a minor key. Pentatonic scales leave out the two notes that most easily clash with the chords, so **every note is safe**. When you can make music with five notes, add the missing two to get the full scale.'),
      table(['The backing is…', 'Safe scale', 'Full scale', 'Spice'],
        ['A major key (pop, rock, country)', 'Major pentatonic', 'Major (Ionian)', 'Major blues (♭3 passing note)'],
        ['A minor key (rock, ballads, metal)', 'Minor pentatonic', 'Natural minor (Aeolian)', 'Blues scale (♭5), harmonic minor on the V chord'],
        ['A blues with 7th chords', 'Minor pentatonic', 'Blues scale', 'Major pentatonic over the I chord; Mixolydian per chord'],
        ['A minor vamp with a major IV (funk, Santana)', 'Minor pentatonic', 'Dorian', 'Minor hexatonic'],
        ['A major key with a ♭VII chord (classic rock)', 'Major pentatonic', 'Mixolydian', 'Minor pentatonic for attitude'],
        ['A minor key with a ♭II chord (metal, flamenco)', 'Minor pentatonic', 'Phrygian', 'Phrygian dominant'],
      ),
      p('**Relative major and minor share the same notes.** G major and E minor contain the same seven notes, and G major pentatonic is the same five notes as E minor pentatonic. What changes is the home note: over a G major backing those notes resolve to G; over E minor they resolve to E. That is why the same box shape can sound happy or sad: it depends on the backing and on which note you treat as home.'),
      tip('A quick way to find the relative minor of a major key: go down three frets from the major root (G → E). For the relative major of a minor key, go up three frets (A minor → C major).'),
      links(['Scale explorer', '/scales'], ['Backing-track planner', '/solos?tab=jam']),
    ],
  },
  {
    id: 'g-major',
    title: 'Worked example: a backing track in G major',
    summary: 'Exactly what to play over a G major backing: the scales, where they are on the neck, the notes to land on for each chord, and licks in tab.',
    blocks: [
      p('Say the backing track is **G – D – Em – C** (the I–V–vi–IV pop progression in G major), one bar each. Here is the full process.'),
      p('**1. The notes.** G major pentatonic is **G A B D E**. The full G major scale adds **C** and **F♯**: G A B C D E F♯. Every chord in the progression is built only from G-major notes: G (G B D), D (D F♯ A), Em (E G B) and C (C E G).'),
      p('**2. Where to play.** The easiest position is the G major pentatonic box with its root on the 3rd fret of the low E string (frets 2–5). The same five notes are also E minor pentatonic, so if you already know the minor pentatonic “box 1”, play it at the 12th fret (or in open position): it is the same notes. Make G your home note, not E.'),
      scale('major-pent', 'G', 0, 'G major pentatonic, root on the 3rd fret: up and back down.'),
      scale('minor-pent', 'E', 0, 'E minor pentatonic box 1 in open position: the same five notes (E G A B D).'),
      p('**3. The notes to land on.** Over each chord, aim the long notes and the notes on beat 1 at its chord tones, ideally the 3rd:'),
      table(['Chord', 'Chord tones', 'Best landing note', 'Careful with'],
        ['G (I)', 'G B D', 'B (its 3rd) or G', 'C: a half step above B, it clashes if you hold it'],
        ['D (V)', 'D F♯ A', 'F♯ (its 3rd), which pulls up to G', 'G: it fights the F♯'],
        ['Em (vi)', 'E G B', 'G or E', 'C: the ♭6 of Em, dark, use briefly'],
        ['C (IV)', 'C E G', 'E (its 3rd) or C', 'F♯ is fine here: it is the ♯11, a bright colour'],
      ),
      p('Notice that the pentatonic scale contains every landing note except F♯ and C. That is why it is safe, and why adding those two notes over the D and C chords makes the solo sound like it knows the changes.'),
      p('**4. Licks in G.** These all fit the whole progression:'),
      lick('major-pent-climb', 'G', 'Major pentatonic climb, ending on the root.'),
      lick('bend-2-to-3', 'G', 'Bend A up to B (the 3rd of G): play it over the G chord.'),
      lick('bend-5-to-6', 'G', 'Bend D up to E, walk down to G: lovely over G or Em.'),
      lick('thirds-walkdown', 'G', 'Harmonised thirds from the G major scale: a country and pop fill.'),
      p('**5. Put it together.** A first solo over the four bars: bar 1 (G) play the climb and hold the B; bar 2 (D) bend to F♯ or land on A; bar 3 (Em) fall to G or E with vibrato; bar 4 (C) land on E, then leave a gap and start again. The **Backing tracks** tab builds exactly this kind of solo for you, in any key and position, with the backing playing along.'),
      p('**And if the G backing is a blues?** If the chords are G7, C7 and D7, use **G minor pentatonic** (G B♭ C D F, box 1 at the 3rd fret) as your main scale and mix in G major pentatonic over the G7 chord. The next chapters explain why.'),
      links(['Play over a G major backing now', jamLink('pop-major', 'G')], ['G blues backing', jamLink('blues-12', 'G')], ['All licks that fit G major pentatonic', libraryLink('G major pentatonic')], ['G major pentatonic on the fretboard', '/scales?scale=major-pent&root=G']),
    ],
  },
  {
    id: 'targets',
    title: 'Chord tones and target notes',
    summary: 'The difference between “not wrong” and “right”: land on the notes of the chord that is playing.',
    blocks: [
      p('A scale tells you which notes belong to the key. But at any moment, one chord is playing, and **the notes of that chord (the chord tones) are the strongest notes you can play over it**. Notes that are in the scale but not in the chord are passing notes: great for moving through, weaker for landing on.'),
      p('The idea is called **targeting**: choose the note you will land on (on beat 1, or the long note at the end of a phrase), and get there using scale notes. Your ear does not care much about the notes in between; it cares about where the phrase lands.'),
      list(
        '**The 3rd** (major or minor) is the most important target: it tells the ear whether the chord is major or minor. Landing on it makes you sound like you follow the changes.',
        '**The 7th** (in 7th chords) is the next most colourful.',
        '**The root** is the safest: strong and final, but a bit plain if every phrase ends there.',
        '**The 5th** is neutral and stable.',
      ),
      p('**Guide tones.** In progressions with 7th chords (blues, jazz) the 3rd and 7th of each chord usually move by only a half step to the 3rd or 7th of the next chord. In a G blues, G7’s 3rd (B) moves down a half step to C7’s 7th (B♭). Playing these guide tones as the chords change makes your line spell out the harmony even with no backing.'),
      p('**Approach notes** make a target sound inevitable: the scale note above it, the note a half step below it, or both (an **enclosure**). A half step below a target is always good, even if it is not in the scale, as long as it moves straight into the target.'),
      lick('enclosure-3', 'C', 'Enclosure: F (above) and D♯ (a half step below) surround E, the 3rd of C.'),
      lick('dom7-arpeggio', 'A', 'An A7 arpeggio: only chord tones, so it fits the A7 chord perfectly.'),
      p('**Avoid notes** are scale notes a half step above a chord tone, like C over a G chord (just above B, its 3rd). They are fine to pass through but sound like a mistake when held. The Backing tracks tab lists the avoid notes for every chord.'),
      tip('Exercise: over any backing, play only one note per bar, the 3rd of the chord, and change it exactly when the chord changes. Then add one approach note before each target. You will hear the progression in your playing immediately.'),
    ],
  },
  {
    id: 'phrasing',
    title: 'Phrasing: making it sound like speech',
    summary: 'Call and response, breathing, repetition and motifs, rhythm and space.',
    blocks: [
      p('A **phrase** is a musical sentence: a group of notes followed by a pause. The pause is essential. Singers have to breathe, so vocal melodies are naturally broken into phrases; guitarists do not, so they often play endless strings of notes. **Leave space.** A phrase of two bars followed by a bar of silence sounds confident.'),
      p('**Call and response.** Make your first phrase a question (end it on an unstable note, a bend or a note that is not the root) and the next phrase the answer (end on a chord tone, usually the root or the 3rd). Blues is built on this conversation, and it works in every style.'),
      lick('call-and-response', 'A', 'The question ends hanging on a bend; the answer comes home to the root.'),
      p('**Repetition and motifs.** Listeners love to recognise something. A **motif** is a short idea (three to six notes, or just a rhythm) that you repeat and change. Repetition makes a solo sound composed; variation keeps it interesting. Ways to develop a motif:'),
      list(
        '**Repeat it exactly**, once or twice: it becomes a hook.',
        '**Move it** to start on a different scale note (a sequence): same rhythm, same shape, new pitch.',
        '**Change the ending** so it lands on the new chord’s 3rd.',
        '**Shift it in time** (rhythmic displacement): start it half a beat later.',
        '**Extend it** by adding notes at the end, or **shorten it** to just its first notes.',
        '**Flip it**: play the same intervals going down instead of up.',
      ),
      lick('motif-echo', 'G', 'A motif, then the same rhythm starting higher.'),
      p('**Rhythm.** Mix note lengths: a few fast notes, then a long one. Start some phrases off the beat (on the “and”). Use triplets to change the feel. A phrase with an interesting rhythm and three notes beats a phrase with twenty notes in straight eighths.'),
      p('**Contour.** Notice the shape of each phrase: rising lines build energy; falling lines relax (sighs). Big leaps are dramatic; steps are smooth. Vary them.'),
      tip('Sing first. Hum a phrase over the backing, then find it on the guitar. Your voice phrases naturally, because it needs air.'),
    ],
  },
  {
    id: 'expression',
    title: 'Expression: bends, vibrato, slides and more',
    summary: 'The techniques that turn notes into a voice, and how to read them in tab.',
    blocks: [
      p('The same note can sound timid or heartbreaking depending on how it is played. These are the main techniques, with the symbols used in this app’s tabs:'),
      table(['Technique', 'Tab', 'How to use it'],
        ['Bend', '7b (b½, b1½)', 'Push the string to raise the pitch: a whole step (b), half step (b½) or 1½ steps. Always bend **to a note of the scale** and in tune: check it against the fretted target note.'],
        ['Release', 'r7', 'Let a bent note back down without picking again.'],
        ['Vibrato', '7~', 'A repeated small bend. Wide and slow sounds bluesy; fast and narrow sounds classical. Add it to long notes, especially the last note of a phrase.'],
        ['Slide', '/7, \\7', 'Slide into a note from below (/) or above (\\). Softer and more vocal than picking.'],
        ['Hammer-on / pull-off', 'h7, p5', 'Sound notes with the fretting hand only. Smooth (legato) lines and fast trills.'],
        ['Double stop', 'two numbers in one column', 'Two notes together: thirds, sixths, fourths. Fat rock ’n’ roll and country sounds.'],
        ['Palm mute', 'PM', 'Rest the side of the picking hand on the strings by the bridge: tight, chunky riffs.'],
        ['Dead note', 'x', 'A muted, percussive click: funk rhythm and riffs.'],
      ),
      lick('bend-release-root', 'A', 'Bend, release, resolve: the most common blues phrase.'),
      lick('unison-bend', 'E', 'Unison bend: bend one string up to the pitch of the next.'),
      lick('trill-b3-4', 'A', 'A hammer-on/pull-off trill that resolves to the root.'),
      lick('berry-double-stops', 'A', 'Double stops in a shuffle rhythm.'),
      p('**Dynamics** are expression too: pick softly for a quiet phrase and harder for the climax. Changing how hard you pick, and where (near the neck is warm, near the bridge is bright), gives a whole range of colours without touching an amp.'),
      tip('Bends out of tune are the most common reason a solo sounds amateur. Use the Tuner page: bend a note and watch the needle reach the target.'),
      links(['Legato drills', '/practice?cat=legato'], ['Tuner', '/tuner']),
    ],
  },
  {
    id: 'mixing',
    title: 'Mixing scales',
    summary: 'Major with minor pentatonic, pentatonic with modes, relative scales, following the chords, borrowed notes, superimposition and playing outside.',
    blocks: [
      p('Once one scale feels comfortable, the next step is to **combine** scales. This is where most of the colour in rock, blues and jazz soloing comes from. These are the main ways, from simplest to most advanced.'),
      p('**1. Major + minor pentatonic (blues and rock).** Over a blues or a major-key rock backing you can use both pentatonic scales on the same root. Minor pentatonic gives grit and attitude (♭3, ♭7); major pentatonic gives sweetness (2, 3, 6). Typical choices: major pentatonic over the I chord, minor over the IV and V; or major for happy phrases and minor for tense ones. The classic link between them is the ♭3 bent or hammered up to the 3rd.'),
      lick('b3-hammer-3', 'A', 'The ♭3 hammered to the 3rd: the bridge between minor and major.'),
      lick('mix-thirds', 'E', 'Minor and major 3rd in the same phrase over a dominant chord.'),
      p('**2. Pentatonic + the missing notes = the full scale (or a mode).** Minor pentatonic is 1 ♭3 4 5 ♭7. Add 2 and 6 and it becomes **Dorian**; add 2 and ♭6 and it becomes **natural minor**; add 2 alone and it is the minor hexatonic. Major pentatonic (1 2 3 5 6) plus 4 and 7 is the **major scale**; plus 4 and ♭7 it is **Mixolydian**. So you can keep your pentatonic shapes and add one or two colour notes.'),
      p('**3. Relative scales.** C major and A minor share their notes, as do their pentatonics. In a C major backing you can play A minor pentatonic shapes (they are C major pentatonic). Just resolve to C.'),
      p('**4. Follow the chords (chord-scales).** Instead of one scale for the whole song, use the mode that fits each chord. In a 12-bar blues in A, play A Mixolydian over A7, D Mixolydian over D7, E Mixolydian over E7. In jazz: Dorian over the ii chord, Mixolydian over V, Ionian over I. The Backing tracks tab shows the chord-scale for every chord.'),
      p('**5. Borrowed notes.** Songs borrow chords from the parallel key (A minor chords in A major): a ♭VII chord, a minor iv. When that chord plays, borrow its notes too: the ♭7 over the ♭VII chord, the ♭6 over a minor iv.'),
      p('**6. Harmonic minor over the V chord.** In a minor key the V chord is often major (E7 in A minor). Its 3rd (G♯) is not in A natural minor. Switch to **A harmonic minor** (or E Phrygian dominant, the same notes) for that bar, and resolve G♯ up to A when the i chord returns.'),
      lick('leading-tone', 'A', 'Harmonic minor: the raised 7th (G♯) resolving up to A.'),
      p('**7. Passing and blue notes.** Any note a half step away from a scale note can be used if it moves straight on: the ♭5 between 4 and 5 (the blue note), the major 7th between ♭7 and the root, chromatic notes approaching a target.'),
      lick('blue-note-walk', 'E', 'The ♭5 blue note as a step from 4 to 5.'),
      p('**8. Superimposition.** Play a familiar scale from a different root to get new colours from shapes you already know:'),
      table(['Over this chord', 'Play this pentatonic', 'You get'],
        ['Am7', 'E minor pentatonic', '5, ♭7, 1, 9, 11: open, modern minor'],
        ['Am7', 'B minor pentatonic', '9, 11, 5, 13, 1: Dorian colours'],
        ['Cmaj7', 'B minor pentatonic (= D major pent.)', '7, 9, 3, ♯11, 13: Lydian'],
        ['G7', 'D minor pentatonic', '5, ♭7, 1, 9, 11: a suspended dominant'],
        ['G7alt', 'B♭ minor pentatonic', '♯9, ♭5, ♭13, ♭7, ♭9: altered tension'],
      ),
      p('**9. Playing outside.** Deliberately play a phrase in a scale a half step above (side-slipping), then slide back into the right one. The ear accepts tension when it is resolved quickly and played with confidence. Use it sparingly.'),
      tip('Mix one thing at a time. Spend a week only adding the 6th to your minor pentatonic over a Dorian vamp; the next week add major pentatonic over the I chord of a blues.'),
      links(['Dorian vamp backing', jamLink('dorian-vamp', 'A')], ['12-bar blues backing', jamLink('blues-12', 'A')], ['Minor key with a major V', jamLink('minor-v7', 'A')]),
    ],
  },
  {
    id: 'modes',
    title: 'Modes in practice',
    summary: 'What each mode sounds like, its character note, and the backing that brings it out.',
    blocks: [
      p('A **mode** is a scale started from a different note of the major scale. For soloing what matters is the sound: each mode has one or two **character notes** that set it apart from plain major or minor. Over the right backing (usually a one- or two-chord vamp that holds the mode’s home note), leaning on the character note makes the mode audible.'),
      table(['Mode', 'Formula', 'Character note', 'Fits', 'Sound'],
        ['Ionian (major)', '1 2 3 4 5 6 7', '7', 'maj7 chords', 'Bright, resolved'],
        ['Dorian', '1 2 ♭3 4 5 6 ♭7', '6', 'm7 (i7–IV7 vamps)', 'Minor but hopeful, funky'],
        ['Phrygian', '1 ♭2 ♭3 4 5 ♭6 ♭7', '♭2', 'minor (i–♭II)', 'Dark, Spanish, metal'],
        ['Lydian', '1 2 3 ♯4 5 6 7', '♯4', 'maj7♯11 (I–II)', 'Dreamy, floating'],
        ['Mixolydian', '1 2 3 4 5 6 ♭7', '♭7', 'dominant 7 (I–♭VII)', 'Bluesy major, rock'],
        ['Aeolian (natural minor)', '1 2 ♭3 4 5 ♭6 ♭7', '♭6', 'm7 (i–♭VI–♭VII)', 'Sad, serious'],
        ['Locrian', '1 ♭2 ♭3 4 ♭5 ♭6 ♭7', '♭5', 'm7♭5', 'Unstable, tense'],
      ),
      lick('dorian-6th', 'A', 'Dorian: resting on the 6th (F♯ in A).'),
      lick('lydian-float', 'C', 'Lydian: stepping through the ♯4 (F♯ in C).'),
      lick('climb-to-b7', 'G', 'Mixolydian: leaning on the ♭7 (F in G).'),
      lick('phrygian-hook', 'E', 'Phrygian: the ♭2 half step (F over E).'),
      lick('b6-lament', 'A', 'Aeolian: the ♭6 falling to the 5th.'),
      p('Outside the major modes, two more scales are essential: **harmonic minor** (natural minor with a raised 7th: classical and neoclassical) and **Phrygian dominant** (its 5th mode, with a ♭2 and a major 3rd: flamenco and Middle-Eastern sounds).'),
      tip('Modes only sound like themselves over a backing that holds their root. Over a normal I–IV–V song, “playing Dorian” just sounds like the major scale. Use the vamps in the Backing tracks tab.'),
      links(['Dorian vamp', jamLink('dorian-vamp', 'D')], ['Lydian vamp', jamLink('lydian-vamp', 'C')], ['Mixolydian vamp', jamLink('mixo-vamp', 'G')], ['Phrygian vamp', jamLink('phrygian-metal', 'E')]),
    ],
  },
  {
    id: 'neck',
    title: 'Using the whole neck',
    summary: 'Pentatonic boxes, connecting positions, playing along one string, and finding target notes anywhere.',
    blocks: [
      p('Every scale repeats all over the neck. The pentatonic scale splits into **five boxes** (positions), each about four frets wide, which link together end to end and then repeat 12 frets higher. Each lick in the library tells you which box it is in.'),
      steps(
        'Learn box 1 (root on the low E string) until you can improvise in it without thinking.',
        'Learn the box above it and find the notes the two boxes share: that is where you slide from one to the other.',
        'Practise sliding between boxes in the middle of a phrase, usually on the G or B string.',
        'Add the other boxes one at a time; every key uses the same five shapes, just at different frets.',
      ),
      p('**Horizontal playing.** Also practise soloing on one string only, sliding along it. It breaks the habit of thinking in boxes and gives smooth, vocal phrases.'),
      p('**Find targets everywhere.** Learn where the roots are in each box (the highlighted notes on the Scales page), then the 3rds and 5ths around them. Octave shapes (two strings apart, two frets up) help you find the same note in another register.'),
      p('**3 notes per string** shapes (on the Scales page) are another system for 7-note scales: wider but very even, ideal for fast runs.'),
      lick('six-note-loop', 'A', 'A six-note loop inside box 1.'),
      tip('Register is a tool: start a solo low on the neck and move up as it builds. Moving to a higher box is the guitarist’s way of raising the voice.'),
      links(['A minor pentatonic, all boxes', '/scales?scale=minor-pent&root=A'], ['Scale-position drills', '/practice?cat=scales']),
    ],
  },
  {
    id: 'shape',
    title: 'Designing a whole solo',
    summary: 'Give the solo a story: a statement, development, a climax and a resolution.',
    blocks: [
      p('A solo should feel like it is going somewhere. The most common shape is a **rising arc**: start calm and simple, build intensity, reach a climax, then resolve. You build intensity with:'),
      list(
        '**Register**: low → high on the neck.',
        '**Density**: few notes → more notes (eighths, then triplets, then sixteenths).',
        '**Dynamics**: soft → loud.',
        '**Technique**: plain notes → bends, repeated licks, fast runs, big vibrato.',
        '**Repetition**: repeating a short cell many times builds tension like nothing else.',
      ),
      steps(
        '**Statement** (first 2–4 bars): a simple, singable motif. Maybe quote the song’s vocal melody.',
        '**Development**: repeat and vary the motif; follow the chords; move up a position.',
        '**Build**: denser rhythms, repeated cells, rising lines.',
        '**Climax**: the highest, longest, most intense note or bend of the solo, often on the strongest chord.',
        '**Resolution**: come down and land on the root or 3rd of the last chord, with vibrato; or hand back to the vocal.',
      ),
      lick('repeating-16ths', 'A', 'A repeated cell to build tension…'),
      lick('squeeze-b7', 'A', '…and a big bend to the high root for the climax.'),
      lick('octave-descent', 'E', 'A descending run to come down from the climax.'),
      p('**Less is more.** Some of the most famous solos are mostly long notes. Leave space, repeat good ideas, and save your fastest playing for the moment it means something.'),
      tip('The 3-note solo: improvise for two minutes using only three notes (for example the root, ♭3 and 4 of minor pentatonic). You will be forced to make music with rhythm, bends and dynamics, which is the whole point.'),
    ],
  },
  {
    id: 'riffs',
    title: 'Designing riffs',
    summary: 'What makes a riff, how to build one from rhythm, a root and a scale, and how to vary it.',
    blocks: [
      p('A **riff** is a short, repeated figure that forms the backbone of a song: “Smoke on the Water”, “Seven Nation Army”, “Iron Man”. A solo goes somewhere; a riff stays put and makes you move. That changes the priorities:'),
      list(
        '**Rhythm first.** Most great riffs are recognisable from their rhythm alone. Clap it before you play it.',
        '**Anchor on the root.** Riffs keep returning to the root (often an open low string or a palm-muted note) so the key is never in doubt.',
        '**Repetition with a twist.** The classic form is A A A B: the same figure three times, then a different ending that sends you back to the start.',
        '**Low register.** Riffs live on the low strings, often doubled by the bass.',
        '**Space and syncopation.** Rests and off-beat accents give a riff its groove.',
      ),
      p('**Choosing notes.** Use the minor pentatonic or blues scale for rock and blues riffs; the mode decides the mood:'),
      table(['Sound', 'Notes to feature', 'Style'],
        ['Rock, blues', '1 ♭3 4 5 ♭7 (+ ♭5 blue note)', 'Minor pentatonic / blues scale'],
        ['Menacing metal', '1 ♭2 (the half step above the root)', 'Phrygian'],
        ['Funky minor', '1 ♭3 4 5 6 ♭7 (the 6th)', 'Dorian'],
        ['Classic rock major', '1 3 5 ♭7, chords I–♭VII–IV', 'Mixolydian'],
        ['Epic, heroic', 'i–♭VI–♭VII power chords', 'Natural minor'],
      ),
      p('**Power chords and double stops.** A power chord is just the root and 5th (often plus the octave). It has no 3rd, so it is neither major nor minor and sounds huge with distortion. Move one shape around to make chord riffs.'),
      lick('pentatonic-riff', 'E', 'A single-note pentatonic riff on the low strings.'),
      lick('boogie-shuffle', 'A', 'The boogie shuffle: root + 5th, root + 6th.'),
      lick('gallop', 'E', 'A palm-muted gallop with a power-chord stab.'),
      lick('phrygian-chug', 'E', 'A Phrygian chug: the ♭2 gives it menace.'),
      lick('dorian-funk-riff', 'A', 'A Dorian funk riff with rests and dead notes.'),
      lick('riff-I-bVII-IV', 'A', 'A I–♭VII–IV power-chord riff.'),
      p('**How to write one: a recipe.**'),
      steps(
        'Pick a tempo and a feel (straight, shuffle, half-time) and set the metronome.',
        'Clap or mute-strum a one-bar rhythm you like. Include at least one rest and one off-beat accent.',
        'Play that rhythm on the root (palm-muted open low string).',
        'Replace two or three of the hits with other notes from the scale or with a power chord.',
        'Play it three times, then write a different ending for the fourth time (A A A B).',
        'Record it, listen the next day, and keep only what still excites you.',
      ),
      p('**Varying a riff** for other parts of a song: move it to the IV chord, play it an octave up, replace single notes with power chords, cut it in half, or shift it by an eighth note.'),
      links(['All riffs in the library', '/solos?tab=library&kind=riff'], ['Metronome', '/metronome']),
    ],
  },
  {
    id: 'licks',
    title: 'Learning and using licks',
    summary: 'How to learn a lick, make it your own, and avoid sounding like a lick catalogue.',
    blocks: [
      p('A **lick** is a short ready-made phrase. Licks are vocabulary: you learn words before you can make sentences. The library here has more than 5,000, which is the same set of ideas in every key and every position of the neck, so you can learn each one where you need it.'),
      steps(
        'Play the lick slowly with the playback. Sing it.',
        'Learn it in one position until it is automatic, then find it in another box (search the library for the same lick name).',
        'Play it over a backing track in its key, at the right moment: licks ending on the root over the I chord, licks ending on the 3rd where that chord’s 3rd is.',
        '**Change it**: alter the rhythm, the last note, the start point, the octave. A lick you have changed is yours.',
        'Connect it: play your own phrase, then the lick, then your own phrase.',
      ),
      p('**Avoid lick salad.** Stringing together lick after lick with no connection sounds like a catalogue. Use one lick as a motif and develop it (see Phrasing), and leave space between ideas.'),
      p('**Reading the tabs here.** The top line is the high e string. Numbers are frets; letters before or after them are techniques (b bend, r release, h hammer-on, p pull-off, / and \\ slides, ~ vibrato, x dead note, PM palm mute). The orange numbers under the tab are suggested fretting fingers (1 index … 4 pinky, o open). Each column is one rhythmic slot; empty columns are rests or held notes. Bars are marked with vertical lines.'),
      links(['Open the lick library', '/solos?tab=library'], ['Beginner licks', '/solos?tab=library&level=beginner']),
    ],
  },
  {
    id: 'styles',
    title: 'Style recipes',
    summary: 'Scales, techniques and targets for blues, rock, metal, country, jazz, funk, pop and neoclassical soloing.',
    blocks: [
      table(['Style', 'Scales', 'Signature techniques', 'Think about'],
        ['Blues', 'Minor pentatonic, blues scale, major pentatonic over I7', 'Bends (whole, half, 1½), wide vibrato, call and response', 'Space; the 3rd of each chord; repetition'],
        ['Rock', 'Minor pentatonic, natural minor, Mixolydian', 'Bends, repeated cells, pull-off triplets, double stops', 'Building to a climax; riff-based backing'],
        ['Metal', 'Natural minor, Phrygian, harmonic minor', 'Alternate picking, palm muting, sweeps, pedal points', 'Precision and rhythm; the ♭2 and ♭6'],
        ['Country', 'Major pentatonic, major blues, Mixolydian', 'Double stops, bends into the 3rd, hybrid picking', 'Thirds and sixths; bright, clean phrasing'],
        ['Jazz', 'Chord-scales (Dorian, Mixolydian, Ionian), bebop, altered', 'Arpeggios, enclosures, chromatic passing notes', 'Guide tones (3rds and 7ths) through the changes'],
        ['Funk', 'Minor pentatonic, Dorian, Mixolydian', 'Sixteenth-note rhythms, dead notes, short notes', 'Groove over notes; play with the drummer'],
        ['Pop', 'Major / minor pentatonic, the key’s scale', 'Singable melodies, slides, clean bends', 'Quote the vocal melody; keep it short'],
        ['Neoclassical', 'Harmonic minor, Phrygian dominant, diminished', 'Pedal points, sweep arpeggios, sequences', 'Leading tones and V–i resolutions'],
      ),
      links(
        ['Blues licks', '/solos?tab=library&style=blues'],
        ['Rock licks', '/solos?tab=library&style=rock'],
        ['Metal licks', '/solos?tab=library&style=metal'],
        ['Country licks', '/solos?tab=library&style=country'],
        ['Jazz licks', '/solos?tab=library&style=jazz'],
        ['Funk licks', '/solos?tab=library&style=funk'],
      ),
    ],
  },
  {
    id: 'practice',
    title: 'A practice plan for improvising',
    summary: 'A step-by-step routine to go from scale shapes to real solos.',
    blocks: [
      p('Improvising is a skill like any other: it improves with focused, regular practice. A 20-minute session:'),
      steps(
        '**Warm up (3 min)**: the scale position you are working on, up and down with the metronome.',
        '**Targets (5 min)**: over a backing track, land on the 3rd of every chord. One note per bar, then two, then short phrases.',
        '**Vocabulary (5 min)**: learn one lick from the library in today’s key; play it over the backing in three different places.',
        '**Free solo (5 min)**: improvise with one rule (only three notes, or only one string, or call and response, or start every phrase on the “and”).',
        '**Record and listen (2 min)**: record the free solo on your phone. Pick one idea you like and one thing to fix tomorrow.',
      ),
      p('**A 6-week path:**'),
      list(
        '**Week 1**: minor pentatonic box 1 in A over a minor-key backing. Phrasing and space.',
        '**Week 2**: bends and vibrato in tune; call and response.',
        '**Week 3**: major pentatonic over a major-key backing (try G major). Targeting chord tones.',
        '**Week 4**: the 12-bar blues: mixing major and minor pentatonic.',
        '**Week 5**: add the full scale and one mode (Dorian or Mixolydian) over a vamp.',
        '**Week 6**: connect two boxes, and write and record a complete solo with a beginning, a climax and an end.',
      ),
      tip('Transcribe: learning one solo you love by ear teaches more than a month of scales. Start with something slow and melodic.'),
      links(['Backing tracks', '/solos?tab=jam'], ['Metronome', '/metronome'], ['Music Theory: improvisation section', '/theory/AG']),
    ],
  },
]
