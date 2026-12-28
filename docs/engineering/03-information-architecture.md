# The Confluence: every page, every address, the navigation

26 December 2026. This document fixes the page types of sudan.islam.museum, their addresses, the blocks on each page
in order, the navigation, and the exact words of every part that a script fills. It follows from `01-concept.md`,
which is the law, from `05-editorial-frames.md`, and from `02-journeys.md`, which shows how visitors use these
pages. A builder follows it without deciding anything; what the concept left open is decided here and listed in
section 8.

Signs: `<ring>`, `<direction>`, `<language>` and `<slug>` are parts of an address. `<n>` is a number that the build
reads from the data. Words in quotation marks are the words that the visitor reads.

## 1. The tree of addresses

```
/                                     the coil (home)
/ring/                                all rings
/ring/<ring>/                         a ring                              (class period)
/ring/<ring>/<direction>/             a ring in one direction
/ring/<ring>/<class>/                 every record of one class in a ring
/ring/<ring>/<direction>/<class>/     the same, in one direction
/toward/                              all directions
/toward/<direction>/                  a direction                         (class area)
/toward/<direction>/<class>/          every record of one class in a direction
/language/                              all languages
/language/<language>/                   a language                            (class topic, kind language)
/people/                              the landing page of People
/things/                              the landing page of Things

/place/<slug>/                        a place
/monument/<slug>/                     a monument or a site
/route/<slug>/                        a road or a crossing
/person/<slug>/                       a person
/group/<slug>/                        a people, a group or an institution
/state/<slug>/                        a state or a dynasty
/event/<slug>/                        an event
/object/<slug>/                       an object
/work/<slug>/                         a work
/holder/<slug>/                       a museum or a library
/topic/<slug>/                        a subject that is not a language
/source/<slug>/                       a source
/story/<slug>/                        a small coil
/period/<ring>/                       redirect to /ring/<ring>/
/area/<direction>/                    redirect to /toward/<direction>/
/topic/<language>/                    redirect to /language/<language>/
/<class>/<slug>/<connection>/         every record of one long group of connections

/by-name/                             every list by name
/by-name/<class>/                     one class from A to Z
/by-name/<class>/<letter>/            one letter; further pages at <letter>/2/ and so on
/by-name/<class>/kind/<kind>/         one kind of a class
/search/                              the lookup, "Find"
/map/                                 the map
/meeting/                             where two names meet (the graph)

/about/                               About The Confluence
/about/method/                        how it was made
/about/names/                         names, dates and words
/about/sources/                       Sources and licences
/about/data/                          Open data
/about/api/                           Open API, and MCP for AI
/about/cite/                          how to cite
/about/accessibility/                 accessibility
/about/privacy/                       privacy
/about/colophon/                      colophon
/about/volunteer/                     Volunteer
/about/donate/                        Donate

/404.html   /sitemap.xml   /sitemaps/pages-<nn>.xml   /robots.txt   /llms.txt   /data/index.json
```

- `<direction>` is one of `north`, `east`, `between-the-niles`, `south`, `west`. This is the order clockwise from
  the north, and it is the value `order` in `schema/areas.json`. No class word is a direction word, so the two forms
  below a ring cannot collide.
- The class `media` has no page. A picture stands on the page of its record.
- A bare class address leads to the list of the class (`classIndex`): `/place/` to `/by-name/place/`, and so on.
  `/period/` leads to `/ring/`, and `/area/` to `/toward/`.
- Page 1 of a list has no number in its address.

### 1.1 One page for one thing

| Class | The museum's own structure | Where the page is | What the class address does |
|---|---|---|---|
| `period` | ring | `/ring/<ring>/` | permanent redirect to the ring |
| `area` | direction | `/toward/<direction>/` | permanent redirect to the direction |
| `topic`, kind `language` | language | `/language/<language>/` | permanent redirect to the language |
| `topic`, every other kind | none | `/topic/<slug>/` | is the page |
| `place` | none; labelled "place" | `/place/<slug>/` | is the page |
| `story` | none; labelled "small coil" | `/story/<slug>/` | is the page |
| `state`, `event`, `route`, `monument` | none | `/<class>/<slug>/` | is the page |
| `person`, `group`, `object`, `holder` | none | `/<class>/<slug>/` | is the page |
| `work`, `source` | none | `/<class>/<slug>/` | is the page |
| `media` | none | no page | is an unknown address |

A link inside the museum always uses the final address, never the redirect. A record below the floor has no page:
its address leads to its row in the list by name.

### 1.2 The slugs of the rings

These slugs hold until `schema/periods.json` is written. If the binding list there adds or divides a ring, it takes
a new slug, and no existing slug changes its meaning.

| Ring, from the first outwards | `<ring>` |
|---|---|
| The first people and the first potters | `first-people` |
| Before Kerma: the A-Group and its neighbours | `before-kerma` |
| Kerma and its neighbours | `kerma` |
| Under the kings of Egypt | `under-the-kings-of-egypt` |
| After the New Kingdom: the centuries with few written records | `after-the-new-kingdom` |
| Kush at Napata | `kush-at-napata` |
| Kush at Meroe | `kush-at-meroe` |
| After Meroe | `after-meroe` |
| The Christian kingdoms: Nobadia, Makuria, Alwa | `christian-kingdoms` |
| The sultanates: the Funj at Sennar, Darfur, Taqali | `sultanates` |
| Turkish and Egyptian rule | `turkish-and-egyptian-rule` |
| The Mahdist state | `mahdist-state` |
| British and Egyptian rule | `british-and-egyptian-rule` |
| The Republic | `republic` |

There are fourteen rings. From about 3500 BCE to today they leave no gap.

## 2. The page types

| No. | Page type | Address | Family |
|---|---|---|---|
| 1 | The coil (home) | `/` | `home` |
| 2 | All rings | `/ring/` | `rings` |
| 3 | A ring | `/ring/<ring>/` | `ring` |
| 4 | A ring in one direction | `/ring/<ring>/<direction>/` | `turn` |
| 5 | All directions | `/toward/` | `directions` |
| 6 | A direction | `/toward/<direction>/` | `direction` |
| 7 | People | `/people/` | `people` |
| 8 | Things | `/things/` | `things` |
| 9 | Languages | `/language/` | `languages` |
| 10 | A language | `/language/<language>/` | `language` |
| 11 | A place | `/place/<slug>/` | `place` |
| 12 | A monument or a site | `/monument/<slug>/` | `monument` |
| 13 | A road or a crossing | `/route/<slug>/` | `route` |
| 14 | A person | `/person/<slug>/` | `person` |
| 15 | A people, a group or an institution | `/group/<slug>/` | `group` |
| 16 | A state or a dynasty | `/state/<slug>/` | `state` |
| 17 | An event | `/event/<slug>/` | `event` |
| 18 | An object | `/object/<slug>/` | `object` |
| 19 | A work | `/work/<slug>/` | `work` |
| 20 | A subject | `/topic/<slug>/` | `topic` |
| 21 | A museum or a library (a holder) | `/holder/<slug>/` | `holder` |
| 22 | A source | `/source/<slug>/` | `source` |
| 23 | A small coil | `/story/<slug>/` | `story` |
| 24 | A quiet page | the record's own address | `quiet` |
| 25 | A page with labelled accounts | the record's own address | `accounts` |
| 26 | A long list below a page | see 2.26 | `list` |
| 27 | Names from A to Z: the front pages | `/by-name/`, `/by-name/<class>/` | `names` |
| 28 | Names from A to Z: a letter or a kind | `/by-name/<class>/<letter>/` | `letter` |
| 29 | Find | `/search/` | `search` |
| 30 | The map | `/map/` | `map` |
| 31 | Where two names meet | `/meeting/` | `meeting` |
| 32 | The pages about the museum | `/about/`, `/about/<page>/` | `about` |
| 33 | Nothing stands at this address | `/404.html` | none (`ctx.notFound`) |

`site/check-pages.json` names one address of every family. For `place` it is `/place/old-dongola/`, and for `state`
it is `/state/makuria/`.

### 2.0 What holds for every page

**The frame,** top to bottom:

1. The skip link "Go to the text".
2. The black band across the top, with the header in it (section 3.1).
3. `<main id="main">` with the blocks of the page type.
4. The footer (section 3.2).

**The head** comes from `head()`. The title pattern of every page is `<page title> · The Confluence`; the home page
has the title "The Confluence" alone. No page writes a date of the build, a version or a count into its head.

**The ring line** is the trail of this museum. It is the first block of every record page, and of the pages below a
ring or a direction. Its form is in section 3.4.

