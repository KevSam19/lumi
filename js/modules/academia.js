import { icon } from '../icons.js';
import { MATERIAS, TARJETAS, CUESTIONARIOS, CASOS } from '../data/academia.js';
import { esc, emptyState, bullets, toast, scrollTop } from '../ui.js';
import { addRecent } from '../store.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';

export function renderHome(root){
  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('graduation')}</div>
    <p class="eyebrow">Biblioteca</p>
    <h1>Academia</h1>
    <p class="lead">Estudia a tu ritmo: materias, tarjetas, cuestionarios y casos clínicos ficticios.</p>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('bookOpen')} Materias</h2></div>
    <div class="grid grid-2">
      ${MATERIAS.map(m => `
        <button class="tile ${m.color}" data-go="/academia/${m.id}">
          <span class="tile-ic">${icon(m.icon)}</span>
          <span class="tile-name">${esc(m.nombre)}</span>
          <span class="tile-desc">${esc(m.descripcion)}</span>
        </button>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('layers')} Tarjetas de estudio</h2></div>
    <button class="card flat" data-go="/academia/tarjetas" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left">
      <span class="row-ic violet">${icon('layers')}</span>
      <span class="grow"><b style="font-size:13.5px">Repasar con tarjetas</b><br><span class="small muted">${TARJETAS.length} tarjetas para memorizar conceptos clave.</span></span>
      ${icon('chevron')}
    </button>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('question')} Cuestionarios</h2></div>
    <div class="list">
      ${CUESTIONARIOS.map(q => `
        <button class="row" data-go="/academia/cuestionario/${q.id}">
          <span class="row-ic ${q.color}">${icon(q.icon)}</span>
          <span class="row-body"><span class="row-title">${esc(q.titulo)}</span><span class="row-sub">${esc(q.materia)} · ${q.preguntas.length} preguntas</span></span>
          <span class="row-tail">${icon('chevron')}</span>
        </button>`).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('stethoscope')} Casos clínicos</h2></div>
    <div class="list">
      ${CASOS.map(c => `
        <button class="row" data-go="/academia/caso/${c.id}">
          <span class="row-ic ${c.color}">${icon(c.icon)}</span>
          <span class="row-body"><span class="row-title">${esc(c.titulo)} <span class="badge gray">Ficticio</span></span><span class="row-sub">${esc(c.contexto.slice(0, 96))}…</span></span>
          <span class="row-tail">${icon('chevron')}</span>
        </button>`).join('')}
    </div>
  </section>

  <div class="note info mt16">${icon('info')}<span>NANDA-I, NIC y NOC son taxonomías protegidas por derechos de autor. LUMI explica su uso y estructura, pero no reproduce su contenido; consulta las ediciones oficiales.</span></div>`;

  root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
  scrollTop();
}

export function renderMateria(root, ctx){
  const m = MATERIAS.find(x => x.id === ctx.params.materia);
  if (!m) {
    root.innerHTML = emptyState({ iconName:'graduation', title:'Materia no encontrada', text:'Elige otra materia de la Academia.', actionLabel:'Volver a Academia', actionId:'ab' });
    root.querySelector('#ab').addEventListener('click', () => go('/academia'));
    return;
  }
  setTitle(m.nombre, 'Academia', { back:true, backTo:'/academia' });
  addRecent({ type:'Academia', id:m.id, title:m.nombre, route:`/academia/${m.id}`, icon:m.icon, color:m.color });
  const openIdx = ctx.query.tema !== undefined ? Number(ctx.query.tema) : 0;

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon(m.icon)}</div>
    <p class="eyebrow">Academia</p>
    <h1>${esc(m.nombre)}</h1>
    <p class="lead">${esc(m.descripcion)}</p>
  </section>
  <div class="section">
    ${m.temas.map((t, i) => `
      <details class="acc" ${i === openIdx ? 'open' : ''} data-tema="${i}">
        <summary><span class="row-ic ${m.color}" style="width:30px;height:30px;border-radius:9px">${i + 1}</span><span class="grow">${esc(t.titulo)}</span><span class="chev">${icon('chevronDown')}</span></summary>
        <div class="acc-body">
          <p style="margin-bottom:8px">${esc(t.resumen)}</p>
          ${bullets(t.puntos.map(esc))}
        </div>
      </details>`).join('')}
  </div>
  <div class="card inset" style="display:flex;gap:12px;align-items:center">
    <span class="row-ic ${m.color}">${icon('layers')}</span>
    <div class="grow"><b style="font-size:13px">¿Listo para practicar?</b><p class="small muted">Repasa con las tarjetas o los cuestionarios.</p></div>
    <button class="btn sm primary" id="aca-cards">Tarjetas</button>
  </div>
  <div class="sticky-actions"><button class="btn" id="aca-back">${icon('arrowLeft')} Volver a Academia</button></div>`;

  root.querySelector('#aca-cards').addEventListener('click', () => go('/academia/tarjetas'));
  root.querySelector('#aca-back').addEventListener('click', () => go('/academia'));
  root.querySelectorAll('details[data-tema]').forEach((d, i) => {
    d.addEventListener('toggle', () => {
      if (d.open) {
        root.querySelectorAll('details[data-tema]').forEach(o => { if (o !== d) o.open = false; });
        try { history.replaceState(null, '', `#/academia/${m.id}?tema=${i}`); } catch {}
        LumiBus.react('read', 1200);
      }
    });
  });
  LumiBus.react('read', 1800);
  scrollTop();
}

