import { icon } from '../icons.js';
import { createLumi, TIPS } from '../lumi.js';
import { greeting, firstName, getRecent } from '../store.js';
import { listFavs } from '../favs.js';
import { searchAll } from '../search.js';
import { sheet, esc, debounce, emptyState } from '../ui.js';
import { go } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { MEDICAMENTOS } from '../data/medicamentos.js';
import { PROCEDIMIENTOS } from '../data/procedimientos.js';
import { NOMS } from '../data/nom.js';
import { CALCULADORAS } from '../data/calculadoras.js';
import { MATERIAL } from '../data/material.js';
import { TARJETAS } from '../data/academia.js';

const FEATURED = {
  label:'Medicamentos', kicker:'Catálogo clínico', icon:'pill', route:'/medicamentos',
  desc:'Cuidados, precauciones y presentación', count:`${MEDICAMENTOS.length} fichas`
};

const QUICK = [
  { label:'Procedimientos', desc:'Guías paso a paso', icon:'clipboard', color:'blue', route:'/procedimientos', count:PROCEDIMIENTOS.length },
  { label:'Calculadoras', desc:'Cálculo clínico rápido', icon:'calculator', color:'amber', route:'/calculadoras', count:CALCULADORAS.length },
  { label:'Academia', desc:'Tarjetas, quizzes y casos', icon:'graduation', color:'coral', route:'/academia', count:TARJETAS.length },
  { label:'Material médico', desc:'Galería fotográfica', icon:'camera', color:'violet', route:'/material', count:MATERIAL.length }
];

const MODULES = [
  { label:'Normas NOM', desc:'Normas oficiales resumidas', icon:'scale', color:'amber', route:'/nom' },
  { label:'Referencias', desc:'Rangos, escalas y guías', icon:'activity', color:'blue', route:'/referencias' },
  { label:'Biblioteca', desc:'Todo el contenido', icon:'library', color:'violet', route:'/biblioteca' },
  { label:'Mi espacio', desc:'Privacidad y ajustes', icon:'shield', color:'coral', route:'/espacio' }
];

const STATS = [
  { n:MEDICAMENTOS.length, label:'Medicamentos', route:'/medicamentos' },
  { n:PROCEDIMIENTOS.length, label:'Procedimientos', route:'/procedimientos' },
  { n:NOMS.length, label:'Normas NOM', route:'/nom' },
  { n:CALCULADORAS.length, label:'Calculadoras', route:'/calculadoras' }
];

function tile(m){
  return `<button class="tile ${m.color || ''}" data-go="${m.route}">
    <span class="tile-ic">${icon(m.icon)}</span>
    ${m.count != null ? `<span class="tile-count">${esc(m.count)}</span>` : ''}
    <span class="tile-name">${esc(m.label)}</span>
    <span class="tile-desc">${esc(m.desc)}</span>
    <span class="tile-arrow">${icon('arrowRight')}</span>
  </button>`;
}

