import type { DeepeningMap } from '../explanations'

// Section C · Rhythm, Meter & Time: deep lessons (merged on top of explanations/C.ts).

const METRO = { label: 'Metronome', to: '/metronome' }
const LOOPER = { label: 'Build a groove in the looper', to: '/looper' }
const STRUM = { label: 'Strumming practice', to: '/practice' }

export default {
  // ── C.1 Note values ─────────────────────────────────────────
  'C.1.1': {
    summary: 'Note values divide time by two: a whole note lasts as long as two halves, four quarters, eight eighths or sixteen sixteenths. In 4/4 a quarter note is one beat.',
    more: [
      'Think of a bar of 4/4 as a pizza: one whole note fills it, halves cut it in two, quarters in four, and so on. The value is relative: the actual length in seconds depends on the tempo. At 60 BPM a quarter lasts one second; at 120 BPM half a second.',
      'On guitar, strumming patterns are built from these values: quarter-note strums (one per beat, all down), eighth-note strums (down-up per beat), sixteenth-note strums (funk). Keep your strumming hand moving in the fastest value of the pattern even when you skip strums.',
    ],
    keyPoints: ['Each value is half of the one before.', 'In 4/4: whole 4, half 2, quarter 1, eighth ½, sixteenth ¼ beat.', 'Seconds depend on the tempo.'],
    diagrams: [
      { type: 'table', head: ['Value', 'Beats (4/4)', 'Per bar', 'Count'], rows: [['Whole', '4', '1', '1 (2 3 4)'], ['Half', '2', '2', '1 (2) 3 (4)'], ['Quarter', '1', '4', '1 2 3 4'], ['Eighth', '½', '8', '1 & 2 & …'], ['Sixteenth', '¼', '16', '1 e & a …']], caption: 'The basic note values.' },
      { type: 'strum', pattern: 'D U D U D U D U', caption: 'Eighth-note strumming: down on the beat, up on the "&".' },
    ],
    morePractice: ['With the metronome at 70, play one muted string in quarters for a bar, eighths for a bar, sixteenths for a bar, without stopping.'],
    related: ['C.1.2', 'C.1.3', 'C.4.1'],
    links: [METRO, STRUM],
  },
  'C.1.2': {
    summary: 'Thirty-second notes (three beams) and sixty-fourth notes (four beams) continue the halving: 8 and 16 per beat in 4/4. They appear in fast runs, ornaments and slow movements.',
    more: [
      'In a slow piece at 50 BPM, thirty-seconds are just fast-ish notes; at 120 BPM they are shred territory (16 notes per second). Guitar transcriptions use them for fast legato runs, trills and tremolo picking written at a slow tempo.',
      'If a passage is full of 32nds, check the tempo: often it is easier to count it in "double time", counting eighth notes as the beat.',
    ],
    keyPoints: ['32nd = 3 beams, 8 per quarter beat.', '64th = 4 beams, 16 per quarter beat.', 'Their speed depends entirely on the tempo.'],
    diagrams: [{ type: 'table', head: ['Value', 'Per quarter beat', 'Notes/second at 60 BPM', 'at 120 BPM'], rows: [['16th', '4', '4', '8'], ['32nd', '8', '8', '16'], ['64th', '16', '16', '32']], caption: 'How fast short values really are.' }],
    related: ['C.1.1', 'C.4.3'],
  },
  'C.1.3': {
    summary: 'Every note value has a matching rest of the same length. Rests are silence you must count, and on guitar they must be made: mute the strings.',
    more: [
      'Whole rest: a block hanging from line 4 (also used for a full bar of rest in any meter). Half rest: a block sitting on line 3. Quarter rest: a squiggle. Eighth rest: a 7-shape with one hook; sixteenth rest: two hooks. Dots work on rests as on notes.',
      'Guitar strings ring until stopped, so a rest needs a technique: lift the fretting fingers slightly (keeping contact) or lay the picking hand palm on the strings. Funk and reggae grooves depend on crisp rests as much as on the notes.',
    ],
    keyPoints: ['Same lengths as notes.', 'Whole rest hangs, half rest sits.', 'On guitar, rests mean muting.'],
    diagrams: [{ type: 'strum', pattern: 'D - X - D - X -', caption: 'Quarter notes alternating with muted strokes: the X is a choked strum, keeping the rests clean.' }, { type: 'rhythm', grid: 'x-x---x-', caption: 'Hits and rests: play only the x slots, mute in between.' }],
    mistakes: [{ mistake: 'Letting chords ring through rests.', fix: 'Release the fretting pressure or mute with the picking hand exactly on the rest.' }],
    related: ['C.1.1', 'C.4.4'],
    links: [STRUM],
  },
  'C.1.4': {
    summary: 'A dot adds half the note’s value: a dotted half = 3 beats, a dotted quarter = 1½ beats. A double dot adds half and then a quarter: a double-dotted half = 3½ beats.',
    more: [
      'The dotted quarter + eighth ("1 – & 2") is one of the most common rhythms in all music. Dotted eighth + sixteenth gives a "skipping" rhythm. In compound meters (6/8), the beat itself is a dotted quarter.',
      'Count dotted rhythms by subdividing: for a dotted quarter, count eighths (1 & 2 &) and hold through "1 & 2", then play the eighth on "&".',
    ],
    keyPoints: ['Dot = +½ of the note.', 'Double dot = +½ + ¼.', 'Dotted quarter + eighth = 1½ + ½ beats.'],
    diagrams: [{ type: 'table', head: ['Note', 'Value (beats)'], rows: [['Dotted half', '2 + 1 = 3'], ['Dotted quarter', '1 + ½ = 1½'], ['Dotted eighth', '½ + ¼ = ¾'], ['Double-dotted half', '2 + 1 + ½ = 3½'], ['Double-dotted quarter', '1 + ½ + ¼ = 1¾']], caption: 'Dotted values in 4/4.' }, { type: 'rhythm', grid: 'x--x--x-', caption: 'Dotted quarter, dotted quarter, quarter: the 3+3+2 rhythm in eighths.' }],
    related: ['C.1.5', 'C.4.27', 'C.3.3'],
  },
  'C.1.5': {
    summary: 'A tie joins two notes of the same pitch so they sound as one: play the first, hold through the second. Ties are how notes cross bar lines and beats.',
    more: [
      'A note held from the "&" of 4 into beat 1 of the next bar must be written as two tied notes, because a note cannot cross a bar line. Ties also show syncopation clearly within a bar by keeping the middle of the bar visible.',
      'On guitar, a tied strum means: strum once, let it ring. Your hand still moves through the next stroke without hitting the strings, so you stay in time.',
    ],
    keyPoints: ['Same pitch only (different pitches = slur).', 'Lengths add up.', 'Needed to cross bar lines.'],
    diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'The classic "folk" strum: the tied "&" of 2 is a missed down-stroke, so the chord rings across beat 3.' }],
    related: ['C.1.4', 'C.4.4', 'B.2.25'],
    links: [STRUM],
  },
  'C.1.6': {
    summary: 'The breve (double whole note) lasts 8 beats in 4/4, and the longa twice that. They are leftovers from medieval notation, still seen in 4/2 time and early music.',
    more: [
      'The breve is drawn as an open notehead with two vertical lines on each side (or a square). In medieval mensural notation (B.2.23) the breve was literally "brief" compared with the longa and maxima; as music slowed down in notation, shorter values became the norm.',
      'You may see a breve in hymns or Renaissance music in 4/2, or as a whole bar in slow choral music.',
    ],
    keyPoints: ['Breve = 2 whole notes.', 'Longa = 2 breves.', 'Mainly early music and 4/2 time.'],
    related: ['C.1.1', 'B.2.23'],
  },

  // ── C.2 Pulse and tempo ─────────────────────────────────────
  'C.2.1': {
    summary: 'The pulse (beat) is the steady, regular "tick" you tap your foot to. Everything else in rhythm is measured against it.',
    more: [
      'Beats are felt, not necessarily played: a slow ballad may have few notes but a clear pulse. Tapping your foot, nodding or counting out loud connects you to the pulse. Players who lose the pulse speed up in exciting parts and slow down in difficult ones.',
      'Practising with a metronome or drum loop is practising the pulse. The goal is not to follow the click but to feel the beat so well that you land with it.',
    ],
    keyPoints: ['Steady and regular.', 'Felt even when not played.', 'Tap your foot while playing.'],
    diagrams: [{ type: 'rhythm', grid: 'x-x-x-x-', caption: 'The pulse: even beats (x) with space between.' }],
    related: ['C.2.2', 'C.2.3', 'C.3.1'],
    links: [METRO],
  },
  'C.2.2': {
    summary: 'Tempo is the speed of the beat, measured in beats per minute (BPM). 60 BPM is one beat a second; 120 BPM is two.',
    more: [
      'Typical tempos: ballads 60–80, pop 90–120, rock 110–140, punk 160+, drum & bass 170–180. A metronome marking like "♩ = 96" means 96 quarter notes per minute. In compound time it may be "♩. = 60" (dotted quarters).',
      'You can find a song’s tempo with a tap-tempo button (tap along for a few bars) or by counting beats in 15 seconds and multiplying by 4.',
    ],
    keyPoints: ['BPM = beats per minute.', '♩ = 120 means 120 quarters a minute.', 'Tap tempo or count for 15 s × 4.'],
    diagrams: [{ type: 'table', head: ['BPM', 'Feel', 'Typical styles'], rows: [['60–76', 'Slow', 'Ballads, slow blues'], ['76–108', 'Medium', 'Pop, R&B, reggae, hip-hop'], ['108–140', 'Upbeat', 'Rock, disco, house (≈125)'], ['140–180', 'Fast', 'Punk, metal, drum & bass'], ['180+', 'Very fast', 'Thrash, bebop heads']], caption: 'Tempo ranges.' }],
    related: ['C.2.1', 'C.2.4', 'C.2.3'],
    links: [METRO],
  },
  'C.2.3': {
    summary: 'Practise with the metronome slowly enough to play perfectly, then raise the tempo in small steps. Try also putting the click on beats 2 and 4 only.',
    more: [
      'A reliable routine: find the fastest tempo you can play cleanly 3 times in a row, drop 10–20%, then add 2–5 BPM each time you play it right. Stop for the day when it gets sloppy. This app’s speed trainer automates exactly that.',
      'Advanced exercises: click on 2 and 4 only (swing feel), click on the "&"s only, or one click per bar. They force you to keep time internally. Recording yourself with the click shows whether you rush or drag.',
    ],
    keyPoints: ['Start where it is clean, step up slowly.', 'Click on 2 and 4 builds feel.', 'Fewer clicks = stronger inner clock.'],
    diagrams: [{ type: 'rhythm', grid: '--x---x-', caption: 'Click on beats 2 and 4 only: you supply beats 1 and 3.' }],
    morePractice: ['Use the speed trainer on a scale: start at 70% of your best and let it climb 2 BPM every 4 bars.'],
    related: ['C.2.2', 'C.2.1', 'C.4.13'],
    links: [{ label: 'Speed trainer', to: '/metronome' }, { label: 'Exercises with a click', to: '/practice' }],
  },
  'C.2.4': {
    summary: 'Italian tempo markings describe speed and mood: Largo (very slow), Adagio (slow), Andante (walking), Moderato (moderate), Allegro (fast, lively), Presto (very fast).',
    more: [
      'They are approximate and depend on period and style: an Allegro by Bach is not as fast as one by a modern composer. Modifiers refine them: "molto" (very), "poco" (a little), "non troppo" (not too much), "-etto"/"-ino" (a bit less: Allegretto is a little slower than Allegro).',
      'Modern pop and rock charts just give BPM, but classical guitar music and exam pieces still use these words.',
    ],
    keyPoints: ['Largo < Adagio < Andante < Moderato < Allegro < Presto.', 'Words also suggest character.', 'Ranges are approximate.'],
    diagrams: [{ type: 'table', head: ['Marking', 'Meaning', 'Approx. BPM'], rows: [['Largo', 'Broad, very slow', '40–60'], ['Adagio', 'Slow, at ease', '66–76'], ['Andante', 'At a walking pace', '76–108'], ['Moderato', 'Moderate', '108–120'], ['Allegro', 'Fast, cheerful', '120–156'], ['Vivace', 'Lively', '156–176'], ['Presto', 'Very fast', '168–200']], caption: 'Common tempo markings.' }],
    related: ['C.2.2', 'C.2.5'],
  },
  'C.2.5': {
    summary: 'Accelerando (accel.) means gradually speed up; ritardando (rit.) and rallentando (rall.) mean gradually slow down; a tempo means return to the original speed.',
    more: [
      'Ritardandos at the end of songs and sections are the most common: the band slows together into the final chord. "Ritenuto" (riten.) is an immediate slowing rather than gradual. "Tempo primo" (Tempo I) means go back to the opening tempo after several changes.',
      'In a band, gradual changes need a leader: usually the drummer or singer. Watch them and follow, rather than slowing on your own.',
    ],
    keyPoints: ['accel. = speed up gradually.', 'rit. / rall. = slow down gradually.', 'a tempo = back to speed.'],
    related: ['C.2.4', 'C.2.6', 'C.2.7'],
  },
  'C.2.6': {
    summary: 'Rubato ("robbed time") is flexible tempo for expression: stretching some notes and hurrying others, while the overall phrase stays together.',
    more: [
      'It is central to Romantic music (Chopin) and to solo classical guitar, and it appears in singer-songwriter intros and ballad endings. Good rubato is shaped by the phrase: linger on the peak or a surprising chord, move forward through passing notes.',
      'Rubato only works when you can also play in strict time. In a band with a drummer the groove stays steady; rubato then lives in the soloist’s phrasing over the beat (C.4.21).',
    ],
    keyPoints: ['Expressive push and pull of tempo.', 'Shaped by the phrase.', 'Learn strict time first.'],
    related: ['C.2.5', 'C.4.21'],
  },
  'C.2.7': {
    summary: 'A fermata (𝄐, "bird’s eye") over a note or rest means hold it longer than written, usually until the leader moves on.',
    more: [
      'How long is up to the performer or conductor, often about double. Fermatas are common on final chords, at the end of an intro before the band comes in, or before a cadenza. In a band, watch the leader for the cut-off and the restart.', 'Fermatas are a shared decision, not a private one. In an ensemble everyone holds until the leader gives a clear visual cue, often a lift of the guitar neck or a nod, and the next note or the cut-off happens together. Agree on the cue in rehearsal so the moment sounds deliberate rather than ragged.', 'On guitar, a held chord under a fermata usually needs help to last: add gentle vibrato, re-strike softly, or let a tremolo-picked note or volume swell sustain it. A fermata over a rest is a silence you hold on purpose, which can be just as dramatic as a held note.'],
    keyPoints: ['Hold longer than written.', 'The leader decides when to move on.', 'Common on final chords.'],
    related: ['C.2.5', 'C.2.6'],
  },

  // ── C.3 Meter ───────────────────────────────────────────────
  'C.3.1': {
    summary: 'Meter groups beats into a repeating pattern of strong and weak; the time signature names it. The top number counts beats per bar, the bottom names the beat note.',
    more: [
      'Bottom 4 = quarter-note beat, 8 = eighth, 2 = half. In compound meters like 6/8, the top number counts eighths but you feel 2 dotted-quarter beats. Meter is what makes you nod "ONE two three four" in a pattern rather than counting endlessly.',
      'Guitar parts express meter through accents: the bass note on 1, the backbeat on 2 and 4, the strum pattern repeating every bar.',
    ],
    keyPoints: ['Groups beats into bars.', 'Top = how many, bottom = what kind.', 'Felt through accents.'],
    diagrams: [{ type: 'table', head: ['Signature', 'Beats you feel', 'Beat note', 'Type'], rows: [['2/4', '2', 'Quarter', 'Simple duple'], ['3/4', '3', 'Quarter', 'Simple triple'], ['4/4', '4', 'Quarter', 'Simple quadruple'], ['6/8', '2', 'Dotted quarter', 'Compound duple'], ['9/8', '3', 'Dotted quarter', 'Compound triple'], ['12/8', '4', 'Dotted quarter', 'Compound quadruple']], caption: 'Common time signatures.' }],
    related: ['C.3.2', 'C.3.3', 'C.3.4', 'B.2.11'],
    links: [METRO],
  },
  'C.3.2': {
    summary: 'In simple meters each beat divides into two: 2/4, 3/4 and 4/4. Counting is "1 & 2 & 3 & 4 &".',
    more: [
      '2/4 feels like a march (LEFT right), 3/4 a waltz (ONE two three), 4/4 the default of pop and rock (ONE two THREE four, with backbeat on 2 and 4). All three divide each beat into two eighths.',
    ],
    keyPoints: ['Beat divides in 2.', '2/4 march, 3/4 waltz, 4/4 rock/pop.', 'Count 1 & 2 &.'],
    diagrams: [{ type: 'strum', pattern: '3/4 D - D U D U', caption: 'A 3/4 waltz strum.' }, { type: 'strum', pattern: 'D - D U - U D U', caption: 'A common 4/4 strum.' }],
    related: ['C.3.3', 'C.3.4', 'C.3.1'],
    links: [STRUM],
  },
  'C.3.3': {
    summary: 'In compound meters each beat divides into three: 6/8 (two beats), 9/8 (three) and 12/8 (four). The beat is a dotted quarter. Count "1 la li 2 la li".',
    more: [
      '6/8 gives a lilting, rocking feel (Irish jigs, many ballads); 12/8 is the slow blues and doo-wop feel ("1 trip-let 2 trip-let…"). The difference from 3/4: 6/8 is two big beats of three; 3/4 is three beats of two, even though both have six eighths.',
      'A shuffle in 4/4 is close to 12/8: swung eighths are nearly triplets (C.4.5).',
    ],
    keyPoints: ['Beat divides in 3.', 'Dotted-quarter beat.', '6/8 ≠ 3/4: two groups of three vs three groups of two.'],
    diagrams: [{ type: 'strum', pattern: '6/8 D - U D - U', caption: '6/8: feel two beats, each split in three.' }, { type: 'rhythm', grid: 'x--x--x--x--', caption: '12/8: four dotted-quarter beats of three.' }],
    related: ['C.3.2', 'C.4.5', 'C.4.10'],
    links: [STRUM],
  },
  'C.3.4': {
    summary: 'Duple, triple and quadruple describe how many beats are in a bar: two, three or four. Each can be simple or compound.',
    more: [
      'Duple: 2/4, 2/2, 6/8. Triple: 3/4, 3/8, 9/8. Quadruple: 4/4, 12/8. Quadruple meter is really two duple halves with a lighter accent on beat 3. Classifying a meter by both numbers (e.g. "compound duple" = 6/8) tells you exactly how it feels.', 'The way you feel these groupings matters more than the label. In duple meter the music sways strong–weak like walking; triple meter turns like a waltz, strong–weak–weak; quadruple meter feels like two duple pairs, with beat 1 strongest and beat 3 a lighter secondary accent.', 'For strumming, these patterns tell you where to place the strongest downstroke. In 3/4 accent beat 1 and keep beats 2 and 3 lighter; in 4/4 accent 1 most and 3 a little; in 6/8 accent beats 1 and 4 of the six eighths. Practise switching between a 3/4 and a 4/4 strum on the same chord to feel the difference.'],
    keyPoints: ['Number of beats: 2, 3 or 4.', 'Combine with simple/compound.', '6/8 = compound duple.'],
    diagrams: [{ type: 'table', head: ['', 'Simple', 'Compound'], rows: [['Duple', '2/4, 2/2', '6/8'], ['Triple', '3/4', '9/8'], ['Quadruple', '4/4', '12/8']], caption: 'Meter classification.' }],
    related: ['C.3.2', 'C.3.3', 'C.3.1'],
  },
  'C.3.5': {
    summary: 'Common time (C) is 4/4. Cut time (¢, alla breve) is 2/2: the same bar length, but felt in two half-note beats, which makes fast music easier to read and feel.',
    more: [
      'Marches, fast show tunes, bluegrass and punk often feel in 2 even when written in 4/4. In cut time, the "boom-chick" of bass and chord falls on beats 1 and 2 (the half notes). The C symbol is not a letter for "common": it comes from the half circle of medieval notation (B.2.23).',
    ],
    keyPoints: ['C = 4/4.', '¢ = 2/2, felt in 2.', 'Same notes, different feel.'],
    diagrams: [{ type: 'rhythm', grid: 'x---x---', caption: 'Cut time: two strong beats per bar.' }],
    related: ['C.3.1', 'C.4.23'],
  },
  'C.3.6': {
    summary: 'Beats in a bar are not equal: beat 1 is strongest, and in 4/4 beat 3 is medium-strong, beats 2 and 4 weak. This pattern of metric accents is what makes meter audible.',
    more: [
      'Chord changes usually happen on strong beats, and melodies often land important notes there. Rock and pop then add a **backbeat** (C.4.7), playing loud snare on the weak beats 2 and 4, which creates tension against the meter.',
      'Within beats, the same hierarchy continues: the downbeat is stronger than the "&", which is stronger than the "e" and "a".',
    ],
    keyPoints: ['4/4: STRONG weak medium weak.', '3/4: STRONG weak weak.', 'Hierarchy continues within the beat.'],
    diagrams: [{ type: 'table', head: ['Meter', 'Beat 1', 'Beat 2', 'Beat 3', 'Beat 4'], rows: [['4/4', 'Strong', 'Weak', 'Medium', 'Weak'], ['3/4', 'Strong', 'Weak', 'Weak', ''], ['2/4', 'Strong', 'Weak', '', '']], caption: 'Metric accent patterns.' }],
    related: ['C.3.7', 'C.4.7', 'C.4.4'],
  },
  'C.3.7': {
    summary: 'The downbeat is beat 1 of a bar; the upbeat is the beat before it. An anacrusis (pickup) is a melody that starts on upbeats before the first full bar.',
    more: [
      'Many songs start with a pickup: the singer begins on beat 4 (or "4 &") and the first strong word lands on beat 1. In notation the first bar is incomplete, and the last bar is often shortened to make up the difference. Count in so that the pickup notes come in the right place: "1, 2, 3, (pickup on 4)".',
      'When jamming, listen for where the band hits the first chord: that is the downbeat, even if the melody started earlier.',
    ],
    keyPoints: ['Downbeat = beat 1.', 'Upbeat = the last beat (or offbeat).', 'Pickup: melody starts before bar 1.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['G4', '|', 'C5', 'E5', 'D5', 'C5'], labels: ['pickup', '1', '2', '3', '4'], caption: 'A one-note pickup on beat 4 before the first full bar (original example).' }],
    related: ['C.3.6', 'C.3.1'],
  },
  'C.3.8': {
    summary: 'Odd meters have an odd number of pulses, such as 5/4, 7/8 or 11/8. They are felt as groups of 2s and 3s: 5/4 = 3+2, 7/8 = 2+2+3, 11/8 = 3+3+3+2.',
    more: [
      'The trick is to stop counting long strings of numbers and feel the groups: 7/8 as "1-2 1-2 1-2-3" (or another order). Progressive rock, metal and jazz use them, as do Balkan, Indian and Middle-Eastern folk traditions where they feel completely natural.',
      'On guitar, put the accented strum or bass note at the start of each group. Practise with the metronome set to eighth notes and accents on group starts.',
    ],
    keyPoints: ['Odd count of pulses.', 'Felt in groups of 2 and 3.', 'Accent the start of each group.'],
    diagrams: [{ type: 'strum', pattern: '7/8 >D U >D U >D U D', caption: '7/8 as 2+2+3: accent the first stroke of each group.' }, { type: 'strum', pattern: '5/4 >D U D U >D U D U D U', caption: '5/4 felt as 3+2 beats.' }],
    related: ['C.3.9', 'C.3.10', 'C.4.24'],
    links: [METRO],
  },
  'C.3.9': {
    summary: 'Additive meters are built by adding groups of 2 and 3 (2+2+3, 3+2+2+2…). In Balkan and Turkish music they are called aksak ("limping") rhythms.',
    more: [
      'Bulgarian dance rhythms such as 7/8 (3+2+2, "lesnoto"), 9/8 (2+2+2+3) and 11/8 are additive. Their uneven "long" beat gives a limping energy. Time signatures sometimes show the grouping directly: (2+2+3)/8.',
    ],
    keyPoints: ['Meters as sums of 2s and 3s.', 'Aksak = "limping" (Balkan, Turkish).', 'Grouping can be written in the signature.'],
    diagrams: [{ type: 'table', head: ['Meter', 'Grouping', 'Example tradition'], rows: [['7/8', '3+2+2', 'Macedonian lesnoto'], ['9/8', '2+2+2+3', 'Turkish karşılama'], ['11/8', '2+2+3+2+2', 'Bulgarian kopanitsa'], ['8/8', '3+3+2', 'Latin, rock']], caption: 'Additive groupings.' }],
    related: ['C.3.8', 'C.4.24', 'C.4.17'],
  },
  'C.3.10': {
    summary: 'Mixed or changing meters switch time signature from bar to bar, like 4/4 → 3/4 → 4/4. The music follows the phrase rather than a fixed bar length.',
    more: [
      'Changes often reflect lyrics or riffs that naturally run long or short: a 4/4 song with a bar of 2/4 at the end of a phrase is common in rock and folk. Prog rock and Stravinsky go further, changing almost every bar.',
      'Learn changing-meter riffs by the riff, not by counting: sing the riff, then count the eighths of each section.',
    ],
    keyPoints: ['Time signature changes mid-piece.', 'Often follows phrasing or lyrics.', 'Learn by phrase, check by counting.'],
    related: ['C.3.8', 'C.3.11', 'C.3.13'],
  },
  'C.3.11': {
    summary: 'Polymeter means two parts with different bar lengths running at once, e.g. a 3-beat riff over a 4-beat drum pattern. They line up again after the lowest common multiple (here 12 beats).',
    more: [
      'Unlike polyrhythm (C.4.9), the beats are the same speed; only the cycle lengths differ. Djent and progressive metal use riffs in groups of, say, 5 or 7 sixteenths over steady 4/4 drums, so the riff "rotates" against the bar until it resolves.',
    ],
    keyPoints: ['Same pulse, different cycle lengths.', 'Realigns at the LCM.', 'Common in prog and metal.'],
    diagrams: [{ type: 'table', head: ['Beat', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], rows: [['4-beat drums', 'X', '·', '·', '·', 'X', '·', '·', '·', 'X', '·', '·', '·'], ['3-beat riff', 'X', '·', '·', 'X', '·', '·', 'X', '·', '·', 'X', '·', '·']], caption: 'A 3-beat riff against a 4-beat bar realigns after 12 beats.' }],
    related: ['C.4.9', 'C.4.24', 'C.3.10'],
  },
  'C.3.12': {
    summary: 'Hypermeter is meter at the level of bars: bars group into 2s, 4s and 8s, with "strong" and "weak" bars, just as beats do inside a bar.',
    more: [
      'Most songs move in 4- and 8-bar phrases; you can feel bar 1 of a phrase as a "big downbeat". Drummers mark hypermeter with crashes on bar 1 and fills on bar 4 or 8. Knowing it helps you predict chord changes and section boundaries.', 'Hypermeter explains why some song sections feel “too short” or “too long”. When a writer adds or removes a bar from an 8-bar phrase (a 7- or 9-bar phrase), listeners feel the surprise even without counting. Many famous songs deliberately add a bar before the chorus to build anticipation.', 'To practise, count bars rather than beats while listening: “ONE-2-3-4, TWO-2-3-4, THREE-2-3-4, FOUR-2-3-4”. Then play a four-chord loop and place a small fill or a cymbal-like strum on bar 4 of each phrase. You will start to hear where every section begins without looking at a chart.'],
    keyPoints: ['Bars group like beats.', '4- and 8-bar phrases.', 'Fills and crashes mark hypermeter.'],
    related: ['C.3.6', 'C.5.4'],
  },
  'C.3.13': {
    summary: 'Metric modulation changes tempo by reinterpreting a note value: e.g. a triplet eighth in the old tempo becomes a plain eighth in the new one, so the tempo shifts by an exact ratio.',
    more: [
      'Written like "♪³ = ♪" or "♩. = ♩". Elliott Carter made it famous in concert music; drummers and prog bands use it for smooth tempo shifts. Example: at 120 BPM, if dotted quarters become the new quarter, the new tempo is 80 BPM.', 'The maths is simple once you see it: new tempo = old tempo × (old notes per beat in the pivot value ÷ new notes per beat). If eighth-note triplets (three per beat) at 100 BPM become straight eighths (two per beat), the new beat is 100 × 3 ÷ 2 = 150 BPM.', 'To practise, set a metronome at the first tempo and play the pivot subdivision, then switch the metronome to the new tempo and keep the same physical note speed. When you can switch without the notes changing speed, you have performed a metric modulation. Prog, math rock and film music use this constantly.'],
    keyPoints: ['Tempo change via an equivalent note value.', 'New tempo = old × ratio.', 'Example: ♩. = ♩ turns 120 into 80.'],
    related: ['C.4.28', 'C.3.10'],
  },

  // ── C.4 Rhythm vocabulary ───────────────────────────────────
  'C.4.1': {
    summary: 'Subdivision splits each beat into smaller equal parts: 2 (eighths), 3 (triplets) or 4 (sixteenths). Feeling subdivisions is the secret of steady time.',
    more: [
      'Count "1 &" for eighths, "1 trip-let" for triplets, "1 e & a" for sixteenths. Switching between them on a steady beat is a superb exercise. When you play a slow song, feeling the subdivisions keeps you from rushing the long notes.',
    ],
    keyPoints: ['2 = eighths, 3 = triplets, 4 = sixteenths.', 'Feel the subdivision to keep time.', 'Practise switching between them.'],
    diagrams: [{ type: 'rhythm', grid: 'x-x-x-x-', caption: 'Eighths: 2 per beat.' }, { type: 'rhythm', grid: 'xxxxxxxxxxxx', caption: 'Triplets: 3 per beat (12 per bar).' }, { type: 'rhythm', grid: 'xxxxxxxxxxxxxxxx', caption: 'Sixteenths: 4 per beat.' }],
    morePractice: ['At 60 BPM, play 4 beats each of quarters, eighths, triplets and sixteenths on a muted string, cycling without stopping.'],
    related: ['C.4.2', 'C.4.3', 'C.1.1'],
    links: [METRO],
  },
  'C.4.2': {
    summary: 'Counting systems give each subdivision a syllable: "1 e & a" for sixteenths and "1 trip-let" for triplets. Takadimi uses "ta ka di mi" by position in the beat.',
    more: [
      'In Takadimi, the beat is always "ta", the half-beat "di", and the quarters "ka" and "mi": ta-ka-di-mi. Triplets are "ta-ki-da". The syllable shows where in the beat a note falls, regardless of note value, which makes it great for reading. Indian konnakol (C.4.22) is a similar but much richer system.',
    ],
    keyPoints: ['1 e & a = sixteenths.', '1 trip-let / 1 la li = triplets.', 'Takadimi: syllable = position in the beat.'],
    diagrams: [{ type: 'table', head: ['Subdivision', 'Numbers', 'Takadimi'], rows: [['Quarter', '1', 'ta'], ['Eighths', '1 &', 'ta di'], ['Sixteenths', '1 e & a', 'ta ka di mi'], ['Triplets', '1 trip let', 'ta ki da']], caption: 'Counting syllables.' }],
    related: ['C.4.1', 'C.4.22'],
  },
  'C.4.3': {
    summary: 'Tuplets squeeze an unusual number of notes into a beat: triplets (3 in the time of 2), quintuplets (5 in 4), sextuplets (6 in 4), septuplets (7 in 4).',
    more: [
      'Written with a bracket and a number. Triplets are everywhere (blues, ballads); sextuplets are standard in fast guitar runs (two triplets per beat); quintuplets and septuplets appear in shred and fusion lines where a phrase does not fit 4 or 8 per beat.',
      'Practise by saying words with that many syllables per click: "tri-po-let" (3), "hip-po-pot-a-mus" (5), "un-i-ver-si-ty" (5), "un-be-liev-a-bil-i-ty" (7).',
    ],
    keyPoints: ['3 in 2, 5 in 4, 6 in 4, 7 in 4.', 'Bracket + number in notation.', 'Use words to feel them.'],
    diagrams: [{ type: 'rhythm', grid: 'xxxxxxxxxxxx', caption: 'Triplet eighths: three per beat.' }],
    related: ['C.4.1', 'C.4.26', 'C.4.24'],
    links: [METRO],
  },
  'C.4.4': {
    summary: 'Syncopation puts emphasis where it is not expected: on off-beats or weak beats, often with a note tied over the strong beat. It is the life of funk, reggae, Latin and pop.',
    more: [
      'The simplest syncopation is an anticipation: a chord played on the "&" of 4 and held over beat 1. Strumming patterns get their character from missed down-strokes (the hand still moves) that leave upstrokes accented.',
    ],
    keyPoints: ['Accent off the beat.', 'Ties across the beat create it.', 'Keep the hand moving; miss strings on purpose.'],
    diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A syncopated strum: the missed down on beat 3 throws the accent onto the "&".' }, { type: 'rhythm', grid: 'x--x--x-', caption: 'The 3+3+2 syncopation (tresillo).' }],
    related: ['C.4.8', 'C.4.17', 'C.1.5'],
    links: [STRUM],
  },
  'C.4.5': {
    summary: 'Swing and shuffle play pairs of eighth notes long–short, close to a triplet (2/3 + 1/3 of the beat). Blues, jazz and many rock songs use it.',
    more: [
      'Swing is written as straight eighths with a marking "Swing" or "♫ = ♩ ♪³". A shuffle is the strongly swung, bluesy version, often with the classic boogie riff on guitar (root–5th, root–6th). Count "1 – a 2 – a" with the middle triplet silent.',
    ],
    keyPoints: ['Long–short eighths.', 'About a 2:1 triplet ratio.', 'Shuffle = heavy swing in blues and rock.'],
    diagrams: [{ type: 'rhythm', grid: 'x-xx-xx-xx-x', caption: 'Swung eighths: the 1st and 3rd triplet of each beat (12 slots).' }, { type: 'tab', tab: 'e|------------|\nB|------------|\nG|------------|\nD|2-2-4-4-2-2-|\nA|0-0-0-0-0-0-|\nE|------------|', caption: 'A shuffle boogie on A (play swung, original pattern).', perBeat: 2, beatsPerBar: 4 }],
    related: ['C.4.6', 'C.4.25', 'C.3.3'],
    links: [LOOPER],
  },
  'C.4.6': {
    summary: 'Straight eighths divide the beat exactly in half (rock, pop, Latin); swung eighths divide it long–short (jazz, blues). The same notes sound completely different.',
    more: [
      'Playing straight eighths over a swing groove (or the other way round) is one of the most obvious mistakes in a band. Listen to the hi-hat or ride cymbal: it tells you the feel immediately. Many funk and hip-hop grooves use a slight swing on sixteenths, somewhere in between.', 'In notation, swing is usually written as straight eighths with a marking such as “Swing” or a small symbol showing two eighths equal a triplet quarter-plus-eighth. Players read straight eighths and automatically swing them, so the style instruction at the top of the chart is important.', 'Practise both feels on the same blues shuffle: first play even eighths with a click, then count “1-trip-let 2-trip-let” and play only on “1” and “let”. Switching between the two on cue is a core band skill, and it trains your ear to spot which feel a recording uses.'],
    keyPoints: ['Straight = 50/50.', 'Swung = about 67/33.', 'Match the drummer’s hi-hat.'],
    related: ['C.4.5', 'C.4.25'],
  },
  'C.4.7': {
    summary: 'The backbeat is a strong accent on beats 2 and 4, usually the snare drum. It defines rock, pop, soul and R&B.',
    more: [
      'Rhythm guitarists reinforce it with a chop or accented strum on 2 and 4 (reggae and ska put the chop on the "&"s instead). Clap on 2 and 4, not 1 and 3, to feel it, and set your metronome to click on 2 and 4.', 'The backbeat became the centre of popular music in the late 1940s and 1950s, as rhythm and blues drummers hit the snare hard on 2 and 4, and early rock and roll made it the main sound. Before that, much dance music put the weight on 1 and 3.', 'For a guitarist, locking with the backbeat is the quickest way to sound “in the band”. Keep strums lighter on 1 and 3 and accent 2 and 4, or leave 1 and 3 almost empty and chop on 2 and 4. In funk and soul, the guitar often plays tiny muted stabs exactly with the snare.'],
    keyPoints: ['Snare on 2 and 4.', 'The core of rock and pop.', 'Practise with the click on 2 and 4.'],
    diagrams: [{ type: 'rhythm', grid: '--x---x-', caption: 'Backbeat: hits on beats 2 and 4 (eighth-note grid).' }, { type: 'strum', pattern: 'D U >D U D U >D U', caption: 'Accented strums on 2 and 4.' }],
    related: ['C.5.2', 'C.3.6', 'C.4.23'],
    links: [LOOPER],
  },
  'C.4.8': {
    summary: 'Off-beat accents emphasise the "&"s between beats. Reggae and ska guitar ("skank") play only the off-beats; disco hi-hats open on them.',
    more: [
      'A reggae skank is a short, muted chord on each "&" with the strings choked right after. Ska plays the same idea faster and brighter. Practising off-beats builds a solid internal pulse because the beat itself is silent in your part.', 'Off-beat accents create forward motion: because the strong beat is implied rather than played, the listener’s body fills it in, which feels like a lift. Disco, house, ska, reggae and much pop use off-beat hi-hats or guitars for exactly this reason.', 'Practise with a metronome on every beat. Mute the strings with your fretting hand and strum downstrokes on the clicks without sounding the chord, then press the chord and play only upstrokes on the “&”. When it is steady, move the click to beats 2 and 4 and keep the off-beat chops in place.'],
    keyPoints: ['Accent the "&"s.', 'Reggae/ska skank.', 'Builds internal time.'],
    diagrams: [{ type: 'strum', pattern: 'X U X U X U X U', caption: 'Off-beat skank: mute on the beat, short up-strum chords on the "&".' }],
    related: ['C.4.4', 'C.4.7'],
    links: [STRUM],
  },
  'C.4.9': {
    summary: 'A polyrhythm plays two different even divisions of the same span at once: 3 against 2, 4 against 3, 5 against 4.',
    more: [
      '3:2 is the most common: three evenly spaced notes against two in the same time. Combine them on a grid of 6: the 3-part hits slots 1, 3, 5; the 2-part slots 1, 4. Say "nice cup of tea" to feel 3:2. African and Afro-Cuban music layer several such cycles.',
    ],
    keyPoints: ['Two divisions at once.', '3:2 on a grid of 6; 4:3 on 12.', 'Base of West African and Afro-Cuban rhythm.'],
    diagrams: [{ type: 'table', head: ['Slot', '1', '2', '3', '4', '5', '6'], rows: [['3 (hand A)', 'X', '·', 'X', '·', 'X', '·'], ['2 (hand B)', 'X', '·', '·', 'X', '·', '·']], caption: '3 against 2 on a six-slot grid.' }],
    related: ['C.4.10', 'C.4.11', 'C.3.11'],
  },
  'C.4.10': {
    summary: 'Hemiola groups beats in 2s inside a triple meter (or 3s in duple), so two bars of 3/4 briefly sound like three bars of 2/4.',
    more: [
      'Classic at Baroque cadences, in Brahms, and in Latin American music where 6/8 and 3/4 alternate (e.g. many son jarocho and Venezuelan styles). On guitar, accenting every second eighth note in 6/8 creates the effect.', 'Notation sometimes hides the hemiola: the bar lines stay in 3/4 while ties and accents group the notes in twos. Look for the pattern “long-long-long” across two bars of 3/4 right before a final cadence. In 6/8, the switch between 3+3 and 2+2+2 groupings is the same idea in a smaller space.', 'Try it on guitar: strum six eighths per bar in 6/8 and accent 1 and 4 (two big beats), then accent 1, 3 and 5 (three beats). Alternate the two each bar. This back-and-forth is the heart of many Latin American and Spanish styles and appears in flamenco bulerías.'],
    keyPoints: ['3 groups of 2 vs 2 groups of 3.', 'Common at cadences and in Latin 6/8.', 'A local, not continuous, effect.'],
    diagrams: [{ type: 'table', head: ['Eighths', '1', '2', '3', '4', '5', '6'], rows: [['6/8 feel', 'X', '·', '·', 'X', '·', '·'], ['3/4 feel (hemiola)', 'X', '·', 'X', '·', 'X', '·']], caption: 'The same six eighths grouped two ways.' }],
    related: ['C.4.9', 'C.3.3'],
  },
  'C.4.11': {
    summary: 'Cross-rhythm is a rhythm that consistently contradicts the meter, like a 3-note pattern repeating against a 4-beat bar. It creates tension that resolves when the cycles realign.',
    more: [
      'The term comes from studies of African music, where several instruments play interlocking cross-rhythms over a timeline pattern. In rock, a riff of dotted quarters against 4/4 (three-eighth groups) is a common cross-rhythm.', 'The most common cross-rhythm is three against two (or its relative, three against four). In a 12/8 groove the drums may play four dotted-quarter beats while a bell or guitar plays six quarter-length hits, so two pulses run side by side and the listener can hear either.', 'For a guitarist, practising cross-rhythm means keeping your own pattern steady while the band plays another. Start by tapping the beat with your foot and playing a riff in groups of three eighths over it. Hold it for eight bars without drifting; then reverse the roles.'],
    keyPoints: ['Pattern against the meter.', 'Tension and release.', 'Dotted-quarter riffs over 4/4.'],
    diagrams: [{ type: 'rhythm', grid: 'x--x--x--x--x--x', caption: 'Dotted-eighth groups of three sixteenths crossing a 4/4 bar.' }],
    related: ['C.4.9', 'C.4.12', 'C.4.24'],
  },
  'C.4.12': {
    summary: 'Rhythmic displacement shifts a phrase earlier or later by a fixed amount (e.g. an eighth note) so it starts on a different part of the beat.',
    more: [
      'Take a lick that starts on beat 1 and start it on the "&" of 1 instead: same notes, totally new feel. Jazz and metal players use it to make short motifs sound fresh. Practise by playing a riff, then the same riff displaced by one eighth and one sixteenth.', 'Displacement is easy to practise systematically. Take a two-beat motif, play it starting on beat 1, then on the “e”, the “&” and the “a” of beat 1. Each version uses the same notes but feels completely different, and each is a new idea for riffs or solos.', 'Displacement also explains why some riffs sound “backwards”: the strong note falls on a weak part of the beat. Metal and progressive bands combine it with odd groupings so that a riff restarts at a different point in the bar each time, only lining up after several bars.'],
    keyPoints: ['Same phrase, shifted start.', 'Displace by an eighth or a sixteenth.', 'Instant variation.'],
    diagrams: [{ type: 'rhythm', grid: 'xx-x----', caption: 'A phrase on the beat…' }, { type: 'rhythm', grid: '-xx-x---', caption: '…displaced by one eighth.' }],
    related: ['C.4.11', 'C.4.4'],
  },
  'C.4.13': {
    summary: 'Groove is the feel that makes people move; the pocket is the place where the band locks together. It comes from consistent timing, dynamics and space.',
    more: [
      'Guitarists find the pocket by locking with the kick and snare, keeping strums consistent, and leaving space. Small, consistent timing choices (slightly behind the beat for a relaxed feel) are part of groove (C.4.21). Simplicity often grooves harder than busy parts.', 'Pocket is measurable: recordings show that great bands place notes with consistent, small offsets from the grid rather than random errors. The bass may sit slightly behind the kick drum, and the guitar slightly ahead or behind depending on the style. Consistency is what makes it feel good.', 'Build pocket by playing the simplest part possible with a drum loop for several minutes. Listen for whether your strums flam against the snare; adjust until they merge. Record yourself and compare your attacks with the drum hits. Less playing usually means a deeper pocket.'],
    keyPoints: ['Lock with kick and snare.', 'Consistency over complexity.', 'Space is part of the groove.'],
    morePractice: ['Play one chord for 5 minutes over a drum loop, varying only dynamics and muting, and record it.'],
    related: ['C.4.21', 'C.4.14', 'C.5.2'],
    links: [LOOPER],
  },
  'C.4.14': {
    summary: 'Ghost notes are very quiet, often muted notes between the main ones. They fill in the subdivisions and make a groove feel alive.',
    more: [
      'On drums: soft snare taps between backbeats. On guitar: muted "chick" strums (X) and dead notes in funk lines, keeping the sixteenth-note motion audible without pitch. In tab they appear as x or a note in brackets.', 'Ghost notes are mostly about dynamics: they must be quiet enough that the accented notes stand out clearly. A funk part may play sixteen strums per bar but only three or four of them are heard as real chords; the rest are soft scratches that keep the hand moving and the groove flowing.', 'Practise by strumming sixteenths on a muted chord with very light pressure, then pressing the chord down for single accented strums on chosen beats. Your strumming hand never stops; only the fretting hand decides what sounds. This is the basis of almost all funk rhythm guitar.'],
    keyPoints: ['Quiet in-between notes.', 'Guitar: muted strums and dead notes.', 'Written as x or in brackets.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|--x---x-----x---|\nA|5---5---x-5---x-|\nE|----------------|', caption: 'A funk line with dead-note ghosts (x) between the pitched notes (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['C.4.13', 'C.5.3'],
  },
  'C.4.15': {
    summary: 'An ostinato is a short pattern repeated persistently: a riff, bass line or rhythm that runs under changing material.',
    more: [
      'Guitar riffs are ostinatos; so is a repeated arpeggio pattern under a melody, or Ravel’s Boléro snare rhythm. In Baroque music a repeated bass line is a "ground bass". Ostinatos build hypnotic energy and give a song identity.', 'Ostinatos work because repetition frees the listener to notice everything else: chords changing underneath, a melody above, or a build in volume. Minimalist composers such as Steve Reich and Philip Glass built entire pieces from interlocking ostinatos that change very slowly.', 'On guitar, try playing a one-bar ostinato (for example an arpeggio on open strings) while the bass changes underneath, or record one in the looper and improvise over it. A good ostinato is short, rhythmically clear and easy to repeat without tiring.'],
    keyPoints: ['Short pattern repeated.', 'Riffs and ground basses.', 'Gives identity and drive.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|------------5---|\nA|----3-5---------|\nE|0-0-------0---3-|', caption: 'A one-bar riff to loop as an ostinato (original example).', perBeat: 2, beatsPerBar: 4 }],
    related: ['C.4.13'],
    links: [LOOPER],
  },
  'C.4.16': {
    summary: 'Clave is the two-bar key rhythm of Afro-Cuban music. Son clave goes 3-2: three hits in one bar, two in the next; rumba clave delays the third hit.',
    more: [
      'Son 3-2 on a 16-slot grid per bar: hits on 1, the "a" of 2 (slot 7), and beat 4 (slot 13); then beats 2 and 3 in the next bar. 2-3 just starts on the other bar. All parts of the band (piano montuno, bass tumbao, guitar) are written to fit the clave direction.',
    ],
    keyPoints: ['Two-bar pattern: 3 side and 2 side.', 'Son vs rumba (third note later).', 'Everything fits the clave.'],
    diagrams: [{ type: 'rhythm', grid: 'x--x---x--x-x---', caption: 'Son clave 3-2 over two bars of eighth notes: 1, &2, 4 | 2, 3.' }, { type: 'table', head: ['Clave', '3 side (bar 1)', '2 side (bar 2)'], rows: [['Son', '1, &2, 4', '2, 3'], ['Rumba', '1, &2, &3', '2, 3']], caption: 'Son and rumba clave in counts.' }],
    related: ['C.4.17', 'C.4.31', 'C.4.18'],
    links: [LOOPER],
  },
  'C.4.17': {
    summary: 'Tresillo is the 3+3+2 rhythm: three hits over eight eighths, on 1, the "&" of 2 and 4. It underlies Latin, reggaeton, rock-and-roll and much pop.',
    more: [
      'It is the first half of son clave and appears in habanera, New Orleans R&B, Afrobeats and pop guitar strums. On guitar, accent the tresillo in a steady eighth-note strum or play it as palm-muted power chords.', 'The word tresillo means “little three” in Spanish. It came to the Americas through African rhythms, appeared in Cuban habanera in the 19th century, and spread into ragtime, tango, New Orleans music and rock and roll. Today it powers countless pop and dance hits.', 'Counted in eighths, the tresillo is “1 2 3 / 4 5 6 / 7 8” with hits on 1, 4 and 7. Practise it on a muted string, then on chords: play the hits loudly and keep the hand moving lightly in between. Compare it with straight quarter notes to hear how much more motion it creates.'],
    keyPoints: ['3+3+2 eighths.', 'Hits on 1, &2, 4.', 'Everywhere in pop and Latin.'],
    diagrams: [{ type: 'rhythm', grid: 'x--x--x-', caption: 'Tresillo.' }, { type: 'strum', pattern: '>D U D >U D U >D U', caption: 'Tresillo accents inside a steady eighth-note strum.' }],
    related: ['C.4.16', 'C.4.29', 'C.4.18'],
    links: [STRUM],
  },
  'C.4.18': {
    summary: 'Euclidean rhythms spread k hits as evenly as possible over n steps. E(3,8) is the tresillo; E(5,8) the cinquillo; E(5,16) a bossa-like pattern.',
    more: [
      'Godfried Toussaint showed in 2005 that many world rhythms are Euclidean. The algorithm (from Euclid’s method for greatest common divisors, as used by Bjorklund for timing in physics) makes them easy to generate in drum machines and the app’s looper-style sequencers.', 'The algorithm works by distributing the hits as evenly as possible and rotating the result. E(3,8) = x--x--x- (tresillo), E(5,8) = x-xx-xx- (cinquillo), E(7,12) gives a West African bell pattern, and E(4,9) gives a rhythm used in Turkish aksak music.', 'You can use Euclidean rhythms creatively: choose a number of steps, a number of hits, and program them in a step sequencer or the looper. Then rotate the starting point to get variations. Strumming accents or palm-muted riffs placed on these patterns sound instantly “world” and syncopated.'],
    keyPoints: ['k hits evenly over n steps.', 'E(3,8) = tresillo.', 'Many traditional rhythms are Euclidean.'],
    diagrams: [{ type: 'rhythm', grid: 'x--x--x-', caption: 'E(3,8): the tresillo.' }, { type: 'rhythm', grid: 'x-xx-xx-', caption: 'E(5,8): the cinquillo.' }],
    related: ['C.4.17', 'C.4.16'],
  },
  'C.4.19': {
    summary: 'Isorhythm repeats a rhythmic pattern (talea) independently of a repeating pitch pattern (color), so they combine differently each time. It was a 14th-century technique.',
    more: [
      'Machaut and Philippe de Vitry used it in motets. The same idea appears in modern minimalism and in metal riffs where a 5-note melody runs over a 4-note rhythm, shifting each cycle.', 'In an isorhythmic motet, the tenor voice might repeat a talea of five rhythms while the color has seven pitches. Only after 35 notes do both patterns line up again, creating a long, slowly turning structure that is heard as a single large design.', 'Modern musicians rediscovered the idea in phasing, minimalism and metal. Try it on guitar: play a four-note melody (E–G–A–B) with a three-note rhythm (quarter, eighth, eighth). The pitches and rhythm will shift against each other, giving a riff that keeps changing while staying coherent.'],
    keyPoints: ['Rhythm loop (talea) + pitch loop (color).', 'Medieval motets.', 'Modern equivalent: riffs with uneven loops.'],
    related: ['C.3.11', 'C.4.15'],
  },
  'C.4.20': {
    summary: 'Augmentation stretches a rhythm (doubling note values); diminution compresses it (halving). The tune stays the same but slower or faster.',
    more: [
      'Bach’s fugues often state a theme in augmentation; riffs in rock are sometimes played "half time" (C.4.23), effectively augmented. As a guitarist, try a lick in eighths, then in quarters (augmented) and sixteenths (diminished).', 'Augmentation slows a theme so it feels grand or solemn, while diminution speeds it so it feels urgent or playful. In a Baroque fugue, a subject may appear in long notes in the bass while the other voices continue in normal time, creating a dramatic climax.', 'In songwriting and soloing, you can treat a riff the same way: play it twice as slow for a breakdown, or in double time for a final chorus. Because the melody is unchanged, listeners hear it as the same idea in a new form, which makes your music feel unified.'],
    keyPoints: ['Augmentation = longer values.', 'Diminution = shorter values.', 'Same melody, new speed.'],
    related: ['C.4.23', 'C.4.12'],
  },
  'C.4.21': {
    summary: 'Microtiming is playing slightly ahead of (pushed) or behind (laid back) the beat on purpose. These millisecond choices create feel.',
    more: [
      'Laid-back playing sounds relaxed and heavy (much soul, hip-hop, blues); pushed playing sounds urgent (punk). The key is consistency. Record yourself over a click and look at the waveform: are your notes consistently early, late or scattered?',
    ],
    keyPoints: ['Ahead = urgent, behind = relaxed.', 'Must be consistent.', 'Check with recordings.'],
    related: ['C.4.13', 'C.2.6'],
    links: [{ label: 'Record over a loop', to: '/looper' }],
  },
  'C.4.22': {
    summary: 'Konnakol is the South Indian art of speaking rhythm with syllables (ta ka di mi, ta ki ta). It is used to learn, compose and perform complex rhythms.',
    more: [
      'Each grouping has syllables: 2 = ta ka, 3 = ta ki ta, 4 = ta ka di mi, 5 = ta di gi na tom. Reciting while clapping the tala (cycle) lets you hold complex groupings over a steady pulse. Many Western drummers and guitarists study it for odd groupings.',
    ],
    keyPoints: ['Spoken rhythm syllables.', 'Groups of 2–9 have fixed syllables.', 'Clap the cycle while reciting.'],
    diagrams: [{ type: 'table', head: ['Group', 'Syllables'], rows: [['2', 'ta ka'], ['3', 'ta ki ta'], ['4', 'ta ka di mi'], ['5', 'ta di gi na tom'], ['7', 'ta ki ta ta ka di mi']], caption: 'Konnakol syllables.' }],
    related: ['C.4.2', 'C.4.24'],
  },
  'C.4.23': {
    summary: 'Half-time feel moves the backbeat to beat 3 (sounds twice as slow over the same chords); double-time puts snare on every "&" or doubles the pulse (sounds twice as fast).',
    more: [
      'Metal breakdowns and trap beats use half time; punk and choruses that "lift" often use double time. The tempo number does not change; only the feel does. Guitarists can follow by changing strum density.',
    ],
    keyPoints: ['Half time: backbeat on 3.', 'Double time: doubled pulse.', 'Same BPM, different feel.'],
    diagrams: [{ type: 'rhythm', grid: '----x---', caption: 'Half-time snare: beat 3 only.' }, { type: 'rhythm', grid: '-x-x-x-x', caption: 'Double-time snare: every "&".' }],
    related: ['C.4.7', 'C.5.2'],
    links: [LOOPER],
  },
  'C.4.24': {
    summary: 'Playing groups of 5 or 7 notes over 4/4 (e.g. a 5-note sixteenth pattern) creates tension until it realigns with the bar.',
    more: [
      'A 5-sixteenth pattern over 4/4 needs 5 beats to return to beat 1; a 7-note one needs 7. Accent the first note of each group and keep counting the real beat. Guitarists use this for sequences and scale runs; it sounds "outside" rhythmically even with inside notes.', 'To practise, set a metronome on quarter notes and play sixteenths. Pick a five-note pattern (for example a pentatonic fragment) and repeat it without stopping. Its first note will land on a different sixteenth each time. After five beats (20 sixteenths) the cycle returns to beat 1.', 'Seven-note groups work the same way and take seven beats to return. The key to sounding musical is to keep the real beat clear in your head and resolve the phrase onto a strong beat. Use these groupings briefly as tension inside a solo, not for a whole song.'],
    keyPoints: ['Groups of 5 or 7 over even meter.', 'Realign after 5 or 7 beats.', 'Accent each group start.'],
    diagrams: [{ type: 'rhythm', grid: 'x----x----x----x', caption: 'Accents every 5 sixteenths across a 4/4 bar.' }],
    related: ['C.3.11', 'C.4.11', 'C.4.22'],
  },
  'C.4.25': {
    summary: 'The swing ratio is how long the first eighth is compared with the second: 1:1 straight, 2:1 triplet swing, 3:1 dotted (very sharp). Real players vary it with tempo.',
    more: [
      'Fast jazz swings lighter (nearer 1.3:1), slow blues shuffles heavier (2:1 or more). Many DAWs have a "swing %" setting that sets this ratio; the looper here has swing too. Listening for the ratio helps you match a band.', 'Swing ratio changes with tempo for a physical reason: at fast tempos there is not enough time for a heavy long-short split, so players swing lighter. At slow tempos the triplet feel becomes clear, and some blues and shuffles swing even harder than a triplet.', 'Use the looper’s swing control to hear the difference. Play a simple blues riff over the same drum groove at 50%, 60% and 66% swing, and notice which feels like jazz, which like a shuffle and which like straight rock. Matching the band’s ratio is a big part of sounding authentic.'],
    keyPoints: ['1:1 straight, 2:1 triplet, 3:1 dotted.', 'Faster tempos swing lighter.', 'DAW swing % sets it.'],
    diagrams: [{ type: 'table', head: ['Ratio', 'First : second', 'Feel'], rows: [['1:1', '50% : 50%', 'Straight'], ['3:2', '60% : 40%', 'Light swing'], ['2:1', '67% : 33%', 'Triplet shuffle'], ['3:1', '75% : 25%', 'Dotted, hard swing']], caption: 'Swing ratios.' }],
    related: ['C.4.5', 'C.4.6'],
    links: [LOOPER],
  },
  'C.4.26': {
    summary: 'Tuplets can span more than a beat, even across a bar line, like a quarter-note triplet (3 in 2 beats) or half-note triplets (3 in a whole bar).',
    more: [
      'Quarter-note triplets are common in drum fills and vocal phrasing; they sound like a slowing "drag" across the beat. Practise by playing eighth-note triplets and accenting every second one: those accents are quarter-note triplets.', 'Tuplets across the bar line are usually written with a bracket that crosses the bar and a number such as 3 or 5. They feel like the music briefly floats free of the meter before landing back on a downbeat, which is why they are popular in fills and climaxes.', 'A practical example: three quarter-note triplets spread over two beats, starting on beat 3 and ending on beat 1 of the next bar. Count eighth-note triplets underneath (“1-trip-let 2-trip-let”) and play on every second one. With practice you can feel the larger triplet without counting.'],
    keyPoints: ['Quarter-note triplet = 3 in 2 beats.', 'Accent every other eighth triplet to find it.', 'Can cross bar lines.'],
    diagrams: [{ type: 'rhythm', grid: 'x-x-x-x-x-x-', caption: 'Quarter-note triplets: every second triplet eighth (12 slots = one bar).' }],
    related: ['C.4.3', 'C.4.9'],
  },
  'C.4.27': {
    summary: 'Dotted-eighth rhythms (¾ of a beat) repeat every three sixteenths, crossing the beat. With a dotted-eighth delay, single notes turn into cascading patterns.',
    more: [
      'Set a delay to a dotted-eighth (at 120 BPM: 375 ms) and pick steady eighths: the echoes fall on the sixteenths in between, creating a rolling sixteenth-note texture. This is a signature sound of stadium rock and worship guitar.',
    ],
    keyPoints: ['Dotted eighth = 3 sixteenths.', 'Delay time (ms) = 45000 ÷ BPM.', 'Eighths + echo = sixteenth texture.'],
    diagrams: [{ type: 'table', head: ['BPM', 'Dotted-eighth delay'], rows: [['90', '500 ms'], ['100', '450 ms'], ['120', '375 ms'], ['130', '346 ms']], caption: 'Dotted-eighth delay times.' }, { type: 'rhythm', grid: 'x--x--x--x--x--x', caption: 'Dotted eighths across one bar of sixteenths.' }],
    related: ['C.1.4', 'C.4.11'],
    links: [{ label: 'Try delay in the looper', to: '/looper' }],
  },
  'C.4.28': {
    summary: 'Implied tempo changes keep the true tempo but play a rhythm grouping that sounds like a new tempo, e.g. dotted quarters that suggest a tempo two-thirds as fast.',
    more: [
      'Drummers and soloists create an illusion of slowing or speeding without the band changing. It is metric modulation (C.3.13) that never actually commits. Combine with displacement for advanced effects.', 'A common example is the half-time feel: the drummer moves the snare from beats 2 and 4 to beat 3, and suddenly the song feels twice as slow even though the tempo has not changed. Double-time feel does the opposite, putting a snare on every “&” of the beat.', 'As a guitarist, follow the implied pulse but keep the original tempo in your body, because the band will return to it. Playing riffs in quarter-note triplets or dotted eighths over a steady beat is another way to imply a new tempo for a few bars.'],
    keyPoints: ['Grouping suggests a new tempo.', 'The real tempo stays.', 'Related to metric modulation.'],
    related: ['C.3.13', 'C.4.24'],
  },
  'C.4.29': {
    summary: 'The dembow is reggaeton’s rhythm: a kick on every beat with snare on the tresillo-like pattern (3+3+2 feel). It descends from Jamaican dancehall.',
    more: [
      'Named after Shabba Ranks’s 1990 track "Dem Bow", whose riddim was reworked in Puerto Rico and Panama into reggaeton’s beat. Guitarists in Latin pop play off-beat chords or arpeggios that respect the pattern.', 'The dembow pattern can be counted as “1 (a) 2 & 3 (a) 4 &”, with the kick on every beat and the snare on the syncopated points. Its roots in the tresillo connect it to Caribbean and African rhythms, and its steady kick links it to dance music.', 'On guitar, reggaeton parts often use short palm-muted chords or arpeggiated minor chords that avoid clashing with the snare. Try playing a two-chord minor loop (Am–F or Em–C) as staccato off-beat chords over a dembow pattern in the looper.'],
    keyPoints: ['Kick on beats + snare 3+3+2 feel.', 'From dancehall to reggaeton.', 'Around 90–100 BPM.'],
    diagrams: [{ type: 'rhythm', grid: '---x--x----x--x-', caption: 'The dembow snare pattern over one bar of sixteenths.' }, { type: 'rhythm', grid: 'x---x---x---x---', caption: 'Kick on every beat.' }],
    related: ['C.4.17', 'C.4.30'],
    links: [LOOPER],
  },
  'C.4.30': {
    summary: 'Afrobeat (Fela Kuti, 1970s Nigeria) layers funk, highlife and jazz over interlocking guitar and percussion. Afrobeats (2000s on) is the West African pop sound built on lighter, syncopated grooves.',
    more: [
      'In Afrobeat, the guitars play short, interlocking single-note patterns rather than chords, and drummer Tony Allen’s grooves set the standard. Afrobeats grooves often feature tresillo-based kicks and syncopated percussion around 100–115 BPM.', 'Afrobeat grew from Nigerian highlife, funk and jazz in 1970s Lagos. Bands were large, songs often lasted 10–20 minutes, and every instrument played a short repeating part that fitted into the whole. The guitar often uses muted, percussive single notes, almost like a drum.', 'Afrobeats (with an s) is a different, later pop style. Its guitars are lighter and more melodic, often palm-muted arpeggios or clean highlife-style lines. Both styles teach the same lesson: a simple, repeated part locked to the groove can be more powerful than a complex one.'],
    keyPoints: ['Afrobeat: Fela Kuti, interlocking parts.', 'Afrobeats: modern West African pop.', 'Guitar: short, repeating single-note figures.'],
    history: ['Fela Kuti and drummer Tony Allen developed Afrobeat in Lagos around 1970; Afrobeats grew in Nigeria and Ghana in the 2000s and became a global pop style in the 2010s.'],
    related: ['C.4.17', 'C.4.15'],
    links: [LOOPER],
  },
  'C.4.31': {
    summary: 'Samba (Brazil, early 20th century) is a fast 2/4 groove with a heavy second beat; bossa nova (late 1950s) slows it down, with soft guitar chords in a syncopated pattern over a steady bass.',
    more: [
      'Bossa guitar: the thumb plays root and fifth on beats 1 and 2 while the fingers play syncopated chord stabs, often a clave-like pattern. João Gilberto’s guitar style and Antônio Carlos Jobim’s songs defined it.', 'Samba guitar often plays a fast pattern that imitates the surdo drum and tamborim, while bossa nova reduces it to a gentle, steady thumb with syncopated chord hits. The harmony is jazzy, with major 7th, minor 7th, 9th and diminished chords moving smoothly.', 'Practise the bossa pattern slowly: thumb on beats 1 and 2 (in 2/4), fingers pinching chords on the syncopated off-beats. Keep the thumb absolutely steady and quiet. Then apply it to a progression such as Dm7–G7–Cmaj7 in the progression builder.'],
    keyPoints: ['Samba: fast 2/4, beat 2 accent.', 'Bossa: relaxed, thumb bass + syncopated chords.', 'Jobim and João Gilberto.'],
    diagrams: [{ type: 'rhythm', grid: 'x--x--x---x--x--', caption: 'A bossa-nova-style chord rhythm over a two-beat bass (one bar of sixteenths).' }],
    related: ['C.4.16', 'C.4.17'],
    links: [LOOPER],
  },

  // ── C.5 Drums ───────────────────────────────────────────────
  'C.5.1': {
    summary: 'The drum kit: kick drum (low pulse), snare (backbeat), hi-hat (subdivisions), ride and crash cymbals (accents, sections), and toms (fills).',
    more: [
      'Guitarists lock with the kick (often doubled by the bass) and the snare. The hi-hat tells you the subdivision and the feel (straight or swung). Crashes mark section starts; the ride often replaces the hi-hat in choruses.',
    ],
    keyPoints: ['Kick + snare = groove skeleton.', 'Hi-hat = subdivision and feel.', 'Cymbals mark sections; toms fill.'],
    diagrams: [{ type: 'table', head: ['Part', 'Role'], rows: [['Kick', 'Low pulse, locks with bass'], ['Snare', 'Backbeat (2 and 4)'], ['Hi-hat', 'Subdivision (8ths/16ths)'], ['Ride', 'Steady pattern in big sections'], ['Crash', 'Accents, section starts'], ['Toms', 'Fills']], caption: 'Drum kit roles.' }],
    related: ['C.5.2', 'B.2.7'],
    links: [LOOPER],
  },
  'C.5.2': {
    summary: 'The basic rock beat: hi-hat eighths, kick on 1 and 3, snare on 2 and 4. Pop and funk vary the kick and add sixteenths and ghost notes.',
    more: [
      'Rock: kick 1 and 3 (and the "&" of 3), snare 2 and 4. Disco: kick on every beat ("four on the floor"), open hi-hat on the "&". Funk: syncopated kicks, sixteenth hi-hats and ghost notes. Program these in the looper and play over them.', 'Each of these beats suggests a strumming approach. Over a rock beat, play eighth-note strums with accents on 2 and 4. Over four-on-the-floor disco, play sixteenth-note funk chops. Over a funk beat, play short muted scratches with chord stabs on the syncopated kick hits.', 'Use the looper to program each beat and play along for a few minutes. Then try playing the drum beat yourself on muted strings: kick = low string, snare = a muted chop, hi-hat = light strum. This helps you feel how the guitar fits into the drum pattern.'],
    keyPoints: ['Rock: K 1&3, S 2&4, HH 8ths.', 'Four on the floor: kick every beat.', 'Funk: 16ths, syncopated kick, ghosts.'],
    diagrams: [{ type: 'rhythm', grid: 'x---x-x-', caption: 'Rock kick: 1, 3 and the "&" of 3.' }, { type: 'rhythm', grid: '--x---x-', caption: 'Snare on 2 and 4.' }],
    related: ['C.5.1', 'C.4.7', 'C.5.5'],
    links: [LOOPER],
  },
  'C.5.3': {
    summary: 'Drum rudiments are the basic sticking patterns: single strokes (RLRL), double strokes (RRLL) and paradiddles (RLRR LRLL). They build control and appear in grooves and fills.',
    more: [
      'The Percussive Arts Society lists 40 standard rudiments. Guitarists can borrow them as picking patterns (D = R, U = L): a paradiddle picking pattern gives interesting string-crossing accents.', 'Rudiments are useful to guitarists because the same patterns of alternation shape picking. Single strokes match alternate picking, doubles match two-notes-per-string runs, and paradiddles create accent patterns across strings that sound fresh in solos and rhythm parts.', 'Try a paradiddle on one muted string with D U D D U D U U, accenting the first note of each group. Then put it on a chord: the accents create a built-in groove. Drummers practise rudiments slowly with a metronome and you should too.'],
    keyPoints: ['Singles RLRL, doubles RRLL.', 'Paradiddle RLRR LRLL.', '40 PAS rudiments.'],
    diagrams: [{ type: 'table', head: ['Rudiment', 'Sticking'], rows: [['Single stroke roll', 'R L R L R L R L'], ['Double stroke roll', 'R R L L R R L L'], ['Paradiddle', 'R L R R L R L L'], ['Flam', 'lR rL (grace note + main)']], caption: 'Core rudiments.' }],
    related: ['C.5.4', 'C.4.14'],
  },
  'C.5.4': {
    summary: 'Drum fills are short breaks, usually in the last bar (or last beats) of a phrase, that lead into the next section, often ending with a crash on beat 1.',
    more: [
      'Fills follow hypermeter (C.3.12): end of 4-bar or 8-bar phrases. As a guitarist, a fill is your cue that a section change is coming. Guitar fills do the same job: a short lick at the end of a vocal line.', 'Most fills happen in the last beat or two of a phrase, starting on beat 3 or 4 of bar 4 or 8. A fill that starts earlier signals a big change, while a very short fill (one beat) keeps the energy steady. A crash cymbal on the next downbeat confirms the new section.', 'For a guitarist, fills are moments to listen rather than play busily. Either leave space or play a short pickup lick that ends exactly on the next downbeat. Learning to count phrases makes you ready for every fill without watching the drummer.'],
    keyPoints: ['End of phrases.', 'Lead to a crash on 1.', 'Cue for section changes.'],
    related: ['C.3.12', 'C.5.3'],
    links: [LOOPER],
  },
  'C.5.5': {
    summary: 'In a DAW, drums are programmed on a grid (step sequencer or piano roll). Vary velocities, add ghost notes, swing and small timing shifts so they sound human.',
    more: [
      'Start with kick and snare, then hi-hats. Lower velocities on off-beats, add a fill every 4 or 8 bars, and use swing to taste. This app’s looper has 30+ drum styles with seeded variations and fills that you can study and play over.', 'Realistic drums depend on small human details. Vary hi-hat velocities (loud on the beat, softer on the off-beats), nudge snares slightly late for a laid-back feel, and avoid identical bars by adding small variations every few bars. Real drummers never hit two notes exactly the same.', 'Once you have a beat, build a song structure: verse beat, chorus beat with an open hi-hat or ride, fills at section ends and a breakdown. Recording guitar to a programmed beat is excellent timing practice, and the looper here lets you do exactly that.'],
    keyPoints: ['Grid programming.', 'Vary velocity and timing.', 'Fill every 4–8 bars.'],
    related: ['C.5.2', 'C.4.25'],
    links: [LOOPER],
  },
} satisfies DeepeningMap
