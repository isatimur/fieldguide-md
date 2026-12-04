# fieldguide-md

[![CI](https://github.com/isatimur/fieldguide-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/fieldguide-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/fieldguide-md)](https://github.com/isatimur/fieldguide-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-14231d)](https://isatimur.github.io/fieldguide-md/)

Turn notes on plants, birds or anything else into a pocket field guide.

![Three pages of a pocket field guide in the Victorian, Ranger and Mycology themes](site/og.png)

fieldguide-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/fieldguide-md/

## What it does

- Turns a short YAML file into one print-ready HTML booklet: a cover, a reading page, one page per species, and an index.
- Each species page has a drawing with numbered ID marks, a month bar, a size ruler, look-alikes with page numbers, and a colour tab on the page edge.
- Checks your file: every look-alike must name a species in the guide.
- Draws 43 plates itself (trees, leaves, flowers, birds, shells, fungi). Or use your own image.
- Prints on A6 (pocket), A5 or US Letter. Japanese, Arabic and Hebrew work.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/fieldguide-md
/plugin install fieldguide-md@fieldguide-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/fieldguide-md
```

Command line, no install (Node 20 or newer):

```bash
npx github:isatimur/fieldguide-md render guide.yaml --out guide.html
```

## Ask your agent

> Make a pocket guide to the ten birds at our feeder. Use the notes in birds.txt.

The skill will:

1. Ask for the details it does not have yet.
2. Write a YAML guide file next to your notes.
3. Validate it and fix every problem it finds.
4. Show your guide in three themes, so you can pick one.
5. Render the booklet and open it for you to print.

The skill never invents sizes, months or look-alikes. For fungi it adds a "never eat from this guide" note.

## Themes

| | | |
| --- | --- | --- |
| ![Victorian theme: an engraved oak with cross-hatching](site/shots/victorian-entry.jpg) **victorian**: engraved plates, Roman plate numbers | ![Ranger theme: a blue tit in flat colour on rounded cards](site/shots/ranger-entry.jpg) **ranger**: trail-app cards, flat colour | ![Sketchbook theme: a watercolour shell with handwriting](site/shots/sketchbook-entry.jpg) **sketchbook**: watercolour and pencil |
| ![Detective theme: a dandelion on graph paper, in Japanese](site/shots/detective-entry.jpg) **detective**: a kids' case file | ![Mycology theme: a glowing fly agaric on a dark page](site/shots/mycology-entry.jpg) **mycology**: a specimen cabinet at night | |

More in [skills/fieldguide-md/references/themes.md](skills/fieldguide-md/references/themes.md).

## A guide file

```yaml
title: Garden Birds of Thistledown Close
groups:
  - id: small-brown
    name: Small brown birds
entries:
  - id: robin
    name: Robin
    sci: Erithacus rubecula
    group: small-brown
    plate: bird-robin
    features:
      - Orange-red face and breast
      - Round body, thin dark beak
    size: 12-14 cm long
    season: { seen: all, song: oct-mar }
    lookalikes:
      - { name: Dunnock, tell: The dunnock is grey on the chest. }
```

The five examples in [examples/](examples/) are fictional places with real species names. The full format is in [skills/fieldguide-md/references/schema.md](skills/fieldguide-md/references/schema.md) and [schema/fieldguide-md.schema.json](schema/fieldguide-md.schema.json).

## Use the CLI

From a clone, run `node cli/fieldguide-md.mjs <command>`. Without a clone, run `npx github:isatimur/fieldguide-md <command>`.

```text
fieldguide-md validate <guide.yaml>
fieldguide-md render   <guide.yaml> [--theme victorian|ranger|sketchbook|detective|mycology] [--paper a6|a5|letter] [--out guide.html]
fieldguide-md preview  <guide.yaml> [--themes a,b,c] [--out previews.html]
fieldguide-md pdf      <guide.html> [--out guide.pdf]    # only when Playwright is installed
fieldguide-md plates
fieldguide-md themes
```

To print, open the HTML file in a browser. Set margins to "None" and turn background graphics on.

## Develop

```bash
npm test             # engine, YAML, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints one PDF page per guide page (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
