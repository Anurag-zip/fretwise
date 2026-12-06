// Monophonic pitch detection (YIN algorithm) for the tuner.

/**
 * Returns the detected fundamental frequency in Hz, or null if the signal is
 * too quiet or not periodic enough.
 */
export function detectPitch(buf: Float32Array, sampleRate: number, threshold = 0.12): { freq: number; clarity: number } | null {
  // level gate
  let rms = 0
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i]
  rms = Math.sqrt(rms / buf.length)
  if (rms < 0.008) return null

  const half = Math.floor(buf.length / 2)
  const minTau = Math.floor(sampleRate / 1400) // highest pitch ~1400 Hz
  const maxTau = Math.min(half - 1, Math.floor(sampleRate / 38)) // lowest ~38 Hz (bass E1 = 41 Hz)
  const diff = new Float32Array(maxTau + 1)

  // difference function
  for (let tau = 1; tau <= maxTau; tau++) {
    let sum = 0
    for (let i = 0; i < half; i++) {
      const d = buf[i] - buf[i + tau]
      sum += d * d
    }
    diff[tau] = sum
  }
  // cumulative mean normalised difference
  const cmnd = new Float32Array(maxTau + 1)
  cmnd[0] = 1
  let running = 0
  for (let tau = 1; tau <= maxTau; tau++) {
    running += diff[tau]
    cmnd[tau] = running === 0 ? 1 : (diff[tau] * tau) / running
  }
  // absolute threshold
  let tau = -1
  for (let t = Math.max(2, minTau); t <= maxTau; t++) {
    if (cmnd[t] < threshold) {
      while (t + 1 <= maxTau && cmnd[t + 1] < cmnd[t]) t++
      tau = t
      break
    }
  }
  if (tau < 0) return null
  // parabolic interpolation for sub-sample accuracy
  const x0 = tau > 1 ? cmnd[tau - 1] : cmnd[tau]
  const x2 = tau + 1 <= maxTau ? cmnd[tau + 1] : cmnd[tau]
  const denom = 2 * (2 * cmnd[tau] - x2 - x0)
  const better = denom !== 0 ? tau + (x2 - x0) / denom : tau
  return { freq: sampleRate / better, clarity: 1 - cmnd[tau] }
}

/** Cents between a frequency and a target frequency. */
export const centsOff = (freq: number, target: number) => 1200 * Math.log2(freq / target)
