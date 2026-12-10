# 🎸 Fretwise

**Every scale, every chord, a step-by-step guitar path, ear training, a tuner, a metronome and a structured music-theory course — built for guitarists.**

Fretwise is a React + TypeScript web app with Google sign-in. All the music theory (note spelling, scale patterns, diatonic harmony, pitch detection) is implemented from scratch in a small, unit-tested engine.

![Scales explorer](docs/scales.png)

## Features

| | |
|---|---|
| **Scales & modes** | 71 scales across 9 families: the 7 major modes, pentatonic & blues, melodic/harmonic minor and harmonic major modes (all 7 of each), double harmonic, bebop, symmetric (whole-tone, diminished, augmented) and world scales (Hirajoshi, Hungarian, Persian…). |
| **24-fret fretboard** | Any root, any tuning, 12/15/22/24 frets, left-handed mode, labels as notes / intervals / degrees. Tap a fret to hear it. |
| **Patterns** | Box positions (CAGED-style), 2/3/4-notes-per-string — computed for *any* scale and *any* tuning, with fingering advice for each. |
| **Chords in the scale** | Diatonic triads and 7th chords with Roman numerals (or "chords that fit" for non-7-note scales). Click one to light up its arpeggio. |
| **Playback** | Plucked-string synth (Karplus–Strong) plays the scale/pattern in time with the metronome while highlighting each note. |
| **Chord library** | 529 chords / 2,069 voicings. ⓘ shows the formula, notes, how it's built, what it's used for and every chord tone on the neck. |
| **Tuner** | Mic-based YIN pitch detection. 25 tunings (standard, E♭/D/C♯/C/B standard, Drop D/C♯/C/B/A, open D/E/G/A/C, DADGAD, 7- & 8-string, bass) + custom tuning editor, reference tones, A4 calibration. |
| **Metronome** | Sample-accurate Web Audio scheduler, accents, subdivisions, tap tempo. A mini player stays on every page (Space to start/stop). The **speed trainer** raises the tempo by N BPM every N bars up to a goal, then holds, stops or starts over. |
| **Practice** | Endless exercises in 6 categories (finger warm-ups, strength & independence, legato, scale sequences, speed & shredding, fingerpicking) for 5 levels from Beginner to Expert. Each one shows the notes on the fretboard and in tab with fingering and pick strokes, a start → goal tempo, play-along with count-in and click, step-by-step instructions and the scale or chords it uses. |
| **Guitar Path** | A 12-stage roadmap (142 steps) from first chords to mastery, with two parallel tracks (fingerstyle & classical, Indian & world music). Every step has a hand-written lesson (numbered steps, common mistakes and fixes, tips), SVG diagrams (chord boxes, fretboards, scale shapes, playable tab with pick strokes, strum patterns in 4/4, 3/4, 6/8, 5/4 and 7/8, rhythm grids, hand positions, guitar anatomy), ready-made exercises with start → goal BPM, a "done when" check, status, notes and weekly practice time. All tabs are original. |
| **Guitar practice engine** | Six endless modes: one-minute chord changes (with personal bests), strumming, picking, scales, fretboard note quiz and rhythm reading. |
| **Knowledge Library** | The 243 guitar-specific theory topics (sections AH–AR), each with an automatic diagram and links to the steps that use it. |
| **Riffs & Solos** | A soloing guide, jam tracks with generated example solos, and a lick library written once in scale degrees and placed in every key and position. |
| **Circle of fifths** | Interactive wheel of all keys with key signatures, relative minors, the diatonic chords of each key (tap to hear them), neighbouring keys and common progressions that open in the builder. |
| **Progression builder** | Build a progression from the chords of any major or minor key plus borrowed chords and secondary dominants (each with a short "why"), see chord boxes, loop it as a backing track, get scale suggestions per progression and per chord, share it by link and jam over it in Riffs & Solos. |
| **Chords → scales** | Type the chords of a song (or tap them in, or pick an example; capo/transpose supported). It finds the key with a confidence score and its reasons, explains every chord (roman numeral, in the key / secondary dominant / borrowed / major V), and gives five ways to solo, from one pentatonic for the whole song to a scale per chord, as a "which scale, in which order" timeline with the notes to change and the notes to land on. Fretboards show the whole neck, one box, all five boxes or chord by chord, following the chords as they play. Press "New solo" for an endless supply of example solos built from the chosen approach and view (one box, all five boxes, the whole neck, or chord by chord) at three speeds (melodic eighth notes, fast 16ths, very fast 16th-note triplets with runs, sequences, pedal licks and arpeggios): shown as tab, on the fretboard and as notes bar by bar, playable with or without the backing. A practice plan and a 14-chapter illustrated beginner guide explain how to do it yourself. |
| **Looper** | A multitrack looper / mini DAW in the browser. Record your voice or guitar through the mic: the first take sets the loop length (free length, with the tempo worked out from it, or a set number of bars), and every track after it is exactly as long. Each overdub becomes its own track; add, duplicate and reorder as many tracks as you like. Drums and percussion in 37 styles across 10 categories (rock, pop, funk, hip-hop, electronic, jazz, Latin, country, congas, bongos, clave, shaker & tambourine…) with endless seeded variations, fills and three kits; bass (9 styles), keys (10 styles) and 19 more instruments that play the chords you type: acoustic, classical, clean and overdriven electric guitar, ukulele (real G-C-E-A voicings), banjo rolls, mandolin tremolo, harp, strings, brass, flute, choir, marimba, vibraphone, glockenspiel, kalimba, steel pan and synths, in 22 playing styles (strums with up/down strokes and chucks, fingerpicking, bossa nova, funk scratching, palm-muted power chords, arpeggios, stabs, counter-lines and seeded melodies). Every track has mute, solo, volume, pan, octave, a level meter and its own chain of 13 effects with presets. Latency compensation, count-in, click, monitoring and WAV export. Sessions are saved on the device (IndexedDB). |
| **Ear training** | A 20-stage guided path (why, how, practice away from the screen, and a drill with a goal that ticks the stage off), plus five drills: *Name it* (hear a note or chord against a reference C, replay it, pick it on a keyboard, submit and compare), intervals, chord qualities and a fretboard note game with 60-second rounds. Streaks, bests and path progress are saved and synced. |
| **Music Theory** | The complete syllabus: 48 sections → 116 sub-headings → 1,322 topics, from acoustics and notation to jazz, Indian classical theory and guitar technique. Search and filter by importance, level, guitar relevance and status; a "Next up" suggestion; each topic has a live Wikipedia summary, video search with suggested channels, deeper reading, links into the app tools, a status (Not started / Learning / Done) and personal notes saved per user. 32 hand-written guitar lessons (with videos and practice checklists) appear on their matching topics. |

