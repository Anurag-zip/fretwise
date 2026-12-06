import type { ExplanationMap } from '../explanations'

// Section P · Non-Chord Tones & Melodic Embellishment
export default {
  'P.1.1': {
    body: [
      'A **non-chord tone** (NCT) is a melody note that does not belong to the chord underneath it. Melodies made only of chord tones sound stiff; non-chord tones add motion, tension and expression. They are classified by how they are **approached** and **left**: by step or leap, on a strong or weak beat.',
      'The main types are passing tones, neighbour tones, suspensions, appoggiaturas, escape tones, anticipations and pedal tones.',
    ],
    guitar:
      'In a solo over a C chord, any note other than C, E or G is a non-chord tone. What matters is how you get to it and where it goes next.',
    practice: [
      'Over a C chord, play a melody using only C, E and G. Then add one note between each (D, F, A) and hear how it starts to flow.',
    ],
  },
  'P.1.2': {
    body: [
      'A **passing tone** fills the gap between two chord tones by step: over C, the melody C–**D**–E uses D as a passing tone. Most passing tones are **unaccented** (on a weak beat); an **accented** passing tone falls on the beat and creates more tension.',
    ],
    guitar:
      'Walk between chord tones in a solo: E–F–G over C uses F as a passing tone.',
  },
  'P.1.3': {
    body: [
      'A **neighbour tone** steps away from a chord tone and returns to it: C–**D**–C (upper neighbour) or C–**B**–C (lower neighbour). It decorates a note without moving the melody anywhere, a very common ornament in melodies and riffs.',
    ],
    guitar:
      'The classic hammer-on/pull-off figure 5–7–5 on one string is often a neighbour-tone figure.',
  },
  'P.1.4': {
    body: [
      'A **suspension** holds a note from the previous chord while the harmony changes, creating a dissonance that then **resolves down by step**. Named by the intervals above the bass: **4-3** (the 4th resolves to the 3rd), **7-6**, **9-8**, and in the bass **2-3**. Suspensions create beautiful, expressive tension.',
      'Sus4 chords that resolve to major (Dsus4 → D) are a suspension in chord form.',
    ],
    guitar:
      'Play D, then Dsus4 → D: the G (4th) resolves down to F♯ (3rd). That is a 4-3 suspension.',
    practice: ['Play A–Asus4–A and D–Dsus4–D, hearing the 4th resolve down to the 3rd each time.'],
  },
  'P.1.5': {
    body: [
      'A **retardation** is like a suspension, but the held note **resolves upward** by step (e.g. the 7th rising to the octave). It is less common, but creates a gentle, rising sense of resolution.',
    ],
  },
  'P.1.6': {
    body: [
      'An **appoggiatura** is a dissonant note on a **strong beat**, usually approached by a **leap**, that then resolves by step. It leans into the chord with an expressive "sigh" and is one of the most emotional devices in melody (think of the big notes in pop ballads that resolve down a step).',
    ],
    guitar:
      'A bend that starts on a non-chord tone and resolves to a chord tone works like an appoggiatura.',
  },
  'P.1.7': {
    body: [
      'An **escape tone** (échappée) steps away from a chord tone in one direction, then **leaps** in the opposite direction to a chord tone of the next chord. It adds a little twist before a melody moves on.',
    ],
  },
  'P.1.8': {
    body: [
      'An **anticipation** sounds a note of the **next chord** just before that chord arrives, often at the end of a beat or bar. It creates forward momentum; it is very common at cadences and in syncopated pop melodies and vocal phrasing.',
    ],
    guitar:
      'Strum the next chord an eighth note early (on the "&" of 4): the whole chord "anticipates" the bar line, the classic pop "push".',
  },
  'P.1.9': {
    body: [
      'A **pedal tone** is a note held (or repeated) while the harmony above it changes, even when it clashes with the chords. Pedals in the bass ground the music; pedals in a high voice create a ringing, shimmering effect.',
    ],
    guitar:
      'Keep an open string ringing (like open B or E) while changing chords: a classic pedal tone sound in acoustic and indie music.',
  },
  'P.1.10': {
    body: [
      'A **changing tone** (double neighbour) decorates a chord tone with both its upper and lower neighbours before returning: C–D–B–C. It creates a little melodic "turn" around the main note, common in Baroque and jazz lines.',
    ],
  },
  'P.1.11': {
    body: [
      '**Chromatic approach notes** reach a target note from a half step above or below, often from outside the scale. An **enclosure** surrounds the target with notes above and below before landing on it (e.g. D–B–C to land on C). These devices are the essence of bebop and jazz phrasing.',
    ],
    guitar:
      'Approach each chord tone from one fret below: it makes even simple pentatonic lines sound jazzy.',
    practice: ['Over a C chord, target E on beat 1 using an enclosure: F, then D♯, then E.'],
  },
  'P.1.12': {
    body: [
      'A **chordal skip** (arpeggiation) leaps from one chord tone to another within the same chord. It is not a non-chord tone, but it is a common way to decorate melodies and outline harmony.',
    ],
  },
  'P.1.13': {
    body: [
      'Guitar solos are full of non-chord tones: **bends** from a non-chord tone up to a chord tone act as **appoggiaturas**; slides into notes act as chromatic approaches; pentatonic phrases constantly pass through non-chord tones. Hearing where your solo notes resolve makes your phrasing more intentional.',
    ],
    guitar:
      'Over an A minor chord, bend D (the 4th) up to E (the 5th): an expressive "appoggiatura bend".',
    practice: ['Over Am, play bends that start on non-chord tones (D, B) and resolve to chord tones (E, C).'],
  },
} satisfies ExplanationMap
