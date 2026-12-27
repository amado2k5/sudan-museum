// Find, the map, the page where two names meet, the pages about the museum and the page for a wrong address.
// docs/engineering/03-information-architecture.md, sections 2.0.1 and 2.29 to 2.33.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { typefaceCredits } from '#engine/site/lib/assets.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { frameOf, perspectives } from '#engine/site/lib/frames.ts';
import { SIGN } from '#engine/site/lib/honorific.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { dataFiles, dataTermsLine, licenceName, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { rings, shortOf, sign, slugOf } from './coil.ts';
import { LISTED } from './names.ts';
import { block, field, frame, link, plate, rows, ways, letters, SHOP } from './shell.ts';
import { donate, volunteer } from './help.ts';

const words = (prefix: string, keys: readonly string[]): Record<string, string> => Object.fromEntries(keys.map((k) => [k, t(`${prefix}.${k}`)]));
const lede = (text: string): Raw => h`<p class="lede">${text}</p>`;
/** The records whose links carry a notice, for the scripts. */
const framedUrls = (store: Store): string[] => [...store.byId.values()].filter((r) => frameOf(r.id) && hasPage(store, r)).map((r) => r.url);

export function searchPage(ctx: Ctx): void {
  const { store } = ctx;
  const S = { ...words('find', ['one', 'many', 'none', 'failed', 'failedLink', 'failedEnd', 'short', 'similar', 'similarText', 'before']), framed: framedUrls(store), accounts: t('row.accounts') };
  const T = words('texts', ['title', 'none', 'failed']);
  ctx.page('/search/', frame(store, { url: '/search/', title: t('find.button'), desc: t('find.hint'), page: 'search', scripts: ['/assets/find.js'] }, h`${plate({ title: t('find.button') })}
<section class="block"><form class="find" action="/search/" role="search"><label for="q">${t('find.field')}</label><span class="pair"><input id="q" type="search" autocomplete="off" spellcheck="false" aria-describedby="q-hint"><button type="submit">${t('find.button')}</button></span><span id="q-hint" class="hint">${t('find.hint')}</span></form>
<noscript><p>${t('find.noscript')}</p></noscript>
<div id="find" class="answers needs-script" data-fills="find" data-strings="${JSON.stringify(S)}"><p class="status" role="status">${t('find.before')}</p><div class="list"></div></div>
<div id="find-texts" class="answers needs-script" data-fills="find-texts" data-strings="${JSON.stringify(T)}" hidden><h2>${t('texts.title')}</h2><p class="status" role="status"></p><div class="list"></div></div></section>
${block('az', t('find.az'), h`<ul class="short wide">${LISTED.map((c) => h`<li><a href="/by-name/${c}/">${capital(store.schema.classes[c]!.plural)}</a></li>`)}</ul>`)}${ways([{ text: t('names.title'), href: '/by-name/' }])}`), { family: 'search' });
}

const mapped = (store: Store): R[] => ['place', 'monument'].flatMap((c) => store.byClass.get(c) ?? []).filter((r) => r.geo && !r.geop && r.kind !== 'state-of-sudan' && hasPage(store, r));

const MOVES = ['in', 'out', 'west', 'east', 'north', 'south', 'whole'] as const;
/** The empty frame of the map, in the shape of the land, so that the page keeps its room until the script draws. The numbers are those of map.js. */
const frameOfMap = (f: readonly number[] | undefined): Raw => { const [w, s, e, n] = f ?? [21.5, 3, 39, 23.5]; const k = 40 * Math.cos((16 * Math.PI) / 180); return h`<svg viewBox="${[w! * k, -n! * 40, (e! - w!) * k, (n! - s!) * 40].map((v) => v.toFixed(2)).join(' ')}" aria-hidden="true"></svg>`; };

