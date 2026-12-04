# Contributing

Thanks for helping. Bug reports, theme ideas and small fixes are all welcome.
For a big change, open an issue first so we can agree on the plan.

## Set up

You need Node 20 or newer. There is nothing to install.

```bash
git clone https://github.com/isatimur/fieldguide-md.git
cd fieldguide-md
npm test
```

The engine has no runtime dependencies. Keep it that way.

## Where things live

- `skills/fieldguide-md/`: the skill. `SKILL.md`, `references/`, `schema.json` and the engine in `scripts/`. This folder is all that `npx skills add` copies, so the engine must work from here alone.
- `cli/fieldguide-md.mjs`: a thin wrapper for `npx fieldguide-md`. Do not add a top-level `bin/` or `themes/` folder; they break plugin install.
- `schema/fieldguide-md.schema.json`: the public schema. `skills/fieldguide-md/schema.json` is a copy, and a test keeps them equal.
- `scripts/`: repo tools (site, shots, og image, print check, repo check). They are not shipped to npm.

## Run the checks

```bash
npm test             # unit tests
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints on one page
```

`print-check`, `site`, `og` and `shots` need Playwright. The scripts look for it in this order:
the `PLAYWRIGHT_PATH` environment variable, a local `playwright` install, then the global install of your Node.

```bash
npm install --no-save playwright && npx playwright install chromium
```

## Add a theme

1. Copy a theme in `skills/fieldguide-md/scripts/themes/` to `<id>.mjs`.
2. Set `id`, `label`, `mood`, `fonts` and `palette` (8 tab colours), and write the CSS. Style every part of a page and every plate slot (`s1` to `s4`, `ln`, `lg`, `fr`, `fs`, `gd`, `hl`, `sh`). Scope every rule to `.theme-<id>`. Add `labels` for English wording and `defs` for SVG patterns or filters if you need them.
3. Register it in `themes/index.mjs`.
4. Add the id to the `theme` enum in `schema/fieldguide-md.schema.json`, then copy that file to `skills/fieldguide-md/schema.json`.
5. Add a row to `skills/fieldguide-md/references/themes.md`.
6. Write an example for the theme in `examples/` (the site needs one per theme), then run `npm test`, `npm run print-check` and `npm run site`. Look at the shots.

## Add a plate

Plates live in `skills/fieldguide-md/scripts/lib/plates.mjs`. Draw on a 100 x 100 grid with the paint slots `s1` to `s4`, `ln`, `lg`, `fr`, `fs`, `gd`, `hl` and `sh`, so every theme can style them. Return four anchor points for the numbered marks. Add the id to the `plate` enum in the schema (a test checks it), and to `references/schema.md`.

The tests render every theme, so a new theme gets the XSS checks for free.

## Pull requests

- Keep each pull request to one change, squashed to one commit.
- Add or update a test for any change to the engine.
- Write docs in short, plain sentences.
- Add a line to `CHANGELOG.md` under **Unreleased**.
