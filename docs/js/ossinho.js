// Ossinho: esqueletinho original vestido de Papai Noel. Mora na Vila das Abóboras.
// Origem (0,0) = entre os pés, no chão. Altura total ~ 390 unidades (escala 1).

export const OSSINHO_LINES = [
  'Hohoho! Estou treinando para ser Papai Noel!',
  'Me ensina a fazer biscoito de Natal?',
  'Que coisa linda é essa tal de neve!',
  'Brrr! Que frio... ainda bem que eu tenho barba!',
  'Lá na Vila a gente enfeita até as abóboras!',
  'A Charllotte é muito boa de esconde-esconde!',
  'Eu achava que a meia de Natal era para usar no pé! 🧦',
  'Os morcegos adoram esconder os meus enfeites! 🦇',
  'Quando eu danço, meus ossos fazem plim-plom! 🎶',
  'Abóbora de gorro de Papai Noel... ficou chique, né? 🎃',
];

// v5.17: o guarda-roupa do Ossinho (Oficina). Sem nada escolhido ele fica como sempre: vestido de Papai Noel.
// Cada parte tem um id; um id que não existe volta para o de sempre (o save nunca quebra).
export const OSS_LOOK_DEF = { hat: 'noel', top: 'noel', neck: 'cachecol', beard: 'sim', glasses: 'nao' };
export const OSS_LOOK_OPTS = [
  { g: 'hat', title: 'Chapéu', crop: '-82 -372 196 150', opts: [{ id: 'noel', name: 'Gorro de Noel' }, { id: 'elfo', name: 'Gorro de elfo' }, { id: 'rena', name: 'Chifrinhos de rena' }] },
  { g: 'top', title: 'Roupa', crop: '-100 -160 200 160', opts: [{ id: 'noel', name: 'Casaco de Noel' }, { id: 'verde', name: 'Suéter de pinheirinho' }, { id: 'azul', name: 'Suéter de floquinhos' }] },
  { g: 'neck', title: 'Pescoço', crop: '-62 -186 124 110', opts: [{ id: 'cachecol', name: 'Cachecol' }, { id: 'gravata', name: 'Gravata-borboleta' }] },
  { g: 'beard', title: 'Barba', crop: '-78 -312 156 200', opts: [{ id: 'sim', name: 'Com barba' }, { id: 'nao', name: 'Sem barba' }] },
  { g: 'glasses', title: 'Óculos', crop: '-74 -282 148 96', opts: [{ id: 'nao', name: 'Sem óculos' }, { id: 'estrela', name: 'Óculos de estrela' }] },
];
// o look de verdade (cada parte que não existe vira a de sempre)
export function ossLook(look) {
  const out = { ...OSS_LOOK_DEF };
  if (look && typeof look === 'object') {
    OSS_LOOK_OPTS.forEach(({ g, opts }) => { if (opts.some((o) => o.id === look[g])) out[g] = look[g]; });
  }
  return out;
}
// o main avisa o look salvo (state.vila.look); assim todo desenho do Ossinho (Vila, visita de Natal, cartinhas) usa a roupa dela
let LOOK = OSS_LOOK_DEF;
export function setOssLook(look) { LOOK = ossLook(look); }