**The sources** stand in the block "Sources, and how to cite this page" (`#cite`), written with `sourceLine()`. The
citation line is `citeName`, the name of the museum and the permanent address.

**The three ways** are the last block of every record page before the footer:

- "Outward: <record>", the next record in time (`later` of `recordView`);
- "Inward: <record>", the record before it in time (`earlier`);
- "Round: to the <next direction>, in the same ring", which leads to `/ring/<ring>/<next direction>/`.

**A way that leads to a quiet page says so.** The link then reads "Outward: <record>. A quiet page.", and the same
holds for **Inward** and for every link in a list. Nobody comes to a quiet page without that notice before the
choice.

A record without neighbours in time has, in place of the first two, "After it in the list: <record>", "Before it in
the list: <record>" and "The list: <list>", from `way`. A record without a ring has no **Round**. A record with a
ring and no direction has "Round: this ring, beginning in the north". A record with neither has the list and the
line "All rings · All directions".

**A framed record in a list** has a row with its title, its date and the words "A quiet page" (type 24) or "Told in
labelled accounts" (type 25). Its row never has a picture. This holds in every list, ring, direction, small coil and
result.

**Pictures.** Every picture comes from `figure()`, and every small picture in a row from `thumb()`. No template
writes an `<img>` of its own. An object keeps its full rectangle inside a rounded panel. Five rules hold on every
page type that shows pictures:

- a figurative picture of a prophet or a Companion is never shown, and its notice stands in its place;
- a wall painting of Faras or Dongola is shown only after a review that finds no prophet in it;
- human remains are told in words, and no picture of them is ever shown;
- no photograph of the dead, the wounded or the detained has a place on any page;
- no picture of hunger, flight or war stands as decoration.

**Without scripts** every page type is complete, unless its own subsection says what is absent.

**Preview cards.** A record with an open picture may have a picture card (`card` of `recordView`). A record under a
frame or with any caution flag has the museum's own text card, `/share.jpg`: the template passes no `card` to
`head()`. Lists, rings, directions and the pages about the museum have the text card too.

**Descriptions** for search engines come from `description` of `recordView`. A record under a frame needs its own
`desc`, because the line that the engine makes in its place can print a kind whose word the museum leaves to others.

### 2.0.1 The parts that a script fills

Only these four parts are filled by a script. Each carries `data-fills` with the name in the table and
`role="status"` on its first line. The words are exact. `{0}` and `{1}` are filled by the script.

| `data-fills` | Page | State | The visitor reads |
|---|---|---|---|
| `find` | `/search/` | an answer | "{0} names for “{1}”", or "One name for “{1}”", then the rows |
| `find` | `/search/` | an empty answer | "No name here matches “{0}”. Try fewer letters, or another spelling." |
| `find` | `/search/` | the service away | "The list of names did not load. Every place is in the list from A to Z." |
| `find-texts` | `/search/` | an answer | "In the texts of the museum", then the passages |
| `find-texts` | `/search/` | an empty answer | "No text of the museum uses these words." |
| `find-texts` | `/search/` | the service away | "The texts did not load. The names above are complete." |
| `map` | `/map/` | an answer | "{0} points in the direction {1}. Choose a point to read its name." |
| `map` | `/map/` | an empty answer | "No point is held for this direction in this ring." |
| `map` | `/map/` | the service away | "The map did not load. The list below holds the same places." |
| `meeting` | `/meeting/` | an answer | "“{0}” and “{1}” meet in these steps.", then the steps |
| `meeting` | `/meeting/` | an empty answer | "These two are not tied in this museum's records." |
| `meeting` | `/meeting/` | the service away | See the two sentences below |

- `meeting`, the service away: "The connections service is resting. Everything on this page is complete without it."
- `find`, the service away: the words "the list from A to Z" are a link to `/by-name/place/`.
- `find-texts`, the service away, when the names have not loaded either: only the sentence of `find` is shown.
- Before a question is asked, each part holds one sentence in the HTML. `find`: "Type a name to begin."
  `find-texts`: empty and hidden. `map`: "The map is loading. The list below holds the same places." `meeting`:
  "Choose two names to begin."
- The theme switch is not filled by a script. It stands hidden in the HTML, and the script of the theme shows it.

### 2.1 The coil (home)

- **Address:** `/`. **Family:** `home`.
- **For:** choosing a ring, or finding a town or a village.
- **Blocks:**
  1. The black band with the header.
  2. The title "The Confluence" and the sentence "Two Niles meet at Khartoum. Start there, and go in any
     direction: each has a history of its own."
  3. The field "Look for a name", with the button "Find". It is a form that sends `q` to `/search/`. On
     this page the field stands here and not in the header.
  4. The coil: the heading "The rings, from the first people outwards", the drawing, and the ordered list of rings.
     Each entry has its name as a link, its years, one picture, one sentence, and "<n> records".
  5. "The five directions": five links of equal size in the order north, east, the land between the Niles, south,
     west, each with one sentence.
  6. "Small coils": up to three links, when the museum has any. Without any, the block is not written.
- **Data:** `store.chapters` with `chapterView` for the years, the total and the record of each ring; `store.areas`
  with `areaView`; `figure()` for the pictures; `store.stories`.
- **Fields:** of each ring: `label`, `start`, `end`, `desc`, `img`. The picture of a ring is the lead picture of its
  `period` record. It must be a picture of an object or a building whose own record has no frame and no caution
  flag. A ring without such a picture stands without one.
- **Without scripts:** complete. The drawing is SVG and CSS made by the build. It has `aria-hidden="true"`; the list
  is the content. For a pointer, each drawn ring is also a link, with `tabindex="-1"`, so that the keys and a remote
  reach each ring once, in the list.
- **Filled by a script:** nothing.
- **Title and description:** "The Confluence"; the tagline of `museum.json`.
- **Card:** the museum's text card.

### 2.2 All rings

- **Address:** `/ring/`. **Family:** `rings`. Landing page of the header word **Rings**.
- **For:** reading the order of time in words, and going to a ring from an event.
- **Blocks:**
  1. The title "Rings" and the sentence "Time begins in the middle of the coil and winds outwards. A ring is as
     thick as the others; it does not claim a length."
  2. For each ring, from the first outwards: its name as a link, its true years in words, one sentence, up to five
     events and states with their dates, and "All <n> records of this ring".
  3. Where two rings stand at one time in different directions, the sentence of both rings that says so.
  4. "The three ways": one sentence each on what **Outward**, **Inward** and **Round** do.
  5. The way on: "All directions".
- **Data:** `timelineView(store, { classes: ['event', 'state'], most: 5 })`, `chapterYears`.
- **Fields:** `label`, `desc`, `start`, `end`, and `x.beside` on a `period` record: the ids of the rings that stand
  at the same time.
- **Title and description:** "Rings"; the sentence of block 1.

### 2.3 A ring

- **Address:** `/ring/<ring>/`. **Family:** `ring`. **Class:** `period`.
- **For:** one age: what stood in each of the directions.
- **Blocks:**
  1. The ring line, with this ring's arc drawn darker than the others.
  2. The title, the years, and one sentence. If another ring stands at the same time: "At the same time, in another
     direction: <ring>."
  3. One picture, under the same rule as on the home page.
  4. The opening text of the ring, when it is written, with its source numbers.
  5. "In each direction": five panels of equal size, in the order north, east, the land between the Niles, south,
     west. Each has the direction's name, "<n> records", up to three rows, and the link "Toward the <direction> in
     this ring".
  6. "States of this ring", "People of this ring", "Things of this ring", "Events of this ring" and the other
     classes: up to twelve rows each, then "All <n>", which leads to `/ring/<ring>/<class>/`.
  7. "Small coils of this ring", when there are any.
  8. The sources, when the ring has a text, and how to cite the page.
  9. The ways on: **Outward** (the next ring), **Inward** (the ring before), and "Round: begin in the north".
- **Data:** `chapterView(store, chapter)`; for the panels `crossingView(store, area, chapter, { most: 1 })`, from
  which the template takes the first three rows; `sourceLine()`, `cites()`.
- **Fields:** `label`, `start`, `end`, `desc`, `img`, `x.beside`, the account in `content/en/period/<ring>.md`.
- **Empty panel:** "The museum holds no record for this direction in this ring yet."
- **The first and the last ring:** in place of **Inward** at the first ring, "This is the first ring." In place
  of **Outward** at the rim, "This is the outermost ring."
- **Rings whose subject is under a frame** (the rings from Turkish and Egyptian rule outwards): the page keeps the
  museum's usual dress and has an opening text like every other ring, of 300 to 600 words. The text uses the neutral
  words of the frames: who ruled, from where, and what changed on the land. It links to the framed pages for what is
  contested, and gives no account of its own on that. Two readers read it before it is public.
