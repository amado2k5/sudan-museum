// The page of one record, with the blocks of its class in the order of docs/engineering/03-information-architecture.md,
// sections 2.10 to 2.22 and 2.25.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, honorific, name } from '#engine/site/kit/parts.ts';
import { quietNotice, tensionView } from '#engine/site/kit/frames.ts';
import { distance, recordView, sourceRows, type Group, type Part, type RecordView, type SourceRow } from '#engine/site/kit/views.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { licenceOf } from '#engine/site/lib/licence.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { areaOf, rings, ringUrl, shortOf, sign, slugOf, towardUrl } from './coil.ts';
import { longList } from './rings.ts';
import { block, frame, framedNote, JUDGED, link, plate, rim, ringLine, roundWay, row, rows, sourcesBlock, UNDER, ways, type Way } from './shell.ts';

export const RECORD_CLASSES = ['place', 'monument', 'route', 'person', 'group', 'state', 'event', 'object', 'work', 'topic', 'holder', 'source'] as const;
export const CLASS_INDEX: Readonly<Record<string, string>> = { ...Object.fromEntries([...RECORD_CLASSES, 'story'].map((c) => [c, `/by-name/${c}/`])), period: '/ring/', area: '/toward/' };

/** The kinds of a place that are units of government and no towns: they are no neighbour of "From here". */
const UNITS = new Set(['state-of-sudan', 'locality']);
const BEARINGS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
function bearing(a: readonly number[], b: readonly number[]): string {
  const rad = Math.PI / 180;
  const d = (b[1]! - a[1]!) * rad;
  const y = Math.sin(d) * Math.cos(b[0]! * rad);
  const x = Math.cos(a[0]! * rad) * Math.sin(b[0]! * rad) - Math.sin(a[0]! * rad) * Math.cos(b[0]! * rad) * Math.cos(d);
  return BEARINGS[Math.round(((Math.atan2(y, x) / rad + 360) % 360) / 45) % 8]!;
}

/** "From here": the direction, and the nearest place. No place is measured from Khartoum (section 2.11.1). */
function fromHere(store: Store, r: R, v: RecordView): Raw | '' {
  const a = areaOf(store, r.area);
  if (!a) return '';
  const direction = h`<span class="half one">${t('from.direction')} <a href="${towardUrl(a.id)}">${shortOf(a)}</a>.</span>`;
  const say = (text: string | Raw, note: Raw | '' = ''): Raw => h`<section class="from-here" aria-labelledby="h-from"><h2 id="h-from">${t('from.title')}</h2><p>${direction} <span class="half two">${text}</span></p>${note}</section>`;
  if (!r.geo) return say(t('from.unknown'));
  if (v.position?.doubt) return say(t('from.doubt'));
  let best: { rec: R; km: number } | undefined;
  for (const p of store.byClass.get('place') ?? []) {
    if (p.id === r.id || !p.geo || p.geop || UNITS.has(p.kind) || !hasPage(store, p)) continue;
    const km = distance(r.geo as [number, number], p.geo as [number, number]);
    if (!best || km < best.km) best = { rec: p, km };
  }
  if (!best) return say(t('from.alone'));
  const round = Math.round(best.km);
  const far = round < 1 ? t('from.close') : t(r.geop ? 'from.about' : 'from.km', num(round));
  const way = round < 1 ? '' : `, ${t(`bearing.${bearing(r.geo, best.rec.geo!)}`)}`;
  return say(h`${t('from.nearest')} ${link(best.rec)}, ${far}${way}.`, h`<p class="meta">${t('from.computed')}${cites(v.position?.note)}</p>`);
}

const part = (p: Part): Raw => h`${p.href ? h`<a href="${p.href}"${p.external ? raw(' rel="external"') : ''}>${p.text}</a>` : p.text}${cites(p.note)}`;

