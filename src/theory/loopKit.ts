// The looper's instruments as data: a drum-groove library (styles, grooves, endless seeded
// variations, fills, swing), and bass and keys parts generated from a chord progression.
// Pure functions, no audio: the looper engine turns these events into sound. Tested in loopKit.test.ts.

import { chordPcs, formulaOf, parseChords, type ParsedChord } from './derive'
import { degreeSemis, mod, pcOf } from './notes'
import { rng } from './random'

// ── Time ──────────────────────────────────────────────────────

export type Meter = '4/4' | '3/4' | '6/8'

export interface MeterInfo {
  /** 16th-note steps per bar. */
  steps: number
  /** Beats per bar (the beat the tempo counts). */
  beats: number
  /** Steps per beat: 4 (a quarter note) or 6 (a dotted quarter in 6/8). */
  beatSteps: number
  label: string
}

export const METERS: Record<Meter, MeterInfo> = {
  '4/4': { steps: 16, beats: 4, beatSteps: 4, label: '4/4 · four beats' },
  '3/4': { steps: 12, beats: 3, beatSteps: 4, label: '3/4 · waltz' },
  '6/8': { steps: 12, beats: 2, beatSteps: 6, label: '6/8 · two swaying beats' },
}

/** Swing: the off-beat 8ths (or 16ths) are played late. `ratio` 0.5 = straight, 0.67 = triplet swing. */
export interface Swing {
  unit: 8 | 16
  ratio: number
}

export const STRAIGHT: Swing = { unit: 8, ratio: 0.5 }

/** Seconds from the loop start to a step, with swing applied. */
export function stepTime(step: number, meter: Meter, bpm: number, swing: Swing = STRAIGHT): number {
  const stepDur = 60 / bpm / METERS[meter].beatSteps
  let t = step * stepDur
  if (swing.ratio !== 0.5) {
    // a pair of 8ths is 4 steps, a pair of 16ths is 2: the second of the pair moves late
    const pair = swing.unit === 8 ? 4 : 2
    if (step % pair === pair / 2) t += (swing.ratio - 0.5) * pair * stepDur
  }
  return t
}

/** Length of a loop of `bars` bars, in seconds. */
export const loopSeconds = (bars: number, meter: Meter, bpm: number) => (bars * METERS[meter].beats * 60) / bpm

// ── Drums ─────────────────────────────────────────────────────

export type DrumVoice = 'kick' | 'snare' | 'rim' | 'clap' | 'hat' | 'openhat' | 'ride' | 'crash' | 'tom1' | 'tom2' | 'tom3' | 'shaker' | 'cowbell' | 'tamb' | 'conga' | 'congalow' | 'bongo' | 'clave'
export const DRUM_VOICES: DrumVoice[] = ['kick', 'snare', 'rim', 'clap', 'hat', 'openhat', 'ride', 'crash', 'tom1', 'tom2', 'tom3', 'shaker', 'cowbell', 'tamb', 'conga', 'congalow', 'bongo', 'clave']

export interface DrumHit {
  step: number
  voice: DrumVoice
  /** 0–1. */
  vel: number
}

/** One bar written as text per voice: X accent, x normal, o soft, g ghost, . rest. */
type BarText = Partial<Record<DrumVoice, string>>

interface StyleDef {
  id: string
  name: string
  category: string
  meter: Meter
  /** Suggested tempo range. */
  bpm: [number, number]
  swing?: Swing
  about: string
  /** Base grooves; each has endless variations. */
  grooves: BarText[]
  /** Variations may change the hi-hat between 8ths, 16ths and quarters. */
  hatMoves?: boolean
  /** Variations may add snare ghost notes. */
  ghosts?: boolean
}

const VEL: Record<string, number> = { X: 1, x: 0.78, o: 0.55, g: 0.28 }

