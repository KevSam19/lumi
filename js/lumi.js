function gills(side){
  const mirror = side === 'l' ? '' : 'transform="translate(200 0) scale(-1 1)"';
  return `<g class="gill-${side}"><g ${mirror}>
    <path d="M58,73 C46,64 33,49 25,32 C37,38 52,51 63,66 Z" fill="url(#lGill)"/>
    <path d="M52,79 C39,80 24,77 8,70 C23,67 40,69 56,73 Z" fill="url(#lGill)"/>
    <path d="M55,90 C45,94 35,102 27,116 C39,111 51,102 62,94 Z" fill="url(#lGill)"/>
    <path d="M43,56 C37,50 33,44 31,38" stroke="#FFC7D2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M36,76 C27,75 19,73 13,71" stroke="#FFC7D2" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="23" cy="29" r="6.4" fill="#FF9FB2"/><circle cx="21" cy="27" r="2" fill="#FFD6DD"/>
    <circle cx="7" cy="69" r="7" fill="#FF8FA3"/><circle cx="4.8" cy="66.8" r="2.1" fill="#FFD0D9"/>
    <circle cx="25" cy="119" r="5.8" fill="#FF9FB2"/><circle cx="23.4" cy="117.4" r="1.7" fill="#FFD6DD"/>
  </g></g>`;
}

