import { getAll, put, del, get } from './db.js';
import { toast } from './ui.js';

let cache = null;

export async function favKeys(force = false){
  if (!cache || force) {
    const rows = await getAll('favorites');
    cache = new Set(rows.map(r => r.key));
  }
  return cache;
}
export async function isFav(key){
  const keys = await favKeys();
  return keys.has(key);
}
export async function toggleFav(meta){
  const keys = await favKeys();
  if (keys.has(meta.key)) {
    await del('favorites', meta.key);
    keys.delete(meta.key);
    return false;
  }
  await put('favorites', { ...meta, at:Date.now() });
  keys.add(meta.key);
  return true;
}
export async function listFavs(){
  const rows = await getAll('favorites');
  return rows.sort((a, b) => (b.at || 0) - (a.at || 0));
}
export async function removeFav(key){
  await del('favorites', key);
  if (cache) cache.delete(key);
}
export function clearFavCache(){ cache = null; }

export async function paintFavs(root, map){
  const keys = await favKeys();
  root.querySelectorAll('[data-fav]').forEach(b => {
    b.classList.toggle('on', keys.has(b.dataset.fav));
    b.setAttribute('aria-pressed', keys.has(b.dataset.fav) ? 'true' : 'false');
  });
  if (root.dataset.favWired) return;
  root.dataset.favWired = '1';
  root.addEventListener('click', async e => {
    const btn = e.target.closest('[data-fav]');
    if (!btn || !root.contains(btn)) return;
    e.preventDefault();
    e.stopPropagation();
    const key = btn.dataset.fav;
    const meta = map[key];
    if (!meta) return;
    try {
      const on = await toggleFav(meta);
      [...root.querySelectorAll('[data-fav]')].filter(b => b.dataset.fav === key).forEach(b => {
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      toast(on ? 'Guardado en Favoritos' : 'Quitado de Favoritos', on ? 'ok' : 'info');
    } catch { toast('No se pudo actualizar Favoritos', 'error'); }
  });
}
