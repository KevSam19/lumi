import { icon } from './icons.js';
import { createLumi } from './lumi.js';
import { settings, saveSettings } from './store.js';
import { esc } from './ui.js';

const STEPS = [
  {
    kicker:'Bienvenida', state:'wave',
    title:'¡Hola! Soy Lumi',
    text:'Soy tu ajolote de bolsillo. Te acompaño a consultar, estudiar y cuidar durante tu turno. Te muestro cómo funciona LUMI en menos de dos minutos.',
    demo:'<div class="demo-card"><span class="row-ic coral">' + icon('sparkles') + '</span><div><b>Aprende, descubre y cuida</b><span>Tu compañera de consulta clínica</span></div></div>'
  },
  {
    kicker:'Qué es LUMI', state:'explain',
    title:'Aprender, descubrir y cuidar',
    text:'Aprende con Academia: materias, tarjetas, cuestionarios y casos ficticios. Descubre medicamentos, procedimientos, material y normas. Cuida con calculadoras, referencias y tu registro personal de pacientes.',
    demo:'<div class="demo-card"><span class="row-ic blue">' + icon('graduation') + '</span><span class="row-ic violet">' + icon('pill') + '</span><span class="row-ic amber">' + icon('calculator') + '</span><div><b>Aprender · Descubrir · Cuidar</b><span>Todo en una sola app</span></div></div>'
  },
  {
    kicker:'Sin conexión', state:'swim',
    title:'Funciona sin internet',
    text:'Todo el contenido está dentro de la app: fichas, guías, fotos y cálculos se consultan sin señal. Tus datos se guardan solo en este dispositivo. No hay cuentas, no hay servidores y no se usa inteligencia artificial.',
    demo:'<div class="demo-card"><span class="row-ic blue">' + icon('wifiOff') + '</span><div><b>100% local</b><span>Disponible en turnos sin señal</span></div></div>'
  },
  {
    kicker:'Medicamentos', state:'read',
    title:'Fichas farmacológicas claras',
    text:'Consulta grupo, mecanismo, indicaciones, cuidados de enfermería y alertas. Guarda las que más uses con la estrella y registra tus propias notas de estudio.',
    demo:'<div class="demo-card"><span class="row-ic violet">' + icon('pill') + '</span><div><b>Paracetamol</b><span>Analgésico · Antipirético</span></div><span class="badge coral">' + icon('star') + '</span></div>'
  },
  {
    kicker:'Procedimientos', state:'point',
    title:'Guías paso a paso',
    text:'Más de diez procedimientos con objetivo, indicaciones, preparación, material, pasos, cuidados y señales de alerta. También puedes crear y editar tus propios procedimientos.',
    demo:'<div class="demo-card"><span class="row-ic blue">' + icon('clipboard') + '</span><div><b>Lavado de manos clínico</b><span>Objetivo · Pasos · Cuidados</span></div></div>'
  },
  {
    kicker:'Material médico', state:'search',
    title:'Galería con tus fotos',
    text:'Reconoce material con fichas y fotos. Toma una foto o elige una de tu galería: se guarda solo en tu dispositivo. Puedes agregar tus propios materiales y compartirlos.',
    demo:'<div class="demo-card"><span class="row-ic coral">' + icon('camera') + '</span><div><b>Catéter venoso periférico</b><span>3 fotos guardadas sin conexión</span></div></div>'
  },
  {
    kicker:'Biblioteca NOM', state:'read',
    title:'Normas oficiales en resumen',
    text:'Tarjetas claras de las NOM más relevantes. Recuerda: son resúmenes informativos y el texto publicado en el Diario Oficial de la Federación siempre es la referencia que manda.',
    demo:'<div class="demo-card"><span class="row-ic amber">' + icon('scale') + '</span><div><b>NOM-045-SSA2-2005</b><span>Vigilancia epidemiológica · Infecciones</span></div></div>'
  },
  {
    kicker:'Calculadoras y Academia', state:'think',
    title:'Calcula y practica',
    text:'Calculadoras de IMC, dosis, goteo, Glasgow y más, con fórmula y procedimiento explicados paso a paso. Y en Academia: tarjetas, cuestionarios y casos clínicos ficticios para reforzar lo aprendido.',
    demo:'<div class="demo-card"><span class="row-ic amber">' + icon('calculator') + '</span><div><b>IMC</b><span>Peso ÷ talla² · Resultado y pasos</span></div></div>'
  },
  {
    kicker:'Referencias', state:'read',
    title:'Tu referencia de bolsillo',
    text:'Signos vitales por grupo de edad, rangos de laboratorio, abreviaturas, terminología, escalas clínicas, tipos de heridas y guías de consulta rápida.',
    demo:'<div class="demo-card"><span class="row-ic coral">' + icon('activity') + '</span><div><b>Signos vitales</b><span>FC · FR · TA · Temp · SpO₂</span></div></div>'
  },
  {
    kicker:'Favoritos', state:'celebrate',
    title:'Guarda lo importante',
    text:'Toca la estrella en cualquier ficha, NOM, material o calculadora y la encontrarás en Favoritos. Así vuelves a lo que más usas en un par de toques.',
    demo:'<div class="demo-card"><span class="row-ic amber">' + icon('star') + '</span><div><b>Guardado en Favoritos</b><span>Disponible cuando lo necesites</span></div><span class="badge coral">' + icon('check') + '</span></div>'
  },
  {
    kicker:'Privacidad', state:'success',
    title:'Tus pacientes, bajo llave',
    text:'En Pacientes personales registra alias, signos vitales y notas. Protege tus registros con un PIN: se cifran en tu dispositivo. LUMI es una libreta personal, no un expediente institucional.',
    demo:'<div class="demo-card"><span class="row-ic blue">' + icon('lock') + '</span><div><b>Protección con PIN</b><span>AES-GCM · Solo en tu dispositivo</span></div></div>'
  },
  {
    kicker:'Navegación', state:'wave',
    title:'Muévete por LUMI',
    text:'La barra inferior tiene cinco accesos: Inicio, Biblioteca, Herramientas, Favoritos y Mi espacio. Tócame al costado cuando quieras un consejo. Puedes repetir este tutorial desde Mi espacio.',
    demo:'<div class="demo-fake-nav"><i>' + icon('home') + '</i><i>' + icon('library') + '</i><i class="hot">' + icon('tools') + '</i><i>' + icon('star') + '</i><i>' + icon('user') + '</i></div>'
  }
];

