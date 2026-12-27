// The coil: fourteen rings laid as one coil of a tabaq, drawn by the build. A direction is a fifth of the coil, clockwise
// from the north at the top. The drawing is hidden from a screen reader; the words beside it say the same.
// docs/engineering/03-information-architecture.md, sections 1.2, 2.1 and 3.4; 04-design-system.md, section 3.
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { chapterYears } from '#engine/site/kit/views.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import type { Area, Store } from '#engine/site/lib/store.ts';

export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);
export const ringUrl = (id: string): string => `/ring/${slugOf(id)}/`;
export const towardUrl = (id: string): string => `/toward/${slugOf(id)}/`;
export const turnUrl = (ring: string, area: string): string => `${ringUrl(ring)}${slugOf(area)}/`;

export type Ring = { slug: string; label: string; id?: string; years?: string; desc?: string };
const NAMES = (JSON.parse(readFileSync(path(ROOT, 'schema', 'rings.json'), 'utf8')) as { rings: { slug: string; label: string }[] }).rings;
/** All rings from the first outwards. A ring without `id` has no record yet: a name, and no years. */
export const rings = (store: Store): Ring[] => NAMES.map((n) => {
  const c = store.chapters.find((x) => slugOf(x.id) === n.slug);
  return c ? { slug: n.slug, label: c.label, id: c.id, years: chapterYears(c), desc: store.byId.get(c.id)?.desc ?? '' } : n;
});

export const nextArea = (store: Store, a: Area): Area => store.areas[(store.areas.indexOf(a) + 1) % store.areas.length]!;
export const areaBefore = (store: Store, a: Area): Area => store.areas.at(store.areas.indexOf(a) - 1)!;
export const areaOf = (store: Store, id: string | undefined): Area | undefined => (id ? store.areas.find((a) => a.id === id) : undefined);
export const shortOf = (a: Area): string => String(a.short);

const COUNT = NAMES.length;
const radius = (i: number): number => 24 + i * 12.6;
const width = (i: number): number => Number((2 + i * 0.33).toFixed(2));
const at = (r: number, deg: number): string => `${(200 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)} ${(200 - r * Math.cos((deg * Math.PI) / 180)).toFixed(1)}`;
/** A point on the way out of an angle, for the stitch that leads from one ring to the next. */
const along = (r: number, deg: number, by: number): string => {
  const a = (deg * Math.PI) / 180;
  return `${(200 + r * Math.sin(a) + by * Math.cos(a)).toFixed(1)} ${(200 - r * Math.cos(a) + by * Math.sin(a)).toFixed(1)}`;
};
const arc = (r: number, from: number, to: number): string => `M${at(r, from)}A${r.toFixed(1)} ${r.toFixed(1)} 0 ${to - from > 180 ? 1 : 0} 1 ${at(r, to)}`;
/** Ring `i`, with the stitch from the ring inside it. The seam lies between the west and the north. */
function ringPath(i: number): string {
  const [r, inner] = [radius(i), i ? radius(i - 1) : 12];
  const step = r * 0.1;
  return `M${at(inner, 316)}C${along(inner, 316, step)} ${along(r, -28, -step)} ${at(r, -28)}A${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${at(r, 316)}`;
}

export type CoilOpts = {
  /** The slug of the ring that the page speaks of. */
  ring?: string;
  /** The place of the direction in its order, from 0. */
  turn?: number;
  /** The rings that have a page are links for a pointer. */
  links?: boolean;
};
export function coil(store: Store, o: CoilOpts = {}): Raw {
  const here = o.ring ? NAMES.findIndex((n) => n.slug === o.ring) : -1;
  const lines = rings(store).map((r, i) => {
    const line = h`<path class="${r.id ? 'told' : 'wait'}${i === here ? ' here' : ''}" d="${ringPath(i)}" stroke-width="${width(i) + (i === here ? 2.5 : 0)}"/>`;
    return o.links && r.id ? h`<a href="${ringUrl(r.id)}" tabindex="-1">${line}<path class="reach" d="${ringPath(i)}"/></a>` : line;
  });
  const marked = o.turn === undefined ? [] : here >= 0 ? [here] : NAMES.map((_n, i) => i);
  const mark = marked.length ? h`<svg class="mark" data-turn="${o.turn!}" viewBox="0 0 400 400" width="400" height="400">${marked.map((i) => h`<path d="${arc(radius(i), -28, 28)}" stroke-width="${width(i) + (here >= 0 ? 6 : 1)}"/>`)}</svg>` : '';
  return h`<div class="coil" aria-hidden="true"><svg viewBox="0 0 400 400" width="400" height="400"><path class="rivers" d="M190 213C196 207 199 204 200 198M211 211C205 206 201 203 200 198V188"/>${lines}</svg>${mark}</div>`;
}

/** The small sign of a direction: one ring with its fifth drawn thicker. */
export const sign = (turn: number): Raw => h`<svg class="sign" data-turn="${turn}" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M${raw('14.0 8.9A18 18 0 0 1 34.0 8.9')}"/></svg>`;

/** The land in five equal parts, with one line for all. */
export const fifths = (): Raw => h`<svg class="fifths" viewBox="0 0 400 400" width="400" height="400" aria-hidden="true">${[0, 1, 2, 3, 4].map((d) => h`<path d="${arc(180, d * 72 - 32, d * 72 + 32)}L${at(56, d * 72 + 24)}A56 56 0 0 0 ${at(56, d * 72 - 24)}Z"/>`)}</svg>`;
export const RINGS = COUNT;
