// NusaStat — router and shell. Hash routes, one page per topic; the header and
// footer are shared, the main element is re-rendered per route. No network,
// no framework: the views in views.js return HTML strings and bind their own
// controls after render.

import { META } from './data.js';
import {
  viewHome, bindHome,
  viewPopulation, bindPopulation,
  viewEconomy, bindEconomy,
  viewPricesLabour, bindPricesLabour,
  viewSociety, bindSociety,
  viewProvinces, bindProvinces,
  viewAbout, bindAbout,
} from './views.js';

const ROUTES = {
  '/': { title: 'Beranda', view: viewHome, bind: bindHome },
  '/penduduk': { title: 'Penduduk', view: viewPopulation, bind: bindPopulation },
  '/ekonomi': { title: 'Ekonomi', view: viewEconomy, bind: bindEconomy },
  '/harga-kerja': { title: 'Harga & Kerja', view: viewPricesLabour, bind: bindPricesLabour },
  '/masyarakat': { title: 'Masyarakat', view: viewSociety, bind: bindSociety },
  '/provinsi': { title: 'Provinsi', view: viewProvinces, bind: bindProvinces },
  '/tentang-data': { title: 'Tentang Data', view: viewAbout, bind: bindAbout },
};

const NAV = [
  ['/', 'Beranda'],
  ['/penduduk', 'Penduduk'],
  ['/ekonomi', 'Ekonomi'],
  ['/harga-kerja', 'Harga & Kerja'],
  ['/masyarakat', 'Masyarakat'],
  ['/provinsi', 'Provinsi'],
  ['/tentang-data', 'Tentang Data'],
];

const app = document.getElementById('app');

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  const match = ROUTES[path] ?? ROUTES['/'];
  document.title = `${match.title} — ${META.siteName} · Statistik Indonesia`;
  app.innerHTML = match.view();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
    if (a.getAttribute('href') === `#${path}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  match.bind();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
