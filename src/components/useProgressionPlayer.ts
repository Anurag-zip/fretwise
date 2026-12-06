// Loops a chord progression as a strummed backing at the metronome's tempo.

import { useEffect, useRef, useState } from 'react'
import { playSequence, strumAt } from '../audio/engine'
import { metronome } from '../audio/metronome'
import { voicing, type ChordInKey } from '../theory/jam'
import { chordIndexAtBeat } from '../theory/progressions'

export function useProgressionPlayer(chords: ChordInKey[]) {
  const [beat, setBeat] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const stopRef = useRef<(() => void) | null>(null)

  const stop = () => {
    stopRef.current?.()
    stopRef.current = null
    setPlaying(false)
    setBeat(null)
  }

  // stop when the progression changes or the page goes away
  const signature = chords.map((c) => `${c.name}:${c.beats}`).join(' ')
  useEffect(() => () => {
    stopRef.current?.()
    stopRef.current = null
    setPlaying(false)
    setBeat(null)
  }, [signature])

  const play = () => {
    if (!chords.length) return
    metronome.stop()
    const total = chords.reduce((n, c) => n + c.beats, 0)
    const starts = chords.map((_, i) => chords.slice(0, i).reduce((n, c) => n + c.beats, 0))
    stopRef.current = playSequence(
      Array.from({ length: total }, () => null),
      () => metronome.state.bpm,
      (i) => {
        if (i < 0) {
          stopRef.current = null
          setPlaying(false)
          setBeat(null)
        } else setBeat(i)
      },
      1,
      {
        countIn: 4,
        loop: true,
        onSchedule: (i, when) => {
          const ci = chordIndexAtBeat(chords, i)
          const v = voicing(chords[ci])
          const inChord = i - starts[ci]
          // bass on the chord's first beat and every other beat after it, a strum on every beat
          return [...(inChord % 2 === 0 ? strumAt([v.bass], when, 0, 0.5) : []), ...strumAt(v.chord, when + 0.01, 0.012, inChord === 0 ? 0.26 : 0.15)]
        },
      },
    )
    setPlaying(true)
  }

  return { playing, beat, chordIndex: beat === null ? null : chordIndexAtBeat(chords, beat), toggle: () => (playing ? stop() : play()), stop }
}
