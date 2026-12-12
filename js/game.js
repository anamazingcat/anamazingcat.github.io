// Snowdin-inspired portfolio game. All art is drawn in code (original, no ripped assets).
(() => {
// If play.html doesn't load audio.js, load it here; until it arrives SFX is a silent stub so the game never crashes.
if (!window.SFX) {
  window.SFX = { select() {}, talkStart() {}, talkStop() {} };
  document.head.appendChild(Object.assign(document.createElement('script'), { src: 'js/audio.js' }));
}
const W = 320, H = 180, FONT = "'Press Start 2P'";
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
cv.width = W; cv.height = H;
const C = CONTENT;

// ---------- places (text comes from content.js) ----------
const places = [
  { title: 'SNOWTEL - Education', items: C.education, solid: [4,14,56,78],  zone: [22,92,22,12] },
  { title: "GRILLBY'S - Projects", items: C.projects.map(p => ({ label: p.title, text: p.description, url: p.video })), solid: [84,40,76,52], zone: [112,92,26,12] },
  { title: 'SHOP - Skills', items: C.skills, solid: [228,56,84,40], zone: [256,96,24,12] },
  { title: 'TREE - About & Contact', items: [{ label: 'About me', text: C.about }, { label: 'GitHub', text: C.github, url: C.github }], solid: [178,98,12,10], zone: [172,106,24,12] }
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
let talking = false; // true while a dialogue box is typing (drives the blip sound)
let mode = 'walk', D = null; // D = dialog {place, sel, pages, pi, shown}
const feet = (x, y) => [x + 4, y + 14, 8, 6];
const overlap = (a, b) => a[0] < b[0]+b[2] && a[0]+a[2] > b[0] && a[1] < b[1]+b[3] && a[1]+a[3] > b[1];
const blocked = (x, y) => { const f = feet(x, y); return x < 0 || x > W-16 || f[1]+f[3] > H || walls.some(w => overlap(f, w)); };
const near = () => places.find(p => overlap(feet(P.x, P.y), p.zone));

// ---------- text helpers ----------
function wrap(t, max) {
  const out = []; let l = '';
  for (let w of t.split(' ')) {
    for (;;) {
      const pre = l ? l + ' ' : '';
      if (ctx.measureText(pre + w).width <= max) { l = pre + w; break; }
      if (ctx.measureText(w).width <= max) { out.push(l); l = w; break; }
      let i = w.length; while (i > 1 && ctx.measureText(pre + w.slice(0, i)).width > max) i--; // very long word (URL): split it
      out.push(pre + w.slice(0, i)); l = ''; w = w.slice(i);
    }
  }
  out.push(l); return out;
}
// Open a link from inside the game (called right after a key press, so browsers allow the new tab).
function openLink(url) { const w = window.open(url, '_blank'); if (w) w.opener = null; else location.href = url; }
function open(p) { mode = 'menu'; D = { place: p, sel: 0 }; SFX.select(); }
function openText(item) {
  SFX.select();
  ctx.font = `6px ${FONT}`;
  const lines = [].concat(item.text).flatMap(p => wrap('* ' + p, 256).map((l, i) => i ? '  ' + l : l)), pages = [];
  for (let i = 0; i < lines.length; i += 3) pages.push(lines.slice(i, i + 3));
  Object.assign(D, { pages, pi: 0, shown: 0, item }); mode = 'text';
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
    if (hit('arrowup','w')) { D.sel = (D.sel + n - 1) % n; SFX.select(); }
    if (hit('arrowdown','s')) { D.sel = (D.sel + 1) % n; SFX.select(); }
    if (hit('z','enter',' ')) openText(D.place.items[D.sel]);
    else if (hit('x','escape')) mode = 'walk';
  } else {
    const total = D.pages[D.pi].join('').length;
    D.shown = Math.min(total, D.shown + dt * 45);
    if (hit('z','enter',' ')) { if (D.shown < total) D.shown = total; else if (D.pi < D.pages.length - 1) { D.pi++; D.shown = 0; } else if (D.item.url) openLink(D.item.url); else mode = 'menu'; }
    else if (hit('x','escape')) mode = 'menu';
  }
  const typing = mode === 'text' && D.shown < D.pages[D.pi].join('').length;
  if (typing !== talking) { talking = typing; const f = typing ? SFX.talkStart : SFX.talkStop; if (f) f.call(SFX); }
  for (const k in pressed) delete pressed[k];
}

// ---------- drawing: pixel-art sprites built from character maps, static scene pre-rendered ----------
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const R = (c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
function box(x, y, w, h) { R('#fff', x, y, w, h); R('#000', x+2, y+2, w-4, h-4); }
function heart(x, y) { ['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r, j) => [...r].forEach((c, i) => c === '1' && R('#ff2b2b', x+i, y+j, 1, 1))); }

// --- Natsuki Subaru (14x20), 3 directions + mirrored left, walk cycle ---
const SP_PAL = {"a": "#0b0507", "b": "#312d2a", "c": "#62564f", "d": "#231e1b", "e": "#443f3d", "f": "#f8d5c2", "g": "#4e4a4a", "h": "#ffffff", "i": "#643b37", "j": "#d38337", "k": "#f6a94a", "l": "#ca6d29", "m": "#ad7039", "n": "#181213", "o": "#c9b597", "p": "#a38c68", "q": "#539766", "r": "#9d6737"};
// Subaru chibi sprite (19x29), converted from the user's pixel-art image. Back view = same sprite with the face painted over.
const SP_FRONT = ["........a..a.......", "......aabaaba......", "....aabbbcbbbaa....", "...addbbeecbbbda...", "..acbddeceecbddca..", "..aeccdeeeecdccea..", ".adeeecdeecdceeeda.", ".addeeefffffeeedda.", ".abddfefffffefddba.", "acebdfffffffffdbeca", ".addfffgfffgfffdda.", ".adbfffffffffffdba.", ".afbaaafffffaaabfa.", ".afahihfffffhihafa.", "..aahhhfffffhhhaa..", "..ajkkfffffffkkja..", "..ajjkkkkkkkkkjja..", "..akkjjjkkkjjjkka..", "..alkkkkkkkkkkka...", ".allaebbbmbbbea....", ".alabeeebnbeeeba...", ".alaeeebopobeeea...", ".alafaqqopoqqafa...", "..aeaaqqoboqqaaea..", "..aebbabbabbabbea..", "..aebbababababbea..", "..aeaaabaaabaaaea..", "...a..ara.ara..a...", ".......a...a......."];
const SP_BACK = ["........a..a.......", "......aabaaba......", "....aabbbcbbbaa....", "...addbbeecbbbda...", "..acbddeceecbddca..", "..aeccdeeeecdccea..", ".adebbbbbbbbbbbeda.", ".addbbbbbbbbbbbdda.", ".abdbbbbbbbbbbbdba.", "acebbbbbbbbbbbbbeca", ".addbbbbbbbbbbbdda.", ".adbbbbbbbbbbbbdba.", ".afbbbbbbbbbbbbbfa.", ".afabbbbbbbbbbbafa.", "..aabbbbbbbbbbbaa..", "..ajkkbbbbbbbkkja..", "..ajjkkkkkkkkkjja..", "..akkjjjkkkjjjkka..", "..alkkkkkkkkkkka...", ".allaebbbbbbbea....", ".alabeeebnbeeeba...", ".alaeeebbbbbeeea...", ".alababbbbbbbaba...", "..aeaabbbbbbbaaea..", "..aebbabbabbabbea..", "..aebbababababbea..", "..aeaaabaaabaaaea..", "...a..ara.ara..a...", ".......a...a......."];
const spr = rows => { const c = cvs(rows[0].length, rows.length), g = c.getContext('2d'); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') { g.fillStyle = SP_PAL[ch]; g.fillRect(x, y, 1, 1); } })); return c; };
const flip = c => { const f = cvs(c.width, c.height), g = f.getContext('2d'); g.scale(-1, 1); g.drawImage(c, -c.width, 0); return f; };
let FR; // built in buildBG()
function frisk(x, y, dir, c) {
  R('rgba(40,50,90,.22)', x+1, y+19, 14, 2);
  ctx.drawImage(FR[dir][c], Math.round(x) - 2, Math.round(y) - 9 - (c ? 1 : 0));
}

// --- pine tree (18x26): lit left, shaded right, snow on top, outlined ---
function mkPine(deco) {
  const c = cvs(18, 26), g = c.getContext('2d');
  const px = (col, x, y) => { g.fillStyle = col; g.fillRect(x, y, 1, 1); };
  const [L, M, D] = deco ? ['#46b862', '#2f9a4a', '#1f6e35'] : ['#3f8a86', '#2f6f73', '#1f5560'];
  [[1,8,5],[7,9,7],[14,9,9]].forEach(([ty, h, hw], ti) => {
    for (let r = 0; r < h; r++) {
      const half = Math.round(1 + (hw - 1) * r / (h - 1));
      for (let dx = -half; dx <= half; dx++) {
        let col = dx < -half / 3 ? L : dx > half / 3 ? D : M;
        if (!deco && (r < 2 + (ti ? 0 : 1) || (r < 4 && Math.abs(dx) < half - 1 && (dx + r) % 3 === 0))) col = dx > half / 3 ? '#c9d8f5' : '#f4f8ff';
        if (Math.abs(dx) === half || r === h - 1) col = (!deco && r < 3) ? '#8fa6cf' : '#16313d';
        px(col, 9 + dx, ty + r);
      }
    }
  });
  for (let y = 23; y < 26; y++) { px('#16313d', 8, y); px('#5a4030', 9, y); px('#16313d', 10, y); }
  if (deco) {
    [[9,0],[8,1],[9,1],[10,1],[9,2]].forEach(([x, y]) => px('#ffd23f', x, y));
    [[7,8,'#ff3b3b'],[11,10,'#4aa3ff'],[5,14,'#ffd23f'],[12,15,'#ff3b3b'],[8,17,'#4aa3ff'],[4,20,'#ff3b3b'],[10,20,'#ffd23f'],[14,21,'#4aa3ff'],[7,22,'#ffd23f']].forEach(([x, y, col]) => px(col, x, y));
  }
  return c;
}
let PINE, XT, BG;

// --- static scene (ground, paths, forest, houses) drawn once ---
function house(g, [x, y, w, h], wins, door) {
  const r = (c, a, b, cw, ch) => { g.fillStyle = c; g.fillRect(a, b, cw, ch); };
  r('#7d3322', x, y, w, h);
  for (let j = 0; j < h; j += 4) for (let i = -4; i < w; i += 8) {
    const bx = x + i + ((j / 4) % 2 ? 4 : 0), c = rnd() < .25 ? '#c25a3b' : rnd() < .5 ? '#a8432d' : '#b44d34';
    const x0 = Math.max(bx, x), x1 = Math.min(bx + 7, x + w); if (x1 > x0) r(c, x0, y + j, x1 - x0, 3);
  }
  r('rgba(0,0,0,.2)', x, y + h - 3, w, 3);
  r('#f4f8ff', x - 3, y - 4, w + 6, 7); r('#c9d8f5', x - 3, y + 3, w + 6, 2); r('#fff', x - 3, y - 4, w + 6, 1);
  for (let i = x - 2; i < x + w + 2; i += 5) r('#e6eeff', i, y + 5, 2, 2 + (i % 3));
  wins.forEach(([wx, wy, ww, wh]) => {
    r('#3a2418', wx - 1, wy - 1, ww + 2, wh + 2); r('#ffd96a', wx, wy, ww, wh); r('#fff3b8', wx, wy, ww, 2);
    r('#3a2418', wx + (ww >> 1), wy, 1, wh); r('#3a2418', wx, wy + (wh >> 1), ww, 1); r('#e6eeff', wx - 2, wy + wh + 1, ww + 4, 2);
  });
  const [dx, dy, dw, dh] = door;
  r('#3a2418', dx - 2, dy - 2, dw + 4, dh + 2); r('#8a5530', dx, dy, dw, dh);
  for (let i = 2; i < dw; i += 3) r('#6a3f22', dx + i, dy, 1, dh);
  r('#ffd23f', dx + dw - 3, dy + (dh >> 1), 2, 2); r('#9aa9c8', dx - 3, dy + dh, dw + 6, 2);
}
function sign(g, x, y, w, t, col) {
  g.fillStyle = '#fff'; g.fillRect(x - 1, y - 1, w + 2, 12); g.fillStyle = '#14101f'; g.fillRect(x, y, w, 10);
  g.font = `6px ${FONT}`; g.fillStyle = col; g.fillText(t, x + ((w - t.length * 6) >> 1), y + 8);
}
function buildBG() {
  const F = spr(SP_FRONT), K = spr(SP_BACK), Ff = flip(F);
  FR = { down: [F, F, Ff], up: [K, K, flip(K)], right: [F, F, F], left: [Ff, Ff, Ff] };
  PINE = mkPine(false); XT = mkPine(true);
  BG = cvs(W, H); const g = BG.getContext('2d'), r = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  r('#dde7fb', 0, 0, W, H);
  for (let i = 0; i < 500; i++) r(rnd() < .5 ? '#eef3ff' : '#cdd9f2', rnd() * W | 0, rnd() * H | 0, rnd() < .3 ? 2 : 1, 1);
  r('#c6d2ec', 118, 28, 36, 126); r('#c6d2ec', 0, 98, W, 40); r('#e6eefd', 120, 28, 32, 126); r('#e6eefd', 0, 100, W, 36);
  for (let i = 0; i < 140; i++) r('#d3ddf3', rnd() * W | 0, 100 + (rnd() * 36 | 0), 2, 1);
  for (let x = -6; x < W; x += 13) { g.drawImage(PINE, x, -10); g.drawImage(PINE, x + 6, 6); }
  r('#7d3322', 292, 44, 10, 14); r('#f4f8ff', 291, 42, 12, 3);
  house(g, places[0].solid, [[10,36,10,12],[40,36,10,12],[10,56,10,12],[44,74,8,10]], [28,72,10,20]);
  house(g, places[1].solid, [[94,60,12,14],[142,60,12,14]], [118,66,14,26]);
  house(g, places[2].solid, [[236,64,14,14],[286,64,14,14]], [262,72,12,24]);
  sign(g, 8, 22, 48, 'SNOWTEL', '#9fd8ff'); sign(g, 93, 46, 58, "GRILLBY'S", '#ffb347'); sign(g, 253, 57, 30, 'SHOP', '#ffd23f');
  for (let i = 0; i < 7; i++) r(i % 2 ? '#fff' : '#d33', 255 + i * 4, 66, 4, 5);
  [[66,94],[164,96],[298,104],[12,102]].forEach(([x, y]) => { r('#f4f8ff', x, y, 10, 5); r('#f4f8ff', x + 2, y - 2, 6, 2); r('#c9d8f5', x, y + 4, 10, 1); });
}
const gift = (x, y, c) => { R(c, x, y, 6, 5); R('#fff', x + 2, y, 2, 5); R('#fff', x, y + 2, 6, 1); };
const flakes = Array.from({ length: 60 }, () => ({ x: rnd() * W, y: rnd() * H, s: .3 + rnd() * .5, p: rnd() * 6, z: rnd() < .2 ? 2 : 1 }));

function draw(t) {
  ctx.drawImage(BG, 0, 0);
  const n = mode === 'walk' && near();
  const step = P.moving ? [0, 1, 0, 2][Math.floor(P.t * 8) % 4] : 0;
  [{ y: 108, f: () => { ctx.drawImage(XT, 175, 82); gift(168, 103, '#e33'); gift(191, 103, '#38f'); } },
   { y: P.y + 20, f: () => frisk(P.x, P.y, P.dir, step) }].sort((a, b) => a.y - b.y).forEach(o => o.f());
  if (n) { R('#fff', P.x + 3, P.y - 21, 9, 10); R('#000', P.x + 4, P.y - 20, 7, 8); ctx.font = `7px ${FONT}`; ctx.fillStyle = '#ffd23f'; ctx.fillText('!', P.x + 6, P.y - 13); }
  for (let x = -6; x < 110; x += 13) { ctx.drawImage(PINE, x, 148); ctx.drawImage(PINE, x + 6, 160); }
  for (let x = 206; x < W; x += 13) { ctx.drawImage(PINE, x, 148); ctx.drawImage(PINE, x + 6, 160); }
  flakes.forEach(f => { f.y += f.s * .4; f.x += Math.sin(t / 700 + f.p) * .15; if (f.y > H) { f.y = -2; f.x = rnd() * W; } R('#fff', f.x, f.y, f.z, f.z); });
  if (mode === 'menu') {
    box(12, 100, 296, 76);
    ctx.font = `7px ${FONT}`; ctx.fillStyle = '#ffd23f'; ctx.fillText(D.place.title, 24, 116);
    D.place.items.slice(0, 4).forEach((it, i) => { ctx.fillStyle = i === D.sel ? '#ffd23f' : '#fff'; ctx.fillText(it.label, 44, 132 + i * 12); if (i === D.sel) heart(28, 126 + i * 12); });
  } else if (mode === 'text') {
    box(12, 112, 296, 60);
    ctx.font = `6px ${FONT}`; ctx.fillStyle = '#fff';
    let left = Math.floor(D.shown);
    D.pages[D.pi].forEach((l, i) => { ctx.fillText(l.slice(0, Math.max(0, left)), 24, 130 + i * 12); left -= l.length; });
    if (D.shown >= D.pages[D.pi].join('').length) { const last = D.pi === D.pages.length - 1; ctx.fillText(last ? 'x' : 'v', 292, 166); if (last && D.item.url) { ctx.fillStyle = '#ffd23f'; ctx.fillText('Z: OPEN LINK    X: BACK', 24, 166); } }
  }
}

let last = performance.now();
function loop(t) { const dt = Math.min(0.05, (t - last) / 1000); last = t; update(dt); draw(t); requestAnimationFrame(loop); }
(document.fonts ? document.fonts.load(`8px ${FONT}`) : Promise.resolve()).finally(() => { buildBG(); requestAnimationFrame(loop); });
})();
