import { describe, expect, it } from 'vitest'
import { DEFAULT_SESSION, fitTempo, loopIsSet, mixLayers, newTrack, peaks, sessionLoopSeconds } from './session'
import { crushCurve, defaultParams, distortionCurve, EFFECTS, syncedSeconds } from './effects'
import { encodeWav } from './wav'

describe('looper session', () => {
  it('finds a tempo that fits a free recording exactly', () => {
    const a = fitTempo(8, '4/4')
    expect(a).toEqual({ bars: 4, bpm: 120 })
    const b = fitTempo(60, '4/4')
    expect(b.bpm).toBeGreaterThanOrEqual(60)
    expect(b.bpm).toBeLessThanOrEqual(180)
    expect((b.bars * 4 * 60) / b.bpm).toBeCloseTo(60)
    expect(fitTempo(2.1, '3/4').bars).toBe(1)
  })

  it('fixes the loop length once a recording or a part exists', () => {
    const empty = { ...DEFAULT_SESSION }
    expect(loopIsSet(empty)).toBe(false)
    const rec = newTrack('audio', [], 'a')
    expect(loopIsSet({ ...empty, tracks: [rec] })).toBe(false)
    expect(loopIsSet({ ...empty, tracks: [{ ...rec, layers: [new Float32Array(4)] } as typeof rec] })).toBe(true)
    expect(loopIsSet({ ...empty, tracks: [newTrack('drums', [], 'd')] })).toBe(true)
    expect(sessionLoopSeconds({ ...empty, bpm: 120, bars: 4 })).toBe(8)
  })

  it('names new tracks after the ones already there', () => {
    const first = newTrack('audio', [], 'a')
    expect(first.name).toBe('Recording 1')
    expect(newTrack('audio', [first], 'b').name).toBe('Recording 2')
    expect(newTrack('drums', [first], 'c').color).not.toBe(first.color)
    // never a duplicate name, even after deleting a track in the middle
    const tracks = ['a', 'b', 'c'].map((id, i) => ({ ...first, id, name: `Drums ${i + 1}` }))
    expect(newTrack('drums', [tracks[0], tracks[2]], 'd').name).toBe('Drums 4')
  })

  it('makes instrument and percussion tracks from a spec', () => {
    const uke = newTrack({ kind: 'inst', instrument: 'ukulele' }, [], 'u')
    expect(uke).toMatchObject({ kind: 'inst', instrument: 'ukulele', name: 'Ukulele 1', octave: 0 })
    expect(uke.kind === 'inst' && uke.style).toBe('strum-pop')
    const perc = newTrack({ kind: 'drums', drumStyle: 'congas', label: 'Percussion' }, [], 'p')
    expect(perc).toMatchObject({ kind: 'drums', name: 'Percussion 1', groove: { style: 'congas', fill: false } })
  })

  it('mixes overdub layers and draws peaks', () => {
    const mixed = mixLayers([new Float32Array([0.1, 0.2]), new Float32Array([0.3, -0.2])])
    expect([...mixed].map((x) => +x.toFixed(2))).toEqual([0.4, 0])
    expect(peaks(new Float32Array([0, -0.5, 0.2, 0.9]), 2)).toEqual([0.5, 0.8999999761581421])
  })
})

describe('effects', () => {
  it('has default settings inside every control range', () => {
    expect(EFFECTS.length).toBeGreaterThanOrEqual(12)
    for (const e of EFFECTS) {
      const p = defaultParams(e.type)
      for (const k of e.knobs) {
        expect(p[k.id]).toBeGreaterThanOrEqual(k.min)
        expect(p[k.id]).toBeLessThanOrEqual(k.max)
      }
      for (const c of e.choices ?? []) expect(c.options.map((o) => o.value)).toContain(p[c.id])
    }
  })

  it('syncs delay times to the tempo', () => {
    expect(syncedSeconds('1/4', 120)).toBe(0.5)
    expect(syncedSeconds('1/8d', 120)).toBe(0.375)
    expect(syncedSeconds('free', 120)).toBeNull()
  })

  it('builds distortion and bit-crusher curves that stay in range and keep the sign', () => {
    for (const kind of ['overdrive', 'crunch', 'fuzz']) {
      const c = distortionCurve(0.7, kind, 257)
      expect(Math.max(...c)).toBeLessThanOrEqual(1.0001)
      expect(c[0]).toBeLessThan(0)
      expect(c[256]).toBeGreaterThan(0)
      expect(Math.abs(c[128])).toBeLessThan(0.01)
    }
    expect(new Set(crushCurve(3, 1001)).size).toBeLessThanOrEqual(9)
  })
})

describe('WAV export', () => {
  it('writes a valid 16-bit stereo header and samples', () => {
    const wav = encodeWav([new Float32Array([0, 1, -1]), new Float32Array([0.5, 0, 0])], 48000)
    const v = new DataView(wav)
    const text = (at: number) => String.fromCharCode(...new Uint8Array(wav, at, 4))
    expect(text(0)).toBe('RIFF')
    expect(text(8)).toBe('WAVE')
    expect(v.getUint16(22, true)).toBe(2)
    expect(v.getUint32(24, true)).toBe(48000)
    expect(v.getUint32(40, true)).toBe(12)
    expect(v.getInt16(44, true)).toBe(0)
    expect(v.getInt16(46, true)).toBe(Math.round(0.5 * 0x7fff - 0.5))
    expect(v.getInt16(48, true)).toBe(0x7fff)
    expect(v.getInt16(52, true)).toBe(-0x8000)
  })
})