export function startTutorial({ force = false, onDone = null } = {}){
  if (!force && settings().onboarded) return;
  const host = document.getElementById('tutorial-root');
  if (!host || host.querySelector('.tut')) return;
  host.innerHTML = '';
  let idx = 0;
  let paused = false;
  let lumi = null;

  const root = document.createElement('div');
  root.className = 'tut';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Tutorial de LUMI');
  host.appendChild(root);
  document.body.classList.add('tut-open');

  root.innerHTML = `
    <div class="tut-bubbles" aria-hidden="true">
      ${Array.from({ length:9 }, (_, i) => `<i style="left:${[8,22,36,50,64,78,90,16,70][i]}%;bottom:-20px;width:${[14,8,20,10,16,7,12,9,18][i]}px;height:${[14,8,20,10,16,7,12,9,18][i]}px;animation-duration:${[9,7,11,8,10,6,12,9,11][i]}s;animation-delay:${i * 0.7}s"></i>`).join('')}
    </div>
    <div class="tut-top">
      <div class="tut-progress"><i id="tut-progress"></i></div>
      <button class="tut-skip" id="tut-pause" aria-label="Pausar tutorial">${icon('pause')}</button>
      <button class="tut-skip" id="tut-skip">Saltar</button>
    </div>
    <div class="tut-stage">
      <div class="tut-lumi" id="tut-lumi"></div>
      <div class="tut-demo" id="tut-demo"></div>
    </div>
    <div class="tut-copy">
      <div class="tut-card">
        <div class="tut-kicker" id="tut-kicker"></div>
        <h2 id="tut-title"></h2>
        <p id="tut-text"></p>
        <div class="tut-actions">
          <button class="btn ghost" id="tut-back">${icon('arrowLeft')} Anterior</button>
          <button class="btn primary" id="tut-next">Siguiente ${icon('arrowRight')}</button>
        </div>
        <div class="tut-dots" id="tut-dots" aria-hidden="true"></div>
      </div>
    </div>`;

  const lumiWrap = root.querySelector('#tut-lumi');
  lumi = createLumi({ state:'wave', onTap: () => { lumi.set('celebrate'); setTimeout(() => { if (!paused) lumi.set(STEPS[idx].state); }, 1200); } });
  lumiWrap.appendChild(lumi.el);

  const progress = root.querySelector('#tut-progress');
  const kicker = root.querySelector('#tut-kicker');
  const title = root.querySelector('#tut-title');
  const text = root.querySelector('#tut-text');
  const demo = root.querySelector('#tut-demo');
  const dots = root.querySelector('#tut-dots');
  const backBtn = root.querySelector('#tut-back');
  const nextBtn = root.querySelector('#tut-next');

  function paint(){
    const st = STEPS[idx];
    kicker.textContent = `${st.kicker} · ${idx + 1} de ${STEPS.length}`;
    title.textContent = st.title;
    text.textContent = st.text;
    demo.innerHTML = st.demo;
    demo.style.animation = 'none'; void demo.offsetWidth; demo.style.animation = '';
    lumi.set(st.state);
    progress.style.width = `${((idx + 1) / STEPS.length) * 100}%`;
    dots.innerHTML = STEPS.map((_, i) => `<i class="${i === idx ? 'on' : ''}"></i>`).join('');
    backBtn.style.visibility = idx === 0 ? 'hidden' : 'visible';
    nextBtn.innerHTML = idx === STEPS.length - 1 ? `${icon('checkCircle')} Empezar a usar LUMI` : `Siguiente ${icon('arrowRight')}`;
  }

  function finish(){
    saveSettings({ onboarded:true });
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('tut-open');
    lumi && lumi.destroy();
    root.style.animation = 'fadeIn .25s reverse both';
    setTimeout(() => { root.remove(); if (typeof onDone === 'function') onDone(); }, 220);
  }

  function next(){
    if (idx < STEPS.length - 1) { idx++; paint(); }
    else finish();
  }
  function prev(){ if (idx > 0) { idx--; paint(); } }

  function setPaused(v){
    if (paused === v) return;
    paused = v;
    if (paused) {
      const ov = document.createElement('div');
      ov.className = 'tut-pause';
      ov.id = 'tut-pause-overlay';
      ov.innerHTML = `<div class="card">
        <div class="empty" style="border:0;background:none;padding:0;margin-bottom:8px"><div class="e-ic" style="margin:0 auto">${icon('pause')}</div></div>
        <h3>Tutorial en pausa</h3>
        <p>Tómate tu tiempo. Puedes continuar donde ibas o reiniciar desde el inicio.</p>
        <div class="btn-row" style="justify-content:center">
          <button class="btn ghost sm" id="tut-restart">${icon('refresh')} Reiniciar</button>
          <button class="btn primary sm" id="tut-resume">${icon('play')} Continuar</button>
        </div>
      </div>`;
      root.appendChild(ov);
      ov.querySelector('#tut-resume').addEventListener('click', () => { setPaused(false); });
      ov.querySelector('#tut-restart').addEventListener('click', () => { idx = 0; paint(); setPaused(false); });
      root.querySelector('#tut-pause').innerHTML = icon('play');
      root.querySelector('#tut-pause').setAttribute('aria-label', 'Reanudar tutorial');
    } else {
      const ov = root.querySelector('#tut-pause-overlay');
      if (ov) ov.remove();
      root.querySelector('#tut-pause').innerHTML = icon('pause');
      root.querySelector('#tut-pause').setAttribute('aria-label', 'Pausar tutorial');
    }
  }
  function onKey(e){
    if (!host.querySelector('.tut')) return;
    if (e.key === 'ArrowRight' && !paused) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' && !paused) { e.preventDefault(); prev(); }
    else if (e.key === 'Escape') { e.preventDefault(); setPaused(!paused); }
    else if (e.key === ' ' && paused) { e.preventDefault(); setPaused(false); }
  }

  nextBtn.addEventListener('click', next);
  backBtn.addEventListener('click', prev);
  root.querySelector('#tut-pause').addEventListener('click', () => setPaused(!paused));
  root.querySelector('#tut-skip').addEventListener('click', finish);
  document.addEventListener('keydown', onKey);

  paint();
  return { close: finish, next, prev };
}
