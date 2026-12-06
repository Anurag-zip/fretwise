// Speed trainer: the metronome changes tempo by a fixed step every few bars. Pure functions.

export type TrainerEnd = 'hold' | 'stop' | 'cycle'

export interface SpeedTrainer {
  enabled: boolean
  /** Tempo of the first bars. */
  from: number
  /** Tempo to reach (may be lower than `from` to slow down). */
  to: number
  /** BPM added (or removed) at each change. */
  step: number
  /** Bars played at each tempo. */
  everyBars: number
  /** After reaching `to`: keep going at that tempo, stop, or start again from `from`. */
  end: TrainerEnd
}

export const DEFAULT_TRAINER: SpeedTrainer = { enabled: false, from: 80, to: 120, step: 4, everyBars: 4, end: 'hold' }

/** Number of tempo changes needed to get from `from` to `to`. */
export function trainerSteps(t: SpeedTrainer): number {
  return Math.ceil(Math.abs(t.to - t.from) / Math.max(1, t.step))
}

/**
 * The tempo for bar `bar` (0-based, counted from the start), and whether the run is over
 * (only with end = 'stop': after `everyBars` bars at the target tempo).
 */
export function trainerAt(t: SpeedTrainer, bar: number): { bpm: number; stage: number; done: boolean } {
  const steps = trainerSteps(t)
  const every = Math.max(1, Math.round(t.everyBars))
  let stage = Math.floor(Math.max(0, bar) / every)
  if (t.end === 'cycle') stage %= steps + 1
  const sign = Math.sign(t.to - t.from)
  const bpm = t.from + sign * Math.min(stage * Math.max(1, t.step), Math.abs(t.to - t.from))
  return { bpm, stage: Math.min(stage, steps), done: t.end === 'stop' && stage > steps }
}

/** Bars left until the next tempo change (null once the target is held for good). */
export function barsToNextChange(t: SpeedTrainer, bar: number): number | null {
  const every = Math.max(1, Math.round(t.everyBars))
  const { stage } = trainerAt(t, bar)
  if (t.end === 'hold' && stage >= trainerSteps(t)) return null
  return every - (Math.max(0, bar) % every)
}

/** Total length of one run in bars (until the last tempo has been played for `everyBars` bars). */
export const trainerBars = (t: SpeedTrainer) => (trainerSteps(t) + 1) * Math.max(1, Math.round(t.everyBars))
