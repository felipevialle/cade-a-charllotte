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

export function ossinhoSVG() {
  return `<g class="oss-in"><g transform="translate(-150 -392)">
<ellipse cx="150" cy="392" rx="96" ry="12" fill="#000" opacity=".1"/>
<path d="M122 352 L138 352 L138 374 L122 374 Z" fill="#C41E3A"/>
<path d="M162 352 L178 352 L178 374 L162 374 Z" fill="#C41E3A"/>
<rect x="116" y="366" width="28" height="10" rx="5" fill="#FFFFFF"/>
<rect x="156" y="366" width="28" height="10" rx="5" fill="#FFFFFF"/>
<path d="M114 376 Q112 392 128 392 L144 392 L144 376 Z" fill="#22202A"/>
<path d="M156 376 L156 392 L172 392 Q188 392 186 376 Z" fill="#22202A"/>
<path d="M106 262 Q150 244 194 262 L214 334 Q150 350 86 334 Z" fill="#D9263D"/>
<path d="M170 252 Q194 262 194 262 L214 334 Q196 340 180 342 Z" fill="#A9182C" opacity=".35"/>
<rect x="143" y="262" width="14" height="76" fill="#FFFFFF"/>
<rect x="90" y="298" width="120" height="12" fill="#2B2340"/>
<rect x="138" y="294" width="24" height="20" rx="4" fill="#F2C14E"/>
<rect x="144" y="299" width="12" height="10" rx="2" fill="#2B2340"/>
${[92, 108, 124, 140, 156, 172, 188, 206].map((x, i) => `<circle cx="${x}" cy="${[336, 340, 342, 343, 343, 342, 340, 336][i]}" r="8" fill="#fff"/>`).join('')}
<path d="M108 268 Q82 292 72 322" fill="none" stroke="#D9263D" stroke-width="22" stroke-linecap="round"/>
<circle cx="70" cy="326" r="12" fill="#fff"/>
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
<path d="M192 268 Q222 250 236 222" fill="none" stroke="#D9263D" stroke-width="22" stroke-linecap="round"/>
<circle cx="238" cy="218" r="12" fill="#fff"/>
<g transform="translate(244 198)">
<circle r="12" fill="#F7F4EE"/>
<rect x="-12" y="-26" width="6" height="18" rx="3" fill="#F7F4EE"/><rect x="-5" y="-30" width="6" height="20" rx="3" fill="#F7F4EE"/><rect x="2" y="-29" width="6" height="19" rx="3" fill="#F7F4EE"/><rect x="9" y="-24" width="5" height="15" rx="2.5" fill="#F7F4EE"/>
<rect x="11" y="-6" width="12" height="6" rx="3" fill="#F7F4EE"/>
<path d="M-9 -16 h4 M-2 -19 h4 M5 -18 h4" stroke="#B8B0A4" stroke-width="1.5"/>
</g></g>
<path d="M86 150 C86 108 116 92 150 92 C184 92 214 108 214 150 C214 176 200 190 186 196 L184 212 C184 220 176 224 168 224 L132 224 C124 224 116 220 116 212 L114 196 C100 190 86 176 86 150 Z" fill="#F7F4EE"/>
<path d="M180 98 C204 108 214 126 214 150 C214 176 200 190 186 196 L184 212 C184 218 178 222 172 224 C190 200 200 160 180 98 Z" fill="#E4DDD1"/>
<circle cx="124" cy="148" r="17" fill="#3A3150"/><circle cx="176" cy="148" r="17" fill="#3A3150"/>
<circle cx="130" cy="141" r="6" fill="#fff"/><circle cx="182" cy="141" r="6" fill="#fff"/>
<circle cx="118" cy="155" r="2.6" fill="#fff"/><circle cx="170" cy="155" r="2.6" fill="#fff"/>
<path d="M150 178 C146 174 141 170 144 166 C146 163 150 165 150 168 C150 165 154 163 156 166 C159 170 154 174 150 178 Z" fill="#3A3150"/>
<circle cx="100" cy="206" r="18" fill="#fff"/><circle cx="200" cy="206" r="18" fill="#fff"/><circle cx="116" cy="226" r="22" fill="#fff"/><circle cx="184" cy="226" r="22" fill="#fff"/><circle cx="150" cy="234" r="26" fill="#fff"/><circle cx="130" cy="252" r="20" fill="#fff"/><circle cx="170" cy="252" r="20" fill="#fff"/><circle cx="150" cy="266" r="18" fill="#fff"/><circle cx="150" cy="204" r="16" fill="#fff"/>
<path d="M134 190 Q150 204 166 190" fill="#F7F4EE" stroke="#3A3150" stroke-width="3" stroke-linecap="round"/>
<path d="M142 193 v6 M150 195 v6 M158 193 v6" stroke="#3A3150" stroke-width="2" stroke-linecap="round"/>
<path d="M176 252 L192 300" stroke="#FF8C1A" stroke-width="14" stroke-linecap="round"/>
<path d="M179 261 L183 273 M186 282 L190 294" stroke="#2B2340" stroke-width="14"/>
<path d="M88 108 Q104 40 160 28 Q216 18 246 62 Q254 76 248 94 Q236 70 210 64 Q216 86 214 106 Z" fill="#D9263D"/>
<path d="M200 30 Q232 34 246 62 Q254 76 248 94 Q240 78 226 70 Q222 46 200 30 Z" fill="#A9182C" opacity=".4"/>
<circle cx="250" cy="100" r="14" fill="#fff"/><circle cx="242" cy="92" r="6" fill="#fff"/><circle cx="258" cy="108" r="6" fill="#fff"/>
<rect x="80" y="96" width="140" height="24" rx="12" fill="#fff"/>
<circle cx="88" cy="108" r="10" fill="#fff"/><circle cx="212" cy="108" r="10" fill="#fff"/>
<rect x="60" y="80" width="200" height="320" fill="#fff" fill-opacity="0"/>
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
