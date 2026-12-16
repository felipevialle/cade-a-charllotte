// v5.12: 🎅 Noite de Natal, nas datas de verdade (data e hora do celular).
// - 23 e 24/12: contagem na tela inicial e o pratinho do Papai Noel (biscoitos, leite e cenoura) perto da árvore.
// - Noite do 24 (18h do dia 24 até 6h do dia 25): estrelas no alto da tela, o trenó cruza o céu de todos os lugares
//   e o Jack acena da estrela grande. Depois da foto do dia cai uma noite azulada leve.
//   O trenó nunca passa na frente da Charllotte, nem com a câmera aberta, nem por cima de minijogo ou janela.
// - Manhã do 25: o pratinho vazio e 3 presentes onde a família estiver, com a cartinha da Charllotte.
//   Os presentes esperam até ela abrir (até o fim de janeiro).
// O modo dev troca o relógio (setClock) para testar antes da data.
import { CATS, catPortrait } from './cats.js';
import { giftSVG, giftDefs, openGiftReveal } from './xmas.js';
import { sleighSVG, skyStarSVG, plateSVG, envelopeSVG, jackStarSVG, trenoOrnSVG, starD } from './natal-art.js';
import { avatarSVG } from './avatar.js';
import { ossinhoPortrait, ossOrnSVG } from './ossinho.js';

const JACK = CATS.find((k) => k.special);
const DAY_STARTS_AT = 6; // o dia do jogo vira às 6h
const NIGHT_FROM = 18; // a noite do dia 24 começa às 18h

// ======================= relógio (o modo dev pode trocar) =======================
// v5.23: 17 a 22/12 para testar a contagem para o Natal (contagem.js)
export const CLOCKS = {
  d17: { m: 11, d: 17, h: 15, label: '📅 17/12' },
  d18: { m: 11, d: 18, h: 15, label: '📅 18/12' },
  d19: { m: 11, d: 19, h: 15, label: '📅 19/12' },
  d20: { m: 11, d: 20, h: 15, label: '📅 20/12' },
  d21: { m: 11, d: 21, h: 15, label: '📅 21/12' },
  d22: { m: 11, d: 22, h: 15, label: '📅 22/12' },
  d23: { m: 11, d: 23, h: 15, label: '📅 23/12' },
  d24: { m: 11, d: 24, h: 15, label: '☀️ Dia 24' },
  n24: { m: 11, d: 24, h: 20, label: '🌙 Noite do 24' },
  m25: { m: 11, d: 25, h: 9, label: '🎁 Manhã do 25' },
};
let clock = null;
export function setClock(id) { clock = CLOCKS[id] ? id : null; }
export const clockId = () => clock;
export function natalNow() {
  const now = new Date();
  if (!clock) return now;
  const C = CLOCKS[clock];
  const y = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  return new Date(y, C.m, C.d, C.h, now.getMinutes(), now.getSeconds());
}
const effective = (now) => new Date(now.getTime() - DAY_STARTS_AT * 3600e3);
// 'd23' · 'd24' (dia) · 'n24' (noite) · 'd25' · 'after' (26/12 a 31/01: os presentes ainda esperam) · null
export function natalPhase(now = natalNow()) {
  const ef = effective(now);
  const m = ef.getMonth();
  const d = ef.getDate();
  if (m === 11 && d === 23) return 'd23';
  if (m === 11 && d === 24) return now.getHours() >= NIGHT_FROM || now.getHours() < DAY_STARTS_AT ? 'n24' : 'd24';
  if (m === 11 && d === 25) return 'd25';
  if ((m === 11 && d > 25) || m === 0) return 'after';
  return null;
}
export function natalYear(now = natalNow()) {
  const ef = effective(now);
  return ef.getMonth() === 0 ? ef.getFullYear() - 1 : ef.getFullYear();
}
// v5.16: quantos dias do jogo faltam até a véspera de Natal, contando hoje (24/12 = 1). Depois do dia 24 é 0
export function daysToEve(now = natalNow()) {
  const ef = effective(now);
  if (ef.getMonth() === 0 || (ef.getMonth() === 11 && ef.getDate() > 24)) return 0;
  const day = new Date(ef.getFullYear(), ef.getMonth(), ef.getDate());
  return Math.round((new Date(ef.getFullYear(), 11, 24) - day) / 864e5) + 1;
}

