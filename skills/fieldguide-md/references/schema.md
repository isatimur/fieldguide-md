# Guide format

A guide is a YAML file. JSON works too. A Markdown file works if it starts with a `---` front matter block holding the same fields; the text after the block becomes `intro`. The machine-readable schema is [schema.json](../schema.json).

Run `ENGINE validate guide.yaml` after every edit.

## Top level

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Up to 80 characters. |
| `groups` | yes | 1 to 8 groups. Each gets a colour tab. |
| `entries` | yes | 1 to 60 species. |
| `subtitle` | no | Up to 120. Shows on the cover. |
| `author` | no | Up to 60. Shows on the cover as "Compiled by ...". |
| `edition` | no | Up to 40. A short line above the cover art. |
| `intro` | no | Up to 700. On the reading page. A blank line starts a paragraph; lines that start with `- ` form a list. |
| `notice` | no | Up to 200. A safety or accuracy note. It shows on the reading page and at the foot of every species page. |
| `lang` | no | A language tag: `en`, `ja`, `pt-BR`, `ar`. Default `en`. |
| `theme` | no | `victorian`, `ranger`, `sketchbook`, `detective` or `mycology`. Default `victorian`. |
| `paper` | no | `a6` (pocket), `a5` or `letter`. Default `a6`. |
| `tabs` | no | `right`, `left` or `alternate` (right on odd pages, left on even). Default `right`. |
| `cover` | no | A plate id for the cover art. Default: the first species' plate. |
| `labels` | no | Your own words for the fixed labels: `marks`, `season`, `size`, `habitat`, `alike`, `caution`, `index`, `howto`, `species`, `groups`, `no`, `page`, `seeAlso`, `noPicture`, `plate`, `notice`, `by`, `legendMarks`, `legendSeason`, `legendSize`, `legendTabs`. Built-in text exists for English and Japanese. |

## Groups

```yaml
groups:
  - id: broadleaf      # lowercase letters, digits, hyphens
    name: Broadleaf    # up to 24 characters; printed on the tab
    color: '#3a7d5c'   # optional; default: the theme's palette, in order
```

## Entries

| Field | Required | Notes |
| --- | --- | --- |
| `name` | yes | The common name, up to 40. |
| `group` | yes | The `id` of a group. Species print in group order. |
| `features` | yes | 2 to 4 short marks, up to 64 characters each. They are numbered on the plate. |
| `id` | no | Made from the name if you leave it out. Give one in scripts without Latin letters. |
| `sci` | no | The scientific name, up to 60. |
| `alt` | no | Up to 4 other names. Each one appears in the index. |
| `size` | no | Numbers and a unit: `8-15 m tall`, `12 cm`, `3-4 mm wide`. Units: mm, cm, m, in, ft. Words after the unit are kept. |
| `season` | no | Months. Text such as `apr-jun, sep` (ranges can wrap: `nov-feb`), or a list of numbers, or up to three labelled rows: `{ leaves: apr-oct, fruit: sep-nov }`. `all` means every month. Month names: `jan` to `dec`, or `1` to `12`. |
| `habitat` | no | One line, up to 140. |
| `lookalikes` | no | Up to 3. See below. |
| `plate` | no | A drawn plate id. Default `placeholder`. Run `ENGINE plates` for the list. |
| `tint` | no | A `#rrggbb` colour for the main part of the plate: petals, breast, cap, shell. |
| `tint2` | no | A `#rrggbb` colour for the second part: leaves, back. |
| `image` | no | A relative path to a `.png`, `.jpg`, `.webp`, `.gif` or `.svg` file next to the guide, up to 1.5 MB. It replaces the drawn plate. The image is embedded, so the HTML stays one file. |
| `caution` | no | Up to 160. A warning in a box on the page. |

### Look-alikes

```yaml
lookalikes:
  - ref: hornbeam               # the id of a species in this guide
    tell: Hornbeam leaves are pleated.
  - name: Turkey oak            # a species that is not in this guide
    tell: Acorn cups look shaggy.
  - sycamore                    # shorthand: just the id
```

`ref` must match the `id` of another entry, or `validate` fails. The page then shows the other species' real page number. If A lists B but B does not list A, `validate` prints a warning.

## Plates

Plates are small drawings made by code, so a guide never needs a photo. They show a type of shape, not a true portrait of one species. Use `tint` and `tint2` to match the colours of the real thing.

| Family | Plates |
| --- | --- |
| trees | `tree-round`, `tree-spreading`, `tree-conical`, `tree-columnar`, `tree-weeping` |
| leaves | `leaf-ovate`, `leaf-serrate`, `leaf-lobed`, `leaf-maple`, `leaf-palmate`, `leaf-compound`, `leaf-needles` |
| flowers | `flower-daisy`, `flower-five`, `flower-spider`, `flower-raceme`, `flower-trumpet`, `flower-clover`, `flower-bell` |
| birds | `bird-robin`, `bird-tit`, `bird-greattit`, `bird-thrush`, `bird-songthrush`, `bird-sparrow`, `bird-finch`, `bird-pigeon`, `bird-wren` |
| shore | `shore-scallop`, `shore-spiral`, `shore-limpet`, `shore-mussel`, `shore-crab`, `shore-starfish`, `shore-wrack`, `shore-urchin` |
| fungi | `mushroom-convex`, `mushroom-spotted`, `mushroom-flat`, `mushroom-bell`, `mushroom-funnel`, `mushroom-bolete`, `mushroom-cluster`, `mushroom-bracket` |
| other | `placeholder`: an empty frame that says "No picture yet" |

When an entry has an `image`, the numbered marks stay in the list but do not sit on the picture.
