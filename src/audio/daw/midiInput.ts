// Live note input for the Studio: a MIDI keyboard through the Web MIDI API, and the computer
// keyboard laid out like a piano (A W S E D F T G Y H U J K = C to C, Z / X = octave down / up).

export type NoteListener = (midi: number, velocity: number, on: boolean) => void

/** Computer keys → semitones above the base C. */
export const KEY_SEMITONES: Record<string, number> = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15 }

export interface MidiStatus {
  supported: boolean
  inputs: string[]
}

let access: MIDIAccess | null = null

/** Connects every MIDI input to `onNote`; returns the device names (empty when none or unsupported). */
export async function connectMidi(onNote: NoteListener, onChange: (s: MidiStatus) => void): Promise<MidiStatus> {
  if (!('requestMIDIAccess' in navigator)) return { supported: false, inputs: [] }
  try {
    access ??= await navigator.requestMIDIAccess()
  } catch {
    return { supported: false, inputs: [] }
  }
  const a = access
  const wire = () => {
    a.inputs.forEach((input) => {
      input.onmidimessage = (e: MIDIMessageEvent) => {
        const d = e.data
        if (!d || d.length < 3) return
        const cmd = d[0] & 0xf0
        if (cmd === 0x90 && d[2] > 0) onNote(d[1], d[2] / 127, true)
        else if (cmd === 0x80 || (cmd === 0x90 && d[2] === 0)) onNote(d[1], 0, false)
      }
    })
    const status = { supported: true, inputs: [...a.inputs.values()].map((i) => i.name ?? 'MIDI input') }
    onChange(status)
    return status
  }
  a.onstatechange = () => wire()
  return wire()
}

export function disconnectMidi() {
  access?.inputs.forEach((input) => {
    input.onmidimessage = null
  })
  if (access) access.onstatechange = null
}