export function renderCards(root){
  let order = TARJETAS.map((_, i) => i);
  let pos = 0;
  let flipped = false;
  setTitle('Tarjetas de estudio', 'Academia', { back:true, backTo:'/academia' });
  LumiBus.react('read', 1800);

  root.innerHTML = `
  <div class="between mb12">
    <div><p class="eyebrow">Tarjetas de estudio</p><h1 style="font-size:21px">Repaso rápido</h1></div>
    <span class="badge violet" id="fc-counter">1 / ${order.length}</span>
  </div>
  <div class="progress-line mb16"><i id="fc-progress" style="width:0%"></i></div>
  <div class="flashcard" id="fc" role="button" tabindex="0" aria-label="Tarjeta de estudio. Toca para voltear">
    <div class="fc-inner">
      <div class="fc-face fc-front"><span class="badge violet" id="fc-materia"></span><h3 id="fc-q" style="margin-top:10px"></h3><p class="tiny faint">Toca para ver la respuesta</p></div>
      <div class="fc-face fc-back"><span class="badge" style="background:rgba(255,255,255,.18);color:#fff">Respuesta</span><p id="fc-a" style="margin-top:10px"></p></div>
    </div>
  </div>
  <div class="btn-row mt16">
    <button class="btn ghost" id="fc-prev">${icon('arrowLeft')} Anterior</button>
    <button class="btn primary" id="fc-next">Siguiente ${icon('arrowRight')}</button>
  </div>
  <div class="btn-row mt8">
    <button class="btn sm ghost" id="fc-shuffle">${icon('refresh')} Mezclar</button>
    <button class="btn sm ghost" id="fc-back">${icon('arrowLeft')} Salir</button>
  </div>
  <div class="note info mt16">${icon('bulb')}<span>Intenta responder en voz alta antes de voltear la tarjeta. Repetir en días distintos mejora la retención.</span></div>`;

  const card = root.querySelector('#fc');
  const counter = root.querySelector('#fc-counter');
  const progress = root.querySelector('#fc-progress');
  const qEl = root.querySelector('#fc-q');
  const aEl = root.querySelector('#fc-a');
  const matEl = root.querySelector('#fc-materia');

  function paint(){
    const t = TARJETAS[order[pos]];
    card.classList.remove('flipped');
    flipped = false;
    qEl.textContent = t.frente;
    aEl.textContent = t.reverso;
    matEl.textContent = t.materia;
    counter.textContent = `${pos + 1} / ${order.length}`;
    progress.style.width = `${((pos + 1) / order.length) * 100}%`;
  }
  function flip(){ flipped = !flipped; card.classList.toggle('flipped', flipped); if (flipped) LumiBus.react('think', 900); }
  card.addEventListener('click', flip);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  root.querySelector('#fc-next').addEventListener('click', () => {
    if (pos < order.length - 1) { pos++; paint(); }
    else { toast('Completaste el repaso de tarjetas'); LumiBus.react('celebrate', 2400); }
  });
  root.querySelector('#fc-prev').addEventListener('click', () => { if (pos > 0) { pos--; paint(); } });
  root.querySelector('#fc-shuffle').addEventListener('click', () => {
    order = order.map(v => ({ v, r:Math.random() })).sort((a, b) => a.r - b.r).map(o => o.v);
    pos = 0; paint(); toast('Tarjetas mezcladas', 'info');
  });
  root.querySelector('#fc-back').addEventListener('click', () => go('/academia'));
  paint();
  scrollTop();
}

