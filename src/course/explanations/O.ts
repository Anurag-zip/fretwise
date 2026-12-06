import type { ExplanationMap } from '../explanations'

// Section O · Counterpoint
export default {
  'O.1.1': {
    body: [
      '**Counterpoint** is the art of combining two or more independent melodies that sound good together. Each line has its own shape and rhythm, yet together they form coherent harmony. It was the core of Western composition from the Middle Ages to Bach, and it is still present in any music where a bass line, a vocal and a guitar riff all move independently.',
    ],
    guitar:
      'Play a bass line with your thumb and a separate melody with your fingers: that is two-voice counterpoint on one guitar.',
  },
  'O.1.2': {
    body: [
      'A **cantus firmus** ("fixed song") is a given melody, usually in long, even notes, against which new lines are composed. Species counterpoint exercises always start from a cantus firmus.',
    ],
  },
  'O.1.3': {
    body: [
      '**First species** counterpoint writes one note against each note of the cantus firmus. Rules: use consonant intervals (unisons, 3rds, 5ths, 6ths, octaves), prefer contrary motion, avoid parallel 5ths and octaves, begin and end on perfect consonances, and approach the final note by step.',
    ],
    guitar:
      'Write a 6-note melody, then a second line note-against-note, and play both together on two strings.',
  },
  'O.1.4': {
    body: [
      '**Second species** writes **two notes** against each cantus note. The first (on the strong beat) must be consonant; the second may be a **dissonant passing tone** if approached and left by step.',
    ],
  },
  'O.1.5': {
    body: [
      '**Third species** writes **four notes** against each cantus note, adding more passing tones, neighbour tones and figures like the cambiata. It trains melodic fluency over a slow-moving line.',
    ],
  },
  'O.1.6': {
    body: [
      '**Fourth species** uses **syncopation**: notes are tied over the bar line, creating **suspensions**: a consonance becomes a dissonance when the cantus moves, then resolves down by step (7-6, 4-3, 9-8). It is the source of much of the expressive tension in Renaissance and Baroque music.',
    ],
  },
  'O.1.7': {
    body: [
      '**Fifth species** (florid counterpoint) mixes all the previous species freely, creating a natural, varied melody against the cantus firmus. It is the closest to real composition.',
    ],
  },
  'O.1.8': {
    body: [
      'Johann Joseph **Fux**\'s **Gradus ad Parnassum** (1725) codified species counterpoint as a dialogue between a teacher and student. Haydn, Mozart and Beethoven studied it, and it remains the classic counterpoint textbook.',
    ],
  },
  'O.2.1': {
    body: [
      'Bach\'s **Two-Part Inventions** are short keyboard pieces in which two independent voices imitate and answer each other. They were written as exercises in playing and composing two-part counterpoint, and many guitarists arrange them for two guitars or solo guitar.',
    ],
  },
  'O.2.2': {
    body: [
      '**Imitation** happens when one voice repeats a melody (or motif) that another voice has just played, often at a different pitch. It ties independent voices together and is the basis of canons, fugues and many riffs that "answer" each other.',
    ],
  },
  'O.2.3': {
    body: [
      'A **canon** is strict imitation: one voice plays a melody, and other voices enter later playing the same melody exactly, so they overlap. A **round** ("Row, Row, Row Your Boat", "Frère Jacques") is a canon that can repeat endlessly.',
    ],
    guitar:
      'With a looper, record a melody, then play the same melody starting two bars later over it: a canon.',
  },
  'O.2.4': {
    body: [
      'A **fugue** builds an entire piece from one theme. The **subject** is stated alone, then imitated by other voices (the **answer**, usually a 5th higher). A **countersubject** accompanies it. **Episodes** develop motifs between entries, and **stretto** overlaps entries for a climax. Bach\'s fugues are the summit of the form.',
    ],
  },
  'O.2.5': {
    body: [
      '**Invertible counterpoint** is written so that the voices can swap positions (the top becomes the bottom) and still sound correct. **Double** counterpoint works for two voices; **triple** for three. It lets composers reuse material in many combinations.',
    ],
  },
  'O.2.6': {
    body: [
      'A melody can be transformed: **inversion** flips its intervals upside down (up a 3rd becomes down a 3rd); **retrograde** plays it backwards; **retrograde inversion** does both. These techniques appear in fugues and are central to twelve-tone music.',
    ],
    guitar:
      'Take a 4-note riff and play it backwards, then upside down: you have three new riffs from one idea.',
  },
  'O.2.7': {
    body: [
      '**Augmentation** presents a theme in longer note values (often double), and **diminution** in shorter ones. In counterpoint, a theme can appear simultaneously at different speeds, as in Bach\'s fugues.',
    ],
  },
  'O.2.8': {
    body: [
      '**Palestrina-style** counterpoint (16th-century Renaissance) is smooth and balanced: mostly stepwise melodies, carefully prepared and resolved dissonances, and flowing, vocal lines. It is the model on which species counterpoint is based.',
    ],
  },
  'O.2.9': {
    body: [
      '**Bach-style** (Baroque) counterpoint combines independent lines with strong functional harmony: every line is melodic, yet together they outline clear chord progressions. It is more instrumental, rhythmic and chromatic than Renaissance counterpoint.',
    ],
  },
  'O.2.10': {
    body: [
      'On guitar, **two-voice counterpoint** usually means a bass line played with the thumb and a melody played with the fingers, each with its own rhythm and direction. Bach\'s lute music and many fingerstyle arrangements use this texture.',
    ],
    guitar:
      'Play a walking bass line on the low strings with your thumb and a slow melody on the top strings with your fingers.',
    practice: ['Play a bass line A–G–F–E (thumb) under a melody C–D–C–B (fingers), one note each per beat.'],
  },
  'O.2.11': {
    body: [
      'A **chorale prelude** is an organ piece based on a Lutheran chorale melody, which appears in one voice (often in long notes) while other voices weave counterpoint around it. Bach wrote many of them.',
    ],
  },
  'O.2.12': {
    body: [
      'Counterpoint is everywhere in pop and rock: the **bass line** often moves independently of the vocal melody (sometimes in contrary motion), guitar riffs answer the vocal line, and backing vocals add counter-melodies. Paul McCartney\'s melodic bass lines are a famous example.',
    ],
    guitar:
      'Listen to a Beatles song and follow the bass line against the vocal: two independent melodies.',
  },
} satisfies ExplanationMap
