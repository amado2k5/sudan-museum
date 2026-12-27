// The coil, the rings, the directions and where they cross. docs/engineering/03-information-architecture.md, sections
// 2.1 to 2.6 and 2.26.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { areaView, chapterView, crossingView, listView, timelineView, type ClassGroup } from '#engine/site/kit/views.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import type { Area, R, Store } from '#engine/site/lib/store.ts';
import { hasString, t } from '#engine/site/lib/strings.ts';
import { areaBefore, fifths, nextArea, rings, ringUrl, shortOf, sign, slugOf, towardUrl, turnUrl, type Ring } from './coil.ts';
import { block, field, frame, link, plate, ringLine, row, rows, sourcesBlock, tallies, ways, type PageOpts } from './shell.ts';

const MOST = 12;
const lede = (text: string): Raw => h`<p class="lede">${text}</p>`;
const records = (n: number): string => (n === 1 ? t('count.record') : t('count.records', num(n)));

/** Five panels of equal size, clockwise from the north. */
export const five = (store: Store, body: (a: Area, i: number) => Raw): Raw => h`<ol class="five">${store.areas.map((a, i) => h`<li>${sign(i)}${body(a, i)}</li>`)}</ol>`;

/** The groups of one ring, direction or crossing, each cut to twelve rows; the rest stands in a list of its own. */
function groups(ctx: Ctx, list: readonly ClassGroup[], base: string, title: string, titleOf: (g: ClassGroup) => string, page: Omit<PageOpts, 'url' | 'title' | 'page' | 'desc'>, claim?: (cls: string) => string): Raw {
  const { store } = ctx;
  return h`${list.map((g) => {
    const url = `${base}${g.cls}/`;
    if (g.list.length > MOST) longList(ctx, url, `${title}: ${g.label.toLowerCase()}`, g.list, { href: base, label: title }, page, claim?.(g.cls));
    return block(g.cls, titleOf(g), h`${rows(store, g.list.slice(0, MOST))}${g.list.length > MOST ? h`<p class="all"><a href="${url}">${t('list.all', num(g.list.length))}</a></p>` : ''}`);
  })}`;
}
/** Everything that a page shows only in part (type 26). `claim` names its number for the check `claims`; a list whose number has no such name states none. */
export function longList(ctx: Ctx, base: string, title: string, items: readonly R[], up: { href: string; label: string }, page: Omit<PageOpts, 'url' | 'title' | 'page' | 'desc'>, claim?: string): void {
  for (const p of listView(ctx.store, { base, items })) {
    const name = p.n > 1 ? `${title}, ${t('list.page', num(p.n), num(p.pages))}` : title;
    ctx.page(p.url, frame(ctx.store, { ...page, url: p.url, title: name, page: 'list' }, h`${plate({ title, lines: [claim ? h`<p class="meta"><span data-claim="${claim}">${num(p.total)}</span> ${t('count.word')}</p>` : ''] })}<section class="block"><ul class="rows">${p.rows.map((r) => row(ctx.store, r.r))}</ul></section>${ways([
      p.next ? { text: t('list.next'), href: p.next } : '', p.prev ? { text: t('list.prev'), href: p.prev } : '', { text: up.label, href: up.href }])}`), { family: 'list' });
  }
}

/** A ring that no record has yet: its name, and no years. */
const waiting = (r: Ring): Raw => h`<p class="name">${r.label}</p><p class="meta">${t('ring.waits')}</p>`;

export function homePage(ctx: Ctx): void {
  const { store, config } = ctx;
  const stories = [...store.stories.values()].map((s) => store.byId.get(`story/${s.slug}`)).filter((r): r is R => Boolean(r)).slice(0, 3);
  ctx.page('/', frame(store, { url: '/', title: config.title, desc: config.tagline, page: 'home', coil: { links: true } }, h`<div class="open"><h1>${config.title}</h1>${lede(t('home.sentence'))}${field('home-q')}</div>
<section class="block" id="rings" aria-labelledby="h-rings"><h2 id="h-rings">${t('home.rings')}</h2><ol class="ring-list">${rings(store).map((r) => (r.id ? h`<li class="told"><p class="name"><a href="${ringUrl(r.id)}">${r.label}</a></p><p class="meta">${r.years ?? ''}</p><p class="desc">${r.desc ?? ''}</p>${tallies(store, 'chapter', r.id)}</li>` : h`<li>${waiting(r)}</li>`))}</ol></section>
${block('directions', t('home.directions'), five(store, (a) => h`<p class="name"><a href="${towardUrl(a.id)}">${a.label}</a></p><p class="desc">${String(a.note)}</p>`))}
${stories.length ? block('coils', t('home.coils'), rows(store, stories)) : ''}`), { family: 'home' });
}

