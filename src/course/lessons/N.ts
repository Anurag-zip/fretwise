import type { DeepeningMap } from '../explanations'

// Section N · Voice leading & part writing: deep lessons (merged on top of explanations/N.ts).

export default {
  'N.1.1': {
    summary: 'Voice leading is how the individual notes (voices) of one chord move to the next. Good voice leading moves each voice smoothly, keeps common tones and resolves tendency tones.',
    more: ['Think of a chord progression as several melodies sung together. On guitar, it means choosing voicings where fingers move as little as possible and the top note forms a nice line.'],
    keyPoints: ['Chords as moving lines.', 'Small moves, common tones.', 'Resolve tendency tones.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'], labels: ['C', 'F/C', 'G/B', 'C'], caption: 'I–IV–V–I with smooth voice leading: most notes move by step or stay.' }],
    related: ['N.1.4', 'N.1.5', 'N.1.12'],
  },
  'N.1.2': {
    summary: 'SATB (soprano, alto, tenor, bass) is four-part writing, the standard model for harmony study. Each voice has a range.',
    more: ['Soprano about C4–G5, alto G3–C5, tenor C3–G4, bass E2–C4.', 'The ranges are not just limits: each voice has a comfortable middle where it sounds best, and composers keep most notes there, reserving the extremes for climaxes. The bass gives the harmonic foundation, the soprano carries the melody, and alto and tenor fill in the harmony.', 'On guitar, the same idea applies to chord voicings: the low strings act as bass, the top string as soprano, and the middle strings as inner voices. Arranging a chorale for guitar teaches you which notes to keep, which to drop, and how to keep the melody clear.'],
    keyPoints: ['Four voices.', 'Respect ranges.'],
    diagrams: [{ type: 'table', head: ['Voice', 'Range', 'Clef'], rows: [['Soprano', 'C4–G5', 'Treble'], ['Alto', 'G3–C5', 'Treble'], ['Tenor', 'C3–G4', 'Bass (or treble 8vb)'], ['Bass', 'E2–C4', 'Bass']], caption: 'SATB ranges.' }],
    related: ['N.1.3', 'N.2.1'],
  },
  'N.1.3': {
    more: [
      'Good spacing gives a balanced sound: wide gaps between soprano and alto or alto and tenor leave a hole in the middle of the harmony, while a wide gap between tenor and bass is natural, because low notes need more space to sound clear.',
      'Voice crossing and overlap blur the independence of the lines, making it hard to follow each voice. Classical part-writing avoids them, though composers sometimes use them for special effects.',
      'On guitar, spacing appears naturally in chord shapes. Close voicings (three adjacent strings) sound tight; spread voicings (bass on low strings, melody on top) sound open. Choose spacing for the mood you want.',
    ], summary: 'Keep adjacent upper voices within an octave (spacing), avoid voices crossing above or below each other, and avoid a voice moving past where its neighbour just was (overlap).', keyPoints: ['Upper voices ≤ octave apart.', 'No crossing or overlap.'], related: ['N.1.2'] },
  'N.1.4': {
    more: [
      'Keeping common tones reduces the amount of movement between chords, so the progression sounds connected and effortless. It is the first rule taught in part writing and one of the most useful tools for guitarists choosing voicings.',
      'For example, C to F (F A C) shares C; G to Em shares G and B; Am to F shares A and C. In each case, the shared notes can stay put while other voices move by step.',
      'On guitar, look for shapes that keep common tones on the same strings. Moving from C (x-3-2-0-1-0) to Am (x-0-2-2-1-0) keeps C and E in place. Use this principle to find smooth voicings anywhere on the neck.',
    ], summary: 'Common-tone retention keeps notes shared by two chords in the same voice (C and E stay when moving C → Am).', keyPoints: ['Hold shared notes.'], related: ['N.1.5', 'N.1.1'] },
  'N.1.5': {
    more: [
      'Stepwise motion is natural for singers and instruments alike. It makes lines easy to follow and keeps harmony smooth, while occasional leaps add interest. Good voice leading balances the two: mostly steps, with leaps followed by steps in the opposite direction.',
      'In jazz and pop, stepwise motion in inner voices creates rich harmonic colour, as in line clichés and smooth ii–V–I voicings.',
      'On guitar, practise moving chord voicings by the smallest possible distance. Try playing a progression on the top four strings, changing as few notes as possible. You will find many beautiful voicings this way.',
    ], summary: 'Stepwise voice leading moves the other voices to the nearest available note, usually by step.', keyPoints: ['Nearest note.', 'By step.'], related: ['N.1.4'] },
  'N.1.6': {
    summary: 'Two voices can move in contrary motion (opposite directions), oblique (one stays), similar (same direction, different intervals) or parallel (same direction, same interval).',
    more: ['Contrary motion between bass and melody is the strongest and most independent.', 'Composers balance these motions to keep voices independent. Too much parallel motion makes lines blend into one; too much contrary motion can sound forced. A mix creates interest and clarity.', 'On guitar, practise two-voice lines: play a melody on the B string and a bass line on the A string, moving them in contrary motion (one up, one down). Then try oblique motion with an open string drone. These exercises improve fingerstyle independence.'],
    keyPoints: ['Contrary > oblique > similar > parallel for independence.'],
    related: ['N.1.7'],
  },
  'N.1.7': {
    summary: 'Parallel 5ths and octaves (two voices moving in the same perfect interval) are avoided in classical part writing because the voices lose independence.',
    more: ['Rock power chords are deliberately parallel 5ths: a stylistic choice, not an error.', 'The rule against parallel fifths came from the desire for independent voices in Renaissance and Baroque polyphony. Parallel fifths and octaves make two voices sound like one, reducing the texture’s richness.', 'In other styles, parallel fifths are deliberate: medieval organum, rock power chords and many folk traditions use them for a strong, open sound. The rule is part of a style, not a universal law.'],
    keyPoints: ['Avoided in classical style.', 'Fine in rock.'],
    related: ['N.1.8', 'N.1.6'],
  },
  'N.1.8': {
    more: [
      'Hidden fifths are weaker than true parallels but still reduce independence, especially between the outer voices, which listeners hear most clearly. Teachers allow them in inner voices or when the soprano moves by step.',
      'On guitar, this matters mainly when arranging classical pieces or writing two-voice lines. Check the bass and top note of each chord: if both move up into a perfect 5th or octave with a leap on top, consider an alternative voicing.',
      'In pop and rock, hidden fifths are common and acceptable. Understanding the rule helps you choose when to follow or break it for a specific sound.',
    ], summary: 'Hidden (direct) 5ths or octaves happen when outer voices reach a perfect interval by similar motion with a leap in the soprano; they are avoided in strict style.', keyPoints: ['Similar motion into P5/P8.', 'Soprano leap.'], related: ['N.1.7'] },
  'N.1.9': {
    more: [
      'Tendency tones give tonal music its sense of direction. The leading tone’s rise to the tonic and the fall of 4 to 3 together form the resolution of the dominant 7th’s tritone, which is the strongest pull in tonal harmony.',
      'Other tendency tones include ♭6 falling to 5 in minor, and chromatic notes such as ♯4 rising to 5. Resolving them correctly makes harmony sound logical and satisfying.',
      'On guitar, play G7 (3-2-0-0-0-1) to C (x-3-2-0-1-0) and follow the B moving to C and F moving to E. Hearing these lines helps you voice chords and improvise with direction.',
    ], summary: 'Tendency tones resolve: the leading tone 7 rises to 1, the 4th falls to 3 (especially as the 7th of V7).', keyPoints: ['7→1, 4→3.'], related: ['N.1.10', 'L.1.6'] },
  'N.1.10': {
    more: [
      'In a ii–V–I, the sevenths form a descending chain: the 7th of Dm7 (C) falls to the 3rd of G7 (B), and the 7th of G7 (F) falls to the 3rd of Cmaj7 (E). These guide-tone lines are smooth and logical.',
      'The 7th can stay in place if the next chord contains the same note (as a common tone), but it should not leap away or rise in strict style.',
      'On guitar, practise playing only the 3rd and 7th of each chord in a ii–V–I. You will hear the falling sevenths clearly, which helps you understand jazz voice leading.',
    ], summary: 'The 7th of a seventh chord resolves down by step (the F of G7 falls to E).', keyPoints: ['Chord 7th down a step.'], related: ['N.1.9'] },
  'N.1.11': {
    more: [
      'In second inversion, the bass (the 5th) is usually doubled, especially in cadential 6/4 chords. In diminished triads, the 3rd is often doubled to soften the dissonance of the tritone.',
      'Doubling affects the sound: doubling the root is strong and stable, doubling the 3rd can sound heavy in major chords, and doubling tendency tones creates parallel octaves when they resolve.',
      'On guitar, many open chords double the root and 5th. When arranging or choosing voicings, think about which notes you double, especially when voices need to resolve.',
    ], summary: 'In four parts, double the root (best), then the 5th; avoid doubling the leading tone or tendency tones.', keyPoints: ['Double root first.', 'Never the leading tone.'], related: ['N.1.2'] },
  'N.1.12': {
    summary: 'On guitar, voice leading means choosing chord shapes close together on the neck so notes move little, and watching the top note as a melody.',
    more: ['Triads on the top three strings let you move through a progression in one area with tiny finger moves.', 'Voice leading on guitar is limited by the tuning and finger stretches, so you often need compromises. However, by choosing voicings on the same string set and keeping common tones, you can create smooth, professional-sounding progressions.', 'On guitar, practise a I–IV–V–I in C using only the top four strings, keeping common tones and moving voices by step. Compare it with using open chords. You will hear the difference in smoothness and sophistication.'],
    keyPoints: ['Close voicings.', 'Top note = melody.'],
    diagrams: [{ type: 'chord', name: 'C (top 3)', frets: [null, null, null, 5, 5, 3], caption: 'C triad on G B e (G C E top to bottom).' }, { type: 'chord', name: 'F (top 3)', frets: [null, null, null, 5, 6, 5], caption: 'F triad nearby (C F A): only two notes move.' }],
    related: ['N.1.13', 'N.2.5'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
  'N.1.13': {
    summary: 'Guide-tone lines connect the 3rds and 7ths of each chord: in ii–V–I (Dm7–G7–Cmaj7) the line F–F–E or C–B–B moves by half step or not at all.',
    more: ['Playing just guide tones outlines the harmony; soloists target them.', 'Guide-tone lines are a powerful improvisation tool: by targeting 3rds and 7ths on the strong beats, a soloist outlines the harmony clearly. Even a simple melody built from guide tones sounds like it belongs to the changes.', 'On guitar, start with whole-note guide tones over a ii–V–I, then add passing notes and rhythm to create a melody. This is how many jazz players build lines that connect smoothly through chord changes.'],
    keyPoints: ['3rds and 7ths.', 'Half-step motion.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['F4+C5', 'F4+B4', 'E4+B4'], labels: ['Dm7', 'G7', 'Cmaj7'], caption: 'Guide tones through ii–V–I.' }],
    related: ['N.1.12', 'M.2.5'],
  },
  'N.1.14': {
    summary: 'Neo-Riemannian transformations move between triads by changing one note: P (parallel: C → Cm), L (leading-tone exchange: C → Em), R (relative: C → Am).',
    more: ['They explain chromatic film-music harmony (moves like C → A♭ → E).', 'These transformations are useful for analysing film music and late Romantic harmony, where chords often move by common tones rather than by function. Combining them (for example, PL or LR) creates chains of chords that move far from the starting key with minimal voice motion.', 'On guitar, try C–Cm (P), C–Em (L) and C–Am (R), then chain them: C–Em–G–Bm (alternating L and R). These chord progressions sound cinematic and mysterious.'],
    keyPoints: ['P, L, R.', 'One note changes.'],
    related: ['N.1.15'],
  },
  'N.1.15': {
    more: [
      'Tymoczko shows that composers in many styles, from Renaissance to jazz, favour efficient voice leading, where voices move by small steps. His geometric models explain why certain chord progressions are common and how chromatic harmony works.',
      'The theory uses mathematical spaces, such as the orbifold, to represent all possible chords and their voice-leading distances.',
      'For guitarists, the practical lesson is clear: chords that are close in voice-leading space can be connected smoothly. Explore chromatic movements of one or two voices to discover new progressions.',
    ], summary: 'Dmitri Tymoczko’s "A Geometry of Music" (2011) models chords as points in space and voice leadings as paths, showing why smooth voice leading is efficient.', keyPoints: ['Chords as geometry.'], related: ['N.1.14'] },
  'N.2.1': {
    more: [
      'The process usually begins by choosing chords for each melody note, focusing on strong beats and cadences, then writing a bass line that moves well against the melody, and finally filling in the inner voices with good spacing and smooth motion.',
      'Checking for errors such as parallel fifths, unresolved tendency tones and poor spacing is an important part of the exercise. With practice, the process becomes intuitive.',
      'On guitar, you can do a simplified version: play the melody on the top string and choose chord voicings beneath it. This builds your harmonic ear and arranging skills.',
    ], summary: 'Harmonising a melody in four parts: choose chords for each melody note, write the bass, fill alto and tenor with good spacing and voice leading.', keyPoints: ['Melody → bass → inner voices.'], related: ['N.2.2', 'N.1.2'] },
  'N.2.2': {
    more: [
      'Bach’s chorales show how to combine strong, functional harmony with independent, singable voices. Each voice is melodic, yet together they produce clear progressions and cadences.',
      'Students analyse them to learn voice leading, cadences, modulation and non-chord tones. Many theory courses use the 371 chorales collected after Bach’s death.',
      'On guitar, try arranging a Bach chorale for two or three voices: melody, bass and one inner voice. It is excellent practice in reading, fingerstyle and harmony.',
    ], summary: 'Bach’s 371 chorale harmonisations are the classic model of four-part writing; students study and imitate them.', keyPoints: ['Bach chorales.'], related: ['N.2.1', 'O.2.11'] },
  'N.2.3': {
    more: [
      'Realising figured bass requires understanding the figures (which intervals to play) and voice-leading rules (how to move the voices). The result should be smooth, correct harmony that supports the bass.',
      'Keyboard players in the Baroque period realised figured bass at sight, improvising the upper parts. Modern students practise it slowly, writing out the voices.',
      'On guitar, take a simple figured bass, play the bass on the low strings and add chords on the higher strings according to the figures. This is a great way to learn inversions.',
    ], summary: 'Figured-bass realisation exercises turn a bass line and figures into four-part harmony.', keyPoints: ['Bass + figures → four parts.'], related: ['K.1.4', 'B.2.19'] },
  'N.2.4': {
    more: [
      'Partimenti were taught in Naples to young composers, who learned to recognise bass patterns and apply standard harmonies (such as the rule of the octave). This trained them to improvise and compose quickly.',
      'Unfigured bass exercises develop your ability to choose chords that fit a bass line, which is a key skill for arranging and songwriting.',
      'On guitar, play a bass line on the low strings and experiment with chords above it, choosing ones that create good voice leading. Use the rule of the octave as a guide.',
    ], summary: 'Partimento exercises (18th-century Naples) give an unfigured bass; the student infers the harmony from stock rules like the rule of the octave.', keyPoints: ['Unfigured bass.', 'Rule of the octave.'], related: ['N.2.3', 'M.1.11'] },
  'N.2.5': {
    summary: 'To harmonise a melody on guitar: find the melody on the top string(s), then add chord tones below it on lower strings, keeping the melody on top.',
    more: ['This is chord-melody playing. Start with triads under each melody note.', 'Start with a simple melody and harmonise each strong beat with a chord shape that puts the melody note on the top string. Use triads or partial chords to make it playable, and let passing notes stand alone.', 'On guitar, practise with familiar tunes such as folk songs. Add bass notes on the low strings for fuller sound, and gradually include richer chords and voicings as you become more comfortable.'],
    keyPoints: ['Melody on top.', 'Chord tones below.'],
    morePractice: ['Play a simple tune on the B and e strings and add one bass note per bar.'],
    related: ['N.1.12'],
    links: [{ label: 'Chord library', to: '/chords' }],
  },
} satisfies DeepeningMap
