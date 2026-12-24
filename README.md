# Exersez offline

A Romanian grammar and vocabulary trainer (A2–B1) for an Android phone that runs **without AI, subscription or API key**: a static web app that installs on the home screen and works offline. It is a copy of [Exersez](https://github.com/schumi3006be/exersez), the Claude-artifact version, being reworked step by step (plan: `docs/specs/offline-edition.md`).

## Build and try

```
node scripts/build-site.js
python3 -m http.server 8000 -d site
```

Open http://localhost:8000, or host `site/` on any static HTTPS host. On Android, Chrome offers "Install app" / "Add to home screen".

## Hosting

The site is deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main` (or by hand: Actions → "Deploy to GitHub Pages" → Run workflow). It builds `site/` without draft packs. To go live:

1. GitHub Pages on a private repository needs a paid plan (Pro): either make the repository public (Settings → General → Danger Zone → Change visibility) or upgrade.
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Push to `main` (or run the workflow by hand). The app is then at `https://schumi3006be.github.io/exersez-offline/`.

A new deploy reaches an installed app in the background: it takes over the next time the app is opened, or when the learner taps Reload on "A new version is ready.". A broken deploy (a missing file) is ignored by installed apps, which keep the version they have.

## Layout

| Path | What |
|---|---|
| `app/exersez.html` | The app (HTML, CSS, script) |
| `app/lang/ro/pack.js` | Romanian language pack: settings and content (rules, sheets, nouns, verbs, built-in exercises…) |
| `app/lang/ro/dict.js` | Offline Romanian–English dictionary (generated) |
| `app/icons/` | App icons |
| `scripts/build-site.js` | Builds the installable site into `site/` |
| `scripts/fetch-wiktionary.js`, `scripts/build-dict.js` | Dictionary and verb tables from Wiktionary |
| `tests/` | Playwright tests (`npm test`); `npm run check` checks the script's syntax |
| `CLAUDE.md` | Instructions and context for Claude Code |

## Data and credits

- Dictionary, verb and noun tables: Wiktionary contributors, via kaikki.org (wiktextract), CC BY-SA 4.0, adapted.
- Word frequencies: FrequencyWords (Hermit Dave), OpenSubtitles 2018, CC BY-SA 4.0.

## Licence

- Code: MIT (`LICENSE`).
- Language packs (`app/lang/<code>/pack.js` and `dict.js`): CC BY-SA 4.0, because they include adapted Wiktionary and FrequencyWords data. A pack built from these, or a changed copy, must be shared under CC BY-SA 4.0 with the credits above. A new pack says so at its top (`tests/licence.test.js` checks it).
