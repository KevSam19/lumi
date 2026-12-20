import { icon, brandMark } from '../icons.js';
import { createLumi, TIPS } from '../lumi.js';
import { greeting, firstName, getRecent } from '../store.js';
import { listFavs } from '../favs.js';
import { searchAll } from '../search.js';
import { sheet, esc, debounce, emptyState } from '../ui.js';
import { go } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';

const QUICK = [
  { label:'Medicamentos', desc:'Catálogo con cuidados', icon:'pill', color:'violet', route:'/medicamentos' },
  { label:'Procedimientos', desc:'Guías paso a paso', icon:'clipboard', color:'blue', route:'/procedimientos' },
  { label:'Calculadoras', desc:'Cálculo clínico rápido', icon:'calculator', color:'amber', route:'/calculadoras' },
  { label:'Pacientes', desc:'Registro personal', icon:'users', color:'coral', route:'/pacientes' }
];

const MODULES = [
  { label:'NOM', desc:'Normas oficiales', icon:'scale', color:'amber', route:'/nom' },
  { label:'Academia', desc:'Estudia y practica', icon:'graduation', color:'blue', route:'/academia' },
  { label:'Material médico', desc:'Galería fotográfica', icon:'camera', color:'coral', route:'/material' },
  { label:'Referencias', desc:'Rangos y escalas', icon:'activity', color:'blue', route:'/referencias' },
  { label:'Biblioteca', desc:'Todo el contenido', icon:'library', color:'violet', route:'/biblioteca' },
  { label:'Mi espacio', desc:'Privacidad y ajustes', icon:'shield', color:'amber', route:'/espacio' }
];

function tile(m){
  return `<button class="tile ${m.color || ''}" data-go="${m.route}">
    <span class="tile-ic">${icon(m.icon)}</span>
    <span class="tile-name">${esc(m.label)}</span>
    <span class="tile-desc">${esc(m.desc)}</span>
  </button>`;
}

export async function render(root){
  const name = firstName();
  const recent = getRecent().slice(0, 4);
  let favs = [];
  try { favs = (await listFavs()).slice(0, 8); } catch {}

  root.innerHTML = `
  <section class="hero" id="home-hero">
    <div class="hero-bubbles" aria-hidden="true">
      <i style="left:12%;bottom:18%;width:12px;height:12px;animation-duration:6s"></i>
      <i style="left:36%;bottom:8%;width:7px;height:7px;animation-duration:5s;animation-delay:1.2s"></i>
      <i style="left:58%;bottom:24%;width:16px;height:16px;animation-duration:7s;animation-delay:.6s"></i>
      <i style="left:22%;bottom:40%;width:5px;height:5px;animation-duration:4.5s;animation-delay:2s"></i>
      <i style="left:66%;bottom:52%;width:9px;height:9px;animation-duration:6.5s;animation-delay:1.8s"></i>
    </div>
    <div style="position:relative;z-index:2">
      <p class="eyebrow" style="color:#2AA79B">LUMI</p>
      <h1>${esc(greeting())}${name ? `, <span>${esc(name)}</span>` : ''}</h1>
      <p>¿Qué deseas consultar hoy? Aprende, descubre y cuida conmigo.</p>
      <div class="hero-foot">
        <span class="pill">${icon('checkCircle')} Hecho para tu turno</span>
        <span class="pill offline">${icon('wifiOff')} Sin internet</span>
      </div>
    </div>
    <div class="hero-stage" id="hero-stage"></div>
  </section>

  <div class="searchbar" role="search">
    ${icon('search')}
    <input id="home-search" type="search" placeholder="Busca medicamentos, NOM, procedimientos…" aria-label="Búsqueda global" autocomplete="off">
    <button class="clear" id="home-search-clear" aria-label="Limpiar">${icon('x')}</button>
  </div>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('sparkles')} Accesos rápidos</h2></div>
    <div class="grid grid-2">${QUICK.map(tile).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2 class="section-title">${icon('star')} Tus favoritos</h2>
      <button class="link-more" data-go="/favoritos">Ver todos ${icon('chevron')}</button>
    </div>
    ${favs.length ? `<div class="hscroll">${favs.map(f => `
      <button class="mini-card" data-go="${esc(f.route)}">
        <span class="row-ic ${f.color || ''}">${icon(f.icon || 'star')}</span>
        <b>${esc(f.title)}</b>
        <span>${esc(f.sub || '')}</span>
      </button>`).join('')}</div>`
    : `<button class="card flat" data-go="/biblioteca" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left">
        <span class="row-ic coral">${icon('star')}</span>
        <span class="grow"><b style="font-size:13.5px">Aún no tienes favoritos</b><br><span class="small muted">Toca la estrella en cualquier ficha para guardarla aquí.</span></span>
        ${icon('chevron', 'row-tail')}
      </button>`}
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('clock')} Últimas consultas</h2></div>
    ${recent.length ? `<div class="list">${recent.map(r => `
      <button class="row" data-go="${esc(r.route)}">
        <span class="row-ic ${r.color || ''}">${icon(r.icon || 'bookOpen')}</span>
        <span class="row-body"><span class="row-title">${esc(r.title)}</span><span class="row-sub">${esc(r.type || 'Consulta')}</span></span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>`).join('')}</div>`
    : `<div class="card inset" style="display:flex;align-items:center;gap:12px">
        <span class="row-ic blue">${icon('bookOpen')}</span>
        <span class="grow"><b style="font-size:13.5px">Aquí verás lo que consultes</b><br><span class="small muted">Abre una ficha y quedará registrada solo en tu dispositivo.</span></span>
      </div>`}
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('library')} Módulos principales</h2></div>
    <div class="grid grid-2">${MODULES.map(tile).join('')}</div>
  </section>

  <section class="section">
    <div class="card inset" style="display:flex;gap:12px;align-items:flex-start">
      <span class="row-ic">${icon('shield')}</span>
      <div class="grow">
        <b style="font-size:13.5px">Tus datos se quedan contigo</b>
        <p class="small muted" style="margin-top:2px">LUMI funciona sin conexión, no usa inteligencia artificial y guarda tu información solo en este dispositivo.</p>
        <button class="link-more" data-go="/espacio" style="padding-left:0">Ver privacidad y respaldo ${icon('chevron')}</button>
      </div>
    </div>
  </section>`;

  const stage = root.querySelector('#hero-stage');
  const heroLumi = createLumi({ state:'welcome' });
  stage.appendChild(heroLumi.el);
  heroLumi.el.classList.add('ready');
  const heroLines = [
    `Hola, soy Lumi. Tócame cuando quieras un consejo.`,
    `Recuerda: la información clínica se verifica siempre en la fuente original.`,
    `Puedes guardar tus fichas favoritas con la estrella.`,
    ...TIPS['/inicio']
  ];
  let line = 0;
  heroLumi.el.addEventListener('click', () => {
    heroLumi.set('explain');
    heroLumi.say(heroLines[line++ % heroLines.length]);
    clearTimeout(heroLumi._t);
    heroLumi._t = setTimeout(() => heroLumi.set('idle'), 3600);
  });
  setTimeout(() => heroLumi.set('wave'), 500);
  setTimeout(() => heroLumi.set('idle'), 3200);
  LumiBus.hero = heroLumi;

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
