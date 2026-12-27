// The frame of every page of The Confluence: the black band with the five words and the field, the coil with the ring
// line, the panels, the footer. docs/engineering/03-information-architecture.md, sections 2.0 and 3; 04-design-system.md.
import { config, family } from '#engine/tools/lib/config.mjs';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { cites, name, sourceLine } from '#engine/site/kit/parts.ts';
import { rowOf, type NameRow, type RowOpts, type SourceRow } from '#engine/site/kit/views.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { Area, R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { areaOf, coil, rings, ringUrl, shortOf, slugOf, towardUrl, turnUrl, type CoilOpts } from './coil.ts';

export const LOOK = { firstFonts: ['Confluence Text', 'Confluence Interface'], themeColour: { dark: '#070A11', light: '#14110F' } } as const;

/** The five words of the header, in their order. */
const WORDS = [['/ring/', 'nav.rings'], ['/toward/', 'nav.directions'], ['/people/', 'nav.people'], ['/things/', 'nav.things'], ['/language/', 'nav.languages']] as const;
/** The word under which the page of a record stands (section 3.1). */
export const UNDER: Readonly<Record<string, string>> = {
  period: '/ring/', event: '/ring/', area: '/toward/', place: '/toward/', monument: '/toward/', route: '/toward/',
  person: '/people/', group: '/people/', state: '/people/', object: '/things/', work: '/things/', holder: '/things/', topic: '/things/',
};

/** The kinds of an event whose word carries a judgment: the page prints "Event", and the kind has no list (sections 2.17 and 2.28). */
export const JUDGED: ReadonlySet<string> = new Set(['conquest', 'massacre', 'occupation', 'revolution']);

export type PageOpts = HeadOpts & {
  /** The word of the header under which the page stands ("/ring/"). */
  under?: string;
  /** The page family, for the styles: on the home page the field stands in the page and not in the band. */
  page: string;
  /** What the coil beside the text marks; the line below it. */
  coil?: CoilOpts; line?: Raw | '';
  scripts?: readonly string[];
};

/** The ring line: where the page stands in time and on the land (section 3.4). */
export function ringLine(store: Store, chapter: string | undefined, area: string | undefined, o: { self?: 'ring' | 'area'; tail?: string; second?: Raw | '' } = {}): Raw | '' {
  const ring = chapter ? rings(store).find((r) => r.id === chapter) : undefined;
  const a = areaOf(store, area);
  if (!ring && !a) return '';
  const own = (url: string, label: string, self: boolean): Raw => (self ? h`<strong>${label}</strong>` : h`<a href="${url}">${label}</a>`);
  const parts = [ring ? h`<span>${t('line.ring')} ${own(ringUrl(ring.id!), ring.label, o.self === 'ring')}.</span>` : '', a ? h`<span>${t('line.direction')} ${own(towardUrl(a.id), shortOf(a), o.self === 'area')}.</span>` : '', o.tail ? h`<span>${o.tail}.</span>` : ''];
  const words = h`${join(parts.filter((x) => x !== ''), ' ')}${o.second ? h` <span class="held">${o.second}</span>` : ''}`;
  // A landmark without a link is no way to anywhere: the line then stands as plain words.
  return words.s.includes('<a ') ? h`<nav class="ring-line" aria-label="${t('line.label')}"><p>${words}</p></nav>` : h`<div class="ring-line"><p>${words}</p></div>`;
}

/** The names in other scripts, along the lower edge of the heading panel. */
export const rim = (forms: readonly NameRow[]): Raw | '' => (forms.length ? h`<p class="rim">${forms.map((n) => h`<span>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}</span> `)}</p>` : '');
/** The heading panel: what it is, its name, the lines that belong to it, the rim. `emblem` shows the emblem large beside them. */
export const plate = (o: { over?: string | Raw; title: string | Raw; lines?: readonly (Raw | string | '')[]; rim?: Raw | ''; emblem?: boolean }): Raw =>
  h`<div class="plate${o.emblem ? ' with-emblem' : ''}">${o.emblem ? h`<img class="emblem" src="/emblem.svg" alt="${t('emblem.alt')}" width="160" height="160">` : ''}<div class="in">${o.over ? h`<p class="over">${o.over}</p>` : ''}<h1>${o.title}</h1>${(o.lines ?? []).filter((l) => l !== '' && String(l) !== '')}</div>${o.rim ?? ''}</div>`;

