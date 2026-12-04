# Themes

Every theme sets its own type, drawing style and layout. Run `ENGINE themes` to list them. Pick with `theme:` in the guide or `--theme` on the command line.

| Id | Name | Best for | Look |
| --- | --- | --- | --- |
| `victorian` | Victorian naturalist | Trees, plants, anything classic or gift-like | An engraved plate. IM Fell serif, double rules, cross-hatched drawings in ink on grey-green paper, Roman plate numbers, pigment-coloured tabs. Labels read "Distinguishing marks" and "Compare". |
| `ranger` | Ranger app | Birds, trail guides, a club or a park | Trail-app cards on pale mist. Bricolage Grotesque over Instrument Sans, flat colour drawings, pill-shaped month bars, spruce and lime accents. Labels read "Spot it" and "Often mixed up with". |
| `sketchbook` | Watercolor sketchbook | Shells, flowers, a personal nature journal | Handwriting (Caveat, Patrick Hand), pencil outlines, soft translucent washes, washi tape, paint-dab month marks. Cover is a taped label on blue cloth. |
| `detective` | Nature detective | Children, schools, family walks, any language | Sunshine yellow, navy outlines, sticker cards, red clue badges, chunky month blocks, a magnifying-glass cover between caution-tape stripes. Labels read "Clues" and "Do not get fooled by". Works well in Japanese. |
| `mycology` | Mycology night | Fungi, or any guide where a mistake is costly | A specimen cabinet at night. Near-black pages, glowing drawings with spore-print rings, Spectral serif over IBM Plex Mono, neon tabs. The `notice` and `caution` boxes are loud on purpose. |

The theme's English wording (for example "Clues") applies to English guides only. Guides in other languages use built-in text, then your own `labels`.

Plate colours come from `tint` and `tint2`. The `victorian` theme turns each colour into a hatch density, because an engraving has no colour.

To compare themes, run `ENGINE preview guide.yaml`. It shows the cover and the first species page in three themes. Use `--themes a,b,c,d,e` for all five.
