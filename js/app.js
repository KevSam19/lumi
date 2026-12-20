import { icon, brandMark } from './icons.js';
import { go, back, parseRoute } from './nav.js';
import { applyTheme, toggleTheme, settings, saveSettings } from './store.js';
import { toast, errorState, emptyState } from './ui.js';
import { Companion } from './lumi.js';
import { LumiBus } from './lumi-bus.js';
import { startTutorial } from './tutorial.js';

import * as home from './modules/home.js';
import * as library from './modules/library.js';
import * as tools from './modules/tools.js';
import * as favorites from './modules/favorites.js';
import * as space from './modules/space.js';
import * as searchpage from './modules/searchpage.js';
import * as meds from './modules/meds.js';
import * as procs from './modules/procs.js';
import * as material from './modules/material.js';
import * as nom from './modules/nom.js';
import * as academia from './modules/academia.js';
import * as calculators from './modules/calculators.js';
import * as references from './modules/references.js';
import * as patients from './modules/patients.js';

const ROUTES = [
  [/^\/inicio\/?$/, home.render],
  [/^\/biblioteca\/?$/, library.render],
  [/^\/herramientas\/?$/, tools.render],
  [/^\/favoritos\/?$/, favorites.render],
  [/^\/espacio\/?$/, space.render],
  [/^\/buscar\/?$/, searchpage.render],

  [/^\/medicamentos\/?$/, meds.renderList],
  [/^\/medicamentos\/(?<id>[^/]+)\/?$/, meds.renderDetail],

  [/^\/procedimientos\/?$/, procs.renderList],
  [/^\/procedimientos\/(?<id>nuevo)\/?$/, procs.renderEditor],
  [/^\/procedimientos\/editar\/(?<id>[^/]+)\/?$/, procs.renderEditor],
  [/^\/procedimientos\/(?<id>[^/]+)\/?$/, procs.renderDetail],

  [/^\/material\/?$/, material.renderList],
  [/^\/material\/(?<id>nuevo)\/?$/, material.renderEditor],
  [/^\/material\/editar\/(?<id>[^/]+)\/?$/, material.renderEditor],
  [/^\/material\/(?<id>[^/]+)\/?$/, material.renderDetail],

  [/^\/nom\/?$/, nom.renderList],
  [/^\/nom\/(?<id>[^/]+)\/?$/, nom.renderDetail],

  [/^\/academia\/?$/, academia.renderHome],
  [/^\/academia\/tarjetas\/?$/, academia.renderCards],
  [/^\/academia\/cuestionario\/(?<id>[^/]+)\/?$/, academia.renderQuiz],
  [/^\/academia\/caso\/(?<id>[^/]+)\/?$/, academia.renderCaso],
  [/^\/academia\/(?<materia>[^/]+)\/?$/, academia.renderMateria],

  [/^\/calculadoras\/?$/, calculators.renderList],
  [/^\/calculadoras\/(?<id>[^/]+)\/?$/, calculators.renderDetail],

  [/^\/referencias\/?$/, references.render],

  [/^\/pacientes\/?$/, patients.renderList],
  [/^\/pacientes\/(?<id>nuevo)\/?$/, patients.renderEditor],
  [/^\/pacientes\/editar\/(?<id>[^/]+)\/?$/, patients.renderEditor],
  [/^\/pacientes\/(?<id>[^/]+)\/?$/, patients.renderDetail]
];

const TABS = [
  { id:'inicio', label:'Inicio', icon:'home', route:'/inicio' },
  { id:'biblioteca', label:'Biblioteca', icon:'library', route:'/biblioteca' },
  { id:'herramientas', label:'Herramientas', icon:'tools', route:'/herramientas' },
  { id:'favoritos', label:'Favoritos', icon:'star', route:'/favoritos' },
  { id:'espacio', label:'Mi espacio', icon:'user', route:'/espacio' }
];

const BASE_TITLES = {
  '/inicio': { title:'LUMI', sub:'Aprende, descubre y cuida' },
  '/biblioteca': { title:'Biblioteca', sub:'Todo tu conocimiento clínico' },
  '/herramientas': { title:'Herramientas', sub:'Calcula, consulta y decide' },
  '/favoritos': { title:'Favoritos', sub:'Tu colección guardada' },
  '/espacio': { title:'Mi espacio', sub:'Ajustes, privacidad y datos' },
  '/buscar': { title:'Buscar', sub:'Toda la biblioteca' },
  '/medicamentos': { title:'Medicamentos', sub:'Catálogo farmacológico', parent:'/biblioteca' },
  '/procedimientos': { title:'Procedimientos', sub:'Guías paso a paso', parent:'/biblioteca' },
  '/material': { title:'Material médico', sub:'Galería fotográfica', parent:'/biblioteca' },
  '/nom': { title:'Biblioteca NOM', sub:'Normas oficiales resumidas', parent:'/biblioteca' },
  '/academia': { title:'Academia', sub:'Estudia y practica', parent:'/biblioteca' },
  '/calculadoras': { title:'Calculadoras', sub:'Cálculo clínico explicado', parent:'/herramientas' },
  '/referencias': { title:'Referencias clínicas', sub:'Rangos, escalas y guías', parent:'/herramientas' },
  '/pacientes': { title:'Pacientes personales', sub:'Tu libreta privada', parent:'/espacio' }
};

