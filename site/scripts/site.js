// On every page of The Confluence: the switch of the theme, and the field of the band.
import { searchAddress } from './search-keys.js';

const root = document.documentElement;

// The switch says the theme that it gives.
const button = document.querySelector('[data-switch="theme"]');
if (button) {
  const dark = () => (root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const paint = () => { button.textContent = dark() ? button.dataset.light : button.dataset.dark; };
  button.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* The choice then holds for this page. */ }
    paint();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
  paint();
  button.hidden = false;
}

// The words go behind the "#" of the address, which a browser sends to no server.
for (const form of document.querySelectorAll('form[data-find]')) {
  form.addEventListener('submit', (event) => {
    const words = form.querySelector('input')?.value.trim();
    if (!words) return;
    event.preventDefault();
    location.assign(searchAddress(words));
  });
}
