// How mixer values are written, and the scale of editors drawn in beats.

import { gainToDb } from '../../audio/daw/dsp'
import { beatSeconds, type Project } from '../../audio/daw/project'

/** Pixels per second when a beat is `beatW` pixels wide. */
export const beatScale = (beatW: number, p: Pick<Project, 'bpm'>) => beatW / beatSeconds(p)

export const panText = (pan: number) => (Math.abs(pan) < 0.005 ? 'Centre' : `${Math.round(Math.abs(pan) * 100)}% ${pan < 0 ? 'left' : 'right'}`)

export function dbText(gain: number): string {
  if (gain <= 0.0001) return '−∞ dB'
  const db = gainToDb(gain)
  return `${db > 0.05 ? '+' : db < -0.05 ? '−' : ''}${Math.abs(db).toFixed(1)} dB`
}