export function mapPage(ctx: Ctx): void {
  const { store, config: c } = ctx;
  ctx.out.write('search/map.json', `${JSON.stringify({ v: 1, frame: c.map?.frame ?? null, points: mapped(store).map((r) => ({ url: r.url, label: r.label, at: r.geo, ...(r.area ? { area: slugOf(r.area) } : {}), ...(r.chapter ? { ring: slugOf(r.chapter) } : {}) })) })}\n`);
  const S = words('map', ['many', 'one', 'manyAll', 'oneAll', 'none', 'failed', 'before', 'label']);
  const sentence = t('map.sentence');
  const list = rings(store).filter((r) => r.id);
  ctx.page('/map/', frame(store, { url: '/map/', title: t('map.title'), desc: sentence, page: 'map', under: '/toward/', scripts: ['/assets/map.js'] }, h`${plate({ title: t('map.title'), lines: [lede(sentence)] })}
<section class="block needs-script" aria-label="${t('map.title')}"><div class="choices"><p><label for="map-direction">${t('map.direction')}</label> <select id="map-direction"><option value="">${t('map.allDirections')}</option>${store.areas.map((a) => h`<option value="${slugOf(a.id)}">${capital(shortOf(a))}</option>`)}</select></p><p><label for="map-ring">${t('map.ring')}</label> <select id="map-ring"><option value="">${t('map.allRings')}</option>${list.map((r) => h`<option value="${r.slug}">${r.label}</option>`)}</select></p></div>
<div id="map" data-fills="map" data-strings="${JSON.stringify(S)}"><p class="status" role="status">${t('map.before')}</p><div class="board">${frameOfMap(c.map?.frame)}<div class="moves">${MOVES.map((m) => h`<button type="button" data-move="${m}">${t(`map.${m}`)}</button>`)}</div></div></div></section>
<section class="block"><p class="meta">${t('map.lines')}</p></section>
${block('places', t('map.list'), h`${store.areas.map((a, i) => { const at = (store.inArea.get(a.id) ?? []).filter((r) => r.cls === 'place'); return h`<h3 id="direction-${slugOf(a.id)}">${sign(i)}${a.label}</h3>${at.length ? rows(store, at.slice(0, 12)) : h`<p>${t('directions.none')}</p>`}`; })}<p class="all"><a href="/by-name/place/">${t('map.all')}</a></p>`)}
${ways([{ text: t('ways.directions'), href: '/toward/' }, { text: t('ways.rings'), href: '/ring/' }])}`), { family: 'map' });
}

const total = (store: Store): number => [...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0);

export function meetingPage(ctx: Ctx): void {
  const { store } = ctx;
  const file = path(ROOT, 'derived', 'graph-plan.json');
  const plan = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) as { nodes?: number | unknown[] } : undefined;
  const nodes = Array.isArray(plan?.nodes) ? plan.nodes.length : plan?.nodes;
  const S = { ...words('meeting', ['meet', 'none', 'away', 'before', 'unknown', 'same']), accounts: t('row.accounts'), framed: framedUrls(store), languages: (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'language').map((r) => r.slug), ties: Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, [p.out, p.in]])) };
  const sentence = t('meeting.sentence');
  ctx.page('/meeting/', frame(store, { url: '/meeting/', title: t('meeting.title'), desc: sentence, page: 'meeting', scripts: ['/assets/meeting.js'] }, h`${plate({ title: t('meeting.title'), lines: [lede(sentence)] })}
<section class="block"><form id="meeting-form" class="two needs-script" action="/meeting/"><p><label for="first">${t('meeting.first')}</label><input id="first" type="text" autocomplete="off" spellcheck="false"></p><p><label for="second">${t('meeting.second')}</label><input id="second" type="text" autocomplete="off" spellcheck="false"></p><p><button type="submit">${t('meeting.button')}</button></p><p class="hint">${t('meeting.sent')}</p></form>
<noscript><p>${t('meeting.noscript')}</p></noscript>
<div id="meeting" class="answers needs-script" data-fills="meeting" data-strings="${JSON.stringify(S)}"><p class="status" role="status">${t('meeting.before')}</p><div class="list"></div></div></section>
${nodes === undefined ? '' : block('reach', t('meeting.reach'), h`<p>${t('meeting.reach.a')} ${num(nodes)} ${t('meeting.reach.b')} <span data-claim="records">${num(total(store))}</span> ${t('meeting.reach.c')}</p>`)}
${ways([{ text: t('names.title'), href: '/by-name/' }])}`), { family: 'meeting' });
}

