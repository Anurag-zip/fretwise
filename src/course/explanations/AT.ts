import type { ExplanationMap } from '../explanations'

// Section AT · Music Production & Technology Basics
export default {
  'AT.1.1': {
    body: [
      'A **DAW** (digital audio workstation) is software for recording, editing, arranging and mixing music. Popular options: **Reaper** (cheap, powerful), **Ableton Live** (loops and electronic music), **FL Studio** (beat-making), **Logic Pro** (Mac) and **Cubase**. All share the same basics: tracks, a timeline, a mixer, plugins and MIDI editing.',
    ],
    guitar:
      'Start with free options like Reaper\'s trial, GarageBand (Mac) or Cakewalk (Windows).',
    practice: ['Install a DAW, create a project at your song\'s tempo, and record a 4-bar guitar part to its click.'],
  },
  'AT.1.2': {
    body: [
      'An **audio interface** converts your guitar or microphone signal into digital audio for the computer. Plug your guitar into a **Hi-Z / instrument** input and use an amp simulator plugin, or mic your amp or acoustic guitar. Set the input gain so peaks reach about -12 to -6 dBFS, never clipping.',
    ],
    guitar:
      'For an acoustic, place a mic about 15–30 cm from where the neck meets the body, pointed toward the 12th–14th fret.',
    practice: ['Record a guitar part with the gain set so it peaks around -10 dBFS. Check for clipping.'],
  },
  'AT.1.3': {
    body: [
      '**MIDI** is a protocol that sends performance information, not audio: which **note**, how hard it was played (**velocity**, 0–127), and **control changes** (CC) such as modulation, sustain or volume. A MIDI track can be played through any virtual instrument and edited note by note.',
    ],
  },
  'AT.1.4': {
    body: [
      '**Sample rate** is how many times per second audio is measured (44.1 kHz for CDs, 48 kHz for video); it sets the highest recordable frequency. **Bit depth** is how precisely each sample is measured (16-bit or 24-bit), which sets the dynamic range. Recording at 24-bit / 48 kHz is a good standard.',
    ],
  },
  'AT.1.5': {
    body: [
      '**EQ** (equalisation) boosts or cuts frequency ranges to shape tone and make instruments fit together. For guitar: a **high-pass filter** around 80–100 Hz removes mud, cuts around 200–400 Hz reduce boxiness, and boosts around 2–5 kHz add presence.',
    ],
    guitar:
      'Your amp\'s bass, middle and treble knobs are a simple EQ.',
  },
  'AT.1.6': {
    body: [
      '**Compression** reduces the difference between loud and quiet parts. Key controls: **threshold** (level where it starts working), **ratio** (how much it reduces), **attack** and **release** (how fast it reacts). It evens out dynamics, adds sustain and punch, and glues mixes together.',
    ],
    guitar:
      'A compressor pedal evens out clean funk or country playing and adds sustain.',
  },
  'AT.1.7': {
    body: [
      '**Reverb** simulates a space (room, hall, plate, spring) and places sounds in depth. **Delay** repeats the sound after a set time; tempo-synced delays (like a dotted 8th) add rhythm and width. Use sends so several tracks share one reverb, and don\'t overdo it.',
    ],
    guitar:
      'Set a delay to a dotted 8th note at your song\'s tempo to get the classic rhythmic delay sound.',
  },
  'AT.1.8': {
    body: [
      '**Panning** places each sound left to right in the stereo field. Keep bass, kick and lead vocal centred; pan double-tracked rhythm guitars hard left and right for width; place other instruments to create space and clarity.',
    ],
    practice: ['Record the same rhythm guitar part twice and pan the takes hard left and right; compare with a single take in the centre.'],
  },
  'AT.1.9': {
    body: [
      '**Mixing** balances the tracks into a finished stereo recording: set **levels** first, then **panning**, **EQ** to give each part its own space, **compression** for control, and **reverb/delay** for depth. Compare with reference tracks on several speakers and headphones.',
    ],
  },
  'AT.1.10': {
    body: [
      '**Mastering** is the final step: subtle EQ, compression and **limiting** to reach a competitive loudness and consistent sound across a release, then preparing files for distribution. It cannot fix a bad mix.',
    ],
  },
  'AT.1.11': {
    body: [
      'Subtractive synthesis basics: an **oscillator** creates a waveform (sine, saw, square), a **filter** removes frequencies (a low-pass filter darkens the sound), an **envelope** (ADSR: attack, decay, sustain, release) shapes volume or filter over time, and an **LFO** modulates parameters periodically for vibrato or wobble.',
    ],
  },
  'AT.1.12': {
    body: [
      '**Loops** are repeating sections of audio or MIDI, the basis of much electronic music and hip-hop. **Quantisation** snaps notes to the nearest grid position for tighter timing; use partial quantisation or swing to keep a human feel.',
    ],
  },
  'AT.1.13': {
    body: [
      'Recording to a **click track** (a metronome in your headphones) keeps your tempo steady, makes editing and layering easy, and lets you use loops and quantisation. Set the song\'s tempo in the DAW before recording, and practise with the click first.',
    ],
    guitar:
      'Practise the part with Fretwise\'s metronome at the song tempo before recording.',
    practice: [
      'Play your part along with the metronome at the target tempo until it is steady for 2 minutes.',
      'Record it to a click in your DAW and check how close your notes are to the grid.',
    ],
  },
  'AT.1.14': {
    body: [
      '**Notation and tab software**: **Guitar Pro** and **TuxGuitar** (tab with playback), **MuseScore** (free notation and tab), **Sibelius** and **Dorico** (professional notation). They help you write, learn and share parts and play them back to check.',
    ],
    practice: ['Write out a riff or chord progression you know in MuseScore or TuxGuitar and play it back.'],
  },
  'AT.1.15': {
    body: [
      'A song has two copyrights: the **composition** (melody and lyrics, owned by songwriters and publishers) and the **sound recording** (the master, owned by the artist or label). Using either requires a licence: **mechanical** licences for covers, **sync** licences for video, and permission for samples.',
    ],
  },
  'AT.1.16': {
    body: [
      'To release music, use a **digital distributor** (DistroKid, TuneCore, CD Baby and others) to place songs on Spotify, Apple Music, YouTube Music and others. Register with a **performing rights organisation** to collect songwriting royalties.',
    ],
  },
  'AT.1.17': {
    body: [
      '**LUFS** (loudness units relative to full scale) measures perceived loudness. Streaming services normalise playback (Spotify to about -14 LUFS integrated), so over-compressing to sound louder gains nothing and can reduce dynamics and punch.',
    ],
  },
  'AT.1.18': {
    body: [
      '**Acoustic treatment** improves how a room sounds: **absorption** panels at first reflection points reduce echoes, **bass traps** in corners control boomy low frequencies, and **diffusers** scatter sound. It is different from soundproofing (which stops sound leaving).',
    ],
  },
  'AT.1.19': {
    body: [
      'For home vocal recording, use a decent condenser or dynamic mic, a **pop filter**, a quiet, treated (or heavily furnished) space, and keep a consistent distance of 10–20 cm. Set the gain to peak around -10 dBFS and record several takes for comping.',
    ],
  },
  'AT.1.20': {
    body: [
      '**Sound design** creates and shapes sounds: designing synth patches, processing recordings with effects, layering and manipulating samples. For guitarists, it includes crafting tones with amps, pedals and plugins.',
    ],
  },
} satisfies ExplanationMap