// ======================= onde ficam o pratinho e os presentes (coordenadas do cômodo) =======================
export const NATAL_SPOTS = {
  casa: { room: 0, plate: [598, 478], gifts: [382, 512], tree: true, where: 'embaixo da árvore da sala' },
  praia: { room: 10, plate: [462, 500], gifts: [640, 508], where: 'na sala da Casa de Praia' },
  lucia: { room: 15, plate: [776, 512], gifts: [900, 504], where: 'na sala da Lúcia' },
  silvana: { room: 19, plate: [396, 502], gifts: [548, 512], where: 'na sala da vó Silvana' },
};

// os presentes do Papai Noel (o que ela ganha fica em state.unlocks, para sempre)
const PRESENTS = [
  { id: 'papai', unlock: 'natal', g: { box: 'quad', paper: 'red', ribbon: '#F2C14E' } },
  { id: 'jack', unlock: 'estrelaJack', g: { box: 'alta', paper: 'blue', ribbon: '#F2C14E' }, sky: true },
  { id: 'treno', unlock: 'enfeiteTreno', g: { box: 'comp', paper: 'green', ribbon: '#E0213B' } },
  // v5.15: o presente do Ossinho (só se a Vila das Abóboras já abriu)
  { id: 'ossinho', unlock: 'enfeiteOssinho', g: { box: 'quad', paper: 'purple', ribbon: '#FF8C1A' }, oss: true },
];
const SLOTS = { papai: [-70, 2, 0.62], jack: [0, 8, 0.7], treno: [76, 4, 0.58], ossinho: [-150, 10, 0.55] };

const CSS = `
.nt-sky{position:absolute;left:0;right:0;top:0;height:34%;z-index:2;pointer-events:none;animation:ntin 1.2s ease-out}
.nt-skyg{position:absolute;inset:0;width:100%;height:100%}
.nt-sky i{position:absolute;width:3px;height:3px;border-radius:50%;background:#FFF6C8;box-shadow:0 0 6px 2px rgba(255,240,170,.7);animation:nttw 1.8s ease-in-out infinite alternate}
.nt-night{position:absolute;inset:0;z-index:2;pointer-events:none;background:rgba(24,28,86,.24);animation:ntin 2s ease-out}
@keyframes ntin{from{opacity:0}to{opacity:1}}
@keyframes nttw{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1.15)}}
.nt-sleigh{position:absolute;left:0;z-index:4;cursor:pointer;touch-action:manipulation;will-change:transform}
.nt-sleigh .nt-bob{animation:ntbob 1.3s ease-in-out infinite alternate}
.nt-sleigh svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 0 8px rgba(255,233,150,.55))}
.nt-sleigh.rtl svg{transform:scaleX(-1)}
@keyframes ntbob{from{transform:translateY(-5px) rotate(-1.5deg)}to{transform:translateY(6px) rotate(1.5deg)}}
.nt-lf,.nt-lb{transform-box:fill-box;animation:ntleg .42s ease-in-out infinite alternate}
.nt-lf{transform-origin:0% 0%}.nt-lb{transform-origin:100% 0%;animation-direction:alternate-reverse}
@keyframes ntleg{from{transform:rotate(-14deg)}to{transform:rotate(16deg)}}
.nt-wave{transform-box:fill-box;transform-origin:0% 100%;animation:ntwave .45s ease-in-out infinite alternate}
@keyframes ntwave{from{transform:rotate(-16deg)}to{transform:rotate(22deg)}}
.nt-tw{animation:nttw 1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
.nt-spark{position:absolute;z-index:4;pointer-events:none;font-size:14px;line-height:1;animation:ntspark 1.1s ease-out forwards}
@keyframes ntspark{from{opacity:1;transform:translate(-50%,-50%) scale(1)}to{opacity:0;transform:translate(-50%,10px) scale(.3)}}
.nt-jackstar{position:absolute;top:calc(var(--st,0px) + 4px);width:96px;height:108px;z-index:4;cursor:pointer;touch-action:manipulation;
  animation:ntjin .9s cubic-bezier(.34,1.56,.64,1) both}
.nt-jackstar.bye{animation:ntjout .8s ease-in forwards}
.nt-jackstar .nt-star-svg{position:absolute;left:0;bottom:0;width:96px;height:96px}
.nt-jackstar .nt-halo{opacity:.35;animation:nttw 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}
.nt-jackstar .nt-jack{position:absolute;left:23px;top:-6px;width:52px;height:60px}
.nt-jackstar .nt-jack svg{width:100%;height:100%;overflow:visible}
.nt-jackstar .cat .fl{animation:ntpaw .5s ease-in-out infinite alternate}
@keyframes ntpaw{from{transform:rotate(-62deg)}to{transform:rotate(-112deg)}}
@keyframes ntjin{from{opacity:0;transform:translateY(-40px) scale(.4)}to{opacity:1;transform:none}}
@keyframes ntjout{to{opacity:0;transform:translateY(-50px) scale(.5)}}
.nt-say{position:absolute;z-index:6;max-width:260px;background:#fff;border-radius:16px;padding:7px 12px;font:600 15px/1.25 'Fredoka',sans-serif;color:#2B2B2B;
  box-shadow:0 4px 12px rgba(0,0,0,.25);pointer-events:none;animation:popin .25s ease-out;translate:-50% 0}
.nt-home{display:inline-block;margin:0 0 3px;padding:3px 12px;border-radius:14px;background:#183070;color:#FFE9A8;font-weight:700;box-shadow:0 2px 0 rgba(0,0,0,.15)}
.nt-home.xmas{background:#D9263D;color:#fff}
#home .nt-sky{height:40%;z-index:0}
#home .nt-sleigh{z-index:1}
#home .home-panel{position:relative;z-index:2}
#game.camera-mode .nt-sky,#game.camera-mode .nt-night,#game.camera-mode .nt-sleigh,#game.camera-mode .nt-jackstar,#game.decor-mode .nt-sleigh,#game.decor-mode .nt-jackstar{display:none}
.nt-gift,.nt-letter,.nt-plate{cursor:pointer}
.nt-glow{animation:ntglow 1.6s ease-in-out infinite alternate}
@keyframes ntglow{from{opacity:.25}to{opacity:.6}}
.nt-gift{animation:ntgift 2.4s ease-in-out infinite}
.nt-gift[data-nt="jack"]{animation-delay:-.8s}.nt-gift[data-nt="treno"]{animation-delay:-1.6s}
@keyframes ntgift{0%,80%,100%{transform:var(--t)}88%{transform:var(--t) rotate(-3deg)}94%{transform:var(--t) rotate(3deg)}}
.jack-star{animation:ntjs 2.2s ease-in-out infinite alternate}
@keyframes ntjs{from{filter:drop-shadow(0 0 2px #FFE27A)}to{filter:drop-shadow(0 0 9px #FFE27A)}}
`;