| **Sync & offline** | Signed-in users' progress (theory, Guitar Path, ear-training bests) syncs across devices through Firestore. The app is an installable PWA and works offline after the first visit. |

<p float="left">
  <img src="docs/chord-info.png" width="49%" />
  <img src="docs/lesson.png" width="49%" />
</p>

## Tech stack

- **React 19 + TypeScript + Vite**, React Router, Tailwind CSS v4
- **Firebase Authentication** (Google provider only) and **Cloud Firestore** (optional progress sync, lazy-loaded)
- **PWA**: web app manifest and a small hand-written service worker (`public/sw.js`)
- **Web Audio API** — synth, metronome scheduler, microphone analysis
- **Vitest** — tests for spelling, scale integrity, diatonic chords, pattern generation, practice exercises, the syllabus and Guitar Path content, harmony (circle of fifths, progressions), ear-training questions, the speed trainer, the sync merge, pitch detection and the looper (drum/bass/keys generators, session maths, effects, WAV encoding)
- Chord voicings from [`@tombatossals/chords-db`](https://github.com/tombatossals/chords-db) (MIT)

```
src/
  theory/     notes.ts · scales.ts · chords.ts · patterns.ts · tunings.ts · exercises.ts  ← pure music-theory engine (+ tests)
              guitarPractice.ts (Guitar Path practice engine) · tabSpec.ts (ASCII tab parser) · licks.ts · jam.ts
              circle.ts · progressions.ts · earTraining.ts · derive.ts (chords → key → scales) · deriveSolo.ts
              loopKit.ts (drum grooves, bass lines and keys parts for the looper) · loopParts.ts (19 more instruments)
  audio/      engine.ts (synth) · metronome.ts · speedTrainer.ts · pitch.ts (YIN)
              looper/ (engine.ts · recorder.ts (AudioWorklet) · effects.ts · instruments.ts · voices.ts · session.ts · storage.ts (IndexedDB) · wav.ts)
  state/      progress.ts · guitarProgress.ts · settings.tsx · sync.ts (three-way merge for cloud sync)
  lib/        firebase.ts · auth.tsx · cloudSync.ts (Firestore)
  course/     music-theory-syllabus.json · syllabus.ts (types + helpers) · curriculum.ts (32 lessons) · lessonTopics.ts (lesson → topic map)
              guitar-path.json · guitarPath.ts (helpers) · guitar/ (types, content/stage-01…12.ts, autoDiagram.ts, image-credits.ts)
  components/ Fretboard · ChordDiagram · Tab · TheoryUI · Layout · Modal · MetronomeControls · guitar/ · solos/ · circle/ · ear/ · derive/ · looper/
  pages/      Login · Home · Scales · Chords · Practice · Tuner · Metronome · Theory · TheorySection · TheoryTopic · Solos
              GuitarHome · GuitarStage · GuitarStep · GuitarLibrary · GuitarLibraryTopic · GuitarPractice
              Circle · Progressions · EarTraining · Derive · Looper
public/       manifest.webmanifest · sw.js · icons/
```

## Getting started

```bash
npm install
cp .env.example .env    # then fill in your Firebase keys (below)
npm run dev             # http://localhost:5173
npm test                # unit tests
npm run build           # production build in dist/
```

Without Firebase keys the login page offers a **local demo account** so you can develop immediately.

### Set up Google sign-in (Firebase, free tier)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project**.
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**.
3. **Project settings → Your apps → Web (`</>`)** → register an app and copy `apiKey`, `authDomain`, `projectId`, `appId` into `.env`.
4. **Authentication → Settings → Authorized domains** → add your deploy domain (e.g. `fretwise.vercel.app`).

### Progress sync (optional, Cloud Firestore)

With Firebase configured, progress is stored in one document per user, `users/{uid}`, and merged with each
device's local copy (local storage stays the working copy, so the app also works offline). To turn it on:

1. **Build → Firestore Database → Create database** (production mode, any region).
2. **Rules** → publish rules that let each user read and write only their own document:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Without a Firestore database the app keeps working; sync attempts just log a warning. The demo account never syncs.

### Install as an app (PWA)

Production builds register `public/sw.js`, which caches the app shell and every loaded asset, so Fretwise can be
installed from the browser ("Install app" / "Add to Home Screen") and opened offline. The service worker is not
registered by `npm run dev`. After changing `sw.js` itself, bump its `VERSION`.

### Deploy (Vercel)

Import the GitHub repo at [vercel.com/new](https://vercel.com/new), add the four `VITE_FIREBASE_*` variables under **Environment Variables**, deploy. `vercel.json` already handles client-side routes.

### Adding photos to Guitar Path steps

Step pages can show an optional photo. Put it in `public/guitar/` named after the step id (`GP-012.webp` or `GP-012.jpg`);
if no file exists, nothing is shown. Use your own photos or images from **Wikimedia Commons** only (never hotlink other
sites), and record every Commons image in `src/course/guitar/image-credits.ts` (step id, alt text, author, licence,
Commons file page). The credit appears as the photo's caption. See `public/guitar/README.md`.

## Roadmap

- [x] Sync progress and notes to Firestore (cross-device)
- [x] Circle-of-fifths interactive page
- [x] Fretboard note-finding game & interval ear-training quiz
- [x] Speed trainer (auto-increase BPM every N bars)
- [x] Chord progression builder with backing playback
- [x] PWA / offline support
- [ ] Tuner-driven exercises (play the note, the mic checks it)
- [ ] Practice history charts and streaks across all sections

## Licence

MIT