/** "At a glance": the dates, the facts, the position, every form of the name, the identifiers. */
function glance(store: Store, r: R, v: RecordView): Raw | '' {
  const a = areaOf(store, r.area);
  const lines = [
    ...v.dates.map((d) => h`<div><dt>${d.label}</dt><dd>${d.text}${cites(d.note)}${d.hijri ? h` <span class="m-derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` <span class="m-derived">${d.calendar}</span>` : ''}${d.remark ? h` <span class="m-derived">${d.remark}</span>` : ''}</dd></div>`),
    ...v.facts.map((f) => h`<div><dt>${f.label}</dt><dd>${join(f.parts.map(part), '; ')}</dd></div>`),
    v.position ? h`<div><dt>${t('rec.coords')}</dt><dd>${v.position.text}${cites(v.position.note)}${v.position.doubt ? h` <span class="m-derived">${v.position.doubt}</span>` : ''}</dd></div>` : '',
    ...v.ids.map((x) => h`<div><dt>${x.label}</dt><dd><a href="${x.href}" rel="external">${x.lang ? name(x.text, x.lang) : x.text}</a></dd></div>`),
  ].filter((x) => x !== '');
  const names = v.names.length ? h`<h3>${t('rec.names')}</h3><ul class="names">${v.names.map((n) => h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)} <span class="meta">${[n.langName, n.typeName, n.by].filter(Boolean).join(', ')}</span></li>`)}</ul>` : '';
  const drawing = v.position && a ? h`${where(v.position.lat, v.position.lon)}<p class="all"><a href="/map/#direction-${slugOf(a.id)}">${t('rec.map')}</a></p>` : '';
  return lines.length || names ? h`<section class="block glance" id="glance" aria-labelledby="h-glance"><h2 id="h-glance">${t('rec.atAGlance')}</h2>${lines.length ? h`<dl class="facts">${lines}</dl>` : ''}${names}${drawing}${v.remarks.map((x) => h`<p class="meta">${x}</p>`)}${v.credits.map((c) => h`<p class="meta">${c.text}</p>`)}</section>` : '';
}
/** The small drawing of where a point lies: a net of degrees, and no border. The lines of the rivers wait for their source. */
function where(lat: number, lon: number): Raw {
  const [w, s, e, n] = [21, 8, 39, 24];
  const [x, y] = [(l: number) => (l - w) * 10, (l: number) => (n - l) * 10.4];
  const net = [24, 28, 32, 36].map((l) => `M${x(l)} 0V${(n - s) * 10.4}`).join('') + [12, 16, 20].map((l) => `M0 ${y(l).toFixed(1)}H${(e - w) * 10}`).join('');
  return h`<svg class="where" viewBox="0 0 180 166" width="180" height="166" aria-hidden="true"><path d="${net}"/>${[24, 28, 32, 36].map((l) => h`<text x="${x(l) + 2}" y="163">${l}°</text>`)}${[12, 16, 20].map((l) => h`<text x="2" y="${(y(l) - 2).toFixed(1)}">${l}°</text>`)}<circle cx="${x(lon).toFixed(1)}" cy="${y(lat).toFixed(1)}" r="5"/></svg>`;
}

/** The blocks of the records that are tied to this one. Each takes the groups whose key it names; what no block takes stands in the last one. */
type Tied = { id: string; title: string; keys: RegExp; ring?: boolean };
const TIED: Readonly<Record<string, readonly Tied[]>> = {
  place: [
    { id: 'kept', title: 'rec.kept', keys: /^i-(?:found_at|made_in|minted_at)-?object|^i-(?:found_at|made_in|minted_at)$/ },
    { id: 'monuments', title: 'rec.monuments', keys: /^i-(?:located_in|part_of)-monument/ },
    { id: 'inside', title: 'rec.inside', keys: /^i-(?:places|located_in|part_of)/ },
  ],
  monument: [{ id: 'found', title: 'rec.found', keys: /^i-found_at/ }],
  state: [
    { id: 'seats', title: 'rec.seats', keys: /^(?:o-seat_at|i-capital_of|o-capital)/ },
    { id: 'rulers', title: 'rec.rulers', keys: /^i-ruler_of/ },
    { id: 'events', title: 'rec.events', keys: /-event$/ },
    { id: 'left', title: 'rec.left', keys: /-(?:monument|object|work)$/ },
    { id: 'around', title: 'rec.before', keys: /successor_of/ },
  ],
  event: [
    { id: 'where', title: 'rec.where', keys: /^o-occurred_at/ },
    { id: 'who', title: 'rec.who', keys: /had_participant|party_to/ },
    { id: 'around', title: 'rec.around', keys: /follows/ },
  ],
  person: [
    { id: 'offices', title: 'rec.offices.title', keys: /ruler_of|office|governor_of/ },
    { id: 'family', title: 'rec.family', keys: /child_of|spouse|sibling|parent/ },
    { id: 'places', title: 'rec.life', keys: /born_in|died_in|lived_in|buried_in/ },
  ],
  object: [{ id: 'found', title: 'rec.foundAt.title', keys: /^o-found_at/ }, { id: 'keeper', title: 'rec.keeper', keys: /^o-held_by/ }],
  work: [{ id: 'about', title: 'rec.about', keys: /^o-about/ }, { id: 'copies', title: 'rec.copies', keys: /held_by/ }],
  topic: [],
};
const HIDDEN: Readonly<Record<string, RegExp>> = { place: /^o-located_in/, monument: /^o-located_in/ };

function tied(ctx: Ctx, r: R, v: RecordView): { before: Raw; blocks: Raw } {
  const { store } = ctx;
  const left = new Set<Group>(v.groups.filter((g) => !HIDDEN[r.cls]?.test(g.key)));
  const whole = (g: Group): readonly R[] => g.shown;
  const more = (g: Group): Raw | '' => {
    if (!g.rest) return '';
    longList(ctx, g.url, `${r.label}: ${g.title.toLowerCase()}`, g.list, { href: r.url, label: r.label }, { under: UNDER[r.cls], coil: coilOf(r), line: ringLine(store, r.chapter, r.area) });
    return h`<p class="all"><a href="${g.url}">${t('list.all', num(g.list.length))}</a></p>`;
  };
  const inTime = (list: readonly R[]) => [...list].sort((a, b) => (a.ty ?? 1e6) - (b.ty ?? 1e6));
  const blocks = (TIED[r.cls] ?? []).map((b) => {
    const mine = [...left].filter((g) => b.keys.test(g.key));
    mine.forEach((g) => left.delete(g));
    return block(b.id, t(b.title), h`${mine.map((g) => h`${rows(store, b.id === 'rulers' ? inTime(whole(g)) : whole(g), { from: r.id, cert: g.cert, tie: mine.length > 1 ? g.title : '' })}${more(g)}`)}`);
  });
  const rest = [...left];
  // On a place and a monument everything else stands under the ring that it belongs to, from the first ring outwards.
  if (r.cls !== 'place' && r.cls !== 'monument') {
    return { before: h``, blocks: h`${blocks}${block('tied', t('rec.connections'), h`${rest.map((g) => h`<h3>${g.title}</h3>${rows(store, whole(g), { from: r.id, cert: g.cert })}${more(g)}`)}`)}` };
  }
  const all = rest.flatMap((g) => whole(g).map((x) => ({ x, g })));
  const seen = new Set<string>();
  const own = all.filter(({ x }) => !seen.has(x.id) && seen.add(x.id));
  const ringsHere = rings(store).filter((c) => c.id && own.some(({ x }) => x.chapter === c.id));
  const timeless = own.filter(({ x }) => !x.chapter);
  const list = (items: typeof own): Raw => h`<ul class="rows">${items.map(({ x, g }) => row(store, x, { from: r.id, cert: g.cert, tie: g.title.replace(/:.*$/, '') }))}</ul>`;
  const empty = rings(store).filter((c) => !ringsHere.includes(c)).map((c) => c.label);
  const before = own.length ? block('ring-by-ring', t('rec.rings'), h`${ringsHere.map((c) => h`<h3><a href="${ringUrl(c.id!)}">${c.label}</a> <span class="meta">${c.years ?? ''}</span></h3>${list(own.filter(({ x }) => x.chapter === c.id))}`)}${timeless.length ? h`<h3>${t('rec.noRing')}</h3>${list(timeless)}` : ''}${ringsHere.length ? h`<p class="meta">${t('rec.ringsEmpty', empty.map((x) => x.replace(/:.*$/, '')).join('; '))}</p>` : ''}${rest.map(more)}`) : h``;
  return { before: before === '' ? h`` : before, blocks: h`${blocks}` };
}

export const coilOf = (r: Pick<R, 'chapter' | 'area'>) => ({ ...(r.chapter ? { ring: slugOf(r.chapter) } : {}) });
const coilFor = (store: Store, r: R) => { const a = areaOf(store, r.area); return { ...coilOf(r), ...(a ? { turn: store.areas.indexOf(a) } : {}) }; };

/** Outward, Inward and Round, or the neighbours in the list for a record without neighbours in time (section 2.0). */
function threeWays(store: Store, r: R, v: RecordView): Raw | '' {
  const noted = (x: R): string => { const n = framedNote(x.id); return n ? `${x.label}. ${n}.` : x.label; };
  const list: (Way | undefined)[] = [];
  if (v.later || v.earlier) list.push(v.later && { text: t('way.outward', noted(v.later)), href: v.later.url, move: 'outward' }, v.earlier && { text: t('way.inward', noted(v.earlier)), href: v.earlier.url, move: 'inward' });
  else if (v.way) {
    if (v.way.next && hasPage(store, v.way.next)) list.push({ text: t('way.after', noted(v.way.next)), href: v.way.next.url });
    if (v.way.prev && hasPage(store, v.way.prev)) list.push({ text: t('way.before', noted(v.way.prev)), href: v.way.prev.url });
    list.push({ text: t('way.list', v.way.up.label), href: v.way.up.url });
  }
  const round = roundWay(store, r.chapter, areaOf(store, r.area));
  if (round) list.push(round); else if (!r.area) list.push({ text: t('ways.rings'), href: '/ring/' }, { text: t('ways.directions'), href: '/toward/' });
  return ways(list);
}

/** The labelled accounts of a framed record, the cards of its open questions and the words that people use (section 2.25). */
function framed(store: Store, r: R, v: RecordView): { body: Raw; sources: SourceRow[] } | undefined {
  const quiet = quietNotice(store, r.id);
  if (!v.frame || !quiet) return undefined;
  const numbers = (list: readonly number[]): Raw | '' => (list.length ? h`<p class="meta under">${t('frame.sources')} ${join([...new Set(list)].map((n) => h`<a href="#src-${n}">${v.sources.find((s) => s.n === n)?.label ?? String(n)} (${num(n)})</a>`), '; ')}.</p>` : '');
  const inText = (html: Raw): number[] => [...html.s.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1]));
  // The card may name sources that the page does not use elsewhere: they get the next numbers.
  const notes = new Notes();
  v.sources.forEach((s, i) => notes.add({ id: s.id, loc: `\u0000${i}` }));
  const cards = ((r.x?.tensions ?? []) as string[]).map((slug) => tensionView(slug, notes)).filter((c) => c !== undefined);
  const sources = [...v.sources, ...sourceRows(store, notes).slice(v.sources.length)];
  const left = frameOf(r.id)?.left_to_others ?? [];
  const body = h`${block('agreed', v.frame.core.title, h`<div class="prose">${v.frame.core.text}</div>${numbers(inText(v.frame.core.text))}`)}