export function ringsPage(ctx: Ctx): void {
  const { store } = ctx;
  const times = timelineView(store, { classes: ['event', 'state'], most: 5 });
  const sentence = t('rings.sentence');
  ctx.page('/ring/', frame(store, { url: '/ring/', title: t('nav.rings'), desc: sentence, page: 'rings', under: '/ring/', coil: { links: true } }, h`${plate({ title: t('nav.rings'), lines: [lede(sentence)] })}
<section class="block" aria-labelledby="h-all"><h2 id="h-all">${t('home.rings')}</h2><ol class="ring-list">${rings(store).map((r) => {
    if (!r.id) return h`<li>${waiting(r)}</li>`;
    const at = times.find((x) => x.chapter.id === r.id);
    return h`<li class="told"><p class="name"><a href="${ringUrl(r.id)}">${r.label}</a></p><p class="meta">${r.years ?? ''}</p><p class="desc">${r.desc ?? ''}</p>${at?.rows.length ? h`<ul class="rows">${at.rows.map((x) => row(store, x.r))}</ul>` : ''}<p class="all"><a href="${ringUrl(r.id)}">${t('rings.all')}</a></p></li>`;
  })}</ol></section>
${block('three-ways', t('rings.ways'), h`<dl class="facts">${['outward', 'inward', 'round'].map((k) => h`<div><dt>${t(`rings.${k}`)}</dt><dd>${t(`rings.${k}.does`)}</dd></div>`)}</dl>`)}
${ways([{ text: t('ways.directions'), href: '/toward/' }])}`), { family: 'rings' });
}

export function ringPages(ctx: Ctx): void {
  const { store } = ctx;
  const order = rings(store);
  for (const c of store.chapters) {
    const v = chapterView(store, c, { classIndex: ctx.museum.classIndex });
    const url = ringUrl(c.id);
    const slug = slugOf(c.id);
    const i = order.findIndex((r) => r.id === c.id);
    const rec = v.record;
    const page = { under: '/ring/', coil: { ring: slug }, line: ringLine(store, c.id, undefined, { self: 'ring' }) };
    const title = (g: ClassGroup) => (hasString(`ring.class.${g.cls}`) ? t(`ring.class.${g.cls}`) : g.label);
    const others = v.groups.filter((g) => g.cls !== 'story');
    const coils = v.groups.find((g) => g.cls === 'story')?.list ?? [...store.stories.values()].filter((s) => s.parts.some((p) => p.period === c.id)).map((s) => store.byId.get(`story/${s.slug}`)).filter((r): r is R => Boolean(r));
    ctx.page(url, frame(store, { ...page, url, title: c.label, desc: rec?.r.desc ?? c.label, page: 'ring', ...(rec ? { jsonLd: rec.jsonLd } : {}) }, h`${plate({ over: t('ring.one'), title: c.label, lines: [h`<p class="when">${v.years}</p>`, rec?.r.desc ? lede(rec.r.desc) : '', h`<p class="meta">${records(v.total)}</p>`] })}
${rec?.account ? h`<section class="block prose" aria-label="${t('rec.account')}">${rec.account}</section>` : ''}
${block('each-direction', t('ring.each'), five(store, (a) => {
      const x = crossingView(store, a, c, { most: 1 });
      const first = x.groups.flatMap((g) => g.list.slice(0, 1)).slice(0, 3);
      return h`<h3>${a.label}</h3>${x.total ? h`<p class="meta">${records(x.total)}</p><ul class="short">${first.map((r) => h`<li>${link(r)}</li>`)}</ul>` : h`<p class="meta">${t('turn.none')}</p>`}<p class="all"><a href="${turnUrl(c.id, a.id)}">${t('ring.toward', shortOf(a))}</a></p>`;
    }))}
${groups(ctx, others, url, c.label, title, page, (cls) => `records:${cls}:chapter:${slug}`)}${coils.length ? block('coils', t('ring.coils'), rows(store, coils)) : ''}
${sourcesBlock(rec?.sources ?? [], c.label, url)}
${ways([neighbour(order[i + 1], 'outward'), neighbour(order[i - 1], 'inward'), { text: t('way.roundBegin'), href: turnUrl(c.id, store.areas[0]!.id), move: 'round' }])}`), { family: 'ring' });
    turnPages(ctx, c, order, i);
  }
}
/** The next or the earlier ring; a ring without records is named without a link. */
function neighbour(r: Ring | undefined, move: 'outward' | 'inward', to?: Area) {
  if (!r) return { text: t(move === 'outward' ? 'ring.last' : 'ring.first') };
  const text = t(`way.${move}`, r.label);
  return r.id ? { text, href: to ? turnUrl(r.id, to.id) : ringUrl(r.id), move } : { text: `${text}. ${t('ring.waits')}` };
}

