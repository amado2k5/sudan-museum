# The Confluence: the design system

26 December 2026. This document fixes how the museum of Sudan looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

Rings around a meeting of two rivers: the page is a coil, read outward. One black band tops every page. The meeting
is where the visitor starts. It is not the centre of the history.

## 1. Colour

- Straw (light theme) and river night (dark theme).
- One black band (`accent`) across the top of every page holds the header. Text on it is straw-coloured, and the
  focus ring on it is a light plum (`focus_on_accent`).
- Links are the plum of dyed straw.
- Two dye colours (`dyeOrange`, `dyeGreen`) are used for one thing: the two halves of the line that says a place's
  direction and its nearest neighbour. No place is measured by its distance from Khartoum.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#F1E3BC` | `#101E20` |
| `ground2` | `#E6D5A6` | `#1A2B2D` |
| `ink` | `#1C1A17` | `#F1E6C6` |
| `ink2` | `#4D463A` | `#BFB594` |
| `rule` | `#776B48` | `#77819C` |
| `link` | `#6A1E47` | `#EBA9CB` |
| `visited` | `#4A3A6E` | `#C3B6EE` |
| `accent` | `#14110F` | `#070A11` |
| `onAccent` | `#F1E3BC` | `#F1E6C6` |
| `focus` | `#6A1E47` | `#EBA9CB` |
| `dyeOrange` | `#904208` | `#F0A35A` |
| `dyeGreen` | `#2A6234` | `#86C993` |
| `focus_on_accent` | `#F0AFCF` | `#EBA9CB` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#1C1A17` | `#F1E3BC` | 13.60 | 4.5 |
| light | ground | ink2 | `#4D463A` | `#F1E3BC` | 7.30 | 4.5 |
| light | ground | link | `#6A1E47` | `#F1E3BC` | 8.71 | 4.5 |
| light | ground | visited | `#4A3A6E` | `#F1E3BC` | 7.76 | 4.5 |
| light | ground | dyeOrange | `#904208` | `#F1E3BC` | 5.54 | 4.5 |
| light | ground | dyeGreen | `#2A6234` | `#F1E3BC` | 5.68 | 4.5 |
| light | ground | rule | `#776B48` | `#F1E3BC` | 4.13 | 3 |
| light | ground | focus | `#6A1E47` | `#F1E3BC` | 8.71 | 3 |
| light | ground2 | ink | `#1C1A17` | `#E6D5A6` | 11.93 | 4.5 |
| light | ground2 | ink2 | `#4D463A` | `#E6D5A6` | 6.41 | 4.5 |
| light | ground2 | link | `#6A1E47` | `#E6D5A6` | 7.64 | 4.5 |
| light | ground2 | visited | `#4A3A6E` | `#E6D5A6` | 6.80 | 4.5 |
| light | ground2 | dyeOrange | `#904208` | `#E6D5A6` | 4.86 | 4.5 |
| light | ground2 | dyeGreen | `#2A6234` | `#E6D5A6` | 4.99 | 4.5 |
| light | ground2 | focus | `#6A1E47` | `#E6D5A6` | 7.64 | 3 |
| light | accent | onAccent | `#F1E3BC` | `#14110F` | 14.73 | 4.5 |
| light | accent | focus | `#F0AFCF` | `#14110F` | 10.51 | 3 |
| dark | ground | ink | `#F1E6C6` | `#101E20` | 13.73 | 4.5 |
| dark | ground | ink2 | `#BFB594` | `#101E20` | 8.34 | 4.5 |
| dark | ground | link | `#EBA9CB` | `#101E20` | 9.01 | 4.5 |
| dark | ground | visited | `#C3B6EE` | `#101E20` | 9.15 | 4.5 |
| dark | ground | dyeOrange | `#F0A35A` | `#101E20` | 8.21 | 4.5 |
| dark | ground | dyeGreen | `#86C993` | `#101E20` | 8.78 | 4.5 |
| dark | ground | rule | `#77819C` | `#101E20` | 4.40 | 3 |
| dark | ground | focus | `#EBA9CB` | `#101E20` | 9.01 | 3 |
| dark | ground2 | ink | `#F1E6C6` | `#1A2B2D` | 11.82 | 4.5 |
| dark | ground2 | ink2 | `#BFB594` | `#1A2B2D` | 7.18 | 4.5 |
| dark | ground2 | link | `#EBA9CB` | `#1A2B2D` | 7.76 | 4.5 |
| dark | ground2 | visited | `#C3B6EE` | `#1A2B2D` | 7.88 | 4.5 |
| dark | ground2 | dyeOrange | `#F0A35A` | `#1A2B2D` | 7.07 | 4.5 |
| dark | ground2 | dyeGreen | `#86C993` | `#1A2B2D` | 7.56 | 4.5 |
| dark | ground2 | focus | `#EBA9CB` | `#1A2B2D` | 7.76 | 3 |
| dark | accent | onAccent | `#F1E6C6` | `#070A11` | 15.91 | 4.5 |
| dark | accent | focus | `#EBA9CB` | `#070A11` | 10.44 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Charis SIL | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Andika | The museum's own words, labels and figures |
| Arabic script | Harmattan | As the table of scripts says |
| The sign after the Prophet's name | Scheherazade New, weight 400 | The sign U+FDFA alone, which Harmattan does not hold. One file with `unicode-range: U+FDFA`, behind Harmattan in the family list; no other use, no preload |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 19 px base | Use |
|---|---|---|
| -1 | 16 px | notes, captions, the colophon or foot |
| 0 | 19 px | running text |
| 1 | 23 px | lead sentence, headings inside a block |
| 2 | 27.5 px | heading of a block |
| 3 | 33 px | heading of a page on a phone |
| 4 | 39.5 px | heading of a page |
| 5 | 47.5 px | the name of the museum on the home page |

