import type { DeepeningMap } from '../explanations'

// Section AU · Singing for guitarists: deep lessons (merged on top of explanations/AU.ts).

export default {
  'AU.1.1': {
    more: [
      'Most untrained voices span about an octave and a half to two octaves, and the comfortable part (the tessitura) is smaller than the full range. Voice type also depends on tone colour and where the voice feels strongest, not only on the highest and lowest notes, so a singer with a wide range may still be clearly a baritone or a mezzo.',
      'To find your range, play a note on the guitar that is comfortable to sing, then sing up a scale one note at a time until the voice strains, and down until it fades or becomes breathy. Note the highest and lowest comfortable notes and use the Fretwise Tuner to check the pitch. Keep the test gentle; range grows with practice and should never be forced.',
    ],
    summary: 'Voice types (soprano, alto, tenor, baritone, bass) describe range and colour; find your range by singing from your lowest to highest comfortable note.',
    keyPoints: ['Comfortable range matters most.'],
    diagrams: [{ type: 'table', head: ['Voice', 'Approximate range'], rows: [['Soprano', 'C4–C6'], ['Alto', 'F3–F5'], ['Tenor', 'C3–C5'], ['Baritone', 'A2–A4'], ['Bass', 'E2–E4']], caption: 'Typical voice ranges.' }],
    related: ['AU.1.4'],
    links: [{ label: 'Find your notes with the tuner', to: '/tuner' }],
  },
  'AU.1.2': {
    more: [
      'Good posture makes breathing easier: stand or sit tall with relaxed shoulders, a loose neck and the chin level. When playing guitar while singing, keep the guitar from pushing your shoulders forward, and avoid looking down at the fretboard for long periods, which tightens the throat.',
      'Practise slow breaths in for four counts and out on a steady “sss” for eight, then twelve, keeping the ribs expanded. Then sing a sustained note on a vowel with the same controlled airflow, listening for a steady, even tone.',
    ], summary: 'Breath support: breathe low into the belly, keep posture tall and relaxed, and control the outflow while singing.', keyPoints: ['Low breath, steady flow.'], related: ['AU.1.3'] },
  'AU.1.3': {
    more: [
      'Warm-ups gradually wake up the muscles of the voice and connect breath and sound. Start low and gentle, then widen the range: lip trills and humming reduce strain, sirens stretch the range smoothly, and scale patterns on different vowels prepare for singing melodies. Finish with a few phrases from the song you will sing.',
      'A simple daily routine: one minute of lip trills over five-note scales, one minute of humming, two sirens from low to high and back, and a few major scales on “ah” and “oo”. Use the guitar to give starting pitches and move the pattern up by a semitone each time.',
    ], summary: 'Vocal warm-ups: lip trills, humming, sirens and simple five-note scales, gently and progressively.', keyPoints: ['Gentle first.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'], caption: 'Five-note warm-up scale.' }], related: ['AU.1.2'] },
  'AU.1.4': {
    more: [
      'Professional singers often perform songs in a different key from the recording, so changing the key is normal, not cheating. A good rule is that the highest note should feel strong but not strained, and the lowest note should still be clearly audible.',
      'On guitar, sing the highest phrase of a song with the original chords; if it is too high, try lower keys by changing chord shapes, and if too low, use a capo to raise the key while keeping the same shapes. The Fretwise Progressions page lets you transpose a progression into any key.',
    ], summary: 'Choose a key that fits your voice; with a capo you can change the key and keep the same chord shapes.', keyPoints: ['Move the key, not your voice.'], related: ['AH.3.9'], links: [{ label: 'Chord shapes', to: '/chords' }] },
  'AU.1.5': {
    more: [
      'Speaking the lyrics in rhythm over the guitar part is a useful middle step before singing, because it shows where the words fall against the strums. Simplifying the strumming pattern at first also helps, and many players find that tapping a foot keeps both parts anchored.',
      'Practise one line at a time: play the chords while humming the melody, then sing the words. If one place keeps falling apart, play that bar slowly until the hands and voice fit together, and gradually increase the tempo.',
    ], summary: 'Singing while playing: first make the strum automatic, then speak the lyrics in rhythm, then sing; simplify the guitar part if needed.', keyPoints: ['Automate the guitar.'], related: ['AN.1.1'] },
  'AU.1.6': {
    more: [
      'Fifths and sixths are also used, and harmonies often switch between intervals to stay within the key and follow the chords. Simple harmonies use the chord tones: if the melody note is the root, the harmony might be the 3rd; if the melody is the 3rd, the harmony might be the 5th.',
      'On guitar, sing a melody while playing the chords, then try singing a 3rd above on a few notes, checking each against the chord. Record the melody first in the Looper and sing the harmony over it.',
    ], summary: 'Harmony vocals usually sing a 3rd above or below the melody, following the chord tones.', keyPoints: ['3rds above or below.'], related: ['AE.1.18'] },
  'AU.1.7': {
    more: [
      'Most people who sing out of tune are not “tone-deaf”: they simply need practice connecting what they hear to what they produce. Matching single notes, then intervals, then short melodies trains this link, and hearing a recording shows where pitch drifts.',
      'On guitar, play a note and sing it, adjusting until it matches, then use the Fretwise Tuner to see your pitch. Practise singing scales and short melodies with the guitar, then without it, checking the final note against the guitar.',
    ], summary: 'Pitch accuracy improves with pitch-matching drills, a drone, a tuner for feedback and recording yourself.', keyPoints: ['Match, then check.'], related: ['AE.1.1'], links: [{ label: 'Tuner', to: '/tuner' }, { label: 'Ear training', to: '/ear' }] },
} satisfies DeepeningMap
