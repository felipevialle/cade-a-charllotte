// Vinhetas da rádio (v5.10): frases que a família grava no próprio celular, na Área dos pais.
// A voz e o texto ficam só neste celular: o texto no progresso (state.vinhetas) e o áudio no IndexedDB, junto das fotos,
// com a chave "vin:<id>". Por isso as vinhetas vão na cópia do progresso, e nada disso vai para o GitHub.
// Na casa da vó, a Rádio Biricutico FM do tio Lucas toca uma delas de vez em quando.
import { putPhoto, getPhoto, delPhoto } from './store.js';

const MAX_MS = 12000;
const MAX_VIN = 12;
export const vinKey = (id) => `vin:${id}`;
const listOf = (state) => (Array.isArray(state.vinhetas) ? state.vinhetas.filter((v) => v && v.id) : []);
export const hasVinhetas = (state) => listOf(state).length > 0;

// ---------- tocar (na rádio) ----------
let last = null;
let audio = null;
// sorteia uma vinheta (sem repetir a última) e já busca o áudio: { text, ms, blob } ou null
export async function loadVinheta(state) {
  const all = listOf(state);
  if (!all.length) return null;
  const opts = all.length > 1 ? all.filter((v) => v.id !== last) : all;
  const v = opts[Math.floor(Math.random() * opts.length)];
  const blob = await getPhoto(vinKey(v.id));
  if (!blob) return null;
  last = v.id;
  return { text: v.text || 'Vinheta da família!', ms: v.ms || 4000, blob };
}
export function stopVinheta() {
  if (!audio) return;
  try { audio.pause(); } catch { /* */ }
  audio = null;
}
// toca a voz (só se o som do jogo estiver ligado)
export function playVinheta(v, soundOn) {
  stopVinheta();
  if (!soundOn || !v || !v.blob) return;
  const url = URL.createObjectURL(v.blob);
  const a = new Audio(url);
  audio = a;
  a.onended = () => { URL.revokeObjectURL(url); if (audio === a) audio = null; };
  a.play().catch(() => { URL.revokeObjectURL(url); });
}

// ---------- gravar (Área dos pais) ----------
const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
function pickMime() {
  const opts = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/ogg'];
  try { return opts.find((m) => MediaRecorder.isTypeSupported(m)) || ''; } catch { return ''; }
}

export function vinhetasHTML() {
  return `<div class="field">🎙️ Vinhetas da rádio <span class="small">(a rádio do tio Lucas toca na casa da vó; a voz fica só neste celular e vai na cópia do progresso)</span></div>
    <div class="vin-list" id="pp-vins"></div>
    <div class="vin-new">
      <input id="pp-vin-text" maxlength="90" placeholder="A frase (aparece escrita na faixa da rádio)"/>
      <div class="row vin-row">
        <button class="big-btn red" id="pp-vin-rec">🎙️ Gravar</button>
        <button class="big-btn grey" id="pp-vin-play" disabled>▶️ Ouvir</button>
        <button class="big-btn green" id="pp-vin-save" disabled>💾 Guardar</button>
      </div>
      <p class="small" id="pp-vin-msg">${canRecord() ? 'Escreva a frase, toque em Gravar, fale e toque em Parar (até 12 segundos).' : 'Este navegador não deixa gravar áudio.'}</p>
    </div>`;
}

