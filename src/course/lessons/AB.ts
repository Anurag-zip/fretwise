import type { DeepeningMap } from '../explanations'

// Section AB · World music theory: deep lessons (merged on top of explanations/AB.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const LOOP = { label: 'Build the rhythm in the looper', to: '/looper' }

export default {
  // ── AB.1 Middle East and Mediterranean ──────────────────────
  'AB.1.1': { summary: 'An Arabic maqam is a melodic mode built from ajnas (small note groups), with a tonic, typical phrases, modulation paths and often quarter tones (e.g. Rast, Bayati, Hijaz, Saba).', keyPoints: ['Modes from ajnas.', 'Quarter tones.'], related: ['AB.1.2', 'AB.1.5'] },
  'AB.1.2': { summary: 'A jins (plural ajnas) is a 3–5 note building block (Rast, Bayati, Hijaz, Nahawand, Kurd, Saba). A maqam joins a lower and an upper jins.', keyPoints: ['3–5 note cells.'], diagrams: [{ type: 'table', head: ['Jins', 'Intervals (approx.)', 'Western approximation'], rows: [['Ajam', 'W W H', 'Major tetrachord'], ['Nahawand', 'W H W', 'Minor tetrachord'], ['Kurd', 'H W W', 'Phrygian tetrachord'], ['Hijaz', 'H +1½ H', 'Phrygian dominant'], ['Rast', 'W ¾ ¾', 'Needs quarter tones'], ['Bayati', '¾ ¾ W', 'Needs quarter tones']], caption: 'Common ajnas.' }], related: ['AB.1.1', 'F.1.5'] },
  'AB.1.3': { summary: 'Turkish makam theory divides the whole tone into 9 commas, giving many microtonal shades; makams have characteristic seyir (melodic paths).', keyPoints: ['9 commas per tone.', 'Seyir.'], related: ['AB.1.1'] },
  'AB.1.4': { summary: 'Persian classical music uses 12 dastgahs (modal systems) whose melodies (gushehs) are collected in the radif, learned by heart.', keyPoints: ['Dastgah and radif.'], related: ['F.5.7'] },
  'AB.1.5': { summary: 'Arabic music uses neutral intervals (roughly quarter tones), e.g. the "half-flat" E in maqam Rast, sitting between E♭ and E.', keyPoints: ['Neutral 3rds and 2nds.'], related: ['Z.1.10'] },
  'AB.1.6': { summary: 'Iqa’at are Arabic rhythmic modes made of dum (low) and tak (high) strokes, e.g. Maqsum (4/4), Saidi, Wahda, Samai (10/8).', keyPoints: ['Dum and tak.'], diagrams: [{ type: 'table', head: ['Beat', '1', '&', '2', '&', '3', '&', '4', '&'], rows: [['Maqsum', 'Dum', 'Tak', '', 'Tak', 'Dum', '', 'Tak', '']], caption: 'Maqsum rhythm.' }], related: ['C.3.9'], links: [LOOP] },
  'AB.1.7': { summary: 'Klezmer uses modes such as Freygish (Phrygian dominant) and Misheberakh (Dorian ♯4), with crying ornaments.', keyPoints: ['Freygish.', 'Misheberakh.'], related: ['G.3.4', 'G.3.5'], links: [sc('phrygian-dom', 'D', 'Freygish on D')] },
  'AB.1.8': { summary: 'Qawwali is Sufi devotional music from South Asia (Nusrat Fateh Ali Khan), with lead and chorus singers, harmonium, tabla and handclaps building to ecstatic climaxes.', keyPoints: ['Sufi devotion.', 'Call and response.'], related: ['AA.4.7'] },

  // ── AB.2 Africa and the Americas ────────────────────────────
  'AB.2.1': { summary: 'Sub-Saharan African music layers several rhythms in different groupings (3 against 2, 4 against 3) to create polyrhythm and cross-rhythm.', keyPoints: ['Layered cycles.'], related: ['C.4.9', 'C.4.11'] },
  'AB.2.2': { summary: 'A timeline (often played on a bell) is a fixed asymmetric pattern that orients all other parts, like the 12-pulse standard bell pattern.', keyPoints: ['Bell pattern guides the ensemble.'], diagrams: [{ type: 'rhythm', grid: 'x-x-xx-x-x-x', caption: 'The standard 12-pulse bell pattern.' }], related: ['C.4.16'], links: [LOOP] },
  'AB.2.3': { summary: 'Interlocking parts (hocket) split a melody between players, each playing only some notes, which combine into one line.', keyPoints: ['Shared melody.'], related: ['AB.2.8'] },
  'AB.2.4': { summary: 'Afro-Cuban music (son, rumba, mambo, salsa) is organised by the clave pattern, with tumbao bass and montuno piano.', keyPoints: ['Clave-based.'], related: ['C.4.16', 'X.1.17'] },
  'AB.2.5': { summary: 'Brazilian music: samba (Rio, 2/4, percussion-led), bossa nova (cool jazz harmony, gentle guitar), choro (virtuosic instrumental, 19th-century origin).', keyPoints: ['Samba, bossa, choro.'], related: ['C.4.31', 'V.2.17'] },
  'AB.2.6': { summary: 'Highlife (Ghana) and soukous (Congo) feature bright, interlocking guitar lines in high positions over dance grooves.', keyPoints: ['Bright interlocking guitars.'], related: ['AB.2.3'] },
  'AB.2.7': { summary: 'Afrobeat (Fela Kuti, 1970s Lagos) fuses highlife, funk and jazz with long grooves, horns and political lyrics.', keyPoints: ['Fela Kuti.'], related: ['C.4.30'] },
  'AB.2.8': { summary: 'The mbira (thumb piano) of the Shona people of Zimbabwe plays cyclic, interlocking patterns between two parts (kushaura and kutsinhira).', keyPoints: ['Interlocking cycles.'], related: ['AB.2.3'] },

  // ── AB.3 East and Southeast Asia ────────────────────────────
  'AB.3.1': { summary: 'Chinese music is often pentatonic (gong, shang, jue, zhi, yu ≈ 1 2 3 5 6); gongche notation uses characters for pitches.', keyPoints: ['Pentatonic modes.'], related: ['F.3.8'], links: [sc('major-pent', 'C', 'Pentatonic on the fretboard')] },
  'AB.3.2': { summary: 'Japanese traditional music uses In and Yo scales, values ma (meaningful silence), and includes gagaku (court music).', keyPoints: ['In/Yo scales.', 'Ma = space.'], related: ['F.3.5'], links: [sc('in-sen', 'E', 'In-sen scale')] },
  'AB.3.3': { summary: 'Javanese and Balinese gamelan use two tuning systems: slendro (5 roughly equal steps) and pelog (7 unequal steps, 5 often used), which differ between ensembles.', keyPoints: ['Slendro and pelog.'], related: ['Z.1.12'], links: [sc('pelog', 'C', 'Pelog approximation')] },
  'AB.3.4': { summary: 'Korean jangdan are rhythmic cycles (e.g. semachi, gutgeori) played on the janggu drum, often in compound triple feel.', keyPoints: ['Cyclic rhythms.'], related: ['AA.3.1'] },
  'AB.3.5': { summary: 'The guqin is a seven-string Chinese zither; its tablature notation describes finger actions rather than pitches.', keyPoints: ['Action-based tablature.'], related: ['B.2.18'] },
  'AB.3.6': { summary: 'Thai music traditionally uses a 7-tone roughly equal tuning; much Southeast Asian music is pentatonic and heterophonic.', keyPoints: ['7-TET-like tuning.'], related: ['U.1.5'] },

  // ── AB.4 Europe and the Americas ────────────────────────────
  'AB.4.1': {
    summary: 'Flamenco is organised by compás (rhythmic cycles, often 12 beats with accents on 3, 6, 8, 10, 12) and palos (styles: soleá, bulerías, alegrías). Harmony favours the Phrygian mode and the Andalusian cadence.',
    keyPoints: ['12-beat compás.', 'Phrygian, Andalusian cadence.'],
    diagrams: [{ type: 'table', head: ['Beat', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], rows: [['Soleá accents', '', '', 'X', '', '', 'X', '', 'X', '', 'X', '', 'X']], caption: 'The 12-beat soleá compás.' }],
    related: ['L.2.4', 'G.1.3'],
    links: [sc('phrygian-dom', 'E', 'E Phrygian dominant')],
  },
  'AB.4.2': { summary: 'Celtic music uses modes (Ionian, Mixolydian, Dorian, Aeolian), dance tunes in jig (6/8) and reel (4/4) time, and drones.', keyPoints: ['Modes.', 'Jigs and reels.'], diagrams: [{ type: 'strum', pattern: '6/8 D U D D U D', caption: 'Jig feel in 6/8.' }], related: ['AB.4.7', 'G.1.5'] },
  'AB.4.3': { summary: 'Balkan folk music uses additive (aksak) meters: 7/8, 9/8, 11/8 grouped in 2s and 3s.', keyPoints: ['Aksak meters.'], related: ['C.3.9'], links: [{ label: 'Practise odd meters', to: '/metronome' }] },
  'AB.4.4': { summary: 'Bluegrass (Bill Monroe, 1940s) uses acoustic string bands, fast tempos, Travis-style and flatpicking guitar, and the G-run; Appalachian music preserves older ballads and fiddle tunes.', keyPoints: ['Flatpicking.', 'G-run.'], diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|------------0---|\nD|--------0-2-----|\nA|--0-2-3---------|\nE|3---------------|', caption: 'A G-major run in bluegrass style (original example).', perBeat: 4, beatsPerBar: 2 }], related: ['X.1.15'] },
  'AB.4.5': { summary: 'Tango (Buenos Aires, late 19th century) has a dramatic 2/4 or 4/4 rhythm, minor keys and the bandoneón.', keyPoints: ['Argentine dance.'], related: ['C.4.17'] },
  'AB.4.6': { summary: 'Hawaiian slack-key guitar (kī hō‘alu) uses open tunings and fingerstyle patterns with a steady thumb bass.', keyPoints: ['Open tunings, thumb bass.'], related: ['W.1.12'] },
  'AB.4.7': { summary: 'Irish ornaments: cuts (quick upper grace note), taps (quick lower note), rolls (note–cut–note–tap–note).', keyPoints: ['Cuts, taps, rolls.'], related: ['D.3.2'] },
  'AB.4.8': { summary: 'Fado is Portuguese song of longing (saudade), accompanied by the Portuguese guitar and classical guitar.', keyPoints: ['Saudade.'], related: ['AB.4.9'] },
  'AB.4.9': { summary: 'Rebetiko is Greek urban folk music (early 20th century) with bouzouki and dromoi (modes similar to maqams).', keyPoints: ['Bouzouki, dromoi.'], related: ['AB.1.1'] },
  'AB.4.10': { summary: 'Mariachi (Mexico) combines violins, trumpets, guitar, vihuela and guitarrón, often in 3/4 and 6/8 with hemiola.', keyPoints: ['Hemiola.'], related: ['C.4.10'] },
  'AB.4.11': { summary: 'Andean music uses pentatonic melodies, panpipes (siku), quena flute and charango (small 10-string guitar).', keyPoints: ['Pentatonic, charango.'], related: ['AB.3.1'] },
} satisfies DeepeningMap
