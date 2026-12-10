import type { DeepeningMap } from '../explanations'

// Section X · Popular styles: deep lessons (merged on top of explanations/X.ts).

const LOOP = { label: 'Try the groove in the looper', to: '/looper' }
const PROG = { label: 'Progression builder', to: '/progressions' }

export default {
  'X.1.1': { summary: 'Rock harmony often uses power chords (root + 5th), moving in parallel along the neck; with no 3rd, any root fits major or minor contexts.', keyPoints: ['Root + 5th.', 'Parallel motion.'], diagrams: [{ type: 'chord', name: 'A5', frets: [5, 7, 7, null, null, null], caption: 'A5.' }], related: ['I.1.8', 'X.1.2'] },
  'X.1.2': { summary: 'Riff-based songs are built around a repeated instrumental figure; the riff defines the song more than the chords.', keyPoints: ['The riff is the song.'], related: ['T.1.12'], links: [{ label: 'Riffs library', to: '/solos?tab=library' }] },
  'X.1.3': { summary: 'Rock often uses Mixolydian (I–♭VII–IV) and Aeolian (i–♭VI–♭VII) harmony instead of classical V–I.', keyPoints: ['♭VII instead of V.'], related: ['L.2.5', 'M.2.11'], links: [PROG] },
  'X.1.4': { summary: 'Rock soloing centres on the minor (and major) pentatonic, with bends, vibrato and repeated licks.', keyPoints: ['Pentatonic boxes.', 'Bends.'], related: ['F.3.2'], links: [{ label: 'Rock jam', to: '/solos?tab=jam' }] },
  'X.1.5': { summary: 'Pop harmony relies on short loops, especially I–V–vi–IV and its rotations, with interest from melody and production.', keyPoints: ['Four-chord loop.'], related: ['M.2.2'], links: [PROG] },
  'X.1.6': { summary: 'Pedal-tone riffs alternate a low open string with moving notes above, a metal and rock staple.', keyPoints: ['Open-string pedal.'], related: ['L.1.13'] },
  'X.1.7': { summary: 'Metal favours dark scales: Aeolian, Phrygian (♭2), Locrian (♭5), harmonic minor and Phrygian dominant, plus the tritone.', keyPoints: ['♭2, ♭5, harmonic minor.'], related: ['G.1.3', 'G.3.5'], links: [{ label: 'Phrygian scale', to: '/scales?scale=phrygian&root=E' }] },
  'X.1.8': { summary: 'Djent (Meshuggah, Periphery) uses low-tuned extended-range guitars and polymetric riffs that cycle against 4/4 drums.', keyPoints: ['Low tunings.', 'Polymeter.'], related: ['C.3.11'] },
  'X.1.9': { summary: 'Metal uses chromatic riffs and half-step movements for menace (e.g. E–F, chromatic runs down the low string).', keyPoints: ['Half steps.'], related: ['F.4.1'] },
  'X.1.10': { summary: 'Shred and neo-classical metal (Yngwie Malmsteen, Jason Becker) borrow harmonic minor, diminished arpeggios and Baroque sequences, played very fast.', keyPoints: ['Harmonic minor.', 'Sweep arpeggios.'], related: ['F.2.3'], links: [{ label: 'Speed trainer', to: '/metronome' }] },
  'X.1.11': { summary: 'Progressive rock (Yes, Rush, Dream Theater, Tool) uses odd meters (5/4, 7/8) and changing meters.', keyPoints: ['Odd and changing meters.'], related: ['C.3.8'] },
  'X.1.12': { summary: 'Funk harmony: one or two chords (often dominant 9 or m7) for long stretches; the groove comes from 16th-note rhythm guitar, muting and syncopation.', keyPoints: ['One-chord vamps.', '16th-note groove.'], diagrams: [{ type: 'chord', name: 'E9', frets: [null, 7, 6, 7, 7, 7], caption: 'E9: the funk chord.' }], related: ['C.4.14'], links: [LOOP] },
  'X.1.13': { summary: 'R&B and neo-soul use extended chords (maj9, m9, 13), chromatic movement and gospel runs.', keyPoints: ['Extended chords.'], related: ['M.2.28'] },
  'X.1.14': { summary: 'Gospel harmony uses passing chords, diminished chords, inversions and the "Amen" plagal sound, with bass movement in steps.', keyPoints: ['Passing chords, plagal sounds.'], related: ['M.1.6'] },
  'X.1.15': { summary: 'Country guitar uses double stops (3rds and 6ths), pedal-steel-like bends, hybrid picking and "chicken pickin’" (muted, snapped notes).', keyPoints: ['Double stops.', 'Hybrid picking.'], related: ['F.3.1'] },
  'X.1.16': { summary: 'Reggae guitar plays the off-beat "skank"; the drummer’s "one drop" leaves beat 1 empty and hits beat 3. Ska is faster and brighter.', keyPoints: ['Off-beat skank.', 'One drop.'], related: ['C.4.8'], links: [LOOP] },
  'X.1.17': { summary: 'Son, salsa and montuno: interlocking parts fit the clave; the piano montuno is a repeated syncopated chord pattern guitarists can adapt.', keyPoints: ['Clave.', 'Montuno.'], related: ['C.4.16'], links: [LOOP] },
  'X.1.18': { summary: 'Film-score harmony uses chromatic mediants, ostinatos, pedal points and modal colours (Lydian wonder, Phrygian danger).', keyPoints: ['Mediants, ostinatos.'], related: ['Q.2.6'] },
  'X.1.19': { summary: 'Game music is loop-based and often adaptive (layers added or removed as gameplay changes); loops must repeat seamlessly.', keyPoints: ['Seamless loops.', 'Adaptive layers.'], related: ['U.1.12'] },
  'X.1.20': { summary: 'EDM theory: builds (rising tension, risers, snare rolls), drops (full groove), and sidechain compression pumping pads in time with the kick.', keyPoints: ['Build → drop.', 'Sidechain pump.'], related: ['T.3.9'] },
  'X.1.21': { summary: 'Hip-hop harmony often comes from looping a short sample (a few bars of a record), giving loop-based harmony.', keyPoints: ['Sample loops.'], related: ['L.1.21'], links: [LOOP] },
  'X.1.22': { summary: 'Indian film music mixes raga-based melody with Western chords, often minor keys, ornamented vocals and orchestral arrangements.', keyPoints: ['Raga melody + chords.'], related: ['M.2.29'] },
  'X.1.23': { summary: 'Grunge (early 1990s) used drop D tuning, heavy chromatic riffs and dynamic quiet-loud song structures.', keyPoints: ['Drop D.', 'Quiet-loud.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|0-0-----3-3-----|\nA|0-0-----3-3-----|\nD|0-0-----3-3-----|', caption: 'One-finger power chords in drop D (original example).', perBeat: 2, beatsPerBar: 4, tuning: 'drop-d' }], related: ['X.1.1'] },
  'X.1.24': { summary: 'Pop-punk and emo use fast power-chord strumming, I–V–vi–IV loops, and in emo, open-string chords and math-rock tapping.', keyPoints: ['Fast power chords.'], related: ['X.1.5'] },
  'X.1.25': { summary: 'Shoegaze and dream pop use washes of reverb, delay and fuzz, open chords and blurred textures (My Bloody Valentine, Slowdive).', keyPoints: ['Effects-driven texture.'], related: ['U.1.12'] },
  'X.1.26': { summary: 'Lo-fi hip-hop loops jazzy chords (maj7, m9) with swung, laid-back drums and vinyl-like textures.', keyPoints: ['maj7/m9 loops.'], related: ['J.3.1'], links: [LOOP] },
  'X.1.27': { summary: 'K-pop and J-pop use fast harmonic rhythm, the Royal Road progression (IV–V–iii–vi), key changes and genre-mixing sections.', keyPoints: ['Royal Road.', 'Key changes.'], related: ['M.2.13'] },
  'X.1.28': { summary: 'Afrobeats grooves (Nigeria, Ghana) use syncopated percussion, tresillo-based kicks and repeating guitar or synth figures.', keyPoints: ['Syncopated, tresillo.'], related: ['C.4.30'], links: [LOOP] },
  'X.1.29': { summary: 'Reggaeton is built on the dembow rhythm with minor-key loops.', keyPoints: ['Dembow.'], related: ['C.4.29'], links: [LOOP] },
  'X.1.30': { summary: 'Cumbia (Colombia, spread across Latin America) has a relaxed 2/4 groove with a characteristic percussion pattern and simple I–V harmony.', keyPoints: ['2/4 groove.'], related: ['X.1.17'] },
  'X.1.31': { summary: 'Synthwave and 80s pop: analog synths, gated reverb drums, minor-key loops (i–♭VI–♭III–♭VII) and arpeggiated basslines.', keyPoints: ['Minor loops, synths.'], related: ['M.2.25'] },
} satisfies DeepeningMap
