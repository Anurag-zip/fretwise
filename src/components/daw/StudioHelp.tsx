import type { ReactNode } from 'react'
import Modal from '../Modal'

const SHORTCUTS: [string[], string][] = [
  [['Space'], 'Play or stop'],
  [['R'], 'Record'],
  [['Home'], 'Go to the start'],
  [['End'], 'Go to the end'],
  [['Ctrl', 'Z'], 'Undo'],
  [['Ctrl', 'Shift', 'Z'], 'Redo'],
  [['Ctrl', 'X'], 'Cut'],
  [['Ctrl', 'C'], 'Copy'],
  [['Ctrl', 'V'], 'Paste at the cursor'],
  [['Ctrl', 'D'], 'Duplicate'],
  [['Ctrl', 'I'], 'Split at the cursor'],
  [['Ctrl', 'L'], 'Silence the selection'],
  [['Ctrl', 'A'], 'Select everything'],
  [['Delete'], 'Delete'],
  [['Ctrl', 'wheel'], 'Zoom the timeline'],
  [['Alt', 'drag'], 'Move without snapping'],
]

const Key = ({ children }: { children: ReactNode }) => <kbd className="rounded border border-line bg-ink px-1.5 py-0.5 font-sans text-xs text-cream">{children}</kbd>

/** How to use the Studio, and its keyboard shortcuts. */
export default function StudioHelp({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Using the Studio">
      <div className="space-y-4 text-sm leading-relaxed text-cream/85">
        <p>
          <b className="text-cream">Record.</b> Arm a track with its round button, then press <Key>R</Key>. One bar of clicks counts you in, and a take can last 30 minutes. Wear headphones so the speakers don't leak into the microphone.
        </p>
        <p>
          <b className="text-cream">Play an instrument.</b> Select its track and use a MIDI keyboard, or the computer keyboard: <Key>A</Key> to <Key>K</Key> are the white keys, <Key>W</Key> <Key>E</Key> <Key>T</Key> <Key>Y</Key> <Key>U</Key> the black ones, <Key>Z</Key> and <Key>X</Key> change octave.
        </p>
        <p>
          <b className="text-cream">Edit.</b> Drag across empty lanes to select a stretch of time on one or more tracks. Drag a clip to move it and its edges to trim it. Audio clips have fade handles in their top corners. Drag along the ruler to set a loop.
        </p>
        <p>
          <b className="text-cream">Save.</b> Songs and recordings are kept in this browser only. Export a WAV of anything you can't afford to lose.
        </p>
      </div>
      <h3 className="mt-6 mb-2 font-semibold">Shortcuts</h3>
      <dl className="grid gap-x-8 sm:grid-cols-2">
        {SHORTCUTS.map(([keys, what]) => (
          <div key={what} className="flex items-center justify-between border-b border-line py-1.5 text-sm">
            <dt className="text-cream/85">{what}</dt>
            <dd className="flex gap-1">
              {keys.map((k) => (
                <Key key={k}>{k}</Key>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Modal>
  )
}
