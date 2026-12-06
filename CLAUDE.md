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
- `src/audio/` — synth (`engine.ts`), metronome scheduler, YIN pitch detection.
- `src/course/` — Music Theory content: `music-theory-syllabus.json` (the syllabus, do not hand-edit; loaded with a dynamic import), `syllabus.ts` (types + helpers, tested in `syllabus.test.ts`), `curriculum.ts` (32 hand-written lessons), `lessonTopics.ts` (which topic shows each lesson), `appLinks.ts` (topic-title → app-link keyword map), `explanations/<SECTION>.ts` (hand-written "In plain words" text + per-topic practice tasks for every topic, lazy-loaded via `explanations.ts`, tested in `explanations.test.ts`), `practice.ts` (per-section practice tasks, deep links into Scales/Chords/Practice/Tuner/Metronome/Riffs & Solos, and section capstone activities), `soloGuide.ts` (the Riffs & Solos guide chapters).
- `src/components/` — Fretboard (SVG), ChordDiagram, Tab (tablature: rests, bends, slides, double stops, palm mutes), TheoryUI (badges, filters, topic rows), Layout, Modal, MetronomeControls, `solos/` (PhrasePlayer, GuideView, JamView, LibraryView for the Riffs & Solos page).
- `src/pages/` — one file per route (Music Theory: `Theory`, `TheorySection`, `TheoryTopic`; Riffs & Solos: `Solos` at `/solos?tab=guide|jam|library`; old `/course` URLs redirect).

## Conventions
- Spell notes correctly for the key (use `spell()` in `notes.ts`, never hard-code sharps).
- Display accidentals with `fmt()` / `fmtDegree()`.
- Without Firebase keys in `.env`, the login page offers a local demo account.
- Per-user data (Music Theory status + notes) lives in `src/state/progress.ts` (localStorage, keyed by uid).
- Small, focused commits with clear messages.

## Before the first push
The initial commit has a placeholder author. After `git config user.name/user.email` are set, run
`git commit --amend --reset-author --no-edit` so it counts on the owner's contribution graph.

## Roadmap
Firestore progress sync · circle-of-fifths page · fretboard note game & ear training · speed trainer · chord-progression builder · PWA.
