import type { ExplanationMap } from '../explanations'

// Section R · Modulation & Tonicization
export default {
  'R.1.1': {
    body: [
      '**Modulation** is a change of key within a piece: the music establishes a new tonic, usually confirmed by a cadence in the new key. It adds contrast, freshness and drama. Composers modulate to closely related keys for gentle contrast, or to distant keys for surprise.',
    ],
    guitar:
      'Many pop songs modulate up for the final chorus, which gives a lift in energy.',
    practice: ['Play a chorus in G, then repeat it in A (one whole step up). Feel the lift.'],
  },
  'R.1.2': {
    body: [
      'A **pivot-chord** (common-chord) modulation uses a chord that belongs to **both** keys as a bridge. From C to G, Am is vi in C and ii in G: C–F–**Am**–D7–G. The pivot is heard in the old key and reinterpreted in the new one, making the shift smooth.',
    ],
    guitar:
      'Play C–F–Am–D–G–C–D–G: the Am is the pivot from C major to G major.',
    practice: ['Write a progression that modulates from C to G using Em or Am as a pivot chord, then stays in G for 4 bars.'],
  },
  'R.1.3': {
    body: [
      'A **direct** (phrase) modulation simply starts the next phrase in the new key, with no pivot chord. It is abrupt but effective, common at the start of a new section.',
    ],
  },
  'R.1.4': {
    body: [
      'The **truck driver\'s gear change** is a sudden key change **up a half or whole step**, usually for the last chorus of a pop song. It is a cliché, but an effective one: it lifts the energy instantly ("Love on Top", "I Will Always Love You", "Man in the Mirror").',
    ],
    guitar:
      'Use barre chords and slide every shape up one or two frets for the last chorus.',
    practice: ['Play G–D–Em–C, then shift everything up a whole step to A–E–F♯m–D for the last repeat.'],
  },
  'R.1.5': {
    body: [
      'A **common-tone modulation** uses one **note** shared between two chords to pivot to a distant key: hold the note, change the harmony around it. It allows smooth moves to unexpected keys, typical of Romantic music.',
    ],
  },
  'R.1.6': {
    body: [
      '**Chromatic modulation** moves to a new key using chromatic voice leading, where one note moves by half step to change the chord (e.g. C major → C♯ diminished → D minor), rather than through a shared chord.',
    ],
  },
  'R.1.7': {
    body: [
      '**Enharmonic modulation** respells a chord (most often a diminished 7th or a German augmented sixth) so it belongs to a new key. Because a dim7 chord can be spelled four ways, it can lead to four different keys, which makes it a powerful modulation tool.',
    ],
  },
  'R.1.8': {
    body: [
      'A **sequential modulation** repeats a phrase at different pitch levels, and the repetitions lead to a new key. It is common in Baroque music and in pop songs that move a whole section up.',
    ],
  },
  'R.1.9': {
    body: [
      '**Closely related** keys differ by at most one sharp or flat: from C, these are G, F, Am, Em and Dm. Modulating between them is smooth because they share most of their chords, so a pivot chord is easy to find.',
    ],
  },
  'R.1.10': {
    body: [
      'Moving to the **relative** key (C ↔ Am) changes the mood but keeps all the same notes. Moving to the **parallel** key (C ↔ Cm) keeps the tonic but changes the mood strongly. Both are very common: minor verse/major chorus, or a major song that suddenly turns minor.',
    ],
    guitar:
      'Play a verse in Am (Am–F–C–G) and a chorus in C (C–G–Am–F): the same notes, a different home.',
  },
  'R.1.11': {
    body: [
      '**Modal modulation** changes the mode but not the tonic: A Dorian → A Mixolydian → A Aeolian, for example. Joe Satriani\'s "pitch axis" approach is a form of modal modulation.',
    ],
  },
  'R.1.12': {
    body: [
      '**Tonicization** briefly emphasises a non-tonic chord with its own dominant, without leaving the key (a few beats or bars). **Modulation** fully establishes a new key, confirmed by a cadence and lasting a while. The difference is one of length and confirmation.',
    ],
  },
  'R.1.13': {
    body: [
      'Large forms are organised by key areas. In a **sonata exposition**, the first theme is in the tonic and the second theme moves to the **dominant** (in major) or the **relative major** (in minor). The development explores further keys, and the recapitulation returns home.',
    ],
  },
  'R.1.14': {
    body: [
      'A **pivot-note** modulation holds a single note (often in the melody) as everything around it changes to the new key. It is like a common-tone modulation, but focused on a melody note.',
    ],
  },
  'R.1.15': {
    body: [
      '**Third-relation** modulation moves to a key a 3rd away (C → E, C → A♭). Romantic composers like Schubert and Brahms loved these moves for their colourful, unexpected shift, and film composers still use them.',
    ],
  },
} satisfies ExplanationMap