function turnPages(ctx: Ctx, c: Store['chapters'][number], order: Ring[], i: number): void {
  const { store } = ctx;
  store.areas.forEach((a, turn) => {
    const v = crossingView(store, a, c);
    const url = turnUrl(c.id, a.id);
    const title = t('turn.title', c.label, shortOf(a));
    const [next, before] = [nextArea(store, a), areaBefore(store, a)];
    const round = [{ text: t('way.round', shortOf(next)), href: turnUrl(c.id, next.id), move: 'round' as const }, { text: t('way.back', shortOf(before)), href: turnUrl(c.id, before.id), move: 'back' as const }];
    const page = { under: '/ring/', styles: ['/assets/turn.css'], coil: { ring: slugOf(c.id), turn }, line: ringLine(store, c.id, a.id, { self: 'area' }) };
    ctx.page(url, frame(store, { ...page, url, title, desc: t('turn.desc', c.label, shortOf(a)), page: 'turn' }, h`${plate({ title, lines: [h`<p class="when">${v.years}</p>`] })}${ways(round, t('ways.round'))}
${v.total ? groups(ctx, v.groups, url, title, (g) => g.label, page) : h`<section class="block"><p>${t('turn.none')}</p></section>`}
${ways([...round, neighbour(order[i + 1], 'outward', a), neighbour(order[i - 1], 'inward', a)])}`), { family: 'turn' });
  });
}

export function directionsPage(ctx: Ctx): void {
  const { store } = ctx;
  const sentence = t('directions.sentence');
  ctx.page('/toward/', frame(store, { url: '/toward/', title: t('nav.directions'), desc: sentence, page: 'directions', under: '/toward/' }, h`${plate({ title: t('nav.directions'), lines: [lede(sentence)] })}
<div class="land">${fifths()}</div>
${block('five', t('home.directions'), five(store, (a) => {
    const places = (store.inArea.get(a.id) ?? []).filter((r) => r.cls === 'place');
    return h`<h3><a href="${towardUrl(a.id)}">${a.label}</a></h3><p class="desc">${String(a.note)}</p>${places.length ? h`<p class="meta"><span data-claim="records:place:area:${slugOf(a.id)}">${num(places.length)}</span> ${places.length === 1 ? store.schema.classes.place!.label : store.schema.classes.place!.plural}</p><ul class="short">${places.slice(0, 5).map((r) => h`<li>${link(r)}</li>`)}</ul>` : h`<p class="meta">${t('directions.none')}</p>`}`;
  }))}
<p class="all"><a href="/map/">${t('directions.map')}</a></p>
${ways([{ text: t('way.roundBegin'), href: towardUrl(store.areas[0]!.id), move: 'round' }])}`), { family: 'directions' });
}

export function directionPages(ctx: Ctx): void {
  const { store } = ctx;
  const all = rings(store);
  store.areas.forEach((a, turn) => {
    const v = areaView(store, a, { classIndex: ctx.museum.classIndex });
    const url = towardUrl(a.id);
    const title = String(a.toward);
    const rec = v.record;
    const [next, before] = [nextArea(store, a), areaBefore(store, a)];
    const page = { under: '/toward/', coil: { turn }, line: ringLine(store, undefined, a.id, { self: 'area' }) };
    // The holders of the objects from here, each with the number that it keeps.
    const kept = new Map<string, number>();
    for (const o of store.inArea.get(a.id) ?? []) if (o.cls === 'object') for (const [p, to] of o.rel ?? []) if (p === 'held_by') kept.set(to, (kept.get(to) ?? 0) + 1);
    const holders = [...kept].map(([id, n]) => ({ r: store.byId.get(id), n })).filter((x): x is { r: R; n: number } => Boolean(x.r));
    const ringRows = h`<ol class="ring-list small">${all.map((r) => { const n = r.id ? v.chapters.find((x) => x.chapter.id === r.id)?.count ?? 0 : 0; return n ? h`<li class="told"><p class="name"><a href="${turnUrl(r.id!, a.id)}">${r.label}</a></p><p class="meta">${r.years ?? ''} · ${records(n)}</p></li>` : h`<li><p class="name">${r.label}</p></li>`; })}</ol>`;
    ctx.page(url, frame(store, { ...page, url, title, desc: rec?.r.desc ?? String(a.note), page: 'direction', ...(rec ? { jsonLd: rec.jsonLd } : {}) }, h`${plate({ over: t('direction.one'), title, lines: [lede(rec?.r.desc ?? String(a.note))] })}
${rec?.account ? h`<section class="block prose">${rec.account}</section>` : ''}
${v.total ? '' : h`<section class="block"><p>${t('direction.none')}</p></section>`}
${block('ring-by-ring', t('rec.rings'), ringRows)}
${groups(ctx, v.groups, url, title, (g) => g.label, page, (cls) => `records:${cls}:area:${slugOf(a.id)}`)}
${holders.length ? block('kept', t('rec.kept'), h`<ul class="rows">${holders.map(({ r, n }) => h`<li><p class="name">${link(r)}</p><p class="meta">${n === 1 ? t('holder.thing') : t('holder.things', num(n))}</p></li>`)}</ul>`) : ''}
${sourcesBlock(rec?.sources ?? [], title, url)}
${ways([{ text: t('way.round', shortOf(next)), href: towardUrl(next.id), move: 'round' }, { text: t('way.back', shortOf(before)), href: towardUrl(before.id), move: 'back' }])}`), { family: 'direction' });
  });
}
