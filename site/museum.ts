// The Confluence, the museum of Sudan: its pages, in the order of docs/engineering/03-information-architecture.md.
// The design is the museum's own (docs/engineering/04-design-system.md, site/design.json).
import type { Museum } from '#engine/site/kit/museum.ts';
import { slugOf } from './templates/coil.ts';
import { languagesPage, peoplePage, storyPages, thingsPage } from './templates/landings.ts';
import { namesPages } from './templates/names.ts';
import { CLASS_INDEX, RECORD_CLASSES, recordPage } from './templates/record.ts';
import { directionPages, directionsPage, homePage, ringPages, ringsPage } from './templates/rings.ts';
import { LOOK } from './templates/shell.ts';
import { aboutPages, mapPage, meetingPage, notFoundPage, searchPage } from './templates/tools.ts';

export default {
  // turn.css holds the one movement of the museum, and only the pages of a ring in one direction load it.
  styles: { sheet: ['tokens.css', 'fonts.css', 'base.css'], own: ['turn.css'] },
  ...LOOK,
  engineScripts: ['search-keys.js', 'search-text.js', 'theme.js'],
  classIndex: CLASS_INDEX,
  // A ring, a direction and a language have their one page in the museum's own order.
  standsFor: {
    period: (r) => `/ring/${slugOf(r.id)}/`,
    area: (r) => `/toward/${slugOf(r.id)}/`,
    topic: (r) => (r.kind === 'language' ? `/language/${slugOf(r.id)}/` : null),
  },
  llms: () => 'The Confluence tells the history of Sudan in rings and directions: `/ring/` lists the ages from the first outwards, `/toward/` the five directions of the land, and `/ring/<ring>/<direction>/` one age in one direction. `/by-name/` lists every record by name. `/about/volunteer/` says what is not told yet and `/about/donate/` how to give. Letters: sudan@islam.museum.',
  pages(ctx) {
    homePage(ctx);
    ringsPage(ctx);
    ringPages(ctx);
    directionsPage(ctx);
    directionPages(ctx);
    peoplePage(ctx);
    thingsPage(ctx);
    languagesPage(ctx);
    for (const cls of RECORD_CLASSES) for (const r of ctx.records(cls)) recordPage(ctx, r);
    storyPages(ctx);
    namesPages(ctx);
    searchPage(ctx);
    mapPage(ctx);
    meetingPage(ctx);
    aboutPages(ctx);
    notFoundPage(ctx);
  },
} satisfies Museum;