export function renderQuiz(root, ctx){
  const quiz = CUESTIONARIOS.find(q => q.id === ctx.params.id);
  if (!quiz) {
    root.innerHTML = emptyState({ iconName:'question', title:'Cuestionario no encontrado', text:'Elige otro cuestionario.', actionLabel:'Volver a Academia', actionId:'qb' });
    root.querySelector('#qb').addEventListener('click', () => go('/academia'));
    return;
  }
  setTitle(quiz.titulo, 'Cuestionario', { back:true, backTo:'/academia' });
  let idx = 0, selected = null, answered = false, score = 0;
  const total = quiz.preguntas.length;

  root.innerHTML = `
  <div class="between mb8">
    <div><p class="eyebrow">Cuestionario</p><h1 style="font-size:20px">${esc(quiz.titulo)}</h1></div>
    <span class="badge ${quiz.color}">${esc(quiz.materia)}</span>
  </div>
  <div class="progress-line mb12"><i id="q-progress" style="width:0%"></i></div>
  <p class="tiny faint mb12" id="q-counter"></p>
  <div id="q-body"></div>`;

  const body = root.querySelector('#q-body');
  const counter = root.querySelector('#q-counter');
  const progress = root.querySelector('#q-progress');

  function paintQuestion(){
    const item = quiz.preguntas[idx];
    selected = null; answered = false;
    progress.style.width = `${(idx / total) * 100}%`;
    counter.textContent = `Pregunta ${idx + 1} de ${total} · Aciertos: ${score}`;
    body.innerHTML = `
      <div class="card">
        <h2 style="font-size:16.5px;line-height:1.35;margin-bottom:14px">${esc(item.q)}</h2>
        <div id="q-opts">
          ${item.opciones.map((o, i) => `<button class="quiz-opt" data-opt="${i}"><span class="q-mark">${String.fromCharCode(65 + i)}</span><span class="grow">${esc(o)}</span></button>`).join('')}
        </div>
        <div id="q-feedback" class="mt8"></div>
      </div>
      <div class="btn-row mt12">
        <button class="btn ghost" id="q-exit">${icon('arrowLeft')} Salir</button>
        <button class="btn primary" id="q-check" disabled>${icon('check')} Comprobar</button>
      </div>`;
    body.querySelectorAll('[data-opt]').forEach(btn => btn.addEventListener('click', () => {
      if (answered) return;
      selected = +btn.dataset.opt;
      body.querySelectorAll('[data-opt]').forEach(b => b.classList.toggle('sel', b === btn));
      body.querySelector('#q-check').disabled = false;
    }));
    body.querySelector('#q-check').addEventListener('click', check);
    body.querySelector('#q-exit').addEventListener('click', () => go('/academia'));
    LumiBus.react('think', 1400);
  }

  function check(){
    if (answered || selected === null) return;
    answered = true;
    const item = quiz.preguntas[idx];
    const ok = selected === item.correcta;
    if (ok) score++;
    body.querySelectorAll('[data-opt]').forEach(b => {
      const i = +b.dataset.opt;
      b.disabled = true;
      b.classList.remove('sel');
      if (i === item.correcta) b.classList.add('good');
      if (i === selected && !ok) b.classList.add('bad');
      if (i === item.correcta || i === selected) {
        const st = document.createElement('span');
        st.className = 'q-state';
        st.innerHTML = icon(i === item.correcta ? 'checkCircle' : 'x');
        b.appendChild(st);
      }
    });
    body.querySelector('#q-feedback').innerHTML = `
      <div class="note ${ok ? 'ok' : 'danger'}">${icon(ok ? 'checkCircle' : 'info')}<span><b>${ok ? '¡Correcto!' : 'Respuesta incorrecta.'}</b> ${esc(item.explica)}</span></div>`;
    const btn = body.querySelector('#q-check');
    btn.disabled = false;
    btn.className = 'btn primary';
    btn.innerHTML = idx < total - 1 ? `Siguiente ${icon('arrowRight')}` : `${icon('checkCircle')} Ver resultado`;
    btn.replaceWith(btn.cloneNode(true));
    body.querySelector('#q-check').addEventListener('click', next);
    LumiBus.react(ok ? 'celebrate' : 'error', ok ? 1500 : 1800);
  }

  function next(){
    if (idx < total - 1) { idx++; paintQuestion(); scrollTop(); }
    else finish();
  }

  function finish(){
    progress.style.width = '100%';
    const pct = Math.round((score / total) * 100);
    const msg = pct >= 80 ? '¡Excelente trabajo! Dominas el tema.' : pct >= 60 ? 'Buen trabajo. Repasa los puntos que fallaron.' : 'Vas por buen camino. Repite el cuestionario después de repasar.';
    counter.textContent = '';
    body.innerHTML = `
      <div class="card center" style="padding:26px 20px">
        <div class="empty" style="border:0;background:none;padding:0">
          <div class="e-ic" style="background:var(--menta)">${icon(pct >= 60 ? 'sparkles' : 'bookOpen')}</div>
          <h3>${score} de ${total} respuestas correctas</h3>
          <p>${esc(msg)}</p>
          <div class="big-num" style="color:var(--verde)">${pct}%</div>
        </div>
        <div class="btn-row mt16">
          <button class="btn ghost" id="qf-exit">${icon('arrowLeft')} Salir</button>
          <button class="btn primary" id="qf-retry">${icon('refresh')} Repetir</button>
        </div>
      </div>`;
    body.querySelector('#qf-exit').addEventListener('click', () => go('/academia'));
    body.querySelector('#qf-retry').addEventListener('click', () => { idx = 0; score = 0; paintQuestion(); scrollTop(); });
    LumiBus.react(pct >= 60 ? 'celebrate' : 'think', 3200);
    scrollTop();
  }

  paintQuestion();
  scrollTop();
}