function countUp(el){
  const to = Number(el.dataset.to) || 0;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!to || reduce || typeof requestAnimationFrame !== 'function' || typeof performance === 'undefined') { el.textContent = String(to); return; }
  const start = performance.now();
  const dur = 720;
  el.textContent = '0';
  const step = now => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(to * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export async function render(root){
  const name = firstName();
  const recent = getRecent().slice(0, 3);
  let favs = [];
  try { favs = (await listFavs()).slice(0, 8); } catch {}

  const heroLines = [
    'Hola, soy Lumi. Tócame cuando quieras un consejo.',
    'Recuerda: la información clínica se verifica siempre en la fuente original.',
    'Puedes guardar tus fichas favoritas con la estrella.',
    ...TIPS['/inicio']
  ];

  root.innerHTML = `
  <section class="hero" id="home-hero">
    <div class="hero-bubbles" aria-hidden="true">
      <i style="left:10%;bottom:14%;width:12px;height:12px;animation-duration:6s"></i>
      <i style="left:34%;bottom:8%;width:7px;height:7px;animation-duration:5s;animation-delay:1.2s"></i>
      <i style="left:56%;bottom:22%;width:15px;height:15px;animation-duration:7s;animation-delay:.6s"></i>
      <i style="left:20%;bottom:38%;width:5px;height:5px;animation-duration:4.5s;animation-delay:2s"></i>
      <i style="left:44%;bottom:52%;width:8px;height:8px;animation-duration:6.5s;animation-delay:1.8s"></i>
    </div>
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">${icon('sparkles')} LUMI · TU COPILOTO</p>
        <h1>${esc(greeting())}${name ? `,<br><span>${esc(name)}</span>` : ''}</h1>
        <p>¿Qué deseas consultar hoy? Aprende, descubre y cuida conmigo.</p>
      </div>
      <div class="hero-stage" id="hero-stage"></div>
    </div>
    <div class="hero-foot">
      <span class="pill">${icon('shield')} 100% privado</span>
      <span class="pill offline">${icon('wifiOff')} Sin internet</span>
    </div>
    <button class="hero-tip" id="hero-tip" type="button" aria-live="polite">
      <span class="hero-tip-ic">${icon('bulb')}</span>
      <span class="hero-tip-txt"><b>Consejo de Lumi</b><span id="hero-tip-text">${esc(heroLines[0])}</span></span>
      <span class="hero-tip-go">${icon('refresh')}</span>
    </button>
  </section>

  <div class="home-search">
    <div class="searchbar" role="search">
      ${icon('search')}
      <input id="home-search" type="search" placeholder="Busca medicamentos, NOM, procedimientos…" aria-label="Búsqueda global" autocomplete="off">
      <button class="clear" id="home-search-clear" aria-label="Limpiar">${icon('x')}</button>
    </div>
  </div>

  <section class="section stats-section">
    <div class="stats-card" role="group" aria-label="Contenido de tu biblioteca">
      ${STATS.map(st => `<button class="stat-cell" data-go="${st.route}">
        <span class="stat-num" data-to="${st.n}">${st.n}</span>
        <span class="stat-lbl">${esc(st.label)}</span>
      </button>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2 class="section-title">${icon('sparkles')} Accesos rápidos</h2>
      <button class="link-more" data-go="/biblioteca">Ver todo ${icon('chevron')}</button>
    </div>
    <div class="bento">
      <button class="bento-feature" data-go="${FEATURED.route}">
        <span class="bf-glow" aria-hidden="true"></span>
        <span class="bf-top">
          <span class="bf-ic">${icon(FEATURED.icon)}</span>
          <span class="bf-count">${esc(FEATURED.count)}</span>
        </span>
        <span class="bf-copy">
          <span class="bf-kicker">${esc(FEATURED.kicker)}</span>
          <b>${esc(FEATURED.label)}</b>
          <span class="bf-desc">${esc(FEATURED.desc)}</span>
        </span>
        <span class="bf-go">${icon('arrowRight')}</span>
      </button>
      <div class="grid grid-2 bento-grid">${QUICK.map(tile).join('')}</div>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2 class="section-title">${icon('star')} Tus favoritos</h2>
      ${favs.length ? `<button class="link-more" data-go="/favoritos">Ver todos ${icon('chevron')}</button>` : ''}
    </div>
    ${favs.length ? `<div class="hscroll">${favs.map(f => `
      <button class="mini-card" data-go="${esc(f.route)}">
        <span class="row-ic ${f.color || ''}">${icon(f.icon || 'star')}</span>
        <b>${esc(f.title)}</b>
        <span>${esc(f.sub || '')}</span>
        <span class="mini-go">${icon('arrowRight')}</span>
      </button>`).join('')}</div>`
    : `<button class="mini-empty" data-go="/biblioteca">
        <span class="row-ic coral">${icon('star')}</span>
        <span class="grow"><b>Aún no tienes favoritos</b><span>Toca la estrella en cualquier ficha para guardarla aquí.</span></span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>`}
  </section>

  ${recent.length ? `<section class="section">
    <div class="section-head"><h2 class="section-title">${icon('clock')} Continúa donde ibas</h2></div>
    <div class="list">${recent.map(r => `
      <button class="row" data-go="${esc(r.route)}">
        <span class="row-ic ${r.color || ''}">${icon(r.icon || 'bookOpen')}</span>
        <span class="row-body"><span class="row-title">${esc(r.title)}</span><span class="row-sub">${esc(r.type || 'Consulta')}</span></span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>`).join('')}</div>
  </section>` : ''}

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('layers')} Explora también</h2></div>
    <div class="explore-grid">${MODULES.map(m => `
      <button class="explore-tile" data-go="${m.route}">
        <span class="row-ic ${m.color || ''}">${icon(m.icon)}</span>
        <span class="explore-txt"><b>${esc(m.label)}</b><span>${esc(m.desc)}</span></span>
        ${icon('chevron')}
      </button>`).join('')}</div>
  </section>

  <section class="section">
    <div class="trust-card">
      <span class="trust-ic">${icon('shield')}</span>
      <div class="grow">
        <b>Tus datos se quedan contigo</b>
        <p>LUMI funciona sin conexión, no usa inteligencia artificial y guarda tu información solo en este dispositivo.</p>
        <button class="link-more" data-go="/espacio">Privacidad y respaldo ${icon('chevron')}</button>
      </div>
    </div>
  </section>
  <p class="home-foot">LUMI · Hecho para tu turno</p>`;

  root.querySelectorAll('.stat-num').forEach(countUp);

  const stage = root.querySelector('#hero-stage');
  const heroLumi = createLumi({ state:'welcome' });
  stage.appendChild(heroLumi.el);
  heroLumi.el.classList.add('ready');
  LumiBus.hero = heroLumi;

  const tipBtn = root.querySelector('#hero-tip');
  const tipText = root.querySelector('#hero-tip-text');
  let line = 0;
  let autoTimer = 0;
  let stateTimer = 0;

  function showLine(step, react){
    line = (line + step + heroLines.length) % heroLines.length;
    tipText.textContent = heroLines[line];
    tipText.classList.remove('swap');
    void tipText.offsetWidth;
    tipText.classList.add('swap');
    if (!react) return;
    const states = ['explain', 'wave', 'celebrate'];
    heroLumi.set(states[line % states.length]);
    clearTimeout(stateTimer);
    stateTimer = setTimeout(() => {
      if (document.body.contains(heroLumi.el)) heroLumi.set('idle');
    }, 1900);
  }
  function scheduleAuto(){
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      if (!document.body.contains(heroLumi.el)) return;
      showLine(1, false);
      scheduleAuto();
    }, 8000);
  }

  heroLumi.el.addEventListener('click', () => { showLine(1, true); scheduleAuto(); });
  tipBtn.addEventListener('click', () => { showLine(1, true); scheduleAuto(); });
  scheduleAuto();
  setTimeout(() => { if (heroLumi.state === 'welcome' || heroLumi.state === 'wave') heroLumi.set('idle'); }, 2600);
  setTimeout(() => { if (document.body.contains(heroLumi.el) && heroLumi.state === 'idle') heroLumi.set('wave'); }, 700);

  root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

  const input = root.querySelector('#home-search');
  const clear = root.querySelector('#home-search-clear');
  const runSearch = debounce(async () => {
    const q = input.value.trim();
    clear.classList.toggle('show', !!q);
    if (!q) return;
    const res = await searchAll(q);
    const content = res.length
      ? `<div class="list">${res.slice(0, 14).map(r => `
          <button class="row" data-res="${esc(r.route)}">
            <span class="row-ic ${r.color || ''}">${icon(r.icon)}</span>
            <span class="row-body"><span class="row-title">${esc(r.title)}</span><span class="row-sub">${esc(r.sub || '')}</span><span class="row-meta">${esc(r.kind)}</span></span>
            <span class="row-tail">${icon('chevron')}</span>
          </button>`).join('')}</div>`
      : emptyState({ iconName:'search', title:'Sin resultados', text:`No encontramos nada para “${q}”. Prueba con otro término.` });
    const s = sheet({ title:'Resultados', content });
    s.el.querySelectorAll('[data-res]').forEach(b => b.addEventListener('click', () => { s.close(); go(b.dataset.res); }));
  }, 260);
  input.addEventListener('input', runSearch);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const q = input.value.trim(); if (q) { const s = root.querySelector('.sheet .icon-btn'); if (s) s.click(); go('/buscar?q=' + encodeURIComponent(q)); } }
  });
  clear.addEventListener('click', () => { input.value = ''; clear.classList.remove('show'); const c = document.querySelector('#sheet-root .icon-btn[data-close]'); if (c) c.click(); input.focus(); });
}
