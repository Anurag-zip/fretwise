import type { DeepeningMap } from '../explanations'

// Section Z · Tuning & temperament: deep lessons (merged on top of explanations/Z.ts).

const TUNER = { label: 'Tuner (cents and reference pitch)', to: '/tuner' }

export default {
  'Z.1.1': {
    more: [
      'The core problem is that stacking pure intervals never closes neatly: twelve pure 5ths overshoot seven octaves, and three pure major 3rds fall short of an octave. Every tuning system is a compromise that decides where the small errors go, trading purity in some intervals for flexibility in others.',
      'For guitarists, this explains why a perfectly tuned guitar can still sound slightly “off” on certain chords, especially major chords with the 3rd on the B string. Modern equal temperament spreads the error evenly, so every key sounds equally good, and equally slightly impure.',
    ],
    summary: 'A tuning system decides the exact frequencies of the notes. Pure intervals (simple ratios) cannot all fit into a 12-note octave, so every system compromises.',
    keyPoints: ['Pure ratios do not close the circle.', 'Every system compromises.'],
    diagrams: [{ type: 'timeline', events: [{ when: 'Ancient Greece', what: 'Pythagorean tuning (pure 5ths)' }, { when: '16th c.', what: 'Meantone (pure 3rds)' }, { when: '17th–18th c.', what: 'Well temperaments (Werckmeister)' }, { when: '19th c. on', what: '12-tone equal temperament standard' }], caption: 'A short history of tuning.' }],
    related: ['Z.1.2', 'Z.1.3', 'Z.1.6'],
    links: [TUNER],
  },
  'Z.1.2': {
    more: [
      'Pythagorean tuning dominated medieval music, when melodies and perfect intervals mattered most and 3rds were treated as dissonances. Its bright, wide major 3rds suit single melodic lines and drones but clash in triadic harmony.',
      'On guitar, you can hear a Pythagorean-style major 3rd by tuning by pure 5ths: tune strings by matching harmonics only, then play a major chord. The 3rd will sound noticeably sharp and buzzy compared with a just 5:4 third.',
    ], summary: 'Pythagorean tuning stacks pure 3:2 fifths. 5ths and 4ths are perfect, but major 3rds are wide (408 cents) and 12 fifths overshoot 7 octaves by the Pythagorean comma.', keyPoints: ['Pure 5ths.', 'Wide 3rds.'], related: ['Z.1.8'] },
  'Z.1.3': {
    more: [
      'Just intonation gives beatless, glowing chords, which is why choirs and string quartets drift towards it naturally when sustaining harmonies. The problem is that it works perfectly in one key; modulating breaks the pure ratios.',
      'On guitar, a just major 3rd is about 14 cents flatter than the equal-tempered one. Hold an open E chord and slightly lower the G♯ by bending back or tuning the G string a little flat: the chord will shimmer more purely.',
    ], summary: 'Just intonation uses simple whole-number ratios for every interval (5:4 major 3rd, 3:2 5th). Chords sound beatless in one key, but other keys go out of tune.', keyPoints: ['Pure ratios.', 'One key only.'], diagrams: [{ type: 'harmonics', count: 6, fundamental: 'C3', caption: 'Just intervals come from the harmonic series.' }], related: ['E.2.6', 'Z.1.16'] },
  'Z.1.4': {
    more: [
      'Quarter-comma meantone, the most common form, made major 3rds perfectly pure, which suited the rich triadic music of the Renaissance. The price was one unusable “wolf” 5th, so keys far from C sounded badly out of tune.',
      'Many surviving organs and harpsichords are tuned in meantone, and early-music performers use it today. Listening to a meantone keyboard shows how sweet 3rds can be and why composers avoided remote keys.',
    ], summary: 'Meantone temperament (16th–17th c.) narrows the 5ths so major 3rds are pure; a few keys sound beautiful, remote keys are unusable (wolf 5th).', keyPoints: ['Pure 3rds, narrow 5ths.'], related: ['Z.1.9'] },
  'Z.1.5': {
    more: [
      'Well temperaments allowed composers to write in all keys while keeping some colour differences: keys near C have purer 3rds, distant keys are more tense. Bach’s “Well-Tempered Clavier” (1722 and 1742) demonstrated music in all 24 keys, probably in such a temperament rather than equal temperament.',
      'These differences may explain historical ideas about key character. For guitarists, they are a reminder that the “sound” of a key once depended on tuning, not only on instruments.',
    ], summary: 'Well temperaments (Werckmeister, Kirnberger, 17th–18th c.) let every key be usable but with different colours: the context of Bach’s "Well-Tempered Clavier" (1722).', keyPoints: ['All keys usable.', 'Keys differ in colour.'], related: ['Z.1.6', 'H.1.16'] },
  'Z.1.6': {
    more: [
      'Equal temperament became standard in the 19th century as instruments, especially the piano, needed to play in every key. Its fifths are just 2 cents narrow, nearly pure, but its major 3rds are about 14 cents wide, which is the main compromise.',
      'Fretted guitars are built for equal temperament: the fret spacing follows the twelfth root of two. That is why guitars can play in any key but cannot easily play pure just intervals.',
    ], summary: '12-tone equal temperament divides the octave into 12 equal semitones (each a frequency ratio of the 12th root of 2, 100 cents). All keys are identical; only the octave is pure.', keyPoints: ['12 equal semitones.', '100 cents each.'], diagrams: [{ type: 'table', head: ['Interval', 'Just (cents)', '12-TET (cents)'], rows: [['Major 3rd', '386', '400'], ['Perfect 4th', '498', '500'], ['Perfect 5th', '702', '700']], caption: 'Equal vs just.' }], related: ['Z.1.7', 'E.2.6'], links: [TUNER] },
  'Z.1.7': {
    more: [
      'Cents make it easy to compare tuning systems: the equal-tempered 5th is 700 cents, the pure 5th 701.96; the equal major 3rd is 400 cents, the pure one 386.31. Most people notice differences of about 5–10 cents in sustained intervals.',
      'On guitar, the tuner shows cents sharp or flat. Use it to check bends (a whole-step bend should reach +200 cents) and to see how pressing too hard makes notes sharp.',
    ], summary: 'Cents measure pitch logarithmically: 1200 per octave, 100 per equal semitone. Cents = 1200 × log₂(f₂ / f₁).', keyPoints: ['1200 per octave.', 'Formula with log₂.'], related: ['E.2.6'], links: [TUNER] },
  'Z.1.8': {
    more: [
      'The syntonic comma (about 21.5 cents) is the difference between four pure 5ths and a pure major 3rd plus two octaves. These small gaps are why no tuning can have all intervals pure, and why tuning systems differ.',
      'On guitar, you can hear a comma-sized difference by tuning with harmonics only and comparing to a tuner. The small discrepancy reveals the mathematics behind tuning.',
    ], summary: 'The Pythagorean comma (≈ 23.5 cents) is the gap between 12 pure 5ths and 7 octaves; the syntonic comma (≈ 21.5 cents) is between a Pythagorean and a just major 3rd.', keyPoints: ['≈ 23.5 c and ≈ 21.5 c.'], related: ['Z.1.2'] },
  'Z.1.9': {
    more: [
      'The wolf 5th in meantone sounds sour and beating, like a howling wolf, hence the name. Composers avoided keys that used it, shaping which keys were used in Renaissance and early Baroque music.',
      'On guitar, a mistuned string can create a wolf-like interval in certain chords. Equal temperament eliminates wolves by spreading the error evenly.',
    ], summary: 'A wolf interval is a badly out-of-tune interval left over in unequal tunings (e.g. G♯–E♭ in meantone), howling like a wolf.', keyPoints: ['Leftover bad interval.'], related: ['Z.1.4'] },
  'Z.1.10': {
    more: [
      'Quarter tones and other microtones are central to many musical traditions, giving melodies expressive nuances impossible in 12-TET. Arabic maqam, Turkish makam and Persian dastgah all use intervals between Western semitones.',
      'On guitar, microtones can be played with careful bends, slide, fretless guitars or guitars with extra frets. Try bending a note a quarter tone sharp and hearing it against an open string.',
    ], summary: 'Microtones are intervals smaller than a semitone; quarter tones (50 cents) are used in Arabic maqam and contemporary music.', keyPoints: ['< 100 cents.', 'Quarter tone = 50 c.'], related: ['Z.1.11', 'Y.4.5'] },
  'Z.1.11': {
    more: [
      'Each equal division has strengths: 19-TET and 31-TET approximate meantone with good 3rds, 24-TET adds quarter tones, and 53-TET closely approximates both Pythagorean and just intervals. Composers and instrument builders experiment with them for new harmonies.',
      'Some guitars are built with special fretboards for these systems. Even without one, listening to music in other tunings broadens your sense of what harmony can be.',
    ], summary: 'Other equal temperaments: 19-TET and 31-TET approximate meantone, 24-TET adds quarter tones, 53-TET approximates just intonation very closely.', keyPoints: ['19, 24, 31, 53 divisions.'], related: ['Z.1.12'] },
  'Z.1.12': {
    more: [
      'Xenharmonic musicians explore new tuning systems to create unfamiliar harmonies and scales, using software synthesizers and custom instruments. Online communities share tunings and compositions.',
      'On guitar, xenharmonic exploration might mean refretting or using a fretless instrument, but you can also experiment with alternate tunings and bends to hear intervals outside 12-TET.',
    ], summary: 'Xenharmonic music explores tunings outside 12-TET, often on custom fretted guitars and synths.', keyPoints: ['Beyond 12-TET.'], related: ['Z.1.11'] },
  'Z.1.13': {
    more: [
      'The shruti system allows ragas to use subtly different intonations for the same svara, depending on the raga and phrase. For example, komal Re may be slightly lower in one raga than another.',
      'On guitar, Indian intonation can be approximated with bends, slides and a drone. Listen to Indian classical recordings and imitate the subtle pitch shades.',
    ], summary: 'Indian theory divides the octave into 22 shrutis (microtonal positions), from which the svaras of each raga are chosen.', keyPoints: ['22 shrutis.'], related: ['B.1.11', 'AA.1.1'] },
  'Z.1.14': {
    more: [
      'Intonation is adjusted by moving the saddle so the 12th-fret note matches the 12th-fret harmonic. Each string needs a slightly different length because of thickness and tension. Electric guitars have individual saddles; acoustics have a fixed, angled saddle.',
      'On guitar, check intonation with a tuner: compare the 12th-fret harmonic with the fretted note. If the fretted note is sharp, move the saddle back; if flat, move it forward.',
    ],
    summary: 'Guitar intonation is set at the saddle: the 12th-fret note should match the 12th-fret harmonic. Adjust the saddle back if the fretted note is sharp, forward if flat.',
    keyPoints: ['12th fret = 12th harmonic.', 'Sharp → saddle back.'],
    morePractice: ['With a tuner, compare the 12th-fret harmonic and fretted note on each string.'],
    related: ['Z.1.15'],
    links: [TUNER],
  },
  'Z.1.15': {
    more: [
      'True Temperament frets correct the small errors of equal temperament on a guitar, especially in chords high up the neck. Fanned frets give longer bass strings and shorter treble strings, improving tension and tone across the range.',
      'Both are popular among players who want precise intonation or extended-range guitars. They require special instruments but show how guitar design can address tuning problems.',
    ], summary: 'True Temperament frets are wiggly to correct each note’s intonation; fanned frets give each string its own scale length for better low-string tension.', keyPoints: ['Wavy frets.', 'Multi-scale.'], related: ['Z.1.14'] },
  'Z.1.16': {
    more: [
      'Sweetened tunings make common chords in one key sound purer, at the cost of others. Many players slightly lower the B string for a sweeter G or D chord. Some tuner manufacturers offer “sweetened” presets.',
      'On guitar, try tuning the B string a few cents flat and play an open G or D chord. Compare it with standard tuning to hear the difference.',
    ], summary: 'Sweetened tunings (e.g. tuning the B string a few cents flat) make common open chords sound smoother at the cost of others.', keyPoints: ['Small cent offsets.'], related: ['Z.1.3'], links: [TUNER] },
  'Z.1.17': {
    more: [
      'Pitch standards have varied widely: Baroque ensembles might use A = 415 Hz, Classical-era orchestras around 430 Hz, and some modern orchestras tune slightly above 440. Historically informed performers choose pitch to match period instruments.',
      'On guitar, the tuner usually lets you change the reference pitch. Tuning to A = 415 lowers everything by about a semitone, useful for playing with Baroque ensembles.',
    ], summary: 'Historical pitch standards varied: Baroque about A = 415 Hz, Classical about 430 Hz, today 440 Hz (some orchestras 442–443).', keyPoints: ['A415, A430, A440.'], related: ['B.1.9'], links: [TUNER] },
} satisfies DeepeningMap
