// Charllotte, a elfa — desenhada em SVG.
// Origem (0,0) = quadril. Cabeça para cima (y negativo), pernas para baixo.
// Altura total: do pompom (-160) até a bota (+88).

const BASE = {
  skin: '#FFDCC8', skinSh: '#F2B99C', cheek: '#FF8FA3', freckle: '#CF8A6A',
  hair: '#F8DA7A', hairSh: '#E3B84A', hairHi: '#FFF1BF',
  eye: '#3FAE6A', pupil: '#173826', lash: '#5A3B2E',
  red: '#D9263D', redSh: '#A9182C', redHi: '#FF6F82',
  white: '#FFFFFF', whiteSh: '#DCE3EE',
  gold: '#F2C14E', goldSh: '#C2922A', jewel: '#9E1030',
  mouth: '#B5485A',
};
let C = BASE;

// Variações de cor (usadas nas "Charllottes falsas")
export const VARIANTS = {
  bento: { red: '#2FA35F', redSh: '#1F7A45', redHi: '#7CE0A3' },
  lia: { red: '#3E7CE0', redSh: '#2A5DB0', redHi: '#8DB8FF', hair: '#9A6440', hairSh: '#7A4A2C', hairHi: '#C08A62' },
  rosa: { red: '#FF6FA3', redSh: '#D94C82', redHi: '#FFB3CF', eye: '#4A8FE0' },
};

const ARM_L = 32;

function leg(x, angle, len, mirror) {
  const n = Math.max(2, Math.round(len / 7));
  const h = len / n;
  let stripes = '';
  for (let i = 0; i < n; i++) {
    stripes += `<rect x="-5.5" y="${(i * h).toFixed(1)}" width="11" height="${(h + 0.6).toFixed(1)}" fill="${i % 2 ? C.white : C.red}"/>`;
  }
  const b = len - 4; // topo da bota
  const shoe = `<path d="M-8 ${b + 6} C-10 ${b + 18} -4 ${b + 24} 6 ${b + 24} C15 ${b + 24} 21 ${b + 20} 24 ${b + 13} C25.5 ${b + 9.5} 22.5 ${b + 8} 21 ${b + 11} C19 ${b + 15.5} 14 ${b + 16} 10 ${b + 14} L8 ${b + 6} Z" fill="${C.red}"/>
    <path d="M-6 ${b + 16} C-4 ${b + 21} 2 ${b + 22} 8 ${b + 21}" stroke="${C.redSh}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="22.5" cy="${b + 8}" r="3.2" fill="${C.white}"/>`;
  const cuff = `<rect x="-9.5" y="${b}" width="19" height="9" rx="4.5" fill="${C.white}"/>
    <circle cx="-6" cy="${b + 1}" r="3" fill="${C.white}"/><circle cx="0" cy="${b}" r="3" fill="${C.white}"/><circle cx="6" cy="${b + 1}" r="3" fill="${C.white}"/>`;
  return `<g transform="translate(${x} 0) rotate(${angle})${mirror ? ' scale(-1 1)' : ''}">${stripes}${shoe}${cuff}</g>`;
}

function legs(kind) {
  switch (kind) {
    case 'none': return '';
    case 'front': return leg(-10, 28, 24, true) + leg(10, -28, 24, false);
    case 'spread': return leg(-10, 32, 62, true) + leg(10, -32, 62, false);
    case 'swing': return leg(-9, 4, 66, true) + leg(9, -38, 60, false);
    default: return leg(-9, 6, 66, true) + leg(9, -6, 66, false); // dangle
  }
}

function arm(side, angle, len = ARM_L) {
  const x = side * 21;
  return `<g transform="translate(${x} -57) rotate(${angle})">
    <rect x="-6.5" y="-5" width="13" height="${len + 3}" rx="6.5" fill="${C.white}"/>
    <path d="M-4 ${len * 0.35} L4 ${len * 0.45} M-4 ${len * 0.65} L4 ${len * 0.75}" stroke="${C.whiteSh}" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="0" cy="${len}" r="6.2" fill="${C.skin}"/>
  </g>`;
}

