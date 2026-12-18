import { houseSVG, trailSVG, ROOMS, RW, RH, MESS, messSVG, lockedOverlay, KEY_SPOTS, keySVG, rng, starPath, PLACES, LOCATIONS, locOf } from './art.js';
import { charllotte, VARIANTS } from './charllotte.js';
import {
  HIDEOUTS, BACKUPS, TOTAL_DAYS, REMIX_POOL, VILA_HIDEOUTS, effDay, isoOf, adventureIndex, dateOfDay, dateLabel, dayTitle, GREETINGS,
  BASE_STICKERS, DAY_STICKERS, BONUS_STICKERS, DECOY_INFO, decoyCount, messFor, localFace,
  SANTA_REPLY_DAY, defaultSantaReply, KEY_RULES, HIDDEN_KEY_FROM, ROOM_OPEN_TEXT,
  noveltyFor, STICKER_PACKS, JACK_LETTER, NOVELTIES, WARDROBE, EXTRA_HIDEOUTS, HARD_HIDEOUTS, isHardDay, BEACH_HIDEOUTS,
} from './days.js';
import { play, unlockAudio, setMuted, sfx, PIANO, playNote, playSong, stopSong, songTimeline, songLength, freqOf, SONG_BOOK, onSongChange } from './audio.js';
import { loadState, saveState, clearState, putPhoto, getPhoto, delPhoto, clearPhotos, askPersistence, DEV_MODE, enterDev, exitDev } from './store.js';
import { exportBackup, readBackup, applyBackup } from './backup.js';
import { vinhetasHTML, wireVinhetas, loadVinheta, playVinheta, stopVinheta } from './vinhetas.js';
import { openPianoLesson, LESSONS } from './piano.js';
import { openPinball } from './pinball.js';
import { openPinballVila, pinVilaOrnSVG } from './pinball-vila.js';
import { pinballOrnSVG } from './pinball-cab.js';
import { conferirOntologia } from './ontologia.js';
import { missionFor, missionById } from './missions.js';
import { openTreeEditor, openGiftWrap, openGiftReveal, giftPileInner, treeParts, MAX_GIFTS, DEFAULT_TREE, pineBirdSpots, BIRD_PERCH } from './xmas.js';
import { initNatal, setClock, CLOCKS, NATAL_SPOTS, daysToEve, natalYear } from './natal.js';
import { initContagem, ctDate } from './contagem.js';
import { openSnowGame, snowmanSVG } from './boneco.js';
import { openDecorMode, decorLayerInner, DECOR_SPECIALS, DECOR_PRIZES } from './decor.js';
import { renderRegion, composePolaroid, downloadPhoto, sharePhoto, canShareFiles, EMOJI_FONT } from './photo.js';
import { createCats, CATS, catPortrait, depthSort } from './cats.js';
import { avatarPortrait, headThumb, normalizeLook, CLOSET, avItemsForNovelty, avatarSVG } from './avatar.js';
import { travelMapSVG, runTrip, runPortal, DESTINOS } from './travel.js';
import { runPonte } from './ponte.js';
import { initDev } from './dev.js';
import { initBeach } from './beach.js';
import { initActs, SING_SONGS, FACES } from './acts.js';
import { runBike, BIKE_MEDAL_STARS } from './bike.js';
import { initLucia, LC, luciaPortrait } from './lucia.js';
import { LUCIA_HIDEOUTS } from './lucia-rooms.js';
import { initSilvana, svPortrait } from './silvana.js';
import { SILVANA_HIDEOUTS } from './silvana-rooms.js';
import { INSIDE_HIDEOUTS } from './inside-hideouts.js';
import { CHANGES, pendingChanges, newsBody, newsAll, newsParents, cmpVersion } from './news.js';
import { createPlayer, GROUND_MIN, clampGround } from './player.js';
import { OBJECTS, USES, objSVG, objArt, spotFor, overlaySVG } from './props.js';
import { ossinhoSVG, ossinhoPortrait, ossinhoHead, OSSINHO_LINES, setOssLook } from './ossinho.js';
import { initVila, VILA_LESSONS } from './vila.js';
import { initYaga } from './yaga.js';
import { initFabrica } from './fabrica.js';
import { runSki } from './ski.js';
import { yagaSVG } from './yaga-art.js';
import { initResmungo } from './resmungo.js';
import { resmungoSVG } from './resmungo-art.js';
import { OSS_AT, VILA_MORE_HIDEOUTS, OF_TOYS } from './vila-rooms.js';

// versão mostrada no canto da tela inicial (aumente a cada publicação)
export const APP_VERSION = '5.30';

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
// v4.1: o escritório entrou como 5º cômodo, então as posições salvas dos objetos mudaram
if (state.layout !== 2) { state.objPos = {}; state.layout = 2; saveState(state); }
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
// v5.11: pinball (recorde, fichas do dia, ajuda automática): state.pinball começa vazio
['stats', 'medals', 'postcards', 'unlocks', 'pinball'].forEach((k) => { state[k] = state[k] || {}; });
// v5.22: a mesa da Vila do pinball (recorde, pedidos do Ossinho já feitos, noites de Natal...): state.pinVila começa vazio
state.pinVila = state.pinVila || {};
// v5.13: state.tried = o que ela já fez pelo menos uma vez ('sing:jingle', 'face:laugh'...); state.hintDay = o último dia em que usou a dica
state.tried = state.tried || {};
// v5.13: state.medalLv = nível das medalhas que sobem (2 prata, 3 ouro; sem registro = bronze)
state.medalLv = state.medalLv || {};
// v5.15: Vila das Abóboras (aulas do Ossinho, brinquedos, xilofone...): state.vila começa vazio (vila.js completa o resto)
state.vila = state.vila || {};
// v5.24: barraca de chá (moedinhas de chocolate, o que comprou na lojinha, os enfeites escolhidos e a receita dela): começa vazio
state.barraca = state.barraca && typeof state.barraca === 'object' && !Array.isArray(state.barraca) ? state.barraca : {};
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
// no modo dev, o painel pode dar chaves extras (devKeys só existe no progresso de teste)
const totalKeys = () => range(daysSoFar()).reduce((s, d) => s + keysForDay(d), 0) + (DEV_MODE ? state.devKeys || 0 : 0);
// modo dev com "Tudo liberado": também libera roupas e enfeites especiais
const devAll = () => DEV_MODE && !!state.unlockAll;

const openedKey = (i) => `${S.year}-${ROOMS[i].id}`;
const freeAll = () => !!state.unlockAll || (DEBUG && !params.has('locks'));
// v5.15: a Oficina e o Morro Caracol da Vila abrem com as aulas de Natal do Ossinho (não com chaves)
const vilaLessons = () => ((state.vila && state.vila.lessons) || []).length;
function roomOpen(i) {
  if (ROOMS[i].lesson) return roomOpen(7) && (freeAll() || vilaLessons() >= ROOMS[i].lesson);
  if (!ROOMS[i].cost || freeAll()) return true;
  return !!state.opened[openedKey(i)];
}
// cada lugar (nossa casa, Casa de Praia...) é uma faixa de cômodos
// na Vila os lugares não ficam lado a lado: a faixa é só o lugar escolhido no mapa (G.vroom)
function locRange(loc) {
  const L = LOCATIONS[loc] || LOCATIONS.casa;
  if (!L.rooms) return L;
  const v = L.rooms.includes(G.vroom) ? G.vroom : L.start;
  return { ...L, first: v, last: v, start: v };
}
const LOC = () => locRange(G.loc);
function maxOpenRoom(loc = G.loc) {
  const L = locRange(loc);
  let m = L.first;
  for (let i = L.first; i <= L.last; i++) { if (roomOpen(i)) m = i; else break; }
  return m;
}
// dá para ir até a porta trancada logo depois do último cômodo aberto
const maxNavRoom = () => Math.min(LOC().last, maxOpenRoom() + 1);
const roomReady = (i) => !ROOMS[i].lesson && !roomOpen(i) && i === maxOpenRoom(locOf(i)) + 1 &&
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
  // a árvore que ela enfeitou e os presentes embrulhados (v5.8)
  F.tree = state.tree || null;
  F.gifts = state.gifts || [];
  // v5.13: o pinheiro do quintal enfeitado e o boneco de neve dela
  F.pine = state.pine || null;
  F.snowman = state.snowman || null;
  // v5.11: a máquina de pinball do sótão acende depois que ela acha a Charllotte do dia
  if (pinballLit()) F.add('pinballOn');
  // v5.15: o que o Ossinho já aprendeu (cada aula deixa um enfeite na Vila) e os brinquedos da prateleira da Oficina
  F.vilaL = new Set((state.vila && state.vila.lessons) || []);
  F.vilaTree = (state.vila && state.vila.tree) || null; // v5.17: a árvore torta da Praça enfeitada por ela
  F.vilaToys = (state.vila && state.vila.toys) || [];
  // v5.25: a Fábrica de Brinquedos (quadro da semana, museu, 3 erros, trenó coberto) e o nome no certificado e na mesa da Charllotte
  F.fab = fabrica ? fabrica.sceneData() : null;
  F.nome = nome();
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
  if (pick && pick[0] === 'p' && BEACH_HIDEOUTS[+pick.slice(1)]) return BEACH_HIDEOUTS[+pick.slice(1)];
  if (pick && pick[0] === 'l' && LUCIA_HIDEOUTS[+pick.slice(1)]) return LUCIA_HIDEOUTS[+pick.slice(1)];
  if (pick && pick[0] === 's' && SILVANA_HIDEOUTS[+pick.slice(1)]) return SILVANA_HIDEOUTS[+pick.slice(1)];
  if (pick && pick[0] === 'i' && INSIDE_HIDEOUTS[+pick.slice(1)]) return INSIDE_HIDEOUTS[+pick.slice(1)];
  if (pick && pick[0] === 'h' && HARD_HIDEOUTS[+pick.slice(1)]) return HARD_HIDEOUTS[+pick.slice(1)];
  // v5.15: v = um esconderijo da Vila das Abóboras (Praça, Oficina ou Morro Caracol)
  if (pick && pick[0] === 'v' && VILA_ALL[+pick.slice(1)]) return VILA_ALL[+pick.slice(1)];
  // v5.12: n24/n25 = esconderijo da véspera e do Natal pela data de verdade (nb = o reserva); n23... = o que ficou para trás
  if (pick && pick[0] === 'n') {
    const bk = pick[1] === 'b';
    const i = +pick.slice(bk ? 2 : 1);
    const H = bk ? BACKUPS[i] : HIDEOUTS[i];
    if (H) return H;
  }
  if (d >= TOTAL_DAYS) return REMIX_POOL[pick && pick[0] === 'r' ? +pick.slice(1) : d % REMIX_POOL.length];
  return pick === 'backup' && BACKUPS[d] ? BACKUPS[d] : HIDEOUTS[d];
}

function vibrate(ms) {
  try { navigator.vibrate && navigator.vibrate(ms); } catch { /* */ }
}

// v5.15: os esconderijos da Vila (os 2 antigos da Praça + os da Oficina e do Morro). Só cresce no fim.
const VILA_ALL = [...VILA_HIDEOUTS, ...VILA_MORE_HIDEOUTS];
// dias em que ela atravessa o portal para se esconder na Vila (Dia 21, 23 e 24), se a Vila já estiver aberta
const VILA_DAYS = [20, 22, 23];
// onde ela aparece ao entrar em cada lugar da Vila (longe dos esconderijos de baixo)
const VILA_LAND = { 7: 220, 22: 200, 23: 600 };
let vila = null; // v5.15: mapa e brincadeiras da Vila das Abóboras (initVila, mais abaixo)
let yaga = null; // v5.18: a Vovó Yaga na Praça da Vila (initYaga, mais abaixo)
let fabrica = null; // v5.25: a Fábrica de Brinquedos do Polo Norte (initFabrica, mais abaixo)
let cats = null;
let beach = null; // brincadeiras da Casa de Praia (initBeach, mais abaixo)
let lucia = null; // moradores da casa da Lúcia (initLucia, mais abaixo)
let silvana = null; // moradores e piscina da casa da vó Silvana (initSilvana, mais abaixo)
// a casa da vó abre com 20 chaves douradas (no alfinete do mapa). Se os pais disserem que a família está lá, já está aberta.
const SILVANA_KEYS_NEED = 20;
const silvanaOpen = () => !!state.silvanaOpen || state.where === 'silvana' || !!state.unlockAll || (DEBUG && !params.has('locks'));

// ---- dificuldade da caça (área dos pais) ----
// fácil = como era antes; médio (padrão) e difícil: Charllotte menor, cartinha em charada, dica demora a liberar,
// pistas no chão só na 2ª dica, mais Charllottes falsas e alguns dias escondida dentro dos móveis
const LEVELS = {
  facil: { name: 'Fácil', desc: 'como era antes', size: 1, riddle: false, wait: 0, gap: 0, decoys: 0, inside: 0 },
  medio: { name: 'Médio', desc: 'menor, charadas, dica depois de 30 s', size: 0.86, riddle: true, wait: 30, gap: 15, decoys: 1, inside: 3 },
  dificil: { name: 'Difícil', desc: 'bem escondida, dica depois de 1 min', size: 0.74, riddle: true, wait: 60, gap: 30, decoys: 2, inside: 2 },
};
const LEVEL = () => LEVELS[state.level] || LEVELS.medio;
// o tamanho dela (e das falsas) muda com o nível
const tuneHideout = (h) => (h && !h.ctr && LEVEL().size !== 1 ? { ...h, s: +(h.s * LEVEL().size).toFixed(3) } : h);
let acts = null; // brincadeiras do balão (initActs, mais abaixo)
let natal = null; // v5.12: Noite de Natal nas datas de verdade (initNatal, mais abaixo)
let contagem = null; // v5.23: contagem para o Natal, de 17 a 24/12 (initContagem, mais abaixo)
let resmungo = null; // v5.25: o Resmungo, o travesso do Natal (initResmungo, mais abaixo)
function show(id) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.toggle('hidden', el.id !== id));
  if (cats) { if (id === 'game') cats.start(); else cats.stop(); }
  if (player) { if (id === 'game') player.start(); else player.stop(); }
  if (beach) { if (id === 'game') beach.start(); else beach.stop(); }
  if (natal) {
    if (id === 'game') natal.start(); else natal.stop();
    if (id === 'home') natal.homeStart($('#home')); else natal.homeStop($('#home'));
  }
  if (resmungo) { if (id === 'game') resmungo.start(); else resmungo.stop(); }
  if (id !== 'game') closeBubble();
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
  // v5.11: o pinball fica em pé; enquanto ele está aberto, não vira a tela de volta
  if (!IS_TOUCH || document.body.classList.contains('pb-open')) return;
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
const VOICES = { elf: { pitch: 1.75, rate: 1.05 }, elf2: { pitch: 1.35, rate: 1.1 }, santa: { pitch: 0.7, rate: 0.88 }, oss: { pitch: 0.85, rate: 1.12 }, adult: { pitch: 1.05, rate: 1.02 }, yaga: { pitch: 1.2, rate: 0.92 } };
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
  // v5.24.1: o que tem .no-read não é lido (na cartinha de novidades: a linha "E mais" e a assinatura)
  const parts = [...card.querySelectorAll('.letter-greet, .letter-body, .letter-sign:not(.no-read)')].map((el) => {
    const cl = el.cloneNode(true);
    cl.querySelectorAll('button, .news-parents, .no-read').forEach((b) => b.remove());
    cl.querySelectorAll('.news-txt > *').forEach((t) => t.append('. ')); // pausa entre o título e a frase
    return cl.textContent;
  });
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

// cls = classe a mais na carta; speakBtn = mostra o 🔊 Ouvir
function letterHTML({ title, greet, body, sign = 'Beijinhos,<br>Charllotte', button = 'Vou te achar!', face = miniFace(), extra = '', voice = 'elf', cls = '', speakBtn = true }) {
  return `<div class="letter${cls ? ` ${cls}` : ''}">
    <div class="letter-stripe"></div>
    <div class="letter-head">${face}<div class="letter-title">${title}</div>${speakBtn ? `<button class="speak-btn" data-speak="${voice}" aria-label="Ouvir">🔊 Ouvir</button>` : ''}${greet ? `<p class="letter-greet">${esc(greet)}</p>` : ''}</div>
    <div class="letter-main">
      <div class="letter-body">${body}</div>
      ${sign ? `<p class="letter-sign">${sign}</p>` : ''}
      ${extra}
      <button class="big-btn red" data-answer="ok">${button}</button>
    </div>
  </div>`;
}

function dayLetterBody(d) {
  const hd = hideoutFor(d);
  let body = `<p>${esc(LEVEL().riddle && hd.riddle ? hd.riddle : hd.letter)}</p>`;
  if (locOf(hideoutFor(d).room) === 'praia') body = '<p class="warn">🏖️ Psiu: eu viajei com vocês! Hoje eu me escondi na <b>Casa de Praia</b>.</p>' + body;
  if (locOf(hideoutFor(d).room) === 'lucia') body = '<p class="warn">🏢 Psiu: hoje eu fui junto visitar a <b>casa da Lúcia</b>! Será que o Tomás me viu?</p>' + body;
  if (locOf(hideoutFor(d).room) === 'silvana') body = '<p class="warn">🏡 Psiu: hoje eu fui com vocês para a <b>casa da vó Silvana</b>! Atravessei a ponte e tudo!</p>' + body;
  if (locOf(hideoutFor(d).room) === 'vila') body = '<p class="warn">🎃 Psiu: hoje eu fui para a <b>Vila das Abóboras</b>! Use o ✈️ Viajar e o portal mágico.</p>' + body;
  if (d >= HIDDEN_KEY_FROM && !state.keyFound[keyOf(d)]) {
    body += '<p class="warn">🗝️ Psiu: hoje eu também escondi uma <b>chave dourada</b> pela casa!</p>';
  }
  if (d === S.today && natal) body += natal.letterLine();
  if (d === S.today && features().has('prints')) {
    body += '<p class="warn">✨ Apareceram umas <b>pegadinhas brilhantes</b> pela casa... elas vão até o seu quarto. De quem será?</p>';
  }
  const nDec = decoyCount(d) + LEVEL().decoys;
  if (nDec > 0) {
    body += `<p class="warn">⚠️ Cuidado! Hoje tem ${nDec === 1 ? 'um elfo parecido' : `${nDec} elfos parecidos`} comigo pela casa. Eu sou a de gorro e saia <b>VERMELHOS</b>!</p>`;
  }
  return body;
}

function showLetter(d) {
  play('page');
  const greet = GREETINGS[d % GREETINGS.length].replace('{nome}', nome());
  return openLetter(letterHTML({ title: `✉️ Bilhete · ${dayTitle(d)}`, greet, body: dayLetterBody(d) }));
}

// ---- "✨ Chegou coisa nova!" (depois de cada atualização e no botão Novidades) ----
// devolve para onde ela quer ir ("go:lucia"...) ou null
// v5.24.1: cartinha curta (3 destaques + "E mais"); all = tem o botão "Ver tudo" com os textos longos
async function showNews(list, { all = false } = {}) {
  if (!list.length) return null;
  // v5.29: versão só com o "Para os pais" (nada para a criança): não abre a cartinha, só marca como vista
  if (!list.some((c) => c.items.length)) {
    state.seenVersion = APP_VERSION;
    save();
    updateNewsDot();
    return null;
  }
  play('gift');
  let a = await openLetter(letterHTML({
    title: '✨ Chegou coisa nova!',
    greet: `Psiu, ${nome()}!`,
    body: newsBody(list, { all }),
    // o quadrinho dos pais (fechado) e a assinatura na mesma linha, para a cartinha caber sem rolar
    extra: `<div class="news-foot">${newsParents(list)}<p class="letter-sign no-read">Beijinhos, Charllotte</p></div>`,
    button: 'Oba! Vamos brincar!',
    cls: 'news-card',
    sign: '',
  }));
  if (a === 'all') {
    // o "Ver tudo" não é lido em voz alta
    play('page');
    a = await openModal(letterHTML({
      title: '📜 Todas as novidades',
      greet: '',
      body: newsAll(list),
      extra: newsParents(list),
      button: 'Oba! Vamos brincar!',
      cls: 'news-card',
      speakBtn: false,
      sign: '',
    }), 'paper');
  }
  state.seenVersion = APP_VERSION;
  save();
  updateNewsDot();
  return typeof a === 'string' && a.startsWith('go:') ? a.slice(3) : null;
}
function updateNewsDot() {
  const dot = document.querySelector('#btn-news .news-dot');
  if (dot) dot.classList.toggle('hidden', cmpVersion(APP_VERSION, state.seenVersion) <= 0);
}
// botão "Experimentar" de cada novidade (o jogo já está aberto)
async function runGo(go) {
  if (!player) return;
  if (go === 'map') { openTravel(); return; }
  if (go === 'piano') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (G.room !== 3) goRoom(3);
    await wait(700);
    pianoLesson();
    return;
  }
  if (go === 'album') { renderAlbum(); return; }
  // v5.25: a Fábrica de Brinquedos do Polo Norte (montagem, quadro da semana, museu)
  if (['fabrica', 'montagem', 'quadroFab', 'museu'].includes(go) && fabrica) {
    if (G.loc !== 'fabrica') { await fabricaTrip(); if (G.loc !== 'fabrica') return; await wait(700); }
    if (go === 'montagem' || go === 'museu') { if (G.room !== 25) goRoom(25); await wait(700); }
    if (go === 'montagem') fabrica.montagemFlow(); else if (go === 'museu') fabrica.openMuseum(); else if (go === 'quadroFab') fabrica.openBoard();
    return;
  }
  if (go === 'arvore' || go === 'presente') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (G.room !== 0) goRoom(0);
    await wait(700);
    if (go === 'arvore') treeFlow(); else wrapFlow();
    return;
  }
  if (go === 'boneco' || go === 'pinheiro') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (!roomOpen(YARD)) { toast('☃️ O quintal abre com 6 chaves douradas. Continue me procurando! 🔑', 3400); return; }
    if (G.room !== YARD) goRoom(YARD);
    await wait(700);
    if (go === 'boneco') snowFlow(); else pineFlow();
    return;
  }
  if (go === 'decor') { await wait(300); decorFlow(); return; }
  // v5.23: a casinha das portinhas, na sala de casa
  if (go === 'casinha') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (G.room !== 0) goRoom(0);
    await wait(700);
    if (contagem) contagem.openHouse();
    return;
  }
  // v5.14: o livro de medalhas (em casa, passa no escritório para ela ver os quadros atrás do livro)
  // v5.16: medalhasVila = o livrinho aberto na página da Vila
  if (go === 'medalhas' || go === 'surpresas' || go === 'medalhasVila') {
    if (G.loc === 'casa' && roomOpen(OFFICE) && G.room !== OFFICE) { goRoom(OFFICE); await wait(800); }
    openMedals(go === 'surpresas' ? 'surpresa' : go === 'medalhasVila' ? 'vila' : 'caca');
    return;
  }
  // v5.17: as brincadeiras novas da Vila (roupas do Ossinho, guerra de neve, árvore torta)
  const VILA_GO = { ossRoupas: [22, 'openCloset'], neveVila: [23, 'snowFight'], arvoreVila: [7, 'treeFlow'] };
  if (VILA_GO[go]) {
    const [room, fn] = VILA_GO[go];
    if (!roomOpen(7)) { openTravel(); return; }
    if (!roomOpen(room)) {
      toast('🎃 Esse lugar da Vila ainda não abriu: as aulas do Ossinho abrem caminhos novos no mapa!', 4200);
      if (G.loc !== 'vila') travelTo('vila');
      return;
    }
    if (G.loc !== 'vila') await travelTo('vila', { vroom: room });
    else if (G.room !== room) enterVilaRoom(room);
    await wait(900);
    if (vila) vila[fn]();
    return;
  }
  // v5.25: o Resmungo. Leva para a sala: se ela ainda não conhece, ele apronta na hora (e se apresenta); se já conhece, mostra quem ele é
  if (go === 'resmungo') {
    if (state.resmungoOff || !resmungo) { toast('😾 O Resmungo está quietinho. Os pais podem deixar ele aprontar de novo na Área dos pais.', 4200); return; }
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (G.room !== 0) goRoom(0);
    await wait(900);
    if (resmungo.finalWaiting()) { resmungo.finalFlow(); return; } // dia 24 com a carta já achada: direto para o brinquedo dele
    if (resmungo.letterWaiting()) { toast(resmungo.letterHint(), 4600); return; }
    if (resmungo.known() || !(await resmungo.doPrank({ force: true }))) resmungo.intro(true);
    return;
  }
  // v5.18: a casinha da Vovó Yaga, na Praça da Vila (a Área dos pais pode ter desligado)
  if (go === 'yaga') {
    if (!roomOpen(7)) { openTravel(); return; }
    if (state.yagaOff || !yaga) { toast('🧹 A Vovó Yaga está descansando. Os pais podem chamar ela de volta na Área dos pais.', 4200); return; }
    if (G.loc !== 'vila') await travelTo('vila', { vroom: 7 });
    else if (G.room !== 7) enterVilaRoom(7);
    if (G.loc !== 'vila') return;
    await wait(900);
    yaga.flow();
    return;
  }
  // v5.15: a Vila das Abóboras (chega no mapa de cima). Ainda fechada: abre o mapa de viagem para ver o que falta
  if (go === 'vila') {
    if (G.loc === 'vila') { if (vila) vila.openMap(); return; }
    if (!roomOpen(7)) { openTravel(); return; }
    travelTo('vila');
    return;
  }
  if (go === 'bubble') { setTimeout(() => { if (player) { play('tap'); openBubble(1); } }, 300); return; }
  if (go === 'lucia') { if (G.loc !== 'lucia') travelTo('lucia'); else toast('🏢 Você já está na casa da Lúcia!', 2200); return; }
  if (go === 'silvana') {
    if (G.loc === 'silvana') { toast('🏡 Você já está na casa da vó Silvana!', 2200); return; }
    if (silvanaOpen()) { travelTo('silvana'); return; }
    // ainda fechada: abre o mapa para ela ver quantas chaves faltam
    openTravel();
    return;
  }
  // v5.10: brincar com o Jack (ele mora no céu estrelado e só desce depois que chega pela novidade do dia)
  if (go === 'jack') {
    if (G.loc === 'lucia') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    const j = cats && cats.find('jack');
    if (!j) { toast('⭐ O Jack ainda vai descer do céu estrelado. Continue procurando a Charllotte! 🐾', 3400); return; }
    const r = Math.floor(j.x / RW);
    if (r !== G.room && roomOpen(r)) { goRoom(r); await wait(800); }
    onCat('jack');
    return;
  }
  // v5.10: a barraca de chá da casa da vó (se a casa ainda estiver fechada, abre o mapa para ver quantas chaves faltam)
  if (go === 'barraca') {
    if (G.loc !== 'silvana') {
      if (!silvanaOpen()) { openTravel(); return; }
      await travelTo('silvana');
      if (G.loc !== 'silvana') return;
      await wait(600);
    }
    const ch = LOCATIONS.silvana.first + 2;
    if (G.room !== ch) { goRoom(ch); await wait(700); }
    if (silvana) silvana.ctx('cha');
    return;
  }
  // v5.11: o pinball do sótão (se a máquina ainda estiver desligada, o próprio pinballFlow avisa)
  if (go === 'pinball') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (!roomOpen(6)) { toast('🎰 O pinball está no sótão. Continue me procurando que o sótão abre logo! 🔑', 3400); return; }
    if (G.room !== 6) { goRoom(6); await wait(800); }
    pinballFlow();
    return;
  }
  // v5.22: a mesa da Vila (a mesma máquina do sótão, já escolhendo a mesa nova)
  if (go === 'pinVila') {
    if (G.loc !== 'casa') { await travelTo('casa'); if (G.loc !== 'casa') return; await wait(600); }
    if (!roomOpen(6)) { toast('🎰 O pinball está no sótão. Continue me procurando que o sótão abre logo! 🔑', 3400); return; }
    if (G.room !== 6) { goRoom(6); await wait(800); }
    pinballFlow(roomOpen(7) ? 'vila' : null);
    return;
  }
  // v5.12: onde ficam o pratinho e os presentes de Natal (onde a família está)
  if (go === 'natal') {
    const loc = NATAL_SPOTS[state.where] ? state.where : 'casa';
    if (G.loc !== loc) { await travelTo(loc); if (G.loc !== loc) return; await wait(600); }
    if (G.room !== NATAL_SPOTS[loc].room) goRoom(NATAL_SPOTS[loc].room);
    return;
  }
  if (go === 'japa') {
    if (G.loc !== 'lucia') await travelTo('lucia');
    if (G.loc !== 'lucia') return;
    if (G.room === LC.PORT) { await wait(900); await new Promise((res) => { player.walkTo(LC.PORT * RW + LC.ELEV_X, 470, () => runElevator(LC.SALA).then(res)); }); }
    else if (G.room !== LC.SALA) goRoom(LC.SALA);
    await wait(900);
    markNew('jantar');
    if (lucia) lucia.ctx('jantar');
  }
}
// selinhos "NOVO" (somem quando ela usa pela primeira vez)
const isNew = (key) => !(state.newSeen && state.newSeen[key]);
function markNew(key) {
  if (!key || !isNew(key)) return;
  state.newSeen = { ...(state.newSeen || {}), [key]: true };
  save();
}
const NEW_BUBBLE = ['acro', 'singmenu', 'facemenu', 'snake', 'decor'];
const CTX_NEW = { 'ctx:jantar': 'jantar', 'ctx:piano': 'piano', 'ctx:arvore': 'arvore', 'ctx:presente': 'presente', 'ctx:cha': 'bebidas', 'ctx:cadeira': 'sonecaJack', 'ctx:microfone': 'radio', 'ctx:pinball': 'pinball', 'ctx:boneco': 'boneco', 'ctx:pinheiro': 'pinheiro' };
// v5.22: depois que a Vila abre, o NOVO da máquina do sótão é da mesa nova
const newKeyOf = (id) => (NEW_BUBBLE.includes(id) ? id : id === 'ctx:pinball' && roomOpen(7) ? 'pinVila' : CTX_NEW[id] || null);
const nvTag = (on) => (on ? '<em class="nv">NOVO</em>' : '');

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
  PLACES.filter((pl) => state.postcards[pl.id]).forEach((pl) => list.push(pl.icon));
  // missões cumpridas dão o adesivo da missão
  Object.values(state.missions || {}).forEach((m) => { const ms = m && missionById(m.id); if (ms) list.push(ms.sticker); });
  // v5.23: as portinhas da casinha da sala (contagem para o Natal) dão um adesivo de Natal por dia
  if (contagem) list.push(...contagem.stickers());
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
  // v5.12: contagem para o Natal e os presentes do Papai Noel
  // v5.23: de 17 a 24/12, a corrente de papel em cima do botão já mostra quantas noites faltam (no lugar da linha do dia 23 e 24)
  const chain = contagem ? contagem.homeRender(st) : false;
  const nl = natal && !(chain && ['d23', 'd24'].includes(natal.phase())) ? natal.homeLine() : '';
  if (nl) st.innerHTML = `${nl}<br>${st.innerHTML}`;
  const nx = natal ? natal.homeExtra() : '';
  if (nx) extra.push(nx);
  const late = range(d).filter((i) => !isFound(i)).length;
  if (late) extra.push(`Tem ${late} ${late === 1 ? 'esconderijo atrasado' : 'esconderijos atrasados'} no álbum!`);
  extra.push(`🗝️ Você tem ${totalKeys()} ${totalKeys() === 1 ? 'chave dourada' : 'chaves douradas'}`);
  const ready = ROOMS.findIndex((_, i) => roomReady(i));
  if (ready >= 0) extra.push(`✨ Você já pode abrir ${roomName(ready)}! Vá até a porta trancada.`);
  if (DEV_MODE) extra.push('🛠️ Modo dev: progresso de teste (o de verdade está guardado)');
  else if (state.unlockAll) extra.push('🔓 Modo de teste ligado');
  $('#home-extra').innerHTML = extra.map(esc).join('<br>');
  $('#album-count').textContent = `${foundCount()}`;
  const santa = $('#btn-santa');
  santa.classList.toggle('pulse', replyAvailable());
  santa.innerHTML = replyAvailable() ? '📬 Resposta do Papai Noel!' : state.santa.sent ? '📮 Minha carta' : '📮 Carta pro Papai Noel';
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔇';
  updateGiftButtons();
  updateNewsDot();
  updateMissionBtn();
  show('home');
}
$('#btn-home-mission').addEventListener('click', async () => { play('tap'); await showMission(S.today); renderHome(); });
$('#btn-mission').addEventListener('click', () => { play('tap'); showMission(G.day); });

$('#btn-play').addEventListener('click', () => {
  play('tap');
  startDay(S.today);
});
$('#btn-album').addEventListener('click', () => { play('tap'); renderAlbum(); });
// rever as novidades a qualquer hora (as últimas versões), com o "Ver tudo"
$('#btn-news').addEventListener('click', async () => {
  play('tap');
  const go = await showNews(CHANGES.slice(0, 3), { all: true });
  if (go) { G.pendingGo = go; startDay(S.today); }
});
$('#btn-santa').addEventListener('click', () => { play('tap'); santaFlow(); });
$('#btn-sound').addEventListener('click', () => {
  state.sound = !state.sound;
  setMuted(!state.sound);
  save();
  $('#btn-sound').textContent = state.sound ? '🔊' : '🔇';
  play('tap');
});

const HERO_LINES = ['Oi! Vamos brincar?', 'Hihihi!', 'Eu adoro o Natal!', 'Será que você me acha hoje?', 'Psiu! É segredo!', 'Plim plim!',
  // v5.15.2: falas novas (servem antes e depois de achar: nada aqui diz onde ela está)
  'Hoje eu acordei cedinho só para me esconder! 🤫', 'Elfa anda na pontinha do pé para ninguém ouvir! 👣',
  'Já contei para o Papai Noel tudo de bom que você fez! 🎅', 'Você é a melhor caçadora de elfas do mundo! ⭐'];
