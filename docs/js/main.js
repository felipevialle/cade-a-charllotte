import { houseSVG, trailSVG, ROOMS, RW, RH, MESS, messSVG, lockedOverlay, KEY_SPOTS, keySVG, rng } from './art.js';
import { charllotte, VARIANTS } from './charllotte.js';
import {
  HIDEOUTS, BACKUPS, TOTAL_DAYS, REMIX_POOL, effDay, isoOf, adventureIndex, dateOfDay, dateLabel, dayTitle, GREETINGS,
  BASE_STICKERS, DAY_STICKERS, BONUS_STICKERS, DECOY_INFO, decoyCount, messFor, localFace,
  SANTA_REPLY_DAY, defaultSantaReply, KEY_RULES, HIDDEN_KEY_FROM, ROOM_OPEN_TEXT,
  noveltyFor, STICKER_PACKS, JACK_LETTER, NOVELTIES, WARDROBE, EXTRA_HIDEOUTS,
} from './days.js';
import { play, unlockAudio, setMuted, sfx, PIANO, playNote, playSong } from './audio.js';
import { loadState, saveState, clearState, putPhoto, getPhoto, clearPhotos, askPersistence } from './store.js';
import { renderRegion, composePolaroid, downloadPhoto, sharePhoto, canShareFiles, EMOJI_FONT } from './photo.js';
import { createCats, CATS, catPortrait } from './cats.js';
import { ossinhoSVG, ossinhoPortrait, OSSINHO_LINES } from './ossinho.js';

// versão mostrada no canto da tela inicial (aumente a cada publicação)
export const APP_VERSION = '3.1';

const $ = (s) => document.querySelector(s);
const state = loadState();
// quem já achou a Charllotte na versão anterior ganha os adesivos desses dias
Object.keys(state.found).forEach((k) => { state.stk[k] = true; });
// dias de aventura: o "Dia 1" é o primeiro dia em que a criança jogou
// (a data só é marcada na primeira caça, não quando o app é aberto)
if (!state.startDate) {
  const old = Object.keys({ ...state.found, ...state.stk, ...state.mess })[0];
  if (old) {
    state.seasonId = old.split('-')[0];
    state.startDate = `${state.seasonId}-11-30`;
    saveState(state);
  } else if (!state.seasonId) {
    state.seasonId = String(effDay().getFullYear());
    saveState(state);
  }
}
setMuted(!state.sound);
const adventure = () => ({ today: state.startDate ? adventureIndex(state.startDate) : 0, year: state.seasonId });
function beginAdventure() {
  if (state.startDate) return;
  const t = effDay();
  state.startDate = isoOf(t);
  state.seasonId = String(t.getFullYear());
  saveState(state);
  S = adventure();
}
let S = adventure();

const params = new URLSearchParams(location.search);
const DEBUG = params.has('debug');
const IS_TOUCH = matchMedia('(pointer: coarse)').matches;

// ---------------- util ----------------
const save = () => saveState(state);
const keyOf = (d) => `${S.year}-${d}`;
const isFound = (d) => !!state.found[keyOf(d)];
const daysSoFar = () => Math.max(TOTAL_DAYS, S.today + 1);
const range = (n) => Array.from({ length: n }, (_, i) => i);
const foundCount = () => range(daysSoFar()).reduce((n, d) => n + (isFound(d) ? 1 : 0), 0);
const dayDate = (d) => dateLabel(dateOfDay(state.startDate || isoOf(effDay()), d));
const nome = () => state.name || 'amiguinho';
state.nov = state.nov || {};
state.jackPhotos = state.jackPhotos || [];
const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const paragraphs = (t) => String(t).split(/\n\s*\n/).map((x) => `<p>${esc(x.trim()).replace(/\n/g, '<br>')}</p>`).join('');

function available(d) {
  return state.unlockAll || DEBUG || d <= S.today;
}

// ---- chaves douradas e cômodos ----
function keysForDay(d) {
  const k = keyOf(d);
  let n = 0;
  if (state.stk[k]) n += KEY_RULES.found;
  if (state.found[k] && state.found[k].stars >= 3) n += KEY_RULES.perfect;
  if (state.messDone[k]) n += KEY_RULES.tidy;
  if (state.keyFound[k]) n += KEY_RULES.hidden;
  return n;
}
const totalKeys = () => range(daysSoFar()).reduce((s, d) => s + keysForDay(d), 0);

const openedKey = (i) => `${S.year}-${ROOMS[i].id}`;
function roomOpen(i) {
  if (!ROOMS[i].cost || state.unlockAll || (DEBUG && !params.has('locks'))) return true;
  return !!state.opened[openedKey(i)];
}
function maxOpenRoom() {
  let m = 0;
  for (let i = 0; i < ROOMS.length; i++) { if (roomOpen(i)) m = i; else break; }
  return m;
}
// dá para ir até a porta trancada logo depois do último cômodo aberto
const maxNavRoom = () => Math.min(ROOMS.length - 1, maxOpenRoom() + 1);
const roomReady = (i) => !roomOpen(i) && i === maxOpenRoom() + 1 &&
  (ROOMS[i].pumpkinKey ? !!state.pumpkinKey : totalKeys() >= ROOMS[i].cost);

// ---- novidade do dia 🎁 ----
const JACK = CATS.find((c) => c.special);
function openedNovelties() {
  return range(daysSoFar()).filter((d) => state.nov[keyOf(d)]).map((d) => noveltyFor(d)).filter(Boolean);
}
function features() {
  const F = new Set(openedNovelties().map((n) => n.id));
  if (!F.has('jack') && S.today >= 2) F.add('prints');
  if (F.has('pumpkin') && !state.pumpkinKey && totalKeys() >= 25) F.add('pumpkinKey');
  return F;
}
function pendingGifts() {
  return range(S.today + 1).filter((d) => noveltyFor(d) && state.stk[keyOf(d)] && !state.nov[keyOf(d)]);
}
// acessórios que a criança já tem (os "free" + os ganhos na novidade do dia)
function ownedItems() {
  const opened = new Set(openedNovelties().map((n) => n.id));
  return WARDROBE.filter((w) => w.free || opened.has(w.id)).map((w) => w.id);
}
// o que a Charllotte veste: a escolha do guarda-roupa ou, no automático, um item diferente por dia
function accFor(d) {
  const owned = ownedItems();
  if (state.wear && state.wear.mode === 'manual') return Object.values(state.wear.items || {}).filter((id) => owned.includes(id));
  if (!owned.length) return [];
  const i = d % (owned.length + 1);
  return i === 0 ? [] : [owned[i - 1]];
}
const roomName = (i) => `${ROOMS[i].art} ${ROOMS[i].name.toLowerCase()}`;

// esconderijo do dia (o reserva, se o cômodo estava trancado quando o dia começou)
function hideoutFor(d) {
  const pick = state.pick[keyOf(d)];
  if (d >= TOTAL_DAYS) return REMIX_POOL[pick && pick[0] === 'r' ? +pick.slice(1) : d % REMIX_POOL.length];
  return pick === 'backup' && BACKUPS[d] ? BACKUPS[d] : HIDEOUTS[d];
}

function vibrate(ms) {
  try { navigator.vibrate && navigator.vibrate(ms); } catch { /* */ }
}

let cats = null;
function show(id) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.toggle('hidden', el.id !== id));
  if (cats) { if (id === 'game') cats.start(); else cats.stop(); }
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

// ---------------- tela deitada / tela cheia ----------------
function goLandscape() {
  if (!IS_TOUCH) return;
  const lock = () => {
    try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch { /* */ }
  };
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement && el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).then(lock, lock);
    else lock();
  } catch { /* */ }
}
document.addEventListener('pointerdown', () => { unlockAudio(); goLandscape(); }, true);
$('#btn-rotate').addEventListener('click', goLandscape);