<section class="block accounts" id="accounts" aria-labelledby="h-accounts"><h2 id="h-accounts">${v.frame.accounts.title}</h2><p class="order">${quiet.order}</p>${v.frame.accounts.list.map((a) => h`<section class="account"><h3>${a.label}</h3><div class="prose">${a.text}</div>${numbers(a.notes)}</section>`)}</section>
${v.frame.after ? h`<section class="block prose after">${v.frame.after}</section>` : ''}
${cards.map((c) => h`<section class="block card" id="q-${c.slug}" aria-labelledby="h-q-${c.slug}"><h2 id="h-q-${c.slug}">${c.question}</h2><h3>${c.agreed.title}</h3><p>${c.agreed.text}</p><h3>${c.open.title}</h3><p>${c.open.text}</p><h3>${c.readings.title}</h3><dl class="readings">${c.readings.list.map((x) => h`<div><dt>${x.label}</dt><dd>${x.says}${cites(...x.notes)}</dd></div>`)}</dl><p class="meta">${c.verdict}</p></section>`)}
${left.length ? block('words', t('frame.words'), h`<p>${t('frame.words.text', join(left.map((w) => `“${w}”`), ', ').s)}</p>`) : ''}<div class="prose">${v.frame.written}</div>`;
  return { body, sources };
}

let resting: Map<string, R[]> | undefined;
/** The records that rest on each source, counted from their own lists of sources. */
function restsOn(store: Store): Map<string, R[]> {
  if (resting) return resting;
  resting = new Map();
  for (const [cls, list] of store.byClass) if (cls !== 'media' && cls !== 'source') for (const r of list) for (const id of new Set((r.src ?? []).map((s) => s.id))) resting.set(id, [...(resting.get(id) ?? []), r]);
  return resting;
}

export function recordPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = recordView(store, r, { classIndex: CLASS_INDEX, ...(r.cls === 'place' || r.cls === 'monument' ? { near: { km: 50, most: 8 } } : {}) });
  const language = r.cls === 'topic' && r.kind === 'language';
  const family = v.frame ? 'accounts' : language ? 'language' : r.cls;
  const quiet = framed(store, r, v);
  const held = v.within.length && (r.cls === 'place' || r.cls === 'monument') ? h`${t('line.in')} ${join([...v.within].reverse().map(link), ', ')}` : '';
  const page = { url: r.url, title: v.fullTitle, desc: v.description, jsonLd: v.jsonLd, page: family, under: language ? '/language/' : UNDER[r.cls], ...(v.card && !v.frame ? { card: v.card } : {}), coil: coilFor(store, r), line: ringLine(store, r.chapter, r.area, { second: held }) };
  const over = r.cls === 'event' && JUDGED.has(r.kind) ? t('rec.event') : v.kind;
  const top = plate({ over, title: v.title, rim: rim(v.forms), lines: [v.when && r.cls !== 'place' ? h`<p class="when">${v.when}</p>` : '', r.cls === 'object' ? h`<p class="care">${v.kept ? t('object.care', v.kept) : t('object.noCare')}</p>` : ''] });
  const sentence = v.desc ? h`<p class="lede">${honorific(v.desc)}</p>` : '';
  const home = v.home ? h`<p class="meta">${v.home.url ? h`<a href="${v.home.url}" rel="external">${t('rec.home.link', v.home.name)}</a>` : t('rec.home', v.home.name)}</p>` : '';
  const tie = v.tie ? h`<p>${v.tie}</p>` : '';
  let body: Raw;
  if (r.cls === 'source') body = sourceBody(ctx, r, v, top, sentence);
  else if (r.cls === 'holder') body = holderBody(ctx, r, v, top);
  else {
    const { before, blocks } = tied(ctx, r, v);
    const here = r.cls === 'place' || r.cls === 'monument' ? fromHere(store, r, v) : '';
    const account = quiet ? quiet.body : v.account ? h`<section class="block prose" aria-label="${t('rec.account')}">${honorific(v.account)}</section>` : '';
    const near = v.near.length ? block('near', t('rec.near'), h`<ul class="rows">${v.near.map(({ rec, km }) => row(store, rec, { from: r.id, tie: Math.round(km) < 1 ? t('from.close') : t('from.km', num(Math.round(km))) }))}</ul>`) : '';
    body = h`${top}${here}<div class="first">${sentence}${tie}${home}</div>${account}${before}${blocks}${near}${glance(store, r, v)}${sourcesBlock(quiet?.sources ?? v.sources, v.citeName, r.url)}${threeWays(store, r, v)}`;
  }
  // recordView() hands in the text of the page for the search by itself.
  ctx.page(r.url, frame(store, page, body), { family });
}

/** A source: what the museum takes from it, its licence, and the records that rest on it (section 2.22). */
function sourceBody(ctx: Ctx, r: R, v: RecordView, top: Raw, sentence: Raw | ''): Raw {
  const { store } = ctx;
  const list = restsOn(store).get(r.id) ?? [];
  const licence = licenceOf(store, r);
  const url = `${r.url}records/`;
  if (list.length > 12) longList(ctx, url, `${r.label}: ${t('source.rest').toLowerCase()}`, list, { href: r.url, label: r.label }, { under: undefined });
  return h`${top}<div class="first">${sentence}</div>
