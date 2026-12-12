import type { DeepeningMap } from '../explanations'

// Section AL · Picking & fingerstyle technique: deep lessons (merged on top of explanations/AL.ts).

const PRACTICE = { label: 'Picking drills', to: '/practice' }
const METRO = { label: 'Metronome', to: '/metronome' }

export default {
  'AL.1.1': {
    more: [
      'A good test of control is to play the same eighth-note riff twice, once with all downstrokes and once alternating, and to listen for the difference in weight and evenness. Being able to choose between them, rather than defaulting to one, gives you two distinct sounds for different songs.',
    ], summary: 'Downstrokes are strong and even; upstrokes lighter. Learn both, and keep the motion small from the wrist.', keyPoints: ['Small wrist motion.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|0-0-0-0-0-0-0-0-|', picks: 'D D D D D D D D', caption: 'All downstrokes.' }], related: ['AL.1.2'], links: [METRO] },
  'AL.1.2': {
    more: [
      'Alternate picking also keeps time for you: because the hand moves down on the beat and up off the beat, your picking direction always tells you where you are in the bar. This is why many teachers recommend it as the default technique for single-note lines.',
    ], summary: 'Alternate picking strictly alternates down and up, regardless of string changes: the most consistent way to build speed.', keyPoints: ['D U D U always.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|5-6-7-8-5-6-7-8-|', picks: 'D U D U D U D U', caption: 'Chromatic alternate picking.' }], related: ['AL.1.3', 'AL.1.10'], links: [PRACTICE, METRO] },
  'AL.1.3': {
    more: [
      'For example, playing three notes on the A string and then moving to the D string, alternate picking would use down-up-down then up, while economy picking uses down-up-down then down again, sweeping into the next string. The pick travels less distance, which can make ascending runs faster and smoother, and many fusion players, including Frank Gambale, built their technique around it.',
      'The challenge is keeping the rhythm even, since the sweep can make notes rush. Practise three-note-per-string scales slowly with a metronome, using economy picking on the string changes, and listen carefully for evenly spaced notes.',
    ], summary: 'Economy picking uses alternate picking on one string but sweeps in the same direction when changing strings.', keyPoints: ['Sweep on string changes.'], diagrams: [{ type: 'picking', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|------5-7-8-----|\nE|5-7-8-----------|', picks: 'D U D D U D', caption: 'Economy: D U D, then D again on the new string.' }], related: ['AL.1.4'] },
  'AL.1.4': {
    more: [
      'The key is muting: the fretting hand lifts each finger as soon as the next note sounds, so the notes do not blur into a chord. Start slowly with three-string shapes and only increase speed when every note is clean.',
    ], summary: 'Sweep picking drags the pick across strings in one motion, one note per string, muting each note after it sounds.', keyPoints: ['One motion.', 'Mute behind.'], related: ['AK.1.14'], links: [METRO] },
  'AL.1.5': {
    more: [
      'Hybrid picking is a staple of country, rockabilly and modern rock players such as Brent Mason and Brad Paisley, and is used by many rock players for wide intervals and chordal riffs. It gives the speed of a pick with the polyphony of fingerstyle: you can play a bass note with the pick while plucking two higher strings at the same time.',
      'On guitar, play a C major chord, using the pick for the bass notes on strings 5 and 4 and the middle and ring fingers for strings 2 and 1. Then try a banjo-like roll: pick on string 3, middle on string 2, ring on string 1, repeated in a steady rhythm.',
    ], summary: 'Hybrid picking uses the pick plus the middle and ring fingers, for string skips, chord stabs and country licks.', keyPoints: ['Pick + m + a.'], related: ['AL.1.14'] },
  'AL.1.6': {
    more: [
      'The technique was developed by bluegrass flatpickers such as Jesse McReynolds and George Shuffler, who adapted banjo rolls to a single pick. Patterns of three notes repeated across four beats create a rolling cross-rhythm that makes accompaniment sound full and continuous.',
      'On guitar, hold a G chord and pick strings 3, 2 and 1 in a repeating down-up-down or down-down-up pattern, grouping the notes in threes over a 4/4 metronome. Listen for the accent shifting across the beat as the pattern repeats.',
    ], summary: 'Crosspicking plays rolling patterns across three strings with the pick (often D D U), a bluegrass speciality.', keyPoints: ['Rolling patterns.'], related: ['AL.1.27'] },
  'AL.1.7': {
    more: [
      'The difficulty is the picking hand, which has to jump over strings accurately without hitting the ones in between. Practising slowly with alternate picking, and muting with the fretting hand, keeps the skipped strings silent.',
      'On guitar, play an A minor arpeggio using strings 5, 3 and 1, picking each note once, and practise it ascending and descending. Then try skipping strings in a pentatonic scale for wide, modern-sounding lines.',
    ], summary: 'String skipping jumps over a string, giving wide intervals; practise muting the skipped string.', keyPoints: ['Wide intervals.', 'Mute the gap.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|------7---5-----|\nA|----------------|\nE|5-8-----8-------|', caption: 'String-skipping idea (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AL.1.23'] },
  'AL.1.8': {
    more: [
      'Tremolo picking is also central to black metal, where fast tremolo-picked chords create a wall of sound, and to Spanish and Italian mandolin music. The key is a relaxed wrist and a small pick movement, often near the tip of the pick.',
      'On guitar, choose a single note and pick it as evenly as possible in sixteenth notes at a slow tempo, then gradually speed up. Then tremolo-pick a simple melody, moving to new notes without breaking the flow.',
    ], summary: 'Tremolo picking repeats one note very fast with tiny alternate strokes, used in surf, metal and mandolin styles.', keyPoints: ['Tiny, relaxed motion.'], related: ['AL.1.2'] },
  'AL.1.9': {
    more: [
      'The position decides the sound: too close to the bridge and the notes ring almost normally; too far toward the neck and they become a dull thud. Small adjustments give a range of tones, from a slight mute that adds punch to a heavy chug.',
      'On guitar, play the open low E in eighth notes with a palm mute, moving your hand slowly from the bridge toward the neck and listening for the sweet spot. Then use it on power-chord riffs, lifting the hand for accented open chords.',
    ], summary: 'Palm muting rests the picking-hand edge lightly on the strings at the bridge: closer to the bridge = less muting.', keyPoints: ['Bridge edge.', 'Adjust the amount.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Hand position.' }, { type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------------|\nE|0-0-0-0-0-0-3-5-|\nPM-----------    ', caption: 'Palm-muted eighths (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AJ.3.5', 'AL.1.16'] },
  'AL.1.10': {
    more: [
      'Pick slanting was analysed in detail by Troy Grady’s “Cracking the Code” series, which showed how fast players such as Yngwie Malmsteen and Eric Johnson organise their picking so that each string change happens on the escaping stroke. Understanding your own slant helps you pick lines that suit it or adjust where needed.',
      'On guitar, play a single-string tremolo and watch from above: does the pick tilt down or up? Then try a two-note-per-string pattern and notice which string changes feel easy and which feel awkward.',
    ], summary: 'Pick slanting angles the pick so it escapes the strings after a down- or upstroke, making string changes smoother at speed.', keyPoints: ['Downward or upward escape.'], related: ['AL.1.2'] },
  'AL.1.11': {
    more: [
      'Players use these changes for expression: digging in with the pick’s edge gives a bright, scratchy attack, while a flat, gentle stroke gives a smooth, round tone. Jazz players often use a heavier pick held at a shallow angle for a warm sound.',
      'On guitar, play one note several times, changing the angle and depth of the pick each time, and listen to the differences. Then use different attacks for verse and chorus parts.',
    ], summary: 'Pick angle changes attack: flat for a full tone, angled for a smoother glide; light vs hard attack shapes dynamics.', keyPoints: ['Angle and depth.'], related: ['AH.1.11'] },
  'AL.1.12': {
    more: [
      'Pinch harmonics are common in rock and metal (Zakk Wylde, Billy Gibbons) and sound best with distortion and the bridge pickup. The pitch depends on where you pick, so move your picking hand to find different harmonics.',
      'On guitar, fret the G string at fret 7, pick with only a small tip showing and let the thumb brush the string immediately. Move the picking point slowly toward the neck until the harmonic squeals, then add vibrato.',
    ], summary: 'Pinch harmonics touch the string with the thumb edge just after the pick, producing a squealing harmonic.', keyPoints: ['Pick and thumb together.'], related: ['AI.1.21'] },
  'AL.1.13': {
    more: [
      'A **free stroke** (tirando) plucks the string and moves over the next string without touching it, giving a lighter tone used for chords and arpeggios. Classical guitarists switch between the two depending on the music.',
      'On guitar, play a scale on one string with rest strokes, then with free strokes, and listen to the difference in volume and tone. Then play a melody with rest strokes over arpeggiated chords with free strokes.',
    ], summary: 'Rest strokes push through and rest on the next string (strong, singing); free strokes lift clear of it (lighter, for arpeggios).', keyPoints: ['Apoyando vs tirando.'], related: ['AL.1.19'] },
  'AL.1.14': {
    more: [
      'The sound comes from contrast: a dead, clucking note followed by a sharp snapped one, often with double stops and quick bends. Players such as James Burton, Albert Lee and Brent Mason made it the signature of Telecaster country guitar, usually with a bright, clean tone and a little compression.',
      'On guitar, hold the pick normally and use your middle finger to pluck the D or G string so it snaps back against the frets, alternating with palm-muted pick strokes. Try a simple country lick in A major pentatonic, mixing snapped and muted notes.',
    ], summary: 'Chicken pickin’ mixes the pick with middle-finger snaps and muted notes for a clucking country sound.', keyPoints: ['Snap and mute.'], related: ['AL.1.5', 'X.1.15'] },
  'AL.1.15': {
    more: [
      'Bursts work because they let the hands experience high speed for a moment without building tension. Short fragments at full speed, separated by rests, teach the movement and gradually join into longer runs as the fragments become comfortable.',
      'On guitar, play four notes (for example a pull-off pattern on one string) as one quick burst, rest for a beat, then repeat. Gradually lengthen the bursts to six or eight notes, then link two bursts with no rest, and use the metronome to keep the starting point steady.',
    ], summary: 'Burst practice plays short fast groups (4–6 notes) then rests, training speed without tension.', keyPoints: ['Short bursts.', 'Stay relaxed.'], related: ['AL.1.2'], links: [{ label: 'Speed trainer', to: '/practice' }] },
  'AL.1.16': {
    more: [
      'The gallop is played with alternate picking (down-down-up or down-up-down), usually on a palm-muted low string, and works best with a steady wrist motion. The reverse gallop (two sixteenths + eighth) gives a different drive.',
      'On guitar, play a gallop on the open low E at a slow tempo with palm muting, then add power chords on accented beats. Practise with the Metronome and gradually increase the tempo.',
    ], summary: 'Gallop rhythms (eighth + two sixteenths, D D U) drive metal riffs on a palm-muted low string.', keyPoints: ['D D U.'], diagrams: [{ type: 'rhythm', grid: 'x-xxx-xxx-xxx-xx', caption: 'Gallop grid.' }], related: ['X.1.7'], links: [METRO] },
  'AL.1.17': {
    more: [
      'Thumb independence means the thumb keeps a steady bass pattern while the fingers play other rhythms, like two hands on a piano. Start by keeping the thumb on every beat and adding one finger at a time.',
      'On guitar, hold a C chord and play the bass notes on beats 1–4 with the thumb, then add the index, middle and ring fingers on the off-beats. Keep the thumb steady even when the fingers change pattern.',
    ], summary: 'Fingerpicking starts with an independent thumb keeping a steady bass while the fingers play the treble.', keyPoints: ['Steady thumb.'], diagrams: [{ type: 'hand', view: 'fingerstyle', caption: 'Hand position.' }], related: ['AL.1.18'] },
  'AL.1.18': {
    more: [
      'Travis picking was developed in Kentucky by players such as Merle Travis and Ike Everly, and later used by Chet Atkins and many folk players. The alternating bass gives a piano-like feel and keeps rhythm going while the melody sounds above.',
      'On guitar, play a C chord with the thumb alternating between strings 5 and 4 (or 5 and 3), adding a finger on the off-beat. Gradually add melody notes in the higher strings.',
    ],
    summary: 'Travis picking alternates bass notes with the thumb (root and another string) while fingers pinch melody on the off-beats.',
    keyPoints: ['Alternating thumb.'],
    diagrams: [{ type: 'tab', tab: 'e|--------1-------|\nB|----1-------1---|\nG|----------------|\nD|--2---2---2---2-|\nA|3---------------|\nG|----------------|', caption: 'Travis pattern on C (original).', perBeat: 2, beatsPerBar: 4 }],
    related: ['AL.1.17'],
  },
  'AL.1.19': {
    more: [
      'The thumb usually plays the bass strings with a downward stroke, while i, m and a share the treble strings, often one finger per string in arpeggios. For melodies, classical players alternate i and m (or m and a) so that no finger plays twice in a row, which is the fingerstyle equivalent of alternate picking. Keeping the hand still and moving only from the finger joints gives an even, controlled tone.',
      'On guitar, play an Am arpeggio as p-i-m-a (thumb on string 5, then strings 3, 2 and 1), then reverse it as p-a-m-i. Next play a one-octave C major scale with strict i-m alternation, saying the finger names as you go until the alternation becomes automatic.',
    ], summary: 'Classical technique: thumb (p) for the bass strings, i–m–a for the treble, alternating i–m for scales.', keyPoints: ['p i m a.', 'Alternate i–m.'], related: ['AL.1.13'] },
  'AL.1.20': {
    more: [
      'Rasgueado is as much about rhythm as about sound: flamenco forms such as soleá and bulerías use rasgueados to mark accents in their 12-beat cycles (compás). The fingers start curled into the palm, then flick out one after another, so each finger strikes the strings separately and the result is a fast, rolling burst rather than one strum.',
      'On guitar, curl your fingers and flick them out one at a time across an E chord in the order little, ring, middle, index, slowly at first so you can hear four separate strikes. Then speed it up so it becomes a single roll, and place it on beat one of each bar over a simple rhythm.',
    ], summary: 'Rasgueado is flamenco strumming: fingers flicked out one after another for a rolling, explosive strum.', keyPoints: ['Flick fingers in sequence.'], related: ['AB.4.1'] },
  'AL.1.21': {
    more: [
      'The trick is to treat the guitar as a small drum kit: a thumb slap across the low strings near the end of the neck sounds like a snare, the heel of the hand on the body near the bridge sounds like a kick, and finger taps on the top add higher percussion. Players such as Tommy Emmanuel, Andy McKee and Jon Gomm show how far these sounds can go, from subtle grooves to full one-person arrangements.',
      'On guitar, set a slow tempo and play a pattern of a body thump on beats 1 and 3 and a thumb slap on 2 and 4. When it is steady, add simple chord strums or melody notes on the off-beats, keeping the drum pattern unchanged.',
    ], summary: 'Percussive fingerstyle slaps the strings with the thumb and taps the body for a drum-like groove with the melody.', keyPoints: ['Slap and tap.'], related: ['AL.1.26'] },
  'AL.1.22': {
    more: [
      'Ghost strokes are what keep complex strumming patterns in time: the hand keeps moving down and up even when it does not touch the strings, so a rest or an off-beat accent never throws the rhythm off. Practise any pattern by saying “1 & 2 & 3 & 4 &” aloud while the hand swings steadily.',
    ], summary: 'Keep the strumming hand moving down and up constantly; play or miss the strings to make the rhythm.', keyPoints: ['Constant motion.'], diagrams: [{ type: 'strum', pattern: 'D - D U - U D U', caption: 'A common pattern, hand never stops.' }], related: ['C.2.1'], links: [METRO] },
  'AL.1.23': {
    more: [
      'String-skipping arpeggios create wide intervals that sound almost like a keyboard player’s left and right hands at once, which is why players such as Paul Gilbert use them for dramatic, modern lines. Because the strings between are not played, careful muting with the fretting hand and accurate picking are essential.',
      'On guitar, play an A minor arpeggio on strings 5, 3 and 1 with alternate picking, slowly and evenly. Then move the same idea through C, G and F shapes to create an arpeggio progression, and finish with a short phrase that uses the wide intervals melodically.',
    ], summary: 'String-skipping arpeggios spread chord tones over non-adjacent strings, often with tapping, for wide intervals.', keyPoints: ['Wide arpeggios.'], related: ['AL.1.7'] },
  'AL.1.24': {
    more: [
      'Picado gives flamenco its brilliant, machine-gun runs, heard in the falsetas of players such as Paco de Lucía. Each finger plays a rest stroke, so the tone is loud and punchy, and strict i-m alternation keeps the rhythm even even at high speed.',
      'On guitar, practise a one-octave scale with rest strokes alternating i and m, using a metronome at a slow tempo. Then try the same with m-a. Increase speed in small steps, focusing on keeping the volume even between the two fingers.',
    ], summary: 'Picado is flamenco single-note runs with alternating rest strokes (i–m), crisp and fast.', keyPoints: ['Rest strokes i–m.'], related: ['AL.1.13'] },
  'AL.1.25': {
    more: [
      'In alzapúa the thumb works like a plectrum: a downward rest stroke on a single string for the melody note, then a down-strum and an up-strum across the higher strings for rhythm. The three strokes create a galloping triplet pattern that drives flamenco forms such as bulerías and soleá.',
      'On guitar, hold an E chord and play the pattern slowly: thumb rest stroke on the low E, thumb down across the top strings, thumb up across the top strings, then repeat. Keep the wrist loose and the thumb firm, and gradually build to a steady triplet rhythm.',
    ], summary: 'Alzapúa uses the thumb in down and up strokes on bass strings and strums, a powerful flamenco technique.', keyPoints: ['Thumb down-up.'], related: ['AL.1.20'] },
  'AL.1.26': {
    more: [
      'Flamenco guitars are fitted with a transparent tap plate (golpeador) to protect the top from these strikes. The golpe is usually combined with a strum, so the tap and the chord sound together as a sharp accent that marks the rhythm of the compás.',
      'On guitar, practise tapping the top just below the treble strings with the ring finger while strumming down with the thumb or index. Start with one golpe on beat 1 of a bar, then place it on the accented beats of a 12-beat cycle.',
    ], summary: 'Golpe is a tap with the ring finger on the guitar’s top, accenting the rhythm in flamenco.', keyPoints: ['Tap on the top.'], related: ['AL.1.21'] },
  'AL.1.27': {
    more: [
      'On banjo, rolls are played with thumb, index and middle fingers using fingerpicks, and players such as Earl Scruggs made them the sound of bluegrass. On guitar, a forward roll (thumb–index–middle), backward roll (middle–index–thumb) and forward-backward roll can be grouped in threes or eights to create a continuous ripple over chords.',
      'On guitar, hold a G chord and play a forward roll on strings 4, 2 and 1 in steady eighth notes, letting the open strings ring. Then try a backward roll, and combine them into an eight-note pattern (3 + 3 + 2) for a bluegrass-flavoured accompaniment.',
    ], summary: 'Banjo rolls on guitar: thumb–index–middle patterns across three strings (forward roll T I M T I M T M) for cascading sounds.', keyPoints: ['Rolling three-finger patterns.'], related: ['AL.1.6'] },
} satisfies DeepeningMap
