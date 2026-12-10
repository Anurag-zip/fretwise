# Fretwise — notes for Claude

Guitar-learning web app and GitHub portfolio project. Keep the code clean, typed and tested — recruiters will read it.

## Commands
- `npm install` — install dependencies
- `npm run dev` — dev server at http://localhost:5173
- `npm test` — Vitest unit tests (theory engine, practice exercises, syllabus, pitch detection)
- `npm run lint` — oxlint
- `npm run build` — type-check + production build

## Stack
React 19 + TypeScript + Vite, React Router, Tailwind CSS v4 (theme tokens in `src/index.css`), Firebase Auth (Google only), Web Audio API, Vitest.

## Layout
- `src/theory/` — pure music-theory engine (notes, scales, chords, patterns, tunings, practice-exercise generator in `exercises.ts`, lick/riff library in `licks.ts` — phrases written once in scale-degree notation and auto-placed in every key and position — and backing-track progressions + example-solo generator in `jam.ts`). No React here. Add tests in `theory.test.ts` / `solos.test.ts` for any change.
- `src/theory/` also holds `circle.ts` (key signatures, related keys), `progressions.ts` (diatonic/borrowed palettes, presets, URL encoding, scale options) and `earTraining.ts` (interval/chord/fretboard questions, scoring), all tested in `harmony.test.ts` / `earTraining.test.ts`.
- `src/audio/` — synth (`engine.ts`), metronome scheduler with the speed trainer (`speedTrainer.ts`, tested), YIN pitch detection.
- `src/course/` — Music Theory content: `music-theory-syllabus.json` (the syllabus, do not hand-edit; loaded with a dynamic import), `syllabus.ts` (types + helpers, tested in `syllabus.test.ts`), `curriculum.ts` (32 hand-written lessons), `lessonTopics.ts` (which topic shows each lesson), `appLinks.ts` (topic-title → app-link keyword map), `explanations/<SECTION>.ts` (hand-written "In plain words" text + per-topic practice tasks for every topic, lazy-loaded via `explanations.ts`, tested in `explanations.test.ts`), `lessons/<SECTION>.ts` (deep lessons merged on top: summary, more paragraphs, key points, examples, history, diagrams, mistakes, more practice, related topics and app links; diagrams are `TheoryDiagram` specs from `theoryDiagrams.ts` — every Guitar Path diagram plus keyboard, staff, wave, harmonics, circle, steps, table, timeline — drawn by `components/theory/TheoryDiagram.tsx`; every diagram, related id and link is validated by the tests), `practice.ts` (per-section practice tasks, deep links into Scales/Chords/Practice/Tuner/Metronome/Riffs & Solos, and section capstone activities), `soloGuide.ts` (the Riffs & Solos guide chapters).
- `src/components/` — Fretboard (SVG), ChordDiagram, Tab (tablature: rests, bends, slides, double stops, palm mutes), TheoryUI (badges, filters, topic rows), Layout, Modal, MetronomeControls, `solos/` (PhrasePlayer, GuideView, JamView, LibraryView for the Riffs & Solos page).
- `src/course/guitar-path.json` — the Guitar Path roadmap (12 stages, 142 steps GP-001…GP-142; stages 8 and 10 are parallel tracks). Do not hand-edit, and never invent steps. Helpers in `guitarPath.ts` (tested in `guitarPath.test.ts`).
- `src/course/guitar/` — `types.ts` (StepContent, DiagramSpec, ExercisePreset), `content/stage-NN.ts` (lesson content per stage, lazy-loaded), `autoDiagram.ts` (keyword → diagram fallback for Knowledge Library topics AH–AR), `image-credits.ts` (credits for optional photos in `public/guitar/`).
- `src/components/guitar/` — Diagrams (renders every DiagramSpec), HandPositionDiagram, GuitarAnatomy, PracticeEngine (6 modes + PresetExercise), GuitarUI, StepPhoto. `src/state/guitarProgress.ts` holds per-user step status, notes, chord-change bests and practice minutes.
- `src/pages/` — one file per route (Music Theory: `Theory`, `TheorySection`, `TheoryTopic`; Riffs & Solos: `Solos` at `/solos?tab=guide|jam|library`; tools `Circle` `/circle` (with the long-form guide in `components/circle/CircleGuide.tsx`: 17 chapters whose examples are computed by `theory/circle.ts`, tested in `circleGuide.test.ts`), `Progressions` `/progressions?key=&mode=&c=`, `Derive` `/derive?chords=&t=&key=&mode=&approach=&view=&box=&labels=&beats=&tab=tool|guide&ch=` (Chords → scales: the engine is `theory/derive.ts`, tested in `derive.test.ts` — chord parsing, key detection, chord roles, scale per chord, the five approaches, box positions; `theory/deriveSolo.ts` (tested in `deriveSolo.test.ts`) generates a new seeded example solo for the chosen approach, fretboard view and speed (`melodic` | `fast` | `shred`, URL `speed=`); UI in `components/derive/`: `DeriveTool`, `ChordInput`, `ScaleNeck`, and the 14-chapter `DeriveGuide` whose diagrams in `GuideDiagrams.tsx` are computed from the engine), `EarTraining` `/ear?mode=path|name|intervals|chords|fretboard` (drills in `components/ear/`, settings in the URL and parsed by `theory/earTraining.ts`; the guided path is data in `course/earPath.ts`, stage progress in `state/earProgress.ts`); old `/course` URLs redirect). The desktop nav groups Tuner, Metronome and these tools under a "Tools" menu (`Layout.tsx`).
- Looper (`/looper`, `pages/Looper.tsx`): pure parts in `theory/loopKit.ts` (meters, swing, 31 drum styles with seeded variations and fills, bass and keys generators from a chord list; tested in `loopKit.test.ts`) and `theory/loopParts.ts` (19 more instruments — guitars, ukulele, banjo, mandolin, harp, orchestra, mallets, synths — each with its own voicing and playing styles; tested in `loopParts.test.ts`); audio in `audio/looper/`: `engine.ts` (the `looper` singleton: lookahead scheduler, per-track effect chains, free-length first loop that sets tempo/bars, recording on the loop grid with latency compensation, WAV export via OfflineAudioContext), `recorder.ts` (AudioWorklet capture), `effects.ts` (13 effects), `instruments.ts` (drum kits and percussion, bass and keys synths), `voices.ts` (Karplus–Strong plucked strings and oscillator voices for the loopParts instruments), `session.ts` (types + pure helpers, tested in `session.test.ts`), `storage.ts` (IndexedDB per uid, not cloud-synced: recordings are too large), `wav.ts`. UI in `components/looper/`.
- `src/state/sync.ts` (pure three-way merge, tested in `sync.test.ts`) + `src/lib/cloudSync.ts` (Firestore `users/{uid}`, lazy-loaded) sync theory, Guitar Path and ear-training data for signed-in users. A new per-user store that should follow the user must be added to `Synced` in `sync.ts`.
- PWA: `public/manifest.webmanifest`, `public/icons/`, `public/sw.js` (registered in production only; bump `VERSION` when changing it).

