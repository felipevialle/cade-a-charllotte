// Fábrica de Brinquedos do Polo Norte: os cômodos 24 Correio das Cartinhas, 25 Linha de Montagem e 26 Expedição.
// Uma esteira atravessa a Fábrica: cartinha → montagem → pintura → teste → embrulho → etiqueta de rota → saco.
// Aqui NÃO tem esconderijo: a Charllotte está em missão especial na casa da criança (a mesa dela fica vazia).
// O Papai Noel nunca aparece de frente: só a porta entreaberta, as botas, a caneca e o "Ho ho ho!".
// K = kit de desenho do art.js. Coordenadas locais do cômodo (0..1100 x 0..540). FLOOR = 330. Este arquivo NÃO importa o art.js.
import { toySVG } from './fabrica-montagem.js';

export const FB = { CORREIO: 24, MONTAGEM: 25, EXPEDICAO: 26 };
export const BELT_Y = 262; // em cima da esteira (onde o brinquedo anda)
// onde fica cada parada do brinquedo na esteira (cômodo, x local)
export const STOPS = {
  cartinha: [24, 930], montagem: [25, 270], pintura: [25, 480], aprovacao: [25, 665], teste: [25, 860],
  embrulho: [26, 150], etiqueta: [26, 350], saco: [26, 505],
};
// as tarefas da semana (17 a 24/12): onde fica a estação de cada dia (cômodo, x, y da plaquinha)
export const STATIONS = {
  17: { room: 24, x: 930, y: 132, icon: '📮', name: 'Cartinhas' },
  18: { room: 25, x: 270, y: 168, icon: '🔧', name: 'Montagem' },
  19: { room: 26, x: 150, y: 96, icon: '🎁', name: 'Embrulho' },
  20: { room: 26, x: 985, y: 112, icon: '🦌', name: 'Renas' },
  21: { room: 24, x: 352, y: 36, icon: '🍪', name: 'Cozinha da Mamãe Noel' },
  22: { room: 26, x: 730, y: 62, icon: '🛷', name: 'Trenó' },
  23: { room: 26, x: 362, y: 36, icon: '🗺️', name: 'Mapa da rota' },
  24: { room: 26, x: 515, y: 196, icon: '🎄', name: 'Saco do Papai Noel' },
};
// as renas da Fábrica (4, como no trenó do jogo; nenhuma de nariz vermelho)
export const RENAS = ['Pipoca', 'Biscoito', 'Nevasca', 'Faísca'];

