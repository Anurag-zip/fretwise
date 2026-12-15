import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { daw } from '../audio/daw/engine'
import { KEY_SEMITONES } from '../audio/daw/midiInput'
import { projectEnd } from '../audio/daw/project'
import { useAuth } from '../lib/auth'
import AddTrackDialog from '../components/daw/AddTrackDialog'
import EditorDock from '../components/daw/EditorDock'
import StartScreen from '../components/daw/StartScreen'
import StudioHelp from '../components/daw/StudioHelp'
import Timeline from '../components/daw/Timeline'
import Toolbar from '../components/daw/Toolbar'
import { dragPointer, typing, useDaw, useWidth } from '../components/daw/hooks'

const DOCK_KEY = 'fretwise-daw-dock'
/** Height of the dock when only its tabs show, and the room the bars and the timeline always keep. */
const DOCK_BAR = 41
const KEEP = 400
const isAudio = (f: File) => f.type.startsWith('audio/') || /\.(wav|mp3|ogg|oga|flac|m4a|aac|webm|opus)$/i.test(f.name)

/**
 * The Studio: a multitrack recorder and editor that fills the window. Transport on top, the
 * arrangement in the middle, and a resizable dock with the editor for whatever is selected.
 */
export default function Studio() {
  const s = useDaw()
  const { user } = useAuth()
  const [pps, setPps] = useState(48)
  const [adding, setAdding] = useState(false)
  const [help, setHelp] = useState(false)
  const [drag, setDrag] = useState(false)
  const [dock, setDock] = useState(() => Number(localStorage.getItem(DOCK_KEY)) || 350)
  const [open, setOpen] = useState(true)
  const box = useRef<HTMLDivElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const width = useWidth(box, 1200)

  useEffect(() => {
    void daw.setUser(user?.uid ?? null)
  }, [user?.uid])
  useEffect(() => () => daw.stop(), [])
  useShortcuts()

  const importFiles = (files: Iterable<File>, trackId?: string) => {
    for (const f of files) if (isAudio(f)) void daw.importFile(f, trackId)
  }
  const pickFiles = () => file.current?.click()

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDrag(false)
    const lane = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-track]')
    const track = s.project.tracks.find((t) => t.id === lane?.dataset.track && t.kind === 'audio')
    importFiles(e.dataTransfer.files, track?.id)
  }

  const resizeDock = (e: React.PointerEvent) => {
    e.preventDefault()
    let h = dock
    dragPointer(
      e,
      (_dx, dy) => {
        h = Math.max(200, Math.min(window.innerHeight - KEEP, dock - dy))
        setDock(h)
      },
      () => localStorage.setItem(DOCK_KEY, String(Math.round(h))),
    )
  }

  return (
    <div
      ref={box}
      className="relative flex min-h-0 flex-1 flex-col"
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return
        e.preventDefault()
        setDrag(true)
      }}
      onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setDrag(false)}
      onDrop={onDrop}
    >
      <h1 className="sr-only">Studio</h1>
      <Toolbar s={s} pps={pps} setPps={setPps} viewWidth={width} onImport={pickFiles} onAddTrack={() => setAdding(true)} onHelp={() => setHelp(true)} />

      {s.loading ? (
        <p className="grid flex-1 place-items-center text-muted">Opening your song…</p>
      ) : s.project.tracks.length === 0 ? (
        <StartScreen onAddTrack={() => setAdding(true)} onImport={pickFiles} />
      ) : (
        <>
          <div className="h-[52vh] shrink-0 lg:h-auto lg:min-h-0 lg:flex-1 lg:shrink">
            <Timeline s={s} pps={pps} setPps={setPps} onAddTrack={() => setAdding(true)} />
          </div>
          <div className="relative shrink-0 border-t border-black bg-panel lg:h-(--dock)" style={{ '--dock': open ? `min(${dock}px, 100dvh - ${KEEP}px)` : `${DOCK_BAR}px` } as CSSProperties}>
            {open && <div className="absolute inset-x-0 -top-1 z-30 hidden h-2 cursor-ns-resize hover:bg-cream/25 lg:block" onPointerDown={resizeDock} title="Drag to resize the editor" />}
            <EditorDock s={s} open={open} setOpen={setOpen} />
          </div>
        </>
      )}

      <input
        ref={file}
        type="file"
        accept="audio/*"
        multiple
        hidden
        onChange={(e) => {
          importFiles(e.target.files ?? [])
          e.target.value = ''
        }}
      />
      {drag && <div className="pointer-events-none absolute inset-2 z-50 grid place-items-center rounded-xl border-2 border-dashed border-cream bg-ink/80 text-xl font-semibold">Drop audio files to add them to the song</div>}
      <AddTrackDialog open={adding} onClose={() => setAdding(false)} />
      <StudioHelp open={help} onClose={() => setHelp(false)} />
    </div>
  )
}

/** Keyboard shortcuts, and the computer keyboard as a note keyboard for instrument tracks. */
function useShortcuts() {
  useEffect(() => {
    let octave = 0
    const down = new Map<string, number>()
    const onDown = (e: KeyboardEvent) => {
      if (typing(e) || document.querySelector('[role="dialog"]')) return
      const mod = e.ctrlKey || e.metaKey
      const k = e.key.toLowerCase()
      const run = (f: () => void) => {
        e.preventDefault()
        f()
      }
      if (mod) {
        if (k === 'z' && e.shiftKey) return run(() => daw.redo())
        if (k === 'z') return run(() => daw.undo())
        if (k === 'y') return run(() => daw.redo())
        if (k === 'x') return run(() => daw.cut())
        if (k === 'c') return run(() => daw.copy())
        if (k === 'v') return run(() => daw.paste())
        if (k === 'a') return run(() => daw.selectAll())
        if (k === 'd') return run(() => daw.duplicateSelection())
        if (k === 'i') return run(() => daw.splitAtCursor())
        if (k === 'l') return run(() => daw.silence())
        return
      }
      if (e.altKey) return
      if (e.key === ' ') return run(() => daw.toggle())
      if (e.key === 'Home') return run(() => daw.seek(0))
      if (e.key === 'End') return run(() => daw.seek(projectEnd(daw.state.project)))
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const st = daw.state
        const clip = st.selectedClip
        if (st.selection.end > st.selection.start) return run(() => daw.deleteSelection(true))
        if (clip) return run(() => daw.deleteClip(clip.track, clip.clip))
        return
      }
      if (e.repeat) return
      // the note keyboard plays the armed or focused instrument track
      const focus = daw.state.project.tracks.find((t) => t.id === daw.state.focusTrack)
      const live = daw.state.project.tracks.some((t) => t.kind !== 'audio' && t.armed) || (focus && focus.kind !== 'audio')
      if (live && k in KEY_SEMITONES) {
        const pitch = 60 + octave * 12 + KEY_SEMITONES[k]
        down.set(k, pitch)
        return run(() => daw.noteOn(pitch))
      }
      if (live && (k === 'z' || k === 'x')) return run(() => (octave = Math.max(-3, Math.min(3, octave + (k === 'z' ? -1 : 1)))))
      if (k === 'r') return run(() => void daw.record())
    }
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      const pitch = down.get(k)
      if (pitch === undefined) return
      down.delete(k)
      daw.noteOff(pitch)
    }
    window.addEventListener('keydown', onDown)
    window.addEventListener('keyup', onUp)
    return () => {
      window.removeEventListener('keydown', onDown)
      window.removeEventListener('keyup', onUp)
    }
  }, [])
}