## Conventions
- Spell notes correctly for the key (use `spell()` in `notes.ts`, never hard-code sharps).
- Display accidentals with `fmt()` / `fmtDegree()`.
- Without Firebase keys in `.env`, the login page offers a local demo account.
- Per-user data lives in localStorage keyed by uid (`progress.ts`, `guitarProgress.ts`, ear bests); keys come from `state/sync.ts`.
- Small, focused commits with clear messages.

## Writing Guitar Path stage content
Each `src/course/guitar/content/stage-NN.ts` default-exports `Record<stepId, StepContent>` with **exactly** the step ids of that stage. Tests check completeness and validate every diagram and exercise, so run `npm test` after each edit.
- `StepContent`: `intro` (what and why), `steps` (numbered instructions, built from the step's `howToPractise` and ending with its `doneWhen`), `mistakes` ({mistake, fix}), `tips`, `diagrams` (≥ 1), `exercises` (≥ 1, `bpm: [start, goal]` with start ≤ goal).
- Diagram types: `chord` (frets low E → high e, 6 entries, null = muted), `fretboard` (`"string:fret:label"`, string 6 = low E), `scale` (an id from `theory/scales.ts`, `box` 0-based, `nps3` for 3-notes-per-string), `tab` (optional `tuning` id from `theory/tunings.ts`, `perBeat`), `picking` (tab + `picks: 'D U'`), `strum` (tokens D U X -, `>` accent, optional meter prefix `3/4`, `6/8`, `5/4`, `7/8`), `rhythm` (grid of `x`/`-`, length 4, 8, 12 or 16), `hand` (a HandView), `anatomy`.
- Exercises: `chord-changes` may only use chords in `CHORD_SHAPES` (`theory/exercises.ts`; add a shape and its test if needed); `scale` uses scale ids; `picking` patterns are spider/chromatic/string-skip/alternate; `notes` strings are 0 = low E … 5 = high e.
- Tabs: ASCII with equal-width string labels; `h` `p` `/` `\` prefixes, `7b` whole-step bend, `7b8` half-step bend, `x` dead note, `~` vibrato, `.` a rest (on any one string), a `PM` line for palm mutes. Every bar must hold `perBeat × beatsPerBar` columns (default 2 × 4; set `beatsPerBar: 3` for 3/4, `perBeat: 3, beatsPerBar: 2` for 6/8) and the tests check it. Keep columns aligned (generate them with a small script rather than by hand).
- **Original material only.** Song names are fine in `songs`, but never lyrics or tabs of copyrighted songs. Images: own photos or Wikimedia Commons only, credited in `image-credits.ts`.

## Before the first push
The initial commit has a placeholder author. After `git config user.name/user.email` are set, run
`git commit --amend --reset-author --no-edit` so it counts on the owner's contribution graph.

## Roadmap
Done: Firestore progress sync, circle of fifths, fretboard game & ear training, speed trainer, progression builder, PWA, chords → scales, looper. Next: tuner-driven exercises · practice history charts.
