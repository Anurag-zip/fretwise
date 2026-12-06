import { useEffect, useRef, useState } from 'react'
import { metronome } from '../../audio/metronome'
import { playSequence } from '../../audio/engine'

/** Play/stop a looping one-bar pattern at the metronome tempo. */
export function useLoop() {
  const [step, setStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const stop = useRef<(() => void) | null>(null)
  useEffect(() => () => stop.current?.(), [])
  const toggle = (slots: number, perBeat: number, onSlot: (i: number, when: number) => AudioScheduledSourceNode[] | void) => {
    if (stop.current) {
      stop.current()
      stop.current = null
      setPlaying(false)
      setStep(null)
      return
    }
    metronome.stop()
    setPlaying(true)
    stop.current = playSequence(Array<null>(slots).fill(null), () => metronome.state.bpm, (i) => setStep(i < 0 ? null : i), perBeat, { countIn: 4, click: true, loop: true, onSchedule: onSlot })
  }
  return { step, playing, toggle }
}
