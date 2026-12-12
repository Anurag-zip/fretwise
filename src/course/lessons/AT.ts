import type { DeepeningMap } from '../explanations'

// Section AT · Recording & production: deep lessons (merged on top of explanations/AT.ts).

const LOOPER = { label: 'Looper (record and export WAV)', to: '/looper' }

export default {
  'AT.1.1': {
    more: [
      'All DAWs share the same basic ideas: tracks laid out on a timeline, a mixer with volume, pan and effects for each track, and support for both audio recordings and MIDI. They differ in workflow: Ableton Live is built around loops and live performance, FL Studio around pattern-based beat making, and Logic, Cubase and Reaper around traditional linear recording. Free options such as GarageBand (Mac) and Cakewalk (Windows) are good places to start.',
      'Choose one DAW and learn it well rather than switching often. As a first project, record a guitar part to a click, add a second guitar or bass, and balance the two with the volume faders. Learning the shortcuts for recording, cutting and looping speeds up everything afterwards.',
    ], summary: 'A DAW (digital audio workstation) records, edits and mixes audio and MIDI; Reaper, Ableton, FL Studio, Logic and Cubase differ mostly in workflow.', keyPoints: ['Tracks, editing, mixing.'], related: ['AT.1.2', 'AT.1.9'], links: [LOOPER] },
  'AT.1.2': {
    more: [
      'Small two-input interfaces are enough for most home guitarists. Set the input gain so your loudest playing peaks well below the red (around −12 to −6 dBFS), and listen through headphones or monitors connected to the interface rather than the computer’s built-in output to keep latency low. Most interfaces include a direct monitoring control that lets you hear yourself without delay.',
      'On guitar, plug into the instrument input, set the gain, and record a short riff in your DAW through an amp simulator plugin. If you hear a delay between playing and hearing, lower the buffer size in the DAW’s audio settings until it disappears.',
    ], summary: 'An audio interface converts guitar and mic signals to digital; plug a guitar into a Hi-Z (instrument) input and keep levels below clipping.', keyPoints: ['Hi-Z input.', 'Avoid clipping.'], related: ['AR.1.14', 'AT.1.4'] },
  'AT.1.3': {
    more: [
      'MIDI was introduced in 1983 so that synthesizers from different manufacturers could talk to each other, and it is still the standard for keyboards, drum machines, controllers and software instruments. Because MIDI is only instructions, you can change the instrument, tempo or individual notes after recording without losing quality.',
      'Guitarists can use MIDI through a MIDI guitar pickup or by programming parts with a keyboard or mouse. Try recording a simple bass line as MIDI in your DAW, then change the instrument from bass to piano and edit a wrong note to hear how flexible it is.',
    ], summary: 'MIDI sends instructions, not sound: note numbers, velocity (how hard) and controller (CC) messages.', keyPoints: ['Data, not audio.'], diagrams: [{ type: 'table', head: ['Message', 'Meaning'], rows: [['Note on/off', 'Which key, when'], ['Velocity', 'How hard (0–127)'], ['CC', 'Controls: modulation, sustain, volume']], caption: 'MIDI messages.' }], related: ['AT.1.11'] },
  'AT.1.4': {
    more: [
      'By the Nyquist theorem, a sample rate can only capture frequencies up to half its value, so 44.1 kHz captures up to about 22 kHz, just above the limit of human hearing. Bit depth sets the dynamic range: 16-bit gives about 96 dB, 24-bit about 144 dB, which leaves plenty of headroom when recording.',
      'For home recording, 44.1 or 48 kHz at 24-bit is ideal. Higher sample rates use more processing power and disk space with little audible benefit for most music. Choose a setting at the start of a project and keep it consistent.',
    ], summary: 'Sample rate (44.1 or 48 kHz) sets the highest frequency captured; bit depth (24-bit) sets dynamic range.', keyPoints: ['48 kHz / 24-bit is standard.'], related: ['AT.1.2'] },
  'AT.1.5': {
    more: [
      'EQ is about making space as much as improving a single sound. A guitar that sounds big alone may clash with bass and vocals in a mix, so engineers often cut some low end and certain mid frequencies from guitars to let other instruments through. Cutting usually sounds more natural than boosting.',
      'On guitar, record a part and apply a high-pass filter at 100 Hz, then sweep a narrow boost through the mids to find harsh or boxy frequencies, and cut them slightly. Compare the result in the context of the full mix, not soloed.',
    ], summary: 'EQ boosts or cuts frequency bands: cut mud (200–400 Hz), add presence (2–5 kHz), high-pass non-bass instruments.', keyPoints: ['Cut before boost.'], diagrams: [{ type: 'table', head: ['Range', 'Character'], rows: [['20–80 Hz', 'Sub, rumble'], ['80–250 Hz', 'Body, warmth'], ['250–500 Hz', 'Mud'], ['1–3 kHz', 'Presence, honk'], ['3–6 kHz', 'Bite, clarity'], ['8–16 kHz', 'Air, sparkle']], caption: 'Frequency ranges.' }], related: ['AR.1.4', 'AT.1.9'] },
  'AT.1.6': {
    more: [
      '**Attack** sets how quickly the compressor reacts, and **release** how quickly it lets go. A slow attack lets the pick’s transient through for punch, while a fast attack smooths it. **Make-up gain** restores the overall level after compression.',
      'On guitar, apply a compressor to a clean track with a 4:1 ratio and adjust the threshold until it reduces peaks by 3–6 dB. Change the attack and listen to how the pick attack changes. Use compression to make clean rhythm parts more even and sustained.',
    ], summary: 'Compression reduces the range between loud and soft: threshold, ratio, attack and release shape how it reacts.', keyPoints: ['Threshold, ratio, attack, release.'], related: ['AR.1.10'] },
  'AT.1.7': {
    more: [
      'Reverb and delay give depth and space, but too much makes a mix muddy and distant. Many engineers use them on aux sends so several tracks share the same space, and filter the low frequencies out of reverb to keep the mix clear.',
      'On guitar, add a short room reverb to a rhythm part and a longer plate or hall to a lead, then add a tempo-synced delay to the lead and adjust the mix so it is audible but not distracting.',
    ], summary: 'Reverb places sounds in a space; delay adds echoes. Send them on aux buses so several tracks share one space.', keyPoints: ['Use sends.'], related: ['AR.1.8'] },
  'AT.1.8': {
    more: [
      'Panning creates width and separation: instruments in the same frequency range are easier to hear when they come from different directions. Double-tracking (recording the same part twice and panning the takes left and right) is one of the most effective ways to make rhythm guitars sound big, because the small differences between takes create a natural stereo spread. Copying one take and panning it does not work the same way, because identical copies simply sound like one centred track.',
      'On guitar, record the same rhythm part twice, pan one take hard left and the other hard right, and listen to the width. Then place a lead guitar slightly off-centre and compare the mix in mono to check nothing disappears.',
    ], summary: 'Panning places instruments left to right; double-tracked guitars panned hard left and right make a wide stereo image.', keyPoints: ['Keep bass and vocals centred.'], related: ['AT.1.9'] },
  'AT.1.9': {
    more: [
      'A common mistake is reaching for effects before the balance is right. Many engineers start with every fader down, bring up the drums and bass, then add the other instruments one at a time, setting levels so each can be heard without dominating. Listening at low volume and on several systems (headphones, phone, car) reveals problems that one pair of speakers can hide.',
      'On guitar, mix a simple song with drums, bass and two guitars: set levels, pan the guitars, apply EQ to stop them clashing with the bass, and add a little reverb. Take regular breaks, because ears tire quickly and judgement changes after long sessions.',
    ], summary: 'Mixing balances levels, pan, EQ, compression and effects so every part is heard and the song feels right.', keyPoints: ['Balance first.'], related: ['AT.1.5', 'AT.1.10'] },
  'AT.1.10': {
    more: [
      'Mastering engineers listen with fresh ears in a carefully treated room, making small changes that help a song sound good on every system and consistent with the others on a release. Over-processing at this stage, especially heavy limiting, can squash the dynamics and make music tiring to listen to.',
      'For home projects, use gentle EQ and a limiter on the master bus, aiming for a loudness around −14 LUFS for streaming. Compare your track with a professionally mastered song at matched volume to judge tone and balance.',
    ], summary: 'Mastering is the final polish: overall EQ, compression, limiting to target loudness, and consistency across tracks.', keyPoints: ['Final polish.'], related: ['AT.1.17'] },
  'AT.1.11': {
    more: [
      'The envelope (often ADSR: attack, decay, sustain, release) shapes how the sound changes over time after a key is pressed: a fast attack and short decay make a pluck, a slow attack makes a pad. An **LFO** (low-frequency oscillator) modulates parameters such as pitch (vibrato), volume (tremolo) or filter cutoff (wobble), just like modulation pedals on guitar.',
      'On a free software synth, start from a saw wave, lower the filter cutoff to darken it, then shape the envelope to make a pluck and a pad. Add an LFO to the filter and listen to the rhythmic sweep. These are the same ideas used in guitar effects such as wah and auto-filter.',
    ], summary: 'Synthesis basics: oscillators make the tone, filters shape it, envelopes (ADSR) shape it over time and LFOs add movement.', keyPoints: ['Osc → filter → amp.'], related: ['AT.1.20', 'A.2.1'] },
  'AT.1.12': {
    more: [
      'Quantising fixes timing but can make a performance sound robotic if applied at 100%. Many DAWs offer partial quantisation (strength), swing settings and groove templates that keep some human feel. Loops are often built from short recordings repeated or from sample libraries.',
      'On guitar, record a short rhythmic part as audio and use your DAW’s audio quantise feature to tighten it slightly. Then build a short loop-based track with drums and bass, and record guitar over it in the Fretwise Looper or a DAW.',
    ], summary: 'Loops repeat sections; quantization snaps notes to the grid (use partial quantization to keep feel).', keyPoints: ['Grid vs feel.'], related: ['AT.1.13'], links: [LOOPER] },
  'AT.1.13': {
    more: [
      'Choose the tempo before recording, and use a count-in so you start together with the click. A click with accents on beat 1 or a simple drum loop is often easier to follow than a plain beep.',
      'On guitar, record a part with a click at a comfortable tempo, then listen back without the click to check your timing. Use the Fretwise Metronome to practise with a click before recording.',
    ], summary: 'Record to a click track at the song’s tempo so parts line up and can be edited easily.', keyPoints: ['Set tempo first.'], related: ['C.2.3'], links: [{ label: 'Metronome', to: '/metronome' }] },
  'AT.1.14': {
    more: [
      'MuseScore is a powerful free option for both notation and tab, while Sibelius and Dorico are used by professional composers and publishers. Many guitarists use Guitar Pro or TuxGuitar for tabs with playback.',
      'On guitar, write a short riff in tab software, add rhythm, and use playback to check it. Export it as a PDF to share with others.',
    ], summary: 'Notation and tab software (MuseScore, Guitar Pro, Dorico) write and play back scores and tabs.', keyPoints: ['Write and hear.'], related: ['AQ.1.7'] },
  'AT.1.15': {
    more: [
      'Using someone else’s song in a recording, video or performance usually needs a licence: covers need a mechanical licence for the composition, music in videos needs a sync licence, and public performances are covered by licences paid by venues and broadcasters to collecting societies. Samples need permission from both the composition owner and the recording owner. Rules differ between countries, so check the details where you live.',
      'For your own songs, keep records of when you wrote them (dated demos, lyric drafts) and agree credits and splits with co-writers in writing early on. Never post tabs or lyrics of copyrighted songs without permission; write your own material or use public-domain music instead.',
    ], summary: 'Copyright protects the composition (song) and the recording separately; covers need a mechanical licence, samples need clearance for both.', keyPoints: ['Song vs recording.'], related: ['AV.2.3'] },
  'AT.1.16': {
    more: [
      'Before releasing, make sure the mix and master are final, prepare artwork at the required size, and gather information such as songwriter credits and ISRC codes (most distributors provide these). Registering with a performing-rights organisation (such as PRS, ASCAP, BMI or IPRS in India) lets you collect royalties when your songs are played publicly.',
      'Plan the release: choose a date a few weeks ahead, share pre-save links, and prepare short videos or posts. Consistent releases often help artists grow more than occasional big releases.',
    ], summary: 'Distributors deliver releases to streaming services; register songs with a performing-rights organisation to collect royalties.', keyPoints: ['Distributor + PRO.'], related: ['AV.2.1'] },
  'AT.1.17': {
    more: [
      'LUFS measures loudness as people perceive it, rather than just the peaks, so a heavily compressed track and a dynamic one can be compared fairly. Because streaming services turn louder tracks down, crushing a master to make it louder brings no advantage and can make it sound worse after normalisation. True-peak limits (around −1 dBTP) prevent distortion when files are converted for streaming.',
      'Use a loudness meter plugin on your master to measure integrated LUFS and true peaks. Compare your track with commercial songs in the same genre at matched loudness, and aim for good dynamics rather than maximum volume.',
    ], summary: 'Loudness is measured in LUFS; streaming services normalise playback (around −14 LUFS), so over-limiting gains nothing.', keyPoints: ['Around −14 LUFS for streaming.'], related: ['AT.1.10'] },
  'AT.1.18': {
    more: [
      'Treatment is different from soundproofing: treatment improves how the room sounds inside, while soundproofing stops sound getting in or out, which needs heavy construction. For most home studios, a few absorption panels, bass traps and a rug make a big difference, and diffusers can help larger rooms sound natural.',
      'Place your desk and speakers symmetrically, usually firing along the length of the room, with speakers and your head forming a triangle. Use a mirror on the side walls to find first reflection points (where you see the speakers from the listening position) and put panels there.',
    ], summary: 'Room treatment: absorption panels at reflection points, bass traps in corners and diffusion for a more accurate sound.', keyPoints: ['Treat reflections and bass.'], related: ['AT.1.19'] },
  'AT.1.19': {
    more: [
      'Consistent distance from the mic keeps the tone and level steady, and a pop filter reduces bursts of air from “p” and “b” sounds. A dynamic microphone picks up less room sound than a condenser, so it can be better in an untreated room. Record several takes and choose the best phrases (comping) for a strong final performance.',
      'Warm up your voice, set the gain so your loudest notes peak around −10 dBFS, and record with headphones so the backing track does not leak into the mic. Hanging a duvet or using a reflection filter behind the mic can reduce room echo.',
    ], summary: 'Recording vocals at home: a quiet, dead space, a pop filter, a consistent mic distance and a good headphone mix.', keyPoints: ['Quiet room, pop filter.'], related: ['AT.1.18', 'AU.1.1'] },
  'AT.1.20': {
    more: [
      'For guitarists, sound design includes creating unusual tones with effects chains, using reverse delays, pitch shifting and granular effects, and processing recordings in a DAW. It also covers creating original sounds for film, games and electronic music.',
      'On guitar, record a short phrase and experiment with reversing it, adding long reverb and pitch shifting. Use the Fretwise Looper’s effects to layer textures, and save settings you like for future use.',
    ], summary: 'Sound design creates new sounds through synthesis, sampling and effects processing.', keyPoints: ['Create, not just record.'], related: ['AT.1.11'] },
} satisfies DeepeningMap
