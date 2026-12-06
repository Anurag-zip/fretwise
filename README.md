# 🎸 Fretwise

**Every scale, every chord, a tuner, a metronome and a structured music-theory course — built for guitarists.**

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
| **Metronome** | Sample-accurate Web Audio scheduler, accents, subdivisions, tap tempo. A mini player stays on every page (Space to start/stop). |
| **Practice** | Endless exercises in 6 categories (finger warm-ups, strength & independence, legato, scale sequences, speed & shredding, fingerpicking) for 5 levels from Beginner to Expert. Each one shows the notes on the fretboard and in tab with fingering and pick strokes, a start → goal tempo, play-along with count-in and click, step-by-step instructions and the scale or chords it uses. |
| **Guitar Path** | A 12-stage roadmap (142 steps) from first chords to mastery, with two parallel tracks (fingerstyle & classical, Indian & world music). Every step has a hand-written lesson (numbered steps, common mistakes and fixes, tips), SVG diagrams (chord boxes, fretboards, scale shapes, playable tab with pick strokes, strum patterns in 4/4, 3/4, 6/8, 5/4 and 7/8, rhythm grids, hand positions, guitar anatomy), ready-made exercises with start → goal BPM, a "done when" check, status, notes and weekly practice time. All tabs are original. |
| **Guitar practice engine** | Six endless modes: one-minute chord changes (with personal bests), strumming, picking, scales, fretboard note quiz and rhythm reading. |
| **Knowledge Library** | The 243 guitar-specific theory topics (sections AH–AR), each with an automatic diagram and links to the steps that use it. |
| **Riffs & Solos** | A soloing guide, jam tracks with generated example solos, and a lick library written once in scale degrees and placed in every key and position. |
| **Music Theory** | The complete syllabus: 48 sections → 116 sub-headings → 1,322 topics, from acoustics and notation to jazz, Indian classical theory and guitar technique. Search and filter by importance, level, guitar relevance and status; a "Next up" suggestion; each topic has a live Wikipedia summary, video search with suggested channels, deeper reading, links into the app tools, a status (Not started / Learning / Done) and personal notes saved per user. 32 hand-written guitar lessons (with videos and practice checklists) appear on their matching topics. |

<p float="left">
  <img src="docs/chord-info.png" width="49%" />
  <img src="docs/lesson.png" width="49%" />
</p>

## Tech stack

- **React 19 + TypeScript + Vite**, React Router, Tailwind CSS v4
- **Firebase Authentication** (Google provider only)
- **Web Audio API** — synth, metronome scheduler, microphone analysis
- **Vitest** — tests for spelling, scale integrity, diatonic chords, pattern generation, practice exercises, the syllabus data and pitch detection
- Chord voicings from [`@tombatossals/chords-db`](https://github.com/tombatossals/chords-db) (MIT)

```
src/
  theory/     notes.ts · scales.ts · chords.ts · patterns.ts · tunings.ts · exercises.ts  ← pure music-theory engine (+ tests)
              guitarPractice.ts (Guitar Path practice engine) · tabSpec.ts (ASCII tab parser) · licks.ts · jam.ts
  audio/      engine.ts (synth) · metronome.ts · pitch.ts (YIN)
  course/     music-theory-syllabus.json · syllabus.ts (types + helpers) · curriculum.ts (32 lessons) · lessonTopics.ts (lesson → topic map)
              guitar-path.json · guitarPath.ts (helpers) · guitar/ (types, content/stage-01…12.ts, autoDiagram.ts, image-credits.ts)
  components/ Fretboard · ChordDiagram · Tab · TheoryUI · Layout · Modal · MetronomeControls · guitar/ · solos/
  pages/      Login · Home · Scales · Chords · Practice · Tuner · Metronome · Theory · TheorySection · TheoryTopic · Solos
              GuitarHome · GuitarStage · GuitarStep · GuitarLibrary · GuitarLibraryTopic · GuitarPractice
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

### Deploy (Vercel)

Import the GitHub repo at [vercel.com/new](https://vercel.com/new), add the four `VITE_FIREBASE_*` variables under **Environment Variables**, deploy. `vercel.json` already handles client-side routes.

### Adding photos to Guitar Path steps

Step pages can show an optional photo. Put it in `public/guitar/` named after the step id (`GP-012.webp` or `GP-012.jpg`);
if no file exists, nothing is shown. Use your own photos or images from **Wikimedia Commons** only (never hotlink other
sites), and record every Commons image in `src/course/guitar/image-credits.ts` (step id, alt text, author, licence,
Commons file page). The credit appears as the photo's caption. See `public/guitar/README.md`.

## Roadmap

- [ ] Sync Music Theory progress and notes to Firestore (cross-device)
- [ ] Circle-of-fifths interactive page
- [ ] Fretboard note-finding game & interval ear-training quiz
- [ ] Speed trainer (auto-increase BPM every N bars)
- [ ] Chord progression builder with backing playback
- [ ] PWA / offline support

## Licence

MIT
