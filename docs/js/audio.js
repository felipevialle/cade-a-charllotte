// Efeitos sonoros sintetizados (sem arquivos de áudio).
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

export function unlockAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch { ctx = null; }
  return ctx;
}

function tone(freq, start, dur, { type = 'sine', gain = 0.18, slideTo = null, dest = null } = {}) {
  const a = unlockAudio();
  if (!a || muted) return;
  const t0 = a.currentTime + start;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(dest || a.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function bell(freq, start, dur = 0.9, gain = 0.14, dest = null) {
  tone(freq, start, dur, { gain, dest });
  tone(freq * 2.76, start, dur * 0.5, { gain: gain * 0.25, dest });
  tone(freq * 5.4, start, dur * 0.25, { gain: gain * 0.1, dest });
}

function noise(start, dur, gain = 0.25, freq = 2000) {
  const a = unlockAudio();
  if (!a || muted) return;
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  const g = a.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(a.destination);
  src.start(a.currentTime + start);
}

export const sfx = {
  tap() { tone(700, 0, 0.08, { type: 'triangle', gain: 0.12 }); },
  open() { tone(320, 0, 0.18, { type: 'triangle', gain: 0.14, slideTo: 640 }); },
  close() { tone(560, 0, 0.16, { type: 'triangle', gain: 0.12, slideTo: 260 }); },
  boing() { tone(220, 0, 0.3, { type: 'sine', gain: 0.2, slideTo: 520 }); },
  squeak() { tone(1200, 0, 0.12, { type: 'square', gain: 0.05, slideTo: 1800 }); tone(1500, 0.12, 0.1, { type: 'square', gain: 0.04, slideTo: 1100 }); },
  quack() { tone(420, 0, 0.14, { type: 'sawtooth', gain: 0.08, slideTo: 300 }); tone(400, 0.17, 0.14, { type: 'sawtooth', gain: 0.08, slideTo: 280 }); },
  jingle() { [0, 0.09, 0.18, 0.27].forEach((t, i) => bell(1318 + i * 60, t, 0.4, 0.07)); },
  sparkle() { [0, 0.06, 0.12, 0.18, 0.24].forEach((t, i) => tone(1500 + i * 220, t, 0.18, { gain: 0.06 })); },
  click() { tone(1800, 0, 0.03, { type: 'square', gain: 0.06 }); },
  wind() { noise(0, 0.6, 0.12, 600); },
  puff() { noise(0, 0.3, 0.25, 1200); },
  splash() { noise(0, 0.35, 0.2, 2500); tone(900, 0.05, 0.15, { gain: 0.05, slideTo: 500 }); },
  flush() { noise(0, 1.1, 0.25, 500); tone(300, 0.1, 0.9, { gain: 0.05, slideTo: 120 }); },
  cuckoo() { tone(784, 0, 0.18, { gain: 0.14 }); tone(622, 0.22, 0.25, { gain: 0.14 }); },
  beep() { tone(880, 0, 0.08, { type: 'square', gain: 0.05 }); tone(1320, 0.1, 0.08, { type: 'square', gain: 0.05 }); },
  whoosh() { noise(0, 0.4, 0.2, 900); tone(200, 0, 0.4, { gain: 0.06, slideTo: 900 }); },
  found() {
    [523, 659, 784, 1047].forEach((f, i) => bell(f, i * 0.11, 0.7, 0.13));
    bell(1568, 0.5, 1.2, 0.1);
  },
  shutter() { noise(0, 0.06, 0.5, 3000); noise(0.08, 0.05, 0.35, 2000); },
  star(i) { bell(880 * Math.pow(1.26, i), 0, 0.6, 0.12); },
  cold() { tone(330, 0, 0.25, { type: 'triangle', gain: 0.1, slideTo: 220 }); },
  hot() { tone(660, 0, 0.18, { type: 'triangle', gain: 0.1, slideTo: 990 }); },
  locked() { tone(200, 0, 0.12, { type: 'square', gain: 0.05 }); tone(160, 0.13, 0.15, { type: 'square', gain: 0.05 }); },
  page() { noise(0, 0.15, 0.12, 3500); },
  nope() { tone(520, 0, 0.14, { type: 'triangle', gain: 0.14, slideTo: 380 }); tone(380, 0.16, 0.22, { type: 'triangle', gain: 0.14, slideTo: 240 }); },
  choo() { tone(660, 0, 0.25, { type: 'square', gain: 0.05 }); tone(784, 0, 0.25, { type: 'square', gain: 0.04 }); noise(0.05, 0.3, 0.12, 1500); },
  neigh() { tone(700, 0, 0.5, { type: 'sawtooth', gain: 0.05, slideTo: 1100 }); tone(900, 0.3, 0.3, { type: 'sawtooth', gain: 0.04, slideTo: 500 }); },
  woof() { tone(300, 0, 0.12, { type: 'sawtooth', gain: 0.1, slideTo: 180 }); tone(320, 0.2, 0.12, { type: 'sawtooth', gain: 0.1, slideTo: 190 }); },
  tweet() { tone(2400, 0, 0.08, { gain: 0.07, slideTo: 3200 }); tone(2600, 0.12, 0.08, { gain: 0.07, slideTo: 3400 }); },
  crackle() { noise(0, 0.08, 0.2, 2500); noise(0.12, 0.06, 0.2, 3000); noise(0.22, 0.08, 0.15, 2000); },
  santa() { noise(0, 0.15, 0.12, 3500); bell(1318, 0.05, 0.5, 0.06); },
  clean() { tone(900, 0, 0.1, { gain: 0.1, slideTo: 1600 }); tone(1600, 0.08, 0.15, { gain: 0.06 }); },
  meow() {
    const a = unlockAudio();
    if (!a || muted) return;
    const t0 = a.currentTime;
    const base = 480 + Math.random() * 160;
    const o = a.createOscillator();
    const f = a.createBiquadFilter();
    const g = a.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(base, t0);
    o.frequency.linearRampToValueAtTime(base * 1.7, t0 + 0.14);
    o.frequency.linearRampToValueAtTime(base * 1.1, t0 + 0.5);
    f.type = 'bandpass';
    f.Q.value = 3;
    f.frequency.setValueAtTime(900, t0);
    f.frequency.linearRampToValueAtTime(1800, t0 + 0.15);
    f.frequency.linearRampToValueAtTime(1000, t0 + 0.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    o.connect(f).connect(g).connect(a.destination);
    o.start(t0);
    o.stop(t0 + 0.6);
  },
  purr() {
    const a = unlockAudio();
    if (!a || muted) return;
    const t0 = a.currentTime;
    const o = a.createOscillator();
    const lfo = a.createOscillator();
    const lg = a.createGain();
    const g = a.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 55;
    lfo.frequency.value = 24;
    lg.gain.value = 0.05;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.06, t0 + 0.2);
    g.gain.linearRampToValueAtTime(0.0001, t0 + 1.4);
    lfo.connect(lg).connect(g.gain);
    const f = a.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 300;
    o.connect(f).connect(g).connect(a.destination);
    o.start(t0);
    lfo.start(t0);
    o.stop(t0 + 1.5);
    lfo.stop(t0 + 1.5);
  },
  bubble() { [0, 0.12, 0.22].forEach((t, i) => tone(300 + i * 120, t, 0.12, { type: 'sine', gain: 0.1, slideTo: 600 + i * 150 })); },
  bones() { [0, 0.07, 0.14, 0.21].forEach((t, i) => tone([1046, 1318, 1175, 1568][i], t, 0.12, { type: 'triangle', gain: 0.1 })); },
  magic() { [0, 0.08, 0.16, 0.24, 0.32, 0.4].forEach((t, i) => bell(784 * Math.pow(1.12, i), t, 0.5, 0.07)); },
  gift() { noise(0, 0.25, 0.15, 3000); [523, 784, 1047].forEach((f, i) => bell(f, 0.15 + i * 0.1, 0.6, 0.1)); },
  reward() { [784, 988, 1175, 1568, 1976].forEach((f, i) => bell(f, i * 0.08, 0.5, 0.09)); },
  nham() { noise(0, 0.07, 0.22, 1800); noise(0.11, 0.06, 0.18, 1500); },
  pop() { tone(500, 0, 0.09, { type: 'sine', gain: 0.14, slideTo: 1100 }); },
  yawn() { tone(520, 0, 0.7, { type: 'triangle', gain: 0.08, slideTo: 260 }); },
  shower() { noise(0, 1.6, 0.05, 5000); },
  horn() { [0, 0.42].forEach((t) => { tone(220, t, 0.34, { type: 'sawtooth', gain: 0.06 }); tone(277, t, 0.34, { type: 'sawtooth', gain: 0.045 }); }); },
  ribbit() { tone(180, 0, 0.12, { type: 'square', gain: 0.06, slideTo: 260 }); tone(200, 0.16, 0.14, { type: 'square', gain: 0.06, slideTo: 300 }); },
  capy() { tone(900, 0, 0.09, { type: 'sine', gain: 0.08, slideTo: 1200 }); tone(950, 0.14, 0.09, { type: 'sine', gain: 0.07, slideTo: 1250 }); },
  scrub() { noise(0, 0.07, 0.1, 3800); noise(0.14, 0.07, 0.1, 3400); },
  // ações 11 a 14 do balão (v5.5)
  hiss() { noise(0, 0.55, 0.07, 6500); },
  // bike (v5.6): campainha "trim-trim" e estrelinha
  ring() { [0, 0.17].forEach((t) => { bell(1760, t, 0.4, 0.09); bell(2350, t + 0.02, 0.3, 0.05); }); },
  coin() { tone(1320, 0, 0.07, { type: 'triangle', gain: 0.08 }); tone(1760, 0.06, 0.12, { type: 'triangle', gain: 0.08 }); },
  // choro do Tomás (de perto e de outro cômodo)
  cry() { tone(560, 0, 0.45, { type: 'triangle', gain: 0.07, slideTo: 760 }); tone(740, 0.45, 0.7, { type: 'triangle', gain: 0.07, slideTo: 470 }); tone(600, 1.25, 0.5, { type: 'triangle', gain: 0.05, slideTo: 420 }); },
  // zumbido de mosquito (bem baixinho)
  buzz() { tone(640, 0, 0.9, { type: 'sawtooth', gain: 0.012, slideTo: 700 }); tone(660, 0.9, 0.5, { type: 'sawtooth', gain: 0.008, slideTo: 610 }); },
  cryFar() { tone(560, 0, 0.45, { type: 'triangle', gain: 0.025, slideTo: 760 }); tone(740, 0.45, 0.7, { type: 'triangle', gain: 0.025, slideTo: 470 }); },
  laugh() { [0, 0.15, 0.3, 0.45, 0.6].forEach((t, i) => tone(660 - i * 30, t, 0.1, { type: 'triangle', gain: 0.1, slideTo: 540 - i * 30 })); },
  achoo() {
    tone(480, 0, 0.5, { type: 'triangle', gain: 0.06, slideTo: 680 });
    tone(540, 0.55, 0.45, { type: 'triangle', gain: 0.07, slideTo: 800 });
    noise(1.1, 0.28, 0.35, 2600);
    tone(1100, 1.1, 0.2, { type: 'sawtooth', gain: 0.05, slideTo: 380 });
  },
  scare() { tone(700, 0, 0.12, { type: 'square', gain: 0.05, slideTo: 1500 }); tone(1500, 0.12, 0.3, { type: 'triangle', gain: 0.08, slideTo: 900 }); },
  // vinheta da Rádio Biricutico FM do tio Lucas (v5.10)
  // risquinho de disco, as notinhas com eco e a buzininha no fim
  radio() {
    noise(0, 0.09, 0.18, 1400);
    noise(0.11, 0.12, 0.15, 900);
    [523, 659, 784, 1047].forEach((f, i) => { bell(f, 0.3 + i * 0.11, 0.45, 0.08); bell(f, 0.52 + i * 0.11, 0.4, 0.03); bell(f, 0.74 + i * 0.11, 0.35, 0.012); });
    [0, 0.16].forEach((t) => tone(880, 1.05 + t, 0.1, { type: 'square', gain: 0.045 }));
  },
  // "Uuuuuh!" do fantasma de lençol (v5.10): um uivo de brincadeira, nada assustador
  boo() {
    tone(330, 0, 0.8, { type: 'sine', gain: 0.1, slideTo: 440 });
    tone(440, 0.8, 0.9, { type: 'sine', gain: 0.09, slideTo: 300 });
    tone(332, 0.05, 1.6, { type: 'triangle', gain: 0.03, slideTo: 362 });
  },
};

export function play(name) {
  try { (sfx[name] || sfx.tap)(); } catch { /* sem som */ }
}

// ---------- música ----------
export const PIANO = [262, 294, 330, 349, 392, 440, 494, 523];
export function playNote(freq, start = 0, dur = 0.5) {
  try { bell(freq, start, dur, 0.13); } catch { /* sem som */ }
}

// v5.15: xilofone de ossinhos (som de madeira oca, curtinho)
export function playXylo(freq, start = 0, dur = 0.5) {
  try {
    tone(freq * 2, start, Math.min(0.7, dur + 0.15), { type: 'triangle', gain: 0.16 });
    tone(freq * 8, start, 0.06, { type: 'sine', gain: 0.05 });
  } catch { /* sem som */ }
}

// nome da nota (C4, Fs4, Bb4...) → frequência
export function freqOf(name) {
  const m = /^([A-G])(s|b)?(\d)$/.exec(name);
  if (!m) return 523;
  const n = (+m[3] + 1) * 12 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === 's' ? 1 : m[2] === 'b' ? -1 : 0);
  return 440 * Math.pow(2, (n - 69) / 12);
}

// formato antigo: cada "-" alonga a nota (colcheia = 2 semicolcheias)
const old = (str) => str.split(' ').map((tok) => `${tok.replace(/-/g, '')}:${(1 + (tok.match(/-/g) || []).length) * 2}`).join(' ');
const rep = (str, n) => Array(n).fill(str).join(' ');

// Músicas de Natal tradicionais, de domínio público (só a melodia, tocada nota por nota).
// Formato: NOTA:duração em semicolcheias (R = pausa). unit = segundos por semicolcheia.
const CAROL_OST = 'Bb4:4 A4:2 Bb4:2 G4:4';
export const SONG_BOOK = {
  jingle: { name: 'Jingle Bells', unit: 0.13, notes: old('E5 E5 E5- E5 E5 E5- E5 G5 C5 D5 E5-- F5 F5 F5 F5 F5 E5 E5 E5 E5 D5 D5 E5 D5- G5-') },
  wewish: { name: 'We Wish You a Merry Christmas', unit: 0.13, notes: old('D5 G5 G5 A5 G5 Fs5 E5 E5 E5 A5 A5 B5 A5 G5 Fs5 D5 D5 B5 B5 C6 B5 A5 G5 E5 D5 D5 E5 A5 Fs5 G5-') },
  // Noite Feliz (Gruber, 1818)
  silent: { name: 'Noite Feliz', unit: 0.15, notes: 'G4:3 A4:1 G4:2 E4:6 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 B4:6 C5:4 C5:2 G4:6 A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 ' +
    'A4:4 A4:2 C5:3 B4:1 A4:2 G4:3 A4:1 G4:2 E4:6 D5:4 D5:2 F5:3 D5:1 B4:2 C5:6 E5:4 R:2 C5:3 G4:1 E4:2 G4:3 F4:1 D4:2 C4:10 R:2' },
  // O Pinheirinho (O Tannenbaum, tradicional alemã)
  tannenbaum: { name: 'O Pinheirinho', unit: 0.11, notes: 'G4:2 C5:3 C5:1 C5:4 D5:4 E5:3 E5:1 E5:6 E5:2 D5:2 E5:2 F5:4 B4:4 D5:4 C5:4 R:2 ' +
    'G5:2 G5:2 E5:2 A5:6 G5:2 G5:2 F5:2 F5:6 F5:2 F5:2 D5:2 G5:6 F5:2 F5:2 E5:2 E5:4 R:2 ' +
    'G4:2 C5:3 C5:1 C5:4 D5:4 E5:3 E5:1 E5:6 E5:2 D5:2 E5:2 F5:4 B4:4 D5:4 C5:8' },
  // Deck the Halls (tradicional galesa)
  deck: { name: 'Deck the Halls', unit: 0.1, notes: `${rep('G5:6 F5:2 E5:4 D5:4 C5:4 D5:4 E5:4 C5:4 D5:2 E5:2 F5:2 D5:2 E5:6 D5:2 C5:4 B4:4 C5:8', 2)} ` +
    'D5:6 E5:2 F5:4 D5:4 E5:6 F5:2 G5:4 D5:4 E5:2 F5:2 G5:4 A5:2 B5:2 C6:4 B5:4 A5:4 G5:8 ' +
    'G5:6 F5:2 E5:4 D5:4 C5:4 D5:4 E5:4 C5:4 A5:2 A5:2 A5:2 A5:2 G5:6 F5:2 E5:4 D5:4 C5:8' },
  // Joy to the World (Lowell Mason, 1839)
  joy: { name: 'Joy to the World', unit: 0.12, notes: 'C5:4 B4:3 A4:1 G4:6 F4:2 E4:4 D4:4 C4:6 G4:2 A4:6 A4:2 B4:6 B4:2 C5:14 ' +
    `${rep('C5:2 C5:2 B4:2 A4:2 G4:2 G4:3 F4:1 E4:2', 2)} E4:2 E4:2 E4:2 E4:2 E4:1 F4:1 G4:6 F4:1 E4:1 D4:2 D4:2 D4:2 D4:1 E4:1 F4:6 E4:1 D4:1 ` +
    'E4:2 C5:4 A4:2 G4:3 F4:1 E4:2 F4:2 E4:4 D4:4 C4:8' },
  // Carol of the Bells (Shchedryk, Leontovych, 1914)
  carol: { name: 'Carol of the Bells', unit: 0.1, notes: `${rep(CAROL_OST, 4)} ${rep('D5:4 C5:2 D5:2 Bb4:4', 2)} ` +
    'G5:4 G5:2 G5:2 F5:2 Eb5:2 D5:4 D5:2 D5:2 C5:2 Bb4:2 C5:4 C5:2 C5:2 D5:2 C5:2 G4:4 G4:2 G4:2 G4:4 ' +
    `${rep('D4:2 E4:2 Fs4:2 G4:2 A4:2 Bb4:2 C5:2 D5:2 C5:4 Bb4:4', 2)} ${rep(CAROL_OST, 2)} G4:12` },
  // The First Noel (tradicional inglesa) — cabe nas 8 teclas do piano de brinquedo
  noel: { name: 'The First Noel', unit: 0.12, notes: 'E4:2 D4:2 C4:6 D4:2 E4:2 F4:2 G4:8 A4:2 B4:2 C5:4 B4:4 A4:4 G4:8 A4:2 B4:2 C5:4 B4:4 A4:4 G4:4 A4:4 B4:4 C5:4 G4:4 F4:4 E4:8 ' +
    'E4:2 D4:2 C4:6 D4:2 E4:2 F4:2 G4:8 C5:2 B4:2 A4:8 A4:4 G4:8 C5:4 B4:4 A4:4 G4:4 A4:4 B4:4 C5:4 G4:4 F4:4 E4:8' },
  // Hark! The Herald Angels Sing (Mendelssohn, 1840)
  hark: { name: 'Hark! The Herald Angels Sing', unit: 0.11, notes: 'C4:4 F4:4 F4:6 E4:2 F4:4 A4:4 A4:4 G4:4 C5:4 C5:4 C5:6 Bb4:2 A4:4 G4:4 A4:8 ' +
    'C4:4 F4:4 F4:6 E4:2 F4:4 A4:4 A4:4 G4:4 C5:4 G4:4 G4:6 E4:2 E4:4 D4:4 C4:8' },
  // Rock-a-bye Baby (canção de ninar americana, c. 1886) — tocada duas vezes, bem devagar
  rockabye: { name: 'Rock-a-bye Baby', unit: 0.16, notes: rep('A3:2 C4:2 A4:2 G4:4 F4:2 A3:2 C4:2 F4:2 E4:6 Bb3:2 C4:2 Bb4:2 A4:4 G4:2 G4:2 F4:2 D4:2 C4:6 ' +
    'A3:2 C4:2 A4:2 G4:4 F4:2 A3:2 C4:2 F4:2 E4:4 G3:2 G3:2 D4:2 Bb4:2 A4:4 F4:2 G4:2 D4:2 E4:2 F4:6', 2) },
  // God Rest Ye Merry, Gentlemen (tradicional inglesa)
  godrest: { name: 'God Rest Ye Merry, Gentlemen', unit: 0.09, notes: `${rep('E4:4 E4:4 B4:4 B4:4 A4:4 G4:4 Fs4:4 E4:4 D4:4 E4:4 Fs4:4 G4:4 A4:4 B4:12', 2)} ` +
    'B4:4 C5:4 A4:4 B4:4 C5:4 D5:4 E5:4 B4:4 A4:4 G4:4 E4:4 Fs4:4 G4:4 A4:8 G4:4 A4:4 B4:8 C5:4 B4:4 B4:4 A4:4 G4:4 Fs4:4 E4:8 G4:2 Fs4:2 E4:4 ' +
    'A4:8 G4:4 A4:4 B4:4 C5:4 D5:4 E5:4 B4:4 A4:4 G4:4 Fs4:4 E4:12' },
};

// linha do tempo: [{ t, name, dur }] em segundos
export function songTimeline(id) {
  const song = SONG_BOOK[id];
  if (!song) return [];
  let t = 0;
  return song.notes.split(/\s+/).filter(Boolean).map((tok) => {
    const [name, len] = tok.split(':');
    const dur = (+len || 2) * song.unit;
    const ev = { t, name, dur };
    t += dur;
    return ev;
  });
}
export const songLength = (id) => songTimeline(id).reduce((s, e) => s + e.dur, 0);

let bus = null;
let songListener = null;
let songTimer = 0;
export function onSongChange(fn) { songListener = fn; }
let nowPlaying = null;
const tellSong = (id) => { nowPlaying = id; try { if (songListener) songListener(id); } catch { /* */ } };
// qual música está tocando agora (null = nenhuma)
export const songNow = () => nowPlaying;
export function stopSong() {
  clearTimeout(songTimer);
  tellSong(null);
  const a = ctx;
  if (!bus || !a) return;
  try {
    bus.gain.setTargetAtTime(0, a.currentTime, 0.08);
    const b = bus;
    setTimeout(() => { try { b.disconnect(); } catch { /* */ } }, 600);
  } catch { /* */ }
  bus = null;
}

// toca uma música (para a que estiver tocando). Sem id: alterna entre as mais animadas.
const DANCE = ['jingle', 'wewish', 'deck', 'godrest'];
let danceIdx = 0;
export function playSong(id = null, { gain = 0.13 } = {}) {
  const key = id && SONG_BOOK[id] ? id : DANCE[danceIdx++ % DANCE.length];
  stopSong();
  const a = unlockAudio();
  const tl = songTimeline(key);
  const total = tl.reduce((s, e) => s + e.dur, 0);
  if (!a || muted) return total;
  bus = a.createGain();
  bus.gain.value = 1;
  bus.connect(a.destination);
  for (const ev of tl) if (ev.name !== 'R') bell(freqOf(ev.name), ev.t, Math.max(0.35, ev.dur * 1.4) + 0.15, gain, bus);
  tellSong(key);
  songTimer = setTimeout(() => tellSong(null), total * 1000 + 600);
  return total;
}
