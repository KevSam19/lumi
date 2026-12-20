import { icon } from '../icons.js';
import { MEDICAMENTOS } from '../data/medicamentos.js';
import { PROCEDIMIENTOS } from '../data/procedimientos.js';
import { NOMS } from '../data/nom.js';
import { MATERIAL } from '../data/material.js';
import { MATERIAS } from '../data/academia.js';
import { getAll } from '../db.js';
import { go } from '../nav.js';
import { esc, sheet, emptyState, debounce } from '../ui.js';
import { searchAll } from '../search.js';
import { CALCULADORAS } from '../data/calculadoras.js';

export async function render(root){
  let customProcs = [], customMat = [];
  try {
    [customProcs, customMat] = await Promise.all([getAll('procedures'), getAll('material')]);
  } catch {}

  const entries = [
    { label:'Medicamentos', desc:`${MEDICAMENTOS.length} fichas farmacológicas`, icon:'pill', color:'violet', route:'/medicamentos', art:'med' },
    { label:'Procedimientos', desc:`${PROCEDIMIENTOS.length} guías + ${customProcs.length} tuyos`, icon:'clipboard', color:'blue', route:'/procedimientos', art:'proc' },
    { label:'Material médico', desc:`${MATERIAL.length + customMat.length} elementos con foto`, icon:'camera', color:'coral', route:'/material', art:'mat' },
    { label:'Biblioteca NOM', desc:`${NOMS.length} normas resumidas`, icon:'scale', color:'amber', route:'/nom', art:'nom' },
    { label:'Academia', desc:`${MATERIAS.length} materias, quiz y casos`, icon:'graduation', color:'violet', route:'/academia', art:'aca' }
  ];

  root.innerHTML = `
  <section class="detail-hero">
    <p class="eyebrow">Biblioteca</p>
    <h1>Todo tu conocimiento clínico,<br>en un solo lugar</h1>
    <p class="lead">Contenido organizado y verificable, disponible sin conexión.</p>
  </section>
  <div class="searchbar" role="search">
    ${icon('search')}
    <input id="lib-search" type="search" placeholder="Buscar en toda la biblioteca…" aria-label="Buscar en la biblioteca" autocomplete="off">
  </div>
  <section class="section">
    <div class="list">
      ${entries.map(e => `
        <button class="row" data-go="${e.route}" style="padding:14px">
          <span class="row-ic ${e.color}">${icon(e.icon)}</span>
          <span class="row-body">
            <span class="row-title" style="font-size:15px">${esc(e.label)}</span>
            <span class="row-sub">${esc(e.desc)}</span>
          </span>
          <span class="row-tail">${icon('chevron')}</span>
        </button>`).join('')}
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('calculator')} Herramientas rápidas</h2></div>
    <div class="grid grid-2">
      ${CALCULADORAS.slice(-5).map(c => `
        <button class="tile ${c.color || ''}" data-go="/calculadoras/${c.id}">
          <span class="tile-ic">${icon(c.icon)}</span>
          <span class="tile-name">${esc(c.nombre)}</span>
          <span class="tile-desc">${esc(c.desc)}</span>
        </button>`).join('')}
      <button class="tile coral" data-go="/referencias?seccion=escalas">
        <span class="tile-ic">${icon('clipboard')}</span>
        <span class="tile-name">Escalas clínicas</span>
        <span class="tile-desc">Glasgow, Braden, Apgar y más, de bolsillo.</span>
      </button>
    </div>
    <div class="btn-row mt12"><button class="btn ghost block" data-go="/herramientas">${icon('tools')} Ver todas las herramientas (${CALCULADORAS.length} calculadoras)</button></div>
  </section>
  <section class="section">
    <div class="card inset" style="display:flex;gap:12px;align-items:flex-start">
      <span class="row-ic">${icon('bulb')}</span>
      <div class="grow">
        <b style="font-size:13.5px">¿Cómo se organiza?</b>
        <p class="small muted" style="margin-top:2px">Medicamentos, procedimientos, material, NOM y academia viven aquí. Las calculadoras y referencias clínicas están en <b>Herramientas</b>.</p>
      </div>
    </div>
  </section>`;

  root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

  const input = root.querySelector('#lib-search');
  const run = debounce(async () => {
    const q = input.value.trim();
    if (!q) return;
    const res = await searchAll(q);
    const content = res.length
      ? `<div class="list">${res.slice(0, 18).map(r => `
          <button class="row" data-res="${esc(r.route)}">
            <span class="row-ic ${r.color || ''}">${icon(r.icon)}</span>
            <span class="row-body"><span class="row-title">${esc(r.title)}</span><span class="row-sub">${esc(r.sub || '')}</span><span class="row-meta">${esc(r.kind)}</span></span>
            <span class="row-tail">${icon('chevron')}</span>
          </button>`).join('')}</div>`
      : emptyState({ iconName:'search', title:'Sin resultados', text:`No encontramos “${q}”. Intenta con el nombre genérico o la norma.` });
    const s = sheet({ title:'Resultados', content });
    s.el.querySelectorAll('[data-res]').forEach(b => b.addEventListener('click', () => { s.close(); go(b.dataset.res); }));
  }, 300);
  input.addEventListener('input', run);
  input.addEventListener('focus', () => { if (input.value.trim()) run(); });
}
