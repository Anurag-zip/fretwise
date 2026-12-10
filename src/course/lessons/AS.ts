import type { DeepeningMap } from '../explanations'

// Section AS · Practice & learning: deep lessons (merged on top of explanations/AS.ts).

const PRACTICE = { label: 'Practice tools', to: '/practice' }
const METRO = { label: 'Metronome', to: '/metronome' }

export default {
  'AS.1.1': { summary: 'Deliberate practice works on specific weaknesses, slightly beyond your level, with feedback and full focus.', keyPoints: ['Specific, focused, feedback.'], related: ['AS.1.2', 'AS.1.4'], links: [PRACTICE] },
  'AS.1.2': {
    summary: 'A balanced routine: warm-up, technique, theory/fretboard, repertoire and creative playing.',
    keyPoints: ['Short blocks.', 'Same order daily.'],
    diagrams: [{ type: 'table', head: ['Block', 'Minutes (30-min plan)'], rows: [['Warm-up', '5'], ['Technique', '8'], ['Theory / fretboard', '5'], ['Songs', '8'], ['Improvise / create', '4']], caption: 'A 30-minute routine.' }],
    related: ['AS.1.1'],
    links: [PRACTICE, { label: 'Guitar Path', to: '/guitar' }],
  },
  'AS.1.3': { summary: 'Speed building: find the tempo you can play cleanly, raise it 4–5 bpm until mistakes appear, then drop back.', keyPoints: ['Clean before fast.'], related: ['C.2.3'], links: [METRO, { label: 'Speed trainer', to: '/practice' }] },
  'AS.1.4': { summary: 'Slow practice and chunking: break a passage into small parts, play each perfectly slowly, then join them.', keyPoints: ['Small chunks.'], related: ['AS.1.3'] },
  'AS.1.5': { summary: 'Spaced repetition reviews facts (intervals, notes, chords) at growing intervals for long-term memory.', keyPoints: ['Review just before forgetting.'], related: ['AS.1.12'], links: [{ label: 'Ear-training path', to: '/ear?mode=path' }] },
  'AS.1.6': { summary: 'Record yourself and listen back: timing, tone and mistakes are much clearer than while playing.', keyPoints: ['Listen back critically.'], related: ['AS.1.1'], links: [{ label: 'Looper recording', to: '/looper' }] },
  'AS.1.7': { summary: 'Set specific goals (“G–C changes at 60 per minute by Friday”) and log practice in a journal.', keyPoints: ['Measurable goals.'], related: ['AS.1.15'] },
  'AS.1.8': { summary: 'Learn songs efficiently: listen many times, learn the form, then the chords, then the hard parts slowly.', keyPoints: ['Form first.'], related: ['AS.1.9'] },
  'AS.1.9': { summary: 'Transcribe a little regularly: short phrases by ear improve your ear, vocabulary and fretboard knowledge.', keyPoints: ['Short phrases, often.'], related: ['AE.1.11'], links: [{ label: 'Ear training', to: '/ear' }] },
  'AS.1.10': { summary: 'Jam with others and with backing tracks to practise listening, timing and improvising in real situations.', keyPoints: ['Play with others.'], related: ['AN.2.1'], links: [{ label: 'Backing tracks', to: '/solos?tab=jam' }] },
  'AS.1.11': { summary: 'Performance skills: practise performing (run songs without stopping), prepare well, breathe and accept small mistakes.', keyPoints: ['Never stop mid-song.'], related: ['AN.2.4'] },
  'AS.1.12': { summary: 'Memorise music by form, chord function, shapes and sound, not just finger memory.', keyPoints: ['Several kinds of memory.'], related: ['AS.1.5'] },
  'AS.1.13': { summary: 'Graded exams (Trinity, RSL Rockschool, ABRSM) give structured goals, repertoire and feedback.', keyPoints: ['Structure and goals.'], related: ['AV.1.5'] },
  'AS.1.14': { summary: 'Active listening: focus on one element at a time (bass, drums, guitar part, form) when listening to music.', keyPoints: ['One layer at a time.'], related: ['AS.1.9'] },
  'AS.1.15': { summary: 'Break plateaus by changing material, slowing down, recording yourself, or getting a teacher’s view.', keyPoints: ['Change something.'], related: ['AS.1.7'] },
  'AS.1.16': { summary: 'Hand health: warm up, stretch gently, take breaks and stop if pain appears.', keyPoints: ['Pain = stop.'], related: ['AH.2.6'] },
  'AS.1.17': { summary: 'Choose songs that match your level; the Guitar Path lists song suggestions for every step.', keyPoints: ['Right difficulty.'], related: ['AS.1.8'], links: [{ label: 'Guitar Path', to: '/guitar' }] },
  'AS.1.18': { summary: 'A teacher gives feedback and accountability; self-learning gives freedom. Many players combine both.', keyPoints: ['Feedback matters.'], related: ['AS.1.1'] },
  'AS.1.19': { summary: 'Practice apps and AI tools help with tuning, tempo, ear training and tab, but cannot replace listening and playing.', keyPoints: ['Tools support practice.'], related: ['AS.1.2'], links: [PRACTICE, { label: 'Tuner', to: '/tuner' }] },
} satisfies DeepeningMap
