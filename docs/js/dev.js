// 🛠️ Modo dev: para os pais testarem tudo sem juntar chaves nem cumprir missões.
// Liga pela Área dos pais (ou com ?dev no endereço). Usa um progresso de teste separado (store.js):
// o progresso de verdade da criança fica guardado e volta igualzinho quando sai do modo dev.
// Na tela fica a faixa listrada no alto e o botão "🛠️ MODO DEV", que abre o painel de atalhos.
import { ROOMS, LOCATIONS, RW, locOf } from './art.js';

const CSS = `
body.dev-on::after{content:'';position:fixed;left:0;right:0;top:0;height:5px;z-index:60;pointer-events:none;
  background:repeating-linear-gradient(45deg,#FFC107 0 10px,#222 10px 20px)}
.dev-btn{position:absolute;left:50%;bottom:calc(var(--sb,0px) + 6px);translate:-50% 0;z-index:6;margin:0;width:auto;height:auto;
  background:#222;color:#FFC107;border:2px solid #FFC107;border-radius:14px;padding:3px 10px;font:700 12px/1.2 'Fredoka',sans-serif;
  box-shadow:0 2px 6px rgba(0,0,0,.3);cursor:pointer;white-space:nowrap}
#game:not(.hidden) ~ .dev-btn{left:auto;bottom:auto;translate:none;top:calc(var(--st,0px) + 10px);right:calc(var(--sr,0px) + 10px)}
.dev-panel{position:fixed;inset:0;z-index:15;display:flex;align-items:center;justify-content:center;background:rgba(20,20,20,.55);
  padding:10px calc(var(--sr,0px) + 10px) 10px calc(var(--sl,0px) + 10px)}
.dev-card{background:#FFFDF6;color:#2B2B2B;border-radius:18px;border:3px solid #FFC107;width:min(880px,100%);max-height:100%;overflow-y:auto;
  padding:10px 14px 12px;box-shadow:0 10px 30px rgba(0,0,0,.4);font-family:'Fredoka',sans-serif}
.dev-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.dev-head h2{margin:0;font-size:20px}
.dev-head small{flex:1;font-size:12px;color:#6B6257}
.dev-x{background:#EEE;border:0;border-radius:50%;width:34px;height:34px;font-size:18px;cursor:pointer;flex:none}
.dev-cols{display:grid;grid-template-columns:1.25fr 1fr;gap:12px}
@media (max-width:640px){.dev-cols{grid-template-columns:1fr}}
.dev-sec{margin:0 0 8px}
.dev-sec h3{margin:0 0 4px;font-size:14px;color:#8A5A00}
.dev-sec p{margin:2px 0 4px;font-size:11.5px;color:#6B6257}
.dev-loc{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-bottom:4px}
.dev-loc b{font-size:12px;min-width:92px}
.dev-chip{border:2px solid #E2D6BC;background:#fff;border-radius:12px;padding:3px 8px;font:600 12.5px/1.2 'Fredoka',sans-serif;cursor:pointer;color:#2B2B2B}
.dev-chip:active{transform:scale(.95)}
.dev-chip.on{background:#FFC107;border-color:#E0A800}
.dev-chip.found{border-color:#7BC67E}
.dev-chip.big{padding:6px 10px;font-size:14px}
.dev-chip.red{background:#E53950;border-color:#C42B40;color:#fff}
.dev-days{display:flex;flex-wrap:wrap;gap:4px}
.dev-days .dev-chip{min-width:34px;text-align:center;padding:3px 4px}
.dev-row{display:flex;flex-wrap:wrap;gap:6px}
.dev-ring{position:fixed;z-index:14;border:4px solid #FFC107;border-radius:50%;pointer-events:none;box-shadow:0 0 0 4px rgba(0,0,0,.35);
  animation:devRing .7s ease-in-out infinite alternate}
@keyframes devRing{from{transform:scale(.85);opacity:.6}to{transform:scale(1.1);opacity:1}}
`;