// posições aproximadas das mãos (para itens)
const HANDS = {
  hold: [[-3, -30], [3, -30]],
  edge: [[-15, -66], [15, -66]],
};

function armsBack(kind) {
  switch (kind) {
    case 'down': return arm(-1, 18) + arm(1, -18);
    case 'hold': return arm(-1, -36) + arm(1, 36);
    case 'wave': return arm(-1, 18);
    case 'zip': return arm(-1, 52);
    default: return '';
  }
}

function armsFront(kind) {
  switch (kind) {
    case 'up': return arm(-1, 150) + arm(1, -150);
    case 'wave': return `<g class="ch-wave">${arm(1, -135)}</g>`;
    case 'zip': return arm(1, -170, 36);
    case 'edge': return HANDS.edge.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${C.skin}"/><path d="M${x - 3} ${y - 3} v4 M${x} ${y - 4} v4 M${x + 3} ${y - 3} v4" stroke="${C.skinSh}" stroke-width="1.1" stroke-linecap="round"/>`).join('');
    default: return '';
  }
}

function brooch(y) {
  let petals = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    petals += `<circle cx="${(Math.cos(a) * 5).toFixed(2)}" cy="${(y + Math.sin(a) * 5).toFixed(2)}" r="2.2" fill="${C.gold}"/>`;
  }
  return `<g>${petals}<circle cx="0" cy="${y}" r="4.6" fill="${C.goldSh}"/><ellipse cx="0" cy="${y}" rx="2.6" ry="3.4" fill="${C.jewel}"/><circle cx="-0.8" cy="${y - 1.2}" r="0.9" fill="#fff" opacity=".8"/></g>`;
}

function torso() {
  // saia vermelha com brilhos + barra de pelinho
  const sparkles = [[-14, -18], [8, -22], [-4, -8], [16, -6], [-20, -4], [2, -16], [12, -14], [-10, -26]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.2 : 1.8}" fill="${i % 2 ? C.redHi : '#fff'}" opacity=".85"/>`).join('');
  let fur = '';
  for (let x = -30; x <= 30; x += 7.5) fur += `<circle cx="${x}" cy="${2 + (Math.abs(x) % 2)}" r="5" fill="${C.white}"/>`;
  const skirt = `<path d="M-19 -32 L19 -32 L31 1 Q0 7 -31 1 Z" fill="${C.red}"/>
    <path d="M6 -32 L19 -32 L31 1 Q22 4 14 5 Z" fill="${C.redSh}" opacity=".35"/>${sparkles}${fur}`;
  // jaqueta branca de cetim
  const jacket = `<path d="M-24 -60 Q-27 -42 -23 -27 L23 -27 Q27 -42 24 -60 Q0 -68 -24 -60 Z" fill="${C.white}"/>
    <path d="M14 -62 Q24 -60 24 -60 Q27 -42 23 -27 L16 -27 Z" fill="${C.whiteSh}" opacity=".6"/>
    <path d="M-10 -64 L10 -64 L12 -28 L-12 -28 Z" fill="${C.red}"/>
    <path d="M-9 -60 L9 -60 M-10 -50 L10 -50 M-11 -40 L11 -40 M-11 -32 L11 -32" stroke="${C.redSh}" stroke-width="1.2" opacity=".6"/>
    ${brooch(-52)}${brooch(-38)}`;
  let lapel = '';
  for (let y = -63; y <= -29; y += 5.6) lapel += `<circle cx="-12.5" cy="${y}" r="3.6" fill="${C.white}"/><circle cx="12.5" cy="${y}" r="3.6" fill="${C.white}"/>`;
  const collar = `<rect x="-9" y="-69" width="18" height="9" rx="4" fill="${C.red}"/>`;
  return skirt + jacket + lapel + collar;
}

