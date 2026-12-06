import type { ExplanationMap } from '../explanations'

// Section AQ · Guitar: Reading Tab & Notation
export default {
  'AQ.1.1': {
    body: [
      '**Tablature** shows six lines for the six strings, **high E on top**, low E at the bottom. Numbers on a line are fret numbers (0 = open string). Read left to right; numbers stacked vertically are played together. Good tabs add rhythm (stems and beams under the numbers) or come with standard notation.',
    ],
    guitar:
      'Common mistake: reading tab upside down. The top line is the thinnest string.',
    practice: ['Find a simple tab of a song you know and play the first 4 bars, checking the rhythm against the recording.'],
  },
  'AQ.1.2': {
    body: [
      'Tab uses symbols for techniques: **h** hammer-on, **p** pull-off, **/** slide up, **\\** slide down, **b** bend (often with the target fret, e.g. 7b9), **r** release, **~** vibrato, **x** muted (dead) note, **PM** palm mute, **<12>** natural harmonic, **t** tap.',
    ],
    guitar:
      'Learn these once and you can follow nearly any tab exactly as recorded.',
    practice: ['Play this line: 5h7p5 on the G string, then 7b9r7 on the G string, then 5/7~ on the B string.'],
  },
  'AQ.1.3': {
    body: [
      'A **chord diagram** (chord box) shows the fretboard vertically: vertical lines are strings (low E on the **left**), horizontal lines are frets, dots show where to put your fingers (often with finger numbers), **O** above a string means play it open, **X** means don\'t play it, and a curved line or bar means a barre. A number beside the diagram shows the starting fret.',
    ],
    guitar:
      'Fretwise\'s chord library uses exactly this format.',
    practice: ['Open the chord library and play five chords you don\'t know yet, reading only the diagram.'],
  },
  'AQ.1.4': {
    body: [
      '**Scale diagrams** show a section of the neck with dots marking scale notes, often with the **roots** highlighted and sometimes finger numbers or degree labels. They may be drawn horizontally (like looking down at the neck) or vertically (like a chord box), so check the orientation first.',
    ],
    guitar:
      'Fretwise\'s scale explorer is a horizontal diagram: low E at the bottom, like looking down at your guitar.',
  },
  'AQ.1.5': {
    body: [
      '**Rhythm slashes** (diagonal lines instead of note heads) show "play a chord here" without specifying the voicing. Plain slashes mean one strum per beat, or "play time" in your own pattern; slashes with stems and beams show an exact rhythm. They are common in pop, jazz and session charts.',
    ],
  },
  'AQ.1.6': {
    body: [
      'Reading **standard notation** on guitar means connecting each written note to its fret, remembering that guitar sounds an octave lower than written. Start in **first position**, learn the notes on the staff for each string, and practise sight-reading simple melodies daily.',
    ],
    guitar:
      'Standard notation shows rhythm precisely; tab shows position. Many guitarists read both together.',
  },
  'AQ.1.7': {
    body: [
      '**Tab software** shows and plays back tabs and notation together. **Guitar Pro** is the professional standard; **Songsterr** (web) plays tabs in sync with the recording; **TuxGuitar** and **MuseScore** are free. They let you slow down, loop sections and see exact rhythms.',
    ],
    guitar:
      'Slow difficult passages down to 50–70% speed and loop them, then gradually speed up.',
  },
  'AQ.1.8': {
    body: [
      'Writing your own tabs helps you remember riffs, share ideas and understand rhythm. Write the six lines, the fret numbers in order, technique symbols, and ideally the rhythm (or at least the bar lines and counts) underneath.',
    ],
    guitar:
      'Tab out a riff you made up, then play it from the page a day later.',
    practice: ['Write a 2-bar riff of your own in tab, including bar lines and at least one technique symbol.'],
  },
  'AQ.1.9': {
    body: [
      'Classical and advanced guitar notation adds **position marks** (Roman numerals like **CII** = barre at the 2nd fret, "C" for cejilla), **circled numbers** for the string (⑤ = play on the 5th string), and small numbers for fingers (1–4 for the left hand, p-i-m-a for the right).',
    ],
  },
  'AQ.1.10': {
    body: [
      'As a guitarist, read a **lead sheet** by following the chord symbols over the melody, choosing voicings and rhythm patterns that suit the style. **Nashville charts** use numbers (1, 4, 5, 6m) relative to the key, so you can play them in any key, often with a capo.',
    ],
    guitar:
      'Practise comping from a lead sheet with simple voicings before attempting the melody.',
  },
} satisfies ExplanationMap
