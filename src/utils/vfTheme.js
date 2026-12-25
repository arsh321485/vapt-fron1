/**
 * Light / dark theme of the marketing pages.
 *
 * The choice is kept in localStorage ('vf-theme') and shown as the class vf-light on
 * <html>. The class is only ever set while a marketing page is on screen, so the
 * dashboard always stays on its own styles. See src/assets/vfx-theme.css.
 */

const STORAGE_KEY = 'vf-theme';
const LIGHT_CLASS = 'vf-light';
const DARK_CLASS = 'vf-dark'; // marketing page in the dark theme; see src/assets/auth-dark.css
const DARK_SURFACE_CLASS = 'vf-dk';

// Pages that use the marketing design.
export const MARKETING_PATHS = [
  '/',
  '/home',
  '/features',
  '/pricingplan',
  '/knowledge-base',
  '/how-vaptfix-works',
  '/our-team',
  '/partner',
  '/partner-lead-portal',
  '/live',
  '/nvidia-inception',
  '/experience',
  '/privacy',
  '/terms',
  '/support',
  '/dpa',
  '/sub-processors',
];

export function isMarketingPath(path) {
  return MARKETING_PATHS.includes(String(path || '').replace(/\/+$/, '') || '/');
}

export function readTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function isLight() {
  return document.documentElement.classList.contains(LIGHT_CLASS);
}

/** True while a marketing page is shown in the dark theme. */
export function isDark() {
  return document.documentElement.classList.contains(DARK_CLASS);
}

let currentPath = '/';
let observer = null;
let tagTimer = 0;

function luminance(colour) {
  const m = /rgba?\(([^)]+)\)/.exec(colour);
  if (!m) return null;
  const p = m[1].split(',').map(parseFloat);
  return { l: 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2], a: p.length > 3 ? p[3] : 1 };
}

/**
 * In light mode, marks every element that still has a dark background with vf-dk,
 * so the text on it keeps its light colours.
 */
export function tagDarkSurfaces() {
  if (!isLight()) return;
  document.querySelectorAll('.vfx *, .vfx-float *, .vfx-float').forEach((node) => {
    if (node.tagName === 'CANVAS' || node.tagName === 'SCRIPT' || node instanceof SVGElement) return;
    const cs = getComputedStyle(node);
    let dark = false;
    const bg = luminance(cs.backgroundColor);
    if (bg && bg.a > 0.35) {
      dark = bg.l < 95;
    } else if (cs.backgroundImage && cs.backgroundImage.includes('gradient(')) {
      const stops = (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(luminance).filter((x) => x && x.a > 0.35);
      if (stops.length) dark = stops.reduce((t, x) => t + x.l, 0) / stops.length < 95;
    }
    if (dark !== node.classList.contains(DARK_SURFACE_CLASS)) node.classList.toggle(DARK_SURFACE_CLASS, dark);
  });
}

function scheduleTag() {
  clearTimeout(tagTimer);
  tagTimer = setTimeout(tagDarkSurfaces, 250);
}

function watchDom(on) {
  if (on && !observer && typeof MutationObserver === 'function') {
    observer = new MutationObserver(scheduleTag);
    observer.observe(document.body, { childList: true, subtree: true });
  } else if (!on && observer) {
    observer.disconnect();
    observer = null;
    clearTimeout(tagTimer);
  }
}

/** Shows the stored theme on marketing pages, and the dark (default) styles everywhere else. */
export function applyTheme(path = currentPath) {
  currentPath = path;
  const marketing = isMarketingPath(path);
  const light = marketing && readTheme() === 'light';
  document.documentElement.classList.toggle(LIGHT_CLASS, light);
  document.documentElement.classList.toggle(DARK_CLASS, marketing && !light);
  watchDom(light);
  if (light) scheduleTag();
  window.dispatchEvent(new CustomEvent('vf-theme-change', { detail: { light } }));
}

export function toggleTheme() {
  const next = readTheme() === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode: the toggle still works for this page */
    document.documentElement.classList.toggle(LIGHT_CLASS, next === 'light');
    document.documentElement.classList.toggle(DARK_CLASS, next === 'dark');
    return;
  }
  applyTheme();
}

let installed = false;

/** Keeps the theme in step with the route and with other open tabs. */
export function installTheme(router) {
  if (installed) return;
  installed = true;
  router.afterEach((to) => applyTheme(to.path));
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === STORAGE_KEY) applyTheme();
  });
}
