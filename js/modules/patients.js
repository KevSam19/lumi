import { icon } from '../icons.js';
import { getAll, get, put, del } from '../db.js';
import { esc, emptyState, modal, toast, debounce, scrollTop, loadingBlock, fmtDate, fmtDateTime, todayISO, initials } from '../ui.js';
import { go, setTitle } from '../nav.js';
import { LumiBus } from '../lumi-bus.js';
import { norm } from '../search.js';
import { pinEnabled, isUnlocked, unlock, seal, open, unlockWaitSeconds } from '../secure.js';

const TURNOS = ['Matutino', 'Vespertino', 'Nocturno', 'Jornada acumulada'];
const SEXOS = ['No especificado', 'Femenino', 'Masculino', 'Otro'];

function lockScreen(root, onOk){
  let pin = '';
  root.innerHTML = `
  <div class="card center" style="padding:24px 18px">
    <div class="empty" style="border:0;background:none;padding:0">
      <div class="e-ic">${icon('lock')}</div>
      <h3>Registros protegidos</h3>
      <p>Ingresa tu PIN para ver los pacientes guardados en este dispositivo.</p>
    </div>
    <div class="pin-dots" id="pin-dots"></div>
    <p class="tiny" id="pin-msg" style="min-height:18px;color:var(--danger)"></p>
    <div class="keypad" id="keypad">
      ${[1,2,3,4,5,6,7,8,9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('')}
      <button type="button" class="fn" data-k="del">Borrar</button>
      <button type="button" data-k="0">0</button>
      <button type="button" class="fn" data-k="ok" id="pin-ok">Entrar</button>
    </div>
    <button class="btn sm ghost mt12" id="pin-forgot">No recuerdo mi PIN</button>
  </div>
  <div class="note info mt12">${icon('shield')}<span>Si olvidas el PIN no es posible recuperar los registros cifrados. Puedes restablecer la protección desde Mi espacio, pero se perderán los pacientes cifrados.</span></div>`;

  const dots = root.querySelector('#pin-dots');
  const msg = root.querySelector('#pin-msg');
  function paintDots(){
    dots.innerHTML = Array.from({ length:Math.max(4, pin.length) }, (_, i) => `<i class="${i < pin.length ? 'f' : ''}"></i>`).join('');
  }
  paintDots();
  async function tryUnlock(){
    if (pin.length < 4) { msg.textContent = 'El PIN tiene al menos 4 dígitos.'; return; }
    msg.textContent = '';
    const wait = unlockWaitSeconds();
    if (wait > 0) { msg.textContent = `Demasiados intentos. Espera ${wait} s para volver a intentarlo.`; return; }
    const ok = await unlock(pin);
    if (ok) { LumiBus.react('success', 1500); onOk(); }
    else {
      const w2 = unlockWaitSeconds();
      msg.textContent = w2 > 0 ? `Demasiados intentos. Espera ${w2} s.` : 'PIN incorrecto. Inténtalo de nuevo.';
      pin = ''; paintDots(); LumiBus.react('error', 1600);
    }
  }
  root.querySelector('#keypad').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'del') pin = pin.slice(0, -1);
    else if (k === 'ok') { tryUnlock(); return; }
    else if (pin.length < 8) pin += k;
    paintDots();
    if (msg.textContent) msg.textContent = '';
  });
  root.querySelector('#pin-forgot').addEventListener('click', async () => {
    const ok = await modal({ title:'¿Restablecer protección?', text:'Para entrar sin PIN deberás desactivar la protección y se eliminarán los registros cifrados que no puedan leerse. Esta acción no se puede deshacer.', confirmText:'Desactivar y borrar', danger:true, iconName:'alert' });
    if (!ok) return;
    try {
      const { disablePin } = await import('../secure.js');
      const ok2 = await disablePin('0000');
      if (!ok2) {
        const rows = await getAll('patients');
        for (const r of rows) await del('patients', r.id);
        const { saveSettings } = await import('../store.js');
        saveSettings({ pinEnabled:false, pinSalt:'', pinVerifier:'' });
        toast('Protección desactivada. Se eliminaron los registros cifrados.', 'info');
      }
      onOk();
    } catch { toast('No se pudo restablecer', 'error'); }
  });
}

