---
name: fieldguide-md
description: Turn the user's notes on plants, birds, shells, mushrooms or any other kind of thing into a pocket field guide, as one print-ready HTML file with a cover, one page per species, look-alike page links, month bars, size rulers, colour tabs and an index. Use when the user wants a field guide, an ID guide, a nature booklet, a species list for print, or a pocket reference for any set of things to tell apart.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/fieldguide-md/
  repository: https://github.com/isatimur/fieldguide-md
---

# fieldguide-md

Turn the user's notes into a small booklet. Each species gets one page: a drawing with numbered ID marks, a month bar, a size ruler, look-alikes with page numbers, and a colour tab for its group. The output is one HTML file. The user opens it and prints it, or saves it as PDF.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/fieldguide-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md: `node "<skill-folder>/scripts/fieldguide-md.mjs" help`. Keep the quotes. In a clone of the repository, `node cli/fieldguide-md.mjs` runs the same engine. Without a clone, `npx github:isatimur/fieldguide-md` does too.

Below, `ENGINE` stands for the full path to `scripts/fieldguide-md.mjs`.

## Rules

- **Never invent facts.** Use only what the user's notes say. Ask for what is missing. Do not add sizes, seasons or look-alikes from your own memory unless the user asks you to, and then say that you did.
- **Never say a fungus, plant or berry is safe to eat.** For fungi and other risky subjects, set `notice` (it prints on every page) and add a `caution` to any species with a dangerous look-alike. Use the `mycology` theme only if the user likes it; the notice matters more than the theme.
- **Keep the user's words.** Fix spelling and make the marks short. Do not add slogans.
- **Keep the user's files.** Do not overwrite or delete their notes, images or guide file.
- Write the guide in the user's language. Set `lang` (`ja`, `ar`, `pt-BR` and so on). Arabic, Hebrew, Persian and Urdu read right to left.
- Use drawn plates, not downloaded pictures. An entry may point at the user's own image with `image:`.

## Workflow

### 1. Collect the notes

Ask in one message for what you do not have yet:

- the title of the guide, and the groups the species fall into (up to 8; each gets a tab);
- for each species: common name, scientific name if known, group, two to four marks that tell it apart, size, the months you can see it, habitat, and what it is easily mixed up with.

If the user says "no questions", take the defaults: theme `victorian`, paper `a6`, no `notice`, and a plate that fits the family. Say which defaults you took.

### 2. Write the guide file

Write `guide.yaml` next to the user's notes. Every field is in [references/schema.md](references/schema.md). Pick each plate from the list that `ENGINE plates` prints.

```yaml
title: Garden Birds of Thistledown Close
lang: en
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
    habitat: Borders and shed roofs.
    lookalikes:
      - { ref: dunnock, tell: The dunnock is grey on the chest. }
```

A look-alike with `ref` must name the `id` of another species in the guide. A look-alike with `name` is a species that is not in the guide. Quote any text that contains a colon.

### 3. Validate

```bash
node "ENGINE" validate guide.yaml
```

Fix every error and run it again. Errors name the species and the field. Read the warnings too: they point at a missing size or season, and at a look-alike that does not point back.

### 4. Show the themes

Skip this step when the user named a theme. Otherwise render the cover and one species page in three themes side by side, and ask the user to pick one. The themes are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview guide.yaml --out guide-previews.html
```

Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows. Use `--themes victorian,ranger,sketchbook,detective,mycology` to compare all five.

### 5. Render and open

```bash
node "ENGINE" render guide.yaml --theme ranger --paper a6 --out guide.html
```

Open `guide.html`. To print: margins "None", "Background graphics" on, scale 100%. Pages are one per sheet, in reading order; the user can print double-sided.

`node "ENGINE" pdf guide.html --out guide.pdf` writes a PDF when Playwright is installed. If it is not, the command says so; tell the user to print from the browser instead.

## Report back

Tell the user the output path, the theme, the paper, the page count, and any warnings. Keep it short.

## Troubleshooting

- **"not a valid guide file: line N".** The YAML has a slip on that line. Check indents (spaces only) and quote text that holds a colon.
- **"ref ... is not a species in this guide".** Fix the id, or use `name:` for a species that is not in the guide.
- **Text looks small.** A page is long, so the text shrank to fit. Shorten the marks or use `--paper a5`.
- **Fonts look plain offline.** Themes load Google Fonts. Without a network they fall back to local fonts. `--no-webfonts` skips the font link on purpose.
- **An extra blank page prints.** Set margins to "None" and scale to 100%.

## Related skills

When the job grows past fieldguide-md, suggest the skill that picks it up. These install from the same Artifacts marketplace (`/plugin marketplace add isatimur/artifacts-timurisa`); see https://artifacts.timurisa.com/skill/fieldguide-md.

- `map-md`, when the guide needs a map of sites: `/plugin install map-md@artifacts`
- `checklist-md`, when the guide needs a spotting checklist: `/plugin install checklist-md@artifacts`
- `starchart-md`, when the guide covers the night sky: `/plugin install starchart-md@artifacts`
