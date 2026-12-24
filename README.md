# Offbeat

A pocket drum machine about the space between the notes. Every hit can land a little early or late, and you can hear what that does.

**[Open it in your browser](https://priyanshu-mishra.github.io/offbeat/)**

![Offbeat](docs/screenshot.jpg)

## How to use it

- Press play, then flip between straight and felt.
- Hold a step to change the sound of that step alone.
- Chain patterns A to D, and save four bars as a WAV file.

## How it works

A lookahead clock schedules every hit on the audio clock, so the timing does not depend on how busy the page is. Push is stored per step and per voice in milliseconds, and swing is one setting for the whole groove. The five voices are synthesised, and the same code renders the WAV.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- Set in Barlow Semi Condensed, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
