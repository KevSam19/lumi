import { icon } from '../icons.js';
import { settings, saveSettings, applyTheme, resetSettings, clearRecent, getRecent } from '../store.js';
import { getAll, put, del, clearAll, dbReady } from '../db.js';
import { pinEnabled, isUnlocked, setupPin, unlock, lock, disablePin, seal, open, cryptoAvailable } from '../secure.js';
import { esc, modal, sheet, closeSheet, toast, download, copyText, shareText } from '../ui.js';
import { go } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { clearFavCache } from '../favs.js';
import { startTutorial } from '../tutorial.js';

const TURNOS = ['Matutino', 'Vespertino', 'Nocturno', 'Jornada acumulada'];
import { APP_VERSION } from '../version.js';
export { APP_VERSION };
export const PUBLIC_URL = 'https://kevsam19.github.io/lumi/';
export const APK_URL = 'https://github.com/KevSam19/lumi/releases/latest';

function askPin({ title, text, confirm = false, confirmText = 'Continuar' }){
  return new Promise(resolve => {
    const s = sheet({
      title,
      content: `
        <p class="small muted">${esc(text)}</p>
        <div class="field mt12"><label for="pin-a">PIN (4 a 8 dígitos)</label>
          <input class="input" id="pin-a" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="••••"></div>
        ${confirm ? `<div class="field"><label for="pin-b">Confirma el PIN</label>
          <input class="input" id="pin-b" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="8" autocomplete="off" placeholder="••••"></div>` : ''}
        <p class="tiny" id="pin-err" style="color:var(--danger);min-height:16px"></p>
        <div class="btn-row mt8">
          <button class="btn ghost" data-cancel>Cancelar</button>
          <button class="btn primary" data-ok>${icon('lock')} ${esc(confirmText)}</button>
        </div>`,
      onClose: () => resolve(null)
    });
    const root = s.el;
    const a = root.querySelector('#pin-a');
    const b = root.querySelector('#pin-b');
    const err = root.querySelector('#pin-err');
    setTimeout(() => a.focus(), 80);
    const finish = val => { const cb = resolve; s.close(); cb(val); };
    root.querySelector('[data-cancel]').addEventListener('click', () => finish(null));
    root.querySelector('[data-ok]').addEventListener('click', () => {
      const pa = a.value.trim(), pb = b ? b.value.trim() : '';
      if (!/^\d{4,8}$/.test(pa)) { err.textContent = 'El PIN debe tener entre 4 y 8 dígitos numéricos.'; return; }
      if (confirm && pa !== pb) { err.textContent = 'Los PIN no coinciden.'; return; }
      finish(pa);
    });
    [a, b].filter(Boolean).forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') root.querySelector('[data-ok]').click(); }));
  });
}

async function encryptAll(rows, plain){
  for (let i = 0; i < rows.length; i++) {
    const p = plain[i];
    const sealed = await seal(p);
    await put('patients', { ...sealed, cifrado:true, id:p.id });
  }
}