const ossStar = (cx, cy, R, ri) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? ri : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)} `;
  }
  return `${d}Z`;
};
const TOPS = {
  noel: { col: '#D9263D', pants: '#C41E3A' },
  verde: { col: '#1FA35A', dark: '#14763F', pants: '#2B3A67' },
  azul: { col: '#3E7CE0', dark: '#2A5BB0', pants: '#2B2340' },
};
function sweaterBody(T, kind) {
  const motif = kind === 'verde'
    ? [[118, 318], [150, 322], [182, 318]].map(([x, y]) => `<path d="M${x} ${y - 16} L${x + 11} ${y + 2} L${x - 11} ${y + 2} Z" fill="#0F5A30"/><rect x="${x - 2}" y="${y + 2}" width="4" height="5" fill="#8C5A3C"/><circle cx="${x}" cy="${y - 17}" r="2.6" fill="#FFD23F"/>`).join('') +
      [[104, 300], [134, 304], [166, 304], [196, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#D9263D"/>`).join('')
    : [[116, 316], [150, 320], [184, 316]].map(([x, y]) => `<path d="M${x} ${y - 9} L${x} ${y + 9} M${x - 8} ${y - 4.5} L${x + 8} ${y + 4.5} M${x - 8} ${y + 4.5} L${x + 8} ${y - 4.5}" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`).join('') +
      [[104, 300], [134, 304], [166, 304], [196, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/>`).join('');
  return `<path d="M106 262 Q150 244 194 262 L212 334 Q150 348 88 334 Z" fill="${T.col}"/>
<path d="M170 252 Q194 262 194 262 L212 334 Q196 338 180 340 Z" fill="${T.dark}" opacity=".35"/>
<path d="M98 284 L110 276 L122 284 L134 276 L146 284 L158 276 L170 284 L182 276 L194 284 L204 278" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
${motif}
<path d="M88 328 Q150 342 212 328 L215 342 Q150 356 85 342 Z" fill="${T.dark}"/>
${[100, 116, 132, 148, 164, 180, 196].map((x) => `<path d="M${x} ${333 + (x > 120 && x < 180 ? 6 : 3)} v10" stroke="${T.col}" stroke-width="2.4" opacity=".7"/>`).join('')}`;
}
function hatSVG(id) {
  if (id === 'elfo') {
    return `<path d="M88 110 Q100 46 162 30 Q222 18 250 70 Q256 84 250 96 Q238 74 214 68 Q218 90 214 108 Z" fill="#2FA35F"/>
<path d="M200 28 Q234 34 250 70 Q256 84 250 96 Q242 80 228 72 Q222 46 200 28 Z" fill="#1F7A45" opacity=".55"/>
<path d="M80 122 L80 96 L220 96 L220 122 L208 112 L196 124 L184 112 L172 124 L160 112 L148 124 L136 112 L124 124 L112 112 L100 124 L90 112 Z" fill="#D9263D"/>
<path d="M80 100 L220 100" stroke="#fff" stroke-width="3" opacity=".7"/>
<circle cx="252" cy="104" r="12" fill="#F2C14E"/><circle cx="252" cy="108" r="3" fill="#C99400"/><path d="M243 100 Q252 96 261 100" fill="none" stroke="#C99400" stroke-width="2"/><circle cx="248" cy="99" r="2.6" fill="#fff" opacity=".7"/>`;
  }
  if (id === 'rena') {
    const antler = (s) => `<g transform="translate(150 0) scale(${s} 1) translate(-150 0)"><path d="M118 100 Q110 66 96 38 M108 76 Q90 70 80 54 M101 58 Q112 44 112 30" fill="none" stroke="#A8743F" stroke-width="9" stroke-linecap="round"/>
<path d="M106 112 Q84 112 74 96 Q90 92 108 102 Z" fill="#8C5A3C"/><path d="M102 108 Q88 106 82 98 Q92 98 104 104 Z" fill="#F4A6B8"/></g>`;
    return `${antler(1)}${antler(-1)}<path d="M96 128 Q150 74 204 128" fill="none" stroke="#7A4A2A" stroke-width="9" stroke-linecap="round"/>
<path d="M104 116 Q150 80 196 116" fill="none" stroke="#D9263D" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  }
  return `<path d="M88 108 Q104 40 160 28 Q216 18 246 62 Q254 76 248 94 Q236 70 210 64 Q216 86 214 106 Z" fill="#D9263D"/>
<path d="M200 30 Q232 34 246 62 Q254 76 248 94 Q240 78 226 70 Q222 46 200 30 Z" fill="#A9182C" opacity=".4"/>
<circle cx="250" cy="100" r="14" fill="#fff"/><circle cx="242" cy="92" r="6" fill="#fff"/><circle cx="258" cy="108" r="6" fill="#fff"/>
<rect x="80" y="96" width="140" height="24" rx="12" fill="#fff"/>
<circle cx="88" cy="108" r="10" fill="#fff"/><circle cx="212" cy="108" r="10" fill="#fff"/>`;
}

