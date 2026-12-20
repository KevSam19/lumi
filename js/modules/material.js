import { icon } from '../icons.js';
import { MATERIAL, CATEGORIAS_MAT } from '../data/material.js';
import { getAll, get, put, del } from '../db.js';
import { esc, emptyState, bullets, sheet, modal, toast, debounce, scrollTop, loadingBlock, fileToDataURL, fmtDate } from '../ui.js';
import { paintFavs } from '../favs.js';
import { addRecent } from '../store.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';

function favMeta(m){ return { key:`mat:${m.id}`, type:'mat', id:m.id, title:m.nombre, sub:m.categoria, route:`/material/${m.id}`, icon:'camera', color:'coral' }; }

async function customList(){
  try { return (await getAll('material')).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)); } catch { return []; }
}

function cover(m){
  if (m.fotos && m.fotos.length) return `<img class="photo" src="${m.fotos[0]}" alt="${esc(m.nombre)}" style="border-radius:0">`;
  return `<div style="width:100%;aspect-ratio:4/3;border-radius:0;background:linear-gradient(150deg,var(--menta),var(--menta-2));display:grid;place-items:center;color:var(--verde)">${icon(m.icon || 'camera', 'big-ic')}</div>`;
}

export async function renderList(root){
  const custom = await customList();
  const all = [...custom.map(m => ({ ...m, custom:true })), ...MATERIAL.map(m => ({ ...m, custom:false }))];
  let cat = 'Todas';
  let q = '';
  const cats = ['Todas', ...CATEGORIAS_MAT.filter(c => c !== 'Todas')];

  root.innerHTML = `
  <style>.material-card .big-ic{width:46px;height:46px}</style>
  <section class="detail-hero">
    <div class="hero-ic">${icon('camera')}</div>
    <p class="eyebrow">Biblioteca</p>
    <h1>Material médico</h1>
    <p class="lead">Tu galería fotográfica personal. Toma o elige fotos, ponles nombre y guarda descripciones. Todo queda en tu dispositivo.</p>
  </section>
  <div class="searchbar" role="search">
    ${icon('search')}
    <input id="mat-q" type="search" placeholder="Buscar material…" aria-label="Buscar material" autocomplete="off">
  </div>
  <div class="chips mt12" id="mat-chips">
    ${cats.map(c => `<button class="chip ${c === 'Todas' ? 'on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}
  </div>
  <div class="between" style="margin:4px 2px 10px">
    <p class="tiny faint" id="mat-count"></p>
    <button class="btn sm coral" id="mat-new">${icon('camera')} Añadir material</button>
  </div>
  <div class="grid grid-2" id="mat-grid"></div>`;

  const grid = root.querySelector('#mat-grid');
  const countEl = root.querySelector('#mat-count');

  function paint(){
    const nq = norm(q);
    const rows = all.filter(m => {
      const okCat = cat === 'Todas' || m.categoria === cat;
      const hay = norm(`${m.nombre} ${m.categoria} ${m.funcion} ${m.descripcion || ''} ${(m.caracteristicas || []).join(' ')}`);
      return okCat && (!nq || nq.split(/\s+/).every(t => hay.includes(t)));
    });
    countEl.textContent = `${rows.length} ${rows.length === 1 ? 'elemento' : 'elementos'}`;
    if (!rows.length) {
      grid.innerHTML = `<div style="grid-column:1/-1">${emptyState({ iconName:'camera', title:'Sin material', text:'No hay elementos con esos filtros. Añade una foto del material que uses a diario.', actionLabel:'Añadir material', actionId:'mat-empty-new' })}</div>`;
      const b = grid.querySelector('#mat-empty-new');
      if (b) b.addEventListener('click', () => go('/material/nuevo'));
      return;
    }
    grid.innerHTML = rows.map(m => `
      <div class="tile material-card ${m.custom ? '' : (m.color || 'coral')}" role="button" tabindex="0" data-id="${m.id}" style="padding:0;gap:0;min-height:0;overflow:hidden">
        <div style="width:100%;position:relative;overflow:hidden;border-radius:16px 16px 0 0">
          ${cover(m)}
          <button class="fav-btn ${m.custom ? '' : ''}" data-fav="mat:${m.id}" aria-label="Favorito" style="position:absolute;top:6px;right:6px;background:rgba(255,255,255,.86);border-radius:10px;width:32px;height:32px;display:grid;place-items:center;color:var(--ink-soft)">${icon('star')}</button>
          ${m.custom ? '<span class="badge amber" style="position:absolute;left:8px;top:8px">Propio</span>' : ''}
        </div>
        <div style="padding:10px 11px 12px;width:100%">
          <b style="font-size:12.5px;display:block;line-height:1.25">${esc(m.nombre)}</b>
          <span class="tiny faint">${esc(m.categoria || 'General')}</span>
        </div>
      </div>`).join('');
    const map = Object.fromEntries(rows.map(m => ['mat:' + m.id, favMeta(m)]));
    paintFavs(grid, map);
    grid.querySelectorAll('[data-id]').forEach(el => {
      const open = () => go('/material/' + el.dataset.id);
      el.addEventListener('click', e => { if (e.target.closest('[data-fav]')) return; open(); });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  root.querySelector('#mat-new').addEventListener('click', () => go('/material/nuevo'));
  root.querySelector('#mat-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat;
    root.querySelectorAll('#mat-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });
  root.querySelector('#mat-q').addEventListener('input', debounce(() => { q = root.querySelector('#mat-q').value.trim(); paint(); }, 160));
  paint();
}

async function findMat(id){
  const built = MATERIAL.find(m => m.id === id);
  let custom = null;
  try { custom = await get('material', id); } catch {}
  if (custom) return { ...custom, custom:true };
  if (built) return { ...built, custom:false };
  return null;
}

export async function renderDetail(root, ctx){
  root.innerHTML = loadingBlock();
  const m = await findMat(ctx.params.id);
  if (!m) {
    root.innerHTML = emptyState({ iconName:'camera', title:'Material no encontrado', text:'Puede que se haya eliminado.', actionLabel:'Volver a Material', actionId:'mb' });
    root.querySelector('#mb').addEventListener('click', () => go('/material'));
    return;
  }
  setTitle(m.nombre, m.categoria || 'Material médico', { back:true, backTo:'/material' });
  addRecent({ type:'Material médico', id:m.id, title:m.nombre, route:`/material/${m.id}`, icon:'camera', color:'coral' });
  LumiBus.react('search', 2200);
  const meta = favMeta(m);
  const fotos = m.fotos || [];

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon(m.fotos && m.fotos.length ? 'image' : (m.icon || 'camera'))}</div>
    <div class="flex wrap mb8"><span class="badge coral">${esc(m.categoria || 'General')}</span>${m.custom ? '<span class="badge amber">Propio</span>' : '<span class="badge gray">Ilustración de referencia</span>'}</div>
    <h1 style="padding-right:56px">${esc(m.nombre)}</h1>
    <p class="lead">${esc(m.descripcion || m.funcion || '')}</p>
    <div class="btn-row mt12">
      <button class="btn sm" data-fav="${meta.key}" aria-pressed="false">${icon('star')} <span>Favorito</span></button>
      ${m.custom ? `<button class="btn sm ghost" id="mat-edit">${icon('edit')} Editar</button>` : `<button class="btn sm ghost" id="mat-copy">${icon('plus')} Guardar como mío</button>`}
    </div>
  </section>

  ${fotos.length ? `<div class="gallery mt16" style="grid-template-columns:repeat(2,1fr);gap:8px">${fotos.map((src, i) => `<div class="g-item"><button data-photo="${i}" aria-label="Ver foto ${i + 1}"><img class="thumb" style="aspect-ratio:4/3" src="${src}" alt="${esc(m.nombre)} foto ${i + 1}"></button></div>`).join('')}</div>` : `
  <div class="card mt16 center" style="padding:26px 18px">
    <div class="empty" style="border:0;background:none;padding:0">
      <div class="e-ic">${icon(m.icon || 'camera')}</div>
      <h3>Sin fotografías propias</h3>
      <p>${m.custom ? 'Añade una foto real de este material para reconocerlo mejor.' : 'Este elemento es una referencia ilustrada. Añade tu propia foto para tenerlo en tu galería.'}</p>
      ${m.custom ? '<button class="btn sm primary" id="mat-addphoto">' + icon('camera') + ' Añadir foto</button>' : ''}
    </div>
  </div>`}

  <article class="article">
    <h3>${icon('activity')} Función</h3><p>${esc(m.funcion || 'Sin descripción.')}</p>
    ${m.caracteristicas && m.caracteristicas.length ? `<h3>${icon('list')} Características</h3>${bullets(m.caracteristicas.map(esc))}` : ''}
    ${m.uso ? `<h3>${icon('heartPulse')} Uso clínico</h3><p>${esc(m.uso)}</p>` : ''}
    ${m.cuidados && m.cuidados.length ? `<h3>${icon('shield')} Cuidados y manejo</h3>${bullets(m.cuidados.map(esc))}` : ''}
  </article>

  ${m.custom ? `
  <div class="sticky-actions">
    <button class="btn danger" id="mat-del">${icon('trash')} Eliminar</button>
    <button class="btn primary" id="mat-edit2">${icon('edit')} Editar</button>
  </div>` : `<div class="note info mt16">${icon('info')}<span>Imagen ilustrativa de referencia. Las fotografías que agregues se guardan localmente y nunca salen de tu dispositivo.</span></div>`}`;

  paintFavs(root, { [meta.key]: meta });
  root.querySelectorAll('[data-photo]').forEach(b => b.addEventListener('click', () => sheet({ title:m.nombre, content:`<img src="${fotos[+b.dataset.photo]}" alt="Fotografía de ${esc(m.nombre)}" style="width:100%;border-radius:16px">` })));
  const edit = () => go('/material/editar/' + m.id);
  const e1 = root.querySelector('#mat-edit'), e2 = root.querySelector('#mat-edit2');
  if (e1) e1.addEventListener('click', edit);
  if (e2) e2.addEventListener('click', edit);
  const copy = root.querySelector('#mat-copy');
  if (copy) copy.addEventListener('click', async () => {
    try {
      const rec = { ...m, id:'m-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), custom:true, fotos:[], createdAt:Date.now(), updatedAt:Date.now() };
      delete rec.seed;
      await put('material', rec);
      toast('Guardado en tu galería. Añade tus fotos.');
      go('/material/editar/' + rec.id);
    } catch { toast('No se pudo guardar', 'error'); }
  });
  const addPhoto = root.querySelector('#mat-addphoto');
  if (addPhoto) addPhoto.addEventListener('click', edit);
  const delBtn = root.querySelector('#mat-del');
  if (delBtn) delBtn.addEventListener('click', async () => {
    const ok = await modal({ title:'¿Eliminar material?', text:`Se eliminará “${esc(m.nombre)}” con sus fotos de este dispositivo.`, confirmText:'Eliminar', danger:true, iconName:'trash' });
    if (!ok) return;
    try { await del('material', m.id); toast('Material eliminado', 'info'); go('/material', true); }
    catch { toast('No se pudo eliminar', 'error'); }
  });
  scrollTop();
}

export async function renderEditor(root, ctx){
  const id = ctx.params.id;
  const editing = id && id !== 'nuevo';
  root.innerHTML = loadingBlock();
  let record = editing ? await get('material', id) : null;
  if (editing && !record) {
    root.innerHTML = emptyState({ iconName:'edit', title:'Material no editable', text:'Solo puedes editar los elementos de tu galería.', actionLabel:'Volver', actionId:'eb' });
    root.querySelector('#eb').addEventListener('click', () => go('/material'));
    return;
  }
  let fotos = [...((record && record.fotos) || [])];
  setTitle(editing ? 'Editar material' : 'Nuevo material', 'Guarda nombre, función y fotos', { back:true, backTo: editing ? '/material/' + id : '/material' });
  const d = record || { nombre:'', categoria:'Inyección', descripcion:'', funcion:'', caracteristicas:[], uso:'', cuidados:[] };
  const lines = a => (a || []).join('\n');

  root.innerHTML = `
  <div class="card">
    <div id="mat-form-error"></div>
    <form id="mat-form" novalidate>
      <div class="field"><label for="m-nombre">Nombre del material *</label><input class="input" id="m-nombre" value="${esc(d.nombre)}" placeholder="Ej. Jeringa de insulina" maxlength="80"></div>
      <div class="field"><label for="m-cat">Categoría</label>
        <select class="input" id="m-cat">${CATEGORIAS_MAT.filter(c => c !== 'Todas').map(c => `<option ${c === d.categoria ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
      </div>
      <div class="field"><label for="m-desc">Descripción</label><textarea class="input" id="m-desc" placeholder="Describe el material brevemente">${esc(d.descripcion || '')}</textarea></div>
      <div class="field"><label for="m-func">Función</label><textarea class="input" id="m-func" placeholder="¿Para qué sirve?">${esc(d.funcion || '')}</textarea></div>
      <div class="field"><label for="m-car">Características <span class="hint">(una por línea)</span></label><textarea class="input" id="m-car" placeholder="Una característica por línea">${esc(lines(d.caracteristicas))}</textarea></div>
      <div class="field"><label for="m-uso">Uso clínico</label><textarea class="input" id="m-uso" placeholder="Cuándo y cómo se utiliza">${esc(d.uso || '')}</textarea></div>
      <div class="field"><label for="m-cuid">Cuidados y manejo <span class="hint">(uno por línea)</span></label><textarea class="input" id="m-cuid" placeholder="Un cuidado por línea">${esc(lines(d.cuidados))}</textarea></div>

      <div class="field">
        <label>Fotografías *</label>
        <div class="btn-row">
          <label class="btn sm primary" for="m-cam" style="cursor:pointer">${icon('camera')} Tomar foto</label>
          <input id="m-cam" type="file" accept="image/*" capture="environment" class="sr-only">
          <label class="btn sm ghost" for="m-gal" style="cursor:pointer">${icon('image')} Elegir de galería</label>
          <input id="m-gal" type="file" accept="image/*" multiple class="sr-only">
        </div>
        <div id="m-photos"></div>
      </div>
      <div class="btn-row mt16">
        <button type="button" class="btn ghost" id="m-cancel">Cancelar</button>
        <button type="submit" class="btn primary">${icon('save')} Guardar material</button>
      </div>
    </form>
  </div>`;

  const photosEl = root.querySelector('#m-photos');
  function paintPhotos(){
    photosEl.innerHTML = fotos.length
      ? `<div class="gallery mt12">${fotos.map((src, i) => `<div class="g-item"><img class="thumb" src="${src}" alt="Foto ${i + 1}"><button type="button" class="g-del" data-del-photo="${i}" aria-label="Quitar foto">${icon('x')}</button></div>`).join('')}</div>`
      : '<p class="tiny faint" style="margin-top:8px">Añade al menos una foto. Puedes tomar varias desde distintos ángulos.</p>';
    photosEl.querySelectorAll('[data-del-photo]').forEach(b => b.addEventListener('click', () => { fotos.splice(+b.dataset.delPhoto, 1); paintPhotos(); }));
  }
  paintPhotos();
  async function addFiles(files){
    for (const file of files) {
      if (!file.type.startsWith('image/')) continue;
      try { fotos.push(await fileToDataURL(file, 1200, 0.8)); }
      catch { toast('No se pudo procesar una imagen', 'error'); }
    }
    paintPhotos();
  }
  root.querySelector('#m-cam').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  root.querySelector('#m-gal').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });

  const errBox = root.querySelector('#mat-form-error');
  root.querySelector('#m-cancel').addEventListener('click', () => go(editing ? '/material/' + id : '/material'));
  root.querySelector('#mat-form').addEventListener('submit', async e => {
    e.preventDefault();
    const val = s => root.querySelector(s).value.trim();
    const name = val('#m-nombre');
    errBox.innerHTML = '';
    if (name.length < 2) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Escribe el nombre del material.</span></div>`;
      root.querySelector('#m-nombre').focus(); LumiBus.react('error', 1800); return;
    }
    if (!fotos.length) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Agrega al menos una fotografía del material.</span></div>`;
      LumiBus.react('error', 1800); return;
    }
    const now = Date.now();
    const rec = {
      id: editing ? id : 'm-' + now.toString(36) + Math.random().toString(36).slice(2, 6),
      nombre:name, categoria:val('#m-cat') || 'Inyección', descripcion:val('#m-desc'), funcion:val('#m-func'),
      caracteristicas:val('#m-car').split('\n').map(x => x.trim()).filter(Boolean), uso:val('#m-uso'),
      cuidados:val('#m-cuid').split('\n').map(x => x.trim()).filter(Boolean),
      fotos, custom:true, createdAt: record ? (record.createdAt || now) : now, updatedAt: now
    };
    try {
      await put('material', rec);
      toast(editing ? 'Material actualizado' : 'Material guardado en tu galería');
      LumiBus.react('celebrate', 2000);
      go('/material/' + rec.id, true);
    } catch {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>No se pudo guardar. Verifica el espacio disponible en tu dispositivo.</span></div>`;
      LumiBus.react('error', 1800);
    }
  });
  scrollTop();
}