- Scale 1.2. Line height 1.65 for running text, 1.2 for headings. Measure 64 characters at most.
- Interface text is 15 px at the least. Headings have weight 700; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and the interface face, each
  for the basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback
  of matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Egyptian hieroglyphs | Noto Sans Egyptian Hieroglyphs |
| Meroitic, both forms | Noto Sans Meroitic |
| Greek | Gentium Plus |
| Coptic and Old Nubian | Noto Sans Coptic; Old Nubian letters to be proved by `check fonts` |
| Arabic | Harmattan |
| Nobiin, Beja, Fur, Zaghawa, Dinka, Nuer in Latin letters | Charis SIL in text, Andika in the interface |
| Scholars' letters for Egyptian and Meroitic names | Charis SIL |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 16 px | 16.5 px | 17.5 px | 24 px | 35 px |
| 0 | 19 px | 20 px | 21 px | 28.5 px | 42 px |
| 1 | 23 px | 24 px | 25 px | 34 px | 50.5 px |
| 2 | 27.5 px | 29 px | 30 px | 41 px | 60.5 px |
| 3 | 33 px | 34.5 px | 36.5 px | 49 px | 72.5 px |
| 4 | 39.5 px | 41.5 px | 43.5 px | 59 px | 87 px |
| 5 | 47.5 px | 50 px | 52.5 px | 71 px | 104.5 px |
| interface, at the least | 15 px | 16 px | 16.5 px | 22.5 px | 33 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 20 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- Panels have a 20 px corner; controls are fully rounded.
- There are fourteen rings, and from about 3500 BCE to today they leave no gap.
- The five directions are always in one order, clockwise: north, east, the land between the Niles, south, west.
  They have panels of equal size and the same form. Each direction opens from its own chief place. "Round" shows one
  age in every direction with equal weight.
- The mark of a ring is an arc, thicker towards the outside. The coil of rings is an SVG that the build draws;
  each ring in it is a link with its name as text.
- A picture of an object is never cut round: it keeps its full rectangle inside a rounded panel, with the panel's
  ground around it.
- A name in another script runs along the rim of the heading, as text on a straight line. It is not bent along a
  curve, so that it can be selected and read aloud.

- Corners: controls 999 px, panels 20 px, figures 12 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: the coil of a tabaq as rings, drawn as SVG by the build. Textures are drawn in CSS or SVG by the build.
  No texture is a photograph, and none lies behind text.