export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const { parent } = family();
  const PAGES = ['', 'method', 'names', 'sources', 'data', 'api', 'cite', 'accessibility', 'privacy', 'colophon', 'volunteer', 'donate'] as const;
  const url = (k: string) => (k ? `/about/${k}/` : '/about/');
  const name = (k: string) => t(`about.${k || 'home'}`);
  const write = (k: string, first: string, top: Raw) => ctx.page(url(k), frame(store, { url: url(k), title: name(k), desc: first, page: 'about' }, h`${top}
${block('others', t('about.others'), h`<ul class="short wide">${PAGES.filter((x) => x !== k).map((x) => h`<li><a href="${url(x)}">${name(x)}</a></li>`)}</ul>`)}${ways([{ text: t('ways.rings'), href: '/ring/' }, { text: t('ways.directions'), href: '/toward/' }])}`), { family: k === 'method' ? 'method' : 'about' });
  const page = (k: (typeof PAGES)[number], first: string, body: Raw) => write(k, first, h`${plate({ title: name(k) })}<section class="block prose">${lede(first)}${body}</section>`);
  /** A page that carries the emblem: its first sentence stands beside it, in the panel. */
  const marked = (k: (typeof PAGES)[number], first: string, body: Raw) => write(k, first, h`${plate({ title: name(k), lines: [lede(first)], emblem: true })}${body}`);
  const sources = (store.byClass.get('source') ?? []).slice().sort((a, b) => (a.sort < b.sort ? -1 : 1));
  const data = sources.filter((s) => ['dataset', 'museum-collection'].includes(s.kind));
  const file = (f: string) => h`<a href="/data/${f}">${f}</a>`;

  marked('', `${title} is a museum of the history of Sudan on the web. A visitor enters where two Niles meet, and time winds outwards from there in rings.`,
    h`<section class="block prose"><p>A ring is an age. A direction is a part of the land: the north, the east, the land between the Niles, the south and the west. Three words lead on. “Outward” goes to the next in time, “Inward” to the one before, and “Round” to the next direction in the same age. The meeting of the rivers is where a visitor starts. It is not the centre of the history: each direction has a history of its own.</p>
<h2>What the museum holds</h2><p>The museum is at its beginning. It holds <span data-claim="records">${num(total(store))}</span> records, and each one names its sources. <a href="/by-name/">${t('names.title')}</a> lists them.</p>
<p>${title} is one of the museums of the family of <a href="${parent.url}" rel="external">${parent.name}</a>.</p></section>
${block('letters', 'Write to the museum', h`<p>The address for every letter is ${letters()}. Questions, comments and concerns are welcome, and so are schools, libraries and museums that would like to work with us, and people who would like to help.</p>
<p>Did you find a mistake? Tell us the page and what is wrong, and name the book or the page that says it right. If you use GitHub, you can also <a href="${repositoryUrl()}/issues" rel="external">${t('about.report')}</a> in the open repository of the museum.</p>`, 'prose')}
${block('help', 'Help the museum', h`<ul class="rows"><li><p class="name"><a href="/about/volunteer/">${name('volunteer')}</a></p><p class="desc">The rings that are not told yet, and what you can bring.</p></li><li><p class="name"><a href="/about/donate/">${name('donate')}</a></p><p class="desc">How to give, and what a gift pays for.</p></li><li><p class="name"><a href="${SHOP}" rel="external">${t('help.shop')}</a></p><p class="desc">The shop of the family of islam.museum.</p></li></ul>`)}
${block('emblem', 'The emblem', h`<p>The emblem shows two rivers that come from the south, meet, and run on side by side. The Blue Nile and the White Nile do so at Khartoum, each in its own colour for a stretch. The dark red ground is the land between them. ChatGPT drew it for this museum in December 2026.</p>`, 'prose')}
${block('names-meet', t('meeting.title'), h`<p>The museum can also show how two of its records are tied to each other. <a href="/meeting/">Choose two names</a>.</p>`, 'prose')}`);

  marked('volunteer', ...volunteer(store));
  marked('donate', ...donate());

  page('method', 'AI agents built this museum under the direction of the founder of islam.museum.',
    h`<p>The agents are AI models. They wrote the programs that make the pages, they collected the records, and they wrote the texts from named sources. Each text names the model that wrote it and the day. No human historian has reviewed the texts yet. If you know the subject of a page, <a href="/about/volunteer/">you can help</a>.</p>
<h2>Records and sources</h2><p>Every record names its sources. A number beside a statement leads to the source that proves it. Where no source could be opened, the museum says nothing.</p>
<h2>What programs check</h2><p>Programs check each record before it is shown: that it names a source, that its dates stand in the right order, that every link leads somewhere, and that the page can be read in both themes and with a keyboard. A program cannot judge whether a sentence says what its source says, or whether something important was left out.</p>
<h2>The second reader</h2><p>Some matters are told in more than one way. For these the museum first says what the sources agree on, and then gives each account under the name of those who hold it, in an order that is fixed beforehand. Such a page is shown only after a second reader has read it. The second reader is an AI model too, and had no part in writing the page.</p>
<h2>The programs</h2><p>The programs and the records are open: <a href="${repositoryUrl()}" rel="external">${t('about.code')}</a>.</p>`);

  page('names', 'How the museum writes names and dates, and which words it leaves to others.',
    h`<h2>Names</h2><p>A page has the English name of its subject as its title. The names in other scripts that a source gives stand along the lower edge of the heading. Under “${t('rec.atAGlance')}” each form of a name stands with its language and its source.</p>
<h2>The sign after the Prophet's name</h2><p>Where a page names the Prophet Muhammad for the first time, this sign follows his name: ${raw(SIGN)} A program sets it, on every page in the same way.</p>
<h2>Dates</h2><p>Years are written with BCE and CE. From 622 CE on, the year of the Hijra stands beside the year. The museum computes it by the tabular calendar and says so. A date that a source gives only roughly keeps its “about”.</p>
<h2>Names that the museum does not give</h2><p>This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.</p>
<h2>Labels</h2><p>An account of a matter that is told in more than one way stands under one of these labels.</p>
<dl class="readings">${(perspectives() as unknown as { labels: string[] }).labels.map((l) => h`<div><dt>${l}</dt><dd>${t(`label.${l.toLowerCase().replace(/[^a-z]+/g, '-')}`)}</dd></div>`)}</dl>`);

  page('sources', 'Every fact of the museum comes from a source that it names.',
    h`<h2>The sources</h2><p>The museum takes data from <span data-claim="data-sources">${num(data.length)}</span> ${t('about.collections')}</p>
<ul class="rows">${sources.map((s) => h`<li><p class="name">${hasPage(store, s) ? link(s) : s.label}</p>${licenceName(store, s) ? h`<p class="meta">${licenceName(store, s)}</p>` : ''}${s.desc ? h`<p class="desc">${s.desc}</p>` : ''}</li>`)}</ul>
<h2>The texts</h2><p>The texts of the museum are under ${textLicence()}. ${dataTermsLine(store)}</p>
<h2>Pictures</h2><p>The museum shows no picture of a record yet. A picture will stand here only when its own page states a licence that allows it, with the name of its maker or holder beside it. The museum shows no picture of human remains: they are told in words.</p>`);

  page('data', 'The records of the museum are open data, and anyone may take them.',
    h`<p>Each file holds one record on each line, as JSON, and is packed with gzip. ${file('index.json')} lists every file with its size.</p>
<ul class="short">${dataFiles(store).map((f) => h`<li>${file(f.name)} <span class="meta">${f.licence}</span></li>`)}</ul>
<p>${dataTermsLine(store)} The texts are under ${textLicence()}.</p>`);

  // The engine writes the words of this page, and its headings keep their ids: the footer leads to #mcp.
  // The engine links a page of the licences; here the licences stand on the page of the sources.
  const own = (body: Raw): Raw => raw(body.s.replace(/<a href="\/about\/licences\/">[^<]*<\/a>/, h`<a href="/about/sources/">${name('sources')}</a>`.s));
  const api = apiPage(store);
  page('api', api.line, own(api.body));

  page('cite', 'Every page of the museum can be cited, and its address does not change.',
    h`<p>A record page ends with a line to copy, under the heading “${t('cite.title')}”. It has this form:</p>
<p class="citation">“Old Dongola.” <cite>${title}</cite>. ${origin()}/place/old-dongola/</p>
<p>The first part is the name of the page, the second is the museum, the third is the permanent address. A text names the day on which it was written. Add the day on which you read the page, because the museum grows.</p>`);

  page('accessibility', 'The museum is made to be read by everyone, on any screen and with any tool.',
    h`<h2>What works</h2><ul><li>Every page can be used with the keyboard alone. The first link of a page leads past the header to the text.</li><li>Every page can be read without scripts. “${t('find.button')}”, the map and “${t('meeting.title')}” have a list behind them.</li><li>The page follows the light or dark setting of the device, and the footer has a switch for it.</li><li>The drawings of the rings are hidden from a screen reader, and the words beside them say the same.</li><li>One thing moves: the mark on a ring turns to the next direction. It does not move where the device asks for less movement.</li></ul>
<h2>What does not work yet</h2><p>The map shows points and a net of degrees, and no rivers, coast or roads. The list below it holds the same places. No person who uses a screen reader has tested the museum yet.</p>
<h2>How to tell the museum</h2><p>If a page does not work for you, write to ${letters()}. A fault can also be reported in the open repository: <a href="${repositoryUrl()}/issues" rel="external">${t('about.report')}</a>.</p>`);

  page('privacy', 'The museum sets no cookies and has no accounts.',
    h`<p>The field “${t('find.field')}” works in the browser. The words that are typed stand behind the sign # in the address, and a browser sends that part to nobody. To answer, the page asks the host for small files of names, and a file is called after the first letters of a word.</p>
<p>“${t('meeting.title')}” sends the two chosen names to the museum's own service, and nothing about the visitor.</p>
<p>The choice of the theme stays on the device.</p>
<h2>Letters and gifts</h2><p>A letter to ${letters()} is an e-mail. It gives the museum your address and the words that you wrote. No page of the museum asks you for them.</p>
<p>When you follow a link to the shop or to a way to give, you leave the museum, and the rules of that site hold. The payment is made there. The museum never sees your card.</p>
<h2>The script of the host</h2><p>The host of the site, Cloudflare, adds one script to each page, <code>/.webmcp/bridge.js</code>. It lets a program that the visitor uses ask for the tools of the page.</p>`);

  page('colophon', 'How the museum looks, and what it is made with.',
    h`<h2>The coil</h2><p>The rings are drawn after the tabaq, the round cover of dyed straw that lies over the food in a Sudanese house. It is coiled from its centre outwards. The rings show the order of time and carry no scale.</p>
<h2>The typefaces</h2><p>Names and texts are set in Charis SIL, the museum's own words in Andika, Greek in Gentium Plus, Arabic in Harmattan, and Coptic and Old Nubian in Noto Sans Coptic. The sign after the Prophet's name comes from Scheherazade New. All of them are open, under the SIL Open Font License.</p>
<p>The museum serves each typeface cut to the characters that it needs. Where a licence reserves the name of a typeface, the cut files have a name of the museum's own.</p>
<ul>${typefaceCredits().map((c) => h`<li>${c.cutFrom}${c.family === c.cutFrom ? '' : `, served as “${c.family}”`}. ${c.copyright}${c.licence ? h` <a href="${c.licence}">Licence of ${c.cutFrom}</a>` : ''}</li>`)}</ul>
<h2>The engine and the family</h2><p>The pages are made by an engine that the museums of the family of <a href="${parent.url}" rel="external">${parent.name}</a> share. The look, the words and the order of the pages are this museum's own.</p>`);
}

export function notFoundPage(ctx: Ctx): void {
  const { store } = ctx;
  ctx.notFound(frame(store, { url: '/404.html', title: t('notfound.title'), index: false, page: 'lost' }, h`${plate({ title: t('notfound.title'), lines: [lede(t('notfound.text'))] })}<section class="block">${field('lost-q')}</section>
${ways([{ text: t('ways.rings'), href: '/ring/' }, { text: t('ways.directions'), href: '/toward/' }, { text: t('names.title'), href: '/by-name/' }])}`));
}
