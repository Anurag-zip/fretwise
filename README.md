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
| **Theory course** | 32 lessons in 8 modules (foundations → advanced harmony). Each has a video, live Wikipedia summary, a guitar-focused explanation, practice checklist and links into the tools. Progress is saved per user. |

<p float="left">
  <img src="docs/chord-info.png" width="49%" />
  <img src="docs/lesson.png" width="49%" />
</p>

## Tech stack

- **React 19 + TypeScript + Vite**, React Router, Tailwind CSS v4
- **Firebase Authentication** (Google provider only)
- **Web Audio API** — synth, metronome scheduler, microphone analysis
- **Vitest** — tests for spelling, scale integrity, diatonic chords, pattern generation and pitch detection
- Chord voicings from [`@tombatossals/chords-db`](https://github.com/tombatossals/chords-db) (MIT)

```
src/
  theory/     notes.ts · scales.ts · chords.ts · patterns.ts · tunings.ts  ← pure music-theory engine (+ tests)
  audio/      engine.ts (synth) · metronome.ts · pitch.ts (YIN)
  course/     curriculum.ts  ← all lesson content, easy to edit
  components/ Fretboard · ChordDiagram · Layout · Modal · MetronomeControls
  pages/      Login · Home · Scales · Chords · Tuner · Metronome · Course · Lesson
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

## Roadmap

- [ ] Sync course progress to Firestore (cross-device)
- [ ] Circle-of-fifths interactive page
- [ ] Fretboard note-finding game & interval ear-training quiz
- [ ] Speed trainer (auto-increase BPM every N bars)
- [ ] Chord progression builder with backing playback
- [ ] PWA / offline support

## Licence

MIT