export async function render(root){
  const s = settings();
  const dark = document.documentElement.dataset.theme === 'dark';
  const pinOn = pinEnabled();
  const unlocked = isUnlocked();
  const cryptoOk = cryptoAvailable();
  const installable = !!window.__lumiInstall;

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('shield')}</div>
    <p class="eyebrow">Mi espacio</p>
    <h1>Tu espacio, tus reglas</h1>
    <p class="lead">Personaliza LUMI, protege tus registros y controla tus datos. Todo se queda en este dispositivo.</p>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('user')} Perfil</h2></div>
    <div class="card">
      <div class="field">
        <label for="sp-name">¿Cómo quieres que te salude Lumi?</label>
        <input class="input" id="sp-name" value="${esc(s.name)}" placeholder="Tu nombre o como prefieras" maxlength="40" autocomplete="given-name">
      </div>
      <div class="field" style="margin-bottom:0">
        <label for="sp-turno">Turno habitual</label>
        <select class="input" id="sp-turno">${TURNOS.map(t => `<option ${t === s.turno ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
      </div>
      <div class="btn-row mt12"><button class="btn primary" id="sp-save">${icon('save')} Guardar perfil</button></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon(dark ? 'moon' : 'sun')} Apariencia</h2></div>
    <div class="card">
      <p class="small muted mb8">Elige el tema de la interfaz. “Automático” sigue la configuración del sistema.</p>
      <div class="seg" id="sp-theme">
        <button data-theme="light" class="${s.theme === 'light' ? 'on' : ''}">${icon('sun')} Claro</button>
        <button data-theme="dark" class="${s.theme === 'dark' ? 'on' : ''}">${icon('moon')} Oscuro</button>
        <button data-theme="auto" class="${s.theme === 'auto' ? 'on' : ''}">Automático</button>
        <button data-theme="night" class="${s.theme === 'night' ? 'on' : ''}">${icon('moon')} Nocturno ámbar</button>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('lock')} Privacidad y PIN</h2></div>
    <div class="card">
      ${!cryptoOk ? `<div class="note warn mb12">${icon('alert')}<span>Este navegador no ofrece cifrado local seguro (Web Crypto). El PIN no está disponible aquí; abre LUMI mediante HTTPS o desde la app instalada.</span></div>` : ''}
      <div class="switch">
        <div class="sw-txt"><b>Protección con PIN</b><span>${pinOn ? (unlocked ? 'Activa · sesión desbloqueada' : 'Activa · sesión bloqueada') : 'Desactivada'}</span></div>
        <span class="badge ${pinOn ? 'blue' : 'gray'}">${pinOn ? (unlocked ? icon('lock') + ' Abierta' : icon('lock') + ' Bloqueada') : 'Sin PIN'}</span>
      </div>
      <p class="small muted mt12">El PIN cifra los registros de Pacientes personales con AES-GCM y una clave derivada de tu PIN (PBKDF2). La sesión se bloquea sola al salir de la app o tras 5 minutos sin uso, y tras 5 intentos fallidos hay una pausa de 1 minuto. Si lo olvidas, los registros cifrados no se pueden recuperar.</p>
      <div class="btn-row mt12">
        ${pinOn ? `
          ${unlocked ? `<button class="btn ghost" id="sp-lock">${icon('lock')} Bloquear ahora</button>` : ''}
          <button class="btn ghost" id="sp-change">${icon('refresh')} Cambiar PIN</button>
          <button class="btn danger" id="sp-off">${icon('x')} Desactivar</button>
        ` : `<button class="btn primary" id="sp-on" ${cryptoOk ? '' : 'disabled'}>${icon('lock')} Activar PIN</button>`}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('graduation')} Tutorial y ayuda</h2></div>
    <div class="card">
      <button class="row" id="sp-tour" style="box-shadow:none;padding:10px 0">
        <span class="row-ic coral">${icon('sparkles')}</span>
        <span class="row-body"><span class="row-title">Volver a ver el tutorial</span><span class="row-sub">Recorre con Lumi las funciones principales, en unos 2 minutos.</span></span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>
      <div class="divider"></div>
      <button class="row" id="sp-help" style="box-shadow:none;padding:10px 0">
        <span class="row-ic blue">${icon('info')}</span>
        <span class="row-body"><span class="row-title">Aviso importante</span><span class="row-sub">Cómo usar LUMI de forma segura y qué límites tiene.</span></span>
        <span class="row-tail">${icon('chevron')}</span>
      </button>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('download')} Tus datos</h2></div>
    <div class="card">
      <p class="small muted">Tus datos viven en este dispositivo (IndexedDB y almacenamiento local). Al desinstalar la app o borrar los datos del navegador se eliminan.</p>
      <div class="btn-row mt12">
        <button class="btn ghost" id="sp-export">${icon('download')} Exportar copia</button>
        <button class="btn ghost" id="sp-import">${icon('upload')} Importar copia</button>
      </div>
      <input type="file" id="sp-file" accept="application/json,.json" class="hide">
      <p class="tiny faint mt8" id="sp-export-note"></p>
      <div class="divider"></div>
      <button class="btn danger block" id="sp-reset">${icon('trash')} Borrar todos mis datos</button>
    </div>
  </section>

  ${installable ? `<section class="section"><button class="btn primary block" id="sp-install">${icon('download')} Instalar LUMI en el dispositivo</button></section>` : ''}

  <section class="section">
    <div class="card inset">
      <p class="eyebrow" style="color:var(--turquesa-600);margin-bottom:6px">Acerca de LUMI</p>
      <p class="small muted">LUMI — Aprende, descubre y cuida. Versión ${APP_VERSION}.</p>
      <p class="small muted" style="margin-top:6px">App educativa e informativa para estudiantes y profesionales de la salud. <b>No sustituye</b> el juicio clínico, los protocolos institucionales ni las fuentes oficiales. No tiene fines de diagnóstico ni tratamiento. Funciona sin internet; sin inteligencia artificial.</p>
      <div class="btn-row mt12">
        <button class="btn sm ghost" id="sp-about">${icon('shield')} Privacidad</button>
        <button class="btn sm ghost" id="sp-share">${icon('share')} Compartir LUMI</button>
        <a class="btn sm ghost" href="${APK_URL}" target="_blank" rel="noopener noreferrer">${icon('download')} Descargar APK</a>
      </div>
    </div>
  </section>`;

  root.querySelector('#sp-save').addEventListener('click', () => {
    const name = root.querySelector('#sp-name').value.trim().slice(0, 40);
    const turno = root.querySelector('#sp-turno').value;
    saveSettings({ name, turno });
    toast(name ? `Listo, ${name}. Lumi te saludará así.` : 'Perfil guardado');
    LumiBus.react('celebrate', 1600);
  });

  root.querySelector('#sp-theme').addEventListener('click', e => {
    const b = e.target.closest('[data-theme]'); if (!b) return;
    saveSettings({ theme:b.dataset.theme });
    root.querySelectorAll('#sp-theme button').forEach(x => x.classList.toggle('on', x === b));
    const heading = root.querySelectorAll('.section-title')[1];
    if (heading) heading.innerHTML = icon(b.dataset.theme === 'dark' ? 'moon' : 'sun') + ' Apariencia';
    toast('Tema actualizado', 'info');
  });

  const onPin = root.querySelector('#sp-on');
  if (onPin) onPin.addEventListener('click', async () => {
    const pin = await askPin({ title:'Activar PIN', text:'Crea un PIN de 4 a 8 dígitos para cifrar los registros de Pacientes personales. No lo compartas ni uses uno fácil de adivinar.', confirm:true, confirmText:'Activar PIN' });
    if (!pin) return;
    try { await setupPin(pin); toast('PIN activado. Tus registros se guardarán cifrados.'); LumiBus.react('success', 1500); render(root); }
    catch (err) { toast(err.message || 'No se pudo activar el PIN', 'error'); }
  });

  const onLock = root.querySelector('#sp-lock');
  if (onLock) onLock.addEventListener('click', () => { lock(); toast('Sesión bloqueada', 'info'); render(root); });

  const onChange = root.querySelector('#sp-change');
  if (onChange) onChange.addEventListener('click', async () => {
    if (!unlocked) {
      const cur = await askPin({ title:'PIN actual', text:'Ingresa tu PIN actual para desbloquear antes de cambiarlo.', confirmText:'Desbloquear' });
      if (!cur) return;
      if (!(await unlock(cur))) { toast('PIN incorrecto', 'error'); return; }
    }
    const next = await askPin({ title:'Nuevo PIN', text:'Escribe tu nuevo PIN. Los registros cifrados se volverán a proteger con él.', confirm:true, confirmText:'Cambiar PIN' });
    if (!next) return;
    try {
      const rows = (await getAll('patients')).filter(r => r.enc);
      const plain = [];
      for (const r of rows) { try { const p = await open(r); if (p) plain.push(p); } catch {} }
      await setupPin(next);
      await encryptAll(rows, plain);
      toast('PIN actualizado'); LumiBus.react('success', 1600); render(root);
    } catch (err) { toast('No se pudo cambiar el PIN: ' + (err.message || ''), 'error'); }
  });

  const onOff = root.querySelector('#sp-off');
  if (onOff) onOff.addEventListener('click', async () => {
    const encRows = (await getAll('patients')).filter(r => r.enc);
    const ok = await modal({
      title:'¿Desactivar el PIN?',
      text:`Se quitará la protección de los registros nuevos.${encRows.length ? ` Los <b>${encRows.length}</b> registros cifrados actuales dejarán de poder leerse y se eliminarán al desactivar.` : ''}`,
      confirmText:'Desactivar PIN', danger:true, iconName:'lock'
    });
    if (!ok) return;
    const pin = await askPin({ title:'Confirma tu PIN', text:'Ingresa tu PIN actual para desactivar la protección.', confirmText:'Desactivar' });
    if (!pin) return;
    const did = await disablePin(pin);
    if (!did) { toast('PIN incorrecto', 'error'); return; }
    for (const r of encRows) { try { await del('patients', r.id); } catch {} }
    toast(encRows.length ? 'PIN desactivado. Se eliminaron los registros cifrados.' : 'PIN desactivado', 'info');
    render(root);
  });

  root.querySelector('#sp-tour').addEventListener('click', () => startTutorial({ force:true }));
  root.querySelector('#sp-help').addEventListener('click', () => sheet({
    title:'Aviso importante',
    content:`
      <div class="note warn">${icon('alert')}<span><b>LUMI es una herramienta educativa e informativa.</b> No sustituye el juicio clínico, el diagnóstico, el tratamiento ni los protocolos de tu institución.</span></div>
      <ul class="bullets mt12">
        <li>Verifica siempre dosis, indicaciones y contraindicaciones en fuentes oficiales y con el equipo de salud.</li>
        <li>Las NOM aquí son resúmenes: el texto publicado en el DOF es la referencia vinculante.</li>
        <li>Los casos clínicos y cuestionarios son ficticios y con fines de estudio.</li>
        <li>Los registros de Pacientes personales son una libreta privada, no un expediente clínico institucional.</li>
        <li>LUMI no usa inteligencia artificial ni envía tus datos a ningún servidor.</li>
      </ul>
      <div class="note info mt12">${icon('wifiOff')}<span>Todo el contenido está incluido en la app y funciona sin conexión. Las fuentes oficiales solo se abren si tú lo decides y tienes internet.</span></div>`,
    actions:`<button class="btn primary block" data-close>Entendido</button>`
  }));

  root.querySelector('#sp-export').addEventListener('click', async () => {
    try {
      const ok = await modal({
        title:'Exportar copia segura',
        text:'Por seguridad, la copia <b>no incluye pacientes</b> (ni cifrados ni descifrados). Incluye ajustes sin PIN, favoritos, procedimientos, material y fotos. Guárdala en un lugar privado: tus fotos y notas personales van dentro del archivo.',
        confirmText:'Exportar sin pacientes', iconName:'shield'
      });
      if (!ok) return;
      const [favorites, procedures, material] = await Promise.all([
        getAll('favorites'), getAll('procedures'), getAll('material')
      ]);
      const { pinSalt, pinVerifier, pinEnabled: _pe, pinFails, pinLockUntil, ...safeSettings } = settings();
      const data = {
        app:'LUMI', version:APP_VERSION, exportedAt:new Date().toISOString(), includesPatients:false,
        settings:safeSettings, recent:getRecent(), favorites, procedures, material, patients:[]
      };
      const d = new Date();
      const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
      download(`lumi-respaldo-${stamp}.json`, JSON.stringify(data, null, 2), 'application/json');
      root.querySelector('#sp-export-note').textContent = 'Copia generada sin pacientes. Guárdala en un lugar privado.';
      toast('Copia exportada sin pacientes');
    } catch { toast('No se pudo exportar la copia', 'error'); }
  });

  const fileInput = root.querySelector('#sp-file');
  root.querySelector('#sp-import').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', async () => {
    const f = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data || data.app !== 'LUMI') { toast('El archivo no es una copia válida de LUMI', 'error'); return; }
      const counts = {
        favorites: Array.isArray(data.favorites) ? data.favorites.length : 0,
        procedures: Array.isArray(data.procedures) ? data.procedures.length : 0,
        material: Array.isArray(data.material) ? data.material.length : 0
      };
      if (!counts.favorites && !counts.procedures && !counts.material) { toast('La copia no contiene datos para importar', 'info'); return; }
      const ok = await modal({
        title:'¿Importar copia?',
        text:`Se agregarán o actualizarán ${counts.favorites} favoritos, ${counts.procedures} procedimientos y ${counts.material} materiales. Los registros personales de pacientes no se importan desde este archivo por seguridad.`,
        confirmText:'Importar', iconName:'upload'
      });
      if (!ok) return;
      for (const r of (data.favorites || [])) if (r && r.key) await put('favorites', r);
      for (const r of (data.procedures || [])) if (r && r.id) await put('procedures', r);
      for (const r of (data.material || [])) if (r && r.id) await put('material', r);
      clearFavCache();
      toast('Copia importada'); LumiBus.react('celebrate', 1800);
    } catch { toast('No se pudo leer el archivo. Debe ser un JSON exportado por LUMI.', 'error'); }
  });

  root.querySelector('#sp-reset').addEventListener('click', async () => {
    const ok = await modal({
      title:'¿Borrar todos tus datos?',
      text:'Se eliminarán favoritos, procedimientos, material, pacientes, ajustes y PIN guardados en este dispositivo. Esta acción no se puede deshacer.',
      confirmText:'Borrar todo', danger:true, iconName:'trash'
    });
    if (!ok) return;
    try {
      try { await clearAll(); } catch {}
      lock();
      clearRecent();
      clearFavCache();
      resetSettings();
      saveSettings({ theme:'auto' });
      closeSheet();
      toast('Datos borrados', 'info');
      go('/inicio', true);
    } catch { toast('No se pudieron borrar todos los datos', 'error'); }
  });

  root.querySelector('#sp-about').addEventListener('click', async () => sheet({
    title:'Privacidad',
    content:`
      <ul class="bullets">
        <li><b>Sin cuentas ni servidores:</b> LUMI no requiere registro y no envía información a internet.</li>
        <li><b>Datos locales:</b> ajustes, favoritos, fotos y registros se guardan en tu dispositivo.</li>
        <li><b>Pacientes personales:</b> con PIN se cifran con AES-GCM; sin PIN quedan protegidos solo por el aislamiento del navegador.</li>
        <li><b>Fotos:</b> se redimensionan y se guardan localmente; no salen del dispositivo salvo que tú las compartas o exportes.</li>
        <li><b>Sin inteligencia artificial:</b> todos los textos y cálculos son locales y deterministas.</li>
        <li><b>Enlaces externos:</b> las fuentes oficiales (por ejemplo, el DOF) solo se abren a petición tuya.</li>
      </ul>
      <div class="note warn mt12">${icon('alert')}<span>Esta app no sustituye la atención profesional. Ante una emergencia, contacta a los servicios de salud correspondientes.</span></div>
      <div class="note info mt12">${icon('info')}<span>${await dbReady() ? 'Almacenamiento local (IndexedDB) disponible.' : 'Modo de almacenamiento temporal: los datos personalizados no persistirán al cerrar.'}</span></div>`,
    actions:`<button class="btn primary block" data-close>Cerrar</button>`
  }));

  root.querySelector('#sp-share').addEventListener('click', async () => {
    const text = 'LUMI — Aprende, descubre y cuida. Herramientas clínicas de bolsillo que funcionan sin internet.';
    if (await shareText({ title:'LUMI', text, url:PUBLIC_URL })) return;
    const ok = await copyText(text + ' ' + PUBLIC_URL);
    toast(ok ? 'Enlace copiado' : 'No se pudo compartir', ok ? 'info' : 'error');
  });

  const installBtn = root.querySelector('#sp-install');
  if (installBtn) installBtn.addEventListener('click', async () => {
    const prompt = window.__lumiInstall;
    if (!prompt) return;
    try { prompt.prompt(); const choice = await prompt.userChoice; if (choice && choice.outcome === 'accepted') { toast('Instalando LUMI…'); window.__lumiInstall = null; } }
    catch {}
  });

  LumiBus.react('welcome', 1600);
}