function eyes(kind) {
  if (kind === 'closed') {
    return `<path d="M-17.5 -94 Q-11.5 -88.5 -5.5 -94 M5.5 -94 Q11.5 -88.5 17.5 -94" stroke="${C.lash}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  }
  if (kind === 'happy') {
    return `<path d="M-17.5 -92 Q-11.5 -99 -5.5 -92 M5.5 -92 Q11.5 -99 17.5 -92" stroke="${C.lash}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  }
  const one = (x) => `<ellipse cx="${x}" cy="-95" rx="7.6" ry="8.6" fill="#fff"/>
    <circle cx="${x + 0.6}" cy="-94" r="5.8" fill="${C.eye}"/>
    <circle cx="${x + 0.6}" cy="-94" r="3.1" fill="${C.pupil}"/>
    <circle cx="${x + 2.6}" cy="-96.4" r="1.9" fill="#fff"/>
    <circle cx="${x - 1.4}" cy="-91.6" r="0.9" fill="#fff"/>
    <path d="M${x - 7.4} -96.5 Q${x} -105.5 ${x + 7.4} -96.5" stroke="${C.lash}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <path d="M${x + (x < 0 ? -7.2 : 7.2)} -97 L${x + (x < 0 ? -10.2 : 10.2)} -99.5" stroke="${C.lash}" stroke-width="1.5" stroke-linecap="round"/>`;
  return `<g class="ch-eyes">${one(-11.5)}${one(11.5)}</g>`;
}

function mouth(kind) {
  if (kind === 'open') return `<path d="M-5.5 -78 Q0 -68 5.5 -78 Z" fill="${C.mouth}"/><path d="M-3 -74 Q0 -71 3 -74" fill="#FF9AA8"/>`;
  if (kind === 'o') return `<ellipse cx="0" cy="-75.5" rx="2.6" ry="3.2" fill="${C.mouth}"/>`;
  return `<path d="M-5 -77.5 Q0 -72.5 5 -77.5" stroke="${C.mouth}" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;
}

function head(o) {
  const backHair = `<path d="M-36 -98 Q-39 -134 0 -136 Q39 -134 36 -98 L37 -72 Q31 -64 24 -70 L-24 -70 Q-31 -64 -37 -72 Z" fill="${C.hair}"/>
    <path d="M-36 -86 L-37 -72 Q-31 -64 -24 -70 Z M36 -86 L37 -72 Q31 -64 24 -70 Z" fill="${C.hairSh}"/>`;
  const ear = (s) => `<g transform="scale(${s} 1)">
    <path d="M-25 -100 Q-41 -106 -52 -123 Q-45 -95 -27 -84 Z" fill="${C.skin}"/>
    <path d="M-29 -98 Q-39 -103 -46 -115 Q-40 -98 -29 -90 Z" fill="#F7A8A0"/></g>`;
  const face = `<ellipse cx="0" cy="-95" rx="28" ry="29" fill="${C.skin}"/>`;
  const cheeks = `<circle cx="-18" cy="-84" r="6" fill="${C.cheek}" opacity=".5"/><circle cx="18" cy="-84" r="6" fill="${C.cheek}" opacity=".5"/>`;
  const freckles = [[-21, -88], [-17.5, -85.5], [-22, -83.5], [-15, -89], [21, -88], [17.5, -85.5], [22, -83.5], [15, -89]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.95" fill="${C.freckle}"/>`).join('');
  const nose = `<path d="M-3 -88 Q0 -91 3 -88 Q4.5 -83 0.5 -81.5 Q-4 -82 -3 -88 Z" fill="${C.skinSh}"/><circle cx="-0.8" cy="-86.6" r="1" fill="#fff" opacity=".7"/>`;
  const bangs = `<path d="M-29 -103 Q-28 -127 0 -128 Q28 -127 29 -103 Q23 -110 15 -105 Q8 -112 0 -106 Q-8 -112 -15 -105 Q-23 -110 -29 -103 Z" fill="${C.hair}"/>
    <path d="M-29 -106 Q-37 -86 -31 -69 Q-25 -73 -24 -84 Q-24 -96 -26 -104 Z" fill="${C.hair}"/>
    <path d="M29 -106 Q37 -86 31 -69 Q25 -73 24 -84 Q24 -96 26 -104 Z" fill="${C.hair}"/>
    <path d="M-10 -122 Q-4 -116 -2 -108" stroke="${C.hairHi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;
  let ribs = '';
  for (let x = -29; x <= 29; x += 5) ribs += `<rect x="${x}" y="-123" width="1.6" height="10" rx=".8" fill="${C.redSh}" opacity=".55"/>`;
  const hat = `<path d="M-31 -116 Q-31 -150 0 -151 Q31 -150 31 -116 Z" fill="${C.red}"/>
    <path d="M12 -148 Q31 -146 31 -116 L18 -116 Q20 -136 12 -148 Z" fill="${C.redSh}" opacity=".35"/>
    <rect x="-33" y="-124" width="66" height="12" rx="6" fill="${C.red}"/>${ribs}
    <rect x="-33" y="-124" width="66" height="12" rx="6" fill="none" stroke="${C.redSh}" stroke-width="1" opacity=".5"/>`;
  let fluff = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    fluff += `<circle cx="${(Math.cos(a) * 8.5).toFixed(2)}" cy="${(-155 + Math.sin(a) * 8.5).toFixed(2)}" r="4.6" fill="${i % 3 === 1 ? '#fff' : C.red}"/>`;
  }
  const pom = `${fluff}<circle cx="0" cy="-155" r="8" fill="${C.red}"/>
    <path d="M-5 -158 Q0 -154 5 -159 M-4 -151 Q1 -148 6 -152" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M-3 -163 Q0 -160 3 -163" stroke="${C.redSh}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  return backHair + ear(1) + ear(-1) + face + cheeks + freckles + eyes(o.eyes) + nose + mouth(o.mouth) + bangs + hat + pom;
}