// ---------------- modal ----------------
let modalResolve = null;
function openModal(html, cls = '') {
  const m = $('#modal');
  const card = $('#modal-card');
  card.className = `modal-card ${cls}`;
  card.innerHTML = html;
  card.scrollTop = 0;
  m.classList.remove('hidden');
  requestAnimationFrame(() => m.classList.add('show'));
  return new Promise((resolve) => {
    modalResolve = resolve;
    card.querySelectorAll('[data-answer]').forEach((b) =>
      b.addEventListener('click', () => {
        play('tap');
        closeModal(b.dataset.answer);
      }));
    card.querySelectorAll('[data-speak]').forEach((b) =>
      b.addEventListener('click', () => speakCard(card, b.dataset.speak)));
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

// ---- voz (o celular lê com voz de elfa) ----
const VOICES = { elf: { pitch: 1.75, rate: 1.05 }, elf2: { pitch: 1.35, rate: 1.1 }, santa: { pitch: 0.7, rate: 0.88 }, oss: { pitch: 0.85, rate: 1.12 } };
let ttsVoice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    ttsVoice = vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs.find((v) => /^pt/i.test(v.lang)) || null;
  } catch { ttsVoice = null; }
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
function speak(text, kind = 'elf') {
  if (!state.sound || !('speechSynthesis' in window)) return;
  const clean = String(text).replace(/<[^>]+>/g, ' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
  if (!clean) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'pt-BR';
    if (ttsVoice) u.voice = ttsVoice;
    Object.assign(u, VOICES[kind] || VOICES.elf);
    speechSynthesis.speak(u);
  } catch { /* sem voz */ }
}
function stopSpeaking() {
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch { /* */ }
}
function speakCard(card, kind) {
  const parts = [...card.querySelectorAll('.letter-greet, .letter-body, .letter-sign')].map((el) => el.textContent);
  speak(parts.join('. ').replace('Beijinhos,', 'Beijinhos, '), kind);
}
// abre uma carta e, se estiver ligado, lê em voz alta
function openLetter(html, kind = 'elf') {
  const p = openModal(html, 'paper');
  if (state.readAloud !== false) setTimeout(() => speakCard($('#modal-card'), kind), 350);
  return p.then((a) => { stopSpeaking(); return a; });
}

const miniFace = () => `<svg class="mini-face" viewBox="-60 -175 120 120" aria-hidden="true">${charllotte({ arms: 'none', legs: 'none', eyes: 'happy', mouth: 'open', body: false })}</svg>`;
const santaFace = () => `<div class="mini-face santa-face" aria-hidden="true">🎅</div>`;

function letterHTML({ title, greet, body, sign = 'Beijinhos,<br>Charllotte', button = 'Vou te achar!', face = miniFace(), extra = '', voice = 'elf' }) {
  return `<div class="letter">
    <div class="letter-stripe"></div>
    <div class="letter-head">${face}<div class="letter-title">${title}</div><button class="speak-btn" data-speak="${voice}" aria-label="Ouvir">🔊 Ouvir</button>${greet ? `<p class="letter-greet">${esc(greet)}</p>` : ''}</div>
    <div class="letter-main">
      <div class="letter-body">${body}</div>
      ${sign ? `<p class="letter-sign">${sign}</p>` : ''}
      ${extra}
      <button class="big-btn red" data-answer="ok">${button}</button>
    </div>
  </div>`;
}

function dayLetterBody(d) {
  let body = `<p>${esc(hideoutFor(d).letter)}</p>`;
  if (d >= HIDDEN_KEY_FROM && !state.keyFound[keyOf(d)]) {
    body += '<p class="warn">🗝️ Psiu: hoje eu também escondi uma <b>chave dourada</b> pela casa!</p>';
  }
  if (d === S.today && features().has('prints')) {
    body += '<p class="warn">✨ Apareceram umas <b>pegadinhas brilhantes</b> pela casa... elas vão até o seu quarto. De quem será?</p>';
  }
  if (decoyCount(d) > 0) {
    body += `<p class="warn">⚠️ Cuidado! Hoje tem ${decoyCount(d) === 1 ? 'um elfo parecido' : 'dois elfos parecidos'} comigo pela casa. Eu sou a de gorro e saia <b>VERMELHOS</b>!</p>`;
  }
  return body;
}

function showLetter(d) {
  play('page');
  const greet = GREETINGS[d % GREETINGS.length].replace('{nome}', nome());
  return openLetter(letterHTML({ title: `✉️ Bilhete · ${dayTitle(d)}`, greet, body: dayLetterBody(d) }));
}

function showIntro() {
  play('jingle');
  return openLetter(letterHTML({
    title: '✉️ Carta do Polo Norte',
    greet: `Oi, ${nome()}!`,
    body: `<p>Eu sou a <b>Charllotte</b>, uma elfa do Papai Noel! Vim do Polo Norte para passar o mês do Natal com você.</p>
      <p>Toda manhã eu vou me esconder num lugar diferente da casa e deixar um bilhete com uma pista.</p>
      <p>Me encontre, tire uma foto bem bonita e vamos montar juntos o nosso <b>álbum de Natal</b>!</p>`,
    button: 'Vamos lá!',
  }));
}

function showGoodbye() {
  play('found');
  return openLetter(letterHTML({
    title: '✉️ Carta especial',
    greet: `Feliz Natal, ${nome()}!`,
    body: `<p>Que aventura mais divertida! Você me achou <b>${foundCount()}</b> ${foundCount() === 1 ? 'vez' : 'vezes'} e o nosso álbum ficou lindo.</p>
      <p>Contei tudo para o Papai Noel e ele deixou eu continuar morando aqui com você!</p>
      <p>Então nada de tristeza: amanhã de manhã tem esconderijo novo. 😉</p>`,
    button: 'Oba! ❤️',
  }));
}

async function ensureName() {
  if (state.name) return;
  const html = `<div class="ask-name">
    ${miniFace()}
    <div><h2>Oi! Como você se chama?</h2>
    <input id="name-input" maxlength="16" autocomplete="off" placeholder="Seu nome" />
    <button class="big-btn red" id="name-ok" disabled>Pronto!</button></div>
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

// ---------------- adesivos ----------------
function unlockedStickers() {
  const list = [...BASE_STICKERS];
  range(daysSoFar()).forEach((d) => { if (state.stk[keyOf(d)]) list.push(DAY_STICKERS[d % DAY_STICKERS.length]); });
  const nb = Object.keys(state.messDone).filter((k) => k.startsWith(`${S.year}-`) && state.messDone[k]).length;
  list.push(...BONUS_STICKERS.slice(0, nb));
  openedNovelties().filter((n) => n.kind === 'stickers').forEach((n) => list.push(...(n.stickers || STICKER_PACKS[n.id] || [])));
  return [...new Set(list)];
}

// ---------------- carta para o Papai Noel ----------------
function replyAvailable() {
  if (!state.santa.sent) return false;
  if (state.unlockAll || DEBUG) return true;
  // a resposta chega na véspera de Natal de verdade (e continua disponível depois)
  const now = new Date();
  const m = now.getMonth();
  return !(m === 10 || (m === 11 && now.getDate() < SANTA_REPLY_DAY));
}

async function santaFlow() {
  await ensureName();
  if (replyAvailable()) return showSantaReply();
  if (state.santa.sent) {
    const a = await openModal(letterHTML({
      title: '📮 Sua carta para o Papai Noel',
      body: `<div class="santa-sent">${paragraphs(state.santa.text)}</div><p class="small">Ela já está na caixinha! A resposta chega no dia <b>24 de dezembro</b>. 🎅</p>`,
      sign: '',
      face: santaFace(),
      button: 'Fechar',
      extra: '<button class="big-btn grey" data-answer="edit">✏️ Escrever de novo</button>',
    }), 'paper');
    if (a === 'edit') return writeSanta();
    return null;
  }
  return writeSanta();
}

async function writeSanta() {
  play('santa');
  const p = openModal(`<div class="letter santa-write">
    <div class="letter-stripe"></div>
    <div class="letter-head">${santaFace()}<div class="letter-title">📮 Carta para o Papai Noel</div><p class="letter-greet">Querido Papai Noel,</p></div>
    <div class="letter-main">
      <textarea id="santa-text" maxlength="1200" placeholder="Conte como foi o seu ano e o que você gostaria de ganhar...">${esc(state.santa.text || '')}</textarea>
      <p class="letter-sign">Com carinho,<br>${esc(nome())}</p>
      <div class="row"><button class="big-btn grey" data-answer="cancel">Depois</button><button class="big-btn red" id="santa-send" disabled>📮 Colocar na caixinha</button></div>
    </div>
  </div>`, 'paper');
  const ta = $('#santa-text');
  const send = $('#santa-send');
  const upd = () => { send.disabled = ta.value.trim().length < 2; };
  ta.addEventListener('input', upd);
  upd();
  send.addEventListener('click', () => {
    state.santa = { text: ta.value.trim(), sent: true, ts: Date.now() };
    save();
    closeModal('sent');
  });
  const a = await p;
  if (a === 'sent') {
    play('reward');
    toast('📮 Carta na caixinha!<br>Hoje à noite a Charllotte leva para o Polo Norte ✨', 3600);
    if (!$('#home').classList.contains('hidden')) renderHome();
  }
}

function showSantaReply() {
  play('reward');
  return openLetter(letterHTML({
    title: '📬 Carta do Polo Norte',
    body: paragraphs(state.santaReply.trim() || defaultSantaReply(nome())),
    sign: 'Papai Noel 🎅',
    face: santaFace(),
    button: 'Obrigado, Papai Noel! ❤️',
    voice: 'santa',
  }), 'santa');
}

// ---------------- INÍCIO ----------------
function renderHome() {
  S = adventure();
  const st = $('#home-status');
  const btn = $('#btn-play');
  const extra = [];
  const d = S.today;
  if (isFound(d)) {
    st.innerHTML = `<b>${dayTitle(d)}</b><br>Você já me achou hoje! ⭐ Amanhã de manhã eu me escondo de novo.`;
    btn.textContent = 'Brincar na casa';
  } else {
    st.innerHTML = `<b>${dayTitle(d)}</b><br>${d === 0 ? 'A Charllotte chegou! Vamos procurar?' : 'Onde será que ela se escondeu hoje?'}`;
    btn.textContent = 'Procurar a Charllotte!';
  }
  const late = range(d).filter((i) => !isFound(i)).length;
  if (late) extra.push(`Tem ${late} ${late === 1 ? 'esconderijo atrasado' : 'esconderijos atrasados'} no álbum!`);
  extra.push(`🗝️ Você tem ${totalKeys()} ${totalKeys() === 1 ? 'chave dourada' : 'chaves douradas'}`);
  const ready = ROOMS.findIndex((_, i) => roomReady(i));
  if (ready >= 0) extra.push(`✨ Você já pode abrir ${roomName(ready)}! Vá até a porta trancada.`);
  if (state.unlockAll) extra.push('🔓 Modo de teste ligado');
  $('#home-extra').innerHTML = extra.map(esc).join('<br>');
  $('#album-count').textContent = `${foundCount()}`;
  const santa = $('#btn-santa');
  santa.classList.toggle('pulse', replyAvailable());
  santa.innerHTML = replyAvailable() ? '📬 Resposta do Papai Noel!' : state.santa.sent ? '📮 Minha carta' : '📮 Carta pro Papai Noel';
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔇';
  updateGiftButtons();
  show('home');
}

$('#btn-play').addEventListener('click', () => {
  play('tap');
  startDay(S.today);
});
$('#btn-album').addEventListener('click', () => { play('tap'); renderAlbum(); });
$('#btn-santa').addEventListener('click', () => { play('tap'); santaFlow(); });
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
  const line = HERO_LINES[Math.floor(Math.random() * HERO_LINES.length)];
  toast(line, 1600);
  speak(line);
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
  const letter = state.santa.sent ? paragraphs(state.santa.text) : '<p class="small">A criança ainda não escreveu a carta.</p>';
  const p = openModal(`<div class="parent">
    <h2>Área dos pais</h2>
    <div class="parent-grid">
      <div>
        <label class="field">Nome da criança<input id="pp-name" maxlength="16" value="${esc(state.name)}"/></label>
        <label class="check"><input type="checkbox" id="pp-read" ${state.readAloud !== false ? 'checked' : ''}/> A Charllotte lê os bilhetes em voz alta</label>
        <label class="check"><input type="checkbox" id="pp-unlock" ${state.unlockAll ? 'checked' : ''}/> Liberar todos os dias e cômodos (para testar)</label>
        <p class="small">${state.startDate ? `A aventura começou em ${dayDate(0)} (hoje é o ${dayTitle(S.today)}).` : 'A aventura ainda não começou: o Dia 1 começa na primeira caça.'} Fotos guardadas: ${foundCount()}. Elas ficam só neste celular — use “Salvar no celular” no álbum para guardar uma cópia.</p>
        <button class="big-btn grey" id="pp-reset">Apagar fotos e progresso</button>
      </div>
      <div>
        <div class="field">📮 Carta da criança para o Papai Noel</div>
        <div class="kid-letter">${letter}</div>
        <label class="field">🎅 Resposta do Papai Noel <span class="small">(aparece no dia 24/12; em branco = resposta padrão)</span>
          <textarea id="pp-reply" maxlength="1500" placeholder="Olá! Recebi sua cartinha...">${esc(state.santaReply)}</textarea></label>
      </div>
    </div>
    <button class="big-btn red" data-answer="ok">Salvar e fechar</button>
  </div>`, 'wide');
  $('#pp-reset').addEventListener('click', async () => {
    if (!confirm('Apagar TODAS as fotos, adesivos, carta e progresso? Não dá para desfazer.')) return;
    await clearPhotos();
    clearState();
    location.reload();
  });
  const nameEl = $('#pp-name');
  const unlockEl = $('#pp-unlock');
  const readEl = $('#pp-read');
  const replyEl = $('#pp-reply');
  await p;
  state.name = nameEl.value.trim() || state.name;
  state.unlockAll = unlockEl.checked;
  state.readAloud = readEl.checked;
  state.santaReply = replyEl.value;
  save();
  renderHome();
}

// ---------------- JOGO ----------------
const svg = $('#scene');
const stage = $('#stage');
const G = { day: 0, room: 0, found: false, camera: false, hint: 0, thermo: false, busy: false, zoom: 1, hintTimer: 0, mess: [], ch: null, photoImg: null, photoURL: '' };
let vb = { x: 0, y: 0, w: RW, h: RH };
let anim = 0;

function buildRoombar() {
  $('#roombar').innerHTML = ROOMS.map((r, i) =>
    `<button class="room-btn" data-room="${i}" aria-label="${r.name}"><span class="ri">${r.icon}</span><span class="rn">${r.short || r.name}</span></button>`).join('');
  $('#roombar').querySelectorAll('.room-btn').forEach((b) =>
    b.addEventListener('click', () => {
      const i = +b.dataset.room;
      if (!roomOpen(i) && i > maxNavRoom()) {
        play('locked');
        toast(`🔒 Primeiro abra ${roomName(i - 1)}!`);
        return;
      }
      play('tap');
      goRoom(i);
    }));
}

function updateRoombar() {
  $('#roombar').querySelectorAll('.room-btn').forEach((b) => {
    const i = +b.dataset.room;
    b.classList.toggle('active', i === G.room);
    const ready = roomReady(i);
    b.classList.toggle('locked', !roomOpen(i) && !ready);
    b.classList.toggle('ready', ready);
    b.querySelector('.ri').textContent = roomOpen(i) ? ROOMS[i].icon : ready ? '✨' : '🔒';
  });
}

function stageSize() {
  const r = stage.getBoundingClientRect();
  return { W: Math.max(1, r.width), H: Math.max(1, r.height) };
}

// área livre entre as colunas de botões
function freeArea() {
  const { W, H } = stageSize();
  if (G.camera) return { x0: 0, x1: W, W, H };
  const l = $('#hud-left').getBoundingClientRect();
  const rb = $('#roombar').getBoundingClientRect();
  const x0 = Math.min(W * 0.2, Math.max(0, l.right));
  const x1 = Math.max(W * 0.8, Math.min(W, rb.left || W));
  return { x0, x1, W, H };
}

function roomView(i) {
  const { x0, x1, W, H } = freeArea();
  const aw = x1 - x0;
  const ppu = Math.min(aw / RW, H / RH);
  const w = W / ppu;
  const h = H / ppu;
  return { x: i * RW - x0 / ppu - (aw / ppu - RW) / 2, y: -(h - RH) / 2, w, h };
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
  const n = Math.max(0, Math.min(maxNavRoom(), i));
  if (n !== G.room) clearSpeech();
  G.room = n;
  const v = roomView(n);
  if (animate) animateVB(v); else setVB(v);
  updateRoombar();
}

// centro do rosto em coordenadas da casa (funciona mesmo quando está escondida)
function faceCenter(h) {
  const a = ((h.r || 0) * Math.PI) / 180;
  const ly = -102 * h.s;
  return { x: h.room * RW + h.x - ly * Math.sin(a), y: h.y + ly * Math.cos(a) };
}

function placeCharacter(h, cls, opts = {}) {
  return `<g class="${cls}" ${opts.attrs || ''} transform="translate(${h.x} ${h.y}) rotate(${h.r || 0}) scale(${h.s})">${charllotte({ ...h.pose, ...(opts.pose || {}) })}</g>`;
}

function buildScene(d) {
  const h = G.h;
  const k = keyOf(d);
  const F = features();
  svg.innerHTML = houseSVG(F);
  const roomEl = (i) => svg.querySelector(`[data-room="${i}"]`);
  const room = roomEl(h.room);
  room.querySelector(`[data-slot="${h.slot}"]`).innerHTML = (h.back || '') + placeCharacter(h, 'charllotte', { pose: { acc: G.acc } }) + (h.after || '');
  if (h.front) room.querySelector(`[data-slot="${h.front.slot}"]`).innerHTML = h.front.svg;
  (h.open || []).forEach((n) => { const el = room.querySelector(`[data-ctr="${n}"]`); if (el) el.classList.add('open'); });
  room.querySelector('.trail').innerHTML = trailSVG(d, h.x);
  G.ch = svg.querySelector('.charllotte');

  // Charllottes falsas
  const nDecoys = decoyCount(d);
  if (nDecoys) {
    const variants = ['bento', 'lia', 'rosa'];
    const candidates = HIDEOUTS.map((o, i) => ({ o, i })).filter(({ o, i }) => {
      if (i === d || o.slot === h.slot || (h.front && o.slot === h.front.slot) || !roomOpen(o.room)) return false;
      const sl = roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`);
      return sl && !sl.closest('.inside') && !sl.innerHTML;
    });
    let seed = d * 53 + 5;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    candidates.sort(() => rnd() - 0.5);
    candidates.slice(0, nDecoys).forEach(({ o, i }, k) => {
      const v = variants[(d + k) % variants.length];
      roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`).innerHTML =
        placeCharacter(o, 'decoy', { attrs: `data-variant="${v}" data-hid="${i}"`, pose: { item: null, colors: VARIANTS[v] } });
    });
  }

  // bagunça (a escolha do dia fica salva para não mudar)
  if (!state.messPick[k]) {
    state.messPick[k] = messFor(d, h, roomOpen).map((m) => m.id);
    save();
  }
  G.mess = state.messPick[k].map((id) => MESS.find((m) => m.id === id)).filter((m) => m && roomOpen(m.room));
  const cleaned = state.mess[k] || [];
  G.mess.forEach((m) => {
    if (!cleaned.includes(m.id)) roomEl(m.room).querySelector('.messes').insertAdjacentHTML('beforeend', messSVG(m));
  });
  updateMessChip();

  // chave dourada escondida
  if (d >= HIDDEN_KEY_FROM) {
    if (state.keySpot[k] === undefined) {
      const hSlot = room.querySelector(`[data-slot="${h.slot}"]`);
      const hCtr = hSlot && hSlot.closest('.ctr') ? hSlot.closest('.ctr').dataset.ctr : null;
      const f = localFace(h);
      const options = KEY_SPOTS.map((s, i) => ({ s, i })).filter(({ s }) =>
        roomOpen(s.room) && !(s.ctr && s.ctr === hCtr) && !(s.room === h.room && Math.hypot(s.x - f.x, s.y - f.y) < 160));
      const rnd = rng(d * 71 + 3);
      state.keySpot[k] = options.length ? options[Math.floor(rnd() * options.length)].i : -1;
      save();
    }
    const spot = KEY_SPOTS[state.keySpot[k]];
    if (spot && !state.keyFound[k] && roomOpen(spot.room)) {
      const target = spot.ctr ? roomEl(spot.room).querySelector(`[data-ctr="${spot.ctr}"] .inside`) : roomEl(spot.room).querySelector('.keys');
      if (target) target.insertAdjacentHTML('beforeend', keySVG(spot.x, spot.y, spot.rot ?? -20));
    }
  }
  updateKeysChip();

  // cômodos trancados
  refreshLocks();

  // as gatinhas
  if (cats) cats.stop();
  roomEl(6).querySelector('[data-slot="ossinho"]').innerHTML = `<g class="ossinho" transform="translate(866 452) scale(.5)">${ossinhoSVG()}</g>`;
  cats = createCats(svg.querySelector('#cats'), {
    jack: F.has('jack'),
    bed: { x: 3 * RW + 300, y: 296 },
    bounds: () => [0, (maxOpenRoom() + 1) * RW],
    starts: [[250, 474], [790, 508], [RW + 330, 490]],
  });

  if (DEBUG && params.has('open')) svg.querySelectorAll('.ctr').forEach((el) => el.classList.add('open'));
  if (DEBUG && params.has('extra')) {
    EXTRA_HIDEOUTS.forEach((o) => {
      const sl = roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`);
      if (sl) sl.innerHTML = placeCharacter(o, 'dbg');
    });
  }
  if (DEBUG && params.has('all')) {
    HIDEOUTS.forEach((o, i) => {
      if (i === d) return;
      const rm = roomEl(o.room);
      rm.querySelector(`[data-slot="${o.slot}"]`).innerHTML = (o.back || '') + placeCharacter(o, 'dbg') + (o.after || '');
      if (o.front) rm.querySelector(`[data-slot="${o.front.slot}"]`).innerHTML = o.front.svg;
    });
  }
}

