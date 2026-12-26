// Every record by its name, for a visitor without a script. docs/engineering/03-information-architecture.md, sections
// 2.27 and 2.28.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, listView, type AzView, type ListPage } from '#engine/site/kit/views.ts';
import { h, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { byName } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { RECORD_CLASSES } from './record.ts';
import { block, frame, JUDGED, plate, row, ways } from './shell.ts';

export const LISTED = [...RECORD_CLASSES, 'story'] as const;
/** A kind whose word carries a judgment has no list of its own. */
const judged = (cls: string, kind: string): boolean => cls === 'event' && JUDGED.has(kind);

const letters = (v: AzView, cls: string, here = ''): Raw => h`<nav class="letters" aria-label="${t('list.letters')}"><ul>${v.letters.map((l) => h`<li><a href="${l.url}"${l.letter === here ? raw(' aria-current="true"') : ''}>${l.letter.toUpperCase()}</a> <span class="meta" data-claim="records:${cls}:letter:${l.letter}">${num(l.count)}</span></li>`)}</ul></nav>`;
const claim = (store: Ctx['store'], cls: string, name: string, n: number): Raw => h`<p class="meta"><span data-claim="${name}">${num(n)}</span> ${n === 1 ? store.schema.classes[cls]!.label : store.schema.classes[cls]!.plural}</p>`;

export function namesPages(ctx: Ctx): void {
  const { store } = ctx;
  const classes = store.schema.classes;
  const title = t('names.title');
  ctx.page('/by-name/', frame(store, { url: '/by-name/', title, desc: t('names.desc'), page: 'names' }, h`${plate({ title })}
<section class="block"><ul class="rows">${LISTED.map((c) => h`<li><p class="name"><a href="/by-name/${c}/">${capital(classes[c]!.plural)}</a></p>${claim(store, c, `records:${c}`, store.byClass.get(c)?.length ?? 0)}</li>`)}</ul></section>
${ways([{ text: t('ways.rings'), href: '/ring/' }, { text: t('ways.directions'), href: '/toward/' }])}`), { family: 'names' });

  for (const cls of LISTED) {
    const items = (store.byClass.get(cls) ?? []).slice().sort(byName);
    const base = `/by-name/${cls}/`;
    const plural = capital(classes[cls]!.plural);
    const name = t('names.class', plural);
    const v = azView(store, { base, items });
    const kinds = [...Map.groupBy(items, (r) => r.kind)].filter(([k]) => !judged(cls, k)).sort(([a], [b]) => (a < b ? -1 : 1));
    const list = (rows: ListPage['rows']): Raw => h`<ul class="rows">${rows.map((r) => row(store, r.r, { anchor: true }))}</ul>`;
    const many = kinds.length > 1 || cls === 'object';
    ctx.page(base, frame(store, { url: base, title: name, desc: t('names.class.desc', plural), page: 'names' }, h`${plate({ title: name, lines: [claim(store, cls, `records:${cls}`, items.length)] })}
${items.length ? h`<section class="block">${letters(v, cls)}</section>` : h`<section class="block"><p>${t('list.empty')}</p></section>`}
${v.featured.length ? block('best', t('names.best'), list(v.featured)) : ''}
${many ? block('kinds', t('names.kinds'), h`<ul class="short wide">${kinds.map(([k, l]) => h`<li><a href="${base}kind/${k}/">${capital(store.schema.kinds[cls]?.[k]?.[1] ?? k)}</a> <span class="meta" data-claim="records:${cls}:kind:${k}">${num(l.length)}</span></li>`)}</ul>`) : ''}
${ways([{ text: title, href: '/by-name/' }])}`), { family: 'names' });

    const pages = (p: ListPage, at: string, claimed: string, nav: Raw | '', next: { text: string; href: string } | undefined): void => {
      const full = p.n > 1 ? `${at}, ${t('list.page', num(p.n), num(p.pages))}` : at;
      ctx.page(p.url, frame(store, { url: p.url, title: full, desc: t('names.list.desc', full), page: 'letter' }, h`${plate({ title: full, lines: [claim(store, cls, claimed, p.total)] })}<section class="block">${nav}${list(p.rows)}</section>
${ways([p.next ? { text: t('list.next'), href: p.next } : '', p.prev ? { text: t('list.prev'), href: p.prev } : '', next, { text: plural, href: base }, { text: title, href: '/by-name/' }])}`), { family: 'letter' });
    };
    v.letters.forEach((l, i) => {
      const after = v.letters[i + 1];
      for (const p of l.pages) pages(p, `${plural}: ${l.letter.toUpperCase()}`, `records:${cls}:letter:${l.letter}`, letters(v, cls, l.letter), after && { text: t('names.next', after.letter.toUpperCase()), href: after.url });
    });
    if (many) for (const [k, l] of kinds) for (const p of listView(store, { base: `${base}kind/${k}/`, items: l })) pages(p, `${plural}: ${store.schema.kinds[cls]?.[k]?.[1] ?? k}`, `records:${cls}:kind:${k}`, '', undefined);
  }
}