const view = document.getElementById('view');
const appbar = document.getElementById('appbar');
const tabbar = document.getElementById('tabbar');
const layer = document.getElementById('lumi-layer');

let companion = null;
let currentBar = { title:'', sub:'', back:false, fallback:'/inicio' };
let lastPath = null;
let currentDepth = 0;
let popFlag = false;

function baseOf(path){ return '/' + (path.split('/')[1] || 'inicio'); }

function tabFor(path){
  const base = baseOf(path);
  if (base === '/inicio') return 'inicio';
  if (['/biblioteca', '/medicamentos', '/procedimientos', '/material', '/nom', '/academia'].includes(base)) return 'biblioteca';
  if (['/herramientas', '/calculadoras', '/referencias'].includes(base)) return 'herramientas';
  if (base === '/favoritos') return 'favoritos';
  if (['/espacio', '/pacientes'].includes(base)) return 'espacio';
  return null;
}

function paintBar(){
  const activeTab = tabFor(currentBar.path || '');
  const showBack = currentBar.back || !activeTab;
  appbar.innerHTML = `
    <div class="appbar-row">
      ${showBack
        ? `<button class="back-btn" id="bar-back" aria-label="Volver">${icon('arrowLeft')} <span>Volver</span></button>`
        : `<div class="brand"><span class="brand-mark">${brandMark()}</span></div>`}
      <div class="appbar-title" style="min-width:0;flex:1">
        <span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHTML(currentBar.title)}</span>
        ${currentBar.sub ? `<small style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block">${escapeHTML(currentBar.sub)}</small>` : ''}
      </div>
      <div class="appbar-actions">
        <button class="icon-btn ghost" id="bar-theme" aria-label="Cambiar tema">${icon(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon')}</button>
        <button class="icon-btn ghost" id="bar-search" aria-label="Buscar">${icon('search')}</button>
      </div>
    </div>`;
  const bb = appbar.querySelector('#bar-back');
  if (bb) bb.addEventListener('click', () => back(currentBar.fallback || '/inicio'));
  appbar.querySelector('#bar-theme').addEventListener('click', () => {
    const t = toggleTheme();
    appbar.querySelector('#bar-theme').innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
  });
  appbar.querySelector('#bar-search').addEventListener('click', () => go('/buscar'));
}

function escapeHTML(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c])); }

let activeTabId = null;

function moveTabInd(activeId){
  const ind = tabbar.querySelector('.tab-ind');
  if (!ind) return;
  const active = activeId ? tabbar.querySelector(`.tab[data-tab="${activeId}"]`) : null;
  if (!active) { ind.style.opacity = '0'; return; }
  ind.style.opacity = '1';
  ind.style.width = active.offsetWidth + 'px';
  ind.style.transform = `translateX(${active.offsetLeft}px)`;
}

function paintTabs(activeId){
  activeTabId = activeId;
  if (!tabbar.dataset.ready) {
    tabbar.innerHTML = `<div class="tabbar-inner"><span class="tab-ind" aria-hidden="true"></span>${TABS.map(t => `
      <button class="tab" data-tab="${t.id}" data-route="${t.route}">
        ${icon(t.icon)}<span>${escapeHTML(t.label)}</span>
      </button>`).join('')}</div>`;
    tabbar.dataset.ready = '1';
    tabbar.addEventListener('click', e => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      const route = b.dataset.route;
      if (route === location.hash.replace(/^#/, '')) { window.scrollTo({ top:0, behavior:'smooth' }); return; }
      go(route);
    });
  }
  tabbar.querySelectorAll('.tab').forEach(t => {
    const on = t.dataset.tab === activeId;
    t.classList.toggle('on', on);
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
  moveTabInd(activeId);
}

function matchRoute(path){
  for (const [re, handler] of ROUTES) {
    const m = re.exec(path);
    if (m) return { handler, params: { ...(m.groups || {}) } };
  }
  return null;
}

function setBar({ title, sub = '', back = false, fallback = '/inicio', path = '' }){
  currentBar = { title, sub, back, fallback, path };
  paintBar();
  document.title = title && title !== 'LUMI' ? `${title} · LUMI` : 'LUMI — Aprende, descubre y cuida';
}

document.addEventListener('lumi:locked', () => {
  const path = location.hash.replace(/^#/, '') || '/inicio';
  if (path.startsWith("/pacientes") || path.startsWith("/espacio")) renderRoute();
});
window.addEventListener('lumi:title', e => {
  const d = e.detail || {};
  const base = BASE_TITLES[baseOf(location.hash.slice(1) || '/inicio')] || {};
  setBar({
    title: d.title || currentBar.title,
    sub: d.sub !== undefined ? d.sub : currentBar.sub,
    back: d.back !== undefined ? !!d.back : currentBar.back,
    fallback: d.backTo || currentBar.fallback || base.parent || '/inicio',
    path: currentBar.path
  });
});

window.addEventListener('popstate', () => { popFlag = true; });

function renderNotFound(path){
  view.innerHTML = emptyState({
    iconName:'search', title:'Esta página no existe',
    text:`No encontramos la ruta “${path}”. Puede que el enlace esté incompleto o que la sección se haya movido.`,
    actionLabel:'Ir al inicio', actionId:'nf-home'
  });
  view.querySelector('#nf-home').addEventListener('click', () => go('/inicio'));
}

let revealIO = null;
function setupReveal(scope){
  if (revealIO) { try { revealIO.disconnect(); } catch {} revealIO = null; }
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = Array.from(scope.children).filter(el => el.classList && (el.classList.contains('section') || el.classList.contains('detail-hero') || el.classList.contains('calc-card')));
  if (!nodes.length) return;
  if (reduce || typeof IntersectionObserver === 'undefined') { nodes.forEach(n => n.classList.add('reveal', 'in')); return; }
  let i = 0;
  revealIO = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      en.target.classList.add('in');
      if (revealIO) revealIO.unobserve(en.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  for (const n of nodes) {
    n.classList.add('reveal');
    n.style.transitionDelay = Math.min(i++, 5) * 50 + 'ms';
    n.addEventListener('transitionend', () => { n.style.transitionDelay = ''; }, { once:true });
    revealIO.observe(n);
  }
}

let renderSeq = 0;
async function renderRoute(){
  const { path, query } = parseRoute();
  const canonical = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const my = ++renderSeq;

  if (popFlag) {
    currentDepth = (history.state && typeof history.state.lumiDepth === 'number') ? history.state.lumiDepth : Math.max(0, currentDepth - 1);
    popFlag = false;
  }
  if (canonical !== lastPath) {
    if (lastPath !== null && !window.__lumiNavReplace) currentDepth += 1;
    lastPath = canonical;
  }
  window.__lumiNavReplace = false;
  try { history.replaceState({ ...(history.state || {}), lumiDepth: currentDepth }, ''); } catch {}
  window.__lumiDepth = currentDepth;

  const base = baseOf(canonical);
  const baseInfo = BASE_TITLES[base] || {};
  const match = matchRoute(canonical);
  const activeTab = tabFor(canonical);

  LumiBus.hero = null;
  paintTabs(match && activeTab ? activeTab : null);

  try { saveSettings({ lastRoute: canonical }); } catch {}

  if (!match) {
    setBar({ title:'Página no encontrada', sub:'', back:true, fallback:'/inicio', path:canonical });
    renderNotFound(canonical);
    window.scrollTo(0, 0);
    if (companion) { companion.onRoute(canonical); LumiBus.react('error', 1500); }
    return;
  }

  setBar({
    title: baseInfo.title || 'LUMI',
    sub: baseInfo.sub || '',
    back: !activeTab,
    fallback: baseInfo.parent || (canonical === '/buscar' ? '/inicio' : '/inicio'),
    path: canonical
  });

  view.style.animation = 'none';
  void view.offsetWidth;
  view.style.animation = '';
  view.setAttribute('aria-busy', 'true');

  if (companion) companion.onRoute(canonical);

  try {
    await match.handler(view, { params: match.params, query });
  } catch (err) {
    console.error('[LUMI] Error al renderizar', canonical, err);
    if (my === renderSeq) {
      view.innerHTML = errorState('No se pudo cargar esta sección. Revisa tu almacenamiento o inténtalo de nuevo.', 'Reintentar');
      const btn = view.querySelector('[data-retry]');
      if (btn) btn.addEventListener('click', () => renderRoute());
    }
  }
  if (my !== renderSeq) return;
  view.removeAttribute('aria-busy');
  setupReveal(view);
  window.scrollTo(0, 0);
}

function initPWA(){
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    window.__lumiInstall = e;
  });
  window.addEventListener('appinstalled', () => {
    window.__lumiInstall = null;
    toast('LUMI instalada en tu dispositivo');
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope:'./' }).catch(err => {
        console.warn('[LUMI] SW no registrado:', err && err.message);
      });
    });
  }
}

function init(){
  applyTheme();
  companion = new Companion(layer);
  LumiBus.companion = companion;
  companion.onRoute('/inicio');
  companion.hide();

  paintBar();
  paintTabs(null);

  window.addEventListener('hashchange', renderRoute);
  window.addEventListener('scroll', () => {
    appbar.classList.toggle('scrolled', window.scrollY > 6);
  }, { passive:true });

  window.addEventListener('resize', () => { moveTabInd(activeTabId); if (companion) companion.place(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTabInd(activeTabId)).catch(() => {});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && companion) companion.touch();
  });

  if (!location.hash || location.hash === '#') {
    const last = settings().lastRoute;
    const start = last && last.startsWith('/') && last !== '/inicio' ? last : '/inicio';
    history.replaceState({ lumiDepth:0 }, '', '#' + start);
  }
  renderRoute();

  if (!settings().onboarded) {
    setTimeout(() => {
      startTutorial({ force:true, onDone: () => { if (companion) companion.onRoute(lastPath || '/inicio'); } });
    }, 650);
  }

  initPWA();
}

init();