function refreshLocks() {
  const have = totalKeys();
  ROOMS.forEach((r, i) => {
    const slotEl = svg.querySelector(`[data-lockslot="${i}"]`);
    if (!slotEl) return;
    if (roomOpen(i)) { slotEl.innerHTML = ''; return; }
    const ready = roomReady(i);
    const prev = i === maxOpenRoom() + 1;
    let title = ready ? `Toque para abrir ${roomName(i)}! ✨` : prev ? `🗝️ ${have}/${r.cost} chaves` : `Primeiro abra ${roomName(i - 1)}`;
    let sub = ready ? '' : prev ? 'Ache a Charllotte, arrume a bagunça e procure chaves douradas!' : '';
    if (r.pumpkinKey && prev && !ready) {
      const F = features();
      if (!F.has('pumpkin')) { title = '🎃 Um mistério...'; sub = 'Continue brincando: uma novidade do dia vai mostrar o caminho!'; }
      else if (have < r.cost) { title = `🎃 ${have}/${r.cost} chaves`; sub = 'Junte 25 chaves douradas e procure a abóbora do sótão!'; }
      else { title = '🎃 Pegue a chave de abóbora no sótão!'; sub = ''; }
    }
    slotEl.innerHTML = lockedOverlay(i, title, sub, ready);
  });
  updateRoombar();
}

