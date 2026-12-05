// Cópia do progresso (v5.7): um arquivo só com tudo — dias, chaves, medalhas, avatar, desenhos e fotos.
// Serve para trocar de celular ou para quando alguém limpa os dados do navegador.
import { saveState, allPhotos, putPhoto, clearPhotos } from './store.js';

const KIND = 'cade-a-charllotte';

function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = reject;
    fr.readAsDataURL(blob);
  });
}

async function dataURLToBlob(url) {
  const res = await fetch(url);
  return res.blob();
}

const pad = (n) => String(n).padStart(2, '0');

// as vinhetas da rádio (v5.10) vão junto das fotos, com a chave "vin:<id>"
const isAudio = (k) => String(k).startsWith('vin:');

// monta e baixa o arquivo; devolve { photos, audios, bytes }
export async function exportBackup(state, version) {
  const photos = {};
  for (const [k, b] of await allPhotos()) photos[k] = await blobToDataURL(b);
  const audios = Object.keys(photos).filter(isAudio).length;
  const data = { kind: KIND, version, savedAt: new Date().toISOString(), state, photos };
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const d = new Date();
  const name = `charllotte-copia-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 8000);
  return { photos: Object.keys(photos).length - audios, audios, bytes: blob.size, name };
}

// lê o arquivo escolhido e devolve um resumo (ainda não troca nada)
export async function readBackup(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('Esse arquivo não é uma cópia do jogo.');
  }
  if (!data || data.kind !== KIND || !data.state || typeof data.state !== 'object') throw new Error('Esse arquivo não é uma cópia do jogo.');
  const s = data.state;
  return {
    data,
    savedAt: data.savedAt ? new Date(data.savedAt) : null,
    version: data.version || '?',
    found: Object.keys(s.found || {}).length,
    photos: Object.keys(data.photos || {}).filter((k) => !isAudio(k)).length,
    name: s.name || '',
  };
}

// troca TUDO deste celular pelo que está na cópia
export async function applyBackup(data) {
  await clearPhotos();
  for (const [k, url] of Object.entries(data.photos || {})) {
    try { await putPhoto(k, await dataURLToBlob(url)); } catch { /* foto estragada: segue */ }
  }
  saveState(data.state);
}