- **Title and description:** the ring's name; its `desc`.

### 2.4 A ring in one direction

- **Address:** `/ring/<ring>/<direction>/`. **Family:** `turn`.
- **For:** the signature step **Round**: the same age, in the next direction.
- **Blocks:**
  1. The ring line with ring and direction.
  2. The title "<ring>: toward the <direction>", and the years of the ring.
  3. **Round:** two links side by side: "Round: to the <next direction>" (clockwise) and "Round the other way: to
     the <direction before>".
  4. The places of this ring here, then states, people, monuments, things, events, works and the rest: up to twelve
     rows each, then "All <n>", which leads to `/ring/<ring>/<direction>/<class>/`.
  5. For the south in the ring of the Republic: "South Sudan became independent on 9 July 2011. This museum tells
     its history to that day and no further."
  6. The ways on: the two **Round** links again, then **Outward** and **Inward**: the next and the earlier ring in
     the same direction.
- **Data:** `crossingView(store, area, chapter)`. The next direction is the next entry of `store.areas`; after the
  last comes the first.
- **Fields:** the `chapter` and the `area` that the build gives each record.
- **Empty page:** the page is written for every ring and every direction, so that **Round** never breaks. Block 4 is
  then the sentence "The museum holds no record for this direction in this ring yet."
- **Without scripts:** complete. **Round** is a plain link. The turn of the ring is a transition of the style sheet,
  and is absent with reduced motion.
- **Title and description:** "<ring>: toward the <direction>"; "What the museum holds of <ring> toward the
  <direction>."

### 2.5 All directions

- **Address:** `/toward/`. **Family:** `directions`. Landing page of the header word **Directions**.
- **Blocks:**
  1. The title "Directions" and the sentence "The visitor starts where two Niles meet. Each direction opens from its
     own chief place."
  2. A drawing of the land in five parts, all with the same line and the same ground, hidden from a screen reader.
  3. Five panels of equal size, clockwise from the north: the name, its chief place, one sentence on its land,
     "<n> places", and up to five places.
  4. The link "All directions on the map" to `/map/`.
  5. The way on: "Round: begin in the north".
- **Data:** `areaView` for each entry of `store.areas`.
- **Fields:** `label`, `desc` and `x.chief_place` of the `area` records.
- **Title and description:** "Directions"; the sentence of block 1.

### 2.6 A direction

- **Address:** `/toward/<direction>/`. **Family:** `direction`. **Class:** `area`.
- **For:** one direction: its land, its peoples and languages, its places, ring by ring.
- **It opens from its own chief place** and not from Khartoum. The chief place of each direction is set in
  `schema/areas.json`, with a source, when the first import is in.
- **Blocks:**
  1. The ring line with the direction only.
  2. The title, for example "Toward the north" or "Toward the land between the Niles", one sentence on the land, and
     "Begin at <chief place>" as a link.
  3. A picture of the land or of a building, when the record has an open one.
  4. The account of the land, when it is written.
  5. "Ring by ring": every ring in order with its years and "<n> records", each a link to
     `/ring/<ring>/<direction>/`. A ring with none is named without a link.
  6. "Peoples of this direction", in alphabetical order.
  7. "Languages of this direction", in alphabetical order.
  8. "Places": the states and localities first, then the best-known places, then "All <n>".
  9. "From here, kept elsewhere": holders with the number of objects from this direction that each one keeps.
  10. The note on a contested land, where this direction holds one (section 2.30).
  11. For the south, the sentence on 9 July 2011 of type 4.
  12. The sources, and how to cite the page.
  13. The ways on: "Round: to the <next direction>" and "Round the other way: to the <direction before>".
- **Data:** `areaView(store, area)` for `chapters`, `units` and `groups`. The template counts block 9 from the
  `held_by` edges of the objects in the group.
- **Fields:** `label`, `desc`, `img`, the account in `content/en/area/<direction>.md`, `x.neighbours` for lands over
  the border.
- **Title and description:** "Toward the <direction>"; its `desc`.

### 2.7 People

- **Address:** `/people/`. **Family:** `people`. Landing page of the header word **People**.
- **Blocks:**
  1. The title "People" and the sentence "The peoples of the land, and persons who lived in it."
  2. "Peoples of the land": every record of the class `group` with the kind `people` or `religious-community`, in
     alphabetical order. Every row has the same form and the same space.
  3. "Persons, ring by ring": for each ring, up to six persons and "All <n>", which leads to `/ring/<ring>/person/`.
  4. "Rulers": up to twelve persons with the edge `ruler_of`, in the order of time, with their state.
  5. "Orders, schools and other groups": links to their kinds.
  6. The ways on: "All persons by name", "All groups by name".
- **Data:** `listView` over `store.byClass`; `timelineView(store, { classes: ['person'], most: 6 })`; `rowOf`.
- **Pictures:** a row may have a small picture through `thumb()`. A row of a people has none, so that no person
  stands for a people.
- **Title and description:** "People"; the sentence of block 1.

### 2.8 Things

- **Address:** `/things/`. **Family:** `things`. Landing page of the header word **Things**.
- **Blocks:**
  1. The title "Things" and the sentence "What was made or found here, and where it is kept."
  2. "Things, direction by direction": five panels of equal size, each with up to four objects shown whole.
  3. "Where they are kept": the holders, with the city and "<n> things from this land". Holders in Sudan and holders
     abroad stand under two headings of the same size.
  4. "Kinds of things": links to the lists by kind.
  5. "Writings": links to the works and to the inscriptions.
  6. The ways on: "All things by name", "All museums and libraries".
- **Data:** `areaView` groups of the class `object`; `connections` of each holder; `thumb()`.
- **Title and description:** "Things"; the sentence of block 1.

### 2.9 Languages

- **Address:** `/language/`. **Family:** `languages`. Landing page of the header word **Languages**.
- **Blocks:**
  1. The title "Languages" and the sentence "The languages of the land, and how each one was and is written."
  2. "Languages of the old writings": each with one name in its own script, in the order of time.
  3. "Languages spoken now": in alphabetical order, each with its name in the alphabet that its writers use.
  4. "Scripts": links to the subjects of the kind `script`.
  5. The way on: "All directions", because a language belongs to a land.
- **Data:** the records of `topic` with the kind `language`; `name()` for every form.
- **Fields:** `names[]` with `lang` and `type: native`, `start`, `end`, and the edge `related_to` to its directions'
  peoples.
- **Title and description:** "Languages"; the sentence of block 1.

### 2.10 A language

- **Address:** `/language/<language>/`. **Family:** `language`. **Class:** `topic`, kind `language`.
- **Blocks:**
  1. The ring line, where the language has a ring; otherwise its direction alone.
  2. The title, with the language's own name round the rim.
  3. One sentence. For Meroitic also: "Meroitic can be read aloud but is not yet understood."
  4. "How it is written": the letters or signs as text, each script with its name.
  5. The account, with its source numbers.
  6. "Who speaks it" or "Who wrote it": peoples and persons.
  7. "Things and works in this language".
  8. Names, dates and identifiers.
  9. The sources, and how to cite the page.
  10. The three ways.
- **Data:** `recordView`, with `names`, `forms`, `groups`, `account`.
- **Card:** the text card, because the subject is a script and not a picture.
- **Title and description:** the label; `description`.

### 2.11 A place

- **Address:** `/place/<slug>/`. **Family:** `place`.
- **For:** a town, a village, a site, a cataract. This is the page that most visitors reach first.
- **Blocks:**
  1. The ring line. Below it, "In <locality>, <state>" from the places that hold this one.
  2. The heading panel: the kind, the name, and the names in other scripts round its rim.
  3. **From here,** the line of direction and nearest neighbour (section 2.11.1).
  4. One sentence, and the account when it is written.
  5. The lead picture.
  6. "Ring by ring" (`#ring-by-ring`): the states, events, persons, works and things tied to this place, each under
     the ring it belongs to, from the first ring outwards. Rings without a record are named once: "No record of this
     place is held for: <rings>."
  7. "From here, kept elsewhere": each object with the line "In the care of <holder>, <city>."
  8. "Monuments here", and "Places in it" with the units of government first.
  9. "Peoples and languages here".
  10. "Near here": up to eight places and monuments within 50 km, each with its distance.
  11. "At a glance": position, facts, names in every form, the small drawing of where it lies, and the link "This
      direction on the map" to `/map/#direction-<direction>`.
  12. "In the library": books that print the name.
  13. More pictures.
  14. Identifiers and credits.
  15. "Sources, and how to cite this page".
  16. The three ways.