$('#home-hero').addEventListener('click', (ev) => {
  if (ev.target.closest('.hero-av')) { play('tap'); openCloset('eu'); return; }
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

// v5.25: o contador do Resmungo para os pais medirem se cansa (feitas, desfeitas e flagras)
function resCountHTML() {
  const c = resmungo ? resmungo.counts() : { feitas: 0, desfeitas: 0, flagras: 0, bolinhas: 0, congeladas: 0 };
  return `<p class="small">😾 Travessuras do Resmungo: ${c.feitas} feitas, ${c.desfeitas} desfeitas, ${c.flagras} ${c.flagras === 1 ? 'flagra' : 'flagras'}${c.congeladas ? `, ${c.congeladas} ${c.congeladas === 1 ? 'congelada' : 'congeladas'} com as estrelinhas mágicas` : ''}${c.bolinhas ? `, ${c.bolinhas} bolinhas desviadas na bike e nos esquis` : ''}.</p>`;
}
async function parentPanel() {
  const letter = state.santa.sent ? paragraphs(state.santa.text) : '<p class="small">A criança ainda não escreveu a carta.</p>';
  const p = openModal(`<div class="parent">
    <h2>Área dos pais</h2>
    <div class="parent-grid">
      <div>
        <label class="field">Nome da criança<input id="pp-name" maxlength="16" value="${esc(state.name)}"/></label>
        <label class="check"><input type="checkbox" id="pp-read" ${state.readAloud !== false ? 'checked' : ''}/> A Charllotte lê os bilhetes em voz alta</label>
        ${state.unlockAll && !DEV_MODE ? '<label class="check"><input type="checkbox" id="pp-unlock" checked/> Liberar todos os dias e cômodos (para testar)</label>' : ''}
        <label class="check"><input type="checkbox" id="pp-missions" ${state.missionsOff ? '' : 'checked'}/> 🎯 Missões do mundo real (depois de achar a Charllotte)</label>
        <label class="check"><input type="checkbox" id="pp-yaga" ${state.yagaOff ? '' : 'checked'}/> 🧹 A Baba Yaga aparece na Vila</label>
        <label class="check"><input type="checkbox" id="pp-resmungo" ${state.resmungoOff ? '' : 'checked'}/> 😾 O Resmungo apronta</label>
        ${resCountHTML()}
        <div class="field">📍 Onde a família está? <span class="small">(a Charllotte se esconde lá)</span></div>
        <div class="where-row">${['casa', 'praia', 'lucia', 'silvana'].map((w) => `<label class="where-opt"><input type="radio" name="pp-where" value="${w}" ${(state.where || 'casa') === w ? 'checked' : ''}/> ${DESTINOS[w].icon} ${DESTINOS[w].name}</label>`).join('')}</div>
        <div class="field">🎯 Dificuldade da caça</div>
        <div class="where-row">${Object.entries(LEVELS).map(([id, L]) => `<label class="where-opt"><input type="radio" name="pp-level" value="${id}" ${(state.level || 'medio') === id ? 'checked' : ''}/> ${L.name} <span class="small">(${L.desc})</span></label>`).join('')}</div>
        <p class="small">${state.startDate ? `A aventura começou em ${dayDate(0)} (hoje é o ${dayTitle(S.today)}).` : 'A aventura ainda não começou: o Dia 1 começa na primeira caça.'} Fotos guardadas: ${foundCount()}. Tudo fica só neste celular.</p>
        <div class="field">💾 Cópia do progresso <span class="small">(dias, chaves, medalhas, avatar, desenhos e fotos)</span></div>
        <div class="row backup-row"><button class="big-btn green" id="pp-export">💾 Salvar uma cópia</button><button class="big-btn blue" id="pp-import">📂 Restaurar cópia</button></div>
        <input type="file" id="pp-file" class="hidden"/>
        <p class="small" id="pp-backup-msg">${state.lastBackup ? `Última cópia: ${new Date(state.lastBackup).toLocaleDateString('pt-BR')}.` : 'Ainda não tem cópia.'} O arquivo vai para os Downloads; guarde no Drive ou no WhatsApp.</p>
        <button class="big-btn grey" id="pp-reset">${DEV_MODE ? 'Zerar o progresso de teste' : 'Apagar fotos e progresso'}</button>
        <div class="field">🛠️ Modo dev <span class="small">(para os pais testarem tudo sem juntar chaves nem cumprir missões)</span></div>
        <p class="small">${DEV_MODE ? 'Ligado. O progresso de verdade está guardado e volta quando você sair.' : 'Usa um progresso de teste separado (começa como cópia deste). O progresso de verdade não muda e volta quando você sair.'}</p>
        <button class="big-btn ${DEV_MODE ? 'red' : 'blue'}" id="pp-dev">${DEV_MODE ? '🚪 Sair do modo dev' : '🛠️ Entrar no modo dev'}</button>
      </div>
      <div>
        <div class="field">📮 Carta da criança para o Papai Noel</div>
        <div class="kid-letter">${letter}</div>
        <label class="field">🎅 Resposta do Papai Noel <span class="small">(aparece no dia 24/12; em branco = resposta padrão)</span>
          <textarea id="pp-reply" maxlength="1500" placeholder="Olá! Recebi sua cartinha...">${esc(state.santaReply)}</textarea></label>
        ${vinhetasHTML()}
      </div>
    </div>
    <button class="big-btn red" data-answer="ok">Salvar e fechar</button>
  </div>`, 'wide');
  const unwireVin = wireVinhetas(document.querySelector('#modal'), { state, save, play, esc });
  $('#pp-dev').addEventListener('click', () => {
    if (DEV_MODE) {
      if (!confirm('Sair do modo dev?\n\nO jogo volta para o progresso de verdade. O que foi feito no teste é descartado.')) return;
      exitDev();
      const u = new URL(location.href);
      u.searchParams.delete('dev');
      location.replace(u.toString());
      return;
    }
    if (!confirm('Entrar no modo dev?\n\nO jogo passa a usar um progresso de teste com tudo liberado. O progresso de verdade fica guardado e volta quando você sair.')) return;
    if (!enterDev()) { alert('Não deu para ligar o modo dev neste celular.'); return; }
    location.reload();
  });
  $('#pp-reset').addEventListener('click', async () => {
    if (!confirm(DEV_MODE ? 'Zerar o progresso de teste? (o de verdade não muda)' : 'Apagar TODAS as fotos, adesivos, carta e progresso? Não dá para desfazer.')) return;
    await clearPhotos();
    clearState();
    location.reload();
  });
  $('#pp-export').addEventListener('click', async (ev) => {
    const b = ev.currentTarget;
    const msg = $('#pp-backup-msg');
    b.disabled = true;
    msg.textContent = 'Montando a cópia... só um instante.';
    try {
      state.lastBackup = Date.now();
      save();
      const r = await exportBackup(state, APP_VERSION);
      msg.innerHTML = `✅ Cópia salva nos Downloads: <b>${esc(r.name)}</b> (${r.photos} ${r.photos === 1 ? 'foto' : 'fotos'}${r.audios ? `, ${r.audios} ${r.audios === 1 ? 'vinheta' : 'vinhetas'}` : ''}, ${(r.bytes / 1048576).toFixed(1)} MB).`;
      play('sparkle');
    } catch {
      msg.textContent = '😢 Não deu para salvar a cópia neste celular.';
    }
    b.disabled = false;
  });
  const fileEl = $('#pp-file');
  $('#pp-import').addEventListener('click', () => { fileEl.value = ''; fileEl.click(); });
  fileEl.addEventListener('change', async () => {
    const f = fileEl.files && fileEl.files[0];
    if (!f) return;
    const msg = $('#pp-backup-msg');
    try {
      const info = await readBackup(f);
      const when = info.savedAt ? info.savedAt.toLocaleDateString('pt-BR') : 'data desconhecida';
      if (!confirm(`Restaurar a cópia de ${when}${info.name ? ` (${info.name})` : ''}?\n\n${info.found} ${info.found === 1 ? 'dia achado' : 'dias achados'} e ${info.photos} ${info.photos === 1 ? 'foto' : 'fotos'}.\n\nTudo o que está neste celular agora será trocado por essa cópia.`)) return;
      msg.textContent = 'Restaurando... não feche o jogo.';
      await applyBackup(info.data);
      location.reload();
    } catch (err) {
      msg.textContent = `😢 ${err && err.message ? err.message : 'Não deu para ler esse arquivo.'}`;
    }
  });
  const nameEl = $('#pp-name');
  const unlockEl = $('#pp-unlock');
  const readEl = $('#pp-read');
  const missionsEl = $('#pp-missions');
  const yagaEl = $('#pp-yaga');
  const resEl = $('#pp-resmungo');
  const replyEl = $('#pp-reply');
  await p;
  if (unwireVin) unwireVin();
  state.name = nameEl.value.trim() || state.name;
  if (unlockEl) state.unlockAll = unlockEl.checked;
  state.readAloud = readEl.checked;
  state.missionsOff = !missionsEl.checked;
  // v5.18: sem o campo (save antigo), a Baba Yaga aparece
  if (yagaEl.checked) delete state.yagaOff; else state.yagaOff = true;
  // v5.25: sem o campo (save antigo), o Resmungo apronta
  if (resEl.checked) delete state.resmungoOff; else state.resmungoOff = true;
  state.santaReply = replyEl.value;
  const whereEl = document.querySelector('input[name="pp-where"]:checked');
  if (whereEl) state.where = whereEl.value;
  // a família foi mesmo para a casa da vó: ela fica aberta para sempre (mesmo sem as 20 chaves)
  if (state.where === 'silvana') state.silvanaOpen = true;
  const levelEl = document.querySelector('input[name="pp-level"]:checked');
  if (levelEl) state.level = levelEl.value;
  save();
  renderHome();
}

// ---------------- JOGO ----------------
const svg = $('#scene');
const stage = $('#stage');
const G = { loc: 'casa', day: 0, room: 0, found: false, camera: false, hint: 0, thermo: false, busy: false, zoom: 1, hintTimer: 0, mess: [], ch: null, photoImg: null, photoURL: '' };
let vb = { x: 0, y: 0, w: RW, h: RH };
let anim = 0;

function buildRoombar() {
  // na Vila: o lugar onde ela está e o botão do mapa de cima (os lugares se escolhem no mapa)
  const inVila = G.loc === 'vila';
  $('#roombar').innerHTML = ROOMS.map((r, i) => (locOf(i) !== G.loc || (inVila && i !== G.room) ? '' :
    `<button class="room-btn" data-room="${i}" aria-label="${r.name}"><span class="ri">${r.icon}</span><span class="rn">${r.short || r.name}</span></button>`)).join('') +
    (inVila ? '<button class="room-btn vmap-btn" data-vmap="1" aria-label="Mapa da Vila"><span class="ri">🗺️</span><span class="rn">Mapa</span></button>' : '');
  const mb = $('#roombar').querySelector('[data-vmap]');
  if (mb) mb.addEventListener('click', () => { play('tap'); if (vila && !G.camera) vila.openMap(); });
  $('#roombar').querySelectorAll('.room-btn[data-room]').forEach((b) =>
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
  $('#roombar').querySelectorAll('.room-btn[data-room]').forEach((b) => {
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

function goRoom(i, animate = true, fromPlayer = false) {
  const n = Math.max(LOC().first, Math.min(maxNavRoom(), i));
  if (n !== G.room) { clearSpeech(); closeBubble(); }
  G.room = n;
  const v = roomView(n);
  if (animate) animateVB(v); else setVB(v);
  updateRoombar();
  if (!fromPlayer) playerFollow(n);
  renderExits();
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
  // só o lugar onde a criança está aparece
  svg.querySelectorAll('[data-loc]').forEach((g) => g.setAttribute('display', g.dataset.loc === G.loc ? 'inline' : 'none'));
  // v5.15: na Vila só o lugar escolhido no mapa aparece (os outros ficam do lado, mas escondidos)
  if (G.loc === 'vila') {
    LOCATIONS.vila.rooms.forEach((i) => {
      const show = i === G.room ? 'inline' : 'none';
      const rm = svg.querySelector(`[data-room="${i}"]`);
      if (rm) rm.setAttribute('display', show);
      const fr = svg.querySelector(`[data-vframe="${i}"]`);
      if (fr) fr.setAttribute('display', show);
    });
  }
  renderAllDecor();
  const roomEl = (i) => svg.querySelector(`[data-room="${i}"]`);
  const hLoc = locOf(h.room);
  const sameLoc = (i) => (hLoc === 'vila' ? ['casa', 'vila'].includes(locOf(i)) : locOf(i) === hLoc);
  const openHere = (i) => roomOpen(i) && sameLoc(i);
  const room = roomEl(h.room);
  if (h.ctr) {
    // escondida dentro de um móvel: só aparece quando abrir
    const inn = room.querySelector(`[data-ctr="${h.ctr}"] .inside`);
    if (inn) inn.insertAdjacentHTML('beforeend', placeCharacter(h, 'charllotte', { pose: { acc: G.acc } }));
  } else room.querySelector(`[data-slot="${h.slot}"]`).innerHTML = (h.back || '') + placeCharacter(h, 'charllotte', { pose: { acc: G.acc } }) + (h.after || '');
  if (h.front) room.querySelector(`[data-slot="${h.front.slot}"]`).innerHTML = h.front.svg;
  (h.open || []).forEach((n) => { const el = room.querySelector(`[data-ctr="${n}"]`); if (el) el.classList.add('open'); });
  G.trail = trailSVG(d, h.x);
  if ((LEVEL().wait === 0 && d < 3) || G.hint >= (LEVEL().wait ? 2 : 1)) room.querySelector('.trail').innerHTML = G.trail;
  G.ch = svg.querySelector('.charllotte');

  // Charllottes falsas
  const nDecoys = decoyCount(d) + LEVEL().decoys;
  if (nDecoys) {
    const variants = ['bento', 'lia', 'rosa'];
    const [POOL, poolTag] = { praia: [BEACH_HIDEOUTS, 'p'], lucia: [LUCIA_HIDEOUTS, 'l'], silvana: [SILVANA_HIDEOUTS, 's'] }[hLoc] || [HIDEOUTS, 'c'];
    const candidates = POOL.map((o, i) => ({ o, i })).filter(({ o, i }) => {
      if ((POOL === HIDEOUTS && i === d) || o === h || o.slot === h.slot || (h.front && o.slot === h.front.slot) || !openHere(o.room)) return false;
      const sl = roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`);
      return sl && !sl.closest('.inside') && !sl.innerHTML;
    });
    let seed = d * 53 + 5;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    candidates.sort(() => rnd() - 0.5);
    candidates.slice(0, nDecoys).forEach(({ o, i }, k) => {
      const v = variants[(d + k) % variants.length];
      roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`).innerHTML =
        placeCharacter(tuneHideout(o), 'decoy', { attrs: `data-variant="${v}" data-hid="${i}" data-pool="${poolTag}"`, pose: { item: null, colors: VARIANTS[v] } });
    });
  }

  // bagunça (a escolha do dia fica salva para não mudar)
  // se os pais mudaram o lugar da família, a bagunça muda junto (se ninguém arrumou nada ainda)
  const messElsewhere = (state.messPick[k] || []).some((id) => { const m = MESS.find((x) => x.id === id); return m && !sameLoc(m.room); });
  if (!state.messPick[k] || (messElsewhere && !(state.mess[k] || []).length)) {
    state.messPick[k] = messFor(d, h, openHere).map((m) => m.id);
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
    const ks = KEY_SPOTS[state.keySpot[k]];
    if (ks && !sameLoc(ks.room) && !state.keyFound[k]) delete state.keySpot[k];
    if (state.keySpot[k] === undefined) {
      const hSlot = room.querySelector(`[data-slot="${h.slot}"]`);
      const hCtr = h.ctr || (hSlot && hSlot.closest('.ctr') ? hSlot.closest('.ctr').dataset.ctr : null);
      const f = localFace(h);
      const options = KEY_SPOTS.map((s, i) => ({ s, i })).filter(({ s }) =>
        openHere(s.room) && !(s.ctr && s.ctr === hCtr) && !(s.room === h.room && Math.hypot(s.x - f.x, s.y - f.y) < 160));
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
  // v5.15: o Ossinho fica onde vai ser a aula do dia (Praça, Oficina ou Morro); com aula esperando, um "!" em cima dele
  // v5.17: com a roupa que ela escolheu no guarda-roupa da Oficina; o "!" também aparece quando ele tem um pedido do dia
  setOssLook(state.vila && state.vila.look);
  const ossR = vila ? vila.ossRoom() : 7;
  const [ox, oy] = OSS_AT[ossR] || OSS_AT[7];
  const ossAlert = vila && (vila.lessonReady() || vila.reqWaiting()) ? `<g class="oss-alert" transform="translate(${ox + 34} ${oy - 168})"><g class="oss-alert-in"><circle r="17" fill="#FFD23F" stroke="#3A2858" stroke-width="3"/><text y="8" text-anchor="middle" font-size="24" font-weight="900" fill="#3A2858">!</text></g></g>` : '';
  const ossSlot = roomEl(ossR) && roomEl(ossR).querySelector('[data-slot="ossinho"]');
  if (ossSlot) ossSlot.innerHTML = `<g class="ossinho" transform="translate(${ox} ${oy}) scale(.5)">${ossinhoSVG()}</g>${ossAlert}`;
  const atBeach = G.loc === 'praia';
  const bx = LOCATIONS.praia.first * RW;
  // na casa da vó as gatas ficam na varanda, na sala e na churrasqueira (na piscina não); dormem no cesto da sala
  const atVo = G.loc === 'silvana';
  const vx = LOCATIONS.silvana.first * RW;
  cats = createCats(svg.querySelector('#cats'), {
    jack: F.has('jack'),
    bed: atBeach ? { x: bx + 470, y: 286 } : atVo ? { x: vx + RW + 322, y: 340 } : G.loc === 'vila' ? null : { x: 3 * RW + 806, y: 268 },
    // na praia as gatas ficam dentro de casa (quarto, suíte e sala)
    bounds: () => (atBeach ? [bx, bx + 3 * RW] : atVo ? [vx, vx + 3 * RW] : [LOC().first * RW, (maxOpenRoom() + 1) * RW]),
    starts: atBeach ? [[bx + 2 * RW + 300, 474], [bx + 2 * RW + 560, 508], [bx + RW + 330, 490]]
      : atVo ? [[vx + 640, 492], [vx + RW + 300, 506], [vx + 2 * RW + 640, 500]]
        : G.loc === 'vila' ? [[G.room * RW + 300, 486], [G.room * RW + 720, 506], [G.room * RW + 460, 496]] : [[250, 474], [790, 508], [RW + 330, 490]],
    nooks: atBeach || atVo ? [] : [{ x: 4 * RW + 220, y: 350, z: 404 }],
    // na casa da Lúcia não tem gatas: o Tomás ainda não pode ter contato com animais
    // na Fábrica do Polo Norte as gatas ficam em casa (v5.25)
    away: G.loc === 'lucia' || G.loc === 'fabrica',
    // as gatas não param na frente da Charllotte do dia (v5.10)
    avoid: hideX,
  });

  setupPlayer();
  if (beach) beach.setup();
  if (acts) acts.setup();
  if (lucia) lucia.setup();
  if (silvana) silvana.setup();
  if (vila) vila.setup();
  if (yaga) yaga.setup();
  if (fabrica) fabrica.setup();

  if (DEBUG && params.has('open')) svg.querySelectorAll('.ctr').forEach((el) => el.classList.add('open'));
  if (DEBUG && params.has('extra')) {
    EXTRA_HIDEOUTS.forEach((o) => {
      const sl = roomEl(o.room).querySelector(`[data-slot="${o.slot}"]`);
      if (sl) sl.innerHTML = placeCharacter(o, 'dbg');
    });
  }
  // v5.12: o pratinho do Papai Noel e os presentes da manhã de Natal
  if (natal) natal.setup();
  // v5.23: a casinha das portinhas na sala (de 17/12 até o fim de janeiro)
  if (contagem) contagem.setup();
  // v5.25: as travessuras do Resmungo que ainda não foram desfeitas (só por cima da cena)
  if (resmungo) resmungo.setup();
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
    if (!slotEl || locOf(i) === 'vila') return;
    if (roomOpen(i)) { slotEl.innerHTML = ''; return; }
    const ready = roomReady(i);
    const prev = i === maxOpenRoom(locOf(i)) + 1;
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
  setTimeout(checkMedals, 50);
  const after = totalKeys();
  const gained = after - before;
  if (gained <= 0) return 0;
  updateKeysChip(true);
  if (cx != null) setTimeout(() => floatLabel(`+${gained} 🗝️`, cx, cy - 30), 250);
  ROOMS.forEach((r, i) => {
    if (r.cost && !roomOpen(i) && before < r.cost && after >= r.cost && i === maxOpenRoom(locOf(i)) + 1) {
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
  // os objetos do cômodo novo aparecem
  rebuildScene();
}

function rebuildScene() {
  const keep = { ...vb };
  if (player) {
    if (player.held) putDown(player.held.id, player.x + player.dir * 40, player.y + 6);
    G.playerPos = { x: player.x, y: player.y };
  }
  buildScene(G.day);
  setVB(keep);
  if (G.found) {
    G.ch.classList.add('found');
    const box = G.ch.closest('.ctr');
    if (box) box.classList.add('open');
  }
  updateRoombar();
  cats.start();
  player.start();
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
  const av = avItemsForNovelty(n.id);
  const avLine = av.length ? `<p class="gift-av">E para você também: <b>${av.map((it) => `${it.icon} ${it.name}`).join(', ')}</b>! Está no provador 👗</p>` : '';
  await openModal(`<div class="gift-card">${visual}<h2>${n.title}</h2><p>${n.text}</p>${avLine}<button class="big-btn red" data-answer="ok">Oba!</button></div>`, 'gift-modal');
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
// a próxima dica só libera depois de `secs` segundos procurando
function armHint(secs) {
  G.hintAt = performance.now() + secs * 1000;
  const b = $('#btn-hint');
  clearTimeout(G.hintArm);
  b.classList.toggle('wait', secs > 0);
  if (secs > 0) G.hintArm = setTimeout(() => { b.classList.remove('wait'); if (!G.found) b.classList.add('pulse'); }, secs * 1000);
}

// ---- botão Viajar: balãozinho nas primeiras vezes e bolinha "!" quando tem algo em outro lugar ----
function updateTravelBadge() {
  const dot = document.querySelector('#btn-travel .tv-dot');
  if (!dot || !G.h) return;
  const cleaned = state.mess[messKey()] || [];
  const away = (!G.found && locOf(G.h.room) !== G.loc) || (G.mess || []).some((m) => !cleaned.includes(m.id) && locOf(m.room) !== G.loc);
  dot.classList.toggle('hidden', !away);
}
function showTravelTip() {
  if (state.traveled || (state.travelTip || 0) >= 3) return;
  state.travelTip = (state.travelTip || 0) + 1;
  save();
  setTimeout(() => {
    if (!$('#game') || G.camera) return;
    const tip = document.createElement('div');
    tip.className = 'travel-tip';
    tip.textContent = 'Psiu! Toque aqui para viajar para outros lugares! ✈️';
    stage.appendChild(tip);
    setTimeout(() => tip.remove(), 5200);
  }, 2500);
}

function updateMessChip() {
  updateTravelBadge();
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
  let go = G.pendingGo || null;
  G.pendingGo = null;
  if (!state.introSeen) {
    await showIntro();
    state.introSeen = true;
    state.seenVersion = APP_VERSION; // quem está começando agora não precisa da cartinha de novidades
    save();
  }
  if (!state.avatarMade) await openCloset('eu', { create: true });
  beginAdventure();
  ensurePick(d);
  // depois de uma atualização: a cartinha "Chegou coisa nova!" vem antes do bilhete do dia
  if (cmpVersion(APP_VERSION, state.seenVersion) > 0) {
    const g = await showNews(pendingChanges(state.seenVersion));
    if (g) go = g;
  }
  // v5.13: medalhas que ela já tinha conquistado chegam numa festa só, antes do bilhete
  await medalParty();
  const already = isFound(d);
  if (!already) await showLetter(d);
  enterGame(d, already);
  if (go) setTimeout(() => runGo(go), 1000);
}

// v5.12: o dia da caça na data de verdade
const dayOnDate = (d, m, dd) => { const t = dateOfDay(state.startDate || isoOf(effDay()), d); return t.getMonth() === m && t.getDate() === dd; };
const XMAS_EVE = TOTAL_DAYS - 2; // 24: a luneta ("Amanhã é Natal!")
const XMAS_DAY = TOTAL_DAYS - 1; // 25: os presentes ("FELIZ NATAL!")
function natalHideout(d) {
  if (dayOnDate(d, 11, 24)) return XMAS_EVE;
  if (dayOnDate(d, 11, 25)) return XMAS_DAY;
  // quem começou depois de 30/11: os esconderijos 24 e 25 já saíram nas datas certas,
  // então esses dias (depois do Natal) usam o esconderijo que ficou para trás
  if (d === XMAS_EVE || d === XMAS_DAY) {
    const y = +(state.seasonId || effDay().getFullYear());
    const eve = adventureIndex(state.startDate || isoOf(effDay()), new Date(y, 11, 24, 12));
    if (d > eve + 1) {
      const left = [eve, eve + 1].filter((i) => i >= 0 && i < XMAS_EVE);
      if (left.length) return left[Math.min(d - XMAS_EVE, left.length - 1)];
    }
  }
  return null;
}
// a carta especial de Natal vem depois da foto do esconderijo de Natal (ou do dia 25 de verdade, se a família viajou)
const goodbyeDay = (d) => hideoutFor(d) === HIDEOUTS[XMAS_DAY] || dayOnDate(d, 11, 25);

function ensurePick(d) {
  const k = keyOf(d);
  const where = state.where || 'casa';
  const cur = state.pick[k];
  // os pais mudaram o lugar da família: a Charllotte vai junto (se ainda não foi achada)
  const POOLS = { praia: ['p', BEACH_HIDEOUTS], lucia: ['l', LUCIA_HIDEOUTS], silvana: ['s', SILVANA_HIDEOUTS] };
  const want = POOLS[where] ? POOLS[where][0] : null;
  const whereLoc = POOLS[where] ? where : 'casa';
  const pickLoc = (pk) => (pk[0] === 'i' && INSIDE_HIDEOUTS[+pk.slice(1)] ? locOf(INSIDE_HIDEOUTS[+pk.slice(1)].room)
    : pk[0] === 'p' ? 'praia' : pk[0] === 'l' ? 'lucia' : pk[0] === 's' ? 'silvana' : 'casa'); // v (Vila) conta como casa: o portal sai de lá
  if (cur && !isFound(d) && pickLoc(cur) !== whereLoc) delete state.pick[k];
  if (state.pick[k]) return;
  // v5.12: nos dias 24 e 25/12 de verdade, em casa, o esconderijo é o da véspera (luneta) e o de Natal (presentes)
  if (whereLoc === 'casa') {
    const ni = natalHideout(d);
    if (ni !== null) {
      state.pick[k] = roomOpen(HIDEOUTS[ni].room) || !BACKUPS[ni] ? `n${ni}` : `nb${ni}`;
      save();
      return;
    }
  }
  // v5.15: nos Dias 21, 23 e 24 ela atravessa o portal de abóbora (se a Vila já abriu; senão, o esconderijo de sempre)
  if (whereLoc === 'casa' && VILA_DAYS.includes(d) && roomOpen(7)) {
    const used = new Set(Object.values(state.pick).filter((x) => x && x[0] === 'v'));
    let options = VILA_ALL.map((h, i) => i).filter((i) => roomOpen(VILA_ALL[i].room) && !used.has(`v${i}`));
    if (!options.length) options = VILA_ALL.map((h, i) => i).filter((i) => roomOpen(VILA_ALL[i].room));
    if (options.length) {
      // prefere os lugares novos (Oficina e Morro) quando já estão abertos
      const fresh = options.filter((i) => VILA_ALL[i].room !== 7);
      const pool = fresh.length ? fresh : options;
      const rnd = rng(d * 641 + 13);
      state.pick[k] = `v${pool[Math.floor(rnd() * pool.length)]}`;
      save();
      return;
    }
  }
  // médio e difícil: alguns dias ela se esconde DENTRO de um móvel (gaveta, armário...)
  const L = LEVEL();
  if (L.inside && d >= 2 && d % L.inside === 0) {
    const used = new Set(Object.values(state.pick).filter((x) => x && x[0] === 'i'));
    const options = INSIDE_HIDEOUTS.map((h, i) => ({ h, i })).filter(({ h, i }) => locOf(h.room) === whereLoc && roomOpen(h.room) && !used.has(`i${i}`));
    if (options.length) {
      const rnd = rng(d * 523 + 7);
      state.pick[k] = `i${options[Math.floor(rnd() * options.length)].i}`;
      save();
      return;
    }
  }
  if (want && POOLS[where][1].length) {
    const [pre, POOL] = POOLS[where];
    const used = new Set(Object.values(state.pick).filter((x) => x && x[0] === pre));
    let options = POOL.map((_, i) => i).filter((i) => !used.has(`${pre}${i}`));
    if (!options.length) options = POOL.map((_, i) => i).filter((i) => `${pre}${i}` !== state.pick[keyOf(d - 1)]);
    const rnd = rng(d * 211 + 29);
    state.pick[k] = `${pre}${options[Math.floor(rnd() * options.length)]}`;
    save();
    return;
  }
  if (d < TOTAL_DAYS && isHardDay(d)) {
    const used = new Set(Object.values(state.pick).filter((x) => x && x[0] === 'h'));
    const options = HARD_HIDEOUTS.map((h, i) => i).filter((i) => roomOpen(HARD_HIDEOUTS[i].room) && !used.has(`h${i}`));
    if (options.length) {
      const rnd = rng(d * 313 + 17);
      state.pick[k] = `h${options[Math.floor(rnd() * options.length)]}`;
      save();
      return;
    }
  }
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
  Object.assign(G, { day: d, h: tuneHideout(hideoutFor(d)), acc: accFor(d), found: already, shot: already, camera: false, hint: 0, thermo: false, busy: false, zoom: 1, jackInPhoto: false });
  $('#day-chip').textContent = dayTitle(d);
  $('#game').classList.remove('camera-mode');
  $('#btn-back').textContent = '🏠';
  $('#btn-hint').classList.toggle('hidden', already);
  $('#btn-hint').classList.remove('pulse');
  updateMissionBtn();
  $('#btn-camera').classList.remove('pop');
  $('#btn-camera').textContent = '📸 Tirar a foto!';
  camBtn();
  $('#roombar').querySelectorAll('.room-btn').forEach((b) => b.classList.remove('hinted'));
  clearSpeech();
  // começa onde a Charllotte está (é onde a família está); depois de achar, onde parou
  if (DEBUG && params.has('room')) G.loc = locOf(+params.get('room'));
  else G.loc = !already ? locOf(G.h.room) : (state.loc || locOf(G.h.room));
  if (!(DEBUG && params.has('room')) && G.loc === 'vila' && (!already || !roomOpen(7))) G.loc = 'casa';
  G.vroom = DEBUG && params.has('room') && LOCATIONS.vila.rooms.includes(+params.get('room')) ? +params.get('room') : 7;
  G.room = DEBUG && params.has('room') ? +params.get('room') : LOC().start;
  G.playerPos = { x: G.room * RW + 220, y: 478 };
  buildRoombar();
  G.t0 = performance.now();
  G.hint = 0;
  show('game');
  buildScene(d);
  updateRoombar();
  goRoom(G.room, false);
  requestAnimationFrame(() => goRoom(G.room, false));
  if (already) G.ch.classList.add('found');
  cats.start();
  player.start();
  clearTimeout(G.hintTimer);
  armHint(LEVEL().wait);
  if (!already) G.hintTimer = setTimeout(() => { if (!G.found) $('#btn-hint').classList.add('pulse'); }, Math.max(50, LEVEL().wait + 5) * 1000);
  showTravelTip();
  if (natal) natal.onEnter();
  if (vila) vila.maybeVisit(4500);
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
  const next = ROOMS.findIndex((r, i) => !roomOpen(i) && locOf(i) === 'casa');
  let msg = `🗝️ Você tem <b>${have}</b> ${have === 1 ? 'chave dourada' : 'chaves douradas'}.`;
  if (next >= 0) msg += roomReady(next) ? `<br>✨ Já dá para abrir ${roomName(next)}! Vá até a porta.` : `<br>Faltam ${ROOMS[next].cost - have} para abrir ${roomName(next)}.`;
  else if (!roomOpen(7) && features().has('pumpkin')) msg += state.pumpkinKey ? '<br>🎃 Você tem a chave de abóbora! Toque em ✈️ Viajar.' : have >= 25 ? '<br>🎃 Pegue a chave de abóbora no sótão!' : `<br>🎃 Faltam ${25 - have} para a chave de abóbora.`;
  if (G.day >= HIDDEN_KEY_FROM && state.keySpot[k] >= 0) msg += state.keyFound[k] ? '<br>Chave de hoje: achada ✓' : '<br>A chave de hoje ainda está escondida!';
  toast(msg, 4200);
});
$('#btn-mess').addEventListener('click', () => {
  play('tap');
  const total = G.mess.length;
  const done = (state.mess[messKey()] || []).length;
  if (done >= total) toast('✨ A casa está arrumadinha! Obrigada!');
  else if (G.mess[0] && locOf(G.mess[0].room) !== G.loc) toast(`🧹 A bagunça de hoje está ${{ praia: 'na Casa de Praia', lucia: 'na casa da Lúcia', silvana: 'na casa da vó Silvana' }[locOf(G.mess[0].room)] || 'na nossa casa'}! ✈️`, 3200);
  else toast(`🧹 A Charllotte bagunçou a casa de noite!<br>Ache e toque em ${total - done} ${total - done === 1 ? 'coisa fora do lugar' : 'coisas fora do lugar'}.`, 3600);
});
$('#btn-hint').addEventListener('click', async () => {
  play('tap');
  const L = LEVEL();
  const left = Math.ceil(((G.hintAt || 0) - performance.now()) / 1000);
  if (!G.found && left > 0) {
    play('nope');
    toast(`💡 Procure mais um pouquinho! A dica libera em ${left} segundo${left === 1 ? '' : 's'}.`, 2400);
    return;
  }
  $('#btn-hint').classList.remove('pulse');
  const h = G.h;
  if (L.wait && G.hint === 1) {
    // 2ª dica (médio/difícil): as pistas no chão
    G.hint = 2;
    showTrail();
    armHint(L.gap);
    await openModal(`<div class="hint-card"><div class="hint-icon">👣</div><div><h2>Pistas!</h2><p>Olhe bem o chão <b>${ROOMS[h.room].prep}</b>: deixei pistinhas até o meu esconderijo!</p>
      <button class="big-btn red" data-answer="ok">Vou procurar!</button></div></div>`);
    return;
  }
  if (G.hint === 0) {
    G.hint = 1;
    if (state.hintDay !== keyOf(G.day)) { state.hintDay = keyOf(G.day); save(); }
    if (!L.wait) showTrail();
    else armHint(L.gap);
    const rb = $('#roombar').querySelector(`[data-room="${h.room}"]`);
    if (rb) rb.classList.add('hinted');
    const away = locOf(h.room) !== G.loc;
    const vmap = !away && G.loc === 'vila' && h.room !== G.room;
    await openModal(`<div class="hint-card"><div class="hint-icon">💡</div><div><h2>Dica</h2><p>Estou <b>${ROOMS[h.room].prep}</b>!</p>${vmap ? '<p>🗺️ Toque em <b>Mapa</b>: o lugar certo vai brilhar!</p>' : ''}${away ? `<p>✈️ Toque em <b>Viajar</b> para ir até ${{ praia: 'a Casa de Praia', vila: 'a Vila das Abóboras', casa: 'a nossa casa', lucia: 'a casa da Lúcia', silvana: 'a casa da vó Silvana' }[locOf(h.room)]}!</p>` : ''}
      <p class="small">Lembre: às vezes eu me escondo <b>dentro</b> das coisas. Toque nos móveis para abrir!</p>
      <button class="big-btn red" data-answer="ok">Entendi!</button></div></div>`);
  } else {
    G.hint = L.wait ? 3 : 2;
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
  ptr = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, target: ev.target, vb: { ...vb }, moved: false, drag: null };
  if (!G.camera && player) {
    if (ev.target.closest('.player')) ptr.drag = { kind: 'player' };
    else {
      const o = ev.target.closest('.obj');
      if (o) ptr.drag = { kind: 'obj', id: o.dataset.obj };
    }
  }
  if (G.camera || ptr.drag) { try { stage.setPointerCapture(ev.pointerId); } catch { /* */ } }
});
stage.addEventListener('pointermove', (ev) => {
  if (!ptr || ev.pointerId !== ptr.id) return;
  const dx = ev.clientX - ptr.x;
  const dy = ev.clientY - ptr.y;
  if (Math.hypot(dx, dy) > 10) ptr.moved = true;
  if (ptr.drag && ptr.moved) {
    const pt = clientToSvg(ev.clientX, ev.clientY);
    if (!ptr.drag.started) ptr.drag.started = dragStart(ptr.drag, pt) !== false;
    if (ptr.drag.started) dragMove(ptr.drag, pt);
    return;
  }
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
  if (p.drag && p.drag.started) { dragEnd(p.drag, ev.clientX, ev.clientY); return; }
  const dx = ev.clientX - p.x;
  const dy = ev.clientY - p.y;
  if (!p.drag && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    const next = G.room + (dx < 0 ? 1 : -1);
    if (next > maxNavRoom() && next <= LOC().last) toast(`🔒 Primeiro abra ${roomName(next - 1)}!`);
    goRoom(next);
    return;
  }
  if (!p.moved) handleTap(p.target, ev.clientX, ev.clientY);
});
stage.addEventListener('pointercancel', () => {
  if (ptr && ptr.drag && ptr.drag.started) dragEnd(ptr.drag, ptr.x, ptr.y);
  ptr = null;
});

function boing(el) {
  el.classList.remove('boing');
  void el.getBoundingClientRect();
  el.classList.add('boing');
  setTimeout(() => el.classList.remove('boing'), 600);
}

function handleTap(target, cx, cy) {
  if (!target || !target.closest) return;
  closeBubble();
  // a Charllotte, as falsas e a chave têm prioridade mesmo se alguém estiver na frente
  const under = document.elementsFromPoint(cx, cy);
  const pri = under.find((n) => n.closest && n.closest('.charllotte, .decoy, .gkey, .mess'));
  if (pri && !target.closest('.charllotte, .decoy, .gkey, .mess')) target = pri;
  // v5.15: o Ossinho visitando a casa na noite de Natal (um toque = ele segue o passeio)
  if (vila && target.closest('.oss-visit')) { vila.visitTap(); return null; }
  // v5.25: o Resmungo (um toque desfaz a travessura; tocar nele espiando = flagra)
  if (resmungo && !G.camera && resmungo.tap(target, cx, cy)) return null;
  const exitEl = target.closest('.exit');
  if (exitEl) return onExit(+exitEl.dataset.go);
  if (target.closest('.player')) return onPlayerTap();
  const objEl = target.closest('.obj');
  if (objEl) return onObjTap(objEl.dataset.obj);
  const lm = target.closest('.landmark');
  if (lm) return onLandmark(lm);
  const lockEl = target.closest('.locked');
  if (lockEl) {
    const i = +lockEl.dataset.locked;
    if (roomReady(i)) return openRoom(i);
    play('locked');
    const left = ROOMS[i].cost - totalKeys();
    if (i === maxOpenRoom(locOf(i)) + 1) toast(`🔒 Faltam ${left} ${left === 1 ? 'chave' : 'chaves'} para abrir ${roomName(i)}!`);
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
  const wg = target.closest('.wgift');
  if (wg && !G.camera) { onWrappedGift(wg, cx, cy); return null; }
  if (natal && target.closest('.nt-layer') && natal.tap(target, cx, cy)) return null;
  if (contagem && target.closest('.ct-layer') && contagem.tap(target)) return null;
  const pianoEl = target.closest('.piano');
  if (pianoEl) {
    const pt = clientToSvg(cx, cy);
    bubbleAt([{ id: 'learn', icon: '🎹', label: 'Aprender', nv: isNew('piano') }, { id: 'listen', icon: '🎶', label: 'Ouvir' }], pt.x, pt.y - 20, (id) => {
      if (id === 'learn') pianoLesson(); else playPianoSong(pianoEl, cx, cy);
    });
    return null;
  }
  const oss = target.closest('.ossinho');
  if (oss) { onOssinho(oss); const sp = spotFor('ossinho', G.room); if (sp) goSpot(sp); return null; }
  const keyEl = target.closest('.gkey');
  if (keyEl) { const pt = clientToSvg(cx, cy); playerNear(pt.x, pt.y); return onKey(keyEl, cx, cy); }
  if (target.closest('.charllotte')) return onFound(cx, cy);
  const decoy = target.closest('.decoy');
  if (decoy) { const pt = clientToSvg(cx, cy); playerNear(pt.x, pt.y); return onDecoy(decoy); }
  const mess = target.closest('.mess');
  if (mess) { const pt = clientToSvg(cx, cy); playerNear(pt.x, pt.y); return onMess(mess, cx, cy); }
  // Casa de Praia: capivaras, conchas, caranguejo, piscina, churrasco...
  if (acts && acts.tap(target, cx, cy)) return null;
  // Vila das Abóboras: a casinha da Vovó Yaga, os enfeites que os morceguinhos esconderam e a Lanterninha
  if (yaga && G.loc === 'vila' && !G.camera && yaga.tap(target)) return null;
  if (vila && G.loc === 'vila' && !G.camera && vila.tap(target, cx, cy)) return null;
  if (beach && G.loc === 'praia' && !G.camera && beach.tap(target, cx, cy)) { thermo(cx, cy); return null; }
  // casa da Lúcia: os moradores e o Tomás
  if (lucia && G.loc === 'lucia' && !G.camera && lucia.tap(target, cx, cy)) { thermo(cx, cy); return null; }
  // casa da vó Silvana: a família e a piscina
  if (silvana && G.loc === 'silvana' && !G.camera && silvana.tap(target, cx, cy)) { thermo(cx, cy); return null; }
  // v5.25: Fábrica de Brinquedos: elfos, máquinas, quadro, museu, os 3 erros
  if (fabrica && G.loc === 'fabrica' && !G.camera && fabrica.tap(target, cx, cy)) return null;
  const box = target.closest('.ctr');
  if (box && box.dataset.ctr === 'closet') {
    const sp = spotFor('closet', G.room);
    if (sp) { goSpot(sp, box); return null; }
  }
  if (box) {
    const bp = clientToSvg(cx, cy);
    playerNear(bp.x, bp.y);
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
    if (name === 'pinball' && !G.camera) { play('beep'); pinballFlow(); return null; }
    // v5.13: o boneco de neve dela (montar/vestir ou dar um abraço)
    if (name === 'snowman' && !G.camera && G.loc === 'casa') {
      const pt = clientToSvg(cx, cy);
      play(t.dataset.sfx);
      bubbleAt([{ id: 'build', icon: '☃️', label: 'Montar', nv: isNew('boneco') }, { id: 'hug', icon: '🤗', label: 'Abraço' }], pt.x, pt.y - 20, (id) => {
        if (id === 'build') snowFlow(); else { const sp = spotFor('snowman', G.room); if (sp) goSpot(sp, t); }
      });
      thermo(cx, cy);
      return null;
    }
    if (name === 'tree') {
      // v5.8: enfeitar, embrulhar presente ou a música de sempre (luzes + O Pinheirinho)
      if (G.camera || G.loc !== 'casa') toggleTreeSong(t, cx, cy);
      else {
        const pt = clientToSvg(cx, cy);
        bubbleAt([{ id: 'decorate', icon: '🎄', label: 'Enfeitar', nv: isNew('arvore') }, { id: 'wrap', icon: '🎁', label: 'Presente', nv: isNew('presente') },
          { id: 'song', icon: G.treeSong ? '🔇' : '🎶', label: G.treeSong ? 'Parar' : 'Música' },
          ...(natal && natal.canPlateHere() ? [{ id: 'plate', icon: '🍪', label: 'Pratinho' }] : [])], pt.x, pt.y - 20, (id) => {
          if (id === 'decorate') treeFlow(); else if (id === 'wrap') wrapFlow(); else if (id === 'plate') natal.plateFlow(); else toggleTreeSong(t, cx, cy);
        });
      }
    } else if (name === 'pine' && !G.camera && G.loc === 'casa') {
      // v5.13: o pinheiro do quintal (enfeitar ou acender/apagar o pisca-pisca)
      const pt = clientToSvg(cx, cy);
      const on = t.classList.contains('lights-on');
      bubbleAt([{ id: 'decorate', icon: '🌲', label: 'Enfeitar', nv: isNew('pinheiro') }, { id: 'lights', icon: on ? '🌑' : '💡', label: on ? 'Apagar' : 'Acender' }], pt.x, pt.y - 20, (id) => {
        if (id === 'decorate') pineFlow(); else t.classList.toggle('lights-on');
      });
    } else if (t.classList.contains('lights-on') || ['lights', 'tent', 'pine'].includes(name)) t.classList.toggle('lights-on');
    if (['lamp', 'attic-lamp', 'abajur', 'yellowlamp', 'sconceA', 'sconceB', 'lampS', 'pendant', 'ofLamp'].includes(name)) t.classList.toggle('lamp-on');
    if (beach && G.loc === 'praia' && beach.toy(name, t, cx, cy)) { play(t.dataset.sfx); thermo(cx, cy); return null; }
    if (lucia && G.loc === 'lucia' && lucia.toy(name, t, cx, cy)) { play(t.dataset.sfx); thermo(cx, cy); return null; }
    if (silvana && G.loc === 'silvana' && silvana.toy(name, t, cx, cy)) { play(t.dataset.sfx); thermo(cx, cy); return null; }
    if (vila && G.loc === 'vila' && !G.camera && vila.toy(name, t, cx, cy)) { play(t.dataset.sfx); thermo(cx, cy); return null; }
    if (name === 'ossbust') onOssBust(t);
    if (name === 'kidmedals') openMedals(G.medalTab && pageOf({ pg: G.medalTab }).board === 1 ? G.medalTab : 'caca');
    if (name === 'kidmedals2') openMedals(G.medalTab && pageOf({ pg: G.medalTab }).board === 2 ? G.medalTab : 'natal');
    if (name === 'fan') { t.classList.toggle('spin'); t.classList.toggle('lamp-on'); }
    if (name === 'deskfan') t.classList.toggle('spin');
    if (name === 'soundbox') toggleSoundbox(t, cx, cy);
    const sp = spotFor(name, G.room);
    if (sp) goSpot(sp, t);
    else if (player && player.mode !== 'act') player.face(clientToSvg(cx, cy).x - player.x);
    play(t.dataset.sfx);
    if (name === 'mailbox' && !G.camera) setTimeout(() => santaFlow(), 300);
    if (name === 'globe') indoorSnow();
    if (name === 'musicbox') musicBox(cx, cy);
    if (name === 'pumpkin') {
      const msg = state.pumpkinKey ? 'Hihi! Use a chave de abóbora no mapa: toque em ✈️ Viajar e procure a ilha mágica!'
        : totalKeys() >= 25 ? 'Pegue a chave de abóbora que está em cima de mim!'
          : `Psiu... junte 25 chaves douradas e eu te dou uma chave mágica! (você tem ${totalKeys()})`;
      toast(`🎃 ${msg}`, 3600);
    }
  }
  // tocou no chão (ou na parede): ela anda até lá
  if (!t && player && !G.camera) {
    const pt = clientToSvg(cx, cy);
    // dois toques rápidos no chão = ela corre
    const now = performance.now();
    const run = now - (G.lastGround || 0) < 380;
    G.lastGround = run ? 0 : now;
    if (pt.x > roomMinX() && pt.x < roomMaxX()) player.walkTo(pt.x, pt.y < GROUND_MIN - 40 ? Math.max(player.y, GROUND_MIN + 20) : pt.y, null, { run });
  }
  thermo(cx, cy);
}

function thermo(cx, cy) {
  if (!G.thermo || G.found) return;
  const h = G.h;
  let label;
  let hot = false;
  if (locOf(h.room) !== G.loc) {
    label = G.loc === 'fabrica' ? '🧊 Geladíssimo! Estou em missão especial na sua casa!' : '🧊 Geladíssimo! Nem estou nesta casa!';
  } else if (G.room !== h.room) {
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

// ela corre para ficar do ladinho da Charllotte (e as duas saem juntas na foto)
function playerJoin() {
  if (!player) return;
  const f = faceCenter(G.h);
  if (Math.floor(f.x / RW) !== G.room) return;
  const side = f.x - G.room * RW > RW / 2 ? -1 : 1;
  const tx = f.x + side * 96;
  player.walkTo(tx, clampGround(Math.max(GROUND_MIN + 24, f.y + 70)), () => { player.face(-side); player.doAct('jump'); }, { run: true });
}

function onFound(cx, cy) {
  const ch = G.ch;
  ch.classList.remove('found');
  void ch.getBoundingClientRect();
  ch.classList.add('found');
  burst(cx, cy);
  play('found');
  if (G.found) {
    const rule = 'Psiu! Não pode me tocar, senão eu perco a minha magia! ✨';
    const line = !G.ruleSaid || Math.random() < 0.3 ? rule : HERO_LINES[Math.floor(Math.random() * HERO_LINES.length)];
    G.ruleSaid = true;
    speech(line);
    if (line === rule) speak(line);
    return;
  }
  G.found = true;
  G.foundAt = Date.now();
  lightPinball();
  renderDecor(G.h.room);
  updateTravelBadge();
  playerJoin();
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
    // v5.13: medalhas Olho de águia (sem a dica 💡) e Rapidinha (menos de 1 minuto)
    if (state.hintDay !== k) state.stats.noHint = (state.stats.noHint || 0) + 1;
    if (performance.now() - (G.t0 || 0) < 60000) state.stats.fastFinds = (state.stats.fastFinds || 0) + 1;
    save();
    afterKeys(before, cx, cy);
  }
  setTimeout(() => {
    $('#btn-camera').textContent = '📸 Tirar a foto!';
    camBtn();
    $('#btn-camera').classList.add('pop');
    if (newSticker) toast(`🎁 Você ganhou um adesivo novo: <span class="emoji-big">${DAY_STICKERS[G.day % DAY_STICKERS.length]}</span>`, 3000);
    updateGiftButtons();
    updateMissionBtn();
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
  const secs = playSong('joy');
  floatLabel(`🎶 ${SONG_BOOK.joy.name}`, cx, cy - 30);
  const notes = ['♪', '♫', '♬'];
  for (let i = 0; i < Math.floor(secs / 0.6); i++) {
    setTimeout(() => floatLabel(notes[i % 3], cx + (Math.random() - 0.5) * 60, cy - 10), i * 600);
  }
}

// caixinha de som do quarto: Rock-a-bye Baby para nanar
function toggleSoundbox(el, cx, cy) {
  if (el.classList.contains('on')) { stopSong(); return; }
  playSong('rockabye', { gain: 0.09 });
  el.classList.add('on');
  floatLabel(`🎶 ${SONG_BOOK.rockabye.name} — hora de nanar 😴`, cx, cy - 34);
  if (cats) cats.doze(3 * RW, 4 * RW, 20000);
  if (player && Math.floor(player.x / RW) === 3 && player.mode !== 'act') {
    setTimeout(() => { if (player && player.mode !== 'act') { play('yawn'); const hc = headClient(); floatLabel('🥱', hc.x, hc.y); } }, 1500);
  }
}
onSongChange((id) => {
  const box = svg.querySelector('[data-toy="soundbox"]');
  if (box) box.classList.toggle('on', id === 'rockabye');
});

// o piano toca sozinho "The First Noel" e as teclas acendem na ordem certa
let pianoTimers = [];
function playPianoSong(pianoEl, cx, cy) {
  pianoTimers.forEach(clearTimeout);
  pianoTimers = [];
  const keys = [...pianoEl.querySelectorAll('.pkey')];
  const tl = songTimeline('noel');
  const total = playSong('noel');
  floatLabel(`🎶 ${SONG_BOOK.noel.name}`, cx, cy - 30);
  tl.forEach((ev) => {
    if (ev.name === 'R') return;
    const i = PIANO.findIndex((f) => Math.abs(f - freqOf(ev.name)) < 4);
    if (i < 0 || !keys[i]) return;
    pianoTimers.push(setTimeout(() => {
      keys[i].classList.add('hit');
      setTimeout(() => keys[i].classList.remove('hit'), Math.max(140, ev.dur * 800));
    }, ev.t * 1000));
  });
  if (player) {
    const px = 3 * RW + 1000;
    const go = () => { player.face(-1); player.doAct('piano', { dur: total }); };
    if (Math.abs(player.x - px) > 30 || Math.abs(player.y - 486) > 30) player.walkTo(px, 486, go); else go();
  }
}

// piano "toque junto": abre o teclado grande e ela aprende a música (v5.7)
async function pianoLesson() {
  markNew('piano');
  if (!player) return;
  const px = 3 * RW + 1000;
  await new Promise((res) => {
    if (Math.abs(player.x - px) > 30 || Math.abs(player.y - 486) > 30) player.walkTo(px, 486, res); else res();
  });
  player.face(-1);
  player.doAct('piano', { dur: 3600 });
  const fin = await openPianoLesson({ done: state.pianoDone || {}, sfx: (n) => play(n) });
  if (player && player.mode === 'act') player.endAct();
  if (fin.length) {
    state.pianoDone = { ...(state.pianoDone || {}) };
    fin.forEach((id) => { state.pianoDone[id] = Date.now(); });
    save();
    checkMedals();
    const hc = headClient();
    burst(hc.x, hc.y, ['🎹', '🎶', '⭐', '✨'], 14);
  }
}

// ---- v5.11: pinball de Natal do sótão ----
// a máquina acende quando ela acha a Charllotte do dia e dá 3 fichas por dia (no modo dev e no ?debug é à vontade)
const PIN_FICHAS = 3;
const PIN_ORN_SCORE = 10000; // pontos numa partida para ganhar o enfeite especial de pinball
const pinFree = () => DEBUG || DEV_MODE;
function pinballLit() { return pinFree() || !!state.stk[keyOf(S.today)]; }
function pinFichas() {
  if (pinFree()) return Infinity;
  const k = keyOf(S.today);
  if (!state.stk[k]) return 0;
  return state.pinball.day === k ? Math.max(0, state.pinball.left || 0) : PIN_FICHAS;
}
function pinUseFicha() {
  if (pinFree()) return true;
  const n = pinFichas();
  if (n <= 0) return false;
  state.pinball.day = keyOf(S.today);
  state.pinball.left = n - 1;
  save();
  return true;
}
function lightPinball() {
  const cab = svg && svg.querySelector('.pb-cab');
  if (cab && pinballLit()) cab.classList.add('on');
}
// v5.22: depois que a Vila abre, a máquina tem 2 mesas. As 3 fichas do dia valem nas duas; ela escolhe a cada partida
async function pickPinTable() {
  const nova = !state.pinVila.plays;
  const f = pinFichas();
  const fich = f === Infinity ? 'Fichas à vontade! 🪙' : `Você tem ${f} ficha${f === 1 ? '' : 's'} hoje: ${f === 1 ? 'ela vale' : 'elas valem'} nas duas mesas! 🪙`;
  const rec = (n) => (n ? `🏆 ${n.toLocaleString('pt-BR')}` : 'sem recorde ainda');
  const orn = (s) => `<svg viewBox="-50 -52 100 100" aria-hidden="true">${s}</svg>`;
  const say = nova ? 'Chegou uma mesa NOVA! A Vila das Abóboras inteira virou pinball!' : 'Qual mesa você quer jogar agora?';
  if (state.readAloud !== false) speak(say, 'oss');
  return openModal(`<div class="vl-card"><div class="vl-oss">${ossinhoPortrait()}</div><div class="vl-body">
    <h2>🎰 Pinball do sótão</h2>
    <p class="vl-say">${say}</p>
    <div class="vl-opts">
      <button class="vl-opt pv-pick" data-answer="vila">${nvTag(nova)}<span>${orn(pinVilaOrnSVG())}</span><small>Vila das Abóboras</small><small class="pv-rec">${rec(state.pinVila.best)}</small></button>
      <button class="vl-opt pv-pick" data-answer="natal"><span>${orn(pinballOrnSVG())}</span><small>Natal</small><small class="pv-rec">${rec(state.pinball.best)}</small></button>
    </div>
    <p class="pv-fich">${fich}</p>
    <button class="big-btn grey vl-later" data-answer="">Agora não</button></div></div>`, 'wide vl-modal');
}
async function pinballFlow(table) {
  markNew('pinball');
  closeBubble();
  if (!pinballLit()) {
    play('locked');
    toast('🎰 A máquina está desligada...<br>Ache a Charllotte de hoje para ganhar 3 fichas! 🪙', 3800);
    return;
  }
  if (player && Math.floor(player.x / RW) === 6) {
    const px = 6 * RW + 560;
    await new Promise((res) => {
      if (Math.abs(player.x - px) > 30 || Math.abs(player.y - 470) > 30) player.walkTo(px, 470, res); else res();
    });
  }
  if (roomOpen(7) && table !== 'vila' && table !== 'natal') table = await pickPinTable();
  if (!roomOpen(7)) table = 'natal';
  if (table === 'vila') { pinVilaFlow(); return; }
  if (table !== 'natal') return;
  let ornNow = false;
  await openPinball({
    play: (n) => play(n),
    speak: (t) => speak(t),
    nome: nome(),
    look: state.avatarMade ? myLook() : null,
    tree: state.tree || null,
    data: state.pinball,
    persist: save,
    fichas: pinFichas,
    useFicha: pinUseFicha,
    isTouch: IS_TOUCH,
    onGameEnd: (sum) => {
      if (!sum.quit && sum.score >= PIN_ORN_SCORE && !state.pinball.orn) { state.pinball.orn = Date.now(); ornNow = true; save(); }
    },
    relock: () => goLandscape(),
  });
  // medalhas e enfeite só depois de sair (a tela do pinball fica em pé)
  setTimeout(() => {
    checkMedals();
    if (ornNow) toast('🎰 Você ganhou o <b>enfeite de pinball</b>!<br>Ele está no 🎨 modo decorar, nos especiais.', 4200);
  }, 700);
}
// v5.22: a mesa da Vila (pinball-vila.js). Ossinho narra com a roupa que ela escolheu; a Vovó Yaga só aparece
// se ela já conheceu a vovó e os pais não desligaram (senão a casinha vira uma abóbora gigante)
async function pinVilaFlow() {
  markNew('pinVila');
  let ornNow = false;
  await openPinballVila({
    play: (n) => play(n),
    speak: (t) => speak(t),
    nome: nome(),
    look: state.avatarMade ? myLook() : null,
    ossLook: (state.vila && state.vila.look) || null,
    yaga: state.yagaOff ? 'off' : state.yaga && state.yaga.met ? 'met' : 'hut',
    data: state.pinVila,
    helpStart: state.pinball.help,
    oneStart: state.pinball.one,
    persist: save,
    fichas: pinFichas,
    useFicha: pinUseFicha,
    isTouch: IS_TOUCH,
    onGameEnd: (sum) => {
      if (!sum.quit && sum.score >= PIN_ORN_SCORE && !state.pinVila.orn) { state.pinVila.orn = Date.now(); ornNow = true; save(); }
    },
    relock: () => goLandscape(),
  });
  setTimeout(() => {
    checkMedals();
    if (ornNow) toast('🎃 Você ganhou o <b>enfeite da mesa da Vila</b>!<br>Ele está no 🎨 modo decorar, nos especiais.', 4200);
  }, 700);
}

// ---- v5.8: árvore enfeitada e presentes embrulhados ----
// as gatas e o Ossinho aparecem com o desenho do jogo (cores e patinhas de cada uma)
const catIcon = (id) => `<span class="gw-cat">${catPortrait(CATS.find((c) => c.id === id))}</span>`;
const GIFT_TO = [
  { id: 'papai', icon: '👨', name: 'Papai', how: 'hand', handoff: '📱 Entregue o celular para o papai abrir o presente!', line: 'Agora é a hora do abraço de obrigado! 🤗' },
  { id: 'mamae', icon: '👩', name: 'Mamãe', how: 'hand', handoff: '📱 Entregue o celular para a mamãe abrir o presente!', line: 'Agora é a hora do abraço de obrigado! 🤗' },
  // v5.9: na casa da vó, dá para entregar em pessoa (toque nela); de longe, é por chamada de vídeo
  { id: 'silvana', icon: '👵', name: 'Vó Silvana', how: 'hand', handoff: '📞 Abra junto com a vó Silvana numa chamada de vídeo!', line: 'Mande um beijo bem grande para a vovó! 😘',
    npcAt: 'silvana', npcLine: 'Vó Silvana: Para mim? Ai, que coisa mais linda! Obrigada, meu amor! 💚' },
  { id: 'rosanne', icon: '👵', name: 'Vó Rosanne', how: 'hand', handoff: '📞 Abra junto com a vó Rosanne numa chamada de vídeo!', line: 'Mande um beijo bem grande para a vovó! 😘' },
  { id: 'lucia', icon: '👩', name: 'Lúcia', how: 'npc', where: 'Viaje até a casa da Lúcia e toque nela', line: 'Lúcia: Para mim? Que coisa mais linda! Obrigada, querida! 💛' },
  { id: 'marcio', icon: '🧔', name: 'Márcio', how: 'npc', where: 'Viaje até a casa da Lúcia e toque no Márcio', line: 'Márcio: Um presente? E eu nem precisei pagar! 😜 Valeu!' },
  { id: 'jessica', icon: '👱‍♀️', name: 'Jéssica', how: 'npc', where: 'Viaje até a casa da Lúcia e toque na Jéssica', line: 'Jéssica: Ai, que fofura! Amei! Obrigada! 😍' },
  { id: 'tomas', icon: '👶', name: 'Tomás', how: 'npc', where: 'Viaje até a casa da Lúcia e toque no Tomás', line: 'Tomás: Gugu dadá! 😆 (ele amou o barulhinho do papel!)' },
  { id: 'camargo', icon: '👴', name: 'Vô Camargo', how: 'npc', where: 'Viaje até a casa da vó Silvana e toque no vô Camargo', line: 'Vô Camargo: Um presente para o vô? Que surpresa boa! Obrigado! 😄', need: () => silvanaOpen() },
  { id: 'lucas', icon: '🧔', name: 'Tio Lucas', how: 'npc', where: 'Viaje até a casa da vó Silvana e toque no tio Lucas', line: 'Tio Lucas: Atenção, atenção! Eu ganhei um presente! 🎤 Valeu!', need: () => silvanaOpen() },
  { id: 'mari', icon: '👩', name: 'Tia Mari', how: 'npc', where: 'Viaje até a casa da vó Silvana e toque na tia Mari', line: 'Tia Mari: Ai, que lindo! Amei! Obrigada! 💙', need: () => silvanaOpen() },
  { id: 'cereja', icon: catIcon('cereja'), name: 'Cereja', how: 'cat', where: 'Toque na Cereja aqui em casa', line: 'Cereja: Miau! Prrr... 💕 (ela adorou a caixa!)' },
  { id: 'amora', icon: catIcon('amora'), name: 'Amora', how: 'cat', where: 'Toque na Amora aqui em casa', line: 'Amora: Miaaau! 😻 (ela já entrou na caixa!)' },
  // o Jack mora no céu estrelado: o presente dele sobe direto da árvore (ou ela entrega tocando nele, quando ele vem visitar)
  { id: 'jack', icon: catIcon('jack'), name: 'Jack', how: 'sky', handoff: '⭐ Este presente vai subir até o céu estrelado, onde o Jack mora!',
    line: 'Jack: Miau! ⭐ Prrr... Obrigado! Vou brincar com ele lá no céu estrelado! 💫' },
  { id: 'ossinho', icon: `<span class="gw-cat"><svg viewBox="-125 -415 250 290" aria-hidden="true">${ossinhoSVG()}</svg></span>`, name: 'Ossinho', how: 'oss', where: 'Vá até a Vila das Abóboras e toque no Ossinho', line: 'Ossinho: Que surpresa assustadoramente linda! 🎃 Obrigado!', need: () => roomOpen(7) },
];
const giftTo = (id) => GIFT_TO.find((r) => r.id === id) || { id, icon: '🎁', name: id, how: 'hand', line: '' };
const giftIndexFor = (who) => (state.gifts || []).findIndex((g) => g.to === who);

// troca só os enfeites, a ponteira e os pacotes da sala (sem refazer a cena)
function refreshXmas() {
  const room0 = svg.querySelector('[data-room="0"]');
  if (!room0) return;
  const parts = treeParts(state.tree);
  const deco = room0.querySelector('.tree-deco');
  if (deco) deco.innerHTML = parts.deco;
  const top = room0.querySelector('.tree-top');
  if (top) top.innerHTML = parts.top;
  const pile = room0.querySelector('.wgifts');
  if (pile) pile.innerHTML = giftPileInner(state.gifts || []);
  // v5.25: a árvore e a pilha mudaram: as travessuras do Resmungo em cima delas saem sem contar
  if (resmungo) resmungo.drop(['etiquetas', 'carvao', 'meias', 'disco'], 0);
}
function toggleTreeSong(t, cx, cy) {
  // luzes acesas + O Pinheirinho; de novo: apaga e para a música
  G.treeSong = !G.treeSong;
  if (G.treeSong) { t.classList.add('lights-on'); playSong('tannenbaum'); floatLabel(`🎶 ${SONG_BOOK.tannenbaum.name}`, cx, cy - 30); } else { t.classList.remove('lights-on'); stopSong(); }
}
// ela vai até a árvore da sala
function walkToTree() {
  return new Promise((res) => {
    if (!player || G.loc !== 'casa' || Math.floor(player.x / RW) !== 0) { res(); return; }
    const go = () => { player.face(-1); res(); };
    if (Math.abs(player.x - 540) > 40 || Math.abs(player.y - 470) > 30) player.walkTo(540, 470, go); else go();
  });
}
// v5.18: enfeites que ela ganhou de presente (a casinha da Vovó Yaga)
// v5.24: e a caneca que o Papai Noel deixou na barraca de chá
const ornGifts = () => [...(state.unlocks.yaga || devAll() ? ['yagaHut'] : []), ...(state.unlocks.noelMug || devAll() ? ['noelMug'] : [])];
async function treeFlow() {
  markNew('arvore');
  if (G.loc !== 'casa') { toast('🎄 A árvore de Natal fica na sala da nossa casa!'); return; }
  await walkToTree();
  const res = await openTreeEditor({ tree: state.tree, sfx: (n) => play(n), jackStar: !!state.unlocks.estrelaJack || devAll(), gifts: ornGifts() });
  if (!res) return;
  if (res === 'reset') delete state.tree; else state.tree = res;
  state.stats.tree = (state.stats.tree || 0) + 1;
  save();
  refreshXmas();
  checkMedals();
  const t = svg.querySelector('[data-room="0"] [data-toy="tree"]');
  if (t) {
    t.classList.add('lights-on');
    const b = t.getBoundingClientRect();
    burst(b.x + b.width / 2, b.y + b.height / 3, ['✨', '⭐', '🎄', '💖'], 16);
  }
  play('sparkle');
  if (player) { const hc = headClient(); floatLabel('Ficou linda! 🎄', hc.x, hc.y - 20); }
}
// ---- v5.13: o boneco de neve e o pinheiro do quintal ----
const YARD = 5;
const yardRoom = () => svg.querySelector(`[data-room="${YARD}"]`);
// troca o boneco e os enfeites do pinheiro no quintal (sem refazer a cena)
function refreshYard() {
  const room = yardRoom();
  if (!room) return;
  const sm = room.querySelector('[data-toy="snowman"]');
  if (sm) sm.innerHTML = snowmanSVG(state.snowman);
  if (resmungo) resmungo.drop(['boneco', 'disco'], YARD);
  const pine = room.querySelector('[data-toy="pine"]');
  if (!pine) return;
  const parts = treeParts(state.pine, 'quintal');
  const deco = pine.querySelector('.tree-deco');
  if (deco) deco.innerHTML = parts.deco;
  const top = pine.querySelector('.tree-top');
  if (top) top.innerHTML = parts.top;
}
function yardReady(what) {
  if (G.loc !== 'casa') { toast(`${what} fica no quintal da nossa casa!`, 2600); return false; }
  if (!roomOpen(YARD)) { toast('☃️ O quintal abre com 6 chaves douradas. Continue me procurando! 🔑', 3400); return false; }
  if (G.room !== YARD) goRoom(YARD);
  return true;
}
// ela anda até um lugar do quintal (se estiver lá)
function walkInYard(x, face) {
  return new Promise((res) => {
    if (!player || G.loc !== 'casa' || Math.floor(player.x / RW) !== YARD) { res(); return; }
    const go = () => { player.face(face); res(); };
    if (Math.abs(player.x - (YARD * RW + x)) > 40 || Math.abs(player.y - 472) > 30) player.walkTo(YARD * RW + x, 472, go); else go();
  });
}
// a Charllotte comenta: do esconderijo, se já foi achada aqui; senão, num bilhetinho (para não entregar onde está)
function charllotteSays(line) {
  if (G.found && G.h && G.h.room === G.room && G.ch && !G.camera) speech(line);
  else toast(`🧝‍♀️ <b>Charllotte:</b> ${line}`, 3800);
}
const SNOW_LINES = [
  'Que boneco mais lindo! Ele piscou para mim! ☃️',
  'Lá no Polo Norte os bonecos de neve também ganham vida no Natal! ❄️',
  'Uau! Esse boneco ficou com a sua cara! ✨',
  'Toque nele e dê um abraço bem gelado! 🤗',
  'Acho que o boneco quer um chocolate quente... bem gelado! ☃️',
  'Ele adorou a roupa nova! Ficou todo estiloso! ✨',
  'Cuidado para ele não derreter de tanta alegria! 😄',
  'Será que ele gosta de sorvete? Hihihi! ❄️',
];
async function snowFlow() {
  markNew('boneco');
  if (!yardReady('☃️ O boneco de neve')) return;
  // ela fica do lado esquerdo do boneco (do lado direito, atrás dele, é esconderijo)
  await walkInYard(226, 1);
  const res = await openSnowGame({
    snowman: state.snowman || null, look: myLook(), sfx: (n) => play(n), specials: specialsUnlocked(),
    specialHow: missionsOn() ? 'cumprir mais missões secretas' : 'achar a Charllotte mais vezes',
  });
  if (!res) return;
  const newMedal = res.built && !state.medals.boneco;
  state.snowman = res.sm;
  state.stats.snowDress = (state.stats.snowDress || 0) + 1;
  if (res.built) state.stats.snowBuilds = (state.stats.snowBuilds || 0) + 1;
  save();
  refreshYard();
  checkMedals();
  // se ganhou a medalha agora, a Charllotte comenta depois do aviso da medalha
  setTimeout(() => snowAlive(newMedal ? 6400 : 1600), 450);
}
// ☃️ o boneco ganha vida por um instante: pisca, dá oi com o braço e um pulinho
// (sem pulinho quando a Charllotte do dia está escondida atrás dele, para não tampar nada)
function snowAlive(talkIn = 1600) {
  const room = yardRoom();
  const t = room && room.querySelector('[data-toy="snowman"]');
  if (!t || G.loc !== 'casa' || G.room !== YARD) return;
  const eo = t.querySelector('.sm-eo');
  const es = t.querySelector('.sm-es');
  const arm = t.querySelector('.sm-armL');
  const hop = t.querySelector('.sm-hop');
  const behind = G.h && G.h.room === YARD && G.h.slot === 'snowman';
  const blink = (ms) => setTimeout(() => {
    if (!eo || !es) return;
    eo.setAttribute('display', 'none');
    es.setAttribute('display', 'inline');
    setTimeout(() => { eo.removeAttribute('display'); es.setAttribute('display', 'none'); }, 220);
  }, ms);
  blink(0);
  blink(520);
  play('boing');
  const t0 = performance.now();
  const step = (now) => {
    const k = (now - t0) / 1900;
    if (k >= 1 || !t.isConnected) { if (arm) arm.removeAttribute('transform'); if (hop) hop.removeAttribute('transform'); return; }
    const env = Math.sin(Math.PI * k);
    if (arm) arm.setAttribute('transform', `rotate(${(24 * env + Math.sin(k * Math.PI * 6) * 20 * env).toFixed(1)} 296 300)`);
    if (hop && !behind && k > 0.55) hop.setAttribute('transform', `translate(0 ${(-Math.abs(Math.sin(((k - 0.55) / 0.45) * Math.PI * 2)) * 12).toFixed(1)})`);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  const b = t.getBoundingClientRect();
  burst(b.x + b.width / 2, b.y + b.height * 0.25, ['❄️', '✨', '⭐', '☃️'], 14);
  setTimeout(() => play('sparkle'), 300);
  if (player) { const hc = headClient(); floatLabel('Ele ganhou vida! ☃️', hc.x, hc.y - 20); }
  setTimeout(() => charllotteSays(SNOW_LINES[Math.floor(Math.random() * SNOW_LINES.length)]), talkIn);
}
async function pineFlow() {
  markNew('pinheiro');
  if (!yardReady('🌲 O pinheiro')) return;
  await walkInYard(300, -1);
  // a Estrela do Jack (presente do Natal) também pode ir na ponta do pinheiro, debaixo do céu estrelado
  const res = await openTreeEditor({ tree: state.pine, kind: 'quintal', sfx: (n) => play(n), jackStar: !!state.unlocks.estrelaJack || devAll(), gifts: ornGifts() });
  if (!res) return;
  if (res === 'reset') delete state.pine; else state.pine = res;
  state.stats.pine = (state.stats.pine || 0) + 1;
  save();
  refreshYard();
  checkMedals();
  const room = yardRoom();
  const t = room && room.querySelector('[data-toy="pine"]');
  if (t) {
    t.classList.add('lights-on');
    const b = t.getBoundingClientRect();
    burst(b.x + b.width / 2, b.y + b.height / 3, ['✨', '⭐', '🌲', '❄️'], 16);
  }
  play('sparkle');
  if (player) { const hc = headClient(); floatLabel('Ficou lindo! 🌲', hc.x, hc.y - 20); }
  // com comedouro ou pinha, o passarinho já vem conhecer
  if (pineBirdSpots(state.pine).length) { birdNext = 0; setTimeout(() => birdVisit(), 1800); }
}

// 🐦 com comedouro ou pinha no pinheiro, o passarinho da casinha voa até lá, belisca e volta
// (nunca pousa na frente da Charllotte nem das falsas)
let birdBusy = false;
let birdNext = 0;
const BIRD_HOME = [572, 204];
function birdVisit() {
  if (birdBusy || G.loc !== 'casa' || G.room !== YARD || G.camera || document.hidden || document.querySelector('.trip')) return false;
  const room = yardRoom();
  const bird = room && room.querySelector('[data-toy="bird"] .bird-fly');
  if (!bird || !$('#game') || !$('#game').offsetParent) return false;
  const near = [...room.querySelectorAll('.charllotte, .decoy')].map((n) => n.getBoundingClientRect()).filter((b) => b.width);
  const spots = pineBirdSpots(state.pine).map((o) => ({ x: o.x + BIRD_PERCH[o.k][0], y: o.y + BIRD_PERCH[o.k][1] })).filter((s) => {
    const c = svgToClient(YARD * RW + s.x, s.y);
    return !near.some((b) => c.x > b.left - 34 && c.x < b.right + 34 && c.y > b.top - 34 && c.y < b.bottom + 34);
  });
  if (!spots.length) return false;
  const s = spots[Math.floor(Math.random() * spots.length)];
  const [HX, HY] = BIRD_HOME;
  const dx = s.x - HX;
  const dy = s.y - HY;
  const face = dx < 0 ? -1 : 1;
  const at = (x, y, sx, sy = 1, extra = '') => `translate(${x.toFixed(1)} ${y.toFixed(1)}) translate(${HX} ${HY}) scale(${sx} ${sy}) translate(${-HX} ${-HY})${extra}`;
  const finish = () => { bird.removeAttribute('transform'); birdBusy = false; birdNext = performance.now() + 22000 + Math.random() * 16000; };
  const fly = (from, to, sx, done) => {
    const t0 = performance.now();
    const step = (now) => {
      if (!bird.isConnected) { birdBusy = false; return; }
      const k = Math.min(1, (now - t0) / 1500);
      const q = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2;
      const flap = k < 1 ? 1 + Math.sin(now / 32) * 0.2 : 1;
      bird.setAttribute('transform', at(from[0] + (to[0] - from[0]) * q, from[1] + (to[1] - from[1]) * q - Math.sin(Math.PI * k) * 60, sx, flap.toFixed(2)));
      if (k < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  };
  birdBusy = true;
  play('tweet');
  fly([0, 0], [dx, dy], face, () => {
    play('tweet');
    // belisca as sementes umas vezes
    let n = 0;
    const peck = setInterval(() => {
      n += 1;
      if (!bird.isConnected) { clearInterval(peck); birdBusy = false; return; }
      bird.setAttribute('transform', at(dx, dy, face, 1, n % 2 ? ` rotate(22 ${HX} ${HY + 9})` : ''));
      if (n === 5) play('tweet');
      if (n >= 12) {
        clearInterval(peck);
        if (G.room !== YARD || G.loc !== 'casa') { finish(); return; }
        fly([dx, dy], [0, 0], -face, finish);
      }
    }, 600);
  });
  return true;
}
setInterval(() => {
  if (!state || !pineBirdSpots(state.pine).length || performance.now() < birdNext) return;
  if (!birdVisit()) birdNext = performance.now() + 4000;
}, 3000);

async function wrapFlow() {
  markNew('presente');
  if (G.loc !== 'casa') { toast('🎁 Os presentes ficam debaixo da árvore, na sala da nossa casa!'); return; }
  state.gifts = state.gifts || [];
  if (state.gifts.length >= MAX_GIFTS) { toast(`🎁 Já tem ${MAX_GIFTS} presentes debaixo da árvore! Entregue algum antes de embrulhar outro.`, 3600); return; }
  await walkToTree();
  const g = await openGiftWrap({ recipients: GIFT_TO.filter((r) => !r.need || r.need()), from: nome(), sfx: (n) => play(n) });
  if (!g) return;
  state.gifts.push(g);
  state.stats.wrapped = (state.stats.wrapped || 0) + 1;
  save();
  refreshXmas();
  play('reward');
  const R = giftTo(g.to);
  setTimeout(() => toast(`🎁 O presente para ${R.name} está debaixo da árvore!<br>${R.how === 'hand' ? 'Toque nele para entregar.' : R.how === 'sky' ? 'Toque nele para mandar para o céu estrelado! ⭐' : `${R.where} para entregar.`}`, 4200), 400);
}
function onWrappedGift(el, cx, cy) {
  const g = (state.gifts || [])[+el.dataset.g];
  if (!g) return;
  boing(el);
  play('jingle');
  const R = giftTo(g.to);
  const pt = clientToSvg(cx, cy);
  floatLabel(`Para: ${R.name}`, cx, cy - 40);
  const give = R.how === 'hand' ? { id: 'give', icon: '🎁', label: 'Entregar' } : R.how === 'sky' ? { id: 'give', icon: '⭐', label: 'Mandar pro céu' } : { id: 'where', icon: '📍', label: 'Como entregar' };
  bubbleAt([give, { id: 'unwrap', icon: '↩️', label: 'Desembrulhar' }], pt.x, pt.y - 50, (id) => {
    if (id === 'give') deliverGift(g.to, g);
    if (id === 'where') toast(`🎁 Este presente é para ${R.name}!<br>${R.where} para entregar.`, 4200);
    if (id === 'unwrap') {
      const j = state.gifts.indexOf(g);
      if (j >= 0) state.gifts.splice(j, 1);
      save();
      refreshXmas();
      toast('↩️ Presente desembrulhado. Dá para embrulhar outro!');
    }
  });
}
// entrega: abre o pacote (a pessoa, o bicho ou o Ossinho "abre" com a ajuda dela)
let giving = false;
async function deliverGift(who, gift = null) {
  const list = state.gifts || [];
  const g = gift || list[giftIndexFor(who)];
  if (!g || giving) return false;
  giving = true;
  closeBubble();
  const R = giftTo(who);
  // entregando em pessoa (ex.: a vó Silvana, na casa dela): sem chamada de vídeo
  const inPerson = R.npcAt && G.loc === R.npcAt;
  await openGiftReveal({ gift: g, face: R.icon, name: R.name, line: inPerson ? R.npcLine : R.line, handoff: inPerson ? '' : R.handoff || '', sky: R.how === 'sky', sfx: (n) => play(n) });
  giving = false;
  const j = list.indexOf(g);
  if (j >= 0) list.splice(j, 1);
  state.giftsGiven = [...(state.giftsGiven || []), { to: who, item: g.item, t: Date.now() }];
  save();
  refreshXmas();
  checkMedals();
  if (player) { const hc = headClient(); burst(hc.x, hc.y, ['💖', '🎁', '✨'], 12); }
  return true;
}

// ---- v5.8: modo decorar (só enfeites; os móveis nunca mudam de lugar) ----
// perto do esconderijo de hoje os enfeites ficam clarinhos, para não tampar a Charllotte
function renderDecor(i) {
  const g = svg.querySelector(`[data-decor="${i}"]`);
  if (!g) return;
  const list = (state.decor || {})[i] || [];
  let ghost = null;
  if (!G.found && G.h && G.h.room === i) { const f = faceCenter(G.h); ghost = { x: f.x - i * RW, y: f.y }; }
  g.innerHTML = list.length ? decorLayerInner(list, { ghost }) : '';
}
function renderAllDecor() { Object.keys(state.decor || {}).forEach((i) => renderDecor(+i)); }
// um enfeite especial por missão cumprida (sem missões: um a cada vez que ela acha a Charllotte)
const specialsUnlocked = () => (devAll() ? DECOR_SPECIALS.length : 0) || Math.min(DECOR_SPECIALS.length, missionsOn() ? Object.keys(state.missions || {}).length : foundCount());
async function decorFlow() {
  markNew('decor');
  if (resmungo) resmungo.drop(['meias']); // v5.25: o modo decorar mostra os enfeites de verdade
  if (!player || G.camera || G.decorating) return;
  closeBubble();
  clearSpeech();
  G.decorating = true;
  const res = await openDecorMode({
    stage, game: $('#game'), svg, RW, RH,
    room: () => G.room,
    goRoom: (i) => goRoom(i),
    canGo: (i) => i >= LOC().first && i <= Math.min(LOC().last, maxOpenRoom()),
    roomLabel: (i) => `${ROOMS[i].icon} ${ROOMS[i].name}`,
    list: (i) => (state.decor || {})[i] || [],
    setList: (i, arr) => {
      state.decor = { ...(state.decor || {}) };
      if (arr.length) state.decor[i] = arr; else delete state.decor[i];
      save();
    },
    specials: () => specialsUnlocked(),
    specialHint: () => (missionsOn()
      ? `🎯 Cada missão secreta cumprida dá um enfeite especial! Você já cumpriu ${Object.keys(state.missions || {}).length}.`
      : '⭐ Cada vez que você acha a Charllotte, ganha um enfeite especial!'),
    // v5.11: enfeite de pinball
    pinOrn: () => devAll() || !!state.pinball.orn,
    pinHint: () => `🎰 Faça ${PIN_ORN_SCORE.toLocaleString('pt-BR')} pontos numa partida de pinball do sótão para ganhar este enfeite!`,
    // v5.22: enfeite da mesa da Vila
    pinVOrn: () => devAll() || !!state.pinVila.orn,
    pinVHint: () => `🎃 Faça ${PIN_ORN_SCORE.toLocaleString('pt-BR')} pontos numa partida na mesa da Vila do pinball para ganhar este enfeite!`,
    // v5.12: enfeite de trenó (presente do Papai Noel)
    trenoOrn: () => devAll() || !!state.unlocks.enfeiteTreno,
    trenoHint: () => '🎅 Este enfeite chega de presente do Papai Noel, na manhã de Natal!',
    // v5.13: enfeites que a Charllotte dá a cada 5 medalhas
    prizeOrn: (d) => devAll() || !!state.unlocks[`premio${d.prize}`],
    prizeHint: (d) => `🏅 Junte ${d.prize} medalhas e a Charllotte te dá este enfeite! Você já tem ${earnedCount()}.`,
    // v5.15: enfeite do Ossinho (presente dele na manhã de Natal, se a Vila já abriu)
    ossOrn: () => devAll() || !!state.unlocks.enfeiteOssinho,
    ossHint: () => '🎃 Este enfeite é um presente do Ossinho, na manhã de Natal!',
    // v5.23: a corrente de papel da contagem para o Natal (vira enfeite quando sai o último elo)
    chainOrn: () => devAll() || !!state.unlocks.enfeiteCorrente,
    chainHint: () => '🔗 Puxe todos os elos da corrente de papel da tela inicial (um por dia, até o dia 24) e ela vira este enfeite!',
    clientToSvg, play, toast, render: (i) => renderDecor(i),
  });
  G.decorating = false;
  if (res && res.added) {
    state.stats.decorPlaced = (state.stats.decorPlaced || 0) + res.added;
    save();
    checkMedals();
  }
  if (player) { const hc = headClient(); floatLabel('Ficou lindo! 🎨', hc.x, hc.y - 20); }
}

function onPianoKey(el, cx, cy) {
  const i = +el.dataset.note;
  if (player) {
    const px = 3 * RW + 1000;
    if (Math.abs(player.x - px) > 30 || Math.abs(player.y - 486) > 30) player.walkTo(px, 486, () => { player.face(-1); player.doAct('piano'); });
    else player.doAct('piano', { face: -1 });
  }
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
  setTimeout(() => toast('🎃 Você achou a <b>chave de abóbora</b>!<br>Ela abre um lugar mágico: toque em ✈️ Viajar e procure a ilha nas nuvens!', 4600), 500);
  refreshLocks();
}

function onOssinho(el) {
  boing(el);
  play('bones');
  vibrate(15);
  if (giftIndexFor('ossinho') >= 0 && !G.camera) { setTimeout(() => deliverGift('ossinho'), 600); return; }
  // v5.15: aula de Natal esperando
  if (vila && !G.camera && vila.lessonReady() && vila.ossRoom() === G.room) { setTimeout(() => vila.lessonFlow(), 350); return; }
  // v5.17: pedido do dia esperando (depois das 8 aulas)
  if (vila && !G.camera && vila.reqWaiting() && vila.ossRoom() === G.room) { setTimeout(() => vila.reqTalk(), 350); return; }
  const h = G.h;
  let text = OSSINHO_LINES[Math.floor(Math.random() * OSSINHO_LINES.length)];
  if (!G.found && Math.random() < 0.3) text = `Psiu! Acho que vi a Charllotte ${ROOMS[h.room].prep}!`;
  const [ox, oy] = OSS_AT[G.room] || OSS_AT[7];
  speechAt(`Ossinho: ${text}`, G.room * RW + ox, oy - 0.5 * 250, 44);
  speak(text, 'oss');
  bumpStat('ossinho');
}

function onCat(id) {
  const busy = cats && cats.busy(id);
  const c = cats && cats.pet(id);
  if (!c) return;
  bumpStat('pets');
  const perched = (G.perched || []).includes(id);
  const here = Math.floor(c.x / RW) === G.room;
  const gift = giftIndexFor(id) >= 0 && !G.camera;
  // o Jack: depois do carinho, abre o balão das brincadeiras (v5.10)
  const jackPlay = c.special && !perched && !busy && here && !gift && !G.camera;
  if (player && !perched && !busy && here) {
    const side = player.x < c.x ? -1 : 1;
    player.walkTo(c.x + side * 70, clampGround(c.y + 6), () => {
      player.face(c.x - player.x);
      player.doAct('pet');
      if (jackPlay) setTimeout(jackBubble, 450);
    });
  }
  if (gift) { play('meow'); setTimeout(() => deliverGift(id), 900); return; }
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
  // quando o balão das brincadeiras vai abrir, o Jack fica quieto (a dica da chave vem depois da brincadeira)
  if (jackPlay) return;
  if (c.special) text = jackHint() || text;
  speechAt(`${c.name}: ${text}`, hx, hy, 24 * c.s);
}

// o Jack ajuda a achar a chave dourada (metade das vezes)
function jackHint() {
  const k = keyOf(G.day);
  const spot = KEY_SPOTS[state.keySpot[k]];
  if (spot && !state.keyFound[k] && roomOpen(spot.room) && Math.random() < 0.5) return `Miau! Acho que a chave dourada está ${ROOMS[spot.room].prep}! ⭐`;
  return null;
}

// ---------------- BRINCAR COM O JACK (v5.10) ----------------
// O Jack brinca só no cômodo dela, por poucos segundos, e nunca para na frente do esconderijo do dia.
// x da Charllotte de hoje no cenário (null se ela já foi achada ou não está neste lugar)
function hideX() {
  if (G.found || !G.ch || !G.ch.isConnected) return null;
  const b = G.ch.getBoundingClientRect();
  if (!b.width && !b.height) return null;
  return clientToSvg(b.x + b.width / 2, b.y + b.height / 2).x;
}
// onde a criança fica para brincar (o Jack fica do lado do meio do cômodo)
function jackSpot() {
  const lo = roomMinX() + 170;
  const hi = roomMaxX() - 170;
  let x = Math.max(lo, Math.min(hi, player.x));
  const h = hideX();
  if (h != null && Math.abs(x - h) < 280) {
    const alt = [h - 300, h + 300].filter((v) => v >= lo && v <= hi).sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
    if (alt.length) x = alt[0];
  }
  let dir = x < (roomMinX() + roomMaxX()) / 2 ? 1 : -1;
  // se do lado do meio está a Charllotte, o Jack fica do outro lado
  if (h != null && Math.abs(x + dir * 140 - h) < 180) dir = -dir;
  return { x, y: clampGround(Math.max(player.y, 462)), dir };
}
const jackSay = (c, text) => speechAt(`Jack: ${text}`, c.x + c.dir * 9 * c.s, c.y - 66 * c.s, 24 * c.s);
const jackHead = (c) => svgToClient(c.x + c.dir * 9 * c.s, c.y - 66 * c.s);
// fim de cada brincadeira: conta para a medalha e, às vezes, o Jack dá a dica da chave
function jackPlayed(c = null) {
  bumpStat('jackPlays');
  const hint = jackHint();
  if (hint) setTimeout(() => { const j = c || (cats && cats.find('jack')); if (j && !G.camera) jackSay(j, hint.replace(/^Miau! /, '')); }, c ? 2900 : 4200);
}

function jackBubble() {
  if (!player || !cats || !cats.find('jack') || G.camera) return;
  const hp = player.headPoint();
  bubbleAt([
    { id: 'pena', icon: '🪶', label: 'Pena', nv: isNew('jackplay') },
    { id: 'bola', icon: '🧶', label: 'Bolinha' },
    { id: 'petisco', icon: '🐟', label: 'Petisco' },
  ], hp.x, hp.y - 10, (id) => {
    markNew('jackplay');
    if (id === 'petisco') {
      bubbleAt([{ id: 'senta', icon: '🪑', label: 'Senta' }, { id: 'patinha', icon: '🐾', label: 'Patinha' }, { id: 'rola', icon: '🔄', label: 'Rola' }],
        hp.x, hp.y - 10, (trick) => jackGame('petisco', trick));
    } else jackGame(id);
  });
}

function jackGame(kind, trick) {
  if (!player || !cats || !cats.find('jack') || G.camera) return;
  closeBubble();
  if (kind === 'bola') {
    // joga a bolinha de lã para o lado do meio do cômodo
    const dir = player.x < (roomMinX() + roomMaxX()) / 2 ? 1 : -1;
    player.doAct('throw', { face: dir });
    setTimeout(() => {
      const hp = player.handPoint();
      if (cats.toss({ x: hp.x, y: hp.y }, dir, [roomMinX(), roomMaxX()])) { play('whoosh'); jackPlayed(); }
    }, 260);
    return;
  }
  const sp = jackSpot();
  const go = () => { player.face(sp.dir); (kind === 'pena' ? jackFeather : jackTreat)(sp, trick); };
  if (Math.abs(player.x - sp.x) < 14 && Math.abs(player.y - sp.y) < 14) go();
  else player.walkTo(sp.x, sp.y, go);
}

// varinha de pena: ela balança e o Jack pula atrás
function jackFeather({ x, y, dir }) {
  const jx = x + dir * 140;
  const jy = clampGround(y + 8);
  player.doAct('tease', { tool: 'feather', face: dir, dur: 12 });
  const hop = () => play('boing');
  cats.routine('jack', [
    { do: 'go', x: jx, y: jy, speed: 200 },
    { do: 'pose', state: 'sit', ms: 600, face: -dir, on: () => play('meow') },
    { do: 'hop', dx: -dir * 8, h: 50, dur: 560, on: hop },
    { do: 'pose', state: 'sit', ms: 380 },
    { do: 'hop', dx: dir * 14, h: 38, dur: 500, on: hop },
    { do: 'pose', state: 'sit', ms: 320 },
    { do: 'hop', dx: -dir * 6, h: 64, dur: 660, on: hop },
    { do: 'pose', state: 'play', ms: 1700, on: (c) => {
      play('squeak');
      const p = jackHead(c);
      burst(p.x, p.y, ['🪶', '✨', '⭐'], 9);
      jackSay(c, 'Peguei a peninha! 😼');
      jackPlayed(c);
    } },
  ], () => { if (player && player.act === 'tease') player.endAct(); });
}

// petisco com truque: ela pede, ele faz e ganha o peixinho
const TRICKS = {
  senta: { say: 'Jack, senta! 🪑', steps: [{ do: 'pose', state: 'sit', ms: 1300, cls: 'petted' }] },
  patinha: { say: 'Jack, dá a patinha! 🐾', steps: [{ do: 'pose', state: 'paw', ms: 1700 }] },
  rola: { say: 'Jack, rola! 🔄', steps: [{ do: 'pose', state: 'roll', ms: 1150 }, { do: 'pose', state: 'sit', ms: 350 }] },
};
function jackTreat({ x, y, dir }, trick = 'senta') {
  const T = TRICKS[trick] || TRICKS.senta;
  const jx = x + dir * 98;
  const jy = clampGround(y + 8);
  player.doAct('treat', { tool: 'treat', face: dir, dur: 30, giveAt: 30 });
  cats.routine('jack', [
    { do: 'go', x: jx, y: jy, speed: 200 },
    { do: 'pose', state: 'sit', ms: 900, face: -dir, on: () => { const hc = headClient(); floatLabel(T.say, hc.x, hc.y); play('tap'); } },
    ...T.steps.map((s, i) => (i ? s : { ...s, on: (c) => { const p = jackHead(c); burst(p.x, p.y, ['✨', '⭐'], 6); play('sparkle'); } })),
    { do: 'pose', state: 'sit', ms: 1700, cls: 'petted', on: (c) => {
      if (player && player.act === 'treat') player.doAct('treat', { tool: 'treat', face: dir, dur: 1.1, giveAt: 0 });
      play('nham');
      setTimeout(() => play('purr'), 500);
      const p = jackHead(c);
      burst(p.x, p.y, ['💖', '🐟', '⭐'], 9);
      jackSay(c, 'Nham! Obrigado! ⭐');
      jackPlayed(c);
    } },
  ], () => { if (player && player.act === 'treat') player.endAct(); });
}

// ---- soneca com a gatinha (v5.10): ela dá voltinhas, encosta, ronrona e aparece o balão de sonho ----
// act: a ação da criança que precisa continuar ('sleep' na cama, 'nap' na cadeira da vó); dream: [x, y] do balão
function catNap(x, y, z, act, dream) {
  if (!cats) return false;
  const id = cats.find('jack') ? 'jack' : 'amora';
  const c = cats.perch(id, x, y, z, { circle: true, onSettle: (cat) => {
    if (!player || player.act !== act) return;
    bumpStat('naps');
    if (cat.special) bumpStat('jackNaps');
    play('purr');
    [2600, 5200].forEach((ms) => setTimeout(() => { if (player && player.act === act && (G.perched || []).includes(id)) play('purr'); }, ms));
    showDream(dream[0], dream[1]);
  } });
  if (c) G.perched.push(id);
  return !!c;
}

function dreamSVG(x, y) {
  const puffs = [[-44, 4, 26], [-14, -12, 32], [22, -10, 30], [48, 6, 24], [14, 18, 28], [-22, 18, 26]];
  const out = puffs.map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r + 4}" fill="#FFFFFF"/>`).join('');
  const inn = puffs.map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="#2C2A6B"/>`).join('');
  const stars = [[-40, 2, 6], [-12, -18, 7.5], [20, 12, 5], [44, 0, 6.5], [-24, 20, 4.5], [6, -2, 4]]
    .map(([sx, sy, r], i) => `<path d="${starPath(sx, sy, r, r * 0.45)}" fill="#FFE066"><animate attributeName="opacity" values="1;.35;1" dur="${(1.4 + i * 0.3).toFixed(1)}s" repeatCount="indefinite"/></path>`).join('');
  const moon = '<path d="M30 -26 A11 11 0 1 0 38 -8 A8.5 8.5 0 1 1 30 -26 Z" fill="#FFF3B0"/>';
  return `<g class="dream" transform="translate(${x} ${y})"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" repeatCount="indefinite"/>
    <animate attributeName="opacity" from="0" to="1" dur="1.2s" fill="freeze"/>
    <circle cx="-30" cy="62" r="5" fill="#FFFFFF"/><circle cx="-38" cy="78" r="3.4" fill="#FFFFFF"/>${out}${inn}${moon}${stars}</g></g>`;
}
// o balão de sonho nunca tampa a Charllotte: se encostar nela, vai para o outro lado (ou não aparece)
function showDream(x, y) {
  hideDream();
  const overlaps = (el) => {
    if (G.found || !G.ch) return false;
    const a = el.getBoundingClientRect();
    const b = G.ch.getBoundingClientRect();
    return b.width > 0 && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  };
  for (const dx of [0, -150, 150]) {
    const el = addOverlaySVG(dreamSVG(x + dx, y), 999);
    if (!overlaps(el)) { G.dream = el; return; }
    el.remove();
  }
}
function hideDream() {
  if (G.dream) G.dream.remove();
  G.dream = null;
}

function onDecoy(el) {
  const v = el.dataset.variant;
  const o = ({ p: BEACH_HIDEOUTS, l: LUCIA_HIDEOUTS, s: SILVANA_HIDEOUTS }[el.dataset.pool] || HIDEOUTS)[+el.dataset.hid];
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

// ---------------- A CRIANÇA NA CASA (avatar) ----------------
let player = null;
const OBJ = {}; // id → { def, x, y, el, home, inHand }
const myLook = () => normalizeLook(state.avatar);
const actorsLayer = () => svg.querySelector('#cats');
const roomMinX = () => G.room * RW;
const roomMaxX = () => (G.room + 1) * RW;
const STICKY = ['sleep', 'nap', 'sofa', 'bath', 'ride', 'chairRide', 'sunbathe', 'sea', 'bury', 'watch'];

function ownsAv(item) {
  if (item.free || devAll()) return true;
  if (item.unlock) return !!state.unlocks[item.unlock];
  return openedNovelties().some((n) => n.id === item.nov);
}

function setupPlayer() {
  const layer = actorsLayer();
  // objetos (a posição do dia fica salva; no dia seguinte a Charllotte arruma tudo)
  const k = keyOf(G.day);
  const saved = (state.objPos && state.objPos[k]) || {};
  Object.keys(OBJ).forEach((id) => delete OBJ[id]);
  OBJECTS.forEach((def) => {
    if (!roomOpen(def.room) || locOf(def.room) !== G.loc) return;
    const home = [def.room * RW + def.x, def.y];
    const pos = saved[def.id] || home;
    layer.insertAdjacentHTML('beforeend', objSVG(def, pos[0], pos[1]));
    const el = layer.lastElementChild;
    el.__y = pos[1];
    OBJ[def.id] = { def, x: pos[0], y: pos[1], el, home, inHand: false };
  });
  const start = G.playerPos || { x: G.room * RW + 220, y: 478 };
  if (player) player.destroy();
  player = createPlayer(layer, {
    look: myLook(), x: start.x, y: start.y,
    minX: () => LOC().first * RW,
    maxX: () => (maxOpenRoom() + 1) * RW,
    onRoom: (i) => {
      if (i === G.room || G.camera) return;
      if (G.loc === 'lucia' && [i, G.room].sort().join() === `${LC.PORT},${LC.SALA}`) { runElevator(i); return; }
      goRoom(i, true, true);
    },
    sort: () => depthSort(layer),
  });
  G.perched = [];
  G.overlays = [];
  depthSort(layer);
  // o nome dela na plaquinha do quarto (só no celular, nunca no código)
  const sign = svg.querySelector('.name-text');
  if (sign && state.name) {
    sign.textContent = state.name.toUpperCase();
    if (state.name.length > 7) { sign.setAttribute('textLength', '140'); sign.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
  }
  if (!svg.querySelector('#veil')) layer.insertAdjacentHTML('afterend', '<g id="veil"></g><g id="exits"></g>');
  renderExits();
  renderBoard();
  renderKidMedals();
  renderPhonesHook();
}

// setinhas no chão para ir andando até o cômodo do lado
function renderExits() {
  const g = svg.querySelector('#exits');
  if (!g) return;
  const i = G.room;
  let s = '';
  [-1, 1].forEach((d) => {
    const j = i + d;
    if (j < LOC().first || j > LOC().last || j > maxNavRoom()) return;
    const x = d < 0 ? i * RW + 36 : (i + 1) * RW - 36;
    const locked = !roomOpen(j);
    s += `<g class="exit" data-go="${j}" transform="translate(${x} 506)">
      <circle r="26" fill="#FFFFFF" fill-opacity=".88" stroke="#E3D3BF" stroke-width="2.5"/>
      ${locked ? '<rect x="-9" y="-3" width="18" height="14" rx="3" fill="#F2C14E"/><path d="M-5 -3 L-5 -8 Q0 -15 5 -8 L5 -3" fill="none" stroke="#F2C14E" stroke-width="3"/>'
    : `<path d="${d < 0 ? 'M6 -12 L-6 0 L6 12' : 'M-6 -12 L6 0 L-6 12'}" fill="none" stroke="#D9263D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}
      <circle r="34" fill="#fff" fill-opacity="0"/></g>`;
  });
  g.innerHTML = s;
}

function onExit(j) {
  play('tap');
  if (!roomOpen(j)) {
    play('locked');
    goRoom(j);
    return;
  }
  const out = j < G.room ? G.room * RW - 170 : (G.room + 1) * RW + 170;
  player.walkTo(out, player.y);
}

// quando a câmera muda de cômodo, ela vem junto (entrando pela porta do lado)
function playerFollow(n) {
  if (!player || !roomOpen(n)) return;
  if (Math.floor(player.x / RW) === n) return;
  closeBubble();
  const fromLeft = player.x < n * RW;
  player.teleport(fromLeft ? n * RW + 20 : (n + 1) * RW - 20, Math.max(player.y, 470));
  player.walkTo(fromLeft ? n * RW + 200 : (n + 1) * RW - 200, player.y);
}

// corre até perto de um lugar (sem ficar na frente dele)
function playerNear(x, y, { run = false, then = null } = {}) {
  if (!player || player.mode === 'carried') return;
  if (Math.floor(x / RW) !== G.room) return;
  const side = player.x < x ? -1 : 1;
  let tx = x + side * 84;
  if (tx < roomMinX() + 50 || tx > roomMaxX() - 50) tx = x - side * 84;
  player.walkTo(tx, clampGround(Math.max(y + 40, 452)), () => { player.face(x - player.x); if (then) then(); }, { run });
}

// ---- balão de ações em cima da cabeça ----
let bubbleTimer = 0;
function closeBubble() {
  clearTimeout(bubbleTimer);
  document.querySelectorAll('.pl-bubble').forEach((b) => b.remove());
}
// ---- ações de cada cômodo (aparecem primeiro no balão; ela vai sozinha até o lugar) ----
function tapToy(name) {
  const room = Math.floor(player.x / RW);
  const el = [...svg.querySelectorAll(`[data-toy="${name}"]`)].find((t) => { const rr = t.closest('[data-room]'); return rr && +rr.dataset.room === room; });
  if (!el) return;
  const b = el.getBoundingClientRect();
  handleTap(el.querySelector('path, rect, circle, ellipse') || el, b.x + b.width / 2, b.y + b.height / 2);
}
function roomActions(room) {
  const list = vila && locOf(room) === 'vila' ? vila.actions(room) : fabrica && locOf(room) === 'fabrica' ? fabrica.actions(room) : baseRoomActions(room);
  // v5.18: a casinha da Vovó Yaga na Praça (antes do Mapa)
  const yg = yaga && locOf(room) === 'vila' && yaga.action(room);
  if (yg) { const mi = list.findIndex((a) => a.id === 'mapa'); list.splice(mi < 0 ? list.length : mi, 0, yg); }
  const nt = natal && natal.ctxAction(room);
  // v5.23: a casinha das portinhas, quando tem portinha esperando
  const ct = contagem && contagem.ctxAction(room);
  return [...(nt ? [nt] : []), ...(ct ? [ct] : []), ...list];
}
function baseRoomActions(room) {
  const A = (id, icon, label, run) => ({ id, icon, label, run });
  const sp = (name) => () => { const s = spotFor(name, room); if (s) goSpot(s); };
  const toyA = (name) => () => tapToy(name);
  const bctx = (id) => () => beach && beach.ctx(id);
  const ac = (fn, ...args) => () => acts && acts[fn](...args);
  const lctx = (id) => () => lucia && lucia.ctx(id);
  const vctx = (id) => () => silvana && silvana.ctx(id);
  switch (room) {
    case 0: return [A('arvore', '🎄', 'Enfeitar', () => treeFlow()), A('presente', '🎁', 'Presente', () => wrapFlow()), A('lareira', '🔥', 'Lareira', sp('fire')), A('caixinha', '🎶', 'Caixinha', toyA('musicbox')), A('carta', '📮', 'Carta', () => playerNear(568, 380, { then: () => santaFlow() }))];
    case 1: return [A('biscoitos', '🍪', 'Biscoitos', ac('cookies')), A('lanche', '🍽️', 'Lanchar', sp('table'))];
    case 2: return [A('banho', '🚿', 'Banho', sp('duck')), A('dentes', '🪥', 'Dentes', sp('sink')), A('bolhas', '🫧', 'Bolhas', ac('soapBubbles'))];
    case 3: return [A('dormir', '😴', 'Dormir', sp('bed')), A('piano', '🎹', 'Piano', () => pianoLesson()), A('historia', '📖', 'Historinha', ac('story', { stand: [3 * RW + 700, 452], at: [3 * RW + 700, 294], z: 320 })),
      A('desenhar', '🖍️', 'Desenhar', sp('desk')), A('ninar', '🎵', 'Ninar', toyA('soundbox'))];
    case 4: return [A('polo', '📞', 'Polo Norte', sp('monitorA')), A('ioga', '🧘', 'Ioga', sp('yoga')), A('musica', '🎧', 'Música', sp('headphones')),
      A('quadro', '✏️', 'Quadro', sp('whiteboard')), A('cadeira', '🪑', 'Cadeira', sp('chairA')), A('guias', '📚', 'Guias', sp('guides'))];
    case 5: return [A('boneco', '☃️', 'Boneco', () => snowFlow()), A('pinheiro', '🌲', 'Pinheiro', () => pineFlow()), A('anjo', '👼', 'Anjo', ac('snowAngel')), A('treno', '🛷', 'Trenó', sp('sled'))];
    case 6: return [A('pinball', '🎰', 'Pinball', () => pinballFlow()), A('bau', '🧳', 'Baú', ac('trunk')), A('telescopio', '🔭', 'Telescópio', sp('telescope')), A('cavalinho', '🐴', 'Cavalinho', sp('horse'))];
    case 7: return [A('abobora', '🎃', 'Abóbora', ac('carvePumpkin')), A('ossinho', '💀', 'Ossinho', () => {
      const o = svg.querySelector('.ossinho');
      if (o) { const b = o.getBoundingClientRect(); handleTap(o, b.x + b.width / 2, b.y + b.height / 2); }
    })];
    case 8: return [A('pularcama', '🛏️', 'Pular cama', bctx('bedjump')), A('historia', '📖', 'Historinha', ac('story', { stand: [8 * RW + 470, 452], at: [8 * RW + 470, 300], z: 330 })), A('dormir', '😴', 'Dormir', sp('bedA'))];
    case 9: return [A('protetor', '🧴', 'Protetor', ac('sunscreen')), A('dormir', '😴', 'Dormir', sp('bedS')), A('chapeu', '👒', 'Chapéu', toyA('hat'))];
    case 10: return [A('binoculo', '🔭', 'Binóculo', toyA('binoculars')), A('fruta', '🍌', 'Fruta', toyA('fruitbowl')), A('sofa', '🛋️', 'Sofá', sp('sofaP')), A('tv', '📺', 'TV', toyA('tv'))];
    case 11: return [A('pipa', '🪁', 'Pipa', ac('kite')), A('churrasco', '🔥', 'Churrasco', toyA('grill')), A('lancha', '🚤', 'Lancha', toyA('lancha')), A('capivaras', '🐾', 'Capivaras', bctx('capy'))];
    case 12: return [A('piscina', '💦', 'Piscina', bctx('pool')), A('sorvete', '🍦', 'Sorvete', toyA('icecream')), A('sol', '😎', 'Tomar sol', sp('lounger1'))];
    case 13: return [A('mar', '🌊', 'Mar', ac('seaBath')), A('castelo', '🏰', 'Castelo', toyA('sandcastle')), A('enterrar', '🏖️', 'Enterrar', ac('bury')),
      A('conchas', '🐚', 'Conchas', bctx('shell')), A('sol', '😎', 'Tomar sol', sp('umbrella'))];
    case LC.PORT: return [A('carpas', '🐟', 'Carpas', toyA('koi')), A('interfone', '📞', 'Interfone', toyA('interfone')), A('elevador', '🛗', 'Elevador', toyA('elevador'))];
    case LC.SALA: return [A('jantar', '🍣', 'Jantar', lctx('jantar')), A('abraco', '🤗', 'Abraço', lctx('abraco')), A('bolo', '🍰', 'Bolo', lctx('bolo')), A('desafio', '😜', 'Desafio', lctx('desafio')), A('sofa', '🛋️', 'Sofá', sp('sofaL'))];
    case LC.QL: return [A('tv', '📺', 'Ver TV', lctx('tv')), A('pelucia', '🧸', 'Pelúcia', toyA('pelucia2')), A('deitar', '😴', 'Deitar', sp('camaL'))];
    case LC.QT: return [A('ninar', '🎶', 'Ninar', lctx('lullaby')), A('balanco', '🎵', 'Balanço', lctx('swing')), A('chupeta', '🍼', 'Chupeta', lctx('paci')),
      A('fralda', '🧷', 'Fralda', lctx('diaper')), A('jessica', '🤱', 'Jéssica', lctx('jessica')), A('poltrona', '💺', 'Poltrona', sp('poltrona'))];
    // casa da vó Silvana
    case 18: return [A('cadeira', '🪑', 'Sentar', sp('cadeiraV')), A('luzes', '💡', 'Luzinhas', toyA('lights')), A('samambaia', '🌿', 'Samambaia', toyA('samambaia'))];
    case 19: return [A('torta', '🥧', 'Torta', vctx('torta')), A('abraco', '🤗', 'Abraço', vctx('abraco')), A('plantas', '🌿', 'Plantas', vctx('plantas')), A('cadeira', '😴', 'Soneca', sp('cadeiraJ'))];
    case 20: return [A('cha', '☕', 'Chá', vctx('cha')), A('churrasco', '🔥', 'Churrasco', vctx('churrasco')), A('microfone', '📻', 'Rádio', vctx('microfone'))];
    case 21: return [A('piscina', '💦', 'Piscina', vctx('piscina')), A('pocao', '🧪', 'Poção', vctx('pocao')), A('boia', '🛟', 'Boia verde', vctx('boia'))];
    default: return [];
  }
}

function openBubble(page = 0) {
  closeBubble();
  let items = [];
  const held = player.held;
  if (beach && beach.swimming) items = beach.swimBubbleItems();
  else if (silvana && silvana.swimming) items = silvana.swimBubbleItems();
  else {
    const heldItems = [];
    if (held) {
      const u = USES[held.kind] || USES.glow;
      const jackHere = held.kind === 'yarn' && cats && cats.find('jack');
      heldItems.push({ id: 'use', icon: u.icon, label: jackHere ? 'Jogar pro Jack' : u.label });
      if (held.kind === 'cookies') heldItems.push({ id: 'feedcats', icon: '🐱', label: 'Dar às gatas' });
      heldItems.push({ id: 'drop', icon: '👇', label: 'Soltar' });
    }
    G.ctx = roomActions(Math.floor(player.x / RW));
    const ctxItems = G.ctx.map((a) => ({ id: `ctx:${a.id}`, icon: a.icon, label: a.label }));
    const free = Math.max(0, 3 - heldItems.length);
    if (page === 0) {
      items = [...heldItems, ...ctxItems.slice(0, free), { id: 'dance', icon: '💃', label: 'Dançar' }, { id: 'closet', icon: '👗', label: 'Roupas' }, { id: 'more', icon: '➕', label: 'Mais' }];
    } else if (page === 'sing') {
      items = [...SING_SONGS.map((s) => ({ id: `sing:${s.id}`, icon: s.icon, label: s.label })), { id: 'more', icon: '⬅️', label: 'Voltar' }];
    } else if (page === 'faces') {
      items = [...FACES.map((f) => ({ id: `face:${f.id}`, icon: f.icon, label: f.label })), { id: 'more', icon: '⬅️', label: 'Voltar' }];
    } else {
      const snake = myLook().neck === 'cobra' ? [{ id: 'snake', icon: '🐍', label: 'Cobrinha' }] : [];
      items = [...ctxItems.slice(free), { id: 'decor', icon: '🎨', label: 'Decorar' }, { id: 'jump', icon: '🦘', label: 'Pular' }, { id: 'acro', icon: '🤸', label: acts ? acts.acroLabel() : 'Estrela' },
        { id: 'singmenu', icon: '🎤', label: 'Cantar' }, { id: 'facemenu', icon: '😜', label: 'Caretas' }, ...snake,
        { id: 'wave', icon: '👋', label: 'Oi!' }, { id: 'cats', icon: '🐱', label: 'Chamar gatas' }, { id: 'back', icon: '⬅️', label: 'Voltar' }];
    }
  }
  items.forEach((it) => {
    it.nv = it.id === 'more' && page === 0 ? NEW_BUBBLE.some((k) => isNew(k) && (k !== 'snake' || myLook().neck === 'cobra')) : !!newKeyOf(it.id) && isNew(newKeyOf(it.id));
  });
  const el = document.createElement('div');
  el.className = 'pl-bubble';
  el.innerHTML = items.map((it) => `<button data-pb="${it.id}">${nvTag(it.nv)}<span>${it.icon}</span><small>${it.label}</small></button>`).join('');
  stage.appendChild(el);
  const hp = player.headPoint();
  const c = svgToClient(hp.x, hp.y);
  const sr = stage.getBoundingClientRect();
  const w = el.offsetWidth;
  const x = Math.min(Math.max(c.x - sr.left, w / 2 + 6), sr.width - w / 2 - 6);
  const y = Math.max(el.offsetHeight + 6, c.y - sr.top - 6);
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', (ev) => {
    ev.stopPropagation();
    closeBubble();
    bubbleAction(b.dataset.pb);
  }));
  bubbleTimer = setTimeout(closeBubble, 6000);
}

function bubbleAt(items, x, y, onPick) {
  closeBubble();
  const el = document.createElement('div');
  el.className = 'pl-bubble';
  el.innerHTML = items.map((it) => `<button data-pb="${it.id}">${nvTag(it.nv)}<span>${it.icon}</span><small>${it.label}</small></button>`).join('');
  stage.appendChild(el);
  const c = svgToClient(x, y);
  const sr = stage.getBoundingClientRect();
  const w = el.offsetWidth;
  el.style.left = `${Math.min(Math.max(c.x - sr.left, w / 2 + 6), sr.width - w / 2 - 6)}px`;
  el.style.top = `${Math.max(el.offsetHeight + 6, c.y - sr.top - 6)}px`;
  el.querySelectorAll('button').forEach((b) => b.addEventListener('click', (ev) => {
    ev.stopPropagation();
    closeBubble();
    play('tap');
    onPick(b.dataset.pb);
  }));
  bubbleTimer = setTimeout(closeBubble, 7000);
}

function headClient() {
  const hp = player.headPoint();
  return svgToClient(hp.x, hp.y);
}

function bubbleAction(id) {
  const hc = headClient();
  if (lucia && /^(acro|jump|dance|wave|snake|sing:|face:)/.test(id)) lucia.kidDid(id);
  if (silvana && /^(acro|dance|sing:|face:)/.test(id)) silvana.kidDid(id);
  markNew(newKeyOf(id));
  switch (id) {
    case 'use': return useHeld();
    case 'drop': {
      dropHeld();
      play('pop');
      return null;
    }
    case 'dance': {
      const id = ['jingle', 'wewish', 'deck', 'godrest'][(G.danceN = ((G.danceN || 0) + 1)) % 4];
      const secs = playSong(id);
      floatLabel(`🎶 ${SONG_BOOK[id].name}`, hc.x, hc.y - 30);
      player.doAct('dance', { dur: Math.min(secs, 12) });
      // v5.13 (surpresa "Dança dos ossinhos"): na Vila, o Ossinho dança junto (v5.15: no cômodo da Vila em que ele está)
      if (locOf(G.room) === 'vila' && vila && vila.ossRoom() === G.room) {
        const oss = svg.querySelector('.ossinho');
        for (let i = 0; i < 8; i++) setTimeout(() => oss && boing(oss), i * 700);
        bumpStat('ossDance');
      }
      const notes = ['♪', '♫', '♬'];
      for (let i = 0; i < Math.floor(Math.min(secs, 12) / 0.7); i++) {
        setTimeout(() => { if (player && player.act === 'dance') { const p2 = headClient(); floatLabel(notes[i % 3], p2.x + (Math.random() - 0.5) * 80, p2.y); } }, i * 700);
      }
      return null;
    }
    case 'jump':
      play('boing');
      player.doAct('jump');
      setTimeout(() => burst(hc.x, hc.y, ['⭐', '✨', '💖'], 10), 300);
      return null;
    case 'wave':
      play('tweet');
      player.doAct('wave');
      floatLabel(`👋 Oi! Eu sou a ${nome()}!`, hc.x, hc.y);
      return null;
    case 'closet':
      return openCloset('eu').then(() => player && player.doAct('twirl'));
    case 'more':
      play('tap');
      openBubble(1);
      return null;
    case 'back':
      play('tap');
      openBubble(0);
      return null;
    case 'cats':
      if (acts) acts.callCats();
      return null;
    case 'feedcats':
      if (acts) acts.feedCats();
      return null;
    case 'snake':
      if (acts) acts.snakePet();
      return null;
    case 'acro':
      if (acts) acts.acrobat();
      return null;
    case 'singmenu':
      play('tap');
      openBubble('sing');
      return null;
    case 'decor':
      decorFlow();
      return null;
    case 'facemenu':
      play('tap');
      openBubble('faces');
      return null;
    default:
      if (id.startsWith('sing:')) { if (acts) { acts.sing(id.slice(5)); markTried(id); } return null; }
      if (id.startsWith('face:')) {
        if (acts) { acts.face(id.slice(5)); markTried(id); }
        // v5.13 (surpresa "Saúde!"): espirro com uma gatinha pertinho
        if (id === 'face:sneeze' && cats && player && cats.list().some((c) => !c.away && Math.abs(c.x - player.x) < 260 && Math.floor(c.x / RW) === G.room)) setTimeout(() => bumpStat('sneezeCat'), 1800);
        return null;
      }
      if (id.startsWith('ctx:')) {
        const a = (G.ctx || []).find((x) => `ctx:${x.id}` === id);
        if (a) { play('tap'); a.run(); }
        return null;
      }
      if (silvana && silvana.swimming && silvana.bubbleAction(id)) return null;
      if (beach) beach.bubbleAction(id);
      return null;
  }
}

// solta o que estiver na mão (o sorvete não tem lugar: só some)
function dropHeld() {
  const h = player && player.held;
  if (!h) return;
  if (OBJ[h.id]) putDown(h.id, player.x + player.dir * 40, player.y + 6);
  else player.hold(null);
}

function onPlayerTap() {
  if (player.act === 'swim') {
    if (document.querySelector('.pl-bubble')) { closeBubble(); return; }
    play('tap');
    openBubble();
    return;
  }
  if (player.mode === 'act' && STICKY.includes(player.act)) {
    const wasSleeping = player.act === 'sleep';
    player.endAct();
    if (wasSleeping) {
      play('tweet');
      const hc = headClient();
      floatLabel('☀️ Bom dia!', hc.x, hc.y);
    }
    return;
  }
  if (document.querySelector('.pl-bubble')) { closeBubble(); return; }
  play('tap');
  openBubble();
}

// ---- objetos ----
function saveObjPos(id, x, y) {
  const k = keyOf(G.day);
  state.objPos = { [k]: { ...((state.objPos || {})[k] || {}), [id]: [Math.round(x), Math.round(y)] } };
  save();
}

function placeObj(id, x, y) {
  const ob = OBJ[id];
  if (!ob) return;
  if (ob.el) ob.el.remove();
  ob.x = x;
  ob.y = y;
  ob.inHand = false;
  actorsLayer().insertAdjacentHTML('beforeend', objSVG(ob.def, x, y));
  ob.el = actorsLayer().lastElementChild;
  ob.el.__y = y;
  depthSort(actorsLayer());
}

function putDown(id, x, y) {
  const ob = OBJ[id];
  if (!ob) return;
  const tx = Math.max(roomMinX() + 30, Math.min(roomMaxX() - 30, x));
  const ty = clampGround(y);
  placeObj(id, tx, ty);
  if (player.held && player.held.id === id) player.hold(null);
  saveObjPos(id, tx, ty);
}

function pickUp(id) {
  const ob = OBJ[id];
  if (!ob || ob.inHand) return;
  if (player.held) putDown(player.held.id, player.x + player.dir * 40, player.y + 6);
  if (ob.el) ob.el.remove();
  ob.el = null;
  ob.inHand = true;
  player.hold(ob.def, objArt(ob.def));
  play('pop');
  const hc = headClient();
  floatLabel(`${(USES[ob.def.kind] || USES.glow).icon} ${ob.def.name}`, hc.x, hc.y);
  setTimeout(() => { if (player && player.held && player.held.id === id && !document.querySelector('.pl-bubble')) openBubble(); }, 450);
}

// comida comida e bola de neve voltam para o lugar delas depois de um tempinho
function consume(id, delay = 2500) {
  const ob = OBJ[id];
  if (!ob) return;
  if (player.held && player.held.id === id) player.hold(null);
  if (ob.el) { ob.el.remove(); ob.el = null; }
  ob.inHand = true;
  if (state.objPos && state.objPos[keyOf(G.day)]) { delete state.objPos[keyOf(G.day)][id]; save(); }
  setTimeout(() => {
    if (!OBJ[id] || OBJ[id] !== ob || !actorsLayer()) return;
    placeObj(id, ob.home[0], ob.home[1]);
    if (ob.el) ob.el.classList.add('obj-pop');
  }, delay);
}

function onObjTap(id) {
  const ob = OBJ[id];
  if (!ob || ob.inHand) return;
  closeBubble();
  play('tap');
  const high = ob.y < GROUND_MIN - 50;
  const side = player.x < ob.x ? -1 : 1;
  const sx = ob.x + side * 30;
  const sy = high ? clampGround(470) : clampGround(ob.y + 6);
  player.walkTo(sx, sy, () => {
    player.face(ob.x - player.x);
    if (high) player.doAct('reach', { then: () => pickUp(id) });
    else pickUp(id);
  });
}

function useHeld() {
  const def = player.held;
  if (!def) return;
  const hc = headClient();
  switch (def.kind) {
    case 'icecream':
      if (beach) beach.eatIcecream();
      break;
    case 'cookies':
      if (acts) acts.eatCookie();
      break;
    case 'food':
    case 'drink':
      player.doAct('munch', { then: () => { consume(def.id); const h2 = headClient(); burst(h2.x, h2.y, ['😋', '💖', '✨'], 8); } });
      [300, 1000, 1700].forEach((ms) => setTimeout(() => play(def.kind === 'drink' ? 'bubble' : 'nham'), ms));
      break;
    case 'plush':
      play('squeak');
      player.doAct('hug');
      setTimeout(() => burst(hc.x, hc.y + 60, ['💖', '💕', '🤗'], 10), 400);
      break;
    case 'book':
      play('page');
      player.doAct('read');
      setTimeout(() => floatLabel('📖 Era uma vez...', hc.x, hc.y), 300);
      break;
    case 'gift':
      play('jingle');
      player.doAct('shake');
      speechAt('Só pode abrir no Natal! 🎁', player.headPoint().x, player.headPoint().y + 30, 30);
      break;
    case 'duck':
      play('quack');
      player.doAct('shake', { dur: 0.7 });
      floatLabel('Quack! 🦆', hc.x, hc.y);
      break;
    case 'glow':
      play('magic');
      burst(hc.x, hc.y + 80, ['✨', '🎃', '⭐'], 12);
      break;
    case 'yarn':
      if (cats && cats.find('jack')) {
        player.doAct('throw');
        setTimeout(() => {
          const hp = player.handPoint();
          consume(def.id, 7000);
          if (cats.toss({ x: hp.x, y: hp.y }, player.dir)) play('whoosh');
        }, 260);
        break;
      }
      throwHeld(def);
      break;
    default:
      throwHeld(def);
  }
}

function throwHeld(def) {
  player.doAct('throw');
  setTimeout(() => {
    if (!player || !player.held || player.held.id !== def.id) return;
    const ob = OBJ[def.id];
    const from = player.handPoint();
    let tx = player.x + player.dir * (230 + Math.random() * 120);
    tx = Math.max(roomMinX() + 50, Math.min(roomMaxX() - 50, tx));
    const ty = clampGround(player.y + (Math.random() * 40 - 20));
    player.hold(null);
    play('whoosh');
    placeObj(def.id, from.x, from.y);
    const el = ob.el;
    const t0 = performance.now();
    const dur = 700;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const x = from.x + (tx - from.x) * k;
      const y = from.y + (ty - from.y) * k - Math.sin(Math.PI * k) * 120;
      el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k * 540).toFixed(0)})`);
      el.__y = y;
      if (k < 1) { requestAnimationFrame(step); return; }
      ob.x = tx;
      ob.y = ty;
      el.setAttribute('transform', `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`);
      if (def.kind === 'snow') {
        play('puff');
        const p2 = svgToClient(tx, ty - 10);
        burst(p2.x, p2.y, ['❄️', '⚪', '✨'], 8);
        consume(def.id, 1800);
      } else {
        play('boing');
        saveObjPos(def.id, tx, ty);
      }
    };
    requestAnimationFrame(step);
  }, 260);
}

function giveToCat(objId, catId) {
  const ob = OBJ[objId];
  const c = cats && cats.pet(catId);
  if (!ob || !c) return false;
  const hx = c.x + c.dir * 9 * c.s;
  const hy = c.y - 66 * c.s;
  const pt = svgToClient(hx, hy);
  if (ob.def.kind === 'food' || ob.def.kind === 'drink') {
    play('meow');
    setTimeout(() => play('nham'), 400);
    burst(pt.x, pt.y, ['💖', '😺', '✨'], 8);
    speechAt(`${c.name}: Nham nham! Obrigada! 😻`, hx, hy, 24 * c.s);
    consume(objId);
    return true;
  }
  if (ob.def.kind === 'yarn' && c.special) {
    consume(objId, 7000);
    if (cats.toss({ x: c.x, y: c.y - 30 }, 1)) play('whoosh');
    return true;
  }
  play('meow');
  speechAt(`${c.name}: Miau? 🐾`, hx, hy, 24 * c.s);
  return false;
}

// ---- lugares de ação (cama, sofá, mesa...) ----
function addOverlaySVG(html, z) {
  const layer = actorsLayer();
  layer.insertAdjacentHTML('beforeend', `<g class="overlay" pointer-events="none">${html}</g>`);
  const el = layer.lastElementChild;
  el.__y = z;
  G.overlays.push(el);
  depthSort(layer);
  return el;
}

function addOverlay(kind, room, z) {
  const layer = actorsLayer();
  layer.insertAdjacentHTML('beforeend', `<g class="overlay" pointer-events="none">${overlaySVG(kind, room)}</g>`);
  const el = layer.lastElementChild;
  el.__y = z;
  G.overlays.push(el);
  depthSort(layer);
  return el;
}

function releaseCats() {
  (G.perched || []).forEach((id) => cats && cats.unperch(id));
  G.perched = [];
  hideDream();
}

function setNight(room, on) {
  const v = svg.querySelector('#veil');
  if (!v) return;
  if (!on) { v.innerHTML = ''; return; }
  const x0 = room * RW;
  let stars = '';
  const rnd = rng(9);
  for (let i = 0; i < 18; i++) stars += `<path d="${starPath(x0 + 20 + rnd() * 1060, 8 + rnd() * 30, 5, 2.2)}" fill="#FFF6B0" class="glowstar" style="animation-delay:${(rnd() * 2).toFixed(2)}s"/>`;
  v.innerHTML = `<rect class="night-veil" x="${x0}" y="-900" width="${RW}" height="2000" fill="#1B1838" opacity=".48"/>${stars}`;
}

function playerTo(spot, fn) {
  closeBubble();
  const [sx, sy] = spot.stand;
  if (Math.abs(player.x - sx) < 12 && Math.abs(player.y - sy) < 12 && player.mode !== 'act') fn();
  else player.walkTo(sx, sy, fn);
}

function goSpot(spot, el) {
  if (!player || !roomOpen(spot.room) || G.camera) return;
  if (player.mode === 'act' && player.act === spot.act && STICKY.includes(spot.act)) { player.endAct(); return; }
  playerTo(spot, () => startSpot(spot, el));
}

function startSpot(spot, el) {
  if (beach && beach.spot(spot, el)) return;
  const off = spot.room * RW;
  const room = svg.querySelector(`[data-room="${spot.room}"]`);
  const base = { stand: spot.stand, z: spot.z, s: 0.86 };
  switch (spot.act) {
    case 'sleep': {
      play('yawn');
      const ov = addOverlay('blanket', spot.room, spot.z + 1);
      setNight(spot.room, true);
      const boxOn = () => { const b = svg.querySelector('[data-toy="soundbox"]'); return b && b.classList.contains('on'); };
      setTimeout(() => { if (player && player.act === 'sleep' && !boxOn()) playSong('silent', { gain: 0.06 }); }, 900);
      player.doAct('sleep', { ...base, at: spot.lie, onEnd: () => { ov.remove(); setNight(spot.room, false); releaseCats(); if (!boxOn()) stopSong(); } });
      // o Jack vem dormir juntinho (o lugar preferido dele é a cama dela)
      setTimeout(() => {
        if (!player || player.act !== 'sleep' || !cats) return;
        catNap(off + 828, 270, spot.z + 2, 'sleep', [off + 770, 150]);
      }, 1200);
      break;
    }
    case 'draw':
      play('page');
      player.doAct('draw', { ...base, at: spot.seat, then: () => { const hc = headClient(); burst(hc.x, hc.y, ['🎨', '🖍️', '⭐', '🌈'], 10); floatLabel('Olha o meu desenho! 🎨', hc.x, hc.y); } });
      break;
    case 'closet': {
      const box = room.querySelector('[data-ctr="closet"]');
      if (box) box.classList.add('open');
      play('open');
      player.face(1);
      setTimeout(() => openCloset('eu').then(() => {
        if (box) box.classList.remove('open');
        play('close');
        if (player) player.doAct('twirl');
        const hc = headClient();
        burst(hc.x, hc.y + 80, ['✨', '💖', '⭐'], 12);
      }), 350);
      break;
    }
    case 'nap':
      // cadeira de rattan da vó (v5.10): ela senta, o Jack deita no colo e os dois cochilam
      play('yawn');
      player.doAct('nap', { ...base, s: 0.88, at: spot.seat, onEnd: releaseCats });
      setTimeout(() => {
        if (!player || player.act !== 'nap' || !cats) return;
        catNap(spot.seat[0] + 4, spot.seat[1] - 8, spot.z + 2, 'nap', [spot.seat[0] - 40, spot.seat[1] - 150]);
      }, 1400);
      break;
    case 'sofa':
      play('boing');
      player.doAct('sofa', { ...base, s: 0.88, at: spot.seat, onEnd: releaseCats });
      setTimeout(() => {
        if (!player || player.act !== 'sofa' || !cats) return;
        const opts = cats.list().filter((c) => !c.special);
        const pickC = (Math.random() < 0.35 && cats.find('jack')) || opts[Math.floor(Math.random() * opts.length)];
        if (pickC && cats.perch(pickC.id, spot.seat[0] + 4, spot.seat[1] - 8, spot.z + 2)) G.perched.push(pickC.id);
      }, 1600);
      break;
    case 'warm':
      play('crackle');
      player.doAct('warm', { face: 1 });
      setTimeout(() => { const hc = headClient(); floatLabel('🔥 Quentinho!', hc.x, hc.y); }, 300);
      break;
    case 'dance': {
      const secs = spot.key === 'musicbox@0' ? songLength('joy') : playSong(spot.key.startsWith('ossinho') ? 'carol' : null);
      player.doAct('dance', { dur: Math.min(secs, 12), face: spot.face });
      if (spot.key.startsWith('ossinho@')) {
        const oss = svg.querySelector('.ossinho');
        for (let i = 0; i < 8; i++) setTimeout(() => oss && boing(oss), i * 700);
        bumpStat('ossDance');
      }
      break;
    }
    case 'eat': {
      const ov = addOverlay('kitchenTable', spot.room, spot.z + 1);
      player.doAct('eat', { ...base, at: spot.seat, then: () => { const hc = headClient(); burst(hc.x, hc.y, ['😋', '🍪', '💖'], 10); floatLabel('Hmmm, que delícia!', hc.x, hc.y); }, onEnd: () => ov.remove() });
      [400, 1200, 2000, 2800, 3600].forEach((ms) => setTimeout(() => player && player.act === 'eat' && play('nham'), ms));
      break;
    }
    case 'bath': {
      const tub = room.querySelector('[data-ctr="tub"]');
      if (!G.found && G.h.room === spot.room && (G.h.slot === 'tub' || (G.h.front && G.h.front.slot === 'tubFront'))) {
        if (tub) tub.classList.add('open');
        play('open');
        const hc = headClient();
        floatLabel('Opa! Tem alguém aí! 👀', hc.x, hc.y);
        player.doAct('oops');
        return;
      }
      if (tub) tub.classList.add('open');
      play('splash');
      const ov = addOverlay('shower', spot.room, spot.z + 1);
      const water = addOverlay('showerWater', spot.room, spot.z + 2);
      player.doAct('bath', { ...base, s: 0.82, face: -1, at: spot.seat, onEnd: () => { ov.remove(); water.remove(); if (tub) tub.classList.remove('open'); } });
      const hiss = () => { if (!player || player.act !== 'bath') return; play('shower'); setTimeout(hiss, 1500); };
      hiss();
      for (let i = 0; i < 6; i++) setTimeout(() => { if (player && player.act === 'bath') { const hc = headClient(); burst(hc.x, hc.y + 30, ['🫧', '🫧', '✨'], 5); play('bubble'); } }, 1400 + i * 1700);
      setTimeout(() => { if (player && player.act === 'bath') { const hc = headClient(); floatLabel('🎶 Lá lá lá no chuveiro!', hc.x, hc.y - 10); } }, 2600);
      break;
    }
    case 'brush':
      play('splash');
      player.doAct('brush', { face: 1, tool: 'toothbrush', then: () => { const hc = headClient(); floatLabel('😁 Dentes brilhando!', hc.x, hc.y); play('sparkle'); } });
      for (let i = 0; i < 9; i++) setTimeout(() => { if (player && player.act === 'brush') play('scrub'); }, 200 + i * 520);
      for (let i = 0; i < 4; i++) setTimeout(() => { if (player && player.act === 'brush') { const hc = headClient(); floatLabel('🫧', hc.x + 10, hc.y + 50); } }, 400 + i * 1000);
      break;
    case 'hug':
      play('boing');
      player.doAct('hug', { face: spot.face });
      setTimeout(() => { const hc = headClient(); burst(hc.x, hc.y + 40, ['💖', '❄️', '⛄'], 10); }, 300);
      break;
    case 'pet':
      play(spot.key.startsWith('dog') ? 'woof' : 'jingle');
      player.doAct('pet', { face: spot.face });
      setTimeout(() => { const hc = headClient(); burst(hc.x + 40, hc.y + 80, ['💖', '🐾', '💕'], 8); }, 400);
      break;
    case 'ride':
      play('neigh');
      player.doAct('ride', { ...base, at: spot.seat, z: spot.z });
      break;
    case 'look':
      play('sparkle');
      player.doAct('look', { face: spot.face });
      setTimeout(() => { const top = svgToClient(off + 640, 120); burst(top.x, top.y, ['⭐', '🌟', '✨', '🪐', '🌙'], 14); }, 600);
      break;
    case 'chairRide':
    case 'call':
    case 'type':
      chairActs(spot, spot.act);
      break;
    case 'futonRead':
      futonRead(spot, null);
      break;
    case 'guides':
      openGuides(spot);
      break;
    case 'board':
      player.face(-1);
      openBoard();
      break;
    case 'yoga':
      yoga();
      break;
    case 'phones':
      phones();
      break;
    case 'sled': {
      // desce o morro de trenó!
      const statics = room.querySelectorAll('[data-toy="sled"], [data-toy="sledFront"]');
      statics.forEach((s) => s.setAttribute('visibility', 'hidden'));
      const ov = addOverlay('sled', spot.room, 470);
      const A = [off + 752, 300];
      const B = [off + 1000, 482];
      play('whoosh');
      player.doAct('sled', {
        ...base, s: 0.8, at: [...A], z: 470, stand: [B[0], 482],
        update: (at, act) => {
          const k = Math.max(0, Math.min(1, (at - 0.4) / 1.9));
          const q = k * k * (3 - 2 * k);
          act.at = [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q - Math.sin(Math.PI * q) * 18];
          ov.setAttribute('transform', `translate(${act.at[0].toFixed(1)} ${(act.at[1] + 16).toFixed(1)}) rotate(${(q < 0.8 ? 18 * Math.sin(Math.PI * q) : 0).toFixed(1)})`);
        },
        onEnd: () => { ov.remove(); statics.forEach((s) => s.removeAttribute('visibility')); },
        then: () => { const hc = headClient(); burst(hc.x, hc.y, ['❄️', '⭐', '🎉'], 12); floatLabel('Iuhuuu!', hc.x, hc.y); },
      });
      ov.setAttribute('transform', `translate(${A[0]} ${A[1] + 16})`);
      break;
    }
    default:
      break;
  }
}

// ---- arrastar com o dedo ----
function dragStart(drag, pt) {
  closeBubble();
  if (drag.kind === 'player') {
    play('boing');
    releaseCats();
    player.carryStart(pt.x, pt.y);
  } else {
    const ob = OBJ[drag.id];
    if (!ob || !ob.el) return false;
    ob.el.style.pointerEvents = 'none';
    ob.el.__y = 3000;
    drag.dx = ob.x - pt.x;
    drag.dy = ob.y - pt.y;
    play('pop');
  }
  return true;
}

function dragMove(drag, pt) {
  if (drag.kind === 'player') { player.carryMove(pt.x, pt.y); return; }
  const ob = OBJ[drag.id];
  if (!ob || !ob.el) return;
  ob.x = Math.max(LOC().first * RW, Math.min((maxOpenRoom() + 1) * RW, pt.x + drag.dx));
  ob.y = pt.y + drag.dy;
  ob.el.setAttribute('transform', `translate(${ob.x.toFixed(1)} ${ob.y.toFixed(1)})`);
  depthSort(actorsLayer());
}

function dragEnd(drag, cx, cy) {
  if (drag.kind === 'player') {
    // soltou em cima de um lugar de ação? (cama, sofá...)
    const under = document.elementsFromPoint(cx, cy);
    const spotEl = under.map((n) => n.closest && n.closest('[data-toy], [data-ctr]')).find((n) => n && spotFor(n.dataset.toy || n.dataset.ctr, G.room));
    const spot = spotEl && spotFor(spotEl.dataset.toy || spotEl.dataset.ctr, G.room);
    if (spot && ['sleep', 'nap', 'sofa', 'draw', 'ride', 'eat', 'bath', 'bsleep', 'sunbathe'].includes(spot.act)) {
      player.teleport(spot.stand[0], spot.stand[1]);
      startSpot(spot, spotEl);
      return;
    }
    player.drop();
    // a regra dos elfos: não pode encostar na Charllotte!
    const f = faceCenter(G.h);
    const hp = player.headPoint();
    if (Math.abs(hp.x - f.x) < 110 && Math.abs(player.y - 120 - f.y) < 220 && G.h.room === G.room && (G.found || G.ch.getBoundingClientRect().width)) {
      setTimeout(() => {
        speech('Psiu! Não pode me tocar, senão eu perco a minha magia! ✨');
        speak('Psiu! Não pode me tocar, senão eu perco a minha magia!');
        playerNear(f.x, f.y);
      }, 450);
    }
    return;
  }
  const ob = OBJ[drag.id];
  if (!ob || !ob.el) return;
  ob.el.style.pointerEvents = '';
  const under = document.elementsFromPoint(cx, cy);
  if (under.some((n) => n.closest && n.closest('.player'))) { pickUp(drag.id); return; }
  const catEl = under.map((n) => n.closest && n.closest('.cat')).find(Boolean);
  if (catEl && giveToCat(drag.id, catEl.dataset.cat)) return;
  // cai até o chão
  const y0 = ob.y;
  const y1 = clampGround(ob.y < GROUND_MIN ? GROUND_MIN + 20 : ob.y);
  const x = Math.max(roomMinX() + 30, Math.min(roomMaxX() - 30, ob.x));
  const t0 = performance.now();
  const dur = Math.max(120, Math.min(500, (y1 - y0) * 2));
  const el = ob.el;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    const y = y0 + (y1 - y0) * k * k;
    el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    if (k < 1) { requestAnimationFrame(step); return; }
    play('boing');
    placeObj(drag.id, x, y1);
    saveObjPos(drag.id, x, y1);
  };
  requestAnimationFrame(step);
}

// ---------------- VIAGENS (mapa + viagem de carro) ----------------
async function openTravel() {
  if (G.camera) return;
  closeBubble();
  clearSpeech();
  play('tap');
  const vOpen = roomOpen(7);
  const vReady = !vOpen && !!state.pumpkinKey;
  const vila = { open: vOpen || vReady, ready: vReady, sub: vReady ? '🗝️ usar a chave!' : undefined };
  // casa da vó Silvana: abre com 20 chaves douradas (ou se os pais disserem que a família está lá)
  const sOpen = silvanaOpen();
  const sReady = !sOpen && totalKeys() >= SILVANA_KEYS_NEED;
  const silv = { open: sOpen || sReady, ready: sReady, sub: sReady ? '🗝️ usar as chaves!' : undefined, novo: (sOpen || sReady) && isNew('silvana') };
  const p = openModal(`<div class="travel"><h2>✈️ Para onde vamos?</h2>${travelMapSVG(G.loc, { vila, lucia: { novo: isNew('lucia') }, silvana: silv, fabrica: { novo: isNew('fabrica') } })}
    <p class="small tm-msg">Toque num lugar do mapa para viajar.</p>
    <button class="big-btn grey" data-answer="no">Ficar aqui</button></div>`, 'wide travel-modal');
  const card = $('#modal-card');
  card.querySelectorAll('[data-locked-pin]').forEach((el) => el.addEventListener('click', () => {
    const d = DESTINOS[el.dataset.lockedPin];
    play('locked');
    let msg = `🔒 <b>${d.name}</b> (${d.sub}): a vovó ainda está preparando tudo para você! Em breve! 💛`;
    if (d.id === 'vila') {
      const have = totalKeys();
      msg = !features().has('pumpkin') ? '🎃 <b>Um lugar mágico...</b> Continue brincando: uma novidade do dia vai mostrar o caminho!'
        : have < 25 ? `🎃 <b>Vila das Abóboras</b>: junte 25 chaves douradas (${have}/25) e procure a abóbora do sótão!`
          : '🎃 <b>Vila das Abóboras</b>: pegue a chave de abóbora lá no sótão!';
    }
    if (d.id === 'silvana') {
      const have = totalKeys();
      msg = `🏡 <b>Casa da vó Silvana</b> (${d.sub}): junte ${SILVANA_KEYS_NEED} chaves douradas (${have}/${SILVANA_KEYS_NEED}) e a vovó abre o portão para você! 💚`;
    }
    card.querySelector('.tm-msg').innerHTML = msg;
  }));
  card.querySelector('.tm-pin.here') && card.querySelector('.tm-pin.here').addEventListener('click', () => {
    card.querySelector('.tm-msg').innerHTML = '📍 Você já está aqui! 😉';
  });
  const a = await p;
  if (a === 'vila' && !roomOpen(7)) { await unlockVila(); travelTo('vila'); return; }
  if (a === 'silvana' && !silvanaOpen()) { await unlockSilvana(); travelTo('silvana'); return; }
  if (a === 'fabrica' && G.loc !== 'fabrica') { fabricaTrip(); return; }
  if (['casa', 'praia', 'vila', 'lucia', 'silvana'].includes(a) && a !== G.loc) travelTo(a);
}

// as 20 chaves douradas abrem o portão da casa da vó Silvana (uma cartinha dela)
async function unlockSilvana() {
  state.silvanaOpen = true;
  save();
  play('reward');
  vibrate([30, 60, 30]);
  const sr = stage.getBoundingClientRect();
  burst(sr.left + sr.width / 2, sr.top + sr.height / 2, ['🗝️', '🏡', '💚', '✨'], 22);
  await wait(500);
  await openModal(letterHTML({
    title: '🏡 O portão da vovó abriu!',
    greet: `Oi, ${nome()}! Aqui é a vó Silvana!`,
    body: '<p>Com essas chaves douradas todas, você abriu o portão lá de casa! Vem me visitar em Piratininga: a gente atravessa a ponte Rio–Niterói de carro e, se der sorte, vê golfinhos e até uma baleia! 🐬🐋</p>' +
      '<p>Aqui tem piscina, churrasco do vô Camargo e o tio Lucas e a tia Mari esperando você. E dizem que a Charllotte também adora a minha casa... 😉</p>',
    sign: 'Beijos da vovó 💚',
    button: 'Vamos para a casa da vó! 🚗',
    face: `<div class="mini-face"><svg viewBox="-62 -384 124 132" aria-hidden="true">${svPortrait('silvana')}</svg></div>`,
  }), 'paper');
}

// a chave de abóbora abre a Vila (no mapa, não mais por uma porta da casa)
async function unlockVila() {
  state.opened[openedKey(7)] = true;
  save();
  play('reward');
  vibrate([30, 60, 30]);
  const sr = stage.getBoundingClientRect();
  burst(sr.left + sr.width / 2, sr.top + sr.height / 2, ['🎃', '🗝️', '✨', '🦇'], 22);
  await wait(500);
  await openModal(letterHTML({
    title: '🎃 A chave de abóbora funcionou!',
    greet: `Uhuuu, ${nome()}!`,
    body: ROOM_OPEN_TEXT.vila || '',
    button: 'Abrir o portal! ✨',
    face: `<div class="mini-face">${ossinhoPortrait()}</div>`,
  }), 'paper');
}

// opts (modo dev): skip = chega sem a viagem; whale = a baleia aparece com certeza na ponte
async function travelTo(loc, opts = {}) {
  if (loc === G.loc) return;
  if (!state.traveled) { state.traveled = true; save(); }
  if (loc === 'lucia') markNew('lucia');
  if (loc === 'silvana') markNew('silvana');
  if (loc === 'fabrica') markNew('fabrica');
  document.querySelectorAll('.travel-tip').forEach((t) => t.remove());
  closeBubble();
  clearSpeech();
  if (player && player.mode === 'act') player.endAct();
  dropHeld();
  if (cats) cats.stop();
  if (player) player.stop();
  if (beach) beach.stop();
  if (lucia) lucia.stop();
  if (silvana) silvana.teardown();
  if (vila) vila.stop();
  if (yaga) yaga.stop();
  if (fabrica) fabrica.stop();
  stopSong();
  // v5.25: para a Fábrica do Polo Norte (e voltando dela), pelo globo de neve
  const globo = loc === 'fabrica' || G.loc === 'fabrica';
  // para a Vila (ou saindo dela) é por mágica: portal de abóbora. Entre a nossa casa e a da Lúcia, de bike.
  // Para a praia (e voltando dela), de carro.
  const magic = !globo && (loc === 'vila' || G.loc === 'vila');
  const byBike = !magic && !globo && [loc, G.loc].sort().join() === 'casa,lucia';
  let closePortal = null;
  if (opts.skip) { /* modo dev: direto, sem viagem */ } else if (globo && fabrica) {
    closePortal = await fabrica.globe({ to: loc, from: G.loc });
    // v5.28: na ida, o globo deixa no alto da montanha e ela desce de esquis até a porta da Fábrica
    if (loc === 'fabrica') {
      // às vezes o Resmungo desce de snowboard (mesma regra das bolinhas da bike, decidida pelo resmungo.js)
      const res = await runSki({ look: myLook(), play, best: state.stats.skiBest || 0, under: closePortal, res: !!(resmungo && resmungo.bikeRes()) });
      if (res && resmungo) resmungo.bikeDone(res.resDodged || 0);
      closePortal = () => {}; // a neve do globo já foi embora; a chegada ainda ganha o brilho
      if (res && !res.skipped) {
        state.stats.skiBest = Math.max(state.stats.skiBest || 0, res.stars);
        state.stats.skiTrips = (state.stats.skiTrips || 0) + 1;
      }
    }
  }
  else if (magic) closePortal = await runPortal({ look: myLook(), play });
  else if (byBike) {
    // v5.25: às vezes o Resmungo joga bolinhas de papel de presente na ciclovia (desviar vale estrela)
    const res = await runBike({ to: loc, look: myLook(), play, best: state.stats.bikeBest || 0, res: !!(resmungo && resmungo.bikeRes()) });
    if (res && resmungo) resmungo.bikeDone(res.resDodged || 0);
    if (res && !res.skipped) {
      state.stats.bikeBest = Math.max(state.stats.bikeBest || 0, res.stars);
      state.stats.bikeTrips = (state.stats.bikeTrips || 0) + 1;
    }
  } else if (loc === 'silvana' || G.loc === 'silvana') {
    // para a casa da vó Silvana: pela ponte Rio-Niterói. A baleia vem sempre na primeira viagem,
    // depois em mais ou menos 1 a cada 3 (e nunca falta 3 vezes seguidas).
    const st = state.stats;
    const whale = !!opts.whale || !st.ponteTrips || (st.ponteNoWhale || 0) >= 2 || Math.random() < 0.34;
    const res = await runPonte({ from: G.loc, to: loc, look: myLook(), play, playSong, stopSong, SONG_BOOK, whale, cats: loc !== 'lucia' });
    st.ponteTrips = (st.ponteTrips || 0) + 1;
    st.ponteNoWhale = whale ? 0 : (st.ponteNoWhale || 0) + 1;
    if (res && res.counts) {
      st.dolphins = (st.dolphins || 0) + res.counts.dol;
      st.whales = (st.whales || 0) + res.counts.whale;
    }
  } else {
    const res = await runTrip({ from: G.loc, to: loc, look: myLook(), play, playSong, stopSong, SONG_BOOK });
    if (res && res.counts && res.counts.capy) { state.stats.roadCapy = (state.stats.roadCapy || 0) + res.counts.capy; }
  }
  G.loc = loc;
  state.loc = loc;
  save();
  // v5.15: na Vila ela chega no mapa de cima, no portal (o cenário de trás é a Praça)
  G.vroom = loc === 'vila' && opts.vroom ? opts.vroom : 7;
  G.room = LOC().start;
  G.playerPos = loc === 'vila' ? { x: G.room * RW + VILA_LAND[G.room], y: 486 } : { x: G.room * RW + 220, y: 478 };
  buildRoombar();
  buildScene(G.day);
  if (G.found) {
    G.ch.classList.add('found');
    const box = G.ch.closest('.ctr');
    if (box) box.classList.add('open');
  }
  updateRoombar();
  goRoom(G.room, false);
  requestAnimationFrame(() => goRoom(G.room, false));
  cats.start();
  player.start();
  if (beach) beach.start();
  if (closePortal) {
    closePortal();
    const pt = svgToClient(player.x, player.y - 120);
    burst(pt.x, pt.y, globo ? ['❄️', '✨', '⭐', '🎁'] : ['✨', '🎃', '⭐', '🦇'], 16);
    if (loc !== 'vila') player.doAct('twirl');
  }
  // v5.15: o mapa de cima da Vila abre na chegada (no modo dev, goTo de um lugar da Vila vai direto)
  if (loc === 'vila' && vila && !opts.vroom) vila.openMap({ arrive: true });
  const h = G.h;
  if (loc === 'vila') { /* o aviso "ela está por aqui" vem quando ela entra no lugar certo (vila.js) */ } else if (!G.found && locOf(h.room) === loc) setTimeout(() => toast('👀 Hmm... acho que a Charllotte está por aqui!', 3000), 900);
  else if (loc === 'lucia') setTimeout(() => toast('🏢 Chegamos! Toque no 🛗 elevador para subir até a casa da Lúcia.', 3200), 900);
  else if (loc === 'silvana') setTimeout(() => toast('🏡 Chegamos na casa da vó Silvana! A vovó está na sala esperando você. 💚', 3400), 900);
  if (vila && loc === 'casa') vila.maybeVisit(4000);
  checkMedals();
  // v5.25: na Fábrica, a Lila recebe a Chefe (na 1ª vez, com o gorro de Elfa-Chefe)
  if (loc === 'fabrica' && fabrica) await fabrica.arrive();
}

// v5.25: a primeira ida à Fábrica começa com o convite da Charllotte
async function fabricaTrip() {
  if (!fabrica || G.loc === 'fabrica') return;
  if (!(state.fabrica && state.fabrica.invited)) await fabrica.invite();
  await travelTo('fabrica');
}

// v5.15: na Vila das Abóboras ela troca de lugar pelo mapa de cima (cada lugar é um cenário sozinho)
function enterVilaRoom(i) {
  if (G.loc !== 'vila' || !LOCATIONS.vila.rooms.includes(i)) return;
  closeBubble();
  clearSpeech();
  if (player && player.mode === 'act') player.endAct();
  dropHeld();
  if (cats) cats.stop();
  if (player) player.stop();
  if (vila) vila.stop();
  if (yaga) yaga.stop();
  G.vroom = i;
  G.room = i;
  G.playerPos = { x: i * RW + VILA_LAND[i], y: 486 };
  buildScene(G.day);
  if (G.found) {
    G.ch.classList.add('found');
    const box = G.ch.closest('.ctr');
    if (box) box.classList.add('open');
  }
  buildRoombar();
  updateRoombar();
  goRoom(i, false);
  requestAnimationFrame(() => goRoom(i, false));
  cats.start();
  player.start();
}

// ---- elevador do prédio da Lúcia (entre a portaria e a sala) ----
let elevBusy = false;
async function runElevator(to) {
  if (elevBusy || !player) return;
  elevBusy = true;
  closeBubble();
  clearSpeech();
  const up = to === LC.SALA;
  const ov = document.createElement('div');
  ov.className = 'elev';
  ov.innerHTML = `<div class="elev-door l"></div><div class="elev-door r"></div><div class="elev-panel">🛗 ${up ? '▲ Subindo...' : '▼ Descendo...'}</div>`;
  $('#app').appendChild(ov);
  play('beep');
  requestAnimationFrame(() => ov.classList.add('closed'));
  await wait(1300);
  play('jingle');
  const x = up ? LC.SALA * RW + LC.DOOR_X : LC.PORT * RW + LC.ELEV_X;
  player.teleport(x, 478);
  goRoom(to, false, true);
  ov.classList.remove('closed');
  await wait(480);
  ov.remove();
  player.walkTo(x + (up ? 150 : -150), 480);
  elevBusy = false;
}
// tocou no elevador da portaria: ela anda até a porta e sobe
function elevatorWalk(to) {
  if (!player) return;
  if (G.room !== LC.PORT) { runElevator(to); return; }
  player.walkTo(LC.PORT * RW + LC.ELEV_X, 470, () => runElevator(to));
}
$('#btn-travel').addEventListener('click', () => openTravel());

// ---------------- PROVADOR (você e a Charllotte) ----------------
async function openCloset(who = 'eu', { create = false, cat: cat0 = null } = {}) {
  closeBubble();
  let look = myLook();
  let tab = who;
  let cat = cat0 && CLOSET.some((c) => c.id === cat0) ? cat0 : CLOSET[0].id;
  let name = state.name || '';
  // Charllotte
  const owned = ownedItems();
  const manual = state.wear && state.wear.mode === 'manual';
  const sel = manual ? { ...(state.wear.items || {}) } : {};
  let chAuto = !manual;
  const novDay = (id) => {
    const k = Object.keys(NOVELTIES).find((n) => NOVELTIES[n].id === id);
    return k ? +k + 1 : null;
  };
  const p = openModal(`<div class="closet ${create ? 'create' : ''}">
    <div class="cl-left">
      <svg class="cl-preview" id="cl-preview" viewBox="-92 -266 184 276"></svg>
      <label class="cl-name ${tab === 'eu' ? '' : 'hidden'}">Seu nome<input id="cl-name" maxlength="16" autocomplete="off" value="${esc(name)}" placeholder="Seu nome"/></label>
    </div>
    <div class="cl-right">
      ${create ? '<h2 class="cl-title">✨ Crie você! ✨</h2>' : `<div class="cl-who"><button data-who="eu" class="${tab === 'eu' ? 'on' : ''}">🙋 Eu</button><button data-who="ch" class="${tab === 'ch' ? 'on' : ''}">🧝‍♀️ Charllotte</button></div>`}
      <div class="cl-cats" id="cl-cats"></div>
      <div class="cl-opts" id="cl-opts"></div>
      <button class="big-btn red" id="cl-done">${create ? 'Pronto, sou eu!' : 'Pronto!'}</button>
    </div>
  </div>`, 'wide closet-modal');
  const card = $('#modal-card');
  const preview = () => {
    $('#cl-preview').innerHTML = tab === 'eu'
      ? avatarPortrait(look)
      : `<g transform="translate(0 -40) scale(.9)">${charllotte({ arms: 'wave', legs: 'dangle', mouth: 'open', eyes: 'happy', acc: chAuto ? accFor(S.today) : Object.values(sel).filter(Boolean) })}</g>`;
    $('#cl-preview').setAttribute('viewBox', tab === 'eu' ? '-92 -266 184 276' : '-92 -226 184 276');
  };
  const optHTML = (g, it) => {
    const has = ownsAv(it);
    const on = look[g.key] === it.id;
    if (g.type === 'color') return `<button class="cl-sw ${on ? 'on' : ''}" data-k="${g.key}" data-v="${it.id}" style="background:${it.c}" aria-label="${it.name}"></button>`;
    if (g.type === 'hair') return `<button class="cl-hair ${on ? 'on' : ''}" data-k="${g.key}" data-v="${it.id}" aria-label="${it.name}">${headThumb(look, it.id)}</button>`;
    const icon = !has ? '🔒' : it.icon || (it.c ? `<i class="cl-dot" style="background:${it.c}"></i>` : '✨');
    return `<button class="cl-it ${on ? 'on' : ''} ${has ? '' : 'locked'}" data-k="${g.key}" data-v="${it.id}" ${has ? '' : 'disabled'}><span>${icon}</span><small>${it.name}</small>${has ? '' : `<em>${it.unlock === 'natal' ? '🎅 Natal' : it.unlock === 'yaga' ? '🧹 Vovó Yaga' : it.unlock === 'barista' ? '🧋 Barista' : it.unlock === 'chefe' ? '⭐ Fábrica' : /^premio\d+$/.test(it.unlock || '') ? `🏅 ${it.unlock.slice(6)} medalhas` : '🎁 Novidade'}</em>`}</button>`;
  };
  const renderOpts = () => {
    if (tab === 'ch') {
      $('#cl-cats').innerHTML = '';
      $('#cl-opts').innerHTML = `<div class="wr-grid">${WARDROBE.map((w) => {
        const has = owned.includes(w.id);
        const on = !chAuto && sel[w.slot] === w.id;
        return `<button class="wr-item ${has ? '' : 'locked'} ${on ? 'on' : ''}" data-id="${w.id}" data-slot="${w.slot}" ${has ? '' : 'disabled'}>
          <span class="wr-icon">${has ? w.icon : '🔒'}</span><span class="wr-name">${w.name}</span>
          ${has ? '' : `<span class="wr-when">🎁 Novidade do Dia ${novDay(w.id)}</span>`}</button>`;
      }).join('')}</div>
      <label class="check"><input type="checkbox" id="wr-auto" ${chAuto ? 'checked' : ''}/> Deixar a Charllotte escolher (muda a cada dia)</label>`;
      card.querySelectorAll('.wr-item:not(.locked)').forEach((b) => b.addEventListener('click', () => {
        play('tap');
        chAuto = false;
        const slot = b.dataset.slot;
        sel[slot] = sel[slot] === b.dataset.id ? null : b.dataset.id;
        renderOpts();
        preview();
      }));
      $('#wr-auto').addEventListener('change', (ev) => { chAuto = ev.target.checked; renderOpts(); preview(); });
      return;
    }
    $('#cl-cats').innerHTML = CLOSET.map((c) => `<button data-cat="${c.id}" class="${c.id === cat ? 'on' : ''}"><span>${c.icon}</span><small>${c.name}</small></button>`).join('');
    const C = CLOSET.find((c) => c.id === cat);
    $('#cl-opts').innerHTML = C.groups.map((g) => `<div class="cl-group"><h4>${g.name}</h4><div class="cl-row ${g.type}">${g.list.map((it) => optHTML(g, it)).join('')}</div></div>`).join('');
    card.querySelectorAll('#cl-cats button').forEach((b) => b.addEventListener('click', () => { play('tap'); cat = b.dataset.cat; renderOpts(); $('#cl-opts').scrollTop = 0; }));
    card.querySelectorAll('#cl-opts [data-k]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k;
      const v = b.dataset.v;
      play('pop');
      look = { ...look, [k]: v };
      if (k === 'top' || k === 'bottom') look.dress = 'nenhum';
      const keepScroll = $('#cl-opts').scrollTop;
      renderOpts();
      $('#cl-opts').scrollTop = keepScroll;
      preview();
    }));
  };
  if (!create) {
    card.querySelectorAll('.cl-who button').forEach((b) => b.addEventListener('click', () => {
      play('tap');
      tab = b.dataset.who;
      card.querySelectorAll('.cl-who button').forEach((x) => x.classList.toggle('on', x === b));
      card.querySelector('.cl-name').classList.toggle('hidden', tab !== 'eu');
      renderOpts();
      preview();
    }));
  }
  $('#cl-name').addEventListener('input', (ev) => { name = ev.target.value; });
  $('#cl-done').addEventListener('click', () => { play('tap'); closeModal('ok'); });
  renderOpts();
  preview();
  await p;
  state.avatar = look;
  state.avatarMade = true;
  const nm = name.trim();
  if (nm) state.name = nm.charAt(0).toUpperCase() + nm.slice(1);
  state.wear = chAuto ? { mode: 'auto' } : { mode: 'manual', items: sel };
  save();
  heroSVG();
  if (player) player.setLook(look);
  const sign = svg.querySelector('.name-text');
  if (sign && state.name) sign.textContent = state.name.toUpperCase();
  if (create) {
    play('reward');
    speak(`Oi, ${nome()}! Você ficou demais! Agora vamos brincar na casa?`);
    toast(`✨ Oi, ${esc(nome())}! Toque no chão para andar, toque em você para brincar e arraste com o dedo para te carregar!`, 5200);
  }
  return look;
}

// ---------------- ESCRITÓRIO ----------------
const OFFICE = 4;
const offX = (x) => OFFICE * RW + x;

// ---- medalhas da criança (ficam penduradas no escritório, ao lado das do pai) ----
// v5.13: o livrinho de medalhas tem uma página por lugar. Cada página fica num quadro do escritório:
// o 1º ("MINHAS MEDALHAS", o de sempre) e o 2º ("AVENTURAS", na parede entre o armário e o quadro de viagens).
const MEDAL_PAGES = [
  { id: 'caca', icon: '🔍', name: 'Caça', board: 1 },
  { id: 'casa', icon: '🏠', name: 'Casa', board: 1 },
  { id: 'natal', icon: '🎄', name: 'Natal', board: 2 },
  { id: 'praia', icon: '🏖️', name: 'Praia', board: 2 },
  { id: 'lucia', icon: '🏢', name: 'Lúcia', board: 2 },
  { id: 'vo', icon: '🏡', name: 'Vó', board: 2 },
  { id: 'vila', icon: '🎃', name: 'Vila', board: 2 },
  { id: 'surpresa', icon: '❓', name: 'Surpresas', board: 2 },
];
const pageOf = (m) => MEDAL_PAGES.find((p) => p.id === m.pg) || MEDAL_PAGES[1];
// n() conta o que ela já fez e goal é a meta (dá a barrinha "7/10"). un = como a Charllotte conta o que falta
// ("faltam 2 conchas"); nudge: false = ela não lembra dessa depois da foto (só anda um dia de cada vez).
const medalGoal = (n, g) => ({ n, goal: g, ok: () => n() >= g });
const statN = (name) => () => state.stats[name] || 0;
const pinN = (name) => () => state.pinball[name] || 0;
const pvN = (name) => () => (state.pinVila && state.pinVila[name]) || 0;
const threeStars = () => Object.values(state.found).filter((f) => f && f.stars >= 3).length;
const triedN = (kind, list) => () => list.filter((x) => state.tried[`${kind}:${x.id}`]).length;
const medalCount = () => MEDALS.filter((m) => m.id !== 'colecionadora' && state.medals[m.id]).length;
// v5.16: contas da Vila (state.vila pode nem existir num save antigo)
const vilaList = (k) => () => ((state.vila && state.vila[k]) || []).length;
const vilaXylo = () => LESSONS.filter((s) => state.vila && state.vila.xylo && state.vila.xylo[s.id]).length;
// dias deste ano em que ela achou a Charllotte escondida na Vila
const vilaFinds = () => Object.keys(state.found).filter((k) => {
  const m = /^(\d+)-(\d+)$/.exec(k);
  return m && m[1] === String(S.year) && state.found[k] && locOf(hideoutFor(+m[2]).room) === 'vila';
}).length;
const MEDALS = [
  // 🔍 caça (o centro do jogo)
  { id: 'primeira', icon: '⭐', name: 'Primeira descoberta', desc: 'Achar a Charllotte pela primeira vez', pg: 'caca', ...medalGoal(foundCount, 1) },
  { id: 'detetive', icon: '🔍', name: 'Detetive', desc: 'Achar a Charllotte 5 vezes', pg: 'caca', ...medalGoal(foundCount, 5), un: ['vez', 'vezes'], nudge: false },
  { id: 'superDetetive', icon: '🕵️', name: 'Super detetive', desc: 'Achar a Charllotte 10 vezes', pg: 'caca', ...medalGoal(foundCount, 10), un: ['vez', 'vezes'], nudge: false },
  { id: 'natalInteiro', icon: '📅', name: 'Natal inteirinho', desc: `Achar a Charllotte nos ${TOTAL_DAYS} dias (os atrasados também valem)`, pg: 'caca', ...medalGoal(() => range(TOTAL_DAYS).filter(isFound).length, TOTAL_DAYS), un: ['dia', 'dias'], nudge: false },
  { id: 'olhoAguia', icon: '🦅', name: 'Olho de águia', desc: 'Achar a Charllotte 5 vezes sem usar a dica 💡', pg: 'caca', ...medalGoal(statN('noHint'), 5), un: ['vez', 'vezes'], nudge: false },
  { id: 'rapidinha', icon: '⚡', name: 'Rapidinha', desc: 'Achar a Charllotte em menos de 1 minuto', pg: 'caca', ...medalGoal(statN('fastFinds'), 1) },
  { id: 'fotografa', icon: '📸', name: 'Fotógrafa', desc: 'Tirar uma foto perfeita (3 estrelas)', pg: 'caca', ...medalGoal(threeStars, 1) },
  { id: 'fotoEstrela', icon: '🌟', name: 'Fotógrafa estrela', desc: 'Tirar 5 fotos perfeitas (3 estrelas)', pg: 'caca', ...medalGoal(threeStars, 5), lv: [5, 12, 20], un: ['foto perfeita', 'fotos perfeitas'], nudge: false },
  { id: 'chaveiro', icon: '🗝️', name: 'Chaveiro', desc: 'Juntar 10 chaves douradas', pg: 'caca', ...medalGoal(totalKeys, 10), lv: [10, 25, 45], un: ['chave', 'chaves'] },
  { id: 'cacaChaves', icon: '🔑', name: 'Caçadora de chaves', desc: 'Achar a chave dourada escondida 5 vezes', pg: 'caca', ...medalGoal(() => Object.values(state.keyFound).filter(Boolean).length, 5), un: ['chave escondida', 'chaves escondidas'], nudge: false },
  { id: 'missoes', icon: '🎯', name: 'Elfa ajudante', desc: 'Cumprir 5 missões secretas', pg: 'caca', ...medalGoal(() => Object.keys(state.missions || {}).length, 5), un: ['missão', 'missões'], nudge: false },
  { id: 'colecionadora', icon: '🏆', name: 'Colecionadora', desc: 'Juntar 10 medalhas', pg: 'caca', ...medalGoal(medalCount, 10), lv: [10, 25, 40], un: ['medalha', 'medalhas'] },
  // 🏠 casa (o Jack aparece com o desenho do jogo, nunca emoji)
  { id: 'arrumada', icon: '🧹', name: 'Casa arrumada', desc: 'Arrumar a bagunça 3 vezes', pg: 'casa', ...medalGoal(() => Object.values(state.messDone).filter(Boolean).length, 3), un: ['vez', 'vezes'], nudge: false },
  { id: 'gatas', cats: ['cereja', 'amora'], icon: '🐱', name: 'Amiga das gatas', desc: 'Fazer 15 carinhos nas gatas', pg: 'casa', ...medalGoal(statN('pets'), 15), lv: [15, 40, 80], un: ['carinho', 'carinhos'] },
  { id: 'soneca', icon: '😴', name: 'Soneca', desc: 'Dormir com uma gatinha na cama', pg: 'casa', ...medalGoal(statN('naps'), 1) },
  { id: 'amigaJack', cat: 'jack', icon: '⭐', name: 'Melhor amiga do Jack', desc: 'Brincar 10 vezes com o Jack (pena, bolinha ou petisco)', pg: 'casa', ...medalGoal(statN('jackPlays'), 10), lv: [10, 25, 50], un: ['brincadeira', 'brincadeiras'] },
  { id: 'sonecaJack', cat: 'jack', pose: 'sleep', icon: '⭐', name: 'Soneca com o Jack', desc: 'Tirar uma soneca com o Jack', pg: 'casa', ...medalGoal(statN('jackNaps'), 1) },
  { id: 'confeiteira', icon: '🍪', name: 'Confeiteira', desc: 'Fazer biscoitos 5 vezes na cozinha', pg: 'casa', ...medalGoal(statN('cookies'), 5), un: ['fornada', 'fornadas'] },
  { id: 'historia', icon: '📖', name: 'Hora da história', desc: 'Ouvir 3 historinhas antes de dormir', pg: 'casa', ...medalGoal(statN('stories'), 3), un: ['historinha', 'historinhas'] },
  { id: 'pianista', icon: '🎹', name: 'Pianista', desc: 'Tocar uma música inteira no piano do quarto', pg: 'casa', ...medalGoal(() => Object.keys(state.pianoDone || {}).length, 1) },
  { id: 'cantora', icon: '🎤', name: 'Cantora', desc: `Cantar as ${SING_SONGS.length} músicas de Natal`, pg: 'casa', ...medalGoal(triedN('sing', SING_SONGS), SING_SONGS.length), un: ['música', 'músicas'] },
  { id: 'careteira', icon: '😜', name: 'Careteira', desc: `Fazer as ${FACES.length} caretas`, pg: 'casa', ...medalGoal(triedN('face', FACES), FACES.length), un: ['careta', 'caretas'] },
  { id: 'acrobata', icon: '🤸', name: 'Acrobata', desc: 'Fazer 10 estrelas ou cambalhotas', pg: 'casa', ...medalGoal(statN('acro'), 10), un: ['acrobacia', 'acrobacias'] },
  { id: 'artista', icon: '🎨', name: 'Artista', desc: 'Desenhar no quadro branco', pg: 'casa', ...medalGoal(statN('drawings'), 1) },
  { id: 'viajante', icon: '✈️', name: 'Viajante', desc: 'Ganhar os 7 cartões-postais', pg: 'casa', ...medalGoal(() => PLACES.filter((pl) => state.postcards[pl.id]).length, PLACES.length), un: ['cartão-postal', 'cartões-postais'] },
  { id: 'bau', icon: '🧳', name: 'Tesouros do baú', desc: 'Achar 5 tesouros no baú do sótão', pg: 'casa', ...medalGoal(statN('trunk'), 5), un: ['tesouro', 'tesouros'] },
  { id: 'pinball', icon: '🎰', name: 'Pinball de Natal', desc: 'Jogar uma partida inteira de pinball no sótão', pg: 'casa', ...medalGoal(pinN('plays'), 1) },
  { id: 'pinFoto', icon: '🖼️', name: 'Foto no pinball', desc: 'Achar e fotografar a Charllotte na mesa de pinball', pg: 'casa', ...medalGoal(pinN('fotos'), 1) },
  { id: 'pinNevasca', icon: '❄️', name: 'Nevasca de bolinhas', desc: 'Acender as letras N-A-T-A-L no pinball', pg: 'casa', ...medalGoal(pinN('nevascas'), 1) },
  // 🎄 natal
  { id: 'arvore', icon: '🎄', name: 'Árvore linda', desc: 'Enfeitar a árvore de Natal da sala', pg: 'natal', ...medalGoal(statN('tree'), 1) },
  { id: 'noel', icon: '🎁', name: 'Ajudante do Noel', desc: 'Embrulhar e entregar 3 presentes', pg: 'natal', ...medalGoal(() => (state.giftsGiven || []).length, 3), un: ['presente', 'presentes'] },
  { id: 'decoradora', icon: '🎨', name: 'Decoradora', desc: 'Colocar 10 enfeites no modo decorar', pg: 'natal', ...medalGoal(statN('decorPlaced'), 10), lv: [10, 30, 60], un: ['enfeite', 'enfeites'] },
  { id: 'treno', icon: '🛷', name: 'Vi o Papai Noel!', desc: 'Tocar no trenó do Papai Noel na noite de Natal', pg: 'natal', ...medalGoal(statN('sleighs'), 1) },
  // v5.13: o boneco de neve e o pinheiro do quintal
  { id: 'boneco', icon: '☃️', name: 'Boneco de neve', desc: 'Montar o seu boneco de neve no quintal', pg: 'natal', ...medalGoal(statN('snowBuilds'), 1) },
  { id: 'pinheiro', icon: '🌲', name: 'Pinheiro enfeitado', desc: 'Enfeitar o pinheiro do quintal', pg: 'natal', ...medalGoal(statN('pine'), 1) },
  // v5.25: a Fábrica de Brinquedos do Polo Norte (ela é a Elfa-Chefe)
  { id: 'elfaChefe', icon: '⭐', name: 'Elfa-Chefe', desc: 'Visitar a Fábrica de Brinquedos do Polo Norte', pg: 'natal', ...medalGoal(statN('fabVisits'), 1) },
  { id: 'museuMaluco', icon: '🤪', name: 'Brinquedos malucos', desc: 'Levar 3 brinquedos malucos para o Museu da Fábrica', pg: 'natal', ...medalGoal(statN('fabCrazy'), 3), lv: [3, 8, 15], un: ['brinquedo maluco', 'brinquedos malucos'] },
  { id: 'cartinhaSaco', icon: '📮', name: 'Da cartinha ao saco', desc: 'Acompanhar um brinquedo da cartinha até o saco do Papai Noel', pg: 'natal', ...medalGoal(statN('fabSent'), 1) },
  { id: 'olhoChefe', icon: '🔍', name: 'Olho de Chefe', desc: 'Achar os 3 erros da Fábrica em 3 dias diferentes', pg: 'natal', ...medalGoal(statN('fabErroDays'), 3), un: ['dia', 'dias'], nudge: false },
  { id: 'semanaChefe', icon: '📋', name: 'Semana da Chefe', desc: 'Fazer 4 tarefas de Chefe do quadro da semana', pg: 'natal', ...medalGoal(statN('fabTasks'), 4), un: ['tarefa', 'tarefas'], nudge: false },
  // v5.25: o Resmungo (achar ele espiando depois de uma travessura; montar o brinquedo dele no dia 24)
  { id: 'flagraRes', icon: '😾', name: 'Peguei o Resmungo!', desc: 'Achar o Resmungo espiando escondido depois de uma travessura', pg: 'natal', ...medalGoal(statN('resFlagras'), 1), lv: [1, 5, 12], un: ['flagra', 'flagras'], nudge: false },
  { id: 'amigaRes', icon: '💚', name: 'Amiga do Resmungo', desc: 'Montar o brinquedo do Resmungo no dia 24', pg: 'natal', ...medalGoal(statN('resAmigo'), 1), nudge: false },
  // v5.28: a descida de esquis até a Fábrica
  { id: 'descidaPolo', icon: '🎿', name: 'Descida do Polo Norte', desc: 'Descer de esquis do alto da montanha até a Fábrica', pg: 'natal', ...medalGoal(statN('skiTrips'), 1) },
  // 🏖️ praia
  { id: 'capivara', icon: '🐾', name: 'Amiga das capivaras', desc: 'Fazer 5 carinhos nas capivaras da praia', pg: 'praia', ...medalGoal(statN('capy'), 5), un: ['carinho', 'carinhos'] },
  { id: 'capiEstrada', icon: '🚗', name: 'Capivaras na estrada', desc: 'Contar 10 capivaras na viagem de carro para a praia', pg: 'praia', ...medalGoal(statN('roadCapy'), 10), un: ['capivara', 'capivaras'] },
  { id: 'conchas', icon: '🐚', name: 'Caça-conchas', desc: 'Achar 10 conchas na areia', pg: 'praia', ...medalGoal(statN('shells'), 10), un: ['concha', 'conchas'] },
  { id: 'castelo', icon: '🏰', name: 'Castelo de areia', desc: 'Construir 3 castelos de areia', pg: 'praia', ...medalGoal(statN('castles'), 3), un: ['castelo', 'castelos'] },
  { id: 'argolas', icon: '🛟', name: 'Mergulhadora', desc: 'Pegar as 5 argolas no fundo da piscina da praia', pg: 'praia', ...medalGoal(statN('rings'), 1) },
  { id: 'sorvete', icon: '🍦', name: 'Sorveteria', desc: 'Montar 3 sorvetes', pg: 'praia', ...medalGoal(statN('icecream'), 3), un: ['sorvete', 'sorvetes'] },
  { id: 'binoculo', icon: '🔭', name: 'Eu vejo, eu vejo', desc: 'Achar tudo pelo binóculo da Casa de Praia', pg: 'praia', ...medalGoal(statN('binoculars'), 1) },
  // 🏢 casa da Lúcia
  { id: 'ciclista', icon: '🚲', name: 'Ciclista', desc: `Pegar ${BIKE_MEDAL_STARS} estrelinhas numa viagem de bike`, pg: 'lucia', ...medalGoal(statN('bikeBest'), BIKE_MEDAL_STARS), un: ['estrelinha', 'estrelinhas'], nudge: false },
  { id: 'baba', icon: '👶', name: 'Babá do Tomás', desc: 'Acalmar o Tomás 5 vezes', pg: 'lucia', ...medalGoal(statN('calmTomas'), 5), un: ['vez', 'vezes'] },
  { id: 'hashi', icon: '🥢', name: 'Mestre do hashi', desc: 'Pegar todas as peças no desafio do hashi', pg: 'lucia', ...medalGoal(statN('hashiMaster'), 1) },
  // 🏡 casa da vó Silvana
  { id: 'baleia', icon: '🐋', name: 'Vi uma baleia!', desc: 'Tocar na baleia jubarte da ponte Rio-Niterói', pg: 'vo', ...medalGoal(statN('whales'), 1) },
  { id: 'golfinhos', icon: '🐬', name: 'Amiga dos golfinhos', desc: 'Contar 10 golfinhos pela janela do carro', pg: 'vo', ...medalGoal(statN('dolphins'), 10), un: ['golfinho', 'golfinhos'] },
  { id: 'torta', icon: '🥧', name: 'Provadora de tortas', desc: 'Provar 3 tortas da vó Silvana', pg: 'vo', ...medalGoal(statN('tortas'), 3), un: ['torta', 'tortas'] },
  { id: 'jardineira', icon: '🌿', name: 'Jardineira', desc: 'Regar as plantas da vó 3 vezes', pg: 'vo', ...medalGoal(statN('plantas'), 3), un: ['vez', 'vezes'] },
  { id: 'churrasco', icon: '🧀', name: 'Churrasco do vô', desc: 'Ganhar um queijo coalho no churrasco do vô', pg: 'vo', ...medalGoal(statN('queijo'), 1) },
  { id: 'barraca', icon: '☕', name: 'Barraca de chá', desc: 'Servir chá para a família toda na casa da vó Silvana', pg: 'vo', ...medalGoal(statN('teaRounds'), 1) },
  // v5.20: o cardápio de festa da barraca (stats.festaServed); com ela vem o avental de barista
  { id: 'barista', icon: '🧋', name: 'Barista da vovó', desc: 'Servir 10 bebidas do cardápio de festa na barraca da vó', pg: 'vo', ...medalGoal(statN('festaServed'), 10), un: ['bebida', 'bebidas'] },
  { id: 'bruxinha', icon: '🧪', name: 'Bruxinha', desc: 'Fazer 3 poções com a tia Mari', pg: 'vo', ...medalGoal(statN('pocoes'), 3), un: ['poção', 'poções'] },
  { id: 'tchibum', icon: '🏊', name: 'Tchibum!', desc: 'Pular 3 vezes na piscina da vó', pg: 'vo', ...medalGoal(statN('svSwims'), 3), un: ['pulo', 'pulos'] },
  { id: 'fantasma', icon: '👻', name: 'Caça-fantasmas', desc: 'Descobrir quem é o fantasma da casa da vó', pg: 'vo', ...medalGoal(statN('ghosts'), 1) },
  // 🎃 vila (o Ossinho aparece com o desenho do jogo, nunca emoji). v5.16: mais 7, das brincadeiras da Vila
  { id: 'acheiVila', icon: '🔍', name: 'Achei na Vila!', desc: 'Achar a Charllotte escondida na Vila das Abóboras', pg: 'vila', ...medalGoal(vilaFinds, 1) },
  { id: 'professora', icon: '🎓', name: 'Professora do Ossinho', desc: `Dar as ${VILA_LESSONS.length} aulas de Natal para o Ossinho`, pg: 'vila', ...medalGoal(vilaList('lessons'), VILA_LESSONS.length), un: ['aula', 'aulas'], nudge: false },
  { id: 'abobora', icon: '🎃', name: 'Escultora de abóboras', desc: 'Fazer 3 caras de abóbora na Vila', pg: 'vila', ...medalGoal(statN('pumpkins'), 3), un: ['abóbora', 'abóboras'] },
  { id: 'ossinho', oss: true, icon: '⭐', name: 'Papo com o Ossinho', desc: 'Conversar 10 vezes com o Ossinho', pg: 'vila', ...medalGoal(statN('ossinho'), 10), un: ['conversa', 'conversas'] },
  { id: 'prateleira', icon: '🧸', name: 'Prateleira cheia', desc: `Fazer os ${OF_TOYS.length} brinquedos na máquina da Oficina do Ossinho`, pg: 'vila', ...medalGoal(vilaList('toys'), OF_TOYS.length), un: ['brinquedo', 'brinquedos'] },
  { id: 'bandaOss', icon: '🦴', name: 'Banda dos ossinhos', desc: `Tocar as ${LESSONS.length} músicas no xilofone do Coreto`, pg: 'vila', ...medalGoal(vilaXylo, LESSONS.length), un: ['música', 'músicas'] },
  { id: 'caracol', icon: '🛷', name: 'Escorrega caracol', desc: 'Escorregar 5 vezes no Morro Caracol', pg: 'vila', ...medalGoal(statN('vilaSlides'), 5), lv: [5, 15, 30], un: ['escorregada', 'escorregadas'] },
  { id: 'cacaEnfeites', icon: '🦇', name: 'Caça-enfeites', desc: 'Devolver 3 vezes os enfeites que os morceguinhos esconderam', pg: 'vila', ...medalGoal(statN('vilaPranks'), 3), un: ['vez', 'vezes'], nudge: false },
  { id: 'lanterninha', icon: '🐍', name: 'Amiga da Lanterninha', desc: 'Fazer 10 carinhos na Lanterninha, a cobrinha da Vila', pg: 'vila', ...medalGoal(statN('lantPets'), 10), lv: [10, 25, 50], un: ['carinho', 'carinhos'] },
  // v5.18: o Voo do pilão com a Vovó Yaga (yaga.js, stats.yagaVoos)
  { id: 'vovoYaga', icon: '🧹', name: 'Amiga da Vovó Yaga', desc: 'Voar de pilão com a Vovó Yaga e levar os biscoitos de mel para a Vila', pg: 'vila', ...medalGoal(statN('yagaVoos'), 1), nudge: false },
  // v5.19: as brincadeiras da Vila que chegaram na 5.17 (vila.js: roupas, guerra de neve, árvore torta e pedidos do dia)
  { id: 'estilista', icon: '👕', name: 'Estilista do Ossinho', desc: 'Escolher a roupa do Ossinho 3 vezes no cabideiro da Oficina', pg: 'vila', ...medalGoal(statN('ossDress'), 3), un: ['roupa', 'roupas'] },
  { id: 'guerraNeve', icon: '❄️', name: 'Guerra de neve', desc: 'Jogar 3 guerras de bolinhas de neve no Morro Caracol', pg: 'vila', ...medalGoal(statN('vilaSnow'), 3), lv: [3, 10, 20], un: ['guerra', 'guerras'] },
  { id: 'miraNeve', icon: '🎯', name: 'Mira certeira', desc: 'Acertar 15 bolinhas numa guerra de neve só', pg: 'vila', ...medalGoal(() => (state.vila && state.vila.snowBest) || 0, 15), un: ['bolinha', 'bolinhas'], nudge: false },
  { id: 'arvoreTorta', icon: '🎄', name: 'Árvore torta enfeitada', desc: 'Enfeitar a árvore torta da Praça', pg: 'vila', ...medalGoal(statN('vilaTree'), 1) },
  { id: 'pedidosOss', icon: '📜', name: 'Pedidos do Ossinho', desc: 'Fazer 5 pedidos do Ossinho', pg: 'vila', ...medalGoal(statN('ossPedidos'), 5), un: ['pedido', 'pedidos'], nudge: false },
  // v5.22: a mesa da Vila do pinball (pinball-vila.js, state.pinVila)
  { id: 'pinVila', icon: '🎰', name: 'Pinball da Vila', desc: 'Jogar uma partida inteira na mesa da Vila do pinball', pg: 'vila', ...medalGoal(pvN('plays'), 1) },
  { id: 'pinCasinha', icon: '🍪', name: 'Chuva de biscoitos', desc: 'Abrir a porta da casinha no pinball e levar os biscoitos até as chaminés', pg: 'vila', ...medalGoal(pvN('pilao'), 1), nudge: false },
  { id: 'pinJingle', icon: '🦴', name: 'Jingle Bones', desc: 'Acender os 5 ossinhos do Coreto no pinball e tocar Jingle Bones', pg: 'vila', ...medalGoal(pvN('jingles'), 1), nudge: false },
  { id: 'pinFinal', icon: '🌟', name: 'Noite de Natal na Vila', desc: 'Fazer todos os pedidos do Ossinho no pinball e ver a Noite de Natal', pg: 'vila', ...medalGoal(pvN('finais'), 1), nudge: false },
  // ❓ surpresas: até ela conquistar, o livrinho só mostra a dica da Charllotte
  { id: 'deuCerto', icon: '🍰', name: 'Deu certo!', desc: 'A torta da vó Silvana deu certo!', hint: 'A torta da vó quase nunca dá certo... mas um dia ela vai dar!', secret: true, pg: 'surpresa', ...medalGoal(statN('tortaCerta'), 1) },
  { id: 'saude', icon: '🤧', name: 'Saúde!', desc: 'Espirrar pertinho de uma gatinha', hint: 'Atchim! O que será que as gatas acham de um espirro bem pertinho delas?', secret: true, pg: 'surpresa', ...medalGoal(statN('sneezeCat'), 1) },
  { id: 'dancaOss', icon: '💃', name: 'Dança dos ossinhos', desc: 'Dançar com o Ossinho na Vila', hint: 'O Ossinho tem os ossos mais dançantes da Vila...', secret: true, pg: 'surpresa', ...medalGoal(statN('ossDance'), 1) },
  // v5.16: a visita do Ossinho na noite do dia 24 (vila.js, stats.ossVisit)
  { id: 'visitaOss', oss: true, icon: '🌀', name: 'Visita de Natal', desc: 'O Ossinho atravessou o portal para conhecer a nossa casa na noite de Natal', hint: 'Na noite de Natal, alguém pode vir de bem longe...', secret: true, pg: 'surpresa', ...medalGoal(statN('ossVisit'), 1) },
  // v5.19: na guerra de neve, às vezes quem aparece atrás do montinho é o Ossinho (vila-neve.js, stats.snowOss)
  { id: 'neveOss', oss: true, icon: '⛄', name: 'Bolinha no Ossinho', desc: 'Acertar uma bolinha de neve no Ossinho na guerra de neve da Vila', hint: 'Na guerra de neve, nem todo mundo atrás do montinho é morcego...', secret: true, pg: 'surpresa', ...medalGoal(statN('snowOss'), 1) },
  { id: 'oiJack', cat: 'jack', icon: '⭐', name: 'Oi, Jack!', desc: 'Achar o Jack brilhando no céu estrelado', hint: 'Numa noite bem estrelada, olhe para o céu... tem alguém brilhando lá em cima.', secret: true, pg: 'surpresa', ...medalGoal(statN('jackStars'), 1) },
  { id: 'abracos', icon: '🤗', name: 'Abraço de família', desc: 'Dar um abraço na casa da Lúcia e na casa da vó Silvana', hint: 'Abraço de família vale ouro... já abraçou todo mundo?', secret: true, pg: 'surpresa', ...medalGoal(() => (state.stats.hugLucia ? 1 : 0) + (state.stats.hugVo ? 1 : 0), 2), nudge: false },
];
// níveis: bronze (o 1º, quando ganha), prata e ouro. A medalha nunca desce de nível.
const LV = [null, { name: 'bronze', icon: '🥉', col: '#CD7F32', dark: '#9C5A1E' }, { name: 'prata', icon: '🥈', col: '#C0C6CF', dark: '#8E96A3' }, { name: 'ouro', icon: '🥇', col: '#F2C14E', dark: '#C99400' }];
const medalLevel = (m) => (!state.medals[m.id] ? 0 : !m.lv ? 1 : state.medalLv[m.id] || 1);
const lvTag = (m) => (m.lv ? ` ${LV[medalLevel(m) || 1].icon}` : '');
const earnedCount = () => MEDALS.filter((m) => state.medals[m.id]).length;
// presentes da Charllotte a cada 5 medalhas (roupa no provador ou enfeite do modo decorar): state.unlocks.premio5, premio10...
const MEDAL_PRIZES = [
  { at: 5, icon: '🏅', name: 'Medalhão', decor: 'mdMedalhao' },
  { at: 10, icon: '🌟', name: 'Tiara de estrelas' },
  { at: 15, icon: '🏆', name: 'Troféu', decor: 'mdTrofeu' },
  { at: 20, icon: '✨', name: 'Óculos dourados' },
  { at: 25, icon: '🎗️', name: 'Fita de campeã', decor: 'mdFita' },
  { at: 30, icon: '🌿', name: 'Coroa de louros' },
  { at: 35, icon: '🥇', name: 'Pódio', decor: 'mdPodio' },
  { at: 40, icon: '🏅', name: 'Pulseira de medalhinhas' },
].map((pz) => ({ ...pz, key: `premio${pz.at}`, where: pz.decor ? 'É um enfeite novo do modo decorar 🎨' : 'Já está no provador 👗' }));
// o desenho do presente (o enfeite de verdade; a roupa fica com o emoji)
const prizeIcon = (pz) => {
  const d = pz.decor && DECOR_PRIZES.find((x) => x.id === pz.decor);
  return d ? `<svg class="mdp-svg" viewBox="${d.wide ? '-90 -45 180 90' : '-45 -45 90 90'}" aria-hidden="true">${d.svg}</svg>` : pz.icon;
};
// ícone da medalha em HTML (o Jack e o Ossinho são os desenhos do jogo; o Jack com a coleira de estrela)
const OSS_MEDAL_VB = '-70 -72 140 170';
// a Cereja e a Amora juntinhas (retratos do jogo lado a lado, a Amora na frente)
const catsPairSVG = (ids) => `<svg viewBox="-70 -100 140 104" aria-hidden="true">${ids.map((id, i) => catPortrait(CATS.find((c) => c.id === id)).replace('<svg ', `<svg x="${i ? -20 : -70}" y="-100" width="90" height="104" `)).join('')}</svg>`;
const medalIcon = (m) => (m.cats ? `<span class="gw-cat md-cat md-cats">${catsPairSVG(m.cats)}</span>`
  : m.cat ? `<span class="gw-cat md-cat">${catPortrait(CATS.find((c) => c.id === m.cat), m.pose)}</span>`
  : m.oss ? `<span class="gw-cat md-cat"><svg viewBox="${OSS_MEDAL_VB}" aria-hidden="true">${ossinhoHead()}</svg></span>` : m.icon);
// o texto das falas (sem desenho): o nome com o emoji, quando tem
const medalLabel = (m) => (m.cat || m.cats || m.oss ? m.name : `${m.icon} ${m.name}`);

function bumpStat(name) {
  state.stats[name] = (state.stats[name] || 0) + 1;
  save();
  checkMedals();
  if (vila) vila.onStat(name); // v5.17: o pedido do dia do Ossinho
}
// coisas que ela fez pelo menos uma vez (cada música cantada, cada careta...)
function markTried(key) {
  if (state.tried[key]) return;
  state.tried[key] = 1;
  save();
  checkMedals();
}

// marca as medalhas que ela já conquistou e ainda não estavam penduradas (a Colecionadora conta as outras, por isso 2 voltas),
// sobe o nível das que têm bronze/prata/ouro e entrega os presentes de cada 5 medalhas. Devolve null se nada mudou.
function awardMedals() {
  const fresh = [];
  const ups = [];
  const prizes = [];
  for (let pass = 0; pass < 2; pass++) {
    MEDALS.forEach((m) => {
      if (!state.medals[m.id] && m.ok()) { state.medals[m.id] = Date.now(); fresh.push(m); }
    });
  }
  MEDALS.forEach((m) => {
    if (!m.lv || !state.medals[m.id]) return;
    const n = m.n();
    const lv = m.lv.filter((t) => n >= t).length;
    if (lv > (state.medalLv[m.id] || 1)) {
      state.medalLv[m.id] = lv;
      if (!fresh.includes(m)) ups.push(m);
    }
  });
  const count = earnedCount();
  MEDAL_PRIZES.forEach((pz) => {
    if (count >= pz.at && !state.unlocks[pz.key]) { state.unlocks[pz.key] = true; prizes.push(pz); }
  });
  if (!fresh.length && !ups.length && !prizes.length) return null;
  if (fresh.length) state.unlocks.medal = true;
  save();
  renderKidMedals();
  return { fresh, ups, prizes };
}
const upLine = (m) => `${LV[medalLevel(m)].icon} A medalha <b>${medalIcon(m)} ${m.name}</b> virou de <b>${LV[medalLevel(m)].name}</b>!`;
const prizeLine = (pz) => `🎁 ${pz.at} medalhas! A Charllotte te deu um presente: <b>${pz.icon} ${pz.name}</b><br>${pz.where}`;

// no meio da brincadeira: um aviso para cada novidade (mais de 2 medalhas de uma vez viram um aviso só)
function checkMedals() {
  const res = awardMedals();
  if (!res) return;
  const msgs = [];
  if (res.fresh.length > 2) msgs.push(['reward', `🏅 <b>${res.fresh.length} medalhas novas!</b> ${res.fresh.map(medalIcon).join(' ')}<br>Elas estão penduradas no escritório.`]);
  else res.fresh.forEach((m) => msgs.push(['reward', `🏅 Nova medalha: <b>${medalIcon(m)} ${m.name}</b>${lvTag(m)}!<br>Ela está pendurada no escritório.`]));
  res.ups.forEach((m) => msgs.push(['reward', upLine(m)]));
  res.prizes.forEach((pz) => msgs.push(['gift', prizeLine(pz)]));
  msgs.forEach(([sfx, html], i) => setTimeout(() => { play(sfx); toast(html, 3800); }, 2400 + i * 4000));
}

// v5.13: antes do bilhete do dia, o que ela já tinha conquistado (a Charllotte estava contando) chega numa festa só
async function medalParty() {
  const res = awardMedals();
  if (!res) return;
  const { fresh, ups, prizes } = res;
  play('reward');
  const one = fresh.length === 1;
  const title = fresh.length ? (one ? 'Chegou uma medalha nova!' : `Chegaram ${fresh.length} medalhas!`) : 'Novidades nas suas medalhas!';
  const card = (icon, name, sub = '', cls = '') => `<div class="mdp ${cls}"><span class="md-i">${icon}</span><b>${name}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
  const lvSub = (m) => `${LV[medalLevel(m)].icon} ${LV[medalLevel(m)].name}`;
  const a = await openModal(`<div class="medals md-party"><h2>🏅 ${title}</h2>
    <p>${fresh.length ? (one ? 'Eu fiquei contando tudo o que você fez... e olha o que você ganhou!' : 'Eu fiquei contando tudo o que você já fez... e olha quantas medalhas você ganhou!') : 'Olha só o que aconteceu com as suas medalhas!'}</p>
    ${fresh.length || ups.length ? `<div class="mdp-list">${fresh.map((m) => card(medalIcon(m), m.name, m.lv ? lvSub(m) : '')).join('')}${ups.map((m) => card(medalIcon(m), m.name, `virou de ${lvSub(m)}!`, 'up')).join('')}</div>` : ''}
    ${prizes.length ? `<p class="mdp-gift">🎁 ${fresh.length || ups.length ? 'E por' : 'Por'} juntar medalhas, eu te dei ${prizes.length === 1 ? 'um presente' : `${prizes.length} presentes`}:</p>
    <div class="mdp-list">${prizes.map((pz) => card(prizeIcon(pz), pz.name, pz.decor ? '🎨 modo decorar' : '👗 provador', 'prize')).join('')}</div>` : ''}
    <p class="small">${fresh.length || ups.length ? `${fresh.length === 1 && !ups.length ? 'Ela já está pendurada' : 'Elas já estão penduradas'} no escritório. 🏠` : 'Os presentes já estão esperando por você. 💛'}</p>
    <div class="row"><button class="big-btn grey" data-answer="book">📖 Ver minhas medalhas</button><button class="big-btn red" data-answer="ok">Oba!</button></div></div>`, 'wide');
  const last = fresh[fresh.length - 1] || ups[ups.length - 1];
  if (a === 'book') await openMedals(last ? pageOf(last).id : undefined);
}

// v5.13: depois da foto do dia, às vezes a Charllotte conta quanto falta para uma medalha (uma vez por dia)
function medalNudge() {
  const k = keyOf(G.day);
  if (G.nudgeDay === k) return;
  G.nudgeDay = k;
  if (Math.random() < 0.4) return;
  const near = [];
  MEDALS.forEach((m) => {
    if (!m.un || m.nudge === false || m.secret) return;
    const lv = medalLevel(m);
    const n = m.n();
    if (!lv && m.goal > 1) near.push({ m, n, goal: m.goal, base: 0, end: '' });
    else if (lv && m.lv && lv < 3) near.push({ m, n, goal: m.lv[lv], base: m.lv[lv - 1], end: ` virar de ${LV[lv + 1].name}` });
  });
  const list = near.filter((x) => x.n > x.base && x.n < x.goal && x.goal - x.n <= Math.max(2, Math.ceil((x.goal - x.base) * 0.3)))
    .sort((x, y) => (x.goal - x.n) / (x.goal - x.base) - (y.goal - y.n) / (y.goal - y.base));
  if (!list.length) return;
  const { m, n, goal: g, end } = list[Math.floor(Math.random() * Math.min(2, list.length))];
  const left = g - n;
  const line = `Psiu! ${left === 1 ? 'Falta' : 'Faltam'} só ${left} ${m.un[left === 1 ? 0 : 1]} para a medalha ${medalLabel(m)}${end}!`;
  speech(line);
  if (state.readAloud !== false) speak(line);
}

// ---- os dois quadros do escritório ----
// 1º quadro: 4 fileiras, 6 a 9 por fileira (cada vez um pouquinho menores). 2º quadro: estreito e alto, 5 por fileira.
const MEDAL_BOARDS = [
  { board: 1, sel: '.kid-medals', x0: 520, y0: 160, w: 77, rows: 4, minPer: 6, rowH: 33, rib: 1 },
  { board: 2, sel: '.kid-medals2', x0: 197, y0: 82, w: 50, rows: 7, minPer: 5, rowH: 28.5, rib: 0.86 },
];
function renderKidMedals() {
  const cols = ['#2E5BD6', '#E0213B', '#1FA35A', '#FFD23F', '#A882E8'];
  MEDAL_BOARDS.forEach((B) => {
    const g = svg.querySelector(B.sel);
    if (!g) return;
    const list = MEDALS.filter((m) => pageOf(m).board === B.board);
    const per = Math.max(B.minPer, Math.ceil(list.length / B.rows));
    const gap = Math.min(14.5, B.w / (per - 1));
    const k = Math.min(1, gap / 14.5);
    const rh = B.rowH * (Math.ceil(list.length / per) > B.rows ? B.rows / Math.ceil(list.length / per) : 1);
    g.innerHTML = list.map((m, i) => {
      const x = B.x0 + (i % per) * gap;
      const y = B.y0 + Math.floor(i / per) * rh;
      const got = state.medals[m.id];
      const my = y + 22 * B.rib;
      return `<circle cx="${x}" cy="${y}" r="1.6" fill="#8C5A3C"/>` + (got ? `<g class="kid-medal"><path d="M${x - 4 * B.rib} ${y} L${x} ${y + 16 * B.rib} L${x + 4 * B.rib} ${y} Z" fill="${cols[i % 5]}"/>
      <circle cx="${x}" cy="${my}" r="${7.5 * k}" fill="${LV[m.lv ? medalLevel(m) : 3].col}" stroke="${LV[m.lv ? medalLevel(m) : 3].dark}" stroke-width="1.2"/>${m.cat || m.cats ? medalCatSVG(m, x, my, k) : m.oss ? medalOssSVG(x, my, k) : `<text x="${x}" y="${my + 3.2 * k}" font-size="${8 * k}" text-anchor="middle">${m.icon}</text>`}</g>` : '');
    }).join('');
  });
}

// o Jack dentro da medalha pendurada no escritório (SVG dentro do SVG da casa)
function medalCatSVG(m, cx, cy, k = 1) {
  if (m.cats) return catsPairSVG(m.cats).replace('<svg ', `<svg x="${cx - 7 * k}" y="${cy - 5.7 * k}" width="${14 * k}" height="${10.4 * k}" pointer-events="none" `);
  const w = (m.pose === 'sleep' ? 13 : 11) * k;
  const h = (m.pose === 'sleep' ? 9 : 13) * k;
  return catPortrait(CATS.find((c) => c.id === m.cat), m.pose).replace('<svg ', `<svg x="${cx - w / 2}" y="${cy - h / 2 - 0.5}" width="${w}" height="${h}" pointer-events="none" `);
}
// a carinha do Ossinho dentro da medalha
function medalOssSVG(cx, cy, k = 1) {
  return `<g transform="translate(${cx} ${cy - 0.8 * k}) scale(${0.058 * k})" pointer-events="none">${ossinhoHead()}</g>`;
}

// ---- livrinho de medalhas: uma página por lugar, com a barrinha do quanto falta ----
function openMedals(pg) {
  const total = MEDALS.filter((m) => state.medals[m.id]).length;
  let tab = MEDAL_PAGES.some((p) => p.id === pg) ? pg : G.medalTab || MEDAL_PAGES[0].id;
  const tabsHTML = () => MEDAL_PAGES.map((p) => {
    const list = MEDALS.filter((m) => m.pg === p.id);
    const got = list.filter((m) => state.medals[m.id]).length;
    return `<button class="mb-tab ${p.id === tab ? 'on' : ''} ${got === list.length ? 'full' : ''}" data-pg="${p.id}"><span>${p.icon}</span><b>${p.name}</b><small>${got === list.length ? '⭐' : `${got}/${list.length}`}</small></button>`;
  }).join('');
  const barHTML = (n, g) => `<i class="md-bar"><i style="width:${Math.round((Math.min(n, g) / g) * 100)}%"></i></i><em>${Math.min(n, g)}/${g}</em>`;
  const card = (m) => {
    const got = state.medals[m.id];
    if (m.secret && !got) return `<div class="md secret"><span class="md-i">❓</span><b>Surpresa!</b><small>${m.hint}</small></div>`;
    const lv = medalLevel(m);
    let extra = '';
    if (!got && m.goal > 1) extra = barHTML(m.n(), m.goal);
    else if (got && m.lv) {
      extra = `<em class="md-lv lv${lv}">${LV[lv].icon} ${LV[lv].name}</em>`;
      if (lv < 3) extra += barHTML(m.n(), m.lv[lv]);
    }
    return `<div class="md ${got ? 'got' : ''} ${got && m.lv ? `lv${lv}` : ''}"><span class="md-i">${got ? medalIcon(m) : '🔒'}</span><b>${m.name}</b><small>${m.desc}</small>${extra}</div>`;
  };
  const count = earnedCount();
  const nextPrize = MEDAL_PRIZES.find((pz) => !state.unlocks[pz.key]);
  const footer = !count ? 'Com a primeira medalha, você pode usar uma medalha de ouro no provador 👗'
    : nextPrize ? `🎁 Com <b>${nextPrize.at} medalhas</b>, a Charllotte te dá: <b>${nextPrize.icon} ${nextPrize.name}</b> (${nextPrize.at - count === 1 ? 'falta 1' : `faltam ${nextPrize.at - count}`})`
      : '🎁 Você já ganhou todos os presentes das medalhas! 🌟';
  const gridHTML = () => MEDALS.filter((m) => m.pg === tab).map(card).join('');
  const pr = openModal(`<div class="medals mbook"><h2>🏅 Medalhas de ${esc(nome())} <span class="pill">${total}/${MEDALS.length}</span></h2>
    <div class="mb-tabs">${tabsHTML()}</div>
    <div class="md-grid">${gridHTML()}</div>
    <p class="small mb-foot">${footer}</p>
    <button class="big-btn red" data-answer="ok">Fechar</button></div>`, 'wide');
  const root = $('#modal-card');
  const bindTabs = () => root.querySelectorAll('.mb-tab').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.pg === tab) return;
    play('page');
    tab = b.dataset.pg;
    G.medalTab = tab;
    root.querySelector('.mb-tabs').innerHTML = tabsHTML();
    root.querySelector('.md-grid').innerHTML = gridHTML();
    bindTabs();
  }));
  bindTabs();
  return pr;
}

// ---- quadro branco: a Charllotte deixa a pista do dia; a criança desenha ----
function doodleFor(d) {
  const h = hideoutFor(d);
  if (h.doodle) return h.doodle;
  if (d < TOTAL_DAYS && state.pick[keyOf(d)] === 'main') return DAY_STICKERS[d % DAY_STICKERS.length];
  return ROOMS[h.room].icon;
}

function renderBoard() {
  const g = svg.querySelector('.wb-content');
  if (!g) return;
  const k = keyOf(G.day);
  const b = state.board;
  const hand = 'font-family="Patrick Hand, Comic Sans MS, cursive"';
  let s = `<text x="617" y="176" font-size="9" fill="#2E5BD6" ${hand}>Pista do dia:</text>
    <text x="628" y="208" font-size="24">${doodleFor(G.day)}</text>
    <text x="729" y="176" font-size="8" fill="#E0213B" text-anchor="end" ${hand}>Charllotte 😉</text>`;
  if (b && b.key !== k) s += `<text x="672" y="194" font-size="8" fill="#1FA35A" ${hand}>Adorei seu</text><text x="672" y="204" font-size="8" fill="#1FA35A" ${hand}>desenho! 💖</text>`;
  if (b && b.key === k && b.img) s += `<image href="${b.img}" x="612" y="164" width="120" height="80"/>`;
  g.innerHTML = s;
}

async function openBoard() {
  const k = keyOf(G.day);
  const COLORS = ['#22252B', '#2E5BD6', '#E0213B', '#1FA35A', '#A882E8', '#FF8C1A'];
  const p = openModal(`<div class="wb">
    <div class="wb-board"><div class="wb-note"><span>Pista do dia:</span><b>${doodleFor(G.day)}</b><em>Charllotte 😉</em></div><canvas id="wb-canvas" width="720" height="480"></canvas></div>
    <div class="wb-tools">
      ${COLORS.map((col, i) => `<button class="wb-c ${i === 0 ? 'on' : ''}" data-c="${col}" style="background:${col}" aria-label="Cor"></button>`).join('')}
      <button class="wb-t" data-tool="eraser" aria-label="Apagador">🧽</button>
      <button class="wb-t" data-tool="clear" aria-label="Limpar tudo">🗑️</button>
      <button class="big-btn red" id="wb-done">Pronto!</button>
    </div></div>`, 'wide wb-modal');
  const cv = $('#wb-canvas');
  const ctx = cv.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  let color = COLORS[0];
  let eraser = false;
  let dirty = false;
  let strokes = 0;
  if (state.board && state.board.key === k && state.board.img) {
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, cv.width, cv.height);
    img.src = state.board.img;
    strokes = 1;
  }
  const card = $('#modal-card');
  card.querySelectorAll('.wb-c').forEach((b) => b.addEventListener('click', () => {
    play('tap');
    color = b.dataset.c;
    eraser = false;
    card.querySelectorAll('.wb-c, .wb-t').forEach((x) => x.classList.toggle('on', x === b));
  }));
  card.querySelector('[data-tool="eraser"]').addEventListener('click', (ev) => {
    play('tap');
    eraser = true;
    card.querySelectorAll('.wb-c, .wb-t').forEach((x) => x.classList.toggle('on', x === ev.currentTarget));
  });
  card.querySelector('[data-tool="clear"]').addEventListener('click', () => {
    play('puff');
    ctx.clearRect(0, 0, cv.width, cv.height);
    dirty = true;
    strokes = 0;
  });
  let last = null;
  const pos = (ev) => {
    const r = cv.getBoundingClientRect();
    return [((ev.clientX - r.left) / r.width) * cv.width, ((ev.clientY - r.top) / r.height) * cv.height];
  };
  cv.addEventListener('pointerdown', (ev) => {
    try { cv.setPointerCapture(ev.pointerId); } catch { /* */ }
    last = pos(ev);
    ctx.globalCompositeOperation = eraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = eraser ? 40 : 11;
    ctx.beginPath();
    ctx.arc(last[0], last[1], ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    dirty = true;
    if (!eraser) strokes++;
  });
  cv.addEventListener('pointermove', (ev) => {
    if (!last) return;
    const pt = pos(ev);
    ctx.beginPath();
    ctx.moveTo(last[0], last[1]);
    ctx.lineTo(pt[0], pt[1]);
    ctx.stroke();
    last = pt;
  });
  const end = () => { last = null; };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);
  $('#wb-done').addEventListener('click', () => { play('tap'); closeModal('ok'); });
  await p;
  if (!dirty) return;
  if (strokes > 0) {
    const sm = document.createElement('canvas');
    sm.width = 360;
    sm.height = 240;
    sm.getContext('2d').drawImage(cv, 0, 0, sm.width, sm.height);
    state.board = { key: k, img: sm.toDataURL('image/png') };
    save();
    renderBoard();
    bumpStat('drawings');
    if (player) {
      player.doAct('jump');
      const hc = headClient();
      burst(hc.x, hc.y, ['🎨', '🖍️', '⭐'], 10);
    }
  } else {
    state.board = null;
    save();
    renderBoard();
  }
}

// ---- quadro de viagens da mãe ----
function onLandmark(el) {
  const pl = PLACES.find((x) => x.id === el.dataset.place);
  if (!pl) return;
  play(pl.sfx);
  el.classList.remove('pop');
  void el.getBoundingClientRect();
  el.classList.add('pop');
  toast(`${pl.icon} <b>${pl.name}</b>: ${pl.fact}`, 5200);
  speak(`${pl.name}! ${pl.fact}`, 'elf2');
  if (player && player.mode !== 'act') player.face(clientToSvg(el.getBoundingClientRect().left, 0).x - player.x);
}

// ---- guias de viagem + futon = cartão-postal ----
function givePostcard(pl) {
  const isNew = !state.postcards[pl.id];
  state.postcards[pl.id] = true;
  save();
  play(isNew ? 'reward' : 'page');
  speak(pl.fact, 'elf2');
  openModal(`<div class="postcard"><div class="pc-stamp">${pl.icon}</div><div><h2>Cartão-postal ${pl.de}!</h2><p>${pl.fact}</p>
    ${isNew ? `<p class="small">Novo adesivo para as suas fotos: <span class="emoji-big">${pl.icon}</span></p>` : ''}
    <p class="small">Cartões-postais: ${PLACES.filter((x) => state.postcards[x.id]).length}/${PLACES.length}</p>
    <button class="big-btn red" data-answer="ok">Oba!</button></div></div>`, 'paper');
  checkMedals();
}

function futonRead(spot, place) {
  const pl = place || PLACES[Math.floor(Math.random() * PLACES.length)];
  const prev = player.held;
  player.hold({ id: '_book', kind: 'book', name: 'Guia' }, objArt({ art: 'book' }));
  play('page');
  player.doAct('futonRead', {
    at: spot.seat, s: 0.86, z: spot.z, stand: spot.stand,
    onEnd: () => { if (player && player.held && player.held.id === '_book') player.hold(prev, prev ? objArt(prev) : ''); },
    then: () => givePostcard(pl),
  });
}

async function openGuides(spot) {
  const a = await openModal(`<div class="guides"><h2>📚 Qual guia de viagem você quer ler?</h2>
    <div class="gd-grid">${PLACES.map((pl) => `<button class="gd" data-answer="${pl.id}"><span>${pl.icon}</span><b>${pl.name}</b>${state.postcards[pl.id] ? '<small>✓ já tenho</small>' : '<small>novo cartão!</small>'}</button>`).join('')}</div>
    <button class="big-btn grey" data-answer="no">Agora não</button></div>`, 'wide');
  const pl = PLACES.find((x) => x.id === a);
  if (!pl || !player) return;
  playerTo(spot, () => futonRead(spot, pl));
}

// ---- cadeiras de escritório: sentar, deslizar, videochamada e digitar ----
const CALL_LINES = [
  'Oi, {nome}! Aqui é a Charllotte, ao vivo do Polo Norte! ❄️',
  'As renas mandaram um beijo para você! 🦌',
  'O Papai Noel está conferindo a lista... e você está nela! 🎅',
  'Hoje eu ajudei a embrulhar cem presentes! 🎁',
  'Aqui está nevando muito! E aí na sua casa?',
  'Os duendes estão fazendo biscoitos. Que cheirinho! 🍪',
  'A rena caçula mandou um oi especial para você, {nome}! 🦌',
  'A Mamãe Noel fez chocolate quente para todo mundo! ☕',
  'Hoje eu aprendi a andar de trenó sozinha! 🛷',
  'Os duendes perguntaram de você. Eu disse que você é um amor! 💛',
];

function videoCall() {
  const mon = svg.querySelector('[data-toy="monitorA"]');
  if (!mon) return () => {};
  const mini = mon.querySelector('.mini-ch');
  if (mini) mini.innerHTML = charllotte({ arms: 'wave', legs: 'none', eyes: 'happy', mouth: 'open', acc: G.acc });
  mon.classList.add('calling');
  play('jingle');
  setTimeout(() => { if (mon.classList.contains('calling')) playSong('hark', { gain: 0.06 }); }, 400);
  let msg = CALL_LINES[Math.floor(Math.random() * CALL_LINES.length)].replace('{nome}', nome());
  const waiting = !G.found && (performance.now() - (G.t0 || 0) > 90000 || G.hint >= 1);
  if (waiting) msg += ` Psiu... hoje eu estou ${ROOMS[G.h.room].prep}! 🤫`;
  // janelinha de vídeo bem grande (o monitor fica atrás dela)
  document.querySelectorAll('.vcall').forEach((x) => x.remove());
  const win = document.createElement('div');
  win.className = 'vcall';
  win.innerHTML = `<div class="vc-top"><span class="vc-rec"></span> AO VIVO do Polo Norte</div>
    <div class="vc-cam"><svg viewBox="-72 -178 144 150" aria-hidden="true">${charllotte({ arms: 'wave', legs: 'none', eyes: 'happy', mouth: 'open', acc: G.acc })}</svg></div>
    <p>${esc(msg)}</p>`;
  stage.appendChild(win);
  setTimeout(() => { if (mon.classList.contains('calling')) speak(msg); }, 900);
  return () => { mon.classList.remove('calling'); win.classList.add('bye'); setTimeout(() => win.remove(), 400); stopSong(); };
}

function chairActs(spot, name) {
  const room = svg.querySelector(`[data-room="${spot.room}"]`);
  const chairName = spot.chair || spot.key.split('@')[0];
  const statik = room.querySelector(`[data-toy="${chairName}"]`);
  if (statik) statik.setAttribute('visibility', 'hidden');
  const back = addOverlay('chairBack', spot.room, spot.z - 1);
  const front = addOverlay('chairFront', spot.room, spot.z + 1);
  const move = (x, y) => {
    const tr = `translate(${x.toFixed(1)} ${y.toFixed(1)})`;
    back.setAttribute('transform', tr);
    front.setAttribute('transform', tr);
  };
  move(spot.seat[0], spot.seat[1]);
  const off = spot.room * RW;
  let update = null;
  let stop = () => {};
  if (name === 'chairRide') {
    // desliza uns metros, girando!
    const x0 = spot.seat[0];
    const y0 = spot.seat[1];
    const dir = x0 - off > RW / 2 ? -1 : 1;
    const x1 = Math.max(off + 130, Math.min(off + RW - 130, x0 + dir * (240 + Math.random() * 130)));
    const y1 = y0 + 50 + Math.random() * 40;
    play('whoosh');
    update = (t, act) => {
      const k = Math.min(1, t / 1.7);
      const q = 1 - (1 - k) * (1 - k);
      act.at = [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q];
      act.z = act.at[1] + 60;
      back.__y = act.z - 1;
      front.__y = act.z + 1;
      move(act.at[0], act.at[1]);
      act.stand = [act.at[0], clampGround(act.at[1] + 70)];
    };
  } else if (name === 'call') {
    stop = videoCall();
  } else if (name === 'type') {
    const mon = svg.querySelector('[data-toy="monitorB"]');
    if (mon) mon.classList.add('typing');
    for (let i = 0; i < 28; i++) setTimeout(() => { if (player && player.act === 'type') play('click'); }, 200 + i * 190);
    stop = () => { if (mon) mon.classList.remove('typing'); };
  }
  player.doAct(name, {
    at: [...spot.seat], s: 0.86, z: spot.z, stand: spot.stand, update,
    onEnd: () => { back.remove(); front.remove(); if (statik) statik.removeAttribute('visibility'); stop(); },
    then: () => {
      const hc = headClient();
      if (name === 'type') floatLabel('Trabalho feito! 💼', hc.x, hc.y);
      if (name === 'call') floatLabel('Tchau, Charllotte! 👋', hc.x, hc.y);
    },
  });
  if (name === 'chairRide') setTimeout(() => { if (player && player.act === 'chairRide') { const hc = headClient(); floatLabel('Wiiiii!', hc.x, hc.y); } }, 300);
}

// ---- ioga, fone de ouvido, Ossinho ----
function yoga() {
  const mat = addOverlay('yogaMat', OFFICE, player.y - 4);
  mat.setAttribute('transform', `translate(${player.x.toFixed(1)} ${(player.y - 10).toFixed(1)})`);
  playSong('silent', { gain: 0.08 });
  player.doAct('yoga', {
    dur: 12,
    onEnd: () => { mat.remove(); stopSong(); },
    then: () => { const hc = headClient(); floatLabel('Namastê! 🧘‍♀️', hc.x, hc.y); },
  });
}

function renderPhonesHook() {
  const hook = svg.querySelector('.phones-hook');
  if (hook) hook.setAttribute('visibility', myLook().head === 'fone' ? 'hidden' : 'visible');
}

function phones() {
  const first = !state.unlocks.fone;
  state.unlocks.fone = true;
  state.avatar = { ...myLook(), head: 'fone' };
  save();
  player.setLook(myLook());
  renderPhonesHook();
  heroSVG();
  play('pop');
  const hc = headClient();
  floatLabel(first ? '🎧 Fone novo no provador!' : '🎧 Música!', hc.x, hc.y);
  const secs = playSong('godrest');
  player.doAct('dance', { dur: Math.min(secs, 14) });
}

const OSS_TEASE = [
  'Psiu... um dia você vai me visitar na Vila das Abóboras!',
  'Hohoho! Aqui eu sou só uma cabecinha... mas lá na Vila eu tenho corpo inteiro!',
  'Junte chaves douradas... muitas chaves douradas! 🎃',
  'Lá na Vila das Abóboras, até as abóboras usam gorro de Papai Noel!',
];
function onOssBust(el) {
  boing(el);
  play('bones');
  const line = roomOpen(7) ? 'Vem me visitar na Vila das Abóboras! Estou com saudade!' : OSS_TEASE[Math.floor(Math.random() * OSS_TEASE.length)];
  speechAt(`Ossinho: ${line}`, offX(808), 88, 14);
  speak(line, 'oss');
}

// pistas no chão: depois do Dia 3 só aparecem quando ela pede dica
function showTrail() {
  if (!G.trail) return;
  const t = svg.querySelector(`[data-trail="${G.h.room}"]`);
  if (t && !t.innerHTML) t.innerHTML = G.trail;
}

// ---------------- CASA DE PRAIA ----------------
beach = initBeach({
  svg, state, save, get G() { return G; }, player: () => player, cats: () => cats, play, playSong, stopSong, floatLabel, burst, toast, openModal,
  svgToClient, clientToSvg, speechAt, bumpStat, actorsLayer, depthSort, headClient, keyOf, avatarSVG, look: myLook, setNight, clampGround,
  addOverlaySVG, releaseCats, perched: (id) => G.perched.push(id), dropHeld, catNap,
});
acts = initActs({
  svg, state, save, get G() { return G; }, player: () => player, cats: () => cats, play, playSong, stopSong, floatLabel, burst, toast, openModal, closeModal,
  svgToClient, clientToSvg, speechAt, speak, stopSpeaking, bumpStat, actorsLayer, depthSort, headClient, keyOf, nome, clampGround, addOverlaySVG, dropHeld,
  myLook, readAloud: () => state.readAloud !== false, roomBounds: () => [roomMinX(), roomMaxX()],
  setLook: (look) => { state.avatar = look; save(); if (player) player.setLook(normalizeLook(look)); },
});
lucia = initLucia({
  svg, state, save, get G() { return G; }, player: () => player, play, playSong, stopSong, floatLabel, burst, toast, speechAt, svgToClient, clientToSvg,
  actorsLayer, headClient, checkMedals, bumpStat, closeBubble, bubbleAt, openCloset, openModal, addOverlaySVG, isNew, markNew,
  giftFor: (who) => giftIndexFor(who) >= 0, deliverGift: (who) => deliverGift(who),
  flash: () => { const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); },
  goSpot: (name, room) => { const s = spotFor(name, room); if (s) goSpot(s); },
  elevator: (to) => elevatorWalk(to),
  sing: (id) => acts && acts.sing(id),
});
// v5.24: a carteira da barraca de chá (o progresso antigo não tem nada disso: tudo começa vazio)
function teaBank() {
  const b = state.barraca;
  if (!Number.isFinite(b.coins)) b.coins = 0;
  if (!Array.isArray(b.own)) b.own = [];
  if (!b.deco || typeof b.deco !== 'object') b.deco = {};
  return b;
}
// v5.24: o Papai Noel passa na barraca de 20 a 24/12, até ser servido naquele dia (?debug&noel força a visita)
const noelKey = () => `${natalYear()}-${daysToEve()}`;
function noelDue() {
  if (DEBUG && params.has('noel')) return true;
  const d = daysToEve();
  return d >= 1 && d <= 5 && teaBank().noelDay !== noelKey();
}
// a família da Lúcia passa na barraca depois que ela já foi lá (de bike)
const luciaMet = () => devAll() || !!state.lucia || (state.stats.bikeTrips || 0) > 0 || state.where === 'lucia';
silvana = initSilvana({
  svg, state, save, get G() { return G; }, player: () => player, play, playSong, stopSong, floatLabel, burst, toast, speechAt, svgToClient, clientToSvg,
  actorsLayer, depthSort, headClient, checkMedals, closeBubble, bubbleAt, isNew, markNew, bumpStat, nome, clampGround,
  giftFor: (who) => giftIndexFor(who) >= 0, deliverGift: (who) => deliverGift(who),
  // barraca de chá (v5.10): os pedidos são lidos em voz alta, se estiver ligado
  speak: (t) => { if (state.readAloud !== false) speak(t, 'adult'); }, stopSpeaking,
  quiet: quietTime,
  // vinhetas gravadas pela família (v5.10): a voz toca só se o som do jogo estiver ligado
  vinheta: () => loadVinheta(state), playVin: (v) => { stopSpeaking(); playVinheta(v, state.sound !== false); }, stopVin: stopVinheta,
  // susto do vô (v5.10): só depois da foto do dia, uma vez por dia
  photoAt: () => { const f = state.found[keyOf(G.day)]; return f ? f.t || 1 : 0; },
  dayKey: () => keyOf(G.day),
  // visitas da barraca de chá: uma das gatinhas que vieram junto ou o Ossinho (se a vila já abriu), com o desenho do jogo
  teaGuests: () => [
    ...(cats ? cats.list() : []).map((c) => ({ id: c.id, art: catPortrait(c).replace('<svg ', '<svg x="22" y="26" width="96" height="111" ') })),
    ...(roomOpen(7) ? [{ id: 'ossinho', art: `<svg x="14" y="8" width="112" height="130" viewBox="-125 -415 250 290">${ossinhoSVG()}</svg>` }] : []),
    // v5.20: a Vovó Yaga vem no cardápio de festa, se elas já se conheceram (e os pais não desligaram)
    ...(!state.yagaOff && state.yaga && state.yaga.met ? [{ id: 'yaga', art: `<svg x="10" y="6" width="120" height="132" viewBox="-96 -322 192 211">${yagaSVG('happy')}</svg>` }] : []),
    // v5.24: a Lúcia, o Márcio e a Jéssica (no mesmo tamanho dos retratos da família da vó)
    ...(luciaMet() ? ['lucia', 'marcio', 'jessica'].map((id) => ({ id, art: `<g transform="translate(70 262) scale(.62)">${luciaPortrait(id)}</g>` })) : []),
    // v5.25: o Resmungo vira cliente (pedidos difíceis e nunca fica satisfeito... até o dia 24). Vem duas vezes no sorteio: ele é insistente!
    ...(resmungo && resmungo.known() ? [0, 1].map(() => {
      const good = resmungo.teaGood();
      // .sv-eo / .sv-eh: a barraca troca a cara quando serve (rabugento sempre; feliz só quando ele finalmente gosta)
      return { id: 'resmungo', good, art: `<svg x="8" y="8" width="124" height="138" viewBox="-112 -238 224 248"><g class="sv-eo">${resmungoSVG('grumpy', { tail: false })}</g><g class="sv-eh" display="none">${resmungoSVG(good ? 'happy' : 'grumpy', { tail: false })}</g></svg>` };
    }) : []),
  ],
  // v5.24: lojinha da barraca e o Papai Noel
  teaBank, saveBank: save, teaAll: () => devAll(), noelDue,
  noelServed: () => {
    teaBank().noelDay = noelKey();
    const gift = !state.unlocks.noelMug;
    state.unlocks.noelMug = true;
    save();
    return gift;
  },
  // v5.20: o cardápio de festa abre depois da primeira rodada completa; o avental de barista vem com 10 bebidas de festa
  festaOpen: () => devAll() || (state.stats.teaRounds || 0) >= 1,
  baristaGift: () => {
    if ((state.stats.festaServed || 0) < 10 || state.unlocks.barista) return null;
    state.unlocks.barista = true;
    save();
    return `<svg class="ts-giftav" viewBox="-70 -250 140 260" aria-hidden="true">${avatarSVG({ ...myLook(), neck: 'avental' }, { hit: false })}</svg>`;
  },
});

// ---------------- VILA DAS ABÓBORAS (v5.15) ----------------
vila = initVila({
  svg, get state() { return state; }, save, get G() { return G; }, player: () => player, play, toast, floatLabel, burst, openModal, closeModal,
  svgToClient, speechAt, clearSpeech, closeBubble, bumpStat, checkMedals, rebuildScene, actorsLayer, depthSort, headClient, hideX,
  addOverlay, addOverlaySVG, letterHTML, nome, look: myLook, openTravel, enterVilaRoom, roomOpen,
  speak: (t, kind) => { if (state.readAloud !== false) speak(t, kind); },
  free: freeAll,
  todayKey: () => keyOf(S.today),
  // as 3 aboborinhas de cada lugar do mapa: já achou a Charllotte ali? já achou a chave dourada escondida ali?
  marksOf: (room) => {
    const days = range(daysSoFar());
    const found = days.some((d) => isFound(d) && state.pick[keyOf(d)] && hideoutFor(d).room === room);
    const key = days.some((d) => { const k = keyOf(d); const sp = KEY_SPOTS[state.keySpot[k]]; return !!state.keyFound[k] && !!sp && sp.room === room; });
    return [found, key];
  },
  carvePumpkin: () => acts && acts.carvePumpkin(),
  tapOssinho: () => {
    const o = svg.querySelector(`[data-room="${G.room}"] .ossinho`);
    if (o) { const b = o.getBoundingClientRect(); handleTap(o, b.x + b.width / 2, b.y + b.height / 2); }
  },
  goSpot: (name, room) => { const sp = spotFor(name, room); if (sp) goSpot(sp); },
  // visita do Ossinho na noite de Natal
  goRoom, cats: () => cats, photoToday: () => isFound(S.today), jackHere: () => features().has('jack'), quiet: quietTime,
  ornGifts: () => ornGifts(), // v5.18: o enfeite da casinha da Vovó Yaga também vale na árvore torta
});

// ---------------- VOVÓ YAGA (v5.18) ----------------
yaga = initYaga({
  svg, get state() { return state; }, save, get G() { return G; }, player: () => player, play, toast, floatLabel, burst, openModal, closeModal,
  svgToClient, speechAt, clearSpeech, closeBubble, bumpStat, checkMedals, nome, look: myLook, roomOpen,
  speak: (t, kind) => { if (state.readAloud !== false) speak(t, kind); },
  todayKey: () => keyOf(S.today),
  quiet: quietTime,
  mapOpen: () => !!(vila && vila.mapOpen),
  ossRoom: () => (vila ? vila.ossRoom() : 7),
  openCloset: () => openCloset('eu', { cat: 'acess' }),
});

// ---------------- FÁBRICA DE BRINQUEDOS DO POLO NORTE (v5.23) ----------------
const FAB_WHERE = { casa: 'em casa', praia: 'na Casa de Praia', lucia: 'na casa da Lúcia', silvana: 'na casa da vó Silvana', vila: 'na Vila das Abóboras' };
fabrica = initFabrica({
  svg, get state() { return state; }, save, get G() { return G; }, player: () => player, play, toast, floatLabel, burst, openModal, closeModal,
  svgToClient, clientToSvg, speechAt, closeBubble, bubbleAt, bumpStat, checkMedals, rebuildScene, goRoom, stage, nome, look: myLook, avatarSVG,
  openLetter, letterHTML,
  speak: (t, kind) => { if (state.readAloud !== false) speak(t, kind); },
  // onde a Charllotte espera hoje (só o lugar, nunca o cômodo); vazio se ela já foi achada
  huntWhere: () => (G.found || !G.h ? '' : FAB_WHERE[locOf(G.h.room)] || ''),
  // as últimas fotos do álbum (da Charllotte) pregadas na mesa dela
  polaroids: async (n, cache) => {
    const out = [];
    for (const d of range(daysSoFar()).filter(isFound).slice(-n).reverse()) {
      const k = keyOf(d);
      if (!cache.has(k)) { const b = await getPhoto(k); cache.set(k, b ? URL.createObjectURL(b) : null); }
      if (cache.get(k)) out.push(cache.get(k));
    }
    return out;
  },
});

// ---------------- NOITE DE NATAL (v5.12) ----------------
// a data de teste: ?natal=d23|d24|n24|m25 (com ?debug ou no modo dev)
if ((DEBUG || DEV_MODE) && CLOCKS[params.get('natal')]) setClock(params.get('natal'));
natal = initNatal({
  get state() { return state; }, save, play, toast, nome, svg, stage, RW, get G() { return G; },
  quiet: quietTime, photoToday: () => isFound(S.today), jackHere: () => features().has('jack'),
  vilaOpen: () => roomOpen(7),
  svgToClient, clientToSvg, burst, floatLabel, playerNear, player: () => player, look: myLook,
  speak: (t, kind) => { if (state.readAloud !== false) speak(t, kind); },
  bumpStat, openLetter, letterHTML,
  setTreeTop: (id) => {
    state.tree = { ...JSON.parse(JSON.stringify(state.tree || DEFAULT_TREE)), top: id };
    refreshXmas();
  },
  // depois de trocar a data no modo dev: monta a cena de novo (ou a tela inicial)
  refresh: () => {
    if (!$('#game').classList.contains('hidden')) { natal.stop(); rebuildScene(); natal.start(); } else if (!$('#home').classList.contains('hidden')) renderHome();
  },
});

// ---------------- CONTAGEM PARA O NATAL (v5.23) ----------------
// corrente de papel na tela inicial e casinha das portinhas na sala, de 17 a 24/12 (o modo dev usa os relógios do Natal)
contagem = initContagem({
  get state() { return state; }, save, play, toast, nome, svg, RW, get G() { return G; },
  openModal, openLetter, letterHTML, playerNear, renderHome,
});

// ---------------- RESMUNGO (v5.25) ----------------
resmungo = initResmungo({
  svg, get state() { return state; }, save, get G() { return G; }, player: () => player, play, toast, floatLabel, burst, openModal,
  svgToClient, speechAt, closeBubble, bubbleAt, bumpStat, headClient, nome, letterHTML, hideX,
  speak: (t, kind) => { if (state.readAloud !== false) speak(t, kind); },
  quiet: quietTime,
  dayKey: () => keyOf(S.today),
  giftName: (i) => giftTo(((state.gifts || [])[i] || {}).to).name,
  ossRoom: () => (vila ? vila.ossRoom() : 7),
  ossAt: (room) => OSS_AT[room] || null,
  ossBusy: () => !!(vila && (vila.lessonReady() || vila.reqWaiting())) || giftIndexFor('ossinho') >= 0,
  devBike: () => travelTo(G.loc === 'lucia' ? 'casa' : 'lucia'),
  esteira: () => (fabrica ? fabrica.esteira : null), // v5.29: a travessura da esteira travada
});
// v5.27: o Resmungo na Fábrica (a cartinha perdida no tubo do Correio, a caverna na janela da Expedição, um dos 3 erros e o brinquedo do dia 24 no quadro)
if (fabrica && resmungo) {
  resmungo.setLetterSpot({ loc: 'fabrica', room: LOCATIONS.fabrica.first, x: 980, y: 146 });
  fabrica.plug(resmungo.fabricaPlug());
}

// a rádio e o fantasma (v5.10) nunca entram na hora de achar a Charllotte nem na hora da foto
function quietTime() {
  if (G.camera || G.busy || (vila && vila.visiting)) return true;
  if (G.foundAt && Date.now() - G.foundAt < 9000) return true;
  return !!document.querySelector('.trip:not(.bye), #modal.show, .decor-mode');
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
  const minX = LOC().first * RW;
  const cx = Math.max(minX + half - 20, Math.min(maxX - half + 20, v.x + v.w / 2));
  const cy = Math.max(half - 40, Math.min(RH - half + 30, v.y + v.h / 2));
  return { x: cx - v.w / 2, y: cy - v.h / 2, w: v.w, h: v.h };
}

function enterCamera() {
  play('click');
  clearSpeech();
  closeBubble();
  const fa = freeArea();
  const sr = stage.getBoundingClientRect();
  const mid = clientToSvg(sr.left + (fa.x0 + fa.x1) / 2, sr.top + fa.H / 2);
  G.camera = true;
  if (resmungo) resmungo.camera(true);
  $('#game').classList.add('camera-mode');
  $('#btn-back').textContent = '✖';
  camBtn();
  const vf = vfSize();
  const el = $('#viewfinder');
  el.style.width = `${vf}px`;
  el.style.height = `${vf}px`;
  animateVB(camView(mid.x, mid.y), 450);
}

function exitCamera() {
  G.camera = false;
  if (resmungo) resmungo.camera(false);
  $('#game').classList.remove('camera-mode');
  $('#btn-back').textContent = '🏠';
  const cx = vb.x + vb.w / 2;
  G.room = Math.max(LOC().first, Math.min(maxOpenRoom(), Math.floor(cx / RW)));
  goRoom(G.room);
  camBtn();
}

// v5.15.1: o botão grande "Tirar a foto!" (meio de baixo) é só para a primeira foto do dia. Com a foto já no álbum,
// "Tirar outra foto" vira o botãozinho 📸 da coluna da esquerda, no lugar da 💡, para não tampar o que está no chão
function camBtn() {
  const shot = G.found && !!G.shot;
  $('#btn-camera').classList.toggle('hidden', !G.found || shot || G.camera);
  $('#btn-recam').classList.toggle('hidden', !shot || !!G.camera);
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
    if (keep !== 'swap') { G.shot = true; exitCamera(); if (resmungo) resmungo.afterPhoto(); return; }
  }
  await putPhoto(k, blob);
  state.jackPhotos = state.jackPhotos.filter((x) => x !== k);
  if (G.jackInPhoto) state.jackPhotos.push(k);
  const before = totalKeys();
  state.found[k] = { stars: Math.max(stars, prev ? prev.stars : 0), t: Date.now() };
  G.shot = true;
  save();
  const gained = afterKeys(before);
  play('sparkle');
  exitCamera();
  $('#btn-camera').classList.remove('pop');
  if (natal) natal.onPhoto();
  if (vila) vila.maybeVisit(3000);
  if (resmungo) resmungo.afterPhoto(); // v5.29: a Charllotte dá as estrelinhas mágicas (espera as janelas fecharem)
  if (goodbyeDay(G.day)) {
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
  if (next === 'phone') { downloadPhoto(blob, G.day); toast('Foto salva nos Downloads do celular! 📲'); }
  // a missão secreta do dia aparece uma vez, logo depois da primeira foto guardada
  if (missionOpen(G.day) && !(state.missionSeen || {})[k]) await showMission(G.day, true);
  if (next === 'album') renderAlbum();
  else setTimeout(() => { if (!G.camera && $('#modal').classList.contains('hidden') && !$('#game').classList.contains('hidden')) medalNudge(); }, 2200);
}

// ---------------- missões do mundo real (v5.7) ----------------
const missionsOn = () => !state.missionsOff;
const missionDone = (d) => !!(state.missions && state.missions[keyOf(d)]);
// v5.23: a missão do dia d: a que ela já cumpriu (pelo id salvo) ou a do dia; de 17 a 24/12 de verdade, uma missão de Natal
// (hoje segue o relógio do Natal, que o modo dev troca; os outros dias, a data daquele dia da aventura)
function missionOf(d) {
  const done = state.missions && state.missions[keyOf(d)];
  const m = done && missionById(done.id);
  if (m) return m;
  return missionFor(d, d === S.today ? ctDate() : dateOfDay(state.startDate || isoOf(effDay()), d));
}
// só a missão de hoje, e só depois de achar a Charllotte
const missionOpen = (d) => missionsOn() && d === S.today && !!state.stk[keyOf(d)] && !missionDone(d);
function updateMissionBtn() {
  const b = $('#btn-mission');
  if (b) b.classList.toggle('hidden', !(G.day === S.today && missionsOn() && state.stk[keyOf(G.day)] && (!missionDone(G.day) || !(state.misPhotos || {})[keyOf(G.day)])));
  if (b) b.classList.toggle('done', missionDone(G.day));
  const hb = $('#btn-home-mission');
  if (hb) hb.classList.toggle('hidden', !missionOpen(S.today));
}
async function showMission(d, fresh = false) {
  const m = missionOf(d);
  const k = keyOf(d);
  if (!(state.missionSeen || {})[k]) { state.missionSeen = { ...(state.missionSeen || {}), [k]: true }; save(); }
  play('page');
  const done = missionDone(d);
  const hasPhoto = !!(state.misPhotos || {})[k];
  const a = await openLetter(letterHTML({
    title: `${m.xmas ? '🎄 Missão de Natal' : '🎯 Missão secreta'} · ${dayTitle(d)}`,
    greet: fresh ? `Psiu, ${nome()}! Antes de eu ir...` : `Oi, ${nome()}!`,
    body: `<div class="mission-box"><span class="mission-icon">${m.icon}</span><p><b>${esc(m.text)}</b></p></div>
      <p class="small">${done ? `Você já cumpriu essa missão! ${m.sticker} Obrigada, elfa ajudante!` : `${m.xmas ? 'É um preparativo de Natal para fazer com a família, fora da tela.' : 'É uma missão do mundo de verdade, fora da tela.'} Quando terminar, toque em <b>Missão cumprida!</b> e ganhe o adesivo ${m.sticker} para as fotos.`}</p>`,
    button: done ? 'Fechar' : '✅ Missão cumprida!',
    extra: done ? `<div class="row mission-btns"><button class="big-btn blue" data-answer="photo">📷 ${hasPhoto ? 'Trocar a foto da missão' : 'Foto da missão'}</button></div>`
      : '<div class="row mission-btns"><button class="big-btn grey" data-answer="later">⏰ Vou fazer depois</button></div>',
  }));
  if (a === 'ok' && !done) await completeMission(d);
  else if (a === 'photo') await realPhotoFlow(d, 'mis');
  else if (a === 'later') toast('🎯 Quando terminar, toque no 🎯 para contar!', 2600);
  updateMissionBtn();
}
async function completeMission(d) {
  const m = missionOf(d);
  state.missions = { ...(state.missions || {}), [keyOf(d)]: { id: m.id, t: Date.now() } };
  save();
  const spNew = DECOR_SPECIALS[Object.keys(state.missions).length - 1];
  play('reward');
  vibrate([30, 50, 30]);
  if (player && $('#game').offsetParent) { const hc = headClient(); burst(hc.x, hc.y, [m.sticker, '⭐', '🎉', '💖'], 16); }
  checkMedals();
  const a = await openModal(`<div class="hint-card"><div class="hint-icon">${m.sticker}</div><div><h2>Missão cumprida!</h2>
    <p>Você é uma elfa ajudante de verdade! Ganhou o adesivo <span class="emoji-big">${m.sticker}</span> para decorar as fotos.</p>
    ${spNew ? `<p>E um enfeite especial para o 🎨 modo decorar: <span class="emoji-big">${spNew.icon}</span></p>` : ''}
    <p class="small">Quer guardar uma foto da missão no álbum?</p>
    <div class="row"><button class="big-btn grey" data-answer="no">Agora não</button><button class="big-btn blue" data-answer="photo">📷 Tirar foto</button></div></div></div>`);
  if (a === 'photo') await realPhotoFlow(d, 'mis');
}

// ---------------- fotos de verdade (v5.7): câmera ou galeria do celular, guardadas só aqui ----------------
// kind: 'real' = a Charllotte de verdade do dia; 'mis' = a foto da missão
const REAL_KIND = {
  real: { field: 'realPhotos', icon: '📷', label: 'Charllotte de verdade', caption: () => 'A Charllotte de verdade! 💖' },
  mis: { field: 'misPhotos', icon: '🎯', label: 'Foto da missão', caption: (d) => `Missão cumprida! ${missionOf(d).sticker}` },
};
const realKey = (kind, d) => `${kind}-${keyOf(d)}`;
const hasReal = (kind, d) => !!(state[REAL_KIND[kind].field] || {})[keyOf(d)];

function pickImageFile() {
  return new Promise((resolve) => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', () => { resolve((inp.files && inp.files[0]) || null); inp.remove(); });
    inp.addEventListener('cancel', () => { resolve(null); inp.remove(); });
    inp.click();
  });
}

// recorta o meio da foto num quadrado (o tamanho da foto da polaroid)
async function fileToSquare(file, size = 880) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    cv.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
    return cv;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function realPhotoFlow(d, kind = 'real') {
  const K = REAL_KIND[kind];
  const file = await pickImageFile();
  if (!file) return false;
  let cv;
  try { cv = await fileToSquare(file); } catch { toast('😢 Não deu para abrir essa foto.'); return false; }
  const prevURL = G.photoURL;
  G.photoURL = cv.toDataURL('image/jpeg', 0.85);
  let stickers = [];
  let first = true;
  try {
    for (;;) {
      const blob = await composePolaroid(cv, { title: `${K.icon} ${dayTitle(d)} · ${dayDate(d)}`, caption: K.caption(d), stars: null, stickers });
      const url = URL.createObjectURL(blob);
      const a = await openModal(`<div class="result">
        <img class="polaroid ${first ? 'develop' : ''}" src="${url}" alt="${K.label}"/>
        <div class="result-side">
          <p class="result-msg">${K.icon} ${K.label}!</p>
          <div class="col">
            <button class="big-btn blue" data-answer="decorate">🎨 Decorar com adesivos</button>
            <div class="row"><button class="big-btn grey" data-answer="cancel">Cancelar</button><button class="big-btn red" data-answer="save">Guardar no álbum</button></div>
          </div>
        </div></div>`, 'result-card');
      first = false;
      URL.revokeObjectURL(url);
      if (a === 'decorate') { const res = await stickerEditor(stickers); if (res) stickers = res; continue; }
      if (a !== 'save') return false;
      await putPhoto(realKey(kind, d), blob);
      state[K.field] = { ...(state[K.field] || {}), [keyOf(d)]: Date.now() };
      save();
      play('sparkle');
      toast(`${K.icon} ${K.label} guardada no álbum!`, 2600);
      updateMissionBtn();
      return true;
    }
  } finally {
    G.photoURL = prevURL;
  }
}

// ver uma foto de verdade guardada (salvar, enviar, trocar ou apagar)
async function viewReal(kind, d) {
  const K = REAL_KIND[kind];
  const blob = await getPhoto(realKey(kind, d));
  if (!blob) { toast('Essa foto sumiu deste celular 😢'); return; }
  const url = URL.createObjectURL(blob);
  const share = canShareFiles();
  const a = await openModal(`<div class="result">
    <img class="polaroid" src="${url}" alt="${K.label}"/>
    <div class="result-side"><div class="col">
      <button class="big-btn green" data-answer="phone">💾 Salvar no celular</button>
      ${share ? '<button class="big-btn blue" data-answer="share">📤 Enviar para a família</button>' : ''}
      <div class="row"><button class="big-btn grey" data-answer="swap">📷 Trocar</button><button class="big-btn grey" data-answer="del">🗑️ Apagar</button></div>
      <button class="big-btn red" data-answer="close">Fechar</button>
    </div></div></div>`, 'result-card');
  URL.revokeObjectURL(url);
  if (a === 'phone') { downloadPhoto(blob, d); toast('Foto salva nos Downloads do celular! 📲'); }
  if (a === 'share') sharePhoto(blob, d);
  if (a === 'swap' && await realPhotoFlow(d, kind)) renderAlbum();
  if (a === 'del' && confirm('Apagar esta foto do álbum?')) {
    await delPhoto(realKey(kind, d));
    const f = { ...(state[K.field] || {}) };
    delete f[keyOf(d)];
    state[K.field] = f;
    save();
    renderAlbum();
  }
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
$('#btn-recam').addEventListener('click', enterCamera);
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
    // foto de verdade do dia: uma polaroid pequenininha no cantinho (toque nela para ver)
    const real = ['real', 'mis'].find((kind) => hasReal(kind, d));
    return `<button class="album-card ${cls} ${isToday ? 'today' : ''}" data-day="${d}">
      <span class="ac-date">${dayTitle(d)}</span>
      <span class="ac-body">${f ? '<img alt=""/>' : av ? '<span class="ac-q">?</span>' : '<span class="ac-lock">🔒</span>'}</span>
      ${f ? `<span class="ac-stars">${'★'.repeat(state.found[keyOf(d)].stars)}</span>` : av ? '<span class="ac-tag">Procurar</span>' : ''}
      ${real ? `<span class="ac-real" data-real="${real}" data-rday="${d}"><img alt=""/>${hasReal('real', d) && hasReal('mis', d) ? '<em>🎯</em>' : ''}</span>` : ''}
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
  $('#album-footer').innerHTML = `<button class="big-btn blue" id="btn-album-real">📷 ${hasReal('real', S.today) ? 'Trocar a de verdade' : 'Charllotte de verdade'}</button>` +
    (foundCount() ? '<button class="big-btn green" id="btn-album-all">💾 Baixar o álbum completo</button>' : '') +
    (range(daysSoFar()).some((d) => isFound(d) && goodbyeDay(d)) ? '<button class="big-btn red" id="btn-goodbye">💌 Ler a carta de Natal</button>' : '');
  $('#btn-album-real').addEventListener('click', async () => { play('tap'); if (await realPhotoFlow(S.today, 'real')) renderAlbum(); });
  const all = $('#btn-album-all');
  if (all) all.addEventListener('click', () => { play('tap'); downloadAlbum(); });
  const gb = $('#btn-goodbye');
  if (gb) gb.addEventListener('click', () => showGoodbye());
  grid.querySelectorAll('.album-card').forEach((b) => b.addEventListener('click', (ev) => {
    const rl = ev.target.closest('.ac-real');
    if (rl) { play('tap'); viewReal(rl.dataset.real, +rl.dataset.rday); return; }
    onAlbumCard(+b.dataset.day);
  }));
  show('album');
  for (let d = 0; d < daysSoFar(); d++) {
    if (isFound(d)) {
      const blob = await getPhoto(keyOf(d));
      const imgs = grid.querySelectorAll(`[data-day="${d}"] .ac-body img`);
      if (blob && imgs.length) {
        const u = URL.createObjectURL(blob);
        albumUrls.push(u);
        imgs.forEach((img) => { img.src = u; });
      }
    }
    const rl = grid.querySelector(`.ac-real[data-rday="${d}"]`);
    if (rl) {
      const blob = await getPhoto(realKey(rl.dataset.real, d));
      if (blob) {
        const u = URL.createObjectURL(blob);
        albumUrls.push(u);
        rl.querySelector('img').src = u;
      }
    }
  }
}

// junta todas as polaroids numa imagem só (uma por 30 fotos) e baixa no celular
async function downloadAlbum() {
  // as fotos do jogo e, logo depois de cada uma, as fotos de verdade daquele dia
  const days = [];
  range(daysSoFar()).forEach((d) => {
    if (isFound(d)) days.push(keyOf(d));
    ['real', 'mis'].forEach((kind) => { if (hasReal(kind, d)) days.push(realKey(kind, d)); });
  });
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
      const blob = await getPhoto(chunk[i]);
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
  const reals = ['real', 'mis'].filter((kind) => hasReal(kind, d));
  const p = openModal(`<div class="result">
    <img class="polaroid" src="${url}" alt="Foto"/>
    <div class="result-side">
      ${reals.length ? `<div class="real-row">${reals.map((kind) => `<button class="real-th" data-answer="view:${kind}"><img data-rk="${kind}" alt=""/><small>${REAL_KIND[kind].icon} ${kind === 'real' ? 'De verdade' : 'Missão'}</small></button>`).join('')}</div>` : ''}
      <div class="col">
      <div class="row"><button class="big-btn green" data-answer="phone">💾 Salvar</button>${share ? '<button class="big-btn blue" data-answer="share">📤 Enviar</button>' : ''}</div>
      <button class="big-btn blue" data-answer="addreal">📷 ${hasReal('real', d) ? 'Trocar a foto de verdade' : 'Foto da Charllotte de verdade'}</button>
      <div class="row"><button class="big-btn grey" data-answer="again">🔍 Procurar de novo</button><button class="big-btn red" data-answer="close">Fechar</button></div>
    </div></div></div>`, 'result-card');
  const thumbs = [];
  for (const kind of reals) {
    const b = await getPhoto(realKey(kind, d));
    const img = document.querySelector(`#modal-card img[data-rk="${kind}"]`);
    if (b && img) { const u = URL.createObjectURL(b); thumbs.push(u); img.src = u; }
  }
  const a = await p;
  URL.revokeObjectURL(url);
  thumbs.forEach((u) => URL.revokeObjectURL(u));
  if (a === 'phone') { downloadPhoto(blob, d); toast('Foto salva nos Downloads do celular! 📲'); }
  if (a === 'share') sharePhoto(blob, d);
  if (a === 'again') startDay(d);
  if (a === 'addreal' && await realPhotoFlow(d, 'real')) renderAlbum();
  if (a && a.startsWith('view:')) viewReal(a.slice(5), d);
}

$('#btn-album-back').addEventListener('click', () => { play('tap'); renderHome(); });

// ---------------- início ----------------
function heroSVG() {
  const av = state.avatarMade ? `<svg class="hero-av" viewBox="-80 -262 160 272" aria-label="Você">${avatarPortrait(myLook())}</svg>` : '';
  $('#home-hero').innerHTML = `${av}<svg class="hero-ch" viewBox="-80 -190 160 284" aria-label="Charllotte">${charllotte({ arms: 'wave', legs: 'dangle', mouth: 'open', acc: accFor(S.today) })}</svg>`;
  $('#home-hero').classList.toggle('duo', !!av);
}
$('#btn-wardrobe').addEventListener('click', () => { play('tap'); openCloset('eu'); });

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

// 🛠️ modo dev (Área dos pais ou ?dev): painel de atalhos para testar lugares, viagens, dias e a caça
if (DEV_MODE) {
  initDev({
    G, get state() { return state; }, save, play, toast, enterGame, isFound, travelTo, goRoom, handleTap, completeMission, missionDone, updateMissionBtn,
    updateKeysChip, totalKeys, checkMedals, exitDev, player: () => player, today: () => S.today, totalDays: daysSoFar, dayTitle,
    silvana: () => silvana,
    vila: () => vila, yaga: () => yaga, enterVilaRoom,
    fabrica: () => fabrica,
    natal: () => natal, contagem: () => contagem, natalClocks: CLOCKS, natalDay: (d) => (dayOnDate(d, 11, 24) ? '🌙' : dayOnDate(d, 11, 25) ? '🎄' : ''),
    snowFlow, pineFlow, birdVisit, birdSpots: () => pineBirdSpots(state.pine).length,
    resmungo: () => resmungo,
  });
}

if (DEBUG) window.__dbg = { G, state, get player() { return player; }, get cats() { return cats; }, get beach() { return beach; }, get acts() { return acts; }, get lucia() { return lucia; }, get silvana() { return silvana; }, get natal() { return natal; }, get contagem() { return contagem; }, get vila() { return vila; }, get yaga() { return yaga; }, get resmungo() { return resmungo; }, get fabrica() { return fabrica; }, enterVilaRoom, setClock, OBJ, spotFor, startSpot, goRoom, useHeld, pickUp, openCloset, handleTap, svgToClient, travelTo, openMedals, checkMedals, medalNudge, toast, pinballFlow, snowFlow, pineFlow, birdVisit, refreshYard, snowAlive };
// v5.11: a ontologia avisa no console se algum lugar ou gata do código ficou sem verbete
if (DEBUG) conferirOntologia({ lugares: Object.keys(LOCATIONS), personagens: CATS.map((k) => k.id) });

if (DEBUG && params.has('day')) {
  state.name = state.name || 'Teste';
  state.introSeen = true;
  enterGame(+params.get('day'), false);
}

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !DEBUG) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