export function ossinhoSVG(look = LOOK) {
  const L = ossLook(look);
  const T = TOPS[L.top] || TOPS.noel;
  const noel = L.top === 'noel';
  const cuff = noel ? '#fff' : T.dark;
  const beard = L.beard !== 'nao';
  const legs = `<path d="M122 352 L138 352 L138 374 L122 374 Z" fill="${T.pants}"/>
<path d="M162 352 L178 352 L178 374 L162 374 Z" fill="${T.pants}"/>
${noel ? '<rect x="116" y="366" width="28" height="10" rx="5" fill="#FFFFFF"/>\n<rect x="156" y="366" width="28" height="10" rx="5" fill="#FFFFFF"/>' : ''}
<path d="M114 376 Q112 392 128 392 L144 392 L144 376 Z" fill="#22202A"/>
<path d="M156 376 L156 392 L172 392 Q188 392 186 376 Z" fill="#22202A"/>`;
  const body = noel ? `<path d="M106 262 Q150 244 194 262 L214 334 Q150 350 86 334 Z" fill="#D9263D"/>
<path d="M170 252 Q194 262 194 262 L214 334 Q196 340 180 342 Z" fill="#A9182C" opacity=".35"/>
<rect x="143" y="262" width="14" height="76" fill="#FFFFFF"/>
<rect x="90" y="298" width="120" height="12" fill="#2B2340"/>
<rect x="138" y="294" width="24" height="20" rx="4" fill="#F2C14E"/>
<rect x="144" y="299" width="12" height="10" rx="2" fill="#2B2340"/>
${[92, 108, 124, 140, 156, 172, 188, 206].map((x, i) => `<circle cx="${x}" cy="${[336, 340, 342, 343, 343, 342, 340, 336][i]}" r="8" fill="#fff"/>`).join('')}` : sweaterBody(T, L.top);
  const neckBones = '<rect x="140" y="218" width="20" height="12" rx="5" fill="#E4DDD1"/><rect x="141" y="232" width="18" height="12" rx="5" fill="#E4DDD1"/>';
  const scarfWrap = '<path d="M108 228 Q150 252 192 228 L196 250 Q150 274 104 250 Z" fill="#FF8C1A"/><path d="M126 236 L122 258 M150 242 L150 264 M174 236 L178 258" stroke="#2B2340" stroke-width="7"/>';
  const bow = (y) => `<g transform="translate(150 ${y})"><path d="M0 0 L-20 -11 L-20 11 Z" fill="#D9263D"/><path d="M0 0 L20 -11 L20 11 Z" fill="#D9263D"/><circle cx="-12" cy="-3" r="2.2" fill="#fff"/><circle cx="-13" cy="5" r="2" fill="#fff"/><circle cx="12" cy="-3" r="2.2" fill="#fff"/><circle cx="13" cy="5" r="2" fill="#fff"/><rect x="-5" y="-6" width="10" height="12" rx="3" fill="#A9182C"/></g>`;
  const glasses = L.glasses === 'estrela' ? `<path d="M100 144 L88 140 M200 144 L212 140" stroke="#C99400" stroke-width="3.4" stroke-linecap="round"/>
<path d="${ossStar(124, 150, 27, 13)}" fill="#FFE066" fill-opacity=".28" stroke="#F2C14E" stroke-width="4.4" stroke-linejoin="round"/>
<path d="${ossStar(176, 150, 27, 13)}" fill="#FFE066" fill-opacity=".28" stroke="#F2C14E" stroke-width="4.4" stroke-linejoin="round"/>
<path d="M144 146 Q150 140 156 146" fill="none" stroke="#F2C14E" stroke-width="4" stroke-linecap="round"/>` : '';
  return `<g class="oss-in"><g transform="translate(-150 -392)">
<ellipse cx="150" cy="392" rx="96" ry="12" fill="#000" opacity=".1"/>
${legs}
${body}
<path d="M108 268 Q82 292 72 322" fill="none" stroke="${T.col}" stroke-width="22" stroke-linecap="round"/>
<circle cx="70" cy="326" r="12" fill="${cuff}"/>
<g transform="translate(66 344)">
<path d="M-12 -8 Q-16 -30 4 -30" fill="none" stroke="#5A4A3A" stroke-width="3"/>
<circle cx="0" cy="14" r="22" fill="#FF8C1A"/>
<path d="M-6 -8 Q0 -12 6 -8" fill="none" stroke="#E07400" stroke-width="3"/>
<rect x="-3" y="-12" width="6" height="8" rx="2" fill="#2FA35F"/>
<path d="M-11 6 L-5 0 L-1 8 Z" fill="#5A2A00"/><path d="M11 6 L5 0 L1 8 Z" fill="#5A2A00"/>
<path d="M-10 18 Q0 28 10 18 Q0 22 -10 18 Z" fill="#5A2A00"/>
</g>
<g transform="translate(64 330)">
<circle r="11" fill="#F7F4EE"/>
<rect x="-12" y="-4" width="6" height="16" rx="3" fill="#F7F4EE"/><rect x="-5" y="-2" width="6" height="18" rx="3" fill="#F7F4EE"/><rect x="2" y="-2" width="6" height="17" rx="3" fill="#F7F4EE"/><rect x="9" y="-4" width="5" height="13" rx="2.5" fill="#F7F4EE"/>
<path d="M-9 6 h4 M-2 8 h4 M5 8 h4" stroke="#B8B0A4" stroke-width="1.5"/>
</g>
<g class="oss-wave">
<path d="M192 268 Q222 250 236 222" fill="none" stroke="${T.col}" stroke-width="22" stroke-linecap="round"/>
<circle cx="238" cy="218" r="12" fill="${cuff}"/>
<g transform="translate(244 198)">
<circle r="12" fill="#F7F4EE"/>
<rect x="-12" y="-26" width="6" height="18" rx="3" fill="#F7F4EE"/><rect x="-5" y="-30" width="6" height="20" rx="3" fill="#F7F4EE"/><rect x="2" y="-29" width="6" height="19" rx="3" fill="#F7F4EE"/><rect x="9" y="-24" width="5" height="15" rx="2.5" fill="#F7F4EE"/>
<rect x="11" y="-6" width="12" height="6" rx="3" fill="#F7F4EE"/>
<path d="M-9 -16 h4 M-2 -19 h4 M5 -18 h4" stroke="#B8B0A4" stroke-width="1.5"/></g></g>
${beard ? '' : neckBones}${L.neck === 'cachecol' && !beard ? scarfWrap : ''}
<path d="M86 150 C86 108 116 92 150 92 C184 92 214 108 214 150 C214 176 200 190 186 196 L184 212 C184 220 176 224 168 224 L132 224 C124 224 116 220 116 212 L114 196 C100 190 86 176 86 150 Z" fill="#F7F4EE"/>
<path d="M180 98 C204 108 214 126 214 150 C214 176 200 190 186 196 L184 212 C184 218 178 222 172 224 C190 200 200 160 180 98 Z" fill="#E4DDD1"/>
<circle cx="124" cy="148" r="17" fill="#3A3150"/><circle cx="176" cy="148" r="17" fill="#3A3150"/>
<circle cx="130" cy="141" r="6" fill="#fff"/><circle cx="182" cy="141" r="6" fill="#fff"/>
<circle cx="118" cy="155" r="2.6" fill="#fff"/><circle cx="170" cy="155" r="2.6" fill="#fff"/>
<path d="M150 178 C146 174 141 170 144 166 C146 163 150 165 150 168 C150 165 154 163 156 166 C159 170 154 174 150 178 Z" fill="#3A3150"/>
${glasses}
${beard ? '<circle cx="100" cy="206" r="18" fill="#fff"/><circle cx="200" cy="206" r="18" fill="#fff"/><circle cx="116" cy="226" r="22" fill="#fff"/><circle cx="184" cy="226" r="22" fill="#fff"/><circle cx="150" cy="234" r="26" fill="#fff"/><circle cx="130" cy="252" r="20" fill="#fff"/><circle cx="170" cy="252" r="20" fill="#fff"/><circle cx="150" cy="266" r="18" fill="#fff"/><circle cx="150" cy="204" r="16" fill="#fff"/>' : ''}
<path d="M134 190 Q150 204 166 190" fill="#F7F4EE" stroke="#3A3150" stroke-width="3" stroke-linecap="round"/>
<path d="M142 193 v6 M150 195 v6 M158 193 v6" stroke="#3A3150" stroke-width="2" stroke-linecap="round"/>
${L.neck === 'cachecol' ? `<path d="M176 252 L192 300" stroke="#FF8C1A" stroke-width="14" stroke-linecap="round"/>
<path d="M179 261 L183 273 M186 282 L190 294" stroke="#2B2340" stroke-width="14"/>` : bow(beard ? 292 : 246)}
${L.hat === 'noel' ? `<path d="M88 108 Q104 40 160 28 Q216 18 246 62 Q254 76 248 94 Q236 70 210 64 Q216 86 214 106 Z" fill="#D9263D"/>
<path d="M200 30 Q232 34 246 62 Q254 76 248 94 Q240 78 226 70 Q222 46 200 30 Z" fill="#A9182C" opacity=".4"/>
<circle cx="250" cy="100" r="14" fill="#fff"/><circle cx="242" cy="92" r="6" fill="#fff"/><circle cx="258" cy="108" r="6" fill="#fff"/>
<rect x="80" y="96" width="140" height="24" rx="12" fill="#fff"/>
<circle cx="88" cy="108" r="10" fill="#fff"/><circle cx="212" cy="108" r="10" fill="#fff"/>` : hatSVG(L.hat)}
<rect x="60" y="20" width="200" height="380" fill="#fff" fill-opacity="0"/>
</g></g>`;
}

