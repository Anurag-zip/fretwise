import type { DeepeningMap } from '../explanations'

// Section AE · Ear training & aural skills: deep lessons (merged on top of explanations/AE.ts).

const ear = (mode: string, label: string) => ({ label, to: `/ear?mode=${mode}` })

export default {
  'AE.1.1': {
    summary: 'Pitch matching means singing or playing back a note you hear. It is the first ear skill: hear, sing, find it on the guitar.',
    keyPoints: ['Hear → sing → play.'],
    morePractice: ['Play a random note, sing it, then check with the tuner. Then sing a note and find it on the guitar.'],
    related: ['AE.1.2', 'AE.1.18'],
    links: [{ label: 'Check your sung pitch with the tuner', to: '/tuner' }],
  },
  'AE.1.2': { summary: 'Interval recognition: identify the distance between two notes by ear, using reference songs first and then the interval’s own colour.', keyPoints: ['Reference songs.', 'Up, down, together.'], related: ['E.2.1'], links: [ear('intervals', 'Interval trainer')] },
  'AE.1.3': { summary: 'Chord-quality recognition: tell major (bright), minor (dark), diminished (tense), augmented (unresolved) and seventh chords apart by ear.', keyPoints: ['Major/minor first, then dim/aug, then 7ths.'], related: ['I.1.3', 'J.1.1'], links: [ear('chords', 'Chord-quality trainer')] },
  'AE.1.4': { summary: 'Scale and mode recognition: hear the characteristic note of each mode against a drone (Dorian’s 6, Lydian’s ♯4).', keyPoints: ['Listen for the colour note.'], related: ['G.1.10'], links: [{ label: 'Compare modes on the fretboard', to: '/scales' }] },
  'AE.1.5': { summary: 'Functional ear training recognises chords by their role in the key (I, IV, V, vi) rather than their absolute names.', keyPoints: ['Hear functions.'], related: ['L.1.1', 'AE.1.6'], links: [ear('path', 'Guided ear path')] },
  'AE.1.6': { summary: 'Hearing scale degrees against the tonic: each degree has a feel (7 pulls up, 5 is stable, 4 leans down). Hold a drone and sing degrees over it.', keyPoints: ['Degrees have feelings.'], related: ['F.6.8', 'B.1.10'], links: [ear('path', 'Scale-degree training')] },
  'AE.1.7': { summary: 'Melodic dictation: hear a melody and write it down (rhythm first, then pitches, using scale degrees).', keyPoints: ['Rhythm, then pitch.'], related: ['AE.1.11'] },
  'AE.1.8': { summary: 'Harmonic dictation: identify the bass line and chord qualities of a progression, then label with numerals.', keyPoints: ['Bass first.'], related: ['AE.1.10', 'AE.1.5'] },
  'AE.1.9': { summary: 'Rhythmic dictation: hear a rhythm and notate it, counting subdivisions.', keyPoints: ['Count the subdivisions.'], related: ['C.4.2', 'AE.1.19'] },
  'AE.1.10': { summary: 'Hearing bass lines: the bass tells you the chord roots and inversions; focus low and hum the bass.', keyPoints: ['Hum the bass.'], related: ['AE.1.8'] },
  'AE.1.11': { summary: 'Transcribing songs: find the key, the bass, the chords, then the melody; slow the audio down if needed.', keyPoints: ['Key → bass → chords → melody.'], related: ['AD.1.10'] },
  'AE.1.12': { summary: 'Learning solos by ear: loop short sections, sing them, find them on the guitar, then copy the phrasing (bends, vibrato, timing).', keyPoints: ['Loop, sing, find, copy.'], related: ['AE.1.11', 'AG.1.17'], links: [{ label: 'Example solos', to: '/solos?tab=library' }] },
  'AE.1.13': { summary: 'Recognising inversions and voicings: listen to which note is in the bass and how close or spread the chord is.', keyPoints: ['Bass note decides inversion.'], related: ['I.1.10'] },
  'AE.1.14': { summary: 'Hearing modulations: notice when the "home" note changes; sing the old tonic and hear if it still feels like home.', keyPoints: ['Has home moved?'], related: ['R.1.1'] },
  'AE.1.15': { summary: 'Absolute (perfect) pitch is naming notes without a reference; it is rare and mostly develops in early childhood, but adults can improve pitch memory with practice.', keyPoints: ['Rare.', 'Relative pitch is more useful.'], related: ['A.4.5'] },
  'AE.1.16': { summary: 'Audiation (Edwin Gordon) is hearing and understanding music in your head without sound, the basis of musical thinking.', keyPoints: ['Inner hearing.'], related: ['AE.1.18'] },
  'AE.1.17': { summary: 'Ear-training tools: interval, chord and scale-degree drills; this app has a guided path plus interval, chord and fretboard drills.', keyPoints: ['Daily short drills.'], related: ['AE.1.2'], links: [ear('path', 'Guided ear path'), ear('fretboard', 'Fretboard note game')] },
  'AE.1.18': { summary: 'Sight-singing reads and sings notation using solfège or sargam syllables.', keyPoints: ['Read and sing.'], related: ['B.1.10', 'B.1.11'] },
  'AE.1.19': { summary: 'Rhythm reading and clapping builds reading fluency: count aloud, clap, and keep going after mistakes.', keyPoints: ['Count out loud.'], diagrams: [{ type: 'rhythm', grid: 'x-xxx-x-x--xx-x-', caption: 'Clap this rhythm counting 1 e & a.' }], related: ['B.3.4'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AE.1.20': { summary: 'Identifying instruments and timbres: recognise instruments by attack, sustain and tone colour.', keyPoints: ['Attack and colour.'], related: ['A.4.1'] },
  'AE.1.21': { summary: 'Critical listening for mixes: judge balance, panning, EQ, reverb and dynamics; compare with reference tracks.', keyPoints: ['Balance, space, tone.'], related: ['U.2.6'] },
} satisfies DeepeningMap