function item(kind, o) {
  if (!kind) return '';
  switch (kind) {
    case 'cookie': {
      const [x, y] = o.arms === 'edge' ? [17, -70] : o.arms === 'up' ? [41, -94] : [0, -34];
      return `<g transform="translate(${x} ${y})"><circle r="9" fill="#D99A55"/><circle r="9" fill="none" stroke="#B87A3A" stroke-width="1.5"/>
        <circle cx="-3" cy="-2" r="1.6" fill="#5A3420"/><circle cx="3" cy="2" r="1.6" fill="#5A3420"/><circle cx="2.5" cy="-4" r="1.3" fill="#5A3420"/><circle cx="-3.5" cy="3.5" r="1.3" fill="#5A3420"/>
        <circle cx="7" cy="-6" r="3.5" fill="#D99A55" opacity="0"/></g>`;
    }
    case 'popsicle':
      return `<g transform="translate(0 -36)"><rect x="-1.6" y="-2" width="3.2" height="14" rx="1.5" fill="#E2B57A"/>
        <rect x="-7" y="-24" width="14" height="24" rx="7" fill="#FF7BAC"/><rect x="-7" y="-12" width="14" height="6" fill="#7BD3F7"/>
        <rect x="-4" y="-21" width="2.5" height="10" rx="1.2" fill="#fff" opacity=".6"/></g>`;
    case 'gift':
      return `<g transform="translate(0 -40)"><rect x="-13" y="-12" width="26" height="22" rx="3" fill="#2FA35F"/>
        <rect x="-2.5" y="-12" width="5" height="22" fill="${C.gold}"/><rect x="-13" y="-3" width="26" height="5" fill="${C.gold}"/>
        <path d="M0 -12 Q-10 -22 -9 -13 Z M0 -12 Q10 -22 9 -13 Z" fill="${C.gold}"/></g>`;
    case 'letter':
      return `<g transform="translate(0 -40)"><rect x="-13" y="-9" width="26" height="18" rx="2" fill="#fff" stroke="#E7DCC8" stroke-width="1"/>
        <path d="M-13 -9 L0 2 L13 -9" stroke="#E0CFB2" stroke-width="1.4" fill="none"/>
        <path d="M0 -1 C-3 -5 -7 -1 0 4 C7 -1 3 -5 0 -1 Z" fill="${C.red}"/></g>`;
    case 'toothbrush':
      return `<g transform="translate(0 -34) rotate(-20)"><rect x="-20" y="-2" width="34" height="4.5" rx="2.2" fill="#4FA3E0"/>
        <rect x="8" y="-8" width="10" height="6" rx="1.5" fill="#fff"/><rect x="8" y="-8" width="10" height="2.5" fill="#7FD6C4"/></g>`;
    case 'spoon':
      return `<g transform="translate(0 -34) rotate(-35)"><rect x="-2" y="-34" width="4" height="40" rx="2" fill="#C98B55"/>
        <ellipse cx="0" cy="-38" rx="6.5" ry="9" fill="#C98B55"/><ellipse cx="0" cy="-38" rx="4" ry="6" fill="#B07443"/></g>`;
    case 'candycane':
      return `<path d="M28 -92 L28 -166 Q28 -178 38 -178 Q48 -178 48 -168" stroke="${C.red}" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M28 -92 L28 -166 Q28 -178 38 -178 Q48 -178 48 -168" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="butt" stroke-dasharray="5 6"/>`;
    case 'rod': {
      const line = o.line || 200;
      return `<g><path d="M0 -32 L66 -84" stroke="#8A5A33" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="10" cy="-40" r="3.5" fill="#555"/>
        <path d="M66 -84 L66 ${-84 + line}" stroke="#7A8794" stroke-width="1.3"/>
        <g transform="translate(66 ${-84 + line + 10})"><ellipse rx="11" ry="6.5" fill="#FF9F43"/><path d="M9 0 L18 -7 L18 7 Z" fill="#FF9F43"/>
        <circle cx="-5" cy="-1.5" r="1.6" fill="#333"/><path d="M-2 -6 Q2 -2 -2 4" stroke="#E5812B" stroke-width="1.3" fill="none"/></g></g>`;
    }
    case 'zzz':
      return `<g fill="#7B6FD6" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900">
        <text x="-30" y="-170" font-size="22">z</text><text x="-48" y="-195" font-size="30">Z</text><text x="-70" y="-225" font-size="38">Z</text></g>`;
    default: return '';
  }
}

