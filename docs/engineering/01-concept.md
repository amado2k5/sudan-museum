# The Confluence: the concept

26 December 2026. This is the first design document of sudan.islam.museum. It fixes the idea, the parts and the
rules. The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this
museum must stay apart from the other seven and from Egypt and Morocco as that charter says.

The harvest for Sudan has not started (`/Volumes/LaCie/country-museums/HARVEST-STATUS.md`). This concept is written
from general knowledge and the founder's decisions. It states no fact for a page. Section 11 names the choices that
wait for the material.

## 1. The idea

At Khartoum two rivers meet. The Blue Nile comes from the east and the White Nile from the south, and for a stretch
they run side by side in one bed, each in its own colour. From that meeting point the country reaches out in every
direction: north along the Nile to Nubia, east to the Red Sea, west across Kordofan to Darfur, south along the White
Nile, and to the land between the two rivers.

In a Sudanese house, food is covered with a *tabaq*: a round cover of dyed straw, coiled from its centre outwards,
ring after ring.

**This museum is that coil.** Time starts in the middle of the coil with the first people and winds outwards to
today. The visitor starts where the Niles meet, and chooses a direction or a ring. From a ring the visitor goes
**round**: the same age, in the next direction, with the same weight.

**The confluence is where the visitor starts. It is not the centre of the history.** The grievance of centre and
margins is part of this country's history, and the museum does not repeat it in its structure. So each direction opens
from its own chief place, and no place is measured or ranked by its distance from Khartoum.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own town or village | Types its name. Its page opens with its direction and its neighbours, and what is known of it ring by ring. |
| A child | The coil: fourteen rings, one picture and one sentence on each. |
| A student or a teacher | A ring: what stood in each direction in that age, with sources numbered for citing. |
| A scholar | An object or an inscription with its find-spot, its holder, its identifiers and its licence. |
| A traveller in mind | A place: what stands there and what was found there. |
| Families who fled, and the peoples of the south, the west and the east | Their place and their own strand, with its label and its own sources, set with equal room. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The coil (home) | `/` | The rings from the first people outwards, as a drawing and as a list, with the field "Look for a name". |
| A ring | `/ring/<slug>/` | One age: what stood in each of the directions. |
| A direction | `/toward/<slug>/` | One direction, opened from its own chief place: its land, its peoples and languages, its places, ring by ring. |
| A place | `/place/<slug>/` | A town, a village, a site, a cataract. |
| An object | `/object/<slug>/` | The thing, where it was made or found, and where it is kept. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages. |
| A language | `/language/<slug>/` | One language of the land and how it was and is written. |

Header words: **Rings**, **Directions**, **People**, **Things**, **Languages**, and the search field. The footer has
this museum's own words: "About The Confluence", "Sources and licences", "Open data".

## 4. Time: the rings

From the middle of the coil outwards. These are working entries for the design. The binding list, with years and
sources, is set in `schema/periods.json` by work order; no page states a date from this table.

| Ring | Working span |
|---|---|
| The first people and the first potters | to about 3500 BCE |
| Before Kerma: the A-Group and its neighbours | about 3500 to 2500 BCE |
| Kerma and its neighbours | about 2500 to 1500 BCE |
| Under the kings of Egypt | about 1500 to 1070 BCE |
| After the New Kingdom: the centuries with few written records | about 1070 to 800 BCE |
| Kush at Napata | about 800 to 300 BCE |
| Kush at Meroe | about 300 BCE to 350 CE |
| After Meroe | about 350 to 550 |
| The Christian kingdoms: Nobadia, Makuria, Alwa | about 550 to 1500 |
| The sultanates: the Funj at Sennar, Darfur, Taqali | about 1500 to 1821 |
| Turkish and Egyptian rule | 1821 to 1885 |
| The Mahdist state | 1885 to 1898 |
| British and Egyptian rule | 1899 to 1955 |
| The Republic | 1956 to today |

There are fourteen rings, and they leave no gap. A ring is as thick on the coil as the others; it does not claim a
length. Its true years stand beside it in words. Where two rings stand at one time in different directions, as
Darfur's sultans beside the rule of Cairo, both rings say so.

## 5. The land: the directions

- There are five directions, always in one order: **north**, along the Nile and its cataracts, through Nubia;
  **east**, with the Butana, the Red Sea hills, Suakin and the coast; **the land between the Niles**, with Sennar
  and the Gezira; **south**, along the White Nile; **west**, with Kordofan, the Nuba Mountains and Darfur. Then
  states, localities, towns and villages, read from the data.
