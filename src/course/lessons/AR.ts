import type { DeepeningMap } from '../explanations'

// Section AR · Gear, tone & effects: deep lessons (merged on top of explanations/AR.ts).

const LOOPER = { label: 'Looper', to: '/looper' }

export default {
  'AR.1.1': {
    more: [
      'A pickup is a magnet wrapped in thousands of turns of thin wire. When a steel string vibrates above it, it disturbs the magnetic field and creates a small electrical current that copies the string’s movement. Humbuckers, invented by Seth Lover at Gibson in the 1950s, use two coils wired in opposite directions so that mains hum cancels out, which is where the name comes from. P-90s are wide single-coils with a thicker, grittier tone that sits between the two.',
      'Pickup position matters as much as type: a neck pickup sounds warmer and rounder because the string swings more widely there, while a bridge pickup sounds brighter and more cutting. Try the same lick on each pickup of your guitar and listen to how much the character changes.',
    ], summary: 'Single-coils are bright and clear but hum; humbuckers use two coils for a thicker, hum-free tone; P-90s sit between.', keyPoints: ['Bright vs thick.'], diagrams: [{ type: 'table', head: ['Pickup', 'Tone', 'Noise'], rows: [['Single-coil', 'Bright, glassy', 'Hums'], ['P-90', 'Gritty, mid-rich', 'Some hum'], ['Humbucker', 'Thick, warm', 'Hum-cancelling']], caption: 'Pickup types.' }], related: ['AR.1.2'] },
  'AR.1.2': {
    more: [
      'The tone knob is a simple treble cut: turning it down rolls off the high frequencies, making the sound darker and smoother. Many players leave both knobs slightly below full and use them as expressive controls, rolling back the volume for a cleaner rhythm sound and turning it up for a solo, as Jimi Hendrix and Eric Clapton often did.',
      'On guitar, set your amp to a mild crunch and play a chord with the volume on full, then at 7, then at 5, listening to how the distortion cleans up. Then try the neck pickup with the tone knob turned down for the smooth “woman tone” associated with Clapton’s late-1960s sound.',
    ], summary: 'The pickup selector chooses neck (warm), bridge (bright) or both; volume also changes gain, and tone rolls off treble.', keyPoints: ['Neck warm, bridge bright.'], related: ['AR.1.1', 'AR.1.15'] },
  'AR.1.3': {
    more: [
      'Modelling amps use digital processing to imitate the sound and response of many famous amplifiers, and are now used on stage and in studios as well as for home practice. Each type has its place: tube amps for their feel and dynamics, solid-state amps for reliability and clean tones (some jazz players prefer them), and modellers for flexibility and low-volume practice.',
      'When trying an amp, play the way you normally do, with your own guitar, at the volume you will actually use. A tube amp that sounds wonderful at full volume in a shop may be too loud for your room, while a small modelling amp can sound great at bedroom levels.',
    ], summary: 'Tube amps (warm, dynamic), solid-state (reliable, clean), modellers (many sounds, silent recording).', keyPoints: ['Tube, solid-state, modelling.'], related: ['AR.1.13'] },
  'AR.1.4': {
    more: [
      'Settings interact with each other and with the guitar and pickups, so there are no universal “correct” values. A useful starting point is to set every knob to 12 o’clock, then adjust one at a time: add mids if the guitar disappears in a band, cut bass if it sounds muddy, and adjust treble and presence for clarity without harshness.',
      'On guitar, play a chord and a lick at a moderate volume, and change one EQ knob at a time while listening carefully. Notice in particular that cutting mids sounds impressive alone (the “scooped” metal sound) but makes the guitar get lost in a band mix.',
    ], summary: 'Amp EQ: bass for weight, mids for presence in a band, treble for bite, presence for top-end sparkle.', keyPoints: ['Mids cut through.'], related: ['AT.1.5'] },
  'AR.1.5': {
    more: [
      'Fuzz is the most extreme stage: the signal is clipped almost into a square wave, giving a thick, buzzy, sustaining sound heard on many 1960s records and in modern stoner rock. Each step up in gain adds sustain and compression but reduces clarity and dynamics, so complex chords sound best with less gain and single-note lines with more.',
      'On guitar, start with a clean sound and play a chord and a single-note line. Gradually raise the gain, stopping at crunch, overdrive and distortion, and notice where chords start to sound muddy and where single notes start to sustain.',
    ], summary: 'Gain stages from clean to crunch, overdrive, distortion and fuzz, each more compressed and saturated.', keyPoints: ['More gain, more compression.'], diagrams: [{ type: 'table', head: ['Stage', 'Typical use'], rows: [['Clean', 'Jazz, funk, arpeggios'], ['Crunch', 'Classic rock rhythm'], ['Overdrive', 'Blues lead'], ['Distortion', 'Hard rock, metal'], ['Fuzz', 'Psychedelic, stoner']], caption: 'Gain stages.' }], related: ['AR.1.6'] },
  'AR.1.6': {
    more: [
      'Many players stack pedals: a mild overdrive in front of a distortion or a crunchy amp tightens the low end and adds sustain, a technique popular in blues and metal. Fuzz pedals react strongly to the guitar’s volume knob and sound best placed first in the chain, near the guitar.',
      'On guitar, if you have pedals, try an overdrive alone, then in front of a slightly distorted amp, and compare the feel and tone. In the Fretwise Looper, try the overdrive and distortion effects on a recorded part to hear the difference.',
    ], summary: 'Overdrive pedals push an amp gently; distortion pedals clip hard; fuzz squares the wave for a woolly sound.', keyPoints: ['Soft vs hard clipping.'], related: ['AR.1.5', 'AR.1.11'] },
  'AR.1.7': {
    more: [
      'All modulation effects use a low-frequency oscillator (LFO) that slowly changes some aspect of the sound, controlled by rate (speed) and depth (amount). Phaser is a sweeping, swirling sound heard in many 1970s recordings; tremolo varies the volume rhythmically, as in classic surf and rockabilly; and vibrato varies the pitch.',
      'On guitar, use a clean tone and try each effect with slow rate and low depth first, then increase both. Subtle settings thicken a sound without being noticed, while extreme settings become a feature of the part, so choose deliberately for each song.',
    ], summary: 'Modulation effects: chorus (doubling shimmer), flanger (jet sweep), phaser (swirl), tremolo (volume pulse).', keyPoints: ['Movement in time.'], related: ['AR.1.11'], links: [{ label: 'Try effects in the looper', to: '/looper' }] },
  'AR.1.8': {
    more: [
      'Reverb types range from small rooms and plates to large halls and the springy sound of a Fender amp, and a little reverb makes almost any guitar sound more natural. A looper records what you play and repeats it, so you can build layers and practise over your own backing. Fretwise includes a full Looper with delay and reverb effects.',
      'On guitar, try a short slapback delay (about 100 ms, one repeat) on a rockabilly riff, then a dotted-eighth delay on picked eighth notes so the repeats fill the gaps. In the Looper, record a chord loop and add reverb to hear how it softens the sound.',
    ], summary: 'Delay repeats the signal, reverb adds space, a looper records and repeats phrases to play over.', keyPoints: ['Echo, space, layers.'], related: ['AR.1.18', 'AT.1.7'], links: [LOOPER] },
  'AR.1.9': {
    more: [
      'Pitch shifters change the pitch of your signal by a set interval, creating harmonies or octave effects, and octavers add a note an octave below (or above) for a bass-like or fuzz-octave sound. The DigiTech Whammy lets you sweep pitch with a pedal for dramatic bends and dives.',
      'On guitar, rock a wah pedal slowly from heel to toe while strumming sixteenth notes to hear the classic funk sound, then try playing a solo phrase with the wah half open as a fixed tone filter.',
    ], summary: 'Wah sweeps a filter with a pedal; pitch shifters and octavers add notes above or below.', keyPoints: ['Filter sweep, pitch shift.'], related: ['AR.1.7'] },
  'AR.1.10': {
    more: [
      'Compressors are common in country, funk and clean pop playing, where they make picked notes even and sustain longer. EQ pedals can be used as a boost or to fix tone problems, such as cutting muddy bass or boosting mids for solos.',
      'On guitar, play a clean chicken-pickin’ lick with and without compression and listen to how the notes even out. If you have an EQ pedal, boost the mids slightly for a solo and notice how the guitar stands out.',
    ], summary: 'Compressors even out volume and add sustain; EQ pedals shape tone or boost a solo.', keyPoints: ['Even and shape.'], related: ['AT.1.6'] },
  'AR.1.11': {
    more: [
      'This order follows a logic: filters and compressors shape the raw guitar signal, gain pedals then distort it, modulation colours the distorted sound, and delays and reverbs sit at the end so their repeats and tails are not distorted. There are no fixed rules, though: some players put the wah after distortion for a different sound, or a fuzz first because it reacts best to the guitar directly.',
      'On guitar, if you have several pedals, try swapping two of them (for example delay before and after distortion) and listen to the difference. Distorted delays sound messy and chaotic, which is sometimes exactly what you want.',
    ], summary: 'A common chain order: tuner → filters/wah → compressor → drive → modulation → delay → reverb.', keyPoints: ['Dynamics → drive → mod → time.'], diagrams: [{ type: 'table', head: ['Order', 'Effect'], rows: [['1', 'Tuner'], ['2', 'Wah / filter'], ['3', 'Compressor'], ['4', 'Overdrive / distortion'], ['5', 'Modulation'], ['6', 'Delay'], ['7', 'Reverb']], caption: 'Typical signal chain.' }], related: ['AR.1.12', 'AR.1.17'] },
  'AR.1.12': {
    more: [
      'Using the effects loop keeps time-based effects clean and clear even when the amp’s preamp is distorted. Without it, a delay in front of a distorted amp gets distorted too, which can sound muddy.',
      'On guitar, if your amp has an effects loop, connect a delay pedal to the send and return jacks and compare it with the same pedal in front of the amp on a distorted channel.',
    ], summary: 'The effects loop places time-based effects after the amp’s preamp distortion, keeping delays and reverbs clear.', keyPoints: ['Delay after preamp gain.'], related: ['AR.1.11'] },
  'AR.1.13': {
    more: [
      'Modern modellers can capture the sound of a specific amp (Kemper calls this “profiling”, Neural DSP calls it “capture”) and recreate it with great accuracy, which is why many touring guitarists now use them instead of carrying amplifiers. Plugins on a computer offer the same sounds for recording at home through an audio interface.',
      'The huge choice can become a distraction. Start with a few simple presets (clean, crunch, lead), learn to adjust them, and resist spending more time changing sounds than playing. A great tone you know well beats a hundred presets you never use.',
    ], summary: 'Multi-effects units and amp modellers (hardware or plugins) combine amps, cabinets and effects in one device.', keyPoints: ['Everything in one box.'], related: ['AR.1.3', 'AR.1.14'] },
  'AR.1.14': {
    more: [
      'Close-miking an amp with a dynamic microphone such as the Shure SM57, pointed at the speaker cone, is the classic studio method; moving the mic toward the centre of the cone gives a brighter sound and toward the edge a darker one. Recording DI means plugging the guitar straight into an audio interface and adding amp simulation in software, which allows you to change the tone after recording.',
      'Impulse responses (IRs) are short audio files that capture how a particular speaker cabinet and microphone sound, and amp modellers load them to imitate a miked cabinet. On guitar, record the same riff with a DI and an amp simulator, then try three different cabinet IRs and listen to how much the sound changes.',
    ], summary: 'Record guitar with a mic on the amp speaker (e.g. a dynamic mic near the cone), DI into an interface with amp simulation, or impulse responses for cabinets.', keyPoints: ['Mic, DI, IR.'], related: ['AT.1.2'] },
  'AR.1.15': {
    more: [
      'Players such as B.B. King, Jeff Beck and Mark Knopfler are recognisable after a few notes, whatever gear they use, because their sound comes from how they pick, bend, mute and shape dynamics. Picking near the bridge gives a brighter, sharper tone; near the neck a rounder, warmer one; and the angle and force of the pick change the attack.',
      'On guitar, play the same phrase five ways: softly, hard, near the bridge, near the neck and with the fingers instead of a pick. Then improvise using all of these tones for contrast, with the same amp settings throughout.',
    ], summary: 'Touch and dynamics: pick attack, position and the volume knob shape tone as much as gear does.', keyPoints: ['Tone is in the hands.'], related: ['AR.1.2'] },
  'AR.1.16': {
    more: [
      'Microphones capture the most natural acoustic sound but pick up other instruments and feed back at high volume, while pickups resist feedback but can sound less natural. Many players blend a pickup with an internal microphone, or use a preamp or acoustic DI box to shape the tone before the PA.',
      'On guitar, if you have an acoustic with a pickup, record yourself through it and with a microphone, and compare the sounds. Try reducing the bass on the preamp to control feedback and boominess.',
    ], summary: 'Amplify an acoustic with a piezo pickup (feedback-resistant) or a microphone (natural sound), or blend both.', keyPoints: ['Piezo vs mic.'], related: ['AR.1.14'] },
  'AR.1.17': {
    more: [
      'A power supply with isolated outputs reduces hum and noise from shared grounds, and short, good-quality patch cables keep the signal clean. Planning the layout so the most-used pedals are within easy reach makes performance easier.',
      'On guitar, plan a simple board with a tuner, an overdrive, a modulation pedal and a delay, in that order. Test the board at rehearsal volume and listen for noise before adding more pedals.',
    ], summary: 'Build a pedalboard: plan the order, use isolated power, short quality cables and leave room to grow.', keyPoints: ['Isolated power.'], related: ['AR.1.11'] },
  'AR.1.18': {
    more: [
      'A looper lets you practise soloing over your own chord progressions, check your timing (the loop will reveal whether you rushed or dragged) and build layered arrangements. The Fretwise Looper also generates drum, bass and keys parts from a chord list, so you can practise with a full band.',
      'On guitar, record a four-bar progression in the Fretwise Looper, set it to repeat, and improvise over it. Then add a bass or drum part and practise locking in with the groove.',
    ], summary: 'Use a looper for practice: record a chord progression and solo over it, or layer rhythm parts.', keyPoints: ['Record, loop, improvise.'], related: ['AR.1.8'], links: [LOOPER] },
} satisfies DeepeningMap