- Layout: band and panels. Text column 44 rem at most. Margin: a black band on top; the coil of rings beside the
  text from 1024 px up, above it below that.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/ring/<slug>/`, `/toward/<slug>/`, `/language/<slug>/`.
- A class whose page stands at an own address: `period` at `/ring/<slug>/`; `area` at `/toward/<slug>/`; `topic:language` at `/language/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/by-name/`, and the page that ties two records is `/meeting/`.
- The header: Rings, Directions, People, Things, Languages; and apart from them Volunteer, Shop, Donate. The field in it says "Look for a name". The move
  words: Outward, Inward, Round.
- The caption that says where a thing is kept: "In the care of <holder>, <city>". It never has "From here." before
  it.
- The footer has this museum's own words: "About The Confluence", "Sources and licences", "Open data".
- The pages on helping the museum stand at `/about/volunteer/` and `/about/donate/`.
- The page on how this museum was made has the title "Who built The Confluence, and how" and stands at
  `/about/method/`.
- The directions: north at `/toward/north/`; east at `/toward/east/`; the land between the Niles at
  `/toward/between-the-niles/`; south at `/toward/south/`; west at `/toward/west/`.
- No map draws a border line (decision E30 of the engine). The note stands under the map and also says that South
  Sudan became independent on 9 July 2011.

### 3.2 The emblem

Two rivers that come from below, meet, and run on to the top side by side: one of straw, one of light plum. Between
them lies the land in dark plum, and the tile is the black of the band, square and full to its corners. The drawing comes from ChatGPT and is never redrawn here.

- Files: `site/static/emblem.svg`, the same drawing as `favicon.svg`; `apple-touch-icon.png`, 180 by 180 px.
- One drawing serves both themes, because it stands on its own tile. Its colours are its own; the two dye colours of
  "From here" are not in it.
- It stands before the name in the header (36 px; 28 px on a small phone and on a
  phone on its side), in the footer (44 px), in the browser's tab, and large in the heading
  panel of About, Volunteer and Donate (6 rem, and 9 rem from 1280 px up). It never takes the place of the coil.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| round | 420 ms | `cubic-bezier(.4,0,.2,1)` | the same ring turns to the next direction |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | The coil stands above the text, 200 px high. The black band is as high as its lines need, and every target in it is at least 44 px high. Outward, Inward and Round are three buttons at the foot. |
| Phone, on its side (740 × 360, 844 × 390) | The coil stands at the left, 240 px wide, and the text beside it. The black band is one line, with every target at least 44 px high. |
| Tablet (768 to 1024) | The coil above the text at 768, beside it from 1024. |
| Laptop (1280 to 1440) | Coil (22 rem) and text (44 rem) side by side. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 20 px. |
| Wide screen (1600) | As the laptop, base size 20 px. |
| Large screen (1920) | As the laptop, base size 21 px. |
| TV and projector (2560, 3840) | Base size 28.5 px and 42 px. The rings of the coil take the focus from the inside outward. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- No black band: the header stands on the page ground with a rule under it.
- No plum, no arcs, no coil, no picture as decoration. Links are text of the page's colour with a line under it.
- The accounts are panels of equal type with a 4 px corner.
- A link to a quiet page carries its notice before it is followed. "Outward" is no exception.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Straw ground, the black band on top, the name in Charis SIL, and five rings.
A record with a picture that may be shown uses that picture, cut by the engine. A record under a frame, or with a
caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. This museum shows no picture of human
  remains: they are told in words.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

The Niles: the sand has no relief, the rivers are dark and broad, the green strip beside them is narrow, and the
wetland of the south is easy to see.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.30). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#F1E3BC` | `#101E20` |
| Bare land, in shadow | `land.shadow` | `#DFCB97` | `#0D191B` |
| Bare land, flat | `land.flat` | `#EDDDB0` | `#18282A` |
| Bare land, in the light | `land.light` | `#F8EED0` | `#2A3C3D` |
| Farmland, in shadow | `cultivated.shadow` | `#A9C08A` | `#1E3B25` |
| Farmland, flat | `cultivated.flat` | `#B9CD9A` | `#26472C` |
| Farmland, in the light | `cultivated.light` | `#C8D9AC` | `#305536` |
| Scrub | `scrub` | `#D5D59C` | `#23372A` |
| Built land | `built` | `#D0A878` | `#4C3A25` |
| Wetland | `wetland` | `#93C2AC` | `#1B4D45` |
| Shallow water | `water_shallow` | `#7C8F9E` | `#3C4A78` |
| Deep water | `water_deep` | `#C5CDC6` | `#1B2548` |
| Rivers | `river_line` | `#566878` | `#5A6CA6` |
| Canals | `canal_line` | `#7C8F9E` | `#3C4A78` |
| The coast | `coast_line` | `#4D463A` | `#77819C` |
| A place on the map | `point` | `#6A1E47` | `#EBA9CB` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.6 | 0.6 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.5 | 0.5 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.2 | 0.2 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
