// The instrument browser: every kind of track, grouped, with a line on what each one is for.

import { daw } from '../../audio/daw/engine'
import { INSTRUMENT_MENU } from '../../audio/daw/project'
import Modal from '../Modal'
import TrackIcon from './TrackIcon'

export default function AddTrackDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Add a track">
      <div className="space-y-5">
        {INSTRUMENT_MENU.map((g) => (
          <section key={g.group}>
            <h3 className="mb-1.5 text-sm text-muted">{g.group}</h3>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {g.items.map((it) => (
                <button
                  key={it.kind + it.sound}
                  aria-label={it.name}
                  className="flex items-start gap-3 rounded-lg bg-panel-2 p-3 text-left outline-none transition-colors hover:bg-line focus-visible:ring-2 focus-visible:ring-amber"
                  onClick={() => {
                    daw.addTrack(it.kind, it.sound || undefined)
                    onClose()
                  }}
                >
                  <TrackIcon track={it} size={20} className="mt-0.5 shrink-0 text-cream/70" />
                  <span>
                    <span className="block text-sm font-semibold">{it.name}</span>
                    <span className="block text-xs leading-snug text-muted">{it.about}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Modal>
  )
}
