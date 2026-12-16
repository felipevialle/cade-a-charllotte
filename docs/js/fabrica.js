// Fábrica de Brinquedos do Polo Norte (v5.25): ela é a ELFA-CHEFE. Os elfos chamam ela de "Chefe!", pedem a opinião dela
// e aprovam os brinquedos com ela. Nenhum outro personagem tem esse título (nem um maior).
// - siga um brinquedo: da cartinha até o saco do trenó, pela esteira que atravessa os 3 cômodos;
// - montagem livre (fabrica-montagem.js): combinação estranha vira brinquedo maluco e vai para o Museu (salvo);
// - os elfos aprontam quando ela toca neles e, todo dia, tem o jogo dos 3 erros;
// - quadro da semana (17 a 24/12, pelas datas de verdade do relógio de natal.js): uma tarefa de Chefe por dia (fabrica-tarefas.js);
//   depois do Natal os elfos entram de férias e a Montagem continua aberta.
// A Charllotte nunca se esconde aqui: a mesa dela fica vazia ("Em missão especial na casa da {nome}").
// O Papai Noel nunca aparece de frente. O trenó fica coberto até a noite do dia 24; depois que ele sai, o hangar fica vazio.
//
// GANCHOS PARA OUTROS MÓDULOS (ex.: um travesso que mora numa caverna atrás da Fábrica). Tudo é opcional:
// sem plugin, a Fábrica funciona igual. O módulo se liga com fabrica.plug(obj); obj pode ter:
//   setup()                 depois de cada montagem da cena (desenhar nos ganchos <g data-res="tubo|caverna">)
//   stop()                  ao sair da Fábrica
//   tap(target, cx, cy)     toque num <g data-res>: devolva true se cuidou dele (vem antes de tudo da Fábrica)
//   erros(ids, dia)         no sorteio dos 3 erros do dia; devolve [ids que são dele] ou { his: [ids], extra }
//                           extra = { id, room, x, y, name } é um erro dele (ex.: a esteira travada) que entra no lugar do 3º
//   erroSVG(id)             o desenho do erro extra (coordenadas do cômodo)
//   assina(id, x, y)        a marca dele por cima de cada erro dele (ex.: um tufo de pelo)
//   achouErro(id)           quando ela acha um erro dele; devolve o texto do aviso (padrão: "Foi ele! Bah!")
//   actions(room)           ações a mais no balão: [{ id, icon, label, run }]
//   boardExtra()            um botão a mais no quadro da semana: { icon, label, run } ou null
// E a Fábrica oferece: fabrica.esteira.travar() / destravar() / travada (com a esteira travada, não dá para seguir um
// brinquedo), fabrica.followFlow({ letter, museum: false }) (um brinquedo com destinatário fixo, da montagem até o saco,
// sem ir para o Museu) e fabrica.montarEspecial({ para, pedido, wish, title }) (só a montagem, sem o Museu).
// letter = { kid, from, flag (us|gb|fr|cz|cl|ar|jp ou ''), wish: { body, color }, text }.
// O desenho tem também a camada <g class="fb-prank" data-fbprank="24|25|26"> em cada cômodo.
import { RW, KIT } from './art.js';
import { FB, STOPS, STATIONS, ERROS, RENAS, BELT_Y, certSVG, elfSVG, LILA, BIJU, flagSVG } from './fabrica-rooms.js';
import { openMontagem, toySVG, toyThumb, normToy, FT_BODIES, FT_COLORS, FT_PATTERNS } from './fabrica-montagem.js';
import { openTarefa, runGlobo, TAREFAS } from './fabrica-tarefas.js';
import { giftSVG, giftDefs } from './xmas.js';
import { natalNow, natalPhase } from './natal.js';

// cartinhas de crianças inventadas, dos lugares das viagens da mamãe (traduzidas pelos elfos)
const KIDS = [
  { kid: 'Aiko', from: 'Japão', flag: 'jp', wish: { body: 'robo', color: 'azul' }, text: 'eu queria um robô azul que pisca as luzinhas!' },
  { kid: 'Noah', from: 'Nova York', flag: 'us', wish: { body: 'carro', color: 'vermelho' }, text: 'eu queria um carrinho vermelho bem rápido!' },
  { kid: 'Amelia', from: 'Londres', flag: 'gb', wish: { body: 'urso', color: 'rosa' }, text: 'eu queria um ursinho rosa para dormir abraçadinha.' },
  { kid: 'Louis', from: 'Paris', flag: 'fr', wish: { body: 'foguete', color: 'amarelo' }, text: 'eu queria um foguete amarelo para ir até a Lua!' },
  { kid: 'Klára', from: 'Praga', flag: 'cz', wish: { body: 'pato', color: 'amarelo' }, text: 'eu queria um patinho amarelo de rodinhas.' },
  { kid: 'Valentina', from: 'Chile', flag: 'cl', wish: { body: 'dino', color: 'verde' }, text: 'eu queria um dinossauro verde que faz rooaar!' },
  { kid: 'Mateo', from: 'Argentina', flag: 'ar', wish: { body: 'robo', color: 'laranja' }, text: 'eu queria um robô laranja com garras!' },
  { kid: 'Hana', from: 'Japão', flag: 'jp', wish: { body: 'urso', color: 'roxo' }, text: 'eu queria um ursinho roxo, que é a minha cor preferida.' },
  { kid: 'Lily', from: 'Nova York', flag: 'us', wish: { body: 'dino', color: 'rosa' }, text: 'eu queria um dinossauro rosa de brincar no banho.' },
  { kid: 'Theo', from: 'Londres', flag: 'gb', wish: { body: 'carro', color: 'azul' }, text: 'eu queria um carrinho azul de corrida.' },
  { kid: 'Camille', from: 'Paris', flag: 'fr', wish: { body: 'pato', color: 'laranja' }, text: 'eu queria um patinho laranja bem fofinho.' },
  { kid: 'Tomi', from: 'Argentina', flag: 'ar', wish: { body: 'foguete', color: 'vermelho' }, text: 'eu queria um foguete vermelho que voa alto!' },
];
// o que os elfos dizem quando ela toca neles (sempre chamando ela de Chefe)
const GAGS = {
  lila: [], // a Lila conversa de verdade (lilaTalk)
  biju: ['Opa! Tropecei no meu gorro... de novo! Tá tudo bem, Chefe! 😅', 'Chefe, eu juro que a caixa estava ali agorinha!', 'Eu sou o Biju, o aprendiz! Um dia eu aprendo tudo, Chefe! ⭐', 'Ai, ai! Quem deixou essa bolinha de gude no chão? 🙈'],
  corda: ['Uiii! Subir na corda é o meu exercício, Chefe! 💪', 'Lá de cima dá para ver a Fábrica inteira, Chefe!'],
  corda2: ['Escorreguei, mas segurei! Tudo certo, Chefe! 😄', 'Vou buscar mais parafusos lá em cima, Chefe!'],
  skate: ['Olha essa manobra, Chefe! 🛹', 'Entrega de rodinha é mais rápida, Chefe!'],
  patins: ['Bi-bi! Entrega expressa, Chefe! 🛼', 'Ops, quase atropelei uma rena de pelúcia! 😆'],
  carrinho: ['Mais cartinhas chegando, Chefe! 📬', 'Essa veio lá do Japão, Chefe!'],
  embrulho: ['Papel, fita e laço! Pronto, Chefe! 🎁', 'Embrulhei o meu próprio pé sem querer! 😂'],
  renas: ['As renas adoram cenoura, Chefe! 🥕', 'A Faísca é a mais rápida, Chefe!'],
};
const FERIAS_LINES = ['Zzz... férias, Chefe... 😴', 'Ahh, rede e chocolate quente! Obrigado, Chefe! ☕'];
const PAPERS = [
  { id: 'red', box: 'quad', ribbon: '#F2C14E', icon: '🔴', name: 'Bolinhas' },
  { id: 'blue', box: 'quad', ribbon: '#FFFFFF', icon: '🔵', name: 'Estrelas' },
  { id: 'green', box: 'quad', ribbon: '#D9263D', icon: '🟢', name: 'Listras' },
];

