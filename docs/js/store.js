// Progresso (localStorage) + fotos (IndexedDB).
const KEY = 'charllotte-v1';

const DEFAULTS = () => ({
  name: '', found: {}, sound: true, unlockAll: false, introSeen: false,
  stk: {}, mess: {}, messDone: {}, santa: { text: '', sent: false }, santaReply: '',
  keyFound: {}, opened: {}, pick: {}, messPick: {}, keySpot: {},
  nov: {}, pumpkinKey: false, jackPhotos: [],
  avatar: null, avatarMade: false, objPos: {},
});

export function loadState() {
  try {
    return { ...DEFAULTS(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return DEFAULTS();
  }
}

export function saveState(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* armazenamento indisponível */ }
}

export function clearState() {
  try { localStorage.removeItem(KEY); } catch { /* */ }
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
  await tx('readwrite', (s) => s && s.put(blob, key));
}

export async function getPhoto(key) {
  const v = await tx('readonly', (s) => s && s.get(key));
  return v || memory.get(key) || null;
}

export async function clearPhotos() {
  memory.clear();
  await tx('readwrite', (s) => s && s.clear());
}

export async function askPersistence() {
  try {
    if (navigator.storage && navigator.storage.persist) await navigator.storage.persist();
  } catch { /* */ }
}
