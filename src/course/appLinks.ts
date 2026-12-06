// "Try it in the app": links from a syllabus topic to the matching Fretwise tool,
// found with a small keyword map. Pure functions, no React.

import { SCALES } from '../theory/scales'

export interface AppLink {
  label: string
  to: string
}

/** Names a scale can be called in a topic title, longest first ("Natural Minor" before "Minor"). */
const SCALE_NAMES = SCALES.flatMap((s) =>
  [s.name, s.name.replace(/\s*\(.*\)\s*/, ''), ...(s.name.match(/\(([^)]+)\)/)?.slice(1) ?? []), ...(s.aka ?? [])]
    .map((n) => n.trim().toLowerCase().replace(/-/g, ' ').replace(/ scale$/, ''))
    .filter((n, i, a) => n.length > 3 && a.indexOf(n) === i && !['major', 'minor'].includes(n))
    .map((n) => ({ name: n, id: s.id, label: s.name })),
).sort((a, b) => b.name.length - a.name.length)

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Titles that name a family rather than one scale: point at its best-known member. */
const FAMILY_DEFAULTS: [RegExp, string][] = [[/\bbebop\b/i, 'bebop-dominant']]

/**
 * The library scale a title talks about, if any: whole-word match, the name
 * mentioned first wins, then the longest ("Major Blues" over "Blues").
 */
export function scaleInTitle(title: string): { id: string; label: string } | undefined {
  const family = FAMILY_DEFAULTS.find(([re]) => re.test(title))
  if (family) return SCALE_NAMES.find((s) => s.id === family[1])
  const t = title.toLowerCase().replace(/-/g, ' ')
  let best: { at: number; s: (typeof SCALE_NAMES)[number] } | undefined
  for (const s of SCALE_NAMES) {
    const m = new RegExp(`(^|[^a-z♭♯#])${escape(s.name)}([^a-z]|$)`).exec(t)
    if (!m) continue
    const at = m.index + m[1].length
    if (!best || at < best.at) best = { at, s } // SCALE_NAMES is longest-first, so ties keep the longer name
  }
  return best?.s
}

const RULES: { test: RegExp; link: AppLink }[] = [
  { test: /\b(chord|chords|triad|triads|voicing|voicings|seventh|7th|9th|11th|13th|sus[24]?\b|barre|arpeggio)/i, link: { label: 'Look chords up in the chord library', to: '/chords' } },
  { test: /\b(tuning|tunings|tuner|temperament|intonation|drop d|open [a-g] )/i, link: { label: 'Open the tuner', to: '/tuner' } },
  { test: /\b(tempo|metronome|bpm|click track|pulse|subdivision)/i, link: { label: 'Practise with the metronome', to: '/metronome' } },
  { test: /\b(picking|legato|hammer-on|pull-off|sweep|warm-up|finger independence|fingerpicking|travis|alternate picking|speed)/i, link: { label: 'Technique exercises', to: '/practice' } },
]

/** App links for a topic: a matching scale or mode first, then tool keywords. */
export function appLinksFor(title: string): AppLink[] {
  const links: AppLink[] = []
  const scale = /scale|mode|pentaton|ionian|dorian|phrygian|lydian|mixolydian|aeolian|locrian|bebop|blues/i.test(title) ? scaleInTitle(title) : undefined
  if (scale) links.push({ label: `See ${scale.label} on the fretboard`, to: `/scales?scale=${scale.id}` }, { label: `Practise ${scale.label}`, to: `/practice?scale=${scale.id}` })
  else if (/\b(scale|scales|mode|modes)\b/i.test(title)) links.push({ label: 'Explore scales and modes', to: '/scales' })
  for (const r of RULES) if (r.test.test(title)) links.push(r.link)
  return links
}