function updateKeysChip(pulse = false) {
  const btn = $('#btn-keys');
  $('#keys-count').textContent = totalKeys();
  if (pulse) {
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
  }
}

// mostra as chaves ganhas e avisa quando dá para abrir uma porta
function afterKeys(before, cx, cy) {
  const after = totalKeys();
  const gained = after - before;
  if (gained <= 0) return 0;
  updateKeysChip(true);
  if (cx != null) setTimeout(() => floatLabel(`+${gained} 🗝️`, cx, cy - 30), 250);
  ROOMS.forEach((r, i) => {
    if (r.cost && !roomOpen(i) && before < r.cost && after >= r.cost && i === maxOpenRoom() + 1) {
      setTimeout(() => {
        play('reward');
        toast(`✨ ${after} chaves! Você já pode abrir ${roomName(i)}!<br>Vá até a porta trancada e toque nela.`, 4600);
      }, 3400);
    }
  });
  refreshLocks();
  return gained;
}

async function openRoom(i) {
  const r = ROOMS[i];
  state.opened[openedKey(i)] = true;
  save();
  const ov = svg.querySelector(`[data-locked="${i}"]`);
  if (ov) ov.classList.add('opening');
  play('reward');
  vibrate([30, 60, 30]);
  const sr = stage.getBoundingClientRect();
  burst(sr.left + sr.width / 2, sr.top + sr.height / 2, ['🗝️', '✨', '⭐', '🎉'], 20);
  await wait(800);
  refreshLocks();
  await openModal(letterHTML({
    title: '🗝️ Porta aberta!',
    greet: `Uhuuu, ${nome()}!`,
    body: ROOM_OPEN_TEXT[r.id] || '',
    button: 'Vamos explorar!',
    face: r.id === 'vila' ? `<div class="mini-face">${ossinhoPortrait()}</div>` : miniFace(),
  }), 'paper');
}

function rebuildScene() {
  const keep = { ...vb };
  buildScene(G.day);
  setVB(keep);
  if (G.found) {
    G.ch.classList.add('found');
    const box = G.ch.closest('.ctr');
    if (box) box.classList.add('open');
  }
  updateRoombar();
  cats.start();
}

// ---------- abrir a novidade do dia ----------
function updateGiftButtons() {
  const n = pendingGifts().length;
  const hud = $('#btn-gift');
  if (hud) {
    hud.classList.toggle('hidden', n === 0);
    $('#gift-count').textContent = n;
  }
  const home = $('#btn-home-gift');
  if (home) {
    home.classList.toggle('hidden', n === 0);
    home.innerHTML = n > 1 ? `🎁 Abrir ${n} novidades!` : '🎁 Abrir a novidade do dia!';
  }
}

async function showGift(d) {
  const n = noveltyFor(d);
  const k = keyOf(d);
  const a = await openModal(`<div class="gift-card">
    <div class="gift-box">🎁</div>
    <h2>Novidade do ${dayTitle(d)}!</h2>
    <p>A Charllotte deixou um presente para você...</p>
    <button class="big-btn gold" data-answer="open">Abrir o presente!</button>
  </div>`, 'gift-modal');
  if (a !== 'open') return false;
  state.nov[k] = true;
  save();
  play('gift');
  vibrate([20, 40, 20]);
  if (n.kind === 'jack') {
    await openModal(letterHTML({
      title: '⭐ Um amigo especial',
      greet: `Oi, ${nome()}!`,
      body: JACK_LETTER,
      face: `<div class="mini-face jack-face">${catPortrait(JACK)}</div>`,
      button: 'Oi, Jack! ❤️',
    }), 'paper');
    return true;
  }
  let visual = `<div class="gift-icon">${n.icon}</div>`;
  if (n.kind === 'stickers') visual = `<div class="gift-stickers">${(n.stickers || STICKER_PACKS[n.id] || []).map((e) => `<span>${e}</span>`).join('')}</div>`;
  if (n.kind === 'acc') {
    G.accOverride = [n.id];
    visual = `<svg class="gift-acc" viewBox="-70 -200 140 150">${charllotte({ arms: 'none', legs: 'none', body: false, eyes: 'happy', mouth: 'open', acc: n.id })}</svg>`;
  }
  await openModal(`<div class="gift-card">${visual}<h2>${n.title}</h2><p>${n.text}</p><button class="big-btn red" data-answer="ok">Oba!</button></div>`, 'gift-modal');
  return true;
}

async function openGifts() {
  for (const d of pendingGifts()) {
    const ok = await showGift(d);
    if (!ok) break;
  }
  updateGiftButtons();
  heroSVG();
  if (!$('#game').classList.contains('hidden')) {
    if (G.accOverride) { G.acc = G.accOverride; G.accOverride = null; }
    rebuildScene();
  } else {
    G.accOverride = null;
    renderHome();
  }
}

function messKey() { return keyOf(G.day); }
function updateMessChip() {
  const total = G.mess.length;
  const done = (state.mess[messKey()] || []).filter((id) => G.mess.some((m) => m.id === id)).length;
  const btn = $('#btn-mess');
  btn.classList.toggle('hidden', total === 0);
  btn.classList.toggle('done', done >= total);
  $('#mess-count').textContent = done >= total ? '✓' : `${done}/${total}`;
}

async function startDay(d) {
  unlockAudio();
  if (!available(d)) {
    play('locked');
    toast('Ainda não! Esse esconderijo só aparece num outro dia 😉');
    return;
  }
  await ensureName();
  askPersistence();
  if (!state.introSeen) {
    await showIntro();
    state.introSeen = true;
    save();
  }
  beginAdventure();
  ensurePick(d);
  const already = isFound(d);
  if (!already) await showLetter(d);
  enterGame(d, already);
}

function ensurePick(d) {
  const k = keyOf(d);
  if (state.pick[k]) return;
  if (d >= TOTAL_DAYS) {
    const prev = state.pick[keyOf(d - 1)];
    const options = REMIX_POOL.map((h, i) => ({ h, i })).filter(({ h, i }) => roomOpen(h.room) && `r${i}` !== prev);
    const rnd = rng(d * 977 + 11);
    state.pick[k] = `r${options[Math.floor(rnd() * options.length)].i}`;
  } else {
    state.pick[k] = roomOpen(HIDEOUTS[d].room) || !BACKUPS[d] ? 'main' : 'backup';
  }
  save();
}

