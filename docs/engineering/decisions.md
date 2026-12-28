# The Confluence: decisions

The decisions of the museum of Sudan, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

All decisions below are of 26 December 2026, unless the decision names another day.

## D1 · The idea: The Confluence

**Decided.** Rings around a meeting of two rivers: the page is a coil, read outward. One black band tops every page.
The meeting is where the visitor starts. It is not the centre of the history. The header says Rings, Directions,
People, Things, Languages. The move words are Outward, Inward, Round.

**Why.** The two Niles meet at Khartoum. The museum starts at that meeting and is read outward in rings of time, and
round in directions of the land. The meeting is where the visitor starts, not the centre of the history: the
grievance of centre and margins is part of this country's history, and the museum does not repeat it in its
structure. Egypt's museum is entered through a timeline and a room, and Morocco's through its own; a third museum of
the same build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/ring/<slug>/`; `area` at
`/toward/<slug>/`; `topic:language` at `/language/<slug>/`. The class address answers with a permanent redirect.
Every other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/by-name/`, the page that ties two records is `/meeting/`, and the field in
the header says "Look for a name". The caption that says where a thing is kept: "In the care of <holder>, <city>".
After the comparison "Tongues" became "Languages" and `/tongue/` became `/language/`, because Pakistan has both. The
field says "Look for a name". Lists stand under `/by-name/`; the page that ties two records is `/meeting/`. The land
between the two Niles is a direction like the others, at `/toward/between-the-niles/`.

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Charis SIL. Interface: Andika. Arabic script: Harmattan. The reading face sets every name.

**Why.** Four families hold every letter of Sudan's languages. Charis SIL is the reading face among them with an
italic that no sister uses; Andika has round, open forms; Harmattan was drawn for the Arabic script of the Sahel.
The choice rests on measured coverage (`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these
faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#F1E3BC`, dark ground `#101E20`; links `#6A1E47` and `#EBA9CB`. After the comparison the
type numbers and the timing of "Round" were changed, because Turkey and Syria had the same. The grounds stayed.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: the same ring turns to the next direction (420 ms). Nothing else moves,
and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** No black band: the header stands on the page ground with a rule under it. No plum, no arcs, no coil, no
picture as decoration. Links are text of the page's colour with a line under it. The accounts are panels of equal
type with a 4 px corner. A link to a quiet page carries its notice before it is followed. "Outward" is no exception.
What the sources agree on comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** For the war since 2023 the museum names both sides: the army, and the Rapid Support Forces, "a
paramilitary force that the state created in 2013 and joined to its forces by law in 2017". The Islamist movement of
1989 is not named. The founder decided both on 26 December 2026. A person who cannot be told without naming an
organisation that section 4 of the frames leaves unnamed has no record. The engine leaves out whom it must; no
document says who.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The frames' row on the changes of government is titled "The protests of 1964, 1985 and 2018 to 2019,
each followed by a change of government".

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** This museum shows no picture of human remains. They are told in words.

**Why.** The remains this museum must speak of are those of people whose communities are present today.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** No place is measured or ranked by its distance from Khartoum, and each direction opens from its own
chief place. Two rings were added, so that there are fourteen and none is missing: "Before Kerma: the A-Group and
its neighbours", about 3500 to 2500 BCE, and "After the New Kingdom: the centuries with few written records", about
1070 to 800 BCE. The focus ring on the black band has its own colour, a light plum. The band is as high as its lines
need. A link to a quiet page says so. No picture of human remains is shown.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D12 · Grounds that are this museum's own

**Decided.** The river night is a green-black, `#101E20`, with `#1A2B2D` as its second ground. They were `#121826`
and `#1B2334`, which stood near the dark grounds of Morocco's museum.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground2` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D13 · An emblem, letters to the museum, and Volunteer, Shop and Donate on every page

**Decided on 27 December 2026.** The emblem of the museum is two rivers that meet and run on side by side; it takes the place of
the coil as the icon of the browser. It stands in the black band, in the footer and in the panel of About, Volunteer and
Donate. The address for letters is `sudan@islam.museum`. The black band and the footer of every page lead to
`/about/volunteer/`, `https://shop.islam.museum/` and `/about/donate/`. The band became a line higher on phones, and the
field stands in it from 1360 px instead of 1240 px. The footer also leads to `/meeting/`, which no plain link reached.

**Why.** The founder asked all museums for the emblem, the address and the three ways. Volunteer names the rings that are
not told yet, read from the records. It asks nobody to take a risk, because the country is at war. Donate says that the
gifts to all museums flow together at islam.museum and are not aid for people in Sudan.

**To reverse.** Take `HELP` out of `site/templates/shell.ts`, the two pages out of `aboutPages` in
`site/templates/tools.ts`, and their addresses out of `site/addresses.lock` with a redirect to `/about/`. For the first
icon, take `favicon.svg` and `apple-touch-icon.png` from the commit before this decision. The link to `/meeting/` stays.

## D14 · The base lists

**Decided on 27 December 2026, order D-01.** The fourteen rings have their years in `schema/periods.json`, letter by letter
as the order states them. Four rings stand beside others (`beside` in `schema/rings.json`). Each direction has its chief
place (`chief` in `schema/areas.json`). `schema/holders.json` holds 15 holders and `schema/sources.json` 40 sources: the
slice had grown to 22 sources after the order was written, and all of them stay. `schema/states.json`,
`caution.json`, `first-rank.json` and `former.json` are empty in the shape that the engine reads.

**The addresses of the holders** are the official website (P856) of each item of Wikidata, as it was read on 26 December
2026 for order A-01 of the museum of Algeria and for the museums of Egypt and Morocco, or from the entity files of the
harvests of Sudan and Egypt. No website was opened for this order.

**Not done.** Nobody opened the `url` of a source to compare its licence words (step 8 of the order): this order had no
browser. The rows stand as the order states them. D-05, D-06, D-08 and D-60 compare `lic` and `terms` with the manifest
line of the first file that they import.

**Volunteer.** The page named as untold the rings without years. Now that all fourteen have years, it names the rings that
hold no record, and gives no count (`site/templates/help.ts`).

**To reverse.** Change the row in its file under `schema/` and run the step `base` again. For Volunteer, take the change of
`site/templates/help.ts` back.

**A ring of the coil with the focus** takes the colour of a link, as under the pointer. With fourteen rings the links
stand side by side, and the check of the focus ring asks each of them to show the focus (`site/styles/base.css`).

## The Arabic face in the trial gazetteer, 28 December 2026

The Arabic names of places include Western digits. One spelling of Umbukole puts a vowel mark on a dotted circle. The earlier cut of Harmattan lacked the circle, and a separate font for that sign could not place the mark on it. The full regular and bold Harmattan 4.400 files from Google Fonts carry both characters. The museum keeps the licence with the sources and serves the smaller cuts under its own names. The heaviest page can load 157,456 bytes of typefaces against a limit of 256,000.