export function lumiSVG(){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" role="img" aria-label="Lumi, ajolote médico">
  <defs>
    <linearGradient id="lBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63E0D1"/><stop offset="1" stop-color="#2FB6A8"/></linearGradient>
    <linearGradient id="lHead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DEBDD"/><stop offset=".55" stop-color="#4AD2C3"/><stop offset="1" stop-color="#35BCAE"/></linearGradient>
    <linearGradient id="lCoat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6F4F1"/></linearGradient>
    <linearGradient id="lBelly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FFFC"/><stop offset="1" stop-color="#D2F1E7"/></linearGradient>
    <linearGradient id="lGill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC0CC"/><stop offset="1" stop-color="#FF7E98"/></linearGradient>
    <linearGradient id="lIris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C4E60"/><stop offset="1" stop-color="#152A37"/></linearGradient>
  </defs>
  <ellipse class="shadow" cx="100" cy="207" rx="48" ry="7.5" fill="#176B68" opacity=".16"/>
  <g class="bob">
    <g class="tail">
      <path d="M86,168 C92,196 120,205 148,193 C160,187 166,176 163,163" fill="none" stroke="url(#lBody)" stroke-width="19" stroke-linecap="round"/>
      <path d="M163,163 C173,178 170,196 154,205 C162,194 166,180 163,163 Z" fill="#5FDCCE" opacity=".8"/>
      <path d="M100,186 C112,197 130,200 144,194" fill="none" stroke="#A8F0E5" stroke-width="4" stroke-linecap="round" opacity=".65"/>
    </g>
    ${gills('l')}${gills('r')}
    <ellipse cx="82" cy="198" rx="12" ry="6.5" fill="#2BAFA2"/>
    <ellipse cx="118" cy="198" rx="12" ry="6.5" fill="#2BAFA2"/>
    <path d="M100,116 C74,116 58,136 56,160 C54,184 72,201 100,201 C128,201 146,184 144,160 C142,136 126,116 100,116 Z" fill="url(#lBody)"/>
    <ellipse cx="100" cy="170" rx="24" ry="24" fill="url(#lBelly)" opacity=".85"/>
    <path d="M68,134 C78,123 122,123 132,134 L146,184 C133,195 117,200 100,200 C83,200 67,195 54,184 Z" fill="url(#lCoat)" stroke="#D5EAE6" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M84,127 L100,158 L116,127 Z" fill="url(#lBelly)"/>
    <path d="M84,124 L100,158 L87,164 L72,136 C75,131 79,127 84,124 Z" fill="#FFFFFF" stroke="#D5EAE6" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M116,124 L100,158 L113,164 L128,136 C125,131 121,127 116,124 Z" fill="#FFFFFF" stroke="#D5EAE6" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="100" cy="172" r="2.4" fill="#8FCFC6"/>
    <circle cx="100" cy="183" r="2.4" fill="#8FCFC6"/>
    <rect x="62" y="166" width="19" height="15" rx="4" fill="#F2FBF8" stroke="#D5EAE6" stroke-width="1.3"/>
    <path d="M70,166 V155" stroke="#FF8FA3" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M82,129 C79,146 89,154 100,154 C111,154 121,146 118,129" fill="none" stroke="#2B4250" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="82" cy="128" r="3" fill="#2B4250"/>
    <circle cx="118" cy="128" r="3" fill="#2B4250"/>
    <path d="M118,134 C132,144 139,156 138,168" fill="none" stroke="#2B4250" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="137" cy="174" r="8.4" fill="#FF8FA3" stroke="#2B4250" stroke-width="2.4"/>
    <circle cx="137" cy="174" r="3" fill="#FFD3DC"/>
    <g class="arm-l">
      <path d="M74,141 C63,148 54,156 48,165" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>
      <circle cx="45" cy="169" r="9" fill="url(#lBody)"/>
      <path d="M40,166 a6,6 0 0 1 7,-2" fill="none" stroke="#A8F0E5" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="arm-r">
      <path d="M126,141 C137,148 146,156 152,165" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/>
      <circle cx="155" cy="169" r="9" fill="url(#lBody)"/>
      <path d="M150,166 a6,6 0 0 1 7,-2" fill="none" stroke="#A8F0E5" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="head">
      <ellipse cx="100" cy="83" rx="54" ry="47" fill="url(#lHead)"/>
      <path d="M56,97 C65,118 84,128 100,128 C116,128 135,118 144,97 C133,112 118,119 100,119 C82,119 67,112 56,97 Z" fill="#1F9C90" opacity=".22"/>
      <ellipse cx="79" cy="57" rx="23" ry="10.5" fill="#FFFFFF" opacity=".26" transform="rotate(-14 79 57)"/>
      <ellipse cx="57" cy="101" rx="9.5" ry="6" fill="#FF8FA3" opacity=".5"/>
      <ellipse cx="143" cy="101" rx="9.5" ry="6" fill="#FF8FA3" opacity=".5"/>
      <g data-eyes="open" class="eyes">
        <ellipse cx="78" cy="84" rx="13.5" ry="15.5" fill="#FFFFFF"/>
        <ellipse cx="122" cy="84" rx="13.5" ry="15.5" fill="#FFFFFF"/>
        <ellipse cx="78" cy="86.5" rx="8.4" ry="10.2" fill="url(#lIris)"/>
        <ellipse cx="122" cy="86.5" rx="8.4" ry="10.2" fill="url(#lIris)"/>
        <circle cx="74.6" cy="81" r="3.6" fill="#FFFFFF"/>
        <circle cx="118.6" cy="81" r="3.6" fill="#FFFFFF"/>
        <circle cx="82" cy="91" r="1.7" fill="#FFFFFF" opacity=".8"/>
        <circle cx="126" cy="91" r="1.7" fill="#FFFFFF" opacity=".8"/>
      </g>
      <g data-eyes="happy" style="display:none">
        <path d="M65,88 q13,-14 26,0" stroke="#1F3543" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M109,88 q13,-14 26,0" stroke="#1F3543" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      </g>
      <g data-eyes="closed" style="display:none">
        <path d="M66,84 q12,8 24,0" stroke="#1F3543" stroke-width="4.2" fill="none" stroke-linecap="round"/>
        <path d="M110,84 q12,8 24,0" stroke="#1F3543" stroke-width="4.2" fill="none" stroke-linecap="round"/>
      </g>
      <g data-mouth="smile"><path d="M88,103 Q100,114 112,103" stroke="#1F3543" stroke-width="3.3" fill="none" stroke-linecap="round"/></g>
      <g data-mouth="open" style="display:none">
        <path d="M88,102 Q100,103 112,102 Q108,121 100,121 Q92,121 88,102 Z" fill="#5A2230"/>
        <ellipse cx="100" cy="116" rx="5" ry="3.2" fill="#FF8FA3"/>
      </g>
      <g data-mouth="o" style="display:none"><ellipse cx="100" cy="110" rx="5.4" ry="6.4" fill="#5A2230"/></g>
      <g data-mouth="flat" style="display:none"><path d="M90,108 h20" stroke="#1F3543" stroke-width="3.3" stroke-linecap="round"/></g>
      <g data-mouth="wavy" style="display:none"><path d="M88,109 q6,-4.6 12,0 t12,0" stroke="#1F3543" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
      <g data-mouth="small" style="display:none"><path d="M93,107 q7,5 14,0" stroke="#1F3543" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>
    </g>
    <g class="prop" data-prop="search">
      <circle cx="150" cy="150" r="15" fill="#FFFFFF" fill-opacity=".9" stroke="#2B4250" stroke-width="4.4"/>
      <path d="M162,162 L173,174" stroke="#2B4250" stroke-width="5.6" stroke-linecap="round"/>
      <path d="M143,146 a8,8 0 0 1 7,-4" stroke="#9CCFC9" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="book">
      <path d="M116,150 Q129,143 142,150 L142,178 Q129,171 116,178 Z" fill="#FFFFFF" stroke="#2B4250" stroke-width="2"/>
      <path d="M142,150 Q155,143 168,150 L168,178 Q155,171 142,178" fill="#F6FBFA" stroke="#2B4250" stroke-width="2"/>
      <path d="M142,150 L142,178" stroke="#2B4250" stroke-width="1.6"/>
      <path d="M121,156 h16 M121,162 h16 M121,168 h12" stroke="#9FB9B6" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M147,156 h16 M147,162 h16 M147,168 h12" stroke="#9FB9B6" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M120,150 L120,172" stroke="#FF8FA3" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="calc">
      <rect x="130" y="138" width="34" height="44" rx="7" fill="#FFFFFF" stroke="#2B4250" stroke-width="2"/>
      <rect x="136" y="144" width="22" height="9" rx="2.5" fill="#DDF5ED" stroke="#B9DAD4" stroke-width="1"/>
      <circle cx="139" cy="161" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="161" r="2.4" fill="#7FD6C8"/><circle cx="155" cy="161" r="2.4" fill="#7FD6C8"/>
      <circle cx="139" cy="169" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="169" r="2.4" fill="#7FD6C8"/><circle cx="155" cy="169" r="2.4" fill="#FF8FA3"/>
      <circle cx="139" cy="177" r="2.4" fill="#7FD6C8"/><circle cx="147" cy="177" r="2.4" fill="#7FD6C8"/>
    </g>
    <g class="prop" data-prop="clip">
      <rect x="128" y="138" width="36" height="46" rx="6" fill="#FFFFFF" stroke="#2B4250" stroke-width="2"/>
      <rect x="138" y="134" width="16" height="8" rx="3" fill="#46CBBC" stroke="#2B4250" stroke-width="1.4"/>
      <path d="M134,150 h12 M134,157 h22 M134,164 h22 M134,171 h16" stroke="#A9C4C1" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g class="prop" data-prop="sparkle">
      <path d="M162,38 l2.9,7.6 7.6,2.9 -7.6,2.9 -2.9,7.6 -2.9,-7.6 -7.6,-2.9 7.6,-2.9Z" fill="#FF8FA3"/>
      <path d="M38,52 l2.3,6 6,2.3 -6,2.3 -2.3,6 -2.3,-6 -6,-2.3 6,-2.3Z" fill="#FFC24B"/>
      <path d="M154,98 l1.8,4.8 4.8,1.8 -4.8,1.8 -1.8,4.8 -1.8,-4.8 -4.8,-1.8 4.8,-1.8Z" fill="#FFF4C8"/>
    </g>
    <g class="prop" data-prop="question">
      <text x="146" y="114" font-family="Fredoka, sans-serif" font-size="44" font-weight="700" fill="#FF8FA3">?</text>
    </g>
    <g class="prop" data-prop="heart">
      <path d="M148,150 c-3,-4.5 -11,-3 -11,4 c0,7 11,13.5 11,13.5 c0,0 11,-6.5 11,-13.5 c0,-7 -8,-8.5 -11,-4 Z" fill="#FF8FA3"/>
      <path d="M140.5,154 a3,3 0 0 1 3,-1.6" stroke="#FFD3DC" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    </g>
  </g>
  <g class="zzz" fill="currentColor" font-family="Fredoka, sans-serif" font-weight="600">
    <text x="154" y="62" font-size="16">z</text>
    <text x="164" y="46" font-size="21">z</text>
    <text x="176" y="28" font-size="26">Z</text>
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
