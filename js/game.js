// Snowdin-inspired portfolio game. All art is drawn in code (original, no ripped assets).
(() => {
const W = 320, H = 180, FONT = "'Press Start 2P'";
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
cv.width = W; cv.height = H;
const C = CONTENT;

// ---------- places (text comes from content.js) ----------
const places = [
  { title: 'SNOWTEL - Education', items: C.education, solid: [4,14,56,78],  zone: [22,92,22,12] },
  { title: "GRILLBY'S - Projects", items: C.projects.map(p => ({ label: p.title, text: p.description })), solid: [84,40,76,52], zone: [112,92,26,12] },
  { title: 'SHOP - Skills', items: C.skills, solid: [228,56,84,40], zone: [256,96,24,12] },
  { title: 'TREE - About & Contact', items: [{ label: 'About me', text: C.about.join(' ') }, { label: 'GitHub', text: C.github }], solid: [178,98,12,10], zone: [172,106,24,12] }
];
const walls = [[0,0,W,30],[0,150,110,30],[206,150,114,30],...places.map(p => p.solid)];

// ---------- input ----------
const keys = {}, pressed = {};
function key(k, down) { if (down && !keys[k]) pressed[k] = true; keys[k] = down; }
addEventListener('keydown', e => { key(e.key.toLowerCase(), true); if (e.key.startsWith('Arrow') || e.key === ' ') e.preventDefault(); });
addEventListener('keyup', e => key(e.key.toLowerCase(), false));
document.querySelectorAll('.pad button').forEach(b => {
  b.addEventListener('pointerdown', e => { e.preventDefault(); key(b.dataset.k, true); });
  ['pointerup','pointerleave'].forEach(t => b.addEventListener(t, () => key(b.dataset.k, false)));
});
const any = (...ks) => ks.some(k => keys[k]);
const hit = (...ks) => ks.some(k => pressed[k]);

// ---------- state ----------
const P = { x: 148, y: 128, dir: 'down', t: 0, moving: false };
let mode = 'walk', D = null; // D = dialog {place, sel, pages, pi, shown}
const feet = (x, y) => [x + 4, y + 14, 8, 6];
const overlap = (a, b) => a[0] < b[0]+b[2] && a[0]+a[2] > b[0] && a[1] < b[1]+b[3] && a[1]+a[3] > b[1];
const blocked = (x, y) => { const f = feet(x, y); return x < 0 || x > W-16 || f[1]+f[3] > H || walls.some(w => overlap(f, w)); };
const near = () => places.find(p => overlap(feet(P.x, P.y), p.zone));

// ---------- text helpers ----------
function wrap(t, max) {
  const out = []; let l = '';
  for (const w of t.split(' ')) { const test = l ? l + ' ' + w : w; if (ctx.measureText(test).width > max && l) { out.push(l); l = w; } else l = test; }
  out.push(l); return out;
}
function open(p) { mode = 'menu'; D = { place: p, sel: 0 }; }
function openText(item) {
  ctx.font = `6px ${FONT}`;
  const lines = wrap('* ' + item.text, 268), pages = [];
  for (let i = 0; i < lines.length; i += 3) pages.push(lines.slice(i, i + 3));
  Object.assign(D, { pages, pi: 0, shown: 0 }); mode = 'text';
}

// ---------- update ----------
function update(dt) {
  if (mode === 'walk') {
    const dx = (any('arrowright','d') ? 1 : 0) - (any('arrowleft','a') ? 1 : 0);
    const dy = (any('arrowdown','s') ? 1 : 0) - (any('arrowup','w') ? 1 : 0);
    P.moving = !!(dx || dy);
    if (dx) P.dir = dx > 0 ? 'right' : 'left'; else if (dy) P.dir = dy > 0 ? 'down' : 'up';
    const sp = 60 * dt;
    if (dx && !blocked(P.x + dx * sp, P.y)) P.x += dx * sp;
    if (dy && !blocked(P.x, P.y + dy * sp)) P.y += dy * sp;
    if (P.moving) P.t += dt;
    const n = near(); if (n && hit('z','enter',' ')) open(n);
  } else if (mode === 'menu') {
    const n = D.place.items.length;
    if (hit('arrowup','w')) D.sel = (D.sel + n - 1) % n;
    if (hit('arrowdown','s')) D.sel = (D.sel + 1) % n;
    if (hit('z','enter',' ')) openText(D.place.items[D.sel]);
    else if (hit('x','escape')) mode = 'walk';
  } else {
    const total = D.pages[D.pi].join('').length;
    D.shown = Math.min(total, D.shown + dt * 45);
    if (hit('z','enter',' ')) { if (D.shown < total) D.shown = total; else if (D.pi < D.pages.length - 1) { D.pi++; D.shown = 0; } else mode = 'menu'; }
    else if (hit('x','escape')) mode = 'menu';
  }
  for (const k in pressed) delete pressed[k];
}

// ---------- drawing (all procedural pixel art) ----------
const R = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
function pine(x, y) {
  R('#1d3b4a', x+6, y+18, 4, 6);
  for (let i = 0; i < 3; i++) { const w = 6 + i * 5, yy = y + 2 + i * 6; R('#2c5a66', x+8-w/2, yy, w, 7); R('#e8f1ff', x+8-w/2, yy, w, 2); }
}
function xmasTree(x, y) {
  for (let i = 0; i < 3; i++) { const w = 6 + i * 4; R('#1f7a3a', x+8-w/2, y+i*6, w, 7); }
  R('#6b3a1e', x+6, y+18, 4, 4);
  R('#ff3b3b', x+6, y+4, 2, 2); R('#ffd23f', x+9, y+9, 2, 2); R('#4aa3ff', x+4, y+13, 2, 2); R('#ffd23f', x+7, y-2, 2, 2);
  R('#ff3b3b', x-4, y+20, 5, 4); R('#4aa3ff', x+14, y+20, 5, 4);
}
function building(b, door, sign) {
  const [x, y, w, h] = b;
  R('#a8452e', x, y, w, h);
  for (let r = y + 8; r < y + h; r += 5) R('#8c3623', x, r, w, 1);
  R('#e8f1ff', x - 2, y - 2, w + 4, 8); R('#c9d8f5', x - 2, y + 4, w + 4, 2);
  for (let wx = x + 6; wx < x + w - 10; wx += 16) for (let wy = y + 12; wy < y + h - 26; wy += 18) { R('#3b2a1e', wx-1, wy-1, 12, 12); R('#f5cc5a', wx, wy, 10, 10); }
  R('#3b2a1e', door[0]-1, door[1]-1, door[2]+2, door[3]+1); R('#7a4a26', door[0], door[1], door[2], door[3]);
  if (sign) { R('#000', sign.x, sign.y, sign.w, 9); ctx.font = `6px ${FONT}`; ctx.fillStyle = '#ffb347'; ctx.fillText(sign.t, sign.x + 3, sign.y + 7); }
}
function frisk(x, y, dir, step) {
  x = Math.round(x); y = Math.round(y);
  R('#5b3a1e', x+4, y+15, 3, step ? 4 : 5); R('#5b3a1e', x+9, y+15, 3, step ? 5 : 4);
  R('#7d63d6', x+3, y+9, 10, 6); R('#d34aa0', x+3, y+11, 10, 1); R('#d34aa0', x+3, y+13, 10, 1);
  R('#f3c58a', x+1, y+10, 2, 4); R('#f3c58a', x+13, y+10, 2, 4);
  R('#f3c58a', x+4, y+2, 8, 7);
  R('#5a3a1e', x+3, y, 10, 4);
  if (dir === 'up') R('#5a3a1e', x+3, y, 10, 8);
  else if (dir === 'down') { R('#222', x+5, y+5, 1, 2); R('#222', x+10, y+5, 1, 2); }
  else { R('#5a3a1e', dir === 'left' ? x+10 : x+3, y, 3, 8); R('#222', dir === 'left' ? x+5 : x+10, y+5, 1, 2); }
}
function box(x, y, w, h) { R('#fff', x, y, w, h); R('#000', x+2, y+2, w-4, h-4); }
function heart(x, y) { ['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r, j) => [...r].forEach((c, i) => c === '1' && R('#ff2b2b', x+i, y+j, 1, 1))); }

function draw() {
  R('#c5d0ea', 0, 0, W, H);
  R('#e9efff', 120, 28, 32, 124); R('#dbe4fa', 0, 100, W, 38);
  for (let x = -4; x < W; x += 14) { pine(x, -6); pine(x + 7, 8); }
  building(places[0].solid, [28,72,10,20], { x: 8, y: 22, w: 48, t: 'SNOWTEL' });
  building(places[1].solid, [118,66,14,26], { x: 98, y: 44, w: 48, t: "GRILLBY'S" });
  building(places[2].solid, [262,72,12,24], null);
  xmasTree(176, 84);
  const n = mode === 'walk' && near();
  frisk(P.x, P.y, P.dir, P.moving && Math.floor(P.t * 8) % 2);
  if (n) { ctx.font = `8px ${FONT}`; ctx.fillStyle = '#ffd23f'; ctx.fillText('!', P.x + 6, P.y - 3); }
  for (let x = -6; x < 110; x += 14) pine(x, 150);
  for (let x = 206; x < W; x += 14) pine(x, 150);
  if (mode === 'menu') {
    box(12, 100, 296, 76);
    ctx.font = `7px ${FONT}`; ctx.fillStyle = '#ffd23f'; ctx.fillText(D.place.title, 24, 116);
    D.place.items.slice(0, 4).forEach((it, i) => { ctx.fillStyle = i === D.sel ? '#ffd23f' : '#fff'; ctx.fillText(it.label, 44, 132 + i * 12); if (i === D.sel) heart(28, 126 + i * 12); });
  } else if (mode === 'text') {
    box(12, 112, 296, 60);
    ctx.font = `6px ${FONT}`; ctx.fillStyle = '#fff';
    let left = Math.floor(D.shown);
    D.pages[D.pi].forEach((l, i) => { ctx.fillText(l.slice(0, Math.max(0, left)), 24, 130 + i * 12); left -= l.length; });
    if (D.shown >= D.pages[D.pi].join('').length) ctx.fillText(D.pi < D.pages.length - 1 ? 'v' : 'x', 292, 166);
  }
}

let last = performance.now();
function loop(t) { const dt = Math.min(0.05, (t - last) / 1000); last = t; update(dt); draw(); requestAnimationFrame(loop); }
(document.fonts ? document.fonts.load(`8px ${FONT}`) : Promise.resolve()).finally(() => requestAnimationFrame(loop));
})();
