// The landing pages of the words People, Things and Languages, and the small coils.
// docs/engineering/03-information-architecture.md, sections 2.7 to 2.9 and 2.23.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { figure, name } from '#engine/site/kit/parts.ts';
import { sourceRows, timelineView } from '#engine/site/kit/views.ts';
import { h, join, num, type Raw } from '#engine/site/lib/html.ts';
import { date } from '#engine/site/lib/dates.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { leavesOf, Notes, prose } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { areaOf, rings, ringUrl, shortOf, slugOf, towardUrl } from './coil.ts';
import { five } from './rings.ts';
import { block, frame, link, plate, row, rows, sourcesBlock, ways } from './shell.ts';

const lede = (text: string): Raw => h`<p class="lede">${text}</p>`;
const inClass = (store: Store, cls: string): R[] => store.byClass.get(cls) ?? [];
const targets = (r: R, p: string): string[] => (r.rel ?? []).filter(([x]) => x === p).map(([, to]) => to);
const all = (href: string, text: string): Raw => h`<p class="all"><a href="${href}">${text}</a></p>`;
const none = (key: string): Raw => h`<p>${t(key)}</p>`;

export function peoplePage(ctx: Ctx): void {
  const { store } = ctx;
  const sentence = t('people.sentence');
  const peoples = inClass(store, 'group').filter((r) => ['people', 'religious-community'].includes(r.kind));
  const time = timelineView(store, { classes: ['person'], most: 6 }).filter((x) => x.rows.length);
  const rulers = inClass(store, 'person').filter((r) => targets(r, 'ruler_of').length).sort((a, b) => (a.ty ?? 1e6) - (b.ty ?? 1e6)).slice(0, 12);
  ctx.page('/people/', frame(store, { url: '/people/', title: t('nav.people'), desc: sentence, page: 'people', under: '/people/' }, h`${plate({ title: t('nav.people'), lines: [lede(sentence)] })}
${block('peoples', t('people.peoples'), peoples.length ? rows(store, peoples) : none('people.none'))}
${block('persons', t('people.persons'), h`${time.map((x) => h`<h3><a href="${ringUrl(x.chapter.id)}">${x.chapter.label}</a> <span class="meta">${x.years}</span></h3><ul class="rows">${x.rows.map((v) => row(store, v.r))}</ul>${x.rest ? all('/by-name/person/', t('people.rest')) : ''}`)}`)}
${block('rulers', t('people.rulers'), h`<ul class="rows">${rulers.map((r) => row(store, r, { tie: targets(r, 'ruler_of').map((id) => store.byId.get(id)?.label ?? '').filter(Boolean).join(', ') }))}</ul>`)}
${block('states', t('people.states'), rows(store, inClass(store, 'state')))}
${ways([{ text: t('people.all'), href: '/by-name/person/' }, { text: t('people.groups'), href: '/by-name/group/' }])}`), { family: 'people' });
}

export function thingsPage(ctx: Ctx): void {
  const { store } = ctx;
  const sentence = t('things.sentence');
  const things = inClass(store, 'object');
  const holders = inClass(store, 'holder').map((r) => ({ r, n: things.filter((o) => targets(o, 'held_by').includes(r.id)).length, home: r.facts?.some((f) => f.k === 'country' && f.v === 'Sudan') ?? false }));
  const keepers = (home: boolean): Raw => { const list = holders.filter((x) => x.home === home); return list.length ? h`<ul class="rows">${list.map(({ r, n }) => h`<li><p class="name">${link(r)}</p><p class="meta">${r.desc ?? ''}</p><p class="desc">${n === 1 ? t('holder.thing') : t('holder.things', num(n))}</p></li>`)}</ul>` : none('things.noHolder'); };
  const kinds = [...Map.groupBy(things, (o) => o.kind).keys()].sort();
  ctx.page('/things/', frame(store, { url: '/things/', title: t('nav.things'), desc: sentence, page: 'things', under: '/things/' }, h`${plate({ title: t('nav.things'), lines: [lede(sentence)] })}
${block('directions', t('things.directions'), five(store, (a) => { const list = things.filter((o) => o.area === a.id).slice(0, 4); return h`<h3>${a.label}</h3>${list.length ? h`<ul class="short">${list.map((r) => h`<li>${link(r)}</li>`)}</ul>` : h`<p class="meta">${t('things.none')}</p>`}`; }))}
${block('kept', t('things.kept'), h`<h3>${t('things.home')}</h3>${keepers(true)}<h3>${t('things.abroad')}</h3>${keepers(false)}`)}
${block('kinds', t('things.kinds'), h`<ul class="short wide">${kinds.map((k) => h`<li><a href="/by-name/object/kind/${k}/">${capital(store.schema.kinds.object?.[k]?.[1] ?? k)}</a></li>`)}</ul>`)}
${block('writings', t('things.writings'), rows(store, inClass(store, 'work')))}
${ways([{ text: t('things.all'), href: '/by-name/object/' }, { text: t('ways.holders'), href: '/by-name/holder/' }])}`), { family: 'things' });
}

