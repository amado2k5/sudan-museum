// "Where two names meet": the shortest way between two records, from the connections service of the museum. The names
// are looked up in the files of "Find".
import { answer } from './search-keys.js';
import { el, getJson, say } from './tools.js';

const box = document.getElementById('meeting');
const S = JSON.parse(box.dataset.strings);
const [status, list] = [box.querySelector('.status'), box.querySelector('.list')];
const form = document.getElementById('meeting-form');
const [first, second] = [document.getElementById('first'), document.getElementById('second')];
const root = document.documentElement;
const OWN = { period: '/ring/', area: '/toward/' };

/** The id of the record at an address. A ring, a direction and a language stand at addresses of the museum's own. */
function idOf(url) {
  const [, base, slug] = /^\/([a-z-]+)\/([^/]+)\/$/.exec(url) ?? [];
  if (!slug || base === 'by-name') return undefined;
  return `${{ ring: 'period', toward: 'area', language: 'topic' }[base] ?? base}/${slug}`;
}
function urlOf(id) {
  const at = id.indexOf('/');
  const [cls, slug] = [id.slice(0, at), id.slice(at + 1)];
  return `${cls === 'topic' && S.languages.includes(slug) ? '/language/' : OWN[cls] ?? `/${cls}/`}${slug}/`;
}
const wordsOf = (id) => id.slice(id.indexOf('/') + 1).replaceAll('-', ' ');

async function look(words) {
  const index = await getJson('/search/index.json');
  return index ? answer(words, index, getJson, null) : undefined;
}
/** The record that a field names: the first answer of "Find". */
async function named(words) {
  const found = await look(words);
  const hit = [...(found?.hits ?? []), ...(found?.loose ?? [])].find((x) => x.url && idOf(x.url));
  return hit && { id: idOf(hit.url), label: hit.label };
}
/** The record of an id in the address, with its name where the files of "Find" give it. */
async function known(id) {
  const found = await look(wordsOf(id)).catch(() => undefined);
  return { id, label: found?.hits.find((x) => x.url === urlOf(id))?.label ?? wordsOf(id) };
}

const place = (id, label) => el('span', {}, el('a', { href: urlOf(id) }, label), S.framed.includes(urlOf(id)) ? ` (${S.accounts})` : '');
const both = (a, b) => el('ul', { class: 'short' }, ...[a, b].map((x) => el('li', {}, place(x.id, x.label))));

async function show(a, b) {
  list.replaceChildren();
  if (a.id === b.id) { status.textContent = S.same; return; }
  let got;
  try {
    const res = await fetch(`/api/graph/path?${new URLSearchParams({ from: a.id, to: b.id })}`);
    if (res.status === 404) got = { found: false };
    else if (!res.ok) throw new Error(String(res.status));
    else got = await res.json();
  } catch {
    status.textContent = S.away;
    list.replaceChildren(both(a, b));
    return;
  }
  const paths = got.found ? (got.paths ?? []).slice(0, 3) : [];
  root.toggleAttribute('data-empty', !paths.length);
  if (!paths.length) { status.textContent = S.none; list.replaceChildren(both(a, b)); return; }
  const labels = new Map(paths.flatMap((p) => p.nodes.map((n) => [n.id, n.label])));
  const [from, to] = [got.from?.label ?? labels.get(a.id) ?? a.label, got.to?.label ?? labels.get(b.id) ?? b.label];
  status.textContent = say(S.meet, from, to);
  // Each step says its tie in the words of the direction in which it is read.
  list.replaceChildren(...paths.map((p) => el('ol', { class: 'steps' }, ...p.steps.map((s) => {
    const back = s.forward === false;
    const [x, y] = back ? [s.b, s.a] : [s.a, s.b];
    const words = S.ties[s.predicate]?.[back ? 1 : 0] ?? s.predicate;
    return el('li', {}, place(x, labels.get(x) ?? wordsOf(x)), ' ', el('span', { class: 'meta' }, `${words}:`), ' ', place(y, labels.get(y) ?? wordsOf(y)));
  }))));
}

async function ask() {
  const asked = new URLSearchParams(location.search);
  const [a, b] = [asked.get('from'), asked.get('to')];
  if (a && b) {
    const [x, y] = await Promise.all([known(a), known(b)]);
    [first.value, second.value] = [x.label, y.label];
    await show(x, y);
  }
  root.setAttribute('data-meeting-ready', '');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const [x, y] = [first.value.trim(), second.value.trim()];
  if (!x || !y) { status.textContent = S.before; return; }
  const [a, b] = await Promise.all([named(x), named(y)]);
  const missing = [[a, x], [b, y]].filter(([found]) => !found).map(([, words]) => el('p', {}, say(S.unknown, words)));
  if (missing.length) { status.textContent = ''; list.replaceChildren(...missing); return; }
  history.replaceState(null, '', `/meeting/?${new URLSearchParams({ from: a.id, to: b.id })}`);
  await show(a, b);
});
ask();
