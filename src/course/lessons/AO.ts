import type { DeepeningMap } from '../explanations'

// Section AO · Fingerstyle & classical guitar: deep lessons (merged on top of explanations/AO.ts).

export default {
  'AO.1.1': { summary: 'Fingerstyle fundamentals: thumb on the bass strings, i–m–a on the treble, relaxed hand above the sound hole.', keyPoints: ['p for bass, i m a for treble.'], diagrams: [{ type: 'hand', view: 'fingerstyle', caption: 'p i m a.' }], related: ['AL.1.17', 'AO.1.2'] },
  'AO.1.2': { summary: 'Travis picking: alternating thumb bass with syncopated melody notes on top.', keyPoints: ['Thumb never stops.'], diagrams: [{ type: 'tab', tab: 'e|--------0-------|\nB|----0-------0---|\nG|----------------|\nD|--0---0---0---0-|\nA|----------------|\nE|0-------0-------|', caption: 'Travis pattern on E minor (original).', perBeat: 2, beatsPerBar: 4 }], related: ['AL.1.18'] },
  'AO.1.3': { summary: 'Fingerstyle chord melody: melody on the top strings, bass on the low strings, chord tones filled in between.', keyPoints: ['Melody loudest.'], related: ['AJ.4.13'] },
  'AO.1.4': { summary: 'Classical technique: sit with a footstool or support, guitar on the left leg, shaped nails, rest strokes for melody, free strokes for arpeggios.', keyPoints: ['Nails and posture.'], diagrams: [{ type: 'hand', view: 'posture-sitting', caption: 'Seated classical posture.' }], related: ['AL.1.13', 'AL.1.19'] },
  'AO.1.5': { summary: 'Giuliani’s 120 right-hand studies (1812) drill every arpeggio pattern over a simple C–G7 progression.', keyPoints: ['One pattern at a time.'], history: ['Mauro Giuliani published the 120 studies in his Op. 1 method around 1812.'], diagrams: [{ type: 'tab', tab: 'e|------0-------0-|\nB|----1-------1---|\nG|--0-------0-----|\nD|----------------|\nA|3-------3-------|\nE|----------------|', caption: 'p i m a over C.', perBeat: 2, beatsPerBar: 4 }], related: ['AO.1.4'] },
  'AO.1.6': { summary: 'Classical tremolo (p a m i) repeats a melody note three times quickly above a bass note, sounding sustained.', keyPoints: ['p a m i.'], related: ['AO.1.4'] },
  'AO.1.7': { summary: 'Percussive fingerstyle mixes thumb slaps, body taps and harmonics with melody, as in modern acoustic players’ styles.', keyPoints: ['Guitar as a drum kit.'], related: ['AL.1.21'] },
  'AO.1.8': { summary: 'Harp harmonics alternate artificial harmonics (touched 12 frets above) with plucked notes for a cascading effect.', keyPoints: ['Harmonic, note, harmonic.'], related: ['AJ.4.14'] },
  'AO.1.9': { summary: 'Fingerstyle in open tunings (DADGAD, open D, open G) lets open strings ring under melodies.', keyPoints: ['Drones for free.'], related: ['AH.3.3', 'AH.3.4'], links: [{ label: 'Tuner', to: '/tuner' }] },
  'AO.1.10': { summary: 'Classical repertoire is graded by exam boards (e.g. Trinity, ABRSM, RCM); start with Carcassi, Sor and Giuliani studies.', keyPoints: ['Graded studies.'], related: ['AO.1.5'] },
} satisfies DeepeningMap
