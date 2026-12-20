const KEY = 'lumi.settings.v1';
const RECENT_KEY = 'lumi.recent.v1';
const TIPS_KEY = 'lumi.tips.v1';

const DEFAULTS = {
  name:'',
  turno:'Matutino',
  theme:'auto',
  onboarded:false,
  pinEnabled:false,
  pinSalt:'',
  pinVerifier:'',
  pinFails:0,
  pinLockUntil:0,
  lastRoute:'/inicio',
  fontSize:'normal'
};

function read(key, fallback){
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch { return fallback; }
}
function write(key, value){
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

export function settings(){ return read(KEY, DEFAULTS); }
export function saveSettings(patch){
  const next = { ...settings(), ...patch };
  write(KEY, next);
  applyTheme();
  return next;
}
export function resetSettings(){
  try { localStorage.removeItem(KEY); } catch {}
  applyTheme();
}

export function systemDark(){
  return !!(globalThis.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
}
export function applyTheme(){
  const s = settings();
  const night = s.theme === 'night';
  const dark = night || s.theme === 'dark' || (s.theme === 'auto' && systemDark());
  document.documentElement.dataset.theme = night ? 'night' : (dark ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', night ? '#160B06' : (dark ? '#0E1A1D' : '#DDF5ED'));
}
export function toggleTheme(){
  const s = settings();
  const dark = document.documentElement.dataset.theme === 'dark';
  const next = dark ? 'light' : 'dark';
  saveSettings({ theme: next });
  return next;
}

export function getRecent(){
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
}
export function addRecent(item){
  const rows = getRecent().filter(r => !(r.type === item.type && r.id === item.id));
  rows.unshift({ ...item, at: Date.now() });
  write(RECENT_KEY, rows.slice(0, 8));
}
export function clearRecent(){ try { localStorage.removeItem(RECENT_KEY); } catch {} }

export function tipsSeen(){
  try { return JSON.parse(localStorage.getItem(TIPS_KEY) || '{}'); } catch { return {}; }
}
export function markTipSeen(route){
  const seen = tipsSeen();
  seen[route] = true;
  write(TIPS_KEY, seen);
}

export function greeting(){
  const h = new Date().getHours();
  if (h < 12) return 'Buenos días';
  if (h < 19) return 'Buenas tardes';
  return 'Buenas noches';
}
export function firstName(){
  const n = settings().name.trim();
  return n ? n.split(' ')[0] : '';
}