// liga os botões. ctx: { state, save, play, esc }
export function wireVinhetas(root, ctx) {
  const { state, save, play, esc } = ctx;
  const $ = (s) => root.querySelector(s);
  const listEl = $('#pp-vins');
  const textEl = $('#pp-vin-text');
  const recBtn = $('#pp-vin-rec');
  const playBtn = $('#pp-vin-play');
  const saveBtn = $('#pp-vin-save');
  const msg = $('#pp-vin-msg');
  if (!listEl || !recBtn) return;
  let rec = null;
  let stream = null;
  let chunks = [];
  let t0 = 0;
  let timer = 0;
  let take = null; // { blob, ms }

  function renderList() {
    const all = listOf(state);
    listEl.innerHTML = all.length
      ? all.map((v) => `<div class="vin-item"><span>“${esc(v.text || 'Vinheta da família!')}”</span><button class="vin-mini" data-vplay="${esc(v.id)}" aria-label="Ouvir">▶️</button><button class="vin-mini" data-vdel="${esc(v.id)}" aria-label="Apagar">🗑️</button></div>`).join('')
      : '<p class="small">Ainda não tem vinheta gravada.</p>';
    listEl.querySelectorAll('[data-vplay]').forEach((b) => b.addEventListener('click', async () => {
      const blob = await getPhoto(vinKey(b.dataset.vplay));
      if (blob) playVinheta({ blob }, true);
      else msg.textContent = '😢 Não achei o áudio dessa vinheta neste celular.';
    }));
    listEl.querySelectorAll('[data-vdel]').forEach((b) => b.addEventListener('click', async () => {
      if (!confirm('Apagar esta vinheta?')) return;
      const id = b.dataset.vdel;
      state.vinhetas = listOf(state).filter((v) => v.id !== id);
      save();
      await delPhoto(vinKey(id));
      play('tap');
      renderList();
    }));
  }

  function stopTracks() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  function stopRec() {
    clearInterval(timer);
    if (rec && rec.state !== 'inactive') rec.stop();
  }
  async function startRec() {
    if (!canRecord()) { msg.textContent = 'Este navegador não deixa gravar áudio.'; return; }
    if (listOf(state).length >= MAX_VIN) { msg.textContent = `Já tem ${MAX_VIN} vinhetas. Apague uma para gravar outra.`; return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      msg.textContent = '😢 O celular não deixou usar o microfone. Libere o microfone para este site nas permissões do navegador.';
      return;
    }
    const mime = pickMime();
    try { rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); } catch { rec = new MediaRecorder(stream); }
    chunks = [];
    take = null;
    rec.ondataavailable = (ev) => { if (ev.data && ev.data.size) chunks.push(ev.data); };
    rec.onstop = () => {
      stopTracks();
      const ms = Date.now() - t0;
      const blob = new Blob(chunks, { type: (rec && rec.mimeType) || mime || 'audio/webm' });
      rec = null;
      recBtn.textContent = '🎙️ Gravar de novo';
      recBtn.classList.remove('vin-on');
      if (!blob.size || ms < 400) { msg.textContent = 'Ficou curtinho demais. Tente de novo!'; return; }
      take = { blob, ms };
      playBtn.disabled = false;
      saveBtn.disabled = false;
      msg.textContent = `Gravou ${Math.max(1, Math.round(ms / 1000))} s. Ouça e, se ficou bom, toque em Guardar.`;
    };
    t0 = Date.now();
    rec.start();
    recBtn.textContent = '⏹️ Parar';
    recBtn.classList.add('vin-on');
    playBtn.disabled = true;
    saveBtn.disabled = true;
    msg.textContent = 'Gravando... 0 s';
    timer = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000);
      msg.textContent = `Gravando... ${s} s`;
      if (Date.now() - t0 >= MAX_MS) stopRec();
    }, 250);
  }

  recBtn.addEventListener('click', () => { if (rec) stopRec(); else startRec(); });
  playBtn.addEventListener('click', () => { if (take) playVinheta({ blob: take.blob }, true); });
  saveBtn.addEventListener('click', async () => {
    if (!take) return;
    const id = Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    const text = textEl.value.trim().slice(0, 90);
    await putPhoto(vinKey(id), take.blob);
    state.vinhetas = [...listOf(state), { id, text, ms: take.ms }];
    save();
    play('sparkle');
    take = null;
    textEl.value = '';
    playBtn.disabled = true;
    saveBtn.disabled = true;
    recBtn.textContent = '🎙️ Gravar';
    msg.textContent = '✅ Vinheta guardada! Ela vai tocar na rádio do tio Lucas.';
    renderList();
  });
  renderList();
  // se fecharem a Área dos pais no meio da gravação, o microfone desliga
  return () => { stopRec(); stopTracks(); stopVinheta(); };
}
