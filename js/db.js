const DB_NAME = 'lumi-db';
const DB_VERSION = 1;
const STORES = {
  patients: { keyPath:'id', indexes:[['fecha','fecha'],['alias','alias']] },
  procedures: { keyPath:'id', indexes:[['nombre','nombre']] },
  material: { keyPath:'id', indexes:[['nombre','nombre']] },
  favorites: { keyPath:'key' },
  notes: { keyPath:'id' }
};
const memory = {};
let dbPromise = null;

function memoryStore(name){
  if (!memory[name]) memory[name] = new Map();
  return memory[name];
}

export function dbReady(){
  if (!('indexedDB' in globalThis)) return Promise.resolve(false);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise(resolve => {
    let req;
    try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch { resolve(false); return; }
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const [name, cfg] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(name)) {
          const store = db.createObjectStore(name, { keyPath: cfg.keyPath });
          (cfg.indexes || []).forEach(([idx, path]) => store.createIndex(idx, path, { unique:false }));
        }
      }
    };
    req.onsuccess = () => resolve(true);
    req.onerror = () => resolve(false);
    req.onblocked = () => resolve(false);
  });
  return dbPromise;
}

function tx(name, mode, fn){
  return dbReady().then(ok => {
    if (!ok) return fn(null);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onsuccess = () => {
        const db = req.result;
        const t = db.transaction(name, mode);
        const store = t.objectStore(name);
        let result;
        try { result = fn(store); } catch (e) { reject(e); return; }
        t.oncomplete = () => { db.close(); resolve(result && result.__value !== undefined ? result.__value : result); };
        t.onerror = () => { db.close(); reject(t.error); };
      };
      req.onerror = () => reject(req.error);
    });
  });
}

export async function getAll(name){
  const ok = await dbReady();
  if (!ok) return [...memoryStore(name).values()];
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onsuccess = () => {
      const db = req.result;
      const t = db.transaction(name, 'readonly');
      const r = t.objectStore(name).getAll();
      r.onsuccess = () => { db.close(); resolve(r.result || []); };
      r.onerror = () => { db.close(); reject(r.error); };
    };
    req.onerror = () => reject(req.error);
  });
}

export async function get(name, id){
  const ok = await dbReady();
  if (!ok) return memoryStore(name).get(id) || null;
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onsuccess = () => {
      const db = req.result;
      const t = db.transaction(name, 'readonly');
      const r = t.objectStore(name).get(id);
      r.onsuccess = () => { db.close(); resolve(r.result || null); };
      r.onerror = () => { db.close(); reject(r.error); };
    };
    req.onerror = () => reject(req.error);
  });
}

export async function put(name, value){
  const ok = await dbReady();
  if (!ok) { memoryStore(name).set(value[STORES[name].keyPath], value); return value; }
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onsuccess = () => {
      const db = req.result;
      const t = db.transaction(name, 'readwrite');
      t.objectStore(name).put(value);
      t.oncomplete = () => { db.close(); resolve(value); };
      t.onerror = () => { db.close(); reject(t.error); };
    };
    req.onerror = () => reject(req.error);
  });
}

export async function del(name, id){
  const ok = await dbReady();
  if (!ok) { memoryStore(name).delete(id); return true; }
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onsuccess = () => {
      const db = req.result;
      const t = db.transaction(name, 'readwrite');
      t.objectStore(name).delete(id);
      t.oncomplete = () => { db.close(); resolve(true); };
      t.onerror = () => { db.close(); reject(t.error); };
    };
    req.onerror = () => reject(req.error);
  });
}

export async function clear(name){
  const ok = await dbReady();
  if (!ok) { memoryStore(name).clear(); return true; }
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onsuccess = () => {
      const db = req.result;
      const t = db.transaction(name, 'readwrite');
      t.objectStore(name).clear();
      t.oncomplete = () => { db.close(); resolve(true); };
      t.onerror = () => { db.close(); reject(t.error); };
    };
    req.onerror = () => reject(req.error);
  });
}

export async function count(name){
  const rows = await getAll(name);
  return rows.length;
}

export async function clearAll(){
  await Promise.all(Object.keys(STORES).map(n => clear(n)));
}