export function ossinhoPortrait() {
  return `<svg viewBox="-130 -410 260 430" aria-hidden="true">${ossinhoSVG()}</svg>`;
}

// v5.15: enfeite do modo decorar (presente do Ossinho no dia 25): a carinha dele com gancho dourado (caixa -45..45)
export function ossOrnSVG() {
  return `<path d="M0 -44 Q-7 -50 0 -54 Q7 -50 0 -44" fill="none" stroke="#C99400" stroke-width="2.4"/>` +
    `<rect x="-7" y="-44" width="14" height="9" rx="2.5" fill="#F2C14E" stroke="#C99400" stroke-width="1.4"/>` +
    `<g transform="translate(0 -2) scale(.5)">${ossinhoHead()}</g>` +
    `<path d="M-30 -30 l3 -7 l3 7 l-7 -4 h8 Z M30 -26 l2.4 -5.6 l2.4 5.6 l-5.6 -3.2 h6.4 Z" fill="#FFD23F"/>`;
}

// só a carinha (o enfeite da prateleira do escritório), centro do crânio em (0,0)
export function ossinhoHead() {
  return `<g transform="translate(-150 -158)">
<path d="M86 150 C86 108 116 92 150 92 C184 92 214 108 214 150 C214 176 200 190 186 196 L184 212 C184 220 176 224 168 224 L132 224 C124 224 116 220 116 212 L114 196 C100 190 86 176 86 150 Z" fill="#F7F4EE"/>
<path d="M180 98 C204 108 214 126 214 150 C214 176 200 190 186 196 L184 212 C184 218 178 222 172 224 C190 200 200 160 180 98 Z" fill="#E4DDD1"/>
<circle cx="124" cy="148" r="17" fill="#3A3150"/><circle cx="176" cy="148" r="17" fill="#3A3150"/>
<circle cx="130" cy="141" r="6" fill="#fff"/><circle cx="182" cy="141" r="6" fill="#fff"/>
<circle cx="118" cy="155" r="2.6" fill="#fff"/><circle cx="170" cy="155" r="2.6" fill="#fff"/>
<path d="M150 178 C146 174 141 170 144 166 C146 163 150 165 150 168 C150 165 154 163 156 166 C159 170 154 174 150 178 Z" fill="#3A3150"/>
<path d="M126 200 Q150 216 174 200" fill="none" stroke="#3A3150" stroke-width="4" stroke-linecap="round"/>
<path d="M136 202 v8 M150 206 v8 M164 202 v8" stroke="#3A3150" stroke-width="3" stroke-linecap="round"/>
<path d="M150 236 L118 222 L118 250 Z" fill="#FF8C1A"/><path d="M150 236 L182 222 L182 250 Z" fill="#FF8C1A"/>
<path d="M124 226 L124 246 M176 226 L176 246" stroke="#2B2340" stroke-width="6"/><circle cx="150" cy="236" r="8" fill="#2B2340"/>
</g>`;
}
