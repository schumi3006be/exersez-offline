# Wiktionary noun paradigms via kaikki.org (3 Dec 2026)

Alternative to dexonline for roadmap item 1. Checked from this repo's cloud session.

## Source

- kaikki.org publishes Wiktionary data extracted with wiktextract. Romanian: ~125,000 word forms,
  ~75,000 noun senses, ~20,600 adjective senses, ~17,300 verb senses. Built 2026-10-30 from the
  English Wiktionary dump of 2026-10-01; updated regularly.
- Downloads:
  - per word: `https://kaikki.org/dictionary/Romanian/meaning/<c>/<ca>/<word>.jsonl` (used for the samples below);
  - whole language: `kaikki.org-dictionary-Romanian.jsonl` (414 MB), marked "DEPRECATED, will be removed";
  - raw data for all languages: `raw-wiktextract-data.jsonl.gz` (2.9 GB), the long-term source.
- **Licence**: Wiktionary content is CC BY-SA 4.0 (also GFDL). Obligations for a bundled extract:
  credit "Wiktionary contributors" with a link, mark that it was changed, and keep the extract
  itself under CC BY-SA 4.0. Unlike the GPL, this does not reach the app's own code. CC BY-SA 4.0 is
  one-way compatible with GPL v3, so a GPL v3 app may include it. (The wiktextract tool's own licence
  doesn't matter: we use its output, not its code.)

## Quality check (10 nouns, including the irregular ones UniMorph lacks)

Each entry has gender and plural in its headword line, plus a complete, correctly labelled table
(nominative-accusative and genitive-dative × definite/indefinite × singular/plural, and vocative):

| noun | gender, plural | def. sg | gen-dat def. sg | def. pl | gen-dat def. pl |
|---|---|---|---|---|---|
| casă | f, case | casa | casei | casele | caselor |
| om | m, oameni | omul | omului | oamenii | oamenilor |
| zi | f, zile | ziua | zilei | zilele | zilelor |
| carte | f, cărți | cartea | cărții | cărțile | cărților |
| frate | m, frați | fratele | fratelui | frații | fraților |
| oraș | n, orașe | orașul | orașului | orașele | orașelor |
| stea | f, stele | steaua | stelei | stelele | stelelor |
| tată | m, tați | tatăl | tatălui | tații | taților |
| ochi | m, ochi | ochiul | ochiului | ochii | ochilor |
| tren | n, trenuri | trenul | trenului | trenurile | trenurilor |

All 10 match standard Romanian.

## Things to handle when extracting

- Rare or regional plural variants are listed too (*casă*: *căși, căsi, căsuri*). Use the forms
  inside the declension table, not the extra `plural` entries.
- Vocative often has two forms (*casă / caso*). Accept both or leave the vocative out.
- Drop forms tagged `alternative`, `archaic`, `obsolete`, `regional`, and Cyrillic spellings.
- A word can have several noun entries (homonyms); pick by the English gloss.
