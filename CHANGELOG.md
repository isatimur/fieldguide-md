# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-02

First release.

### Added

- Agent skill `fieldguide-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a YAML guide file, validates it, shows theme previews and renders the booklet.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf`, `plates` and `themes`.
- Guide files in YAML, JSON or Markdown with front matter, read by a small built-in YAML reader.
- A booklet with a cover, a reading page, one page per species and an index. Each species page has a plate with numbered ID marks, a month bar, a size ruler, look-alike page links and a group colour tab.
- `validate` checks that every look-alike names a species in the guide, and that ids, months, sizes and image files are sound.
- 43 drawn plates: trees, leaves, flowers, birds, shore finds and fungi. Entries may use their own image instead.
- Print-ready HTML for A6, A5 and US Letter. The text of a page shrinks to fit.
- Five themes: `victorian`, `ranger`, `sketchbook`, `detective` and `mycology`.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu, built-in Japanese labels, and a `notice` printed on every page. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/fieldguide-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/fieldguide-md/releases/tag/v0.1.0