export function initNatal(api) {
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  const st = () => api.state;
  const G = () => api.G;
  // o que é desta temporada de Natal (no Natal seguinte começa de novo; o que ela ganhou fica em state.unlocks)
  function N() {
    const s = st();
    const y = String(natalYear());
    if (!s.natal || typeof s.natal !== 'object' || s.natal.y !== y) s.natal = { y };
    return s.natal;
  }
  const phase = () => natalPhase();
  const presentsOn = () => ['d25', 'after'].includes(phase());
  const gifts = () => PRESENTS.filter((P) => !P.oss || (api.vilaOpen && api.vilaOpen()));
  const pending = () => (presentsOn() ? gifts().filter((P) => !(N().opened || {})[P.id]) : []);
  const letterWaiting = () => presentsOn() && !N().letter;
  const giftsLoc = () => (NATAL_SPOTS[st().where] ? st().where : 'casa');
  const plateTime = () => ['d23', 'd24', 'n24'].includes(phase());

  // ======================= cena: pratinho e presentes =======================
  function layerFor(loc) {
    const S = NATAL_SPOTS[loc];
    const room = api.svg.querySelector(`[data-room="${S.room}"]`);
    if (!room) return null;
    let g = room.querySelector(':scope > .nt-layer');
    if (!g) { room.insertAdjacentHTML('beforeend', '<g class="nt-layer"></g>'); g = room.lastElementChild; }
    return g;
  }
  function pileSVG() {
    const [x, y] = NATAL_SPOTS[giftsLoc()].gifts;
    const left = pending();
    let s = giftDefs('gpn') + `<ellipse class="nt-glow" cx="${x}" cy="${y - 14}" rx="130" ry="34" fill="#FFE9A8" pointer-events="none"/>`;
    left.forEach((P) => {
      const [dx, dy, k] = SLOTS[P.id];
      const t = `translate(${x + dx}px,${y + dy}px) scale(${k})`;
      s += `<g class="nt-gift" data-nt="${P.id}" style="--t:${t};transform:${t}">${giftSVG(P.g, 0, 0, { pre: 'gpn' })}` +
        (P.sky ? p(starD(0, -112, 12, 5), '#FFD23F', 'class="nt-tw" stroke="#F2A900" stroke-width="2"') : '') +
        '<rect x="-70" y="-130" width="140" height="140" fill="#fff" fill-opacity="0"/></g>';
    });
    if (!N().letter) s += `<g class="nt-letter" transform="translate(${x + 30} ${y + 22}) rotate(-6)">${envelopeSVG()}<rect x="-26" y="-34" width="52" height="40" fill="#fff" fill-opacity="0"/></g>`;
    return s;
  }
  function setup() {
    api.svg.querySelectorAll('.nt-layer').forEach((g) => g.remove());
    if (!phase()) return;
    const n = N();
    if (n.plate && NATAL_SPOTS[n.plate] && (plateTime() || phase() === 'd25')) {
      const g = layerFor(n.plate);
      const [x, y] = NATAL_SPOTS[n.plate].plate;
      if (g) g.insertAdjacentHTML('beforeend', `<g class="nt-plate" transform="translate(${x} ${y})">${plateSVG(phase() === 'd25')}<rect x="-44" y="-46" width="88" height="56" fill="#fff" fill-opacity="0"/></g>`);
    }
    if (presentsOn() && (pending().length || !n.letter)) {
      const g = layerFor(giftsLoc());
      if (g) g.insertAdjacentHTML('beforeend', pileSVG());
    }
  }

  // ======================= toques na cena =======================
  let opening = false;
  function tap(target) {
    if (G().camera) return false;
    const g = target.closest('.nt-gift');
    if (g) { openPresent(g.dataset.nt, g); return true; }
    if (target.closest('.nt-letter')) { readLetter(); return true; }
    const pl = target.closest('.nt-plate');
    if (pl) { plateTalk(pl); return true; }
    return false;
  }
  const santaFace = '<span style="font-size:40px">🎅</span>';
  const jackFace = `<span class="gw-cat" style="font-size:40px">${catPortrait(JACK)}</span>`;
  const ossFace = `<span class="gw-cat" style="font-size:40px">${ossinhoPortrait()}</span>`;
  function revealFor(P) {
    const nome = api.nome();
    if (P.id === 'papai') {
      const look = { ...api.look(), dress: 'pijamaEstrelas', head: 'touca' };
      return {
        title: '🎁 Do Papai Noel, para você!', face: santaFace, ok: 'Obrigada, Papai Noel! ❤️',
        pop: `<g transform="translate(0 -82) scale(.4)">${avatarSVG(look, { hit: false })}</g>`,
        popText: 'Um pijama de estrelinhas e uma touca de dormir! 🌙',
        line: `Papai Noel: Ho ho ho! Feliz Natal, ${nome}! É para as noites ficarem bem quentinhas. Já está no provador! 👗`,
      };
    }
    if (P.id === 'jack') {
      return {
        title: '⭐ Do Jack, lá do céu estrelado!', face: jackFace, ok: 'Obrigada, Jack! 💛', sky: true,
        pop: `<g transform="translate(0 -128) scale(1.7)">${jackStarSVG(0, 0)}</g>`,
        popText: 'A Estrela do Jack, com orelhinhas! ✨',
        line: `Jack: Miau! ⭐ É uma estrela igualzinha a mim! Ela já está no topo da árvore${giftsLoc() === 'casa' ? '' : ' de casa'}, para eu ficar pertinho de você toda noite. 💛`,
      };
    }
    if (P.id === 'ossinho') {
      return {
        title: '🎃 Do Ossinho, lá da Vila das Abóboras!', face: ossFace, ok: 'Obrigada, Ossinho! 🎃',
        pop: `<g transform="translate(0 -112) scale(1.5)">${ossOrnSVG()}</g>`,
        popText: 'Um enfeite com a carinha do Ossinho! ✨',
        line: `Ossinho: Feliz Natal, ${nome}! Fiz este enfeite na minha oficina, com muito carinho, igualzinho você me ensinou! Ele está no 🎨 modo decorar, na aba ⭐.`,
      };
    }
    return {
      title: '🎁 Do Papai Noel, para a casa!', face: santaFace, ok: 'Oba! ❤️',
      pop: `<g transform="translate(0 -122) scale(.95)">${trenoOrnSVG()}</g>`,
      popText: 'Um enfeite de trenó! 🛷',
      line: 'Papai Noel: Um trenó igualzinho ao meu, para enfeitar a casa! Ele está no 🎨 modo decorar, na aba ⭐. Ho ho ho!',
    };
  }
  async function openPresent(id, el) {
    if (opening) return;
    const P = PRESENTS.find((x) => x.id === id);
    if (!P || (N().opened || {})[id]) return;
    opening = true;
    api.play('jingle');
    if (el) { const b = el.getBoundingClientRect(); api.burst(b.x + b.width / 2, b.y + b.height / 3, ['✨', '⭐', '🎁'], 10); }
    await new Promise((res) => setTimeout(res, 350));
    const R = revealFor(P);
    await openGiftReveal({ gift: P.g, title: R.title, pop: R.pop, popText: R.popText, face: R.face, line: R.line, ok: R.ok, sky: !!R.sky, sfx: (s) => api.play(s) });
    const n = N();
    n.opened = { ...(n.opened || {}), [id]: Date.now() };
    st().unlocks[P.unlock] = true;
    if (id === 'jack') api.setTreeTop('jack');
    api.save();
    setup();
    opening = false;
    if (!pending().length && letterWaiting()) setTimeout(() => readLetter(), 500);
  }
  function letterBody() {
    const n = N();
    const where = NATAL_SPOTS[giftsLoc()].where;
    const plate = n.plate ? '<p>Ele comeu todos os biscoitos, tomou o leite e as renas adoraram a cenoura! 🥕</p>' : '';
    return `<p>Ontem à noite eu fiquei acordadinha e vi tudo: o trenó do Papai Noel passou bem pertinho da nossa casa! 🛷</p>${plate}
      <p>O Jack ajudou lá do céu estrelado: ele brilhou bem forte para mostrar o caminho. ⭐</p>
      <p>Os presentes ${where} são para você. E um deles veio lá do céu, do Jack!${gifts().some((P) => P.oss) ? ' E outro veio lá da Vila das Abóboras, do Ossinho! 🎃' : ''}</p>
      <p>E sabe o melhor? Eu continuo morando aqui com você. Amanhã de manhã tem esconderijo novo! 😉</p>`;
  }
  async function readLetter() {
    api.play('page');
    await api.openLetter(api.letterHTML({ title: '💌 Cartinha de Natal', greet: `Feliz Natal, ${api.nome()}!`, body: letterBody(), button: 'Feliz Natal! ❤️' }));
    const n = N();
    if (!n.letter) { n.letter = Date.now(); api.save(); setup(); }
    if (pending().length) api.toast(`🎁 Ainda tem ${pending().length === 1 ? 'um presente' : `${pending().length} presentes`} para abrir!`, 2800);
  }

  // ======================= pratinho do Papai Noel =======================
  function canPlateHere() { return plateTime() && !!NATAL_SPOTS[G().loc]; }
  function ctxAction(room) {
    if (!canPlateHere() || NATAL_SPOTS[G().loc].room !== room) return null;
    return { id: 'pratinho', icon: '🍪', label: 'Pratinho', run: () => plateFlow() };
  }
  function plateFlow() {
    const loc = G().loc;
    const S = NATAL_SPOTS[loc];
    if (!S || !plateTime()) return;
    const n = N();
    if (n.plate) {
      api.toast(n.plate === loc ? '🍪 O pratinho já está esperando o Papai Noel!' : `🍪 O pratinho já está esperando o Papai Noel ${NATAL_SPOTS[n.plate].where.replace('embaixo da árvore da sala', 'na sala de casa')}!`, 3000);
      return;
    }
    const [x, y] = S.plate;
    const X = S.room * api.RW + x;
    const put = () => {
      n.plate = loc;
      api.save();
      setup();
      api.play('pop');
      setTimeout(() => api.play('sparkle'), 250);
      const c0 = api.svgToClient(X, y - 30);
      api.burst(c0.x, c0.y, ['✨', '🍪', '⭐'], 10);
      api.floatLabel('Pratinho pronto para o Papai Noel! 🍪🥛🥕', c0.x, c0.y - 40);
      setTimeout(() => api.toast(phase() === 'd23' ? '🎅 Na manhã do dia 25, venha ver se o Papai Noel comeu tudo!' : '🎅 Amanhã de manhã, venha ver se o Papai Noel comeu tudo!', 3600), 1500);
    };
    if (Math.floor((api.player() || { x: -1 }).x / api.RW) === S.room) api.playerNear(X, y, { then: put }); else put();
  }
  function plateTalk(el) {
    const b = el.getBoundingClientRect();
    if (phase() === 'd25') {
      api.play('santa');
      api.burst(b.x + b.width / 2, b.y, ['✨', '🦌', '🎅'], 10);
      api.toast('🎅 O Papai Noel comeu tudo! As renas adoraram a cenoura. E ele deixou um bilhetinho: <b>“Obrigado! Ho ho ho!”</b>', 4200);
    } else {
      api.play('boing');
      api.toast('🍪 Esses biscoitos são do Papai Noel! Psiu, não pode comer! 🤫', 2800);
    }
  }

  // ======================= céu da noite do 24 =======================
  let gameOn = false;
  let timer = 0;
  let tick = 0;
  let lastPhase = null;
  const stageEl = () => api.stage;
  function sky(container, withNight) {
    container.querySelectorAll(':scope > .nt-sky, :scope > .nt-night').forEach((el) => el.remove());
    if (phase() !== 'n24') return;
    let stars = '';
    for (let i = 0; i < 26; i++) {
      const sz = 2 + Math.random() * 2.5;
      stars += `<i style="left:${(2 + Math.random() * 96).toFixed(1)}%;top:${(4 + Math.random() * 62).toFixed(1)}%;width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px;animation-delay:${(-Math.random() * 2).toFixed(2)}s"></i>`;
    }
    // o degradê é SVG (o degradê do CSS não aparece em alguns navegadores por cima da cena)
    const grad = '<svg class="nt-skyg" viewBox="0 0 10 10" preserveAspectRatio="none"><defs><linearGradient id="ntskyg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#0E143E" stop-opacity=".66"/><stop offset=".55" stop-color="#0E143E" stop-opacity=".34"/><stop offset="1" stop-color="#0E143E" stop-opacity="0"/>' +
      '</linearGradient></defs><rect width="10" height="10" fill="url(#ntskyg)"/></svg>';
    container.insertAdjacentHTML('afterbegin', `<div class="nt-sky" aria-hidden="true">${grad}${stars}</div>`);
    if (withNight) container.insertAdjacentHTML('afterbegin', '<div class="nt-night" aria-hidden="true"></div>');
  }
  // retângulos que o trenó e o Jack não podem tampar (a Charllotte e o móvel onde ela está)
  function avoidRects() {
    if (!gameOn || G().found) return [];
    const ch = G().ch;
    if (!ch) return [];
    let rr = ch.getBoundingClientRect();
    const box = ch.closest('.ctr');
    if ((!rr.width || !rr.height) && box) rr = box.getBoundingClientRect();
    return rr.width ? [rr] : [];
  }
  const hits = (a, list, pad = 14) => list.some((b) => a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad);

  let reacted = false;
  function sayAt(container, text, x, y) {
    container.querySelectorAll(':scope > .nt-say').forEach((el) => el.remove());
    const el = document.createElement('div');
    el.className = 'nt-say';
    el.textContent = text;
    const cr = container.getBoundingClientRect();
    el.style.left = `${Math.min(Math.max(x - cr.left, 140), cr.width - 140)}px`;
    el.style.top = `${Math.max(6, y - cr.top)}px`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
  // o trenó atravessa o céu; devolve false se não deu para passar agora
  function fly(container, { inGame = true } = {}) {
    if (!container || container.querySelector('.nt-sleigh')) return false;
    const cr = container.getBoundingClientRect();
    if (!cr.width) return false;
    const W0 = Math.round(Math.min(310, Math.max(220, cr.width * 0.33)));
    const avoid = avoidRects();
    // tamanho normal em 3 alturas; se a Charllotte estiver no caminho, um trenó menor bem no alto
    const tries = [[1, 0.03], [1, 0.11], [1, 0.2], [0.7, 0.01]];
    const fit = tries.find(([k, f]) => {
      const t = Math.round(cr.height * f);
      return !hits({ left: cr.left, right: cr.right, top: cr.top + t, bottom: cr.top + t + Math.round(W0 * k * (162 / 440)) }, avoid);
    });
    if (!fit) return false;
    const W = Math.round(W0 * fit[0]);
    const H = Math.round(W * (162 / 440));
    const top = Math.round(cr.height * fit[1]);
    // o Jack fica num canto do céu e o trenó voa na direção dele (ele mostra o caminho)
    const jackSide = inGame && api.jackHere() ? ['right', 'left'].find((side) => {
      const x0 = side === 'right' ? cr.right - 90 - 96 : cr.left + 76;
      return !hits({ left: x0, right: x0 + 96, top: cr.top, bottom: cr.top + 112 }, avoid);
    }) : null;
    const rtl = jackSide ? jackSide === 'left' : Math.random() < 0.5;
    const el = document.createElement('div');
    el.className = `nt-sleigh${rtl ? ' rtl' : ''}`;
    el.style.width = `${W}px`;
    el.style.top = `${top}px`;
    el.innerHTML = `<div class="nt-bob">${sleighSVG()}</div>`;
    container.appendChild(el);
    reacted = false;
    const from = rtl ? cr.width + 20 : -W - 20;
    const to = rtl ? -W - 20 : cr.width + 20;
    const dur = 8200;
    const t0 = performance.now();
    el.style.transform = `translateX(${from}px)`;
    let sparkT = 0;
    const step = () => {
      if (!el.isConnected) return;
      const k = Math.min(1, (performance.now() - t0) / dur);
      const x = from + (to - from) * k;
      el.style.transform = `translateX(${x.toFixed(1)}px)`;
      // rastro de brilho atrás do trenó
      if (performance.now() - sparkT > 140) {
        sparkT = performance.now();
        const sp = document.createElement('span');
        sp.className = 'nt-spark';
        sp.textContent = Math.random() < 0.5 ? '✨' : '⭐';
        sp.style.left = `${(rtl ? x + W * 0.98 : x + W * 0.02).toFixed(0)}px`;
        sp.style.top = `${(top + H * (0.55 + Math.random() * 0.3)).toFixed(0)}px`;
        container.appendChild(sp);
        setTimeout(() => sp.remove(), 1100);
      }
      if (k < 1) setTimeout(step, 33); else el.remove();
    };
    setTimeout(step, 33);
    api.play('jingle');
    setTimeout(() => { if (el.isConnected) api.play('jingle'); }, 2600);
    el.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      const b = el.getBoundingClientRect();
      api.play('santa');
      api.burst(b.x + b.width * (rtl ? 0.75 : 0.25), b.y + b.height * 0.4, ['⭐', '✨', '🎁', '❄️'], 14);
      const line = `Ho ho ho! Feliz Natal, ${api.nome()}! 🎅`;
      sayAt(container, line, b.x + b.width * (rtl ? 0.75 : 0.25), b.bottom + 4);
      api.speak(line, 'santa');
      if (!reacted) { reacted = true; api.bumpStat('sleighs'); }
    });
    el.addEventListener('click', (ev) => ev.stopPropagation());
    if (jackSide) showJack(container, jackSide);
    return true;
  }
  function showJack(container, side) {
    container.querySelectorAll(':scope > .nt-jackstar').forEach((el) => el.remove());
    const el = document.createElement('div');
    el.className = 'nt-jackstar';
    el.style[side] = side === 'right' ? 'calc(var(--sr,0px) + 90px)' : 'calc(var(--sl,0px) + 76px)';
    el.innerHTML = `${skyStarSVG()}<div class="nt-jack">${catPortrait(JACK)}</div>`;
    container.appendChild(el);
    el.addEventListener('pointerdown', (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      const b = el.getBoundingClientRect();
      api.play('purr');
      api.burst(b.x + b.width / 2, b.y + b.height / 2, ['⭐', '💛', '✨', '🐾'], 12);
      sayAt(container, `Jack: Miau! Feliz Natal, ${api.nome()}! ⭐ Eu brilhei bem forte para o Papai Noel achar a nossa casa!`, b.x + b.width / 2, b.bottom + 4);
      api.bumpStat('jackStars');
    });
    el.addEventListener('click', (ev) => ev.stopPropagation());
    setTimeout(() => { el.classList.add('bye'); setTimeout(() => el.remove(), 800); }, 13500);
  }
  function tryPass() {
    if (!gameOn) return;
    if (phase() !== 'n24') return;
    if (api.quiet()) { schedule(5000); return; }
    if (!fly(stageEl())) { schedule(7000); return; }
    schedule(85000 + Math.random() * 20000);
  }
  function schedule(ms) {
    clearTimeout(timer);
    if (phase() === 'n24') timer = setTimeout(tryPass, ms);
  }
  function refreshGame() {
    sky(stageEl(), api.photoToday());
  }
  function start() {
    gameOn = true;
    lastPhase = phase();
    refreshGame();
    schedule(3500);
    clearInterval(tick);
    // a fase pode virar com o jogo aberto (18h do dia 24, 6h do dia 25)
    tick = setInterval(() => {
      if (phase() === lastPhase) return;
      lastPhase = phase();
      setup();
      refreshGame();
      schedule(2500);
    }, 30000);
  }
  function stop() {
    gameOn = false;
    clearTimeout(timer);
    clearInterval(tick);
    stageEl().querySelectorAll('.nt-sky, .nt-night, .nt-sleigh, .nt-jackstar, .nt-say, .nt-spark').forEach((el) => el.remove());
  }
  function onPhoto() { if (gameOn) refreshGame(); }

  // avisos ao entrar no jogo (uma vez por fase em cada abertura do app)
  const told = {};
  function onEnter() {
    const ph = phase();
    if (!ph || told[ph]) return;
    let msg = '';
    if (presentsOn() && (pending().length || letterWaiting())) {
      const S = NATAL_SPOTS[giftsLoc()];
      msg = G().loc === giftsLoc() ? `🎁 O Papai Noel passou aqui! Tem presentes ${S.where}! ✨` : `🎁 O Papai Noel deixou presentes ${S.where}! ✨`;
    } else if (ph === 'n24') msg = '🌙 É noite de Natal! Olhe lá no alto: o trenó do Papai Noel vai passar! 🛷';
    else if (plateTime() && !N().plate && NATAL_SPOTS[G().loc]) msg = `🍪 Psiu! Deixe um pratinho de biscoitos para o Papai Noel ${G().loc === 'casa' ? 'perto da árvore' : 'na sala'}. É só tocar em você!`;
    if (!msg) return;
    told[ph] = true;
    setTimeout(() => api.toast(msg, 4000), 1800);
  }

  // ======================= tela inicial =======================
  let homeTimer = 0;
  function homeLine() {
    const ph = phase();
    const nome = api.nome();
    if (ph === 'd23') return '<span class="nt-home">🎅 Faltam 2 noites para o Natal!</span>';
    if (ph === 'd24') return '<span class="nt-home">🎅 É hoje à noite! O Papai Noel vai passar no céu.</span>';
    if (ph === 'n24') return '<span class="nt-home">🛷 O Papai Noel está voando agora! Olhe o céu!</span>';
    if (ph === 'd25') return `<span class="nt-home xmas">🎄 Feliz Natal, ${esc(nome)}! 🎄</span>`;
    if (ph === 'after' && (pending().length || letterWaiting())) return '<span class="nt-home xmas">🎁 O Papai Noel deixou presentes para você!</span>';
    return '';
  }
  function homeExtra() {
    if (!presentsOn() || !(pending().length || letterWaiting())) return '';
    return `🎁 Os presentes do Papai Noel estão ${NATAL_SPOTS[giftsLoc()].where}.`;
  }
  function homeStart(home) {
    clearTimeout(homeTimer);
    sky(home, false);
    if (phase() !== 'n24') return;
    const go = () => {
      if (home.classList.contains('hidden') || phase() !== 'n24') return;
      if (!document.querySelector('#modal.show, .trip:not(.bye)')) fly(home, { inGame: false });
      homeTimer = setTimeout(go, 30000);
    };
    homeTimer = setTimeout(go, 1500);
  }
  function homeStop(home) {
    clearTimeout(homeTimer);
    home.querySelectorAll('.nt-sky, .nt-night, .nt-sleigh, .nt-say, .nt-spark').forEach((el) => el.remove());
  }

  // linha extra no bilhete do dia
  function letterLine() {
    const ph = phase();
    if (ph === 'd23') return '<p class="warn">🎅 Psiu: faltam 2 noites para o Natal! Que tal deixar um <b>pratinho de biscoitos</b> para o Papai Noel? Toque em você para ver.</p>';
    if (ph === 'd24') return '<p class="warn">🛷 Hoje à noite o <b>Papai Noel</b> passa no céu! Depois das 6 da tarde, fique de olho lá no alto.</p>';
    if (ph === 'n24') return '<p class="warn">🌙 É noite de Natal! Olhe lá no alto: o <b>trenó do Papai Noel</b> está passando! 🛷</p>';
    if (ph === 'd25') return '<p class="warn">🎁 FELIZ NATAL! O Papai Noel passou aqui de noite... corra ver os presentes!</p>';
    return '';
  }

  // ======================= modo dev =======================
  function devClock(id) {
    setClock(id);
    lastPhase = phase();
    api.refresh();
  }
  function devSleigh() {
    if (phase() !== 'n24') setClock('n24');
    api.refresh();
    setTimeout(() => { if (gameOn && !fly(stageEl())) api.toast('🛷 Agora não dá para passar (a Charllotte está no caminho). Tente de novo.', 3000); }, 900);
  }
  function devReset() {
    const s = st();
    s.natal = { y: String(natalYear()) };
    ['natal', 'estrelaJack', 'enfeiteTreno', 'enfeiteOssinho'].forEach((k) => { delete s.unlocks[k]; });
    if (s.vila) delete s.vila.visitY;
    api.save();
    api.refresh();
    api.toast('♻️ Contagem, pratinho, presentes e cartinha de Natal voltaram ao começo.', 3000);
  }

  return {
    phase, setup, tap, ctxAction, plateFlow, canPlateHere, start, stop, onPhoto, onEnter,
    homeLine, homeExtra, homeStart, homeStop, letterLine, devClock, devSleigh, devReset, clockId,
    pendingPresents: () => pending().length + (letterWaiting() ? 1 : 0),
  };
}

const esc = (t) => String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