async function loadPatients(){
  const rows = await getAll('patients');
  const out = [];
  let locked = false;
  for (const r of rows) {
    try { const rec = await open(r); if (rec) out.push(rec); }
    catch (e) { if (String(e.message).includes('locked')) locked = true; }
  }
  return { rows:out.sort((a, b) => (b.fecha || '').localeCompare(a.fecha || '') || (b.createdAt || 0) - (a.createdAt || 0)), locked };
}

export async function renderList(root){
  if (pinEnabled() && !isUnlocked()) {
    setTitle('Pacientes personales', 'Registro individual', { back:false });
    lockScreen(root, () => renderList(root));
    return;
  }
  root.innerHTML = loadingBlock();
  let data = { rows:[], locked:false };
  try { data = await loadPatients(); } catch { toast('No se pudieron cargar los registros', 'error'); }
  let q = '';
  let turno = 'Todos';
  const all = data.rows;

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('users')}</div>
    <p class="eyebrow">Mi espacio</p>
    <h1>Pacientes personales</h1>
    <p class="lead">Registro individual para tu práctica diaria. Usa solo un alias o iniciales: no guardes datos que identifiquen innecesariamente a la persona.</p>
  </section>

  <div class="grid grid-3 mt12">
    <div class="stat"><div class="big-num">${all.length}</div><div class="s-label">Pacientes atendidos</div></div>
    <div class="stat"><div class="big-num">${all.filter(p => p.fecha === todayISO()).length}</div><div class="s-label">Registrados hoy</div></div>
    <div class="stat"><div class="big-num">${all.filter(p => p.fecha && p.fecha.slice(0, 7) === todayISO().slice(0, 7)).length}</div><div class="s-label">Este mes</div></div>
  </div>

  <div class="note info mt12">${icon('shield')}<span>Este módulo es una libreta personal, <b>no</b> un expediente clínico institucional. No sustituye los registros oficiales que exija tu centro de trabajo.${pinEnabled() ? ' Tus registros están cifrados con tu PIN.' : ''}</span></div>

  <div class="searchbar mt12">
    ${icon('search')}
    <input id="pt-q" type="search" placeholder="Buscar por alias, motivo o nota…" aria-label="Buscar paciente" autocomplete="off">
  </div>
  <div class="chips mt12" id="pt-chips">
    ${['Todos', ...TURNOS].map(t => `<button class="chip ${t === 'Todos' ? 'on' : ''}" data-turno="${esc(t)}">${esc(t)}</button>`).join('')}
  </div>
  <div class="between" style="margin:4px 2px 10px">
    <p class="tiny faint" id="pt-count"></p>
    <button class="btn sm primary" id="pt-new">${icon('plus')} Nuevo registro</button>
  </div>
  <div class="list" id="pt-list"></div>`;

  const listEl = root.querySelector('#pt-list');
  const countEl = root.querySelector('#pt-count');
  function paint(){
    const nq = norm(q);
    const rows = all.filter(p => {
      const okT = turno === 'Todos' || p.turno === turno;
      const hay = norm(`${p.alias} ${p.motivo} ${p.notas} ${p.sv ? Object.values(p.sv).join(' ') : ''}`);
      return okT && (!nq || nq.split(/\s+/).every(t => hay.includes(t)));
    });
    countEl.textContent = `${rows.length} ${rows.length === 1 ? 'registro' : 'registros'}`;
    if (!rows.length) {
      listEl.innerHTML = all.length
        ? emptyState({ iconName:'search', title:'Sin coincidencias', text:'Prueba con otro filtro o término de búsqueda.' })
        : emptyState({ iconName:'users', title:'Aún no hay pacientes', text:'Crea tu primer registro individual. Solo necesitas un alias y los datos clínicos mínimos.', actionLabel:'Crear registro', actionId:'pt-empty-new' });
      const b = listEl.querySelector('#pt-empty-new');
      if (b) b.addEventListener('click', () => go('/pacientes/nuevo'));
      return;
    }
    listEl.innerHTML = rows.map(p => `
      <div class="row" role="button" tabindex="0" data-id="${p.id}">
        <span class="avatar">${esc(initials(p.alias))}</span>
        <span class="row-body">
          <span class="row-title">${esc(p.alias)}</span>
          <span class="row-sub">${esc(p.motivo || 'Sin motivo registrado')}</span>
          <span class="row-meta"><span>${esc(fmtDate(p.fecha))}</span><span>·</span><span>${esc(p.turno || '')}</span>${p.sv && p.sv.ta ? `<span>·</span><span>TA ${esc(p.sv.ta)}</span>` : ''}</span>
        </span>
        <span class="row-tail">${icon('chevron')}</span>
      </div>`).join('');
    listEl.querySelectorAll('[data-id]').forEach(row => {
      const openFn = () => go('/pacientes/' + row.dataset.id);
      row.addEventListener('click', openFn);
      row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFn(); } });
    });
  }
  root.querySelector('#pt-new').addEventListener('click', () => go('/pacientes/nuevo'));
  root.querySelector('#pt-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-turno]'); if (!b) return;
    turno = b.dataset.turno;
    root.querySelectorAll('#pt-chips .chip').forEach(c => c.classList.toggle('on', c === b));
    paint();
  });
  root.querySelector('#pt-q').addEventListener('input', debounce(() => { q = root.querySelector('#pt-q').value.trim(); paint(); }, 150));
  paint();
  LumiBus.react('wave', 1500);
}

export async function renderDetail(root, ctx){
  if (pinEnabled() && !isUnlocked()) {
    setTitle('Paciente', 'Registro protegido', { back:true, backTo:'/pacientes' });
    lockScreen(root, () => renderDetail(root, ctx));
    return;
  }
  root.innerHTML = loadingBlock();
  let p = null;
  try { p = await open(await get('patients', ctx.params.id)); } catch { p = null; }
  if (!p) {
    root.innerHTML = emptyState({ iconName:'users', title:'Registro no encontrado', text:'Puede que se haya eliminado o no se pueda descifrar.', actionLabel:'Volver a Pacientes', actionId:'pb' });
    root.querySelector('#pb').addEventListener('click', () => go('/pacientes'));
    return;
  }
  setTitle(p.alias, 'Registro personal', { back:true, backTo:'/pacientes' });
  const sv = p.sv || {};
  const svRows = [
    ['Tensión arterial', sv.ta, 'mmHg'], ['Frecuencia cardiaca', sv.fc, 'lpm'], ['Frecuencia respiratoria', sv.fr, 'rpm'],
    ['Temperatura', sv.temp, '°C'], ['Saturación O₂', sv.spo2, '%'], ['Peso', sv.peso, 'kg'], ['Talla', sv.talla, 'cm'], ['Glucosa capilar', sv.glucosa, 'mg/dL']
  ].filter(r => r[1] !== '' && r[1] !== undefined && r[1] !== null);

  root.innerHTML = `
  <section class="detail-hero">
    <div class="hero-ic">${icon('user')}</div>
    <div class="flex wrap mb8"><span class="badge coral">${esc(p.turno || 'Sin turno')}</span><span class="badge gray">${esc(fmtDate(p.fecha))}</span>${p.cifrado ? `<span class="badge blue">${icon('lock')} Cifrado</span>` : ''}</div>
    <h1 style="padding-right:56px">${esc(p.alias)}</h1>
    <p class="lead">${esc(p.motivo || 'Sin motivo registrado')}${p.edad ? ` · ${esc(p.edad)} años` : ''}${p.sexo && p.sexo !== 'No especificado' ? ` · ${esc(p.sexo)}` : ''}</p>
  </section>

  ${svRows.length ? `
  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('activity')} Signos vitales</h2></div>
    <div class="grid grid-2">
      ${svRows.map(([label, val, unit]) => `<div class="stat"><div class="big-num" style="font-size:21px">${esc(val)}<span class="tiny faint" style="font-family:Poppins,sans-serif;font-weight:400;margin-left:4px">${unit}</span></div><div class="s-label">${esc(label)}</div></div>`).join('')}
    </div>
  </section>` : ''}

  ${p.notas ? `
  <section class="section">
    <div class="section-head"><h2 class="section-title">${icon('fileText')} Notas clínicas</h2></div>
    <div class="card"><p class="small" style="white-space:pre-wrap;color:var(--ink-soft)">${esc(p.notas)}</p></div>
  </section>` : ''}

  <div class="card inset mt16">
    <p class="tiny faint">Creado: ${esc(fmtDateTime(p.createdAt))}${p.updatedAt ? ' · Actualizado: ' + esc(fmtDateTime(p.updatedAt)) : ''}</p>
    <p class="tiny faint" style="margin-top:4px">Registro personal informativo. La información clínica oficial debe constar en el expediente institucional correspondiente.</p>
  </div>

  <div class="sticky-actions">
    <button class="btn danger" id="pt-del">${icon('trash')} Eliminar</button>
    <button class="btn primary" id="pt-edit">${icon('edit')} Editar</button>
  </div>`;

  root.querySelector('#pt-edit').addEventListener('click', () => go('/pacientes/editar/' + p.id));
  root.querySelector('#pt-del').addEventListener('click', async () => {
    const ok = await modal({ title:'¿Eliminar registro?', text:`Se eliminará el registro de “${esc(p.alias)}” de este dispositivo de forma permanente.`, confirmText:'Eliminar', danger:true, iconName:'trash' });
    if (!ok) return;
    try { await del('patients', p.id); toast('Registro eliminado', 'info'); go('/pacientes', true); }
    catch { toast('No se pudo eliminar', 'error'); }
  });
  LumiBus.react('read', 1800);
  scrollTop();
}

export async function renderEditor(root, ctx){
  const id = ctx.params.id;
  const editing = id && id !== 'nuevo';
  if (pinEnabled() && !isUnlocked()) {
    setTitle(editing ? 'Editar paciente' : 'Nuevo paciente', 'Registro protegido', { back:true, backTo:'/pacientes' });
    lockScreen(root, () => renderEditor(root, ctx));
    return;
  }
  root.innerHTML = loadingBlock();
  let existing = null;
  if (editing) {
    try { existing = await open(await get('patients', id)); } catch { existing = null; }
    if (!existing) {
      root.innerHTML = emptyState({ iconName:'users', title:'Registro no disponible', text:'No se encontró o no se pudo descifrar.', actionLabel:'Volver', actionId:'eb' });
      root.querySelector('#eb').addEventListener('click', () => go('/pacientes'));
      return;
    }
  }
  setTitle(editing ? 'Editar paciente' : 'Nuevo paciente', 'Solo datos mínimos necesarios', { back:true, backTo: editing ? '/pacientes/' + id : '/pacientes' });
  const d = existing || { alias:'', edad:'', sexo:'No especificado', turno:'Matutino', fecha:todayISO(), motivo:'', notas:'', sv:{} };
  const sv = d.sv || {};
  const svFields = [
    ['ta', 'Tensión arterial', 'mmHg', '120/80'], ['fc', 'Frecuencia cardiaca', 'lpm', '80'], ['fr', 'Frecuencia respiratoria', 'rpm', '18'],
    ['temp', 'Temperatura', '°C', '36.5'], ['spo2', 'Saturación O₂', '%', '98'], ['peso', 'Peso', 'kg', '70'], ['talla', 'Talla', 'cm', '170'], ['glucosa', 'Glucosa capilar', 'mg/dL', '100']
  ];

  root.innerHTML = `
  <div class="card">
    <div id="pt-form-error"></div>
    <form id="pt-form" novalidate autocomplete="off">
      <div class="field-row">
        <div class="field" style="flex:2">
          <label for="p-alias">Alias o iniciales *</label>
          <input class="input" id="p-alias" value="${esc(d.alias)}" placeholder="Ej. Cama 4 / J.R." maxlength="40">
        </div>
        <div class="field" style="flex:1">
          <label for="p-edad">Edad</label>
          <input class="input" id="p-edad" type="number" inputmode="numeric" min="0" max="120" value="${esc(d.edad)}" placeholder="años">
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="p-sexo">Sexo</label>
          <select class="input" id="p-sexo">${SEXOS.map(s => `<option ${s === d.sexo ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>
        </div>
        <div class="field">
          <label for="p-turno">Turno</label>
          <select class="input" id="p-turno">${TURNOS.map(t => `<option ${t === d.turno ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
        </div>
      </div>
      <div class="field-row">
        <div class="field">
          <label for="p-fecha">Fecha de atención *</label>
          <input class="input" id="p-fecha" type="date" value="${esc(d.fecha)}">
        </div>
      </div>
      <div class="field">
        <label for="p-motivo">Motivo de consulta o atención</label>
        <input class="input" id="p-motivo" value="${esc(d.motivo)}" placeholder="Ej. Control de presión arterial" maxlength="120">
      </div>

      <p class="eyebrow" style="color:var(--turquesa-600);margin:16px 0 8px">Signos vitales y antropometría</p>
      <div class="grid grid-2">
        ${svFields.map(([k, label, unit, ph]) => `
          <div class="field">
            <label for="p-sv-${k}">${esc(label)} <span class="hint">(${unit})</span></label>
            <input class="input" id="p-sv-${k}" type="text" inputmode="decimal" value="${esc(sv[k] ?? '')}" placeholder="${ph}">
          </div>`).join('')}
      </div>

      <div class="field">
        <label for="p-notas">Notas clínicas <span class="hint">(evita datos identificables innecesarios)</span></label>
        <textarea class="input" id="p-notas" placeholder="Observaciones, evolución, indicaciones generales…" style="min-height:110px">${esc(d.notas || '')}</textarea>
      </div>

      ${pinEnabled() ? `<div class="note info mb12">${icon('lock')}<span>Este registro se guardará cifrado con tu PIN.</span></div>` : `<div class="note warn mb12">${icon('shield')}<span>Sin PIN, los registros quedan guardados en el almacenamiento local del dispositivo sin cifrado adicional. Puedes activar el PIN en Mi espacio.</span></div>`}

      <div class="btn-row">
        <button type="button" class="btn ghost" id="p-cancel">Cancelar</button>
        <button type="submit" class="btn primary">${icon('save')} ${editing ? 'Guardar cambios' : 'Guardar registro'}</button>
      </div>
    </form>
  </div>`;

  const errBox = root.querySelector('#pt-form-error');
  root.querySelector('#p-cancel').addEventListener('click', () => go(editing ? '/pacientes/' + id : '/pacientes'));
  root.querySelector('#pt-form').addEventListener('submit', async e => {
    e.preventDefault();
    const val = s => root.querySelector(s).value.trim();
    const alias = val('#p-alias');
    errBox.innerHTML = '';
    if (alias.length < 2) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Escribe un alias o iniciales para identificar el registro.</span></div>`;
      root.querySelector('#p-alias').focus(); LumiBus.react('error', 1800); return;
    }
    if (!val('#p-fecha')) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>Indica la fecha de atención.</span></div>`;
      LumiBus.react('error', 1800); return;
    }
    const newSv = {};
    svFields.forEach(([k]) => { const v = val('#p-sv-' + k); if (v) newSv[k] = v; });
    const now = Date.now();
    const rec = {
      id: editing ? id : 'pt-' + now.toString(36) + Math.random().toString(36).slice(2, 6),
      alias, edad: val('#p-edad'), sexo: val('#p-sexo'), turno: val('#p-turno'), fecha: val('#p-fecha'),
      motivo: val('#p-motivo'), notas: val('#p-notas'), sv:newSv,
      createdAt: existing ? (existing.createdAt || now) : now, updatedAt: now
    };
    try {
      let toSave;
      if (pinEnabled()) {
        const sealed = await seal(rec);
        toSave = { ...sealed, cifrado:true };
        if (sealed.enc) toSave.cifrado = true;
      } else {
        toSave = { ...rec, cifrado:false };
      }
      await put('patients', toSave);
      toast(editing ? 'Registro actualizado' : 'Registro guardado');
      LumiBus.react('success', 2000);
      go('/pacientes/' + rec.id, true);
    } catch (err) {
      errBox.innerHTML = `<div class="note danger mb12">${icon('alert')}<span>No se pudo guardar el registro. ${err && err.message === 'locked' ? 'La sesión está bloqueada: vuelve a ingresar tu PIN.' : ''}</span></div>`;
      LumiBus.react('error', 1800);
    }
  });
  scrollTop();
}