function enterGame(d, already) {
  ensurePick(d);
  Object.assign(G, { day: d, h: hideoutFor(d), acc: accFor(d), found: already, camera: false, hint: 0, thermo: false, busy: false, zoom: 1, jackInPhoto: false });
  $('#day-chip').textContent = dayTitle(d);
  $('#game').classList.remove('camera-mode');
  $('#btn-back').textContent = '🏠';
  $('#btn-hint').classList.toggle('hidden', already);
  $('#btn-hint').classList.remove('pulse');
  $('#btn-camera').classList.toggle('hidden', !already);
  $('#btn-camera').classList.remove('pop');
  $('#btn-camera').textContent = already ? '📸 Tirar outra foto' : '📸 Tirar a foto!';
  $('#roombar').querySelectorAll('.room-btn').forEach((b) => b.classList.remove('hinted'));
  clearSpeech();
  show('game');
  buildScene(d);
  updateRoombar();
  G.room = DEBUG && params.has('room') ? +params.get('room') : 0;
  goRoom(G.room, false);
  requestAnimationFrame(() => goRoom(G.room, false));
  if (already) G.ch.classList.add('found');
  cats.start();
  clearTimeout(G.hintTimer);
  if (!already) G.hintTimer = setTimeout(() => { if (!G.found) $('#btn-hint').classList.add('pulse'); }, 50000);
  if (!state.catsIntro) {
    state.catsIntro = true;
    save();
    setTimeout(showCatsIntro, 500);
  }
}

function showCatsIntro() {
  play('meow');
  const desc = { jack: 'preto e branco', cereja: 'a magrinha', amora: 'patinhas brancas' };
  return openModal(`<div class="cats-intro">
    <h2>🐾 Novidade na casa!</h2>
    <div class="cat-row">${CATS.filter((c) => !c.special).map((c) => `<div class="cat-card">${catPortrait(c)}<b>${c.name}</b><span>${desc[c.id]}</span></div>`).join('')}</div>
    <p>A <b>Cereja</b> e a <b>Amora</b> agora moram aqui e passeiam pela casa o tempo todo. Toque nelas para fazer carinho!</p>
    <button class="big-btn red" data-answer="ok">Oba! 🐱</button>
  </div>`);
}

$('#btn-back').addEventListener('click', () => {
  play('tap');
  if (G.camera) return exitCamera();
  clearTimeout(G.hintTimer);
  renderHome();
});
$('#btn-letter').addEventListener('click', () => showLetter(G.day));
$('#btn-gift').addEventListener('click', () => { play('tap'); openGifts(); });
$('#btn-home-gift').addEventListener('click', () => { play('tap'); openGifts(); });
$('#btn-keys').addEventListener('click', () => {
  play('tap');
  const have = totalKeys();
  const k = keyOf(G.day);
  const next = ROOMS.findIndex((r, i) => !roomOpen(i));
  let msg = `🗝️ Você tem <b>${have}</b> ${have === 1 ? 'chave dourada' : 'chaves douradas'}.`;
  if (next >= 0) msg += roomReady(next) ? `<br>✨ Já dá para abrir ${roomName(next)}! Vá até a porta.` : `<br>Faltam ${ROOMS[next].cost - have} para abrir ${roomName(next)}.`;
  if (G.day >= HIDDEN_KEY_FROM && state.keySpot[k] >= 0) msg += state.keyFound[k] ? '<br>Chave de hoje: achada ✓' : '<br>A chave de hoje ainda está escondida!';
  toast(msg, 4200);
});
$('#btn-mess').addEventListener('click', () => {
  play('tap');
  const total = G.mess.length;
  const done = (state.mess[messKey()] || []).length;
  if (done >= total) toast('✨ A casa está arrumadinha! Obrigada!');
  else toast(`🧹 A Charllotte bagunçou a casa de noite!<br>Ache e toque em ${total - done} ${total - done === 1 ? 'coisa fora do lugar' : 'coisas fora do lugar'}.`, 3600);
});
$('#btn-hint').addEventListener('click', async () => {
  play('tap');
  $('#btn-hint').classList.remove('pulse');
  const h = G.h;
  if (G.hint === 0) {
    G.hint = 1;
    $('#roombar').querySelector(`[data-room="${h.room}"]`).classList.add('hinted');
    await openModal(`<div class="hint-card"><div class="hint-icon">💡</div><div><h2>Dica</h2><p>Estou <b>${ROOMS[h.room].prep}</b>!</p>
      <p class="small">Lembre: às vezes eu me escondo <b>dentro</b> das coisas. Toque nos móveis para abrir!</p>
      <button class="big-btn red" data-answer="ok">Entendi!</button></div></div>`);
  } else {
    G.hint = 2;
    G.thermo = true;
    await openModal(`<div class="hint-card"><div class="hint-icon">🌡️</div><div><h2>Termômetro mágico</h2>
      <p>Agora toque nos lugares da casa. Quanto mais <b>quente</b>, mais perto de mim você está!</p>
      <button class="big-btn red" data-answer="ok">Bora!</button></div></div>`);
  }
});

// ---- toque e arraste ----
let ptr = null;
stage.addEventListener('pointerdown', (ev) => {
  if (ev.target.closest('button')) return;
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
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    const next = G.room + (dx < 0 ? 1 : -1);
    if (next > maxNavRoom() && next < ROOMS.length) toast(`🔒 Primeiro abra ${roomName(next - 1)}!`);
    goRoom(next);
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
  const lockEl = target.closest('.locked');
  if (lockEl) {
    const i = +lockEl.dataset.locked;
    if (roomReady(i)) return openRoom(i);
    play('locked');
    const left = ROOMS[i].cost - totalKeys();
    if (i === maxOpenRoom() + 1) toast(`🔒 Faltam ${left} ${left === 1 ? 'chave' : 'chaves'} para abrir ${roomName(i)}!`);
    else toast(`🔒 Primeiro abra ${roomName(i - 1)}!`);
    return;
  }
  const catEl = target.closest('.cat');
  if (catEl) return onCat(catEl.dataset.cat);
  if (target.closest('.yarnball')) {
    if (cats.toss()) play('whoosh');
    return;
  }
  const pumpkey = target.closest('.pumpkey');
  if (pumpkey) return onPumpkinKey(pumpkey, cx, cy);
  const pk = target.closest('.pkey');
  if (pk) return onPianoKey(pk, cx, cy);
  const oss = target.closest('.ossinho');
  if (oss) return onOssinho(oss);
  const keyEl = target.closest('.gkey');
  if (keyEl) return onKey(keyEl, cx, cy);
  if (target.closest('.charllotte')) return onFound(cx, cy);
  const decoy = target.closest('.decoy');
  if (decoy) return onDecoy(decoy);
  const mess = target.closest('.mess');
  if (mess) return onMess(mess, cx, cy);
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
    if (t.classList.contains('lights-on') || ['tree', 'lights', 'tent', 'pine'].includes(name)) t.classList.toggle('lights-on');
    if (name === 'lamp' || name === 'attic-lamp') t.classList.toggle('lamp-on');
    play(t.dataset.sfx);
    if (name === 'mailbox' && !G.camera) setTimeout(() => santaFlow(), 300);
    if (name === 'globe') indoorSnow();
    if (name === 'musicbox') musicBox(cx, cy);
    if (name === 'pumpkin') {
      const msg = state.pumpkinKey ? 'Hihi! A porta da Vila já está esperando por você!'
        : totalKeys() >= 25 ? 'Pegue a chave de abóbora que está em cima de mim!'
          : `Psiu... junte 25 chaves douradas e eu te dou uma chave mágica! (você tem ${totalKeys()})`;
      toast(`🎃 ${msg}`, 3600);
    }
  }
  thermo(cx, cy);
}

