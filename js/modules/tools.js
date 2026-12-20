import { icon } from '../icons.js';
import { CALCULADORAS } from '../data/calculadoras.js';
import { go } from '../nav.js';
import { esc } from '../ui.js';

const REFS = [
  { seccion:'signos', label:'Signos vitales', desc:'Rangos por grupo de edad', icon:'activity', color:'coral' },
  { seccion:'lab', label:'Rangos de laboratorio', desc:'Hemograma, química, electrolitos', icon:'flask2', color:'violet' },
  { seccion:'abreviaturas', label:'Abreviaturas', desc:'Siglas de uso clínico', icon:'list', color:'blue' },
  { seccion:'terminologia', label:'Terminología médica', desc:'Términos frecuentes', icon:'bookOpen', color:'blue' },
  { seccion:'escalas', label:'Escalas clínicas', desc:'Glasgow, Braden, Apgar y más', icon:'clipboard', color:'amber' },
  { seccion:'heridas', label:'Tipos de heridas', desc:'Clasificación y signos de infección', icon:'bandage', color:'amber' },
  { seccion:'guias', label:'Guías de consulta', desc:'Higiene de manos, precauciones', icon:'bulb', color:'coral' }
];

export function render(root){
  root.innerHTML = `
  <section class="detail-hero">
    <p class="eyebrow">Herramientas</p>
    <h1>Calcula, consulta<br>y decide mejor</h1>
    <p class="lead">Fórmulas explicadas paso a paso y referencias clínicas de bolsillo.</p>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('calculator')} Calculadoras clínicas</h2></div>
    <div class="grid grid-2">
      ${CALCULADORAS.map(c => `
        <button class="tile ${c.color || ''}" data-go="/calculadoras/${c.id}">
          <span class="tile-ic">${icon(c.icon)}</span>
          <span class="tile-name">${esc(c.nombre)}</span>
          <span class="tile-desc">${esc(c.desc)}</span>
        </button>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('activity')} Referencias clínicas</h2></div>
    <div class="list">
      ${REFS.map(r => `
        <button class="row" data-go="/referencias?seccion=${r.seccion}">
          <span class="row-ic ${r.color}">${icon(r.icon)}</span>
          <span class="row-body"><span class="row-title">${esc(r.label)}</span><span class="row-sub">${esc(r.desc)}</span></span>
          <span class="row-tail">${icon('chevron')}</span>
        </button>`).join('')}
    </div>
  </section>`;

  root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
}
