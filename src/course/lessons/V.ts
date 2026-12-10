import type { DeepeningMap } from '../explanations'

// Section V · Jazz: deep lessons (merged on top of explanations/V.ts).

const DERIVE = { label: 'Chords → scales tool', to: '/derive' }
const PROG = { label: 'Progression builder (sevenths)', to: '/progressions?sev=1' }
const CHORDS = { label: 'Chord library', to: '/chords' }

export default {
  // ── V.1 Harmony ─────────────────────────────────────────────
  'V.1.1': {
    summary: 'Jazz harmony is built on seventh chords and extensions, the ii–V–I progression, substitutions and chromatic movement. Every chord has at least four notes and colour tones.',
    keyPoints: ['Seventh chords as basics.', 'ii–V–I everywhere.', 'Substitution and extensions.'],
    related: ['V.1.2', 'V.1.3', 'V.1.12'],
    links: [PROG],
  },
  'V.1.2': {
    summary: 'Major ii–V–I: Dm7–G7–Cmaj7. Minor ii–V–i: Dm7♭5–G7♭9–Cm(maj7) or Cm7. Learn both in every key.',
    keyPoints: ['Major: m7–7–maj7.', 'Minor: ø7–7♭9–m.'],
    diagrams: [{ type: 'table', head: ['', 'ii', 'V', 'I'], rows: [['C major', 'Dm7', 'G7', 'Cmaj7'], ['C minor', 'Dm7♭5', 'G7♭9', 'Cm7']], caption: 'ii–V–I in major and minor.' }],
    related: ['M.2.5', 'M.2.24'],
    links: [PROG, DERIVE],
  },
  'V.1.3': { summary: 'Chord-scale theory assigns a scale to each chord for improvising: Dm7 Dorian, G7 Mixolydian, Cmaj7 Ionian, G7alt altered.', keyPoints: ['A scale per chord.'], related: ['F.6.3'], links: [DERIVE] },
  'V.1.4': { summary: 'Guide tones are the 3rds and 7ths of each chord; linking them by step gives a smooth line that outlines the changes.', keyPoints: ['3rds and 7ths.'], related: ['N.1.13'] },
  'V.1.5': {
    summary: 'Shell voicings play only root, 3rd and 7th (1-3-7 or 1-7-3): the essential jazz guitar comping shapes.',
    keyPoints: ['3 notes, clear harmony.'],
    diagrams: [{ type: 'chord', name: 'G7 shell', frets: [3, null, 3, 4, null, null], caption: 'G7 shell: root, 7th, 3rd.' }, { type: 'chord', name: 'Cmaj7 shell', frets: [null, 3, null, 4, 5, null], caption: 'Cmaj7 shell: root, 7th, 3rd.' }],
    related: ['V.1.6', 'V.2.13'],
    links: [CHORDS],
  },
  'V.1.6': { summary: 'Rootless voicings leave the root to the bassist and use 3, 7 and extensions (9, 13), common on piano and jazz guitar.', keyPoints: ['No root.', '3 7 + tensions.'], related: ['V.1.5', 'J.3.4'] },
  'V.1.7': {
    summary: 'Drop-2 voicings take a close four-note chord and drop the second-highest note an octave: very playable on four adjacent guitar strings. Drop-3 drops the third-highest.',
    keyPoints: ['Close voicing, drop one note.', 'Four adjacent strings.'],
    diagrams: [{ type: 'chord', name: 'Cmaj7 drop 2', frets: [null, null, 10, 12, 12, 12], caption: 'Cmaj7 drop-2 on D G B e.' }],
    related: ['V.1.5'],
    links: [CHORDS],
  },
  'V.1.8': { summary: 'Upper-structure triads put a major triad over a dominant’s 3rd and 7th to produce chosen tensions (e.g. D/C7 = 9 ♯11 13).', keyPoints: ['Triad over a tritone.'], related: ['J.3.6'] },
  'V.1.9': { summary: 'Tritone substitution replaces V7 with the dominant a tritone away (D♭7 for G7), giving a chromatic bass into I.', keyPoints: ['Same tritone.'], related: ['Q.1.5'] },
  'V.1.10': { summary: 'The backdoor ii–V is iv7–♭VII7 → I (Fm7–B♭7–C).', keyPoints: ['iv7–♭VII7–I.'], related: ['M.1.9'] },
  'V.1.11': { summary: 'Diminished passing chords connect diatonic chords chromatically (Cmaj7 – C♯°7 – Dm7).', keyPoints: ['Chromatic links.'], related: ['Q.2.13'] },
  'V.1.12': { summary: 'Reharmonization changes the chords under a melody (substitutions, added ii–Vs, new bass lines) while keeping the melody notes as chord tones or tensions.', keyPoints: ['New chords, same melody.'], related: ['V.1.13'], links: [PROG] },
  'V.1.13': { summary: 'Chord substitution swaps a chord for one with similar function: diatonic subs (vi for I), tritone subs, secondary dominants and related ii–Vs.', keyPoints: ['Same function, new colour.'], related: ['L.1.19', 'V.1.9'] },
  'V.1.14': { summary: 'Coltrane changes cycle through three keys a major 3rd apart with dominants between ("Giant Steps", 1959).', keyPoints: ['Major-3rd cycle.'], related: ['M.2.20'] },
  'V.1.15': { summary: 'Modal jazz (late 1950s, "Kind of Blue") uses few chords for long stretches, each treated as a mode, encouraging melodic improvisation.', keyPoints: ['Few chords, modes.'], related: ['G.1.12', 'J.5.6'] },
  'V.1.16': { summary: 'Barry Harris’s 6th-diminished system alternates a major 6th chord with a diminished 7th on each note of a scale, generating moving voicings.', keyPoints: ['6th + dim alternation.'], related: ['V.1.11'] },
  'V.1.17': { summary: 'George Russell’s Lydian Chromatic Concept (1953) treats Lydian as the most consonant scale and organises all harmony by distance from it.', keyPoints: ['Lydian as centre.'], related: ['G.1.4'] },
  'V.1.18': { summary: 'Negative harmony mirrors chords around the axis between the tonic and dominant (between E and E♭ in C), turning G7 into Fm6 and so on: a source of fresh substitutions.', keyPoints: ['Mirror around an axis.'], related: ['V.1.13'] },
  'V.1.19': { summary: 'Constant-structure harmony moves the same chord type through unrelated roots (e.g. all maj7♯11 chords), as in Joe Henderson and modern jazz.', keyPoints: ['Same chord type, new roots.'], related: ['Q.2.12'] },

  // ── V.2 Improvising and playing ─────────────────────────────
  'V.2.1': { summary: 'Bebop scales add a chromatic note so chord tones fall on the downbeats in running eighths.', keyPoints: ['8 notes, chord tones on beats.'], related: ['F.5.9'], links: [{ label: 'Bebop dominant scale', to: '/scales?scale=bebop-dominant&root=G' }] },
  'V.2.2': { summary: 'Enclosures surround a target note with notes above and below; approach notes come from a half step away. Both make lines land on chord tones.', keyPoints: ['Surround the target.'], related: ['P.1.11'] },
  'V.2.3': { summary: 'Chromatic passing tones connect scale notes by half step, keeping rhythm flowing and chord tones on beats.', keyPoints: ['Half-step connections.'], related: ['P.1.2'] },
  'V.2.4': {
    summary: 'Chord-tone soloing outlines each chord with its arpeggio (1 3 5 7), connecting arpeggios smoothly at each change.',
    keyPoints: ['Arpeggio per chord.', 'Connect at the change.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|----------------|\nA|5-8-------------|\nE|------3---5-7-8-|', caption: 'Line idea over ii–V: Dm7 arpeggio fragment into a G7 scale run (original example).', perBeat: 4, beatsPerBar: 4 }],
    related: ['V.2.5'],
    links: [{ label: 'Arpeggio practice', to: '/practice' }],
  },
  'V.2.5': { summary: 'Digital patterns use scale-degree cells like 1-2-3-5 (Coltrane) on each chord, giving modern-sounding lines.', keyPoints: ['1-2-3-5 cells.'], related: ['V.2.4'] },
  'V.2.6': { summary: 'Motivic development in solos takes a short idea and transforms it through the changes, building a coherent story.', keyPoints: ['Develop one idea.'], related: ['S.1.6'] },
  'V.2.7': { summary: 'Outside playing steps away from the key on purpose; side-slipping moves a phrase a half step up or down, then back inside.', keyPoints: ['Tension by leaving the key.'], related: ['V.2.8'] },
  'V.2.8': { summary: 'Pentatonic superimposition plays pentatonics on other roots over a chord (D minor pentatonic over Cmaj7 gives 9, 11, 13 colours).', keyPoints: ['Pentatonic on other roots.'], related: ['F.3.2'] },
  'V.2.9': { summary: 'Triad pairs use two adjacent triads with no shared notes as a hexatonic improvising sound.', keyPoints: ['Two triads.'], related: ['I.2.7'] },
  'V.2.10': { summary: 'Jazz language is learned by transcribing: learn solos by ear, extract licks, and use them in your own playing.', keyPoints: ['Transcribe.', 'Extract licks.'], related: ['V.2.20'] },
  'V.2.11': { summary: 'Swing phrasing: swung eighths, accents on off-beats, ghosted notes and legato lines.', keyPoints: ['Swing feel, off-beat accents.'], related: ['C.4.5'] },
  'V.2.12': { summary: 'Jazz standards are the shared repertoire (from Broadway, Tin Pan Alley and jazz composers); the Real Book is the classic collection of lead sheets.', keyPoints: ['Shared repertoire.'], related: ['V.2.21', 'K.1.9'] },
  'V.2.13': { summary: 'Comping is accompanying a soloist with chords in rhythmic, conversational patterns, leaving space.', keyPoints: ['Rhythmic, sparse.'], related: ['V.1.5'], links: [CHORDS] },
  'V.2.14': { summary: 'Walking bass lines move in quarter notes, hitting the root on beat 1 and using chord tones and approach notes to reach the next root.', keyPoints: ['Quarters, root on 1.', 'Approach the next root.'], related: ['V.2.2'] },
  'V.2.15': { summary: 'Trading fours: soloists (often with the drummer) alternate four-bar phrases.', keyPoints: ['Alternate 4 bars.'], related: ['S.1.9'] },
  'V.2.16': { summary: 'Free jazz (Ornette Coleman, late 1950s on) abandons fixed chord changes and forms in favour of collective improvisation.', keyPoints: ['No fixed changes.'], related: ['V.3.6'] },
  'V.2.17': { summary: 'Bossa nova and samba harmony use rich chords (maj7, m9, 7♭9), chromatic bass lines and syncopated guitar patterns.', keyPoints: ['Rich chords, syncopation.'], related: ['C.4.31'] },
  'V.2.18': { summary: 'Gypsy jazz (Django Reinhardt, 1930s) features a driving "la pompe" rhythm, minor 6 chords, arpeggios and fast rest-stroke picking.', keyPoints: ['La pompe.', 'm6 chords.'], related: ['V.3.2'] },
  'V.2.19': { summary: 'Wes Montgomery played melodies in octaves with his thumb, producing a warm, thick sound.', keyPoints: ['Octave melodies.'], diagrams: [{ type: 'fretboard', notes: ['5:3:C', '3:5:C', '5:5:D', '3:7:D'], frets: [2, 8], caption: 'Octave shape: same finger pattern, skipping one string.' }], related: ['E.1.11'] },
  'V.2.20': { summary: 'Bebop heads (Charlie Parker, Dizzy Gillespie tunes) are fast, intricate melodies; learning them builds the bebop vocabulary.', keyPoints: ['Learn heads by ear.'], related: ['V.2.10', 'V.3.3'] },
  'V.2.21': { summary: 'Good starter standards: "Autumn Leaves", "Blue Bossa", "Summertime", "All the Things You Are", "Take the A Train", "So What", "Fly Me to the Moon", a 12-bar blues in F.', keyPoints: ['Start with a few.'], related: ['V.2.12'] },
  'V.2.22': { summary: 'Latin jazz combines jazz harmony with Afro-Cuban and Brazilian rhythms (clave, montuno).', keyPoints: ['Jazz + Latin rhythm.'], related: ['C.4.16'] },
  'V.2.23': { summary: 'Jazz fusion (late 1960s on: Miles Davis, Mahavishnu Orchestra, Weather Report) mixes jazz with rock and funk, electric instruments and odd meters.', keyPoints: ['Jazz + rock/funk.'], related: ['V.3.7'] },

  // ── V.3 History ─────────────────────────────────────────────
  'V.3.1': {
    summary: 'Jazz began in New Orleans around 1900, mixing blues, ragtime, brass bands and African rhythms, with collective improvisation (Louis Armstrong, Jelly Roll Morton).',
    keyPoints: ['New Orleans, c. 1900.'],
    diagrams: [{ type: 'timeline', events: [{ when: 'c. 1900', what: 'New Orleans jazz' }, { when: '1930s', what: 'Swing era' }, { when: '1940s', what: 'Bebop' }, { when: '1950s', what: 'Cool jazz, hard bop' }, { when: '1959', what: 'Modal jazz ("Kind of Blue")' }, { when: '1960s', what: 'Free jazz, post-bop' }, { when: '1970s', what: 'Fusion' }], caption: 'Jazz eras.' }],
    related: ['V.3.2'],
  },
  'V.3.2': { summary: 'The swing era (1930s–40s) was big-band dance music: Duke Ellington, Count Basie, Benny Goodman; guitarist Charlie Christian pioneered the electric guitar solo.', keyPoints: ['Big bands.', 'Charlie Christian.'], related: ['V.3.3'] },
  'V.3.3': { summary: 'Bebop (1940s: Charlie Parker, Dizzy Gillespie, Thelonious Monk) brought fast tempos, complex harmony and virtuoso improvisation.', keyPoints: ['Fast, complex.'], related: ['V.2.20'] },
  'V.3.4': { summary: 'Cool jazz (1950s: Miles Davis, Chet Baker, Dave Brubeck) was more relaxed, lighter and arranged.', keyPoints: ['Relaxed, arranged.'], related: ['V.3.5'] },
  'V.3.5': { summary: 'Hard bop (1950s: Art Blakey, Horace Silver) added blues and gospel feeling to bebop.', keyPoints: ['Blues + bebop.'], related: ['V.3.4'] },
  'V.3.6': { summary: 'Modal jazz and post-bop (1959 on: Miles Davis, John Coltrane, Wayne Shorter, Herbie Hancock) explored modes and freer harmony.', keyPoints: ['Modes, freedom.'], related: ['V.1.15'] },
  'V.3.7': { summary: 'Contemporary jazz spans fusion, smooth jazz, neo-bop and global influences; guitarists include Pat Metheny, John Scofield, Kurt Rosenwinkel and Julian Lage.', keyPoints: ['Many directions.'], related: ['V.2.23'] },
} satisfies DeepeningMap
