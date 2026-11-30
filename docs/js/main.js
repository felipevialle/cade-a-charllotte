import { houseSVG, trailSVG, ROOMS, RW, RH } from './art.js';
import { charllotte } from './charllotte.js';
import { HIDEOUTS, TOTAL_DAYS, season, dayLabel, dayShort, dayTitle, GREETINGS } from './days.js';
import { play, unlockAudio, setMuted, sfx } from './audio.js';
import { loadState, saveState, clearState, putPhoto, getPhoto, clearPhotos, askPersistence } from './store.js';
import { renderRegion, composePolaroid, downloadPhoto, sharePhoto, canShareFiles } from './photo.js';

const $ = (s) => document.querySelector(s);
const state = loadState();
setMuted(!state.sound);
let S = season();

const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');

// ---------------- util ----------------
const save = () => saveState(state);
const keyOf = (d) => `${S.year}-${d}`;
const isFound = (d) => !!state.found[keyOf(d)];
const foundCount = () => HIDEOUTS.reduce((n, _, d) => n + (isFound(d) ? 1 : 0), 0);
const nome = () => state.name || 'amiguinho';
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function available(d) {
  if (state.unlockAll || DEBUG) return true;
  if (S.state === 'active') return d <= S.today;
  if (S.state === 'over') return true;
  return false;
}

function vibrate(ms) {
  try { navigator.vibrate && navigator.vibrate(ms); } catch { /* */ }
}

function show(id) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.toggle('hidden', el.id !== id));
}

