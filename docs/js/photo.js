// Transforma um pedaço da cena SVG numa foto polaroid (JPEG).

const PHOTO = 880;
const W = 1000;
const H = 1210;

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

export async function renderRegion(svg, region, size = PHOTO) {
  const clone = svg.cloneNode(true);
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('viewBox', region.map((n) => n.toFixed(2)).join(' '));
  clone.setAttribute('width', size);
  clone.setAttribute('height', size);
  clone.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  clone.removeAttribute('style');
  clone.removeAttribute('class');
  clone.querySelectorAll('.found').forEach((n) => n.classList.remove('found'));
  clone.querySelectorAll('.boing').forEach((n) => n.classList.remove('boing'));
  clone.querySelectorAll('#exits').forEach((n) => n.remove());
  const str = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([str], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    return await loadImage(url);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

function drawStar(ctx, cx, cy, R, filled) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? R * 0.45 : R;
    const a = (-90 + i * 36) * (Math.PI / 180);
    ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = filled ? '#F7B500' : '#E9E2D6';
  ctx.fill();
}

export const EMOJI_FONT = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';

export async function composePolaroid(img, { title, caption, stars, stickers = [] }) {
  try {
    await Promise.all([document.fonts.load('600 48px "Patrick Hand"'), document.fonts.load('600 36px Fredoka')]);
  } catch { /* usa fonte padrão */ }
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFDF8';
  ctx.fillRect(0, 0, W, H);
  const pad = (W - PHOTO) / 2;
  ctx.drawImage(img, pad, pad, PHOTO, PHOTO);
  // adesivos (x, y, s são frações do tamanho da foto)
  ctx.save();
  ctx.beginPath();
  ctx.rect(pad, pad, PHOTO, PHOTO);
  ctx.clip();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const st of stickers) {
    ctx.save();
    ctx.translate(pad + st.x * PHOTO, pad + st.y * PHOTO);
    ctx.rotate(((st.r || 0) * Math.PI) / 180);
    ctx.font = `${Math.round(st.s * PHOTO)}px ${EMOJI_FONT}`;
    ctx.shadowColor = 'rgba(0,0,0,.25)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.fillText(st.e, 0, 0);
    ctx.restore();
  }
  ctx.restore();
  ctx.textAlign = 'left';
  ctx.strokeStyle = 'rgba(0,0,0,.08)';
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, PHOTO, PHOTO);

  // fitinha
  ctx.save();
  ctx.translate(W / 2, 18);
  ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(217,38,61,.55)';
  ctx.fillRect(-90, -16, 180, 40);
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  for (let x = -90; x < 90; x += 24) ctx.fillRect(x, -16, 10, 40);
  ctx.restore();

  const baseY = pad + PHOTO;
  ctx.fillStyle = '#B3122E';
  ctx.font = '600 38px Fredoka, "Arial Rounded MT Bold", sans-serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(title, pad + 4, baseY + 70);
  ctx.fillStyle = '#3B2A2A';
  ctx.font = '50px "Patrick Hand", "Comic Sans MS", cursive';
  let text = caption;
  while (ctx.measureText(text).width > PHOTO - 10 && text.length > 4) text = text.slice(0, -2);
  if (text !== caption) text = text.trim() + '…';
  ctx.fillText(text, pad + 4, baseY + 138);

  // foto de verdade (stars = null): sem estrelinhas
  if (stars != null) for (let i = 0; i < 3; i++) drawStar(ctx, W - pad - 150 + i * 60, baseY + 58, 26, i < stars);
  ctx.fillStyle = '#9A8F84';
  ctx.font = '32px "Patrick Hand", cursive';
  ctx.textAlign = 'right';
  ctx.fillText('com amor, Charllotte ♥', W - pad, baseY + 200);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.9));
}

export function fileName(day) {
  return `charllotte-dia-${String(day + 1).padStart(2, '0')}.jpg`;
}

export function downloadPhoto(blob, day) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName(day);
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function canShareFiles() {
  try {
    const f = new File([new Blob(['x'], { type: 'image/jpeg' })], 'x.jpg', { type: 'image/jpeg' });
    return !!(navigator.canShare && navigator.canShare({ files: [f] }));
  } catch {
    return false;
  }
}

export async function sharePhoto(blob, day) {
  const file = new File([blob], fileName(day), { type: 'image/jpeg' });
  try {
    await navigator.share({ files: [file], title: 'Charllotte', text: `Achei a Charllotte! (Dia ${day + 1})` });
    return true;
  } catch {
    return false;
  }
}
