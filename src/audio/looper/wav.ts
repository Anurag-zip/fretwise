// 16-bit PCM WAV encoding, for exporting a loop.

/** Encodes channels of samples (−1…1) as a 16-bit PCM WAV file. */
export function encodeWav(channels: Float32Array[], sampleRate: number): ArrayBuffer {
  const n = channels.length
  const frames = channels[0]?.length ?? 0
  const bytes = frames * n * 2
  const buf = new ArrayBuffer(44 + bytes)
  const v = new DataView(buf)
  const text = (at: number, s: string) => [...s].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  v.setUint32(4, 36 + bytes, true)
  text(8, 'WAVE')
  text(12, 'fmt ')
  v.setUint32(16, 16, true) // fmt chunk size
  v.setUint16(20, 1, true) // PCM
  v.setUint16(22, n, true)
  v.setUint32(24, sampleRate, true)
  v.setUint32(28, sampleRate * n * 2, true) // byte rate
  v.setUint16(32, n * 2, true) // block align
  v.setUint16(34, 16, true) // bits per sample
  text(36, 'data')
  v.setUint32(40, bytes, true)
  let at = 44
  for (let f = 0; f < frames; f++)
    for (let c = 0; c < n; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][f]))
      v.setInt16(at, s < 0 ? s * 0x8000 : s * 0x7fff, true)
      at += 2
    }
  return buf
}