export function initFabrica(api) {
  const G = () => api.G;
  const here = () => G().loc === 'fabrica';
  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
  let busy = false;
  let plugin = null; // um módulo de fora ligado na Fábrica (ver GANCHOS no começo do arquivo)
  let beltLocked = false;
  let devDay = null; // modo dev: 'antes' | 17..24 | 'ferias'
  let cssOn = false;
  const polaCache = new Map();

  // ---------- estado salvo (tudo com padrão: progresso antigo não tem state.fabrica) ----------
  function st() {
    const f = (api.state.fabrica = api.state.fabrica && typeof api.state.fabrica === 'object' ? api.state.fabrica : {});
    if (!Array.isArray(f.museum)) f.museum = [];
    if (!f.tasks || typeof f.tasks !== 'object') f.tasks = {};
    if (!f.erros || typeof f.erros !== 'object') f.erros = {};
    if (typeof f.letters !== 'number') f.letters = 0;
    return f;
  }

  // ---------- o calendário da Fábrica (o relógio de natal.js; o modo dev pode trocar) ----------
  function cal() {
    const now = natalNow();
    const ef = new Date(now.getTime() - 6 * 3600e3); // o dia vira às 6h, como no resto do jogo
    const year = ef.getMonth() === 0 ? ef.getFullYear() - 1 : ef.getFullYear();
    const ymd = `${ef.getFullYear()}-${ef.getMonth() + 1}-${ef.getDate()}`;
    if (devDay === 'antes') return { phase: 'antes', day: 16, year, ymd };
    if (devDay === 'ferias') return { phase: 'ferias', day: 26, year, ymd };
    if (typeof devDay === 'number') return { phase: 'semana', day: devDay, year, ymd };
    const m = ef.getMonth();
    const d = ef.getDate();
    if (m === 11 && d >= 17 && d <= 24) return { phase: 'semana', day: d, year, ymd };
    if (m === 10 || (m === 11 && d < 17)) return { phase: 'antes', day: m === 11 ? d : 0, year, ymd };
    return { phase: 'ferias', day: 26, year, ymd };
  }
  const taskKey = (d, C = cal()) => `${C.year}-${d}`;
  function boardState() {
    const C = cal();
    const out = {};
    for (let d = 17; d <= 24; d++) {
      if (st().tasks[taskKey(d, C)]) out[d] = 'mine';
      else if (C.phase === 'ferias' || (C.phase === 'semana' && d < C.day)) out[d] = 'elves';
      else if (C.phase === 'semana' && d === C.day) out[d] = 'today';
      else out[d] = null;
    }
    return out;
  }
  const todayTask = () => { const C = cal(); return C.phase === 'semana' && !st().tasks[taskKey(C.day, C)] ? C.day : null; };
  const sleighGone = () => cal().phase === 'ferias' || ['n24', 'd25', 'after'].includes(natalPhase());

  // ---------- os 3 erros do dia ----------
  function erros() {
    const C = cal();
    const E = st().erros;
    const known = (id) => ERROS.some((x) => x.id === id) || (plugin && E.extra && E.extra.id === id);
    if (E.k !== C.ymd || !Array.isArray(E.ids) || E.ids.length !== 3 || !E.ids.every(known)) {
      let seed = [...C.ymd].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) + (E.reroll || 0) * 101;
      const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
      const pool = ERROS.map((x) => x.id);
      const ids = [];
      while (ids.length < 3) { const id = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; ids.push(id); }
      // um módulo de fora pode dizer quais erros são dele (e trocar o 3º por um erro dele)
      let res = [];
      let extra = null;
      try {
        const out = plugin && plugin.erros ? plugin.erros(ids.slice(), C.ymd) : null;
        if (Array.isArray(out)) res = out;
        else if (out && typeof out === 'object') { res = Array.isArray(out.his) ? out.his : []; extra = out.extra || null; }
      } catch { /* o plugin não pode quebrar a Fábrica */ }
      res = res.map((v) => (typeof v === 'number' ? ids[v] : v)).filter((id) => ids.includes(id) || (extra && id === extra.id));
      if (extra && extra.id && ERROS.every((x) => x.id !== extra.id)) { ids[2] = extra.id; if (!res.includes(extra.id)) res.push(extra.id); } else extra = null;
      st().erros = { k: C.ymd, ids, got: [], reroll: E.reroll || 0, res, extra };
      api.save();
    }
    return st().erros;
  }
  const errosLeft = () => { const E = erros(); return E.ids.filter((id) => !E.got.includes(id)).length; };

  // o que os cômodos precisam para o desenho (features() do main.js chama isto)
  function sceneData() {
    const E = erros();
    return {
      phase: cal().phase,
      board: boardState(),
      museum: st().museum.map(normToy),
      erros: E.ids.map((id) => {
        const res = (E.res || []).includes(id);
        const def = E.extra && E.extra.id === id ? E.extra : null;
        const pos = def || ERROS.find((x) => x.id === id) || {};
        const safe = (fn) => { try { return fn() || ''; } catch { return ''; } };
        return { id, got: E.got.includes(id), res, def, svg: def && plugin && plugin.erroSVG ? safe(() => plugin.erroSVG(id)) : '', tuft: res && plugin && plugin.assina ? safe(() => plugin.assina(id, pos.x, pos.y)) : '' };
      }),
      sleigh: sleighGone() ? 'saiu' : 'coberto',
    };
  }

  // ---------- CSS das janelas (quadro, museu, painel da esteira) ----------
  const CSS = `
.fb-panel{position:absolute;left:50%;bottom:calc(var(--sb) + 10px);translate:-50% 0;z-index:12;background:#FFF8EC;border-radius:20px;padding:8px 12px;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;gap:6px;max-width:92%;animation:popin .3s cubic-bezier(.34,1.56,.64,1)}
.fb-panel p{margin:0;font-weight:600;font-size:15px;text-align:center}
.fb-panel .fb-pbtns{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.fb-panel button{border:0;background:#fff;border-radius:14px;padding:6px 10px;font:600 15px Fredoka,Arial,sans-serif;color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.12);display:flex;align-items:center;gap:4px}
.fb-panel button.red{background:var(--red);color:#fff}
.fb-panel button svg{width:34px;height:34px}
.fb-steps{display:flex;gap:4px}.fb-steps i{width:22px;height:22px;border-radius:50%;background:#EADCC6;display:grid;place-items:center;font-style:normal;font-size:12px}
.fb-steps i.on{background:#FFD23F}.fb-steps i.ok{background:#7CD992}
.fb-board h2,.fb-mus h2,.fb-cert h2,.fb-desk h2,.fb-letters h2{margin:0 0 4px;color:var(--red)}
.fb-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}
.fb-day{background:#fff;border-radius:14px;padding:6px 4px;text-align:center;box-shadow:0 3px 0 rgba(0,0,0,.08);font-size:13px;line-height:1.15}
.fb-day b{display:block;font-size:18px}.fb-day span{font-size:22px}
.fb-day.today{background:#FFF3C4;outline:3px solid #FFD23F}.fb-day.mine{background:#FFF7D6}.fb-day.elves{background:#E8F7EC}
.fb-day small{display:block;font-weight:600;color:#7A5A50}
.fb-mgrid{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-height:52vh;overflow:auto;margin:6px 0}
.fb-mgrid div{background:#F3EDFF;border-radius:14px;padding:4px;width:96px;text-align:center;font-size:12px;font-weight:600;line-height:1.1}
.fb-cert svg{height:min(54vh,300px);width:auto;max-width:100%;display:block;margin:4px auto}
.fb-cert p{margin:2px 0 6px}
.fb-desk .fb-polas{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.fb-desk .fb-polas div{background:#fff;padding:5px 5px 16px;box-shadow:0 3px 8px rgba(0,0,0,.18);rotate:-3deg}
.fb-desk .fb-polas div:nth-child(2n){rotate:4deg}
.fb-desk .fb-polas img,.fb-desk .fb-polas i{width:84px;height:84px;object-fit:cover;display:grid;place-items:center;background:#BFE3F7;font-size:30px;font-style:normal}
.fb-desk .fb-plaque{display:inline-block;background:#FFF6E0;border:3px solid #C9962E;border-radius:12px;padding:6px 14px;font-weight:700;color:#D9263D}
.fb-desk .fb-plaque span{display:block;color:#1F6B45}
.fb-letters .fb-lgrid{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0}
.fb-letters button.fb-l{border:0;background:#FFF6E0;border-radius:16px;padding:8px 10px;width:180px;text-align:left;box-shadow:0 3px 0 rgba(0,0,0,.1);font:500 14px Fredoka,Arial,sans-serif;color:var(--ink)}
.fb-letters button.fb-l b{display:block;font-size:16px;color:var(--red)}
.fb-welcome svg.fb-av{width:120px;height:150px;float:left;margin-right:6px}
`;
  function addCSS() {
    if (cssOn) return;
    cssOn = true;
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  // ---------- ajuda: fala em cima de um elemento da cena ----------
  function sayAt(el, text, voice = '') {
    if (!el) { api.toast(text, 3200); return; }
    const b = el.getBoundingClientRect();
    const pt = api.clientToSvg(b.x + b.width / 2, b.y + Math.min(30, b.height / 3));
    api.speechAt(text, pt.x, pt.y, 24);
    if (voice) api.speak(text.replace(/[^\p{L}\p{N}\s,.!?'-]/gu, ''), voice);
  }
  const elfEl = (id) => api.svg.querySelector(`[data-elf="${id}"]`);
  function lilaSay(text) { sayAt(here() && G().room === FB.CORREIO ? elfEl('lila') : null, `Lila: ${text}`, 'elf2'); }
  function nameLoc() { return api.huntWhere ? api.huntWhere() : ''; }

  // ---------- a Lila (a assistente da Chefe) ----------
  let lilaN = 0;
  function lilaTalk() {
    const C = cal();
    const lines = [];
    if (C.phase === 'ferias') lines.push('Os elfos estão de férias, Chefe! Mas a Montagem continua aberta para você. 🔧');
    const tt = todayTask();
    if (tt) lines.push(`A tarefa de Chefe de hoje é: ${TAREFAS[tt].name}! ⭐ Toque na plaquinha HOJE.`);
    if (C.phase === 'antes') lines.push('A semana mais agitada do ano começa no dia 17, Chefe! Já anotei tudo no quadro. 📋');
    const left = errosLeft();
    if (left) lines.push(`Chefe, os elfos aprontaram: ainda tem ${left} ${left === 1 ? 'coisa errada' : 'coisas erradas'} escondida${left === 1 ? '' : 's'} na Fábrica! 🔍`);
    else lines.push('Você achou os 3 erros de hoje! Que olho de Chefe! 🔍⭐');
    lines.push('Quer acompanhar um brinquedo da cartinha até o saco? É só escolher uma cartinha no mural! 📮');
    lines.push('Tudo anotado na prancheta, Chefe! ✔️');
    const w = nameLoc();
    if (w) lines.push(`A Charllotte? Está em missão especial! Ela está escondida ${w}. 😉`);
    lilaSay(lines[lilaN++ % lines.length]);
  }

  // ---------- os elfos aprontam quando ela toca ----------
  const gagN = {};
  function gag(el) {
    const id = el.dataset.elf;
    if (id === 'lila') { el.classList.remove('gag'); void el.getBBox(); el.classList.add('gag'); setTimeout(() => el.classList.remove('gag'), 950); api.play('tweet'); lilaTalk(); return; }
    const cls = id === 'biju' ? 'gag-fall' : 'gag';
    el.classList.remove('gag', 'gag-fall');
    void el.getBBox();
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 1250);
    api.play(id === 'biju' ? 'boing' : 'pop');
    const list = cal().phase === 'ferias' ? FERIAS_LINES : GAGS[id] || ['Oi, Chefe! 👋'];
    gagN[id] = (gagN[id] || 0) + 1;
    setTimeout(() => sayAt(el, list[(gagN[id] - 1) % list.length]), id === 'biju' ? 500 : 150);
    api.bumpStat('fabGags');
  }

  // ---------- os 3 erros ----------
  function foundErro(el) {
    const id = el.dataset.erro;
    const E = erros();
    if (E.got.includes(id)) return;
    E.got.push(id);
    api.save();
    el.classList.add('got');
    api.play('found');
    const b = el.getBoundingClientRect();
    api.burst(b.x + b.width / 2, b.y + b.height / 2, ['⭐', '🔍', '✨'], 10);
    const info = (E.extra && E.extra.id === id ? E.extra : ERROS.find((x) => x.id === id)) || { name: 'uma coisa errada' };
    const n = E.got.length;
    if ((E.res || []).includes(id) && plugin) {
      let msg = '';
      try { msg = plugin.achouErro ? plugin.achouErro(id) || '' : ''; } catch { /* */ }
      setTimeout(() => api.toast(msg || '😤 Foi ele! Bah!', 3000), n >= 3 ? 3800 : 3300);
    }
    if (n >= 3) {
      api.bumpStat('fabErroDays');
      setTimeout(() => {
        api.play('reward');
        api.toast(`🔍 Achou ${info.name}! Os 3 erros de hoje: olho de Chefe! ⭐`, 3600);
        api.checkMedals();
      }, 300);
    } else api.toast(`🔍 Achou ${info.name}! (${n}/3) Os elfos riram: "Bem visto, Chefe!" 😂`, 3200);
  }

  // ---------- coisas da Fábrica que ela toca ----------
  function pop(el) { el.classList.remove('pop'); void el.getBBox(); el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 600); }
  function item(id, el, cx, cy) {
    const tt = todayTask();
    const station = Object.entries(STATIONS).find(([, S]) => S.it === id);
    switch (id) {
      case 'mural': case 'sorter':
        pop(el);
        api.play('page');
        if (tt === 17 && id === 'sorter') { taskFlow(17); return; }
        api.bubbleAt([{ id: 'follow', icon: '📮', label: 'Cartinha' }, { id: 'board', icon: '📋', label: 'Quadro' }], api.clientToSvg(cx, cy).x, api.clientToSvg(cx, cy).y - 20, (a) => { if (a === 'follow') followFlow(); else openBoard(); });
        return;
      case 'myLetter': pop(el); api.play('page'); api.toast('📮 Essa é a sua cartinha! Está guardadinha aqui, esperando o Papai Noel ler. Segredo de Chefe! 🤫', 4200); return;
      case 'desk': pop(el); api.play('page'); openDesk(); return;
      case 'noelDoor': {
        el.classList.remove('knock'); void el.getBBox(); el.classList.add('knock');
        api.play('click'); setTimeout(() => api.play('click'), 180);
        setTimeout(() => {
          const b = el.getBoundingClientRect();
          api.floatLabel('🔔 Ho ho ho!', b.x + b.width * 0.4, b.y + b.height * 0.35);
          api.play('santa'); api.speak('Ho ho ho!', 'santa');
          api.toast('🚪 "Ho ho ho! Obrigado pela visita, Chefe! Estou cheio de trabalho aqui dentro!" (nada de espiar 🤫)', 4200);
        }, 600);
        setTimeout(() => el.classList.remove('knock'), 800);
        return;
      }
      case 'kitchen': pop(el); api.play('pop'); if (tt === 21) { taskFlow(21); return; } api.toast('🍪 Hmm! Cheirinho de biscoito da Mamãe Noel... ela deixou a janelinha aberta!', 3600); return;
      case 'bags': pop(el); api.play('pop'); api.toast('📬 Sacolas e mais sacolas de cartinhas, do mundo inteiro!', 3000); return;
      case 'board': pop(el); openBoard(); return;
      case 'cert': pop(el); openCert(); return;
      case 'chair': pop(el); api.play('reward'); api.toast('⭐ A cadeira da Chefe! Lá de cima dá para ver a Fábrica inteira.', 3200); return;
      case 'museum': pop(el); openMuseum(); return;
      case 'assembly': pop(el); if (tt === 18) { taskFlow(18); return; } montagemFlow(); return;
      case 'paint': pop(el); api.play('pop'); api.toast('🎨 A máquina de pintura: bolinhas, listras, estrelas e purpurina!', 3200); return;
      case 'stamp': pop(el); api.play('boing'); api.toast('⭐ APROVADO! Aqui todo brinquedo passa pela aprovação da Chefe.', 3200); return;
      case 'test': pop(el); api.play('whoosh'); api.toast('🏁 A pista de teste! Todo brinquedo dá uma volta aqui antes de ir para o saco.', 3200); return;
      case 'candy': {
        pop(el); api.play('pop');
        const b = el.getBoundingClientRect();
        api.burst(b.x + b.width / 2, b.y + b.height * 0.7, ['🍬', '🍭', '🟣', '🔴', '🟡'], 12);
        api.toast('🍬 Uma bolinha de chiclete para cada elfo que trabalhou bem hoje!', 3000);
        return;
      }
      case 'slide': pop(el); api.play('whoosh'); api.toast('🛝 Uiii! O escorregador dos elfos: é o jeito mais rápido de descer do mezanino!', 3200); return;
      case 'wrap': pop(el); api.play('gift'); if (tt === 19) { taskFlow(19); return; } api.toast('🎁 A embrulhadora: entra brinquedo, sai presente!', 3000); return;
      case 'label': pop(el); api.play('beep'); api.toast('🏷️ A etiqueta de rota diz para onde cada presente vai!', 3000); return;
      case 'routeMap': pop(el); api.play('page'); if (tt === 23) { taskFlow(23); return; } api.toast('🗺️ O mapa da rota do trenó... tem uma estrelinha numa casa que eu conheço! 😉', 3600); return;
      case 'sack': pop(el); api.play('jingle'); if (tt === 24) { taskFlow(24); return; } api.toast('🎁 O saco do Papai Noel: aqui vão os presentes das crianças do mundo inteiro!', 3400); return;
      case 'hangar':
        pop(el);
        if (tt === 22 && !sleighGone()) { taskFlow(22); return; }
        api.play(sleighGone() ? 'jingle' : 'locked');
        api.toast(sleighGone() ? (cal().phase === 'ferias' ? '🛷 O trenó já fez a entrega e está descansando! 💤' : '🛷 O trenó saiu para a entrega! Olhe para o céu... ✨') : '🤫 O trenó está coberto com a lona: ele só sai na noite do dia 24!', 3600);
        return;
      case 'stable': pop(el); api.play('jingle'); if (tt === 20) { taskFlow(20); return; } api.toast(`🦌 ${RENAS.slice(0, 3).join(', ')} e ${RENAS[3]} mandam um oi, Chefe!`, 3200); return;
      default: if (station) taskFlow(+station[0]); return;
    }
  }

  function tap(target, cx, cy) {
    if (here() && plugin && plugin.tap && target.closest('[data-res]')) { try { if (plugin.tap(target, cx, cy)) return true; } catch { /* */ } }
    if (!here() || busy) return !!(here() && busy && target.closest('.fb-it, .fb-elf, .fb-tag, .fb-erro'));
    const er = target.closest('.fb-erro');
    if (er) { foundErro(er); return true; }
    const tag = target.closest('.fb-tag');
    if (tag) {
      if (tag.dataset.fbtask) taskFlow(+tag.dataset.fbtask);
      else { api.play('tap'); const d = +tag.dataset.fbdone; api.toast(boardState()[d] === 'mine' ? `⭐ ${TAREFAS[d].name}: feito pela Chefe!` : `✓ ${TAREFAS[d].name}: os elfos já terminaram!`, 2800); }
      return true;
    }
    const elf = target.closest('.fb-elf');
    if (elf) { gag(elf); return true; }
    const it = target.closest('.fb-it');
    if (it) { item(it.dataset.fb, it, cx, cy); return true; }
    return false;
  }

  // ---------- ações do balão (aparecem primeiro; ela vai até lá) ----------
  function actions(room) {
    const A = (id, icon, label, run) => ({ id, icon, label, run });
    const tt = todayTask();
    const list = [];
    if (tt) list.push(A('tarefa', '⭐', 'Tarefa', () => taskFlow(tt)));
    if (room === FB.CORREIO) list.push(A('cartinha', '📮', 'Cartinha', () => followFlow()), A('mesa', '🖼️', 'Mesa', () => openDesk()), A('quadro', '📋', 'Quadro', () => openBoard()));
    else if (room === FB.MONTAGEM) list.push(A('montar', '🔧', 'Montar', () => montagemFlow()), A('museu', '🏛️', 'Museu', () => openMuseum()), A('certificado', '📜', 'Certificado', () => openCert()), A('quadro', '📋', 'Quadro', () => openBoard()));
    else list.push(A('cartinha', '📮', 'Cartinha', () => followFlow()), A('renas', '🦌', 'Renas', () => { const el = api.svg.querySelector('[data-fb="stable"]'); if (el) item('stable', el); }), A('treno', '🛷', 'Trenó', () => { const el = api.svg.querySelector('[data-fb="hangar"]'); if (el) item('hangar', el); }));
    if (plugin && plugin.actions) { try { list.push(...(plugin.actions(room) || [])); } catch { /* */ } }
    list.push(A('erros', '🔍', '3 erros', () => { const n = errosLeft(); api.toast(n ? `🔍 Ainda tem ${n} ${n === 1 ? 'coisa errada' : 'coisas erradas'} pela Fábrica. Olhe bem os 3 cômodos!` : '🔍 Você já achou os 3 erros de hoje! Amanhã os elfos aprontam de novo. 😄', 3400); }));
    return list;
  }

  // ---------- a chegada (depois do globo de neve) ----------
  async function arrive() {
    addCSS();
    const f = st();
    f.visits = (f.visits || 0) + 1;
    api.bumpStat('fabVisits');
    api.save();
    if (!api.state.unlocks.chefe) {
      // 1ª visita: a Lila recebe a Chefe e entrega o gorro de Elfa-Chefe
      api.state.unlocks.chefe = true;
      api.save();
      await sleep(700);
      api.play('reward');
      await api.openModal(`<div class="fb-welcome"><svg class="fb-av" viewBox="-80 -270 160 290" aria-hidden="true">${api.avatarSVG({ ...api.look(), head: 'gorroChefe' }, { hit: false })}</svg>
        <h2>⭐ Bem-vinda, Chefe!</h2>
        <p>Eu sou a <b>Lila</b>, a sua assistente (eu adoro uma prancheta!). Os elfos estavam esperando a <b>Elfa-Chefe</b> chegar!</p>
        <p>Aqui está o seu <b>gorro de Elfa-Chefe</b>: ele fica no provador, em Acessórios. 🎩</p>
        <p>O seu certificado está emoldurado na Linha de Montagem. Pode mandar, Chefe!</p>
        <button class="big-btn red" data-answer="ok">Vamos trabalhar! 🔧</button></div>`, 'paper');
      api.checkMedals();
    } else {
      setTimeout(() => { if (here()) lilaSay('Bem-vinda de volta, Chefe! ⭐'); }, 900);
    }
    const w = nameLoc();
    if (w) setTimeout(() => { if (here()) api.toast(`🔍 A Charllotte não está aqui: ela está em missão especial e te espera ${w}!`, 4200); }, 3600);
    else if (errosLeft()) setTimeout(() => { if (here()) api.toast('🔍 Psiu, Chefe: os elfos aprontaram 3 coisas erradas pela Fábrica hoje. Ache todas!', 4000); }, 3600);
  }

  // ---------- montagem livre ----------
  function addMuseum(res) {
    const f = st();
    f.museum.push({ ...normToy(res.toy), name: res.name, t: Date.now() });
    if (f.museum.length > 40) f.museum.splice(0, f.museum.length - 40);
    api.save();
    api.bumpStat('fabCrazy');
  }
  function laughFace() {
    return `<svg viewBox="-40 -160 80 170" width="58" height="80" aria-hidden="true" style="display:inline-block">${elfSVG(KIT, { ...BIJU, pose: 'cheer' })}</svg><svg viewBox="-40 -160 80 170" width="58" height="80" aria-hidden="true" style="display:inline-block">${elfSVG(KIT, { ...LILA, pose: 'stand' })}</svg>`;
  }
  async function montagemFlow({ task = false } = {}) {
    if (busy) return null;
    busy = true;
    api.closeBubble();
    const res = await openMontagem({ sfx: api.play, elfFace: laughFace(), onCrazy: addMuseum, title: task ? '⭐ Tarefa: aprovar um brinquedo' : '🔧 Montar o brinquedo' });
    busy = false;
    if (!res) return null;
    if (res.crazy) addMuseum(res);
    else { st().made = (st().made || 0) + 1; api.save(); }
    api.bumpStat('fabTests');
    api.rebuildScene();
    api.checkMedals();
    setTimeout(() => { if (here()) api.toast(res.crazy ? `🏛️ ${res.name} foi para o Museu dos Brinquedos Malucos! 😂` : `⭐ ${res.name} aprovado pela Chefe!`, 3200); }, 400);
    return res;
  }

  // ---------- quadro da semana ----------
  async function openBoard() {
    addCSS();
    api.closeBubble();
    const C = cal();
    const B = boardState();
    const head = C.phase === 'antes' ? 'A semana mais agitada do ano começa no <b>dia 17</b>! Cada dia uma estação fica agitada e tem uma tarefa de Chefe. Até lá, a Montagem está sempre aberta.'
      : C.phase === 'ferias' ? 'Missão cumprida, Chefe! O trenó já fez a entrega e os elfos estão de <b>férias</b> 🏖️. A Montagem continua aberta.'
        : `Hoje é dia <b>${C.day}</b>: a estação ${STATIONS[C.day].icon} <b>${STATIONS[C.day].name}</b> está agitada!`;
    const cards = [17, 18, 19, 20, 21, 22, 23, 24].map((d) => {
      const s = B[d];
      const lab = s === 'mine' ? '⭐ feito pela Chefe' : s === 'elves' ? '✓ os elfos terminaram' : s === 'today' ? '🔔 hoje!' : '⏳ ainda não';
      return `<div class="fb-day ${s || ''}"><b>${d}/12</b><span>${STATIONS[d].icon}</span><small>${TAREFAS[d].name}</small>${lab}</div>`;
    }).join('');
    const tt = todayTask();
    let extra = null;
    try { extra = plugin && plugin.boardExtra ? plugin.boardExtra() : null; } catch { extra = null; }
    const a = await api.openModal(`<div class="fb-board"><h2>📋 Quadro da semana</h2><p>${head}</p><div class="fb-grid">${cards}</div>
      ${tt ? `<button class="big-btn red" data-answer="task">⭐ Fazer a tarefa de Chefe: ${TAREFAS[tt].name}</button>` : ''}${extra ? `<button class="big-btn red" data-answer="extra">${extra.icon || '⭐'} ${extra.label || ''}</button>` : ''}<button class="big-btn grey" data-answer="ok">Fechar</button></div>`, 'wide');
    if (a === 'task' && tt) taskFlow(tt);
    if (a === 'extra' && extra && extra.run) extra.run();
  }

  // ---------- tarefa de Chefe do dia ----------
  async function taskFlow(d) {
    if (busy) return;
    const C = cal();
    if (C.phase !== 'semana' || d !== C.day) { api.toast(d < C.day || C.phase === 'ferias' ? `✓ ${TAREFAS[d].name}: os elfos já terminaram!` : `⏳ ${TAREFAS[d].name} é no dia ${d}!`, 3000); return; }
    if (st().tasks[taskKey(d, C)]) { api.toast(`⭐ ${TAREFAS[d].name}: você já fez hoje, Chefe!`, 2600); return; }
    api.closeBubble();
    let ok = false;
    if (d === 18) ok = !!(await montagemFlow({ task: true }));
    else {
      busy = true;
      ok = await openTarefa(d, { sfx: api.play, look: api.look(), nome: api.nome(), avatarSVG: api.avatarSVG });
      busy = false;
    }
    if (!ok) return;
    st().tasks[taskKey(d, C)] = true;
    api.save();
    api.bumpStat('fabTasks');
    api.rebuildScene();
    api.checkMedals();
    setTimeout(() => { if (here()) { api.play('reward'); api.toast(`⭐ Tarefa de Chefe cumprida: ${TAREFAS[d].name}! Os elfos fizeram festa. 🎉`, 3600); } }, 500);
  }

  // ---------- museu dos brinquedos malucos ----------
  function openMuseum() {
    addCSS();
    api.closeBubble();
    const M = st().museum;
    const grid = M.length ? `<div class="fb-mgrid">${M.slice().reverse().map((t) => `<div>${toyThumb(t, 84)}<br>${String(t.name || '').replace(/[<>&"]/g, '')}</div>`).join('')}</div>`
      : '<p>Ainda não tem nenhum brinquedo maluco aqui! Na <b>Montagem</b>, junte peças diferentes: um ursinho de rodas, um foguete de mola, um carrinho com asinhas... 🤪</p>';
    api.play('page');
    return api.openModal(`<div class="fb-mus"><h2>🏛️ Museu dos Brinquedos Malucos</h2>${M.length ? `<p>${M.length} ${M.length === 1 ? 'brinquedo maluco' : 'brinquedos malucos'} que fizeram os elfos rolar de rir!</p>` : ''}${grid}<button class="big-btn red" data-answer="ok">Fechar</button></div>`, 'wide');
  }

  // ---------- certificado de Elfa-Chefe ----------
  function openCert() {
    addCSS();
    api.closeBubble();
    api.play('reward');
    return api.openModal(`<div class="fb-cert"><h2>📜 Certificado de Elfa-Chefe</h2><svg viewBox="0 0 300 210" aria-hidden="true">${certSVG(api.nome())}</svg>
      <p>O título mais importante da lista da Charllotte. Na Fábrica só existe uma Elfa-Chefe: <b>você</b>! ⭐</p><button class="big-btn red" data-answer="ok">Que orgulho! 💖</button></div>`, 'paper');
  }

  // ---------- a mesa vazia da Charllotte (com as polaroides do álbum) ----------
  async function polaroids() {
    if (!api.polaroids) return [];
    try { return await api.polaroids(4, polaCache); } catch { return []; }
  }
  async function openDesk() {
    addCSS();
    api.closeBubble();
    const urls = await polaroids();
    const w = nameLoc();
    const pol = [0, 1, 2, 3].map((k) => `<div>${urls[k] ? `<img src="${urls[k]}" alt="">` : '<i>⭐</i>'}</div>`).join('');
    const nm = String(api.nome()).replace(/[<>&"]/g, '');
    return api.openModal(`<div class="fb-desk"><h2>🖼️ A mesa da Charllotte</h2>
      <div class="fb-plaque">Em missão especial<span>na casa da ${nm}</span></div>
      <div class="fb-polas">${pol}</div>
      <p>A cadeira está vazia: a Charllotte foi morar um tempinho na sua casa! Ela pregou aqui as fotos do nosso álbum. ${w ? `Hoje ela está escondida ${w}. 😉` : 'Hoje você já achou ela! 📸'}</p>
      <button class="big-btn red" data-answer="ok">Fechar</button></div>`, 'paper');
  }

  // ---------- siga um brinquedo: da cartinha até o saco do trenó ----------
  function pickLetter() {
    addCSS();
    const f = st();
    const start = (f.letters * 3) % KIDS.length;
    const opts = [0, 1, 2].map((k) => KIDS[(start + k) % KIDS.length]);
    const card = opts.map((L, i) => `<button class="fb-l" data-answer="${i}"><b>${fl(L.flag)}${L.kid}</b>${L.from} · "${L.text}"</button>`).join('');
    api.play('page');
    return api.openModal(`<div class="fb-letters"><h2>📮 Qual cartinha vamos atender, Chefe?</h2><p>Os elfos traduziram as cartinhas. Escolha uma e acompanhe o brinquedo até o saco do Papai Noel!</p><div class="fb-lgrid">${card}</div><button class="big-btn grey" data-answer="no">Agora não</button></div>`, 'wide')
      .then((a) => (a === 'no' || a == null ? null : opts[+a] || null));
  }
  let panelEl = null;
  function panel(text, buttons, step) {
    closePanel();
    const el = document.createElement('div');
    el.className = 'fb-panel';
    const steps = ['📮', '🔧', '🎨', '⭐', '🏁', '🎁', '🏷️', '🛷'];
    el.innerHTML = `${step != null ? `<div class="fb-steps">${steps.map((s, i) => `<i class="${i < step ? 'ok' : i === step ? 'on' : ''}">${s}</i>`).join('')}</div>` : ''}<p>${text}</p>${buttons.length ? `<div class="fb-pbtns">${buttons.map((b) => `<button data-p="${b.id}" class="${b.cls || ''}">${b.html}</button>`).join('')}</div>` : ''}`;
    api.stage.appendChild(el);
    panelEl = el;
    return new Promise((res) => {
      if (!buttons.length) { res(null); return; }
      el.querySelectorAll('button').forEach((b) => b.addEventListener('click', (ev) => { ev.stopPropagation(); api.play('tap'); res(b.dataset.p); }));
    });
  }
  function closePanel() { if (panelEl) { panelEl.remove(); panelEl = null; } }
  // o brinquedo na esteira (em coordenadas da cena inteira)
  let runner = null;
  function runnerSet(x, y, art) {
    const layer = api.svg.querySelector('.fb-runner-layer');
    if (!layer) return;
    if (!runner || !runner.isConnected) {
      layer.innerHTML = '<g class="fb-runner"><g class="fb-run-art"></g></g>';
      runner = layer.querySelector('.fb-runner');
      runner._x = x; runner._y = y;
    }
    if (art != null) runner.querySelector('.fb-run-art').innerHTML = art;
    runner._x = x; runner._y = y;
    runner.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  }
  function runnerClear() { const layer = api.svg.querySelector('.fb-runner-layer'); if (layer) layer.innerHTML = ''; runner = null; }
  const wx = ([room, x]) => room * RW + x;
  // anda pela esteira até x (a câmera e a criança vão junto)
  function runnerTo(x, y = BELT_Y, ms = 1400) {
    return new Promise((res) => {
      if (!runner) { res(); return; }
      const x0 = runner._x; const y0 = runner._y;
      const t0 = Date.now();
      const p = api.player();
      if (p) { p.walkTo(Math.max(x - 150, Math.floor(x / RW) * RW + 120), 470, null, { run: Math.abs(x - x0) > 500 }); }
      const step = () => {
        if (!runner) { res(); return; }
        const k = Math.min(1, (Date.now() - t0) / ms);
        const q = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const cx = x0 + (x - x0) * q;
        runnerSet(cx, y0 + (y - y0) * q);
        const room = Math.floor(cx / RW);
        if (room !== G().room && room >= FB.CORREIO && room <= FB.EXPEDICAO) api.goRoom(room);
        if (k < 1) setTimeout(step, 33); else res();
      };
      step();
    });
  }
  const toyArt = (t, s = 0.62) => `<g transform="scale(${s})">${toySVG(t)}</g>`;
  const letterArt = () => `<g transform="translate(0 -10)">${'<rect x="-18" y="-14" width="36" height="24" rx="2" fill="#FFFFFF" stroke="#D6CFC2"/>'}<path d="M-18 -14 L0 0 L18 -14" fill="none" stroke="#D6CFC2" stroke-width="1.6"/><circle cx="0" cy="2" r="4" fill="#D9263D"/></g>`;
  const giftArt = (paper) => {
    const P = PAPERS.find((x) => x.id === paper) || PAPERS[0];
    return `${giftDefs('fbg')}<g transform="translate(0 0) scale(.62)">${giftSVG({ box: P.box, paper: P.id, ribbon: P.ribbon }, 0, 0, { pre: 'fbg' })}</g>`;
  };

  async function followFlow({ letter = null, museum = true } = {}) {
    if (busy || !here()) return;
    api.closeBubble();
    if (beltLocked) { api.play('locked'); api.toast('🧦 A esteira está travada! Ache o que está prendendo ela, Chefe.', 3400); return; }
    const L = letter || (await pickLetter());
    if (!L) return;
    const toMuseum = museum ? addMuseum : null;
    busy = true;
    const f = st();
    f.letters += 1;
    api.save();
    let toy = null;
    try {
      // 1 · a cartinha desce pelo tubo e cai na esteira
      api.goRoom(FB.CORREIO);
      await sleep(500);
      runnerSet(wx(STOPS.cartinha), 40, letterArt());
      api.play('whoosh');
      await runnerTo(wx(STOPS.cartinha), BELT_Y, 900);
      panel(`📮 A cartinha de <b>${L.kid}</b> (${fl(L.flag)}${L.from}) chegou! O pedido: ${L.text}`, [], 0);
      await sleep(1800);
      // 2 · montagem
      await runnerTo(wx(STOPS.montagem), BELT_Y, 2200);
      const ans = await panel(`🔧 Linha de Montagem! Vamos montar o brinquedo de ${L.kid}?`, [{ id: 'go', html: '🔧 Montar!', cls: 'red' }, { id: 'out', html: 'Parar' }], 1);
      if (ans !== 'go') throw new Error('stop');
      closePanel();
      const res = await openMontagem({ wish: { ...L.wish, kid: L.kid }, sfx: api.play, elfFace: laughFace(), onCrazy: toMuseum, title: `🔧 O brinquedo de ${L.kid}` });
      if (!res) throw new Error('stop');
      toy = { ...res.toy };
      if (res.crazy && toMuseum) toMuseum(res);
      api.bumpStat('fabTests');
      const match = toy.body === L.wish.body && toy.color === L.wish.color;
      runnerSet(runner ? runner._x : wx(STOPS.montagem), BELT_Y, toyArt(toy));
      api.goRoom(FB.MONTAGEM, false);
      const fbMsg = res.crazy ? `🤪 Um ${res.name}! ${L.kid} vai amar a surpresa${toMuseum ? ' (e uma cópia foi para o Museu!)' : '!'}` : match ? `⭐ Igualzinho ao pedido de ${L.kid}!` : `💖 Ficou diferente, mas ${L.kid} vai adorar a surpresa!`;
      panel(fbMsg, [], 1);
      await sleep(1600);
      // 3 · pintura
      await runnerTo(wx(STOPS.pintura), BELT_Y, 1200);
      const pat = await panel('🎨 Máquina de pintura! Qual acabamento, Chefe?', FT_PATTERNS.map((P) => ({ id: P.id, html: `${toyThumb({ ...toy, pat: P.id }, 34)} ${P.name}` })), 2);
      toy.pat = pat || 'liso';
      api.play('pop');
      runner.classList.add('spray');
      runnerSet(runner._x, BELT_Y, toyArt(toy));
      await sleep(1200);
      runner.classList.remove('spray');
      // 4 · aprovação da Chefe
      await runnerTo(wx(STOPS.aprovacao), BELT_Y, 1000);
      await panel('⭐ Só a Chefe pode aprovar. Carimba?', [{ id: 'ok', html: '⭐ Carimbar: APROVADO!', cls: 'red' }], 3);
      api.play('boing');
      const st0 = api.svg.querySelector('[data-fb="stamp"]');
      if (st0) pop(st0);
      await sleep(400);
      api.play('reward');
      const sc = api.svgToClient(runner._x, BELT_Y - 60);
      api.floatLabel('APROVADO ✔', sc.x, sc.y);
      await sleep(900);
      // 5 · teste (às vezes dá um blooper!)
      await runnerTo(wx(STOPS.teste), BELT_Y, 1100);
      await panel('🏁 Pista de teste! Prontos?', [{ id: 'go', html: '▶️ Testar!', cls: 'red' }], 4);
      closePanel();
      const blooper = res.crazy || Math.random() < 0.4;
      api.play('whoosh');
      await runnerTo(wx(STOPS.teste) + 70, BELT_Y - 90, 600);
      if (blooper) {
        api.play('boing');
        await runnerTo(wx(STOPS.teste) + 40, BELT_Y - 170, 500);
        const bc = api.svgToClient(runner._x, runner._y - 40);
        api.burst(bc.x, bc.y, ['😂', '⭐', '💫'], 10);
        panel(['😂 Blooper! Ele deu uma pirueta e caiu no gorro do Biju!', '😂 Blooper! Ele quicou no teto e voltou! Os elfos rolaram de rir!', '😂 Blooper! Ele saiu da pista e deu três voltas no ar!'][Math.floor(Math.random() * 3)], [], 4);
        api.bumpStat('fabBloopers');
        await sleep(1300);
      }
      await runnerTo(wx(STOPS.teste) + 120, BELT_Y, 600);
      api.play('found');
      panel('✅ Passou no teste, Chefe!', [], 4);
      await sleep(900);
      // 6 · embrulho
      await runnerTo(wx(STOPS.embrulho), BELT_Y, 2200);
      const paper = await panel('🎁 Embrulhadora! Qual papel?', PAPERS.map((P) => ({ id: P.id, html: `<svg viewBox="-50 -100 100 106">${giftDefs('fbp' + P.id)}${giftSVG({ box: P.box, paper: P.id, ribbon: P.ribbon }, 0, 0, { pre: 'fbp' + P.id })}</svg> ${P.name}` })), 5);
      api.play('gift');
      const wrapEl = api.svg.querySelector('[data-fb="wrap"]');
      if (wrapEl) pop(wrapEl);
      runnerSet(runner._x, BELT_Y, giftArt(paper || 'red'));
      await sleep(900);
      // 7 · etiqueta de rota
      await runnerTo(wx(STOPS.etiqueta), BELT_Y, 1000);
      await panel(`🏷️ Etiqueta de rota: <b>${L.kid} · ${fl(L.flag)}${L.from}</b>`, [{ id: 'ok', html: '🏷️ Imprimir!', cls: 'red' }], 6);
      api.play('beep');
      const lb = api.svg.querySelector('[data-fb="label"]');
      if (lb) pop(lb);
      await sleep(700);
      // 8 · para o saco!
      await runnerTo(wx(STOPS.saco) - 40, BELT_Y + 6, 700);
      await panel('🛷 Para o saco do Papai Noel!', [{ id: 'ok', html: '🎁 Pro saco!', cls: 'red' }], 7);
      api.play('jingle');
      await runnerTo(wx(STOPS.saco), 196, 600);
      runnerClear();
      const sk = api.svg.querySelector('[data-fb="sack"]');
      if (sk) { pop(sk); const b = sk.getBoundingClientRect(); api.burst(b.x + b.width / 2, b.y + b.height / 3, ['⭐', '🎁', '✨', '💖'], 16); }
      api.play('reward');
      api.bumpStat('fabSent');
      f.sent = (f.sent || 0) + 1;
      api.save();
      panel(`🎉 O presente de ${L.kid} está no saco! Os elfos gritaram: "Viva a Chefe!"`, [], 8);
      api.checkMedals();
      await sleep(2600);
    } catch { /* parou no meio: tudo bem */ }
    closePanel();
    runnerClear();
    busy = false;
    if (toy) api.rebuildScene();
  }

  // ---------- ganchos para outros módulos ----------
  const fl = (cc) => (cc ? `${flagSVG(cc)} ` : '');
  const esteira = {
    get travada() { return beltLocked; },
    // trava/destrava a esteira (ela para de andar e não dá para seguir um brinquedo até destravar)
    travar() { beltLocked = true; const g = api.svg.querySelector('[data-loc="fabrica"]'); if (g) g.classList.add('fb-belt-stop'); },
    destravar() { beltLocked = false; const g = api.svg.querySelector('[data-loc="fabrica"]'); if (g) g.classList.remove('fb-belt-stop'); },
    // onde fica a esteira (coordenadas de cada cômodo): y é o topo, onde os brinquedos andam
    y: BELT_Y, trechos: { [FB.MONTAGEM]: [0, 1100], [FB.EXPEDICAO]: [0, 400] },
  };
  // só a montagem, com um pedido fixo e sem ir para o Museu (resolve { toy, crazy, name } ou null)
  async function montarEspecial({ para = '', pedido = '', wish = null, title = '' } = {}) {
    if (busy) return null;
    busy = true;
    api.closeBubble();
    const res = await openMontagem({ wish: wish ? { ...wish, kid: para } : null, sfx: api.play, elfFace: laughFace(), onCrazy: null, title: title || `🔧 ${pedido || 'Brinquedo especial'}${para ? ` para ${para}` : ''}` });
    busy = false;
    if (res) { api.bumpStat('fabTests'); api.checkMedals(); }
    return res;
  }

  // ---------- liga/desliga ----------
  function setup() {
    if (!here()) return;
    addCSS();
    if (beltLocked) esteira.travar();
    if (plugin && plugin.setup) { try { plugin.setup(); } catch { /* */ } }
    // as polaroides do álbum pregadas na mesa da Charllotte
    polaroids().then((urls) => {
      api.svg.querySelectorAll('.fb-pola').forEach((im) => { const u = urls[+im.dataset.i]; if (u) im.setAttribute('href', u); });
    });
  }
  function stop() { closePanel(); runnerClear(); if (plugin && plugin.stop) { try { plugin.stop(); } catch { /* */ } } }

  // convite da Charllotte (6A: abre já). Volta true quando ela aceita
  async function invite() {
    const f = st();
    const a = await api.openLetter(api.letterHTML({
      title: '✉️ Um convite do Polo Norte!',
      greet: `Chefe ${api.nome()}!`,
      body: `<p>Lembra do seu certificado de <b>Elfa-Chefe</b>? Pois é: lá na <b>Fábrica de Brinquedos do Polo Norte</b> todo mundo já sabe, e os elfos arrumaram tudo para receber a Chefe!</p>
        <p>Eu estou em missão especial aqui com você, então quem vai te receber é a <b>Lila</b>, a sua assistente. Lá tem esteira, escorregador, máquina de doces... e um certificado emoldurado com o seu nome.</p>
        <p>Para chegar, é só <b>sacudir o globo de neve</b>! ❄️</p>`,
      button: 'Vamos para a Fábrica! ❄️',
    }));
    f.invited = true;
    api.save();
    return a !== null;
  }

  // a viagem do globo de neve (ida e volta)
  function globe({ to, from }) {
    return runGlobo({ to, from, look: api.look(), play: api.play, avatarSVG: api.avatarSVG });
  }

  return {
    st, cal, sceneData, setup, stop, tap, actions, arrive, invite, globe, openBoard, openMuseum, openCert, openDesk, followFlow, montagemFlow, taskFlow,
    get busy() { return busy; },
    // ganchos (ver GANCHOS no começo do arquivo)
    plug: (obj) => { plugin = obj || null; },
    esteira, montarEspecial, todayTask, errosHoje: () => erros(),
    // para depois: um personagem travesso pode desenhar na camada data-fbprank de cada cômodo
    prankLayer: (room) => api.svg.querySelector(`[data-fbprank="${room}"]`),
    dev: {
      setDay: (v) => { devDay = v; api.rebuildScene(); },
      day: () => devDay,
      reset: () => { api.state.fabrica = {}; api.save(); api.rebuildScene(); },
      newErros: () => { const E = st().erros; st().erros = { reroll: (E.reroll || 0) + 1 }; api.save(); api.rebuildScene(); },
      ungift: () => { delete api.state.unlocks.chefe; api.save(); },
    },
  };
}
