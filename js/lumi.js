const BODY = '#46CBBC';
const BODY_DARK = '#2AA79B';
const CORAL = '#FF8FA3';
const CORAL_DARK = '#F2708C';
const INK = '#243746';
const MINT = '#DDF5ED';

function gills(side){
  const s = side === 'l' ? 1 : -1;
  const cx = side === 'l' ? 0 : 200;
  const X = v => cx + s * v;
  return `
  <g class="gill-${side}">
    <ellipse cx="${X(57)}" cy="86" rx="10" ry="15" fill="url(#lGill)" transform="rotate(${s * -10} ${X(57)} 86)"/>
    <path d="M${X(58)},74 C${X(52)},62 ${X(48)},52 ${X(47)},45" stroke="url(#lGill)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M${X(52)},57 C${X(46)},53 ${X(43)},48 ${X(42)},43" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${X(55)},65 C${X(62)},60 ${X(66)},54 ${X(67)},48" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="${X(46)}" cy="41" r="6.6" fill="#FF8FA3"/>
    <circle cx="${X(41)}" cy="41" r="4.4" fill="#FFA8B8"/>
    <circle cx="${X(68)}" cy="46" r="4.4" fill="#FFA8B8"/>
    <path d="M${X(54)},84 C${X(44)},78 ${X(37)},70 ${X(33)},62" stroke="url(#lGill)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M${X(46)},75 C${X(40)},74 ${X(35)},70 ${X(32)},66" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${X(47)},81 C${X(52)},75 ${X(54)},69 ${X(54)},63" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="${X(31)}" cy="58" r="6.6" fill="#FF8FA3"/>
    <circle cx="${X(30)}" cy="64" r="4.2" fill="#FFA8B8"/>
    <path d="M${X(56)},96 C${X(46)},99 ${X(38)},96 ${X(32)},91" stroke="url(#lGill)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M${X(46)},97 C${X(41)},102 ${X(35)},104 ${X(30)},104" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${X(44)},92 C${X(48)},87 ${X(50)},82 ${X(50)},77" stroke="#FF9DB0" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="${X(29)}" cy="89" r="6.6" fill="#FF8FA3"/>
    <circle cx="${X(29)}" cy="95" r="4.2" fill="#FFA8B8"/>
  </g>`;
}

