import { Drum, Guitar, Mic, Music, Piano, type LucideProps } from 'lucide-react'
import type { DawTrack } from '../../audio/daw/project'
import { instrumentDef } from '../../theory/loopParts'

/** The icon of a track's kind: microphone, drum, keys, guitar (bass and fretted strings) or a note. */
export default function TrackIcon({ track, ...props }: { track: Pick<DawTrack, 'kind' | 'sound'> } & LucideProps) {
  if (track.kind === 'audio') return <Mic {...props} />
  if (track.kind === 'drums') return <Drum {...props} />
  if (track.kind === 'keys') return <Piano {...props} />
  if (track.kind === 'bass') return <Guitar {...props} />
  const g = instrumentDef(track.sound).group
  if (g === 'Guitars' || g === 'Folk strings') return <Guitar {...props} />
  if (g === 'Synths') return <Piano {...props} />
  return <Music {...props} />
}
