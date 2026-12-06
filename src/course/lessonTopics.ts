// Where each hand-written lesson (curriculum.ts) appears in the Music Theory syllabus.
// Edit freely: key = lesson id, value = syllabus topic id. The lesson is shown
// in a "Lesson" card on that topic's page.

import { ALL_LESSONS } from './curriculum'

export const LESSON_TOPICS: Record<string, string> = {
  // Foundations
  'musical-alphabet': 'B.1.1', // The musical alphabet (A–G)
  'half-whole-steps': 'B.1.5', // Half steps & whole steps
  'fretboard-notes': 'AI.1.1', // Note names on the fretboard
  'tab-and-diagrams': 'B.2.18', // Tablature (tab)
  'rhythm-basics': 'C.1.1', // Whole, half, quarter, eighth & sixteenth notes
  // Intervals
  intervals: 'E.1.1', // What is an interval
  'interval-shapes': 'E.2.2', // Interval shapes on the guitar fretboard
  // Scales
  'major-scale': 'F.2.1', // Major scale (Ionian)
  'natural-minor': 'F.2.2', // Natural minor scale (Aeolian)
  pentatonic: 'F.3.2', // Minor pentatonic scale
  'blues-scale': 'F.3.3', // Blues scale
  'harmonic-melodic-minor': 'F.2.3', // Harmonic minor scale
  // Harmony
  triads: 'I.1.2', // Root, third & fifth
  'diatonic-chords': 'I.2.1', // Diatonic triads in major
  'circle-of-fifths': 'H.1.5', // Circle of fifths
  'seventh-chords': 'J.1.11', // Diatonic seventh chords in major & minor
  progressions: 'M.2.1', // I–IV–V–I
  cadences: 'M.1.1', // Cadence (concept)
  // Modes
  'modes-intro': 'F.6.1', // Modes as rotations of a parent scale
  'using-modes': 'G.1.11', // Modal vamps & modal chord progressions
  'minor-modes': 'G.1.2', // Dorian mode
  // Fretboard systems
  caged: 'AI.1.9', // CAGED system
  'three-nps': 'AI.1.12', // 3-notes-per-string system
  arpeggios: 'AI.1.17', // Arpeggio shapes
  // Advanced harmony
  'extended-chords': 'J.3.1', // 9th chords
  'secondary-dominants': 'Q.1.1', // Secondary dominants
  'modal-interchange': 'Q.2.1', // Modal interchange / borrowed chords
  'tritone-sub': 'Q.1.5', // Tritone substitution
  'symmetric-scales': 'F.4.2', // Whole-tone scale
  // Musicianship
  'ear-training': 'AE.1.2', // Interval recognition
  technique: 'AL.1.2', // Alternate picking
  'practice-routine': 'AS.1.2', // Designing a practice routine
}

/** Hand-written lessons attached to a topic. */
export const lessonsForTopic = (topicId: string) => ALL_LESSONS.filter((l) => LESSON_TOPICS[l.id] === topicId)