- Each direction opens from its own chief place. All five have the same space and the same form.
- **South Sudan's history is told up to 2011** (founder's decision). After that date the museum links outward and
  tells no more.
- Every place page gives its direction and the way to its nearest neighbour, computed from the coordinates of the two.
- Neighbouring lands appear where a ring reaches over today's border: Egyptian Nubia, Aksum, Chad and the pilgrim
  road, the Hijaz across the sea. A subject whose home is a sister museum gets the link there. The kings of Kush who
  ruled Egypt have their home here, and Egypt's museum is linked.
- **Objects held abroad come home to their direction.** An object stands on the page of its place, with one line:
  "In the care of <holder>, <city>." The provenance is the holder's own statement. Objects moved because of the
  dams, and objects lost or taken in war, are told as the holders and UN sources state.

## 6. Many scripts on one page: round the rim

A name stands once in the text in Latin letters. Where a source writes it in another script, that form runs along the
rim of the page's heading, as text: Egyptian hieroglyphs, Meroitic in both its forms, Greek, Coptic, Old Nubian,
Arabic. Meroitic can be read aloud but is not yet understood, and the museum says so. Today's languages (Arabic,
Nobiin, Beja, Fur, Zaghawa, Dinka, Nuer and many more) stand in the alphabets their writers use. Every string is
marked with its language and direction, and isolated.

## 7. Shape, colour, type and motion

- **Shape.** Rings and arcs. Panels have fully rounded corners. The mark of a ring is an arc, thicker towards the
  outside. **A picture of an object is never cut round:** it keeps its full rectangle inside a rounded panel.
- **Colour.** Straw in the light theme and river night in the dark theme. Links are the plum of dyed straw. Each page
  has one black band across its top, as the black-topped pots of Kerma have. The two colours of the two Niles are
  used for one thing: the two halves of the line that says a place's direction and its nearest neighbour.
- **Type.** One open, friendly face made for many African languages, which holds their letters (ŋ, ɛ, ɔ, ɣ, ä, ö) and
  the scholars' letters for Egyptian and Meroitic names (ꜣ, ꜥ, ḫ, š, ḳ). One reading face of the same family for long
  texts. The measured choice is in `04-design-system.md`.
- **Motion.** One movement: "Round" turns the ring to the next direction. It stops for a visitor who asks for reduced
  motion.

## 8. The signature interactions, exactly

1. **The coil.** An ordered list of rings, drawn as a coil with CSS and SVG. Without scripts and for a screen reader
   it is a list from the first ring to the last. Each ring shows how many records the museum holds in it.
2. **Round.** On a ring in one direction, two links: the same ring in the next direction, clockwise, and in the one
   before. They are plain links, so they work without scripts. "Outward" and "Inward" lead to the next and the
   earlier ring in the same direction.
3. **From here.** The line on every place that gives its direction and its nearest neighbour. The search field has
   three states: results, no result, and search not loaded (a link to the list of places A to Z). They are designed;
   the thin slice tests them.

## 9. The quiet page

Pages on the slave trade, the wars in the south, Darfur and the war since 2023 are quiet pages: no black band, no
plum, no arcs, no picture as decoration. They give dated facts and counted figures from UN and academic sources, then
the labelled perspectives in equal blocks, in the order the frame states. A party to a war is named only as far as
islam.museum's safety rules allow; otherwise the page says "an armed group". The frames are in
`05-editorial-frames.md`.

## 10. What this museum never does

No "forgotten pyramids" and no count of pyramids as a boast. No photograph of hunger, flight or war as decoration,
and no photograph of the dead, the wounded or the detained. No picture of human remains, ever: remains from graves
and from the desert are told in words. No picture of a prophet or a Companion: wall paintings and icons of the
Nubian churches that show them keep their record and their text, and the picture is never shown.

## 11. Choices that wait for the material

- Where the line runs between two directions, place by place: fixed from the gazetteer.
- The chief place from which each direction opens: fixed from the sources and the gazetteer.
- The exact rings before Kerma and after Meroe: fixed from the sources.
- Which lines the map can draw at the contested lands, each with its source: decided from the first import.
- Which of today's languages get a page at the start: decided from the first import.
- The slice below has no harvested picture. The harvest requests for it are sent to the ground-work session.

## 12. The thin slice

Old Dongola and the kingdom of Makuria: the place with its direction and its nearest neighbour, the state, one
ruler, one monument and one event, written from single cited pages, without harvested pictures. The coil with all
rings, one ring page, search, the map, the graph, the publisher in plan-only mode and the Worker in the local
runtime.
