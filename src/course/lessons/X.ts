import type { DeepeningMap } from '../explanations'

// Section X · Popular styles: deep lessons (merged on top of explanations/X.ts).

const LOOP = { label: 'Try the groove in the looper', to: '/looper' }
const PROG = { label: 'Progression builder', to: '/progressions' }

export default {
  'X.1.1': {
    more: [
      'Power chords sound especially good with distortion, because distortion adds many overtones; full major or minor triads with a 3rd can sound muddy, while the simple root–5th interval stays clear and heavy. That is why rock and metal riffs are built on them.',
      'On guitar, play power chords with the root on the sixth and fifth strings and move them chromatically and diatonically. Try a progression like E5–G5–A5–C5–D5 and notice how the melody of the singer or lead guitar decides whether it sounds major or minor.',
    ], summary: 'Rock harmony often uses power chords (root + 5th), moving in parallel along the neck; with no 3rd, any root fits major or minor contexts.', keyPoints: ['Root + 5th.', 'Parallel motion.'], diagrams: [{ type: 'chord', name: 'A5', frets: [5, 7, 7, null, null, null], caption: 'A5.' }], related: ['I.1.8', 'X.1.2'] },
  'X.1.2': {
    more: [
      'A strong riff is short, rhythmically distinctive and easy to repeat. Riffs often use the minor pentatonic or blues scale, power chords and open strings, and they may be varied for different sections by changing octave, adding chords or shifting the rhythm.',
      'On guitar, write a one- or two-bar riff in E using the open low E string and notes from E minor pentatonic. Then make a verse version (palm-muted), a chorus version (open chords) and a bridge version (a variation in a new key or rhythm).',
    ], summary: 'Riff-based songs are built around a repeated instrumental figure; the riff defines the song more than the chords.', keyPoints: ['The riff is the song.'], related: ['T.1.12'], links: [{ label: 'Riffs library', to: '/solos?tab=library' }] },
  'X.1.3': {
    more: [
      'Avoiding the leading tone gives rock a less classical, more earthy sound. Mixolydian’s ♭VII chord (G in A) and Aeolian’s ♭VI and ♭VII (F and G in A minor) appear constantly in classic and modern rock.',
      'On guitar, play A–G–D–A (Mixolydian) and Am–F–G–Am (Aeolian). Improvise with A Mixolydian or A major pentatonic over the first and A natural minor or A minor pentatonic over the second.',
    ], summary: 'Rock often uses Mixolydian (I–♭VII–IV) and Aeolian (i–♭VI–♭VII) harmony instead of classical V–I.', keyPoints: ['♭VII instead of V.'], related: ['L.2.5', 'M.2.11'], links: [PROG] },
  'X.1.4': {
    more: [
      'Rock soloing relies on phrasing more than scale knowledge: repeated licks, bends to chord tones, vibrato on long notes and dynamic contrast. Many classic solos use only one or two pentatonic boxes.',
      'On guitar, practise box 1 of the minor pentatonic with bends on the 3rd string and vibrato on the 2nd. Learn a few licks from the library and repeat them with variations rather than running up and down the scale.',
    ], summary: 'Rock soloing centres on the minor (and major) pentatonic, with bends, vibrato and repeated licks.', keyPoints: ['Pentatonic boxes.', 'Bends.'], related: ['F.3.2'], links: [{ label: 'Rock jam', to: '/solos?tab=jam' }] },
  'X.1.5': {
    more: [
      'Four-chord loops let the melody, rhythm and production carry the song. Rotating the same chords (I–V–vi–IV, vi–IV–I–V) changes the mood while keeping the familiarity.',
      'On guitar, play I–V–vi–IV in G (G–D–Em–C) and try different strumming patterns, then write a melody over it. Change the starting chord to Em to hear a more emotional version.',
    ], summary: 'Pop harmony relies on short loops, especially I–V–vi–IV and its rotations, with interest from melody and production.', keyPoints: ['Four-chord loop.'], related: ['M.2.2'], links: [PROG] },
  'X.1.6': {
    more: [
      'Pedal-tone riffs use an open string as a constant reference, alternating it with moving notes on the same or adjacent string. This creates a driving, hypnotic sound and is easy to play fast with alternate picking.',
      'On guitar, play the open low E between fretted notes on the same string (0-3-0-5-0-6-0-5) with palm muting. Try the same idea on the A string and in drop D.',
    ], summary: 'Pedal-tone riffs alternate a low open string with moving notes above, a metal and rock staple.', keyPoints: ['Open-string pedal.'], related: ['L.1.13'] },
  'X.1.7': {
    more: [
      'Each scale has a characteristic sound: Phrygian’s ♭2 creates menace, Locrian’s ♭5 gives instability, and harmonic minor’s raised 7th adds dramatic, classical tension. Metal guitarists combine these with power chords, palm muting and tremolo picking.',
      'On guitar, play E Phrygian over an E pedal, then E harmonic minor. Write a riff using the ♭2 (F) for a dark sound, and practise E Phrygian dominant for a more exotic feel.',
    ], summary: 'Metal favours dark scales: Aeolian, Phrygian (♭2), Locrian (♭5), harmonic minor and Phrygian dominant, plus the tritone.', keyPoints: ['♭2, ♭5, harmonic minor.'], related: ['G.1.3', 'G.3.5'], links: [{ label: 'Phrygian scale', to: '/scales?scale=phrygian&root=E' }] },
  'X.1.8': {
    more: [
      'Djent riffs often use polymeters: a riff of odd length (for example 13 sixteenth notes) repeats against a 4/4 drum pattern, so the riff and the bar line realign only after several bars. Extended-range guitars and tight production give the style its sound.',
      'On guitar, play a simple palm-muted pattern of 5 or 7 sixteenth notes repeated over a 4/4 click, counting to feel where it realigns. Use a low tuning or a 7-string if available.',
    ], summary: 'Djent (Meshuggah, Periphery) uses low-tuned extended-range guitars and polymetric riffs that cycle against 4/4 drums.', keyPoints: ['Low tunings.', 'Polymeter.'], related: ['C.3.11'] },
  'X.1.9': {
    more: [
      'Chromaticism creates tension and dissonance, which metal uses for aggression and darkness. Chromatic riffs move power chords or single notes by half steps; tritones and minor 2nds add instability.',
      'On guitar, write a riff moving power chords chromatically (E5–F5–F♯5–G5) or alternating a pedal note with a chromatic line. Use tritones (E–B♭) for a sinister sound.',
    ], summary: 'Metal uses chromatic riffs and half-step movements for menace (e.g. E–F, chromatic runs down the low string).', keyPoints: ['Half steps.'], related: ['F.4.1'] },
  'X.1.10': {
    more: [
      'Neoclassical metal adapts Baroque and Romantic techniques to electric guitar: harmonic minor, diminished arpeggios, pedal-point sequences and fast scalar runs. Yngwie Malmsteen is the best-known pioneer.',
      'On guitar, practise A harmonic minor in three-notes-per-string patterns and sweep diminished arpeggios. Learn a pedal-point sequence that alternates a fixed note with a moving scale.',
    ], summary: 'Shred and neo-classical metal (Yngwie Malmsteen, Jason Becker) borrow harmonic minor, diminished arpeggios and Baroque sequences, played very fast.', keyPoints: ['Harmonic minor.', 'Sweep arpeggios.'], related: ['F.2.3'], links: [{ label: 'Speed trainer', to: '/metronome' }] },
  'X.1.11': {
    more: [
      'Odd meters create rhythmic tension and surprise. Counting them as groups of 2s and 3s (7/8 as 2+2+3) makes them easier to feel.',
      'On guitar, practise a riff in 7/8, counting 1-2, 1-2, 1-2-3, and play along with the metronome. Try switching between 4/4 and 7/8 in a song section.',
    ], summary: 'Progressive rock (Yes, Rush, Dream Theater, Tool) uses odd meters (5/4, 7/8) and changing meters.', keyPoints: ['Odd and changing meters.'], related: ['C.3.8'] },
  'X.1.12': {
    more: [
      'Funk harmony focuses on rhythm and groove over chord changes. The guitar plays short, percussive chords and single-note lines that interlock with the bass and drums.',
      'On guitar, play an E9 vamp with sixteenth-note strumming, accenting syncopated hits. Add single-note lines on the low strings to create interlocking parts.',
    ], summary: 'Funk harmony: one or two chords (often dominant 9 or m7) for long stretches; the groove comes from 16th-note rhythm guitar, muting and syncopation.', keyPoints: ['One-chord vamps.', '16th-note groove.'], diagrams: [{ type: 'chord', name: 'E9', frets: [null, 7, 6, 7, 7, 7], caption: 'E9: the funk chord.' }], related: ['C.4.14'], links: [LOOP] },
  'X.1.13': {
    more: [
      'R&B and neo-soul use extended chords and smooth voice leading, giving a lush sound. Gospel runs add expressive vocal decorations.',
      'On guitar, practise maj9, m9 and 13th chords and embellish them with hammer-ons and slides, as in neo-soul playing.',
    ], summary: 'R&B and neo-soul use extended chords (maj9, m9, 13), chromatic movement and gospel runs.', keyPoints: ['Extended chords.'], related: ['M.2.28'] },
  'X.1.14': {
    more: [
      'Gospel harmony uses passing chords and chromatic movement to create rich, emotional progressions. Walk-ups and walk-downs connect chords smoothly.',
      'On guitar, practise gospel progressions with passing diminished chords and chromatic bass lines.',
    ], summary: 'Gospel harmony uses passing chords, diminished chords, inversions and the "Amen" plagal sound, with bass movement in steps.', keyPoints: ['Passing chords, plagal sounds.'], related: ['M.1.6'] },
  'X.1.15': {
    more: [
      'Country guitar uses major pentatonic and Mixolydian, double stops and pedal-steel-style bends. Chicken pickin’ adds percussive, clucking sounds.',
      'On guitar, practise double stops in 3rds and 6ths and hybrid picking licks.',
    ], summary: 'Country guitar uses double stops (3rds and 6ths), pedal-steel-like bends, hybrid picking and "chicken pickin’" (muted, snapped notes).', keyPoints: ['Double stops.', 'Hybrid picking.'], related: ['F.3.1'] },
  'X.1.16': {
    more: [
      'Reggae’s one drop and off-beat skank give the music its relaxed, laid-back feel. Ska is faster and brighter.',
      'On guitar, practise the skank on the off-beats, muting immediately after each chord.',
    ], summary: 'Reggae guitar plays the off-beat "skank"; the drummer’s "one drop" leaves beat 1 empty and hits beat 3. Ska is faster and brighter.', keyPoints: ['Off-beat skank.', 'One drop.'], related: ['C.4.8'], links: [LOOP] },
  'X.1.17': {
    more: [
      'The clave rhythm organises Afro-Cuban music, and every part fits around it. The montuno pattern provides harmonic and rhythmic drive.',
      'On guitar, practise a montuno pattern over a simple progression, aligning it with the clave.',
    ], summary: 'Son, salsa and montuno: interlocking parts fit the clave; the piano montuno is a repeated syncopated chord pattern guitarists can adapt.', keyPoints: ['Clave.', 'Montuno.'], related: ['C.4.16'], links: [LOOP] },
  'X.1.18': {
    more: [
      'Film music uses harmony to support emotion and story, often favouring colour over function.',
      'On guitar, practise chromatic mediant progressions (C–A♭–E) and ostinatos to create cinematic moods.',
    ], summary: 'Film-score harmony uses chromatic mediants, ostinatos, pedal points and modal colours (Lydian wonder, Phrygian danger).', keyPoints: ['Mediants, ostinatos.'], related: ['Q.2.6'] },
  'X.1.19': {
    more: [
      'Game music must loop seamlessly and adapt to gameplay, so composers use layers and motifs.',
      'On guitar, compose a loopable piece and create layers that can be added or removed.',
    ], summary: 'Game music is loop-based and often adaptive (layers added or removed as gameplay changes); loops must repeat seamlessly.', keyPoints: ['Seamless loops.', 'Adaptive layers.'], related: ['U.1.12'] },
  'X.1.20': {
    more: [
      'EDM structure focuses on energy: builds create tension, drops release it. Sidechain compression gives the characteristic pumping effect.',
      'On guitar, create a build with rising arpeggios and a drop with full chords using the looper.',
    ], summary: 'EDM theory: builds (rising tension, risers, snare rolls), drops (full groove), and sidechain compression pumping pads in time with the kick.', keyPoints: ['Build → drop.', 'Sidechain pump.'], related: ['T.3.9'] },
  'X.1.21': {
    more: [
      'Hip-hop sampling uses loops from records, giving the harmony a vintage, soulful character.',
      'On guitar, record a short loop with jazz chords and use it as a beat for rapping or improvising.',
    ], summary: 'Hip-hop harmony often comes from looping a short sample (a few bars of a record), giving loop-based harmony.', keyPoints: ['Sample loops.'], related: ['L.1.21'], links: [LOOP] },
  'X.1.22': {
    more: [
      'Bollywood music combines Western harmony with Indian melody and rhythm, often using orchestral and electronic textures.',
      'On guitar, play a Bollywood song with a Keherwa strum and raga-based melody.',
    ], summary: 'Indian film music mixes raga-based melody with Western chords, often minor keys, ornamented vocals and orchestral arrangements.', keyPoints: ['Raga melody + chords.'], related: ['M.2.29'] },
  'X.1.23': {
    more: [
      'Grunge combines punk energy with heavy riffs and dynamic contrast, using drop D and power chords.',
      'On guitar, practise drop D riffs with chromatic movement and loud/quiet dynamics.',
    ], summary: 'Grunge (early 1990s) used drop D tuning, heavy chromatic riffs and dynamic quiet-loud song structures.', keyPoints: ['Drop D.', 'Quiet-loud.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|0-0-----3-3-----|\nA|0-0-----3-3-----|\nD|0-0-----3-3-----|', caption: 'One-finger power chords in drop D (original example).', perBeat: 2, beatsPerBar: 4, tuning: 'drop-d' }], related: ['X.1.1'] },
  'X.1.24': {
    more: [
      'Pop-punk uses fast power chords and catchy melodies; emo uses intricate guitar lines and open tunings.',
      'On guitar, practise fast downstrokes for pop-punk and arpeggiated lines in open tunings for emo.',
    ], summary: 'Pop-punk and emo use fast power-chord strumming, I–V–vi–IV loops, and in emo, open-string chords and math-rock tapping.', keyPoints: ['Fast power chords.'], related: ['X.1.5'] },
  'X.1.25': {
    more: [
      'Shoegaze and dream pop focus on texture, with layers of guitars and effects creating a wall of sound.',
      'On guitar, experiment with reverb, delay and fuzz to create atmospheric textures.',
    ], summary: 'Shoegaze and dream pop use washes of reverb, delay and fuzz, open chords and blurred textures (My Bloody Valentine, Slowdive).', keyPoints: ['Effects-driven texture.'], related: ['U.1.12'] },
  'X.1.26': {
    more: [
      'Lo-fi hip-hop uses jazzy chords and relaxed grooves, often with vinyl crackle and tape effects.',
      'On guitar, play maj7 and m9 chords in a loop with a laid-back feel.',
    ], summary: 'Lo-fi hip-hop loops jazzy chords (maj7, m9) with swung, laid-back drums and vinyl-like textures.', keyPoints: ['maj7/m9 loops.'], related: ['J.3.1'], links: [LOOP] },
  'X.1.27': {
    more: [
      'K-pop and J-pop use complex harmony and frequent key changes, combining many influences.',
      'On guitar, practise the Royal Road progression and experiment with key changes.',
    ], summary: 'K-pop and J-pop use fast harmonic rhythm, the Royal Road progression (IV–V–iii–vi), key changes and genre-mixing sections.', keyPoints: ['Royal Road.', 'Key changes.'], related: ['M.2.13'] },
  'X.1.28': {
    more: [
      'Afrobeats combines syncopated grooves with melodic guitar lines and simple chord loops.',
      'On guitar, practise palm-muted arpeggios and highlife-style lines over a groove.',
    ], summary: 'Afrobeats grooves (Nigeria, Ghana) use syncopated percussion, tresillo-based kicks and repeating guitar or synth figures.', keyPoints: ['Syncopated, tresillo.'], related: ['C.4.30'], links: [LOOP] },
  'X.1.29': {
    more: [
      'Reggaeton uses the dembow rhythm and simple minor chord loops.',
      'On guitar, play staccato chords or arpeggios over a dembow beat.',
    ], summary: 'Reggaeton is built on the dembow rhythm with minor-key loops.', keyPoints: ['Dembow.'], related: ['C.4.29'], links: [LOOP] },
  'X.1.30': {
    more: [
      'Cumbia features a steady two-beat rhythm and simple progressions, with melodic accordion or guitar lines.',
      'On guitar, practise off-beat strumming and melodic lines over a cumbia rhythm.',
    ], summary: 'Cumbia (Colombia, spread across Latin America) has a relaxed 2/4 groove with a characteristic percussion pattern and simple I–V harmony.', keyPoints: ['2/4 groove.'], related: ['X.1.17'] },
  'X.1.31': {
    more: [
      'Synthwave and 80s pop use synthesisers, gated drums and nostalgic progressions.',
      'On guitar, use chorus and delay effects and play arpeggiated lines over minor progressions.',
    ], summary: 'Synthwave and 80s pop: analog synths, gated reverb drums, minor-key loops (i–♭VI–♭III–♭VII) and arpeggiated basslines.', keyPoints: ['Minor loops, synths.'], related: ['M.2.25'] },
} satisfies DeepeningMap
