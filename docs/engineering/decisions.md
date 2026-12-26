# The Confluence: decisions

The decisions of the museum of Sudan, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

All decisions below are of 26 December 2026.

## D1 · The idea: The Confluence

**Decided.** Rings around a meeting of two rivers: the page is a coil, read outward. One black band tops every page.
The header says Rings, Directions, People, Things, Languages. The move words are Outward, Inward, Round.

**Why.** The two Niles meet at Khartoum. The museum starts at that meeting and is read outward in rings of time, and
round in directions of the land. Egypt's museum is entered through a timeline and a room, and Morocco's through its
own; a third museum of the same build would be one site in another colour.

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
the header says "Look for a name". After the comparison "Tongues" became "Languages" and `/tongue/` became
`/language/`, because Pakistan has both. The field says "Look for a name". Lists stand under `/by-name/`; the page
that ties two records is `/meeting/`.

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

**Decided.** Light ground `#F1E3BC`, dark ground `#121826`; links `#6A1E47` and `#EBA9CB`. After the comparison the
type numbers and the timing of "Round" were changed, because Turkey and Syria had the same. The grounds stayed.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: the same ring turns to the next direction (360 ms). Nothing else moves,
and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** No black band: the header stands on the page ground with a rule under it. No plum, no arcs, no coil, no
picture as decoration. Links are text of the page's colour with a line under it. The accounts are panels of equal
type with a 4 px corner. What the sources agree on comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** For the war since 2023 the museum says "the army" and "a paramilitary force that the state created in
2013 and joined to its forces by law in 2017". Whether the force may be named is a question to the founder. The
Islamist movement of 1989 and its chief thinker are not named and have no record until he answers.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). A name that the frames
put to the founder stays out until he answers.

**To reverse.** The founder's answer; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The frames' row on the changes of government is titled "The protests of 1964, 1985 and 2018 to 2019,
each followed by a change of government".

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** This museum shows no picture of human remains. They are told in words.

**Why.** The concept says so: the remains this museum must speak of are those of people whose communities are
present today.

**To reverse.** Not to be reversed without the founder.
