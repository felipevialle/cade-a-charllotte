// Piano "toque junto" (v5.7): a tecla certa acende e espera ela tocar, sem pressa.
// As músicas cabem nas 8 teclas do piano de brinquedo do quarto (dó a dó).
import { PIANO, playNote } from './audio.js';

const NOTE = { C4: 0, D4: 1, E4: 2, F4: 3, G4: 4, A4: 5, B4: 6, C5: 7 };
const KEY_NAMES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si', 'Dó'];
const KEY_COLORS = ['#FF5C7A', '#FF9F43', '#FFD23F', '#7BD389', '#4FC3F7', '#5D8CF2', '#9B6BF2', '#FF6FA3'];

// melodias de domínio público ("nota:duração", em unidades)
export const LESSONS = [
  {
    id: 'estrelinha', icon: '⭐', name: 'Brilha, brilha, estrelinha', unit: 0.1,
    notes: 'C4:4 C4:4 G4:4 G4:4 A4:4 A4:4 G4:8 F4:4 F4:4 E4:4 E4:4 D4:4 D4:4 C4:8 ' +
      'G4:4 G4:4 F4:4 F4:4 E4:4 E4:4 D4:8 G4:4 G4:4 F4:4 F4:4 E4:4 E4:4 D4:8 ' +
      'C4:4 C4:4 G4:4 G4:4 A4:4 A4:4 G4:8 F4:4 F4:4 E4:4 E4:4 D4:4 D4:4 C4:8',
  },
  {
    id: 'jingle', icon: '🔔', name: 'Jingle Bells', unit: 0.075,
    notes: 'E4:4 E4:4 E4:8 E4:4 E4:4 E4:8 E4:4 G4:4 C4:6 D4:2 E4:16 ' +
      'F4:4 F4:4 F4:6 F4:2 F4:4 E4:4 E4:4 E4:2 E4:2 E4:4 D4:4 D4:4 E4:4 D4:8 G4:8 ' +
      'E4:4 E4:4 E4:8 E4:4 E4:4 E4:8 E4:4 G4:4 C4:6 D4:2 E4:16 ' +
      'F4:4 F4:4 F4:6 F4:2 F4:4 E4:4 E4:4 E4:2 E4:2 G4:4 G4:4 F4:4 D4:4 C4:16',
  },
  {
    id: 'noel', icon: '🌟', name: 'The First Noel', unit: 0.12,
    notes: 'E4:2 D4:2 C4:6 D4:2 E4:2 F4:2 G4:8 A4:2 B4:2 C5:4 B4:4 A4:4 G4:8 A4:2 B4:2 C5:4 B4:4 A4:4 G4:4 A4:4 B4:4 C5:4 G4:4 F4:4 E4:8 ' +
      'E4:2 D4:2 C4:6 D4:2 E4:2 F4:2 G4:8 C5:2 B4:2 A4:8 A4:4 G4:8 C5:4 B4:4 A4:4 G4:4 A4:4 B4:4 C5:4 G4:4 F4:4 E4:8',
  },
];

const seqOf = (song) => song.notes.trim().split(/\s+/).map((tok) => {
  const [n, d] = tok.split(':');
  return { k: NOTE[n], dur: (+d || 4) * song.unit };
});