export function renderCaso(root, ctx){
  const c = CASOS.find(x => x.id === ctx.params.id);
  if (!c) {
    root.innerHTML = emptyState({ iconName:'stethoscope', title:'Caso no encontrado', text:'Elige otro caso clínico.', actionLabel:'Volver a Academia', actionId:'cb' });
    root.querySelector('#cb').addEventListener('click', () => go('/academia'));
    return;
  }
  setTitle(c.titulo, 'Caso clínico ficticio', { back:true, backTo:'/academia' });
  addRecent({ type:'Caso clínico', id:c.id, title:c.titulo, route:`/academia/caso/${c.id}`, icon:c.icon, color:c.color });
  LumiBus.react('think', 2000);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon(c.icon)}</div>
    <div class="flex wrap mb8"><span class="badge gray">Caso ficticio</span><span class="badge blue">Aprendizaje</span></div>
    <h1 style="padding-right:56px">${esc(c.titulo)}</h1>
    <p class="lead">${esc(c.contexto)}</p>
  </section>

  <div class="card mt16">
    <p class="eyebrow" style="color:var(--coral);margin-bottom:8px">Datos clínicos</p>
    <div class="grid grid-2">
      ${c.datos.map(d => `<div class="stat"><b style="font-size:12.5px">${esc(d)}</b></div>`).join('')}
    </div>
  </div>

  <div class="section">
    <div class="section-head"><h2 class="section-title">${icon('question')} Preguntas para pensar</h2></div>
    <p class="small muted mb12">Responde primero por tu cuenta y después toca “Ver respuesta orientadora”.</p>
    ${c.preguntas.map((p, i) => `
      <details class="acc" data-q="${i}">
        <summary><span class="row-ic ${c.color}" style="width:30px;height:30px;border-radius:9px">${i + 1}</span><span class="grow" style="font-weight:500;font-size:13px">${esc(p.q)}</span><span class="chev">${icon('chevronDown')}</span></summary>
        <div class="acc-body">
          <div class="note ok" style="margin-top:0">${icon('bulb')}<span>${esc(p.a)}</span></div>
        </div>
      </details>`).join('')}
  </div>

  <div class="card inset" style="display:flex;gap:12px;align-items:flex-start">
    <span class="row-ic amber">${icon('sparkles')}</span>
    <div><b style="font-size:13.5px">Aprendizaje clave</b><p class="small muted" style="margin-top:2px">${esc(c.aprendizaje)}</p></div>
  </div>

  <div class="note warn mt12">${icon('info')}<span>Este caso es completamente ficticio y tiene fines educativos. No representa a ninguna persona real ni sustituye los protocolos institucionales.</span></div>
  <div class="sticky-actions"><button class="btn" id="caso-back">${icon('arrowLeft')} Volver a Academia</button></div>`;

  root.querySelector('#caso-back').addEventListener('click', () => go('/academia'));
  root.querySelectorAll('details[data-q]').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) { root.querySelectorAll('details[data-q]').forEach(o => { if (o !== d) o.open = false; }); LumiBus.react('explain', 1400); }
  }));
  scrollTop();
}
