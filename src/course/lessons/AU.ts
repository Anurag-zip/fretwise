import type { DeepeningMap } from '../explanations'

// Section AU · Singing for guitarists: deep lessons (merged on top of explanations/AU.ts).

export default {
  'AU.1.1': {
    summary: 'Voice types (soprano, alto, tenor, baritone, bass) describe range and colour; find your range by singing from your lowest to highest comfortable note.',
    keyPoints: ['Comfortable range matters most.'],
    diagrams: [{ type: 'table', head: ['Voice', 'Approximate range'], rows: [['Soprano', 'C4–C6'], ['Alto', 'F3–F5'], ['Tenor', 'C3–C5'], ['Baritone', 'A2–A4'], ['Bass', 'E2–E4']], caption: 'Typical voice ranges.' }],
    related: ['AU.1.4'],
    links: [{ label: 'Find your notes with the tuner', to: '/tuner' }],
  },
  'AU.1.2': { summary: 'Breath support: breathe low into the belly, keep posture tall and relaxed, and control the outflow while singing.', keyPoints: ['Low breath, steady flow.'], related: ['AU.1.3'] },
  'AU.1.3': { summary: 'Vocal warm-ups: lip trills, humming, sirens and simple five-note scales, gently and progressively.', keyPoints: ['Gentle first.'], diagrams: [{ type: 'staff', clef: 'treble', items: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'], caption: 'Five-note warm-up scale.' }], related: ['AU.1.2'] },
  'AU.1.4': { summary: 'Choose a key that fits your voice; with a capo you can change the key and keep the same chord shapes.', keyPoints: ['Move the key, not your voice.'], related: ['AH.3.9'], links: [{ label: 'Chord shapes', to: '/chords' }] },
  'AU.1.5': { summary: 'Singing while playing: first make the strum automatic, then speak the lyrics in rhythm, then sing; simplify the guitar part if needed.', keyPoints: ['Automate the guitar.'], related: ['AN.1.1'] },
  'AU.1.6': { summary: 'Harmony vocals usually sing a 3rd above or below the melody, following the chord tones.', keyPoints: ['3rds above or below.'], related: ['AE.1.18'] },
  'AU.1.7': { summary: 'Pitch accuracy improves with pitch-matching drills, a drone, a tuner for feedback and recording yourself.', keyPoints: ['Match, then check.'], related: ['AE.1.1'], links: [{ label: 'Tuner', to: '/tuner' }, { label: 'Ear training', to: '/ear' }] },
} satisfies DeepeningMap