function thermo(cx, cy) {
  if (!G.thermo || G.found) return;
  const h = G.h;
  let label;
  let hot = false;
  if (G.room !== h.room) {
    label = '🧊 Gelado! Não estou neste cômodo';
  } else {
    const f = faceCenter(h);
    const t = clientToSvg(cx, cy);
    const dist = Math.hypot(t.x - f.x, t.y - f.y);
    if (dist < 70) { label = '🔥 Pelando!'; hot = true; } else if (dist < 160) { label = '♨️ Quente!'; hot = true; } else if (dist < 300) label = '🌤️ Morno...'; else label = '❄️ Frio!';
  }
  play(hot ? 'hot' : 'cold');
  floatLabel(label, cx, cy);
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

function burst(cx, cy, chars = ['✨', '⭐', '❄️', '🎉', '💖'], n = 16) {
  const { x, y } = stagePoint(cx, cy);
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = chars[i % chars.length];
    const a = (i / n) * Math.PI * 2;
    const dist = 60 + Math.random() * 70;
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
function speech(text, h = G.h) {
  const fc = faceCenter(h);
  speechAt(text, fc.x, fc.y, 46 * h.s);
}
function speechAt(text, fx, fy, rad) {
  clearSpeech();
  const top = svgToClient(fx, fy - rad);
  const bottom = svgToClient(fx, fy + rad);
  const sr = stage.getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'speech';
  el.textContent = text;
  const x = Math.min(Math.max(top.x - sr.left, 130), sr.width - 130);
  const above = top.y - sr.top > 110;
  el.style.left = `${x}px`;
  if (above) { el.style.top = `${top.y - sr.top - 8}px`; el.classList.add('above'); } else { el.style.top = `${bottom.y - sr.top + 8}px`; el.classList.add('below'); }
  $('#fx').appendChild(el);
  speechTimer = setTimeout(() => el.remove(), 4200);
}

function onFound(cx, cy) {
  const ch = G.ch;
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
  speech(G.h.found);
  speak(G.h.found);
  $('#btn-hint').classList.add('hidden');
  const k = keyOf(G.day);
  const newSticker = !state.stk[k];
  if (newSticker) {
    const before = totalKeys();
    state.stk[k] = true;
    save();
    afterKeys(before, cx, cy);
  }
  setTimeout(() => {
    $('#btn-camera').textContent = '📸 Tirar a foto!';
    $('#btn-camera').classList.remove('hidden');
    $('#btn-camera').classList.add('pop');
    if (newSticker) toast(`🎁 Você ganhou um adesivo novo: <span class="emoji-big">${DAY_STICKERS[G.day % DAY_STICKERS.length]}</span>`, 3000);
    updateGiftButtons();
    if (pendingGifts().length) setTimeout(() => toast('🎁 A <b>novidade do dia</b> está pronta! Toque no presente ao lado.', 3400), newSticker ? 3300 : 0);
  }, 1500);
}

function indoorSnow() {
  const fx = $('#fx');
  for (let i = 0; i < 46; i++) {
    const el = document.createElement('i');
    el.className = 'indoor-flake';
    const size = 4 + Math.random() * 7;
    el.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 2.5}s`;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 9000);
  }
}

function musicBox(cx, cy) {
  const secs = playSong();
  const notes = ['♪', '♫', '♬'];
  for (let i = 0; i < Math.floor(secs / 0.6); i++) {
    setTimeout(() => floatLabel(notes[i % 3], cx + (Math.random() - 0.5) * 60, cy - 10), i * 600);
  }
}

function onPianoKey(el, cx, cy) {
  const i = +el.dataset.note;
  playNote(PIANO[i], 0, 0.6);
  el.classList.add('hit');
  setTimeout(() => el.classList.remove('hit'), 160);
  floatLabel(['♪', '♫'][i % 2], cx, cy);
}

function onPumpkinKey(el, cx, cy) {
  el.classList.add('got');
  setTimeout(() => el.remove(), 750);
  state.pumpkinKey = true;
  save();
  play('magic');
  vibrate([30, 60, 30]);
  burst(cx, cy, ['🎃', '✨', '🦇', '⭐'], 16);
  setTimeout(() => toast('🎃 Você achou a <b>chave de abóbora</b>!<br>Ela abre uma porta secreta depois do sótão...', 4200), 500);
  refreshLocks();
}

function onOssinho(el) {
  boing(el);
  play('bones');
  vibrate(15);
  const h = G.h;
  let text = OSSINHO_LINES[Math.floor(Math.random() * OSSINHO_LINES.length)];
  if (!G.found && Math.random() < 0.3) text = `Psiu! Acho que vi a Charllotte ${ROOMS[h.room].prep}!`;
  speechAt(`Ossinho: ${text}`, 6 * RW + 866, 452 - 0.5 * 250, 44);
  speak(text, 'oss');
}

function onCat(id) {
  const c = cats && cats.pet(id);
  if (!c) return;
  if (c.special) setTimeout(() => { if (cats.toss()) play('whoosh'); }, 700);
  play('meow');
  setTimeout(() => play('purr'), 550);
  vibrate(15);
  const hx = c.x + c.dir * 9 * c.s;
  const hy = c.y - 66 * c.s;
  const p = svgToClient(hx, hy);
  burst(p.x, p.y, ['💖', '🐾', '💕'], 8);
  const h = G.h;
  let text = c.lines[Math.floor(Math.random() * c.lines.length)];
  if (!G.found && Math.random() < 0.3 && !c.special) text = `Miau! Acho que vi a Charllotte ${ROOMS[h.room].prep}! 😼`;
  if (c.special) {
    // o Jack ajuda a achar a chave dourada
    const k = keyOf(G.day);
    const spot = KEY_SPOTS[state.keySpot[k]];
    if (spot && !state.keyFound[k] && roomOpen(spot.room) && Math.random() < 0.5) text = `Miau! Acho que a chave dourada está ${ROOMS[spot.room].prep}! ⭐`;
  }
  speechAt(`${c.name}: ${text}`, hx, hy, 24 * c.s);
}

function onDecoy(el) {
  const v = el.dataset.variant;
  const o = HIDEOUTS[+el.dataset.hid];
  el.classList.remove('nope');
  void el.getBoundingClientRect();
  el.classList.add('nope');
  play('nope');
  vibrate(20);
  speech(`${DECOY_INFO[v]} Continue procurando!`, o);
  speak(DECOY_INFO[v], 'elf2');
}

function onKey(el, cx, cy) {
  const k = keyOf(G.day);
  if (state.keyFound[k]) return;
  el.classList.add('got');
  setTimeout(() => el.remove(), 750);
  vibrate([20, 40, 20]);
  play('reward');
  burst(cx, cy, ['🗝️', '✨', '⭐'], 12);
  const before = totalKeys();
  state.keyFound[k] = true;
  save();
  afterKeys(before, cx, cy);
  toast('🗝️ Você achou a chave dourada de hoje!', 2600);
}

function onMess(el, cx, cy) {
  const id = el.dataset.messId;
  el.classList.add('poof');
  setTimeout(() => el.remove(), 420);
  play('clean');
  burst(cx, cy, ['✨', '💫', '⭐'], 8);
  const k = messKey();
  state.mess[k] = [...new Set([...(state.mess[k] || []), id])];
  save();
  updateMessChip();
  const total = G.mess.length;
  const done = state.mess[k].filter((x) => G.mess.some((m) => m.id === x)).length;
  if (done >= total && !state.messDone[k]) {
    const before = totalKeys();
    state.messDone[k] = true;
    save();
    afterKeys(before, cx, cy);
    const list = unlockedStickers();
    const prize = list[list.length - 1];
    setTimeout(() => {
      play('reward');
      toast(`✨ Casa arrumada! Prêmio: adesivo <span class="emoji-big">${prize}</span> e +1 🗝️`, 3200);
    }, 450);
  } else if (done < total) {
    floatLabel(`🧹 ${done}/${total}`, cx, cy);
  }
}

// ---------------- CÂMERA ----------------
const ZOOMS = [320, 240, 170]; // unidades do cenário visíveis no visor
function vfSize() {
  const { W, H } = stageSize();
  return Math.min(H * 0.8, (W - 200) * 0.9);
}
function camView(centerX, centerY) {
  const { W, H } = stageSize();
  const ppu = vfSize() / ZOOMS[G.zoom];
  const w = W / ppu;
  const h = H / ppu;
  return clampCam({ x: centerX - w / 2, y: centerY - h / 2, w, h });
}
function clampCam(v) {
  const half = ZOOMS[G.zoom] / 2;
  const maxX = (maxOpenRoom() + 1) * RW;
  const cx = Math.max(half - 20, Math.min(maxX - half + 20, v.x + v.w / 2));
  const cy = Math.max(half - 40, Math.min(RH - half + 30, v.y + v.h / 2));
  return { x: cx - v.w / 2, y: cy - v.h / 2, w: v.w, h: v.h };
}

function enterCamera() {
  play('click');
  clearSpeech();
  const fa = freeArea();
  const sr = stage.getBoundingClientRect();
  const mid = clientToSvg(sr.left + (fa.x0 + fa.x1) / 2, sr.top + fa.H / 2);
  G.camera = true;
  $('#game').classList.add('camera-mode');
  $('#btn-back').textContent = '✖';
  $('#btn-camera').classList.add('hidden');
  const vf = vfSize();
  const el = $('#viewfinder');
  el.style.width = `${vf}px`;
  el.style.height = `${vf}px`;
  animateVB(camView(mid.x, mid.y), 450);
}

function exitCamera() {
  G.camera = false;
  $('#game').classList.remove('camera-mode');
  $('#btn-back').textContent = '🏠';
  const cx = vb.x + vb.w / 2;
  G.room = Math.max(0, Math.min(maxOpenRoom(), Math.floor(cx / RW)));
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
  const a = clientToSvg(r.left, r.top);
  const b = clientToSvg(r.right, r.bottom);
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
  const face = G.ch.querySelector('.ch-face').getBoundingClientRect();
  const stars = computeStars(face, vfr);
  const jackEl = svg.querySelector('.cat[data-cat="jack"] .flip');
  G.jackInPhoto = !!jackEl && computeStars(jackEl.getBoundingClientRect(), vfr) > 0;
  if (stars === 0) {
    G.busy = false;
    await wait(250);
    toast('Ops! A Charllotte ficou fora da foto! 🙈<br>Arraste até ela aparecer no quadrado.', 3200);
    return;
  }
  try {
    const img = await renderRegion(svg, screenToSvgRect(vfr));
    const cv = document.createElement('canvas');
    cv.width = img.width || 880;
    cv.height = img.height || 880;
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    G.photoImg = cv;
    G.photoURL = cv.toDataURL('image/jpeg', 0.9);
    await resultFlow(stars);
  } catch (err) {
    console.error(err);
    toast('Não consegui revelar a foto. Tente de novo!');
  }
  G.busy = false;
}

const STAR_MSG = ['', 'Boa! Mas dá para enquadrar melhor...', 'Ficou ótima!', 'Foto PERFEITA! Você é fotógrafo profissional!'];

async function resultFlow(stars) {
  let stickers = [];
  let first = true;
  for (;;) {
    const blob = await composePolaroid(G.photoImg, { title: `${dayTitle(G.day)} · ${dayDate(G.day)}`, caption: G.h.caption, stars, stickers });
    const url = URL.createObjectURL(blob);
    const p = openModal(`<div class="result">
      <img class="polaroid ${first ? 'develop' : ''}" src="${url}" alt="Foto da Charllotte"/>
      <div class="result-side">
        <div class="stars">${[0, 1, 2].map((i) => `<span class="star ${i < stars ? 'on' : ''}" style="animation-delay:${first ? 0.25 + i * 0.25 : 0}s">★</span>`).join('')}</div>
        <p class="result-msg">${STAR_MSG[stars]}</p>
        <div class="col">
          <button class="big-btn blue" data-answer="decorate">🎨 Decorar com adesivos</button>
          <div class="row"><button class="big-btn grey" data-answer="retake">Tirar outra</button><button class="big-btn red" data-answer="save">Guardar no álbum</button></div>
        </div>
      </div>
    </div>`, 'result-card');
    if (first) for (let i = 0; i < stars; i++) setTimeout(() => { try { sfx.star(i); } catch { /* */ } }, 300 + i * 250);
    first = false;
    const a = await p;
    URL.revokeObjectURL(url);
    if (a === 'decorate') {
      const res = await stickerEditor(stickers);
      if (res) stickers = res;
      continue;
    }
    if (a === 'save') await saveFlow(blob, stars);
    return;
  }
}

async function saveFlow(blob, stars) {
  const k = keyOf(G.day);
  const prev = state.found[k];
  if (prev && prev.stars > stars) {
    const keep = await openModal(`<div class="hint-card"><div class="hint-icon">🤔</div><div><h2>Trocar a foto?</h2><p>A foto que já está no álbum tem <b>${prev.stars}</b> ${prev.stars === 1 ? 'estrela' : 'estrelas'}. Quer trocar pela nova?</p>
      <div class="row"><button class="big-btn grey" data-answer="keep">Manter a antiga</button><button class="big-btn red" data-answer="swap">Trocar</button></div></div></div>`);
    if (keep !== 'swap') { exitCamera(); return; }
  }
  await putPhoto(k, blob);
  state.jackPhotos = state.jackPhotos.filter((x) => x !== k);
  if (G.jackInPhoto) state.jackPhotos.push(k);
  const before = totalKeys();
  state.found[k] = { stars: Math.max(stars, prev ? prev.stars : 0), t: Date.now() };
  save();
  const gained = afterKeys(before);
  play('sparkle');
  exitCamera();
  $('#btn-camera').textContent = '📸 Tirar outra foto';
  $('#btn-camera').classList.remove('pop');
  if (G.day === TOTAL_DAYS - 1) {
    await showGoodbye();
    renderAlbum();
    return;
  }
  const remaining = G.mess.length - (state.mess[k] || []).length;
  const keyHidden = G.day >= HIDDEN_KEY_FROM && !state.keyFound[k] && state.keySpot[k] >= 0;
  const next = await openModal(`<div class="hint-card">
    <div class="hint-icon">📔</div><div><h2>Foto guardada!</h2>
    <p>Ela já está no seu álbum de Natal. ${G.day === S.today ? 'Amanhã de manhã eu me escondo de novo!' : ''}</p>
    ${gained ? '<p class="small">🗝️ <b>+1 chave dourada</b> pela foto perfeita!</p>' : stars < 3 ? '<p class="small">⭐ Foto com 3 estrelas vale +1 chave dourada!</p>' : ''}
    ${remaining > 0 ? `<p class="small">🧹 Ainda tem ${remaining} ${remaining === 1 ? 'bagunça' : 'bagunças'} pela casa. Arrume tudo e ganhe um adesivo e uma chave!</p>` : ''}
    ${keyHidden ? '<p class="small">🗝️ A chave dourada de hoje ainda está escondida pela casa!</p>' : ''}
    <div class="col">
      <button class="big-btn green" data-answer="album">Ver meu álbum</button>
      <div class="row"><button class="big-btn grey" data-answer="phone">💾 Salvar no celular</button><button class="big-btn red" data-answer="play">Brincar na casa</button></div>
    </div></div></div>`);
  if (next === 'album') renderAlbum();
  else if (next === 'phone') { downloadPhoto(blob, G.day); toast('Foto salva nos Downloads do celular! 📲'); }
}

// ---- editor de adesivos ----
function stickerEditor(current) {
  const items = current.map((s) => ({ ...s }));
  let sel = items.length ? items.length - 1 : -1;
  const list = unlockedStickers();
  const p = openModal(`<div class="stk-editor">
    <div class="stk-photo" id="stk-photo"><img src="${G.photoURL}" alt=""/></div>
    <div class="stk-side">
      <h2>Decore sua foto!</h2>
      <p class="small">Toque num adesivo para colocar. Arraste para mudar de lugar.</p>
      <div class="stk-tray">${list.map((e) => `<button class="stk-pick" data-e="${e}">${e}</button>`).join('')}</div>
      <div class="stk-tools"><button class="round-btn" data-t="smaller">➖</button><button class="round-btn" data-t="bigger">➕</button><button class="round-btn" data-t="rot">↻</button><button class="round-btn" data-t="del">🗑️</button></div>
      <div class="row"><button class="big-btn grey" data-answer="cancel">Voltar</button><button class="big-btn red" data-answer="ok">Pronto!</button></div>
    </div>
  </div>`, 'stk-card');
  const photo = $('#stk-photo');
  const render = () => {
    const px = photo.getBoundingClientRect().width || 300;
    photo.querySelectorAll('.stk').forEach((n) => n.remove());
    items.forEach((it, i) => {
      const el = document.createElement('span');
      el.className = `stk ${i === sel ? 'sel' : ''}`;
      el.textContent = it.e;
      el.style.left = `${it.x * 100}%`;
      el.style.top = `${it.y * 100}%`;
      el.style.fontSize = `${it.s * px}px`;
      el.style.fontFamily = EMOJI_FONT;
      el.style.transform = `translate(-50%, -50%) rotate(${it.r}deg)`;
      el.dataset.i = i;
      photo.appendChild(el);
    });
  };
  let drag = null;
  photo.addEventListener('pointerdown', (ev) => {
    const t = ev.target.closest('.stk');
    if (!t) { sel = -1; render(); return; }
    sel = +t.dataset.i;
    const r = photo.getBoundingClientRect();
    drag = { id: ev.pointerId, ox: ev.clientX, oy: ev.clientY, x: items[sel].x, y: items[sel].y, w: r.width };
    try { photo.setPointerCapture(ev.pointerId); } catch { /* */ }
    render();
  });
  photo.addEventListener('pointermove', (ev) => {
    if (!drag || ev.pointerId !== drag.id || sel < 0) return;
    items[sel].x = Math.max(0, Math.min(1, drag.x + (ev.clientX - drag.ox) / drag.w));
    items[sel].y = Math.max(0, Math.min(1, drag.y + (ev.clientY - drag.oy) / drag.w));
    const el = photo.querySelector(`.stk[data-i="${sel}"]`);
    if (el) { el.style.left = `${items[sel].x * 100}%`; el.style.top = `${items[sel].y * 100}%`; }
  });
  const end = () => { drag = null; };
  photo.addEventListener('pointerup', end);
  photo.addEventListener('pointercancel', end);
  $('#modal-card').querySelectorAll('.stk-pick').forEach((b) => b.addEventListener('click', () => {
    play('tap');
    const spots = [[0.17, 0.17], [0.83, 0.17], [0.17, 0.83], [0.83, 0.83], [0.5, 0.13], [0.13, 0.5], [0.87, 0.5], [0.5, 0.87]];
    const [x, y] = spots[items.length % spots.length];
    items.push({ e: b.dataset.e, x, y, s: 0.2, r: (items.length % 2 ? 12 : -12) });
    sel = items.length - 1;
    render();
  }));
  $('#modal-card').querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => {
    if (sel < 0) { toast('Toque primeiro num adesivo da foto 😉', 1800); return; }
    play('tap');
    const it = items[sel];
    if (b.dataset.t === 'smaller') it.s = Math.max(0.08, it.s - 0.04);
    if (b.dataset.t === 'bigger') it.s = Math.min(0.5, it.s + 0.04);
    if (b.dataset.t === 'rot') it.r = (it.r + 20) % 360;
    if (b.dataset.t === 'del') { items.splice(sel, 1); sel = -1; }
    render();
  }));
  requestAnimationFrame(render);
  return p.then((a) => (a === 'ok' ? items : null));
}

$('#btn-camera').addEventListener('click', enterCamera);
$('#btn-shutter').addEventListener('click', shoot);
$('#btn-zoom-in').addEventListener('click', () => setZoom(1));
$('#btn-zoom-out').addEventListener('click', () => setZoom(-1));

// ---------------- ÁLBUM ----------------
let albumUrls = [];
async function renderAlbum() {
  S = adventure();
  albumUrls.forEach((u) => URL.revokeObjectURL(u));
  albumUrls = [];
  const grid = $('#album-grid');
  grid.innerHTML = range(daysSoFar()).map((d) => {
    const f = isFound(d);
    const av = available(d);
    const cls = f ? 'found' : av ? 'open' : 'locked';
    const isToday = d === S.today;
    return `<button class="album-card ${cls} ${isToday ? 'today' : ''}" data-day="${d}">
      <span class="ac-date">${dayTitle(d)}</span>
      <span class="ac-body">${f ? '<img alt=""/>' : av ? '<span class="ac-q">?</span>' : '<span class="ac-lock">🔒</span>'}</span>
      ${f ? `<span class="ac-stars">${'★'.repeat(state.found[keyOf(d)].stars)}</span>` : av ? '<span class="ac-tag">Procurar</span>' : ''}
    </button>`;
  }).join('');
  const jackKeys = state.jackPhotos.filter((k) => state.found[k]);
  if (jackKeys.length) {
    grid.insertAdjacentHTML('afterbegin', `<div class="album-section">⭐ Fotos com o Jack</div>${jackKeys.map((k) => {
      const d = +k.split('-')[1];
      return `<button class="album-card found jack-card" data-day="${d}"><span class="ac-date">⭐ ${dayTitle(d)}</span><span class="ac-body"><img alt=""/></span><span class="ac-stars">Jack</span></button>`;
    }).join('')}<div class="album-section">📔 Todos os dias</div>`);
  }
  $('#album-progress').textContent = `📷 ${foundCount()} · ⭐ ${unlockedStickers().length} · 🗝️ ${totalKeys()}`;
  $('#album-footer').innerHTML = (foundCount() ? '<button class="big-btn green" id="btn-album-all">💾 Baixar o álbum completo</button>' : '') +
    (isFound(TOTAL_DAYS - 1) ? '<button class="big-btn red" id="btn-goodbye">💌 Ler a carta de Natal</button>' : '');
  const all = $('#btn-album-all');
  if (all) all.addEventListener('click', () => { play('tap'); downloadAlbum(); });
  const gb = $('#btn-goodbye');
  if (gb) gb.addEventListener('click', () => showGoodbye());
  grid.querySelectorAll('.album-card').forEach((b) => b.addEventListener('click', () => onAlbumCard(+b.dataset.day)));
  show('album');
  for (let d = 0; d < daysSoFar(); d++) {
    if (!isFound(d)) continue;
    const blob = await getPhoto(keyOf(d));
    const imgs = grid.querySelectorAll(`[data-day="${d}"] img`);
    if (blob && imgs.length) {
      const u = URL.createObjectURL(blob);
      albumUrls.push(u);
      imgs.forEach((img) => { img.src = u; });
    }
  }
}

// junta todas as polaroids numa imagem só (uma por 30 fotos) e baixa no celular
async function downloadAlbum() {
  const days = range(daysSoFar()).filter(isFound);
  if (!days.length) { toast('Ainda não tem fotos no álbum!'); return; }
  toast('📔 Montando o álbum... só um instante!', 2400);
  try {
    await document.fonts.load('700 60px Fredoka');
  } catch { /* fonte padrão */ }
  const PER = 30;
  const COLS = 6;
  const CW = 300;
  const CH = Math.round(CW * 1210 / 1000);
  const GAP = 34;
  const HEAD = 170;
  for (let page = 0; page * PER < days.length; page++) {
    const chunk = days.slice(page * PER, page * PER + PER);
    const rows = Math.ceil(chunk.length / COLS);
    const cv = document.createElement('canvas');
    cv.width = COLS * (CW + GAP) + GAP;
    cv.height = HEAD + rows * (CH + GAP) + GAP;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#B3122E';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = '#FFF3E6';
    ctx.fillRect(16, 16, cv.width - 32, cv.height - 32);
    ctx.fillStyle = '#B3122E';
    ctx.textAlign = 'center';
    ctx.font = '700 64px Fredoka, "Arial Rounded MT Bold", sans-serif';
    ctx.fillText(`Álbum de Natal da ${nome()}`, cv.width / 2, 92);
    ctx.font = '500 30px Fredoka, sans-serif';
    ctx.fillStyle = '#6B5B53';
    const pages = Math.ceil(days.length / PER);
    ctx.fillText(`Cadê a Charllotte? · ${days.length} ${days.length === 1 ? 'foto' : 'fotos'}${pages > 1 ? ` · parte ${page + 1} de ${pages}` : ''}`, cv.width / 2, 140);
    for (let i = 0; i < chunk.length; i++) {
      const blob = await getPhoto(keyOf(chunk[i]));
      if (!blob) continue;
      const bmp = await createImageBitmap(blob);
      const x = GAP + (i % COLS) * (CW + GAP);
      const y = HEAD + Math.floor(i / COLS) * (CH + GAP);
      ctx.save();
      ctx.translate(x + CW / 2, y + CH / 2);
      ctx.rotate(((i % 3) - 1) * 0.025);
      ctx.shadowColor = 'rgba(0,0,0,.25)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(bmp, -CW / 2, -CH / 2, CW, CH);
      ctx.restore();
    }
    const out = await new Promise((resolve) => cv.toBlob(resolve, 'image/jpeg', 0.88));
    const url = URL.createObjectURL(out);
    const a = document.createElement('a');
    a.href = url;
    a.download = `album-charllotte${pages > 1 ? `-parte-${page + 1}` : ''}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  play('sparkle');
  toast('📔 Álbum salvo nos Downloads do celular!', 3200);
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
    <div class="result-side"><div class="col">
      <button class="big-btn green" data-answer="phone">💾 Salvar no celular</button>
      ${share ? '<button class="big-btn blue" data-answer="share">📤 Enviar para a família</button>' : ''}
      <button class="big-btn grey" data-answer="again">🔍 Procurar de novo</button>
      <button class="big-btn red" data-answer="close">Fechar</button>
    </div></div></div>`, 'result-card');
  URL.revokeObjectURL(url);
  if (a === 'phone') { downloadPhoto(blob, d); toast('Foto salva nos Downloads do celular! 📲'); }
  if (a === 'share') sharePhoto(blob, d);
  if (a === 'again') startDay(d);
}

$('#btn-album-back').addEventListener('click', () => { play('tap'); renderHome(); });

// ---------------- guarda-roupa ----------------
async function openWardrobe() {
  const owned = ownedItems();
  const manual = state.wear && state.wear.mode === 'manual';
  const sel = manual ? { ...(state.wear.items || {}) } : {};
  const novDay = (id) => {
    const k = Object.keys(NOVELTIES).find((n) => NOVELTIES[n].id === id);
    return k ? +k + 1 : null;
  };
  const p = openModal(`<div class="wardrobe">
    <svg class="wr-preview" id="wr-preview" viewBox="-80 -200 160 296"></svg>
    <div class="wr-side">
      <h2>👗 Guarda-roupa da Charllotte</h2>
      <div class="wr-grid">${WARDROBE.map((w) => {
        const has = owned.includes(w.id);
        return `<button class="wr-item ${has ? '' : 'locked'}" data-id="${w.id}" data-slot="${w.slot}" ${has ? '' : 'disabled'}>
          <span class="wr-icon">${has ? w.icon : '🔒'}</span><span class="wr-name">${w.name}</span>
          ${has ? '' : `<span class="wr-when">🎁 Novidade do Dia ${novDay(w.id)}</span>`}</button>`;
      }).join('')}</div>
      <label class="check"><input type="checkbox" id="wr-auto" ${manual ? '' : 'checked'}/> Deixar a Charllotte escolher (muda a cada dia)</label>
      <button class="big-btn red" data-answer="ok">Pronto!</button>
    </div>
  </div>`, 'wide');
  const auto = $('#wr-auto');
  const render = () => {
    const wearing = auto.checked ? accFor(S.today) : Object.values(sel);
    $('#wr-preview').innerHTML = charllotte({ arms: 'wave', legs: 'dangle', mouth: 'open', eyes: 'happy', acc: wearing });
    $('#modal-card').querySelectorAll('.wr-item').forEach((b) => b.classList.toggle('on', !auto.checked && sel[b.dataset.slot] === b.dataset.id));
  };
  $('#modal-card').querySelectorAll('.wr-item:not(.locked)').forEach((b) => b.addEventListener('click', () => {
    play('tap');
    auto.checked = false;
    const slot = b.dataset.slot;
    sel[slot] = sel[slot] === b.dataset.id ? null : b.dataset.id;
    render();
  }));
  auto.addEventListener('change', render);
  render();
  await p;
  state.wear = auto.checked ? { mode: 'auto' } : { mode: 'manual', items: sel };
  save();
  heroSVG();
}

// ---------------- início ----------------
function heroSVG() {
  $('#home-hero').innerHTML = `<svg viewBox="-80 -190 160 284" aria-label="Charllotte">${charllotte({ arms: 'wave', legs: 'dangle', mouth: 'open', acc: accFor(S.today) })}</svg>`;
}
$('#btn-wardrobe').addEventListener('click', () => { play('tap'); openWardrobe(); });

function snow() {
  const box = $('#snow');
  let s = '';
  for (let i = 0; i < 40; i++) {
    const size = 3 + Math.random() * 6;
    s += `<i style="left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${6 + Math.random() * 8}s;animation-delay:${-Math.random() * 14}s;opacity:${0.5 + Math.random() * 0.5}"></i>`;
  }
  box.innerHTML = s;
}

function onResize() {
  if ($('#game').classList.contains('hidden')) return;
  if (G.camera) {
    const vf = vfSize();
    $('#viewfinder').style.width = `${vf}px`;
    $('#viewfinder').style.height = `${vf}px`;
    setVB(camView(vb.x + vb.w / 2, vb.y + vb.h / 2));
  } else {
    goRoom(G.room, false);
  }
}
window.addEventListener('resize', onResize);
if (screen.orientation) screen.orientation.addEventListener('change', () => setTimeout(onResize, 200));

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !$('#home').classList.contains('hidden')) renderHome();
});

$('#app-version').textContent = `versão ${APP_VERSION}`;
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
