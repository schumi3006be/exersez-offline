# Journey across Romania, second edition

Built December 2026. Test: `tests/journey.test.js`. Data: `data/journey/`, built by `scripts/build-journey.js`.

## Agreed with Chris

- About **40 stops** through all nine historical regions, one per finished daily set (roughly 6 weeks per lap).
- A **better map**:
  - the real border, region names, the Danube, the Carpathians and the Black Sea;
  - reached stops can be tapped.
- The **arrival snippet stays** on the finish screen. Tapping it opens a **place page** with:
  - a picture;
  - a fact line: known for, a local dish, a word;
  - a longer text in easy Romanian.
- Texts and facts are **written into the app and checked**, not generated.
- Pictures: **real, credited photos** from Wikimedia Commons, one per stop (40, all CC BY, CC BY-SA, CC0 or public
  domain), with author, licence and a link to the Commons page under each. A stop without a photo shows a small map
  with the place marked.

## Route and laps

`JOURNEY` (40 stops) runs from București through Muntenia, Transilvania, Oltenia, Banat, Crișana, Maramureș,
Bucovina, Moldova and the Danube to the Delta, Dobrogea and Constanța.

- `P.jStep` counts steps on the route (−1 = not started). `stopAt(k)` goes back and forth:
  - lap 1: București → Constanța;
  - lap 2: back to București;
  - lap 3: towards the sea again, and so on.
  
  `lapAt(k)` gives the lap number. `journeyPos()` gives `{k, cur, lap, next}`.
- From lap 2 on, every stop has been reached once, so all place pages stay open.
- **Migration:** `normalize()` puts a first-edition position (13 stops, from `journeyCount`) at the same place on the
  new route (`OLD_JOURNEY_MAP`, e.g. Sibiu → stop 10). Nothing else changes. `journeyCount` still counts finished
  sets, for badges and freezes.
- Badges: "Prin Transilvania" = reach Cluj-Napoca (step 24); "Am ajuns la mare" = reach Constanța (step 39).
  Badges already earned stay.
- Old finish-screen rewards (no `k`) map their stop through `OLD_JOURNEY_MAP`.

## Map

`mapSVG({big, tap, focus})` uses an equirectangular projection (`viewBox 320×232`).
- Layers:
  - the Black Sea (`SEA`);
  - the border `RO_OUTLINE` (Natural Earth 1:10m, public domain, simplified to about 190 points);
  - the Carpathian arc (`CARPATHIANS`, a soft band);
  - the Danube (`DANUBE`);
  - region names (`MAP_REGIONS`);
  - the route behind him in solid accent, plus only the next leg dashed;
  - reached stops filled, others as small open dots.
- Labels: the current and the next stop. The big map also labels Constanța.
- `tap`: `mapTap()` opens the nearest reached stop within 20 units. A tap elsewhere shows a hint.
- `focus`: the place page's stand-in picture, with that stop marked.
- Colours: `--sea`, `--sea-ink`, `--mount` (light and dark).

## Place page

View `place` (`placeHTML()`, `PLACE = {i, from}`, `openPlace(i)`). It opens from:
- the arrival card (the city name, or "Read more about …");
- the Progress card;
- the Journey page (the "You are here" card, the list, or the map).

Back (`placeBack`, `parentOf('place')`) returns to where he came from: the finish screen, Progress, or Journey.

Contents:
- photo with credit (`st.photo {f, by, lic, src}`), or the focus map;
- name and region;
- facts (Known for / Taste / Word);
- the long text (4–5 paragraphs, 108–136 words), with Listen when audio is on and "Show in English";
- previous / next reached stop.

Each paragraph is `data-act="tapText" data-src="journey"`. Tapping opens the usual look-up sheet, and saving keeps
the sentence with `ctx.src = 'journey'`. The first review says "a sentence from your journey".

## Data

One block per stop, in route order, in `data/journey/NN-*.txt`:
- `@ id`;
- `name`, `region`, `at` (lat, lon), `known`, `taste`, `word` ("ro – en"), `snippet`, `snippet_en`;
- `text:` and `text_en:`, one paragraph per line.

`node scripts/build-journey.js` checks every field, the regions, the coordinates, 100–200 words per text,
matching paragraph counts and comma diacritics. It then writes between `JOURNEY:BEGIN` and `JOURNEY:END`.
`--check` only validates.

### Photos

`app/places/<id>.webp`: 720×480 (3:2), WebP quality 74, about 70 KB each, 2.7 MB in all. Credits are in
`data/journey/photos.txt`, one line per stop: `id | places/<id>.webp | author | licence | File:… title`.

To change a photo:
1. Pick a freely licensed file on Wikimedia Commons (CC BY, CC BY-SA, CC0 or public domain). Use upload.wikimedia.org
   for thumbnails; the session proxy blocks thumb.wikimedia.org.
2. Crop it to 3:2 and save it as `app/places/<id>.webp` at 720 px wide.
3. Update its line in `photos.txt` (author as Commons gives it, the licence short name, the file title).
4. Rebuild, then publish `index.html` together with `places/*.webp`. The page loads them by relative path, which
   the artifact viewer allows for an artifact's own files.
