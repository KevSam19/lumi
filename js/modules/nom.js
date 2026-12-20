import { icon } from '../icons.js';
import { NOMS, NOM_AVISO } from '../data/nom.js';
import { esc, emptyState, bullets, debounce, scrollTop, copyText, shareText, toast } from '../ui.js';
import { paintFavs } from '../favs.js';
import { addRecent } from '../store.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';

function favMeta(n){ return { key:`nom:${n.id}`, type:'nom', id:n.id, title:n.numero, sub:n.titulo, route:`/nom/${n.id}`, icon:'scale', color:'amber' }; }

export function renderList(root){
  let q = '';
  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('scale')}</div>
    <p class="eyebrow">Biblioteca</p>
    <h1>Biblioteca NOM</h1>
    <p class="lead">Tarjetas de Normas Oficiales Mexicanas relevantes para la práctica sanitaria. Resúmenes para consulta; el texto oficial manda.</p>
  </section>
  <div class="note warn" style="margin-top:12px">${icon('alert')}<span>${esc(NOM_AVISO)}</span></div>
  <div class="searchbar">
    ${icon('search')}
    <input id="nom-q" type="search" placeholder="Número, tema o título…" aria-label="Buscar NOM" autocomplete="off">
  </div>
  <p class="tiny faint" id="nom-count" style="margin:12px 2px 8px"></p>
  <div class="list" id="nom-list"></div>`;

  const listEl = root.querySelector('#nom-list');
  const countEl = root.querySelector('#nom-count');
  function paint(){
    const nq = norm(q);
    const rows = NOMS.filter(n => !nq || nq.split(/\s+/).every(t => norm(`${n.numero} ${n.titulo} ${n.tema} ${n.objetivo}`).includes(t)));
    countEl.textContent = `${rows.length} ${rows.length === 1 ? 'norma' : 'normas'}`;
    if (!rows.length) {
      listEl.innerHTML = emptyState({ iconName:'scale', title:'Sin resultados', text:'No hay normas que coincidan. Busca por número, por ejemplo “NOM-019”.' });
      return;
    }
    listEl.innerHTML = rows.map(n => `
      <div class="row" role="button" tabindex="0" data-id="${n.id}">
        <span class="row-ic amber">${icon('scale')}</span>
        <span class="row-body">
          <span class="row-title">${esc(n.numero)}</span>
          <span class="row-sub">${esc(n.titulo)}</span>
          <span class="row-meta"><span class="badge amber">${esc(n.tema)}</span><span>${esc(n.año)}</span></span>
        </span>
        <button class="fav-btn" data-fav="nom:${n.id}" aria-label="Favorito" aria-pressed="false">${icon('star')}</button>
        <span class="row-tail">${icon('chevron')}</span>
      </div>`).join('');
    paintFavs(listEl, Object.fromEntries(rows.map(n => ['nom:' + n.id, favMeta(n)])));
    listEl.querySelectorAll('[data-id]').forEach(row => {
      const open = () => go('/nom/' + row.dataset.id);
      row.addEventListener('click', e => { if (e.target.closest('[data-fav]')) return; open(); });
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }
  root.querySelector('#nom-q').addEventListener('input', debounce(() => { q = root.querySelector('#nom-q').value.trim(); paint(); }, 160));
  paint();
}

export function renderDetail(root, ctx){
  const n = NOMS.find(x => x.id === ctx.params.id);
  if (!n) {
    root.innerHTML = emptyState({ iconName:'scale', title:'Norma no encontrada', text:'La tarjeta que buscas no está disponible.', actionLabel:'Volver a la Biblioteca NOM', actionId:'nb' });
    root.querySelector('#nb').addEventListener('click', () => go('/nom'));
    return;
  }
  setTitle(n.numero, n.tema, { back:true, backTo:'/nom' });
  addRecent({ type:'NOM', id:n.id, title:n.numero, route:`/nom/${n.id}`, icon:'scale', color:'amber' });
  LumiBus.react('read', 2200);
  const meta = favMeta(n);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('scale')}</div>
    <div class="flex wrap mb8"><span class="badge amber">${esc(n.tema)}</span><span class="badge gray">Publicación: ${esc(n.año)}</span></div>
    <h1 style="padding-right:56px">${esc(n.numero)}</h1>
    <p class="lead">${esc(n.titulo)}</p>
    <div class="btn-row mt12">
      <button class="btn sm" data-fav="${meta.key}" aria-pressed="false">${icon('star')} <span>Favorito</span></button>
      <button class="btn sm ghost" id="nom-share">${icon('share')} Compartir</button>
    </div>
  </section>

  <div class="note danger" style="margin-top:12px">${icon('alert')}<span><b>Aviso:</b> ${esc(NOM_AVISO)}</span></div>

  <article class="article">
    <h3>${icon('bulb')} Objetivo</h3><p>${esc(n.objetivo)}</p>
    <h3>${icon('pin')} Campo de aplicación</h3><p>${esc(n.campo)}</p>
    <h3>${icon('list')} Puntos importantes</h3>
    ${bullets(n.puntos.map(esc))}
    <h3>${icon('heartPulse')} Relación con la práctica sanitaria</h3><p>${esc(n.practica)}</p>
    <h3>${icon('clock')} Vigencia y estado</h3>
    <div class="card inset" style="padding:12px 14px">
      <dl style="margin:0">
        <div class="kv"><dt>Fecha de publicación</dt><dd>${esc(n.año)} (consulta el día exacto en el DOF)</dd></div>
        <div class="kv"><dt>Estado verificado</dt><dd>${esc(n.estado)}</dd></div>
        <div class="kv"><dt>Modificaciones o sustituciones</dt><dd>${esc(n.modificaciones)}</dd></div>
        <div class="kv"><dt>Fuente oficial</dt><dd>${esc(n.fuente)}</dd></div>
      </dl>
    </div>
  </article>

  <div class="card mt16" style="display:flex;gap:12px;align-items:flex-start">
    <span class="row-ic amber">${icon('fileText')}</span>
    <div class="grow">
      <b style="font-size:13.5px">Documento original</b>
      <p class="small muted" style="margin-top:2px">Abre el portal del Diario Oficial de la Federación y busca “${esc(n.numero)}” para leer el texto íntegro y su versión vigente.</p>
      <div class="btn-row mt8">
        <a class="btn sm primary" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">${icon('arrowRight')} Ir al DOF</a>
        <button class="btn sm ghost" id="nom-copy">${icon('copy')} Copiar referencia</button>
      </div>
    </div>
  </div>

  <div class="sticky-actions"><button class="btn" id="nom-back">${icon('arrowLeft')} Volver a la Biblioteca NOM</button></div>`;

  paintFavs(root, { [meta.key]: meta });
  root.querySelector('#nom-back').addEventListener('click', () => go('/nom'));
  root.querySelector('#nom-share').addEventListener('click', async () => {
    const text = `${n.numero} — ${n.titulo}\nTema: ${n.tema}\nResumen LUMI (no sustituye el texto oficial). Consulta el DOF.`;
    if (await shareText({ title:n.numero, text })) { LumiBus.react('success', 1200); return; }
    const ok = await copyText(text);
    toast(ok ? 'Resumen copiado al portapapeles' : 'No se pudo copiar el resumen', ok ? 'ok' : 'error');
    if (ok) LumiBus.react('success', 1500);
  });
  root.querySelector('#nom-copy').addEventListener('click', async () => {
    const ref = `${n.numero}, ${n.titulo}. Diario Oficial de la Federación. México.`;
    const ok = await copyText(ref);
    toast(ok ? 'Referencia copiada' : 'No se pudo copiar la referencia', ok ? 'ok' : 'error');
    if (ok) LumiBus.react('success', 1500);
  });
  scrollTop();
}
