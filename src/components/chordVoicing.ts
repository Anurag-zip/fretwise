// Chord shapes from the chord library (@tombatossals/chords-db) for any root and chord type.

import guitarDb from '@tombatossals/chords-db/lib/guitar.json'
import type { Voicing } from './ChordDiagram'
import { pcOf } from '../theory/notes'

interface DbChord {
  key: string
  suffix: string
  positions: Voicing[]
}

const db = guitarDb as unknown as { chords: Record<string, DbChord[]> }

/** The library's key names, by pitch class. */
const DB_KEYS = ['C', 'Csharp', 'D', 'Eb', 'E', 'F', 'Fsharp', 'G', 'Ab', 'A', 'Bb', 'B']

/** All voicings of a chord (root spelled any way, type = a CHORD_TYPES suffix); empty if unknown. */
export function voicingsFor(root: string, suffix: string): Voicing[] {
  const list = db.chords[DB_KEYS[pcOf(root)]] ?? []
  return list.find((c) => c.suffix === suffix)?.positions ?? []
}

/** The easiest voicing: the one played lowest on the neck. */
export function firstVoicing(root: string, suffix: string): Voicing | undefined {
  const all = voicingsFor(root, suffix)
  return [...all].sort((a, b) => a.baseFret - b.baseFret)[0]
}
