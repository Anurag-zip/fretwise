import type { DeepeningMap } from '../explanations'

// Section AG · Improvisation: deep lessons (merged on top of explanations/AG.ts).

const JAM = { label: 'Improvise over a backing track', to: '/solos?tab=jam' }
const GUIDE = { label: 'Soloing guide', to: '/solos?tab=guide' }

export default {
  'AG.1.1': {
    summary: 'Improvisation is composing in real time, drawing on vocabulary (scales, licks), listening and feel. Everyone can start with a few notes and simple rhythms.',
    keyPoints: ['Real-time composing.', 'Start simple.'],
    related: ['AG.1.2', 'AG.1.6'],
    links: [JAM, GUIDE],
  },
  'AG.1.2': { summary: 'Pentatonic improvisation: five notes, no "wrong" notes over the right chords. Start with box 1, then connect boxes.', keyPoints: ['Box 1 first.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic, box 1.' }], related: ['F.3.2'], links: [JAM] },
  'AG.1.3': { summary: 'Target-note soloing aims for chord tones (especially 3rds) on strong beats as the chords change.', keyPoints: ['Land on chord tones.'], related: ['S.1.11'], links: [{ label: 'See chord tones per chord', to: '/derive' }] },
  'AG.1.4': { summary: 'Playing the changes follows each chord; modal playing uses one scale over a static vamp. Jazz standards need the first, modal jams the second.', keyPoints: ['Changes vs mode.'], related: ['V.1.15', 'G.1.11'] },
  'AG.1.5': { summary: 'Call and response in solos: play a phrase, then answer it, like a conversation.', keyPoints: ['Phrase and answer.'], related: ['S.1.9'] },
  'AG.1.6': { summary: 'Phrasing: leave space, vary note lengths, start phrases on different beats, and breathe between phrases.', keyPoints: ['Space is music.'], related: ['AG.1.20'] },
  'AG.1.7': { summary: 'Motivic improvisation develops a short idea through the solo instead of stringing unrelated licks.', keyPoints: ['Develop one idea.'], related: ['S.1.6'] },
  'AG.1.8': { summary: 'Question-and-answer phrases: the question ends on an unstable note, the answer resolves to a stable one.', keyPoints: ['Unstable → stable.'], related: ['S.2.2'] },
  'AG.1.9': { summary: 'Tension and release: use outside notes, bends, repetition or rhythmic density to build tension, then resolve to chord tones.', keyPoints: ['Build, then resolve.'], related: ['L.1.5'] },
  'AG.1.10': { summary: 'Dynamics and articulation in solos: vary picking strength, use legato and staccato, palm mutes and accents.', keyPoints: ['Loud/soft, smooth/short.'], related: ['D.1.1', 'D.2.2'] },
  'AG.1.11': { summary: 'A solo with a story arc starts sparse and low, builds intensity and range, peaks, then resolves.', keyPoints: ['Start low, build, peak.'], related: ['S.1.13'] },
  'AG.1.12': { summary: 'Arpeggios over changes outline each chord’s notes, making the harmony audible in a single line.', keyPoints: ['Outline the chord.'], related: ['V.2.4'], links: [{ label: 'Arpeggio practice', to: '/practice' }] },
  'AG.1.13': { summary: 'Superimposition plays an arpeggio or scale from another root over a chord to produce extensions (e.g. Em7 arpeggio over Cmaj7 = Cmaj9).', keyPoints: ['Other root, new colour.'], related: ['V.2.8'] },
  'AG.1.14': { summary: 'Outside playing deliberately leaves the key (side-slipping, chromatic patterns) and then returns.', keyPoints: ['Leave and return.'], related: ['V.2.7'] },
  'AG.1.15': { summary: 'Sing what you play: singing lines while playing them connects ear and hands, making solos more melodic.', keyPoints: ['Voice guides fingers.'], related: ['AE.1.16'] },
  'AG.1.16': { summary: 'Backing tracks let you practise soloing in context; choose tracks in different keys, tempos and styles.', keyPoints: ['Practise in context.'], related: ['AG.1.2'], links: [JAM, { label: 'Build your own track in the looper', to: '/looper' }] },
  'AG.1.17': { summary: 'Building lick vocabulary: learn licks, play them in all keys and positions, change their rhythm and endings, and use them in context.', keyPoints: ['Learn, transpose, vary.'], related: ['V.2.10'], links: [{ label: 'Lick library (every key and position)', to: '/solos?tab=library' }] },
  'AG.1.18': { summary: 'Free improvisation has no predetermined key, form or meter; it relies on listening and reacting.', keyPoints: ['No rules, deep listening.'], related: ['V.2.16'] },
  'AG.1.19': { summary: 'Improvising with modes: emphasise each mode’s colour note over a matching vamp.', keyPoints: ['Colour notes.'], related: ['G.1.10'], links: [{ label: 'Modes on the fretboard', to: '/scales?scale=dorian&root=A' }] },
  'AG.1.20': { summary: 'Rhythmic improvisation: keep the same few notes and change only the rhythm; it proves how much rhythm matters.', keyPoints: ['Same notes, new rhythm.'], diagrams: [{ type: 'rhythm', grid: 'x--x--x-x-x---x-', caption: 'Try your three favourite notes on this rhythm, then make up new rhythms.' }], related: ['C.4.12'] },
  'AG.1.21': { summary: 'Indian-style improvisation on guitar: start with a slow alap over a drone, unfolding the raga note by note with slides, then add pulse.', keyPoints: ['Slow unfolding over a drone.'], related: ['AA.4.1', 'AA.6.5'] },
} satisfies DeepeningMap
