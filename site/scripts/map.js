// The map: a net of degrees with the places that have a sure position. It draws no border, no river and no coast, because the
// museum has no source for these lines yet. The list below it holds the same places.
import { el, getJson, say } from './tools.js';

const box = document.getElementById('map');
const S = JSON.parse(box.dataset.strings);
const status = box.querySelector('.status');
const board = box.querySelector('.board');
const [direction, ring] = [document.getElementById('map-direction'), document.getElementById('map-ring')];
const root = document.documentElement;
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); n.append(...kids); return n; };

const SCALE = 40;
let data;
let view;
let whole;

/** A degree of longitude is shorter than a degree of latitude, by the cosine of the middle of the land. */
const project = ([lat, lon]) => [lon * SCALE * Math.cos((16 * Math.PI) / 180), -lat * SCALE];
const chosen = () => data.points.filter((p) => (!direction.value || p.area === direction.value) && (!ring.value || p.ring === ring.value));

function draw() {
  const points = chosen();
  const n = points.length;
  root.toggleAttribute('data-empty', !n);
  status.textContent = !n ? S.none : direction.value ? say(n === 1 ? S.one : S.many, n, direction.selectedOptions[0].textContent.toLowerCase()) : say(n === 1 ? S.oneAll : S.manyAll, n);
  const [x, y, w, h] = view;
  // One pixel of the screen, so that a name has the same size on a phone and on a wide screen.
  const unit = w / (board.clientWidth || whole[2]);
  const net = [];
  for (let lon = 16; lon <= 44; lon += 2) { const [a, b] = [project([4, lon]), project([28, lon])]; net.push(svgEl('path', { d: `M${a}L${b}` }), svgEl('text', { x: a[0] + 3 * unit, y: y + h - 5 * unit, 'font-size': 13 * unit }, `${lon}° E`)); }
  for (let lat = 4; lat <= 28; lat += 2) { const [a, b] = [project([lat, 16]), project([lat, 44])]; net.push(svgEl('path', { d: `M${a}L${b}` }), svgEl('text', { x: x + 4 * unit, y: a[1] - 4 * unit, 'font-size': 13 * unit }, `${lat}° N`)); }
  // Two names on one spot would cover each other: the second stands below the first, with a line to its point. A name that
  // would run over the edge stands at the left of its point.
  const taken = [];
  const marks = points.map((p) => {
    const [px, py] = project(p.at);
    const long = p.label.length * 9 * unit;
    const left = px + 12 * unit + long > x + w;
    let ty = py + 5 * unit;
    for (const [ox, oy] of [...taken].sort((a, b) => a[1] - b[1])) if (Math.abs(ox - px) < 190 * unit && Math.abs(oy - ty) < 21 * unit) ty = oy + 21 * unit;
    taken.push([px, ty]);
    const moved = ty > py + 6 * unit;
    const side = left ? -1 : 1;
    return svgEl('a', { href: p.url }, svgEl('circle', { class: 'hit', cx: px, cy: py, r: 22 * unit }), ...(moved ? [svgEl('path', { d: `M${px} ${py}V${ty - 5 * unit}H${px + side * 9 * unit}` })] : []), svgEl('circle', { cx: px, cy: py, r: 6 * unit }), svgEl('text', { x: px + side * 12 * unit, y: ty, 'font-size': 16 * unit, 'text-anchor': left ? 'end' : 'start' }, p.label));
  });
  board.querySelector('svg').replaceWith(svgEl('svg', { viewBox: view.map((v) => v.toFixed(2)).join(' '), role: 'group', 'aria-label': S.label }, svgEl('g', { class: 'net', 'aria-hidden': 'true' }, ...net), ...marks));
}

function move(dx, dy, zoom = 1) {
  const [x, y, w, h] = view;
  const nw = Math.min(whole[2], Math.max(whole[2] / 24, w * zoom));
  const nh = nw * (whole[3] / whole[2]);
  view = [x + (w - nw) / 2 + dx * w, y + (h - nh) / 2 + dy * h, nw, nh];
  draw();
}

function readAddress() {
  const at = location.hash.slice(1);
  for (const [prefix, select] of [['direction-', direction], ['ring-', ring]]) if (at.startsWith(prefix)) { const v = at.slice(prefix.length); if ([...select.options].some((o) => o.value === v)) select.value = v; }
}

data = await getJson('/search/map.json');
if (!data?.frame) {
  status.textContent = S.failed;
  root.setAttribute('data-broken', '');
  board.hidden = true;
} else {
  const [w, s, e, n] = data.frame;
  const [a, b] = [project([n, w]), project([s, e])];
  whole = [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  view = [...whole];
  const button = (label, act) => { const x = el('button', { type: 'button' }, label); x.addEventListener('click', act); return x; };
  board.append(svgEl('svg', {}), el('div', { class: 'moves' }, button(S.in, () => move(0, 0, 0.6)), button(S.out, () => move(0, 0, 1 / 0.6)), button(S.west, () => move(-0.25, 0)), button(S.east, () => move(0.25, 0)), button(S.north, () => move(0, -0.25)), button(S.south, () => move(0, 0.25)), button(S.whole, () => { view = [...whole]; draw(); })));
  readAddress();
  draw();
  for (const select of [direction, ring]) select.addEventListener('change', draw);
  addEventListener('resize', draw);
  addEventListener('hashchange', () => { readAddress(); draw(); });
}
root.setAttribute('data-map-ready', '');