${block('taken', t('source.takes'), h`<p>${list.length === 1 ? t('source.one') : t('source.many', num(list.length))}</p>${licence ? h`<p>${t('fig.licence')}: ${licence.url ? h`<a href="${licence.url}" rel="license external">${licence.label}</a>` : licence.label}</p>` : ''}`)}
${glance(store, r, v)}
${list.length ? block('records', t('source.rest'), h`${rows(store, list.slice(0, 12))}${list.length > 12 ? h`<p class="all"><a href="${url}">${t('list.all', num(list.length))}</a></p>` : ''}`) : ''}
${sourcesBlock(v.sources, v.citeName, r.url)}${ways([{ text: t('foot.sources'), href: '/about/sources/' }])}`;
}

/** A museum or a library: what it keeps from this land, clockwise from the north (section 2.21). */
function holderBody(ctx: Ctx, r: R, v: RecordView, top: Raw): Raw {
  const { store } = ctx;
  const things = (store.byClass.get('object') ?? []).filter((o) => (o.rel ?? []).some(([p, to]) => p === 'held_by' && to === r.id));
  const parts = [...store.areas.map((a, i) => ({ title: a.label, list: things.filter((o) => o.area === a.id), i })), { title: t('holder.unknown'), list: things.filter((o) => !o.area), i: -1 }].filter((p) => p.list.length);
  return h`${top}<div class="first"><p class="lede">${things.length === 1 ? t('holder.one', r.label) : t('holder.many', num(things.length), r.label)}</p></div>
${block('holds', t('holder.holds'), h`${parts.map((p) => h`<h3>${p.i >= 0 ? sign(p.i) : ''}${p.title}</h3>${rows(store, p.list, { from: r.id })}`)}`)}
${glance(store, r, v)}${sourcesBlock(v.sources, v.citeName, r.url)}${ways([{ text: t('ways.holders'), href: '/by-name/holder/' }, { text: t('nav.things'), href: '/things/' }])}`;
}
