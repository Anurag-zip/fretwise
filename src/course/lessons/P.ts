import type { DeepeningMap } from '../explanations'

// Section P · Non-chord tones: deep lessons (merged on top of explanations/P.ts).

const LICKS = { label: 'Licks that use these notes', to: '/solos?tab=library' }

export default {
  'P.1.1': {
    summary: 'Non-chord tones are melody notes that are not in the current chord. They are classified by how they are approached and left: passing, neighbour, suspension, appoggiatura, escape tone, anticipation, pedal.',
    more: ['They create motion and expression; the tension they cause resolves into chord tones. A solo made only of chord tones sounds like an arpeggio exercise.'],
    keyPoints: ['Not in the chord.', 'Named by approach and departure.', 'Create tension and motion.'],
    diagrams: [{ type: 'table', head: ['Type', 'Approach', 'Leave'], rows: [['Passing', 'Step', 'Step, same direction'], ['Neighbour', 'Step', 'Step back'], ['Appoggiatura', 'Leap', 'Step'], ['Escape tone', 'Step', 'Leap (opposite)'], ['Suspension', 'Same note (held)', 'Step down'], ['Retardation', 'Same note (held)', 'Step up'], ['Anticipation', 'Step', 'Same note (next chord)'], ['Pedal', 'Same note', 'Same note']], caption: 'Non-chord tones by approach and departure.' }],
    related: ['P.1.2', 'P.1.3', 'P.1.6'],
  },
  'P.1.2': {
    more: [
      'Accented passing tones add tension because the dissonance lands where the ear expects a chord tone. In Bach chorales and jazz lines they create forward motion and a sense of urgency before resolving to the next chord tone on the following step.',
      'On guitar, play a C major arpeggio, then fill each gap by step: C–D–E–F–G. The D and F are passing tones. Then place D on the beat and E after it to hear an accented passing tone. Practise this over a C chord in the looper.',
    ],
    summary: 'A passing tone fills the gap between two chord tones by step: C–D–E over a C chord (D is the passing tone). Accented passing tones fall on the beat.',
    keyPoints: ['Step in, step out, same direction.', 'Weak beat usually.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['C5', 'D5', 'E5'], labels: ['C (chord)', 'D (passing)', 'E (chord)'], caption: 'A passing tone over C major.' }],
    related: ['P.1.3', 'P.1.11'],
  },
  'P.1.3': {
    more: [
      'Neighbour tones can be diatonic or chromatic. A chromatic lower neighbour (C–B–C, or E–D♯–E) is especially common in jazz, blues and pop, because the half step pulls strongly back to the main note.',
      'On guitar, neighbour tones are often played with hammer-ons and pull-offs: fret the main note, hammer onto the upper neighbour and pull back. Riffs built on this movement sound lively while staying on one chord. Try it on the B string over a G chord.',
    ],
    summary: 'A neighbour tone steps away from a chord tone and back: E–F–E (upper neighbour) or E–D–E (lower neighbour).',
    keyPoints: ['Step away, step back.', 'Upper or lower.'],
    diagrams: [{ type: 'staff', clef: 'treble', items: ['E5', 'F5', 'E5', '|', 'E5', 'D5', 'E5'], labels: ['E', 'F', 'E', 'E', 'D', 'E'], caption: 'Upper and lower neighbours.' }],
    related: ['P.1.10', 'P.1.2'],
  },
  'P.1.4': {
    summary: 'A suspension holds a note from the previous chord into the next, where it is dissonant, then resolves down by step: 4–3, 7–6, 9–8 (and 2–3 in the bass, resolving up).',
    more: ['Dsus4 → D on guitar is a 4–3 suspension.'],
    keyPoints: ['Prepare, hold, resolve down.', '4–3, 7–6, 9–8.'],
    diagrams: [{ type: 'chord', name: 'Dsus4', frets: [null, null, 0, 2, 3, 3], caption: 'Dsus4 → D: the G (4th) resolves to F♯ (3rd).' }],
    related: ['P.1.5', 'O.1.6'],
  },
  'P.1.5': {
    more: [
      'Retardations are the upward cousin of suspensions: the note is held over, becomes dissonant when the harmony changes, and then rises by step. The most typical is the leading tone held over the tonic chord and resolving up to the tonic (7–8).',
      'On guitar, try holding the B of a G7 chord while changing to C, then letting it rise to C. The upward resolution feels brighter and less melancholic than a suspension. It is a subtle but useful ornament in fingerstyle arrangements.',
    ], summary: 'A retardation is like a suspension that resolves up by step (e.g. 7–8).', keyPoints: ['Held, resolves up.'], related: ['P.1.4'] },
  'P.1.6': {
    summary: 'An appoggiatura is approached by leap and resolved by step, usually on a strong beat. It is the most expressive "sigh" note.',
    more: ['On guitar, a bend up to a chord tone from a note a step below is an appoggiatura in sound (P.1.13).', 'In Baroque and Classical music, appoggiaturas are central to expressive melody: a long dissonant note resolving to a short consonant one creates a sense of sighing. Many slow movements are built from chains of appoggiaturas.', 'In pop, vocalists often sing an appoggiatura on an important word, landing on a non-chord tone and resolving down, which makes the moment feel emotional. Listen for this in ballads.'],
    keyPoints: ['Leap in, step out.', 'Strong beat.', 'Expressive.'],
    related: ['P.1.13', 'P.1.7'],
  },
  'P.1.7': {
    more: [
      'Escape tones often appear at cadences, adding a small decorative twist before the melody lands. They differ from neighbour tones because they do not return to the original note; instead, they leap to a different chord tone.',
      'On guitar, play a melody E–F–D over C moving to G: F is an escape tone, stepping up from E and leaping down to D, a note of G. Use escape tones to make cadential melodies less predictable.',
    ], summary: 'An escape tone (échappée) steps away from a chord tone and then leaps in the opposite direction to the next chord tone.', keyPoints: ['Step out, leap back.'], related: ['P.1.6'] },
  'P.1.8': {
    more: [
      'Anticipations are especially common at the end of phrases, where the melody arrives on the tonic before the final chord. In syncopated pop and funk, many melody notes anticipate the downbeat by an eighth or sixteenth note, creating a sense of push.',
      'On guitar, play a chord change from G to C and strike the C chord an eighth note early, on the “&” of 4. This rhythmic anticipation drives the groove forward, and it is the most common rhythmic device in pop strumming.',
    ], summary: 'An anticipation arrives early: a note of the next chord sounds just before the chord changes.', keyPoints: ['Next chord’s note early.'], related: ['C.4.4'] },
  'P.1.9': {
    more: [
      'Pedals in the bass are common at the beginning of pieces (to establish the key) and near the end (dominant pedal before the final return). In rock and metal, a repeated low open string acts as a pedal under moving power chords.',
      'Inverted pedals in a higher voice are typical of guitar music: an open high E or B string ringing while chords change below creates a shimmering, droning effect, especially in folk and indie styles.',
    ], summary: 'A pedal tone is held (usually in the bass) while chords change above, becoming a non-chord tone against some of them.', keyPoints: ['Held note.', 'Bass usually.'], related: ['L.1.13'] },
  'P.1.10': {
    more: [
      'The changing-tone figure can start with either neighbour and is sometimes called a cambiata in older counterpoint. Jazz players use it constantly as part of enclosures, surrounding a target note before landing on it.',
      'On guitar, practise C–D–B–C and C–B–D–C over a C chord, then apply the figure to chord tones of a progression. This simple pattern makes scale runs sound much more melodic.',
    ], summary: 'Changing tones (double neighbour) visit both neighbours before returning: E–F–D–E.', keyPoints: ['Upper and lower neighbour together.'], related: ['P.1.3', 'P.1.11'] },
  'P.1.11': {
    summary: 'Chromatic approach notes come from a half step below or above a target; enclosures surround a target with notes above and below before landing on it.',
    more: ['Jazz and blues players use them to land on chord tones on the beat.', 'Enclosures work because the ear is drawn to the target note from both sides, making the arrival feel inevitable. Bebop musicians used them systematically to place chord tones on strong beats while keeping lines moving.', 'On guitar, choose a target (the 3rd of the chord), play the scale note above it, the chromatic note below and then the target. Practise this on every chord tone in one position, then use it in solos over ii–V–I progressions.'],
    keyPoints: ['Half-step approach.', 'Enclosure = above + below + target.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|----------------|\nD|5-3-4-----------|\nA|----------------|\nE|----------------|', caption: 'An enclosure on the D string: G (above) and F (below) surround the target F♯ (fret 4).', perBeat: 4, beatsPerBar: 4 }],
    related: ['P.1.2', 'P.1.10'],
    links: [LICKS],
  },
  'P.1.12': {
    more: [
      'Chordal skips make melodies more angular and harmonic, clearly outlining the chord. Combined with steps and non-chord tones, they give variety and shape.',
      'On guitar, arpeggios are chordal skips played one after another. Mix arpeggio fragments with scale steps in your solos to create lines that both outline the harmony and move smoothly.',
    ], summary: 'Chordal skips (arpeggiation) leap between chord tones: they are not non-chord tones, but they mix with them in real melodies.', keyPoints: ['Leaps within the chord.'], related: ['P.1.1'], links: [{ label: 'Arpeggio exercises', to: '/practice' }] },
  'P.1.13': {
    summary: 'In guitar solos, a bend from a non-chord tone up to a chord tone (e.g. the 4th bent to the 5th, or the 2nd to the 3rd) works like an appoggiatura: tension, then resolution.',
    more: ['That is why the classic minor-pentatonic bend from 4 to 5 sounds so vocal.', 'Slides into notes act as chromatic approach tones, and hammer-ons from a half step below create quick lower neighbours. Recognising these devices as non-chord tones helps you understand why some licks sound so expressive and others sound random.', 'On guitar, practise bending from the 4th to the 5th of a minor pentatonic scale and from the 2nd to the 3rd of a major chord. Land the bend on the chord tone at the right moment, ideally on a strong beat.'],
    keyPoints: ['Bend = tension → chord tone.', '4→5, 2→3, ♭7→1.'],
    diagrams: [{ type: 'tab', tab: 'e|----------------|\nB|----------------|\nG|7b--------------|\nD|----------------|\nA|----------------|\nE|----------------|', caption: 'A whole-step bend on the G string: D (4th in A) bent up to E (5th).', perBeat: 4, beatsPerBar: 4 }],
    related: ['P.1.6'],
    links: [LICKS],
  },
} satisfies DeepeningMap