export function lumiSVG(){
  return `<svg viewBox="0 0 200 220" role="img" aria-label="Lumi, ajolote médico">
  <defs>
    <linearGradient id="lBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5AD8C8"/><stop offset="1" stop-color="#31B5A7"/></linearGradient>
    <linearGradient id="lHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#66E0CF"/><stop offset="1" stop-color="#3AC3B4"/></linearGradient>
    <linearGradient id="lCoat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EAF5F2"/></linearGradient>
    <linearGradient id="lBelly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFFCF8"/><stop offset="1" stop-color="#D0EFE4"/></linearGradient>
    <linearGradient id="lGill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB6C4"/><stop offset="1" stop-color="#FF7E96"/></linearGradient>
  </defs>
  <g class="bob">
    <g class="tail">
      <path d="M92,180 C94,202 122,212 148,201 C160,196 166,187 164,178" stroke="#46CBBC" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M104,190 C114,201 134,203 148,193" stroke="#8FE7DB" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M150,200 C160,196 166,188 164,178 C170,190 166,202 154,206 Z" fill="#2AA79B" opacity=".35"/>
    </g>
    ${gills('l')}${gills('r')}
    <ellipse cx="100" cy="155" rx="46" ry="40" fill="url(#lBody)"/>
    <ellipse cx="100" cy="162" rx="28" ry="25" fill="url(#lBelly)"/>
    <ellipse cx="82" cy="197" rx="10" ry="6" fill="#2AA79B"/>
    <ellipse cx="118" cy="197" rx="10" ry="6" fill="#2AA79B"/>
    <path d="M57,142 C65,132 135,132 143,142 L148,189 Q100,205 55,189 Z" fill="url(#lCoat)" stroke="#DCEBE8" stroke-width="1.4"/>
    <path d="M84,135 L100,159 L116,135 L109,132 L100,148 L91,132 Z" fill="url(#lBelly)"/>
    <path d="M64,164 h14 a3,3 0 0 1 3,3 v9 h-20 v-9 a3,3 0 0 1 3,-3Z" fill="none" stroke="#DCEBE8" stroke-width="1.8"/>
    <path d="M69,168 h7" stroke="#CFE3DF" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="100" cy="175" r="2.2" fill="#CFE3DF"/>
    <circle cx="100" cy="183" r="2.2" fill="#CFE3DF"/>
    <path d="M78,136 C79,143 86,149 100,152" stroke="#243746" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M122,136 C121,143 114,149 100,152" stroke="#243746" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="134" r="2.6" fill="#243746"/>
    <circle cx="122" cy="134" r="2.6" fill="#243746"/>
    <path d="M100,152 C112,155 126,163 128,176" stroke="#243746" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="180" r="7" fill="#243746"/>
    <circle cx="128" cy="180" r="3.4" fill="#5E7A87"/>
    <g class="arm-l">
      <path d="M71,146 C61,152 53,159 49,166" stroke="#46CBBC" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M73,143 C66,147 61,151 57,155" stroke="#FFFFFF" stroke-width="15" fill="none" stroke-linecap="round"/>
      <circle cx="47" cy="168" r="8.6" fill="#46CBBC"/>
      <path d="M43,165 a5,5 0 0 1 6,-1" stroke="#8FE7DB" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="arm-r">
      <path d="M129,146 C139,152 147,159 151,166" stroke="#46CBBC" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M127,143 C134,147 139,151 143,155" stroke="#FFFFFF" stroke-width="15" fill="none" stroke-linecap="round"/>
      <circle cx="153" cy="168" r="8.6" fill="#46CBBC"/>
      <path d="M149,165 a5,5 0 0 1 6,-1" stroke="#8FE7DB" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <g class="head">
      <ellipse cx="100" cy="86" rx="52" ry="46" fill="url(#lHead)"/>
      <ellipse cx="81" cy="63" rx="22" ry="12" fill="#FFFFFF" opacity=".17" transform="rotate(-16 81 63)"/>
      <ellipse cx="63" cy="102" rx="9" ry="5.6" fill="#FF8FA3" opacity=".85"/>
      <ellipse cx="137" cy="102" rx="9" ry="5.6" fill="#FF8FA3" opacity=".85"/>
      <g data-eyes="open" class="eyes">
        <ellipse cx="81" cy="86" rx="12.5" ry="14.5" fill="#FFFFFF"/>
        <ellipse cx="119" cy="86" rx="12.5" ry="14.5" fill="#FFFFFF"/>
        <ellipse cx="82" cy="88" rx="7.6" ry="9" fill="#243746"/>
        <ellipse cx="118" cy="88" rx="7.6" ry="9" fill="#243746"/>
        <circle cx="79.1" cy="84" r="3" fill="#FFFFFF"/>
        <circle cx="115.1" cy="84" r="3" fill="#FFFFFF"/>
        <circle cx="84.9" cy="91.8" r="1.5" fill="#FFFFFF" opacity=".75"/>
        <circle cx="120.9" cy="91.8" r="1.5" fill="#FFFFFF" opacity=".75"/>
      </g>
      <g data-eyes="happy" style="display:none">
        <path d="M69,90 q12,-12 24,0" stroke="#243746" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M107,90 q12,-12 24,0" stroke="#243746" stroke-width="3.9" fill="none" stroke-linecap="round"/>
      </g>
      <g data-eyes="closed" style="display:none">
        <path d="M69,88 q12,7 24,0" stroke="#243746" stroke-width="3.9" fill="none" stroke-linecap="round"/>
        <path d="M107,88 q12,7 24,0" stroke="#243746" stroke-width="3.9" fill="none" stroke-linecap="round"/>
      </g>
      <g data-mouth="smile"><path d="M87,106 Q100,117 113,106" stroke="#243746" stroke-width="3.3" fill="none" stroke-linecap="round"/></g>
      <g data-mouth="open" style="display:none">
        <path d="M87,104 Q100,105 113,104 Q109,123 100,123 Q91,123 87,104 Z" fill="#5A2230"/>
        <ellipse cx="100" cy="117" rx="5" ry="3" fill="#FF8FA3"/>
      </g>
      <g data-mouth="o" style="display:none"><ellipse cx="100" cy="112" rx="5.6" ry="6.6" fill="#5A2230"/></g>
      <g data-mouth="flat" style="display:none"><path d="M90,110 h20" stroke="#243746" stroke-width="3.3" stroke-linecap="round"/></g>
      <g data-mouth="wavy" style="display:none"><path d="M87,110 q6.5,-5 13,0 t13,0" stroke="#243746" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
      <g data-mouth="small" style="display:none"><path d="M93,109 q7,5 14,0" stroke="#243746" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
    </g>

    <g class="prop" data-prop="search">
      <circle cx="152" cy="150" r="16" fill="#FFFFFF" fill-opacity=".82" stroke="#243746" stroke-width="4.6"/>
      <path d="M163,162 L174,175" stroke="#243746" stroke-width="6" stroke-linecap="round"/>
      <path d="M145,145 a8,8 0 0 1 7,-4" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="book">
      <path d="M116,150 Q129,143 142,150 L142,178 Q129,171 116,178 Z" fill="#FFFFFF" stroke="#243746" stroke-width="2"/>
      <path d="M142,150 Q155,143 168,150 L168,178 Q155,171 142,178" fill="#F6FBFA" stroke="#243746" stroke-width="2"/>
      <path d="M142,150 L142,178" stroke="#243746" stroke-width="1.6"/>
      <path d="M121,156 h16 M121,162 h16 M121,168 h12" stroke="#9FB9B6" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M147,156 h16 M147,162 h16 M147,168 h12" stroke="#9FB9B6" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M120,150 L120,172" stroke="#FF8FA3" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="calc">
      <rect x="130" y="138" width="34" height="44" rx="7" fill="#FFFFFF" stroke="#243746" stroke-width="2"/>
      <rect x="136" y="144" width="22" height="9" rx="2.5" fill="#DDF5ED" stroke="#B9DAD4" stroke-width="1"/>
      <circle cx="139" cy="161" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="161" r="2.4" fill="#7FD6C8"/><circle cx="155" cy="161" r="2.4" fill="#7FD6C8"/>
      <circle cx="139" cy="169" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="169" r="2.4" fill="#7FD6C8"/><circle cx="155" cy="169" r="2.4" fill="#FF8FA3"/>
      <circle cx="139" cy="177" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="177" r="2.4" fill="#7FD6C8"/>
    </g>
    <g class="prop" data-prop="clip">
      <rect x="128" y="138" width="36" height="46" rx="6" fill="#FFFFFF" stroke="#243746" stroke-width="2"/>
      <rect x="138" y="134" width="16" height="8" rx="3" fill="#46CBBC" stroke="#243746" stroke-width="1.4"/>
      <path d="M134,150 h12 M134,157 h22 M134,164 h22 M134,171 h16" stroke="#A9C4C1" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="sparkle">
      <path d="M160,50 l2.8,7.4 7.4,2.8 -7.4,2.8 -2.8,7.4 -2.8,-7.4 -7.4,-2.8 7.4,-2.8Z" fill="#FF8FA3"/>
      <path d="M39,56 l2.2,5.8 5.8,2.2 -5.8,2.2 -2.2,5.8 -2.2,-5.8 -5.8,-2.2 5.8,-2.2Z" fill="#FFC24B"/>
      <path d="M151,86 l1.8,4.8 4.8,1.8 -4.8,1.8 -1.8,4.8 -1.8,-4.8 -4.8,-1.8 4.8,-1.8Z" fill="#7FD6C8"/>
    </g>
    <g class="prop" data-prop="question">
      <text x="150" y="116" font-family="Fredoka, sans-serif" font-size="42" font-weight="600" fill="#FF8FA3">?</text>
    </g>
    <g class="prop" data-prop="heart">
      <path d="M140,145 a7,7 0 0 1 12,0 a7,7 0 0 1 12,0 q0,9 -12,17 q-12,-8 -12,-17Z" fill="#FF8FA3" transform="translate(-2,0) scale(.9)"/>
    </g>
  </g>
  <g class="zzz" fill="#243746" font-family="Fredoka, sans-serif" font-weight="600">
    <text x="152" y="64" font-size="16">z</text>
    <text x="162" y="48" font-size="21">z</text>
    <text x="174" y="30" font-size="26">Z</text>
  </g>
  </svg>`;
}

