import type { DeepeningMap } from '../explanations'

// Section AS · Practice & learning: deep lessons (merged on top of explanations/AS.ts).

const PRACTICE = { label: 'Practice tools', to: '/practice' }
const METRO = { label: 'Metronome', to: '/metronome' }

export default {
  'AS.1.1': {
    more: [
      'The idea comes from research by the psychologist Anders Ericsson, who studied how experts in music, sport and chess improve. What separated the best performers was not simply hours played but hours of focused work on specific weaknesses, with clear goals and immediate feedback. Playing songs you already know is enjoyable and worthwhile, but it mostly maintains skills rather than building new ones.',
      'In practice, pick one small, specific target per session, such as “change cleanly from C to G at 80 BPM” or “bend accurately to pitch on the B string”. Work on it with full attention for 10–15 minutes, check yourself with a metronome, tuner or recording, then stop before your concentration fades.',
    ], summary: 'Deliberate practice works on specific weaknesses, slightly beyond your level, with feedback and full focus.', keyPoints: ['Specific, focused, feedback.'], related: ['AS.1.2', 'AS.1.4'], links: [PRACTICE] },
  'AS.1.2': {
    more: [
      'The exact split depends on your goals and the time you have. With 30 minutes a day, a useful pattern is 5 minutes warming up, 10 minutes on one technique, 5 minutes on theory or the fretboard, and 10 minutes playing songs. Longer sessions can add ear training, improvisation or writing. Rotating the technique focus each week keeps practice fresh while still covering everything.',
      'Write your routine down and keep it visible, and review it every few weeks. Fretwise’s Guitar Path suggests a step to work on and records practice minutes, which can serve as the backbone of a routine while you add your own songs and goals.',
    ],
    summary: 'A balanced routine: warm-up, technique, theory/fretboard, repertoire and creative playing.',
    keyPoints: ['Short blocks.', 'Same order daily.'],
    diagrams: [{ type: 'table', head: ['Block', 'Minutes (30-min plan)'], rows: [['Warm-up', '5'], ['Technique', '8'], ['Theory / fretboard', '5'], ['Songs', '8'], ['Improvise / create', '4']], caption: 'A 30-minute routine.' }],
    related: ['AS.1.1'],
    links: [PRACTICE, { label: 'Guitar Path', to: '/guitar' }],
  },
  'AS.1.3': {
    more: [
      'Speed comes from movements that are relaxed and efficient, not from forcing the hands faster. If you rush past the tempo where you can play cleanly, you rehearse tension and mistakes, which then become habits. Small tempo increases with many clean repetitions build speed that lasts.',
      'Use the Fretwise Metronome’s speed trainer to raise the tempo automatically after a set number of bars. When mistakes appear, drop back 10–20 BPM, play cleanly again, and finish each session at a tempo you can play perfectly.',
    ], summary: 'Speed building: find the tempo you can play cleanly, raise it 4–5 bpm until mistakes appear, then drop back.', keyPoints: ['Clean before fast.'], related: ['C.2.3'], links: [METRO, { label: 'Speed trainer', to: '/practice' }] },
  'AS.1.4': {
    more: [
      'Chunking works because the brain learns short movements more easily than long ones. Once each chunk is secure, join two together, then three, until the whole passage flows. Practising the joins between chunks is important, since that is where mistakes usually happen.',
      'On guitar, choose a hard passage, split it into chunks of a beat or two, and play each one slowly until it is perfect. Then link chunks in pairs, gradually building to the whole passage before raising the tempo.',
    ], summary: 'Slow practice and chunking: break a passage into small parts, play each perfectly slowly, then join them.', keyPoints: ['Small chunks.'], related: ['AS.1.3'] },
  'AS.1.5': {
    more: [
      'Spaced repetition works because each time you recall something just before forgetting it, the memory becomes stronger and lasts longer. It is ideal for facts such as note names on the fretboard, key signatures, chord formulas and interval names.',
      'Make simple flashcards (paper or an app) for theory you want to remember, and review them daily, moving cards you know well to longer intervals. Fretwise’s Ear Training and fretboard drills work in a similar way, so short daily sessions are better than occasional long ones.',
    ], summary: 'Spaced repetition reviews facts (intervals, notes, chords) at growing intervals for long-term memory.', keyPoints: ['Review just before forgetting.'], related: ['AS.1.12'], links: [{ label: 'Ear-training path', to: '/ear?mode=path' }] },
  'AS.1.6': {
    more: [
      'Recordings reveal problems you cannot hear while playing, such as rushing in difficult passages, uneven picking or unclear chord changes. They also show progress: comparing a recording from today with one from a month ago is encouraging and motivating.',
      'Record a short piece every week with your phone or the Fretwise Looper, listen back with a specific question in mind (timing, tone, dynamics), and write one thing to improve next time.',
    ], summary: 'Record yourself and listen back: timing, tone and mistakes are much clearer than while playing.', keyPoints: ['Listen back critically.'], related: ['AS.1.1'], links: [{ label: 'Looper recording', to: '/looper' }] },
  'AS.1.7': {
    more: [
      'A practice journal can be as simple as a notebook with the date, what you practised, tempos reached and notes on what went well. Over time it shows patterns, such as which exercises help most, and makes it easier to plan the next week.',
      'Set one long-term goal and three short-term goals that lead toward it. Each week, check your progress, adjust the goals if needed, and celebrate small wins.',
    ], summary: 'Set specific goals (“G–C changes at 60 per minute by Friday”) and log practice in a journal.', keyPoints: ['Measurable goals.'], related: ['AS.1.15'] },
  'AS.1.8': {
    more: [
      'Working from the big picture to the details saves time: once you know the form and chords, you can play along with the whole song early, even before every riff is perfect. Then you focus practice on the hardest sections rather than starting from the beginning every time, which is the most common waste of practice time.',
      'On guitar, choose a song, write out its form and chord chart, and play along with the recording using simple strums. Next learn the main riff, then the trickiest section, looping it slowly until it fits, and finally play the whole song through without stopping.',
    ], summary: 'Learn songs efficiently: listen many times, learn the form, then the chords, then the hard parts slowly.', keyPoints: ['Form first.'], related: ['AS.1.9'] },
  'AS.1.9': {
    more: [
      'Transcribing teaches things no book can: how a player phrases, where they breathe, which notes they bend and how they connect chords. It also trains your ear to recognise intervals, chord types and rhythms quickly. Jazz musicians have long learned this way, by copying solos from records note for note.',
      'Start with something short and slow, such as a two-bar melody or a simple riff. Sing it first, then find the notes on the guitar, using a slow-down tool if needed. Write it in tab or notation, then play along with the recording until you match the phrasing as well as the notes.',
    ], summary: 'Transcribe a little regularly: short phrases by ear improve your ear, vocabulary and fretboard knowledge.', keyPoints: ['Short phrases, often.'], related: ['AE.1.11'], links: [{ label: 'Ear training', to: '/ear' }] },
  'AS.1.10': {
    more: [
      'Playing with others teaches you to listen while playing, recover from mistakes without stopping, and fit your part into a groove. Backing tracks are the next best thing when no band is available, and they let you practise any style, key or tempo.',
      'Use the Riffs & Solos jam tracks and the Looper’s drum, bass and keys parts to create backing tracks in different styles. Look for local jam sessions or friends to play with, even informally; a regular jam does more for your timing than many hours alone.',
    ], summary: 'Jam with others and with backing tracks to practise listening, timing and improvising in real situations.', keyPoints: ['Play with others.'], related: ['AN.2.1'], links: [{ label: 'Backing tracks', to: '/solos?tab=jam' }] },
  'AS.1.11': {
    more: [
      'A little nervousness is useful: it sharpens attention. Problems start when it makes your hands shake or your mind go blank. Preparing so thoroughly that you can play your pieces while distracted, and rehearsing in conditions close to the real performance, builds the confidence that overcomes it.',
      'Before a performance, play your set through for friends, record a “mock gig” standing up, and practise recovering from mistakes by carrying on rather than stopping. On the day, breathe slowly, warm up gently and focus on the music rather than on yourself.',
    ], summary: 'Performance skills: practise performing (run songs without stopping), prepare well, breathe and accept small mistakes.', keyPoints: ['Never stop mid-song.'], related: ['AN.2.4'] },
  'AS.1.12': {
    more: [
      'Using several kinds of memory at once makes a piece secure: if your fingers forget, you can rely on knowing the chord progression, visualising the shapes or hearing the melody. Analytical memory is especially strong under pressure, so understand the form and harmony of everything you memorise.',
      'On guitar, memorise a short piece in chunks, then test yourself by starting from different points in the middle, playing it away from the guitar in your head, and saying the chord names aloud.',
    ], summary: 'Memorise music by form, chord function, shapes and sound, not just finger memory.', keyPoints: ['Several kinds of memory.'], related: ['AS.1.5'] },
  'AS.1.13': {
    more: [
      'Exams provide deadlines, external feedback and a recognised qualification, which motivates many players. They also ensure balanced development, because they test sight-reading, ear and technique as well as pieces.',
      'If you choose an exam path, pick a board that suits your style (rock and pop or classical), work through the set pieces and technical requirements, and take a mock exam with a teacher or friend before the real one.',
    ], summary: 'Graded exams (Trinity, RSL Rockschool, ABRSM) give structured goals, repertoire and feedback.', keyPoints: ['Structure and goals.'], related: ['AV.1.5'] },
  'AS.1.14': {
    more: [
      'Most people hear music as one blended sound. Active listening separates it into layers: on one pass you follow only the bass, on the next only the drums, then the rhythm guitar, the chords, the form. Over time you start to hear these layers automatically, which makes learning songs by ear and playing in bands much easier.',
      'Choose a song you know well and listen to it four times, each time focusing on a different element. Write down the form, the instruments, where the guitar changes sound and what the bass does in the chorus. Then pick up the guitar and play along with the part you studied.',
    ], summary: 'Active listening: focus on one element at a time (bass, drums, guitar part, form) when listening to music.', keyPoints: ['One layer at a time.'], related: ['AS.1.9'] },
  'AS.1.15': {
    more: [
      'Plateaus are normal and usually mean that your skills are consolidating before the next jump. They often come after a period of fast progress, when the easy gains have been made and further progress needs more specific work. Repeating the same routine for months can also make practice automatic and less effective.',
      'To break through, change something deliberately: learn a song in a new style, slow down and fix a basic technique, set a new measurable goal, take a lesson, or record yourself and identify one weakness. A short break can also help, as skills often feel easier after a few days away.',
    ], summary: 'Break plateaus by changing material, slowing down, recording yourself, or getting a teacher’s view.', keyPoints: ['Change something.'], related: ['AS.1.7'] },
  'AS.1.16': {
    more: [
      'Hand problems in guitarists usually come from too much tension, too much pressure and long sessions without breaks, rather than from playing itself. Gentle stretches after playing, short breaks and a relaxed technique keep most problems away. Cold hands are stiffer, so warm them before playing in winter.',
      'If you feel pain, numbness or tingling, stop and rest. Pain that continues or returns quickly needs medical advice: playing through pain can turn a small strain into a long-term injury. Using lighter strings and a good setup reduces the force needed to play.',
    ], summary: 'Hand health: warm up, stretch gently, take breaks and stop if pain appears.', keyPoints: ['Pain = stop.'], related: ['AH.2.6'] },
  'AS.1.17': {
    more: [
      '**Advanced** songs add complex rhythms, fast solos, unusual tunings and jazz or classical harmony. The Guitar Path lists song suggestions for each step, chosen to use the skills taught there, so you always have music that matches what you are learning.',
      'Choose songs slightly above your current level: hard enough to stretch you but not so hard that you give up. Learn one song at a time well, rather than many songs partly, and keep a list of songs you can play from memory.',
    ], summary: 'Choose songs that match your level; the Guitar Path lists song suggestions for every step.', keyPoints: ['Right difficulty.'], related: ['AS.1.8'], links: [{ label: 'Guitar Path', to: '/guitar' }] },
  'AS.1.18': {
    more: [
      'Many players combine the two: self-learning for daily practice and songs, and occasional lessons for feedback and direction. Even a few lessons at the start can prevent bad habits in posture, fretting and picking that are hard to undo later.',
      'If you learn alone, record yourself regularly, follow a structured path such as the Fretwise Guitar Path, and ask experienced players for feedback. If you take lessons, prepare questions and practise between them so each lesson moves you forward.',
    ], summary: 'A teacher gives feedback and accountability; self-learning gives freedom. Many players combine both.', keyPoints: ['Feedback matters.'], related: ['AS.1.1'] },
  'AS.1.19': {
    more: [
      'Apps are tools, not replacements for practice: they work best when used for a specific purpose, such as tuning, timing, slowing down a passage or testing your ear. AI tools can suggest exercises, explain theory or generate backing tracks, but your ears and hands still have to do the work.',
      'Fretwise brings several of these tools together: a tuner, a metronome with a speed trainer, ear training, a looper and backing tracks. Choose one tool per session and use it with a clear goal, such as “improve my timing on this riff with the metronome on 2 and 4”.',
    ], summary: 'Practice apps and AI tools help with tuning, tempo, ear training and tab, but cannot replace listening and playing.', keyPoints: ['Tools support practice.'], related: ['AS.1.2'], links: [PRACTICE, { label: 'Tuner', to: '/tuner' }] },
} satisfies DeepeningMap
