# The Confluence: how visitors move

26 December 2026. This document says how each kind of visitor moves through sudan.islam.museum: where they arrive,
which controls they use and what they leave with. It follows from `01-concept.md`, which is the law, and from
`05-editorial-frames.md`. The page types, the addresses and the exact words of every state stand in
`03-information-architecture.md`. Where an example needs a place, it uses Old Dongola and the kingdom of Makuria,
the thin slice of the concept.

Signs used here: `<ring>` is the slug of a ring, `<direction>` is one of `north`, `east`, `between-the-niles`,
`south`, `west`, and `<n>` is a number that the build reads from the data.

## 1. Where visitors arrive

The museum has three doors. Each first screen answers one question: where am I on the coil, and which way can I go?

### 1.1 The home page, `/`

- The black band with the name "The Confluence", the words **Rings**, **Directions**, **People**, **Things**,
  **Languages**, and the field.
- One sentence: "Two Niles meet at Khartoum. Start there, and go in any direction: each has a history of its own."
- The field "Look for a name" with the button "Find".
- The coil: the rings from the first people, innermost, to the Republic at its rim. Each ring is a link with its
  name, its years and the number of records in it.

### 1.2 A record page, reached from a search engine

Most visitors arrive here and have never seen the coil. The first screen therefore holds, in this order:

- the ring line: "Ring: The Christian kingdoms: Nobadia, Makuria, Alwa. Direction: North." Both names are links;
- the name of the thing, and round the rim of the heading its names in other scripts, where a source gives them;
- on a place, the line **From here**: "Direction: North. Nearest place: <place>, <n> km, <bearing>.";
- one plain sentence that says what the thing is.

The visitor needs nothing from the home page to understand this page. The last block of the page offers **Outward**,
**Inward** and **Round**.

### 1.3 A link that someone shared

- The link shows a preview card: the picture of the record, or the museum's own text card. A record under a frame or
  with a caution flag always has the text card.
- The page opens as in 1.2. A link to a part of a page (`#ring-by-ring`, `#src-<n>`) opens at that part, and the
  heading of the part is visible under the top edge.
- A shared link to a class address that this museum shows elsewhere, such as `/period/<ring>/`, leads by a permanent
  redirect to `/ring/<ring>/`.
- A link to an old address of a record leads to its new address. A link to nothing leads to the page "Nothing stands
  at this address", which offers the field, the rings and the directions.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who reads English simply and likes pictures. **Arrives** at `/`, on a tablet at home.

1. `/`: looks at the coil. Taps the innermost ring, "The first people and the first potters".
2. `/ring/<ring>/`: sees one picture, one sentence and the five directions. Taps **Outward**.
3. `/ring/<ring>/`: is now one ring further out, at "Before Kerma: the A-Group and its neighbours". Taps "Toward the
   north in this ring".
4. `/ring/<ring>/north/`: sees the things of that ring in the north. Taps the name of an object.
5. `/object/<slug>/`: sees the whole object, uncut, and the line "In the care of <holder>, <city>." Taps
   **Outward** in the last block.
6. `/object/<slug>/` or another record: the next thing in time in the same direction. Taps the ring's name in the
   ring line to come back to the ring.

**Leaves with** one idea: time winds outwards, ring after ring, and the same time looks different in each direction.

**What could stop them.** Long text: each page opens with one plain sentence. Getting lost: the ring line stands at
the top of every page. A painful page: rings and directions show no picture from a record under a frame, and its row
carries the plain words "A quiet page" so that nobody opens it by surprise. **Outward**, **Inward** and **Round**
carry the same words when they lead to one.

### 2.2 A school student with homework

**Who.** A student who must write one page about a kingdom and name the sources. **Arrives** at `/state/makuria/`
from a search engine, on a phone.

1. `/state/makuria/`: reads the opening sentence and the ring line. Reads the account, with its numbered sources.
2. `/state/makuria/`: taps a source number. The page moves to that row of its list of sources.
3. `/state/makuria/`: goes to "Seats", where each seat has its direction, and taps Old Dongola.
4. `/place/old-dongola/`: reads the line **From here** and the block "Ring by ring".
5. `/place/old-dongola/`: taps the ring's name in the ring line.
6. `/ring/<ring>/`: reads what stood in the other directions in the same age, and taps **Round**.
7. `/place/old-dongola/#cite`: comes back with the browser's own button and copies the citation line.

