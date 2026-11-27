/* ─── RENK TEMALARI ──────────────────────────────────────────────
   Token'lar css/base.css içinde [data-theme="..."] bloklarında.
   'orman' varsayılandır (:root) → data-theme özniteliği konmaz.
   bg: native/ilk boyama zemini (meta theme-color için). */

export var THEMES = [
  { id: 'orman',    name: 'Orman',    bg: '#FAF7F2' },
  { id: 'lacivert', name: 'Lacivert', bg: '#F5F0E6' },
  { id: 'kiremit',  name: 'Kiremit',  bg: '#FBF3EC' },
  { id: 'lavanta',  name: 'Lavanta',  bg: '#FFF5EF' },
  { id: 'gece',     name: 'Gece',     bg: '#14161B' },
];

var THEME_KEY = 'hangiDuyguTheme';

function findTheme(id) {
  return THEMES.find(function(t) { return t.id === id; }) || THEMES[0];
}

export function loadTheme() {
  try { return findTheme(localStorage.getItem(THEME_KEY)); }
  catch (e) { return THEMES[0]; }
}

export function applyTheme(theme) {
  var root = document.documentElement;
  if (theme.id === THEMES[0].id) root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', theme.id);

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme.bg);

  try { localStorage.setItem(THEME_KEY, theme.id); } catch (e) { /* yoksay */ }
}

export function nextTheme(current) {
  var i = THEMES.findIndex(function(t) { return t.id === current.id; });
  return THEMES[(i + 1) % THEMES.length];
}
