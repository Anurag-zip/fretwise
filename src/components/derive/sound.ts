// Sounds for the Chords → scales tool and its guide.

import { audio, playNote, strumAt } from '../../audio/engine'
import { voicing } from '../../theory/jam'
import { pcOf } from '../../theory/notes'
import { playable, type ChordInfo } from '../../theory/derive'

/** Plays scale notes up one octave and back down, from the root in the octave above C3. */
export function playScale(notes: string[], gap = 0.22) {
  const t0 = audio().ctx.currentTime + 0.05
  const root = 48 + pcOf(notes[0])
  const up = notes.map((n) => root + ((pcOf(n) - pcOf(notes[0]) + 12) % 12))
  const line = [...up, root + 12, ...[...up].reverse()]
  line.forEach((m, i) => playNote(m, t0 + i * gap))
}

/** Strums chords one after another. */
export function playChords(chords: ChordInfo[], gap = 0.9) {
  const t0 = audio().ctx.currentTime + 0.05
  chords.forEach((c, i) => {
    const v = voicing(playable(c, 4))
    strumAt([v.bass, ...v.chord], t0 + i * gap)
  })
}

/** A melody over chords: each chord strummed for `beatsPerChord` beats, notes at their beat positions. */
export function playPhrase(chords: ChordInfo[], notes: { beat: number; midi: number }[], bpm = 84, beatsPerChord = 4) {
  const t0 = audio().ctx.currentTime + 0.1
  const beat = 60 / bpm
  chords.forEach((c, i) => {
    const v = voicing(playable(c, beatsPerChord))
    strumAt([v.bass, ...v.chord], t0 + i * beatsPerChord * beat, 0.02, 0.22)
  })
  notes.forEach((n) => playNote(n.midi, t0 + n.beat * beat, 0.6))
}
