import type { DeepeningMap } from '../explanations'

// Section AR · Gear, tone & effects: deep lessons (merged on top of explanations/AR.ts).

const LOOPER = { label: 'Looper', to: '/looper' }

export default {
  'AR.1.1': { summary: 'Single-coils are bright and clear but hum; humbuckers use two coils for a thicker, hum-free tone; P-90s sit between.', keyPoints: ['Bright vs thick.'], diagrams: [{ type: 'table', head: ['Pickup', 'Tone', 'Noise'], rows: [['Single-coil', 'Bright, glassy', 'Hums'], ['P-90', 'Gritty, mid-rich', 'Some hum'], ['Humbucker', 'Thick, warm', 'Hum-cancelling']], caption: 'Pickup types.' }], related: ['AR.1.2'] },
  'AR.1.2': { summary: 'The pickup selector chooses neck (warm), bridge (bright) or both; volume also changes gain, and tone rolls off treble.', keyPoints: ['Neck warm, bridge bright.'], related: ['AR.1.1', 'AR.1.15'] },
  'AR.1.3': { summary: 'Tube amps (warm, dynamic), solid-state (reliable, clean), modellers (many sounds, silent recording).', keyPoints: ['Tube, solid-state, modelling.'], related: ['AR.1.13'] },
  'AR.1.4': { summary: 'Amp EQ: bass for weight, mids for presence in a band, treble for bite, presence for top-end sparkle.', keyPoints: ['Mids cut through.'], related: ['AT.1.5'] },
  'AR.1.5': { summary: 'Gain stages from clean to crunch, overdrive, distortion and fuzz, each more compressed and saturated.', keyPoints: ['More gain, more compression.'], diagrams: [{ type: 'table', head: ['Stage', 'Typical use'], rows: [['Clean', 'Jazz, funk, arpeggios'], ['Crunch', 'Classic rock rhythm'], ['Overdrive', 'Blues lead'], ['Distortion', 'Hard rock, metal'], ['Fuzz', 'Psychedelic, stoner']], caption: 'Gain stages.' }], related: ['AR.1.6'] },
  'AR.1.6': { summary: 'Overdrive pedals push an amp gently; distortion pedals clip hard; fuzz squares the wave for a woolly sound.', keyPoints: ['Soft vs hard clipping.'], related: ['AR.1.5', 'AR.1.11'] },
  'AR.1.7': { summary: 'Modulation effects: chorus (doubling shimmer), flanger (jet sweep), phaser (swirl), tremolo (volume pulse).', keyPoints: ['Movement in time.'], related: ['AR.1.11'], links: [{ label: 'Try effects in the looper', to: '/looper' }] },
  'AR.1.8': { summary: 'Delay repeats the signal, reverb adds space, a looper records and repeats phrases to play over.', keyPoints: ['Echo, space, layers.'], related: ['AR.1.18', 'AT.1.7'], links: [LOOPER] },
  'AR.1.9': { summary: 'Wah sweeps a filter with a pedal; pitch shifters and octavers add notes above or below.', keyPoints: ['Filter sweep, pitch shift.'], related: ['AR.1.7'] },
  'AR.1.10': { summary: 'Compressors even out volume and add sustain; EQ pedals shape tone or boost a solo.', keyPoints: ['Even and shape.'], related: ['AT.1.6'] },
  'AR.1.11': { summary: 'A common chain order: tuner → filters/wah → compressor → drive → modulation → delay → reverb.', keyPoints: ['Dynamics → drive → mod → time.'], diagrams: [{ type: 'table', head: ['Order', 'Effect'], rows: [['1', 'Tuner'], ['2', 'Wah / filter'], ['3', 'Compressor'], ['4', 'Overdrive / distortion'], ['5', 'Modulation'], ['6', 'Delay'], ['7', 'Reverb']], caption: 'Typical signal chain.' }], related: ['AR.1.12', 'AR.1.17'] },
  'AR.1.12': { summary: 'The effects loop places time-based effects after the amp’s preamp distortion, keeping delays and reverbs clear.', keyPoints: ['Delay after preamp gain.'], related: ['AR.1.11'] },
  'AR.1.13': { summary: 'Multi-effects units and amp modellers (hardware or plugins) combine amps, cabinets and effects in one device.', keyPoints: ['Everything in one box.'], related: ['AR.1.3', 'AR.1.14'] },
  'AR.1.14': { summary: 'Record guitar with a mic on the amp speaker (e.g. a dynamic mic near the cone), DI into an interface with amp simulation, or impulse responses for cabinets.', keyPoints: ['Mic, DI, IR.'], related: ['AT.1.2'] },
  'AR.1.15': { summary: 'Touch and dynamics: pick attack, position and the volume knob shape tone as much as gear does.', keyPoints: ['Tone is in the hands.'], related: ['AR.1.2'] },
  'AR.1.16': { summary: 'Amplify an acoustic with a piezo pickup (feedback-resistant) or a microphone (natural sound), or blend both.', keyPoints: ['Piezo vs mic.'], related: ['AR.1.14'] },
  'AR.1.17': { summary: 'Build a pedalboard: plan the order, use isolated power, short quality cables and leave room to grow.', keyPoints: ['Isolated power.'], related: ['AR.1.11'] },
  'AR.1.18': { summary: 'Use a looper for practice: record a chord progression and solo over it, or layer rhythm parts.', keyPoints: ['Record, loop, improvise.'], related: ['AR.1.8'], links: [LOOPER] },
} satisfies DeepeningMap