/** The style library: every groove is an original pattern in a common style. */
const STYLES: StyleDef[] = [
  // Rock
  { id: 'rock', name: 'Rock', category: 'Rock', meter: '4/4', bpm: [90, 140], about: 'Kick on 1 and 3, snare on 2 and 4, steady 8th-note hi-hat.', hatMoves: true, ghosts: true, grooves: [
    { kick: 'X.......X.x.....', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X......xX.......', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.....X.X.......', snare: '....X.......X..g', hat: 'xoxoxoxoxoxoxoxo' },
    { kick: 'X.......X.X.....', snare: '....X.......X...', ride: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'halftime', name: 'Half-time rock', category: 'Rock', meter: '4/4', bpm: [120, 170], about: 'The snare only on beat 3: heavy and wide.', hatMoves: true, grooves: [
    { kick: 'X.........x.....', snare: '........X.......', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.....x...x.....', snare: '........X.......', hat: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'punk', name: 'Punk', category: 'Rock', meter: '4/4', bpm: [160, 200], about: 'Fast and driving: kick on the beats, snare on the off-beats.', grooves: [
    { kick: 'X...X...X...X...', snare: '..X...X...X...X.', crash: 'x...............', ride: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.......X.......', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'metal', name: 'Metal', category: 'Rock', meter: '4/4', bpm: [100, 180], about: 'Double-kick 16ths or a galloping kick under a big backbeat.', grooves: [
    { kick: 'xxxxxxxxxxxxxxxx', snare: '....X.......X...', crash: 'x...x...x...x...' },
    { kick: 'X.xxX.xxX.xxX.xx', snare: '....X.......X...', hat: 'x...x...x...x...' },
    { kick: 'X.xX.xX.xX.xX.xx', snare: '....X.......X...', ride: 'x.x.x.x.x.x.x.x.' },
  ] },
  // Pop
  { id: 'pop', name: 'Pop', category: 'Pop', meter: '4/4', bpm: [90, 130], about: 'Clean and simple, made to sit under a vocal.', hatMoves: true, ghosts: true, grooves: [
    { kick: 'X.......X.......', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X..x..X...X.....', snare: '....X.......X...', hat: 'xoxoxoxoxoxoxoxo' },
    { kick: 'X...X...X...X...', clap: '....X.......X...', openhat: '..x...x...x...x.' },
    { kick: 'X.....x.X.......', snare: '....X.......X...', shaker: 'xoxoxoxoxoxoxoxo' },
  ] },
  { id: 'motown', name: 'Motown', category: 'Pop', meter: '4/4', bpm: [100, 130], about: 'Snare on every beat and a tambourine-like shaker on 2 and 4.', grooves: [
    { kick: 'X..x..x.X..x..x.', snare: 'X...X...X...X...', hat: 'x.x.x.x.x.x.x.x.', shaker: '....X.......X...' },
    { kick: 'X.......X..x....', snare: 'x...X...x...X...', shaker: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'ballad', name: 'Ballad', category: 'Ballads & waltzes', meter: '4/4', bpm: [60, 85], about: 'Soft and spacious, with a rim click on 2 and 4.', hatMoves: true, grooves: [
    { kick: 'X.........x.....', rim: '....x.......x...', hat: 'o.o.o.o.o.o.o.o.' },
    { kick: 'X.......X.......', snare: '....o.......x...', hat: 'o.o.o.o.o.o.o.o.' },
    { kick: 'X.....x...x.....', rim: '....x.......x...', shaker: 'gogogogogogogogo' },
  ] },
  // Funk & soul
  { id: 'funk', name: 'Funk', category: 'Funk & soul', meter: '4/4', bpm: [90, 115], about: 'Busy, syncopated kick and ghost notes on the snare.', ghosts: true, grooves: [
    { kick: 'X.x...x...X..x..', snare: '....X..g.g..X..g', hat: 'xoxoxoxoxoxoxoxo' },
    { kick: 'X..x..x...x.x...', snare: '..g.X..g.g..X.g.', hat: 'x.x.x.x.x.x.x.o.', openhat: '..............x.' },
    { kick: 'X.x....xX.x.....', snare: '....X.g..g..X...', hat: 'xxxxxxxxxxxxxxxx' },
  ] },
  { id: 'soul', name: 'Soul', category: 'Funk & soul', meter: '4/4', bpm: [80, 110], about: 'A laid-back backbeat with a little swing.', swing: { unit: 16, ratio: 0.56 }, ghosts: true, grooves: [
    { kick: 'X.....x.X.......', snare: '....X.......X...', hat: 'x.xox.xox.xox.xo' },
    { kick: 'X..x....X.x.....', snare: '....X..g....X...', hat: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'disco', name: 'Disco', category: 'Funk & soul', meter: '4/4', bpm: [110, 128], about: 'Four on the floor with an open hi-hat on every off-beat.', grooves: [
    { kick: 'X...X...X...X...', snare: '....X.......X...', hat: 'x...x...x...x...', openhat: '..x...x...x...x.' },
    { kick: 'X...X...X...X...', clap: '....X.......X...', openhat: '..x...x...x...x.', shaker: 'gogogogogogogogo' },
  ] },
  // Hip-hop & R&B
  { id: 'boombap', name: 'Boom bap', category: 'Hip-hop & R&B', meter: '4/4', bpm: [80, 98], about: 'Classic hip-hop: punchy kick, hard snare, swung hats.', swing: { unit: 16, ratio: 0.6 }, ghosts: true, grooves: [
    { kick: 'X.....x...X..x..', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X..x......X.....', snare: '....X..g....X...', hat: 'x.x.x.x.x.xxx.x.' },
    { kick: 'X.x.......x.x...', snare: '....X.......X...', hat: 'xoxoxoxoxoxoxoxo' },
  ] },
  { id: 'trap', name: 'Trap', category: 'Hip-hop & R&B', meter: '4/4', bpm: [130, 160], about: 'Half-time snare with rapid hi-hats.', grooves: [
    { kick: 'X......X..X.....', snare: '........X.......', hat: 'xxxxxxxxxxxxxxxx' },
    { kick: 'X.........X..x..', clap: '........X.......', hat: 'x.x.xxx.x.x.xxxx' },
  ] },
  { id: 'rnb', name: 'R&B', category: 'Hip-hop & R&B', meter: '4/4', bpm: [65, 95], about: 'Smooth and syncopated, with a rim and a soft kick.', swing: { unit: 16, ratio: 0.56 }, grooves: [
    { kick: 'X.....x..x......', snare: '....X.......X...', hat: 'x.xxx.x.x.xxx.x.' },
    { kick: 'X..x.....x..x...', rim: '....x.......x...', hat: 'xoxoxoxoxoxoxoxo', clap: '............x...' },
  ] },
  // Electronic
  { id: 'house', name: 'House', category: 'Electronic', meter: '4/4', bpm: [118, 128], about: 'Four-on-the-floor kick, clap on 2 and 4, off-beat open hats.', grooves: [
    { kick: 'X...X...X...X...', clap: '....X.......X...', openhat: '..x...x...x...x.', shaker: 'gogogogogogogogo' },
    { kick: 'X...X...X...X...', clap: '....X.......X...', hat: 'xxxxxxxxxxxxxxxx', openhat: '..x...x...x...x.' },
  ] },
  { id: 'techno', name: 'Techno', category: 'Electronic', meter: '4/4', bpm: [124, 138], about: 'Relentless kick, off-beat hats, a syncopated rim.', grooves: [
    { kick: 'X...X...X...X...', openhat: '..x...x...x...x.', rim: '...x..x....x..x.' },
    { kick: 'X...X...X...X...', clap: '....X.......X...', hat: 'x.xxx.xxx.xxx.xx' },
  ] },
  { id: 'dnb', name: 'Drum & bass', category: 'Electronic', meter: '4/4', bpm: [160, 176], about: 'Fast breakbeat: kick on 1 and the "and" of 3, snare on 2 and 4.', ghosts: true, grooves: [
    { kick: 'X.........X.....', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.........XX....', snare: '....X..g.g..X...', hat: 'xoxoxoxoxoxoxoxo' },
  ] },
  { id: 'dubstep', name: 'Half-time electronic', category: 'Electronic', meter: '4/4', bpm: [135, 150], about: 'A heavy half-time beat with the snare on 3.', grooves: [
    { kick: 'X.........x.....', snare: '........X.......', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.....x...x.....', clap: '........X.......', hat: 'x...x.x.x...x.xx' },
  ] },
  // Blues & jazz
  { id: 'shuffle', name: 'Blues shuffle', category: 'Blues & jazz', meter: '4/4', bpm: [80, 130], about: 'Swung 8th notes: long-short, long-short.', swing: { unit: 8, ratio: 0.67 }, ghosts: true, grooves: [
    { kick: 'X.......X.......', snare: '....X.......X...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.....x.X.....x.', snare: '....X.......X...', ride: 'x.x.x.x.x.x.x.x.' },
  ] },
  { id: 'slowblues', name: 'Slow blues (12/8 feel)', category: 'Blues & jazz', meter: '6/8', bpm: [40, 60], about: 'Three pulses to each beat, slow and heavy.', grooves: [
    { kick: 'X...........', snare: '......X.....', hat: 'x.x.x.x.x.x.' },
    { kick: 'X.......x...', snare: '......X.....', ride: 'x.x.x.x.x.x.' },
  ] },
  { id: 'swing', name: 'Jazz swing', category: 'Blues & jazz', meter: '4/4', bpm: [100, 200], about: 'The ride cymbal "ding, ding-a ding" with the hi-hat on 2 and 4.', swing: { unit: 8, ratio: 0.66 }, grooves: [
    { ride: 'x...x.x.x...x.x.', hat: '....x.......x...', kick: 'g...g...g...g...' },
    { ride: 'x...x.x.x...x.x.', hat: '....x.......x...', snare: '......g.......g.' },
  ] },
  { id: 'jazzwaltz', name: 'Jazz waltz', category: 'Ballads & waltzes', meter: '3/4', bpm: [110, 180], about: 'Swing in three.', swing: { unit: 8, ratio: 0.66 }, grooves: [
    { ride: 'x...x.x.x...', hat: '....x.......', kick: 'g...........' },
  ] },
  { id: 'waltz', name: 'Waltz', category: 'Ballads & waltzes', meter: '3/4', bpm: [80, 150], about: 'ONE-two-three: kick on 1, snare on 2 and 3.', grooves: [
    { kick: 'X...........', snare: '....x...x...', hat: 'x...x...x...' },
    { kick: 'X.......x...', rim: '....x...x...', hat: 'x.x.x.x.x.x.' },
  ] },
  { id: 'six8', name: '6/8 ballad', category: 'Ballads & waltzes', meter: '6/8', bpm: [45, 70], about: 'Two swaying beats, each split in three.', grooves: [
    { kick: 'X.........x.', snare: '......X.....', hat: 'x.x.x.x.x.x.' },
    { kick: 'X.....x.....', rim: '......x.....', shaker: 'xoxoxoxoxoxo' },
  ] },
  // Latin & world
  { id: 'bossa', name: 'Bossa nova', category: 'Latin & world', meter: '4/4', bpm: [110, 140], about: 'A soft Brazilian groove with a cross-stick rhythm.', grooves: [
    { kick: 'X..xX..xX..xX..x', rim: 'x..x..x...x..x..', hat: 'gogogogogogogogo' },
    { kick: 'X..xX..xX..xX..x', rim: 'x..x...x..x..x..', shaker: 'oooooooooooooooo' },
  ] },
  { id: 'reggae', name: 'Reggae one-drop', category: 'Latin & world', meter: '4/4', bpm: [70, 90], about: 'Beat 1 is empty; kick and rim land together on 3.', swing: { unit: 16, ratio: 0.56 }, grooves: [
    { kick: '........X.......', rim: '........X.......', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: '........X.......', snare: '........X.......', hat: 'x.xxx.x.x.xxx.x.', openhat: '..............x.' },
  ] },
  { id: 'reggaeton', name: 'Reggaeton', category: 'Latin & world', meter: '4/4', bpm: [88, 100], about: 'Kick on every beat and the 3-3-2 snare rhythm.', grooves: [
    { kick: 'X...X...X...X...', snare: '...x..x....x..x.', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X...X...X...X...', clap: '...x..x....x..x.', shaker: 'xoxoxoxoxoxoxoxo' },
  ] },
  { id: 'afrobeat', name: 'Afrobeat', category: 'Latin & world', meter: '4/4', bpm: [100, 120], about: 'Interlocking kick, snare and cowbell.', ghosts: true, grooves: [
    { kick: 'X..x..x...x.x...', snare: '....X..x..x.X...', hat: 'x.xxx.xxx.xxx.xx', cowbell: 'x.x.xx.x.x.xx.x.' },
    { kick: 'X.....x.X..x....', snare: '..g.X.....g.X...', shaker: 'xoxoxoxoxoxoxoxo', cowbell: 'x..x..x...x.x...' },
  ] },
  { id: 'samba', name: 'Samba', category: 'Latin & world', meter: '4/4', bpm: [90, 110], about: 'Fast 16ths on the shaker, a deep kick on the "and" of every beat.', grooves: [
    { kick: 'X..xX..xX..xX..x', rim: 'x..x..x...x.x...', shaker: 'xoxoxoxoxoxoxoxo' },
  ] },
  // Country & folk
  // Percussion (hand drums and small percussion, to layer over a drum track)
  { id: 'percpop', name: 'Shaker & tambourine', category: 'Percussion', meter: '4/4', bpm: [80, 130], about: 'A shaker in 16ths and a tambourine on 2 and 4: lifts any pop song.', grooves: [
    { shaker: 'xoxoxoxoxoxoxoxo', tamb: '....X.......X...' },
    { shaker: 'x.o.x.o.x.o.x.o.', tamb: '..x.X...x.x.X...' },
    { tamb: 'x.o.X.o.x.o.X.o.' },
  ] },
  { id: 'claps', name: 'Claps & stomps', category: 'Percussion', meter: '4/4', bpm: [80, 130], about: 'Stomp on 1 and 3, clap on 2 and 4: folk and gospel.', grooves: [
    { kick: 'X.......X.......', clap: '....X.......X...' },
    { kick: 'X.....x.X.......', clap: '....X.......X...', tamb: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.......X.x.....', clap: '....X..x....X...', shaker: 'o.o.o.o.o.o.o.o.' },
  ] },
  { id: 'congas', name: 'Conga groove', category: 'Percussion', meter: '4/4', bpm: [90, 125], about: 'Two congas talking: open tones on the "and" of 4.', grooves: [
    { conga: 'o...X...o...x.X.', congalow: '..............X.', shaker: 'x.o.x.o.x.o.x.o.' },
    { conga: 'o.o.X.o.o.o.X.x.', congalow: '......x.......X.' },
    { conga: 'x..oX..ox..oX.x.', congalow: '..x.......x...x.' },
  ] },
  { id: 'bongos', name: 'Bongo martillo', category: 'Percussion', meter: '4/4', bpm: [90, 130], about: 'The steady "hammer" pattern of the bongos.', grooves: [
    { bongo: 'X.o.x.o.X.o.x.o.', cowbell: 'x...x...x...x...' },
    { bongo: 'XoooxoooXoooxooo' },
  ] },
  { id: 'tresillo', name: 'Clave & tresillo', category: 'Percussion', meter: '4/4', bpm: [85, 120], about: 'The 3-3-2 rhythm on the clave, under Latin, pop and dance music.', grooves: [
    { clave: 'X..X..X.X..X..X.' },
    { clave: 'X..X..X.....X...', shaker: 'o.o.o.o.o.o.o.o.' },
    { clave: 'X..X...X..X.X...', conga: '......o.......o.' },
  ] },
  { id: 'bell68', name: 'Bell pattern in 6/8', category: 'Percussion', meter: '6/8', bpm: [50, 80], about: 'The West African bell rhythm that 6/8 grooves turn around.', grooves: [
    { cowbell: 'X.x.xx.x.x.x', shaker: 'xoxxoxxoxxox' },
    { cowbell: 'X.x.xx.x.x.x', conga: 'o..X..o..X..', congalow: '.....x.....x' },
  ] },
  { id: 'train', name: 'Train beat', category: 'Country & folk', meter: '4/4', bpm: [100, 160], about: 'Constant 16ths on the snare with accents on 2 and 4.', grooves: [
    { kick: 'X.......X.......', snare: 'gogoXogogogoXogo' },
    { kick: 'X.....x.X.....x.', snare: 'gogoXogogogoXogo' },
  ] },
  { id: 'country', name: 'Country two-step', category: 'Country & folk', meter: '4/4', bpm: [90, 130], about: 'Bass on 1 and 3, a cross-stick on 2 and 4.', hatMoves: true, grooves: [
    { kick: 'X.......X.x.....', rim: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.' },
    { kick: 'X.......X.......', snare: '....x.......x...', shaker: 'xoxoxoxoxoxoxoxo' },
  ] },
  { id: 'folk', name: 'Folk', category: 'Country & folk', meter: '4/4', bpm: [80, 120], about: 'A light, acoustic feel: kick, rim and shaker.', grooves: [
    { kick: 'X.......X.......', rim: '....x.......x...', shaker: 'gogogogogogogogo' },
    { kick: 'X.....x.X.......', rim: '....x.......x...', shaker: 'xoxoxoxoxoxoxoxo' },
  ] },
]

export interface DrumStyle {
  id: string
  name: string
  category: string
  meter: Meter
  bpm: [number, number]
  swing: Swing
  about: string
  /** Number of base grooves; each has endless variations. */
  grooves: number
}

export const DRUM_STYLES: DrumStyle[] = STYLES.map((s) => ({ id: s.id, name: s.name, category: s.category, meter: s.meter, bpm: s.bpm, swing: s.swing ?? STRAIGHT, about: s.about, grooves: s.grooves.length }))
export const DRUM_CATEGORIES = [...new Set(STYLES.map((s) => s.category))]
export const drumStyle = (id: string) => DRUM_STYLES.find((s) => s.id === id) ?? DRUM_STYLES[0]

/** Which groove: a style, one of its base grooves, and a variation (0 = the groove as written). */
export interface GrooveRef {
  style: string
  groove: number
  variation: number
  /** Play a fill in the last beat of the loop. */
  fill: boolean
  /** Crash cymbal on the first beat of the loop. */
  crash: boolean
}

function parseBar(text: BarText): DrumHit[] {
  const hits: DrumHit[] = []
  for (const [voice, line] of Object.entries(text) as [DrumVoice, string][])
    [...line].forEach((ch, step) => {
      if (VEL[ch]) hits.push({ step, voice, vel: VEL[ch] })
    })
  return hits
}

/** Text form of a style's base groove (for tests and the groove grid). */
export function grooveText(style: string, groove: number): BarText {
  const s = STYLES.find((x) => x.id === style) ?? STYLES[0]
  return s.grooves[mod(groove, s.grooves.length)]
}

/**
 * One bar of a groove. Variation 0 is the groove as written; every other number is a
 * different, musical variation of it: hi-hat density, extra or missing kicks, ghost notes,
 * an open hi-hat, and small changes of dynamics. The backbeat is never moved.
 */
export function grooveBar(ref: Pick<GrooveRef, 'style' | 'groove' | 'variation'>): DrumHit[] {
  const s = STYLES.find((x) => x.id === ref.style) ?? STYLES[0]
  const hits = parseBar(s.grooves[mod(ref.groove, s.grooves.length)])
  if (!ref.variation) return hits
  const rand = rng(ref.variation * 7907 + ref.groove * 101 + s.id.length)
  const steps = METERS[s.meter].steps
  const beat = METERS[s.meter].beatSteps
  const has = (voice: DrumVoice, step: number) => hits.some((h) => h.voice === voice && h.step === step)
  const backbeat = new Set(hits.filter((h) => (h.voice === 'snare' || h.voice === 'clap' || h.voice === 'rim') && h.vel >= 0.7).map((h) => h.step))
  let out = [...hits]

  // hi-hat density: 8ths ↔ 16ths ↔ quarters
  if (s.hatMoves && rand() < 0.45) {
    const hatVoice: DrumVoice = out.some((h) => h.voice === 'ride') ? 'ride' : 'hat'
    const mode = rand() < 0.5 ? 16 : rand() < 0.5 ? 8 : 4
    const every = mode === 16 ? 1 : mode === 8 ? 2 : 4
    out = out.filter((h) => h.voice !== hatVoice)
    for (let st = 0; st < steps; st += every) out.push({ step: st, voice: hatVoice, vel: st % beat === 0 ? 0.8 : st % 2 === 0 ? 0.6 : 0.4 })
  }
  // an extra kick or two on weak 16ths, never on the backbeat
  const kickSpots = Array.from({ length: steps }, (_, i) => i).filter((i) => i % beat !== 0 && !backbeat.has(i) && !has('kick', i) && !has('kick', i - 1) && !has('kick', i + 1))
  const extra = hits.some((h) => h.voice === 'kick') && rand() < 0.6 ? (rand() < 0.5 ? 1 : 2) : 0
  for (let n = 0; n < extra && kickSpots.length; n++) {
    const i = kickSpots.splice(Math.floor(rand() * kickSpots.length), 1)[0]
    out.push({ step: i, voice: 'kick', vel: 0.7 })
  }
  // or one fewer (not the downbeat)
  const removable = out.filter((h) => h.voice === 'kick' && h.step !== 0)
  if (removable.length > 1 && rand() < 0.25) out = out.filter((h) => h !== removable[Math.floor(rand() * removable.length)])
  // ghost notes around the backbeat
  if (s.ghosts && rand() < 0.6) {
    const spots = Array.from({ length: steps }, (_, i) => i).filter((i) => i % 2 === 1 && !backbeat.has(i) && !has('snare', i))
    for (let n = 0; n < 2 && spots.length; n++) out.push({ step: spots.splice(Math.floor(rand() * spots.length), 1)[0], voice: 'snare', vel: 0.25 })
  }
  // an open hi-hat on the last off-beat
  if (out.some((h) => h.voice === 'hat') && rand() < 0.35) {
    const st = steps - beat / 2
    out = out.filter((h) => !(h.voice === 'hat' && h.step === st))
    out.push({ step: st, voice: 'openhat', vel: 0.7 })
  }
  // small changes of dynamics, so it breathes
  return out.map((h) => ({ ...h, vel: Math.max(0.15, Math.min(1, h.vel + (rand() - 0.5) * 0.12)) })).sort((a, b) => a.step - b.step || a.voice.localeCompare(b.voice))
}

// fills over the last beat: [step from the fill's start, voice, velocity]
const FILLS_4: [number, DrumVoice, number][][] = [
  [[0, 'snare', 0.7], [1, 'snare', 0.75], [2, 'snare', 0.85], [3, 'snare', 1]],
  [[0, 'tom1', 0.85], [1, 'tom1', 0.75], [2, 'tom2', 0.9], [3, 'tom3', 1]],
  [[0, 'snare', 0.9], [2, 'tom2', 0.9], [3, 'tom3', 1]],
  [[0, 'snare', 0.8], [1, 'tom1', 0.8], [2, 'tom2', 0.85], [3, 'kick', 1]],
  [[0, 'snare', 1], [2, 'snare', 0.6], [3, 'snare', 0.9]],
]
const FILLS_6: [number, DrumVoice, number][][] = [
  [[0, 'snare', 0.7], [2, 'snare', 0.8], [4, 'snare', 1]],
  [[0, 'tom1', 0.8], [2, 'tom2', 0.9], [4, 'tom3', 1]],
  [[0, 'snare', 0.8], [1, 'snare', 0.6], [2, 'tom1', 0.8], [4, 'tom3', 1]],
]

/** The drum part for a whole loop: the groove in every bar, a fill at the end, a crash at the start. */
export function drumLoop(ref: GrooveRef, bars: number): DrumHit[] {
  const style = drumStyle(ref.style)
  const { steps, beatSteps } = METERS[style.meter]
  const bar = grooveBar(ref)
  const hits: DrumHit[] = []
  for (let b = 0; b < bars; b++) for (const h of bar) hits.push({ ...h, step: b * steps + h.step })
  const total = bars * steps
  if (ref.fill) {
    const from = total - beatSteps
    const fills = beatSteps === 6 ? FILLS_6 : FILLS_4
    const fill = fills[mod(ref.variation + ref.groove, fills.length)]
    // the fill replaces everything but the kick and cymbals in the last beat
    const kept = hits.filter((h) => h.step < from || h.voice === 'kick' || h.voice === 'hat' || h.voice === 'ride')
    hits.length = 0
    hits.push(...kept, ...fill.map(([st, voice, vel]) => ({ step: from + st, voice, vel })))
  }
  if (ref.crash) {
    const i = hits.findIndex((h) => h.step === 0 && (h.voice === 'hat' || h.voice === 'ride'))
    if (i >= 0) hits.splice(i, 1)
    hits.push({ step: 0, voice: 'crash', vel: 0.9 })
  }
  return hits.sort((a, b) => a.step - b.step)
}

// ── Chords over the loop ──────────────────────────────────────

export interface ChordSpan {
  /** First and last+1 step of the chord in the loop. */
  start: number
  end: number
  name: string
  root: number
  /** Pitch classes, root first. */
  pcs: number[]
  /** Chord degree → pitch class ("3", "b3", "5", "b7"…). */
  tones: Record<string, number>
}

/**
 * Spreads chords over the loop, each on a beat: a 4-chord progression in a 4-bar loop gets
 * a bar each; 2 chords in 4 bars get 2 bars each; 8 chords in 4 bars get half a bar each.
 */
export function chordSpans(text: string, meter: Meter, bars: number): ChordSpan[] {
  const chords = parseChords(text).chords
  if (!chords.length) return []
  const { beats, beatSteps } = METERS[meter]
  const totalBeats = bars * beats
  const list = chords.slice(0, totalBeats)
  return list.map((c, i) => {
    const start = Math.round((i * totalBeats) / list.length) * beatSteps
    const end = Math.round(((i + 1) * totalBeats) / list.length) * beatSteps
    return { start, end, name: c.input, root: pcOf(c.root), pcs: chordPcs(c), tones: toneMap(c) }
  })
}

function toneMap(c: ParsedChord): Record<string, number> {
  const out: Record<string, number> = {}
  for (const l of formulaOf(c.suffix)) out[l] = mod(pcOf(c.root) + degreeSemis(l), 12)
  return out
}

/** A pitched note or chord at a step of the loop. */
export interface NoteEvent {
  step: number
  /** MIDI notes sounding together. */
  midis: number[]
  /** Length in steps. */
  len: number
  vel: number
  /** Strummed chords: down (low string first) or up (high string first). */
  strum?: 'down' | 'up'
  /** A muted, percussive strum ("chuck"). */
  muted?: boolean
}

// ── Bass ──────────────────────────────────────────────────────

export interface PartStyle {
  id: string
  name: string
  about: string
}

export const BASS_STYLES: PartStyle[] = [
  { id: 'roots', name: 'Whole notes', about: 'The root, held for each chord. Calm, for ballads and pads.' },
  { id: 'eighths', name: 'Rock 8ths', about: 'Driving 8th notes on the root.' },
  { id: 'rootfifth', name: 'Root–fifth', about: 'Root, then fifth: country, folk and pop.' },
  { id: 'octaves', name: 'Disco octaves', about: 'Root jumping an octave on every 8th note.' },
  { id: 'walking', name: 'Walking', about: 'A note on every beat, walking to the next chord: jazz and blues.' },
  { id: 'funk', name: 'Funk', about: 'Syncopated 16ths with octave pops.' },
  { id: 'motown', name: 'Motown', about: 'A melodic line through the chord: root, 3rd, 5th, 6th.' },
  { id: 'reggae', name: 'Reggae', about: 'Sparse and deep, leaving beat 1 empty.' },
  { id: 'pulse', name: 'Synth pulse', about: 'Steady 16ths on the root, for electronic styles.' },
]

// bar templates for a 16-step bar: [step, tone, length]; tones: R root, 5, 8 octave, 3, 6, 7 (the chord's 7th or the octave), A approach to the next chord
type Tpl = [number, string, number][]
const BASS_TPL: Record<string, Tpl[]> = {
  roots: [[[0, 'R', 16]]],
  eighths: [[0, 2, 4, 6, 8, 10, 12, 14].map((s) => [s, 'R', 2] as [number, string, number]), [[0, 'R', 2], [2, 'R', 2], [4, 'R', 2], [6, 'R', 2], [8, 'R', 2], [10, 'R', 2], [12, '5', 2], [14, 'A', 2]]],
  rootfifth: [[[0, 'R', 8], [8, '5', 8]], [[0, 'R', 6], [6, 'R', 2], [8, '5', 6], [14, 'A', 2]]],
  octaves: [[0, 2, 4, 6, 8, 10, 12, 14].map((s, i) => [s, i % 2 ? '8' : 'R', 2] as [number, string, number])],
  walking: [[[0, 'R', 4], [4, '3', 4], [8, '5', 4], [12, 'A', 4]], [[0, 'R', 4], [4, '5', 4], [8, '6', 4], [12, 'A', 4]], [[0, 'R', 4], [4, '8', 4], [8, '5', 4], [12, 'A', 4]]],
  funk: [[[0, 'R', 2], [3, 'R', 1], [6, '8', 1], [8, 'R', 2], [10, '7', 1], [11, '8', 1], [14, '5', 2]], [[0, 'R', 3], [3, '8', 1], [6, 'R', 1], [7, 'R', 1], [10, '8', 2], [13, '5', 1], [14, 'A', 2]]],
  motown: [[[0, 'R', 3], [3, 'R', 1], [4, '3', 2], [6, '5', 2], [8, '6', 3], [11, '5', 1], [12, '3', 2], [14, 'A', 2]]],
  reggae: [[[4, 'R', 3], [7, 'R', 1], [10, '5', 2], [12, '8', 2]], [[6, 'R', 2], [8, 'R', 4], [12, '5', 2], [14, '3', 2]]],
  pulse: [Array.from({ length: 16 }, (_, s) => [s, 'R', 1] as [number, string, number])],
}

/** Lowest note of the bass: E1 (MIDI 28) up to D♯2. */
const bassRoot = (pc: number) => 28 + mod(pc - 4, 12)

/** The bass part for a loop: a style's pattern over each chord, with approach notes into the next. */
export function bassLine(style: string, spans: ChordSpan[], meter: Meter, seed: number): NoteEvent[] {
  const tpls = BASS_TPL[style] ?? BASS_TPL.roots
  const rand = rng(seed * 4211 + style.length)
  const { steps, beatSteps } = METERS[meter]
  const out: NoteEvent[] = []
  spans.forEach((span, i) => {
    const next = spans[(i + 1) % spans.length]
    const root = bassRoot(span.root)
    const tone = (t: string): number => {
      const third = span.tones['3'] ?? span.tones.b3
      switch (t) {
        case '5':
          return root + 7 - (span.tones.b5 !== undefined ? 1 : 0) + (span.tones['#5'] !== undefined ? 1 : 0)
        case '8':
          return root + 12
        case '3':
          return third !== undefined ? root + mod(third - span.root, 12) : root + 7
        case '6':
          return root + 9
        case '7': {
          const sev = span.tones.b7 ?? span.tones['7']
          return sev !== undefined ? root + mod(sev - span.root, 12) : root + 12
        }
        case 'A': {
          // a half step below or above the next root, whichever is closer to where we are
          const target = bassRoot(next.root)
          const from = target > root ? target - 1 : target + 1
          return rand() < 0.5 ? from : target + (target > root ? -2 : 2)
        }
        default:
          return root
      }
    }
    // other meters: a note on each beat (root, then fifths), or the template cut to fit
    const tpl: Tpl =
      steps === 16
        ? tpls[Math.floor(rand() * tpls.length)]
        : style === 'roots'
          ? [[0, 'R', steps]]
          : Array.from({ length: steps / beatSteps }, (_, b) => [b * beatSteps, b === 0 ? 'R' : '5', beatSteps] as [number, string, number])
    const length = span.end - span.start
    for (let at = 0; at < length; at += steps) {
      const lastBar = at + steps >= length
      for (const [st, t, len] of tpl) {
        if (at + st >= length) continue
        // approach notes only lead into the next chord, on its last bar
        const name = t === 'A' && !lastBar ? '5' : t
        out.push({ step: span.start + at + st, midis: [tone(name)], len: Math.min(len, length - at - st), vel: st % beatSteps === 0 ? 0.9 : 0.72 })
      }
    }
  })
  return out
}

// ── Keys ──────────────────────────────────────────────────────

export const KEYS_STYLES: PartStyle[] = [
  { id: 'pad', name: 'Pad', about: 'Each chord held: a soft carpet under everything.' },
  { id: 'block', name: 'Block chords', about: 'The chord on every beat.' },
  { id: 'pop8', name: 'Pop 8ths', about: 'Even 8th-note chords with accents on the beat.' },
  { id: 'push', name: 'Pushes', about: 'Chords on 1, the "and" of 2 and 4: the pop "push".' },
  { id: 'arp', name: 'Arpeggio up', about: 'The chord one note at a time, upwards.' },
  { id: 'arpud', name: 'Arpeggio up and down', about: 'Up and back down through the chord.' },
  { id: 'broken', name: 'Broken ballad', about: 'A low root, then the chord rolled upwards.' },
  { id: 'skank', name: 'Reggae skank', about: 'Short chords on the off-beats only.' },
  { id: 'stabs', name: 'Funk stabs', about: 'Short, syncopated chords.' },
  { id: 'oompah', name: 'Oom-pah', about: 'Low root on 1, chords on the other beats: waltzes and polkas.' },
]

/** Close voicing of a chord around middle C, moved to the inversion nearest the previous one. */
export function voiceChord(pcs: number[], previous: number[] | null): number[] {
  const base = pcs.map((p) => 60 + p).sort((a, b) => a - b)
  const inversions = base.map((_, i) => [...base.slice(i), ...base.slice(0, i).map((m) => m + 12)].map((m) => (m > 76 ? m - 12 : m)).sort((a, b) => a - b))
  if (!previous) return inversions[0]
  const centre = previous.reduce((a, b) => a + b, 0) / previous.length
  return inversions.reduce((best, v) => (Math.abs(avg(v) - centre) < Math.abs(avg(best) - centre) ? v : best))
}
const avg = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length

/** The keys part for a loop. */
export function keysPart(style: string, spans: ChordSpan[], meter: Meter, seed: number): NoteEvent[] {
  const rand = rng(seed * 3109 + style.length)
  const { steps, beatSteps } = METERS[meter]
  const out: NoteEvent[] = []
  let prev: number[] | null = null
  for (const span of spans) {
    // four-note chords lose the 5th, so the voicing stays light
    const pcs = span.pcs.length > 3 ? span.pcs.filter((p, i) => i === 0 || p !== span.tones['5']).slice(0, 4) : span.pcs
    const v = voiceChord(pcs, prev)
    prev = v
    const length = span.end - span.start
    const low = 48 + span.root
    const add = (st: number, midis: number[], len: number, vel: number) => {
      if (st < length) out.push({ step: span.start + st, midis, len: Math.max(1, Math.min(len, length - st)), vel })
    }
    const beats = Array.from({ length: Math.ceil(length / beatSteps) }, (_, b) => b * beatSteps)
    switch (style) {
      case 'block':
        beats.forEach((st, b) => add(st, v, beatSteps - 1, b % (steps / beatSteps) === 0 ? 0.75 : 0.6))
        break
      case 'pop8':
        for (let st = 0; st < length; st += 2) add(st, v, 2, st % beatSteps === 0 ? 0.7 : 0.5)
        break
      case 'push':
        for (let at = 0; at < length; at += steps) {
          const hits = steps === 16 ? [0, 6, 14] : [0, beatSteps + 2]
          hits.forEach((st, k) => add(at + st, v, k === 0 ? 5 : 3, k === 0 ? 0.75 : 0.6))
        }
        break
      case 'arp':
      case 'arpud': {
        const notes = [...v, v[0] + 12]
        const line = style === 'arp' ? notes : [...notes, ...notes.slice(1, -1).reverse()]
        const every = rand() < 0.5 ? 2 : 1
        for (let st = 0, k = 0; st < length; st += every, k++) add(st, [line[k % line.length]], every * 2, st % beatSteps === 0 ? 0.7 : 0.55)
        break
      }
      case 'broken':
        for (let at = 0; at < length; at += steps) {
          const roll = [low, low + 7, ...v]
          roll.forEach((m, k) => add(at + k * 2, [m], steps - k * 2, k === 0 ? 0.75 : 0.55))
        }
        break
      case 'skank':
        beats.forEach((st) => add(st + beatSteps / 2, v.map((m) => m + 12), 1, 0.65))
        break
      case 'stabs': {
        const sets = steps === 16 ? [[0, 3, 6, 10, 12], [2, 6, 7, 11, 14], [0, 6, 8, 11]] : [[0, 3, 7], [2, 6, 9]]
        const set = sets[Math.floor(rand() * sets.length)]
        for (let at = 0; at < length; at += steps) set.forEach((st) => add(at + st, v.map((m) => m + 12), 1, 0.7))
        break
      }
      case 'oompah':
        beats.forEach((st, b) => (b % (steps / beatSteps) === 0 ? add(st, [low - 12], beatSteps - 1, 0.75) : add(st, v, beatSteps - 1, 0.55)))
        break
      default:
        add(0, v, length, 0.55)
    }
  }
  return out
}