export const TIPS = {
  '/inicio': [
    'Toca cualquier tarjeta para abrir un módulo. Yo te acompaño.',
    'Todo lo que guardes se queda en tu teléfono, sin internet.',
    'Usa el buscador para encontrar medicamentos, NOM y más.'
  ],
  '/biblioteca': [
    'La biblioteca reúne medicamentos, procedimientos, material, NOM y academia.',
    'Marca con la estrella lo que más uses y aparecerá en Favoritos.',
    'Puedes crear tus propios procedimientos y editarlos cuando quieras.'
  ],
  '/medicamentos': [
    'Busca por nombre genérico o comercial. Sin dosis inventadas.',
    'Revisa siempre cuidados de enfermería y precauciones.',
    'Toca la estrella para guardar una ficha en Favoritos.'
  ],
  '/procedimientos': [
    'Cada procedimiento incluye material, pasos y cuidados posteriores.',
    'Crea tu propia versión con el botón + y añade fotos.',
    'Desliza para leer los pasos completos antes de actuar.'
  ],
  '/material': [
    'Toma una foto del material y guárdala con nombre y categoría.',
    'Las fotos quedan solo en tu dispositivo.',
    'Agrega varias imágenes para reconocerlo desde distintos ángulos.'
  ],
  '/nom': [
    'Estas tarjetas son resúmenes: el texto oficial siempre manda.',
    'Verifica vigencia y modificaciones en el DOF.',
    'Abre la fuente oficial desde cada tarjeta.'
  ],
  '/academia': [
    'Estudia con tarjetas, cuestionarios y casos clínicos ficticios.',
    'NANDA, NIC y NOC son licenciados: aquí explicamos su uso, no su contenido.',
    'Repite los cuestionarios para reforzar lo aprendido.'
  ],
  '/calculadoras': [
    'Escribe los datos y el resultado se calcula al instante.',
    'Revisa la fórmula y el procedimiento paso a paso.',
    'Confirma siempre la indicación médica antes de administrar.'
  ],
  '/referencias': [
    'Consulta rangos, abreviaturas y escalas en segundos.',
    'Los rangos de laboratorio varían por institución.',
    'Guarda tus referencias frecuentes en Favoritos.'
  ],
  '/pacientes': [
    'Registra datos mínimos: evita información identificable innecesaria.',
    'Este módulo es personal, no un expediente clínico institucional.',
    'Puedes proteger tus registros con un PIN desde Mi espacio.'
  ],
  '/favoritos': [
    'Aquí viven las fichas que marcaste con estrella.',
    'Toca una tarjeta para volver a abrirla.',
    'Puedes quitar favoritos desde la misma ficha.'
  ],
  '/espacio': [
    'Ajusta tu nombre, turno, tema y privacidad.',
    'Exporta una copia de tus datos cuando lo necesites.',
    'Repite el tutorial si quieres volver a verme explicar todo.'
  ]
};