export function languagesPage(ctx: Ctx): void {
  const { store } = ctx;
  const sentence = t('languages.sentence');
  const list = inClass(store, 'topic').filter((r) => r.kind === 'language');
  // A language with a last year is one of the old writings; the languages spoken now have none.
  const old = list.filter((r) => r.end).sort((a, b) => (a.ty ?? 0) - (b.ty ?? 0));
  const now = list.filter((r) => !r.end);
  const scripts = inClass(store, 'topic').filter((r) => r.kind === 'script');
  ctx.page('/language/', frame(store, { url: '/language/', title: t('nav.languages'), desc: sentence, page: 'languages', under: '/language/' }, h`${plate({ title: t('nav.languages'), lines: [lede(sentence)] })}
${block('old', t('languages.old'), old.length ? rows(store, old) : none('languages.none'))}
${block('now', t('languages.now'), now.length ? rows(store, now) : none('languages.none'))}
${scripts.length ? block('scripts', t('languages.scripts'), rows(store, scripts)) : ''}
${ways([{ text: t('ways.directions'), href: '/toward/' }])}`), { family: 'languages' });
}

/** A small coil: it begins in the middle and winds outwards, turn by turn. */
function storyPage(ctx: Ctx, s: Story, r: R): void {
  const { store } = ctx;
  const notes = new Notes();
  const file = path(ROOT, s.file.replace(/\.md$/, '.cites.json'));
  const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
  const intro = prose(s.intro, notes, 1, leaves);
  const texts = [{ id: '', heading: '', html: intro.s }];
  const seen = new Map<string, R>();
  const placeOf = (id: string | undefined): R | undefined => (id ? store.byId.get(id) : undefined);
  const turns = s.parts.map((p, i) => {
    const place = placeOf(p.place);
    const ring = p.period ? rings(store).find((x) => x.id === p.period) : undefined;
    const area = areaOf(store, place?.area);
    const see = p.see.map((id) => store.byId.get(id)).filter((x): x is R => Boolean(x));
    for (const x of [place, ...see]) if (x) seen.set(x.id, x);
    const text = h`${p.text ? prose(p.text, notes, 1, leaves) : ''}${p.views.map((v) => h`<section class="account"><h3>${v.label}</h3>${prose(v.text, notes, 2, leaves)}</section>`)}${p.views.length ? h`<p class="meta">${t('story.views.note')}</p>` : ''}${p.after ? prose(p.after, notes, 1, leaves) : ''}`;
    texts.push({ id: `s-${p.n}`, heading: p.title, html: text.s });
    const line = [ring ? h`${t('line.ring')} <a href="${ringUrl(ring.id!)}">${ring.label}</a>.` : '', area ? h`${t('line.direction')} <a href="${towardUrl(area.id)}">${shortOf(area)}</a>.` : '', place ? h`${t('story.place')} ${link(place)}.` : ''].filter((x) => x !== '');
    const [after, before] = [s.parts[i + 1], s.parts[i - 1]];
    return h`<section class="block turn" id="s-${p.n}" aria-labelledby="h-s-${p.n}"><h2 id="h-s-${p.n}"><span class="n">${num(p.n)}</span> ${p.title}</h2>${line.length ? h`<p class="meta">${join(line, ' ')}</p>` : ''}${p.picture ? figure(store, p.picture) : ''}<div class="prose">${text}</div>${ways([after ? { text: t('way.outward', after.title), href: `#s-${after.n}`, move: 'outward' } : '', before ? { text: t('way.inward', before.title), href: `#s-${before.n}`, move: 'inward' } : ''], t('story.turn', num(p.n)))}</section>`;
  });
  const last = [...s.parts].reverse();
  const ring = last.map((p) => p.period).find(Boolean);
  const area = last.map((p) => areaOf(store, placeOf(p.place)?.area)).find(Boolean);
  const label = ring ? rings(store).find((x) => x.id === ring)?.label : undefined;
  ctx.page(r.url, frame(store, { url: r.url, title: s.title, desc: s.line, page: 'story', coil: ring ? { ring: slugOf(ring) } : {} }, h`${plate({ over: t('story.one'), title: s.title, lines: [lede(s.line)] })}
${block('turns', t('story.turns'), h`<ol class="turns">${s.parts.map((p) => h`<li><a href="#s-${p.n}">${p.title}</a></li>`)}</ol>`)}
<section class="block prose">${intro}</section>${turns}
${seen.size ? block('records', t('story.records'), rows(store, [...seen.values()])) : ''}
<p class="meta">${t('story.written', s.front.by, date(s.front.written))} <a href="/about/method/">${t('rec.written.how')}</a></p>
${sourcesBlock(sourceRows(store, notes), s.title, r.url)}
${ways([ring && label ? { text: t('story.toRing', label), href: ringUrl(ring) } : '', area ? { text: t('story.toDirection', shortOf(area)), href: towardUrl(area.id) } : '', { text: t('story.all'), href: '/by-name/story/' }])}`), { family: 'story', text: { title: s.title, kind: t('story.one'), parts: texts } });
}
export function storyPages(ctx: Ctx): void {
  for (const r of ctx.records('story')) storyPage(ctx, ctx.store.stories.get(r.slug)!, r);
}