- **Data:** `recordView(store, r, { classIndex, near: { km: 50, most: 8 } })`. Block 6 takes the records of `groups`
  and orders them by the `chapter` of each. Block 7 takes the groups of `found_at`, `made_in` and `minted_at`. Block
  8 takes the groups of `located_in` and `part_of`. `nearOf` gives block 10.
- **Fields:** `label`, `kind`, `names[]`, `desc`, `geo`, `geop`, `rel`, `facts`, `img`, `ext`, `src`.
- **A place in the south beyond the border of 2011:** after block 3, the sentence on 9 July 2011 of type 4. No fact
  after that day stands on the page.
- **A contested place** (the Hala'ib Triangle, Bir Tawil, al-Fashaga, Abyei): the page is a quiet page (type 24).
- **Empty blocks** are not written. A place with a position and a name only has blocks 1, 2, 3, 10, 11, 14, 15 and
  16.
- **Title and description:** `fullTitle`; `description`.
- **Card:** a picture card, unless the record has a flag or a frame.

#### 2.11.1 The words of "From here"

The line has two halves, each on one of the two colours of the Niles: the direction, and the nearest neighbour. The
words are whole without the colours. No place is measured from Khartoum or from the meeting of the Niles.

| The data | The line |
|---|---|
| An exact position | "Direction: <direction>. Nearest place: <place>, <n> km, <bearing>." |
| A rough position, or the middle of a unit | "Direction: <direction>. Nearest place: <place>, about <n> km, <bearing>." |
| A position in doubt | "Direction: <direction>. The sources do not agree on where this place stands, so no distance is given." |
| No position | "Direction: <direction>. No source gives the position of this place." |

- The nearest place is the nearest town or village with a page and a sure position, whatever its size or rank, and
  however far it is. The distance is `distance()` of the kit between the two positions, rounded to 1 km. One
  that rounds to 0 reads "less than 1 km".
- The bearing goes from this place to its neighbour. It is one of eight: north, north-east, east, south-east, south,
  south-west, west, north-west. The museum's `derive()` computes it.
- The words "computed from the positions" stand beside the line, with the source number of the position.

### 2.12 A monument or a site

- **Address:** `/monument/<slug>/`. **Family:** `monument`.
- **Blocks:** those of a place, with these differences. Block 3 stays. Block 6 is "Ring by ring" with who built it,
  who changed it and what happened there. Block 8 is "What was found here". Between blocks 5 and 6 stands "What
  stands there": the state of the building with the date of the source that says so.
- **Data and fields:** as for a place, with the edges `built`, `commissioned_by`, `designed_by`, `dedicated_to`,
  `found_at`.
- **Pictures:** a wall painting follows the rule of review in 2.0. While the review is open, the page reads "The
  picture is not shown here. It waits until a person has looked at it."
- **Title, description, card:** as for a place.

### 2.13 A road or a crossing

- **Address:** `/route/<slug>/`. **Family:** `route`.
- **Blocks:** the ring line; the heading panel; one sentence and the account; "The stops, in order", each a link
  with its direction and its distance from the stop before; the lead picture; "Travellers on it"; "At a glance"; the
  sources and how to cite; the three ways.
- **Data:** `recordView`, with `stops`. **Fields:** `stops[]`, `rel` with `on_route`.
- **A road over the border:** a stop in another land has its name and its land. It is a link only when this museum
  has a page for it, or when a sister that is its home is live.

### 2.14 A person

- **Address:** `/person/<slug>/`. **Family:** `person`.
- **Blocks:**
  1. The ring line.
  2. The heading panel: the kind, the name, the names in other scripts round its rim.
  3. The years of birth and death, with the Hijri years beside them, and one sentence. For a person from elsewhere,
     the line that ties them to the land.
  4. The lead picture, or nothing.
  5. The account.
  6. "Offices", with their years as the source gives them.
  7. "Family", "Teachers and students".
  8. "Places in this life", each with its ring.
  9. "Works" and "Things".
  10. "At a glance", "In the library", identifiers.
  11. "Sources, and how to cite this page".
  12. The three ways.
- **Data:** `recordView`, `honorific()` on the account, `hijri()`.
- **Pictures:** a person who carries `no-depiction` has no picture, no small picture and no picture card. A coin or
  a statue made in the lifetime of a ruler of Kush may be the lead picture, and its caption says what it is.
- **A private living person** is named only where a published source names them in that role.
- **Kept by islam.museum:** a person of the Islamic era who is held there has the line "Kept by islam.museum" with
  its link under block 3.

### 2.15 A people, a group or an institution

- **Address:** `/group/<slug>/`. **Family:** `group`; a people or a faith has the family `accounts` (type 25).
- **Blocks of a group that is no people and no faith** (an order, a school, a body): the ring line; the heading
  panel; one sentence and the account; "Founded", "Persons", "Places"; the picture; "At a glance"; the sources and
  how to cite; the three ways.
- **Data:** `recordView`. **Fields:** `founded_by`, `founded_in`, `member_of`, `of_people`, `seat_at`.
- **The hard block:** an armed group that the frames leave unnamed has no record and so no page. The lookup finds
  nothing under its name and gives no hint.

### 2.16 A state or a dynasty

- **Address:** `/state/<slug>/`. **Family:** `state`.
- **Blocks:** the ring line; the heading panel; the years and one sentence; the account; the lead picture; "Seats",
  each with its direction; "Rulers, in order"; "Events"; "What it left": monuments, things, works; "Before it" and
  "After it" (`successor_of`); "At a glance"; the sources and how to cite; the three ways.
- **Data:** `recordView`. **Fields:** `ruler_of`, `capital_of`, `seat_at`, `successor_of`, `under_state`.
- **A state whose home is another museum:** the page is short. It has the years and one paragraph on what the state
  did on this land. Then, if the home is live, the line "The full account of this subject is kept by <home>." with
  the link from `home` of `recordView`. If the home is not live, there is no such line.
- **Two rings at one time:** the page of a state that lasted into a second ring names both. The record states its
  ring itself.

### 2.17 An event

- **Address:** `/event/<slug>/`. **Family:** `event`; most events of the later rings are quiet pages (type 24).
- **Blocks:** the ring line; the heading panel with the date in every calendar of the source; one sentence; "Where",
  with the direction; the account; the picture; "Who took part"; "What came before and after"; "At a glance"; the
  sources and how to cite; the three ways.
- **Data:** `recordView`, `hijri()`. **Fields:** `start`, `end`, `occurred_at`, `had_participant`, `party_to`,
  `follows`.
- **The kind of an event** is printed only when its word is one that the museum's own voice may use. Where the kind
  of the record is a word that carries a judgment, the page prints "Event".

### 2.18 An object

- **Address:** `/object/<slug>/`. **Family:** `object`.
- **Blocks:**
  1. The ring line.
  2. The heading panel: the kind, the title, and any name on the object in its own script round the rim.
  3. "In the care of <holder>, <city>." with the holder's number, and the find-spot as a link with its direction.
  4. The picture, whole, with its credit and licence.
  5. One sentence and the account.
  6. "What is written on it": the text in its script, its reading in Latin letters, and its meaning where a source
     gives one. For Meroitic, the sentence of type 10.
  7. "How it came to its holder": the holder's own statement, labelled as such.
  8. "Made of", "Made in", "Shows", "Like it".
  9. More pictures.
  10. "At a glance" and identifiers.
  11. "Sources, and how to cite this page".
  12. The three ways.
- **Data:** `recordView`, with `kept`, `pictures`, `groups`; `figure()`, `credit()`, `captionLicence()`.
- **Fields:** `found_at`, `made_in`, `held_by`, `made_of`, `depicts`, `facts` with the number and the size, `img`.
- **When the holder is in Sudan:** "In the care of <holder>, <city>." stays the same. If a source says that the
  object was lost or taken, the line is "<what the holder or the UN source states>, <date>."
- **When the find-spot is not known:** "The holder does not say where it was found. In the care of <holder>, <city>."
- **An object with human remains** has no picture, and none behind a notice. Block 4 reads "This museum shows no
  picture of human remains." The account tells them in words. The card is the text card.
- **An object with a figure that is not shown:** the notice of `figure()` stands in block 4. The card is the text
  card.
- **An object under a frame** (the gold of Queen Amanishakheto, the finds of Kerma, the wall paintings of Faras) is
  a page of type 25.

### 2.19 A work

- **Address:** `/work/<slug>/`. **Family:** `work`.
- **Blocks:** the ring line; the heading panel with the title in its own script; who wrote it and when; one sentence
  and the account; "A passage", only when its text is free of rights; "Copies and where they are kept"; "Who and
  what it speaks of"; the picture of a page or a copy; "At a glance"; the sources and how to cite; the three ways.
- **Data:** `recordView`. **Fields:** `author_of`, `written_by`, `about`, `held_by`.

### 2.20 A subject

- **Address:** `/topic/<slug>/`. **Family:** `topic`.
- **Blocks:** the ring line, where the subject has a ring; the heading panel; one sentence and the account;
  "Examples", ring by ring; "Where", direction by direction; the picture; "At a glance"; the sources and how to
  cite; the three ways.
- **Data:** `recordView`. **Fields:** `example_of`, `related_to`, `about`.
- A subject of the kind `script` has the block "Things written in it", and links to its languages.

### 2.21 A museum or a library

- **Address:** `/holder/<slug>/`. **Family:** `holder`.
- **For:** a holder in Sudan or abroad, and what it holds from this land.
- **Blocks:**
  1. The heading panel: the kind, the name, the city and the land. A holder abroad has no ring line; a holder in
     Sudan has its direction there.
  2. One sentence, with the number that this museum lists: "This museum lists <n> things from this land that
     <holder> keeps."
  3. "What it holds from this land": five parts, clockwise from the north. Each part has its number, up to twelve
     things shown whole, and "All <n>". Things without a known find-spot stand in a sixth part, "Find-spot not
     stated".
  4. "How these things came to it": the holder's own statement, dated and labelled. Where the frames give an
     official position of Sudan on the matter, a link to the page of that matter.
  5. "Things given back or asked for", from the sources, when there are any.
  6. "How to see them": the link to the holder's own catalogue.
  7. The sources and how to cite.
  8. The ways on: "All museums and libraries", "Things".
- **Data:** `recordView`; `connections` for the group of `held_by`; `listView` for the rest at
  `/holder/<slug>/<connection>/`; `thumb()`.
- **Fields:** `held_by` from the objects, `found_at` of each object, `geo`, `ext`, `facts` with the website.
- **Words:** the page never writes "discovered", "saved" or "gift" in the museum's own voice.
- **Card:** the text card.

### 2.22 A source

- **Address:** `/source/<slug>/`. **Family:** `source`.
- **Blocks:** the kind and the title; who made it and when; "What this museum takes from it": one sentence and the
  number of records that name it; its licence, with the link; its own address; the day on which it was read, as the
  record states it; "Records that rest on it", up to twelve and then "All <n>"; how to cite the source itself; the
  way on "Sources and licences".
- **Data:** `recordView` with the licence row of `facts`; the number of records is counted from `src[]` in the
  museum's `derive()`.
- **Card:** the text card.

### 2.23 A small coil

- **Address:** `/story/<slug>/`. **Family:** `story`.
- **For:** a told subject. This is the exhibit in the form of this museum: it starts in the middle and winds outwards,
  turn by turn.
- **Blocks:**
  1. The words "A small coil", the title, and one line.
  2. A small drawing of its turns, hidden from a screen reader, and "The turns", an ordered list of links.
  3. The opening text: the middle of the coil.
  4. Each turn: its number, its title, its ring and its direction as links, one picture, its text, and where it
     needs them its labelled accounts. Each turn ends with "Outward: <the title of the next turn>" and "Inward: <the
     title before>".
  5. "Records of this small coil": every record that the turns name.
  6. The line that says who wrote it and on which day, from the text's own front part.
  7. The sources and how to cite.
  8. The ways on: the ring of its last turn, its direction, and "All small coils".
- **Data:** `store.stories` (`parseStory`: `intro`, `parts`, `views`, `see`), `figure()`, `cites()`, `sourceRows()`.
- **Fields:** the front part (`title`, `kind`, `line`, `by`, `written`), and for each turn `picture`, `place`,
  `period`, `see`.
- **Without scripts:** complete. **Outward** and **Inward** are links to the parts of the page (`#s-<n>`).
- **On a projector or a TV** each turn is at least as high as the screen, so one press of **Outward** shows one
  turn.
- **A small coil on a painful subject** is a quiet page and follows type 24 in full: it has no drawing of turns.
- **Title and description:** its title; its `line`. **Card:** as for a record.

### 2.24 A quiet page

- **Address:** the address of its record, `/<class>/<slug>/`. **Family:** `quiet`. The `<body>` carries
  `data-tone="quiet"`.
- **Which records:** every record whose frame has the kind A, B or C, alone or with another kind. This covers the
  slave trade, the wars in the south, Darfur, the war in Sudan since 15 April 2023, and the other rows of those
  kinds in the frames.
- **What is absent:** the black band, plum, arcs, the rim, the coil, the motion of the ring, a picture as
  decoration, and the three ways. Links are underlined and have the colour of the text. The header stands on the
  plain ground.
- **Blocks:**
  1. The ring line in words, without its drawing.
  2. The title in the museum's own words, the date, one plain sentence, and the link "How to cite this page".
  3. "What the sources agree on": dated facts and counted figures. Each figure has who counted it, when, the
     document, and the range where counts differ. Names, position and places tied to the event stand here as plain
     rows. The sources of the block stand directly under it.
  4. The sentence "The order of these accounts is fixed and says nothing about their weight."
  5. The accounts, in the order that the row of the frames gives. Each is one block: its label as a heading, its
     text, and its sources directly under it. All blocks have the same width, type and ground.
  6. The tension cards, from section 5 of the frames, each with its question, "What is agreed", "What is open", and
     its readings with label and sources. No reading is marked as right.
  7. "The words that people use": each word that the frame leaves to others, who uses it, and the source.
  8. The way out: "A calmer page: <direction>", a link to `/toward/<direction>/` of the record. A record without a
     direction links to `/toward/`.
- **Data:** `recordView` for the facts, names, position and groups; `sourceRows()` and `sourceLine()` for the
  sources; `tensionView` for the cards; `schema/perspectives.json` for the labels.
- **Sources in several blocks:** a source keeps one number on the page. The row with the anchor `#src-<n>` stands in
  the first block that uses it. A later block that uses it again has the row "Source <n>, above" as a link.
- **Fields:** `x.frame` (the row of the frames that binds the record), `desc`, `start`, `end`, `rel`, `src`, and the
  accounts in `content/en/<class>/<slug>.md`, each opened by its label.
- **Pictures:** a map, a document, a memorial, a building or a published list of names may stand in block 3, one at
  most, with its source. Nothing else may.
- **Words:** the title and the text use only the column "The museum's own words" of the frame for the subject. The
  page writes "an armed group" or "armed movements of Darfur" where the frames do, names the Rapid Support Forces as
  section 4 of the frames does, and names nobody whom the frames leave unnamed. A page on an agreement names its
  signatories, as section 3 of the frames says.
- **Acts of both sides.** On the war since April 2023 the page tells the acts of both the army and the Rapid Support
  Forces, as the UN fact-finding mission found them, with the acts of each named. Air strikes of the army stand with
  place, date and count, as the acts of the Rapid Support Forces do.
- **On a page that writes "an armed group",** a link to `/about/names/`, where the public sentence of the frames
  stands.
- **When the page exists:** only after a second reader has read it, and its line in `content/reviews/pages.json` says
  who and when. The reader is an AI model with no part in writing the page, and the page says so. The founder decided
  the sentences of section 4 of the frames on 26 December 2026, and the pages that it covers use them. Until a page
  has its second reader, the record has no page and no row.
- **Title and description:** its title; its own `desc`, which is required. **Card:** always the text card.

### 2.25 A page with labelled accounts

- **Address:** the address of its record. **Family:** `accounts`.
- **Which records:** every record whose frame has only the kinds D, E, F or G: a people or a faith, the kings of
  Kush who also ruled Egypt, the baqt, the coming of Christianity and of Islam, and collections.
- **Dress:** the museum's usual dress, with the black band, the rim and the three ways. Its matter is told in more
  than one way, and that alone is no reason for the quiet dress.
- **Blocks:**
  1. The ring line and the heading panel, as on the page of its class.
  2. The picture, under the rules of 2.0. A page about a people has no portrait as its lead picture.
  3. "What the sources agree on", with its sources under it. For the kind D it holds plain facts that nobody disputes,
     and the community's own account is the first of the accounts after it.
  4. The sentence "The order of these accounts is fixed and says nothing about their weight."
  5. The accounts in the order of the frame, each with its label and its sources under it. For a people: the
     community's own account, then the academic account beside it. For a collection: the holder's statement in the
     agreed core; then the academic account, the official position of Sudan, the accounts of communities.
  6. The tension cards, where the frames have one.
  7. "The words that people use".
  8. The other blocks of the page of its class, from "At a glance" on.
  9. The three ways.
- **Data, fields and the second reader:** as for a quiet page. **Card:** always the text card.
- **A people:** the title is the name that the community uses for itself. Block 8 has "Languages", "Places" and
  "Persons". A painful event is one linked row there. Where a live sister has a page on the same people, the line
  "The same people, told by <museum>" stands in block 8. A people of the south has the sentence on 9 July 2011 of
  type 4.
- **Side by side:** from 1024 px of width, the two accounts of a people stand in two equal columns, with the
  community's own account first in the order of reading. On narrower screens they stand one under the other.

### 2.26 A long list below a page

- **Address:** `/ring/<ring>/<class>/`, `/ring/<ring>/<direction>/<class>/`, `/toward/<direction>/<class>/`,
  `/<class>/<slug>/<connection>/`. **Family:** `list`.
- **For:** everything that a page could show only in part.
- **Blocks:** the ring line; the title "<page>: <group>"; "<n> records"; the rows; the pages of the list, with "Next
  page", "Previous page" and the numbers; the link back to the page that it belongs to.
- **Data:** `listView` with `base`, and `rowOf` with `from` and `cert`.
- **Rows:** name, name in its script, kind, place or holder, date, doubt, and one sentence.
- **Empty list:** no such page is written.

### 2.27 Names from A to Z: the front pages

- **Address:** `/by-name/` and `/by-name/<class>/`. **Family:** `names`.
- **For:** finding every record without a script.
- **Blocks of `/by-name/`:** the title "All names"; for each class its plural as a link and "<n>"; the ways on "All
  rings" and "All directions".
- **Blocks of `/by-name/<class>/`:** the title, for example "Places from A to Z"; the letters, each with its number;
  "Best known"; the kinds of the class; the way on "All names".
- **Data:** `azView`. **Fields:** `sort`, `imp`, `kind`.
- **An empty class:** "The museum has no record of this kind yet."

### 2.28 Names from A to Z: a letter or a kind

- **Address:** `/by-name/<class>/<letter>/`, `/by-name/<class>/kind/<kind>/`. **Family:** `letter`.
- **Blocks:** the title; the letters; "<n> records"; the rows; the pages of the list; the way on: the next letter,
  and "All names".
- **Data:** `azView` and `listView`, with 100 rows on a page. Names that begin with a number or another sign stand
  under `0-9`.
- **A kind whose word carries a judgment** has no list of its own. Its records stand in the list of the class.

### 2.29 Find

- **Address:** `/search/`. **Family:** `search`. The page is called "Find" everywhere that a visitor can read.
- **Blocks:**
  1. The title "Find".
  2. The field "Look for a name", with the line "You can also type a person, a people, a thing or a museum
     number." and the button "Find".
  3. The part `find`: its status line, then the results. Each row has the name, the kind, the unit that holds it or
     the holder, and the ring.
  4. "Names that sound like it", when there are such names, with the sentence "One name can be written in Latin
     letters in many ways."
  5. The part `find-texts`.
  6. "All names, from A to Z": links to the list of each class, with the places first.
- **Data:** the names index and the text index that the build writes, read by the engine's `search-keys.js` and
  `search-text.js`. The links of block 6 come from `classIndex`.
- **Without scripts:** block 3 is replaced by "This lookup needs a script, and scripts are off in this browser. The
  lists below hold every name." Block 6 is complete.
- **Filled by a script:** `find` and `find-texts` (2.0.1). While a question is open, the space of the results is
  kept, so nothing moves.
- **Spellings that count as one.** This list is the content of `schema/search.json`:
  - Arabic with and without vowel marks; the forms of hamza and alif; ta marbuta and ha; alif maqsura and ya;
  - a name with and without its article, in Arabic letters and as "al-", "el-" or joined;
  - Latin letters with and without dots, macrons and other marks, and the scholars' letters ꜣ, ꜥ, ḫ, š and ḳ beside
    plain letters;
  - the letters of the living languages beside plain ones: ŋ and "ng", ɛ and "e", ɔ and "o", ɣ and "gh", ä and "a",
    ö and "o";
  - the common English spellings of one name, such as "Omdurman" and "Umm Durman", or "Meroe" and "Merowe". The last
    two are also two places, so each row says which place it is.

  The list grows from the names in the data. The thin slice proves it with a list of questions, each with the record
  that must answer it.
- **Two letters:** with fewer, `find` reads "Type two letters or more."
- **Title and description:** "Find"; the line of block 2.

### 2.30 The map

- **Address:** `/map/`. **Family:** `map`.
- **Blocks:**
  1. The title "The map" and the sentence "Every direction, with the same line and the same ground." The first view
     holds Sudan and the land of South Sudan, from 3° to 23.5° north and from 21.5° to 39° east (`map.frame` in
     `museum.json`), because the museum tells the history of the south to 9 July 2011.
  2. The part `map`: the moving map with buttons for nearer, farther and the four sides, and two choices: the
     direction and the ring.
  3. The notes on contested land (below), always shown, also when the map does not load.
  4. The list: for each direction a heading (`#direction-north` and so on), its small drawing, its best-known
     places, and "All <n>".
  5. The source, the date and the licence of the ground of the map and of every line on it.
  6. The ways on: "All directions", "All rings".
- **Data:** the engine's map part and its tiles; `areaView` for block 4; `position` for the points.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. The order of the map says how the points are
  cut into files. No file is above 100 KB. The files hold only records with a sure position, and none that `no_points`
  of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Without scripts:** block 2 holds the still map, without buttons and without choices. Blocks 3 and 4 follow it.
- **Filled by a script:** `map` (2.0.1).
- **Contested land.** No map draws a border line (decision E30 of the engine). Every map that reaches the place
  carries the note under it:
  - "The Hala'ib Triangle, which Egypt administers and Sudan claims." The page on the land tells both lines in words:
    that of the agreement of 1899 and the administrative line of 1902.
  - "Abyei, whose final status has not been agreed."
  - For Bir Tawil and al-Fashaga the page tells the line of each official position in words, named as such.
- **The line of 2011.** No map shows the south as a part of today's Sudan. The page says under the map: "The map draws
  a net of degrees and no border, river or coast. The rivers and the coast wait for their sources. It reaches over the
  land of South Sudan, which became independent on 9 July 2011: this museum tells the history of that land to that day
  and no further." Once the map has rivers and coast, the first two sentences become "The map draws no border."
- **The small drawing on a record page** shows rivers, coast and one point, and no border. If its point lies in a
  contested land, the note stands under it.

### 2.31 Where two names meet

- **Address:** `/meeting/`. **Family:** `meeting`.
- **For:** the shortest way between two records, through what the sources state.
- **Blocks:**
  1. The title "Where two names meet" and the sentence "Choose two names. The museum looks for the shortest way
     between them in its records."
  2. Two fields, "The first name" and "The second name", and the button "Let them meet". Beside it: "The two names
     are sent to the museum's own service. Nothing else is."
  3. The part `meeting`: up to three ways. Each step says in words how two records are tied, and each record is a
     link.
  4. "How far this reaches": the number of records that the service covers, out of all.
  5. The way on: "All names".
- **Data:** the graph Worker's fixed question for the shortest paths, at most six steps. The numbers of block 4 come
  from `derived/graph-plan.json`.
- **Without scripts:** blocks 2 and 3 are not shown. In their place: "This page needs a script. Every record page
  shows what it is tied to, without one." and the link "All names".
- **Filled by a script:** `meeting` (2.0.1).
- **A record under a frame** can be a step. Its row has the words "A quiet page" or "Told in labelled accounts".
- **Title and description:** "Where two names meet"; the sentence of block 1.

### 2.32 The pages about the museum

- **Address:** `/about/` and the pages below it. **Family:** `about`. Each has a title, short parts with headings,
  and the ways on "All rings" and "All directions".

| Address | Title | What it holds, in order |
|---|---|---|
| `/about/` | About The Confluence | The idea; what the museum holds; how to write to the museum and report a mistake; the three ways to help; the emblem; the way to `/meeting/`; the other pages |
| `/about/method/` | Who built The Confluence, and how | Who built the museum, records, sources, what programs check, the second reader |
| `/about/names/` | Names, dates and words | Order of names, calendars, labels, the public sentence |
| `/about/sources/` | Sources and licences | Every source with its licence; the licence of the texts; pictures |
| `/about/data/` | Open data | The files, their size and their terms |
| `/about/api/` | Open API | the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp` |
| `/about/cite/` | How to cite | One example, the parts of a citation, the state of the museum |
| `/about/accessibility/` | Accessibility | What works, what does not yet, how to tell the museum |
| `/about/privacy/` | Privacy | No cookies, no accounts, what is kept on the device, letters and gifts, the host's script |
| `/about/colophon/` | Colophon | The coil and the tabaq, the typefaces, the engine, the family |
| `/about/volunteer/` | Volunteer | The rings that are not told yet, what else is missing, what one can bring, safety, how to start |
| `/about/donate/` | Donate | One river for all the museums, the seven ways to give, what a gift is and is not, help without money |

- **The emblem** stands large in the heading panel of `/about/`, `/about/volunteer/` and `/about/donate/`, beside the
  first sentence of the page.
- **The address for letters** is `sudan@islam.museum`. It stands on these three pages, on `/about/accessibility/` and on
  `/about/privacy/`. No other address is given.
- **`/about/volunteer/` reads what is missing** from the records: the rings without a page, the directions without a
  place, the languages. It asks nobody to go into danger, to take photographs where that is unsafe or forbidden, to dig,
  or to say where people are.
- **`/about/donate/` names** the ways to give of islam.museum (`site/templates/help.ts`; `tests/help.test.mjs` holds
  their addresses). It says that the money goes to the whole family, that no access is sold, and that a gift is not aid
  for people in Sudan.

- **The public sentence** stands on `/about/names/`, word for word: "This museum names an armed group of the modern
  period only if it became a government, an army or a legal party, or signed a published agreement with a state, and
  no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and
  to whom." No other sentence about it stands anywhere.
- **`/about/names/` also lists** the closed labels of `schema/perspectives.json`, each with one line on what it
  means.
- **`/about/privacy/` names** the script `/.webmcp/bridge.js`, which the host adds to each page, the names sent by
  `/meeting/`, and the word typed into the field, which stands after `#q=` in the address of `/search/` and never
  reaches a server.
- **`/about/method/` begins:** "AI agents built this museum under the direction of the founder of islam.museum." It
  says that the texts are written by AI models from named sources, that the second reader of a page is an AI model
  too, and what the programs cannot check.
- **Data:** `store.byClass`, `licenceOf`, `dataTermsLine`, `/data/index.json`, `derived/graph-plan.json`,
  `repositoryUrl()`.
- **Card:** the text card.

### 2.33 Nothing stands at this address

- **File:** `/404.html`, written by `ctx.notFound`, with `index: false`.
- **Blocks:** the title "Nothing stands at this address"; the sentence "The address may have a mistake in it, or the
  page never existed."; the field "Look for a name" with "Find"; the links "All rings", "All directions",
  "All names".
- **Without scripts:** complete. The page does not guess which page was meant.

## 3. Navigation

### 3.1 The header

The header stands in the black band. On a quiet page it stands on the plain ground, with the same words.

| Order | Words | Address |
|---|---|---|
| 1 | The Confluence | `/` |
| 2 | Rings | `/ring/` |
| 3 | Directions | `/toward/` |
| 4 | People | `/people/` |
| 5 | Things | `/things/` |
| 6 | Languages | `/language/` |
| 7 | Volunteer | `/about/volunteer/` |
| 8 | Shop | `https://shop.islam.museum/` |
| 9 | Donate | `/about/donate/` |
| 10 | the field "Look for a name", with "Find" | `/search/` |

- **The emblem** stands before the museum's name and belongs to the same link. It has no words of its own.
- **Volunteer, Shop, Donate** are a list of their own, "Help the museum", at the end of the line of the five words.

- The word of the part in which the page stands has `aria-current`: "page" on its landing page, and "true" below it.
  Rings, ring pages and events belong to **Rings**; directions, places, monuments and roads to **Directions**;
  persons, groups and states to **People**; objects, works, holders and subjects to **Things**.
- **On a phone** the first line of the header has the name and the link "Find" to `/search/` in place of the field.
  The five words follow, and the three ways to help stand on the line below them. The words wrap when the width or a
  large text size needs it. The
  band is as high as its lines need: it has no fixed height, and every target in it is at least 44 px high. There is
  no menu button.
- **On a low, wide phone** everything stands in one line, with "Find" as a link.
- **From 1024 px** everything stands in one line. The field has room from 1360 px; below that, "Find" is a link.
- The header is never fixed to the top of the screen.

### 3.2 The footer

First the emblem with the museum's name, a link to `/`. Then Volunteer, Shop and Donate. Then:

| Order | Words | Address |
|---|---|---|
| 1 | About The Confluence | `/about/` |
| 2 | Sources and licences | `/about/sources/` |
| 3 | Open data | `/about/data/` |
| 4 | Open API, put in by the engine | `/about/api/` |
| 5 | MCP for AI, put in by the engine | `/about/api/#mcp` |
| 6 | Where two names meet | `/meeting/` |
| 7 | islam.museum | the parent museum |
| 8 | the names of the sisters that are live | their addresses |
| 9 | the theme switch | none |
| 10 | one line: the licence of the texts and the terms of the data | none |

The other pages about the museum are reached from "About The Confluence". The links to the family come from
`family()`, which leaves out a sister that is not live.

### 3.3 The move words

| Word | Where it stands | What it does |
|---|---|---|
| **Outward** | ring; ring in one direction; record; turn of a small coil | the next in time |
| **Inward** | the same places | the one before in time |
| **Round** | ring in one direction; direction; record | the next direction, clockwise |
| **Round the other way** | ring in one direction; direction | the direction before |
| **From here** | place, monument | gives direction and nearest neighbour; it is a line, not a control |

- **A way to a quiet page** carries its notice in the link: "Outward: <record>. A quiet page."
- After the west comes the north. On `/ring/<ring>/<direction>/` the ring stays the same; on `/toward/<direction>/`
  there is no ring to keep.
- A move word is never used alone as a link. The link holds the word and its goal.
- The three ways stand once on a record page, at its end. On a ring in one direction, **Round** stands at the top
  and at the end.

### 3.4 The ring line: where the visitor is

The ring line is one line of text with a small drawing: the coil, with the arc of this page's ring drawn darker. The
text is: "Ring: <ring>. Direction: <direction>." Both are links. On a page below a ring or a direction, the page
above is the link and the line ends with the name of the list.

- It is a `<nav>` with the name "Where this page stands". The drawing is hidden from a screen reader.
- It is not a chain of folders. A record has a time and a direction, and the line gives both.
- A record without a ring has "Direction: <direction>." alone, and a record without a direction has "Ring: <ring>."
  alone. A record with neither has no line.
- On a place, a second line gives the units that hold it.

### 3.5 The skip link, the theme and the language

- **The skip link** "Go to the text" is the first thing that the Tab key reaches. It leads to `#main`.
- **The theme switch** stands in the footer of every page. It has two words: "Straw" for the light theme and "River
  night" for the dark one. Its name for a screen reader is "Theme: straw" or "Theme: river night". Without a choice,
  the page follows the device. The choice stays on the device.
- **The language switch** will stand in the header after the field, and on a phone at the end of the first line. The
  site is in English only, so nothing is shown there now, and no space is kept.

### 3.6 Links to sister museums

They stand in two places only: in the footer, and on the page of a shared subject or of a people that a sister also
tells. A sister that is not live has no link and no mention. Such a link has `rel="external"` and names the museum
in its words.

## 4. Names and titles

**The order of names on a record page:**

1. The English name of the record, as the title, once, in Latin letters with its diacritics.
2. Round the rim of the heading, the names in other scripts that a source gives, in this order: Egyptian
   hieroglyphs, Meroitic hieroglyphs, Meroitic cursive, Greek, Coptic, Old Nubian, Arabic. After them come the names
   in the alphabets of living languages.
3. In "At a glance", every form in a table: the form, the language, the type, who used it, and its source number.

- The rim is a line of text along the lower edge of the heading panel. It wraps when it is long. It is never a
  picture, and it is never set on a curve.
- Every form is written by `name()`, which marks its language and its direction and isolates it. `forms` of
  `recordView` gives the scripts that are not Latin. The template adds the forms of `names` with the type `native`
  for languages in Latin letters.
- **A name in Latin letters** is set in Charis SIL, the reading face, also in lists and in the header line of a
  page. **Arabic** is set in Harmattan. **Each ancient script** has its own Noto face. Andika sets only the museum's
  own words and figures.
- **The page of a people** has the name that the community uses for itself as its title.
- **The kings of Kush** have their Kushite names as titles.

**Dates:**

- Years are written with BCE and CE. A range has the word once: "<year> to <year> BCE". A date after the year 1 has
  "CE" only where a reader could be in doubt.
- From 622 CE on, the Hijri year stands beside the year, as `hijri()` writes it: "AH <year> (computed)". It is not
  computed for a century or a decade.
- Where a source gives a regnal year, its words stand beside the date, as the source gives them, and the computed
  year follows.
- "About", "before", "after" and the doubts of the source are part of the date, in lists too.
- The years of a ring come from `chapterYears`. The ring of the Republic reads "1956 to the present".
- No page writes a word that depends on the day of the build.

**Slugs:** lower-case Latin letters, digits and hyphens, made from the English name without its diacritics:
`old-dongola`, `makuria`. Articles are left out. Where two records of one class would have the same slug, each takes
the smallest addition that tells them apart: for a place its state, for a person the office or the century. A slug
never changes after the first deploy. If a name is corrected, the old address stays as an alias and leads to the new
one. A slug never holds a word that the frames leave to others.

**Titles** of the framed subjects use the frames' own words, for example "The war in Sudan since 15 April 2023" and
"The war in Darfur".

## 5. Each screen

One table for the home page, the record page (a place) and the ring page. "Phone, side" means 740 × 360 or 844 × 390
pixels.

| Screen | Page | What changes |
|---|---|---|
| Phone, upright (360 to 430) | Home | One column. The field, then the coil in small, then the list of rings |
| | Record | One column. The rim wraps. "From here" stands in two lines, one for each half |
| | Ring | The five panels stand one under the other, in clockwise order |
| Phone, side | Home | The coil stands left, as high as the screen; the list stands right |
| | Record | Name, ring line and "From here" fit in the first screen; the picture follows |
| | Ring | Panels in two columns; the ways on stand in one line |
| Tablet | Home | The coil above the list; the rings in two columns |
| | Record | One column of text; the pictures in two columns |
| | Ring | Panels in two columns; the fifth has the same size as the others |
| Laptop (from 1024) | Home | The coil stands beside the list and stays in view while the list scrolls |
| | Record | The text beside a column with the ring drawing and "At a glance" |
| | Ring | Five panels in one row where the width allows, else three and two |
| Large TV (1920 × 1080) | Home | Larger type. The list of rings in two columns with large targets |
| | Record | Larger type. The line of text keeps its measure; the picture stands beside it |
| | Ring | Five panels in one row; a thick focus ring, seen from three metres |
| Projector (1280 × 720) | Home | As on a laptop, with the running text one step larger; the coil and at least the first rings fit in one screen |
| | Record | As on a laptop; the title, "From here" and the sentence fit in one screen |
| | Ring | The title and all five panels' names fit in one screen |

- The order of the blocks is the same on every screen. Only their place side by side changes.
- No line of text is longer than the measure of `04-design-system.md`, also on a TV.
- Weak contrast: hairlines carry no meaning, and each panel has its name as text.

## 6. Figures the museum states about itself

No number is typed. Every number is written by `num()` from the data of the build. On the pages about the museum
each one stands in an element with `data-claim`.

| The visitor reads | It is read from |
|---|---|
| "<n> records", on `/about/` | the count of all records without `media`; `data-claim="records"` |
| "<n> places", and the same for each class | `store.byClass`; `data-claim="records:place"` and so on |
| "<n> collections of data", on `/about/sources/` | sources of kinds `dataset`, `museum-collection`; `data-sources` |
| "<n> small coils" | `store.stories`; `data-claim="stories"` |
| "The museum tells <n> so far", of the rings, on `/about/volunteer/` | the records of the class `period`; `data-claim="records:period"` |
| "<n> records", on a ring | `total` of `chapterView` |
| "<n> records", on a direction | `total` of `areaView` |
| "<n> records", on a ring in one direction | `total` of `crossingView` |
| "<n> things from this land", at a holder | the `held_by` edges that point to the holder |
| "<n> places", on a list by name | `total` of `azView` and `count` of each letter |
| "<n> km", on a place | `distance()` from its `geo` to that of its nearest neighbour |
| "<n> of <n> records", on `/meeting/` | `derived/graph-plan.json` |
| "<n> records rest on this source" | `src[]` of all records, counted in `derive()` |
| The size of a file, on `/about/data/` | `/data/index.json` |

A number is never written as praise. The museum gives no count of pyramids as a boast.

## 7. What waits for the material

| Open in the concept (section 11) | Page types that change |
|---|---|
| Where the line runs between two directions, place by place | 4, 5, 6, 11, 30: which direction a place has |
| The exact rings before Kerma and after Meroe | 1, 2, 3, 4: the number, names and slugs of rings |
| The chief place from which each direction opens | 5, 6 |
| Which living languages get a page at the start | 9, 10: the rows and the pages |
| The slice has no harvested picture | 1, 3, 11, 12, 14, 16, 17: they must stand well without one |

The founder decided the two questions of section 4 of the frames on 26 December 2026: the Rapid Support Forces are
named; the Islamist movement of 1989 is not. Page types 14, 15, 17 and 24 follow this, and nothing on any page says
that a name is left out, beyond the public sentence.

The thin slice builds these pages: `/`, `/ring/`, one ring, its five directions, `/toward/`, `/place/old-dongola/`,
`/state/makuria/`, one ruler, one monument, one event, `/search/`, `/map/`, `/meeting/`, the lists by name, the
pages about the museum and `/404.html`. The page "The baqt and the church of Old Dongola" is of type 25 and needs
its second reader first.

## 8. Choices made in this document

1. The order of the directions is clockwise: north, east, the land between the Niles, south, west. The order is one of
   reading and says nothing about weight. No direction is called the centre.
2. A ring in one direction has the address `/ring/<ring>/<direction>/`. The concept describes the page and gives no
   address.
3. **Round** goes from the west to the north, without an end.
4. The bearing in "From here" is one of eight and is computed from a place to its nearest neighbour. The direction of
   a place is one of five and comes from the gazetteer. No page measures a place from the meeting of the Niles.
5. The lists by name stand under `/by-name/`, the graph page is `/meeting/`, and the header field says "Look for a
   name". None of the three is taken by a sister.
6. A told exhibit is called "a small coil", and its parts are "turns".
7. The landing pages of People and Things stand at `/people/` and `/things/`, because each gathers several classes.
8. States stand under the header word People, and holders and subjects under Things, because the header has five
   words.
9. A language is a record of the class `topic` with the kind `language`.
10. The slugs of the rings are those of section 1.2.
11. The quiet dress goes to the frames of the kinds A, B and C. The kinds D, E, F and G keep the museum's usual
    dress with labelled accounts, so that the page of a people does not look like the page of a painful event. The
    concept names four quiet subjects; this rule covers them and the other frames of the same kinds.
12. For a people, the community's own account is the first of the accounts, as the frame says. Above it stands a short
    agreed core of plain facts that nobody disputes, as the engine asks of every page under a frame.
13. The way out of a quiet page leads to the page of its direction. The frames do not name a way out.
14. The rings under a frame keep their usual page, with an opening text of 300 to 600 words that two readers read. The
    accounts of what is contested stand on the framed pages.
15. The page of a contested land is a quiet page. No map draws a border line; the page tells both lines in words.
16. The rim is a straight line of text, because a curve would break the joining of Arabic letters and the wrapping
    on a phone.
17. "Near here" reaches 50 km and shows eight at most.
18. The field stands once on the home page, in the page and not in the header.
19. The kind of an event is not printed where its word carries a judgment.
20. Pages about the war name both sides, the army and the Rapid Support Forces, as the founder decided on 26 December
    2026, so they carry no explanation of an unnamed party.
21. The two themes are called "Straw" and "River night".

**Known gaps of the engine that these pages need closed:**

- A year in two overlapping rings goes to the shorter one, so a record states its ring itself with `in_period`.
- `cardOf` gives a `contested` record a picture card, so the template passes no card for such a record.

**Further needs that this document found:**

- No field of a record names its frame; this document uses `x.frame`.
- The small drawing of a position and the map part are described in the architecture document, but not in
  `site/kit/`.
- The browser check knows the services `search`, `texts` and `graph`; the three states of `map` need a fourth.
- `homeOf` makes the address of a sister's page from the record's id. Egypt has an engine of its own, so each link
  to it must be tested once.

## The trial gazetteer, 28 December 2026

The 18 states point to five directions. The disputed region of Abyei has its own record and the town has a separate entry. The region keeps its contested flag. The two readers checked the account against the award, its dissent, the constitutions, the Kadugli agreement and the United Nations report. The five readings stand in the work order’s proof table.

The trial has 534 places. Of these, 300 have a direction and 234 lack one. The report lists the reason for each gap. The trial includes places outside Sudan that other records name. The five percent limit remains open.
