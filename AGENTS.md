# Instructions for coding agents

Offbeat: A pocket drum machine for finding a groove. For any agent (Claude, Gemini, Codex or other) or person picking this up.

- Live: https://priyanshu-mishra.github.io/offbeat/
- Start by reading this file, then the newest entries in `LOG.md`.
- At every stage of work, add an entry to `LOG.md` before you commit. That file is how the next agent knows where things stand.

## Which copy is the real one

The portfolio. The code in `src/room` is written in `components/rooms/offbeat` of the portfolio repository and copied here by its `scripts/export-rooms.mjs`. If you change `src/room` here, make the same change there, or the next export will undo it. If that folder is not on GitHub yet, ask the owner for it. To develop this on its own instead, set `own: true` for it in the portfolio's `scripts/rooms-info.mjs` and say so in `LOG.md`.

## Commands

```bash
npm install
npm run dev      # local server
npm test         # the checks in src/room/check.mts
npm run build    # types, then a static site in dist/
```

Pushing to `main` runs the checks, builds and publishes (`.github/workflows/pages.yml`). If the checks fail, nothing is published.

## Where things are

| File | What it does |
| --- | --- |
| `src/room/Knob.tsx` | See the code. |
| `src/room/Room.tsx` | The page: React state, controls and text. |
| `src/room/check.mts` | The checks behind `npm test`. |
| `src/room/logic.ts` | Pure logic for Offbeat: the pattern, the timing maths, the four grooves and the URL hash. |
| `src/room/pocket.ts` | The pocket display: a dot-matrix screen where each hit sits early or late of its grid mark. |
| `src/room/room.css` | The look. |
| `src/room/synth.ts` | Five synthesised voices into a shared room, soft saturation and a limiter. |
| `src/room/transport.ts` | A lookahead clock on AudioContext time (frames only ever read it), and the offline bounce. |
| `src/main.tsx`, `src/base.css` | The thin frame around the room. |
| `src/prefs.ts` | Reduced motion and sound settings. Stands in for the portfolio's `@/lib/prefs`. |
| `src/fonts.ts` | Loads the Google Fonts linked in `index.html`. Stands in for `next/font/google`. |

## How it works

A lookahead clock schedules every hit on the audio clock, so the timing does not depend on how busy the page is. Push is stored per step and per voice in milliseconds, and swing is one setting for the whole groove. The five voices are synthesised, and the same code renders the WAV.

## Rules

- Sound stays off until the visitor turns it on or presses play. Nothing leaves the browser.
- Reduced motion must keep working: a still or much calmer picture, with every control usable.
- Everything must work by touch and by keyboard as well as by mouse, and fit a 390 px wide phone.
- The site is served from `/offbeat/`, so fetch files in `public` through `import.meta.env.BASE_URL`, never from `/`.
- In GLSL, write `smoothstep(a, b, x)` with `a < b`, and never `normalize` a vector that may be zero.
- Plain British English on screen. No invented numbers, and no claims the code does not back up.
- Keep dependencies few. Ask the owner before adding one, or before adding a licence.

## Not checked so far

- Real phones, Safari, Firefox and screen readers. Tested in Chromium at desktop and phone sizes only.