// ---------- acessórios (ganhos na novidade do dia) ----------
function starD(cx, cy, R, r) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r : R;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return d + 'Z';
}
function accBehind(list) {
  if (!list.includes('scarf')) return '';
  return `<g><rect x="-25" y="-73" width="50" height="13" rx="6.5" fill="#2FA35F"/>
    <rect x="-15" y="-73" width="5" height="13" fill="#fff"/><rect x="-2.5" y="-73" width="5" height="13" fill="#fff"/><rect x="10" y="-73" width="5" height="13" fill="#fff"/>
    <path d="M9 -64 L17 -30 L29 -33 L21 -64 Z" fill="#2FA35F"/><path d="M12 -52 L24 -55 M14 -42 L26 -45" stroke="#fff" stroke-width="4"/>
    <path d="M18 -30 v5 M22 -31 v5 M26 -32 v5" stroke="#2FA35F" stroke-width="2" stroke-linecap="round"/></g>`;
}
function accFront(list) {
  return list.map(accOne).join('');
}
function accOne(kind) {
  switch (kind) {
    case 'crown':
      return `<g transform="translate(-20 -146) rotate(-16)"><path d="M-13 7 L-13 -6 L-6.5 1 L0 -11 L6.5 1 L13 -6 L13 7 Z" fill="#F2C14E" stroke="#C99400" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-11" r="2.4" fill="#FF6FA3"/><circle cx="-13" cy="-6" r="2" fill="#7FD6C4"/><circle cx="13" cy="-6" r="2" fill="#7FD6C4"/><rect x="-13" y="3" width="26" height="4" fill="#E0A800"/></g>`;
    case 'flower':
      return `<g transform="translate(-27 -103)">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 5).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * 5).toFixed(1)}" r="4.2" fill="#FF8FB8"/>`).join('')}<circle r="3.2" fill="#FFD23F"/></g>`;
    case 'antlers': {
      const one = (s) => `<g transform="scale(${s} 1)"><path d="M-18 -140 Q-28 -166 -42 -182 M-29 -160 Q-40 -161 -47 -170 M-23 -150 Q-14 -168 -19 -180" stroke="#A0663A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      return one(1) + one(-1) + `<circle cx="-30" cy="-150" r="3.5" fill="#F2C14E"/><circle cx="30" cy="-150" r="3.5" fill="#F2C14E"/>`;
    }
    case 'glasses':
      return `<g><path d="${starD(-11.5, -95, 12.5, 6)}" fill="#FFE66D" fill-opacity=".35" stroke="#F2A900" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="${starD(11.5, -95, 12.5, 6)}" fill="#FFE66D" fill-opacity=".35" stroke="#F2A900" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M-4 -96 Q0 -99 4 -96" stroke="#F2A900" stroke-width="2.4" fill="none"/></g>`;
    case 'bow':
      return `<g transform="translate(24 -128) rotate(18)"><path d="M0 0 Q-16 -14 -18 0 Q-16 14 0 0 Z" fill="#FF6FA3"/><path d="M0 0 Q16 -14 18 0 Q16 14 0 0 Z" fill="#FF6FA3"/>
        <circle r="4.5" fill="#E0457F"/><path d="M-2 3 L-7 14 M2 3 L7 14" stroke="#FF6FA3" stroke-width="3.5" stroke-linecap="round"/></g>`;
    default: return '';
  }
}

