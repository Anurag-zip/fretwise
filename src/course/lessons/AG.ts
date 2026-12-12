import type { DeepeningMap } from '../explanations'

// Section AG · Improvisation: deep lessons (merged on top of explanations/AG.ts).

const JAM = { label: 'Improvise over a backing track', to: '/solos?tab=jam' }
const GUIDE = { label: 'Soloing guide', to: '/solos?tab=guide' }

export default {
  'AG.1.1': {
    more: [
      'Every musical tradition that improvises also teaches a shared vocabulary first. Blues players learn a stock of licks and turnarounds, jazz players learn bebop phrases and the chord changes of standards, and Indian musicians learn the characteristic phrases of each raga. Improvisation is what happens when that vocabulary becomes fluent enough to rearrange on the spot, in the same way that you build new sentences from words you already know.',
      'Start small and safe: one scale, one backing chord, a slow tempo, and the rule that you may only play four notes before you rest. Record a few minutes, listen back and keep the one phrase you liked best. That phrase is the first entry in your own vocabulary, and repeating this loop every day is how improvisers are made.',
    ],
    summary: 'Improvisation is composing in real time, drawing on vocabulary (scales, licks), listening and feel. Everyone can start with a few notes and simple rhythms.',
    keyPoints: ['Real-time composing.', 'Start simple.'],
    related: ['AG.1.2', 'AG.1.6'],
    links: [JAM, GUIDE],
  },
  'AG.1.2': {
    more: [
      'The pentatonic scale avoids the two notes that most often clash with chords (the 4th and 7th of the major scale), which is why beginners can play it over a whole song without hitting a sour note. The same five shapes cover the whole neck, and the minor pentatonic shapes double as the major pentatonic of the relative major: A minor pentatonic and C major pentatonic share every note.',
      'On guitar, learn box 1 of A minor pentatonic at the 5th fret and improvise over a slow A minor groove. Then move the same box down three frets so it starts at the 2nd fret: it now sounds as A major pentatonic, brighter and sweeter. Hearing the same fingers produce two moods is the first big lesson of scale choice.',
    ], summary: 'Pentatonic improvisation: five notes, no "wrong" notes over the right chords. Start with box 1, then connect boxes.', keyPoints: ['Box 1 first.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'A', box: 0, caption: 'A minor pentatonic, box 1.' }], related: ['F.3.2'], links: [JAM] },
  'AG.1.3': {
    more: [
      'Scales tell you which notes are allowed; chord tones tell you which notes are strongest at each moment. A line that wanders freely between chord changes but lands on the 3rd of the new chord as it arrives sounds deliberate, as if it knew where it was going. Jazz players call these landing points “guide tones”, and the 3rds and 7ths are the most telling because they define the chord’s quality.',
      'On guitar, play a slow progression such as C–Am–F–G and find the 3rd of each chord near one position (E, C, A, B). Improvise freely, but aim to arrive on that note on beat one of each new chord. Once that feels natural, aim for the 7ths too.',
    ], summary: 'Target-note soloing aims for chord tones (especially 3rds) on strong beats as the chords change.', keyPoints: ['Land on chord tones.'], related: ['S.1.11'], links: [{ label: 'See chord tones per chord', to: '/derive' }] },
  'AG.1.4': {
    more: [
      'The two approaches feel different under the fingers. Over fast changes, as in “Giant Steps” or a bebop blues, the player has to think chord by chord, and lines are built to connect one chord’s notes to the next. Over a modal vamp the harmony barely moves, so the interest comes from melody, rhythm, tone colour and how the player leans on the mode’s character note.',
      'Most real music sits between the two. A rock solo over a i–♭VII–♭VI progression can stay in one scale but still nod to each chord, and a jazz player over a long dominant vamp may treat it modally. Practise both: one session over a ii–V–I with chord tones, one over a one-chord Dorian vamp with a single scale.',
    ], summary: 'Playing the changes follows each chord; modal playing uses one scale over a static vamp. Jazz standards need the first, modal jams the second.', keyPoints: ['Changes vs mode.'], related: ['V.1.15', 'G.1.11'] },
  'AG.1.5': {
    more: [
      'Call and response runs through work songs, gospel, blues and big-band jazz, where a soloist and a horn section answer each other. In a solo, you can play both parts yourself: a short phrase, then a reply that echoes its rhythm but changes its ending, or a high phrase answered by a low one.',
      'On guitar, play a two-bar phrase in A minor pentatonic, rest, then answer it in the next two bars. Try three types of answer: an exact repeat, a repeat with a new ending, and a contrasting phrase in a different register. Then practise it with a friend or the looper, trading two-bar phrases.',
    ], summary: 'Call and response in solos: play a phrase, then answer it, like a conversation.', keyPoints: ['Phrase and answer.'], related: ['S.1.9'] },
  'AG.1.6': {
    more: [
      'Singers have to breathe, so vocal melodies naturally fall into phrases with gaps. Guitarists can play continuously, which is why many beginner solos sound like an unbroken stream of notes. Leaving space makes each phrase stand out and gives the band room to respond, and changing where phrases start (on beat 1, on the “and” of 2, just before the bar line) keeps the solo unpredictable.',
      'Practise by setting rules: play only one-bar phrases followed by one bar of silence, or start every phrase on a different beat. Then vary note lengths deliberately, mixing long held notes with short bursts. Recording yourself is the fastest way to hear whether your solo breathes.',
    ], summary: 'Phrasing: leave space, vary note lengths, start phrases on different beats, and breathe between phrases.', keyPoints: ['Space is music.'], related: ['AG.1.20'] },
  'AG.1.7': {
    more: [
      'Sonny Rollins’ solo on “Blue 7” is a famous example studied for its motivic development: he takes a small idea and keeps returning to it, transforming it as the solo goes on. Many rock solos do the same with a bend or short riff that keeps coming back in new forms, which is why they are easy to hum afterwards.',
      'On guitar, choose a three- or four-note motif and improvise for a full chorus using only that motif and its variations: move it up a step, change its rhythm, add a note, play it an octave higher. Restricting yourself this way forces creativity and gives the solo a clear identity.',
    ], summary: 'Motivic improvisation develops a short idea through the solo instead of stringing unrelated licks.', keyPoints: ['Develop one idea.'], related: ['S.1.6'] },
  'AG.1.8': {
    more: [
      'Musical sentences end in different ways just as spoken sentences do. A phrase that stops on the 5th or 2nd feels like a question; a phrase that ends on the root feels like a full stop. Pairing them gives a solo a natural sense of conversation and makes the resolutions feel earned.',
      'On guitar, over a I–IV–V–I progression, play a two-bar phrase ending on the 5th or 2nd, then a two-bar answer that ends on the root. Repeat with different questions and answers, keeping the rhythm of each pair similar so they sound related.',
    ], summary: 'Question-and-answer phrases: the question ends on an unstable note, the answer resolves to a stable one.', keyPoints: ['Unstable → stable.'], related: ['S.2.2'] },
  'AG.1.9': {
    more: [
      'Tension is what makes music move forward, and release is what makes it satisfying. A solo that never leaves the chord tones sounds safe but flat; one that never resolves sounds aimless. The most powerful moments in great solos are often a held bend or a repeated note that builds tension for a whole bar before finally resolving.',
      'On guitar, try three tension tools: hold a bend just under pitch before releasing it to the target note, repeat a high note faster and faster, or play a phrase a semitone off before slipping back. In each case resolve clearly to a chord tone on a strong beat.',
    ], summary: 'Tension and release: use outside notes, bends, repetition or rhythmic density to build tension, then resolve to chord tones.', keyPoints: ['Build, then resolve.'], related: ['L.1.5'] },
  'AG.1.10': {
    more: [
      'Two guitarists playing the same notes can sound completely different because of touch. Dynamics shape the overall energy, while articulation shapes each note: a gentle slide, a sharp staccato stab, a slow vibrato, a hard accent. These details are a large part of a player’s recognisable voice.',
      'On guitar, play the same simple phrase five ways: very soft, very loud, all staccato, all legato with slides, and with a wide vibrato on the last note. Then improvise a solo where each phrase uses a different articulation, and turn the volume knob or vary your picking strength to build dynamics.',
    ], summary: 'Dynamics and articulation in solos: vary picking strength, use legato and staccato, palm mutes and accents.', keyPoints: ['Loud/soft, smooth/short.'], related: ['D.1.1', 'D.2.2'] },
  'AG.1.11': {
    more: [
      'Like a story, a good solo has a beginning, middle and end. Starting at full intensity leaves nowhere to go, so many great soloists begin low and sparse, introducing a motif, then build register, density and rhythmic energy toward a peak before winding down or landing on a final statement.',
      'On guitar, plan a three-chorus solo: chorus 1 low and sparse, chorus 2 higher with more notes and bends, chorus 3 reaching the highest point and then resolving. Sketch the shape as a line on paper before you play, then check whether your recording follows it.',
    ], summary: 'A solo with a story arc starts sparse and low, builds intensity and range, peaks, then resolves.', keyPoints: ['Start low, build, peak.'], related: ['S.1.13'] },
  'AG.1.12': {
    more: [
      'Arpeggios are the clearest way to show which chord is sounding, because they contain only chord tones. Jazz players connect them smoothly by moving to the nearest note of the next chord, and fusion and neo-classical players use sweeping arpeggio shapes for speed and drama.',
      'On guitar, learn the arpeggios of a ii–V–I in one position (Dm7, G7, Cmaj7) and play them in eighth notes, changing arpeggio exactly when the chord changes. Then connect them by starting each arpeggio on the note nearest to where the last one ended.',
    ], summary: 'Arpeggios over changes outline each chord’s notes, making the harmony audible in a single line.', keyPoints: ['Outline the chord.'], related: ['V.2.4'], links: [{ label: 'Arpeggio practice', to: '/practice' }] },
  'AG.1.13': {
    more: [
      'Superimposition works because extended chords contain smaller chords inside them. Cmaj9 contains an Em7 (E G B D), so playing an Em7 arpeggio over a C chord highlights the 3rd, 5th, 7th and 9th without ever stating the root. Jazz and fusion players use this to get rich, modern sounds from simple shapes they already know.',
      'On guitar, over a C major vamp try Em7 and G triad arpeggios; over an A minor vamp try C major and Em arpeggios. Listen to how each colour changes the mood, then build short lines that mix the superimposed arpeggio with the plain chord tones.',
    ], summary: 'Superimposition plays an arpeggio or scale from another root over a chord to produce extensions (e.g. Em7 arpeggio over Cmaj7 = Cmaj9).', keyPoints: ['Other root, new colour.'], related: ['V.2.8'] },
  'AG.1.14': {
    more: [
      'Outside playing is common in modern jazz, from John Coltrane and McCoy Tyner to guitarists such as John Scofield, who often shifts a blues phrase a semitone away and then back. The ear accepts it when the line has a strong shape and a clear return; random wrong notes without a plan simply sound like mistakes.',
      'On guitar, play a short pentatonic phrase, repeat it one fret higher, then play it in its original place to resolve. Keep the rhythm identical so the listener hears it as the same idea moved out and back, and resolve on a strong beat.',
    ], summary: 'Outside playing deliberately leaves the key (side-slipping, chromatic patterns) and then returns.', keyPoints: ['Leave and return.'], related: ['V.2.7'] },
  'AG.1.15': {
    more: [
      'George Benson’s scat singing in unison with his guitar lines is the best-known example, and many teachers ask students to sing a phrase before playing it. If you can sing a line, you have truly heard it; if you cannot, your fingers are probably playing a memorised shape rather than an idea.',
      'On guitar, play a slow backing chord, sing a short phrase, then find it on the fretboard. Then do the reverse: play a phrase and sing it back. Even humming quietly while you play will make your solos more melodic and help you recognise intervals by ear.',
    ], summary: 'Sing what you play: singing lines while playing them connects ear and hands, making solos more melodic.', keyPoints: ['Voice guides fingers.'], related: ['AE.1.16'] },
  'AG.1.16': {
    more: [
      'Backing tracks are a practice tool, not just a way to have fun. They expose weak spots quickly: if you only feel comfortable in one key or at one tempo, the track will show it. Choosing tracks that change style or key forces you to adapt your vocabulary rather than repeating the same licks.',
      'Use the Riffs & Solos jam tracks and the Looper to set up grooves in different styles and keys. Record a few minutes, listen back, and pick one specific thing to improve next time, such as starting phrases off the beat or using more space.',
    ], summary: 'Backing tracks let you practise soloing in context; choose tracks in different keys, tempos and styles.', keyPoints: ['Practise in context.'], related: ['AG.1.2'], links: [JAM, { label: 'Build your own track in the looper', to: '/looper' }] },
  'AG.1.17': {
    more: [
      'Learning licks from players you admire is how most improvisers start; the goal is to understand what makes them work and then make them your own. Changing a lick’s rhythm, ending or starting note is the bridge between copying and creating.',
      'On guitar, learn one lick a week from the Riffs & Solos library. Play it in three keys and two positions, then make three variations. Use it in a solo over a backing track until it comes out naturally without thinking.',
    ], summary: 'Building lick vocabulary: learn licks, play them in all keys and positions, change their rhythm and endings, and use them in context.', keyPoints: ['Learn, transpose, vary.'], related: ['V.2.10'], links: [{ label: 'Lick library (every key and position)', to: '/solos?tab=library' }] },
  'AG.1.18': {
    more: [
      'Free improvisation emerged in the 1960s, influenced by free jazz and avant-garde classical music. British guitarist Derek Bailey explored extended techniques and non-tonal sounds, and groups such as AMM built entire performances around listening and reacting.',
      'On guitar, try a short free improvisation with another player or with your own recorded loop. Use unusual sounds (scrapes, harmonics, muted notes) and focus on responding to what you hear rather than playing in a key.',
    ], summary: 'Free improvisation has no predetermined key, form or meter; it relies on listening and reacting.', keyPoints: ['No rules, deep listening.'], related: ['V.2.16'] },
  'AG.1.19': {
    more: [
      'Modal improvisation means making the character note audible: a Dorian solo that never plays the natural 6th sounds like ordinary minor pentatonic, and a Lydian solo without the ♯4 sounds like plain major. Lean on the character note on strong beats and on long notes so the colour is unmistakable.',
      'On guitar, set up a one-chord vamp for each mode (Am for Dorian, G for Mixolydian, F for Lydian, E for Phrygian) and improvise using a scale shape for that mode, emphasising its character note. Record and compare the moods.',
    ], summary: 'Improvising with modes: emphasise each mode’s colour note over a matching vamp.', keyPoints: ['Colour notes.'], related: ['G.1.10'], links: [{ label: 'Modes on the fretboard', to: '/scales?scale=dorian&root=A' }] },
  'AG.1.20': {
    more: [
      'Rhythm is often more memorable than pitch: many famous riffs and phrases can be recognised from their rhythm alone. Restricting yourself to a few notes forces you to explore syncopation, repetition, rests and note length, which are the elements that make phrases groove.',
      'On guitar, choose three notes (for example A, C and D) and improvise for two minutes using only those notes over a backing track. Then try one note only, varying rhythm, dynamics and articulation. These exercises build rhythmic confidence for every later solo.',
    ], summary: 'Rhythmic improvisation: keep the same few notes and change only the rhythm; it proves how much rhythm matters.', keyPoints: ['Same notes, new rhythm.'], diagrams: [{ type: 'rhythm', grid: 'x--x--x-x-x---x-', caption: 'Try your three favourite notes on this rhythm, then make up new rhythms.' }], related: ['C.4.12'] },
  'AG.1.21': {
    more: [
      'In Indian classical music, the alap introduces a raga slowly, revealing its notes, characteristic phrases and mood before any rhythm or percussion enters. Slide guitarists such as Debashish Bhattacharya and players of the Indian slide guitar adapted these techniques to the instrument.',
      'On guitar, set a drone on D (or tune to an open tuning), choose a raga scale, and explore it slowly, starting from Sa and adding one note at a time. Use slides and gentle bends to connect notes, and let silence and the drone fill the space.',
    ], summary: 'Indian-style improvisation on guitar: start with a slow alap over a drone, unfolding the raga note by note with slides, then add pulse.', keyPoints: ['Slow unfolding over a drone.'], related: ['AA.4.1', 'AA.6.5'] },
} satisfies DeepeningMap
