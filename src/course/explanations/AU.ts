import type { ExplanationMap } from '../explanations'

// Section AU · Singing & the Voice (for Guitarist-Singers)
export default {
  'AU.1.1': {
    body: [
      'Voice types by range: **soprano**, **mezzo-soprano** and **alto** (higher to lower female voices), and **tenor**, **baritone** and **bass** (higher to lower male voices). Your **range** is the lowest to highest note you can sing comfortably; most untrained voices span about 1.5 octaves.',
    ],
    guitar:
      'Find your range by singing along with notes on the guitar, sliding down and up until your voice strains.',
    practice: ['Using the guitar (or the Fretwise tuner listening to your voice), find your lowest and highest comfortable notes and write them down.'],
  },
  'AU.1.2': {
    body: [
      '**Breath support** means controlling the airflow with the diaphragm and abdominal muscles rather than the throat. Breathe low (belly expanding, shoulders relaxed), and release air steadily. Good **posture** (standing tall, relaxed shoulders, head level) makes support easier, even while holding a guitar.',
    ],
    practice: ['Breathe in for 4 counts and hiss out ("sss") steadily for 8, then 12, then 16 counts.'],
  },
  'AU.1.3': {
    body: [
      'Vocal **warm-ups** prepare the voice: lip trills, humming, sirens (sliding from low to high and back), and simple scale patterns on vowels. 5–10 minutes before singing helps prevent strain and improves tone.',
    ],
    practice: ['Do 5 minutes of lip trills and sirens, then sing a 5-note scale (do re mi fa sol) up and down on "ah", moving up a semitone each time.'],
  },
  'AU.1.4': {
    body: [
      'The right **key** puts a song\'s melody within your comfortable range, with the highest note reachable without strain. If a song is too high or low, change its key. Guitarists can use a **capo** to raise the key while keeping the same chord shapes, or transpose to other shapes to lower it.',
    ],
    guitar:
      'If G-shape chords are too low for your voice, try capo 2 (A) or capo 3 (B♭); if too high, play the song in D or E shapes instead.',
    practice: [
      'Sing a song in its original key, then try it with the capo at frets 2 and 4. Choose the most comfortable key.',
      'Write the chosen capo position on your chord sheet.',
    ],
  },
  'AU.1.5': {
    body: [
      'Singing while playing requires **independence**: the strumming hand must become automatic. Learn the guitar part until you can play it without thinking, then speak the lyrics in rhythm while playing, then sing. Simplify the strumming at first if needed.',
    ],
    practice: [
      'Play a song\'s chords with a simple strum (one strum per beat) while speaking the lyrics in rhythm.',
      'Then sing it, gradually returning to the full strumming pattern.',
    ],
  },
  'AU.1.6': {
    body: [
      '**Harmony vocals** add a second voice, usually a 3rd above or below the melody, staying in the key\'s scale (so the interval alternates between major and minor 3rds). 5ths and 6ths are also common. Learning to hold your part against another voice takes practice.',
    ],
    practice: ['Sing a melody you know, then try singing a 3rd above it while playing or listening to the melody.'],
  },
  'AU.1.7': {
    body: [
      '**Pitch accuracy** when singing comes from ear training and practice: matching pitches, singing scales and intervals, and recording yourself. A tuner or pitch-tracking app can show whether you are sharp or flat as you sing.',
    ],
    practice: ['Sing each note of the C major scale and hold it, watching the Fretwise tuner to stay within ±10 cents.'],
  },
} satisfies ExplanationMap
