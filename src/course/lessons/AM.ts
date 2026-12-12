import type { DeepeningMap } from '../explanations'

// Section AM · Lead & expressive techniques: deep lessons (merged on top of explanations/AM.ts).

const LICKS = { label: 'Lick library', to: '/solos?tab=library' }
const TUNER = { label: 'Check bend pitch with the tuner', to: '/tuner' }
const tab = (lines: string, caption: string) => ({ type: 'tab' as const, tab: lines, caption, perBeat: 2, beatsPerBar: 4 })

export default {
  'AM.1.1': {
    more: [
      'The power of a hammer-on comes from speed and accuracy, not force: bring the finger down quickly on the tip, just behind the fret, as if you were tapping a table. If the second note is quieter than the first, try hammering from a little higher above the string rather than pressing harder.',
      'On guitar, pick the 5th fret of the G string and hammer onto the 7th, then try 5 to 8 with the pinky. Practise on every string and with every finger pair, aiming for both notes to sound equally loud. Then use hammer-ons in a pentatonic phrase, such as 5h7 on the D and G strings in A minor.',
    ],
    summary: 'A hammer-on sounds a higher note by bringing a fretting finger down hard onto the string, without picking it again.',
    keyPoints: ['Pick once, hammer the next note.', 'Hit just behind the fret.'],
    diagrams: [tab('e|----------------|\nB|----------------|\nG|5h7---5h7---5h7-|\nD|----------------|\nA|----------------|\nE|----------------|', 'Hammer-ons on the G string (original).')],
    related: ['AM.1.2', 'AM.1.3'],
    links: [LICKS],
  },
  'AM.1.2': {
    more: [
      'A pull-off is not just lifting the finger: the finger flicks slightly sideways (toward the floor for most strings) so it plucks the string as it leaves. Keep the lower note’s finger firmly in place, or the pitch will drop and the note will buzz.',
      'On guitar, fret the 5th and 7th frets of the G string together, pick, then pull off the 7th to sound the 5th. Practise pull-offs to open strings (for example 3p0 on the high E), then combine hammer-ons and pull-offs in a repeating 5h7p5 pattern.',
    ],
    summary: 'A pull-off sounds a lower note by flicking the fretting finger slightly down off the string, with the lower note already fretted.',
    keyPoints: ['Pre-fret the lower note.', 'Flick, do not lift.'],
    diagrams: [tab('e|----------------|\nB|8p5---8p5---8p5-|\nG|----------------|\nD|----------------|\nA|----------------|\nE|----------------|', 'Pull-offs on the B string (original).')],
    related: ['AM.1.1', 'AM.1.3'],
    links: [LICKS],
  },
  'AM.1.3': {
    more: [
      'Legato players aim for every note to sound at the same volume, so the line flows as if one long breath. Because the pick only starts each string, the fretting hand does most of the work, and muting unused strings becomes essential to stop them ringing when the hand moves across the neck.',
      'On guitar, play a three-note-per-string scale picking only the first note on each string, then hammering or pulling off the others. Use a metronome and listen for even volume, and record yourself to check that no notes disappear.',
    ], summary: 'Legato combines hammer-ons and pull-offs so only the first note on each string is picked: smooth and fluid.', keyPoints: ['Even volume across picked and legato notes.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|5h7h9-------9p7p|\nA|------5h7h9-----|\nE|----------------|', 'Three-note-per-string legato (original).')], related: ['AK.1.19', 'AM.1.22'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AM.1.4': {
    more: [
      'Trills on guitar range from slow decorative ornaments to very fast rock and metal effects, as in Eddie Van Halen’s playing. The key is a relaxed hand: one finger stays down while the other hammers and pulls off as fast as it can without tension.',
      'On guitar, fret the 5th fret of the G string with the index and trill to the 7th with the ring finger for four beats. Try different finger pairs and string positions, and use a trill to build tension before a resolving note in a solo.',
    ], summary: 'A trill alternates rapidly between two notes with hammer-ons and pull-offs.', keyPoints: ['Relaxed and even.'], related: ['AM.1.1', 'AM.1.2'] },
  'AM.1.5': {
    more: [
      'Slides connect notes smoothly and add a vocal quality, especially in blues and country. Sliding into a note from a fret or two below (or above) is also a common way to decorate the start of a phrase.',
      'On guitar, play a legato slide from fret 5 to 7 on the G string, picking only the first note, then a shift slide with both notes picked. Then slide into the first note of a phrase from two frets below.',
    ], summary: 'A legato slide moves to a new fret and sounds it without picking; a shift slide picks the target note again.', keyPoints: ['Keep pressure while sliding.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|5/7---7\\5---5/9-|\nD|----------------|\nA|----------------|\nE|----------------|', 'Slides up and down (original).')], related: ['AM.1.16'] },
  'AM.1.6': {
    more: [
      'Use more than one finger to bend: support the bending finger with the fingers behind it on the same string, and rotate the wrist rather than pushing with one finger alone. Pre-bends (bending silently, then picking) and releases (letting the bent note fall back) add more expressive options.',
    ],
    summary: 'Bending pushes the string across the fret to raise its pitch: a half step (1 fret), whole step (2 frets) or 1½ steps; pre-bends start bent and release down.',
    keyPoints: ['Use 2–3 fingers together.', 'Push from the wrist.'],
    diagrams: [tab('e|----------------|\nB|----------------|\nG|7b--7b8-7-5-----|\nD|------------7---|\nA|----------------|\nE|----------------|', 'Whole and half-step bends (original).')],
    related: ['AM.1.7', 'AM.1.8'],
    links: [TUNER, LICKS],
  },
  'AM.1.7': {
    more: [
      'Bending out of tune is one of the most noticeable mistakes in a solo, because the target pitch is often a note the listener already knows from the melody or the chord. A whole-step bend from the 7th fret of the G string should match the 9th fret exactly.',
      'On guitar, play the target note, then bend to it from two frets below, and compare. Use the Fretwise Tuner to check bends: it shows the pitch as you bend. Practise half, whole and 1½-step bends on each string.',
    ], summary: 'Bend accuracy: fret the target note, listen, then bend to match it; check with a tuner.', keyPoints: ['Hear the target first.'], related: ['AM.1.6'], links: [TUNER] },
  'AM.1.8': {
    more: [
      'Unison bends are a classic rock sound (Jimi Hendrix, Jimmy Page), creating a thick, slightly chorused effect as the bent note approaches the fixed one. Double-stop bends bend two strings together for a country or rock flavour.',
      'On guitar, fret the 5th fret of the B string with the index and bend the 7th fret of the G string with the ring finger until the two notes match. Then try a double-stop bend on the G and B strings at fret 7.',
    ], summary: 'Unison bends bend a lower string up to a fretted note on the next string; double-stop bends bend two strings together.', keyPoints: ['Match pitches.'], related: ['AM.1.6', 'AM.1.9'] },
  'AM.1.9': {
    more: [
      'Oblique bends are common in country (B-Bender guitars) and rock, where they imitate a pedal steel guitar’s sliding harmonies. The fixed note must stay steady while the bent note moves.',
      'On guitar, fret the 7th fret of the high E and the 8th fret of the B string, then bend the G string at fret 7 up a whole step while holding the other notes. Listen to the harmony change.',
    ], summary: 'Oblique (pedal-steel-style) bends bend one note while another holds still, imitating the pedal steel guitar.', keyPoints: ['One moves, one holds.'], related: ['X.1.15'] },
  'AM.1.10': {
    more: [
      'Classical vibrato rocks the finger along the string (toward and away from the nut), giving a gentler variation. Rock and blues vibrato is usually wider and slower or faster depending on style (B.B. King’s fast, narrow vibrato, Zakk Wylde’s wide vibrato).',
      'On guitar, play a note on the B string and add vibrato by bending slightly and releasing in a steady rhythm. Practise slow and fast vibrato with a metronome.',
    ], summary: 'Vibrato varies pitch slightly: finger vibrato (small), wrist vibrato (blues, rotating from the wrist) or classical (along the string).', keyPoints: ['Even speed and width.'], diagrams: [{ type: 'hand', view: 'wrist', caption: 'Wrist vibrato pivots from the wrist.' }], related: ['AM.1.6'] },
  'AM.1.11': {
    more: [
      'Two-hand tapping was popularised by Eddie Van Halen in the late 1970s, though players such as Harvey Mandel and Steve Hackett used it earlier. It allows wide intervals and fast arpeggios that would be impossible with the fretting hand alone.',
      'On guitar, tap the 12th fret of the B string, pull off to the 5th fret (held by the fretting hand), then hammer onto the 8th. Repeat this triplet pattern smoothly.',
    ], summary: 'Two-hand tapping hammers notes with a picking-hand finger on the fretboard, combined with pull-offs and hammer-ons.', keyPoints: ['Tap, pull off, hammer.'], diagrams: [{ ...tab('e|12p5h8-12p5h8-12p5h8-12p5h8-|\nB|----------------------------|\nG|----------------------------|\nD|----------------------------|\nA|----------------------------|\nE|----------------------------|', 'Tapped triplet figure on the high e (original): 12 is tapped.'), perBeat: 3 }], related: ['AM.1.13'] },
  'AM.1.12': {
    more: [
      'Natural harmonics are used for tuning and for chime-like sounds in songs (for example in many ballads and in progressive rock). The 12th-fret harmonic is the easiest; the 7th and 5th need lighter touch.',
      'On guitar, play natural harmonics at frets 12, 7 and 5 on each string, then use them to play a short melody.',
    ], summary: 'Natural harmonics: touch (not press) the string directly over frets 12, 7 or 5 and pick, then release.', keyPoints: ['Touch over the fret wire.'], related: ['AI.1.21'] },
  'AM.1.13': {
    more: [
      'Because they follow the fretted note, artificial harmonics can be played anywhere on the neck, which lets you play whole chords or melodies in harmonics. Tapped harmonics are a related trick: fret a note or chord and tap the string sharply 12 frets higher with a picking-hand finger, bouncing off immediately so the overtone rings. Players such as Lenny Breau, Chet Atkins and Eddie Van Halen used these sounds in very different styles.',
      'On guitar, fret a C major chord in open position, then touch each string 12 frets above the fretted note with your index finger while plucking behind it with the thumb or ring finger. For tapped harmonics, hold an E chord and tap the strings at the 12th fret with a quick bounce.',
    ], summary: 'Artificial harmonics: fret a note, touch 12 frets higher with the picking hand and pluck; tapped harmonics strike 12 frets above.', keyPoints: ['+12 frets.'], related: ['AM.1.12', 'AL.1.12'] },
  'AM.1.14': {
    more: [
      'Fret-hand muting is what makes distorted playing sound clean: with high gain every string that is not deliberately silenced will ring. The first finger can lie lightly across the strings above the note, while the tips of the fretting fingers touch the strings below, so only the intended note sounds. Many funk and rock rhythm parts also use fret-hand muting to create percussive scratches between chords.',
      'On guitar, play single notes on the G string with heavy distortion and strum across all six strings: only the fretted note should sound. Adjust the angle of your fingers until the other strings stay silent, then practise the same with power chords.',
    ], summary: 'Fret-hand muting: lift pressure to stop a note, and use spare fingers and the thumb to rest on unplayed strings.', keyPoints: ['Lift and rest.'], related: ['AH.2.9'] },
  'AM.1.15': {
    more: [
      'The rake adds drama and attack, especially to the first note of a phrase or to a big bend. The idea is to mute the strings above the target note with the fretting hand, then drag the pick across them in one motion so the mutes sound like a quick “brrrp” before the real note. Stevie Ray Vaughan and Jeff Beck used it often.',
      'On guitar, fret the 7th fret of the G string, lightly mute the D and A strings with the fretting hand, and rake the pick from the A string through to the G string in one stroke. Then use the rake into a bend in a blues phrase.',
    ], summary: 'Raking drags the pick across muted strings before the target note for a percussive lead-in.', keyPoints: ['Mute, rake, target.'], related: ['AM.1.19'] },
  'AM.1.16': {
    more: [
      'Because the slide only touches the strings, pitch depends on placing it directly over the fret wire rather than behind it. Light pressure is key: too much and the strings clatter against the frets. Players damp the strings behind the slide with a finger of the fretting hand, and many slide players use open tunings (open G or open D) so full chords are available with a straight bar. Duane Allman, Elmore James, Sonny Landreth and Derek Trucks are famous slide players.',
      'On guitar, put the slide on your ring or little finger and play notes on the G string, aligning the slide exactly above the frets. Then tune to open G and slide a full chord from fret 0 to 5 to 7, adding a gentle vibrato by moving the slide slightly back and forth.',
    ], summary: 'Slide guitar uses a bottleneck on the finger, touching the string directly over the fret; usually in open tuning with muting behind the slide.', keyPoints: ['Over the fret wire.', 'Mute behind.'], related: ['W.1.12', 'AH.3.3'] },
  'AM.1.17': {
    more: [
      'A **flutter** is a rapid wobble made by flicking the bar so it vibrates, and a **dip** is a quick push down and return that adds a gentle bend to a note or chord. Floating bridges (such as the Floyd Rose) let the bar raise as well as lower the pitch. Heavy use can knock the guitar out of tune, so locking nuts and careful setup are common on whammy-heavy guitars.',
      'On guitar, play a note on the G string and push the bar slightly down and back for a dip, then try a slow dive on the open low E. Use small, controlled movements, and check the tuning afterwards.',
    ], summary: 'Whammy (tremolo) bar techniques: dive-bombs, flutters and gentle dips for vibrato.', keyPoints: ['Return to pitch.'], related: ['AM.1.10'] },
  'AM.1.18': {
    more: [
      'Without the click of the pick, a guitar note sounds more like a bowed string or a synthesizer pad. Roy Buchanan and Steve Howe used swells for violin-like phrases, and ambient and post-rock players combine them with long delay and reverb so each chord blooms into the next. A volume pedal makes the effect easier because it frees the picking hand.',
      'On guitar, curl your little finger around the volume knob, turn it down, pick a chord and roll the volume up smoothly over a beat or two. Then play a slow melody this way, adding a delay effect in the Looper so the swells overlap into a soft wash.',
    ], summary: 'Volume swells pick a note with the volume down and roll it up, removing the attack for a violin-like sound.', keyPoints: ['No attack.'], related: ['AP.1.20'] },
  'AM.1.19': {
    more: [
      'In funk, the gaps between chord stabs are filled with muted sixteenth-note scratches, so the hand never stops moving and the groove stays tight. In rock and metal, dead notes between power chords add punch, and in reggae and ska the chuck on the off-beat is often almost entirely muted. In tab they appear as an x on the string.',
      'On guitar, rest your fretting fingers lightly across all six strings and strum steady sixteenth notes, then press a chord down only on the accents. Next try a single-note funk line on the D and G strings, filling the rests between notes with muted picks.',
    ], summary: 'Dead notes (x) are muted strings picked for rhythm; percussive mutes add groove in funk and fingerstyle.', keyPoints: ['Pitchless rhythm.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|7-x-x-7-x-7-x-x-|\nA|----------------|\nE|----------------|', 'Dead notes around a fretted note (original).')], related: ['AN.1.7'] },
  'AM.1.20': {
    more: [
      'The point is control, not speed: each finger should land exactly when and where you want, while the others stay relaxed and close to the strings. The ring and little fingers share tendons, so they improve most slowly, and many exercises focus on them. Stop if you feel strain, because forcing these exercises can cause the very tension they are meant to remove.',
      'On guitar, try a spider pattern: fingers 1 and 3 on frets 5 and 7 of strings 6 and 4, then fingers 2 and 4 on frets 6 and 8 of strings 5 and 3, moving across all strings and back. The Practice page has spider and chromatic patterns with a metronome, so you can follow them at a steady tempo.',
    ], summary: 'Spider exercises place each finger on its own fret and move across strings in patterns, building independence.', keyPoints: ['One finger per fret.', 'Slow and even.'], diagrams: [tab('e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2---4-------|\nE|1-------3-------|', 'Spider pattern (original variation).')], related: ['AH.2.4'], links: [{ label: 'Spider drill', to: '/practice' }] },
  'AM.1.21': {
    more: [
      'Thumb-over fretting frees the four fingers for melody notes, hammer-ons and decorations while the thumb holds the bass, a style heard in the playing of Jimi Hendrix, Steve Cropper and John Mayer. It works best on slimmer necks and with relaxed hands; on wide classical necks it is rarely practical.',
      'On guitar, play a D/F♯ chord with the thumb on the 2nd fret of the low E, then an F major chord with the thumb fretting fret 1 instead of a barre. Add a hammer-on with the middle finger on the G string while the thumb keeps the bass ringing.',
    ], summary: 'Thumb-over fretting uses the thumb on the low E for bass notes while the fingers play chords or melody.', keyPoints: ['Thumb as a fifth finger.'], related: ['AJ.3.3'] },
  'AM.1.22': {
    more: [
      'Hammering onto a new string without picking needs a firm, precise hammer, since there is no pick attack to start the note. Legato players such as Allan Holdsworth and Joe Satriani use it to create long lines with an almost horn-like smoothness. Muting is essential: the picking hand rests lightly on the lower strings, and the fretting hand dampens the strings it has left.',
      'On guitar, play a three-note-per-string A minor scale, picking only the very first note and hammering onto each new string with the index finger. Start slowly and check that each new string sounds as loud as the picked note.',
    ], summary: 'Cross-string legato hammers onto a new string without picking it ("hammer-on from nowhere").', keyPoints: ['Hammer from nowhere.'], related: ['AM.1.3'] },
  'AM.1.23': {
    more: [
      'Campanella means “little bell” in Italian, and the technique was used by Baroque guitarists and lutenists to make scales ring like a harp. On modern guitar, it often combines open strings with fretted notes high on the neck, so each scale step sits on a different string and the notes overlap.',
      'On guitar, play a run from the D major scale by alternating strings: A at the 2nd fret of the G string, B on the open B string, C♯ at the 6th fret of the G string, D at the 3rd fret of the B string, E on the open high E, F♯ at the 7th fret of the B string and G at the 3rd fret of the high E. Let every note ring as long as possible and listen for the shimmering overlap.',
    ], summary: 'Campanella fingerings put consecutive scale notes on different strings so they ring into each other like bells.', keyPoints: ['Let notes ring.'], diagrams: [tab('e|--------0-------|\nB|------0---------|\nG|----2-----------|\nD|--4-------------|\nA|----------------|\nE|----------------|', 'Ringing notes over several strings (original).')], related: ['AO.1.1'] },
  'AM.1.24': {
    more: [
      'Pressing a string behind the nut raises the pitch of the open string, creating bends on open notes that are impossible with normal technique. Country players use it for pedal-steel-like licks, and players such as Jeff Beck and Albert Lee have used it for expressive slides on open strings. It takes only a small push, so be careful not to over-bend and break the string.',
      'On guitar, pick the open G string and press down gently on the string between the nut and the tuning peg, raising the pitch by a half or whole step. Combine it with fretted notes on the B and high E strings to imitate a steel guitar lick.',
    ], summary: 'Behind-the-nut bends press a string between the nut and tuner to raise an open string’s pitch (common on Telecaster-style guitars).', keyPoints: ['Press behind the nut.'], related: ['AM.1.6'] },
} satisfies DeepeningMap
