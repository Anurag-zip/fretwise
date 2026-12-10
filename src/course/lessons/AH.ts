import type { DeepeningMap } from '../explanations'

// Section AH · The guitar: instrument, setup, posture & tunings: deep lessons (merged on top of explanations/AH.ts).

const TUNER = { label: 'Tuner', to: '/tuner' }
const GUITAR = { label: 'Guitar Path', to: '/guitar' }
const tuning = (label: string) => ({ label, to: '/tuner' })

export default {
  // ── AH.1 The instrument ─────────────────────────────────────
  'AH.1.1': {
    summary: 'The guitar’s main parts: headstock with tuners, nut, neck with frets and fretboard, body, bridge and saddle, and on electrics pickups and controls.',
    more: ['Strings run from the tuners over the nut, along the fretboard, to the saddle on the bridge. The vibrating length between nut and saddle is the scale length (about 25.5" on Fender-style, 24.75" on Gibson-style guitars). Pickups turn string vibration into an electrical signal.'],
    keyPoints: ['Nut to saddle = scale length.', 'Frets divide the string in semitones.', 'Pickups on electrics.'],
    diagrams: [{ type: 'anatomy', caption: 'Parts of the guitar.' }],
    related: ['AH.1.2', 'AH.1.9'],
    links: [GUITAR],
  },
  'AH.1.2': {
    summary: 'Acoustic steel-string (bright, loud, strummed), classical (nylon strings, wide neck, warm) and electric (thin strings, needs an amp, easy bends).',
    keyPoints: ['Steel acoustic: bright.', 'Classical: nylon, warm.', 'Electric: amp, low tension.'],
    diagrams: [{ type: 'table', head: ['Type', 'Strings', 'Neck', 'Typical styles'], rows: [['Steel acoustic', 'Steel', 'Medium', 'Folk, pop, singer-songwriter'], ['Classical', 'Nylon', 'Wide, flat', 'Classical, flamenco, bossa'], ['Electric', 'Light steel', 'Slim', 'Rock, blues, jazz, metal']], caption: 'Guitar types.' }],
    related: ['AH.1.3', 'AH.1.4'],
  },
  'AH.1.3': { summary: 'Body types: dreadnought (big, bassy), concert/OM (balanced, fingerstyle), solid body (sustain, no feedback), hollow (warm, jazzy) and semi-hollow (between).', keyPoints: ['Size shapes tone.'], related: ['AH.1.2'] },
  'AH.1.4': { summary: 'Strings come in steel (acoustic and electric), nylon (classical) and coated versions (last longer). Gauge is the thickness of the high e: 9s and 10s for electric, 11s–12s for acoustic.', keyPoints: ['Lighter = easier bends.', 'Heavier = more volume and tone.'], diagrams: [{ type: 'table', head: ['Set', 'High e', 'Low E', 'Feel'], rows: [['Extra light electric', '.009', '.042', 'Easy bends'], ['Regular electric', '.010', '.046', 'Standard'], ['Light acoustic', '.012', '.053', 'Standard acoustic'], ['Medium acoustic', '.013', '.056', 'Louder, harder']], caption: 'Common string gauges.' }], related: ['AH.1.5'] },
  'AH.1.5': { summary: 'Change strings one at a time (keeps neck tension), wind 2–3 turns on the post, stretch the new strings and retune. Change every 1–3 months or when dull.', keyPoints: ['One at a time.', 'Stretch and retune.'], related: ['AH.1.4', 'AH.1.10'], links: [TUNER] },
  'AH.1.6': {
    summary: 'Standard tuning, low to high: E A D G B E (E2 A2 D3 G3 B3 E4). Each string is a 4th above the last, except G to B (a major 3rd).',
    keyPoints: ['E A D G B E.', '4ths, except G–B.'],
    diagrams: [{ type: 'keyboard', notes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'], range: ['C2', 'B4'], caption: 'Standard tuning on the keyboard.' }],
    related: ['AH.1.7', 'AH.1.8'],
    links: [TUNER],
  },
  'AH.1.7': {
    summary: 'Tuning by ear: the 5th-fret method (fret 5 of one string = next open string, fret 4 on the G string = open B), or matching harmonics (5th-fret harmonic = 7th-fret harmonic of the next string).',
    keyPoints: ['Fret 5 = next string (fret 4 for B).', 'Listen for beats to disappear.'],
    diagrams: [{ type: 'fretboard', notes: ['6:5:A', '5:5:D', '4:5:G', '3:4:B', '2:5:E'], frets: [0, 6], caption: 'Unison points for tuning by ear.' }],
    related: ['AH.1.6', 'A.2.1'],
    links: [TUNER],
  },
  'AH.1.8': { summary: 'Tuners: clip-on (vibration sensor, good on stage), apps (microphone), pedal (for electric rigs). Pick the note, adjust until the needle centres, tune up to the note.', keyPoints: ['Tune up to the note.'], related: ['AH.1.6'], links: [TUNER] },
  'AH.1.9': {
    summary: 'A setup adjusts action (string height), neck relief (truss rod) and intonation (saddle position) so the guitar plays easily and in tune.',
    keyPoints: ['Action = height.', 'Relief = neck bow.', 'Intonation = saddle.'],
    diagrams: [{ type: 'table', head: ['Adjustment', 'Tool', 'Effect'], rows: [['Truss rod', 'Allen key', 'Neck relief (bow)'], ['Saddle height', 'Screwdriver / sanding', 'Action'], ['Saddle position', 'Screw (electric)', 'Intonation'], ['Nut slots', 'Files', 'Action at first frets']], caption: 'Setup adjustments.' }],
    related: ['Z.1.14', 'AH.1.12'],
    links: [{ label: 'Check intonation with the tuner', to: '/tuner' }],
  },
  'AH.1.10': { summary: 'Maintenance: wipe strings after playing, clean the fretboard and oil rosewood/ebony occasionally, keep humidity around 45–55% for acoustics, and check hardware.', keyPoints: ['Wipe, humidify, check.'], related: ['AH.1.5'] },
  'AH.1.11': { summary: 'Picks: thin (0.5 mm, strumming), medium (0.7 mm, all-round), heavy (1 mm+, lead and precision); shape and material change attack and tone.', keyPoints: ['Thin strums, heavy leads.'], diagrams: [{ type: 'hand', view: 'pick-grip', caption: 'Hold the pick between the thumb and the side of the index finger.' }], related: ['AH.2.2'] },
  'AH.1.12': { summary: 'Fret buzz comes from fretting too far from the fret, light pressure, low action, too little relief or a high fret. Fix technique first, then setup.', keyPoints: ['Technique first.', 'Then action, relief, frets.'], related: ['AH.2.8', 'AH.1.9'] },
  'AH.1.13': { summary: 'Left-handed players can use a left-handed guitar (mirror image), restring a right-handed one, or learn right-handed; chord diagrams must be mirrored.', keyPoints: ['Mirror instruments.'], related: ['AH.1.1'] },
  'AH.1.14': { summary: 'A 12-string guitar pairs each string with a second (octave for the lower four, unison for the top two), giving a shimmering, chorus-like sound.', keyPoints: ['Doubled courses.'], related: ['AH.1.2'] },
  'AH.1.15': { summary: 'Lap steel guitars are played flat with a steel bar; resonator guitars (Dobro, National) use metal cones for volume, common in blues and bluegrass.', keyPoints: ['Steel bar.', 'Metal resonator cones.'], related: ['W.1.12'] },
  'AH.1.16': { summary: 'Bass guitar is tuned E A D G, an octave below the guitar’s lowest four strings. Its role is roots and groove with the drums.', keyPoints: ['E A D G, an octave lower.'], diagrams: [{ type: 'staff', clef: 'bass', items: ['E2', 'A2', 'D3', 'G3'], caption: 'Bass open strings as written (sounding an octave lower).' }], related: ['AF.2.4'] },

  // ── AH.2 Body and hands ─────────────────────────────────────
  'AH.2.1': { summary: 'Posture: sit or stand upright, guitar close to the body, neck angled slightly up, shoulders relaxed. Keep the same guitar position sitting and standing.', keyPoints: ['Upright, relaxed.'], diagrams: [{ type: 'hand', view: 'posture-sitting', caption: 'Sitting posture.' }, { type: 'hand', view: 'posture-standing', caption: 'Standing posture.' }], related: ['AH.2.10', 'AH.2.6'], links: [GUITAR] },
  'AH.2.2': { summary: 'Hold the pick between the thumb pad and the side of the first finger, with only a little tip showing; grip firmly but loosely.', keyPoints: ['Little tip showing.', 'Loose grip.'], diagrams: [{ type: 'hand', view: 'pick-grip', caption: 'Pick grip.' }], related: ['AH.1.11'] },
  'AH.2.3': { summary: 'Keep the fretting thumb behind the neck (around the middle) for reach and stretches; wrap it over the top for bends and blues vibrato.', keyPoints: ['Behind for reach.', 'Over for bends.'], diagrams: [{ type: 'hand', view: 'thumb-behind-neck', caption: 'Thumb behind the neck.' }], related: ['AH.2.4'] },
  'AH.2.4': { summary: 'Build finger independence with one-finger-per-fret exercises, spider patterns and slow trills between finger pairs.', keyPoints: ['Spider and 1-2-3-4 drills.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|----2-------4---|\nE|1-------3-------|', caption: 'A spider-style independence pattern (original variation).', perBeat: 2, beatsPerBar: 4 }], related: ['AM.1.20'], links: [{ label: 'Spider exercise', to: '/practice' }] },
  'AH.2.5': { summary: 'Fretting fingers are numbered 1 (index) to 4 (pinky), thumb T; picking-hand fingers are p (thumb), i (index), m (middle), a (ring).', keyPoints: ['1–4 fretting.', 'p i m a picking.'], diagrams: [{ type: 'hand', view: 'fingerstyle', caption: 'p i m a.' }], related: ['D.4.4'] },
  'AH.2.6': { summary: 'Avoid injury: warm up, take breaks every 20–30 minutes, keep wrists straight, use light pressure and stop if you feel pain.', keyPoints: ['Breaks, light pressure, straight wrists.'], diagrams: [{ type: 'hand', view: 'wrist', caption: 'Keep the wrist neutral.' }], related: ['AH.2.7'] },
  'AH.2.7': { summary: 'A 5–10 minute warm-up: stretches, slow chromatic runs, a few chord changes and a scale at a comfortable tempo.', keyPoints: ['Slow and gentle.'], related: ['AH.2.6'], links: [{ label: 'Practice routines', to: '/practice' }] },
  'AH.2.8': { summary: 'Fret just behind the fret wire with the fingertip, using the least pressure that gives a clean note.', keyPoints: ['Behind the fret.', 'Fingertips.', 'Light pressure.'], diagrams: [{ type: 'hand', view: 'fingertip', caption: 'Fingertip just behind the fret.' }], related: ['AH.1.12'] },
  'AH.2.9': { summary: 'Mute unwanted strings with the fretting fingers’ undersides and pads, and with the picking hand’s palm and fingers.', keyPoints: ['Both hands mute.'], diagrams: [{ type: 'hand', view: 'palm-mute', caption: 'Picking-hand muting.' }], related: ['D.4.4'] },
  'AH.2.10': { summary: 'Strap height: wear the guitar at about the same height standing as when sitting, so your hands work the same way.', keyPoints: ['Same height sitting and standing.'], related: ['AH.2.1'] },

  // ── AH.3 Tunings ────────────────────────────────────────────
  'AH.3.1': { summary: 'Drop D lowers the low E to D, giving one-finger power chords and a heavier sound; Drop C and Drop B lower everything further for metal.', keyPoints: ['Low string down a whole step.', 'One-finger power chords.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|5-5---3-3---0---|\nA|5-5---3-3---0---|\nD|5-5---3-3---0---|', caption: 'One-finger power chords in drop D (original example).', perBeat: 2, beatsPerBar: 4, tuning: 'drop-d' }], related: ['X.1.23'], links: [tuning('Tune to drop D')] },
  'AH.3.2': { summary: 'Half-step down (E♭ standard) and whole-step down (D standard) lower all strings, easing bends and suiting singers’ ranges.', keyPoints: ['All strings down.', 'Same shapes.'], related: ['AH.3.1'], links: [tuning('Tune down')] },
  'AH.3.3': { summary: 'Open tunings make a chord when strummed open: open G (D G D G B D), open D (D A D F♯ A D), open E, open A, open C. Great for slide.', keyPoints: ['Open strings = chord.', 'Slide friendly.'], diagrams: [{ type: 'table', head: ['Tuning', 'Low → high'], rows: [['Open G', 'D G D G B D'], ['Open D', 'D A D F♯ A D'], ['Open E', 'E B E G♯ B E'], ['Open A', 'E A E A C♯ E'], ['Open C', 'C G C G C E']], caption: 'Open tunings.' }], related: ['W.1.12'], links: [tuning('Tune to an open tuning')] },
  'AH.3.4': { summary: 'DADGAD (D A D G A D) is a suspended tuning loved in Celtic and modern folk fingerstyle.', keyPoints: ['Dsus4 open.'], related: ['AB.4.2'], links: [tuning('Tune to DADGAD')] },
  'AH.3.5': { summary: 'Nashville (high-strung) tuning replaces the lower four strings with thin strings tuned an octave higher, for a shimmering 12-string-like sound.', keyPoints: ['High octave strings.'], related: ['AH.1.14'] },
  'AH.3.6': { summary: 'Robert Fripp’s New Standard Tuning (C G D A E G) uses 5ths and a minor 3rd at the top.', keyPoints: ['Mostly 5ths.'], related: ['AH.3.8'] },
  'AH.3.7': { summary: '7-string (low B), 8-string (low F♯ and B) and baritone guitars (longer scale, tuned lower, e.g. B to B) extend the range downward.', keyPoints: ['Extended low range.'], related: ['X.1.8'] },
  'AH.3.8': { summary: 'All-fourths tuning (E A D G C F) makes every string a 4th apart, so every shape is the same on every string set.', keyPoints: ['Symmetric shapes.'], related: ['AI.1.7'], links: [tuning('Tune to all fourths')] },
  'AH.3.9': {
    summary: 'A capo clamps across a fret to raise the pitch of all open strings; a partial capo covers only some strings for open-tuning sounds in standard tuning.',
    keyPoints: ['Raises key, keeps shapes.'],
    diagrams: [{ type: 'table', head: ['Capo', 'G shape sounds as'], rows: [['1', 'A♭'], ['2', 'A'], ['3', 'B♭'], ['4', 'B'], ['5', 'C']], caption: 'Capo and key.' }],
    related: ['H.2.2'],
    links: [{ label: 'Chord shapes', to: '/chords' }],
  },
} satisfies DeepeningMap
