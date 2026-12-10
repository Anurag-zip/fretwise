import type { DeepeningMap } from '../explanations'

// Section AV · Teaching, careers & the music business: deep lessons (merged on top of explanations/AV.ts).

export default {
  'AV.1.1': {
    summary: 'Music-education methods: Kodály (singing, solfège, hand signs), Suzuki (learning by ear, like a mother tongue), Orff (rhythm and percussion), Dalcroze (movement, eurhythmics).',
    keyPoints: ['Sing, listen, play, move.'],
    diagrams: [{ type: 'table', head: ['Method', 'Focus'], rows: [['Kodály', 'Singing, solfège, folk songs'], ['Suzuki', 'Listening, imitation, parent involvement'], ['Orff', 'Rhythm, percussion, improvisation'], ['Dalcroze', 'Movement and rhythm']], caption: 'Teaching methods.' }],
    related: ['AV.1.2'],
  },
  'AV.1.2': { summary: 'Teaching guitar: start with the student’s goals, teach songs alongside technique, give clear practice tasks and keep it fun.', keyPoints: ['Goals, songs, clear tasks.'], related: ['AV.1.1', 'AS.1.2'], links: [{ label: 'Guitar Path', to: '/guitar' }] },
  'AV.1.3': { summary: 'Music therapy uses music to support health and wellbeing; it is a trained, certified profession.', keyPoints: ['Clinical practice.'], related: ['AV.1.1'] },
  'AV.1.4': { summary: 'Session musicians and gigging players need reading skills, versatility, reliable timing and professionalism.', keyPoints: ['Versatile and reliable.'], related: ['AN.2.1'] },
  'AV.1.5': { summary: 'Music exams and certificates: Trinity, RSL and ABRSM internationally, and Gandharva Mahavidyalaya for Indian classical music.', keyPoints: ['Graded structure.'], related: ['AS.1.13'] },
  'AV.2.1': { summary: 'The industry: labels fund and market recordings, publishers manage songs, and royalties come from performance, mechanical and sync use.', keyPoints: ['Recording vs song income.'], related: ['AT.1.16'] },
  'AV.2.2': { summary: 'In India, IPRS (the Indian Performing Right Society) collects performance royalties for composers, lyricists and publishers.', keyPoints: ['Register your works.'], related: ['AV.2.1'] },
  'AV.2.3': { summary: 'Covers need a licence for the composition; samples need permission for both the recording and the composition.', keyPoints: ['Clear before release.'], related: ['AT.1.15'] },
  'AV.2.4': { summary: 'Building an audience online: post consistently, show your process, collaborate and engage with comments.', keyPoints: ['Consistency.'], related: ['AV.2.1'] },
} satisfies DeepeningMap
