import { icon } from '../icons.js';
import { PROCEDIMIENTOS, CATEGORIAS_PROC } from '../data/procedimientos.js';
import { getAll, get, put, del } from '../db.js';
import { esc, emptyState, bullets, sheet, modal, toast, debounce, scrollTop, loadingBlock, fileToDataURL, fmtDate } from '../ui.js';
import { paintFavs } from '../favs.js';
import { addRecent } from '../store.js';
import { go, setTitle, parseRoute } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';
import { procArt } from '../art.js';

const EMPTY = { nombre:'', categoria:'General', objetivo:'', indicaciones:[], contraindicaciones:[], material:[], preparacion:[], pasos:[], precauciones:[], cuidados:[], referencias:[], fotos:[] };

function favMeta(p){ return { key:`proc:${p.id}`, type:'proc', id:p.id, title:p.nombre, sub:p.categoria, route:`/procedimientos/${p.id}`, icon:'clipboard', color:'blue' }; }

async function customList(){
  try { return (await getAll('procedures')).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)); } catch { return []; }
}

export async function renderList(root){
  let custom = await customList();
  let q = '';
  let cat = 'Todas';
  const all = [...custom.map(p => ({ ...p, custom:true })), ...PROCEDIMIENTOS.map(p => ({ ...p, custom:false }))];
  const cats = ['Todas', 'Personalizado', ...CATEGORIAS_PROC.filter(c => c !== 'Todas')];

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('clipboard')}</div>
    <p class="eyebrow">Biblioteca</p>
    <h1>Procedimientos</h1>
    <p class="lead">Biblioteca ilustrada paso a paso. Crea, edita y guarda tus propios procedimientos con fotos.</p>
  </section>
  <div class="searchbar" role="search">
    ${icon('search')}
    <input id="proc-q" type="search" placeholder="Buscar procedimiento…" aria-label="Buscar procedimiento" autocomplete="off">
  </div>
  <div class="chips mt12" id="proc-chips">
    ${cats.map(c => `<button class="chip ${c === 'Todas' ? 'on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
  </div>
  <div class="between" style="margin:4px 2px 10px">
    <p class="tiny faint" id="proc-count"></p>
    <button class="btn sm coral" id="proc-new">${icon('plus')} Nuevo procedimiento</button>
  </div>
  <div class="list" id="proc-list"></div>`;

  const listEl = root.querySelector('#proc-list');
  const countEl = root.querySelector('#proc-count');

  function paint(){
    const nq = norm(q);
    const rows = all.filter(p => {
      const okCat = cat === 'Todas' || (cat === 'Personalizado' ? p.custom : p.categoria === cat);
      const hay = norm(`${p.nombre} ${p.categoria} ${p.objetivo}`);
      return okCat && (!nq || nq.split(/\s+/).every(t => hay.includes(t)));
    });
    countEl.textContent = `${rows.length} ${rows.length === 1 ? 'procedimiento' : 'procedimientos'}`;
    if (!rows.length) {
      listEl.innerHTML = emptyState({ iconName:'clipboard', title:'Sin procedimientos', text:'No hay resultados con esos filtros. Puedes crear tu propio procedimiento.', actionLabel:'Crear procedimiento', actionId:'proc-empty-new' });
      const b = listEl.querySelector('#proc-empty-new');
      if (b) b.addEventListener('click', () => go('/procedimientos/editar/nuevo'));
      return;
    }
    listEl.innerHTML = rows.map(p => `
      <div class="row" role="button" tabindex="0" data-id="${p.id}">
        <span class="row-thumb">${(p.fotos && p.fotos.length) ? `<img src="${p.fotos[0]}" alt="">` : procArt(p)}</span>
        <span class="row-body">
          <span class="row-title">${esc(p.nombre)} ${p.custom ? '<span class="badge amber">Personalizado</span>' : ''}</span>
          <span class="row-sub">${esc(p.objetivo || '')}</span>
          <span class="row-meta"><span>${esc(p.categoria || 'General')}</span><span>·</span><span>${(p.pasos || []).length} pasos</span>${(p.fotos || []).length ? `<span>·</span><span>${icon('camera')} ${p.fotos.length}</span>` : ''}</span>
        </span>
        ${p.custom ? '' : `<button class="fav-btn" data-fav="proc:${p.id}" aria-label="Favorito">${icon('star')}</button>`}
        <span class="row-tail">${icon('chevron')}</span>
      </div>`).join('');
    const map = Object.fromEntries(rows.filter(p => !p.custom).map(p => ['proc:' + p.id, favMeta(p)]));
    if (Object.keys(map).length) paintFavs(listEl, map);
    listEl.querySelectorAll('[data-id]').forEach(row => {
      const open = () => go('/procedimientos/' + row.dataset.id);
      row.addEventListener('click', e => { if (e.target.closest('[data-fav]')) return; open(); });
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  root.querySelector('#proc-new').addEventListener('click', () => go('/procedimientos/editar/nuevo'));
  root.querySelector('#proc-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat;
    root.querySelectorAll('#proc-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });
  root.querySelector('#proc-q').addEventListener('input', debounce(() => { q = root.querySelector('#proc-q').value.trim(); paint(); }, 160));
  paint();
}

async function findProc(id){
  const built = PROCEDIMIENTOS.find(p => p.id === id);
  let custom = null;
  try { custom = await get('procedures', id); } catch {}
  if (custom) return { ...custom, custom:true };
  if (built) {
    let fotos = built.fotos || [];
    try { const extra = await get('notes', 'proc-fotos:' + id); if (extra && Array.isArray(extra.fotos)) fotos = extra.fotos; } catch {}
    return { ...built, custom:false, fotos };
  }
  return null;
}

function photoStrip(photos, removable = false){
  if (!photos || !photos.length) return '';
  return `<div class="gallery mt12">${photos.map((src, i) => `
    <div class="g-item">
      <button data-photo="${i}" aria-label="Ver foto ${i + 1}"><img class="thumb" src="${src}" alt="Foto ${i + 1} del procedimiento"></button>
      ${removable ? `<button class="g-del" data-del-photo="${i}" aria-label="Eliminar foto">${icon('x')}</button>` : ''}
    </div>`).join('')}</div>`;
}

function wirePhotos(root, photos){
  root.querySelectorAll('[data-photo]').forEach(b => b.addEventListener('click', () => {
    const s = sheet({ title:'Fotografía', content:`<img src="${photos[+b.dataset.photo]}" alt="Fotografía del procedimiento" style="width:100%;border-radius:16px">` });
    return s;
  }));
}

export async function renderDetail(root, ctx){
  root.innerHTML = loadingBlock();
  const p = await findProc(ctx.params.id);
  if (!p) {
    root.innerHTML = emptyState({ iconName:'clipboard', title:'Procedimiento no encontrado', text:'Puede que se haya eliminado o el enlace no sea válido.', actionLabel:'Volver a Procedimientos', actionId:'pb' });
    root.querySelector('#pb').addEventListener('click', () => go('/procedimientos'));
    return;
  }
  setTitle(p.nombre, p.custom ? 'Procedimiento personalizado' : p.categoria, { back:true, backTo:'/procedimientos' });
  addRecent({ type:'Procedimiento', id:p.id, title:p.nombre, route:`/procedimientos/${p.id}`, icon:'clipboard', color:'blue' });
  LumiBus.react('read', 2200);

  const list = (arr, cls = 'bullets') => (arr && arr.length) ? (cls === 'steps' ? `<ol class="steps">${arr.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : bullets(arr.map(esc))) : '';
  const meta = favMeta(p);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-art">${procArt(p)}<span class="hero-art-tag">Ilustración de referencia</span></div>
    <div class="flex wrap mb8"><span class="badge blue">${esc(p.categoria || 'General')}</span>${p.custom ? '<span class="badge amber">Personalizado</span>' : ''}</div>
    <h1 style="padding-right:56px">${esc(p.nombre)}</h1>
    <p class="lead">${esc(p.objetivo || '')}</p>
    <div class="btn-row mt12">
      ${p.custom ? '' : `<button class="btn sm" data-fav="${meta.key}" aria-pressed="false">${icon('star')} <span>Favorito</span></button>`}
      <button class="btn sm ghost" id="proc-dup">${icon('copy')} ${p.custom ? 'Duplicar' : 'Personalizar'}</button>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('camera')} Mis fotos</h2></div>
    <div class="card">
      <p class="small muted">Agrega fotos tuyas de este procedimiento (material, preparación, resultado). Se guardan solo en tu dispositivo.</p>
      <div class="btn-row mt12">
        <label class="btn sm primary" for="proc-cam" style="cursor:pointer">${icon('camera')} Tomar foto</label>
        <input id="proc-cam" type="file" accept="image/*" capture="environment" class="sr-only">
        <label class="btn sm ghost" for="proc-gal" style="cursor:pointer">${icon('image')} Galería</label>
        <input id="proc-gal" type="file" accept="image/*" multiple class="sr-only">
      </div>
      <div id="proc-myphotos">${photoStrip(p.fotos, true)}</div>
    </div>
  </section>

  <article class="article">
    ${p.indicaciones && p.indicaciones.length ? `<h3>${icon('checkCircle')} Indicaciones</h3>${list(p.indicaciones)}` : ''}
    ${p.contraindicaciones && p.contraindicaciones.length ? `<h3>${icon('alert')} Contraindicaciones</h3>${list(p.contraindicaciones)}` : ''}
    ${p.material && p.material.length ? `<h3>${icon('layers')} Material necesario</h3>${list(p.material)}` : ''}
    ${p.preparacion && p.preparacion.length ? `<h3>${icon('list')} Preparación</h3>${list(p.preparacion, 'steps')}` : ''}
    ${p.pasos && p.pasos.length ? `<h3>${icon('activity')} Pasos</h3>${list(p.pasos, 'steps')}` : ''}
    ${p.precauciones && p.precauciones.length ? `<h3>${icon('shield')} Precauciones</h3>${list(p.precauciones)}` : ''}
    ${p.cuidados && p.cuidados.length ? `<h3>${icon('heartPulse')} Cuidados posteriores</h3>${list(p.cuidados)}` : ''}
  </article>

  <div class="card inset mt16">
    <h3 style="font-size:14px;font-weight:600;display:flex;align-items:center;gap:7px">${icon('bookOpen')} Referencias</h3>
    ${p.referencias && p.referencias.length ? `<ul class="bullets" style="margin-top:8px">${p.referencias.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : '<p class="small muted" style="margin-top:6px">Sin referencias capturadas.</p>'}
    ${p.custom ? `<p class="tiny faint" style="margin-top:8px">Creado: ${esc(fmtDate(p.createdAt))}${p.updatedAt ? ' · Actualizado: ' + esc(fmtDate(p.updatedAt)) : ''}</p>` : ''}
  </div>

  ${p.custom ? `
  <div class="sticky-actions">
    <button class="btn danger" id="proc-del">${icon('trash')} Eliminar</button>
    <button class="btn primary" id="proc-edit">${icon('edit')} Editar</button>
  </div>` : `
  <div class="note warn mt16">${icon('info')}<span>Este procedimiento es una guía general de estudio. Adáptalo a los protocolos de tu institución y a la indicación clínica.</span></div>
  <div class="sticky-actions"><button class="btn" id="proc-back">${icon('arrowLeft')} Volver a Procedimientos</button></div>`}`;

  if (!p.custom) paintFavs(root, { [meta.key]: meta });
  wirePhotos(root, p.fotos || []);
  {
    let myPhotos = [...(p.fotos || [])];
    const box = root.querySelector('#proc-myphotos');
    async function savePhotos(){
      try {
        if (p.custom) await put('procedures', { ...p, fotos:myPhotos, updatedAt:Date.now() });
        else await put('notes', { id:'proc-fotos:' + p.id, fotos:myPhotos, updatedAt:Date.now() });
      } catch { toast('No se pudo guardar la foto', 'error'); }
    }
    function repaint(){
      box.innerHTML = photoStrip(myPhotos, true) || '<p class="tiny faint mt8">Aún no agregas fotos a este procedimiento.</p>';
      wirePhotos(box, myPhotos);
      box.querySelectorAll('[data-del-photo]').forEach(b => b.addEventListener('click', async () => {
        myPhotos.splice(+b.dataset.delPhoto, 1); await savePhotos(); repaint(); toast('Foto eliminada', 'info');
      }));
    }
    async function addFiles(files){
      let added = 0;
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        try { myPhotos.push(await fileToDataURL(file, 1200, 0.8)); added++; }
        catch { toast('No se pudo procesar una imagen', 'error'); }
      }
      if (added) { await savePhotos(); repaint(); toast(added === 1 ? 'Foto guardada' : added + ' fotos guardadas'); LumiBus.react('success', 1400); }
    }
    const cam = root.querySelector('#proc-cam'), gal = root.querySelector('#proc-gal');
    if (cam) cam.addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
    if (gal) gal.addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
    repaint();
  }
  root.querySelector('#proc-dup').addEventListener('click', async () => {
    try {
      const copy = { ...p, id:'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nombre:p.custom ? p.nombre + ' (copia)' : p.nombre, custom:true, createdAt:Date.now(), updatedAt:Date.now() };
      delete copy.seed;
      await put('procedures', copy);
      toast('Copia creada. Ya puedes editarla.');
      LumiBus.react('success', 1600);
      go('/procedimientos/editar/' + copy.id);
    } catch { toast('No se pudo duplicar el procedimiento', 'error'); LumiBus.react('error', 1800); }
  });
  const backBtn = root.querySelector('#proc-back');
  if (backBtn) backBtn.addEventListener('click', () => go('/procedimientos'));
  const editBtn = root.querySelector('#proc-edit');
  if (editBtn) editBtn.addEventListener('click', () => go('/procedimientos/editar/' + p.id));
  const delBtn = root.querySelector('#proc-del');
  if (delBtn) delBtn.addEventListener('click', async () => {
    const ok = await modal({ title:'¿Eliminar procedimiento?', text:`Se eliminará “${esc(p.nombre)}” y sus fotos de este dispositivo. Esta acción no se puede deshacer.`, confirmText:'Eliminar', danger:true, iconName:'trash' });
    if (!ok) return;
    try { await del('procedures', p.id); toast('Procedimiento eliminado', 'info'); go('/procedimientos', true); }
    catch { toast('No se pudo eliminar', 'error'); }
  });
  scrollTop();
}

export async function renderEditor(root, ctx){
  const id = ctx.params.id;
  const editing = id && id !== 'nuevo';
  root.innerHTML = loadingBlock();
  let record = editing ? await get('procedures', id) : null;
  if (editing && !record) {
    root.innerHTML = emptyState({ iconName:'edit', title:'Procedimiento no editable', text:'Solo puedes editar procedimientos personalizados.', actionLabel:'Volver', actionId:'eb' });
    root.querySelector('#eb').addEventListener('click', () => go('/procedimientos'));
    return;
  }
  const data = { ...EMPTY, ...(record || {}) };
  let photos = [...(data.fotos || [])];
  setTitle(editing ? 'Editar procedimiento' : 'Nuevo procedimiento', editing ? 'Tus cambios se guardan en este dispositivo' : 'Crea tu propia guía paso a paso', { back:true, backTo: editing ? '/procedimientos/' + id : '/procedimientos' });

  const asLines = arr => (arr || []).join('\n');
  root.innerHTML = `
  <div class="card" style="padding:16px">
    <div id="proc-form-error"></div>
    <form id="proc-form" novalidate>
      <div class="field">
        <label for="f-nombre">Nombre *</label>
        <input class="input" id="f-nombre" value="${esc(data.nombre)}" placeholder="Ej. Canalización de vía central" maxlength="90">
      </div>
      <div class="field-row">
        <div class="field">
          <label for="f-cat">Categoría</label>
          <input class="input" id="f-cat" value="${esc(data.categoria)}" placeholder="General" list="cat-list" maxlength="40">
          <datalist id="cat-list">${CATEGORIAS_PROC.filter(c => c !== 'Todas').map(c => `<option value="${esc(c)}">`).join('')}</datalist>
        </div>
      </div>
      <div class="field">
        <label for="f-obj">Objetivo</label>
        <textarea class="input" id="f-obj" placeholder="¿Para qué se realiza este procedimiento?">${esc(data.objetivo)}</textarea>
      </div>
      <div class="field"><label for="f-ind">Indicaciones <span class="hint">(una por línea)</span></label><textarea class="input" id="f-ind" placeholder="Una indicación por línea">${esc(asLines(data.indicaciones))}</textarea></div>
      <div class="field"><label for="f-contra">Contraindicaciones <span class="hint">(una por línea)</span></label><textarea class="input" id="f-contra" placeholder="Una contraindicación por línea">${esc(asLines(data.contraindicaciones))}</textarea></div>
      <div class="field"><label for="f-mat">Material necesario <span class="hint">(uno por línea)</span></label><textarea class="input" id="f-mat" placeholder="Un elemento por línea">${esc(asLines(data.material))}</textarea></div>
      <div class="field"><label for="f-prep">Preparación <span class="hint">(un paso por línea)</span></label><textarea class="input" id="f-prep" placeholder="Un paso por línea">${esc(asLines(data.preparacion))}</textarea></div>
      <div class="field"><label for="f-pasos">Pasos * <span class="hint">(uno por línea)</span></label><textarea class="input" id="f-pasos" placeholder="Escribe cada paso en una línea" style="min-height:130px">${esc(asLines(data.pasos))}</textarea></div>
      <div class="field"><label for="f-prec">Precauciones <span class="hint">(una por línea)</span></label><textarea class="input" id="f-prec" placeholder="Una precaución por línea">${esc(asLines(data.precauciones))}</textarea></div>
      <div class="field"><label for="f-cuid">Cuidados posteriores <span class="hint">(uno por línea)</span></label><textarea class="input" id="f-cuid" placeholder="Un cuidado por línea">${esc(asLines(data.cuidados))}</textarea></div>
      <div class="field"><label for="f-ref">Referencias <span class="hint">(una por línea)</span></label><textarea class="input" id="f-ref" placeholder="Fuente o bibliografía">${esc(asLines(data.referencias))}</textarea></div>

      <div class="field">
        <label>Fotografías locales</label>
        <div class="btn-row">
          <label class="btn sm" for="f-cam" style="cursor:pointer">${icon('camera')} Tomar foto</label>
          <input id="f-cam" type="file" accept="image/*" capture="environment" class="sr-only">
          <label class="btn sm ghost" for="f-gal" style="cursor:pointer">${icon('image')} Elegir de galería</label>
          <input id="f-gal" type="file" accept="image/*" multiple class="sr-only">
        </div>
        <div id="f-photos"></div>
      </div>
      <div class="btn-row mt16">
        <button type="button" class="btn ghost" id="f-cancel">Cancelar</button>
        <button type="submit" class="btn primary">${icon('save')} Guardar procedimiento</button>
      </div>
    </form>
  </div>`;

  const photosEl = root.querySelector('#f-photos');
  function paintPhotos(){
    photosEl.innerHTML = photos.length
      ? `<div class="gallery mt12">${photos.map((src, i) => `<div class="g-item"><img class="thumb" src="${src}" alt="Foto ${i + 1}"><button type="button" class="g-del" data-del-photo="${i}" aria-label="Quitar foto">${icon('x')}</button></div>`).join('')}</div>`
      : '<p class="tiny faint" style="margin-top:8px">Aún no has añadido fotos. Se guardan solo en este dispositivo.</p>';
    photosEl.querySelectorAll('[data-del-photo]').forEach(b => b.addEventListener('click', () => { photos.splice(+b.dataset.delPhoto, 1); paintPhotos(); }));
  }
  paintPhotos();

  async function addFiles(files){
    for (const file of files) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const dataUrl = await fileToDataURL(file, 1200, 0.8);
        photos.push(dataUrl);
      } catch { toast('No se pudo procesar una imagen', 'error'); }
    }
    paintPhotos();
  }
  root.querySelector('#f-cam').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  root.querySelector('#f-gal').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });

  const errBox = root.querySelector('#proc-form-error');
  root.querySelector('#f-cancel').addEventListener('click', () => { go(editing ? '/procedimientos/' + id : '/procedimientos'); });
  root.querySelector('#proc-form').addEventListener('submit', async e => {
    e.preventDefault();
    const val = s => root.querySelector(s).value.trim();
    const lines = s => val(s).split('\n').map(x => x.trim()).filter(Boolean);
    const nombre = val('#f-nombre');
    const pasos = lines('#f-pasos');
    errBox.innerHTML = '';
    if (nombre.length < 3) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Escribe un nombre de al menos 3 caracteres.</span></div>`;
      root.querySelector('#f-nombre').focus(); LumiBus.react('error', 1800); return;
    }
    if (!pasos.length) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Agrega al menos un paso del procedimiento.</span></div>`;
      root.querySelector('#f-pasos').focus(); LumiBus.react('error', 1800); return;
    }
    const now = Date.now();
    const rec = {
      id: editing ? id : 'p-' + now.toString(36) + Math.random().toString(36).slice(2, 6),
      nombre, categoria: val('#f-cat') || 'General', objetivo: val('#f-obj'),
      indicaciones: lines('#f-ind'), contraindicaciones: lines('#f-contra'), material: lines('#f-mat'),
      preparacion: lines('#f-prep'), pasos, precauciones: lines('#f-prec'), cuidados: lines('#f-cuid'),
      referencias: lines('#f-ref'), fotos: photos, custom:true, createdAt: record ? (record.createdAt || now) : now, updatedAt: now
    };
    try {
      await put('procedures', rec);
      toast(editing ? 'Procedimiento actualizado' : 'Procedimiento guardado');
      LumiBus.react('success', 2000);
      go('/procedimientos/' + rec.id, true);
    } catch {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>No se pudo guardar. Verifica el espacio disponible en tu dispositivo.</span></div>`;
      LumiBus.react('error', 1800);
    }
  });
  scrollTop();
}