const TRIPS = [
  ['ponte', '🌉', 'Ponte (com baleia)'],
  ['serra', '🚗', 'Serra (praia)'],
  ['bike', '🚲', 'Bike (Lúcia)'],
  ['portal', '🎃', 'Portal (Vila)'],
  ['globo', '❄️', 'Globo e esquis (Fábrica)'],
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function initDev(api) {
  document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
  document.body.classList.add('dev-on');
  const btn = document.createElement('button');
  btn.className = 'dev-btn';
  btn.innerHTML = '🛠️ MODO DEV';
  btn.addEventListener('click', (ev) => { ev.stopPropagation(); api.play('tap'); open(); });
  document.getElementById('app').appendChild(btn);

  let panel = null;
  const G = () => api.G;
  const inGame = () => !document.getElementById('game').classList.contains('hidden');
  // os atalhos funcionam também da tela inicial: entra no jogo do dia que estava (ou de hoje)
  function ensureGame() {
    if (inGame()) return;
    const d = G().day || api.today();
    api.enterGame(d, api.isFound(d));
  }
  function close() { if (panel) { panel.remove(); panel = null; } }

  function open() {
    close();
    const st = api.state;
    const cur = inGame() ? G().day : api.today();
    const locs = Object.values(LOCATIONS).map((L) => {
      const rooms = [];
      // a Vila tem lugares soltos (escolhidos no mapa): L.rooms
      const list = L.rooms || Array.from({ length: L.last - L.first + 1 }, (_, k) => L.first + k);
      for (const i of list) rooms.push(`<button class="dev-chip${inGame() && G().room === i ? ' on' : ''}" data-room="${i}">${ROOMS[i].icon} ${ROOMS[i].short || ROOMS[i].name}</button>`);
      return `<div class="dev-loc"><b>${L.name}</b>${rooms.join('')}</div>`;
    }).join('');
    const days = Array.from({ length: api.totalDays() }, (_, d) =>
      `<button class="dev-chip${d === cur ? ' on' : ''}${api.isFound(d) ? ' found' : ''}" data-day="${d}" title="${api.dayTitle(d)}">${d + 1}${api.isFound(d) ? '✓' : ''}${api.natalDay ? api.natalDay(d) : ''}</button>`).join('');
    panel = document.createElement('div');
    panel.className = 'dev-panel';
    panel.innerHTML = `<div class="dev-card">
      <div class="dev-head"><h2>🛠️ Modo dev</h2><small>Progresso de teste: o de verdade está guardado e volta quando você sair.</small><button class="dev-chip red" data-act="exit">🚪 Sair do modo dev</button><button class="dev-x" data-act="close" aria-label="Fechar">✕</button></div>
      <div class="dev-cols">
        <div>
          <div class="dev-sec"><h3>📍 Ir direto (sem viagem)</h3>${locs}</div>
          <div class="dev-sec"><h3>🚗 Ver a viagem</h3><div class="dev-row">${TRIPS.map(([id, icon, label]) => `<button class="dev-chip" data-trip="${id}">${icon} ${label}</button>`).join('')}</div></div>
        </div>
        <div>
          <div class="dev-sec"><h3>📅 Dia da caça</h3><p>Hoje é o ${api.dayTitle(api.today())}. ✓ = já achou.</p><div class="dev-days">${days}</div></div>
          <div class="dev-sec"><h3>🎯 Caça</h3><div class="dev-row">
            <button class="dev-chip big" data-act="where">🔎 Onde ela está?</button>
            <button class="dev-chip big" data-act="find">📸 Achar agora</button>
            <button class="dev-chip big" data-act="mission">🎯 Cumprir a missão</button>
            <button class="dev-chip big" data-act="keys">🗝️ +5 chaves (${api.totalKeys()})</button>
          </div></div>
          <div class="dev-sec"><h3>🎉 Brincadeiras da 5.10</h3><p>Vão direto para a casa da vó (o Jack, para o quarto dela).</p><div class="dev-row">
            <button class="dev-chip big" data-act="radio">📻 Rádio</button>
            <button class="dev-chip big" data-act="tea">☕ Barraca</button>
            <button class="dev-chip big" data-act="ghost">👻 Fantasma</button>
            <button class="dev-chip big" data-act="jack">⭐ Jack</button>
          </div></div>
          <div class="dev-sec"><h3>❄️ Quintal da 5.13</h3><p>Vão direto para o quintal.</p><div class="dev-row">
            <button class="dev-chip big" data-act="snowman">☃️ Boneco</button>
            <button class="dev-chip big" data-act="pine">🌲 Pinheiro</button>
            <button class="dev-chip big" data-act="bird">🐦 Passarinho</button>
          </div></div>
          <div class="dev-sec"><h3>🎅 Noite de Natal</h3><p>Troca só a data do Natal (a caça continua no dia escolhido acima; 🌙 = dia 24 e 🎄 = dia 25 de verdade). De 17 a 24/12 aparecem a corrente de papel na tela inicial e a casinha das portinhas na sala; pule um dia para ver dois elos.</p><div class="dev-row">
            ${Object.entries(api.natalClocks || {}).map(([id, C]) => `<button class="dev-chip${api.natal().clockId() === id ? ' on' : ''}" data-natal="${id}">${C.label}</button>`).join('')}
            <button class="dev-chip${api.natal().clockId() ? '' : ' on'}" data-natal="real">🕰️ Data real</button>
          </div><div class="dev-row" style="margin-top:4px">
            <button class="dev-chip big" data-act="sleigh">🛷 Trenó agora</button>
            <button class="dev-chip big" data-act="ossvisit">🎃 Visita do Ossinho</button>
            <button class="dev-chip big" data-act="natalReset">♻️ Repor contagem, pratinho e presentes</button>
          </div></div>
          <div class="dev-sec"><h3>🎃 Vila das Abóboras</h3><p>Aulas do Ossinho: ${(st.vila && st.vila.lessons ? st.vila.lessons.length : 0)}/8.</p><div class="dev-row">
            <button class="dev-chip big" data-act="vmap">🗺️ Mapa</button>
            <button class="dev-chip big" data-act="vlesson">📚 Aula agora</button>
            <button class="dev-chip big" data-act="vroupas">👕 Roupas do Ossinho</button>
            <button class="dev-chip big" data-act="vneve">❄️ Guerra de neve</button>
            <button class="dev-chip big" data-act="varvore">🎄 Árvore torta</button>
            <button class="dev-chip big" data-act="vpedido">📜 Pedido agora</button>
            <button class="dev-chip big" data-act="vreset">♻️ Zerar a Vila</button>
          </div></div>
          <div class="dev-sec"><h3>🧹 Baba Yaga</h3><p>${st.yaga && st.yaga.met ? 'Já conhece a Vovó Yaga' : 'Ainda não conhece a Vovó Yaga'}. Voos de pilão: ${(st.yaga && st.yaga.voos) || 0}.${st.yagaOff ? ' Está desligada na Área dos pais.' : ''}</p><div class="dev-row">
            <button class="dev-chip big" data-act="yencontro">🏚️ Encontro agora</button>
            <button class="dev-chip big" data-act="yvoo">🧹 Voo do pilão</button>
            <button class="dev-chip big" data-act="yreset">♻️ Zerar a Baba Yaga</button>
          </div></div>
          <div class="dev-sec"><h3>🏭 Fábrica de Brinquedos</h3><p>Quadro da semana: ${fabLabel()}. Museu: ${(st.fabrica && st.fabrica.museum ? st.fabrica.museum.length : 0)} brinquedo(s) maluco(s).</p><div class="dev-row">
            ${['antes', 17, 18, 19, 20, 21, 22, 23, 24, 'ferias'].map((v) => `<button class="dev-chip${api.fabrica() && api.fabrica().dev.day() === v ? ' on' : ''}" data-fabday="${v}">${v === 'antes' ? '⏳ Antes' : v === 'ferias' ? '🏖️ Férias' : `${v}/12`}</button>`).join('')}
            <button class="dev-chip${api.fabrica() && api.fabrica().dev.day() == null ? ' on' : ''}" data-fabday="real">🕰️ Data real</button>
          </div><div class="dev-row" style="margin-top:4px">
            <button class="dev-chip big" data-act="fconvite">✉️ Convite</button>
            <button class="dev-chip big" data-act="fmontar">🔧 Montagem</button>
            <button class="dev-chip big" data-act="fcarta">📮 Siga um brinquedo</button>
            <button class="dev-chip big" data-act="ftarefa">⭐ Tarefa do dia</button>
            <button class="dev-chip big" data-act="fquadro">📋 Quadro</button>
            <button class="dev-chip big" data-act="fmuseu">🏛️ Museu</button>
            <button class="dev-chip big" data-act="ferros">🔍 Novos 3 erros</button>
            <button class="dev-chip big" data-act="fskires">🎿 Esquis com o Resmungo</button>
            <button class="dev-chip big" data-act="freset">♻️ Zerar a Fábrica</button>
          </div></div>
          ${api.resmungo && api.resmungo() ? api.resmungo().devHTML() : ''}
          <div class="dev-sec"><h3>🔓 Liberar tudo</h3><p>Desligue para testar os cadeados, as chaves e a cartinha da vó.</p><div class="dev-row">
            <button class="dev-chip big${st.unlockAll ? ' on' : ''}" data-act="unlock">${st.unlockAll ? '🔓 Tudo liberado' : '🔒 Com cadeados'}</button>
          </div></div>
        </div>
      </div>
    </div>`;
    document.getElementById('app').appendChild(panel);
    panel.addEventListener('click', (ev) => {
      if (ev.target === panel) { close(); return; }
      const b = ev.target.closest('button');
      if (!b) return;
      api.play('tap');
      if (b.dataset.room) goTo(+b.dataset.room);
      else if (b.dataset.trip) trip(b.dataset.trip);
      else if (b.dataset.day) { close(); api.enterGame(+b.dataset.day, api.isFound(+b.dataset.day)); }
      else if (b.dataset.fabday) {
        close();
        const v = b.dataset.fabday;
        if (api.fabrica()) api.fabrica().dev.setDay(v === 'real' ? null : /^\d+$/.test(v) ? +v : v);
        api.toast(`🏭 Quadro da Fábrica: ${fabLabel()}`);
      } else if (b.dataset.natal) { close(); api.natal().devClock(b.dataset.natal === 'real' ? null : b.dataset.natal); }
      else act(b.dataset.act);
    });
  }

  // o dia do quadro da Fábrica (o modo dev pode trocar)
  function fabLabel() {
    const f = api.fabrica && api.fabrica();
    if (!f) return '—';
    const C = f.cal();
    const tag = f.dev.day() == null ? ' (data real)' : '';
    return (C.phase === 'antes' ? 'antes do dia 17' : C.phase === 'ferias' ? 'férias dos elfos' : `dia ${C.day}/12`) + tag;
  }
  // ---------- atalhos ----------
  async function goTo(i) {
    close();
    ensureGame();
    const loc = locOf(i);
    // Vila: vai direto para o lugar, sem o mapa de cima
    if (loc === 'vila') {
      if (G().loc !== 'vila') await api.travelTo('vila', { skip: true, vroom: i });
      else if (G().room !== i) api.enterVilaRoom(i);
      return;
    }
    if (loc !== G().loc) await api.travelTo(loc, { skip: true });
    const p = api.player();
    if (p) { if (p.mode === 'act') p.endAct(); p.teleport(i * RW + 220, 478); }
    api.goRoom(i, false);
  }
  async function hop(loc) { if (G().loc !== loc) await api.travelTo(loc, { skip: true }); }
  async function trip(kind) {
    close();
    ensureGame();
    const here = () => G().loc;
    if (kind === 'ponte') await api.travelTo(here() === 'silvana' ? 'casa' : 'silvana', { whale: true });
    else if (kind === 'serra') {
      if (here() === 'silvana' || here() === 'vila') await hop('casa');
      await api.travelTo(here() === 'praia' ? 'casa' : 'praia');
    } else if (kind === 'bike') {
      if (here() !== 'casa' && here() !== 'lucia') await hop('casa');
      await api.travelTo(here() === 'lucia' ? 'casa' : 'lucia');
    } else if (kind === 'portal') await api.travelTo(here() === 'vila' ? 'casa' : 'vila');
    else if (kind === 'globo') await api.travelTo(here() === 'fabrica' ? 'casa' : 'fabrica');
    else if (kind === 'ski') {
      if (here() === 'fabrica') await hop('casa');
      await api.travelTo('fabrica');
    }
  }
  // mostra a Charllotte do dia com um anel piscando (e, se pedir, já toca nela)
  async function where(find) {
    close();
    ensureGame();
    const g = G();
    if (!g.h) return;
    if (find && g.found) { api.toast('📸 Hoje ela já foi achada! Escolha outro dia no painel.', 3000); return; }
    const loc = locOf(g.h.room);
    if (loc !== g.loc) await api.travelTo(loc, { skip: true, vroom: loc === 'vila' ? g.h.room : undefined });
    else if (loc === 'vila' && g.room !== g.h.room) api.enterVilaRoom(g.h.room);
    // a criança sai da frente do esconderijo
    const p = api.player();
    const hx = g.h.room * RW + g.h.x;
    if (p && Math.abs(p.x - hx) < 170) { if (p.mode === 'act') p.endAct(); p.teleport(g.h.x < 550 ? hx + 330 : hx - 330, 478); }
    api.goRoom(g.h.room, false);
    await wait(500);
    const ch = g.ch;
    if (!ch) return;
    const box = ch.closest('.ctr');
    if (find && box) { box.classList.add('open'); await wait(350); }
    let r = ch.getBoundingClientRect();
    if (!r.width && box) r = box.getBoundingClientRect();
    const size = Math.max(60, Math.max(r.width, r.height) + 26);
    const ring = document.createElement('div');
    ring.className = 'dev-ring';
    Object.assign(ring.style, { left: `${r.x + r.width / 2 - size / 2}px`, top: `${r.y + r.height / 2 - size / 2}px`, width: `${size}px`, height: `${size}px` });
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), find ? 1200 : 3500);
    if (find) {
      await wait(500);
      api.handleTap(ch, r.x + r.width / 2, r.y + r.height / 2);
    } else api.toast(box ? '🔎 Ela está aqui, dentro do móvel!' : `🔎 Ela está aqui! (${ROOMS[g.h.room].name})`, 3000);
  }
  async function act(id) {
    const st = api.state;
    // v5.25: atalhos do Resmungo (res:<travessura> vai até o cômodo dela antes)
    if (id && id.startsWith('res:') && api.resmungo && api.resmungo()) {
      const R = api.resmungo();
      const k = id.slice(4);
      const at = R.devRoom(k);
      if (at) { await goTo(at.room); await wait(700); } else { close(); ensureGame(); }
      if (k === 'bike') { R.devAct('bike'); await trip('bike'); return; }
      await R.devAct(k);
      return;
    }
    switch (id) {
      case 'close': close(); break;
      case 'where': where(false); break;
      case 'find': where(true); break;
      case 'mission': {
        close();
        ensureGame();
        const d = G().day;
        if (api.missionDone(d)) { api.toast('🎯 A missão deste dia já foi cumprida.'); break; }
        await api.completeMission(d);
        api.updateMissionBtn();
        break;
      }
      // brincadeiras da 5.10 (a rádio e o fantasma não entram logo depois de achar a Charllotte nem com a câmera aberta)
      case 'radio':
        await goTo(LOCATIONS.silvana.first + 2);
        await wait(700);
        if (!api.silvana() || !api.silvana().radio()) api.toast('📻 Agora não dá: tente de novo daqui a pouquinho.');
        break;
      case 'tea':
        await goTo(LOCATIONS.silvana.first + 2);
        await wait(500);
        if (api.silvana()) api.silvana().ctx('cha');
        break;
      case 'ghost':
        await goTo(LOCATIONS.silvana.first + 1);
        await wait(900);
        if (!api.silvana() || !api.silvana().ghost()) api.toast('👻 Agora não dá: tente de novo daqui a pouquinho.');
        break;
      case 'jack': {
        await goTo(3);
        await wait(900);
        const el = document.querySelector('[data-cat="jack"]');
        if (!el) { api.toast('⭐ O Jack ainda não chegou neste dia da caça.'); break; }
        const r = el.getBoundingClientRect();
        api.handleTap(el, r.x + r.width / 2, r.y + r.height / 2);
        break;
      }
      case 'vmap':
        close();
        ensureGame();
        if (G().loc !== 'vila') await api.travelTo('vila', { skip: true });
        else api.vila().openMap();
        break;
      case 'vlesson': {
        close();
        ensureGame();
        const v = api.vila();
        if (!v.lessons.some((L) => !v.st().lessons.includes(L.id))) { api.toast('🎓 O Ossinho já aprendeu as 8 aulas. Use ♻️ Zerar a Vila.'); break; }
        v.st().lessonDay = '';
        api.save();
        const room = v.ossRoom();
        if (G().loc !== 'vila') await api.travelTo('vila', { skip: true, vroom: room });
        else if (G().room !== room) api.enterVilaRoom(room);
        await wait(400);
        v.lessonFlow();
        break;
      }
      // v5.17: as brincadeiras novas da Vila
      case 'vroupas':
      case 'vneve':
      case 'varvore': {
        close();
        ensureGame();
        const room = { vroupas: 22, vneve: 23, varvore: 7 }[id];
        if (G().loc !== 'vila') await api.travelTo('vila', { skip: true, vroom: room });
        else if (G().room !== room) api.enterVilaRoom(room);
        await wait(500);
        const v = api.vila();
        if (id === 'vroupas') v.openCloset(); else if (id === 'vneve') v.snowFight(); else v.treeFlow();
        break;
      }
      case 'vpedido': {
        close();
        ensureGame();
        const v = api.vila();
        if (v.st().lessons.length < v.lessons.length) { api.toast('📜 O pedido do dia só começa depois das 8 aulas. Use 📚 Aula agora.'); break; }
        delete v.st().req; // sorteia um pedido novo
        api.save();
        const room = v.ossRoom();
        if (G().loc !== 'vila') await api.travelTo('vila', { skip: true, vroom: room });
        else if (G().room !== room) api.enterVilaRoom(room);
        await wait(500);
        v.reqTalk();
        break;
      }
      case 'vreset':
        close();
        st.vila = {};
        api.save();
        api.toast('♻️ A Vila voltou ao começo (aulas, brinquedos, xilofone e mapa).');
        break;
      // v5.18: a Vovó Yaga (yaga.js)
      case 'yencontro': {
        close();
        ensureGame();
        if (st.yagaOff) { api.toast('🧹 A Baba Yaga está desligada na Área dos pais.'); break; }
        if (G().loc !== 'vila') await api.travelTo('vila', { skip: true, vroom: 7 });
        else if (G().room !== 7) api.enterVilaRoom(7);
        await wait(600);
        const y = api.yaga();
        if (y.st().turnDay) { y.st().turnDay = ''; api.save(); y.setup(); } // de costas, para ver as palavras mágicas
        y.flow();
        break;
      }
      case 'yvoo':
        close();
        ensureGame();
        await wait(300);
        api.yaga().dev.fly();
        break;
      case 'yreset':
        close();
        api.yaga().dev.reset();
        api.toast('♻️ A Baba Yaga voltou ao começo (encontro, voos, lenço e enfeite).');
        break;
      // v5.25: a Fábrica de Brinquedos do Polo Norte (fabrica.js)
      // v5.28: a próxima descida de esquis tem o Resmungo de snowboard
      case 'fskires':
        if (api.resmungo && api.resmungo()) api.resmungo().devAct('bike');
        await trip('ski');
        break;
      case 'fconvite':
        close();
        ensureGame();
        await api.fabrica().invite();
        break;
      case 'fmontar':
      case 'fmuseu':
      case 'fquadro':
      case 'fcarta':
      case 'ftarefa': {
        const f = api.fabrica();
        await goTo(id === 'fcarta' ? 24 : 25);
        await wait(500);
        if (id === 'fmontar') f.montagemFlow();
        else if (id === 'fmuseu') f.openMuseum();
        else if (id === 'fquadro') f.openBoard();
        else if (id === 'fcarta') f.followFlow();
        else {
          const C = f.cal();
          if (C.phase !== 'semana') api.toast('⭐ Tarefa só de 17 a 24/12: escolha um dia no quadro do painel.', 3200);
          else f.taskFlow(C.day);
        }
        break;
      }
      case 'ferros':
        close();
        api.fabrica().dev.newErros();
        api.toast('🔍 Os elfos esconderam 3 erros novos pela Fábrica.');
        break;
      case 'freset':
        close();
        api.fabrica().dev.reset();
        api.toast('♻️ A Fábrica voltou ao começo (convite, museu, tarefas e 3 erros). O gorro de Chefe continua no provador.');
        break;
      case 'ossvisit':
        close();
        ensureGame();
        if (G().loc !== 'casa') await api.travelTo('casa', { skip: true });
        await wait(400);
        api.vila().visit();
        break;
      // 5.13: boneco de neve, pinheiro e o passarinho (só vem com comedouro ou pinha no pinheiro)
      case 'snowman':
        await goTo(5);
        await wait(500);
        api.snowFlow();
        break;
      case 'pine':
        await goTo(5);
        await wait(500);
        api.pineFlow();
        break;
      case 'bird':
        await goTo(5);
        await wait(700);
        if (!api.birdSpots()) api.toast('🐦 Coloque um comedouro ou uma pinha no pinheiro (aba 🌲 Lá fora) primeiro!', 3400);
        else if (!api.birdVisit()) api.toast('🐦 Agora não dá: tente de novo daqui a pouquinho.');
        break;
      case 'sleigh':
        close();
        ensureGame();
        api.natal().devSleigh();
        break;
      case 'natalReset':
        close();
        // v5.23: a corrente e as portinhas da contagem também voltam ao começo (o natal.devReset monta a tela de novo)
        if (api.contagem && api.contagem()) api.contagem().devReset();
        api.natal().devReset();
        break;
      case 'keys':
        st.devKeys = (st.devKeys || 0) + 5;
        api.save();
        api.updateKeysChip(true);
        api.checkMedals();
        api.toast(`🗝️ Agora são ${api.totalKeys()} chaves douradas.`);
        open();
        break;
      case 'unlock':
        // liga/desliga e recarrega (os cadeados são desenhados na montagem da cena)
        st.unlockAll = !st.unlockAll;
        api.save();
        location.reload();
        break;
      case 'exit':
        if (!confirm('Sair do modo dev?\n\nO jogo volta para o progresso de verdade. O que foi feito no teste é descartado.')) break;
        api.exitDev();
        {
          const u = new URL(location.href);
          u.searchParams.delete('dev');
          location.replace(u.toString());
        }
        break;
      default: break;
    }
  }

  return { open, close };
}
