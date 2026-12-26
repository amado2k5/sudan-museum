// "Find": a name is looked up in the small files that the build wrote, and then the texts. Each of the two parts has three
// answers in words: results, no result, and files that did not come (section 2.0.1 of the information architecture).
import { answer, askedIn, idKeys, idUrl, scriptOf, searchAddress } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';
import { el, getJson, say } from './tools.js';

const root = document.documentElement;
const part = (id) => { const box = document.getElementById(id); return { box, S: JSON.parse(box.dataset.strings), status: box.querySelector('.status'), list: box.querySelector('.list') }; };
const names = part('find');
const texts = part('find-texts');
const input = document.getElementById('q');
let run = 0;

async function lookUp(q) {
  const index = await getJson('/search/index.json');
  if (!index) return undefined;
  const found = await answer(q, index, getJson, await getJson('/search/guides.json'));
  const byId = [];
  for (const key of idKeys(q)) for (const [url, label, hint] of (await getJson(idUrl(key)))?.[key] ?? []) byId.push({ url, label, name: label, hint });
  const have = new Set(byId.map((x) => x.url));
  return { ...found, short: found.short && !byId.length, hits: [...byId, ...found.hits.filter((x) => !have.has(x.url))], loose: found.loose ?? [] };
}
/** The passages of the texts, or undefined when the files did not come. */
async function passagesOf(q) {
  const index = await getJson('/search/text/index.json');
  if (!index) return undefined;
  if (!index.n) return [];
  const got = await textLookup(q, index, getJson);
  const all = await Promise.all(got.hits.slice(0, 6).map(async (n) => (await getJson(passageUrl(n, index.per)))?.p[n % index.per]));
  return all.filter(Boolean).map((passage) => ({ passage, terms: got.terms }));
}

function row(hit) {
  const p = el('p', { class: 'name' }, hit.url ? el('a', { href: hit.url }, hit.label) : hit.label);
  if (hit.name !== hit.label && !hit.label.startsWith(hit.name)) { const { lang, dir } = scriptOf(hit.name); p.append(' ', el(dir ? 'bdi' : 'span', { lang, dir }, hit.name)); }
  const meta = [hit.hint, names.S.framed.includes(hit.url) && names.S.accounts].filter(Boolean).join(' · ');
  return el('li', {}, p, ...(meta ? [el('p', { class: 'meta' }, meta)] : []));
}
const rows = (hits) => el('ul', { class: 'rows' }, ...hits.slice(0, 50).map(row));

function paintNames(q, found) {
  const { S, status, list } = names;
  list.replaceChildren();
  if (!found) { status.replaceChildren(S.failed, el('a', { href: '/by-name/place/' }, S.failedLink), S.failedEnd); return; }
  if (found.short) { status.textContent = S.short; return; }
  const n = found.hits.length;
  status.textContent = n ? say(n === 1 ? S.one : S.many, n, found.as ?? q) : say(S.none, q);
  if (found.guide) list.append(el('h3', {}, found.guide[0]), el('ul', { class: 'short' }, ...found.guide[1].map(([url, label]) => el('li', {}, el('a', { href: url }, label)))));
  if (n) list.append(rows(found.hits));
  if (found.loose.length) list.append(el('h3', {}, S.similar), el('p', { class: 'meta' }, S.similarText), rows(found.loose));
}
function paintTexts(passages) {
  const { S, status, list } = texts;
  status.textContent = passages ? (passages.length ? '' : S.none) : S.failed;
  list.replaceChildren(...(passages?.length ? [el('ul', { class: 'rows' }, ...passages.map(({ passage: [url, title, kind, heading, text], terms }) =>
    el('li', {}, el('p', { class: 'name' }, el('a', { href: url }, heading ? `${title}: ${heading}` : title)), el('p', { class: 'meta' }, kind), el('p', { class: 'desc' }, ...snippet(text, terms).map(([piece, hit]) => (hit ? el('mark', {}, piece) : piece))))))] : []));
}

async function find(words) {
  const mine = ++run;
  const q = words.trim();
  if (!q) { names.status.textContent = names.S.before; names.list.replaceChildren(); texts.box.hidden = true; root.setAttribute('data-answered', ''); return; }
  root.setAttribute('data-asked', '');
  const found = await lookUp(q).catch(() => undefined);
  // A slower answer to an older question is dropped.
  if (mine !== run) return;
  paintNames(q, found);
  const passages = found?.short ? [] : await passagesOf(q).catch(() => undefined);
  if (mine !== run) return;
  // Without the names, only the sentence of the names is shown.
  texts.box.hidden = Boolean(found?.short) || (!found && !passages);
  paintTexts(passages);
  root.toggleAttribute('data-empty', Boolean(found) && !found.hits.length && !found.loose.length && !passages?.length);
  root.setAttribute('data-answered', '');
}

let timer;
input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => find(input.value), 180); });
input.form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(timer);
  if (input.value.trim()) history.replaceState(null, '', searchAddress(input.value));
  find(input.value);
});
const asked = () => {
  const q = askedIn(location.hash).get('q');
  // Another "#" leads to a place on the page ("#main").
  if (q === null) return;
  clearTimeout(timer);
  input.value = q;
  find(q);
};
addEventListener('hashchange', asked);
asked();