let toastTimer = 0;
function toast(msg, ms = 2600) {
  const t = $('#toast');
  t.innerHTML = msg;
  t.classList.remove('hidden');
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

// ---------------- modal ----------------
let modalResolve = null;
function openModal(html, cls = '') {
  const m = $('#modal');
  const card = $('#modal-card');
  card.className = `modal-card ${cls}`;
  card.innerHTML = html;
  m.classList.remove('hidden');
  requestAnimationFrame(() => m.classList.add('show'));
  return new Promise((resolve) => {
    modalResolve = resolve;
    card.querySelectorAll('[data-answer]').forEach((b) =>
      b.addEventListener('click', () => {
        play('tap');
        closeModal(b.dataset.answer);
      }));
  });
}
function closeModal(answer) {
  const m = $('#modal');
  m.classList.remove('show');
  m.classList.add('hidden');
  const r = modalResolve;
  modalResolve = null;
  if (r) r(answer);
}

const miniFace = () => `<svg class="mini-face" viewBox="-60 -175 120 120" aria-hidden="true">${charllotte({ arms: 'none', legs: 'none', eyes: 'happy', mouth: 'open', body: false })}</svg>`;

function letterHTML({ title, greet, body, sign = true, button = 'Vou te achar!' }) {
  return `<div class="letter">
    <div class="letter-stripe"></div>
    ${miniFace()}
    <div class="letter-title">${title}</div>
    ${greet ? `<p class="letter-greet">${esc(greet)}</p>` : ''}
    <div class="letter-body">${body}</div>
    ${sign ? '<p class="letter-sign">Beijinhos,<br>Charllotte</p>' : ''}
    <button class="big-btn red" data-answer="ok">${button}</button>
  </div>`;
}

function showLetter(d) {
  play('page');
  const greet = GREETINGS[d % GREETINGS.length].replace('{nome}', nome());
  return openModal(letterHTML({
    title: `✉️ Bilhete · ${dayLabel(d)}`,
    greet,
    body: `<p>${esc(HIDEOUTS[d].letter)}</p>`,
  }), 'paper');
}

function showIntro() {
  play('jingle');
  return openModal(letterHTML({
    title: '✉️ Carta do Polo Norte',
    greet: `Oi, ${nome()}!`,
    body: `<p>Eu sou a <b>Charllotte</b>, uma elfa do Papai Noel!</p>
      <p>Vim do Polo Norte para passar o mês do Natal com você.</p>
      <p>Toda manhã eu vou me esconder num lugar diferente da casa e deixar um bilhete com uma pista.</p>
      <p>Me encontre, tire uma foto bem bonita e vamos montar juntos o nosso <b>álbum de Natal</b>!</p>`,
    button: 'Vamos lá!',
  }), 'paper');
}

function showGoodbye() {
  play('found');
  return openModal(letterHTML({
    title: '✉️ Carta de despedida',
    greet: `Feliz Natal, ${nome()}!`,
    body: `<p>Que mês mais divertido! Você me achou <b>${foundCount()}</b> ${foundCount() === 1 ? 'vez' : 'vezes'} e o nosso álbum ficou lindo.</p>
      <p>Hoje à noite eu volto para o Polo Norte para contar ao Papai Noel como você foi especial.</p>
      <p>Guarde o nosso álbum com carinho. No dia <b>30 de novembro</b> do ano que vem, eu volto!</p>`,
    button: 'Até o ano que vem! ❤️',
  }), 'paper');
}

async function ensureName() {
  if (state.name) return;
  const html = `<div class="ask-name">
    ${miniFace()}
    <h2>Oi! Como você se chama?</h2>
    <input id="name-input" maxlength="16" autocomplete="off" placeholder="Seu nome" />
    <button class="big-btn red" id="name-ok" disabled>Pronto!</button>
  </div>`;
  const p = openModal(html, 'paper');
  const input = $('#name-input');
  const ok = $('#name-ok');
  input.addEventListener('input', () => { ok.disabled = !input.value.trim(); });
  const submit = () => {
    const v = input.value.trim();
    if (!v) return;
    state.name = v.charAt(0).toUpperCase() + v.slice(1);
    save();
    play('tap');
    closeModal('ok');
  };
  ok.addEventListener('click', submit);
  input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') submit(); });
  setTimeout(() => input.focus(), 250);
  await p;
}

// ---------------- HOME ----------------
function renderHome() {
  S = season();
  const st = $('#home-status');
  const btn = $('#btn-play');
  const extra = [];
  btn.classList.remove('hidden');
  if (S.state === 'active') {
    const d = S.today;
    if (isFound(d)) {
      st.innerHTML = `<b>${dayTitle(d)} · ${dayLabel(d)}</b><br>Você já me achou hoje! ⭐ Amanhã de manhã eu me escondo de novo.`;
      btn.textContent = 'Brincar na casa';
    } else {
      st.innerHTML = `<b>${dayTitle(d)} · ${dayLabel(d)}</b><br>${d === 0 ? 'A Charllotte chegou! Vamos procurar?' : 'Onde será que ela se escondeu hoje?'}`;
      btn.textContent = 'Procurar a Charllotte!';
    }
    const late = HIDEOUTS.filter((_, i) => i < d && !isFound(i)).length;
    if (late) extra.push(`Tem ${late} ${late === 1 ? 'esconderijo atrasado' : 'esconderijos atrasados'} no álbum!`);
  } else if (S.state === 'before') {
    st.innerHTML = `A Charllotte chega no dia <b>30 de novembro</b>!<br>Faltam ${S.daysLeft} ${S.daysLeft === 1 ? 'dia' : 'dias'}.`;
    if (state.unlockAll || DEBUG) btn.textContent = 'Testar (modo pais)';
    else btn.classList.add('hidden');
  } else {
    st.innerHTML = 'A Charllotte voltou para o Polo Norte.<br>Até <b>30 de novembro</b>! ❤️';
    btn.classList.add('hidden');
  }
  if (state.unlockAll) extra.push('🔓 Modo de teste ligado');
  $('#home-extra').innerHTML = extra.map(esc).join('<br>');
  $('#album-count').textContent = `${foundCount()}/${TOTAL_DAYS}`;
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔇';
  show('home');
}

$('#btn-play').addEventListener('click', () => {
  play('tap');
  const d = S.state === 'active' ? S.today : 0;
  startDay(d);
});
$('#btn-album').addEventListener('click', () => { play('tap'); renderAlbum(); });
$('#btn-sound').addEventListener('click', () => {
  state.sound = !state.sound;
  setMuted(!state.sound);
  save();
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔇';
  play('tap');
});

const HERO_LINES = ['Oi! Vamos brincar?', 'Hihihi!', 'Eu adoro o Natal!', 'Será que você me acha hoje?', 'Psiu! É segredo!', 'Plim plim!'];
$('#home-hero').addEventListener('click', () => {
  play('boing');
  const hero = $('#home-hero');
  hero.classList.remove('jump');
  void hero.offsetWidth;
  hero.classList.add('jump');
  toast(HERO_LINES[Math.floor(Math.random() * HERO_LINES.length)], 1600);
});

// portão dos pais: tocar 5x no título
let logoTaps = [];
$('#logo').addEventListener('click', () => {
  const now = Date.now();
  logoTaps = logoTaps.filter((t) => now - t < 3000).concat(now);
  if (logoTaps.length >= 5) {
    logoTaps = [];
    parentGate();
  }
});

async function parentGate() {
  const p = openModal(`<div class="parent">
    <h2>Área dos pais</h2>
    <p>Quanto é <b>7 × 8 + 6</b>?</p>
    <input id="gate-input" inputmode="numeric" autocomplete="off" />
    <div class="row"><button class="big-btn grey" data-answer="no">Cancelar</button><button class="big-btn red" id="gate-ok">Entrar</button></div>
  </div>`);
  $('#gate-ok').addEventListener('click', () => closeModal($('#gate-input').value.trim() === '62' ? 'yes' : 'wrong'));
  const a = await p;
  if (a === 'yes') parentPanel();
  else if (a === 'wrong') toast('Resposta errada!');
}

async function parentPanel() {
  const p = openModal(`<div class="parent">
    <h2>Área dos pais</h2>
    <label class="field">Nome da criança<input id="pp-name" maxlength="16" value="${esc(state.name)}"/></label>
    <label class="check"><input type="checkbox" id="pp-unlock" ${state.unlockAll ? 'checked' : ''}/> Liberar todos os dias (para testar)</label>
    <p class="small">Fotos guardadas: ${foundCount()}/${TOTAL_DAYS}. Elas ficam só neste celular — use “Salvar no celular” no álbum para guardar uma cópia na galeria.</p>
    <p class="small">Para instalar: no Chrome, toque em ⋮ → <b>Adicionar à tela inicial</b>.</p>
    <button class="big-btn grey" id="pp-reset">Apagar fotos e progresso</button>
    <button class="big-btn red" data-answer="ok">Fechar</button>
  </div>`);
  $('#pp-reset').addEventListener('click', async () => {
    if (!confirm('Apagar TODAS as fotos e o progresso? Não dá para desfazer.')) return;
    await clearPhotos();
    clearState();
    location.reload();
  });
  await p;
  const n = $('#pp-name');
  state.name = n ? n.value.trim() : state.name;
  state.unlockAll = !!($('#pp-unlock') && $('#pp-unlock').checked);
  save();
  renderHome();
}

// ---------------- GAME ----------------
const svg = $('#scene');
const stage = $('#stage');
const G = { day: 0, room: 0, found: false, camera: false, hint: 0, thermo: false, busy: false, zoom: 1, hintTimer: 0 };
let vb = { x: 0, y: 0, w: RW, h: RH };
let anim = 0;

function buildRoombar() {
  $('#roombar').innerHTML = ROOMS.map((r, i) =>
    `<button class="room-btn" data-room="${i}"><span class="ri">${r.icon}</span><span class="rn">${r.name}</span></button>`).join('');
  $('#roombar').querySelectorAll('.room-btn').forEach((b) =>
    b.addEventListener('click', () => { play('tap'); goRoom(+b.dataset.room); }));
}

function updateRoombar() {
  $('#roombar').querySelectorAll('.room-btn').forEach((b) => b.classList.toggle('active', +b.dataset.room === G.room));
  $('#arrow-left').classList.toggle('hidden', G.room === 0 || G.camera);
  $('#arrow-right').classList.toggle('hidden', G.room === ROOMS.length - 1 || G.camera);
}

function stageSize() {
  const r = stage.getBoundingClientRect();
  return { W: Math.max(1, r.width), H: Math.max(1, r.height) };
}

function roomView(i) {
  const { W, H } = stageSize();
  const ppu = Math.min(W / RW, H / RH);
  const w = W / ppu;
  const h = H / ppu;
  return { x: i * RW - (w - RW) / 2, y: -(h - RH) / 2, w, h };
}

function setVB(v) {
  vb = v;
  svg.setAttribute('viewBox', `${v.x.toFixed(2)} ${v.y.toFixed(2)} ${v.w.toFixed(2)} ${v.h.toFixed(2)}`);
}

function animateVB(to, ms = 420) {
  cancelAnimationFrame(anim);
  const from = { ...vb };
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    const q = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    setVB({ x: from.x + (to.x - from.x) * q, y: from.y + (to.y - from.y) * q, w: from.w + (to.w - from.w) * q, h: from.h + (to.h - from.h) * q });
    if (k < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

function goRoom(i, animate = true) {
  const n = Math.max(0, Math.min(ROOMS.length - 1, i));
  if (n !== G.room) clearSpeech();
  G.room = n;
  const v = roomView(n);
  if (animate) animateVB(v); else setVB(v);
  updateRoombar();
}

function buildScene(d) {
  const h = HIDEOUTS[d];
  svg.innerHTML = houseSVG();
  const room = svg.querySelector(`[data-room="${h.room}"]`);
  const slotEl = room.querySelector(`[data-slot="${h.slot}"]`);
  slotEl.innerHTML = (h.back || '') +
    `<g class="charllotte" transform="translate(${h.x} ${h.y}) rotate(${h.r || 0}) scale(${h.s})">${charllotte(h.pose)}</g>` +
    (h.after || '');
  if (h.front) room.querySelector(`[data-slot="${h.front.slot}"]`).innerHTML = h.front.svg;
  (h.open || []).forEach((n) => { const el = room.querySelector(`[data-ctr="${n}"]`); if (el) el.classList.add('open'); });
  room.querySelector('.trail').innerHTML = trailSVG(d, h.x);
  if (DEBUG && params.has('open')) svg.querySelectorAll('.ctr').forEach((el) => el.classList.add('open'));
  if (DEBUG && params.has('all')) {
    HIDEOUTS.forEach((o, i) => {
      if (i === d) return;
      const rm = svg.querySelector(`[data-room="${o.room}"]`);
      rm.querySelector(`[data-slot="${o.slot}"]`).innerHTML = (o.back || '') +
        `<g transform="translate(${o.x} ${o.y}) rotate(${o.r || 0}) scale(${o.s})">${charllotte(o.pose)}</g>` + (o.after || '');
      if (o.front) rm.querySelector(`[data-slot="${o.front.slot}"]`).innerHTML = o.front.svg;
    });
  }
}

async function startDay(d) {
  unlockAudio();
  if (!available(d)) {
    play('locked');
    toast(`Ainda não! Volte no dia ${dayShort(d)} 😉`);
    return;
  }
  await ensureName();
  askPersistence();
  if (!state.introSeen) {
    await showIntro();
    state.introSeen = true;
    save();
  }
  const already = isFound(d);
  if (!already) await showLetter(d);
  enterGame(d, already);
}

function enterGame(d, already) {
  Object.assign(G, { day: d, found: already, camera: false, hint: 0, thermo: false, busy: false, zoom: 1 });
  $('#day-chip').textContent = `${dayTitle(d)} · ${dayShort(d)}`;
  $('#game').classList.remove('camera-mode');
  $('#btn-hint').classList.toggle('hidden', already);
  $('#btn-hint').classList.remove('pulse');
  $('#btn-camera').classList.toggle('hidden', !already);
  $('#btn-camera').textContent = already ? '📸 Tirar outra foto' : '📸 Tirar a foto!';
  $('#roombar').querySelectorAll('.room-btn').forEach((b) => b.classList.remove('hinted'));
  clearSpeech();
  show('game');
  buildScene(d);
  G.room = DEBUG && params.has('room') ? +params.get('room') : 0;
  goRoom(G.room, false);
  requestAnimationFrame(() => goRoom(G.room, false));
  if (already) svg.querySelector('.charllotte').classList.add('found');
  clearTimeout(G.hintTimer);
  if (!already) G.hintTimer = setTimeout(() => { if (!G.found) $('#btn-hint').classList.add('pulse'); }, 50000);
}

$('#btn-back').addEventListener('click', () => {
  play('tap');
  if (G.camera) return exitCamera();
  clearTimeout(G.hintTimer);
  renderHome();
});
$('#btn-letter').addEventListener('click', () => showLetter(G.day));
$('#btn-hint').addEventListener('click', async () => {
  play('tap');
  $('#btn-hint').classList.remove('pulse');
  const h = HIDEOUTS[G.day];
  if (G.hint === 0) {
    G.hint = 1;
    $('#roombar').querySelector(`[data-room="${h.room}"]`).classList.add('hinted');
    await openModal(`<div class="hint-card"><div class="hint-icon">💡</div><h2>Dica</h2><p>Estou <b>${ROOMS[h.room].prep}</b>!</p>
      <p class="small">Lembre: às vezes eu me escondo <b>dentro</b> das coisas. Toque nos móveis para abrir!</p>
      <button class="big-btn red" data-answer="ok">Entendi!</button></div>`);
  } else {
    G.hint = 2;
    G.thermo = true;
    await openModal(`<div class="hint-card"><div class="hint-icon">🌡️</div><h2>Termômetro mágico</h2>
      <p>Agora toque nos lugares da casa. Quanto mais <b>quente</b>, mais perto de mim você está!</p>
      <button class="big-btn red" data-answer="ok">Bora!</button></div>`);
  }
});
$('#arrow-left').addEventListener('click', () => { play('tap'); goRoom(G.room - 1); });
$('#arrow-right').addEventListener('click', () => { play('tap'); goRoom(G.room + 1); });

// ---- toque e arraste ----
let ptr = null;
stage.addEventListener('pointerdown', (ev) => {
  if (ev.target.closest('button')) return;
  unlockAudio();
  ptr = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, target: ev.target, vb: { ...vb }, moved: false };
  if (G.camera) { try { stage.setPointerCapture(ev.pointerId); } catch { /* */ } }
});
stage.addEventListener('pointermove', (ev) => {
  if (!ptr || ev.pointerId !== ptr.id) return;
  const dx = ev.clientX - ptr.x;
  const dy = ev.clientY - ptr.y;
  if (Math.hypot(dx, dy) > 10) ptr.moved = true;
  if (G.camera) {
    const ppu = stageSize().W / vb.w;
    setVB(clampCam({ ...ptr.vb, x: ptr.vb.x - dx / ppu, y: ptr.vb.y - dy / ppu }));
  }
});
stage.addEventListener('pointerup', (ev) => {
  if (!ptr || ev.pointerId !== ptr.id) return;
  const p = ptr;
  ptr = null;
  if (G.camera) return;
  const dx = ev.clientX - p.x;
  const dy = ev.clientY - p.y;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    goRoom(G.room + (dx < 0 ? 1 : -1));
    return;
  }
  if (!p.moved) handleTap(p.target, ev.clientX, ev.clientY);
});
stage.addEventListener('pointercancel', () => { ptr = null; });

function boing(el) {
  el.classList.remove('boing');
  void el.getBoundingClientRect();
  el.classList.add('boing');
  setTimeout(() => el.classList.remove('boing'), 600);
}

function handleTap(target, cx, cy) {
  if (!target || !target.closest) return;
  if (target.closest('.charllotte')) return onFound(cx, cy);
  const box = target.closest('.ctr');
  if (box) {
    if (G.found && box.classList.contains('open') && box.querySelector('.charllotte')) {
      boing(box);
      play('boing');
      return;
    }
    const open = box.classList.toggle('open');
    play(open ? 'open' : 'close');
    if (open && box.querySelector('.charllotte')) vibrate(25);
    thermo(cx, cy);
    return;
  }
  const t = target.closest('.toy');
  if (t) {
    boing(t);
    const name = t.dataset.toy;
    if (name === 'tree' || name === 'lights') t.classList.toggle('lights-on');
    if (name === 'lamp') t.classList.toggle('lamp-on');
    play(t.dataset.sfx);
  }
  thermo(cx, cy);
}

function thermo(cx, cy) {
  if (!G.thermo || G.found) return;
  const h = HIDEOUTS[G.day];
  let label;
  let hot = false;
  if (G.room !== h.room) {
    label = '🧊 Gelado! Não estou neste cômodo';
  } else {
    const f = faceCenter(h);
    const t = clientToSvg(cx, cy);
    const dist = Math.hypot(t.x - f.x, t.y - f.y);
    if (dist < 45) { label = '🔥 Pelando!'; hot = true; } else if (dist < 100) { label = '♨️ Quente!'; hot = true; } else if (dist < 170) label = '🌤️ Morno...'; else label = '❄️ Frio!';
  }
  play(hot ? 'hot' : 'cold');
  floatLabel(label, cx, cy);
}

// centro do rosto da Charllotte em coordenadas da casa (funciona mesmo quando ela está escondida)
function faceCenter(h) {
  const a = ((h.r || 0) * Math.PI) / 180;
  const ly = -102 * h.s;
  return { x: h.room * RW + h.x - ly * Math.sin(a), y: h.y + ly * Math.cos(a) };
}

function clientToSvg(cx, cy) {
  const pt = svg.createSVGPoint();
  pt.x = cx;
  pt.y = cy;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function svgToClient(x, y) {
  const pt = svg.createSVGPoint();
  pt.x = x;
  pt.y = y;
  return pt.matrixTransform(svg.getScreenCTM());
}

function stagePoint(cx, cy) {
  const r = stage.getBoundingClientRect();
  return { x: cx - r.left, y: cy - r.top };
}

function floatLabel(text, cx, cy) {
  const { x, y } = stagePoint(cx, cy);
  const el = document.createElement('div');
  el.className = 'float-label';
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  $('#fx').appendChild(el);
  setTimeout(() => el.remove(), 1400);
}

function burst(cx, cy) {
  const { x, y } = stagePoint(cx, cy);
  const chars = ['✨', '⭐', '❄️', '🎉', '💖'];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = chars[i % chars.length];
    const a = (i / 16) * Math.PI * 2;
    const dist = 70 + Math.random() * 70;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--dx', `${Math.cos(a) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(a) * dist - 30}px`);
    $('#fx').appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

let speechTimer = 0;
function clearSpeech() {
  clearTimeout(speechTimer);
  document.querySelectorAll('.speech').forEach((el) => el.remove());
}
function speech(text) {
  clearSpeech();
  const h = HIDEOUTS[G.day];
  const fc = faceCenter(h);
  const rad = 44 * h.s;
  const top = svgToClient(fc.x, fc.y - rad);
  const bottom = svgToClient(fc.x, fc.y + rad);
  const sr = stage.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'speech';
  el.textContent = text;
  const x = Math.min(Math.max(top.x - sr.left, 110), sr.width - 110);
  const above = top.y - sr.top > 120;
  el.style.left = `${x}px`;
  if (above) { el.style.top = `${top.y - sr.top - 8}px`; el.classList.add('above'); } else { el.style.top = `${bottom.y - sr.top + 8}px`; el.classList.add('below'); }
  $('#fx').appendChild(el);
  speechTimer = setTimeout(() => el.remove(), 4200);
}

function onFound(cx, cy) {
  const ch = svg.querySelector('.charllotte');
  ch.classList.remove('found');
  void ch.getBoundingClientRect();
  ch.classList.add('found');
  burst(cx, cy);
  play('found');
  if (G.found) {
    speech(HERO_LINES[Math.floor(Math.random() * HERO_LINES.length)]);
    return;
  }
  G.found = true;
  clearTimeout(G.hintTimer);
  vibrate([40, 60, 40]);
  speech(HIDEOUTS[G.day].found);
  $('#btn-hint').classList.add('hidden');
  setTimeout(() => {
    $('#btn-camera').textContent = '📸 Tirar a foto!';
    $('#btn-camera').classList.remove('hidden');
    $('#btn-camera').classList.add('pop');
  }, 1300);
}

// ---------------- CÂMERA ----------------
const ZOOMS = [300, 220, 160]; // unidades do cenário visíveis no visor
function camView(centerX, centerY) {
  const { W, H } = stageSize();
  const vf = vfSize();
  const ppu = vf / ZOOMS[G.zoom];
  const w = W / ppu;
  const h = H / ppu;
  return clampCam({ x: centerX - w / 2, y: centerY - h / 2, w, h });
}
function vfSize() {
  const { W, H } = stageSize();
  return Math.min(W * 0.86, H * 0.72);
}
function clampCam(v) {
  const half = ZOOMS[G.zoom] / 2;
  const cx = Math.max(half - 20, Math.min(ROOMS.length * RW - half + 20, v.x + v.w / 2));
  const cy = Math.max(half - 40, Math.min(RH - half + 20, v.y + v.h / 2));
  return { x: cx - v.w / 2, y: cy - v.h / 2, w: v.w, h: v.h };
}

function enterCamera() {
  play('click');
  clearSpeech();
  G.camera = true;
  $('#game').classList.add('camera-mode');
  $('#btn-camera').classList.add('hidden');
  const vf = vfSize();
  const el = $('#viewfinder');
  el.style.width = `${vf}px`;
  el.style.height = `${vf}px`;
  updateRoombar();
  animateVB(camView(vb.x + vb.w / 2, vb.y + vb.h / 2), 450);
}

function exitCamera() {
  G.camera = false;
  $('#game').classList.remove('camera-mode');
  // volta para o cômodo mais próximo do centro
  const cx = vb.x + vb.w / 2;
  G.room = Math.max(0, Math.min(ROOMS.length - 1, Math.floor(cx / RW)));
  goRoom(G.room);
  $('#btn-camera').classList.remove('hidden');
}

function setZoom(delta) {
  const z = Math.max(0, Math.min(ZOOMS.length - 1, G.zoom + delta));
  if (z === G.zoom) return;
  play('click');
  const cx = vb.x + vb.w / 2;
  const cy = vb.y + vb.h / 2;
  G.zoom = z;
  animateVB(camView(cx, cy), 250);
}

function screenToSvgRect(r) {
  const m = svg.getScreenCTM().inverse();
  const pt = svg.createSVGPoint();
  pt.x = r.left; pt.y = r.top;
  const a = pt.matrixTransform(m);
  pt.x = r.right; pt.y = r.bottom;
  const b = pt.matrixTransform(m);
  return [a.x, a.y, b.x - a.x, b.y - a.y];
}

function computeStars(face, vf) {
  const ix = Math.max(0, Math.min(face.right, vf.right) - Math.max(face.left, vf.left));
  const iy = Math.max(0, Math.min(face.bottom, vf.bottom) - Math.max(face.top, vf.top));
  const vis = (ix * iy) / Math.max(1, face.width * face.height);
  const dist = Math.hypot(face.left + face.width / 2 - (vf.left + vf.width / 2), face.top + face.height / 2 - (vf.top + vf.height / 2)) / (vf.width / 2);
  if (vis < 0.3) return 0;
  if (vis > 0.9 && dist < 0.3) return 3;
  if (vis > 0.6 && dist < 0.6) return 2;
  return 1;
}

async function shoot() {
  if (G.busy) return;
  G.busy = true;
  play('shutter');
  vibrate(30);
  const fl = $('#flash');
  fl.classList.remove('go');
  void fl.offsetWidth;
  fl.classList.add('go');
  const vfr = $('#viewfinder').getBoundingClientRect();
  const face = svg.querySelector('.ch-face').getBoundingClientRect();
  const stars = computeStars(face, vfr);
  if (stars === 0) {
    G.busy = false;
    await wait(250);
    toast('Ops! A Charllotte ficou fora da foto! 🙈<br>Arraste até ela aparecer no quadrado.', 3200);
    return;
  }
  try {
    const img = await renderRegion(svg, screenToSvgRect(vfr));
    const blob = await composePolaroid(img, { day: G.day, caption: HIDEOUTS[G.day].caption, stars });
    await showResult(blob, stars);
  } catch (err) {
    console.error(err);
    toast('Não consegui revelar a foto. Tente de novo!');
  }
  G.busy = false;
}

const STAR_MSG = ['', 'Boa! Mas dá para enquadrar melhor...', 'Ficou ótima!', 'Foto PERFEITA! Você é fotógrafo profissional!'];

async function showResult(blob, stars) {
  const url = URL.createObjectURL(blob);
  const p = openModal(`<div class="result">
    <img class="polaroid" src="${url}" alt="Foto da Charllotte"/>
    <div class="stars">${[0, 1, 2].map((i) => `<span class="star ${i < stars ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.25}s">★</span>`).join('')}</div>
    <p class="result-msg">${STAR_MSG[stars]}</p>
    <div class="row"><button class="big-btn grey" data-answer="retake">Tirar outra</button><button class="big-btn red" data-answer="save">Guardar no álbum</button></div>
  </div>`, 'result-card');
  for (let i = 0; i < stars; i++) setTimeout(() => { try { sfx.star(i); } catch { /* */ } }, 300 + i * 250);
  const a = await p;
  URL.revokeObjectURL(url);
  if (a !== 'save') return;
  const k = keyOf(G.day);
  const prev = state.found[k];
  if (prev && prev.stars > stars) {
    const keep = await openModal(`<div class="hint-card"><h2>Trocar a foto?</h2><p>A foto que já está no álbum tem <b>${prev.stars}</b> ${prev.stars === 1 ? 'estrela' : 'estrelas'}. Quer trocar pela nova?</p>
      <div class="row"><button class="big-btn grey" data-answer="keep">Manter a antiga</button><button class="big-btn red" data-answer="swap">Trocar</button></div></div>`);
    if (keep !== 'swap') { exitCamera(); return; }
  }
  await putPhoto(k, blob);
  state.found[k] = { stars, t: Date.now() };
  save();
  play('sparkle');
  exitCamera();
  $('#btn-camera').textContent = '📸 Tirar outra foto';
  $('#btn-camera').classList.remove('pop');
  if (G.day === TOTAL_DAYS - 1) {
    await showGoodbye();
    renderAlbum();
    return;
  }
  const next = await openModal(`<div class="hint-card">
    <div class="hint-icon">📔</div><h2>Foto guardada!</h2>
    <p>Ela já está no seu álbum de Natal. ${G.day === S.today && S.state === 'active' ? 'Amanhã de manhã eu me escondo de novo!' : ''}</p>
    <div class="col">
      <button class="big-btn green" data-answer="album">Ver meu álbum</button>
      <button class="big-btn grey" data-answer="phone">💾 Salvar no celular</button>
      <button class="big-btn red" data-answer="play">Brincar na casa</button>
    </div></div>`);
  if (next === 'album') renderAlbum();
  else if (next === 'phone') { downloadPhoto(blob, G.day); toast('Foto salva nos Downloads do celular! 📲'); }
}

$('#btn-camera').addEventListener('click', enterCamera);
$('#btn-shutter').addEventListener('click', shoot);
$('#btn-cam-cancel').addEventListener('click', () => { play('tap'); exitCamera(); });
$('#btn-zoom-in').addEventListener('click', () => setZoom(1));
$('#btn-zoom-out').addEventListener('click', () => setZoom(-1));

// ---------------- ÁLBUM ----------------
let albumUrls = [];
async function renderAlbum() {
  S = season();
  albumUrls.forEach((u) => URL.revokeObjectURL(u));
  albumUrls = [];
  const grid = $('#album-grid');
  grid.innerHTML = HIDEOUTS.map((_, d) => {
    const f = isFound(d);
    const av = available(d);
    const cls = f ? 'found' : av ? 'open' : 'locked';
    const isToday = S.state === 'active' && d === S.today;
    return `<button class="album-card ${cls} ${isToday ? 'today' : ''}" data-day="${d}">
      <span class="ac-date">${dayShort(d)}</span>
      <span class="ac-body">${f ? '<img alt=""/>' : av ? '<span class="ac-q">?</span>' : '<span class="ac-lock">🔒</span>'}</span>
      ${f ? `<span class="ac-stars">${'★'.repeat(state.found[keyOf(d)].stars)}</span>` : av ? '<span class="ac-tag">Procurar</span>' : ''}
    </button>`;
  }).join('');
  $('#album-progress').textContent = `${foundCount()}/${TOTAL_DAYS}`;
  $('#album-footer').innerHTML = isFound(TOTAL_DAYS - 1) ? '<button class="big-btn red" id="btn-goodbye">💌 Ler a carta de despedida</button>' : '';
  const gb = $('#btn-goodbye');
  if (gb) gb.addEventListener('click', () => showGoodbye());
  grid.querySelectorAll('.album-card').forEach((b) => b.addEventListener('click', () => onAlbumCard(+b.dataset.day)));
  show('album');
  for (let d = 0; d < TOTAL_DAYS; d++) {
    if (!isFound(d)) continue;
    const blob = await getPhoto(keyOf(d));
    const img = grid.querySelector(`[data-day="${d}"] img`);
    if (blob && img) {
      const u = URL.createObjectURL(blob);
      albumUrls.push(u);
      img.src = u;
    }
  }
}

async function onAlbumCard(d) {
  play('tap');
  if (!isFound(d)) return startDay(d);
  const blob = await getPhoto(keyOf(d));
  if (!blob) {
    toast('Essa foto sumiu deste celular 😢 Procure de novo para tirar outra!');
    return startDay(d);
  }
  const url = URL.createObjectURL(blob);
  const share = canShareFiles();
  const a = await openModal(`<div class="result">
    <img class="polaroid" src="${url}" alt="Foto"/>
    <div class="col">
      <button class="big-btn green" data-answer="phone">💾 Salvar no celular</button>
      ${share ? '<button class="big-btn blue" data-answer="share">📤 Enviar para a família</button>' : ''}
      <div class="row"><button class="big-btn grey" data-answer="again">Procurar de novo</button><button class="big-btn red" data-answer="close">Fechar</button></div>
    </div></div>`, 'result-card');
  URL.revokeObjectURL(url);
  if (a === 'phone') { downloadPhoto(blob, d); toast('Foto salva nos Downloads do celular! 📲'); }
  if (a === 'share') sharePhoto(blob, d);
  if (a === 'again') startDay(d);
}

$('#btn-album-back').addEventListener('click', () => { play('tap'); renderHome(); });

// ---------------- início ----------------
function heroSVG() {
  $('#home-hero').innerHTML = `<svg viewBox="-80 -178 160 272" aria-label="Charllotte">${charllotte({ arms: 'wave', legs: 'dangle', mouth: 'open' })}</svg>`;
}

function snow() {
  const box = $('#snow');
  let s = '';
  for (let i = 0; i < 36; i++) {
    const size = 3 + Math.random() * 6;
    s += `<i style="left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 14}s;opacity:${0.5 + Math.random() * 0.5}"></i>`;
  }
  box.innerHTML = s;
}

window.addEventListener('resize', () => {
  if ($('#game').classList.contains('hidden')) return;
  if (G.camera) {
    const vf = vfSize();
    $('#viewfinder').style.width = `${vf}px`;
    $('#viewfinder').style.height = `${vf}px`;
    setVB(camView(vb.x + vb.w / 2, vb.y + vb.h / 2));
  } else {
    goRoom(G.room, false);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !$('#home').classList.contains('hidden')) renderHome();
});

buildRoombar();
heroSVG();
snow();
renderHome();

if (DEBUG && params.has('day')) {
  state.name = state.name || 'Teste';
  state.introSeen = true;
  enterGame(+params.get('day'), false);
}

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !DEBUG) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
