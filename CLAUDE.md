# Fretwise — notes for Claude

Guitar-learning web app and GitHub portfolio project. Keep the code clean, typed and tested — recruiters will read it.

## Commands
- `npm install` — install dependencies
- `npm run dev` — dev server at http://localhost:5173
- `npm test` — Vitest unit tests (theory engine + pitch detection)
- `npm run lint` — oxlint
- `npm run build` — type-check + production build

## Stack
React 19 + TypeScript + Vite, React Router, Tailwind CSS v4 (theme tokens in `src/index.css`), Firebase Auth (Google only), Web Audio API, Vitest.

## Layout
- `src/theory/` — pure music-theory engine (notes, scales, chords, patterns, tunings). No React here. Add tests in `theory.test.ts` for any change.
- `src/audio/` — synth (`engine.ts`), metronome scheduler, YIN pitch detection.
- `src/course/curriculum.ts` — all lesson content (Wikipedia title + YouTube query/id per lesson).
- `src/components/` — Fretboard (SVG), ChordDiagram, Layout, Modal, MetronomeControls.
- `src/pages/` — one file per route.

## Conventions
- Spell notes correctly for the key (use `spell()` in `notes.ts`, never hard-code sharps).
- Display accidentals with `fmt()` / `fmtDegree()`.
- Without Firebase keys in `.env`, the login page offers a local demo account.
- Small, focused commits with clear messages.

## Before the first push
The initial commit has a placeholder author. After `git config user.name/user.email` are set, run
`git commit --amend --reset-author --no-edit` so it counts on the owner's contribution graph.

## Roadmap
Firestore progress sync · circle-of-fifths page · fretboard note game & ear training · speed trainer · chord-progression builder · PWA.