**Leaves with** facts, each with a source number, and a citation line with the permanent address.

**What could stop them.** Not knowing what to cite: the block "Sources, and how to cite this page" stands on every
record page. Copying a date without its doubt: "about", "before" and the words of the source stand inside the date,
so they are copied with it.

### 2.3 A teacher with a class and a projector

**Who.** A teacher with one lesson, a weak projector and perhaps no network in the classroom. **Arrives** at
`/ring/` from a bookmark.

1. `/ring/`: chooses a ring from the list with its years.
2. `/ring/<ring>/`: shows the class the five directions, each with equal space. Asks: what stood in the east while
   this stood in the north?
3. `/ring/<ring>/north/`: opens one direction. Uses **Round** to go to the east, the land between the Niles, the
   south and the west in the same ring.
4. `/ring/<ring>/<direction>/`: when no record is held there, reads aloud the sentence that says so. An empty
   direction is a fact about this museum, not about the past.
5. `/ring/<ring>/`: goes back by the ring line and opens a small coil from "Small coils of this ring".
6. `/story/<slug>/`: uses **Outward** to go one turn at a time.
7. `/story/<slug>/`: at the end, opens "Records of this small coil" for the class's own work.

**Leaves with** a lesson that needs no preparation beyond a list of addresses.

**What could stop them.** Weak contrast: the straw theme and text sizes are set for it, and no meaning stands in
colour alone. No network: a page that has loaded stays complete, because its text and its links are in the page. A
question about painful history: the quiet page gives counted facts first and then labelled accounts (section 4).

### 2.4 A scholar

**Who.** A person who works on inscriptions or on finds. **Arrives** at `/object/<slug>/` from a search for a museum
number.

1. `/object/<slug>/`: reads the find-spot, the holder, the holder's number, the identifiers and the licence of the
   picture.
2. `/object/<slug>/`: opens "At a glance" and reads the table of names: each form with its language, its type and
   its source.
3. `/object/<slug>/`: follows "See it at the source" to the holder's own page.
4. `/holder/<slug>/`: opens the holder's name and reads "What it holds from this land", ordered by direction.
5. `/language/<language>/`: opens the language of the inscription. For Meroitic the page says: "Meroitic can be read
   aloud but is not yet understood."
6. `/meeting/`: asks how two names are tied in the records, and reads each step with its statement.
7. `/about/data/`: opens **Open data** in the footer and downloads the records of a class with their terms.

**Leaves with** identifiers, the holder's statement of provenance, a citation and a file.

**What could stop them.** A copied claim: each statement has its own source number. A missing doubt: a doubtful
position or connection says so in the words of the source. The service behind `/meeting/` may be away: the page says
so, and every record carries its own connections in its page.

### 2.5 A traveller who is going there or is there now

**Who.** A person near Old Dongola, or one who plans to go. **Arrives** at `/`, on a phone with a slow connection.

1. `/`: types "Old Dongola" into "Look for a name" and presses "Find".
2. `/search/#q=<words>`: taps the first result.
3. `/place/old-dongola/`: reads the direction and the nearest neighbour, the opening sentence, and "Monuments here".
4. `/monument/<slug>/`: reads what stands there and from which ring, and reads "Near here" with distances.
5. `/place/old-dongola/`: goes back and reads "From here, kept elsewhere": the things found there and where each one
   is kept.
6. `/map/#direction-north`: opens "This direction on the map" and reads the list of its places.

**Leaves with** what stood there, what was found there and where those things are kept.

**What could stop them.** A wish for travel advice: the museum gives none. It states no opening hours, no prices and
no safety advice, because a page here does not change from day to day. A rough position: the line says "about", or
says that the sources do not agree.

### 2.6 A person whose family left the country

**Who.** A grown child of a family who fled or moved, looking for a village they know only by ear. **Arrives** at
`/`, on a phone, in another country.

1. `/`: types the village's name as the family says it, and presses "Find".
2. `/search/#q=<words>`: sees no exact name, and reads "Names that sound like it". Each row gives the locality and the
   state, so that places with one name can be told apart.
3. `/place/<a village>/`: finds the village with its own page: its direction and its nearest neighbour, its names in
   each script, and the unit that holds it.
