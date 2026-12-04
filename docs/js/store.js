// Progresso (localStorage) + fotos (IndexedDB).
// Modo dev (para os pais testarem): usa um progresso de teste separado ('charllotte-dev'), que começa como cópia do de verdade.
// Nada do teste vai para o progresso da criança: as fotos novas ficam só na memória e "apagar" só apaga o teste.
const REAL_KEY = 'charllotte-v1';
const DEV_KEY = 'charllotte-dev';
const DEV_FLAG = 'charllotte-dev-on';
export const DEV_MODE = (() => {
  try { return new URLSearchParams(location.search).has('dev') || localStorage.getItem(DEV_FLAG) === '1'; } catch { return false; }
})();
const KEY = DEV_MODE ? DEV_KEY : REAL_KEY;
// o teste começa como uma cópia do progresso de verdade, com tudo liberado
function copyRealToDev() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(REAL_KEY) || '{}'); } catch { s = {}; }
  s.unlockAll = true;
  localStorage.setItem(DEV_KEY, JSON.stringify(s));
}
export function enterDev() {
  try { copyRealToDev(); localStorage.setItem(DEV_FLAG, '1'); return true; } catch { return false; }
}
export function exitDev() {
  try { localStorage.removeItem(DEV_FLAG); localStorage.removeItem(DEV_KEY); } catch { /* */ }
}

const DEFAULTS = () => ({
  name: '', found: {}, sound: true, unlockAll: false, introSeen: false,
  stk: {}, mess: {}, messDone: {}, santa: { text: '', sent: false }, santaReply: '',
  keyFound: {}, opened: {}, pick: {}, messPick: {}, keySpot: {},
  nov: {}, pumpkinKey: false, jackPhotos: [],
  avatar: null, avatarMade: false, objPos: {},
});

export function loadState() {
  try {
    if (DEV_MODE && !localStorage.getItem(DEV_KEY)) copyRealToDev();
    return { ...DEFAULTS(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return DEFAULTS();
  }
}

export function saveState(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* armazenamento indisponível */ }
}

export function clearState() {
  // no modo dev, "apagar" deixa o teste zerado (como um celular novo); o progresso de verdade continua guardado
  try { if (DEV_MODE) localStorage.setItem(DEV_KEY, '{}'); else localStorage.removeItem(KEY); } catch { /* */ }
}

// ---- fotos ----
const memory = new Map(); // reserva caso o IndexedDB não funcione
let dbPromise = null;

function db() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open('charllotte', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('photos');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }
  return dbPromise;
}

function tx(mode, fn) {
  return db().then((d) => new Promise((resolve) => {
    if (!d) return resolve(fn(null));
    try {
      const t = d.transaction('photos', mode);
      const store = t.objectStore('photos');
      const req = fn(store);
      t.oncomplete = () => resolve(req && 'result' in req ? req.result : undefined);
      t.onerror = () => resolve(undefined);
    } catch { resolve(fn(null)); }
  }));
}

export async function putPhoto(key, blob) {
  memory.set(key, blob);
  if (DEV_MODE) return;
  await tx('readwrite', (s) => s && s.put(blob, key));
}

export async function getPhoto(key) {
  if (DEV_MODE && memory.has(key)) return memory.get(key);
  const v = await tx('readonly', (s) => s && s.get(key));
  return v || memory.get(key) || null;
}

export async function delPhoto(key) {
  memory.delete(key);
  if (DEV_MODE) return;
  await tx('readwrite', (s) => s && s.delete(key));
}

// todas as fotos guardadas: [[chave, blob], ...] (para a cópia do progresso)
export async function allPhotos() {
  const keys = (await tx('readonly', (s) => s && s.getAllKeys())) || [];
  const all = new Set([...keys, ...memory.keys()]);
  const out = [];
  for (const k of all) {
    const b = await getPhoto(k);
    if (b) out.push([k, b]);
  }
  return out;
}

export async function clearPhotos() {
  memory.clear();
  if (DEV_MODE) return;
  await tx('readwrite', (s) => s && s.clear());
}

export async function askPersistence() {
  try {
    if (navigator.storage && navigator.storage.persist) await navigator.storage.persist();
  } catch { /* */ }
}
