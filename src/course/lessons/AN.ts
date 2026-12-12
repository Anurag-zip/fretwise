import type { DeepeningMap } from '../explanations'

// Section AN · Rhythm guitar & playing with others: deep lessons (merged on top of explanations/AN.ts).

const METRO = { label: 'Metronome', to: '/metronome' }
const LOOPER = { label: 'Play over a drum loop', to: '/looper' }
const strum = (pattern: string, caption: string) => ({ type: 'strum' as const, pattern, caption })

export default {
  'AN.1.1': {
    more: [
      'The hand should swing from the wrist with the forearm adding a little weight, never from the shoulder, and the pick should brush the strings rather than dig in. Downstrokes naturally hit the lower strings harder and upstrokes the higher strings, which is why many players aim downstrokes at all six strings and upstrokes at only the top three or four.',
      'On guitar, hold a G chord and strum four even downstrokes per bar with the metronome, then add an upstroke after each one so you play eight even strums. Keep the motion going at the same speed even when you change chords, and let a few strums sound imperfect rather than stopping the hand.',
    ], summary: 'Basic strumming: downstrokes on the beats, upstrokes in between, with a relaxed wrist and the hand always moving.', keyPoints: ['Down on beats, up off-beats.'], diagrams: [strum('D U D U D U D U', 'Steady eighths.')], related: ['AN.1.2', 'AL.1.22'], links: [METRO] },
  'AN.1.2': {
    more: [
      'Sixteenth-note patterns are the basis of funk, R&B and much modern pop, where the hand moves twice as fast but the arm stays relaxed. Many patterns simply leave out some of the sixteenths, so the hand keeps moving and only touches the strings on the chosen ones.',
      'On guitar, count “1 e & a 2 e & a” aloud and strum all sixteenths very slowly, then miss some (for example strum only on 1, &, a of each beat). Practise each pattern for a minute with the metronome, gradually raising the tempo.',
    ], summary: 'Eighth-note patterns move the hand in 8 strokes per bar; sixteenth patterns use 16 and are common in funk and pop.', keyPoints: ['Skip strokes to make patterns.'], diagrams: [strum('D - D U - U D U', 'The everyday pop pattern.'), { type: 'rhythm', grid: 'x-x-xxx-x-x-xxx-', caption: 'A 16th-note strum grid.' }], related: ['AN.1.3'], links: [METRO] },
  'AN.1.3': {
    more: [
      'Accents are made by strumming slightly harder or by hitting more strings, while the other strums stay lighter. In rock and pop, an accent on beats 2 and 4 matches the snare drum; in reggae and ska, accents fall on the off-beats; in country the bass note on 1 and 3 is often emphasised.',
      'On guitar, strum steady eighth notes on a C chord and accent only beats 2 and 4, then only the “&” of each beat. Then mix in a few muted strums and listen to how much character the accents give to the same chord.',
    ], summary: 'Accents make some strums louder (often beats 2 and 4) to create groove.', keyPoints: ['Accent the backbeat.'], diagrams: [strum('D U >D U D U >D U', 'Accents on 2 and 4.')], related: ['AN.1.2'] },
  'AN.1.4': {
    more: [
      'Chucks add the snap of a snare drum to acoustic rhythm guitar, especially when no drummer is playing. There are two common ways: the fretting hand relaxes its pressure for an instant, or the strumming hand’s palm lands on the strings as it strums.',
      'On guitar, play a G chord in steady eighth notes and replace the strums on beats 2 and 4 with chucks. When it feels natural, add chucks to an island strum pattern and to a 16th-note groove.',
    ], summary: 'Muted strums (chucks) lift fretting pressure or slap the strings with the strumming hand for a percussive click.', keyPoints: ['X = muted strum.'], diagrams: [strum('D U X U D U X U', 'Chucks on 2 and 4.')], related: ['AM.1.19'] },
  'AN.1.5': {
    more: [
      'In 6/8 the six eighth notes are grouped as two beats of three (1 2 3 4 5 6), with the main pulse on 1 and 4, giving a rolling, lilting feel used in ballads, folk and blues. A common 6/8 strum is D–D U D–D U, or a bass note followed by two strums in each half.',
      'On guitar, play a waltz pattern in 3/4 on G and C, counting “1 2 3”, then play a 6/8 ballad pattern counting “1 2 3 4 5 6” with accents on 1 and 4. Compare the feel of the two meters.',
    ], summary: 'In 3/4 strum D on beat 1 and lighter strokes after; 6/8 groups six eighths as 3+3 with accents on 1 and 4.', keyPoints: ['3/4: ONE two three.', '6/8: ONE two three FOUR five six.'], diagrams: [strum('3/4 D - D U D U', 'Waltz strum.'), strum('6/8 >D D U >D D U', '6/8 strum.')], related: ['C.3.3'], links: [METRO] },
  'AN.1.6': {
    more: [
      'The pattern skips the strum on beat 3, which gives it a gentle forward lean. It works on almost any pop or acoustic song at a medium tempo, and is a good first pattern to master.',
      'On guitar, play the island strum slowly on G–Em–C–D, counting “1, 2 &, & 4 &”, and keep the hand moving down on the beats and up on the “&”s, missing the strings on beat 3.',
    ], summary: 'The “island” strum (D D U U D U with a missed downstroke) gives a lilting, syncopated groove on acoustic guitar and ukulele.', keyPoints: ['Syncopated miss on beat 3.'], diagrams: [strum('D - D U - U D U', 'Island strum.')], related: ['AN.1.2'] },
  'AN.1.7': {
    more: [
      'Funk guitarists such as Nile Rodgers and Jimmy Nolen (James Brown’s band) made the guitar a rhythm instrument as much as a harmonic one. The key is to keep the sixteenth-note motion constant and release the fretting pressure between stabs so the strings are muted.',
      'On guitar, hold a small E9 voicing (x-7-6-7-7-x) and play continuous sixteenth-note strums, pressing down only on accents and muting the rest. Practise with a drum loop or metronome on 2 and 4.',
    ], summary: 'Funk rhythm: constant sixteenth motion, muted scratches and short chord stabs (chanks) on small voicings like E9.', keyPoints: ['16ths, mostly muted.', 'Short stabs.'], diagrams: [{ type: 'chord', name: 'E9', frets: [null, 7, 6, 7, 7, 7], caption: 'The classic funk E9.' }, { type: 'rhythm', grid: 'x--x--x-x-x--x--', caption: 'A syncopated stab grid.' }], related: ['AP.1.5'], links: [LOOPER] },
  'AN.1.8': {
    more: [
      'The skank is short and crisp, often played on the upper strings with a downstroke or upstroke and cut off immediately with fretting-hand release. It works with the bass and drums to create reggae’s relaxed but tight feel.',
      'On guitar, play an Am chord on the top four strings and strum only on the “&” of each beat, muting immediately. Use the Looper’s reggae style to practise with a groove.',
    ], summary: 'The reggae skank chops short chords on the off-beats (2 and 4, or every “and”), muting immediately.', keyPoints: ['Off-beat chops.'], diagrams: [{ type: 'rhythm', grid: '-x-x-x-x', caption: 'Off-beat skank.' }], related: ['AP.1.16'], links: [LOOPER] },
  'AN.1.9': {
    more: [
      'The classic blues shuffle alternates between the 5th and 6th of each chord on the low strings (A5–A6 on the A and D strings), a pattern associated with Jimmy Reed and Chuck Berry. In swing rhythm guitar, the shuffle feel applies to strums too.',
      'On guitar, play an A shuffle on the A and D strings (the open A string with the D string at fret 2, then at fret 4) with swung eighth notes, then move it to D and E for a 12-bar blues.',
    ], summary: 'Shuffle and swing rhythm guitar play long-short eighths; the boogie shuffle alternates 5th and 6th on the root.', keyPoints: ['Long-short.'], diagrams: [{ type: 'tab', tab: 'e|------------|\nB|------------|\nG|------------|\nD|------------|\nA|2-2-4-2-2-4-|\nE|0-0-0-0-0-0-|', caption: 'Boogie shuffle in E, swung (original).', perBeat: 3, beatsPerBar: 4 }], related: ['W.1.2'], links: [METRO] },
  'AN.1.10': {
    more: [
      'Great rock riffs combine power chords, single notes and rhythmic accents, and many are built from the minor pentatonic or blues scale. Palm-muted chugging fills the gaps between accented chords.',
      'On guitar, write a one-bar riff using E5, G5 and A5 power chords with palm-muted chugs on the open E between them. Play it with the metronome until it feels tight.',
    ], summary: 'Rock riffs combine power chords and single notes, often palm-muted, locked to the kick drum.', keyPoints: ['Lock to the kick.'], related: ['AJ.3.1', 'AP.1.1'] },
  'AN.1.11': {
    more: [
      'Metal rhythm playing depends on precision: the guitar must lock with the kick drum, and every note must be muted cleanly. Tight down-picking requires a relaxed wrist and economy of motion.',
      'On guitar, play palm-muted eighth-note downstrokes on the open E at increasing tempos, then add gallops and power-chord accents. Use the speed trainer to build endurance.',
    ], summary: 'Metal rhythm uses tight downpicking, palm-muted chugs and gallops, perfectly synchronised with the drums.', keyPoints: ['Downpicking stamina.'], diagrams: [{ type: 'rhythm', grid: 'x-xxx-xxx-xxx-xx', caption: 'Gallop.' }], related: ['AL.1.16', 'AP.1.3'] },
  'AN.1.12': {
    more: [
      'Arpeggio patterns can be picked with a pick or with the fingers. A simple fingerstyle pattern uses the thumb on the bass note and the index, middle and ring fingers on strings 3, 2 and 1; with a pick, playing bass–3–2–1–2–3 in steady eighth notes gives a flowing six-note pattern that suits 6/8 ballads.',
    ], summary: 'Arpeggiated accompaniment picks chord notes one at a time, letting them ring.', keyPoints: ['Let it ring.'], diagrams: [{ type: 'tab', tab: 'e|------0-------0-|\nB|----1-------1---|\nG|--2-------2-----|\nD|----------------|\nA|3-------3-------|\nE|----------------|', caption: 'Broken C chord (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AO.1.1'] },
  'AN.1.13': {
    more: [
      'Freddie Green played in the Count Basie Orchestra for nearly 50 years, and his steady four-beat chords locked with the bass and drums so tightly that the band’s rhythm section became famous for its smooth swing. The chords were short, often played with only two or three strings sounding, and the guitar was felt as much as heard.',
      'On guitar, play a jazz blues with three-note shell voicings on the low strings, one short downstroke per beat, and release the pressure after each chord so it does not ring over the next. Accent beats 2 and 4 slightly, as a drummer’s hi-hat would.',
    ], summary: 'Four-to-the-bar comping (Freddie Green style) plays short three-note chords on every beat, light and even.', keyPoints: ['Every beat, short.'], diagrams: [strum('D D D D', 'Four even downstrokes.')], related: ['AJ.4.5'] },
  'AN.1.14': {
    more: [
      'Bossa nova was developed in Brazil in the late 1950s by João Gilberto and Antônio Carlos Jobim, whose guitar style imitated a samba percussion section on one instrument. The thumb keeps a steady bass while the fingers pluck syncopated chords, often anticipating the next bar.',
      'On guitar, hold an Am7 (x-0-2-0-1-0) and play the bass with the thumb on every beat while the fingers pluck the top three strings on a syncopated pattern (for example the “&” of 1, beat 2 and the “&” of 3). Keep the thumb steady and relaxed, and then try a ii–V–I with the same pattern.',
    ], summary: 'Bossa nova comping plays bass on beats 1 and 3 with the thumb and syncopated chords with the fingers.', keyPoints: ['Thumb bass, finger chords.'], diagrams: [{ type: 'rhythm', grid: 'x--x--x---x--x--', caption: 'Bossa chord rhythm.' }], related: ['AP.1.12'] },
  'AN.1.15': {
    more: [
      'Keherwa’s eight beats are divided into two groups of four, with a characteristic lilt from the tabla; on guitar, a common strum is D–D U–U D U–D U, similar to the island strum with an extra push. Dadra’s six beats are divided into two groups of three, so a strum such as D–D U D–D U fits it naturally.',
      'On guitar, play a simple Bollywood-style progression such as Am–G–F–G with a Keherwa strum, counting “dha ge na ti na ka dhi na” or simply 1–8. Then switch to Dadra on a slower song, counting 1–6, and listen to how the feel changes.',
    ], summary: 'Keherwa (8 beats) and Dadra (6 beats) strums adapt Indian taals to guitar for film and folk songs.', keyPoints: ['Keherwa 4+4, Dadra 3+3.'], diagrams: [strum('D - D U - U D U', 'A Keherwa-style strum.'), strum('6/8 D - U D U -', 'A Dadra-style strum.')], related: ['AA.3.7'] },
  'AN.1.16': {
    more: [
      'The metronome on 2 and 4 imitates the snare drum’s backbeat, forcing you to feel beats 1 and 3 yourself. This builds internal time and makes your playing groove rather than simply follow the click.',
      'On guitar, set the metronome to half the tempo and treat each click as beats 2 and 4. Strum a simple groove so that the clicks land where the snare would be. Then practise with the Looper’s drum styles and listen for whether you are locked in.',
    ], summary: 'Lock in with a drummer by listening to the kick and snare; practise with the metronome on beats 2 and 4 only.', keyPoints: ['Click on 2 & 4.'], related: ['C.2.3'], links: [METRO, LOOPER] },
  'AN.1.17': {
    more: [
      'A guitarist has several ways to control dynamics: strumming harder or softer, hitting fewer or more strings, palm muting, switching from strumming to picking, or moving to smaller, higher voicings. Building gradually into a chorus, and dropping suddenly for a quiet bridge, gives a song an emotional arc even with the same chords throughout.',
      'On guitar, play a four-chord progression four times through: first single picked notes, then soft muted strums, then full strums, then full strums with accents. Then reverse it. Record the result and listen for whether the energy really rises and falls.',
    ], summary: 'Rhythm dynamics: change strum strength, the strings you hit and pick position to build verses and choruses.', keyPoints: ['Fewer strings for verses.'], related: ['AN.1.18'] },
  'AN.1.18': {
    more: [
      'These differences are tiny, often only a few milliseconds, but they change how a groove feels. Players in soul, hip-hop and laid-back blues often sit slightly behind the beat for a relaxed, heavy feel, while punk and some rock players push ahead for excitement. Funk usually sits right on the beat for a tight, precise groove.',
      'On guitar, play a simple strumming groove with the metronome and deliberately aim a little late, then a little early, then exactly on the click. Record each version and compare: you will hear the same notes feel lazy, urgent or tight. Then copy the feel of a recording you love.',
    ], summary: 'Feel: playing slightly behind the beat sounds laid back; slightly ahead sounds urgent. Record yourself to hear it.', keyPoints: ['Behind vs on top.'], related: ['AN.1.16'], links: [LOOPER] },
  'AN.2.1': {
    more: [
      'In a band, the guitar is one voice among several, and the best players choose parts that fit. If a keyboard plays full chords in the middle register, the guitar can move to high triads or single-note riffs; if a second guitar strums, the first can pick arpeggios or fills. Leaving space is as important as playing, especially during vocals.',
      'Rehearse by playing along with recordings and asking yourself what each instrument is doing. When you play with others, watch the drummer for tempo and dynamics, listen to the bass for the root, and agree on who plays fills where. Recording rehearsals helps you hear where parts clash.',
    ], summary: 'Playing with a band: learn the form, listen more than you play, and leave space for vocals and other instruments.', keyPoints: ['Serve the song.'], related: ['AN.2.3'] },
  'AN.2.2': {
    more: [
      'On stage you hear yourself through your amp and the monitors (wedges on the floor or in-ear monitors), while the audience hears the front-of-house mix. If your amp is too loud, the sound engineer cannot balance the band, so many guitarists turn down and let the PA carry the sound. A sound check is the chance to set levels, check each instrument and ask for what you need in your monitor.',
      'At a sound check, play the loudest and quietest parts of your set so the engineer can set levels, and tell them clearly what you need, for example “more vocals and a little guitar in my wedge”. Wear earplugs at loud gigs and rehearsals: hearing damage is permanent.',
    ], summary: 'Stage sound: set amp volume at sound check, ask for what you need in the monitor, and keep stage volume reasonable.', keyPoints: ['Less is clearer.'], related: ['AN.2.1'] },
  'AN.2.3': {
    more: [
      'A count-in sets the tempo and feel, so the person counting should know the song’s tempo (a metronome app on stage helps). Cues keep the band together through endings, extended solos and changes that are not fixed in advance. A setlist balances tempos, keys and energy, and allows quick transitions so the set flows.',
      'Before a gig, agree on who counts each song in, how endings are signalled (for example a raised guitar neck or a nod on the last chorus) and the order of songs. Write the setlist large enough to read on the floor, noting key, tuning or capo changes.',
    ], summary: 'Count-ins (“1, 2, 3, 4”), visual cues for endings and a clear setlist keep a band together.', keyPoints: ['Agree on cues.'], related: ['AN.2.1'] },
  'AN.2.4': {
    more: [
      'Busking and open mics teach skills that practice at home cannot: projecting your sound, keeping going after mistakes, reading an audience and handling nerves. Check local rules before busking, since some cities require a permit, and choose a spot where your sound carries without disturbing others.',
      'Prepare a short set of three or four songs you can play without stopping, and practise them standing up in front of friends or family. At an open mic, arrive early, introduce yourself to the host and listen to the other performers; it is a good way to meet musicians to play with.',
    ], summary: 'Busking and open mics: prepare a short set, tune before you start, keep your gear simple and engage with listeners.', keyPoints: ['Short, confident set.'], related: ['AN.2.3'], links: [{ label: 'Tuner', to: '/tuner' }] },
} satisfies DeepeningMap
