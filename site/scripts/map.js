// The map: a net of degrees with the places that have a sure position. It draws no border, no river and no coast, because the
// museum has no source for these lines yet. The list below it holds the same places.
import { getJson, say } from './tools.js';

const box = document.getElementById('map');
const S = JSON.parse(box.dataset.strings);
const status = box.querySelector('.status');
const board = box.querySelector('.board');
const [direction, ring] = [document.getElementById('map-direction'), document.getElementById('map-ring')];
const root = document.documentElement;
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); n.append(...kids); return n; };

const SCALE = 40;
const links = new Map();
const pen = document.createElement('canvas').getContext('2d');
/** The width of a name in the reading face, in bold, at a size in pixels. */
const widthOf = (name, size) => { pen.font = `700 ${size}px "Confluence Text", serif`; return pen.measureText(name).width; };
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
  const svg = board.querySelector('svg');
  // The drawing is made in pixels of the screen, so that a name has the same size on a phone and on a wide screen. `k` is
  // the text size of the page against its base.
  const { width, height } = svg.getBoundingClientRect();
  const k = parseFloat(getComputedStyle(document.body).fontSize) / 19;
  const scale = Math.min(width / w, height / h);
  const place = (at) => { const [a, b] = project(at); return [(a - x - w / 2) * scale + width / 2, (b - y - h / 2) * scale + height / 2]; };
  const net = [];
  for (let lon = 0; lon <= 60; lon += 2) { const [a] = place([16, lon]); if (a < 0 || a > width) continue; net.push(svgEl('path', { d: `M${a.toFixed(1)} 0V${height}` })); if (a < width - 48 * k) net.push(svgEl('text', { x: a + 3, y: height - 6, 'font-size': 13 * k }, `${lon}° E`)); }
  for (let lat = 0; lat <= 40; lat += 2) { const [, b] = place([lat, 30]); if (b < 0 || b > height) continue; net.push(svgEl('path', { d: `M0 ${b.toFixed(1)}H${width}` })); if (b > 18 * k && b < height - 24 * k) net.push(svgEl('text', { x: 5, y: b - 4, 'font-size': 13 * k }, `${lat}° N`)); }
  // From north to south. Two names on one spot would cover each other: the second stands below the first, with a line to
  // its point. A name that would run over the edge stands at the left of its point.
  const taken = [];
  const dots = [];
  const names = points.map((p) => ({ p, at: place(p.at) })).filter(({ at: [a, b] }) => a >= 0 && a <= width && b >= 0 && b <= height).sort((a, b) => a.at[1] - b.at[1]).map(({ p, at: [px, py] }) => {
    const full = widthOf(p.label, 16 * k);
    const room = { right: width - px - 17 * k, left: px - 17 * k };
    const side = full <= room.right || room.right >= room.left ? 1 : -1;
    // A name that fits on neither side is set a little smaller.
    const size = 16 * k * Math.min(1, Math.max(0.78, (side > 0 ? room.right : room.left) / full));
    const long = (full * size) / (16 * k) + 16 * k;
    let ty = py;
    for (const other of taken) if (Math.abs(other.px - px) < Math.max(long, other.long) && Math.abs(other.ty - ty) < 40 * k) ty = other.ty + 40 * k;
    taken.push({ px, ty, long });
    dots.push(svgEl('circle', { cx: px, cy: py, r: 6 * k }));
    const moved = ty > py + 1;
    if (moved) dots.push(svgEl('path', { d: `M${px} ${py}V${ty}H${px + side * 9 * k}` }));
    // The link holds the name, and its point where the two stand side by side. It is the same element in every drawing, so
    // that the focus of the keyboard has something to come back to.
    const near = (moved ? 10 : -10) * k;
    const a = links.get(p.url) ?? links.set(p.url, svgEl('a', { href: p.url })).get(p.url);
    a.replaceChildren(svgEl('rect', { x: side > 0 ? px + near : px - long, y: ty - 12 * k, width: long - near, height: 24 * k }), svgEl('text', { x: px + side * 13 * k, y: ty + 5 * k, 'font-size': size, 'text-anchor': side > 0 ? 'start' : 'end' }, p.label));
    return a;
  });
  const held = svg.contains(document.activeElement) ? document.activeElement : null;
  for (const [key, value] of Object.entries({ viewBox: `0 0 ${width} ${height}`, role: 'group', 'aria-label': S.label })) svg.setAttribute(key, value);
  svg.removeAttribute('aria-hidden');
  svg.replaceChildren(svgEl('g', { class: 'net', 'aria-hidden': 'true' }, ...net), svgEl('g', { class: 'dots', 'aria-hidden': 'true' }, ...dots), ...names);
  held?.focus({ preventScroll: true });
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
await document.fonts.load('700 16px "Confluence Text"').catch(() => undefined);
if (!data?.frame) {
  status.textContent = S.failed;
  // The empty frame keeps its room, so that the list below does not jump away under the eye of a reader.
  root.setAttribute('data-broken', '');
} else {
  const [w, s, e, n] = data.frame;
  const [a, b] = [project([n, w]), project([s, e])];
  whole = [a[0], a[1], b[0] - a[0], b[1] - a[1]];
  view = [...whole];
  const acts = { in: () => move(0, 0, 0.6), out: () => move(0, 0, 1 / 0.6), west: () => move(-0.25, 0), east: () => move(0.25, 0), north: () => move(0, -0.25), south: () => move(0, 0.25), whole: () => { view = [...whole]; draw(); } };
  for (const b of board.querySelectorAll('[data-move]')) b.addEventListener('click', acts[b.dataset.move]);
  readAddress();
  draw();
  for (const select of [direction, ring]) select.addEventListener('change', draw);
  let wide = board.clientWidth;
  addEventListener('resize', () => { if (board.clientWidth !== wide) { wide = board.clientWidth; draw(); } });
  addEventListener('hashchange', () => { readAddress(); draw(); });
}
root.setAttribute('data-map-ready', '');