const STATE_CFG = {
  idle:      { mouth:'smile', eyes:'open',   prop:null,      cls:'' },
  swim:      { mouth:'smile', eyes:'open',   prop:null,      cls:'st-swim' },
  walk:      { mouth:'small', eyes:'open',   prop:null,      cls:'st-walk' },
  wave:      { mouth:'open',  eyes:'happy',  prop:null,      cls:'st-wave' },
  point:     { mouth:'smile', eyes:'open',   prop:'clip',    cls:'st-point' },
  explain:   { mouth:'open',  eyes:'open',   prop:'clip',    cls:'st-explain' },
  celebrate: { mouth:'open',  eyes:'happy',  prop:'sparkle', cls:'st-celebrate' },
  think:     { mouth:'o',     eyes:'open',   prop:'question',cls:'st-think' },
  read:      { mouth:'small', eyes:'open',   prop:'book',    cls:'st-read' },
  sleep:     { mouth:'small', eyes:'closed', prop:null,      cls:'st-sleep' },
  search:    { mouth:'o',     eyes:'open',   prop:'search',  cls:'st-search' },
  success:   { mouth:'open',  eyes:'happy',  prop:'sparkle', cls:'st-success' },
  error:     { mouth:'wavy',  eyes:'open',   prop:'question',cls:'st-error' },
  welcome:   { mouth:'open',  eyes:'happy',  prop:'sparkle', cls:'st-wave' }
};