4. `/place/<a village>/`: taps the name of its direction in the ring line.
5. `/toward/<direction>/`: reads the peoples, the languages and the places of that direction, ring by ring.
6. `/group/<slug>/`: opens their own people and reads the account that the community gives of itself.

**Leaves with** an address that they can send to the family, for the village itself.

**What could stop them.** Spelling: the lookup folds spellings and offers names that sound alike. A thin record: a
place always has a page, and the page says plainly what is not known. A page about the war met by surprise: the
place page links to it in one row marked "A quiet page" and shows no picture of it.

### 2.7 A member of one of the country's communities

**Who.** A Beja reader who wants to see how the museum tells their own people. **Arrives** at `/people/`, from the
header word **People**.

1. `/people/`: opens the part "Peoples of the land". The peoples stand in alphabetical order, each with the same
   space.
2. `/group/<slug>/`: reads the name that the community uses for itself, first. Other names stand beside it at the
   first mention.
3. `/group/<slug>/`: reads the account under the label `Beja's own account`, with its sources directly under it, and
   then the academic account beside it, under its own label.
4. `/language/<language>/`: opens the language of the community, set in the alphabet that its writers use.
5. `/toward/east/`: opens the direction and sees the people among its places and rings.
6. `/group/<slug>/`: if the same people has a page in a sister museum that is live, follows "The same people, told
   by <museum>".

**Leaves with** their strand told under its own label and from its own published sources.

**What could stop them.** A name given by others: the frame bars it from the museum's voice. A people told only
through a war: the page of a people opens with their own account, and a painful event is one linked row. A people of
the south: their history is told to 9 July 2011, and the page says so in one sentence.

### 2.8 A person who looks for their own city, town or village

**Who.** A resident who tests the museum with the one place they know best. **Arrives** at `/place/<a village>/`
from a search engine, or at `/`.

1. `/`: types the name into "Look for a name" and presses "Find".
2. `/search/#q=<words>`: chooses the place by its locality and state.
3. `/place/<a village>/`: reads "Direction: <direction>. Nearest place: <place>, <n> km, <bearing>."
4. `/place/<a village>/#ring-by-ring`: reads what the records tie to this place in each ring. Rings without a record
   are named in one sentence and not drawn as empty boxes.
5. `/place/<a village>/`: reads "Near here" and opens a neighbour.
6. `/ring/<ring>/<direction>/`: from a ring's name, sees what the wider direction holds for that age.
7. `/by-name/place/`: checks another village in the list from A to Z.

**Leaves with** proof that their place is in the museum, and a true picture of how much is known.

**What could stop them.** An empty page: the page of the smallest village still has its position, its names, its
unit, its neighbours and its three ways on. A wrong point: the page names the source of the position, and `/about/`
says how to report a mistake.

## 3. The same journey under hard conditions

The journey is the one of a visitor who looks for a place: `/`, the field, `/search/`, `/place/old-dongola/`,
`/ring/<ring>/north/`, **Round**.

### 3.1 With no scripts

- **Stays:** every page, every ring, every **Outward**, **Inward** and **Round**, all text, pictures, sources and
  the drawn coil. The theme follows the device.
- **Changes:** the field sends the visitor to `/search/`. That page says that the lookup needs a script, and gives
  the lists by name from A to Z. The visitor takes `/by-name/place/`, then the letter `o`, then Old Dongola.
- **Absent:** the results of the lookup, the moving map (its place holds the list of directions and their places),
  the answer on `/meeting/`, and the theme switch, which stays hidden because it could do nothing.

### 3.2 On a slow phone connection with late pictures

- **Stays:** the text comes first, because it is in the page. Each picture has its space kept, so nothing moves when
  it arrives. The coil is drawn from the page itself and needs no file.
- **Changes:** text shows first in the typeface of the device, and then in the museum's own.
- **Absent:** nothing. Only the first picture is asked for early; the others are asked for when the visitor comes
  near them.

### 3.3 On a low, wide phone screen (740 × 360 and 844 × 390)

- **Stays:** the name, the ring line and the opening sentence stand in the first screen of a record.
- **Changes:** the header is one line and scrolls away with the page. The coil stands beside its list, and is no
  higher than the screen. A picture is never higher than the screen, and it is never cut.
