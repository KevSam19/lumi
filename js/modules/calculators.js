import { icon } from '../icons.js';
import { CALCULADORAS } from '../data/calculadoras.js';
import { esc, emptyState, toast, scrollTop, copyText } from '../ui.js';
import { paintFavs } from '../favs.js';
import { addRecent } from '../store.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';

function favMeta(c){ return { key:`calc:${c.id}`, type:'calc', id:c.id, title:c.nombre, sub:'Calculadora clínica', route:`/calculadoras/${c.id}`, icon:c.icon, color:c.color }; }

export function renderList(root){
  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('calculator')}</div>
    <p class="eyebrow">Herramientas</p>
    <h1>Calculadoras clínicas</h1>
    <p class="lead">Elige una calculadora. Verás la fórmula, el procedimiento y el resultado al instante.</p>
  </section>
  <section class="section">
    <div class="grid grid-2">
      ${CALCULADORAS.map(c => `
        <button class="tile ${c.color || ''}" data-go="/calculadoras/${c.id}">
          <span class="tile-ic">${icon(c.icon)}</span>
          <span class="tile-name">${esc(c.nombre)}</span>
          <span class="tile-desc">${esc(c.desc)}</span>
        </button>`).join('')}
    </div>
  </section>
  <div class="note warn mt16">${icon('alert')}<span>Las calculadoras son apoyo educativo. Verifica siempre indicación, dosis y protocolo institucional.</span></div>`;
  root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
}

function fieldHTML(f, idx){
  const id = `cf-${idx}`;
  if (f.type === 'select') {
    return `<div class="field">
      <label for="${id}">${esc(f.label)}</label>
      <select class="input" id="${id}" data-key="${f.key}">
        ${f.options.map((o, i) => `<option value="${esc(o.value)}" ${i === 0 ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
      </select>
    </div>`;
  }
  const isDate = f.type === 'text';
  return `<div class="field">
    <label for="${id}">${esc(f.label)}${f.unit ? ` <span class="hint">(${esc(f.unit)})</span>` : ''}</label>
    <input class="input" id="${id}" data-key="${f.key}" type="${isDate ? 'date' : 'number'}" ${isDate ? '' : 'inputmode="decimal" step="any" min="0"'} placeholder="${esc(f.placeholder || '')}" autocomplete="off">
  </div>`;
}

export function renderDetail(root, ctx){
  const c = CALCULADORAS.find(x => x.id === ctx.params.id);
  if (!c) {
    root.innerHTML = emptyState({ iconName:'calculator', title:'Calculadora no encontrada', text:'Elige otra de la lista.', actionLabel:'Ver calculadoras', actionId:'cb' });
    root.querySelector('#cb').addEventListener('click', () => go('/calculadoras'));
    return;
  }
  setTitle(c.nombre, 'Calculadora clínica', { back:true, backTo:'/calculadoras' });
  addRecent({ type:'Calculadora', id:c.id, title:c.nombre, route:`/calculadoras/${c.id}`, icon:c.icon, color:c.color });
  LumiBus.react('think', 1600);
  const meta = favMeta(c);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon(c.icon)}</div>
    <p class="eyebrow">Calculadora</p>
    <h1 style="padding-right:56px">${esc(c.nombre)}</h1>
    <p class="lead">${esc(c.desc)}</p>
    <div class="btn-row mt12"><button class="btn sm" data-fav="${meta.key}" aria-pressed="false">${icon('star')} <span>Favorito</span></button></div>
  </section>

  <div class="calc-card mt16">
    <form id="calc-form" autocomplete="off" novalidate>
      ${c.campos.map(fieldHTML).join('')}
    </form>
    <div id="calc-result" class="result empty" aria-live="polite">
      <div><div class="r-label">Resultado</div><div class="r-value" style="font-size:18px;font-family:Poppins,sans-serif;font-weight:500">Ingresa los datos</div></div>
    </div>
    <div id="calc-extra" class="small muted mt8"></div>
    <div id="calc-steps" class="steps-calc"></div>
    <div class="between mt12" style="gap:10px">
      <button class="btn xs ghost" id="calc-copy" style="visibility:hidden">${icon('copy')} Copiar resultado</button>
      <button class="btn xs ghost" id="calc-reset">${icon('refresh')} Limpiar</button>
    </div>
  </div>

  <div class="card inset">
    <p class="eyebrow" style="color:var(--turquesa-600)">Fórmula</p>
    <div class="formula mt8">${esc(c.formula)}</div>
    <p class="tiny faint" style="margin-top:8px">Sustituye los valores en la fórmula para comprobar el resultado. Las unidades deben ser consistentes.</p>
  </div>

  <div class="note warn mt12">${icon('alert')}<span>${esc(c.nota)}</span></div>

  <div class="sticky-actions"><button class="btn" id="calc-back">${icon('arrowLeft')} Volver a Herramientas</button></div>`;

  paintFavs(root, { [meta.key]: meta });

  const form = root.querySelector('#calc-form');
  const resultEl = root.querySelector('#calc-result');
  const extraEl = root.querySelector('#calc-extra');
  const stepsEl = root.querySelector('#calc-steps');
  const copyBtn = root.querySelector('#calc-copy');
  let lastResult = null;

  function readValues(){
    const v = {};
    form.querySelectorAll('[data-key]').forEach(el => { v[el.dataset.key] = el.value; });
    return v;
  }
  function update(){
    const res = c.compute(readValues());
    if (!res) {
      lastResult = null;
      resultEl.className = 'result empty';
      resultEl.innerHTML = `<div><div class="r-label">Resultado</div><div class="r-value" style="font-size:18px;font-family:Poppins,sans-serif;font-weight:500">Ingresa los datos</div></div>`;
      extraEl.textContent = '';
      stepsEl.innerHTML = '';
      copyBtn.style.visibility = 'hidden';
      return;
    }
    lastResult = res;
    resultEl.className = 'result';
    resultEl.innerHTML = `<div><div class="r-label">Resultado</div><div class="r-value">${esc(res.valor)}<span class="r-unit">${esc(res.unidad || '')}</span></div></div>${icon('checkCircle')}`;
    extraEl.textContent = res.extra || '';
    stepsEl.innerHTML = `<b>Procedimiento</b>${(res.pasos || []).map(p => `<span>${esc(p)}</span>`).join('')}`;
    copyBtn.style.visibility = 'visible';
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', e => e.preventDefault());

  root.querySelector('#calc-reset').addEventListener('click', () => {
    form.reset();
    update();
    const first = form.querySelector('input,select');
    if (first) first.focus();
    LumiBus.react('idle', 500);
  });
  copyBtn.addEventListener('click', async () => {
    if (!lastResult) return;
    const txt = `${c.nombre}: ${lastResult.valor} ${lastResult.unidad || ''}${lastResult.extra ? ' (' + lastResult.extra + ')' : ''}`;
    const ok = await copyText(txt.trim());
    toast(ok ? 'Resultado copiado' : 'No se pudo copiar', ok ? 'ok' : 'error');
    if (ok) LumiBus.react('success', 1500);
  });
  root.querySelector('#calc-back').addEventListener('click', () => go('/herramientas'));
  update();
  scrollTop();
}
