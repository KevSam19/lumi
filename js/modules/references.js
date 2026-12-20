import { icon } from '../icons.js';
import { SIGNOS_VITALES, LABORATORIO, ABREVIATURAS, TERMINOLOGIA, ESCALAS, HERIDAS, SIGNOS_INFECCION, GUIAS } from '../data/referencias.js';
import { esc, emptyState, bullets, debounce, scrollTop } from '../ui.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';

const SECTIONS = [
  { id:'signos', label:'Signos vitales', icon:'activity', color:'coral' },
  { id:'lab', label:'Laboratorio', icon:'flask2', color:'violet' },
  { id:'abreviaturas', label:'Abreviaturas', icon:'list', color:'blue' },
  { id:'terminologia', label:'Terminología', icon:'bookOpen', color:'blue' },
  { id:'escalas', label:'Escalas', icon:'clipboard', color:'amber' },
  { id:'heridas', label:'Heridas', icon:'bandage', color:'amber' },
  { id:'guias', label:'Guías', icon:'bulb', color:'coral' }
];

function signosHTML(){
  return `
  <div class="table-wrap">
    <table>
      <thead><tr><th>Grupo</th><th>FC (lpm)</th><th>FR (rpm)</th><th>TA (mmHg)</th><th>Temp</th><th>SpO₂</th></tr></thead>
      <tbody>
        ${SIGNOS_VITALES.map(s => `<tr><td><b>${esc(s.grupo)}</b></td><td>${esc(s.fc)}</td><td>${esc(s.fr)}</td><td>${esc(s.ta)}</td><td>${esc(s.temp)}</td><td>${esc(s.spo2)}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
  <div class="note info mt12">${icon('info')}<span>Rangos de referencia para adultos y pediatría general. Los valores normales varían con la edad, el esfuerzo, el sueño, el embarazo y la altitud. Valora siempre el contexto clínico.</span></div>
  <div class="note warn mt8">${icon('thermometer')}<span>Fiebre: se considera a partir de 38 °C. En adultos mayores puede no haber fiebre aun con infección grave.</span></div>`;
}

function labHTML(){
  return LABORATORIO.map((g, i) => `
    <details class="acc" ${i === 0 ? 'open' : ''}>
      <summary><span class="row-ic ${g.grupo.includes('Hemograma') ? 'coral' : g.grupo.includes('Electrolitos') ? 'blue' : 'violet'}" style="width:30px;height:30px;border-radius:9px">${icon(g.icon)}</span>${esc(g.grupo)}<span class="chev">${icon('chevronDown')}</span></summary>
      <div class="acc-body">
        <div class="table-wrap" style="border:0">
          <table style="min-width:0">
            <thead><tr><th>Prueba</th><th>Valor de referencia</th></tr></thead>
            <tbody>${g.items.map(it => `<tr><td><b>${esc(it.prueba)}</b></td><td>${esc(it.valores)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="tiny faint" style="margin-top:8px">Los rangos varían según el laboratorio, el método y la población. Interpreta con el equipo clínico.</p>
      </div>
    </details>`).join('');
}

function abreviaturasHTML(){
  return `
  <div class="searchbar" style="margin-top:0">
    ${icon('search')}
    <input id="abbr-q" type="search" placeholder="Buscar abreviatura o significado…" aria-label="Buscar abreviatura" autocomplete="off">
  </div>
  <div class="list mt12" id="abbr-list"></div>`;
}
function paintAbbr(root, q = ''){
  const list = root.querySelector('#abbr-list');
  if (!list) return;
  const nq = norm(q);
  const rows = ABREVIATURAS.filter(a => !nq || norm(a.a + ' ' + a.s).includes(nq));
  list.innerHTML = rows.length
    ? rows.map(a => `<div class="row" style="padding:9px 12px;box-shadow:none"><span class="row-ic blue" style="width:56px;height:36px;border-radius:10px;font-size:12.5px">${esc(a.a)}</span><span class="row-body"><span class="row-sub" style="color:var(--ink);-webkit-line-clamp:2">${esc(a.s)}</span></span></div>`).join('')
    : emptyState({ iconName:'search', title:'Sin coincidencias', text:'Prueba con otra sigla o palabra.' });
}

function terminologiaHTML(){
  return TERMINOLOGIA.map(t => `<div class="row" style="align-items:flex-start;box-shadow:none"><span class="row-ic blue" style="width:34px;height:34px;border-radius:10px">${icon('bookOpen')}</span><span class="row-body"><span class="row-title">${esc(t.t)}</span><span class="row-sub" style="color:var(--ink-soft)">${esc(t.d)}</span></span></div>`).join('');
}

function escalasHTML(){
  return ESCALAS.map((e, i) => `
    <details class="acc" ${i === 0 ? 'open' : ''}>
      <summary>${esc(e.nombre)}<span class="badge amber" style="margin-left:auto">${esc(e.rango)}</span><span class="chev">${icon('chevronDown')}</span></summary>
      <div class="acc-body">
        <p style="margin-bottom:6px"><b>Uso:</b> ${esc(e.uso)}</p>
        ${bullets(e.detalle.map(esc))}
      </div>
    </details>`).join('');
}

function heridasHTML(){
  return `
  <div class="list">${HERIDAS.map(h => `<div class="row" style="align-items:flex-start;box-shadow:none"><span class="row-ic amber" style="width:34px;height:34px;border-radius:10px">${icon('bandage')}</span><span class="row-body"><span class="row-title">${esc(h.tipo)}</span><span class="row-sub" style="color:var(--ink-soft)">${esc(h.d)}</span></span></div>`).join('')}</div>
  <div class="card mt16">
    <p class="eyebrow" style="color:var(--coral);margin-bottom:4px">Signos de infección</p>
    <p class="small muted" style="margin-bottom:8px">Si detectas alguno, valora y notifica según el protocolo.</p>
    ${bullets(SIGNOS_INFECCION.map(esc))}
  </div>`;
}

function guiasHTML(){
  return GUIAS.map((g, i) => `
    <details class="acc" ${i === 0 ? 'open' : ''}>
      <summary><span class="row-ic ${g.color}" style="width:30px;height:30px;border-radius:9px">${icon(g.icon)}</span>${esc(g.titulo)}<span class="chev">${icon('chevronDown')}</span></summary>
      <div class="acc-body">${bullets(g.puntos.map(esc))}</div>
    </details>`).join('');
}

const MAP = { signos:signosHTML, lab:labHTML, abreviaturas:abreviaturasHTML, terminologia:terminologiaHTML, escalas:escalasHTML, heridas:heridasHTML, guias:guiasHTML };

export function render(root, ctx){
  let active = ctx.query.seccion || 'signos';
  if (!MAP[active]) active = 'signos';

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('activity')}</div>
    <p class="eyebrow">Herramientas</p>
    <h1>Referencias clínicas</h1>
    <p class="lead">Valores, escalas y guías de consulta rápida para tu práctica diaria.</p>
  </section>
  <div class="chips mt12" id="ref-tabs" role="tablist" aria-label="Secciones de referencia">
    ${SECTIONS.map(s => `<button class="chip ${s.id === active ? 'on' : ''}" data-sec="${s.id}" role="tab">${icon(s.icon)} ${esc(s.label)}</button>`).join('')}
  </div>
  <section id="ref-body" class="section" style="margin-top:8px"></section>`;

  const body = root.querySelector('#ref-body');
  function paint(){
    body.innerHTML = MAP[active]();
    body.style.animation = 'none';
    void body.offsetWidth;
    body.style.animation = 'viewIn .28s both';
    if (active === 'abreviaturas') {
      paintAbbr(root, '');
      const inp = root.querySelector('#abbr-q');
      inp.addEventListener('input', debounce(() => paintAbbr(root, inp.value.trim()), 120));
    }
    LumiBus.react(active === 'lab' ? 'search' : active === 'escalas' ? 'think' : 'read', 1400);
  }
  root.querySelector('#ref-tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-sec]'); if (!b) return;
    active = b.dataset.sec;
    root.querySelectorAll('#ref-tabs .chip').forEach(c => c.classList.toggle('on', c === b));
    try { history.replaceState(null, '', '#/referencias?seccion=' + active); } catch {}
    paint();
    const y = body.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top:y, behavior:'smooth' });
  });
  paint();
  scrollTop();
}
