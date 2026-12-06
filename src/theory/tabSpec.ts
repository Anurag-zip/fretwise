// Parse guitar tab written as ASCII text into notes for the Tab component. Pure functions.
//
//   PM-------
//   e|-----------|
//   B|-----------|
//   G|-----5h7---|
//   D|--5--------|
//   A|-----------|
//   E|-0---------|
//
// Six string lines, high e first, aligned in columns. Each number is a fret; notes that
// start in the same column are struck together. Technique marks:
//   5h7  hammer-on      7p5  pull-off      /7  slide up into     \5  slide down into
//   7b   bend a whole step (7b8 = a half step: give the target fret)      r7  release
//   7~   vibrato         x    dead (muted) note        .    a rest (on any one string line)
// An optional line starting with "PM" (aligned with the strings) palm-mutes the columns it covers.

import type { ExNote, Tech } from './exercises'
import { STANDARD_TUNING } from './exercises'

interface Token {
  col: number
  string: number
  fret: number
  tech?: Tech
  bend?: number
  vibrato?: boolean
  rest?: boolean
}

/** Read one string line into tokens. `string` is 0 = low E … 5 = high e. */
function readLine(body: string, string: number): Token[] {
  const out: Token[] = []
  let i = 0
  while (i < body.length) {
    const ch = body[i]
    if (ch === 'x' || ch === 'X') {
      out.push({ col: i, string, fret: 0, tech: 'x' })
      i++
      continue
    }
    if (ch === '.') {
      out.push({ col: i, string, fret: 0, rest: true })
      i++
      continue
    }
    if (!/\d/.test(ch)) {
      i++
      continue
    }
    const start = i
    while (i < body.length && /\d/.test(body[i])) i++
    const fret = Number(body.slice(start, i))
    const before = body[start - 1]
    const t: Token = { col: start, string, fret }
    if (before === 'h' || before === 'p' || before === '/' || before === '\\' || before === 'r') t.tech = before
    if (body[i] === 'b') {
      i++
      const s = i
      while (i < body.length && /\d/.test(body[i])) i++
      t.tech = 'b'
      t.bend = i > s ? Number(body.slice(s, i)) - fret : 2
    }
    if (body[i] === '~') {
      t.vibrato = true
      i++
    }
    out.push(t)
  }
  return out
}

/**
 * Parse an ASCII tab. Throws if it does not have exactly six string lines.
 * Fingers are filled in when every fretted note fits a 4-fret hand position.
 */
export function parseTab(spec: string, tuning = STANDARD_TUNING): (ExNote | null)[] {
  const lines = spec.split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim())
  const pm = lines.find((l) => /^\s*PM/.test(l))
  const strings = lines.filter((l) => l !== pm)
  if (strings.length !== 6) throw new Error(`A tab needs 6 string lines, got ${strings.length}`)
  const cut = strings[0].indexOf('|') + 1
  const bodies = strings.map((l) => l.slice(cut))
  const pmBody = pm ? pm.slice(cut).replace(/^(\s*)PM/, '$1--') : ''
  const tokens = bodies.flatMap((b, row) => readLine(b, 5 - row))
  const cols = [...new Set(tokens.map((t) => t.col))].sort((a, b) => a - b)

  const fretted = tokens.filter((t) => !t.rest && t.tech !== 'x' && t.fret > 0).map((t) => t.fret)
  const lo = Math.min(...fretted)
  const fits = fretted.length > 0 && Math.max(...fretted) - lo <= 3
  const finger = (f: number) => (f === 0 ? 0 : fits ? f - lo + 1 : null)

  return cols.map((col) => {
    const here = tokens.filter((t) => t.col === col && !t.rest).sort((a, b) => a.string - b.string)
    if (!here.length) return null
    const [main, ...rest] = here
    const midi = tuning[main.string] + main.fret + (main.bend ?? 0)
    const note: ExNote = { string: main.string, fret: main.fret, midi, finger: main.tech === 'x' ? null : finger(main.fret) }
    if (main.tech) note.tech = main.tech
    if (main.bend !== undefined) note.bend = main.bend
    if (main.vibrato) note.vibrato = true
    if (rest.length) note.with = rest.map((t) => ({ string: t.string, fret: t.fret, midi: tuning[t.string] + t.fret }))
    if (pmBody[col] && pmBody[col] !== ' ') note.palmMute = true
    return note
  })
}

/**
 * Number of note columns in each bar of an ASCII tab, using the bar lines (`|`) of the
 * first string. Used to check that every bar fits the meter.
 */
export function tabBarSizes(spec: string): number[] {
  const lines = spec.split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() && !/^\s*PM/.test(l))
  const cut = lines[0].indexOf('|') + 1
  const bodies = lines.map((l) => l.slice(cut))
  const bars = [...bodies[0]].flatMap((ch, i) => (ch === '|' ? [i] : []))
  const cols = [...new Set(bodies.flatMap((b, row) => readLine(b, 5 - row)).map((t) => t.col))]
  const sizes = bars.map(() => 0)
  for (const col of cols) sizes[bars.findIndex((b) => col < b)]++
  return sizes.filter((n, i) => n > 0 || i < sizes.length - 1)
}

/** Add pick directions ("D U D U", repeated to fit) under a parsed tab. */
export function withPicks(notes: (ExNote | null)[], picks: string): (ExNote | null)[] {
  const seq = picks.trim().split(/\s+/)
  // one pick direction per slot: the hand keeps moving through rests
  return notes.map((n, i) => {
    if (!n) return n
    const p = seq[i % seq.length].toUpperCase()
    return p === 'D' ? { ...n, stroke: 'down' } : p === 'U' ? { ...n, stroke: 'up' } : n
  })
}
