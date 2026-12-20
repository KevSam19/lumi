import { settings, saveSettings } from './store.js';

const enc = new TextEncoder();
const dec = new TextDecoder();
let sessionKey = null;
let idleTimer = null;
const IDLE_MS = 5 * 60 * 1000;
const MAX_FAILS = 5;
const LOCKOUT_MS = 60 * 1000;

function armAutoLock(){
  clearTimeout(idleTimer);
  if (!sessionKey) return;
  idleTimer = setTimeout(() => lock('inactividad'), IDLE_MS);
}
function noteActivity(){ if (sessionKey) armAutoLock(); }
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (document.hidden && sessionKey) lock('oculta'); });
  ['pointerdown','keydown','touchstart'].forEach(ev => document.addEventListener(ev, noteActivity, { passive:true }));
}
export function unlockWaitSeconds(){
  const until = settings().pinLockUntil || 0;
  return Math.max(0, Math.ceil((until - Date.now()) / 1000));
}

export function cryptoAvailable(){
  return !!(globalThis.crypto && crypto.subtle && crypto.getRandomValues);
}

function toB64(buf){
  const bytes = new Uint8Array(buf);
  let s = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(s);
}
function fromB64(str){
  const s = atob(str);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

async function deriveKey(pin, salt){
  const base = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name:'PBKDF2', salt, iterations:150000, hash:'SHA-256' },
    base,
    { name:'AES-GCM', length:256 },
    false,
    ['encrypt','decrypt']
  );
}

async function encryptWith(key, text){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, enc.encode(text));
  return { iv:toB64(iv), ct:toB64(ct) };
}
async function decryptWith(key, iv, ct){
  const plain = await crypto.subtle.decrypt({ name:'AES-GCM', iv:fromB64(iv) }, key, fromB64(ct));
  return dec.decode(plain);
}

export function pinEnabled(){
  const s = settings();
  return !!(s.pinEnabled && s.pinSalt && s.pinVerifier);
}
export function isUnlocked(){ return !!sessionKey; }

export async function setupPin(pin){
  if (!cryptoAvailable()) throw new Error('Este navegador no permite cifrado local seguro. Abre LUMI en HTTPS o localhost.');
  if (!/^\d{4,8}$/.test(pin)) throw new Error('El PIN debe tener entre 4 y 8 dígitos.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKey(pin, salt);
  const verifier = await encryptWith(key, 'lumi-vault-ok');
  saveSettings({ pinEnabled:true, pinSalt:toB64(salt), pinVerifier:JSON.stringify(verifier) });
  sessionKey = key;
  saveSettings({ pinFails:0, pinLockUntil:0 });
  armAutoLock();
  return true;
}

export async function unlock(pin){
  if (!pinEnabled()) return true;
  if (!cryptoAvailable()) return false;
  if (unlockWaitSeconds() > 0) return false;
  try {
    const s = settings();
    const key = await deriveKey(pin, fromB64(s.pinSalt));
    const v = JSON.parse(s.pinVerifier);
    const text = await decryptWith(key, v.iv, v.ct);
    if (text === 'lumi-vault-ok') {
      sessionKey = key;
      saveSettings({ pinFails:0, pinLockUntil:0 });
      armAutoLock();
      return true;
    }
    throw new Error('pin');
  } catch {
    const fails = (settings().pinFails || 0) + 1;
    if (fails >= MAX_FAILS) saveSettings({ pinFails:0, pinLockUntil:Date.now() + LOCKOUT_MS });
    else saveSettings({ pinFails:fails });
    return false;
  }
}

export function lock(reason = 'manual'){
  const was = !!sessionKey;
  sessionKey = null;
  clearTimeout(idleTimer);
  if (was && typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('lumi:locked', { detail:{ reason } }));
}

export async function disablePin(pin){
  if (!pinEnabled()) return true;
  const ok = await unlock(pin);
  if (!ok) return false;
  lock();
  saveSettings({ pinEnabled:false, pinSalt:'', pinVerifier:'', pinFails:0, pinLockUntil:0 });
  return true;
}

export async function seal(obj){
  if (!pinEnabled()) return obj;
  if (!sessionKey) throw new Error('locked');
  const { id, ...rest } = obj;
  const payload = await encryptWith(sessionKey, JSON.stringify(rest));
  return { id, enc:1, iv:payload.iv, ct:payload.ct, updatedAt:Date.now() };
}

export async function open(record){
  if (!record) return null;
  if (!record.enc) return record;
  if (!sessionKey) throw new Error('locked');
  const text = await decryptWith(sessionKey, record.iv, record.ct);
  return { ...JSON.parse(text), id:record.id };
}
