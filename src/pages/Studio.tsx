import { useEffect, useRef, useState } from 'react'
import { AudioLines, SlidersHorizontal } from 'lucide-react'
import { PageHeader } from '../components/Layout'
import { daw } from '../audio/daw/engine'
import { KEY_SEMITONES } from '../audio/daw/midiInput'
import { useAuth } from '../lib/auth'
import EditorDock from '../components/daw/EditorDock'
import Mixer from '../components/daw/Mixer'
import Timeline from '../components/daw/Timeline'
import Toolbar from '../components/daw/Toolbar'
import { typing, useDaw } from '../components/daw/hooks'

const HEADER_W = 212

/**
 * The Studio: a multitrack editor in the spirit of classic audio editors. Record up to 30 minutes
 * from the microphone, import audio, add drums, bass, keys and every looper instrument (each with
 * its own editor), cut and paste across tracks, put effects on anything and export WAV files.
 */
export default function Studio() {
  const s = useDaw()
  const { user } = useAuth()
  const [pps, setPps] = useState(40)
  const [bottom, setBottom] = useState<'editor' | 'mixer'>('editor')
  const [drag, setDrag] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const [fitWidth, setFitWidth] = useState(800)

  useEffect(() => {
    void daw.setUser(user?.uid ?? null)
  }, [user?.uid])
  useEffect(() => () => daw.stop(), [])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setFitWidth(Math.max(200, el.clientWidth - HEADER_W - 24)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useShortcuts()

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDrag(false)
    const el = (document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
    const target = el?.dataset.track
    const track = s.project.tracks.find((t) => t.id === target && t.kind === 'audio')
    for (const f of e.dataTransfer.files) if (f.type.startsWith('audio/') || /\.(wav|mp3|ogg|oga|flac|m4a|aac|webm|opus)$/i.test(f.name)) void daw.importFile(f, track?.id)
  }

  return (
    <div className="space-y-4">
      <PageHeader title="Studio" subtitle="Record, arrange and mix songs up to 30 minutes long: microphone takes, drums, bass, keys, guitars and more, each with its own editor." />
      <div
        ref={box}
        className="relative space-y-3"
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes('Files')) {
            e.preventDefault()
            setDrag(true)
          }
        }}
        onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setDrag(false)}
        onDrop={onDrop}
      >
        <Toolbar s={s} pps={pps} setPps={setPps} fitWidth={fitWidth} />
        {s.loading ? <div className="card p-8 text-center text-muted">Opening your song…</div> : <Timeline s={s} pps={pps} setPps={setPps} />}
        <div className="flex gap-1">
          <button className={`chip inline-flex items-center gap-1 ${bottom === 'editor' ? 'chip-on' : ''}`} onClick={() => setBottom('editor')}>
            <AudioLines size={12} /> Editor
          </button>
          <button className={`chip inline-flex items-center gap-1 ${bottom === 'mixer' ? 'chip-on' : ''}`} onClick={() => setBottom('mixer')}>
            <SlidersHorizontal size={12} /> Mixer
          </button>
        </div>
        {bottom === 'editor' ? <EditorDock s={s} /> : <Mixer s={s} />}
        {drag && <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center rounded-2xl border-2 border-dashed border-amber bg-ink/70 text-lg text-amber">Drop audio files to import them</div>}
      </div>
      <HowItWorks />
    </div>
  )
}

/** Keyboard shortcuts, and the computer keyboard as a note keyboard for instrument tracks. */
function useShortcuts() {
  useEffect(() => {
    let octave = 0
    const down = new Map<string, number>()
    const onDown = (e: KeyboardEvent) => {
      if (typing(e)) return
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
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const st = daw.state
        if (st.selection.end > st.selection.start) return run(() => daw.deleteSelection(true))
        if (st.selectedClip) return run(() => daw.deleteClip(st.selectedClip!.track, st.selectedClip!.clip))
        return
      }
      if (e.repeat) return
      // the note keyboard works on an armed or focused instrument track; elsewhere R records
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

function HowItWorks() {
  const items: [string, string][] = [
    ['Record', 'Arm an audio track (●) and press R or the red button. One bar of clicks counts you in. Takes can be up to 30 minutes; use headphones so the speakers do not leak into the microphone.'],
    ['Instruments', 'Add track → drums, bass, keys, guitars, ukulele, strings, synths… Each writes a part from your chords and has its own editor: a drum grid, a piano roll, or chords and strums.'],
    ['Play notes', 'With an instrument track selected, play it from a MIDI keyboard or the computer keyboard (A W S E D F T G Y H U J K, Z / X change octave). Press R to record what you play.'],
    ['Edit', 'Drag across tracks to select a range, then cut, copy, paste, delete, silence or duplicate it. Drag clips to move them, their edges to trim, and the top corners to fade. Alt drags without snapping.'],
    ['Effects', 'Each track has the looper\'s effect rack (reverb, delay, distortion, EQ, compressor…). Audio clips also have amplify, normalize, fades, reverse and invert on the selection.'],
    ['Export', 'Song → export the mix, the selection or every track (stems) as WAV, or bounce them to a new audio track. Songs are saved in this browser, recordings included.'],
  ]
  return (
    <div className="card grid gap-3 p-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([h, t]) => (
        <div key={h}>
          <p className="font-semibold text-amber">{h}</p>
          <p className="mt-0.5 text-muted">{t}</p>
        </div>
      ))}
    </div>
  )
}
