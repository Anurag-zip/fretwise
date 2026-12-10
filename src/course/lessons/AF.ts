import type { DeepeningMap } from '../explanations'

// Section AF · Songwriting, composition & arranging: deep lessons (merged on top of explanations/AF.ts).

const PROG = { label: 'Sketch progressions', to: '/progressions' }
const LOOP = { label: 'Record your idea in the looper', to: '/looper' }

export default {
  // ── AF.1 Songwriting ────────────────────────────────────────
  'AF.1.1': {
    summary: 'A song combines lyrics, melody, harmony, rhythm and structure around one central idea or feeling. Start small: a title, a hook, a riff or a progression.',
    keyPoints: ['One central idea.', 'Start from any element.'],
    morePractice: ['Write one 4-line verse and one 4-line chorus over I–V–vi–IV this week.'],
    related: ['AF.1.4', 'AF.1.5'],
    links: [PROG, LOOP],
  },
  'AF.1.2': { summary: 'Lyric writing: rhyme (perfect, slant), meter (syllable stresses) and prosody (stressed syllables falling on strong beats and important notes).', keyPoints: ['Rhyme, meter, prosody.'], related: ['AF.2.9'] },
  'AF.1.3': { summary: 'Chord-first writing finds a progression and sings over it; melody-first writing hums a tune and harmonises it later. Both work; melody-first often gives more singable tunes.', keyPoints: ['Two starting points.'], related: ['L.1.22'], links: [PROG] },
  'AF.1.4': { summary: 'A strong chorus has a simple, repeated hook, usually higher and more rhythmic than the verse, often landing on the title.', keyPoints: ['Higher, simpler, repeated.'], related: ['S.1.10'] },
  'AF.1.5': { summary: 'The energy arc of a song builds from intro to final chorus: add layers, raise the melody, increase rhythm density, drop back before the last chorus.', keyPoints: ['Build, release, build.'], related: ['T.3.1', 'U.1.12'] },
  'AF.1.6': { summary: 'Balance contrast and repetition: repeat enough to be memorable, contrast enough (new section, key, rhythm) to keep interest.', keyPoints: ['Repeat and contrast.'], related: ['S.1.8'] },
  'AF.1.7': { summary: 'Writing in a genre means using its typical tempo, harmony, rhythm, instrumentation and form; study several songs first.', keyPoints: ['Learn the conventions.'], related: ['X.1.5'] },
  'AF.1.8': { summary: 'Co-writing splits roles (lyrics, melody, track) and needs open, non-judgmental idea sharing; agree on credits early.', keyPoints: ['Roles and openness.'], related: ['AF.1.1'] },
  'AF.1.9': { summary: 'Reverse-engineering hits: map their structure, progression, melody range and arrangement, then write something new with the same blueprint.', keyPoints: ['Learn the blueprint.'], related: ['AD.1.15'] },

  // ── AF.2 Composition techniques ─────────────────────────────
  'AF.2.1': { summary: 'Developing a motif: repeat, transpose, invert, extend or fragment a short idea to build a whole section.', keyPoints: ['Grow from a cell.'], related: ['S.1.6'] },
  'AF.2.2': { summary: 'Thematic transformation (Liszt) changes a theme’s character (tempo, mode, rhythm) while keeping it recognisable.', keyPoints: ['Same theme, new character.'], related: ['AF.2.3'] },
  'AF.2.3': { summary: 'Variation techniques: ornament the melody, change the harmony, rhythm, mode, register, or texture.', keyPoints: ['Change one thing at a time.'], related: ['T.1.9'] },
  'AF.2.4': { summary: 'Writing bass lines: roots on strong beats, connect with passing notes, lock with the kick drum.', keyPoints: ['Roots + passing notes.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----------0-2-3-|\nE|3---3-2---------|', caption: 'A simple walking bass from G to C (original example).', perBeat: 2, beatsPerBar: 4 }], related: ['V.2.14'] },
  'AF.2.5': { summary: 'Countermelodies move against the main melody (often in contrary motion or filling its gaps).', keyPoints: ['Fill the gaps.'], related: ['U.1.10'] },
  'AF.2.6': { summary: 'Reharmonising a melody: keep the melody, choose new chords where each melody note is a chord tone or tension.', keyPoints: ['New chords, same tune.'], related: ['V.1.12'], links: [PROG] },
  'AF.2.7': { summary: 'Composing in modes: use a vamp, emphasise the colour note and avoid V–I in the relative major.', keyPoints: ['Vamp + colour note.'], related: ['G.1.15'] },
  'AF.2.8': { summary: 'Ostinato-based composition builds a piece over a repeating pattern, changing harmony, melody or texture above it.', keyPoints: ['Repeat, change above.'], related: ['C.4.15'], links: [LOOP] },
  'AF.2.9': { summary: 'Word painting matches music to words: rising melody on "up", dissonance on "pain", a pause on "stop".', keyPoints: ['Music illustrates text.'], related: ['T.2.14'] },
  'AF.2.10': { summary: 'Film-scoring techniques: leitmotifs, ostinatos, pedal points, chromatic mediants and timing to picture.', keyPoints: ['Serve the picture.'], related: ['X.1.18'] },
  'AF.2.11': { summary: 'Composing riffs: start with a rhythm, use a pedal or power chords, repeat with small variations, end with a hook.', keyPoints: ['Rhythm first.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|------3-5-------|\nE|0-0-0-----0-3-0-|', caption: 'A riff idea in E minor pentatonic (original example).', perBeat: 2, beatsPerBar: 4 }], related: ['X.1.2'], links: [LOOP] },
  'AF.2.12': { summary: 'Instrumental guitar pieces need a strong melody, contrast between sections and idiomatic writing (open strings, harmonics, techniques).', keyPoints: ['Melody first.', 'Use the instrument.'], related: ['AF.3.1'] },

  // ── AF.3 Arranging for guitar ───────────────────────────────
  'AF.3.1': { summary: 'Chord-melody arranging puts the melody on top with chords below on one guitar; start with the melody on the top strings and add bass notes on beat 1.', keyPoints: ['Melody on top.'], related: ['N.2.5'] },
  'AF.3.2': { summary: 'Two-guitar arrangements split roles: one rhythm, one lead or arpeggios; use different voicings or a capo so they do not clash.', keyPoints: ['Different roles and registers.'], related: ['U.2.9'] },
  'AF.3.3': { summary: 'Cover arrangements change genre, tempo, key or harmony while keeping the song recognisable.', keyPoints: ['Keep the melody.'], related: ['AD.1.16'] },
  'AF.3.4': { summary: 'Intros set up the song (often from the chorus or riff), outros wind down or fade, and transitions (fills, pickups, builds) connect sections.', keyPoints: ['Set up, connect, finish.'], related: ['T.3.4', 'T.3.7'] },
} satisfies DeepeningMap