// abre o piano grande; done = { [id]: true } das músicas que ela já tocou inteiras
// devolve a lista das músicas que ela terminou nesta vez
// v5.15: o mesmo "toque junto" vira o xilofone de ossinhos do Coreto da Vila (title, cls, voice = som da tecla, band = enfeite no topo)
export function openPianoLesson({ done = {}, onKey = () => {}, sfx = () => {}, title = '🎹 Aprender música', cls = '', voice = null, band = '', onWin = () => {} } = {}) {
  const note = voice || playNote;
  return new Promise((resolve) => {
    const finished = [];
    const el = document.createElement('div');
    el.className = `trip pianolesson ${cls}`;
    el.innerHTML = `<div class="pn-top"><button class="round-btn pn-close" aria-label="Fechar">✖️</button><h2 class="pn-title">${title}</h2><span class="pn-count"></span></div>${band}
      <div class="pn-pick"></div>
      <div class="pn-play hidden">
        <div class="pn-dots"></div>
        <div class="pn-say">Toque na tecla que está brilhando!</div>
        <div class="pn-keys">${KEY_COLORS.map((c, i) => `<button class="pn-key" data-k="${i}" style="--kc:${c}"><span class="pn-arrow">⬇️</span><b>${KEY_NAMES[i]}</b></button>`).join('')}</div>
        <div class="pn-btns"><button class="big-btn grey pn-back">⬅️ Músicas</button><button class="big-btn blue pn-listen">▶️ Ouvir</button></div>
      </div>`;
    document.getElementById('app').appendChild(el);
    const $ = (s) => el.querySelector(s);
    const keys = [...el.querySelectorAll('.pn-key')];
    let song = null;
    let seq = [];
    let pos = 0;
    let demo = [];
    let demoOn = false;
    let finishedNow = false;

    const stopDemo = () => { demo.forEach(clearTimeout); demo = []; demoOn = false; keys.forEach((k) => k.classList.remove('hit')); $('.pn-listen').textContent = '▶️ Ouvir'; };
    const flash = (i, ms = 220) => { const k = keys[i]; if (!k) return; k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), ms); };
    const say = (t) => { $('.pn-say').textContent = t; };

    function renderPick() {
      stopDemo();
      song = null;
      $('.pn-title').textContent = title;
      $('.pn-count').textContent = '';
      $('.pn-play').classList.add('hidden');
      const pick = $('.pn-pick');
      pick.classList.remove('hidden');
      pick.innerHTML = `<p>Escolha uma música. A tecla certa vai brilhar e esperar você tocar!</p><div class="pn-songs">${LESSONS.map((s) =>
        `<button class="pn-song" data-s="${s.id}"><span>${s.icon}</span><b>${s.name}</b><small>${done[s.id] || finished.includes(s.id) ? '✅ Já tocou!' : `${seqOf(s).length} notas`}</small></button>`).join('')}</div>`;
      pick.querySelectorAll('.pn-song').forEach((b) => b.addEventListener('click', () => { sfx('tap'); start(LESSONS.find((s) => s.id === b.dataset.s)); }));
    }

    function renderDots() {
      $('.pn-dots').innerHTML = seq.map((n, i) => `<i class="${i < pos ? 'ok' : i === pos ? 'now' : ''}" style="--kc:${KEY_COLORS[n.k]}"></i>`).join('');
      $('.pn-count').textContent = `${Math.min(pos, seq.length)} / ${seq.length}`;
      keys.forEach((k, i) => k.classList.toggle('next', !finishedNow && pos < seq.length && seq[pos].k === i));
    }

    function start(s) {
      song = s;
      seq = seqOf(s);
      pos = 0;
      finishedNow = false;
      $('.pn-pick').classList.add('hidden');
      $('.pn-play').classList.remove('hidden');
      $('.pn-title').textContent = `${s.icon} ${s.name}`;
      say('Toque na tecla que está brilhando!');
      renderDots();
    }

    // toca a música inteira, com as teclas acendendo
    function listen() {
      if (demoOn) { stopDemo(); return; }
      demoOn = true;
      $('.pn-listen').textContent = '⏹️ Parar';
      let t = 0;
      seq.forEach((n) => {
        const at = t;
        demo.push(setTimeout(() => { note(PIANO[n.k], 0, Math.max(0.25, n.dur * 1.4)); flash(n.k, Math.max(140, n.dur * 800)); }, at * 1000));
        t += n.dur;
      });
      demo.push(setTimeout(stopDemo, t * 1000 + 300));
    }

    function press(i) {
      stopDemo();
      note(PIANO[i], 0, 0.6);
      flash(i);
      onKey(i);
      if (!song || finishedNow) return;
      if (seq[pos].k !== i) {
        const right = keys[seq[pos].k];
        right.classList.remove('shake');
        void right.offsetWidth;
        right.classList.add('shake');
        setTimeout(() => right.classList.remove('shake'), 420);
        say(`Quase! Agora é o ${KEY_NAMES[seq[pos].k]} que está brilhando 😉`);
        return;
      }
      pos++;
      if (pos >= seq.length) { renderDots(); win(); return; }
      if (pos % 7 === 0) say(['Isso!', 'Muito bem!', 'Que lindo!', 'Continua!', 'Uau!'][Math.floor(pos / 7) % 5]);
      renderDots();
    }

    function win() {
      finishedNow = true;
      keys.forEach((k) => k.classList.remove('next'));
      if (!finished.includes(song.id)) finished.push(song.id);
      onWin(song.id);
      sfx('reward');
      say(`🎉 Você tocou ${song.name} inteirinha! Ouça como ficou...`);
      setTimeout(() => { if (song && finishedNow) listen(); }, 900);
    }

    keys.forEach((k) => k.addEventListener('pointerdown', (ev) => { ev.preventDefault(); press(+k.dataset.k); }));
    $('.pn-listen').addEventListener('click', () => { sfx('tap'); listen(); });
    $('.pn-back').addEventListener('click', () => { sfx('tap'); renderPick(); });
    $('.pn-close').addEventListener('click', () => {
      sfx('tap');
      stopDemo();
      el.classList.add('bye');
      setTimeout(() => el.remove(), 380);
      resolve(finished);
    });
    renderPick();
  });
}
