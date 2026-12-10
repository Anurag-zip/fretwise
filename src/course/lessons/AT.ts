import type { DeepeningMap } from '../explanations'

// Section AT · Recording & production: deep lessons (merged on top of explanations/AT.ts).

const LOOPER = { label: 'Looper (record and export WAV)', to: '/looper' }

export default {
  'AT.1.1': { summary: 'A DAW (digital audio workstation) records, edits and mixes audio and MIDI; Reaper, Ableton, FL Studio, Logic and Cubase differ mostly in workflow.', keyPoints: ['Tracks, editing, mixing.'], related: ['AT.1.2', 'AT.1.9'], links: [LOOPER] },
  'AT.1.2': { summary: 'An audio interface converts guitar and mic signals to digital; plug a guitar into a Hi-Z (instrument) input and keep levels below clipping.', keyPoints: ['Hi-Z input.', 'Avoid clipping.'], related: ['AR.1.14', 'AT.1.4'] },
  'AT.1.3': { summary: 'MIDI sends instructions, not sound: note numbers, velocity (how hard) and controller (CC) messages.', keyPoints: ['Data, not audio.'], diagrams: [{ type: 'table', head: ['Message', 'Meaning'], rows: [['Note on/off', 'Which key, when'], ['Velocity', 'How hard (0–127)'], ['CC', 'Controls: modulation, sustain, volume']], caption: 'MIDI messages.' }], related: ['AT.1.11'] },
  'AT.1.4': { summary: 'Sample rate (44.1 or 48 kHz) sets the highest frequency captured; bit depth (24-bit) sets dynamic range.', keyPoints: ['48 kHz / 24-bit is standard.'], related: ['AT.1.2'] },
  'AT.1.5': { summary: 'EQ boosts or cuts frequency bands: cut mud (200–400 Hz), add presence (2–5 kHz), high-pass non-bass instruments.', keyPoints: ['Cut before boost.'], diagrams: [{ type: 'table', head: ['Range', 'Character'], rows: [['20–80 Hz', 'Sub, rumble'], ['80–250 Hz', 'Body, warmth'], ['250–500 Hz', 'Mud'], ['1–3 kHz', 'Presence, honk'], ['3–6 kHz', 'Bite, clarity'], ['8–16 kHz', 'Air, sparkle']], caption: 'Frequency ranges.' }], related: ['AR.1.4', 'AT.1.9'] },
  'AT.1.6': { summary: 'Compression reduces the range between loud and soft: threshold, ratio, attack and release shape how it reacts.', keyPoints: ['Threshold, ratio, attack, release.'], related: ['AR.1.10'] },
  'AT.1.7': { summary: 'Reverb places sounds in a space; delay adds echoes. Send them on aux buses so several tracks share one space.', keyPoints: ['Use sends.'], related: ['AR.1.8'] },
  'AT.1.8': { summary: 'Panning places instruments left to right; double-tracked guitars panned hard left and right make a wide stereo image.', keyPoints: ['Keep bass and vocals centred.'], related: ['AT.1.9'] },
  'AT.1.9': { summary: 'Mixing balances levels, pan, EQ, compression and effects so every part is heard and the song feels right.', keyPoints: ['Balance first.'], related: ['AT.1.5', 'AT.1.10'] },
  'AT.1.10': { summary: 'Mastering is the final polish: overall EQ, compression, limiting to target loudness, and consistency across tracks.', keyPoints: ['Final polish.'], related: ['AT.1.17'] },
  'AT.1.11': { summary: 'Synthesis basics: oscillators make the tone, filters shape it, envelopes (ADSR) shape it over time and LFOs add movement.', keyPoints: ['Osc → filter → amp.'], related: ['AT.1.20', 'A.2.1'] },
  'AT.1.12': { summary: 'Loops repeat sections; quantization snaps notes to the grid (use partial quantization to keep feel).', keyPoints: ['Grid vs feel.'], related: ['AT.1.13'], links: [LOOPER] },
  'AT.1.13': { summary: 'Record to a click track at the song’s tempo so parts line up and can be edited easily.', keyPoints: ['Set tempo first.'], related: ['C.2.3'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AT.1.14': { summary: 'Notation and tab software (MuseScore, Guitar Pro, Dorico) write and play back scores and tabs.', keyPoints: ['Write and hear.'], related: ['AQ.1.7'] },
  'AT.1.15': { summary: 'Copyright protects the composition (song) and the recording separately; covers need a mechanical licence, samples need clearance for both.', keyPoints: ['Song vs recording.'], related: ['AV.2.3'] },
  'AT.1.16': { summary: 'Distributors deliver releases to streaming services; register songs with a performing-rights organisation to collect royalties.', keyPoints: ['Distributor + PRO.'], related: ['AV.2.1'] },
  'AT.1.17': { summary: 'Loudness is measured in LUFS; streaming services normalise playback (around −14 LUFS), so over-limiting gains nothing.', keyPoints: ['Around −14 LUFS for streaming.'], related: ['AT.1.10'] },
  'AT.1.18': { summary: 'Room treatment: absorption panels at reflection points, bass traps in corners and diffusion for a more accurate sound.', keyPoints: ['Treat reflections and bass.'], related: ['AT.1.19'] },
  'AT.1.19': { summary: 'Recording vocals at home: a quiet, dead space, a pop filter, a consistent mic distance and a good headphone mix.', keyPoints: ['Quiet room, pop filter.'], related: ['AT.1.18', 'AU.1.1'] },
  'AT.1.20': { summary: 'Sound design creates new sounds through synthesis, sampling and effects processing.', keyPoints: ['Create, not just record.'], related: ['AT.1.11'] },
} satisfies DeepeningMap
