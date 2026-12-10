// Checks a Guitar Path diagram spec (also used by Music Theory lessons). Pure, used by the tests.

import type { DiagramSpec } from './types'
import { parseTab, tabBarSizes } from '../../theory/tabSpec'
import { parseStrum } from '../../theory/guitarPractice'
import { ROOTS } from '../../theory/notes'
import { SCALES } from '../../theory/scales'
import { TUNINGS } from '../../theory/tunings'

const SCALE_IDS = new Set(SCALES.map((s) => s.id))
const SCALE_ROOTS = ROOTS.map((r) => r.toLowerCase()).concat(['db', 'gb', 'a#', 'd#', 'g#'])

/** Bars that do not fit the meter (every bar full, the last one may be shorter), as "bar n: size". */
export function badBars(d: Extract<DiagramSpec, { type: 'tab' | 'picking' }>): string[] {
  const perBar = (d.perBeat ?? 2) * (d.beatsPerBar ?? 4)
  const sizes = tabBarSizes(d.tab)
  return sizes.flatMap((n, i) => ((i < sizes.length - 1 ? n === perBar : n <= perBar) ? [] : [`bar ${i + 1}: ${n} notes, expected ${perBar}`]))
}

/** Problems with a guitar diagram (an empty list when it is fine). */
export function guitarDiagramProblems(d: DiagramSpec): string[] {
  const out: string[] = []
  if (!d.caption.trim()) out.push('no caption')
  switch (d.type) {
    case 'chord':
      if (d.frets.length !== 6) out.push('chord: 6 frets, low E to high e')
      if (d.fingers && d.fingers.length !== 6) out.push('chord: 6 fingers')
      break
    case 'fretboard':
      if (!d.notes.length) out.push('fretboard: no notes')
      for (const n of d.notes) if (!/^[1-6]:\d{1,2}(:.*)?$/.test(n)) out.push(`fretboard: bad note "${n}"`)
      {
        const spots = d.notes.map((n) => n.split(':').slice(0, 2).join(':'))
        const twice = spots.filter((p, i) => spots.indexOf(p) !== i)
        if (twice.length) out.push(`fretboard: ${[...new Set(twice)].join(', ')} marked twice`)
      }
      break
    case 'scale':
      if (!SCALE_IDS.has(d.scale)) out.push(`scale: unknown scale ${d.scale}`)
      if (!SCALE_ROOTS.includes(d.root.toLowerCase())) out.push(`scale: bad root ${d.root}`)
      break
    case 'tab':
    case 'picking':
      if (d.type === 'tab' && d.tuning && !TUNINGS.some((t) => t.id === d.tuning)) out.push(`tab: unknown tuning ${d.tuning}`)
      try {
        if (!parseTab(d.tab).length) out.push('tab: empty')
        out.push(...badBars(d))
      } catch (e) {
        out.push(`tab: ${(e as Error).message}`)
      }
      break
    case 'strum':
      try {
        parseStrum(d.pattern)
      } catch (e) {
        out.push(`strum: ${(e as Error).message}`)
      }
      break
    case 'rhythm':
      if (!/^[x-]+$/.test(d.grid) || ![4, 8, 12, 16].includes(d.grid.length)) out.push('rhythm: 4, 8, 12 or 16 slots of x and -')
      break
  }
  return out
}