// bandeirinhas desenhadas em SVG (o Windows mostra as bandeiras em emoji como siglas: US, GB...)
// cc: us, gb, fr, cz, cl, ar, jp. Desenho em 30 x 20; o <svg> de dentro corta o que passa da borda.
function flagInner(cc) {
  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const st = (cx, cy, Ro, ri) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? ri : Ro; d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)} `; } return `${d}Z`; };
  let s = '';
  switch (cc) {
    case 'us':
      s = R(0, 0, 30, 20, '#FFFFFF') + [0, 2, 4, 6, 8, 10, 12].map((i) => R(0, (i * 20) / 13, 30, 20 / 13 + 0.05, '#C8102E')).join('') + R(0, 0, 12.5, 10.8, '#3C3B6E') +
        [2.5, 5.4, 8.3].map((y) => [2, 4.8, 7.6, 10.4].map((x) => `<circle cx="${x}" cy="${y}" r=".65" fill="#FFFFFF"/>`).join('')).join('');
      break;
    case 'gb':
      s = R(0, 0, 30, 20, '#012169') + '<path d="M0 0 L30 20 M30 0 L0 20" stroke="#FFFFFF" stroke-width="4"/><path d="M0 0 L30 20 M30 0 L0 20" stroke="#C8102E" stroke-width="1.4"/>' +
        R(12.5, 0, 5, 20, '#FFFFFF') + R(0, 7.5, 30, 5, '#FFFFFF') + R(13.5, 0, 3, 20, '#C8102E') + R(0, 8.5, 30, 3, '#C8102E');
      break;
    case 'fr': s = R(0, 0, 10, 20, '#0055A4') + R(10, 0, 10, 20, '#FFFFFF') + R(20, 0, 10, 20, '#EF4135'); break;
    case 'cz': s = R(0, 0, 30, 10, '#FFFFFF') + R(0, 10, 30, 10, '#D7141A') + '<path d="M0 0 L15 10 L0 20 Z" fill="#11457E"/>'; break;
    case 'cl': s = R(0, 0, 30, 10, '#FFFFFF') + R(0, 10, 30, 10, '#D52B1E') + R(0, 0, 10, 10, '#0039A6') + `<path d="${st(5, 5.3, 3.4, 1.4)}" fill="#FFFFFF"/>`; break;
    case 'ar': s = R(0, 0, 30, 6.7, '#74ACDF') + R(0, 6.7, 30, 6.6, '#FFFFFF') + R(0, 13.3, 30, 6.7, '#74ACDF') + '<circle cx="15" cy="10" r="2.3" fill="#F6B40E" stroke="#C9871A" stroke-width=".4"/>'; break;
    case 'jp': s = R(0, 0, 30, 20, '#FFFFFF') + '<circle cx="15" cy="10" r="6" fill="#BC002D"/>'; break;
    default: s = R(0, 0, 30, 20, '#E8EEF4');
  }
  return `${s}<rect x=".4" y=".4" width="29.2" height="19.2" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".8"/>`;
}
// dentro de um desenho SVG: canto de cima à esquerda em (x, y), largura w
export function flagArt(cc, x, y, w = 30) {
  return `<svg x="${x}" y="${y}" width="${w}" height="${(w * 2) / 3}" viewBox="0 0 30 20" preserveAspectRatio="none">${flagInner(cc)}</svg>`;
}
// no meio de um texto (janelas, cartões): um <svg> pequenininho
export function flagSVG(cc, w = 22) {
  return `<svg class="fb-flag" viewBox="0 0 30 20" width="${w}" height="${Math.round((w * 2) / 3)}" style="display:inline-block;vertical-align:-3px;border-radius:2px" aria-hidden="true">${flagInner(cc)}</svg>`;
}

const esc = (t) => String(t || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const FONT = 'font-family="Fredoka, Arial Rounded MT Bold, Arial, sans-serif" font-weight="700"';
const SCRIPT = 'font-family="Patrick Hand, Comic Sans MS, cursive"';

// ======================= ELFO (pés no chão em 0,0; uns 150 de altura) =======================
// o: { tunic, trim, hat, skin, hair, pose: stand|wave|hold|up|cheer|sleep, prop: clipboard|hammer|letter|brush|fork|cocoa, glasses, braids, bigHat, pj }
export function elfSVG(K, o = {}) {
  const { r, c, e, p, line } = K;
  const tunic = o.pj ? '#4A6FD8' : o.tunic || '#2FA35F';
  const trim = o.pj ? '#FFFFFF' : o.trim || '#D9263D';
  const hatC = o.pj ? '#4A6FD8' : o.hat || trim;
  const skin = o.skin || '#F6CFAE';
  const hair = o.hair || '#9A5B33';
  const pose = o.pose || 'stand';
  const stripe = o.pj ? '#FFD23F' : o.stripe || '#D9263D';
  const leg = (x) => r(x, -34, 9, 30, '#FFFFFF', 3) + r(x, -28, 9, 5, stripe) + r(x, -18, 9, 5, stripe);
  const shoe = (x, s) => p(`M${x - 8 * s} -2 Q${x} -10 ${x + 9 * s} -5 Q${x + 15 * s} -6 ${x + 15 * s} -13 Q${x + 21 * s} -4 ${x + 10 * s} 1 Q${x} 3 ${x - 8 * s} -2 Z`, o.pj ? '#8CA6F0' : '#7A4A2A');
  const arm = (s) => {
    const sx = 15 * s;
    let path; let hand;
    if (pose === 'wave' && s > 0) { path = `M${sx} -76 Q28 -90 30 -104`; hand = [31, -107]; }
    else if (pose === 'cheer') { path = `M${sx} -76 Q${26 * s} -92 ${28 * s} -108`; hand = [28 * s, -111]; }
    else if (pose === 'up') { path = `M${sx} -78 Q${13 * s} -98 ${6 * s} -114`; hand = [5 * s, -117]; }
    else if (pose === 'hold') { path = `M${sx} -76 Q${17 * s} -62 ${7 * s} -58`; hand = [6 * s, -58]; }
    else { path = `M${sx} -76 Q${23 * s} -62 ${20 * s} -50`; hand = [20 * s, -48]; }
    return `<g class="el-arm${s > 0 ? 'R' : 'L'}">${line(path, tunic, 8)}${c(hand[0], hand[1], 5, skin)}</g>`;
  };
  let prop = '';
  switch (o.prop) {
    case 'clipboard': prop = r(-13, -78, 26, 32, '#A0703F', 3) + r(-10, -73, 20, 25, '#FFFFFF', 2) + r(-5, -80, 10, 6, '#9AA7B4', 2) + line('M-6 -66 L6 -66 M-6 -60 L6 -60 M-6 -54 L3 -54', '#7FA6C9', 1.6) + line('M-8 -66 l1.5 1.5 l2.5 -3', '#2FA35F', 1.4); break;
    case 'letter': prop = r(-12, -68, 24, 16, '#FFFFFF', 2, 'stroke="#D6CFC2" stroke-width="1"') + p('M-12 -68 L0 -59 L12 -68', 'none', 'stroke="#D6CFC2" stroke-width="1.2"') + c(0, -58, 2.6, '#D9263D'); break;
    case 'cocoa': prop = r(-8, -70, 16, 15, '#FFFFFF', 3) + e(0, -70, 8, 2.4, '#7A4A2A') + line('M8 -66 Q14 -63 8 -59', '#FFFFFF', 2.4); break;
    case 'fork': prop = line('M24 -112 L24 -2', '#A0703F', 3) + line('M18 -118 L18 -108 M24 -120 L24 -108 M30 -118 L30 -108 M18 -108 L30 -108', '#9AA7B4', 2); break;
    default: break;
  }
  const eyes = o.sleep || pose === 'sleep'
    ? line('M-10 -97 Q-6.5 -94 -3 -97 M3 -97 Q6.5 -94 10 -97', '#3B2A2A', 1.8)
    : c(-6.5, -97, 2.7, '#2B2B2B') + c(6.5, -97, 2.7, '#2B2B2B') + c(-5.6, -98, 0.9, '#FFFFFF') + c(7.4, -98, 0.9, '#FFFFFF');
  const glasses = o.glasses ? c(-6.5, -97, 5.6, 'none', 'stroke="#3A2A20" stroke-width="1.6"') + c(6.5, -97, 5.6, 'none', 'stroke="#3A2A20" stroke-width="1.6"') + line('M-1 -97 L1 -97', '#3A2A20', 1.6) : '';
  const braids = o.braids ? line('M-15 -94 Q-21 -80 -16 -66', hair, 5) + line('M15 -94 Q21 -80 16 -66', hair, 5) + c(-16, -64, 3, trim) + c(16, -64, 3, trim) : '';
  const hat = o.bigHat
    ? p('M-21 -104 Q-14 -150 16 -150 Q38 -148 36 -126 Q32 -134 22 -132 Q14 -120 21 -104 Z', hatC) + r(-22, -110, 44, 9, '#FFFFFF', 4.5) + c(36, -122, 6, '#F2C14E')
    : o.pj
      ? p('M-19 -107 Q-6 -146 22 -142 Q34 -138 40 -118 Q30 -126 22 -124 Q14 -118 19 -107 Z', hatC) + r(-20, -111, 40, 8, '#FFFFFF', 4) + c(41, -116, 6, '#FFFFFF')
      : p('M-19 -107 Q-8 -150 30 -150 Q12 -138 19 -107 Z', hatC) + r(-20, -111, 40, 8, '#FFFFFF', 4) + c(30, -150, 5.5, '#F2C14E') + c(31.5, -151.5, 1.6, '#FFF6C9');
  const tunicPath = 'M-23 -33 L-17 -39 L-11 -33 L-5 -39 L1 -33 L7 -39 L13 -33 L19 -39 L23 -33 L15 -80 L-15 -80 Z';
  const pjDots = o.pj ? [[-10, -66], [8, -60], [-4, -46], [12, -44], [-14, -48]].map(([x, y]) => c(x, y, 2, '#FFD23F')).join('') : '';
  return `<g class="elf">${e(0, 1, 24, 5, '#000', 'opacity=".14"')}${leg(-13)}${leg(4)}${shoe(-9, -1)}${shoe(9, 1)}
    ${arm(-1)}
    ${p(tunicPath, tunic)}${pjDots}${line('M-23 -33 L-17 -39 L-11 -33 L-5 -39 L1 -33 L7 -39 L13 -33 L19 -39 L23 -33', trim, 3)}
    ${o.pj ? '' : r(-19, -54, 38, 6, '#3A2A20', 2) + r(-5, -55, 10, 8, '#F2C14E', 2) + r(-2.5, -53, 5, 4, '#3A2A20')}
    ${p('M-16 -80 L16 -80 L12 -72 L6 -77 L0 -70 L-6 -77 L-12 -72 Z', trim)}
    ${braids}
    ${p('M-16 -100 L-33 -112 L-17 -89 Z', skin)}${p('M16 -100 L33 -112 L17 -89 Z', skin)}${p('M-18 -99 L-28 -107 L-18 -93 Z', '#F2A6A0', 'opacity=".6"')}${p('M18 -99 L28 -107 L18 -93 Z', '#F2A6A0', 'opacity=".6"')}
    ${c(0, -97, 18, skin)}${p('M-17 -101 Q-16 -114 0 -114 Q16 -114 17 -101 Q10 -107 0 -106 Q-10 -107 -17 -101 Z', hair)}
    ${eyes}${glasses}${c(-11, -90, 3.6, '#FF9DA8', 'opacity=".55"')}${c(11, -90, 3.6, '#FF9DA8', 'opacity=".55"')}${c(0, -92, 2.3, '#F2A08A')}
    ${o.sleep || pose === 'sleep' ? e(0, -86, 3, 2.2, '#8C3B3B') : line('M-5 -87 Q0 -83 5 -87', '#8C3B3B', 1.8)}
    ${hat}${prop}${arm(1)}</g>`;
}
// a assistente (calma, de prancheta) e o aprendiz atrapalhado
export const LILA = { tunic: '#2A9D8F', trim: '#F2C14E', hat: '#2A9D8F', hair: '#5A3A22', glasses: true, braids: true, prop: 'clipboard', pose: 'hold', stripe: '#2A9D8F' };
export const BIJU = { tunic: '#F28C28', trim: '#2FA35F', hat: '#2FA35F', hair: '#C9822E', bigHat: true, stripe: '#2FA35F' };

// rede de dormir com um elfo de pijama (férias dos elfos)
function hammock(K, x1, x2, y, sag = 40) {
  const { c, p, line, txt } = K;
  const mx = (x1 + x2) / 2;
  return line(`M${x1} ${y} L${x1 + 20} ${y + 10} M${x2} ${y} L${x2 - 20} ${y + 10}`, '#8C5A3C', 2.4) +
    p(`M${x1 + 20} ${y + 10} Q${mx} ${y + sag * 2} ${x2 - 20} ${y + 10} Q${mx} ${y + sag * 1.4} ${x1 + 20} ${y + 10} Z`, '#F2C14E', 'stroke="#D99A2B" stroke-width="2"') +
    line(`M${x1 + 34} ${y + 18} Q${mx} ${y + sag * 1.7} ${x2 - 34} ${y + 18}`, '#E0A33A', 1.6, 'stroke-dasharray="4 5"') +
    c(mx - 34, y + sag * 0.92, 12, '#F6CFAE') + p(`M${mx - 46} ${y + sag * 0.86} Q${mx - 40} ${y + sag * 0.4} ${mx - 14} ${y + sag * 0.6} Q${mx - 26} ${y + sag * 0.72} ${mx - 34} ${y + sag * 0.8} Z`, '#4A6FD8') +
    c(mx - 14, y + sag * 0.6, 4, '#FFFFFF') + line(`M${mx - 38} ${y + sag * 0.94} Q${mx - 35} ${y + sag * 0.99} ${mx - 32} ${y + sag * 0.94}`, '#3B2A2A', 1.4) +
    p(`M${mx - 22} ${y + sag * 1.02} Q${mx + 20} ${y + sag * 0.72} ${mx + 56} ${y + sag * 0.9} Q${mx + 20} ${y + sag * 1.22} ${mx - 22} ${y + sag * 1.02} Z`, '#8CA6F0') +
    `<g class="fb-zzz">${txt(mx - 10, y + sag * 0.4, 'z', 14, '#5A6FB0')}${txt(mx + 2, y + sag * 0.2, 'Z', 18, '#5A6FB0')}</g>`;
}

// plaquinha da estação do dia: today = "HOJE!" piscando (toque abre a tarefa de Chefe); done = pronto (por ela ⭐ ou pelos elfos ✓)
function stationTag(K, d, st) {
  const S = STATIONS[d];
  if (!S || !st) return '';
  const { r, txt } = K;
  if (st === 'today') {
    return `<g class="fb-tag fb-today" data-fbtask="${d}"><g class="fb-tag-in">${r(S.x - 52, S.y - 16, 104, 30, '#D9263D', 15, 'stroke="#FFFFFF" stroke-width="3"')}${txt(S.x, S.y + 5, `⭐ HOJE! ${S.icon}`, 15, '#FFFFFF')}</g>${r(S.x - 60, S.y - 24, 120, 46, '#fff', 0, 'fill-opacity="0"')}</g>`;
  }
  const mine = st === 'mine';
  return `<g class="fb-tag fb-done" data-fbdone="${d}">${r(S.x - 44, S.y - 13, 88, 24, mine ? '#F2C14E' : '#2FA35F', 12, 'stroke="#FFFFFF" stroke-width="2.5"')}${txt(S.x, S.y + 4, mine ? '⭐ FEITO!' : '✓ PRONTO', 12.5, mine ? '#6B4A00' : '#FFFFFF')}</g>`;
}

// esteira com roletes e pés (de x0 a x1, em cima em BELT_Y)
function belt(K, x0, x1) {
  const { r, c, line } = K;
  let s = r(x0, BELT_Y + 12, x1 - x0, 14, '#9AA7B4') + r(x0, BELT_Y + 24, x1 - x0, 4, '#6E7A88');
  for (let x = x0 + 16; x < x1; x += 34) s += c(x, BELT_Y + 19, 5, '#5A6270') + c(x, BELT_Y + 19, 2, '#C9D2DC');
  for (let x = x0 + 40; x < x1 - 10; x += 190) s += r(x, BELT_Y + 28, 10, 330 - BELT_Y - 28, '#6E7A88', 2) + r(x - 6, 324, 22, 6, '#5A6270', 2);
  s += r(x0, BELT_Y, x1 - x0, 13, '#3A3F4A', 3) + line(`M${x0} ${BELT_Y + 6} L${x1} ${BELT_Y + 6}`, '#5A6270', 3, 'stroke-dasharray="10 12" class="fb-belt-move"');
  return s;
}
function cane(K, x, y0, y1, w = 20) {
  const { r, p } = K;
  let s = r(x, y0, w, y1 - y0, '#FFFFFF', w / 2);
  for (let y = y0 + 4; y < y1 - 10; y += 26) s += p(`M${x} ${y + 10} L${x + w} ${y} L${x + w} ${y + 9} L${x} ${y + 19} Z`, '#D9263D');
  return s;
}
function mezzanine(K, x0, x1, y, col = '#8C5A3C', rail = '#6B4228') {
  const { r } = K;
  let s = r(x0, y, x1 - x0, 14, col) + r(x0, y + 14, x1 - x0, 6, rail, 0, 'opacity=".8"');
  for (let x = x0 + 12; x < x1; x += 34) s += r(x, y - 34, 4, 34, rail);
  return s + r(x0, y - 40, x1 - x0, 7, col, 3);
}
function sign(K, x, y, w, text, bg = '#FFFFFF', fg = '#D9263D', size = 14) {
  const { r, txt } = K;
  return r(x - w / 2, y - 14, w, 26, bg, 10, 'stroke="#8C5A3C" stroke-width="2.5"') + txt(x, y + 5, text, size, fg);
}
const hit = (K, x, y, w, h) => K.r(x, y, w, h, '#fff', 0, 'fill-opacity="0"');

// ======================= CERTIFICADO DE ELFA-CHEFE =======================
// desenhado no tamanho 300 x 210 (origem no canto de cima); o nome vem do celular (nome())
export function certSVG(nomeIn) {
  const nm = esc(nomeIn || '');
  const size = nm.length > 12 ? 22 : 27;
  const stars = [[22, 22], [278, 22], [22, 188], [278, 188]].map(([x, y]) => `<path d="${starD(x, y, 8, 3.4)}" fill="#C9962E"/>`).join('');
  return `<rect x="0" y="0" width="300" height="210" rx="10" fill="#1F6B45"/>
    <rect x="9" y="9" width="282" height="192" rx="6" fill="#FFF6E0"/>
    <rect x="16" y="16" width="268" height="178" rx="4" fill="none" stroke="#C9962E" stroke-width="2.4"/>${stars}
    <text x="150" y="44" text-anchor="middle" font-size="13" fill="#8C5A3C" ${FONT} letter-spacing="3">CERTIFICADO</text>
    <text x="150" y="76" text-anchor="middle" font-size="31" fill="#D9263D" ${FONT}>Elfa-Chefe</text>
    <text x="150" y="96" text-anchor="middle" font-size="10.5" fill="#6B5A50" ${FONT}>da Fábrica de Brinquedos do Polo Norte</text>
    <text x="150" y="${128 + (27 - size) / 3}" text-anchor="middle" font-size="${size}" fill="#1F6B45" ${SCRIPT}>${nm}</text>
    <path d="M70 134 L230 134" stroke="#C9962E" stroke-width="1.4"/>
    <text x="150" y="152" text-anchor="middle" font-size="10.5" fill="#6B5A50" ${FONT}>o título mais importante da minha lista</text>
    <text x="96" y="182" text-anchor="middle" font-size="17" fill="#1F6B45" ${SCRIPT}>Charllotte</text>
    <path d="M62 186 L132 186" stroke="#8C5A3C" stroke-width="1"/>
    <circle cx="226" cy="174" r="19" fill="#D9263D"/><circle cx="226" cy="174" r="14" fill="none" stroke="#F2C14E" stroke-width="1.6"/>
    <path d="${starD(226, 174, 9, 3.8)}" fill="#F2C14E"/><path d="M216 190 L210 206 L218 202 L222 208 Z M236 190 L242 206 L234 202 L230 208 Z" fill="#D9263D"/>`;
}
function starD(cx, cy, R, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const rad = i % 2 ? ri : R;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return d + 'Z';
}

// ======================= OS 3 ERROS DO DIA (coisas fora do lugar para ela achar) =======================
// cada um: cômodo, centro do toque (x, y local) e o desenho
export const ERROS = [
  { id: 'patoAvesso', room: 25, x: 372, y: 248, name: 'um patinho de cabeça para baixo na esteira' },
  { id: 'peixeTinta', room: 25, x: 572, y: 230, name: 'um peixinho dentro da tinta' },
  { id: 'arvoreAvessa', room: 25, x: 330, y: 112, name: 'uma árvore de cabeça para baixo' },
  { id: 'meiaTubo', room: 24, x: 900, y: 62, name: 'uma meia presa no tubo das cartinhas' },
  { id: 'botaLampada', room: 24, x: 470, y: 36, name: 'uma bota pendurada no pisca-pisca' },
  { id: 'cenouraCartinha', room: 24, x: 160, y: 236, name: 'uma cenoura no mural das cartinhas' },
  { id: 'renaOculos', room: 26, x: 905, y: 193, name: 'uma rena de óculos escuros' },
  { id: 'sorveteSaco', room: 26, x: 540, y: 222, name: 'um sorvete saindo do saco do Papai Noel' },
  { id: 'guardaChuva', room: 26, x: 700, y: 196, name: 'um guarda-chuva aberto em cima da lona' },
  { id: 'rodaQuadrada', room: 25, x: 720, y: 318, name: 'um carrinho de roda quadrada' },
];
function erroArt(K, id) {
  const { r, c, e, p, line } = K;
  const E = ERROS.find((x) => x.id === id);
  const { x, y } = E;
  switch (id) {
    case 'patoAvesso': return `<g transform="rotate(180 ${x} ${y})">${e(x, y + 4, 14, 9, '#FFD43B')}${c(x + 8, y - 8, 8, '#FFD43B')}${p(`M${x + 15} ${y - 9} L${x + 23} ${y - 7} L${x + 15} ${y - 5} Z`, '#FF8C42')}${c(x + 10, y - 10, 1.6, '#333')}</g>`;
    case 'peixeTinta': return r(x - 16, y + 4, 32, 26, '#5A6270', 4) + e(x, y + 5, 16, 4, '#3E7CE0') + `<g transform="rotate(-30 ${x} ${y - 6})">${e(x, y - 6, 12, 6, '#FF8C1A')}${p(`M${x - 11} ${y - 6} L${x - 20} ${y - 12} L${x - 20} ${y} Z`, '#FF8C1A')}${c(x + 6, y - 7, 1.6, '#222')}</g>`;
    case 'arvoreAvessa': return `<g transform="rotate(180 ${x} ${y})">${p(`M${x} ${y - 28} L${x + 18} ${y + 6} L${x - 18} ${y + 6} Z`, '#2FA35F')}${p(`M${x} ${y - 40} L${x + 13} ${y - 14} L${x - 13} ${y - 14} Z`, '#3FB06A')}${r(x - 4, y + 6, 8, 8, '#8C5A3C')}${c(x - 6, y - 8, 2.4, '#D9263D')}${c(x + 6, y - 2, 2.4, '#F2C14E')}</g>`;
    case 'meiaTubo': return p(`M${x - 6} ${y - 18} L${x + 6} ${y - 18} L${x + 6} ${y + 8} Q${x + 6} ${y + 14} ${x + 14} ${y + 14} Q${x + 20} ${y + 14} ${x + 20} ${y + 20} Q${x + 20} ${y + 26} ${x + 12} ${y + 26} L${x + 2} ${y + 26} Q${x - 6} ${y + 26} ${x - 6} ${y + 16} Z`, '#2FA35F') + r(x - 6, y - 8, 12, 4, '#FFFFFF') + r(x - 6, y + 2, 12, 4, '#FFFFFF');
    case 'botaLampada': return line(`M${x} ${y - 14} L${x} ${y - 4}`, '#3F3A5A', 1.6) + p(`M${x - 8} ${y - 4} L${x + 4} ${y - 4} L${x + 4} ${y + 14} L${x + 16} ${y + 16} Q${x + 18} ${y + 24} ${x + 12} ${y + 24} L${x - 8} ${y + 24} Z`, '#2B2B2B') + r(x - 10, y - 6, 16, 5, '#FFFFFF', 2);
    case 'cenouraCartinha': return `<g transform="rotate(-35 ${x} ${y})">${p(`M${x - 4} ${y - 16} L${x + 4} ${y - 16} L${x} ${y + 18} Z`, '#FF8C1A')}${line(`M${x - 2} ${y - 6} L${x + 2} ${y - 6} M${x - 2} ${y + 2} L${x + 1} ${y + 2}`, '#D96B00', 1.2)}${p(`M${x} ${y - 16} L${x - 6} ${y - 26} M${x} ${y - 16} L${x + 6} ${y - 26} M${x} ${y - 16} L${x} ${y - 27}`, 'none', 'stroke="#2FA35F" stroke-width="2.4" stroke-linecap="round"')}</g>`;
    case 'renaOculos': return r(x - 15, y - 5, 13, 9, '#1E1F24', 3) + r(x + 2, y - 5, 13, 9, '#1E1F24', 3) + line(`M${x - 2} ${y - 2} L${x + 2} ${y - 2}`, '#1E1F24', 2) + r(x - 13, y - 4, 4, 2.4, '#FFFFFF', 1, 'opacity=".6"');
    case 'sorveteSaco': return p(`M${x - 9} ${y} L${x + 9} ${y} L${x} ${y + 22} Z`, '#E0A85A') + line(`M${x - 6} ${y + 4} L${x + 4} ${y + 12} M${x + 6} ${y + 4} L${x - 3} ${y + 14}`, '#B07A3A', 1.2) + c(x - 4, y - 5, 7.5, '#FF9EC0') + c(x + 5, y - 7, 7, '#FFF4E0') + c(x, y - 14, 6, '#8C5A3C') + c(x + 1, y - 20, 2.6, '#D9263D');
    case 'guardaChuva': return line(`M${x} ${y - 20} L${x} ${y + 14} Q${x} ${y + 20} ${x + 6} ${y + 18}`, '#3A2A20', 2.4) + p(`M${x - 26} ${y - 16} Q${x} ${y - 46} ${x + 26} ${y - 16} Q${x + 17} ${y - 22} ${x + 9} ${y - 16} Q${x} ${y - 23} ${x - 9} ${y - 16} Q${x - 17} ${y - 22} ${x - 26} ${y - 16} Z`, '#9B6FE0') + p(`M${x - 9} ${y - 16} Q${x} ${y - 46} ${x + 9} ${y - 16} Q${x} ${y - 23} ${x - 9} ${y - 16} Z`, '#FFD23F', 'opacity=".9"');
    default: return r(x - 22, y - 16, 44, 16, '#3E7CE0', 4) + r(x - 10, y - 26, 20, 11, '#3E7CE0', 3) + r(x - 7, y - 23, 14, 7, '#CFEFFF', 2) + r(x - 20, y - 4, 12, 12, '#2B2B33', 1) + r(x + 8, y - 4, 12, 12, '#2B2B33', 1);
  }
}
// er: { id, got, res (é de um travesso de fora), def + svg (erro de fora, que não está em ERROS), tuft (marca desenhada por cima) }
function errosLayer(K, room, list = []) {
  return `<g class="fb-erros">${list.map((er) => ({ er, E: er.def || ERROS.find((x) => x.id === er.id) })).filter(({ E }) => E && E.room === room).map(({ er, E }) =>
    `<g class="fb-erro${er.got ? ' got' : ''}${er.res ? ' fb-res' : ''}" data-erro="${E.id}">${er.def ? er.svg || '' : erroArt(K, E.id)}${er.tuft || ''}<circle class="fb-erro-ring" cx="${E.x}" cy="${E.y}" r="30" fill="none" stroke="#D9263D" stroke-width="5"/>${K.c(E.x, E.y, 34, '#fff', 'fill-opacity="0"')}</g>`).join('')}</g>`;
}

// ======================= 24 · CORREIO DAS CARTINHAS =======================
function correio(K, F) {
  const { r, c, e, p, line, txt } = K;
  const fab = F.fab || {};
  const vac = fab.phase === 'ferias';
  const nm = esc(F.nome || '');
  let planks = '';
  for (let x = 0; x < 1100; x += 55) planks += r(x, -900, 2, 1230, '#C98F55', 0, 'opacity=".45"');
  const lights = K.bulbs([0, 22], [550, 64], [1100, 22], 0.045);
  // cozinha da Mamãe Noel lá em cima (a janelinha do mezanino), com biscoitos e fumacinha
  const kitchen = `<g class="fb-it" data-fb="kitchen">${r(70, 14, 236, 92, '#7A4A2A', 10)}${r(80, 22, 216, 70, '#FFE3B8', 5)}
    ${r(84, 54, 208, 6, '#B5763E')}${[100, 136, 172].map((x) => r(x, 40, 30, 14, '#C9965A', 3) + [0, 10, 20].map((k) => c(x + 5 + k, 46, 3.4, '#D99A55')).join('')).join('')}
    ${r(214, 30, 60, 22, '#FFFFFF', 4)}${txt(244, 46, '❤️', 12, '#D9263D')}${line('M212 70 L280 76', '#C08A5A', 6)}${c(208, 70, 4, '#A0703F')}${c(284, 76, 4, '#A0703F')}
    <g class="steam">${line('M118 36 Q112 26 118 16 Q124 8 118 0', '#FFFFFF', 3, 'opacity=".8"')}${line('M154 36 Q148 26 154 16', '#FFFFFF', 3, 'opacity=".7"')}</g>
    ${r(92, 86, 192, 22, '#D9263D', 8)}${txt(188, 102, 'COZINHA DA MAMÃE NOEL', 11, '#FFFFFF')}</g>`;
  const mez = mezzanine(K, 0, 560, 146) + cane(K, 34, 166, 330) + cane(K, 526, 166, 330);
  // um elfo empurrando um carrinho de cartinhas no mezanino
  const mezElf = vac ? '' : `<g class="fb-elf fb-bob" data-elf="carrinho"><g transform="translate(410 146) scale(.5)">${elfSVG(K, { tunic: '#D9263D', trim: '#2FA35F', pose: 'hold' })}</g>${r(422, 120, 46, 22, '#B5763E', 3)}${r(426, 112, 38, 10, '#FFFFFF', 2)}${c(430, 144, 4, '#3A2A20')}${c(460, 144, 4, '#3A2A20')}${hit(K, 386, 60, 92, 90)}</g>`;
  // o mural das cartinhas (a dela é só um envelope fechado, com estrela)
  const flags = ['us', 'gb', 'fr', 'cz', 'cl', 'ar', 'jp'];
  const notes = [[106, 196, -6], [150, 190, 5], [196, 200, -3], [110, 248, 4], [196, 252, -5], [250, 258, 6], [150, 272, -4]].map(([x, y, a], i) =>
    `<g transform="rotate(${a} ${x} ${y})">${r(x - 18, y - 14, 36, 28, i % 2 ? '#FFF6E0' : '#FFFFFF', 2, 'stroke="#E2D6C0" stroke-width="1"')}${line(`M${x - 12} ${y - 4} L${x + 10} ${y - 4} M${x - 12} ${y + 2} L${x + 6} ${y + 2}`, '#9AA7B4', 1.2)}${flagArt(flags[i], x + 3, y + 4, 13)}${c(x, y - 13, 2.6, ['#D9263D', '#3E7CE0', '#2FA35F', '#F2C14E'][i % 4])}</g>`).join('');
  const mine = `<g class="fb-it" data-fb="myLetter"><g transform="rotate(4 252 204)">${r(228, 188, 48, 32, '#D9263D', 3)}${p('M228 188 L252 206 L276 188', 'none', 'stroke="#B01E31" stroke-width="2"')}${p(starD(252, 210, 7, 3), '#F2C14E')}${c(252, 186, 3, '#F2C14E')}</g>
    ${txt(252, 236, nm ? `de ${nm}` : '', 9, '#7A4A2A')}${hit(K, 222, 180, 60, 60)}</g>`;
  const mural = `<g class="fb-it" data-fb="mural">${r(84, 172, 210, 128, '#8C5A3C', 8)}${r(92, 180, 194, 112, '#D4A86C', 4)}${[[110, 220], [180, 230], [240, 280], [130, 286]].map(([x, y]) => c(x, y, 1.6, '#B5884C')).join('')}${notes}
    ${r(126, 160, 128, 22, '#FFFFFF', 8, 'stroke="#8C5A3C" stroke-width="2"')}${txt(190, 176, 'CARTINHAS 📮', 12, '#D9263D')}</g>${mine}`;
  // a mesa da Charllotte (vazia: ela está em missão especial na casa da criança)
  const polas = [0, 1, 2, 3].map((k) => {
    const x = 326 + k * 50;
    const y = 192 + (k % 2 ? 6 : 0);
    const a = [-6, 4, -3, 6][k];
    return `<g transform="rotate(${a} ${x + 20} ${y})">${r(x, y, 40, 46, '#FFFFFF', 2, 'stroke="#E2DDD5" stroke-width="1"')}${r(x + 4, y + 4, 32, 30, '#BFE3F7')}${p(starD(x + 20, y + 19, 6, 2.6), '#FFFFFF', 'opacity=".8"')}<image class="fb-pola" data-i="${k}" x="${x + 4}" y="${y + 4}" width="32" height="30" preserveAspectRatio="xMidYMid slice"/>${r(x + 16, y - 6, 8, 10, '#C08A5A', 2)}</g>`;
  }).join('');
  const desk = `<g class="fb-it" data-fb="desk">${line('M312 186 Q420 206 528 186', '#8C5A3C', 2)}${polas}
    ${r(318, 262, 196, 12, '#B5763E', 4)}${r(324, 274, 184, 30, '#9A6238', 3)}${r(330, 304, 10, 26, '#7A4A2A', 2)}${r(492, 304, 10, 26, '#7A4A2A', 2)}${r(404, 280, 26, 4, '#F2C14E', 2)}
    ${r(352, 250, 6, 12, '#8C5A3C')}${r(480, 250, 6, 12, '#8C5A3C')}${r(334, 212, 170, 40, '#FFF6E0', 6, 'stroke="#C9962E" stroke-width="2.5"')}${txt(419, 228, 'Em missão especial', 12, '#D9263D')}${txt(419, 244, nm ? `na casa da ${nm}` : 'na sua casa', nm.length > 10 ? 10.5 : 12, '#1F6B45')}
    ${r(330, 246, 14, 16, '#FFFFFF', 3)}${line('M344 250 Q350 253 344 258', '#FFFFFF', 2)}${c(337, 246, 4, '#D9263D')}
    <g transform="translate(490 330) scale(.8)">${r(-20, -56, 40, 8, '#D9263D', 4)}${r(-18, -56, 6, 56, '#B01E31', 2)}${r(12, -56, 6, 56, '#B01E31', 2)}${r(-22, -86, 44, 32, '#D9263D', 10)}${p('M0 -64 C-8 -72 -14 -64 -8 -58 L0 -52 L8 -58 C14 -64 8 -72 0 -64 Z', '#FFFFFF')}</g>
    ${hit(K, 312, 180, 210, 150)}</g>`;
  // o escritório do Papai Noel: porta entreaberta, botas enormes e a caneca de chocolate (ele nunca aparece)
  const office = `<g class="fb-it" data-fb="noelDoor">${r(592, 96, 166, 234, '#6B3A22', 6)}${r(604, 108, 142, 222, '#FFC86B')}
    ${r(606, 150, 40, 150, '#C98A3E', 0, 'opacity=".55"')}${[166, 196, 226, 256].map((y) => r(608, y, 36, 4, '#A0663A', 0, 'opacity=".6"')).join('')}${e(700, 330, 70, 10, '#FFE08A', 'opacity=".5"')}
    <g class="fb-door">${p('M604 108 L668 122 L668 316 L604 330 Z', '#8C4A2A')}${p('M612 124 L660 134 L660 214 L612 208 Z', '#7A3E22', 'opacity=".6"')}${p('M612 226 L660 228 L660 306 L612 316 Z', '#7A3E22', 'opacity=".6"')}${c(656, 226, 5, '#F2C14E')}</g>
    ${p('M604 330 L746 330 L840 420 L560 420 Z', '#FFE08A', 'opacity=".22"')}
    ${r(612, 60, 126, 32, '#FFFFFF', 10, 'stroke="#D9263D" stroke-width="3"')}${txt(675, 82, 'PAPAI NOEL', 15, '#D9263D')}
    <g class="fb-boots">${p('M764 296 L790 296 L792 340 L826 344 Q834 356 822 358 L764 358 Z', '#1E1F24')}${r(762, 290, 30, 10, '#FFFFFF', 4)}${r(768, 340, 16, 10, '#F2C14E', 2)}
    ${p('M800 300 L824 300 L826 342 L858 346 Q866 358 854 360 L800 360 Z', '#2B2B30')}${r(798, 294, 28, 10, '#FFFFFF', 4)}${r(804, 344, 16, 10, '#F2C14E', 2)}</g>
    ${r(548, 300, 40, 6, '#8C5A3C', 2)}${r(552, 306, 6, 24, '#6B4228')}${r(578, 306, 6, 24, '#6B4228')}
    ${r(556, 278, 24, 22, '#D9263D', 4)}${e(568, 278, 12, 3.4, '#7A4A2A')}${c(563, 276, 3, '#FFFFFF')}${c(572, 275, 2.6, '#FFFFFF')}${line('M580 284 Q588 288 580 294', '#D9263D', 3)}
    <g class="steam">${line('M562 270 Q556 260 562 250', '#FFFFFF', 2.4, 'opacity=".8"')}${line('M574 268 Q580 258 574 248', '#FFFFFF', 2.4, 'opacity=".7"')}</g>
    ${hit(K, 548, 56, 320, 310)}</g>`;
  // a máquina de separar cartinhas: tubos de vidro do teto, cartinhas descendo e as caixinhas de cada país
  const tubes = [820, 900, 980].map((x, k) => `${r(x - 14, -40, 28, 196, '#DFF4FF', 12, 'opacity=".55" stroke="#9FC7DE" stroke-width="3"')}
    <g class="fb-tube" style="animation-delay:${-k * 0.8}s">${r(x - 10, -10, 20, 14, '#FFFFFF', 2, 'stroke="#D6CFC2" stroke-width="1"')}${c(x, -3, 2.4, '#D9263D')}</g>
    <g class="fb-tube" style="animation-delay:${-k * 0.8 - 1.2}s">${r(x - 10, -10, 20, 14, '#FFF6E0', 2, 'stroke="#D6CFC2" stroke-width="1"')}${c(x, -3, 2.4, '#3E7CE0')}</g>`).join('');
  const bins = flags.map((f, i) => {
    const x = 790 + i * 40;
    return r(x, 286, 36, 40, ['#D9263D', '#3E7CE0', '#2FA35F', '#F2C14E', '#9B6FE0', '#FF8C1A', '#FF7FB0'][i], 4) + r(x + 4, 282, 28, 8, '#FFFFFF', 2) + flagArt(f, x + 6, 298, 24);
  }).join('');
  const machine = `<g class="fb-it" data-fb="sorter">${tubes}${r(786, 150, 290, 112, '#C08A3E', 16)}${r(796, 160, 270, 92, '#D9A456', 12)}
    <g class="fb-gear" style="transform-origin:836px 206px">${c(836, 206, 24, '#9A6A2E')}${[0, 45, 90, 135].map((a) => r(832, 178, 8, 56, '#9A6A2E', 2, `transform="rotate(${a} 836 206)"`)).join('')}${c(836, 206, 9, '#F2C14E')}</g>
    ${r(884, 178, 120, 54, '#2B3545', 8)}${[0, 1, 2, 3, 4].map((k) => c(904 + k * 20, 196, 5, ['#FF5C7A', '#FFD23F', '#7CF29C', '#5DADE2', '#FF8C1A'][k], 'class="bulb" style="animation-delay:' + k * 0.2 + 's"')).join('')}
    ${txt(944, 224, 'SEPARADORA', 11, '#FFE9A8')}${c(1034, 206, 16, '#9A6A2E')}${c(1034, 206, 6, '#F2C14E')}
    ${p('M1040 246 L1100 262 L1100 275 L1040 262 Z', '#9AA7B4')}${bins}${hit(K, 780, 0, 300, 330)}</g>`;
  // o elfo da corda (sobe e desce), os cabides de gorro e as sacolas de cartinhas
  const rope = line('M296 -20 L296 300', '#C9A06A', 4) + (vac ? '' : `<g class="fb-elf" data-elf="corda"><g class="fb-climb"><g transform="translate(296 300) scale(.56)">${elfSVG(K, { tunic: '#9B6FE0', trim: '#F2C14E', hat: '#9B6FE0', pose: 'up' })}</g></g>${hit(K, 270, 150, 52, 170)}</g>`);
  const bags = `<g class="fb-it" data-fb="bags">${p('M690 330 Q676 290 706 280 Q730 274 744 290 Q756 312 744 330 Z', '#C9A06A')}${r(698, 300, 40, 14, '#FFFFFF', 2, 'opacity=".9"')}${txt(718, 312, 'CARTAS', 8, '#D9263D')}
    ${p('M736 330 Q728 300 750 294 Q768 292 776 306 Q782 320 774 330 Z', '#B58C55')}${hit(K, 680, 270, 110, 64)}</g>`;
  // Lila, a assistente da Chefe (fica pertinho da entrada)
  const lila = `<g class="fb-elf fb-lila" data-elf="lila"><g transform="translate(118 474) scale(.78)">${elfSVG(K, vac ? { ...LILA, pj: true, prop: 'cocoa' } : LILA)}</g>${hit(K, 88, 340, 64, 138)}</g>`;
  const vacSign = vac ? sign(K, 420, 128, 230, 'FÉRIAS DOS ELFOS 🏖️', '#FFF6E0', '#2A9D8F', 15) : '';
  const tags = vac ? '' : [17, 21].map((d) => stationTag(K, d, (fab.board || {})[d])).join('');
  const deco = planks + lights + kitchen + mez + mezElf + mural + desk + office + machine + rope + vacSign;
  const floor = K.woodFloor('#C08A55', '#8C5A33');
  // gancho: a boca do 3º tubo da separadora (outro módulo pode pendurar uma carta perdida aqui; o toque vai para fabrica.plug)
  const resTubo = '<g data-res="tubo" transform="translate(980 146)"></g>';
  return K.base('#E8B47A', deco, floor) + bags + lila + tags + errosLayer(K, 24, fab.erros) + resTubo + '<g class="fb-prank" data-fbprank="24"></g>';
}

// ======================= 25 · LINHA DE MONTAGEM =======================
function montagem(K, F) {
  const { r, c, e, p, line, txt } = K;
  const fab = F.fab || {};
  const vac = fab.phase === 'ferias';
  let stripes = '';
  for (let x = 0; x < 1100; x += 70) stripes += r(x, -900, 34, 1230, '#F8E4B4', 0, 'opacity=".6"');
  // canos azuis no alto
  const pipes = line('M0 6 L1100 6', '#5DADE2', 10) + line('M0 6 L1100 6', '#9FD6F5', 3) + line('M180 6 L180 30 Q180 40 190 40 L240 40', '#5DADE2', 8);
  const mez = mezzanine(K, 0, 1100, 134, '#5E7FA3', '#3F5E82');
  // o quadro da semana (17 a 24/12): ⭐ = ela fez, ✓ = os elfos terminaram, piscando = hoje
  const board = fab.board || {};
  const cells = [17, 18, 19, 20, 21, 22, 23, 24].map((d, i) => {
    const x = 50 + (i % 4) * 62;
    const y = 40 + Math.floor(i / 4) * 44;
    const st = board[d];
    const S = STATIONS[d];
    return `${r(x, y, 56, 38, st === 'today' ? '#3D6B52' : '#335A47', 5, st === 'today' ? 'stroke="#FFD23F" stroke-width="2.5" class="fb-cell-today"' : 'stroke="#5E8A72" stroke-width="1"')}
      ${txt(x + 14, y + 15, String(d), 11, '#E8F5EC')}${txt(x + 40, y + 17, S.icon, 13, '#000')}
      ${st === 'mine' ? txt(x + 28, y + 34, '⭐', 12, '#000') : st === 'elves' ? txt(x + 28, y + 34, '✓', 13, '#7CF29C') : st === 'today' ? txt(x + 28, y + 34, 'HOJE', 9, '#FFD23F') : ''}`;
  }).join('');
  const boardSVG = `<g class="fb-it" data-fb="board">${r(36, 8, 274, 122, '#8C5A3C', 8)}${r(42, 14, 262, 110, '#2F4F3F', 5)}${txt(173, 32, 'QUADRO DA SEMANA', 12, '#FFFFFF')}${cells}
    ${vac ? `${r(64, 52, 218, 40, '#FFF6E0', 8, 'stroke="#2A9D8F" stroke-width="2.5" transform="rotate(-4 173 72)"')}${txt(173, 78, 'FÉRIAS! 🏖️', 18, '#2A9D8F', 'transform="rotate(-4 173 72)"')}` : ''}${fab.phase === 'antes' ? `${r(96, 112, 154, 20, '#FFD23F', 8, 'transform="rotate(-3 173 122)"')}${txt(173, 126, 'Começa dia 17! ⏳', 11, '#6B4A00', 'transform="rotate(-3 173 122)"')}` : ''}</g>`;
  // o certificado de Elfa-Chefe emoldurado e a cadeira da Chefe (no mezanino)
  const banner = `${r(330, 18, 300, 40, '#D9263D', 14, 'stroke="#FFFFFF" stroke-width="3"')}${txt(480, 44, '★ FÁBRICA DO POLO NORTE ★', 15, '#FFFFFF')}${K.bulbs([330, 62], [480, 86], [630, 62], 0.1)}`;
  const cert = `<g class="fb-it" data-fb="cert">${e(737, 70, 110, 70, '#FFF1B0', 'opacity=".35"')}${r(650, 6, 174, 124, '#C9962E', 7)}${r(656, 12, 162, 112, '#E3B545', 4)}
    <g transform="translate(661 17) scale(.507)">${certSVG(F.nome)}</g>${hit(K, 644, 0, 186, 134)}</g>`;
  const chair = `<g class="fb-it" data-fb="chair">${r(840, 54, 66, 64, '#B01E31', 18)}${r(848, 62, 50, 50, '#D9263D', 14)}${p(starD(873, 84, 14, 6), '#F2C14E')}
    ${r(832, 100, 82, 22, '#D9263D', 8)}${r(836, 118, 8, 16, '#7A4A2A', 2)}${r(902, 118, 8, 16, '#7A4A2A', 2)}${c(832, 92, 9, '#F2C14E')}${c(914, 92, 9, '#F2C14E')}
    ${r(846, 32, 54, 18, '#F2C14E', 6)}${txt(873, 46, 'CHEFE', 12, '#7A3E00')}${hit(K, 824, 26, 100, 110)}</g>`;
  // o Museu dos Brinquedos Malucos (os últimos que ela fez; a lista inteira abre no toque)
  const mus = (fab.museum || []).slice(-4);
  const slots = [0, 1, 2, 3].map((k) => {
    const x = 958 + (k % 2) * 76;
    const y = k < 2 ? 74 : 124;
    const t = mus[k];
    return t ? `<g transform="translate(${x} ${y}) scale(.34)">${toySVG(t)}</g>` : `${r(x - 15, y - 32, 30, 30, '#FFFFFF', 8, 'opacity=".4" stroke="#B9A3D6" stroke-dasharray="4 3"')}${txt(x, y - 11, '?', 15, '#B9A3D6')}`;
  }).join('');
  const museum = `<g class="fb-it" data-fb="museum">${r(924, 6, 172, 128, '#EFE6FF', 10, 'stroke="#9B6FE0" stroke-width="3"')}${r(924, 6, 172, 30, '#9B6FE0', 10)}${txt(1010, 21, 'MUSEU DOS', 10, '#FFFFFF')}${txt(1010, 32, 'BRINQUEDOS MALUCOS', 9.5, '#FFFFFF')}
    ${r(932, 76, 156, 6, '#7A5AB8', 2)}${slots}${hit(K, 920, 2, 180, 134)}</g>`;
  // o skatista do mezanino
  const skater = vac ? '' : `<g class="fb-elf" data-elf="skate"><g class="fb-skate"><g transform="translate(372 132) scale(.48)">${elfSVG(K, { tunic: '#3E7CE0', trim: '#FFD23F', hat: '#3E7CE0', pose: 'cheer' })}${r(-30, 2, 60, 7, '#FF5C7A', 3)}${c(-20, 13, 5, '#2B2B33')}${c(20, 13, 5, '#2B2B33')}</g>${hit(K, 340, 50, 64, 86)}</g></g>`;
  // embaixo do mezanino: braços de montagem, bicos de pintura, carimbo da Chefe e a pista de teste
  const bins = [['🛞', '#3E7CE0'], ['👀', '#F2C14E'], ['🦾', '#2FA35F']].map(([ic, col], i) => r(168 + i * 40, 222, 34, 28, col, 4) + txt(185 + i * 40, 244, ic, 15, '#000')).join('');
  const arms = `<g class="fb-it" data-fb="assembly">${[230, 320].map((x, k) => `<g class="fb-robo" style="transform-origin:${x}px 154px;animation-delay:${-k}s">${r(x - 8, 154, 16, 40, '#F2C14E', 4)}${c(x, 194, 9, '#5A6270')}${line(`M${x} 194 L${x + (k ? -16 : 16)} 226`, '#F2C14E', 10)}${line(`M${x + (k ? -16 : 16)} 226 l-6 10 M${x + (k ? -16 : 16)} 226 l6 10`, '#5A6270', 4)}</g>`).join('')}
    ${bins}${sign(K, 270, 166, 120, 'MONTAGEM', '#FFFFFF', '#3E7CE0', 13)}${hit(K, 160, 150, 220, 112)}</g>`;
  const paint = `<g class="fb-it" data-fb="paint">${[['#E0313E', 440], ['#3E7CE0', 480], ['#F5C030', 520]].map(([col, x], k) => `${r(x - 10, 150, 20, 30, '#9AA7B4', 4)}${p(`M${x - 8} 180 L${x + 8} 180 L${x + 4} 196 L${x - 4} 196 Z`, '#5A6270')}<circle class="fb-drip" cx="${x}" cy="200" r="4" fill="${col}" style="animation-delay:${k * 0.4}s"/>`).join('')}
    ${c(400, 236, 10, '#E0313E', 'opacity=".5"')}${c(562, 228, 8, '#3E7CE0', 'opacity=".5"')}${c(546, 248, 6, '#F5C030', 'opacity=".5"')}${sign(K, 480, 222, 104, 'PINTURA', '#FFFFFF', '#E0313E', 13)}${hit(K, 400, 148, 170, 112)}</g>`;
  const stamp = `<g class="fb-it" data-fb="stamp"><g class="fb-stamp">${r(655, 150, 20, 46, '#9AA7B4', 3)}${r(636, 196, 58, 22, '#D9263D', 6)}${r(640, 216, 50, 6, '#2FA35F', 2)}</g>${sign(K, 665, 240, 140, 'APROVAÇÃO ⭐', '#FFF6E0', '#2FA35F', 12)}${hit(K, 600, 148, 130, 112)}</g>`;
  const track = 'M760 262 Q820 262 850 220 Q880 170 930 170 Q980 170 980 210 Q980 250 940 250 Q900 250 900 210 Q900 180 950 160 Q1020 140 1060 200 L1100 262';
  const test = `<g class="fb-it" data-fb="test">${line(track, '#D9263D', 12)}${line(track, '#FF7A85', 4)}${r(844, 206, 8, 60, '#9AA7B4', 2)}${r(1010, 196, 8, 70, '#9AA7B4', 2)}
    <g class="fb-testcar">${r(-14, -12, 28, 10, '#3E7CE0', 3)}${r(-7, -18, 14, 7, '#3E7CE0', 2)}${c(-8, -2, 3.6, '#2B2B33')}${c(8, -2, 3.6, '#2B2B33')}<animateMotion dur="${vac ? '0' : '5'}s" repeatCount="indefinite" path="${track}" rotate="auto"/></g>
    ${sign(K, 796, 176, 80, 'TESTE', '#FFFFFF', '#D9263D', 13)}${hit(K, 756, 150, 324, 116)}</g>`;
  // máquina de doces (bolinhas coloridas), o escorregador do mezanino e a corda
  const gum = [[-16, -6, '#FF5C7A'], [0, -14, '#FFD23F'], [14, -4, '#5DADE2'], [-6, 6, '#7CF29C'], [10, 10, '#FF8C1A'], [-18, 12, '#B58CF2'], [4, -2, '#FFFFFF']];
  const candy = `<g class="fb-it" data-fb="candy">${r(52, 300, 96, 34, '#D9263D', 6)}${r(72, 272, 56, 30, '#B01E31', 4)}${c(100, 230, 46, '#DFF4FF', 'opacity=".9" stroke="#9FC7DE" stroke-width="3"')}
    ${gum.map(([dx, dy, col]) => c(100 + dx * 1.6, 236 + dy * 1.6, 9, col)).join('')}${r(88, 180, 24, 10, '#D9263D', 4)}${r(90, 282, 20, 14, '#2B2B33', 3)}${c(100, 316, 8, '#F2C14E')}${txt(100, 344, 'DOCES', 11, '#FFFFFF')}${hit(K, 48, 170, 104, 180)}</g>`;
  const slidePath = 'M1068 132 Q1030 160 1050 210 Q1074 270 1010 300 Q960 330 1000 380 Q1020 420 1080 430';
  const slide = `<g class="fb-it" data-fb="slide">${line(slidePath, '#E0A800', 32)}${line(slidePath, '#FFD23F', 24)}${line(slidePath, '#FFF1A8', 5, 'opacity=".8"')}
    ${vac ? '' : `<g class="fb-slider"><g transform="scale(.42)">${elfSVG(K, { tunic: '#FF7FB0', trim: '#FFFFFF', hat: '#FF7FB0', pose: 'cheer' })}</g><animateMotion dur="5s" repeatCount="indefinite" path="${slidePath}" keyPoints="0;1;1" keyTimes="0;.5;1" calcMode="linear"/></g>`}${hit(K, 960, 130, 140, 310)}</g>`;
  const rope = line('M404 -20 L404 300', '#C9A06A', 4) + (vac ? '' : `<g class="fb-elf" data-elf="corda2"><g class="fb-climb" style="animation-delay:-3s"><g transform="translate(404 300) scale(.5)">${elfSVG(K, { tunic: '#2FA35F', trim: '#D9263D', pose: 'up' })}</g></g>${hit(K, 380, 160, 48, 150)}</g>`);
  // o patinador (passa no fundo, perto da esteira)
  const roller = vac ? '' : `<g class="fb-elf" data-elf="patins"><g class="fb-roll"><g class="fb-roll-flip"><g transform="scale(.5)">${elfSVG(K, { tunic: '#FF8C1A', trim: '#3E7CE0', hat: '#FF8C1A', pose: 'wave' })}${r(-22, -2, 18, 6, '#FF5C7A', 3)}${r(4, -2, 18, 6, '#FF5C7A', 3)}${c(-18, 6, 3.4, '#2B2B33')}${c(-8, 6, 3.4, '#2B2B33')}${c(8, 6, 3.4, '#2B2B33')}${c(18, 6, 3.4, '#2B2B33')}</g>${hit(K, -22, -80, 44, 86)}</g></g></g>`;
  // Biju, o aprendiz atrapalhado (do lado da máquina de doces)
  const biju = `<g class="fb-elf fb-biju" data-elf="biju"><g transform="translate(470 492) scale(.74)">${vac ? elfSVG(K, { ...BIJU, pj: true, sleep: true, bigHat: false }) : elfSVG(K, BIJU)}</g>${hit(K, 444, 372, 56, 124)}</g>`;
  const vacStuff = vac ? hammock(K, 560, 780, 156, 36) + sign(K, 570, 300, 260, 'A MONTAGEM CONTINUA ABERTA! 🔧', '#FFF6E0', '#2A9D8F', 12) : '';
  const deco = stripes + pipes + mez + boardSVG + banner + cert + chair + museum + skater + arms + paint + stamp + test + belt(K, 0, 1100) + candy + rope + vacStuff;
  const floor = K.tileFloor('#F6F0E6', '#F28B8B');
  const tags = vac ? '' : [18].map((d) => stationTag(K, d, board[d])).join('');
  return K.base('#F4D9A0', deco, floor) + slide + roller + biju + tags + errosLayer(K, 25, fab.erros) + '<g class="fb-prank" data-fbprank="25"></g>';
}

// ======================= 26 · EXPEDIÇÃO =======================
function expedicao(K, F) {
  const { r, c, e, p, line, txt } = K;
  const fab = F.fab || {};
  const vac = fab.phase === 'ferias';
  const gone = fab.sleigh === 'saiu';
  // janelas altas com a noite do Polo Norte (aurora e estrelas)
  // gancho: na janela da esquerda (x 58 a 182, y 30 a 124) fica <g data-res="caverna">, cortado no vidro: lá fora pode aparecer a entrada de uma caverna de gelo
  const wins = [120, 560, 1000].map((x, k) => `${r(x - 70, 22, 140, 110, '#7A4A2A', 10)}${r(x - 62, 30, 124, 94, '#1B2A4A', 6)}
    ${p(`M${x - 62} 70 Q${x - 20} 40 ${x + 10} 64 Q${x + 40} 84 ${x + 62} 52 L${x + 62} 80 Q${x + 30} 104 ${x} 84 Q${x - 30} 66 ${x - 62} 96 Z`, '#5FE3A1', 'class="aurora" opacity=".55"')}
    ${[[-40, 44], [30, 40], [50, 100], [-20, 106]].map(([dx, dy]) => c(x + dx, dy, 1.8, '#FFF6C9')).join('')}${p(`M${x - 62} 112 Q${x} 98 ${x + 62} 112 L${x + 62} 124 L${x - 62} 124 Z`, '#FFFFFF')}
    ${k === 0 ? `<clipPath id="fb-res-win"><rect x="${x - 62}" y="30" width="124" height="94" rx="6"/></clipPath><g data-res="caverna" clip-path="url(#fb-res-win)"></g>` : ''}${r(x - 3, 30, 6, 94, '#7A4A2A')}`).join('');
  // o teleférico de presentes no teto
  const cable = line('M0 150 L1100 150', '#5A6270', 3) + (vac ? '' : [0, 1, 2].map((k) => `<g class="fb-cable" style="animation-delay:${-k * 4}s">${line('M0 150 L0 162', '#5A6270', 2)}${r(-14, 162, 28, 22, ['#D9263D', '#2FA35F', '#3E7CE0'][k], 3)}${r(-3, 162, 6, 22, '#F2C14E')}${r(-14, 170, 28, 5, '#F2C14E')}</g>`).join(''));
  // a embrulhadora
  const wrap = `<g class="fb-it" data-fb="wrap">${r(40, 150, 220, 112, '#2FA35F', 14)}${r(52, 162, 196, 88, '#3FB06A', 10)}${p('M100 150 L120 116 L180 116 L200 150 Z', '#1F8A4C')}
    ${[[86, 196, '#D9263D'], [150, 196, '#F2C14E'], [214, 196, '#3E7CE0']].map(([x, y, col]) => `<g class="fb-gear" style="transform-origin:${x}px ${y}px">${c(x, y, 20, col)}${c(x, y, 14, '#FFFFFF', 'opacity=".4"')}${line(`M${x - 14} ${y} L${x + 14} ${y} M${x} ${y - 14} L${x} ${y + 14}`, '#FFFFFF', 3, 'opacity=".7"')}</g>`).join('')}
    ${r(60, 228, 180, 16, '#1F8A4C', 4)}${txt(150, 241, 'EMBRULHO', 12, '#FFFFFF')}${hit(K, 36, 110, 230, 152)}</g>`;
  // a etiqueta de rota (com o mapa do mundo na parede)
  const map = `<g class="fb-it" data-fb="routeMap">${r(292, 52, 144, 86, '#8C5A3C', 6)}${r(298, 58, 132, 74, '#DDEFF8', 3)}${p('M306 78 Q320 66 336 74 Q342 88 330 96 Q314 100 306 90 Z', '#9ED28A')}${p('M352 70 Q370 62 388 70 Q396 82 384 92 Q366 98 354 88 Z', '#9ED28A')}${p('M398 96 Q414 90 422 102 Q418 116 404 116 Q394 110 398 96 Z', '#9ED28A')}${p('M330 104 Q344 104 346 118 Q336 128 326 120 Z', '#9ED28A')}
    ${line('M318 82 Q350 64 370 78 Q392 92 410 104 Q378 120 338 114', '#D9263D', 2, 'stroke-dasharray="3 4"')}${[[318, 82], [370, 78], [410, 104], [338, 114]].map(([x, y]) => c(x, y, 3, '#D9263D')).join('')}${p(starD(338, 114, 6, 2.6), '#F2C14E')}${hit(K, 290, 50, 148, 92)}</g>`;
  const printer = `<g class="fb-it" data-fb="label">${r(306, 196, 92, 66, '#9AA7B4', 10)}${r(316, 206, 72, 18, '#2B3545', 4)}${c(330, 215, 4, '#7CF29C', 'class="bulb"')}${r(320, 186, 64, 12, '#5A6270', 3)}
    <g class="fb-labelout">${r(330, 236, 44, 26, '#FFFFFF', 2, 'stroke="#D6CFC2" stroke-width="1"')}${line('M336 246 L366 246 M336 252 L358 252', '#9AA7B4', 1.4)}${c(366, 242, 3, '#D9263D')}</g>
    ${c(352, 168, 16, '#5DADE2')}${p('M342 160 Q352 154 360 162 Q356 172 346 170 Z', '#7BC96F')}${line('M352 184 L352 196', '#5A6270', 3)}${hit(K, 300, 146, 104, 118)}</g>`;
  const chute = p('M398 256 L446 272 L446 282 L398 268 Z', '#9AA7B4');
  // o saco do Papai Noel (os presentes são todos de crianças inventadas: nenhum é dela)
  const sack = `<g class="fb-it" data-fb="sack">${p('M450 330 Q434 270 462 226 Q476 210 512 208 Q550 210 562 228 Q590 270 574 330 Z', '#C21F33')}${p('M466 236 Q512 216 560 236 Q552 222 512 218 Q472 222 466 236 Z', '#9E1828')}
    ${r(478, 196, 22, 22, '#2FA35F', 3)}${r(487, 196, 4, 22, '#F2C14E')}${r(508, 188, 26, 28, '#3E7CE0', 3)}${r(508, 200, 26, 4, '#FFFFFF')}${r(534, 198, 20, 20, '#F2C14E', 3)}${r(542, 198, 4, 20, '#D9263D')}
    ${line('M468 236 Q512 252 558 236', '#F2C14E', 4)}${c(470, 240, 5, '#F2C14E')}${p('M462 300 Q512 316 566 300', 'none', 'stroke="#9E1828" stroke-width="3" opacity=".6"')}${hit(K, 440, 180, 144, 152)}</g>`;
  // o hangar do trenó: coberto por uma lona até a noite do dia 24; depois que ele sai, fica vazio
  const tarp = gone
    ? `${line('M640 326 L830 326 M650 316 L820 316', '#C9D2DC', 3, 'stroke-dasharray="8 6"')}${sign(K, 735, 236, 210, vac ? 'O trenó já voltou para descansar 💤' : 'Saiu para a entrega! 🛷✨', '#FFF6E0', '#D9263D', 12)}`
    : `<g class="fb-tarp">${p('M628 330 Q622 262 664 236 Q700 206 752 214 Q808 206 834 246 Q852 280 846 330 Z', '#8C6A4A')}${p('M664 236 Q700 226 740 236 Q780 226 834 246 Q808 214 752 216 Q700 210 664 236 Z', '#A6825E')}
      ${line('M660 250 Q680 290 676 330 M740 222 Q744 280 736 330 M812 236 Q800 290 808 330', '#6E5236', 2.4)}${line('M630 290 Q740 270 846 292', '#C9A06A', 3)}${line('M640 312 Q740 296 846 314', '#C9A06A', 3)}
      <g class="fb-runner-tip">${line('M842 330 Q874 330 880 312 Q884 298 870 296', '#F2C14E', 7)}${line('M842 330 Q874 330 880 312', '#FFF1A8', 2.2, 'opacity=".8"')}</g></g>`;
  const hangar = `<g class="fb-it" data-fb="hangar">${r(606, 62, 258, 268, '#5A3A22', 10)}${r(618, 74, 234, 256, '#2B3545', 6)}${p('M618 74 L852 74 L852 120 Q735 96 618 120 Z', '#1B2A4A')}
    ${[[650, 92], [720, 84], [800, 96]].map(([x, y]) => c(x, y, 1.8, '#FFF6C9')).join('')}${r(618, 300, 234, 30, '#E9F2F8')}${tarp}
    ${gone ? '' : `${r(668, 40, 134, 26, '#FFFFFF', 10, 'stroke="#8C5A3C" stroke-width="2.5"')}${txt(735, 58, 'NÃO ESPIAR! 🤫', 12, '#D9263D')}`}${hit(K, 600, 34, 270, 300)}</g>`;
  // o estábulo das 4 renas (sem nariz vermelho), com os nomes nas plaquinhas
  const deerHead = (x, y, k) => {
    const fur = k % 2 ? '#9A6238' : '#AE7444';
    return `<g class="fb-deer" style="transform-origin:${x}px ${y + 30}px;animation-delay:${-k * 0.9}s">
      ${line(`M${x - 8} ${y - 14} Q${x - 14} ${y - 34} ${x - 24} ${y - 40} M${x - 14} ${y - 28} Q${x - 24} ${y - 28} ${x - 28} ${y - 34} M${x + 8} ${y - 14} Q${x + 14} ${y - 34} ${x + 24} ${y - 40} M${x + 14} ${y - 28} Q${x + 24} ${y - 28} ${x + 28} ${y - 34}`, '#7A4A28', 3.4)}
      ${e(x - 15, y - 10, 7, 4, fur, `transform="rotate(-30 ${x - 15} ${y - 10})"`)}${e(x + 15, y - 10, 7, 4, fur, `transform="rotate(30 ${x + 15} ${y - 10})"`)}
      ${e(x, y, 15, 17, fur)}${e(x, y + 10, 10, 8, '#E3C39A')}${e(x, y + 6, 4.4, 3.4, '#3B2A2A')}${c(x - 6, y - 4, 2.4, '#1F140C')}${c(x + 6, y - 4, 2.4, '#1F140C')}${c(x - 5.4, y - 4.8, 0.8, '#FFFFFF')}${c(x + 6.6, y - 4.8, 0.8, '#FFFFFF')}
      ${r(x - 14, y + 16, 28, 6, '#D9263D', 3)}${c(x, y + 22, 3.4, '#F2C14E')}</g>`;
  };
  const stalls = [[905, 940], [1015, 1050]];
  const stable = `<g class="fb-it" data-fb="stable">${r(872, 110, 222, 220, '#8C5A3C', 6)}${r(880, 118, 206, 212, '#5A3A22')}${p('M866 116 L983 70 L1100 116 Z', '#7A4A2A')}
    ${[[905, 196], [945, 200], [1015, 196], [1055, 200]].map(([x, y], k) => deerHead(x, y, k)).join('')}
    ${stalls.map(([x0]) => `${r(x0 - 30, 226, 100, 104, '#B5763E', 4)}${line(`M${x0 - 30} 226 L${x0 + 70} 330 M${x0 + 70} 226 L${x0 - 30} 330`, '#8C5A3C', 5)}${r(x0 - 30, 226, 100, 8, '#8C5A3C')}`).join('')}
    ${RENAS.map((nm, k) => `${r(886 + k * 52, 300, 48, 16, '#FFF6E0', 4)}${txt(910 + k * 52, 312, nm, 9, '#7A4A2A')}`).join('')}
    ${p('M872 330 Q890 306 920 316 Q940 304 960 330 Z', '#E8C06A')}${hit(K, 866, 66, 234, 264)}</g>`;
  const fork = vac ? hammock(K, 860, 1060, 340, 30) : `<g class="fb-elf" data-elf="renas"><g transform="translate(846 480) scale(.72)">${elfSVG(K, { tunic: '#7A4A2A', trim: '#2FA35F', hat: '#2FA35F', pose: 'hold', prop: 'fork' })}</g>${hit(K, 820, 366, 60, 118)}</g>`;
  const wrapper = vac ? '' : `<g class="fb-elf fb-bob" data-elf="embrulho"><g transform="translate(232 152) scale(.46)">${elfSVG(K, { tunic: '#D9263D', trim: '#FFFFFF', hat: '#2FA35F', pose: 'cheer' })}</g>${hit(K, 206, 76, 54, 78)}</g>`;
  const band = r(0, 214, 1100, 116, '#B9875A') + r(0, 208, 1100, 7, '#FFFFFF', 3, 'opacity=".85"') + [60, 180, 300, 420, 540, 660, 780, 900, 1020].map((x) => r(x, 222, 2, 108, '#9C6E45', 0, 'opacity=".5"')).join('');
  const deco = band + wins + cable + map + wrap + printer + chute + belt(K, 0, 400) + sack + hangar + stable + wrapper;
  const floor = K.woodFloor('#B08458', '#86603C');
  const tags = vac ? '' : [19, 20, 22, 23, 24].map((d) => stationTag(K, d, (fab.board || {})[d])).join('');
  return K.base('#CFE3EE', deco, floor) + fork + tags + errosLayer(K, 26, fab.erros) + '<g class="fb-prank" data-fbprank="26"></g>';
}

// os 3 cômodos, na ordem dos índices
export function fabricaRooms(K, F) {
  return [correio(K, F), montagem(K, F), expedicao(K, F)];
}

export const FABRICA_CSS = `
.fb-belt-move{animation:fbBelt .9s linear infinite}
.fb-belt-stop .fb-belt-move,.fb-belt-stop .fb-tube{animation-play-state:paused}
@keyframes fbBelt{to{stroke-dashoffset:-44}}
.fb-off .fb-belt-move,.fb-off .fb-tube,.fb-off .fb-gear,.fb-off .fb-robo,.fb-off .fb-drip,.fb-off .fb-stamp{animation:none}
.fb-tube{animation:fbTube 2.4s linear infinite}
@keyframes fbTube{from{transform:translateY(-20px)}to{transform:translateY(170px)}}
.fb-gear{animation:fbGear 3s linear infinite}
@keyframes fbGear{to{transform:rotate(360deg)}}
.fb-robo{animation:fbRobo 2s ease-in-out infinite alternate}
@keyframes fbRobo{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}
.fb-drip{animation:fbDrip 1.2s ease-in infinite}
@keyframes fbDrip{0%{transform:translateY(0);opacity:1}80%{opacity:1}100%{transform:translateY(54px);opacity:0}}
.fb-stamp{animation:fbStamp 1.8s ease-in-out infinite}
@keyframes fbStamp{0%,60%,100%{transform:translateY(0)}75%{transform:translateY(18px)}}
.fb-climb{animation:fbClimb 7s ease-in-out infinite alternate}
@keyframes fbClimb{from{transform:translateY(0)}to{transform:translateY(-128px)}}
.fb-skate{animation:fbSkate 6s ease-in-out infinite alternate}
@keyframes fbSkate{from{transform:translateX(-60px)}to{transform:translateX(70px)}}
.fb-roll{animation:fbRoll 14s linear infinite}
@keyframes fbRoll{0%{transform:translate(220px,352px)}50%{transform:translate(740px,352px)}100%{transform:translate(220px,352px)}}
.fb-roll-flip{animation:fbFlip 14s steps(1) infinite}
@keyframes fbFlip{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}}
.fb-cable{animation:fbCable 12s linear infinite}
@keyframes fbCable{from{transform:translateX(-40px)}to{transform:translateX(1140px)}}
.fb-deer{animation:fbDeer 3.4s ease-in-out infinite alternate}
@keyframes fbDeer{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.fb-bob{animation:fbBob 1.4s ease-in-out infinite alternate}
@keyframes fbBob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.fb-zzz{animation:steam 2.4s ease-in-out infinite alternate}
.fb-elf,.fb-it,.fb-tag,.fb-erro{cursor:pointer}
.fb-tag-in{transform-box:fill-box;transform-origin:50% 50%;animation:fbTag 1s ease-in-out infinite alternate}
@keyframes fbTag{from{transform:scale(1)}to{transform:scale(1.1)}}
.fb-cell-today{animation:kglow 1s ease-in-out infinite alternate}
.fb-erro-ring{opacity:0;stroke-dasharray:190;stroke-dashoffset:190}
.fb-erro.got .fb-erro-ring{opacity:1;animation:fbRing .5s ease-out forwards}
@keyframes fbRing{to{stroke-dashoffset:0}}
.fb-erro.got{pointer-events:none}
.fb-elf.gag .elf{transform-box:fill-box;transform-origin:50% 100%;animation:fbGag .9s ease}
@keyframes fbGag{0%,100%{transform:rotate(0) translateY(0)}20%{transform:rotate(-16deg) translateY(-10px)}45%{transform:rotate(14deg) translateY(-24px)}70%{transform:rotate(-6deg) translateY(0)}}
.fb-elf.gag-fall .elf{transform-box:fill-box;transform-origin:50% 100%;animation:fbFall 1.2s ease}
@keyframes fbFall{0%{transform:rotate(0)}30%{transform:rotate(-80deg) translateY(6px)}70%{transform:rotate(-80deg) translateY(6px)}100%{transform:rotate(0)}}
.fb-it.pop{transform-box:fill-box;transform-origin:50% 100%;animation:boing .55s ease}
.fb-door{transform-box:fill-box;transform-origin:0 50%}
.fb-it.knock .fb-door{animation:fbKnock .6s ease}
@keyframes fbKnock{0%,100%{transform:scaleX(1)}30%{transform:scaleX(.86)}60%{transform:scaleX(1.04)}}
.fb-runner{pointer-events:none}
.fb-runner .ft-toy{transform-box:fill-box;transform-origin:50% 100%}
.fb-runner.spray .fb-run-art{animation:fbSpray .3s ease-in-out 4 alternate}
@keyframes fbSpray{from{filter:none}to{filter:brightness(1.4)}}
`;
