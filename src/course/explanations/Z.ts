import type { ExplanationMap } from '../explanations'

// Section Z · Tuning, Temperament & Microtonality
export default {
  'Z.1.1': {
    body: [
      'A **tuning system** decides the exact frequencies of the notes. Pure intervals from the harmonic series (3:2, 5:4) can\'t all fit together in a 12-note octave, so every system is a compromise: **just intonation** keeps some intervals pure, **meantone** and **well temperaments** spread the error unevenly, and **equal temperament** spreads it evenly so every key sounds the same.',
    ],
    guitar:
      'Your guitar uses equal temperament: frets are placed so every semitone is the same size. That is why some chords never sound perfectly "sweet".',
    practice: ['Tune perfectly with the tuner, then play G and E major chords slowly and listen for slight beating in the B string\'s note.'],
  },
  'Z.1.2': {
    body: [
      '**Pythagorean tuning** builds all notes from pure perfect 5ths (3:2). Its 5ths and 4ths are perfect, but its major 3rds are wide and harsh (81:64), and 12 pure 5ths overshoot the octave by the **Pythagorean comma**. It suited medieval music, which treated 3rds as dissonances.',
    ],
  },
  'Z.1.3': {
    body: [
      '**Just intonation** tunes intervals to simple whole-number ratios from the harmonic series: 3:2 fifths, 5:4 major 3rds, 6:5 minor 3rds. Chords sound beautifully pure, but only in one key; moving to other keys produces badly out-of-tune intervals. Choirs and string quartets naturally lean toward it.',
    ],
  },
  'Z.1.4': {
    body: [
      '**Meantone temperament** (Renaissance and Baroque) narrows the 5ths slightly so the major 3rds are pure or nearly pure. Keys with few sharps or flats sound sweet; remote keys contain an unusable "wolf" interval.',
    ],
  },
  'Z.1.5': {
    body: [
      '**Well temperaments** (Werckmeister, Kirnberger, Vallotti) adjust the 5ths unequally so **every** key is usable, but each has a slightly different character. Bach\'s Well-Tempered Clavier was written to show off music in all 24 keys.',
    ],
  },
  'Z.1.6': {
    body: [
      '**12-tone equal temperament** (12-TET) divides the octave into 12 equal semitones, each a frequency ratio of 2^(1/12) (about 1.0595). Every key sounds identical and modulation is free, but only the octave is pure: 5ths are 2 cents narrow and major 3rds 14 cents wide. It has been the Western standard since the 19th century.',
    ],
    guitar:
      'Fret spacing on a guitar is calculated from 12-TET: each fret shortens the string by about 5.6%.',
  },
  'Z.1.7': {
    body: [
      'A **cent** is 1/100 of an equal-tempered semitone, so an octave is 1,200 cents. Cents measure tiny pitch differences: tuners show how many cents sharp or flat you are. Pure intervals in cents: 5th 702, major 3rd 386, minor 3rd 316; equal-tempered: 700, 400, 300.',
    ],
    guitar:
      'Fretwise\'s tuner shows cents: within about ±5 cents is effectively in tune for most listeners.',
  },
  'Z.1.8': {
    body: [
      'A **comma** is a tiny interval left over when different tuning paths don\'t meet. The **Pythagorean comma** (about 23.5 cents) is the excess of 12 pure 5ths over 7 octaves. The **syntonic comma** (about 21.5 cents) is the difference between a Pythagorean major 3rd and a pure one.',
    ],
  },
  'Z.1.9': {
    body: [
      'A **wolf interval** is an interval that is badly out of tune because a tuning system pushed all its error into it (for example, one 5th in meantone). It "howls" like a wolf, which is why such keys were avoided.',
    ],
  },
  'Z.1.10': {
    body: [
      '**Microtones** are intervals smaller than a semitone. **Quarter tones** (half a semitone, 50 cents) are used in Arabic, Turkish and Persian music, and in some modern Western music. On guitar, they can be reached by slight bends or with special fretboards.',
    ],
    guitar:
      'Bend a note a quarter step (halfway to the next fret) to hear a microtone: the "curl" of blues bends is microtonal.',
  },
  'Z.1.11': {
    body: [
      'Other **equal divisions of the octave** give different sounds: **19-TET** (good 3rds and 6ths), **24-TET** (quarter tones), **31-TET** (close to meantone, near-pure 3rds), **53-TET** (very close to just intonation). Some guitars and keyboards are built for these systems.',
    ],
  },
  'Z.1.12': {
    body: [
      '**Xenharmonic** music explores tuning systems beyond 12-TET, including unusual equal divisions and just-intonation systems, to discover new harmonies and sounds.',
    ],
  },
  'Z.1.13': {
    body: [
      'Indian music theory divides the octave into **22 shrutis**, the smallest intervals the ear can distinguish within a raga. The seven svaras are placed on specific shrutis, and their exact intonation can vary from raga to raga, which gives each raga its precise colour.',
    ],
  },
  'Z.1.14': {
    body: [
      '**Intonation** on guitar is how in tune notes are up the neck. Pressing a string down stretches it slightly, making notes go sharp, so the **saddle** is placed a little further back than the theoretical scale length (**compensation**), with thicker strings needing more. Adjusting each saddle makes the 12th-fret note match the 12th-fret harmonic.',
    ],
    guitar:
      'If fretted notes at the 12th fret are sharp, move the saddle back (away from the neck); if flat, move it forward.',
    practice: ['Check each string: compare the 12th-fret harmonic with the fretted 12th fret on the tuner. Note which strings are off.'],
  },
  'Z.1.15': {
    body: [
      '**True Temperament** frets are wavy, individually shaped frets that correct the intonation of each note for each string. **Fanned-fret** (multiscale) guitars have angled frets so the bass strings are longer than the treble strings, improving tension and tone across the range.',
    ],
  },
  'Z.1.16': {
    body: [
      '**Sweetened tunings** slightly adjust some strings away from equal temperament so that common chords sound sweeter, for example tuning the B string a few cents flat so the major 3rd in G and E chords is closer to pure. The Buzz Feiten system is a commercial version.',
    ],
    guitar:
      'Try tuning your B string 2–3 cents flat and listen to an open G chord.',
  },
  'Z.1.17': {
    body: [
      'Before modern standardisation at **A4 = 440 Hz**, pitch varied widely. Baroque ensembles today often use **A = 415 Hz** (about a semitone lower), Classical period instruments often 430 Hz, and some orchestras today tune slightly higher (442–443 Hz).',
    ],
  },
} satisfies ExplanationMap
