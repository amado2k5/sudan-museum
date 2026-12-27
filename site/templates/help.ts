// The two pages on helping the museum: Volunteer and Donate. The rings, directions and languages that wait are read from
// the records, so a page never asks for what the museum tells by now. docs/engineering/03-information-architecture.md, section 2.32.
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { h, join, num, type Raw } from '#engine/site/lib/html.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { rings, towardUrl } from './coil.ts';
import { block, letters, link, SHOP } from './shell.ts';

/** The first sentence of a page, and its blocks. */
type Page = [first: string, body: Raw];

/** The ways to give, as https://islam.museum/en/support/ named them on 27 December 2026. They belong to the whole family. */
const MONTHLY = [
  ['Patreon', 'https://www.patreon.com/14118699/join', 'A membership, month by month.'],
  ['GitHub Sponsors', 'https://github.com/sponsors/amado2k5', 'Monthly, or one time only.'],
  ['Raisely', 'https://build-islam-museum.raiselysite.com/', 'Monthly, or one time only.'],
] as const;
const OTHERS = [
  ['PayPal', 'https://www.paypal.com/donate/?business=KHXBWQAVZK3VE&no_recurring=0&item_name=Support+islam.museum%21+An+ad-free%2C+open-source+archive+mapping+14+centuries+of+Islamic+history%2C+figures%2C+and+heritage.&currency_code=CAD'],
  ['GoFundMe', 'https://www.gofundme.com/f/help-keep-islammuseum-free-for-everyone'],
  ['LaunchGood', 'https://www.launchgood.com/v4/campaign/build_the_worlds_first_open_digital_museum_of_islam_islammuseum'],
  ['Buy Me a Coffee', 'https://buymeacoffee.com/islammuseum'],
] as const;

export function volunteer(store: Store): Page {
  const of = (cls: string): R[] => store.byClass.get(cls) ?? [];
  const all = rings(store);
  const told = all.filter((r) => r.id);
  const waiting = all.filter((r) => !r.id);
  const places = of('place');
  const empty = store.areas.filter((a) => !places.some((p) => p.area === a.id));
  const languages = of('topic').filter((r) => r.kind === 'language');
  return ['Two rivers meet at Khartoum and go on as one. Here, what is written in books can meet what people know.', h`<section class="block prose"><p>AI agents built this museum from open sources. No human historian has reviewed its texts. If you know a town, a language or an age of Sudan, you can see what the agents did not see. The work is not paid.</p></section>
${waiting.length ? block('untold', 'The rings that are not told yet', h`<p>Each ring of the museum is an age of Sudan. The museum tells <span data-claim="records:period">${num(told.length)}</span> ${told.length === 1 ? 'ring' : 'rings'} so far. These still wait for good sources:</p><ul class="ring-list small">${waiting.map((r) => h`<li><p class="name">${r.label}</p></li>`)}</ul>`) : ''}
${block('lacks', 'What else is missing', h`<ul>${empty.length ? h`<li>No town or village is told yet in ${join(empty.map((a) => h`<a href="${towardUrl(a.id)}">${a.label.replace(/^The /, 'the ')}</a>`), ' and in ')}.</li>` : ''}
<li>${languages.length ? h`Of all the languages of Sudan, only ${languages.length === 1 ? 'one has' : 'these have'} a page: ${join(languages.map(link), ', ')}.` : 'No language of Sudan has a page.'}</li>
${of('group').length ? '' : h`<li>No people of Sudan has a page of its own yet.</li>`}
${of('media').length ? '' : h`<li>The museum shows no picture of a place or an object yet.</li>`}</ul>`, 'prose')}
${block('bring', 'What you can bring', h`<ul><li><strong>A source.</strong> Name a book, an article or an archive that tells of one of the waiting rings. It helps most if others can open it too.</li>
<li><strong>A name.</strong> What do people call your town or village, and how is it written in Arabic, Nobiin, Beja, Fur, Zaghawa, Dinka, Nuer or another language?</li>
<li><strong>A careful reading.</strong> Read a page on a subject that you know, and tell us what is wrong and what is left out. If your family or your people tells a story in another way, tell us that too, and where it is written.</li>
<li><strong>A photograph that you took in the past.</strong> The museum can show it only if you allow everybody to use it under an open licence. Your name then stands beside it. Please write first, and send no picture of human remains.</li>
<li><strong>Work on the programs.</strong> They are open in <a href="${repositoryUrl()}" rel="external">${t('about.code')}</a>.</li></ul>`, 'prose')}
${block('safe', 'Stay safe', h`<p>There is war in Sudan. Nobody should take a risk for a museum. Please do not go to a dangerous place for us, and do not take photographs where that is unsafe or forbidden. Do not dig at an old site, and do not take anything away from it.</p>
<p>If you had to leave your home, you do not have to tell us where you are now. Please send nothing about where soldiers or other people are today, and no names of private people. The museum takes no side in the war.</p>`, 'prose')}
${block('start', 'How to start', h`<p>Send a letter to ${letters()}. Say what you know and which ring, direction or page it belongs to. A few lines are enough.</p>
<p>What you send is compared with sources before it stands on a page, because every statement here has to name one.</p>
<p>islam.museum, the parent of this museum, has <a href="https://islam.museum/en/volunteer/" rel="external">a page for volunteers</a> too.</p>`, 'prose')}`];
}

const gifts = (list: readonly (readonly [name: string, url: string, note?: string])[]): Raw => h`<ul class="rows">${list.map(([name, url, note]) => h`<li><p class="name"><a href="${url}" rel="external">${name}</a></p>${note ? h`<p class="desc">${note}</p>` : ''}</li>`)}</ul>`;

export function donate(): Page {
  return ['You can read everything here for free. If you would like to give something back, this page shows how.', h`${block('one-river', 'One river for all the museums', h`<p>North of Khartoum the Blue Nile and the White Nile share one bed. Gifts to our museums flow together in the same way. They go to <a href="https://islam.museum/" rel="external">islam.museum</a>, the parent of this museum, and serve its whole family of museums. You cannot give to the museum of Sudan alone.</p>
<p>The founder of islam.museum pays for the museums. islam.museum <a href="https://islam.museum/en/support/" rel="external">shows the costs</a>.</p>`, 'prose')}
${block('monthly', 'Give every month', gifts(MONTHLY))}
${block('gifts', 'More ways to give', gifts(OTHERS))}
${block('know', 'Good to know', h`<ul><li>Each link leads to the site of another service. You pay there, and the museum never sees your card.</li>
<li>A gift buys no access and no say over the content. Nobody has to give in order to read.</li>
<li>The money does not go to people in need in Sudan. If you want to help them, please give to an aid organisation.</li></ul>
<p>If you have a question about a gift, write to ${letters()}.</p>`, 'prose')}
${block('no-money', 'You can help without money', h`<ul class="rows"><li><p class="name"><a href="/about/volunteer/">${t('help.volunteer')}</a></p><p class="desc">Bring a source, a name or a careful reading.</p></li><li><p class="name"><a href="${SHOP}" rel="external">${t('help.shop')}</a></p><p class="desc">Or visit the shop of the family of islam.museum.</p></li></ul>`)}`];
}