/** One block with its heading. Nothing when it holds nothing. */
export function block(id: string, title: string | Raw, body: Raw | '' | undefined, cls = ''): Raw | '' {
  if (!body || !body.s.trim()) return '';
  return h`<section class="block${cls ? ` ${cls}` : ''}" id="${id}" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>`;
}

export const link = (r: Pick<R, 'id' | 'url' | 'label'>): Raw => h`<a href="${r.url}">${r.label}</a>`;
/** The notice that a link to a framed page carries. */
export const framedNote = (id: string): string => (frameOf(id) ? t('row.accounts') : '');

export type RowMore = RowOpts & { /** A word before the other facts: how the record is tied to the page. */ tie?: string; anchor?: boolean };
export function row(store: Store, r: R, o: RowMore = {}): Raw {
  const v = rowOf(store, r, o);
  const meta = [o.tie ?? '', v.kind, v.when, v.where, framedNote(r.id)].filter(Boolean);
  return h`<li${o.anchor && !v.url ? h` id="${r.slug}"` : ''}><p class="name">${v.url ? h`<a href="${v.url}">${v.label}</a>` : v.label}${v.names.length ? h` <span class="also">${join(v.names.map((n) => name(n.text, n.lang)), ' · ')}</span>` : ''}</p>${meta.length ? h`<p class="meta">${meta.join(' · ')}</p>` : ''}${v.doubt ? h`<p class="meta">${v.doubt}</p>` : ''}${v.desc ? h`<p class="desc">${v.desc}</p>` : ''}</li>`;
}
export const rows = (store: Store, list: readonly R[], o: RowMore | ((r: R) => RowMore) = {}): Raw | '' => (list.length ? h`<ul class="rows">${list.map((r) => row(store, r, typeof o === 'function' ? o(r) : o))}</ul>` : '');

/** How many records of each class stand in a ring or toward a direction, each number read from the data. */
export function tallies(store: Store, part: 'chapter' | 'area' | '', id = ''): Raw | '' {
  const list = part === 'chapter' ? store.inChapter.get(id) : part === 'area' ? store.inArea.get(id) : undefined;
  const items = Object.entries(store.schema.classes).flatMap(([cls, c]) => {
    const n = (list ?? []).filter((r) => r.cls === cls).length;
    return n ? [h`<span><span data-claim="records:${cls}:${part}:${slugOf(id)}">${num(n)}</span> ${n === 1 ? c.label : c.plural}</span>`] : [];
  });
  return items.length ? h`<p class="meta tally">${join(items, ' · ')}</p>` : '';
}

/** The sources of the page, and how to cite it. */
export function sourcesBlock(list: readonly SourceRow[], citeName: string, url: string): Raw {
  return h`<section class="block sources-block" id="cite" aria-labelledby="h-cite"><h2 id="h-cite">${t('cite.title')}</h2>${list.length ? h`<ol class="sources">${list.map(sourceLine)}</ol>` : ''}<p class="citation">“${citeName}${/[.!?]$/.test(citeName) ? '' : '.'}” <cite>${config().title}</cite>. ${origin()}${url} <a href="/about/cite/">${t('cite.more')}</a></p></section>`;
}

/** The ways on. `move` is one of the three words of the museum; it draws the small arc before the link. */
export type Way = { text: string; href?: string; move?: 'outward' | 'inward' | 'round' | 'back' };
const ARCS = { outward: ['M8 24A8 8 0 0 1 24 24', 'M3 24A13 13 0 0 1 29 24'], inward: ['M3 24A13 13 0 0 1 29 24', 'M8 24A8 8 0 0 1 24 24'], round: ['M6 22A11 11 0 1 1 26 22', ''], back: ['M6 22A11 11 0 1 1 26 22', ''] } as const;
const moveSign = (m: NonNullable<Way['move']>): Raw => h`<svg class="move-sign" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="${ARCS[m][0]}" stroke-width="2"/>${ARCS[m][1] ? h`<path d="${ARCS[m][1]}" stroke-width="5"/>` : h`<path d="${m === 'round' ? 'M26 22L20 20M26 22L28 16' : 'M6 22L12 20M6 22L4 16'}" stroke-width="3"/>`}</svg>`;
export function ways(list: readonly (Way | undefined | '')[], label = t('ways.label')): Raw | '' {
  const items = list.filter((w): w is Way => Boolean(w));
  if (!items.length) return '';
  const body = h`<ul>${items.map((w) => h`<li>${w.href ? h`<a href="${w.href}">${w.move ? moveSign(w.move) : ''}<span>${w.text}</span></a>` : h`<p>${w.text}</p>`}</li>`)}</ul>`;
  return items.some((w) => w.href) ? h`<nav class="ways" aria-label="${label}">${body}</nav>` : h`<div class="ways">${body}</div>`;
}
/** "Round" of a record: the same ring, in the next direction (section 2.0). */
export function roundWay(store: Store, chapter: string | undefined, area: Area | undefined): Way | undefined {
  if (!chapter) return undefined;
  if (!area) return { text: t('way.roundStart'), href: turnUrl(chapter, store.areas[0]!.id), move: 'round' };
  const next = store.areas[(store.areas.indexOf(area) + 1) % store.areas.length]!;
  return { text: t('way.roundRecord', shortOf(next)), href: turnUrl(chapter, next.id), move: 'round' };
}