- **Absent:** any part that sticks to the top or to the bottom.

### 3.4 On a classroom projector (1280 × 720)

- **Stays:** everything. The straw theme is readable with weak contrast, because all text meets the measured
  contrast of `04-design-system.md`.
- **Changes:** the layout is that of a laptop, with the running text one step larger. A ring shows its five
  directions with equal space. In a small coil each turn begins at the top of the screen when the visitor uses
  **Outward**.
- **Absent:** a separate mode for classes. The same address serves the class and the student at home.

### 3.5 On a large TV from three metres with a remote control

- **Stays:** every page. Each link and button can be reached with the arrow keys of the remote where its browser
  moves the focus by them, and otherwise with its pointer.
- **Changes:** at 1920 px and wider the type takes the larger step of `04-design-system.md`. The focus ring is thick
  enough to see from three metres. The rings of the list are large targets with space between them.
- **Absent:** anything that needs a pointer to hover, a drag or a double press. The map has buttons for nearer,
  farther and each direction.

### 3.6 With a screen reader

- **Stays:** the coil is an ordered list from the first ring to the last: "The first people and the first potters,
  <years>, <n> records". The drawing beside it is hidden from the reader, because it says nothing more.
- **Changes:** the ring line is a named region, "Where this page stands". The three ways are a named navigation,
  "Outward, inward, round", and each link says its goal: "Round: to the east, in the same ring".
- Names in other scripts carry their language, so the voice can change. A source number reads "Source <n>".
- **Absent:** the drawn arcs and rings, which are ornament.

### 3.7 With the keyboard only

- **Stays:** the first press of Tab shows "Go to the text". The order of focus is the order of reading: the header,
  the ring line, the text, the three ways, the footer.
- **Changes:** nothing opens on focus alone. The parts of `/meeting/` are two fields and one button.
- **Absent:** single-letter shortcuts, which disturb speech input and screen readers. The map does not hold the
  focus: Tab leaves it.

### 3.8 With reduced motion

- **Stays:** **Outward**, **Inward** and **Round** as links, with the same goals.
- **Changes:** the new page simply appears.
- **Absent:** the turn of the ring, which is the only movement of the museum. A jump inside a page is immediate.

## 4. A journey through painful history

A page on a painful subject is a **quiet page**. It has no black band, no plum, no arcs and no picture as decoration.
A quiet page exists only after a second reader has read it. The founder decided the sentences of section 4 of the
frames on 26 December 2026; the pages on the government of 1989 to 2019 and on the war since 2023 use them.

### 4.1 How a visitor reaches it

A reader looks for Wadi Halfa, the first example page of the frames.

1. `/place/<Wadi Halfa>/`: the place has its own page, in the museum's usual dress. In "Ring by ring" one row reads
   "The drowning of Wadi Halfa, 1964. A quiet page."
2. The reader chooses the row. Nothing opens by itself, no picture stands beside it, and no other page pushes the
   reader towards it.
3. `/event/<slug>/`: the quiet page opens.

Other ways in are the rows of a ring in one direction, the lists by name and the lookup. In each of them the row
carries the words "A quiet page".

### 4.2 What they see, in order

1. The header on the plain ground, and the place of the page in words: its ring and its direction.
2. The title in the museum's own words, the date and one plain sentence.
3. **"What the sources agree on"**: dated facts and counted figures. Each figure stands with who counted it, when,
   and the range where counts differ. The sources stand directly under the block.
4. The sentence "The order of these accounts is fixed and says nothing about their weight."
5. The accounts, in the order that the frame gives. For Wadi Halfa these are the academic consensus, the official
   positions of Egypt and Sudan, and the Nubian account. Each has its label as a heading, the same width and the same
   type, and its sources directly under it.
6. The tension cards, where the frames have one on the subject: one question, what is agreed, what is open, and the
   readings with their labels.
7. **"The words that people use"**: each word that the museum leaves to others, with who uses it and where.
8. **The way out**: one line, "A calmer page: <page>".

The museum's own voice says flooded, moved to Khashm al-Girba, lost. It uses plain verbs and no adjective of
feeling. It gives no verdict. Where a court has given one, the page reports it as that court's finding.

### 4.3 A page on the war

