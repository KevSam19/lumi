import { icon } from '../icons.js';
import { listFavs, removeFav } from '../favs.js';
import { esc, emptyState, toast, loadingBlock } from '../ui.js';
import { go } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';

const FILTERS = [
  { id:'all', label:'Todos' }, { id:'med', label:'Medicamentos' }, { id:'proc', label:'Procedimientos' },
  { id:'nom', label:'NOM' }, { id:'mat', label:'Material' }, { id:'calc', label:'Calculadoras' }
];

export async function render(root){
  root.innerHTML = loadingBlock();
  let rows = [];
  try { rows = await listFavs(); } catch { rows = []; }
  let filter = 'all';

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('star')}</div>
    <p class="eyebrow">Tu colección</p>
    <h1>Favoritos</h1>
    <p class="lead">Las fichas que marcaste con estrella, listas para volver a consultarlas sin conexión.</p>
  </section>
  <div class="chips mt12" id="fav-chips">
    ${FILTERS.map(f => `<button class="chip ${f.id === 'all' ? 'on' : ''}" data-filter="${f.id}">${esc(f.label)}</button>`).join('')}
  </div>
  <p class="tiny faint" id="fav-count" style="margin:4px 2px 8px"></p>
  <div id="fav-body"></div>`;

  const body = root.querySelector('#fav-body');
  const countEl = root.querySelector('#fav-count');

  function paint(){
    const list = filter === 'all' ? rows : rows.filter(r => r.type === filter);
    countEl.textContent = `${rows.length} ${rows.length === 1 ? 'favorito guardado' : 'favoritos guardados'}`;
    if (!list.length) {
      body.innerHTML = rows.length
        ? emptyState({ iconName:'star', title:'Nada en esta categoría', text:'Prueba con otro filtro o guarda nuevas fichas.' })
        : emptyState({ iconName:'star', title:'Aún no tienes favoritos', text:'Toca la estrella en medicamentos, procedimientos, NOM, material o calculadoras para guardarlos aquí.', actionLabel:'Explorar la biblioteca', actionId:'fav-explore' });
      const b = body.querySelector('#fav-explore');
      if (b) b.addEventListener('click', () => go('/biblioteca'));
      return;
    }
    body.innerHTML = `<div class="list">${list.map(r => `
      <div class="row" role="button" tabindex="0" data-route="${esc(r.route)}">
        <span class="row-ic ${r.color || ''}">${icon(r.icon || 'star')}</span>
        <span class="row-body"><span class="row-title">${esc(r.title)}</span><span class="row-sub">${esc(r.sub || '')}</span><span class="row-meta">${esc(kindLabel(r.type))}</span></span>
        <button class="fav-btn on" data-remove="${esc(r.key)}" aria-label="Quitar de favoritos">${icon('star')}</button>
        <span class="row-tail">${icon('chevron')}</span>
      </div>`).join('')}</div>`;
    body.querySelectorAll('[data-route]').forEach(row => {
      const open = () => go(row.dataset.route);
      row.addEventListener('click', e => { if (e.target.closest('[data-remove]')) return; open(); });
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    body.querySelectorAll('[data-remove]').forEach(btn => btn.addEventListener('click', async e => {
      e.stopPropagation();
      const key = btn.dataset.remove;
      try {
        await removeFav(key);
        rows = rows.filter(r => r.key !== key);
        toast('Quitado de Favoritos', 'info');
        paint();
      } catch { toast('No se pudo quitar', 'error'); }
    }));
  }
  function kindLabel(t){ return ({ med:'Medicamento', proc:'Procedimiento', nom:'Norma Oficial Mexicana', mat:'Material médico', calc:'Calculadora clínica' })[t] || 'Ficha'; }

  root.querySelector('#fav-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filter = b.dataset.filter;
    root.querySelectorAll('#fav-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });
  paint();
}