/** The look-up field. It has no `name`: without a script the form sends no word to the host, and leads to the lists. */
const field = (id: string): Raw => h`<form class="find" action="/search/" role="search" data-find><label for="${id}">${t('find.field')}</label><span class="pair"><input id="${id}" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('find.button')}</button></span></form>`;
export { field };

const FOOT = [['/about/', 'foot.about'], ['/about/sources/', 'foot.sources'], ['/about/data/', 'foot.data'], ['/meeting/', 'meeting.title']] as const;
/** The address for letters, and the shop of the family. */
export const MAIL = 'sudan@islam.museum';
export const SHOP = 'https://shop.islam.museum/';
/** The address for letters as a link. The two comments ask the host, Cloudflare, to leave the address readable without a script. */
export const letters = (): Raw => h`${raw('<!--email_off-->')}<a href="mailto:${MAIL}">${MAIL}</a>${raw('<!--/email_off-->')}`;
/** The three ways to help, in the band and in the footer of every page. */
const HELP = [['/about/volunteer/', 'help.volunteer'], [SHOP, 'help.shop'], ['/about/donate/', 'help.donate']] as const;
/** The emblem beside the name of the museum: decoration, so it has no words of its own. */
const emblem = (size: number): Raw => h`<img class="emblem" src="/emblem.svg" alt="" width="${size}" height="${size}">`;

/** A whole page: the coil with the ring line, and the blocks of the page beside it. */
export function frame(store: Store, o: PageOpts, body: Raw): string {
  const { title, lang } = config();
  const { parent, sisters } = family();
  const at = (href: string) => (o.url === href ? raw(' aria-current="page"') : '');
  // The band marks the page itself; the footer is the same on every page and marks none.
  const help = (mark: boolean) => h`<ul>${HELP.map(([href, key]) => h`<li><a href="${href}"${href === SHOP ? raw(' rel="external"') : mark ? at(href) : ''}>${t(key)}</a></li>`)}</ul>`;
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js'], ...o })}
</head>
<body data-page="${o.page}"${o.under ? h` data-under="${o.under.split('/')[1]!}"` : ''}>
<a class="skip" href="#main">${t('site.skip')}</a>
<header class="site-head"><div class="bar"><a class="home" href="/"${at('/')}>${emblem(36)}<span>${title}</span></a>
<div class="navs"><nav aria-label="${t('nav.label')}"><ul>${WORDS.map(([href, key]) => h`<li><a href="${href}"${at(href)}>${t(key)}</a></li>`)}</ul></nav>
<nav class="help" aria-label="${t('help.label')}">${help(true)}</nav></div>
${field('find-q')}
<p class="find-link"><a href="/search/"${at('/search/')}>${t('find.button')}</a></p></div></header>
<main id="main" tabindex="-1">
<div class="sheet"><div class="stand">${coil(store, o.coil ?? {})}${o.line ?? ''}</div>
<div class="text">${body}</div></div>
</main>
<footer class="site-foot"><div class="bar"><p class="mark"><a href="/">${emblem(44)}<span>${title}</span></a></p>
<nav aria-label="${t('help.foot')}">${help(false)}</nav>
<nav aria-label="${t('foot.museum')}"><ul>${FOOT.map(([href, key]) => h`<li><a href="${href}">${t(key)}</a></li>`)}<li><a href="${parent.url}" rel="external">${parent.name}</a></li>${sisters.map((s: { url: string; name: string }) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul></nav>
<button type="button" class="switch" data-switch="theme" data-dark="${t('switch.theme.dark')}" data-light="${t('switch.theme.light')}" hidden>${t('switch.theme')}</button>
<p>${t('foot.line', textLicence(), dataTermsLine(store))}</p></div></footer>
${['/assets/site.js', ...(o.scripts ?? [])].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}
