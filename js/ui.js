import { icon } from './icons.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

export function el(html){
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function toast(text, type = 'ok'){
  const root = document.getElementById('toast-root');
  const ic = type === 'error' ? 'alert' : type === 'info' ? 'info' : 'checkCircle';
  const node = el(`<div class="toast">${icon(ic)}<span>${esc(text)}</span></div>`);
  root.appendChild(node);
  setTimeout(() => {
    node.classList.add('out');
    setTimeout(() => node.remove(), 260);
  }, 3000);
}

let openSheet = null;
export function sheet({ title = '', content = '', actions = '', onClose = null, className = '' } = {}){
  closeSheet();
  const overlay = el(`<div class="overlay">
    <div class="sheet ${className}" role="dialog" aria-modal="true" aria-label="${esc(title || 'Panel')}">
      <div class="sheet-grip"></div>
      ${title ? `<div class="sheet-head"><h2>${esc(title)}</h2><button class="icon-btn" data-close aria-label="Cerrar">${icon('x')}</button></div>` : ''}
      <div class="sheet-body">${content}</div>
      ${actions ? `<div class="sheet-actions mt16">${actions}</div>` : ''}
    </div>
  </div>`);
  document.getElementById('sheet-root').appendChild(overlay);
  const close = () => {
    overlay.style.animation = 'fadeIn .18s reverse both';
    setTimeout(() => { overlay.remove(); if (openSheet === close) openSheet = null; if (onClose) onClose(); }, 160);
  };
  openSheet = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  return { el:overlay.querySelector('.sheet'), close };
}
export function closeSheet(){
  if (openSheet) { try { openSheet(); } catch {} openSheet = null; }
}

export function modal({ title = '', text = '', confirmText = 'Aceptar', cancelText = 'Cancelar', danger = false, iconName = '' } = {}){
  return new Promise(resolve => {
    const wrap = el(`<div class="modal-wrap">
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        ${iconName ? `<div class="empty" style="padding:0 0 12px;border:0;background:none"><div class="e-ic" style="margin-bottom:8px">${icon(iconName)}</div></div>` : ''}
        <h2>${esc(title)}</h2>
        ${text ? `<p>${text}</p>` : ''}
        <div class="btn-row">
          <button class="btn ghost" data-cancel>${esc(cancelText)}</button>
          <button class="btn ${danger ? 'danger' : 'primary'}" data-ok>${esc(confirmText)}</button>
        </div>
      </div>
    </div>`);
    document.getElementById('modal-root').appendChild(wrap);
    const done = val => {
      wrap.style.animation = 'fadeIn .16s reverse both';
      setTimeout(() => wrap.remove(), 150);
      resolve(val);
    };
    wrap.querySelector('[data-ok]').onclick = () => done(true);
    wrap.querySelector('[data-cancel]').onclick = () => done(false);
    wrap.addEventListener('click', e => { if (e.target === wrap) done(false); });
  });
}

export function emptyState({ iconName = 'sparkles', title = 'Nada por aquí', text = '', actionLabel = '', actionId = '' } = {}){
  return `<div class="empty">
    <div class="e-ic">${icon(iconName)}</div>
    <h3>${esc(title)}</h3>
    ${text ? `<p>${esc(text)}</p>` : ''}
    ${actionLabel ? `<button class="btn primary sm" ${actionId ? `id="${actionId}"` : ''}>${esc(actionLabel)}</button>` : ''}
  </div>`;
}

export function errorState(text = 'No se pudo cargar la información.', actionLabel = 'Reintentar'){
  return `<div class="error-box">
    <h3>Algo salió mal</h3>
    <p>${esc(text)}</p>
    <button class="btn sm" data-retry>${esc(actionLabel)}</button>
  </div>`;
}

export function loadingBlock(){
  return `<div class="loading-block"><div class="spinner"></div><p class="center tiny faint">Cargando…</p></div>`;
}
export function skeletonList(n = 4){
  return Array.from({ length:n }, () => `<div class="skeleton sk-card"></div>`).join('');
}

export function fmtDate(ts){
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString('es-MX', { day:'2-digit', month:'short', year:'numeric' });
}
export function fmtDateTime(ts){
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString('es-MX', { day:'2-digit', month:'short' }) + ' · ' + d.toLocaleTimeString('es-MX', { hour:'2-digit', minute:'2-digit' });
}
export function todayISO(){
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function debounce(fn, ms = 220){
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

export function download(filename, content, mime = 'application/json'){
  if (globalThis.LumiNative && typeof globalThis.LumiNative.saveText === 'function' && typeof content === 'string') {
    try { globalThis.LumiNative.saveText(filename, mime, content); return; } catch {}
  }
  const blob = content instanceof Blob ? content : new Blob([content], { type:mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function copyText(text){
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

export async function shareText({ title = 'LUMI', text = '', url = '' } = {}){
  try {
    if (navigator.share) {
      await navigator.share({ title, text, ...(url ? { url } : {}) });
      return true;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return true;
  }
  if (globalThis.LumiNative && typeof globalThis.LumiNative.shareText === 'function') {
    try { globalThis.LumiNative.shareText(title, text + (url ? '\n' + url : '')); return true; } catch {}
  }
  return false;
}

export function fileToDataURL(file, max = 1200, quality = 0.82){
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagen no compatible.'));
      img.onload = () => {
        let { width, height } = img;
        const scale = Math.min(1, max / Math.max(width, height));
        width = Math.round(width * scale);
        height = Math.round(height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        try { resolve(canvas.toDataURL('image/jpeg', quality)); }
        catch (e) { reject(e); }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function initials(name){
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
}

export function scrollTop(){ window.scrollTo({ top:0, behavior:'smooth' }); }

export function kv(label, value){
  return `<div class="kv"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
}

export function bullets(items){
  return `<ul class="bullets">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
}

export function steps(items){
  return `<ol class="steps">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
}
