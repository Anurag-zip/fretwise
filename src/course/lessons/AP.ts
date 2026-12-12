import type { DeepeningMap } from '../explanations'

// Section AP · Guitar styles: deep lessons (merged on top of explanations/AP.ts).

const sc = (scale: string, root: string, label: string) => ({ label, to: `/scales?scale=${scale}&root=${root}` })
const JAM = { label: 'Jam over a backing track', to: '/solos?tab=jam' }

export default {
  'AP.1.1': {
    more: [
      'Rock guitar grew out of blues, country and rock and roll in the 1950s, with Chuck Berry’s double-stop riffs and Scotty Moore’s rockabilly lines. In the 1960s players such as Jimi Hendrix, Eric Clapton, Jimmy Page and Pete Townshend turned up their amplifiers, and distortion, feedback and power chords became the sound of the style. Later generations, from Eddie Van Halen to Jack White, kept reinventing it while keeping the riff at its heart.',
      'To start, learn the E-shape and A-shape power chords, the A minor pentatonic box 1, and simple bends with vibrato. Write a riff of your own, loop it in the Looper with a rock drum style, and improvise over it. The Riffs & Solos library has original rock-style licks to learn in every key.',
    ], summary: 'Rock guitar: power chords, pentatonic solos with bends and vibrato, driven by distortion.', keyPoints: ['Power chords + pentatonic.'], diagrams: [{ type: 'scale', scale: 'minor-pent', root: 'E', box: 0, caption: 'E minor pentatonic.' }], related: ['AN.1.10', 'AP.1.22'], links: [sc('minor-pent', 'E', 'E minor pentatonic'), JAM] },
  'AP.1.2': {
    more: [
      'The blues came from African American communities in the southern United States around the turn of the 20th century. Delta players such as Robert Johnson and Charley Patton played acoustic guitar, often with a slide; Chicago players such as Muddy Waters and Elmore James electrified it; and B.B. King, Albert King, Freddie King and later Stevie Ray Vaughan made the bent, vocal lead guitar line its signature. Almost all rock, soul and jazz guitar borrows from it.',
      'Learn a 12-bar blues in A with a shuffle rhythm, then solo over it with A minor pentatonic, adding the ♭5 and the major 3rd (C♯) for colour. Focus on expression: a few notes with good bends, vibrato and space say more than many fast ones. Use the jam tracks in Riffs & Solos to practise.',
    ], summary: 'Blues guitar: 12-bar form, shuffle rhythm, blues scale, expressive bends and call-and-response phrasing.', keyPoints: ['12 bars, bends, vibrato.'], diagrams: [{ type: 'scale', scale: 'blues', root: 'A', box: 0, caption: 'A blues scale.' }], related: ['W.1.2', 'AN.1.9'], links: [sc('blues', 'A', 'A blues'), JAM] },
  'AP.1.3': {
    more: [
      'Metal grew from heavy blues-rock in the late 1960s and 1970s with Black Sabbath’s Tony Iommi, whose dark riffs used the tritone and low tunings. The New Wave of British Heavy Metal (Iron Maiden, Judas Priest) added twin harmonised leads and gallops; thrash (Metallica, Slayer) made down-picking faster and tighter; and modern styles such as djent use extended-range guitars and complex rhythms.',
      'Practise tight palm-muted down-picking on the open low E with a metronome, building speed gradually with the speed trainer. Learn a gallop, a riff using the Phrygian ♭2 (E–F), and a harmonic minor lick. Accuracy and muting matter more than gain, so record yourself and listen for clean, tight notes.',
    ], summary: 'Metal guitar: low tunings, palm-muted riffs, fast alternate picking and minor, Phrygian and harmonic-minor sounds.', keyPoints: ['Tight rhythm.', 'Dark modes.'], diagrams: [{ type: 'scale', scale: 'phrygian', root: 'E', box: 0, caption: 'E Phrygian.' }], related: ['X.1.7', 'AN.1.11'], links: [sc('phrygian', 'E', 'E Phrygian')] },
  'AP.1.4': {
    more: [
      'Jazz guitar began as a rhythm instrument in swing bands and became a solo voice with Charlie Christian in the late 1930s, who played single-note lines through an amplifier like a horn player. Wes Montgomery, Joe Pass, Jim Hall, Pat Metheny and John Scofield each added new approaches, from octaves and chord melody to fusion and modern harmony.',
      'Start with shell voicings for a ii–V–I in a few keys, then comp through a jazz blues. For soloing, learn the arpeggios of each chord and connect them with chromatic approach notes. Listening is essential: transcribing short phrases from jazz recordings builds vocabulary faster than any scale book.',
    ], summary: 'Jazz guitar: 7th-chord comping, shell voicings, ii–V–I improvisation with chord tones and bebop lines.', keyPoints: ['Chord tones and voice leading.'], diagrams: [{ type: 'chord', name: 'Dm7', frets: [null, 5, 3, 5, 6, null], caption: 'ii.' }, { type: 'chord', name: 'G7', frets: [3, null, 3, 4, 3, null], caption: 'V.' }, { type: 'chord', name: 'Cmaj7', frets: [null, 3, 2, 4, 1, null], caption: 'I.' }], related: ['AJ.4.5', 'AP.1.11'], links: [{ label: 'ii–V–I progressions', to: '/progressions?key=C&sev=1' }] },
  'AP.1.5': {
    more: [
      'Funk guitar was shaped by James Brown’s bands in the 1960s, where Jimmy Nolen and Catfish Collins played tight, repetitive sixteenth-note parts that locked with the bass and drums. Nile Rodgers with Chic, and later players such as Cory Wong, carried the style into disco, pop and modern funk.',
      'Practise continuous sixteenth-note strumming with muted scratches, pressing down only on accents. Use small 9th and 7th voicings on the top strings (such as E9 at the 7th fret), and keep each part simple: in funk, the groove matters far more than the number of notes.',
    ], summary: 'Funk guitar: 16th-note scratching, small 9th-chord voicings and tight single-note riffs on the one.', keyPoints: ['16ths and the one.'], related: ['AN.1.7', 'X.1.12'], links: [{ label: 'Looper', to: '/looper' }] },
  'AP.1.6': {
    more: [
      'Country guitar draws on Appalachian folk, blues and western swing. Maybelle Carter’s thumb-brush style, Merle Travis’s thumbpicking and Chet Atkins’ fingerstyle shaped its acoustic side, while James Burton, Albert Lee, Brent Mason and Brad Paisley defined the electric Telecaster sound with hybrid picking and string bends.',
      'Practise the major pentatonic with added ♭3 (the “country scale”), double stops in 6ths, and a simple chicken-pickin’ lick using hybrid picking. Play over a two-step or train beat from the Looper to feel the bouncy country rhythm.',
    ], summary: 'Country guitar: hybrid picking, chicken pickin’, double stops, pedal-steel bends and major-pentatonic licks.', keyPoints: ['Hybrid picking.', 'Major pentatonic.'], related: ['X.1.15', 'AL.1.14'], links: [sc('major-pent', 'G', 'G major pentatonic')] },
  'AP.1.7': {
    more: [
      'The folk revival of the 1950s and 1960s, led by Woody Guthrie, Pete Seeger, Joan Baez and Bob Dylan, made the acoustic guitar the instrument of the singer-songwriter. Later artists such as Joni Mitchell, James Taylor and Ed Sheeran used open tunings, fingerpicking and a capo to write songs that sit comfortably with their voices.',
      'Learn the open chords and a few strumming patterns, then use a capo to move songs into a key that suits your voice. Write a simple song with I–IV–V or I–V–vi–IV, and try both a strummed and a fingerpicked version.',
    ], summary: 'Folk and singer-songwriter acoustic: open chords, capo, strumming and fingerpicking to support the voice.', keyPoints: ['Serve the voice.'], related: ['AH.3.9', 'AN.1.1'], links: [{ label: 'Chord shapes', to: '/chords' }] },
  'AP.1.8': {
    more: [
      'The classical guitar developed from the Renaissance vihuela and Baroque guitar into its modern form in the 19th century, largely through the luthier Antonio de Torres. Francisco Tárrega and later Andrés Segovia established it as a concert instrument, and composers such as Villa-Lobos, Rodrigo and Britten wrote major works for it.',
      'Start with simple studies by Carcassi, Sor or Giuliani, learning to read standard notation alongside. Focus on a relaxed posture, an even tone from rest and free strokes, and clear p-i-m-a fingering.',
    ], summary: 'Classical guitar: nylon strings, fingerstyle technique and repertoire from the Renaissance to today.', keyPoints: ['Nylon, fingers, notation.'], related: ['AO.1.4', 'AO.1.10'] },
  'AP.1.9': {
    more: [
      'Flamenco grew from the music of the Gitano (Roma) communities of Andalusia, where the guitar originally accompanied singing (cante) and dancing (baile). Ramón Montoya made it a solo instrument in the early 20th century, and Paco de Lucía revolutionised it from the 1960s onward with jazz harmony, extraordinary technique and new rhythms. Each form (palo), such as soleá, bulerías or alegrías, has its own rhythmic cycle (compás) and mood.',
      'On guitar, practise the Andalusian cadence Am–G–F–E with rasgueados, then add a simple falseta in E Phrygian using picado. Learn the 12-beat compás of soleá by clapping the accents (3, 6, 8, 10, 12) before playing it.',
    ], summary: 'Flamenco guitar: rasgueado, picado, alzapúa and compás, with Phrygian harmony (Am–G–F–E).', keyPoints: ['Compás and Phrygian.'], diagrams: [{ type: 'scale', scale: 'phrygian-dom', root: 'E', box: 0, caption: 'E Phrygian dominant.' }], related: ['AB.4.1', 'AL.1.20'], links: [sc('phrygian-dom', 'E', 'E Phrygian dominant')] },
  'AP.1.10': {
    more: [
      'Solo fingerstyle grew from Merle Travis and Chet Atkins’ thumbpicking, the British folk players Davey Graham, Bert Jansch and John Renbourn, and the American Primitive style of John Fahey. Michael Hedges, Tommy Emmanuel and Andy McKee later added tapping, harmonics and percussion, turning the acoustic guitar into a one-person band.',
      'Start with a Travis-picked accompaniment, then arrange a simple melody on top. When the thumb runs independently, try an open tuning such as DADGAD and add harmonics or a body thump to your arrangement.',
    ], summary: 'Fingerstyle acoustic: melody, bass and harmony at once, often in alternate tunings.', keyPoints: ['Whole arrangement on one guitar.'], related: ['AO.1.1', 'AO.1.9'] },
  'AP.1.11': {
    more: [
      'Django Reinhardt, a Belgian-born Manouche guitarist, developed the style with violinist Stéphane Grappelli in the Quintette du Hot Club de France in the 1930s. After a fire badly injured his fretting hand, he played solos mainly with two fingers, using arpeggios, chromatic runs and octaves. Modern players such as Biréli Lagrène and Stochelo Rosenberg keep the tradition alive.',
      'Practise the “la pompe” rhythm: a bass-heavy downstroke on beats 1 and 3, and a short, muted chord on 2 and 4, at a brisk swing tempo. For soloing, learn minor 6th arpeggios and rest-stroke picking, where the pick comes to rest on the next string.',
    ], summary: 'Gypsy jazz: the “la pompe” rhythm, harmonic-minor and diminished arpeggios, rest-stroke picking.', keyPoints: ['La pompe.', 'Rest-stroke picking.'], diagrams: [{ type: 'strum', pattern: 'D - D - D - D -', caption: 'La pompe: bass on 1 and 3, short chops on 2 and 4.' }], related: ['AP.1.4'], links: [sc('harmonic-minor', 'A', 'A harmonic minor')] },
  'AP.1.12': {
    more: [
      'Bossa nova (“new trend”) appeared in Rio de Janeiro in the late 1950s, combining samba rhythms with cool jazz harmony. João Gilberto’s guitar style, heard on “Chega de Saudade”, and Antônio Carlos Jobim’s compositions such as “The Girl from Ipanema” spread it worldwide, and Stan Getz’s albums made it a jazz standard.',
      'Practise a steady thumb on the bass with syncopated chord plucks on Am7 and D9, then play a ii–V–I with the same pattern. Keep the touch soft and the tempo relaxed: bossa nova is gentle and understated.',
    ], summary: 'Bossa nova: nylon-string fingerstyle with thumb bass and syncopated jazz-chord voicings.', keyPoints: ['Thumb bass, syncopated chords.'], related: ['AN.1.14'] },
  'AP.1.13': {
    more: [
      'Neo-soul emerged in the 1990s with artists such as D’Angelo, Erykah Badu and Lauryn Hill, building on the chordal R&B guitar of Curtis Mayfield and the soft, melodic chord work Jimi Hendrix played on ballads. Its guitar style decorates rich chords with quick hammer-ons, slides and pull-offs, so the chord itself seems to sing. Modern players such as Isaiah Sharkey and Mark Lettieri have spread the style through online lessons and performances.',
      'On guitar, play a Cmaj9 voicing (x-3-2-4-3-x) and an Am11 voicing, then add a hammer-on from the 2nd to the 4th of the chord on the top strings. Keep the groove relaxed and slightly behind the beat, and play softly with the fingers or a light pick.',
    ], summary: 'Neo-soul guitar: extended chords, hammer-on embellishments, double stops and laid-back feel.', keyPoints: ['Embellished chords.'], related: ['AJ.4.6', 'AN.1.18'] },
  'AP.1.14': {
    more: [
      'Progressive rock grew in the late 1960s and 1970s with bands such as Yes, King Crimson, Genesis and Rush, drawing on classical forms, long multi-section songs and unusual meters. Progressive metal (Dream Theater, Tool) added heavier riffs, and math rock bands such as Don Caballero and TTNG built music around intricate clean guitar parts, tapping and constantly shifting time signatures.',
      'On guitar, practise a riff in 7/8 grouped 2+2+3, counting “1-2, 1-2, 1-2-3” with the Metronome set to 7 beats per bar. Then try a simple two-hand tapped arpeggio on a clean tone, looping it in the Looper and adding a second part that changes meter against it.',
    ], summary: 'Progressive and math rock: odd meters, tapping, open tunings and changing time signatures.', keyPoints: ['Odd meters.'], related: ['C.3.8', 'AM.1.11'] },
  'AP.1.15': {
    more: [
      'Indie and alternative guitar grew from punk and post-punk in the 1980s, through bands such as R.E.M., The Smiths, Sonic Youth and Pixies, to the 1990s and beyond. Johnny Marr’s ringing arpeggios, Thurston Moore’s alternate tunings and Jonny Greenwood’s experimental textures show a common thread: the guitar is used for colour, atmosphere and character more than for virtuosity.',
      'On guitar, play chords that let open strings ring, such as Cadd9, Dsus2 or Em7, in a picked arpeggio pattern with a clean tone and a little chorus or reverb. Then try retuning one string and finding new chord shapes, as many indie players do to escape familiar sounds.',
    ], summary: 'Indie and alternative: interlocking parts, unusual voicings, effects and open strings over moving shapes.', keyPoints: ['Texture over flash.'], related: ['AJ.4.9'] },
  'AP.1.16': {
    more: [
      'Reggae developed in Jamaica in the late 1960s from ska and rocksteady, where the guitar and piano played on the off-beats while the bass carried a deep, melodic line. In Bob Marley and the Wailers, Marley himself and later Junior Marvin and Al Anderson combined the skank with bluesy lead lines, and session players in Kingston studios shaped the sound for countless records.',
      'On guitar, play a short Am chord on the top three or four strings, strumming only on the off-beats and releasing the pressure immediately so it sounds clipped. Add a “bubble” by occasionally doubling the skank, and practise with the reggae drum style in the Looper.',
    ], summary: 'Reggae guitar: off-beat skanks, short muted chords and bubbling organ-like rhythms with the bass leading.', keyPoints: ['Off-beats.'], related: ['AN.1.8'], links: [{ label: 'Looper', to: '/looper' }] },
  'AP.1.17': {
    more: [
      'Surf music came from southern California in the early 1960s. Dick Dale, often called the King of the Surf Guitar, combined fast tremolo picking with his Lebanese family’s musical heritage, as in his version of “Misirlou”, while The Ventures, The Shadows (in Britain) and The Chantays made reverb-soaked instrumental guitar a style of its own. The “wet” spring reverb from Fender amps was central to the sound.',
      'On guitar, set a clean tone with plenty of spring reverb and tremolo-pick a melody on the low E and A strings. Try a phrase using the double harmonic scale (E F G♯ A B C D♯), and add whammy-bar dips at the ends of phrases.',
    ], summary: 'Surf guitar: reverb-drenched tremolo picking, single-note melodies and whammy dips.', keyPoints: ['Spring reverb, tremolo picking.'], related: ['AL.1.8'] },
  'AP.1.18': {
    more: [
      'Guitar has been part of Hindi film music since the 1950s and 1960s, when composers such as R.D. Burman brought rock, Latin and jazz influences into songs. Modern Bollywood guitar ranges from strummed acoustic accompaniment and fingerpicked ballads to rock riffs and melodic leads that imitate the voice, with slides and ornaments inspired by Indian singing.',
      'On guitar, play a progression such as Am–G–F–E with a Keherwa strum, then play a melody in A harmonic minor using slides between notes. Try ornaments such as a quick hammer-on and pull-off (like a murki) to give phrases an Indian flavour.',
    ], summary: 'Bollywood and film-song guitar: Keherwa/Dadra strums, melodic fills from raga-based scales and capo use.', keyPoints: ['Taal strums, melodic fills.'], related: ['AN.1.15', 'AA.3.7'] },
  'AP.1.19': {
    more: [
      'Vishwa Mohan Bhatt created the Mohan veena, a modified archtop guitar with sympathetic strings, and won a Grammy in 1994 with Ry Cooder for “A Meeting by the River”. Debashish Bhattacharya designed several slide guitars for Hindustani music, and the fusion band Shakti brought together John McLaughlin’s guitar with Indian musicians such as Zakir Hussain and L. Shankar.',
      'On guitar, tune to an open tuning, set a drone on the tonic, and play a raga slowly with a slide, focusing on smooth meend between notes. Then try a fusion idea: improvise over a Keherwa or Teentaal groove using a scale such as Kafi (Dorian).',
    ], summary: 'Indian classical and fusion on guitar: slides and bends imitate meend and gamak, and scalloped or slide guitars help with microtones.', keyPoints: ['Meend via slides.'], related: ['AK.1.20'] },
  'AP.1.20': {
    more: [
      'Ambient music was named by Brian Eno in the 1970s, and post-rock bands such as Explosions in the Sky, Mogwai and Sigur Rós (with Jónsi’s bowed guitar) built long, slowly building pieces from layered guitars. Delay, reverb, loopers and volume swells turn the guitar into a source of evolving textures rather than a rhythm or lead instrument.',
      'On guitar, set a long delay and a large reverb, then play volume swells on simple chords. Record a loop in the Looper, layer a second part with tremolo picking, and build the piece gradually by adding layers.',
    ], summary: 'Ambient and post-rock: volume swells, delay, reverb, looping and layered textures.', keyPoints: ['Effects as composition.'], related: ['AM.1.18'], links: [{ label: 'Looper', to: '/looper' }] },
  'AP.1.21': {
    more: [
      'Neoclassical shred grew in the 1980s with Yngwie Malmsteen, whose playing drew on Paganini and Bach, alongside players such as Jason Becker, Marty Friedman, Paul Gilbert and Steve Vai. Their technique combined fast alternate picking, sweep arpeggios, tapping and harmonic minor and diminished sounds.',
      'On guitar, practise a harmonic minor scale with alternate picking and the speed trainer, raising the tempo slowly. Then try a three-string sweep arpeggio in A minor and a simple tapping pattern, always aiming for clean, even notes before speed.',
    ], summary: 'Shred and neo-classical: alternate, sweep and economy picking with harmonic-minor and diminished sounds.', keyPoints: ['Technique + classical scales.'], diagrams: [{ type: 'scale', scale: 'harmonic-minor', root: 'A', box: 0, nps3: true, caption: 'A harmonic minor 3NPS.' }], related: ['AL.1.4', 'AK.1.7'], links: [sc('harmonic-minor', 'A', 'A harmonic minor')] },
  'AP.1.22': {
    more: [
      'Punk began in the mid-1970s with bands such as the Ramones, Sex Pistols and The Clash, reacting against long, complex rock songs. Johnny Ramone’s relentless downstroked power chords became the model, and later punk and hardcore bands kept the energy while varying the sound.',
      'On guitar, play E5–A5–B5 with steady downstrokes at a fast tempo, using palm muting for verses and open chords for choruses. Write a short song with three or four chords and a simple verse-chorus structure, and focus on energy and tight timing.',
    ], summary: 'Punk: fast downstroked power chords, simple progressions and raw energy.', keyPoints: ['Downstrokes, energy.'], related: ['AP.1.1', 'AJ.3.1'] },
} satisfies DeepeningMap