The page about the National Museum in Khartoum follows the same order. The museum's own voice uses only the wordings
of the frames: "the war in Sudan since 15 April 2023", "the army", and "the Rapid Support Forces, a paramilitary force
that the state created in 2013 and joined to its forces by law in 2017". It tells the acts of both the army and the
Rapid Support Forces, each as the UN document states it: the looting while the Rapid Support Forces held that part of
the city, and the damage by shelling and air strikes of both sides. Where another page meets an armed group that it
does not name, it writes "an armed group". The museum explains this in one public sentence, word for word from the
frames: "This museum names an armed group of the modern period only if it became a government, an army or a legal
party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For
every other group it tells what was done, where, when and to whom."

No photograph of the dead, the wounded or the detained stands on any page. No picture of a burned village, of hunger
or of flight is used as decoration. A quiet page may show a map, a document, a memorial, a building or a published
list of names.

### 4.4 How they leave

The way out leads to the page of the direction in which the event took place, for example `/toward/north/`. It is an
ordinary page of the land, its peoples and all its rings. The three ways do not stand on a quiet page, so nobody is
led from one painful event straight to the next. The header, the field and the footer stay.

## 5. Journeys between museums

A shared subject has one home museum. The other museums keep a short record of it.

### 5.1 Out: to the home of a subject

1. `/ring/<ring>/`, the ring "Turkish and Egyptian rule": the reader opens the state behind that rule. The registry
   lists it as "The rule of Muhammad 'Ali's house", and its home is Egypt's museum.
2. `/state/<slug>/`: a short page: the name, the years, and one paragraph on what this state did on Sudan's land,
   with its sources. The subject is under a frame, so the page has the quiet form.
3. The line "The full account of this subject is kept by the museum of Egypt." carries the link, because Egypt's
   museum is live in the registry.
4. The reader leaves for Egypt's museum, or stays: the short page has its own way out.

A subject whose home is not live yet has the same short page without the line and without the link. The page never
says "coming soon".

### 5.2 In: from a sister

1. A reader of Egypt's museum opens its short record of Kush at Napata. Its home is this museum.
2. The link leads to `/state/<slug>/` here. The class word is the same in every museum of this engine, so the
   address holds.
3. The first screen gives the ring line, the name with its forms in other scripts, and one sentence.
4. The page tells "the kings of Kush who also ruled Egypt" and names them by their Kushite names.
5. The last block offers **Outward**, **Inward** and **Round**. The reader is inside this museum and needs no
   introduction page.

A link from a sister that uses the class address of a ring, a direction or a language arrives by a permanent redirect.

### 5.3 A people that lives across borders

A people has no home museum. This museum tells the Nubians, the Beja and others on this land in full. Where a sister
is live and has a page on the same people, one line links the two: "The same people, told by <museum>".

### 5.4 South Sudan after 2011

The museum tells the history of South Sudan to 9 July 2011 and no further. A page of a place there says so, and
links outward to sources that continue. No sister museum of South Sudan exists, so no such link is shown.

## 6. What the museum never asks of a visitor

- **No account.** Nothing is locked, and nothing is better for a member.
- **No cookie banner,** because there are no cookies. The device alone keeps the choice of theme.
- **No tracking.** The lookup runs in the browser. The word that a visitor types stands in the address of the page
  after `#q=`, a part that no browser sends to a server; it is used for nothing else, and nobody is followed from page
  to page. The two names chosen on `/meeting/` go to the museum's own connections service, and the page says so beside
  the button.
- **No AI at run time.** Every page is made before the visit. "Who built The Confluence, and how" says that AI agents built the museum
  under the direction of the founder of islam.museum.
- **No permission** to use the device's position. A place says its distance from its nearest neighbour, not from
  the visitor.
- **No dead end.** Every page ends with a way on, in this museum's own form:

| Page | How it ends |
|---|---|
| A record | **Outward** and **Inward** to its neighbours in time, **Round** to the same ring in the next direction; a link to a quiet page says "A quiet page" |
| A ring in one direction | **Round** both ways, **Outward** and **Inward** |
| A ring | **Outward** and **Inward**, and **Round** beginning in the north |
| A direction | **Round** to the next direction and to the one before |
| A quiet page | One line: "A calmer page: <page>" |
| A list | The next and the previous page of the list, and the way back to all names |
| A page about the museum, the lookup, the map, an unknown address | The rings and the directions |
