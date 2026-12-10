import type { DeepeningMap } from '../explanations'
import type { TheoryDiagram } from '../theoryDiagrams'

// Section A · Sound, Acoustics & the Physics of Music: deep lessons (merged on top of explanations/A.ts).
// Figures are standard textbook values; frequencies are for A4 = 440 Hz equal temperament.

const STRINGS_HZ: TheoryDiagram = {
  type: 'table',
  head: ['String', 'Note', 'Frequency', 'Wavelength in air'],
  rows: [
    ['6 (low E)', 'E2', '82.4 Hz', '4.16 m'],
    ['5', 'A2', '110.0 Hz', '3.12 m'],
    ['4', 'D3', '146.8 Hz', '2.34 m'],
    ['3', 'G3', '196.0 Hz', '1.75 m'],
    ['2', 'B3', '246.9 Hz', '1.39 m'],
    ['1 (high e)', 'E4', '329.6 Hz', '1.04 m'],
  ],
  caption: 'The open strings of a guitar in standard tuning. Wavelength = speed of sound (343 m/s at 20 °C) ÷ frequency.',
}

export default {
  // ── A.1 Nature of Sound ─────────────────────────────────────
  'A.1.1': {
    summary: 'Sound is a vibration travelling through air (or any material) as waves of high and low pressure. Every musical idea, from pitch to tone to rhythm, is a pattern in that vibration.',
    more: [
      'A useful picture is a crowd doing "the wave" in a stadium: each person only stands up and sits down, yet the wave races around the stadium. Air molecules do the same thing. Each one only jiggles back and forth a tiny distance, but the **disturbance** travels outward at about **343 metres per second** (at room temperature). That is why you see lightning before you hear thunder, and why a drummer at the far end of a big stage can sound a hair late.',
      'A sound wave can be drawn as a graph of air pressure against time. Above the line is **compression** (molecules squeezed together), below it is **rarefaction** (molecules spread apart). A microphone does exactly this: its diaphragm moves with the pressure and turns the movement into an electrical signal that a recorder can draw. The waveforms you see in a recording app or in this app’s Looper are these pressure graphs.',
      'Three things are needed for any sound: a **source** that vibrates (string, reed, lips, speaker cone), a **medium** that carries the wave (air, water, wood, metal), and a **receiver** (an ear or a microphone). Take away the medium and there is no sound at all, which is why space is silent.',
    ],
    keyPoints: [
      'Sound = a vibration passed on through a medium as pressure waves.',
      'The molecules only move back and forth; the **wave** is what travels.',
      'In air at room temperature sound travels about 343 m/s (roughly 1 km every 3 seconds).',
      'Pitch, loudness and tone colour are all properties of the vibration.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 3, amp: 0.9, label: 'Air pressure over time' }], caption: 'A pure tone drawn as air pressure over time: above the line the air is squeezed (compression), below it the air is thinned out (rarefaction).' },
    ],
    examples: [
      'Clap once in a large empty room and listen: you hear your clap, then the room "answering" as the wave bounces off the walls.',
      'Put your ear on a table and tap the far end lightly: the sound arrives louder through the wood than through the air, because solids carry vibration very efficiently.',
      'Count the seconds between a lightning flash and its thunder and divide by 3: that is roughly how many kilometres away the storm is.',
    ],
    history: [
      'The ancient Greeks already guessed that sound was a motion of the air. In the 17th century Robert Boyle pumped the air out of a glass jar with a ringing bell inside and the sound faded away, showing that sound needs a medium. Isaac Newton made the first calculation of its speed (a little too low); Pierre-Simon Laplace corrected it in 1816 by taking into account that air warms slightly when it is compressed.',
    ],
    mistakes: [
      { mistake: 'Thinking air flows from the guitar to your ear, like wind.', fix: 'The air only shakes back and forth in place; the pattern travels. That is why sound can travel through a closed window.' },
      { mistake: 'Thinking louder sounds travel faster.', fix: 'All sounds travel at the same speed in the same air: a whisper and a shout arrive together. Loudness changes how big the vibration is, not how fast it moves.' },
    ],
    morePractice: [
      'Record yourself playing one note on your phone and zoom into the waveform until you can see the individual up-and-down cycles.',
      'Stand facing a wall about 20 m away and clap: see if you can hear the echo arrive (about 0.12 s later).',
    ],
    related: ['A.1.2', 'A.1.7', 'A.3.1'],
    links: [{ label: 'See your own sound as a waveform in the Looper', to: '/looper' }],
  },
  'A.1.2': {
    summary: 'Frequency is how many times a wave repeats each second (Hz) and sets the pitch; amplitude is how big the vibration is and sets the loudness; wavelength is the distance one cycle covers in space.',
    more: [
      'The three are linked by one simple formula: **speed = frequency × wavelength**. Because the speed of sound in air is fixed (about 343 m/s), a higher frequency must have a shorter wavelength. A low E on a bass (41 Hz) has a wavelength of more than 8 metres, longer than most rooms; the top of a cymbal’s sizzle (around 10,000 Hz) has a wavelength of about 3 centimetres. This is why bass travels through walls and floors while high frequencies are easily blocked by a pillow or a curtain.',
      '**Period** is the flip side of frequency: the time one cycle takes. At 440 Hz one cycle lasts 1/440 of a second, about 2.3 milliseconds. Musicians rarely use periods directly, but they explain why low notes "speak" slowly: a 41 Hz bass note needs almost 25 milliseconds just to complete one cycle, so a tuner needs a moment to recognise it.',
      'Amplitude is usually measured in **decibels** (see the next topics). On a waveform display it is simply the height of the wave. When a guitar note dies away, its amplitude shrinks while its frequency stays the same, which is exactly what you see when you record a single note: the wave gets smaller but the cycles stay the same width.',
    ],
    keyPoints: [
      'Frequency (Hz) → pitch. Double the frequency = one octave higher.',
      'Amplitude → loudness. Bigger vibration = louder.',
      'Wavelength = 343 m/s ÷ frequency: low notes have long waves, high notes short ones.',
      'Period = 1 ÷ frequency: the time one cycle takes.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 2, amp: 0.8, label: 'Lower frequency' }, { cycles: 4, amp: 0.8, label: 'Twice the frequency (an octave up)' }], caption: 'Same loudness, different pitch: the second wave repeats twice as often, so it sounds one octave higher.' },
      { type: 'wave', waves: [{ cycles: 3, amp: 0.95, label: 'Large amplitude (loud)' }, { cycles: 3, amp: 0.35, label: 'Small amplitude (soft)' }], caption: 'Same pitch, different loudness: the cycles are the same width, only their height changes.' },
      STRINGS_HZ,
    ],
    examples: [
      'The open A string vibrates at 110 Hz, the A at fret 12 at 220 Hz, the A at fret 17 on the high e string at 880 Hz: each octave doubles the number.',
      'A guitar note that rings out keeps its pitch while getting quieter: frequency constant, amplitude shrinking.',
    ],
    mistakes: [
      { mistake: 'Confusing amplitude (loudness) with frequency (pitch).', fix: 'Turning up the amp makes the wave taller, not faster. The note stays the same.' },
      { mistake: 'Thinking the "wavelength" is the length of the string.', fix: 'The string’s own vibration and the sound wave in the air are different things. The wave in the air is much longer: about 3 m for the open A, while the string is about 65 cm.' },
    ],
    morePractice: [
      'Use the tuner on your open strings and compare what it shows with the table above.',
      'Pick a note very softly, then very hard: on a recording, compare the height of the two waveforms.',
    ],
    related: ['A.1.3', 'A.1.4', 'B.1.7', 'E.1.18'],
    links: [{ label: 'Check your strings’ frequencies with the tuner', to: '/tuner' }],
  },
  'A.1.3': {
    summary: 'Frequency is the physical number of vibrations per second; pitch is how high or low we hear it. Our hearing works in ratios, so every doubling of frequency sounds like the same step: an octave.',
    more: [
      'Because pitch follows ratios, musicians measure small pitch differences in **cents**, not Hertz. One equal-tempered semitone is 100 cents and an octave is 1200 cents, whatever the register. Being 10 Hz sharp is a disaster on a low E (about 2 semitones!) but barely noticeable on a note at 2,000 Hz (under 9 cents). Cents put every register on the same scale, which is why tuners show them.',
      'The connection between note names and frequencies is set by a **reference pitch**. Today almost everyone uses **A4 = 440 Hz** (standardised internationally in 1939 and again by ISO in 1955). Every other note follows by multiplying or dividing by the twelfth root of 2 (about 1.0595) for each semitone. Some orchestras tune slightly higher (442 or 443 Hz) for brilliance, and baroque ensembles often tune lower (A = 415 Hz), roughly a semitone down.',
      'Perceived pitch is not perfectly tied to frequency. Very loud low tones can sound slightly flatter, a sound’s tone colour can make it seem higher or lower, and in a pitch illusion such as the Shepard tone the pitch seems to rise forever. The brain constructs pitch from the whole pattern of a sound, which is why we hear a clear pitch even when the fundamental frequency is missing (see A.2.10).',
    ],
    keyPoints: [
      'Pitch is the perception, frequency the measurement.',
      'Equal steps in pitch = equal **ratios** in frequency (octave = 2:1, semitone ≈ 1.0595:1).',
      '1 semitone = 100 cents; 1 octave = 1200 cents.',
      'Reference pitch today: A4 = 440 Hz.',
    ],
    diagrams: [
      { type: 'table', head: ['Note', 'Frequency', 'On the guitar'], rows: [['A1', '55 Hz', 'Below the guitar (bass guitar, fret 5 on the E string)'], ['A2', '110 Hz', 'Open 5th string'], ['A3', '220 Hz', '5th string, fret 12'], ['A4', '440 Hz', '1st string, fret 5'], ['A5', '880 Hz', '1st string, fret 17']], caption: 'Each A is double the frequency of the one below. The steps in Hertz grow, but each one sounds like the same octave.' },
      { type: 'keyboard', notes: ['A2', 'A3', 'A4'], labels: ['110', '220', '440'], range: ['C2', 'B4'], caption: 'Three octaves of A on the piano, with their frequencies in Hertz.' },
    ],
    history: [
      'Before standard pitch, "A" could be anywhere from about 400 to 460 Hz depending on the city and the century. In 1859 France fixed A at 435 Hz (the "diapason normal"). A 1939 international conference in London chose 440 Hz, which ISO confirmed in 1955 and again in 1975. The popular claim that 432 Hz is "natural" or "healing" has no scientific basis: it is simply a slightly flatter reference.',
    ],
    mistakes: [
      { mistake: 'Thinking the same number of Hertz is always the same musical step.', fix: 'Musical steps are ratios. 110 → 220 Hz and 440 → 880 Hz are both one octave.' },
      { mistake: 'Retuning to 432 Hz to make music sound "better".', fix: 'It only shifts everything about a third of a semitone down. Any benefit is taste, not physics. Play with others at A = 440 unless agreed otherwise.' },
    ],
    morePractice: [
      'Set the tuner’s reference to 432 Hz and then to 440 Hz, and notice how far the needle moves on the same string (about 32 cents).',
      'Tune your low E 10 Hz sharp (about 92 Hz) and listen to how far that is, then bring it back. Compare with how little 10 Hz changes a high note.',
    ],
    related: ['A.1.2', 'A.4.6', 'B.1.9', 'Z.1.7'],
    links: [{ label: 'Open the tuner (change the A4 reference)', to: '/tuner' }],
  },
  'A.1.4': {
    summary: 'Loudness is how strong a sound seems. It is measured in decibels (dB), a ratio scale: +10 dB sounds roughly twice as loud, and above about 85 dB long exposure damages hearing.',
    more: [
      'The decibel is a **logarithmic** unit because our ears cover an enormous range: the loudest sound we can bear carries about a million million (10¹²) times more energy than the quietest we can hear. Compressing that into numbers from 0 to about 130 makes it manageable. The rules of thumb: **+3 dB doubles the power** (two identical amps side by side), **+6 dB doubles the amplitude**, and **+10 dB is heard as roughly twice as loud**. So going from a 50-watt to a 100-watt amp adds only 3 dB: noticeably louder, but nowhere near twice as loud.',
      '**Intensity** is the physical power of the wave; **loudness** is the perception. They differ because our hearing is not equally sensitive at all frequencies: we hear best around 2,000–5,000 Hz and much less well at low frequencies, especially at low volume (see A.4.2). Two sounds with the same decibel reading can seem very different in loudness.',
      'Loudness also falls with distance: in the open, each **doubling of distance** lowers the level by about 6 dB. Indoors, reflections from the walls keep it higher. In music, loudness is written with **dynamics** (pp, p, mf, f, ff), and controlling it with your picking hand is one of the most expressive skills a guitarist has.',
    ],
    keyPoints: [
      'Decibels are a ratio scale: +3 dB = double power, +10 dB ≈ twice as loud.',
      'Hearing is most sensitive around 2–5 kHz.',
      'Each doubling of distance outdoors: about −6 dB.',
      'Protect your hearing: 85 dB for 8 hours is the usual limit, and the safe time halves for every +3 dB.',
    ],
    diagrams: [
      {
        type: 'table',
        head: ['Level', 'Example', 'Safe listening time (NIOSH)'],
        rows: [
          ['0 dB', 'Threshold of hearing', '—'],
          ['30 dB', 'Whisper, quiet bedroom', 'Unlimited'],
          ['60 dB', 'Normal conversation, unplugged acoustic guitar', 'Unlimited'],
          ['85 dB', 'Busy traffic, loud practice amp', '8 hours'],
          ['94 dB', 'Rehearsal with a drummer', 'About 1 hour'],
          ['100 dB', 'Loud band, headphones at maximum', '15 minutes'],
          ['110 dB', 'Front of a rock concert', 'About 1.5 minutes'],
          ['120–130 dB', 'Threshold of pain', 'Seconds'],
        ],
        caption: 'Typical sound levels. Exposure limits follow the NIOSH recommendation of 85 dBA for 8 hours, halved for every 3 dB more.',
      },
    ],
    history: [
      'The "bel" is named after Alexander Graham Bell. It was introduced at Bell Telephone Laboratories in the 1920s to measure loss in telephone lines; one tenth of a bel, the decibel, turned out to be about the smallest change in level people notice, so it became the everyday unit.',
    ],
    mistakes: [
      { mistake: 'Buying a 100 W amp to be "twice as loud" as a 50 W one.', fix: 'Double the power is only +3 dB. Speaker efficiency and size usually matter more than watts.' },
      { mistake: 'Practising for hours at loud volume without protection.', fix: 'Use musician’s earplugs (they reduce level evenly) at rehearsals and gigs, and keep headphone volume moderate. Hearing damage, including tinnitus, is permanent.' },
    ],
    morePractice: [
      'Use a free sound-level meter app and measure your practice volume at your ear. Is it above 85 dB?',
      'Play a phrase four times: pp, p, f, ff. Record it and check that the four levels really differ.',
    ],
    related: ['A.4.2', 'D.1.1', 'AT.1.17'],
  },
  'A.1.5': {
    summary: 'Timbre (tone colour) is what makes a guitar and a piano playing the same note at the same volume sound different. It comes from the mix of overtones in the sound and how they change over time.',
    more: [
      'Almost every musical sound is not one frequency but a stack: the **fundamental** (the note we name) plus **overtones** at higher frequencies (see A.2.1). The **relative strength** of each overtone is like a recipe. A flute’s recipe is nearly a pure fundamental with weak overtones, giving a soft, round tone. A trumpet or a distorted guitar has strong high overtones, giving a bright, cutting tone. A clarinet’s low register is strong in the odd overtones (1, 3, 5…) and weak in the even ones, which gives its hollow colour.',
      'The recipe is not fixed in time. The **attack** (the first few milliseconds) is full of noise and quickly changing overtones, and it is surprisingly important: if you cut off the attack of a recorded piano note, many people can no longer tell it is a piano. How the overtones fade (high ones usually die first, which is why a guitar note gets "darker" as it rings) is part of the timbre too.',
      'On the guitar you control timbre all the time. **Where you pick** changes which overtones are strong: near the bridge you excite many high overtones (bright, thin); over the neck you get mostly low ones (warm, round). The **pick** (thickness, material, angle), your **fingers** versus a pick, the **strings**, the **pickups** and **tone knob**, and effects like distortion and wah are all timbre tools.',
    ],
    keyPoints: [
      'Timbre = the recipe of overtones + how it changes over time (envelope).',
      'Bright sounds have strong high overtones; warm or dark sounds have weak ones.',
      'The attack carries much of an instrument’s identity.',
      'Picking position, pick, pickups and tone knob all change the overtone recipe.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 2, amp: 1, label: 'Fundamental' }, { cycles: 4, amp: 0.5, label: '2nd harmonic (½)' }, { cycles: 6, amp: 0.33, label: '3rd harmonic (⅓)' }], sum: true, caption: 'Same pitch, new tone colour: adding overtones to the fundamental changes the shape of the wave (here towards a brighter, sawtooth-like tone) but not its repeat rate, so the pitch stays the same.' },
      { type: 'table', head: ['Sound', 'Overtone recipe', 'Heard as'], rows: [['Flute, sine wave', 'Almost only the fundamental', 'Pure, round, soft'], ['Clarinet (low)', 'Mostly odd harmonics', 'Hollow, woody'], ['Nylon-string guitar', 'Strong low harmonics, high ones fade fast', 'Warm, gentle'], ['Steel-string near the bridge', 'Many strong high harmonics', 'Bright, twangy'], ['Distorted electric', 'Dense, strong high harmonics', 'Aggressive, sustained']], caption: 'Tone colour is the balance of overtones.' },
    ],
    examples: [
      'Play the same open string with the pick near the bridge, then over the 12th fret: same note, very different colour.',
      'Switch your electric between the neck and bridge pickups: the bridge pickup "hears" the string where high overtones are strong.',
      'Play a note on the B string at fret 5 and the same E on the high e string open: same pitch, slightly different timbre because of string thickness and length.',
    ],
    mistakes: [
      { mistake: 'Thinking tone lives only in the gear.', fix: 'Picking position, attack and fretting pressure change timbre as much as many pedals. "Tone is in the fingers" is partly true (see AR.1.15).' },
    ],
    morePractice: [
      'Play one note five times, picking at five points from the bridge to the neck. Describe each sound in one word.',
      'In the Looper, record one note and add a filter effect; sweep the cutoff and hear the high overtones disappear.',
    ],
    related: ['A.2.1', 'A.1.6', 'A.5.1', 'AR.1.15'],
    links: [{ label: 'Hear filters change timbre in the Looper', to: '/looper' }],
  },
  'A.1.6': {
    summary: 'An envelope describes how a sound’s level changes over time: Attack (how fast it starts), Decay (the drop after the peak), Sustain (the level while held) and Release (how it fades when let go).',
    more: [
      'ADSR comes from synthesisers, but every instrument has an envelope. A **guitar** has a very fast attack and no real sustain stage: the note peaks immediately and then decays continuously. A **bowed violin** can have a slow attack and a sustain as long as the bow lasts. An **organ** starts and stops almost instantly and holds a perfectly steady level in between. Envelope is a big part of timbre: a piano sound played backwards (slow swell, sudden stop) sounds like a different instrument.',
      'Guitarists shape envelopes constantly. **Volume swells** (rolling the volume knob up after picking) remove the attack and create violin-like pads. **Palm muting** shortens the decay. **Compression** raises the quiet tail of the note, making the sustain longer. **Distortion** squashes the decay so notes sustain much longer, which is why rock solos sing. Even **letting chords ring** versus **cutting them short** (staccato) is envelope control, and it is a big part of rhythm feel.',
      'In a mix, envelopes decide what cuts through. Instruments with sharp attacks (picked guitar, snare, piano) are heard clearly even when quiet; pads with slow attacks sit in the background. Arrangers use this: a strummed acoustic gives rhythm through its attacks, while sustained strings give a bed of harmony.',
    ],
    keyPoints: [
      'A = attack time, D = decay time, S = sustain level (a level, not a time), R = release time.',
      'Plucked and struck instruments: fast attack, no sustain.',
      'Bowed, blown and electronic sounds can hold a sustain.',
      'Volume swells, palm muting, compression and distortion all reshape a guitar’s envelope.',
    ],
    diagrams: [
      { type: 'table', head: ['Instrument', 'Attack', 'Decay / Sustain', 'Release'], rows: [['Acoustic guitar', 'Very fast (a few ms)', 'Decays all the time, no sustain', 'Fast if muted, slow if let ring'], ['Piano', 'Very fast', 'Decays slowly while the key is held', 'Damper stops it on release'], ['Violin (bowed)', 'Slow to medium', 'Sustains while bowing', 'Short'], ['Organ', 'Instant', 'Full sustain', 'Instant'], ['Synth pad', 'Slow (0.5–2 s)', 'Full sustain', 'Slow']], caption: 'Envelopes of common instruments.' },
      { type: 'rhythm', grid: 'x-x-x-x-', caption: 'Play this rhythm twice: once letting every chord ring into the next, once cutting each one short (staccato). Same notes, different envelopes, very different feel.' },
    ],
    history: [
      'The ADSR envelope was proposed by Vladimir Ussachevsky in the 1960s and built into Robert Moog’s modular synthesisers. Before that, electronic instruments like the early Hammond organ simply switched sounds on and off, which is one reason they sounded so unlike acoustic instruments.',
    ],
    mistakes: [
      { mistake: 'Treating Sustain as a length of time.', fix: 'Sustain is a **level**: how loud the sound stays while it is held. Attack, decay and release are times.' },
    ],
    morePractice: [
      'Try a volume swell: turn the guitar volume off, pick a chord, then roll the volume up over one beat. No attack, so it sounds like a bowed instrument.',
      'Play a chord progression first with ringing chords, then with every chord muted after one beat. Notice how the groove changes.',
    ],
    related: ['A.1.5', 'AM.1.18', 'AT.1.11', 'AT.1.6'],
    links: [{ label: 'Hear different envelopes: keys, pads and plucks in the Looper', to: '/looper' }],
  },
  'A.1.7': {
    summary: 'In a transverse wave the medium moves at right angles to the wave’s direction (a guitar string); in a longitudinal wave it moves along the direction of travel (sound in air).',
    more: [
      'A guitar involves both. The **string** vibrates transversely: it moves side to side while the waves travel along it to the nut and the bridge and reflect back. The **sound in the air** is longitudinal: the air is pushed and pulled in the same direction the sound travels. The guitar’s body converts one into the other: the string’s sideways motion rocks the bridge, the bridge makes the top plate pump in and out, and the top pushes the air.',
      'Longitudinal waves are harder to picture, so diagrams usually draw sound as a transverse-looking curve. The curve is a **graph** of pressure, not a picture of what the air is doing. A slinky spring shows both kinds: shake it sideways for a transverse wave, push and pull one end for a longitudinal one.',
    ],
    keyPoints: [
      'Transverse: motion across the direction of travel (strings, waves on water, light).',
      'Longitudinal: motion along the direction of travel (sound in air).',
      'Instrument bodies turn the string’s transverse vibration into longitudinal sound waves.',
    ],
    diagrams: [
      { type: 'table', head: ['', 'Transverse', 'Longitudinal'], rows: [['Medium moves', 'Across the direction of travel', 'Along the direction of travel'], ['Musical example', 'A vibrating string', 'Sound in the air, air in a flute'], ['Seen as', 'Up and down shape', 'Squeezed and stretched regions']], caption: 'The two kinds of mechanical wave.' },
    ],
    mistakes: [
      { mistake: 'Taking the wavy line in a sound diagram as the shape of the air.', fix: 'It is a graph of pressure against time. The air itself is compressed and stretched, not bent into curves.' },
    ],
    morePractice: [
      'Watch your low E string from the side while it rings: you are seeing a transverse wave. Then hold the guitar body against your chest and feel the top pumping the air.',
    ],
    related: ['A.1.1', 'A.2.4', 'A.3.1'],
  },
  'A.1.8': {
    summary: 'Resonance is an object’s tendency to vibrate strongly at its own natural frequencies. Sympathetic vibration is one object starting to vibrate because another nearby sounds one of those frequencies.',
    more: [
      'Everything that can vibrate has **natural frequencies**: a glass, a guitar string, a guitar body, a room. Push something at one of its natural frequencies and each push adds to the last, so the vibration grows: think of pushing a child on a swing exactly in time. This is resonance. Push at the wrong rate and the pushes cancel out.',
      'On the guitar, resonance is everywhere. The **body and air cavity** resonate at certain frequencies (an acoustic’s main air resonance is usually around 90–120 Hz), which is why each guitar has its own voice and why some notes "bloom" more than others. **Open strings** resonate sympathetically when you play notes that share their frequencies or overtones: play an A anywhere and the open A string (and partly the open E and D strings) start to ring by themselves. This adds richness, but in loud or high-gain playing it also adds unwanted noise, so you mute strings you are not playing.',
      'Some instruments are built around sympathetic strings: the **sitar** and the Norwegian **Hardanger fiddle** have extra strings that are never played but ring along, giving their shimmering sound. A **12-string guitar** and the sustain pedal on a **piano** (which lifts all dampers so every string can resonate) use the same effect.',
    ],
    keyPoints: [
      'Natural frequency: the rate at which something "wants" to vibrate.',
      'Resonance: pushes in time with that rate build a large vibration.',
      'Sympathetic vibration: an undamped string rings when its notes (or overtones) are played nearby.',
      'Mute unused strings to stop unwanted sympathetic ringing.',
    ],
    diagrams: [
      { type: 'fretboard', notes: ['6:5:A', '5:0:A'], frets: [0, 7], caption: 'Play A at fret 5 on the low E string, then stop it with your hand: the open A string keeps ringing, set in motion by sympathetic vibration.' },
    ],
    examples: [
      'Silently hold the strings at fret 12 of a chord, then shout or play loudly near the guitar and lift your hand: you hear the strings ringing.',
      'Sitar, Hardanger fiddle and viola d’amore all have sympathetic strings for extra resonance.',
      'A wolf tone on a cello (or a dead spot on a guitar neck) is resonance going wrong: the body resonance fights with one note.',
    ],
    history: [
      'Galileo described sympathetic vibration in 1638 in his "Two New Sciences", explaining how a pendulum can be set swinging by small pushes timed to its period and how a string sounds when another of the same pitch is played. The idea of resonance as a general principle was developed in the 19th century by Hermann von Helmholtz, whose glass "Helmholtz resonators" could pick out single frequencies from a complex sound.',
    ],
    mistakes: [
      { mistake: 'Letting open strings ring through a high-gain riff.', fix: 'Rest the side of your picking hand and spare fretting fingers on unused strings (see AH.2.9).' },
    ],
    morePractice: [
      'Play the A at fret 5 of the low E string, stop it, and listen to the open A ring. Try the same with D (fret 5 of the A string) and the open D.',
      'Play a high-gain riff with and without fret-hand muting and compare the noise.',
    ],
    related: ['A.2.1', 'A.3.1', 'AH.2.9'],
  },

  // ── A.2 Harmonic Series & Overtones ─────────────────────────
  'A.2.1': {
    summary: 'When a string or air column vibrates, it vibrates at its fundamental frequency and at the same time at 2×, 3×, 4×… that frequency. This family of whole-number multiples is the harmonic series, and it underlies tone colour, consonance, tuning and the shapes of harmonics on the guitar.',
    more: [
      'Take the open A string at 110 Hz. Its harmonics are 110, 220, 330, 440, 550, 660, 770, 880 Hz and so on. As notes, that is A2, A3, E4, A4, C♯5, E5, G5 (a little flat), A5. The intervals between neighbouring harmonics get smaller as you go up: an octave, then a fifth, a fourth, a major third, a minor third, a smaller minor third, a big whole step… The first six harmonics spell out a **major triad** (A, C♯, E), which is one reason the major chord sounds so stable.',
      'Each harmonic is a whole-number ratio of the fundamental, so the harmonic series is also a catalogue of **simple frequency ratios**: 2:1 octave, 3:2 fifth, 4:3 fourth, 5:4 major third, 6:5 minor third. Simple ratios share many overtones, which is the acoustic basis of consonance (A.2.6), and these ratios are the starting point of **just intonation** (Z.1.3). Equal temperament, the tuning of the guitar’s frets, approximates them: its fifths are almost perfect (2 cents flat) but its major thirds are about 14 cents wider than the 5:4 of the 5th harmonic, which is why a perfectly tuned guitar can sound slightly "off" on some chords.',
      'Brass players live inside the harmonic series: a bugle has no valves and can only play the notes of one series, which is why bugle calls use only a few notes (C, G, C, E, G…). On the guitar you can play the series directly as **natural harmonics** by touching a string at 1/2, 1/3, 1/4… of its length (A.2.5).',
    ],
    keyPoints: [
      'Harmonic n = n × the fundamental frequency.',
      'Harmonics 1–8 of A: A, A, E, A, C♯, E, G (flat), A.',
      'Intervals between harmonics: octave, 5th, 4th, major 3rd, minor 3rd…',
      'The series explains timbre, consonance, just intonation and guitar harmonics.',
      'The 7th harmonic is about 31 cents flat of the equal-tempered minor 7th; the 5th about 14 cents flat of the major 3rd.',
    ],
    diagrams: [
      { type: 'harmonics', count: 8, fundamental: 'A2', caption: 'The first eight harmonics of the open A string: the string vibrating in 1, 2, 3… parts, with the note each one sounds and how far it is from the equal-tempered note, in cents.' },
      { type: 'staff', clef: 'treble', items: ['A3', 'A4', 'E5', 'A5', 'C#6', 'E6', 'G6', 'A6'], labels: ['1', '2', '3', '4', '5', '6', '7', '8'], caption: 'The same series written for guitar (an octave above how it sounds, as guitar music always is). Harmonics 4, 5 and 6 form an A major triad.' },
      { type: 'table', head: ['Harmonics', 'Ratio', 'Interval'], rows: [['1 → 2', '2:1', 'Octave'], ['2 → 3', '3:2', 'Perfect fifth'], ['3 → 4', '4:3', 'Perfect fourth'], ['4 → 5', '5:4', 'Major third'], ['5 → 6', '6:5', 'Minor third'], ['6 → 7', '7:6', 'Small minor third'], ['7 → 8', '8:7', 'Large whole step']], caption: 'The intervals between neighbouring harmonics get smaller as the series rises.' },
    ],
    examples: [
      'Bugle calls such as "Taps" use only notes of one harmonic series.',
      'Natural harmonics at frets 12, 7, 5 and 4 of any guitar string play harmonics 2, 3, 4 and 5 of that string.',
      'Throat singers in Tuva and Mongolia shape their mouth to make single harmonics of their voice audible as a whistling melody.',
    ],
    history: [
      'Pythagoras (6th century BC) is credited with discovering that simple length ratios on a string (1:2, 2:3, 3:4) give the octave, fifth and fourth, using a one-string instrument called a monochord. In the 17th century Marin Mersenne noticed that a single string sounds several pitches at once, and around 1700 Joseph Sauveur explained them as the string vibrating in parts, coining the term "harmonics" and the word "node". Jean-Philippe Rameau based his whole theory of harmony on the series in his "Treatise on Harmony" (1722), and Hermann von Helmholtz’s "On the Sensations of Tone" (1863) used it to explain timbre and consonance scientifically.',
    ],
    mistakes: [
      { mistake: 'Thinking the harmonic series contains every note of the scale in tune.', fix: 'Only the low harmonics match common intervals closely. Harmonics 7, 11, 13 and 14 fall between the keys of a piano.' },
      { mistake: 'Mixing up "2nd harmonic" and "2nd overtone".', fix: 'The 2nd harmonic is the 1st overtone (the fundamental is harmonic 1). See A.2.3.' },
    ],
    morePractice: [
      'Play natural harmonics on the A string at frets 12, 7, 5 and 4 and check each against the table: A, E, A, C♯.',
      'Find the 7th harmonic on the low E string, just behind fret 3 (about fret 2.7). It sounds a slightly flat D.',
    ],
    related: ['A.2.2', 'A.2.3', 'A.2.5', 'A.2.6', 'E.1.18', 'Z.1.3'],
    links: [{ label: 'Practise intervals by ear', to: '/ear?mode=intervals' }],
  },
  'A.2.2': {
    summary: 'The fundamental is the lowest frequency in a pitched sound, the one the whole string vibrates at, and usually the one that gives the note its name.',
    more: [
      'In a harmonic sound every component is a multiple of the fundamental, so the fundamental is also the rate at which the **whole waveform repeats**. That repeat rate is what our brain locks on to as pitch. This is why the fundamental does not even have to be loud, or present, for us to hear the pitch (see A.2.10).',
      'On a string, the fundamental is set by length, tension and mass (A.3.2). Fretting a note shortens the vibrating length: fret 12 halves it (doubling the fundamental, one octave up), fret 7 makes it 2/3 long (a fifth up), fret 5 makes it 3/4 long (a fourth up). Tuners and pitch-detection software, like the one in this app, are essentially fundamental-finders: they look for the repeat rate of the signal.',
      'On low notes the fundamental is often weaker than the 2nd or 3rd harmonics, because small speakers and guitar bodies cannot move enough air at low frequencies. A guitar’s low E fundamental (82 Hz) is quite weak compared with its harmonics, yet we hear the pitch as E2 without trouble.',
    ],
    keyPoints: [
      'Fundamental = harmonic 1 = the lowest component = the repetition rate of the wave.',
      'It usually names the note, even when it is quiet.',
      'Fret 12 → ×2, fret 7 → ×1.5, fret 5 → ×1.33 of the open string’s fundamental.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 2, amp: 0.6, label: 'Fundamental' }, { cycles: 4, amp: 0.9, label: 'Strong 2nd harmonic' }, { cycles: 6, amp: 0.5, label: '3rd harmonic' }], sum: true, caption: 'Even when a harmonic is louder than the fundamental, the combined wave still repeats at the fundamental’s rate, so that is the pitch we hear.' },
    ],
    mistakes: [
      { mistake: 'Thinking a tuner reading "E" on the low string means only 82 Hz is sounding.', fix: 'Many harmonics are sounding at once; the tuner finds the repeat rate, which equals the fundamental.' },
    ],
    morePractice: [
      'Pluck the low E and use the tuner; then play the 12th-fret harmonic. The tuner shows E one octave higher: you removed the fundamental by touching the string’s middle.',
    ],
    related: ['A.2.1', 'A.2.3', 'A.2.10'],
    links: [{ label: 'See the fundamental of your notes in the tuner', to: '/tuner' }],
  },
  'A.2.3': {
    summary: 'All the frequency components of a sound are partials. Overtones are the partials above the fundamental. When partials are whole-number multiples of the fundamental they are called harmonics.',
    more: [
      'The numbering is a classic source of confusion: the **fundamental is the 1st harmonic and the 1st partial**, but it is not an overtone. So the **1st overtone is the 2nd harmonic**, the 2nd overtone the 3rd harmonic, and so on. When reading older books or physics papers, check which counting they use.',
      'The difference between "partial" and "harmonic" matters for instruments whose overtones are **not** exact multiples. Bells, drums, cymbals and marimba bars have **inharmonic** partials, which is why many of them do not have a clear pitch, and why a bell can sound one pitch while its strongest partial is another. Even guitar and piano strings are slightly inharmonic because the string is stiff (A.2.8).',
    ],
    keyPoints: [
      'Partial: any component. Harmonic: a partial at a whole-number multiple. Overtone: any partial above the fundamental.',
      'Harmonic n = overtone n − 1.',
      'Strings and wind instruments: (nearly) harmonic. Bells and drums: inharmonic.',
    ],
    diagrams: [
      { type: 'table', head: ['Frequency (open A)', 'Partial', 'Harmonic', 'Overtone'], rows: [['110 Hz', '1st', '1st', '— (fundamental)'], ['220 Hz', '2nd', '2nd', '1st'], ['330 Hz', '3rd', '3rd', '2nd'], ['440 Hz', '4th', '4th', '3rd'], ['550 Hz', '5th', '5th', '4th']], caption: 'Three ways of counting the same components.' },
    ],
    mistakes: [{ mistake: 'Saying "the first overtone is the octave above the fundamental, so the first harmonic is too".', fix: 'The first harmonic is the fundamental itself; the octave is the 2nd harmonic.' }],
    related: ['A.2.1', 'A.2.8', 'A.5.1'],
  },
  'A.2.4': {
    summary: 'A string fixed at both ends can only vibrate in patterns that fit a whole number of half-waves between them. These standing waves have nodes (points that do not move) and antinodes (points of greatest movement).',
    more: [
      'When you pluck, waves race along the string, bounce off the nut and the bridge and run back. Most of them cancel each other out; only those that fit exactly — 1, 2, 3, 4… half-waves along the string — reinforce themselves and survive. Those are the **standing waves**, and their frequencies are exactly the harmonic series. In mode 2 the string vibrates in two halves with a **node** in the middle (fret 12); in mode 3 in thirds with nodes at frets 7 and 19; in mode 4 in quarters with nodes at frets 5, 12 and 24.',
      'Two everyday guitar facts follow. Touching a node lightly kills every mode that has movement there and leaves the modes that already rest there: that is how **natural harmonics** work (A.2.5). And **picking at an antinode** of a mode excites it strongly while picking at its node cannot excite it at all: picking exactly at the 12th fret gives a round, hollow tone because the even harmonics (which have a node there) are missing.',
    ],
    keyPoints: [
      'Allowed patterns: whole numbers of half-waves along the string.',
      'Node = still point; antinode = point of greatest motion.',
      'Mode n has n − 1 nodes between the ends and sounds harmonic n.',
      'Touching a node gives a harmonic; picking at a node removes that harmonic from the tone.',
    ],
    diagrams: [
      { type: 'harmonics', count: 4, fundamental: 'E2', caption: 'The first four standing waves of the low E string. The still points between the ends are the nodes: the middle (fret 12) for mode 2, the thirds (frets 7 and 19) for mode 3, the quarters (frets 5, 12 and 24) for mode 4.' },
    ],
    history: [
      'Joseph Sauveur named nodes ("nœuds") and antinodes ("ventres", bellies) around 1700 after observing small paper riders on a string: they stayed on at the nodes and were thrown off at the antinodes. Michael Faraday and Ernst Chladni later made standing waves visible on vibrating plates covered with sand, the famous Chladni figures used by violin makers to check their tops.',
    ],
    morePractice: [
      'Pick the open low E right above the 12th fret, then near the bridge. The first sounds hollow and flute-like (missing even harmonics), the second bright.',
      'Lightly touch the string at fret 12, 7 and 5 while picking, and listen to which harmonics survive.',
    ],
    related: ['A.2.1', 'A.2.5', 'A.1.7'],
  },
  'A.2.5': {
    summary: 'Natural harmonics are played by lightly touching a string over a node (exactly above the fret, not behind it) and picking. Fret 12 gives the octave, fret 7 an octave and a fifth, fret 5 two octaves, fret 4 two octaves and a major third.',
    more: [
      'The positions mirror each other around the 12th fret: fret 7 and fret 19 give the same harmonic, as do frets 5 and 24 (well, the 24th-fret position), and fret 4, 9 and 16 all lie on nodes of harmonic 5. The lower the harmonic number, the louder and easier it is: the 12th-fret harmonic rings like a bell, the 4th-fret one needs precise touch and some brightness (bridge pickup, a little gain).',
      'Harmonics are a **tuning tool** (A.2.7), a **colour** (chimes in ballads, the "bell" intros of many rock songs) and a way to reach very high notes. Notation: in tab they are usually written in angle brackets, like `<12>`, or with "N.H." above the staff; in standard notation with a small circle above the note or a diamond-shaped note head.',
      'Use the table to know which note you get. On the low E string: fret 12 = E3, fret 7 = B3, fret 5 = E4, fret 4 = G♯4, about fret 3.2 = B4. On the G string: fret 12 = G4, fret 7 = D5, fret 5 = G5, fret 4 = B5.',
    ],
    keyPoints: [
      'Touch lightly directly over the fret wire, pick, then release.',
      'Fret 12 → harmonic 2 (octave). Fret 7 or 19 → harmonic 3 (octave + 5th). Fret 5 or 24 → harmonic 4 (2 octaves). Fret 4, 9 or 16 → harmonic 5 (2 octaves + major 3rd).',
      'Lower harmonic numbers ring louder and easier.',
    ],
    diagrams: [
      { type: 'fretboard', notes: ['6:12:E', '6:7:B', '6:5:E', '6:4:G#', '3:12:G', '3:7:D', '3:5:G', '3:4:B'], frets: [0, 12], caption: 'Natural harmonic notes on the low E and G strings at frets 4, 5, 7 and 12.' },
      { type: 'table', head: ['Fret (over the wire)', 'Harmonic', 'Interval above the open string', 'On low E'], rows: [['12', '2nd', 'Octave', 'E3'], ['7 or 19', '3rd', 'Octave + 5th', 'B3'], ['5 or 24', '4th', 'Two octaves', 'E4'], ['4, 9 or 16', '5th', 'Two octaves + major 3rd', 'G♯4'], ['≈ 3.2, 15.8', '6th', 'Two octaves + 5th', 'B4'], ['≈ 2.7', '7th', 'Two octaves + flat minor 7th', 'D5 (−31¢)']], caption: 'Where the natural harmonics are and what they sound.' },
    ],
    examples: [
      'Strum the harmonics at fret 12 across all six strings: an E minor chord an octave up, ringing like bells.',
      'Fret 7 harmonics on strings 4, 3 and 2 make a lovely chime: A, D and F♯ (an open D major sound).',
    ],
    mistakes: [
      { mistake: 'Pressing the string down to the fret.', fix: 'Just touch it, with no pressure, directly over the metal fret wire, not behind it as for a normal note.' },
      { mistake: 'Keeping the finger on the string after picking.', fix: 'Lift it a moment after you pick so the harmonic rings freely.' },
    ],
    morePractice: [
      'Play the 12th, 7th, 5th and 4th fret harmonics on every string and name each note.',
      'Write a short melody using only natural harmonics on strings 1–3.',
    ],
    related: ['A.2.4', 'A.2.7', 'AM.1.12', 'AM.1.13'],
    links: [{ label: 'Check harmonics with the tuner', to: '/tuner' }],
  },
  'A.2.6': {
    summary: 'Consonant intervals sound stable and blended; dissonant ones sound tense or rough. Acoustically, consonant intervals have simple frequency ratios, so their overtones line up; dissonant ones produce roughness from overtones that clash.',
    more: [
      'When two notes sound together, all their harmonics sound too. For an **octave** (2:1) every harmonic of the top note matches a harmonic of the lower one: perfect blend. For a **fifth** (3:2) many of them match. For a **minor second** (16:15) almost none match, and many of them are close but not identical, which produces fast **beating** (A.2.7) that the ear hears as **roughness**. Hermann von Helmholtz proposed this explanation in 1863; in 1965 Reinier Plomp and Willem Levelt showed that roughness is strongest when two tones are about a quarter of a **critical band** apart (A.4.3).',
      'Acoustics is only half the story. Which intervals count as consonant has changed through history: medieval theory treated thirds as dissonances, and Renaissance music accepted them; jazz treats a major 7th or a 9th in a chord as colour, not tension. Context matters too: a dissonance resolving to a consonance is the engine of tonal harmony. Music theory therefore talks about **sensory** consonance (the acoustics) and **musical** consonance (the style).',
    ],
    keyPoints: [
      'Simple ratios (2:1, 3:2, 4:3, 5:4, 6:5) → overtones align → consonant.',
      'Complex ratios (16:15, 45:32) → nearby overtones beat → rough, dissonant.',
      'Distortion exaggerates dissonance, which is why power chords (root + 5th) work best with high gain.',
      'Which intervals are "allowed" also depends on the style and era.',
    ],
    diagrams: [
      { type: 'table', head: ['Interval', 'Semitones', 'Just ratio', 'Usual feel'], rows: [['Unison', '0', '1:1', 'Perfect consonance'], ['Octave', '12', '2:1', 'Perfect consonance'], ['Perfect 5th', '7', '3:2', 'Perfect consonance'], ['Perfect 4th', '5', '4:3', 'Consonant (dissonant above the bass in classical theory)'], ['Major 3rd', '4', '5:4', 'Imperfect consonance'], ['Minor 3rd', '3', '6:5', 'Imperfect consonance'], ['Major 6th', '9', '5:3', 'Imperfect consonance'], ['Minor 6th', '8', '8:5', 'Imperfect consonance'], ['Major 2nd', '2', '9:8', 'Mild dissonance'], ['Minor 7th', '10', '16:9 or 9:5', 'Mild dissonance'], ['Tritone', '6', '45:32', 'Dissonance'], ['Major 7th', '11', '15:8', 'Sharp dissonance'], ['Minor 2nd', '1', '16:15', 'Sharp dissonance']], caption: 'Intervals from most to least consonant, with their just-intonation ratios.' },
      { type: 'fretboard', notes: ['5:3:C', '4:5:G', '3:4:B'], frets: [1, 7], caption: 'Compare C–G (a fifth: smooth) with C–B (a major seventh: tense), both on the A, D and G strings.' },
    ],
    history: [
      'Pythagorean theory (and medieval music after it) accepted only the octave, fifth and fourth as consonant, because only they had ratios built from 1, 2, 3 and 4. Gioseffo Zarlino in 1558 extended the list to ratios with 5 and 6 (his "senario"), giving thirds and sixths theoretical approval that composers had already granted them. Helmholtz’s roughness theory (1863) and Plomp and Levelt’s critical-band experiments (1965) gave the first scientific accounts.',
    ],
    mistakes: [
      { mistake: 'Thinking dissonance is "wrong" or bad.', fix: 'Dissonance creates tension and colour; tonal music moves by creating and resolving it. Blues and jazz keep many dissonances unresolved on purpose.' },
    ],
    morePractice: [
      'Play C (A string, fret 3) together with each note up to the next C on the D and G strings and rank the intervals from smoothest to roughest. Compare your ranking with the table.',
      'Play a power chord and a major-third dyad with heavy distortion: hear how the third turns muddy.',
    ],
    related: ['E.1.13', 'E.1.14', 'E.1.18', 'A.2.7', 'A.4.3'],
    links: [{ label: 'Train your ear on intervals', to: '/ear?mode=intervals' }],
  },
  'A.2.7': {
    summary: 'Two tones with slightly different frequencies interfere and produce beats: a pulsing in volume whose speed equals the difference between the frequencies. Tuning by ear means slowing the beats down until they disappear.',
    more: [
      'Where the two waves are in step, they add up (louder); a moment later they are out of step and cancel (quieter). The pattern repeats **|f₁ − f₂| times per second**. Tune two strings to 440 and 442 Hz and you hear a "wah-wah-wah" twice a second; at 440 and 440.5 Hz, once every two seconds. Above about 15–20 beats per second the pulsing turns into roughness, and further apart you hear two separate notes.',
      'The classic method compares harmonics. Touch the 5th-fret harmonic on the low E string (E4, about 329.6 Hz) and the 7th-fret harmonic on the A string (E4 from 3 × 110 = 330 Hz). Turn the A string’s peg slowly: the beats slow down and vanish when the two match. Repeat with the A and D strings (frets 5 and 7), the D and G strings, and the B and high e strings. For the G and B strings, compare the 4th-fret harmonic of the G string with the 5th-fret harmonic of the B string.',
      'One caution: harmonics give **pure** fifths (exactly 3:2) while the frets are **equal-tempered** (fifths 2 cents narrow). Over several strings these 2 cents add up, so after tuning by harmonics check the result with fretted octaves or a tuner. Beats are also behind the **chorus** effect and the shimmer of a 12-string guitar, where paired strings are never perfectly identical.',
    ],
    keyPoints: [
      'Beat rate = difference between the two frequencies.',
      'Fewer beats = closer in tune; no beats = in unison.',
      '5th-fret harmonic of one string vs 7th-fret harmonic of the next (but 4th vs 5th for G–B).',
      'Harmonic tuning gives pure fifths; check against a tuner or fretted octaves.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 10, amp: 0.5, label: '440 Hz' }, { cycles: 11, amp: 0.5, label: 'Slightly sharp' }], sum: true, caption: 'Two nearly equal frequencies: where the waves line up they reinforce, where they oppose they cancel. The combined sound swells and fades: these are beats.' },
      { type: 'fretboard', notes: ['6:5:E', '5:7:E', '5:5:A', '4:7:A', '4:5:D', '3:7:D', '3:4:B', '2:5:B', '1:7:B'], frets: [3, 8], caption: 'Harmonic pairs for tuning by beats: each pair sounds the same note when the strings are in tune.' },
    ],
    history: [
      'Tuning by counting beats was the professional method of piano tuners for centuries: to set equal temperament they tune fifths a little narrow so that they beat at an exact rate (about 0.6 beats per second for the fifth F3–C4). Joseph Sauveur measured frequencies using beats in the early 1700s.',
    ],
    mistakes: [
      { mistake: 'Turning the peg fast and overshooting.', fix: 'Make small turns and listen: if the beats speed up, you are going the wrong way.' },
      { mistake: 'Using the 5th/7th fret pair for the G and B strings.', fix: 'They are a major third apart: use the 4th-fret harmonic on G with the 5th-fret harmonic on B.' },
    ],
    morePractice: [
      'Detune the A string a little, then tune it back with the 5th/7th-fret harmonics, counting the beats as they slow down. Check with the tuner.',
      'Play the same note on two strings (5th fret of the B string and open high e) and bend one slightly to hear the beats appear.',
    ],
    related: ['A.2.5', 'AH.1.7', 'Z.1.6'],
    links: [{ label: 'Check your result with the tuner', to: '/tuner' }],
  },
  'A.2.8': {
    summary: 'Real strings are slightly stiff, so their higher partials vibrate a little faster than exact multiples of the fundamental. This inharmonicity makes high overtones sharp, shapes tone, and is why pianos are tuned with "stretched" octaves.',
    more: [
      'An ideal string is perfectly flexible. A real one resists bending, more so when it is **thick, short and loosely tensioned**. Short vibrating segments (high modes) feel that stiffness most, so their frequencies creep up. The effect is small on a long, thin string and large on a short, thick one: piano bass strings are made long and wound for this reason.',
      'Our ears judge octaves partly by matching a note’s upper partials, so piano tuners **stretch** the octaves: treble notes are tuned a bit sharp and bass notes a bit flat compared with exact equal temperament (the deviation curve is called the Railsback curve after its 1938 measurement). On the guitar, inharmonicity adds to the intonation problems of wound strings and short scale lengths and is one reason that saddles are compensated (set further back) for the thicker strings.',
    ],
    keyPoints: [
      'Stiff strings → partials sharper than whole-number multiples.',
      'Worse on thick, short, slack strings; better on long, thin, tight ones.',
      'Pianos use stretch tuning; guitars use saddle compensation.',
    ],
    history: [
      'O. L. Railsback measured the tuning of well-tuned pianos in 1938 and found the characteristic S-shaped stretch, explained by inharmonicity. Harvey Fletcher and colleagues later measured the inharmonicity of piano strings directly in the 1960s.',
    ],
    related: ['A.2.3', 'A.3.2', 'Z.1.14'],
  },
  'A.2.9': {
    summary: 'When two loud tones sound together, the ear (and any distortion) can produce extra tones at the difference and sum of their frequencies. The difference tone is the strongest and sometimes clearly audible as a low "ghost" note.',
    more: [
      'Play A3 (220 Hz) and E4 (330 Hz) loudly together: a faint A2 at 110 Hz (330 − 220) can appear, an octave below the lower note. This happens because our inner ear is slightly **non-linear** at high levels: it does not respond in perfect proportion to the sound, so it mixes the tones and creates new frequencies.',
      'Electric guitarists meet combination tones every day as **intermodulation distortion**. A distorted power chord (root + fifth) produces a strong difference tone an octave below the root, which makes the chord sound huge and heavy. A distorted major third produces difference tones that do **not** fit the chord, which is why thirds turn muddy with high gain. Organ builders used the effect deliberately in "resultant" bass stops, sounding two pipes a fifth apart to suggest a pipe twice as long.',
    ],
    keyPoints: [
      'Difference tone = f₂ − f₁ (strongest); sum tone = f₁ + f₂ (weaker).',
      'Produced by non-linearity: loud levels in the ear, or distortion.',
      'Power chords + distortion → a reinforcing low difference tone; thirds + distortion → clashing ones.',
    ],
    diagrams: [
      { type: 'table', head: ['Dyad', 'Frequencies', 'Difference tone', 'Fits the chord?'], rows: [['A3 + E4 (5th)', '220 + 330 Hz', '110 Hz = A2', 'Yes, an octave below the root'], ['A3 + A4 (octave)', '220 + 440 Hz', '220 Hz = A3', 'Yes, the root itself'], ['A3 + C♯4 (major 3rd)', '220 + 277 Hz', '57 Hz ≈ A♭1/A1', 'Not exactly: muddy with gain']], caption: 'Difference tones of common guitar dyads.' },
    ],
    history: [
      'The violinist Giuseppe Tartini described "terzo suono" (the third sound) in the early 18th century and used it to check his double stops: if the third sound was right, the intervals were in tune. The German organist Georg Andreas Sorge published the observation in 1745.',
    ],
    morePractice: [
      'With some distortion, play a power chord (frets 5–7 on the E and A strings), then a major third (frets 5 and 4): compare the low rumble.',
    ],
    related: ['A.2.6', 'A.2.10', 'AR.1.5'],
  },
  'A.2.10': {
    summary: 'We hear the pitch of a harmonic sound even when its fundamental frequency is missing: the brain works out the pitch from the pattern of the upper harmonics.',
    more: [
      'Play only 200, 300, 400 and 500 Hz together: there is nothing at 100 Hz, yet you hear a pitch of 100 Hz, because all those components are multiples of 100 and the combined wave repeats 100 times per second. This "residue" or "virtual" pitch shows that pitch is computed by the brain from the whole sound, not read off one frequency.',
      'It has practical consequences. **Phones** cut everything below about 300 Hz, yet men’s voices (fundamental around 100 Hz) still sound low. **Small speakers** and earbuds cannot reproduce a bass guitar’s low E (41 Hz) but you still hear the bass line, through its harmonics. Mix engineers exploit this with "harmonic enhancer" plugins that add upper harmonics so the bass is heard on small speakers.',
    ],
    keyPoints: [
      'Pitch = the repetition rate of the whole wave, inferred by the brain.',
      'The fundamental can be quiet or absent and the pitch remains.',
      'That is why bass lines are audible on phone speakers.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 4, amp: 0.6, label: '2nd harmonic' }, { cycles: 6, amp: 0.6, label: '3rd harmonic' }, { cycles: 8, amp: 0.6, label: '4th harmonic' }], sum: true, caption: 'Only harmonics 2, 3 and 4 are present, yet the total repeats twice in the window: at the rate of the missing fundamental, which is the pitch we hear.' },
    ],
    history: [
      'In 1841 August Seebeck showed with a siren that a pitch could be heard at a frequency not physically present, contradicting Georg Ohm’s view (1843) that the ear hears only the components that are there. The argument shaped hearing science for a century; J. F. Schouten’s "residue" experiments in 1940 settled that the brain derives pitch from periodicity.',
    ],
    morePractice: ['Listen to a bass-heavy song on your phone speaker and then on headphones: the bass line is still recognisable on the phone, but its lowest frequencies are gone.'],
    related: ['A.2.2', 'A.2.9', 'A.4.1'],
  },
  'A.2.11': {
    summary: 'Formants are fixed frequency regions that a resonating body or the vocal tract emphasises, whatever note is played. They are why vowels sound different, and why voices and instruments keep their character across their range.',
    more: [
      'A harmonic series is like a comb of frequencies that moves up and down with the note. A formant is like a **fixed lamp** shining on part of the comb: whatever note is sung, the harmonics that fall in the lit region are boosted. Your mouth and throat move the lamps when you change vowels. Each vowel has typical first and second formants (F1 and F2); "ee" has a low F1 and a high F2, "ah" a high F1 and a middle F2, "oo" both low.',
      'Formants explain why speeding up a recording makes voices sound like chipmunks: the formants move up with the pitch, which no human throat can do. Good pitch-shifting effects keep the formants in place. On the guitar, a **wah pedal** is a moving resonant filter that sweeps a formant-like peak, which is why it sounds like a voice saying "wah". A **talk box** sends the guitar sound into the player’s mouth so the mouth shapes real formants.',
      'Classical singers develop a "singer’s formant", a strong resonance around 2,500–3,200 Hz, which lets an unamplified voice cut through a full orchestra, whose energy is mostly lower.',
    ],
    keyPoints: [
      'Formant = a fixed frequency region of resonance, independent of the note.',
      'Vowels are defined by their formants (mainly F1 and F2).',
      'Wah pedals and talk boxes are formant effects.',
    ],
    diagrams: [
      { type: 'table', head: ['Vowel (as in)', 'F1', 'F2'], rows: [['"ee" (heed)', '≈ 270 Hz', '≈ 2,290 Hz'], ['"ah" (father)', '≈ 730 Hz', '≈ 1,090 Hz'], ['"oo" (who’d)', '≈ 300 Hz', '≈ 870 Hz'], ['"eh" (head)', '≈ 530 Hz', '≈ 1,840 Hz']], caption: 'Average first and second formants of some vowels for adult male speakers (Peterson and Barney, 1952). Women’s and children’s formants are higher.' },
    ],
    history: [
      'Hermann von Helmholtz identified vowel resonances with his resonators in the 1860s. Gunnar Fant’s "source–filter" theory of speech (1960) gave the modern account: the vocal folds are the source, the vocal tract the filter.',
    ],
    morePractice: ['Sing one note and slowly change the vowel from "oo" to "ah" to "ee": the pitch stays, the formants move. If you have a wah pedal, rock it slowly while saying the same vowels.'],
    related: ['A.5.6', 'A.1.5', 'AR.1.9'],
  },
  // ── A.3 Instruments & Room Acoustics ────────────────────────
  'A.3.1': {
    summary: 'A string instrument has three jobs: a string that vibrates, a bridge that passes the vibration on, and a body (or a pickup) that turns it into sound you can hear. The string alone moves almost no air.',
    more: [
      'On an **acoustic guitar** the chain is: string → saddle → bridge → **top** (soundboard) → air. The thin spruce or cedar top, held stiff by internal **bracing**, pumps the air like a loudspeaker cone. The air inside the box also resonates (the "Helmholtz" resonance of the body and sound hole, usually around 90–120 Hz on a dreadnought), boosting the low end. The back and sides reflect and colour the sound. A bigger body (dreadnought, jumbo) gives more bass; a smaller one (parlour, concert) a more focused, balanced tone.',
      'An **electric guitar** barely needs the body for volume. Its **magnetic pickups** are coils of fine wire wrapped around magnets: the vibrating steel string disturbs the magnetic field, which induces a tiny alternating voltage in the coil (Faraday’s law of induction) at exactly the string’s frequencies. The amplifier and speaker do the job the acoustic body did. That is why an electric needs steel strings (nylon is not magnetic) and why pickup **position** matters: a pickup near the bridge "sees" a part of the string rich in high harmonics, a neck pickup a part rich in the fundamental.',
      'A **classical guitar** uses lower-tension nylon strings and lighter, fan-braced tops, giving a warmer, rounder tone with less sustain. Other string families excite the string differently: **bowed** (violin: the bow’s stick-slip motion keeps the string vibrating), **struck** (piano: felt hammers), **plucked** (harp, harpsichord, guitar). The excitation shapes the envelope and timbre (A.1.6).',
    ],
    keyPoints: [
      'Acoustic: string → bridge → top → air. The top is the "speaker".',
      'Electric: string → magnetic field → coil voltage → amp → speaker.',
      'Bracing, body size, woods and strings all shape an acoustic’s voice.',
      'Pickup position changes tone because each spot on the string has a different mix of harmonics.',
    ],
    diagrams: [
      { type: 'anatomy', caption: 'The parts of the guitar involved in making sound: strings, nut, frets, saddle, bridge, top and sound hole (or pickups on an electric).' },
      { type: 'table', head: ['Guitar', 'Strings', 'How the sound gets out', 'Typical tone'], rows: [['Classical', 'Nylon, low tension', 'Light fan-braced top', 'Warm, round, short sustain'], ['Steel-string acoustic', 'Steel, high tension', 'X-braced top, body resonance', 'Bright, loud, full'], ['Solid-body electric', 'Steel', 'Magnetic pickups and an amp', 'Depends on pickups, amp and effects'], ['Semi-hollow / hollow', 'Steel', 'Pickups, plus a resonant body', 'Warmer, airy, prone to feedback when loud']], caption: 'How the main types of guitar make their sound.' },
    ],
    history: [
      'Around 1850–1870 the Spanish luthier Antonio de Torres fixed the shape of the modern classical guitar: a larger body, a 650 mm scale and fan bracing. In the United States, C. F. Martin’s company developed X-bracing in the mid-19th century, which later allowed the switch to louder steel strings, and Martin’s large "dreadnought" body (1916, popular from the 1930s) became the standard acoustic. The electric guitar came from the need to be heard in big bands: George Beauchamp’s "Frying Pan" lap steel (1931–32, Rickenbacker) had the first commercially successful magnetic pickup; Les Paul’s experimental "Log" (around 1940), Leo Fender’s Esquire/Broadcaster/Telecaster (1950–51) and the Gibson Les Paul (1952) made the solid body standard; Seth Lover’s humbucker (filed 1955) cancelled the hum of single coils.',
    ],
    mistakes: [
      { mistake: 'Putting nylon strings on an electric guitar (or steel on a classical).', fix: 'Magnetic pickups need steel strings, and a classical guitar’s light top and neck are not built for steel-string tension.' },
    ],
    morePractice: [
      'Play an unplugged electric next to an acoustic: hear how little sound the electric’s body makes on its own.',
      'On an electric, play the same chord on the neck, middle and bridge pickups and describe the difference.',
    ],
    related: ['A.1.8', 'A.3.2', 'AH.1.1', 'AH.1.2', 'AR.1.1'],
  },
  'A.3.2': {
    summary: 'A string’s pitch depends on three things (Mersenne’s laws): shorter, tighter and lighter strings sound higher. Frequency = (1 ÷ 2 × length) × √(tension ÷ mass per length).',
    more: [
      'In words: halve the **length** and the pitch goes up an octave (that is what fret 12 does). Quadruple the **tension** and the pitch goes up an octave too (frequency follows the square root of tension, so doubling the tension only raises it by about a tritone). Make the string **heavier** (a thicker or wound string) and it sounds lower at the same length and tension. Guitar strings use all three: same length, increasingly heavy strings from high e to low E, with tension set by the tuning pegs.',
      '**Scale length** is the vibrating length of the open string, from nut to saddle. Longer scales need more tension to reach the same pitch, so they feel stiffer, sound tighter and brighter, and handle low tunings better. That is why baritone guitars (27–30") and basses (34") are long, and why Fender guitars (25.5") feel slightly tighter than Gibsons (24.75"). **String gauge** (diameter, in thousandths of an inch) trades playability for tone and tuning stability: light strings (9–42) bend easily; heavier ones (11–52 and up) sound fuller, stay in tune better when tuned low, and fight back when you bend.',
      'Detuning lowers tension: in drop or down-tuned styles the strings get floppy and buzz, so players move to heavier gauges or longer scales. Each semitone down lowers tension by about 11%. String-makers publish tension charts; a typical set for standard tuning puts roughly 7–8 kg (15–18 lb) on each string, about 45–50 kg on the neck in total, which the **truss rod** counteracts.',
    ],
    keyPoints: [
      'Length ×½ → octave up. Tension ×4 → octave up. Mass ×4 → octave down.',
      'Longer scale → more tension for the same note → tighter, brighter feel.',
      'Heavier gauge → more tension → fuller tone, harder bends, better for low tunings.',
      'One semitone down ≈ 11% less tension.',
    ],
    diagrams: [
      { type: 'table', head: ['Instrument', 'Scale length'], rows: [['Gibson Les Paul, SG', '24.75" (629 mm)'], ['PRS (most models)', '25" (635 mm)'], ['Fender Stratocaster, Telecaster', '25.5" (648 mm)'], ['Classical guitar', '650 mm (25.6")'], ['Baritone guitar', '27"–30" (686–762 mm)'], ['Bass guitar (long scale)', '34" (864 mm)']], caption: 'Common scale lengths.' },
      { type: 'table', head: ['Set', 'Gauges (high e → low E)', 'Good for'], rows: [['Extra light', '.009 .011 .016 .024 .032 .042', 'Easy bends, vintage-style electrics'], ['Regular light', '.010 .013 .017 .026 .036 .046', 'All-round electric'], ['Medium', '.011 .014 .018 .028 .038 .049', 'Fuller tone, lower tunings'], ['Heavy (drop C and below)', '.012 .016 .024w .032 .042 .056', 'Down-tuned rock and metal'], ['Acoustic light', '.012 .016 .025 .032 .042 .053', 'Steel-string acoustic']], caption: 'Typical electric and acoustic string sets (in inches).' },
    ],
    history: [
      'Marin Mersenne, a French friar and mathematician, published the three string laws in his "Harmonie universelle" in 1636, building on observations by Vincenzo Galilei (Galileo’s father), who had found in the 1580s that pitch depends on the square root of tension, not on tension directly.',
    ],
    mistakes: [
      { mistake: 'Tuning a light-gauge set down to drop B and fighting the buzz.', fix: 'Use heavier strings (or a baritone) for low tunings, then adjust the setup.' },
      { mistake: 'Changing gauge without checking the setup.', fix: 'A big change in tension changes neck relief and intonation; adjust the truss rod and saddles (AH.1.9).' },
    ],
    morePractice: [
      'Play the 12th fret and the open string on each string: the length halves, the pitch doubles.',
      'Compare a bend on the B string with the same bend on the G string: the lighter string bends further with the same effort.',
    ],
    related: ['A.3.1', 'A.2.8', 'AH.1.4', 'AH.1.9', 'AH.3.1'],
  },
  'A.3.3': {
    summary: 'Wind instruments make a column of air vibrate. Its length sets the pitch; whether the pipe is open at both ends or closed at one decides which harmonics it can produce and how it overblows.',
    more: [
      'An **open pipe** (open at both ends, like a flute) supports all harmonics, and its lowest note has a wavelength of twice the pipe length. A **closed pipe** (closed at one end, like a clarinet, whose mouthpiece end is effectively closed) supports only the **odd** harmonics and sounds an octave lower than an open pipe of the same length. That is why a clarinet, about the same length as a flute, plays much lower and has its hollow tone (strong odd harmonics), and why it **overblows** a twelfth (to the 3rd harmonic) while a flute overblows an octave.',
      'The air column needs an exciter. In a **flute** the air stream splits on a sharp edge; in **reed** instruments (clarinet, saxophone, oboe) a reed opens and closes; in **brass** the player’s lips buzz. Brass instruments use the harmonic series directly: without valves only the notes of one series are available, and the valves (or trombone slide) add tubing to shift the whole series down by 1, 2, 3… semitones. Conical bores (saxophone, oboe) behave like open pipes and overblow octaves even though they have a reed.',
    ],
    keyPoints: [
      'Open pipe: all harmonics, overblows an octave (flute, recorder).',
      'Closed pipe: odd harmonics only, sounds an octave lower, overblows a twelfth (clarinet).',
      'Brass: lips + the harmonic series; valves or slide shift the series.',
    ],
    diagrams: [
      { type: 'table', head: ['Type', 'Example', 'Harmonics', 'Overblows'], rows: [['Open cylinder', 'Flute, recorder, open organ pipe', '1, 2, 3, 4…', 'Octave'], ['Closed cylinder', 'Clarinet, stopped organ pipe, pan flute', '1, 3, 5, 7…', 'Twelfth'], ['Cone', 'Saxophone, oboe, bassoon', '1, 2, 3, 4…', 'Octave'], ['Brass (lips)', 'Trumpet, trombone, horn', 'Harmonic series of the tube', 'Moves between harmonics']], caption: 'How air-column instruments behave.' },
    ],
    related: ['A.2.1', 'A.1.5', 'U.1.1'],
  },
  'A.3.4': {
    summary: 'In a room, sound reaches you directly and then as countless reflections. Reflections that arrive close together blend into reverberation; a single strong reflection that arrives late enough is heard as a separate echo.',
    more: [
      'The **direct sound** arrives first, then **early reflections** from nearby walls and floor (within about 50–80 ms), then a dense, fading wash of later reflections: the **reverb tail**. The ear fuses reflections that arrive within roughly 30–40 ms with the direct sound (the **precedence** or Haas effect), so they make the sound fuller rather than doubled. A reflection that arrives about 50–100 ms or later and is strong enough is heard as a distinct **echo**, as off a cliff or the back wall of a hall.',
      'Rooms are compared by their **reverberation time (RT60)**: how long it takes the sound to fall by 60 dB after it stops. A small, furnished room might be 0.3–0.5 s, a good concert hall about 1.8–2.2 s, a stone cathedral 5–10 s. Big, hard rooms have long reverb; soft furnishings, carpets, curtains and people absorb sound and shorten it. Music is written for its spaces: Gregorian chant suits a cathedral’s long reverb, fast rock suits a dry club.',
      'Recording engineers control the room: home studios add **absorption** (thick panels at the first reflection points) and **bass traps** in the corners, plus **diffusion** to scatter reflections. Artificial reverb and delay effects recreate rooms and echoes, and guitarists use them as part of their sound: slapback echo (one repeat about 80–150 ms later) for rockabilly and country, long reverbs for ambient, spring reverb for surf.',
    ],
    keyPoints: [
      'Direct sound → early reflections → reverb tail.',
      'Reflections within ~30–40 ms fuse with the sound; later, strong ones are heard as echoes.',
      'RT60: time for the sound to drop 60 dB. Hard, big rooms → long; soft, small rooms → short.',
      'Reverb and delay pedals and plugins imitate rooms and echoes.',
    ],
    diagrams: [
      { type: 'table', head: ['Space', 'Typical RT60', 'Suits'], rows: [['Vocal booth, treated studio', '0.2–0.4 s', 'Close, dry recording'], ['Living room', '0.4–0.6 s', 'Practice, small acoustic sets'], ['Club', '0.8–1.2 s', 'Amplified bands'], ['Concert hall', '1.8–2.2 s', 'Orchestral music'], ['Cathedral', '5–10 s', 'Chant, organ, slow choral music']], caption: 'Reverberation times of typical spaces.' },
    ],
    history: [
      'Wallace Clement Sabine founded architectural acoustics around 1895–1900 while fixing a lecture hall at Harvard. He found that reverberation time depends on the room’s volume and its total absorption (Sabine’s formula), and used it to design Boston Symphony Hall (1900), still one of the best halls in the world. Sam Phillips’s slapback echo at Sun Records in the 1950s, made with two tape machines, became the sound of early rock and roll.',
    ],
    morePractice: [
      'Clap in the bathroom, the bedroom and outdoors: compare the reverb.',
      'In the Looper, add a reverb effect to a recording and change the room size; then try a delay with one repeat at about 100 ms for slapback.',
    ],
    related: ['AR.1.8', 'AT.1.7', 'AT.1.18'],
    links: [{ label: 'Try reverb and delay on a track in the Looper', to: '/looper' }],
  },
  'A.3.5': {
    summary: 'When a sound source moves toward you, its pitch is heard higher; when it moves away, lower. This is the Doppler effect.',
    more: [
      'A source moving toward you squeezes its waves together (shorter wavelength, higher frequency); moving away, it stretches them. The formula for a moving source and a still listener is f′ = f × v ÷ (v ∓ vₛ), with v the speed of sound and vₛ the source speed. An ambulance passing at 30 m/s (108 km/h) sounds about 1.6 semitones high as it approaches and 1.5 semitones low as it leaves: the familiar drop of about three semitones as it passes.',
      'Music uses Doppler shifts on purpose. The **Leslie speaker**, built for the Hammond organ, has a rotating horn and drum: the sound source moves toward and away from you many times a second, producing a rich mix of pitch wobble (vibrato) and volume wobble (tremolo). Guitarists use Leslies and their imitations (the Uni-Vibe and rotary pedals) for a swirling sound.',
    ],
    keyPoints: [
      'Approaching → higher pitch; receding → lower.',
      'The faster the source, the bigger the shift.',
      'Rotary speakers use Doppler shifts as an effect.',
    ],
    history: [
      'Christian Doppler proposed the effect in 1842. In 1845 the Dutch scientist C. H. D. Buys Ballot tested it with trumpeters playing a steady note on an open railway carriage while musicians with perfect pitch on the platform reported the note they heard. Don Leslie built his rotating speaker in the late 1930s and early 1940s.',
    ],
    related: ['A.1.3', 'AR.1.7'],
  },

  // ── A.4 Psychoacoustics & Music Cognition ───────────────────
  'A.4.1': {
    summary: 'Psychoacoustics studies how we perceive sound: not what the sound is physically, but what we hear. Our hearing has limits, blind spots and built-in shortcuts, and music depends on all of them.',
    more: [
      'Some basic facts. The audible range is roughly **20 Hz to 20,000 Hz**, and the top falls with age and noise exposure (many adults hear little above 15 kHz). We notice pitch differences of a few **cents** in the middle range when two notes are compared one after the other, and level changes of about **1 dB**. Sensitivity peaks around **2–5 kHz**, the range of speech consonants and of the guitar’s "bite" (A.4.2). Short sounds seem quieter than long ones of the same level, and very short ones lose their pitch.',
      'Many musical effects are psychoacoustic: the missing fundamental (A.2.10), masking (A.4.3), octave equivalence (A.4.6), the way two notes fuse into one chord, the precedence effect that lets us locate sounds in rooms (A.3.4, A.5.4), and the "streaming" of a fast melody into two lines when its notes jump between registers, a trick Bach used in his solo violin music.',
      'Psychoacoustics is also the science behind audio technology. MP3 and AAC compression remove what we cannot hear because of masking; loudness meters (LUFS) weight frequencies by our sensitivity; "Haas" stereo widening, exciters and bass enhancers all play with perception.',
    ],
    keyPoints: [
      'Hearing range ≈ 20 Hz–20 kHz (less with age).',
      'Most sensitive around 2–5 kHz.',
      'Pitch differences of a few cents and level changes of about 1 dB are noticeable.',
      'Music and audio technology both build on how perception works, not just physics.',
    ],
    history: [
      'Gustav Fechner founded psychophysics in 1860 with the idea that perceived intensity grows with the logarithm of physical intensity (the Weber–Fechner law), which is the reason for decibels and cents. Helmholtz, Stumpf (who studied tone fusion in the 1880s–90s) and the Bell Labs researchers of the 1920s–30s (Fletcher, Munson) built the field.',
    ],
    morePractice: ['Find an online hearing-range test and see how high you can hear.'],
    related: ['A.4.2', 'A.4.3', 'A.2.10', 'AE.1.21'],
  },
  'A.4.2': {
    summary: 'Equal-loudness contours show that our ears are less sensitive to low and very high frequencies than to the middle, especially at low volume. A mix that sounds balanced loud can sound thin quietly, and the other way round.',
    more: [
      'Each contour joins the levels at which tones of different frequencies sound equally loud. At a quiet level, a 50 Hz tone needs about 30–40 dB more energy than a 3 kHz tone to sound as loud. As the volume goes up the contours flatten: bass and treble "come up" relative to the mids. The ear is most sensitive around 3–4 kHz, where the ear canal resonates.',
      'For musicians this explains several everyday puzzles. A guitar tone dialled in at home at low volume (often with boosted bass and treble, the "scooped" sound) turns boomy and harsh at band volume and disappears behind the drums. A mix done too loud sounds thin when played quietly. Old hi-fi amplifiers had a **loudness** button that boosted bass and treble at low volume to compensate. Mix engineers check mixes at several volumes and usually work at a moderate level.',
    ],
    keyPoints: [
      'Ears are most sensitive around 3–4 kHz.',
      'At low volume, bass and highs seem weaker; at high volume, more even.',
      'Set guitar tone at the volume you will play at.',
    ],
    diagrams: [
      { type: 'table', head: ['Frequency', 'Level needed to sound as loud as 1 kHz at 40 dB (approx.)'], rows: [['50 Hz', '≈ 70 dB'], ['100 Hz', '≈ 60 dB'], ['1 kHz', '40 dB'], ['3–4 kHz', '≈ 35 dB'], ['10 kHz', '≈ 50 dB']], caption: 'Rough values from the 40-phon equal-loudness contour (ISO 226). Low frequencies need much more level to sound equally loud.' },
    ],
    history: [
      'Harvey Fletcher and Wilden Munson measured the first curves at Bell Labs in 1933 (hence "Fletcher–Munson curves"). Robinson and Dadson re-measured them in 1956, and the current international standard is ISO 226 (2003, revised 2023).',
    ],
    mistakes: [{ mistake: 'Dialling in a scooped tone alone at bedroom volume and using it at a gig.', fix: 'Set your tone at performance volume and with the band; you usually need more mids than you think.' }],
    morePractice: ['Play a chord at low, medium and high amp volume without touching the EQ and describe how the bass and treble seem to change.'],
    related: ['A.1.4', 'A.4.1', 'AR.1.4', 'AT.1.17'],
  },
  'A.4.3': {
    summary: 'The ear analyses sound in overlapping frequency bands (critical bands). A loud sound can hide (mask) quieter sounds nearby in frequency, especially higher ones.',
    more: [
      'Think of the inner ear as a bank of about 24 overlapping filters (the **Bark** scale). Two tones in the same band interact: they beat, sound rough (A.2.6) and compete. Two tones in different bands are heard separately. Critical bands are roughly 100 Hz wide below 500 Hz and about a fifth of the centre frequency above that.',
      '**Masking** follows: a loud sound makes quieter sounds in its own band, and to a lesser extent in higher bands, inaudible. Low sounds mask high ones much more than the reverse (the "upward spread of masking"). This is why a loud bass or kick drum can swallow the body of a guitar, why vocals and guitars fight around 1–4 kHz, and why arrangers give each instrument its own register. MP3 compression exploits masking by throwing away what is masked.',
      'For guitarists, the practical lesson is about **space in the mix**: high-pass the guitar (cut below 80–100 Hz) so it doesn’t fight the bass, avoid playing in exactly the same register as the singer, and let two guitars play different voicings (one low, one with a capo or higher inversions) instead of the same chord shapes.',
    ],
    keyPoints: [
      'Critical band: the frequency range in which two tones interact.',
      'Masking: a loud sound hides quieter ones nearby, especially above it.',
      'Arrange and EQ so instruments occupy different ranges.',
    ],
    history: [
      'Harvey Fletcher introduced the critical band in 1940. Eberhard Zwicker defined the Bark scale in 1961 (named after Heinrich Barkhausen). Perceptual audio coding, including MP3 (standardised in 1993), is built on masking models.',
    ],
    morePractice: ['Record two guitar parts playing the same open chords; then re-record the second with a capo at fret 7 using different shapes. Compare how clearly each can be heard.'],
    related: ['A.2.6', 'A.4.1', 'AT.1.5', 'U.1.1'],
  },
  'A.4.4': {
    summary: 'Absolute (perfect) pitch is the rare ability to name or sing a note without any reference. Most musicians use relative pitch instead, and that is the more useful skill.',
    more: [
      'Someone with absolute pitch hears an F♯ the way most people see a colour: they just know it is F♯. It is often estimated at about **1 in 10,000** people in Western countries, but it is far more common among people who started music lessons very young, and among speakers of tonal languages such as Mandarin or Vietnamese who also had early training. That points to a critical period in early childhood when pitch labels can be learned.',
      'It is not a guarantee of musicality and can even get in the way: a piece transposed to another key, or an orchestra tuned to A = 415 Hz, can feel "wrong" to an absolute listener. Adults can improve their pitch memory with practice (for example by learning the sound of the open A string or the first note of favourite songs), but true absolute pitch is rarely acquired in adulthood.',
    ],
    keyPoints: [
      'Absolute pitch: naming notes without a reference. Rare (≈ 1 in 10,000).',
      'Linked to early training and tonal languages.',
      'Relative pitch can be learned by anyone and matters more for playing.',
    ],
    history: ['The young Mozart was famous for naming notes and noticing tiny pitch differences. Systematic research began in the late 19th century; Diana Deutsch’s work from the 2000s showed the much higher rates among tonal-language speakers.'],
    morePractice: ['Each morning, try to sing your open low E before checking it with the tuner. Over weeks, see if your guess gets closer.'],
    related: ['A.4.5', 'AE.1.15'],
    links: [{ label: 'Name notes by ear in the ear trainer', to: '/ear?mode=name' }],
  },
  'A.4.5': {
    summary: 'Relative pitch is hearing notes in relation to each other: recognising intervals, chord qualities and scale degrees. It is the musician’s most important listening skill and anyone can develop it.',
    more: [
      'With relative pitch you hear that a melody goes "up a fifth, down a step" or that a chord is minor, without knowing the absolute notes. Given one reference note (the key), you can then work out everything else. This is how most musicians play by ear, transcribe, improvise and sing in tune: the melody of "Happy Birthday" is the same tune in any key because the intervals are the same.',
      'It is trained step by step: first **same or different**, **higher or lower**; then **intervals** (often with reference songs); then **chord qualities** (major, minor, dominant 7th); then **scale degrees** against a tonic, which is the most musical way: you hear each note as a function in the key (the stable 1, the leaning 7 that wants to go to 1…). Singing is a powerful shortcut: if you can sing an interval, you can usually hear it.',
    ],
    keyPoints: [
      'Relative pitch = hearing intervals and functions, not absolute note names.',
      'Train: higher/lower → intervals → chord qualities → scale degrees in a key.',
      'Singing what you play builds it fastest.',
    ],
    diagrams: [
      { type: 'table', head: ['Interval', 'Reference melody (opening)'], rows: [['Minor 2nd (up)', 'The "Jaws" film theme'], ['Major 2nd (up)', 'Happy Birthday (second note)'], ['Major 3rd (up)', 'When the Saints Go Marching In'], ['Perfect 4th (up)', 'Here Comes the Bride (Wagner)'], ['Perfect 5th (up)', 'Twinkle, Twinkle, Little Star'], ['Major 6th (up)', 'My Bonnie Lies over the Ocean'], ['Octave (up)', 'Somewhere over the Rainbow']], caption: 'Classic interval reference tunes (song names only). Pick your own if you know better ones.' },
    ],
    morePractice: [
      'Play two notes on the guitar, sing them back, then name the interval.',
      'Play a I–IV–V–I in G, then a random note from the G major scale: sing it and find its scale degree.',
    ],
    related: ['A.4.4', 'AE.1.2', 'AE.1.6', 'E.2.1'],
    links: [
      { label: 'Interval ear training', to: '/ear?mode=intervals' },
      { label: 'Guided ear-training path', to: '/ear?mode=path' },
    ],
  },
  'A.4.6': {
    summary: 'Notes an octave apart sound like "the same note, higher or lower", which is why they share a name. This octave equivalence is found in almost every musical culture.',
    more: [
      'An octave is a 2:1 frequency ratio: every harmonic of the higher note is also a harmonic of the lower one, so the two blend almost perfectly. The brain treats them as the same **pitch class** (A.4.7) with different **heights**. When men and women sing a song "in unison", they usually sing an octave apart without noticing.',
      'Octave equivalence is why music uses a small set of note names that repeat (seven letters and their sharps/flats), why chords keep their identity whatever octave their notes are in (C–E–G and E–G–C are both C major), and why scales are defined within one octave. On the guitar, octave shapes are one of the fastest ways to learn the fretboard: the same note appears two strings higher and two frets up (or three frets up when the B string is involved).',
    ],
    keyPoints: [
      'Octave = 2:1 → near-perfect blend → heard as the same note.',
      'Note names, chords and scales all assume octave equivalence.',
      'Guitar octave shape: two strings up, two frets up (three across the G–B pair).',
    ],
    diagrams: [
      { type: 'keyboard', notes: ['C3', 'C4', 'C5'], range: ['C3', 'C5'], caption: 'Three Cs, each an octave (12 semitones, double the frequency) above the last.' },
      { type: 'fretboard', notes: ['6:3:G', '4:5:G', '5:3:C', '3:5:C', '4:2:E', '2:5:E'], frets: [0, 7], caption: 'Octave shapes: two strings up and two frets up, or three frets up when you cross to the B string.' },
    ],
    morePractice: [
      'Find every G on the neck by jumping in octave shapes from the G at fret 3 of the low E string.',
      'Sing a note, then sing it an octave higher (or lower), and check both on the guitar.',
    ],
    related: ['A.4.7', 'E.1.11', 'AI.1.1'],
    links: [{ label: 'Fretboard note game', to: '/ear?mode=fretboard' }],
  },
  'A.4.7': {
    summary: 'A pitch class is all the notes with the same name in every octave (all the Cs, all the F♯s…). There are 12 pitch classes, often numbered 0 (C) to 11 (B). Pitch chroma is the "which note" quality, pitch height the "how high".',
    more: [
      'Psychologists describe pitch as having two dimensions: **height** (low to high, endlessly) and **chroma** (the position within the octave, which cycles). A picture of this is a spiral: going up an octave brings you round to the same chroma, one floor higher. Music theory uses the same idea when it talks about pitch classes: C4 and C6 are different **pitches** but the same **pitch class**.',
      '**Integer notation** numbers the pitch classes from C = 0 to B = 11, counting semitones, so enharmonic notes share a number (C♯ = D♭ = 1). It makes calculations easy: transposing by 7 semitones is just adding 7 (and taking the remainder after 12). It is the basis of post-tonal **set theory** (Section Y) and is used inside software, including this app’s theory engine.',
      'The **Shepard tone** illusion separates the two dimensions: a chord of octave-spaced tones keeps rising in chroma while its height stays the same, so it seems to climb forever, like a sonic barber’s pole.',
    ],
    keyPoints: [
      'Pitch = a specific note (C4). Pitch class = all octaves of it (C).',
      '12 pitch classes, 0–11 from C; enharmonic notes share a number.',
      'Height (how high) vs chroma (which note in the octave).',
    ],
    diagrams: [
      { type: 'table', head: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10 (t)', '11 (e)'], rows: [['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B']], caption: 'Pitch-class integers. In set theory 10 and 11 are often written t and e.' },
    ],
    history: ['The helix model of pitch was proposed by Moritz Drobisch in 1855 and popularised by Roger Shepard, who created the endlessly rising Shepard tone in 1964. Milton Babbitt and Allen Forte developed integer pitch-class notation for analysing atonal music in the 1950s–70s.'],
    related: ['A.4.6', 'B.1.13', 'B.1.6'],
  },
  'A.4.8': {
    summary: 'Much of music’s emotional power comes from expectation: we constantly predict what comes next, and music plays with those predictions by confirming them, delaying them or surprising us.',
    more: [
      'Listeners who have heard a lot of music in a style learn its statistics without knowing it: after a dominant chord, the tonic is likely; after a leap, a step back; after four bars, a cadence. When a prediction is confirmed we feel satisfaction and closure. When it is **delayed** (a suspension, a long dominant pedal before the return) tension builds. When it is **violated** (a deceptive cadence V–vi, an unexpected key change, a missing beat) we feel surprise, which can be thrilling if it still makes sense.',
      'Composers and songwriters use this constantly: the build-up before a drop in dance music, the "fake ending" before a final chorus, the truck-driver key change up a step for the last chorus, a syncopation that pushes a beat early. The chills many people feel at certain moments in music are linked to strong expectation and its release, and brain-imaging studies have found dopamine released both in anticipation of and at the peak moment.',
    ],
    keyPoints: [
      'We predict what comes next from what we have heard before.',
      'Confirmation → closure; delay → tension; surprise → emotion (if it still makes sense).',
      'Cadences, suspensions, deceptive cadences, build-ups and drops all work on expectation.',
    ],
    diagrams: [
      { type: 'staff', clef: 'treble', items: ['G4+B4+D5', 'C4+E4+G4', '|', 'G4+B4+D5', 'A4+C5+E5'], labels: ['V', 'I (expected)', 'V', 'vi (surprise)'], caption: 'In C major, V → I fulfils the expectation (an authentic cadence); V → vi swaps the expected chord for a related one (a deceptive cadence).' },
    ],
    history: ['Leonard Meyer’s "Emotion and Meaning in Music" (1956) argued that musical emotion arises when expectations are inhibited. Eugene Narmour’s implication–realization model (1990) and David Huron’s "Sweet Anticipation" (2006) developed the idea; Valorie Salimpoor and colleagues measured the dopamine response in 2011.'],
    morePractice: ['Play G → C (expected) and then G → Am (deceptive) in a loop and describe the difference in feeling.'],
    related: ['M.1.1', 'A.4.10', 'S.1.1'],
    links: [{ label: 'Build progressions and hear the cadences', to: '/progressions' }],
  },
  'A.4.9': {
    summary: 'Groove is the feeling that makes you want to move to music. It comes from our tendency to lock our body’s rhythms to a steady pulse (entrainment) combined with just enough syncopation and microtiming to keep us engaged.',
    more: [
      '**Entrainment** is the synchronising of body rhythms (foot tapping, head nodding, walking) to an external beat; most people do it automatically between about 60 and 160 BPM, most comfortably near 120. Groove research has found that music with a **medium amount of syncopation** makes people want to move most: too little is boring, too much and the pulse gets lost. Bass and kick drum carry the pulse; off-beat hi-hats, guitar "chucks" and syncopated bass notes provide the push.',
      '**Microtiming** is the tiny placement of notes before or after the exact grid: playing "behind the beat" feels laid-back (common in soul, R&B and hip-hop), "on top of" or ahead of it feels urgent (punk, some funk). Musicians talk about the **pocket**: everyone agreeing on where the beat really is. For a guitarist in a rhythm section, locking with the drummer’s hi-hat and kick matters more than flashy chords.',
    ],
    keyPoints: [
      'Entrainment: the body syncs to the beat automatically.',
      'Medium syncopation → strongest groove.',
      'Placement (ahead, on, behind the beat) shapes the feel.',
      'Lock your strumming to the drums, especially the hi-hat.',
    ],
    diagrams: [
      { type: 'rhythm', grid: 'x--x--x-x--x--x-', caption: 'A syncopated rhythm (the 3-3-2 "tresillo" twice). Play it against a steady foot tap: the accents between the beats create the groove.' },
      { type: 'strum', pattern: 'D - D U - U D U', caption: 'A common strum with ties across the beat (beats 3 and 4 are "missed" on purpose). The missing down-strums are what make it groove.' },
    ],
    history: ['Petr Janata and colleagues (2012) measured how the "groove" rating of music relates to the urge to move; Maria Witek and colleagues (2014) found the inverted-U relationship with syncopation.'],
    morePractice: [
      'Play one chord with a steady 8th-note strum at 90 BPM; then move only your accents to the off-beats. Feel the change.',
      'Record yourself with drums in the Looper and listen: are your strums ahead of, on, or behind the beat?',
    ],
    related: ['C.1.1', 'AN.1.1', 'C.3.1'],
    links: [
      { label: 'Practise with the metronome', to: '/metronome' },
      { label: 'Jam with drums in the Looper', to: '/looper' },
    ],
  },
  'A.4.10': {
    summary: 'Music can express emotions and make us feel them. Tempo, loudness, register, mode, harmony and timbre all carry emotional cues, some shared across cultures and many learned.',
    more: [
      'Some cues seem close to universal because they mirror how emotion sounds in the voice: fast, loud, high and bright music tends to sound happy or excited; slow, soft, low and dark music sad or calm. Others are learned within a culture, such as the association of the **major mode with happiness and minor with sadness** in Western music, which young children only acquire over time and which does not apply in every tradition (many happy dance tunes elsewhere use "minor-sounding" scales).',
      'Recognising an emotion in music is not the same as feeling it: a sad song can feel beautiful or comforting. Researchers list many routes by which music moves us: reflexes to sudden loud sounds, rhythmic entrainment, memories attached to songs, imagery, emotional contagion from an expressive performance, and expectation (A.4.8).',
      'For a guitarist, the practical lesson is that **expression is in the playing**: the same chord progression sounds triumphant strummed fast and loud with open chords, and intimate played slowly, softly and fingerpicked with a capo high on the neck. Dynamics, tempo, articulation and tone are emotional tools as strong as the notes.',
    ],
    keyPoints: [
      'Fast, loud, high, bright → excited/happy; slow, soft, low, dark → sad/calm (broadly).',
      'Major = happy, minor = sad is a learned Western association, not a law.',
      'Performance choices (dynamics, tempo, touch) carry much of the emotion.',
    ],
    history: ['Kate Hevner’s experiments in the 1930s mapped musical features to emotional adjectives; Patrik Juslin and Daniel Västfjäll’s 2008 framework described the mechanisms by which music induces emotion.'],
    morePractice: ['Take one progression (C–Am–F–G) and play it four ways: happy, sad, angry, peaceful. Only change tempo, dynamics, rhythm and voicing, not the chords.'],
    related: ['A.4.8', 'D.1.1', 'G.1.1'],
  },
  'A.4.11': {
    summary: 'Chromesthesia is a form of synaesthesia in which sounds trigger the experience of colours. It is involuntary and consistent for each person, and several composers and musicians have described it.',
    more: [
      'For a person with chromesthesia, a particular note, key, chord or timbre reliably brings a particular colour, and the pairings differ from person to person. It is thought to involve extra connections between sensory areas in the brain and runs in families. Most people do not have it, but many enjoy colour associations as an aid to memory or composition.',
      'Composers and artists linked to sound–colour connections include **Olivier Messiaen**, who described seeing colours when he heard or imagined chords and named some of his harmonies after them; **Alexander Scriabin**, who wrote a part for a colour organ ("clavier à lumières") in his orchestral work Prometheus (1910), though whether he was a true synaesthete is debated; and the painter **Wassily Kandinsky**, who wanted his paintings to work like music. Several modern artists, including Duke Ellington and some current pop musicians, have described their own synaesthesia.',
    ],
    keyPoints: [
      'Synaesthesia: one sense automatically triggers another.',
      'Chromesthesia: sounds → colours; consistent for each person but personal.',
      'Messiaen and others used it in composition.',
    ],
    related: ['A.4.10', 'AC.1.1'],
  },

  // ── A.5 Acoustic Analysis ───────────────────────────────────
  'A.5.1': {
    summary: 'Fourier analysis shows that any repeating wave, however complicated, is a sum of simple sine waves at whole-number multiples of its fundamental. The list of those sine waves and their strengths is the sound’s spectrum.',
    more: [
      'This is the mathematics behind everything in A.2: a guitar note is the sum of its harmonics, each a sine wave with its own amplitude and phase. Going from the waveform to the list of components is **analysis** (the Fourier transform); building a waveform from components is **synthesis** (additive synthesis, and the basis of how organs mix their stops).',
      'Classic synthesiser waveforms have simple recipes. A **sine** wave has only the fundamental. A **sawtooth** has all harmonics, each at 1/n of the fundamental’s amplitude, which sounds bright and buzzy like brass and strings. A **square** wave has only odd harmonics at 1/n, hollow like a clarinet. A **triangle** has odd harmonics at 1/n², soft and flute-like. A filter changes the recipe by turning some harmonics down: that is subtractive synthesis, and it is also what a guitar’s tone knob and an amp’s EQ do.',
      'Computers analyse sound with the **FFT** (fast Fourier transform). It is inside every tuner, spectrum analyser, EQ display, noise reducer, pitch shifter and audio codec. A spectrum analyser plugin on your recordings shows peaks at each harmonic of a note: try it to see the harmonic series of your guitar.',
    ],
    keyPoints: [
      'Every periodic wave = a sum of sine waves at harmonics of the fundamental.',
      'Spectrum = which frequencies, how strong.',
      'Sine: fundamental only. Sawtooth: all harmonics (1/n). Square: odd (1/n). Triangle: odd (1/n²).',
      'EQ, tone knobs and synth filters reshape the spectrum.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 2, amp: 1, label: 'Harmonic 1' }, { cycles: 6, amp: 0.33, label: 'Harmonic 3 (⅓)' }, { cycles: 10, amp: 0.2, label: 'Harmonic 5 (⅕)' }], sum: true, caption: 'Adding odd harmonics at 1, ⅓ and ⅕ of the strength starts to build a square wave. With more of them the sum gets ever closer to a square.' },
      { type: 'table', head: ['Waveform', 'Harmonics', 'Strength of harmonic n', 'Sound'], rows: [['Sine', 'Only 1', '—', 'Pure, flute-like'], ['Triangle', 'Odd (1, 3, 5…)', '1/n²', 'Soft, mellow'], ['Square', 'Odd (1, 3, 5…)', '1/n', 'Hollow, clarinet-like'], ['Sawtooth', 'All (1, 2, 3…)', '1/n', 'Bright, brassy, string-like']], caption: 'The spectra of basic synthesiser waveforms.' },
    ],
    history: ['Joseph Fourier introduced the idea while studying heat flow (published 1822, "Théorie analytique de la chaleur"). Georg Ohm and Hermann von Helmholtz applied it to hearing in the 1840s–60s. James Cooley and John Tukey published the fast Fourier transform algorithm in 1965, which made spectrum analysis practical on computers.'],
    morePractice: ['Load a recording of one guitar note into a free audio editor with a spectrum view (such as Audacity’s "Plot Spectrum") and find the peaks of the harmonics.'],
    related: ['A.2.1', 'A.5.2', 'A.1.5', 'AT.1.11'],
  },
  'A.5.2': {
    summary: 'A spectrogram is a picture of sound: time runs left to right, frequency bottom to top, and brightness or colour shows how strong each frequency is at each moment.',
    more: [
      'A spectrogram is a series of spectra (A.5.1) laid side by side. A **sustained pitched note** shows as a stack of horizontal lines, one per harmonic, evenly spaced; the lowest line is the fundamental. When the note fades, the lines fade, the highest ones first. A **strum** or a **drum hit** appears as a vertical smear across many frequencies at the moment of attack. **Noise** (breath, cymbals, distortion fizz) is a fuzzy cloud. A **vibrato** makes the lines wiggle, a **bend** makes them curve upward.',
      'Spectrograms are useful for musicians: they can reveal the notes in a fast run that is hard to hear, show a hum at 50 or 60 Hz in a recording (and its harmonics), show which frequency range two instruments are fighting over in a mix, and help transcribe a solo by showing the pitch contour. Many audio editors and free apps have a spectrogram view.',
    ],
    keyPoints: [
      'x = time, y = frequency, brightness = level.',
      'Pitched note: evenly spaced horizontal lines. Strum or drum: vertical smear. Noise: a cloud.',
      'Vibrato and bends show as wiggling and curving lines.',
    ],
    history: ['The sound spectrograph was developed at Bell Labs during the 1940s (published by Koenig, Dunn and Lacy in 1946), first for speech research. Today spectrograms run in real time in phones and audio software.'],
    morePractice: ['Record a bent note, a strummed chord and a palm-muted chug and look at them in a spectrogram app. Match each picture to the description above.'],
    related: ['A.5.1', 'AE.1.11'],
  },
  'A.5.3': {
    summary: 'Phase is where a wave is in its cycle at a given moment. When two copies of a sound are out of phase they partly or completely cancel; when in phase they add up.',
    more: [
      'Two identical waves exactly in step (0°) add up to a wave twice as large. Exactly opposite (180°) they cancel to silence. In between, some frequencies add and others cancel, depending on how far apart in time the copies are. A small **time delay** between two copies of a whole signal makes a pattern of cancellations at regularly spaced frequencies, a **comb filter**, which sounds hollow or "phasey". This is the basis of the **flanger** and **phaser** effects.',
      'Phase matters in recording guitar: two microphones on one speaker cabinet at different distances pick up the sound at slightly different times, and when mixed the result can sound thin. Engineers move the mics, flip the polarity of one, or align them in time. A **DI** signal and a miked signal of the same guitar have the same problem.',
      'On electric guitars, the in-between pickup positions of a Strat (2 and 4) combine two pickups that "see" the string differently, causing partial cancellation and the famous "quack". Wiring one pickup **out of phase** (reversed polarity) cancels most of the low end and gives a thin, nasal tone, used by Peter Green and Brian May.',
    ],
    keyPoints: [
      'In phase → reinforcement; 180° out → cancellation.',
      'A small delay between copies → comb filtering (the basis of flanger and phaser).',
      'Watch phase with two mics or mic + DI; flip polarity or move a mic if it sounds thin.',
    ],
    diagrams: [
      { type: 'wave', waves: [{ cycles: 3, amp: 0.8, label: 'Wave' }, { cycles: 3, amp: 0.8, phase: 0, label: 'Same wave, in phase' }], sum: true, caption: 'In phase: the copies add up to a bigger wave.' },
      { type: 'wave', waves: [{ cycles: 3, amp: 0.8, label: 'Wave' }, { cycles: 3, amp: 0.8, phase: 180, label: 'Same wave, 180° out' }], sum: true, caption: 'Opposite phase: the copies cancel to silence.' },
    ],
    mistakes: [{ mistake: 'Confusing polarity with phase.', fix: 'Polarity inversion flips the whole signal upside down (all frequencies at once); phase shift caused by a delay affects each frequency differently.' }],
    morePractice: ['On an electric with a 5-way switch, compare positions 1, 2 and 3: hear the "quack" in position 2 from partial cancellation.', 'In the Looper, add a flanger or phaser to a recording and hear comb filtering move.'],
    related: ['A.2.7', 'AR.1.7', 'AR.1.14'],
    links: [{ label: 'Try flanger and phaser in the Looper', to: '/looper' }],
  },
  'A.5.4': {
    summary: 'We locate sounds by comparing the two ears: differences in arrival time and level between them tell us left and right; the shape of the outer ear helps with up and down, front and back. Stereo recording uses the same cues.',
    more: [
      'A sound from the right reaches the right ear first, by up to about **0.6–0.7 ms** (the **interaural time difference**), and louder, because the head shadows the left ear (the **interaural level difference**). Time differences work best for low frequencies, level differences for high ones (whose short wavelengths are blocked by the head): this "duplex theory" was proposed by Lord Rayleigh in 1907. The folds of the outer ear filter sound differently depending on direction, which helps with elevation and front/back.',
      '**Stereo** recreates direction with two speakers. A **pan** control changes the level between left and right (level differences); spaced microphones capture time differences. Guitarists often record the same part twice and pan the takes hard left and right (**double tracking**): the tiny differences between performances make a wide, big sound that no single take can. In live sound, most venues are mixed close to mono because most of the audience is not in the stereo sweet spot.',
    ],
    keyPoints: [
      'Left–right: time difference (lows) and level difference (highs).',
      'Up–down and front–back: the outer ear’s filtering.',
      'Panning = level difference; double-tracked guitars panned wide sound huge.',
    ],
    history: ['Lord Rayleigh’s duplex theory (1907) explained localisation. Alan Blumlein invented stereo recording and the stereo disc cut at EMI in 1931.'],
    morePractice: ['In the Looper, record the same rhythm part twice and pan one track left and the other right. Then pan both to the centre and compare the width.'],
    related: ['A.3.4', 'AT.1.8'],
    links: [{ label: 'Double-track and pan in the Looper', to: '/looper' }],
  },
  'A.5.5': {
    summary: 'Noise colours describe how a random signal’s energy is spread across frequencies: white noise has equal energy per hertz (hissy), pink equal energy per octave (balanced), brown even more weighted to the lows (rumbly).',
    more: [
      'Because each octave contains twice as many hertz as the one below, **white noise** puts most of its energy in the high octaves and sounds like hiss (a detuned radio, a hissing tape). **Pink noise** falls by 3 dB per octave, so every octave has the same energy: it sounds even, like steady rain, and matches how we hear and how music’s energy is usually spread. **Brown** (Brownian, red) noise falls by 6 dB per octave and sounds like a deep rumble or a waterfall.',
      'Engineers use pink noise to set speaker levels, test rooms and check a mix’s overall tonal balance against a reference. Synthesiser players use white noise for snares, hi-hats and wind effects (this app’s Looper builds its snares, hats and shakers from filtered noise). Noise is also part of real instruments: the breath in a flute, the scrape of a pick, the hiss of distortion.',
    ],
    keyPoints: [
      'White: flat per Hz → bright hiss.',
      'Pink: −3 dB per octave → even per octave, sounds balanced.',
      'Brown: −6 dB per octave → deep rumble.',
    ],
    diagrams: [
      { type: 'table', head: ['Colour', 'Slope', 'Sounds like', 'Used for'], rows: [['White', 'Flat per Hz', 'Hiss, radio static', 'Synth drums, testing'], ['Pink', '−3 dB/octave', 'Steady rain', 'Room and speaker tuning, mix reference'], ['Brown (red)', '−6 dB/octave', 'Rumble, distant surf', 'Masking noise, sound design']], caption: 'Common noise colours.' },
    ],
    morePractice: ['Listen to white, pink and brown noise (many free generators online) and describe each in one word.'],
    related: ['A.5.1', 'AT.1.20'],
  },
  'A.5.6': {
    summary: 'The voice works as a source and a filter: the vocal folds in the larynx vibrate to make a buzzy tone (the pitch), and the throat, mouth and nose shape it with resonances (the vowels and the colour).',
    more: [
      'Air from the lungs passes between the **vocal folds**; they open and close rapidly, chopping the air into pulses at the pitch you sing (roughly 85–180 Hz for adult male speech and 165–255 Hz for adult female speech, higher when singing). This raw sound is rich in harmonics. The **vocal tract** above it (pharynx, mouth, nose) acts as a set of adjustable filters whose resonances, the **formants** (A.2.11), make the vowels. Pitch is controlled at the larynx, vowels by the tongue, jaw and lips: that is why you can sing any vowel on any note.',
      '**Registers** come from different vibration modes of the folds. In **chest voice** the folds are thick and vibrate fully: strong and speech-like. In **head voice** and **falsetto** they are thinner and stretched: lighter, flute-like. Blending them smoothly (the "mix") is a large part of vocal training. Breath support (AU.1.2) supplies steady air pressure, which keeps pitch and tone stable.',
      'For guitarist-singers, knowing your range matters most: choosing a key that keeps the melody in your comfortable range, often with a **capo**, makes a bigger difference than any vocal trick (AU.1.4).',
    ],
    keyPoints: [
      'Source (vocal folds → pitch) + filter (vocal tract → vowels, colour).',
      'Chest voice vs head voice/falsetto: different modes of the folds.',
      'Choose song keys to fit your range; use a capo to move them.',
    ],
    history: ['Manuel García, a singing teacher, invented the laryngoscope in 1854 and was the first to watch the vocal folds while singing. Gunnar Fant formalised the source–filter theory in 1960.'],
    morePractice: ['Find your lowest and highest comfortable notes by singing along with your guitar and checking them with the tuner.', 'Sing a song you know in two keys a few semitones apart (move a capo) and decide which suits your voice.'],
    related: ['A.2.11', 'AU.1.1', 'AU.1.4', 'AU.1.2'],
    links: [{ label: 'Find your notes with the tuner', to: '/tuner' }],
  },
} satisfies DeepeningMap