export function createLumi(opts = {}){
  const el = document.createElement('div');
  el.className = 'lumi';
  if (opts.small) el.style.width = '76px', el.style.height = '88px';
  el.innerHTML = lumiSVG();
  const svg = el.querySelector('svg');
  let current = 'idle';
  let bubble = null;
  let sayTimer = 0;

  function set(state){
    if (!STATE_CFG[state]) state = 'idle';
    const cfg = STATE_CFG[state];
    el.classList.remove(...Object.values(STATE_CFG).map(c => c.cls).filter(Boolean));
    el.classList.remove('st-wave','st-point','st-explain','st-celebrate','st-think','st-read','st-sleep','st-search','st-success','st-error','st-swim','st-walk');
    if (cfg.cls) el.classList.add(cfg.cls);
    svg.querySelectorAll('[data-mouth]').forEach(g => { g.style.display = g.dataset.mouth === cfg.mouth ? '' : 'none'; });
    svg.querySelectorAll('[data-eyes]').forEach(g => { g.style.display = g.dataset.eyes === cfg.eyes ? '' : 'none'; });
    svg.querySelectorAll('.prop').forEach(p => p.classList.toggle('on', p.dataset.prop === cfg.prop));
    current = state;
    return state;
  }

  function say(text, title = 'Lumi', ms = 6500){
    if (!text) return;
    if (bubble) bubble.remove();
    bubble = document.createElement('div');
    bubble.className = 'lumi-bubble';
    bubble.innerHTML = `<b>${title}</b>${text}<span class="tail"></span>`;
    el.appendChild(bubble);
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => { if (bubble) { bubble.remove(); bubble = null; } }, ms);
    return bubble;
  }

  function hideSay(){
    clearTimeout(sayTimer);
    if (bubble) { bubble.remove(); bubble = null; }
  }

  function destroy(){ clearTimeout(sayTimer); el.remove(); }

  el.addEventListener('click', () => { if (opts.onTap) opts.onTap(current); });
  set(opts.state || 'idle');
  return { el, set, say, hideSay, destroy, get state(){ return current; } };
}

export class Companion {
  constructor(layer, opts = {}){
    this.layer = layer;
    this.opts = opts;
    this.lumi = createLumi({ onTap: () => this.onTap() });
    this.lumi.el.classList.add('ready');
    this.lumi.el.style.width = '82px';
    this.lumi.el.style.height = '94px';
    layer.appendChild(this.lumi.el);
    this.visible = false;
    this.idleTimer = 0;
    this.sleepTimer = 0;
    this.route = '/inicio';
    this.baseTop = 0;
  }
  place(route){
    this.route = route || this.route;
    const layer = this.layer;
    const w = layer.clientWidth || window.innerWidth;
    const h = layer.clientHeight || window.innerHeight;
    const x = Math.max(10, w - 96);
    const y = h - 178 - (window.visualViewport ? 0 : 0);
    this.lumi.el.style.left = x + 'px';
    this.lumi.el.style.top = y + 'px';
    this.lumi.el.style.bottom = 'auto';
    this.lumi.el.style.right = 'auto';
  }
  show(){ this.visible = true; this.lumi.el.classList.add('ready'); this.place(this.route); }
  hide(){ this.visible = false; this.lumi.el.style.opacity = '0'; }
  onRoute(route){
    this.route = route;
    if (route === '/inicio' || route.startsWith('/medicamentos/') && false) { this.hide(); return; }
    this.show();
    this.lumi.hideSay();
    this.lumi.set('swim');
    this.place(route);
    clearTimeout(this.moveTimer);
    this.moveTimer = setTimeout(() => this.lumi.set('idle'), 1000);
    this.touch();
  }
  onTap(){
    const list = TIPS[this.route] || TIPS['/inicio'];
    const tip = list[Math.floor(Math.random() * list.length)];
    this.lumi.set('explain');
    this.lumi.say(tip);
    clearTimeout(this.explainTimer);
    this.explainTimer = setTimeout(() => this.lumi.set('idle'), 3200);
    this.touch();
  }
  touch(){
    clearTimeout(this.sleepTimer);
    if (this.lumi.state === 'sleep') this.lumi.set('idle');
    this.sleepTimer = setTimeout(() => { if (this.visible) this.lumi.set('sleep'); }, 45000);
  }
  celebrate(){
    if (!this.visible) return;
    this.lumi.set('celebrate');
    clearTimeout(this.celebrateTimer);
    this.celebrateTimer = setTimeout(() => this.lumi.set('idle'), 2400);
  }
}
