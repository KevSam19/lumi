import { icon } from '../icons.js';
import { MEDICAMENTOS, CATEGORIAS_MED } from '../data/medicamentos.js';
import { esc, emptyState, bullets, sheet, debounce, scrollTop, copyText, shareText, toast } from '../ui.js';
import { paintFavs } from '../favs.js';
import { addRecent } from '../store.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';
import { medArt } from '../art.js';

function favMeta(m){
  return { key:`med:${m.id}`, type:'med', id:m.id, title:m.generico, sub:m.grupo, route:`/medicamentos/${m.id}`, icon:'pill', color:'violet' };
}

export function renderList(root){
  let cat = 'Todas';
  let q = '';
  let results = MEDICAMENTOS;

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('pill')}</div>
    <p class="eyebrow">Biblioteca</p>
    <h1>Medicamentos</h1>
    <p class="lead">Fichas farmacológicas con indicaciones, precauciones y cuidados de enfermería. Sin dosis inventadas.</p>
  </section>
  <div class="searchbar" role="search">
    ${icon('search')}
    <input id="med-q" type="search" placeholder="Nombre genérico o comercial…" aria-label="Buscar medicamento" autocomplete="off">
  </div>
  <div class="chips mt12" id="med-chips" role="tablist" aria-label="Categorías">
    ${CATEGORIAS_MED.map(c => `<button class="chip ${c === 'Todas' ? 'on' : ''}" data-cat="${esc(c)}" role="tab">${esc(c)}</button>`).join('')}
  </div>
  <p class="tiny faint" id="med-count" style="margin:4px 2px 8px"></p>
  <div class="list" id="med-list"></div>`;

  const listEl = root.querySelector('#med-list');
  const countEl = root.querySelector('#med-count');

  function paint(){
    const nq = norm(q);
    results = MEDICAMENTOS.filter(m => {
      const okCat = cat === 'Todas' || m.categoria === cat;
      const hay = norm(`${m.generico} ${m.comerciales.join(' ')} ${m.grupo} ${m.indicaciones.join(' ')}`);
      return okCat && (!nq || nq.split(/\s+/).every(t => hay.includes(t)));
    });
    countEl.textContent = `${results.length} ${results.length === 1 ? 'ficha' : 'fichas'}`;
    if (!results.length) {
      listEl.innerHTML = emptyState({ iconName:'pill', title:'Sin medicamentos', text:'No hay fichas que coincidan con tu búsqueda. Prueba con el nombre genérico.' });
      return;
    }
    listEl.innerHTML = results.map(m => `
      <div class="row" role="button" tabindex="0" data-id="${m.id}">
        <span class="row-thumb">${medArt(m)}</span>
        <span class="row-body">
          <span class="row-title">${esc(m.generico)}</span>
          <span class="row-sub">${esc(m.grupo)}</span>
          <span class="row-meta"><span class="badge violet">${esc(m.categoria)}</span><span>${esc(m.vias.join(' · '))}</span></span>
        </span>
        <button class="fav-btn" data-fav="med:${m.id}" aria-label="Favorito" aria-pressed="false">${icon('star')}</button>
        <span class="row-tail">${icon('chevron')}</span>
      </div>`).join('');
    const map = Object.fromEntries(results.map(m => ['med:' + m.id, favMeta(m)]));
    paintFavs(listEl, map);
    listEl.querySelectorAll('[data-id]').forEach(row => {
      const open = () => go('/medicamentos/' + row.dataset.id);
      row.addEventListener('click', e => { if (e.target.closest('[data-fav]')) return; open(); });
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  root.querySelector('#med-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    cat = b.dataset.cat;
    root.querySelectorAll('#med-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });
  const onSearch = debounce(() => { q = root.querySelector('#med-q').value.trim(); paint(); }, 160);
  root.querySelector('#med-q').addEventListener('input', onSearch);
  paint();
}

export function renderDetail(root, ctx){
  const m = MEDICAMENTOS.find(x => x.id === ctx.params.id);
  if (!m) {
    root.innerHTML = emptyState({ iconName:'pill', title:'Ficha no encontrada', text:'El medicamento que buscas no está en el catálogo.', actionLabel:'Volver a Medicamentos', actionId:'go-back' });
    root.querySelector('#go-back').addEventListener('click', () => go('/medicamentos'));
    return;
  }
  setTitle(m.generico, m.grupo, { back:true, backTo:'/medicamentos' });
  addRecent({ type:'Medicamento', id:m.id, title:m.generico, route:`/medicamentos/${m.id}`, icon:'pill', color:'violet' });
  LumiBus.react('search', 2200);

  const meta = favMeta(m);
  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-art">${medArt(m)}<span class="hero-art-tag">Ilustración de referencia</span></div>
    <div class="flex wrap mb8"><span class="badge violet">${esc(m.categoria)}</span><span class="badge gray">${esc(m.grupo)}</span></div>
    <h1 style="padding-right:56px">${esc(m.generico)}</h1>
    <p class="lead">${esc(m.comerciales.length ? 'Nombres comerciales: ' + m.comerciales.join(', ') : 'Sin nombres comerciales verificados')}</p>
    <div class="btn-row mt12">
      <button class="btn sm ${''}" data-fav="${meta.key}" aria-pressed="false">${icon('star')} <span>Favorito</span></button>
      <button class="btn sm ghost" id="share-med">${icon('share')} Compartir resumen</button>
    </div>
  </section>

  <div class="note info" style="margin-top:12px">${icon('info')}<span>Ficha informativa para consulta y estudio. No sustituye la valoración clínica, la prescripción ni la ficha técnica oficial del medicamento.</span></div>

  <article class="article">
    <h3>${icon('checkCircle')} Indicaciones</h3>
    ${bullets(m.indicaciones)}
    <h3>${icon('alert')} Contraindicaciones</h3>
    ${bullets(m.contraindicaciones)}
    <h3>${icon('activity')} Reacciones adversas</h3>
    ${bullets(m.reacciones)}
    <h3>${icon('syringe')} Vías de administración</h3>
    <div class="tag-list">${m.vias.map(v => `<span class="badge gray">${esc(v)}</span>`).join('')}</div>
    <h3>${icon('heartPulse')} Cuidados de enfermería</h3>
    <ol class="steps">${m.cuidados.map(c => `<li>${esc(c)}</li>`).join('')}</ol>
    <h3>${icon('shield')} Precauciones</h3>
    ${bullets(m.precauciones)}
    <h3>${icon('clipboard')} Presentaciones</h3>
    ${bullets(m.presentaciones)}
  </article>

  <div class="card inset mt16">
    <h3 style="font-size:14px;font-weight:600;display:flex;align-items:center;gap:7px">${icon('bookOpen')} Fuentes bibliográficas</h3>
    <ul class="bullets" style="margin-top:8px">${m.fuentes.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
    <p class="tiny faint" style="margin-top:8px">Consulta siempre la ficha técnica vigente y los protocolos de tu institución.</p>
  </div>

  <div class="sticky-actions">
    <button class="btn" id="med-back">${icon('arrowLeft')} Volver</button>
    <button class="btn primary" data-fav="${meta.key}">${icon('star')} <span>Guardar</span></button>
  </div>`;

  paintFavs(root, { [meta.key]: meta });
  root.querySelector('#med-back').addEventListener('click', () => go('/medicamentos'));
  root.querySelector('#share-med').addEventListener('click', async () => {
    const text = `${m.generico} — ${m.grupo}\nIndicaciones: ${m.indicaciones.join('; ')}\nCuidados clave: ${m.cuidados[0]}\n(Ficha informativa LUMI; verifica la ficha técnica oficial)`;
    if (await shareText({ title:m.generico, text })) { LumiBus.react('success', 1200); return; }
    const ok = await copyText(text);
    toast(ok ? 'Ficha copiada al portapapeles' : 'No se pudo copiar la ficha', ok ? 'ok' : 'error');
    if (ok) LumiBus.react('success', 1500);
  });
  scrollTop();
}