/**
 * Gera o SVG da Charllotte.
 * @param {object} o
 *  arms: down | up | wave | hold | edge | zip | none
 *  legs: dangle | front | spread | swing | none
 *  eyes: open | closed | happy
 *  mouth: smile | open | o
 *  item: cookie | popsicle | gift | letter | toothbrush | spoon | candycane | rod | zzz
 *  body: false => só cabeça e mãos (espiando)
 */
export function charllotte(o = {}) {
  const opt = { arms: 'down', legs: 'dangle', eyes: 'open', mouth: 'smile', body: true, ...o };
  C = opt.colors ? { ...BASE, ...opt.colors } : BASE;
  const accs = [].concat(opt.acc || []).filter(Boolean);
  const legsBottom = !opt.body || opt.legs === 'none' ? 6 : opt.legs === 'front' ? 46 : 90;
  const top = -170;
  const hit = `<rect class="ch-hit" x="-44" y="${top}" width="88" height="${(opt.body ? legsBottom : -50) - top}" fill="#fff" fill-opacity="0"/>`;
  const bodyParts = opt.body ? legs(opt.legs) + armsBack(opt.arms) + torso() : '';
  const face = `<circle class="ch-face" cx="0" cy="-102" r="40" fill="none" pointer-events="none"/>`;
  return `${hit}<g class="ch-inner">${bodyParts}${opt.body ? accBehind(accs) : ''}${head(opt)}${accFront(accs)}${armsFront(opt.arms)}${item(opt.item, opt)}${face}</g>`;
}

export const CHAR_COLORS = BASE;
