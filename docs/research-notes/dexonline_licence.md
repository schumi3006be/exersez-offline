# dexonline licence check (3 Dec 2026)

Checked for roadmap item 1 (noun-phrase drills with answers checked against dexonline paradigms).
Sources read by hand: https://dexonline.ro/licenta, https://dexonline.ro/unelte, the wiki page
"Instrucțiuni de instalare", and the LICENSE file in github.com/dexonline/dexonline.

## What the pages say

- **Definitions database: GNU GPL v2 or later.** "Baza de definiții a dexonline este liberă; o puteți
  redistribui și/sau modifica în conformitate cu termenii Licenței Publice Generale GNU [...] fie versiunea 2
  a Licenței, fie (la latitudinea dumneavoastră) orice versiune ulterioară."
  The /unelte page adds that the GPL "se aplică întregului site" (applies to the whole site).
- **Conditions when reusing data**: "licența GPL vă obligă la două lucruri: Să oferiți mai departe aceste
  definiții tot sub licența GPL. Să includeți nota de copyright aflată la sfârșitul fiecărei pagini din
  dexonline, inclusiv URL-ul https://dexonline.ro (sub formă de link)."
  → pass it on under the GPL, and show the copyright note `Copyright © 2004-2026 dexonline` with a link to
  https://dexonline.ro.
- **Source code: GNU AGPL v3 or later** (we don't use their code).
- **Excluded dictionaries**: a list of dictionaries "fără drept de redistribuire" (DLR, DOOM 1st edition,
  DMLR, DEX '75/'84, and others). This applies to their *definitions*; we don't take definitions.
- **New notice at the top of /licenta: no scraping.** "Este strict interzisă accesarea, preluarea,
  stocarea, republicarea sau utilizarea informațiilor și a seturilor de date de pe dexonline fără
  consimțământul nostru explicit și prealabil, oferit în scris." The site footer adds the exception:
  "cu excepția seturilor de date oferite oficial spre utilizare publică (vezi licența)" (except data sets
  officially offered for public use).
- **Official data set**: the wiki's installation guide downloads the full database from
  https://dexonline.ro/static/download/dex-database.sql.gz ("Nu avem o bază de date minimală, o folosim pe
  cea publică": we use the public one). About 400 MB, rebuilt daily. It holds the morphology tables
  (lexemes, inflection models, inflected forms).

## What this means for Exersez

1. **Never scrape dexonline pages or call the site per word.** Use only the official dump, at build
   time, and bundle a small extract (a few hundred A2–B1 nouns and their forms) into the app.
2. **The bundled extract is GPL-licensed data.** Keep it in its own marked block with the GPL notice and
   the dexonline copyright line and link, and show a credit in the app (e.g. on the Rules or Progress page).
3. **Open decision: the app's own licence.** The stable artifact is public (anyone with the link), so
   publishing it distributes the extract. The cleanest option is to release the whole app under GPL v3
   (compatible with "GPL v2 or later"). Keeping the app's own code under other terms while it embeds GPL data
   in the same file is a grey area.
4. **Remaining doubt**: the morphology tables aren't named explicitly on /licenta (it speaks of the
   "definitions database"), and the newer no-scraping notice is broad. A short email to dexonline asking
   them to confirm that a small paradigm extract from the public dump may be bundled under the GPL would
   settle it.
