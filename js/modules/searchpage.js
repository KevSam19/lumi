import { icon } from '../icons.js';
import { searchAll, norm } from '../search.js';
import { esc, emptyState, debounce, loadingBlock } from '../ui.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';

const FILTERS = [
  { id:'all', label:'Todo' }, { id:'med', label:'Medicamentos' }, { id:'proc', label:'Procedimientos' },
  { id:'nom', label:'NOM' }, { id:'mat', label:'Material' }, { id:'academia', label:'Academia' },
  { id:'calc', label:'Calculadoras' }, { id:'ref', label:'Referencias' }
];

function highlight(text, q){
  const safe = esc(text);
  const tokens = norm(q).split(/\s+/).filter(t => t.length > 1);
  if (!tokens.length) return safe;
  let out = safe;
  tokens.forEach(t => {
    const re = new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    out = out.replace(re, '<mark>$1</mark>');
  });
  return out;
}

export function render(root, ctx){
  let q = (ctx.query.q || '').trim();
  let filter = 'all';
  let seq = 0;
  let lastResults = [];

  root.innerHTML = `
  <div class="searchbar" style="margin-top:4px" role="search">
    ${icon('search')}
    <input id="srch-q" type="search" placeholder="Busca en toda la biblioteca…" aria-label="Buscar" value="${esc(q)}" autocomplete="off">
    <button class="clear ${q ? 'show' : ''}" id="srch-clear" aria-label="Limpiar">${icon('x')}</button>
  </div>
  <div class="chips mt12" id="srch-chips">
    ${FILTERS.map(f => `<button class="chip ${f.id === 'all' ? 'on' : ''}" data-filter="${f.id}">${esc(f.label)}</button>`).join('')}
  </div>
  <p class="tiny faint" id="srch-count" style="margin:10px 2px 8px" aria-live="polite"></p>
  <div id="srch-body"></div>`;

  const input = root.querySelector('#srch-q');
  const clearBtn = root.querySelector('#srch-clear');
  const body = root.querySelector('#srch-body');
  const count = root.querySelector('#srch-count');

  function paint(){
    if (!q) {
      count.textContent = '';
      body.innerHTML = emptyState({ iconName:'search', title:'¿Qué buscas hoy?', text:'Escribe el nombre de un medicamento, procedimiento, NOM, tema de academia, calculadora o referencia.' });
      return;
    }
    const list = filter === 'all' ? lastResults : lastResults.filter(r => r.type === filter);
    count.textContent = lastResults.length
      ? `${list.length} ${list.length === 1 ? 'resultado' : 'resultados'}${list.length !== lastResults.length ? ` de ${lastResults.length}` : ''} para “${q}”`
      : '';
    if (!list.length) {
      body.innerHTML = emptyState({ iconName:'search', title:'Sin resultados', text:`No encontramos nada para “${q}”. Revisa la ortografía o prueba con un término más general.` });
      return;
    }
    body.innerHTML = `<div class="list">${list.map((r, i) => `
      <button class="row" data-idx="${i}">
        <span class="row-ic ${r.color || ''}">${icon(r.icon || 'bookOpen')}</span>
        <span class="row-body">
          <span class="row-title">${highlight(r.title, q)}</span>
          <span class="row-sub">${highlight(r.sub || '', q)}</span>
          <span class="row-meta"><span class="badge gray">${esc(r.kind)}</span></span>
        </span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>`).join('')}</div>`;
    body.querySelectorAll('[data-idx]').forEach(b => b.addEventListener('click', () => {
      const r = list[+b.dataset.idx];
      if (r) go(r.route);
    }));
  }

  const run = debounce(async () => {
    const my = ++seq;
    if (!q) { lastResults = []; paint(); return; }
    body.innerHTML = loadingBlock();
    let res = [];
    try { res = await searchAll(q); } catch { res = []; }
    if (my !== seq) return;
    lastResults = res;
    paint();
    LumiBus.react(res.length ? 'search' : 'think', 1200);
  }, 180);

  function updateUrl(){
    try {
      const target = q ? `#/buscar?q=${encodeURIComponent(q)}` : '#/buscar';
      history.replaceState(null, '', target);
    } catch {}
  }

  input.addEventListener('input', () => {
    q = input.value.trim();
    clearBtn.classList.toggle('show', !!input.value);
    updateUrl();
    run();
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); input.blur(); } });
  clearBtn.addEventListener('click', () => { input.value = ''; q = ''; clearBtn.classList.remove('show'); updateUrl(); lastResults = []; paint(); input.focus(); });
  root.querySelector('#srch-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filter = b.dataset.filter;
    root.querySelectorAll('#srch-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });

  setTitle('Buscar', 'Toda la biblioteca');
  if (q) { run(); } else { paint(); setTimeout(() => input.focus(), 150); }
}
