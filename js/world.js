/* Ledger & Partners — the office floor in detailed 2D: rooms, furniture, characters with poses, activities and effects */
(function () {
  'use strict';
  const T = 32, W = 37, H = 22, PW = W * T, TOP = 44, PH = H * T + TOP, RES = 3, TAU = Math.PI * 2;
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ================= Floor plan (tile units) ================= */
  const ROOMS = [
    { id: 'library', r: [1, 1, 7, 7], floor: '#c39a6b', kind: 'wood', name: ['Technical library', 'Thư viện kỹ thuật'] },
    { id: 'training', r: [9, 1, 7, 7], floor: '#a9b6c6', kind: 'carpet', name: ['Training room', 'Phòng đào tạo'] },
    { id: 'meeting', r: [17, 1, 9, 7], floor: '#5d8c85', kind: 'carpet', name: ['Meeting room', 'Phòng họp'] },
    { id: 'mai', r: [27, 1, 4, 7], floor: '#b38a62', kind: 'wood', name: ['Manager', 'Quản lý'] },
    { id: 'hale', r: [32, 1, 4, 7], floor: '#8f6346', kind: 'wood', name: ['Partner', 'Partner'] },
    { id: 'hall', r: [1, 9, 35, 3], floor: '#d8d3ca', kind: 'stone', name: null },
    { id: 'pantry', r: [1, 13, 7, 8], floor: '#e8e2d4', kind: 'check', name: ['Pantry', 'Góc cà phê'] },
    { id: 'archive', r: [9, 13, 7, 8], floor: '#b4b0a9', kind: 'concrete', name: ['Archive', 'Kho hồ sơ'] },
    { id: 'audit', r: [17, 13, 11, 8], floor: '#bcc3cc', kind: 'carpet', name: ['Audit team', 'Phòng kiểm toán'] },
    { id: 'reception', r: [29, 13, 7, 8], floor: '#e4ddd0', kind: 'marble', name: ['Reception', 'Lễ tân'] }
  ];
  const DOORS = [[3, 8], [4, 8], [11, 8], [12, 8], [20, 8], [21, 8], [28, 8], [29, 8], [33, 8], [34, 8], [3, 12], [4, 12], [11, 12], [12, 12], [18, 12], [19, 12], [20, 12], [24, 12], [25, 12], [26, 12], [31, 12], [32, 12], [33, 12], [28, 18], [28, 19]];
  const F = [
    ['shelf', 1, 1, 2, 1], ['shelf', 5, 1, 3, 1], ['shelf', 1, 3, 1, 3], ['rtable', 3, 3, 3, 2], ['plant', 7, 7, 1, 1],
    ['board', 10, 1, 5, 1], ['tdesk', 10, 3, 2, 1], ['tdesk', 13, 3, 2, 1], ['tdesk', 10, 5, 2, 1], ['tdesk', 13, 5, 2, 1],
    ['screen', 19, 1, 4, 1], ['mtable', 19, 3, 5, 2], ['plant', 17, 1, 1, 1], ['plant', 25, 7, 1, 1],
    ['desk', 28, 3, 2, 1], ['shelf', 27, 1, 1, 1], ['plant', 30, 7, 1, 1],
    ['desk', 33, 3, 2, 1], ['shelf', 35, 1, 1, 2], ['plant', 35, 7, 1, 1],
    ['coffee', 6, 13, 2, 1], ['fridge', 1, 13, 1, 1], ['round', 3, 17, 2, 2], ['vending', 7, 18, 1, 2], ['plant', 1, 20, 1, 1],
    ['cabinet', 9, 20, 7, 1], ['cabinet', 9, 14, 1, 5], ['cabinet', 15, 14, 1, 5], ['boxes', 13, 16, 1, 1],
    ['desk', 19, 15, 2, 1], ['desk', 23, 15, 2, 1], ['desk', 19, 18, 2, 1], ['desk', 23, 18, 2, 1], ['printer', 27, 19, 1, 2], ['plant', 17, 20, 1, 1], ['plant', 27, 13, 1, 1],
    ['rdesk', 30, 16, 3, 1], ['sofa', 29, 20, 3, 1], ['plant', 35, 20, 1, 1], ['career', 35, 17, 1, 3], ['lift', 35, 13, 1, 3],
    ['aquarium', 29, 13, 2, 1], ['ctable', 33, 20, 1, 1], ['cooler', 1, 9, 1, 1], ['bin', 17, 13, 1, 1]
  ];
  const SPOTS = {
    desk: { x: 19, y: 16, face: 'up', hit: [19, 14, 2, 3], name: ['Your desk', 'Bàn của bạn'] },
    david: { x: 22, y: 16, face: 'right', hit: [23, 14, 2, 3], name: ["David's desk", 'Bàn anh David'] },
    linh: { x: 21, y: 19, face: 'left', hit: [19, 17, 2, 3], name: ["Linh's desk", 'Bàn Linh'] },
    mai: { x: 28, y: 5, face: 'up', hit: [27, 1, 4, 4], name: ["Mai's office", 'Phòng chị Mai'] },
    hale: { x: 33, y: 5, face: 'up', hit: [32, 1, 4, 4], name: ["Partner's office", 'Phòng partner'] },
    meeting: { x: 21, y: 6, face: 'up', hit: [17, 1, 9, 5], name: ['Meeting room', 'Phòng họp'] },
    library: { x: 4, y: 5, face: 'up', hit: [1, 1, 7, 5], name: ['Library', 'Thư viện'] },
    training: { x: 12, y: 6, face: 'up', hit: [9, 1, 7, 5], name: ['Training room', 'Phòng đào tạo'] },
    coffee: { x: 6, y: 14, face: 'up', hit: [5, 13, 3, 2], name: ['Coffee machine', 'Máy pha cà phê'] },
    archive: { x: 12, y: 19, face: 'down', hit: [9, 14, 7, 7], name: ['Archive', 'Kho hồ sơ'] },
    reception: { x: 32, y: 17, face: 'right', hit: [29, 14, 5, 4], name: ['Reception', 'Lễ tân'] },
    board: { x: 34, y: 18, face: 'right', hit: [34, 17, 2, 3], name: ['Career board', 'Bảng sự nghiệp'] },
    lift: { x: 34, y: 14, face: 'right', hit: [35, 13, 1, 3], name: ['Lift', 'Thang máy'] }
  };
  const SEATS = { mai: [28, 2], hale: [33, 2], david: [24, 16], linh: [20, 19], front: [31, 15] };
  const SEATDIR = { mai: 'down', hale: 'down', david: 'up', linh: 'up', front: 'down' };
  const CHAIRS = [[19, 16, 'up', '#ff4f00'], [24, 16, 'up'], [20, 19, 'up'], [23, 19, 'up'], [28, 2, 'down', '#2d3e50'], [33, 2, 'down', '#6b3f2a'], [31, 15, 'down', '#2f7f73'],
    [19, 2, 'down', '#2f3f4f'], [21, 2, 'down', '#2f3f4f'], [23, 2, 'down', '#2f3f4f'], [18, 3, 'right', '#2f3f4f'], [24, 3, 'left', '#2f3f4f'], [19, 5, 'up', '#2f3f4f'], [23, 5, 'up', '#2f3f4f']];

  /* ================= Walkability ================= */
  const floorAt = (x, y) => ROOMS.find(o => x >= o.r[0] && x < o.r[0] + o.r[2] && y >= o.r[1] && y < o.r[1] + o.r[3]);
  const isDoor = (x, y) => DOORS.some(d => d[0] === x && d[1] === y);
  const solid = [];
  for (let y = 0; y < H; y++) { solid[y] = []; for (let x = 0; x < W; x++) solid[y][x] = !floorAt(x, y) && !isDoor(x, y); }
  F.forEach(([, x, y, w, h]) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) solid[j][i] = true; });
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !solid[y][x];
  function path(sx, sy, tx, ty) {
    if (sx === tx && sy === ty) return [];
    const key = (x, y) => y * W + x, prev = new Map([[key(sx, sy), null]]), q = [[sx, sy]];
    for (let h = 0; h < q.length; h++) {
      const [x, y] = q[h]; if (x === tx && y === ty) break;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy; if ((free(nx, ny) || (nx === tx && ny === ty)) && !prev.has(key(nx, ny))) { prev.set(key(nx, ny), [x, y]); q.push([nx, ny]); } });
    }
    if (!prev.has(key(tx, ty))) return null;
    const out = []; let c = [tx, ty];
    while (c && (c[0] !== sx || c[1] !== sy)) { out.unshift(c); c = prev.get(key(c[0], c[1])); }
    return out;
  }

  /* ================= Drawing primitives ================= */
  function R(c, x, y, w, h, fill, r = 0, line) {
    c.beginPath(); if (r && c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (line) { c.strokeStyle = line; c.lineWidth = .9; c.stroke(); }
  }
  function E(c, x, y, rx, ry, fill, line, rot = 0) {
    c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (line) { c.strokeStyle = line; c.lineWidth = .9; c.stroke(); }
  }
  function L(c, pts, col, w = 1) { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
  const grad = (c, x0, y0, x1, y1, a, b) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  function shade(hex, f) { const n = parseInt(hex.slice(1), 16), k = v => clamp(Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)), 0, 255); return `rgb(${k(n >> 16)},${k((n >> 8) & 255)},${k(n & 255)})`; }
  const LINE = 'rgba(30,20,12,.45)';
  const TXT = (c, s, x, y, size, col, weight = 600, align = 'center') => { c.font = `${weight} ${size}px Geist,system-ui,sans-serif`; c.textAlign = align; c.fillStyle = col; c.fillText(s, x, y); };
  let seed = 11; const srnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  function sprite(w, h, pad, draw) {
    const cv = document.createElement('canvas'); cv.width = (w + pad * 2) * RES; cv.height = (h + pad * 2) * RES;
    const c = cv.getContext('2d'); c.scale(RES, RES); c.translate(pad, pad); draw(c, w, h);
    return { cv, w: w + pad * 2, h: h + pad * 2, pad };
  }
  const blit = (c, s, x, y) => c.drawImage(s.cv, x - s.pad, y - s.pad, s.w, s.h);

  /* ================= Bought things ================= */
  const DEC = window.DECOR({ R, E, L, grad, shade, TXT, LINE, T, TAU }), SHOP = window.SHOP, SLOTS = SHOP.slots;
  const decor = { place: {}, up: {}, theme: {}, dog: false, trophies: 0 };
  const themeOf = part => (decor.theme[part] ? SHOP.find(decor.theme[part]) : null);
  const slotTiles = s => (s.kind === 'big' ? [[s.x, s.y], [s.x + 1, s.y]] : s.kind === 'floor' ? [[s.x, s.y]] : []);
  /* middle of a slot, in world pixels */
  const slotMid = s => (s.kind === 'wall' ? [s.px + 16, s.py + 12] : [(s.x + (s.kind === 'big' ? 1 : .5)) * T, s.y * T + 14]);

  /* ---------- small desk objects ---------- */
  const softShadow = (c, x, y, w, h, a = .2) => { R(c, x + 2, y + 4, w, h, `rgba(20,15,10,${a * .5})`, 6); R(c, x + 4, y + 6, w - 3, h - 2, `rgba(20,15,10,${a * .6})`, 6); };
  function mug(c, x, y, col) { E(c, x + 1, y + 4, 4.6, 2, 'rgba(0,0,0,.18)'); R(c, x - 3.6, y - 4, 7.2, 8, col, 2, LINE); E(c, x, y - 3.6, 3.4, 1.5, '#4a2a1a', 'rgba(255,255,255,.7)'); c.beginPath(); c.arc(x + 4.2, y, 2.4, -1.4, 1.4); c.strokeStyle = col; c.lineWidth = 1.6; c.stroke(); R(c, x - 2.6, y - 2, 1.2, 4.5, 'rgba(255,255,255,.45)', 1); }
  function paper(c, x, y, w, h, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); R(c, -w / 2 + 1, -h / 2 + 1.5, w, h, 'rgba(0,0,0,.15)'); R(c, -w / 2, -h / 2, w, h, '#fffdf6', .8, 'rgba(0,0,0,.18)'); for (let j = -h / 2 + 3; j < h / 2 - 2; j += 2.6) R(c, -w / 2 + 2, j, w - 4 - (Math.abs(j * 7) % 4), .8, '#9aa3ad'); c.restore(); }
  function keyboard(c, x, y) { R(c, x, y + 1.5, 24, 9, 'rgba(0,0,0,.18)', 2); R(c, x, y, 24, 9, '#e6e8eb', 2, LINE); for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++) R(c, x + 1.6 + k * 2.4 + r * .5, y + 1.4 + r * 2.3, 1.8, 1.7, '#aeb4bc', .4); R(c, x + 7, y + 7.4, 10, 1.1, '#aeb4bc', .4); }
  function plantPot(c, x, y, s = 1) { R(c, x - 3 * s, y - 2 * s, 6 * s, 6 * s, '#c9693a', 1.5, LINE); for (const [dx, dy] of [[-2.5, -4], [2.5, -4.5], [0, -7], [-1, -3], [1.5, -3]]) E(c, x + dx * s, y + dy * s, 2.4 * s, 3 * s, dx > 0 ? '#3e8a57' : '#4fa36a'); }

  /* ================= Furniture sprites ================= */
  const PAINT = {
    desk(c, w, h, o) {
      softShadow(c, 0, 4, w, h - 2, .28);
      [[2, h - 3], [w - 6, h - 3]].forEach(([x, y]) => R(c, x, y - 3, 4, 9, '#4a4f59', 1));
      R(c, 1, h - 12, w - 2, 12, grad(c, 0, h - 12, 0, h, '#8a603d', '#6f4a2c'), 2, LINE);
      [w - 24].forEach(x => { R(c, x, h - 10, 19, 4, '#9d7248', 1, LINE); R(c, x, h - 5.5, 19, 4, '#9d7248', 1, LINE); R(c, x + 7, h - 8.6, 5, 1.2, '#e6c9a2'); R(c, x + 7, h - 4.1, 5, 1.2, '#e6c9a2'); });
      R(c, 0, 0, w, h - 9, grad(c, 0, 0, 0, h - 9, '#d4a878', '#b9895c'), 4, LINE);
      for (let j = 4; j < h - 12; j += 5) L(c, [[4 + (j % 7), j], [w * .4, j + .8], [w - 6, j - .3]], 'rgba(110,70,35,.18)', .8);
      R(c, 1.5, 1.2, w - 3, 1.4, 'rgba(255,255,255,.4)', 1);
      /* monitor: in the middle for someone facing up, to the side for someone facing us */
      const mx = o.down ? 2 : w / 2 - 17;
      if (o.down) { E(c, mx + 14, 8, 8, 2.6, '#3b4049'); R(c, mx + 12, -4, 4, 12, '#4a4f59', 1); R(c, mx + 2, -16, 26, 18, grad(c, 0, -16, 0, 2, '#5a616c', '#3b4049'), 3, LINE); E(c, mx + 15, -7, 2.4, 2.4, '#aab0b8'); }
      else { E(c, mx + 17, 7, 9, 2.8, '#3b4049'); R(c, mx + 15, -1, 4, 9, '#4a4f59', 1); R(c, mx, -20, 34, 22, grad(c, 0, -20, 0, 2, '#3b4049', '#1d2024'), 3, LINE); R(c, mx + 2, -18, 30, 17, '#10332e', 1.5); E(c, mx + 17, .4, .8, .8, '#45c27f'); }
      keyboard(c, o.down ? w - 34 : w / 2 - 14, o.down ? 5 : h - 22);
      E(c, o.down ? w - 40 : w / 2 + 15, o.down ? 10 : h - 17, 4.6, 5.2, '#d7dade'); E(c, o.down ? w - 40 : w / 2 + 15, o.down ? 10 : h - 17, 2.2, 3, '#f7f8f9', LINE);
      mug(c, w - 8, o.down ? 6 : 9, o.mug);
      if (o.down) { paper(c, w - 18, 12, 11, 14, .15); R(c, mx + 30, 4, 7, 6, '#ffe08a', .6, LINE); }
      else {
        paper(c, 9, 12, 12, 15, -.14); paper(c, 10, 10.5, 12, 15, .06);
        R(c, w - 17, 1.5, 6, 6, '#ffe08a', .5); R(c, w - 16, 3, 4, .7, '#b08a3e'); R(c, w - 16, 5, 3, .7, '#b08a3e');
        E(c, 6, 1.5, 4, 1.8, '#23272e'); L(c, [[6, 1], [5, -9], [10, -13]], '#23272e', 1.6); c.beginPath(); c.moveTo(7, -15); c.lineTo(14, -12); c.lineTo(10, -8); c.closePath(); c.fillStyle = '#d98b2b'; c.fill(); c.strokeStyle = LINE; c.stroke();
      }
      if (o.extra === 1) plantPot(c, w - 22, o.down ? 1 : 3);
      if (o.extra === 2) { R(c, 17, -3, 9, 8, '#fff', .8, LINE); R(c, 18.4, -1.6, 6.2, 5.2, '#8fc6ee'); E(c, 21.5, 2.4, 2, 1.6, '#3e8a57'); }
    },
    tdesk(c, w, h) { softShadow(c, 3, 6, w - 6, h - 8, .2); [[6, h - 8], [w - 10, h - 8]].forEach(([x, y]) => R(c, x, y, 3.5, 10, '#6c727c', 1)); R(c, 2, 4, w - 4, h - 10, grad(c, 0, 4, 0, h, '#e6d3b0', '#cdb58c'), 4, LINE); R(c, w / 2 - 13, -2, 24, 14, '#3b4049', 2, LINE); R(c, w / 2 - 11, 0, 20, 10, grad(c, 0, 0, 0, 10, '#4f86a9', '#2d546e'), 1); R(c, w / 2 - 8, 2.5, 9, 1, '#cfe8ff'); R(c, w / 2 - 8, 5, 13, 1, '#cfe8ff'); R(c, w / 2 - 15, 12, 28, 6, '#aab0b8', 1.5, LINE); paper(c, w - 13, 14, 10, 13, .2); R(c, 8, 12, 2, 10, '#ff4f00', 1); R(c, 11.5, 13, 2, 9, '#3c6e8f', 1); },
    mtable(c, w, h) {
      E(c, w / 2 + 4, h / 2 + 8, w / 2 - 1, h / 2 - 2, 'rgba(20,15,10,.25)');
      R(c, 1, 3, w - 2, h - 2, '#5a3b27', 30, LINE); R(c, 1, 0, w - 2, h - 5, grad(c, 0, 0, w, h, '#96704c', '#6f4c34'), 30, LINE);
      R(c, 14, 9, w - 28, h - 24, null, 18, 'rgba(255,220,170,.4)'); R(c, 8, 3, w - 16, 3, 'rgba(255,255,255,.2)', 3);
      for (let i = 0; i < 4; i++) { paper(c, 24 + i * 38, 14, 12, 14, (i % 2 ? .1 : -.12)); paper(c, 24 + i * 38, h - 20, 12, 14, (i % 2 ? -.08 : .14)); }
      [42, 118].forEach(x => { E(c, x, h / 2 - 3, 4, 2, 'rgba(255,255,255,.35)'); R(c, x - 3, h / 2 - 11, 6, 8, 'rgba(210,240,255,.65)', 2, 'rgba(255,255,255,.9)'); });
      R(c, w / 2 - 14, h / 2 - 12, 11, 15, 'rgba(190,230,250,.8)', 4, LINE); R(c, w / 2 - 12, h / 2 - 7, 7, 8, '#8fd3f4', 2);
      E(c, w / 2 + 12, h / 2 - 3, 11, 7, '#23272e', LINE); E(c, w / 2 + 12, h / 2 - 4, 4, 2.6, '#4a4f59'); E(c, w / 2 + 12, h / 2 - 4, 1.2, .9, '#45c27f');
      R(c, 62, 18, 17, 12, '#3b4049', 2, LINE); R(c, 63.5, 19.5, 14, 9, '#7fd1c4', 1);
    },
    rtable(c, w, h) {
      softShadow(c, 2, 6, w - 4, h - 8, .28); [[8, h - 10], [w - 13, h - 10]].forEach(([x, y]) => R(c, x, y, 5, 13, '#4d3426', 1.5));
      R(c, 1, 6, w - 2, h - 10, '#6b4a37', 7, LINE); R(c, 1, 2, w - 2, h - 12, grad(c, 0, 0, 0, h, '#a87a52', '#8a5f3e'), 7, LINE);
      /* open book */ c.save(); c.translate(34, 26); R(c, -18, -11, 36, 24, '#8c2f2f', 2, LINE); R(c, -16, -10, 16, 21, '#fffdf4', 1); R(c, 0, -10, 16, 21, '#fbf6e8', 1); L(c, [[0, -10], [0, 11]], '#c9bfae', 1); for (let i = 0; i < 6; i++) { R(c, -13.5, -7 + i * 2.9, 11, .8, '#8a9199'); R(c, 2.5, -7 + i * 2.9, 11, .8, '#8a9199'); } R(c, 4, -12, 2.5, 8, '#ff4f00'); c.restore();
      R(c, 62, 30, 24, 7, '#2f7f73', 1.5, LINE); R(c, 64, 23, 22, 7, '#d98b2b', 1.5, LINE); R(c, 60, 16.5, 23, 6.5, '#3c6e8f', 1.5, LINE); R(c, 66, 32.5, 8, 1.4, '#e9e4d8');
      E(c, w - 16, 14, 7, 3, '#8a6a2c'); L(c, [[w - 16, 14], [w - 16, -2]], '#b08a3e', 2); R(c, w - 26, -9, 20, 8, '#2f7f73', 4, LINE); E(c, w - 16, 1, 8, 2.4, 'rgba(255,230,150,.55)');
      R(c, 61, 4, 8, 5, '#fff', 2.5); c.beginPath(); c.arc(65, 6, 2.2, 0, TAU); c.strokeStyle = '#8a9199'; c.stroke();
    },
    round(c, w, h) {
      const cx = w / 2, cy = h / 2;
      [[-30, -2], [30, -2], [0, 25]].forEach(([dx, dy]) => { E(c, cx + dx + 2, cy + dy + 8, 9, 4, 'rgba(0,0,0,.2)'); R(c, cx + dx - 1.5, cy + dy, 3, 9, '#6c727c', 1); E(c, cx + dx, cy + dy, 9, 6, '#ff4f00', LINE); E(c, cx + dx - 2, cy + dy - 2, 4, 2, 'rgba(255,255,255,.3)'); });
      E(c, cx + 3, cy + 12, 24, 9, 'rgba(0,0,0,.22)'); R(c, cx - 3, cy, 6, 16, '#8a9199', 2); E(c, cx, cy + 16, 12, 4, '#8a9199', LINE);
      E(c, cx, cy + 1, 24, 19, '#cfc8ba', LINE); E(c, cx, cy - 2, 24, 19, grad(c, cx - 20, cy - 20, cx + 20, cy + 20, '#fffdf8', '#e9e3d6'), LINE);
      mug(c, cx - 12, cy - 6, '#ff4f00'); mug(c, cx + 13, cy + 2, '#3c6e8f');
      E(c, cx - 1, cy + 7, 11, 5, '#fff', LINE); R(c, cx - 9, cy + 1, 17, 8, '#d9a25a', 4, LINE); L(c, [[cx - 7, cy + 5], [cx + 6, cy + 5]], '#4fa36a', 2); L(c, [[cx - 5, cy + 6.5], [cx + 3, cy + 6.5]], '#c8553d', 1.4); E(c, cx - 4, cy + 3, 2.5, 1, 'rgba(255,255,255,.45)');
      plantPot(c, cx + 2, cy - 11, .9);
    },
    shelf(c, w, h, o) {
      const tall = h > T * 1.5, hh = tall ? h : h + 22, y0 = tall ? -12 : -22, H2 = tall ? h + 12 : hh;
      softShadow(c, 0, y0 + 4, w, H2 - 2, .25);
      R(c, 0, y0, w, H2, grad(c, 0, y0, w, y0, '#6b4a37', '#553828'), 2, LINE);
      const rows = tall ? Math.floor((H2 - 6) / 22) : 2;
      for (let r = 0; r < rows; r++) {
        const ry = y0 + 4 + r * ((H2 - 6) / rows), rh = (H2 - 6) / rows - 3;
        R(c, 3, ry, w - 6, rh, '#3a2618', 1);
        let x = 4;
        const cols = ['#c8553d', '#3c6e8f', '#2f7f73', '#d98b2b', '#e9e4d8', '#8c2f2f', '#4f7f4a', '#e0a400'];
        while (x < w - 9) {
          const roll = srnd();
          if (roll < .06 && x < w - 18) { if (srnd() < .5) { E(c, x + 6, ry + rh - 8, 5.5, 5.5, '#4f86a9', LINE); E(c, x + 5, ry + rh - 9, 2.4, 3, '#6fae74'); R(c, x + 2, ry + rh - 2.5, 8, 2, '#b08a3e'); } else { R(c, x + 4, ry + rh - 5, 4, 5, '#b08a3e'); E(c, x + 6, ry + rh - 9, 4.5, 4, '#e0b84a', LINE); } x += 13; continue; }
          const bw = 2.6 + srnd() * 2.8, bh = rh * (.62 + srnd() * .36), col = cols[Math.floor(srnd() * cols.length)];
          if (roll > .93) { c.save(); c.translate(x + 2, ry + rh); c.rotate(.24); R(c, 0, -bh, bw, bh, col, .6, 'rgba(0,0,0,.35)'); c.restore(); x += bw + 5; continue; }
          R(c, x, ry + rh - bh, bw, bh, col, .6, 'rgba(0,0,0,.35)'); R(c, x + .4, ry + rh - bh + 2.4, bw - .8, 1.1, 'rgba(255,255,255,.65)'); R(c, x + .4, ry + rh - 4, bw - .8, 1.1, 'rgba(255,255,255,.4)');
          x += bw + .4;
        }
        R(c, 2, ry + rh, w - 4, 3, '#8a6247', 0, LINE);
      }
      R(c, -1, y0 - 3, w + 2, 4, '#8a6247', 1.5, LINE);
      if (!tall) plantPot(c, w - 9, y0 - 6);
    },
    cabinet(c, w, h, o) {
      const tall = h > T;
      softShadow(c, 0, 0, w, h, .22);
      if (!tall) {
        for (let i = 0; i < w / T; i++) {
          const x = i * T;
          R(c, x + .5, -6, T - 1, 16, grad(c, 0, -6, 0, 10, '#c3cad3', '#aab3bd'), 2, LINE); R(c, x + .5, 8, T - 1, h - 9, grad(c, 0, 8, 0, h, '#8d97a4', '#737d8a'), 2, LINE);
          R(c, x + 9, 13, 14, 6, '#fffdf7', .6, LINE); R(c, x + 11, 15.5, 8, .9, '#6c727c'); R(c, x + 11, 23, 10, 2.6, '#3b4049', 1.3);
          if (i % 2) { R(c, x + 6, -14, 20, 13, '#c99a5f', 1.5, LINE); R(c, x + 14, -14, 4, 13, '#e3c08c'); R(c, x + 8, -10, 5, 3.5, '#fff'); }
          else for (let k = 0; k < 4; k++) { R(c, x + 5 + k * 5.6, -16 + (k % 2), 5, 14, ['#c8553d', '#3c6e8f', '#2f7f73', '#d98b2b'][k], .8, LINE); E(c, x + 7.5 + k * 5.6, -6, 1.3, 1.3, '#fff'); }
        }
      } else {
        for (let j = 0; j < h / T; j++) {
          const y = j * T;
          R(c, 1, y - 8, w - 2, T - 1, grad(c, 0, y - 8, w, y - 8, '#aab3bd', '#8d97a4'), 2, LINE);
          R(c, 4, y - 5, w - 8, 10, '#98a1ac', 1.5, LINE); R(c, 4, y + 7, w - 8, 10, '#98a1ac', 1.5, LINE);
          [y - 2, y + 10].forEach(dy => { R(c, w / 2 - 6, dy, 12, 4.4, '#fffdf7', .5, LINE); R(c, w / 2 - 5, dy + 5.4, 10, 1.6, '#3b4049', .8); });
        }
        R(c, 0, -12, w, 6, '#c3cad3', 2, LINE);
      }
    },
    boxes(c) { softShadow(c, 1, 8, 30, 22, .28); R(c, 1, 8, 30, 23, grad(c, 0, 8, 0, 31, '#cfa066', '#b4834c'), 2, LINE); R(c, 13, 8, 6, 23, '#e3c08c'); R(c, 4, 14, 8, 6, '#fffdf7', .5, LINE); R(c, 1, 8, 30, 5, '#dcb37c', 1, LINE); R(c, 7, -6, 20, 15, '#bd8c54', 1.5, LINE); R(c, 7, -6, 20, 4, '#d3a56d', 1, LINE); for (let k = 0; k < 4; k++) paper(c, 10 + k * 4.6, -9 - (k % 2) * 2, 6, 9, (k - 1.5) * .12); R(c, 10, 1, 13, 5, '#fff'); TXT(c, 'FY24', 16.5, 5.2, 4.6, '#c8553d', 700); },
    plant(c) { E(c, 18, 29, 12, 4.5, 'rgba(0,0,0,.22)'); c.beginPath(); c.moveTo(7, 15); c.lineTo(25, 15); c.lineTo(22, 30); c.lineTo(10, 30); c.closePath(); c.fillStyle = grad(c, 7, 0, 25, 0, '#d97a48', '#a8522a'); c.fill(); c.strokeStyle = LINE; c.stroke(); R(c, 6, 13, 20, 4.5, '#d97a48', 1.5, LINE); E(c, 16, 15, 8, 2, '#4a2f1d'); R(c, 10, 19, 2, 8, 'rgba(255,255,255,.3)', 1); },
    board(c, w) {
      R(c, 4, -30, w - 8, 52, '#9aa0a8', 3, LINE); R(c, 7, -27, w - 14, 46, grad(c, 0, -27, 0, 19, '#ffffff', '#eef4fa'), 1.5);
      TXT(c, 'Assets = Liabilities + Equity', 14, -15, 8.6, '#23272e', 700, 'left');
      L(c, [[18, -8], [70, -8]], '#23272e', 1.4); L(c, [[44, -8], [44, 15]], '#23272e', 1.4); TXT(c, 'Dr', 30, 2, 8, '#c8553d', 700); TXT(c, 'Cr', 58, 2, 8, '#2f7f73', 700);
      for (let i = 0; i < 3; i++) { R(c, 22, 5 + i * 3.4, 16, .9, '#6c727c'); R(c, 50, 5 + i * 3.4, 15, .9, '#6c727c'); }
      L(c, [[86, 14], [86, -7]], '#8a9199', 1); L(c, [[86, 14], [136, 14]], '#8a9199', 1); L(c, [[88, 11], [98, 4], [108, 7], [119, -3], [132, -6]], '#3c6e8f', 1.8); TXT(c, 'ROCE ↑', 120, 8, 7, '#ff4f00', 700);
      E(c, w - 18, -18, 4.5, 4.5, '#ff4f00'); R(c, 6, 21, w - 12, 4, '#7c8590', 1.5, LINE); ['#c8553d', '#2f7f73', '#23272e'].forEach((col, i) => R(c, 30 + i * 14, 19, 10, 3, col, 1.2)); R(c, w - 40, 18.5, 14, 4, '#e9e4d8', 1, LINE);
    },
    screen(c, w) { R(c, 6, -30, w - 12, 54, '#16181b', 4, LINE); R(c, 9, -27, w - 18, 48, '#14211f', 2); R(c, w / 2 - 14, 24, 28, 3, '#3b4049', 1.5); E(c, w / 2, 22.4, 1, 1, '#45c27f'); },
    coffee(c, w, h) {
      softShadow(c, 0, 4, w, h, .25);
      R(c, 0, 10, w, h - 8, grad(c, 0, 10, 0, h, '#7a5540', '#5d4030'), 2, LINE); [2, w / 2 + 1].forEach((x, i) => { R(c, x, 15, w / 2 - 3, h - 16, '#6b4a37', 1.5, LINE); R(c, i ? x + 3 : x + w / 2 - 8, 20, 2, 6, '#d9b88a', 1); });
      R(c, -1, 2, w + 2, 11, grad(c, 0, 2, 0, 13, '#fffdf7', '#ddd6c6'), 2, LINE);
      R(c, 3, -24, 30, 30, grad(c, 3, 0, 33, 0, '#4a4f59', '#23272e'), 4, LINE); R(c, 6, -21, 24, 8, '#16181b', 2); E(c, 10, -17, 2.4, 2.4, '#e9eaec'); L(c, [[10, -17], [11.5, -18.5]], '#c8553d', .8); [18, 23, 27].forEach((x, i) => E(c, x, -17, 1.7, 1.7, i ? '#7c8590' : '#ff4f00'));
      R(c, 9, -11, 18, 4, '#aab0b8', 1); R(c, 15, -8, 6, 4, '#7c8590', 1); L(c, [[21, -6], [29, -4]], '#16181b', 2.6); R(c, 12, -3, 12, 9, '#fffdf7', 2, LINE); R(c, 8, 4, 20, 3, '#aab0b8', 1, LINE);
      [[39, 2], [46, 2], [42.5, -5]].forEach(([x, y], i) => { R(c, x - 3.4, y - 5, 6.8, 7, ['#fffdf7', '#3c6e8f', '#ff4f00'][i], 1.5, LINE); });
      R(c, 52, -8, 9, 14, 'rgba(230,245,255,.7)', 2.5, LINE); R(c, 53.5, -2, 6, 6, '#a9713f', 1); R(c, 52, -11, 9, 4, '#b08a3e', 1.5, LINE);
    },
    fridge(c, w, h) { softShadow(c, 1, -14, 29, h + 14, .28); R(c, 2, -26, 28, 57, grad(c, 2, 0, 30, 0, '#f7f9fb', '#cfd5dc'), 4, LINE); L(c, [[2, -4], [30, -4]], '#aab0b8', 1.4); R(c, 24, -19, 2.6, 11, '#7c8590', 1.3); R(c, 24, 1, 2.6, 16, '#7c8590', 1.3); R(c, 6, -21, 7, 8, '#ffe08a', .5, LINE); R(c, 14, -18, 6, 6, '#bfe6d8', .5, LINE); E(c, 9.5, -21, 1.4, 1.4, '#c8553d'); E(c, 17, -18, 1.4, 1.4, '#3c6e8f'); R(c, 7, 3, 10, 12, '#fff', .5, LINE); R(c, 8.5, 5, 7, 1, '#8a9199'); R(c, 8.5, 8, 7, 1, '#8a9199'); E(c, 12, 2.5, 1.5, 1.5, '#2f7f73'); },
    vending(c, w, h) {
      softShadow(c, 0, -14, w, h + 14, .3); R(c, 1, -24, w - 2, h + 22, grad(c, 0, 0, w, 0, '#b8453b', '#8c2f2f'), 4, LINE); R(c, 4, -20, w - 8, 9, '#23272e', 2); TXT(c, 'SNACKS', w / 2, -13.2, 6, '#ffe08a', 700);
      R(c, 4, -8, w - 8, h - 14, grad(c, 0, -8, 0, h - 14, '#eaf8ff', '#bcd9ea'), 2, LINE);
      for (let r = 0; r < 4; r++) { for (let i = 0; i < 3; i++) { const x = 6 + i * 7.4, y = -5 + r * 11; if (r < 2) { R(c, x, y, 5, 8, ['#ff4f00', '#2f7f73', '#d98b2b', '#3c6e8f'][(i + r) % 4], 1.6, LINE); R(c, x + 1.5, y - 1.5, 2, 1.8, '#cfd5dc'); } else { R(c, x - .4, y + 1, 6, 7, ['#e0a400', '#c8553d', '#8c2f2f', '#4f7f4a'][(i + r) % 4], .8, LINE); R(c, x + .5, y + 3.5, 4, 1.4, '#fff'); } } R(c, 4, -5 + r * 11 + 8.6, w - 8, 1.4, '#7c8590'); }
      c.beginPath(); c.moveTo(6, -6); c.lineTo(12, -6); c.lineTo(6, 20); c.closePath(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fill();
      R(c, 5, h - 12, w - 10, 7, '#23272e', 2); R(c, w - 9, h - 21, 4, 6, '#3b4049', 1);
    },
    printer(c, w, h) {
      softShadow(c, 1, 8, w - 2, h - 8, .28); R(c, 3, 34, w - 6, h - 35, grad(c, 0, 34, 0, h, '#c3c8ce', '#a2a8b0'), 3, LINE); R(c, 6, 40, w - 12, 8, '#e9ebee', 1.5, LINE); R(c, 6, 51, w - 12, 8, '#e9ebee', 1.5, LINE); R(c, 12, 43, 8, 1.6, '#6c727c'); R(c, 12, 54, 8, 1.6, '#6c727c');
      R(c, 1, 14, w - 2, 22, grad(c, 0, 14, 0, 36, '#e4e7ea', '#bfc4ca'), 4, LINE); R(c, 4, 6, w - 8, 11, '#8d939c', 3, LINE); R(c, 8, 2, w - 16, 7, '#fffdf7', 1, LINE); R(c, 5, 20, 13, 8, '#12302b', 1.5); R(c, 7, 22, 8, 1, '#7fd1c4'); R(c, 7, 24.6, 6, 1, '#7fd1c4'); [22, 26].forEach((x, i) => E(c, x, 24, 1.7, 1.7, i ? '#3b4049' : '#45c27f')); R(c, 6, 30, w - 12, 3, '#3b4049', 1);
    },
    rdesk(c, w, h) {
      softShadow(c, 0, 4, w, h + 4, .3);
      R(c, 0, -4, w, h + 9, grad(c, 0, -4, 0, h + 5, '#3b4049', '#23262c'), 11, LINE); R(c, -3, -10, w + 6, 13, grad(c, 0, -10, 0, 3, '#e8c99a', '#c79f6c'), 4, LINE); R(c, 0, -8.5, w, 1.6, 'rgba(255,255,255,.45)');
      for (let x = 8; x < w - 4; x += 9) L(c, [[x, 6], [x, h + 1]], 'rgba(255,255,255,.07)', 1);
      R(c, 9, 8, 20, 20, '#ff4f00', 4); TXT(c, 'L&P', 19, 21, 8.4, '#fff', 800); TXT(c, 'LEDGER &', 61, 17, 9, '#fff', 800); TXT(c, 'PARTNERS', 61, 27, 9, '#fff', 800);
      R(c, 7, -22, 21, 15, '#3b4049', 2, LINE); E(c, 17.5, -14.5, 2, 2, '#aab0b8'); R(c, 14, -8, 7, 3, '#4a4f59');
      E(c, 44, -5, 6, 2.6, '#b08a3e'); c.beginPath(); c.arc(44, -6, 4.4, Math.PI, 0); c.fillStyle = '#e0b84a'; c.fill(); c.strokeStyle = LINE; c.stroke(); E(c, 44, -11, 1.2, 1.2, '#8a6a2c');
      R(c, w - 20, -17, 9, 12, '#3c6e8f', 3, LINE); [[-2, -23, '#ff4f00'], [4, -25, '#ffd23e'], [1, -20, '#e86a8a'], [7, -20, '#fff']].forEach(([dx, dy, col]) => { L(c, [[w - 16, -16], [w - 17 + dx, dy + 2]], '#3e8a57', 1); E(c, w - 17 + dx, dy, 2.6, 2.6, col, LINE); });
    },
    sofa(c, w, h) {
      softShadow(c, 0, 0, w, h + 2, .3); [[5, h - 3], [w - 9, h - 3]].forEach(([x, y]) => R(c, x, y, 4, 6, '#3a2618', 1));
      R(c, 2, 6, w - 4, h - 7, '#35627f', 7, LINE);
      for (let i = 0; i < 3; i++) { const cw = (w - 24) / 3, x = 12 + i * cw; R(c, x, -4, cw - 1, 18, grad(c, 0, -4, 0, 14, '#4f86a9', '#3c6e8f'), 6, LINE); R(c, x, 10, cw - 1, 13, grad(c, 0, 10, 0, 23, '#5b95b9', '#46799b'), 4, LINE); }
      [0, w - 13].forEach(x => { R(c, x, 0, 13, h - 2, '#3c6e8f', 6, LINE); E(c, x + 6.5, 4, 5, 3, 'rgba(255,255,255,.18)'); });
      c.save(); c.translate(24, 4); c.rotate(-.22); R(c, -8, -8, 16, 15, '#ff4f00', 4, LINE); E(c, 0, -.5, 1.4, 1.4, '#ffd0b8'); c.restore();
      c.save(); c.translate(w - 25, 5); c.rotate(.2); R(c, -8, -8, 16, 15, '#ffd23e', 4, LINE); R(c, -6, -3, 12, 1.4, '#c8553d'); R(c, -6, 1, 12, 1.4, '#c8553d'); c.restore();
    },
    ctable(c) { E(c, 19, 25, 15, 6, 'rgba(0,0,0,.2)'); R(c, 8, 14, 3, 14, '#4a4f59', 1); R(c, 21, 14, 3, 14, '#4a4f59', 1); E(c, 16, 15, 17, 10, '#6b4a37', LINE); E(c, 16, 13, 17, 10, grad(c, 0, 3, 32, 23, '#c99a6e', '#a47850'), LINE); c.save(); c.translate(12, 12); c.rotate(-.3); R(c, -7, -5, 13, 10, '#c8553d', 1, LINE); R(c, -5, -3, 9, 2, '#fff'); c.restore(); c.save(); c.translate(20, 14); c.rotate(.25); R(c, -6, -5, 12, 10, '#3c6e8f', 1, LINE); R(c, -4, -2, 8, 1.4, '#fff'); R(c, -4, 1, 6, 1.4, '#fff'); c.restore(); },
    aquarium(c, w, h) { softShadow(c, 0, 0, w, h, .25); R(c, 2, 14, w - 4, h - 14, '#4d3426', 2, LINE); R(c, 6, 18, w / 2 - 8, h - 22, '#6b4a37', 1, LINE); R(c, w / 2 + 2, 18, w / 2 - 8, h - 22, '#6b4a37', 1, LINE); R(c, 0, -22, w, 38, '#2b2e33', 3, LINE); R(c, 3, -18, w - 6, 31, grad(c, 0, -18, 0, 13, '#8fdcf4', '#2c7fa8'), 1.5); R(c, 3, 8, w - 6, 5, '#e3c08c'); for (let i = 0; i < 14; i++) E(c, 6 + i * 4, 9 + (i % 3), 2, 1.5, ['#c99a5f', '#b4834c', '#e9d3ab'][i % 3]); E(c, w - 14, 7, 6, 5, '#7c8590', LINE); },
    cooler(c) { E(c, 17, 29, 11, 4, 'rgba(0,0,0,.2)'); R(c, 8, -4, 18, 34, grad(c, 8, 0, 26, 0, '#f7f9fb', '#cfd5dc'), 3, LINE); R(c, 11, 3, 12, 9, '#dfe5ea', 1.5); R(c, 13, 3, 3, 5, '#3c6e8f', 1); R(c, 18, 3, 3, 5, '#c8553d', 1); R(c, 9, -26, 16, 23, 'rgba(160,220,250,.85)', 6, LINE); R(c, 12, -22, 3, 15, 'rgba(255,255,255,.6)', 1.5); R(c, 13, -29, 8, 4, '#3c6e8f', 1.5); },
    bin(c) { E(c, 17, 28, 9, 3.5, 'rgba(0,0,0,.2)'); c.beginPath(); c.moveTo(9, 10); c.lineTo(23, 10); c.lineTo(21, 29); c.lineTo(11, 29); c.closePath(); c.fillStyle = '#6c727c'; c.fill(); c.strokeStyle = LINE; c.stroke(); for (let x = 12; x < 22; x += 3) L(c, [[x, 13], [x, 26]], '#8d939c', 1); E(c, 16, 10, 8, 3, '#4a4f59', LINE); E(c, 14, 8, 4, 3.4, '#fffdf7', LINE); E(c, 19, 9, 3, 2.6, '#f1eee4', LINE); },
    career(c, w, h) {
      softShadow(c, 4, -6, w - 4, h + 4, .25); R(c, 4, -12, w - 4, h + 8, '#6b4a37', 3, LINE); R(c, 7, -9, w - 10, h + 2, '#cf9f66', 2);
      for (let i = 0; i < 130; i++) E(c, 8 + srnd() * (w - 12), -8 + srnd() * h, .6, .6, srnd() < .5 ? '#b4834c' : '#e3c08c');
      const note = (x, y, col, rot, star) => { c.save(); c.translate(x, y); c.rotate(rot); R(c, -8, -9, 16, 18, col, .5, 'rgba(0,0,0,.2)'); if (star) TXT(c, '★', 0, 3, 11, '#ff4f00', 700); else for (let k = 0; k < 4; k++) R(c, -5, -4 + k * 3.2, 10 - (k % 2) * 3, .9, '#6c727c'); E(c, 0, -8, 1.6, 1.6, '#c8553d'); c.restore(); };
      note(17, 3, '#fff', -.08); note(20, 24, '#ffe08a', .1, true); note(16, 45, '#bfe6d8', -.12); note(19, 66, '#ffc9b0', .06); L(c, [[17, -5], [20, 16], [16, 37]], '#c8553d', .7);
    },
    lift(c, w, h) { R(c, -4, -14, w + 4, h + 18, grad(c, -4, 0, w, 0, '#6c727c', '#4a4f59'), 3, LINE); R(c, 1, 2, w - 5, h - 4, '#f5d9b8', 1); R(c, 0, -11, w - 3, 10, '#16181b', 1.5); R(c, -11, h / 2 - 7, 6, 14, '#d9dde2', 1.5, LINE); E(c, -8, h / 2 - 2.5, 1.6, 1.6, '#ff4f00'); E(c, -8, h / 2 + 2.5, 1.6, 1.6, '#8a9199'); }
  };

  /* chairs: one sprite for each way of facing */
  const chairCache = {};
  function chairSprite(dir, col) {
    const k = dir + col; if (chairCache[k]) return chairCache[k];
    const base = c => { E(c, 16, 28, 11, 4, 'rgba(0,0,0,.2)'); [[-10, 1], [10, 1], [-6, 4], [6, 4], [0, -2]].forEach(([dx, dy]) => { L(c, [[16, 24], [16 + dx, 27 + dy]], '#2b2e33', 2.2); E(c, 16 + dx, 28 + dy, 1.7, 1.7, '#16181b'); }); R(c, 14.5, 16, 3, 9, '#8a9199', 1); };
    const seat = c => { E(c, 16, 17, 11, 6.5, shade(col, -.25), LINE); E(c, 16, 15.5, 11, 6.5, col, LINE); };
    const back = (c, y) => { R(c, 6, y, 20, 18, grad(c, 0, y, 0, y + 18, shade(col, .15), shade(col, -.18)), 7, LINE); R(c, 9, y + 3, 14, 2, 'rgba(255,255,255,.22)', 1); };
    let under, over = null;
    if (dir === 'up') { under = sprite(32, 32, 12, c => { base(c); seat(c); }); over = sprite(32, 32, 12, c => { R(c, 14.5, 17, 3, 5, '#4a4f59', 1); R(c, 8, 8, 16, 12, grad(c, 0, 8, 0, 20, shade(col, .15), shade(col, -.18)), 5, LINE); R(c, 11, 10.5, 10, 1.6, 'rgba(255,255,255,.25)', 1); }); }
    else if (dir === 'down') under = sprite(32, 32, 12, c => { base(c); back(c, -8); seat(c); });
    else under = sprite(32, 32, 12, c => { base(c); seat(c); const x = dir === 'right' ? 3 : 22; R(c, x, -5, 7, 22, col, 4, LINE); });
    return (chairCache[k] = { under, over });
  }

  /* ================= State ================= */
  const state = { actors: {}, markers: [], bubbles: {}, floats: [], parts: [], clock: 0, lang: 'both', onSpot: null, meeting: false, party: false, liftOpen: 0, t: 0, inset: 0, zoom: 1, overview: false, cine: null, target: null, hover: null, paused: false, queue: [], ringing: false, pan: null };
  let cv = null, cx = null, holder = null, ui = null, raf = 0, last = 0, frame = 0, bg = null, bgHour = -1, sprites = [];
  const cam = { x: 0, y: 0, s: 1, set: false };

  /* ================= Static background: floors, walls, windows, wall decor ================= */
  function paintFloorRoom(c, o) {
    const [x, y, w, h] = o.r.map(v => v * T);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); const th = themeOf(o.id); if (th) o = Object.assign({}, o, { floor: th.col, kind: th.kindOf }); R(c, x, y, w, h, o.floor);
    if (o.kind === 'wood') {
      for (let j = y; j < y + h; j += 9) { let i = x - srnd() * 60; while (i < x + w) { const len = 36 + srnd() * 56, v = srnd() * .2 - .1; R(c, i, j, len, 9, v > 0 ? `rgba(255,232,195,${v})` : `rgba(70,35,8,${-v})`); R(c, i, j, .9, 9, 'rgba(60,30,8,.35)'); if (srnd() < .35) L(c, [[i + 6, j + 3 + srnd() * 3], [i + len - 8, j + 3 + srnd() * 3]], 'rgba(90,50,15,.18)', .7); i += len; } R(c, x, j, w, .9, 'rgba(60,30,8,.3)'); }
    } else if (o.kind === 'carpet') {
      for (let n = 0; n < w * h / 9; n++) R(c, x + srnd() * w, y + srnd() * h, 1.3, 1.3, srnd() < .5 ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.12)');
      R(c, x + 7, y + 7, w - 14, h - 14, null, 3, 'rgba(255,255,255,.14)');
    } else if (o.kind === 'check') {
      for (let j = 0; j < h / 16; j++) for (let i = 0; i < w / 16; i++) { if ((i + j) % 2) R(c, x + i * 16, y + j * 16, 16, 16, 'rgba(95,143,136,.3)'); R(c, x + i * 16, y + j * 16, 16, .7, 'rgba(255,255,255,.6)'); R(c, x + i * 16, y + j * 16, .7, 16, 'rgba(255,255,255,.6)'); }
    } else {
      const tile = o.kind === 'concrete' ? 64 : 32;
      for (let j = y; j < y + h; j += tile) for (let i = x; i < x + w; i += tile) { R(c, i, j, tile, tile, srnd() < .5 ? `rgba(255,255,255,${srnd() * .14})` : `rgba(80,70,55,${srnd() * .07})`); R(c, i, j, tile, .8, 'rgba(70,60,45,.2)'); R(c, i, j, .8, tile, 'rgba(70,60,45,.2)'); }
      if (o.kind === 'marble') for (let n = 0; n < 24; n++) { const px = x + srnd() * w, py = y + srnd() * h; L(c, [[px, py], [px + 8 + srnd() * 14, py + srnd() * 10 - 5], [px + 22 + srnd() * 14, py + srnd() * 16 - 4]], 'rgba(120,108,90,.22)', .7); }
      for (let n = 0; n < w * h / 60; n++) R(c, x + srnd() * w, y + srnd() * h, 1, 1, 'rgba(60,50,40,.12)');
    }
    /* soft shade where the floor meets the walls */
    R(c, x, y, w, 9, grad(c, 0, y, 0, y + 9, 'rgba(20,12,4,.24)', 'rgba(20,12,4,0)'));
    R(c, x, y, 7, h, grad(c, x, 0, x + 7, 0, 'rgba(20,12,4,.16)', 'rgba(20,12,4,0)'));
    R(c, x + w - 7, y, 7, h, grad(c, x + w, 0, x + w - 7, 0, 'rgba(20,12,4,.16)', 'rgba(20,12,4,0)'));
    c.restore();
  }
  function rug(c, cx0, cy, w, h, base, edge) {
    const x = cx0 * T - w / 2, y = cy * T - h / 2;
    for (let i = 4; i < w - 2; i += 5) { L(c, [[x + i, y - 4], [x + i, y]], edge, 1); L(c, [[x + i, y + h], [x + i, y + h + 4]], edge, 1); }
    R(c, x, y, w, h, base, 5); R(c, x + 5, y + 5, w - 10, h - 10, null, 3, edge); R(c, x + 10, y + 10, w - 20, h - 20, null, 2, 'rgba(255,255,255,.28)');
    for (let i = x + 20; i < x + w - 14; i += 18) { [y + 7.5, y + h - 7.5].forEach(yy => { c.beginPath(); c.moveTo(i, yy - 2.4); c.lineTo(i + 3.4, yy); c.lineTo(i, yy + 2.4); c.lineTo(i - 3.4, yy); c.closePath(); c.fillStyle = edge; c.fill(); }); }
  }
  const WINDOWS = [[86, 34], [238, 92], [388, 80], [508, 60], [750, 56], [942, 54], [1108, 44]];
  function skyColors(h) { if (h >= 18.5) return ['#0d1230', '#2c3360']; if (h >= 16) return ['#e9774f', '#ffd9a0']; return ['#86bfe9', '#e4f4ff']; }
  function paintWindow(c, x, w, hour) {
    const night = hour >= 18.5, eve = hour >= 16 && !night, [a, b] = skyColors(hour), y = -30, h = 46;
    R(c, x - 4, y - 4, w + 8, h + 8, '#f7f4ee', 2, LINE);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    R(c, x, y, w, h, grad(c, 0, y, 0, y + h, a, b));
    E(c, x + w * clamp((hour - 8) / 11, .1, .9), y + 10 + Math.abs(13 - hour) * 1.6, night ? 5 : 7, night ? 5 : 7, night ? '#f4f1d8' : '#fff3bd');
    if (!night) [[.2, .26], [.7, .42]].forEach(([px, py]) => { const X = x + w * px, Y = y + h * py; E(c, X, Y, 9, 4, 'rgba(255,255,255,.85)'); E(c, X + 6, Y - 2, 6, 4, 'rgba(255,255,255,.85)'); });
    else for (let i = 0; i < 10; i++) R(c, x + srnd() * w, y + srnd() * h * .5, 1, 1, '#fff');
    for (let bx = x - 4, i = 0; bx < x + w; i++) { const bw = 10 + ((i * 7 + x) % 11), bh = 12 + ((i * 17 + x) % 24); R(c, bx, y + h - bh, bw - 1, bh, night ? '#171c3a' : eve ? '#8a5466' : i % 2 ? '#8ea9c0' : '#7d9ab3'); if (night || eve) for (let wy = y + h - bh + 3; wy < y + h - 2; wy += 5) for (let wx = bx + 2; wx < bx + bw - 3; wx += 4) if ((wx + wy * 3 | 0) % 5 < 2) R(c, wx, wy, 2, 2.4, '#ffd27a'); bx += bw; }
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w * .4, y); c.lineTo(x, y + h * .75); c.closePath(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill();
    c.restore();
    L(c, [[x + w / 2, y], [x + w / 2, y + h]], '#f7f4ee', 2.4); if (w > 40) L(c, [[x, y + h * .4], [x + w, y + h * .4]], '#f7f4ee', 1.6);
    R(c, x - 7, y + h + 3, w + 14, 5, '#e3ded2', 1.5, LINE);
    if (w > 70) { plantPot(c, x + w - 9, y + h - 1); }
  }
  function frame_(c, x, y, w, h, kind) {
    R(c, x + 2, y + 3, w, h, 'rgba(0,0,0,.18)', 1); R(c, x, y, w, h, '#4d3426', 1.5, LINE); R(c, x + 2.5, y + 2.5, w - 5, h - 5, '#fffaf0', .5);
    if (kind === 'art') { R(c, x + 4, y + 4, w - 8, h - 8, grad(c, 0, y, 0, y + h, '#bfe3f4', '#ffe3c4')); E(c, x + w * .68, y + h * .36, 3.4, 3.4, '#ff8a3d'); c.beginPath(); c.moveTo(x + 4, y + h - 4); c.lineTo(x + w * .36, y + h * .46); c.lineTo(x + w * .66, y + h - 4); c.fillStyle = '#4f8a72'; c.fill(); c.beginPath(); c.moveTo(x + w * .4, y + h - 4); c.lineTo(x + w * .7, y + h * .58); c.lineTo(x + w - 4, y + h - 4); c.fillStyle = '#35627f'; c.fill(); }
    if (kind === 'cert') { TXT(c, 'ACCA', x + w / 2, y + h * .42, 6.4, '#c8553d', 800); R(c, x + 6, y + h * .55, w - 12, .9, '#6c727c'); R(c, x + 8, y + h * .68, w - 16, .9, '#6c727c'); E(c, x + w - 8, y + h - 7, 2.6, 2.6, '#e0b84a'); }
    if (kind === 'chart') { for (let i = 0; i < 4; i++) R(c, x + 5 + i * 5.4, y + h - 5 - (4 + i * 3.4), 3.8, 4 + i * 3.4, i === 3 ? '#ff4f00' : '#3c6e8f'); }
  }
  const POSTER = (c, x, y, a, b, col) => { R(c, x + 2, y + 3, 30, 24, 'rgba(0,0,0,.2)', 2); R(c, x, y, 30, 24, col, 2, LINE); TXT(c, a, x + 15, y + 12, 8, '#fff', 800); TXT(c, b, x + 15, y + 20, 5.4, 'rgba(255,255,255,.85)', 500); };
  function paintBackground(hour) {
    if (!bg) { bg = document.createElement('canvas'); bg.width = PW * RES; bg.height = PH * RES; }
    const wall = themeOf('wall') || { col: '#f5f1e9', low: '#e0dace' };
    const c = bg.getContext('2d'); c.setTransform(RES, 0, 0, RES, 0, 0); seed = 11;
    R(c, 0, 0, PW, PH, '#3a3e45'); c.translate(0, TOP);
    ROOMS.forEach(o => paintFloorRoom(c, o));
    DOORS.forEach(([x, y]) => { R(c, x * T, y * T, T, T, '#c9c1b2'); for (let j = 0; j < T; j += 8) R(c, x * T, y * T + j, T, .8, 'rgba(0,0,0,.12)'); });
    /* carpets and mats */
    rug(c, 18.5, 10.5, 31 * T, 34, '#c8765a', '#f0c9a0');
    rug(c, 21.5, 4, 214, 116, '#477069', '#cfe3dc'); rug(c, 4.5, 4.3, 140, 104, '#8c3f34', '#e9c48f'); rug(c, 32, 18.4, 118, 62, '#b9533e', '#f5d3b0');
    [[3, 13], [11, 13], [31, 13], [33, 8.99], [28, 8.99]].forEach(([x, y]) => { R(c, x * T + 6, y * T + 2, 52, 13, '#6c5a48', 3, LINE); R(c, x * T + 9, y * T + 5, 46, 7, null, 2, '#b59f86'); });
    /* interior wall tops and faces */
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (floorAt(x, y) || isDoor(x, y)) continue;
      const below = y < H - 1 && (floorAt(x, y + 1) || isDoor(x, y + 1)), X = x * T, Y = y * T;
      R(c, X, Y, T, T, '#50555f'); R(c, X, Y, T, 1.4, 'rgba(255,255,255,.12)');
      if (below && y > 0) {
        R(c, X, Y + 3, T, T - 3, grad(c, 0, Y + 3, 0, Y + T, wall.col, wall.low));
        R(c, X, Y + 3, T, 2.4, '#8d8880'); R(c, X, Y + T - 5, T, 5, '#a98a6a'); R(c, X, Y + T - 5, T, 1.2, 'rgba(255,255,255,.35)');
        R(c, X, Y + T, T, 6, grad(c, 0, Y + T, 0, Y + T + 6, 'rgba(0,0,0,.2)', 'rgba(0,0,0,0)'));
      }
      if (isDoor(x - 1, y)) R(c, X, Y, 4, T, '#8a6247', 0, LINE);
      if (isDoor(x + 1, y)) R(c, X + T - 4, Y, 4, T, '#8a6247', 0, LINE);
    }
    /* tall back wall with windows */
    R(c, T, -40, PW - 2 * T, 40 + T, grad(c, 0, -40, 0, T, wall.col, wall.low));
    R(c, T, -44, PW - 2 * T, 5, '#50555f'); R(c, T, T - 6, PW - 2 * T, 6, '#a98a6a'); R(c, T, T - 6, PW - 2 * T, 1.3, 'rgba(255,255,255,.4)'); R(c, T, T, PW - 2 * T, 7, grad(c, 0, T, 0, T + 7, 'rgba(0,0,0,.22)', 'rgba(0,0,0,0)'));
    [[8, 9], [16, 17], [26, 27], [31, 32]].forEach(([a]) => { R(c, a * T, -44, T, 44 + T, grad(c, a * T, 0, a * T + T, 0, '#5b606b', '#474c55')); R(c, a * T, -44, T, 3, 'rgba(255,255,255,.18)'); });
    R(c, 0, -44, T, PH, '#50555f'); R(c, PW - T, -44, T, PH, '#50555f');
    WINDOWS.forEach(([x, w]) => paintWindow(c, x, w, hour));
    const own = decor.place, art = (slot, ...a) => { if (!slot || !own[slot]) frame_(c, ...a); };
    art('w1', 44, -26, 28, 34, 'art'); art('w2', 196, -24, 26, 30, 'cert'); art('w3', 464, -22, 26, 26, 'art'); art('w4', 800, -26, 30, 30, 'chart'); frame_(c, 908, -24, 22, 28, 'cert'); frame_(c, 1032, -26, 26, 32, 'cert'); art('w5', 1064, -22, 30, 26, 'art');
    /* wall decor facing the hall and the lower rooms */
    const y1 = 8 * T + 6, y2 = 12 * T + 6;
    POSTER(c, 190, y1, 'IFRS', 'fair view', '#2f7f73'); POSTER(c, 716, y1, 'ETHICS', 'first', '#c8553d'); POSTER(c, 996, y1, 'TRUE', '& fair view', '#3c6e8f');
    frame_(c, 72, y1, 28, 23, 'art'); art('w6', 292, y1, 28, 23, 'chart'); art('w7', 820, y1, 34, 23, 'art'); frame_(c, 1126, y1, 24, 23, 'cert');
    POSTER(c, 290, y2, 'CLOSE', 'month end 31st', '#8c2f2f'); art('w9', 444, y2, 34, 23, 'art'); art('w10', 704, y2, 34, 23, 'chart');
    R(c, 484, y1 + 1, 10, 22, '#c8372b', 3, LINE); R(c, 486.5, y1 - 3, 5, 5, '#23272e', 1); R(c, 486, y1 + 7, 6, 8, '#fff', 1);
    R(c, 922, y1 + 2, 38, 21, '#cf9f66', 2, LINE); [[926, '#fff'], [937, '#ffe08a'], [948, '#bfe6d8']].forEach(([x, col]) => { R(c, x, y1 + 6, 8, 11, col, .5, LINE); E(c, x + 4, y1 + 6.5, 1.2, 1.2, '#c8553d'); });
  }

  /* ---------- what the upgrades add to the furniture ---------- */
  const UPGRADE = {
    desk(c, w, h, x, y, up) { if (!up.dual || x !== 19 || y !== 15) return; E(c, w - 9, 6, 7, 2.4, '#3b4049'); R(c, w - 11, -2, 4, 8, '#4a4f59', 1); R(c, w - 19, -26, 21, 28, grad(c, 0, -26, 0, 2, '#3b4049', '#1d2024'), 3, LINE); R(c, w - 17, -24, 17, 23, '#fdfefe', 1.5); R(c, w - 17, -24, 17, 4, '#217346', 1); for (let r = 0; r < 6; r++) { L(c, [[w - 17, -17 + r * 2.8], [w, -17 + r * 2.8]], '#c9d3cd', .5); R(c, w - 15.5, -19 + r * 2.8, 5, 1, '#8a9199'); R(c, w - 6, -19 + r * 2.8, 4, 1, r === 5 ? '#217346' : '#8a9199'); } L(c, [[w - 8.5, -20], [w - 8.5, -1]], '#c9d3cd', .5); },
    coffee(c, w, h, x, y, up) { if (!up.barista) return; R(c, 0, -28, 36, 34, grad(c, 0, 0, 36, 0, '#d98a4f', '#8f4a22'), 5, LINE); R(c, 3, -25, 30, 9, '#fff3e2', 2, LINE); E(c, 9, -20.5, 3, 3, '#fff', LINE); L(c, [[9, -20.5], [10.6, -22.4]], '#c8372b', .9); TXT(c, 'BARISTA', 22, -18.6, 5, '#8f4a22', 800); R(c, 4, -14, 28, 4, '#cfd5dc', 1.5, LINE); [10, 22].forEach(q => { R(c, q, -10, 6, 4, '#7c8590', 1, LINE); L(c, [[q + 5, -8], [q + 11, -7]], '#16181b', 2.4); R(c, q - .5, -3, 7, 7, '#fffdf7', 2, LINE); }); R(c, 3, 4, 30, 3, '#cfd5dc', 1, LINE); E(c, 18, -30, 5, 2.4, '#ffd23e', LINE); L(c, [[14, -31], [18, -36], [22, -31]], '#e0b84a', 1.6); },
    rdesk(c, w, h, x, y, up) { if (!up.flowers) return; R(c, 56, -22, 13, 15, grad(c, 56, 0, 69, 0, '#fdfefe', '#b9cbd8'), 4, LINE); [[-10, -30, '#ff8ac0'], [-4, -37, '#fff'], [3, -40, '#ff4f00'], [10, -35, '#ffd23e'], [15, -29, '#ff8ac0'], [-1, -30, '#ffd23e'], [6, -31, '#fff'], [2, -25, '#e2486b']].forEach(([dx, dy, col]) => { L(c, [[62, -20], [61 + dx * .8, dy + 3]], '#3e8a57', 1.2); for (let k = 0; k < 5; k++) E(c, 61 + dx + Math.cos(k * 1.257) * 2.5, dy + Math.sin(k * 1.257) * 2.5, 1.9, 1.9, col, 'rgba(0,0,0,.18)'); E(c, 61 + dx, dy, 1.4, 1.4, '#e0a400'); }); E(c, 51, -23, 5, 2.4, '#4fa36a', null, .5); E(c, 74, -22, 5, 2.4, '#4fa36a', null, -.5); },
    shelf(c, w, h, x, y, up) { if (!up.prolib || x !== 5 || y !== 1) return; L(c, [[w - 34, 30], [w - 26, -24]], '#d9b36a', 2.6); L(c, [[w - 20, 30], [w - 14, -24]], '#d9b36a', 2.6); for (let k = 0; k < 6; k++) L(c, [[w - 33 + k * 1.3, 24 - k * 9], [w - 20.6 + k * 1.1, 24 - k * 9]], '#b98a3e', 2); R(c, 8, -27, 34, 11, '#16302c', 2, LINE); TXT(c, 'IFRS online', 25, -19.6, 5.6, '#7fffd8', 700); }
  };
  /* the executive chair */
  function throne() {
    return chairCache.exec || (chairCache.exec = { under: chairSprite('up', '#4a3226').under, over: sprite(32, 32, 14, c => { R(c, 14.5, 17, 3, 6, '#b08a3e', 1); R(c, 5, 0, 22, 21, grad(c, 0, 0, 0, 21, '#6b4630', '#3a2419'), 7, LINE); [[11, 6], [16, 6], [21, 6], [11, 12], [16, 12], [21, 12]].forEach(([x, y]) => E(c, x, y, 1.1, 1.1, '#e0b84a')); R(c, 9, -5, 14, 7, grad(c, 0, -5, 0, 2, '#7d543b', '#4a2f20'), 3.5, LINE); R(c, 7, 2, 18, 1.4, 'rgba(255,255,255,.2)', 1); }) });
  }

  /* ---------- furniture sprites ---------- */
  function buildSprites() {
    seed = 23; const up = decor.up;
    let desks = 0;
    sprites = F.filter(f => f[0] !== 'plant' || true).map(([type, x, y, w, h]) => {
      const o = {};
      if (type === 'desk') { const seat = Object.entries(SEATS).find(([, p]) => p[0] >= x && p[0] < x + w && p[1] === y - 1); o.down = !!seat; o.mug = ['#ff4f00', '#3c6e8f', '#2f7f73', '#e0a400', '#c8553d', '#5d4030'][desks % 6]; o.extra = desks % 3; desks++; }
      if (type === 'desk' && x === 19 && y === 15) o.dual = up.dual;
      const s = sprite(w * T, h * T, 32, c => { PAINT[type](c, w * T, h * T, o); if (UPGRADE[type]) UPGRADE[type](c, w * T, h * T, x, y, up); });
      const flat = type === 'board' || type === 'screen';
      return { type, x: x * T, y: y * T, w: w * T, h: h * T, s, z: flat ? (y + h) * T - 24 : (y + h) * T - (type === 'desk' ? 3 : 4) };
    });
  }

  /* ================= Living details drawn every frame ================= */
  function liveDetail(c, f) {
    const t = state.t;
    if (f.type === 'desk') {
      const down = sprites.indexOf(f) >= 0 && Object.values(SEATS).some(p => p[1] * T === f.y - T && p[0] * T >= f.x && p[0] * T < f.x + f.w);
      if (!down) { const x = f.x + f.w / 2 - 15, y = f.y - 18; R(c, x, y, 30, 3, '#1f5c52'); const k = Math.floor(t * 2.4 + f.x); for (let i = 0; i < 4; i++) { const len = 6 + ((k + i * 7) % 15); R(c, x + 2, y + 5 + i * 3, len, 1.5, i === k % 4 ? '#ff8a4d' : '#7fd1c4'); R(c, x + 21, y + 5 + i * 3, 7, 1.5, 'rgba(127,209,196,.55)'); } if (Math.floor(t * 2) % 2) R(c, x + 2 + 6 + ((k + (k % 4) * 7) % 15), y + 5 + (k % 4) * 3, 1, 2.4, '#fff'); }
      if (Math.floor(f.x / T) % 2) for (let i = 0; i < 2; i++) { const k = (t * .5 + i * .5) % 1; E(c, f.x + f.w - 8 + Math.sin(k * 6 + i) * 2, f.y + 4 - k * 14, 1 + k * 2, 1 + k * 2, `rgba(255,255,255,${.55 * (1 - k)})`); }
    }
    if (f.type === 'screen') {
      const x = f.x + 12, y = f.y - 24; TXT(c, 'AUDIT COMMITTEE · FY', x, y + 8, 6.6, '#e9eaec', 700, 'left');
      for (let i = 0; i < 7; i++) { const v = 7 + 22 * Math.abs(Math.sin(t * .7 + i * .8)); R(c, x + 2 + i * 9, y + 41 - v, 6, v, i === Math.floor(t) % 7 ? '#ff4f00' : '#7fd1c4', 1); }
      const cx0 = x + 88, cy = y + 27, a = (t * .5) % TAU; E(c, cx0, cy, 12, 12, '#2f7f73'); c.beginPath(); c.moveTo(cx0, cy); c.arc(cx0, cy, 12, a, a + 2.1); c.fillStyle = '#ffd23e'; c.fill(); E(c, cx0, cy, 5, 5, '#14211f');
    }
    if (f.type === 'coffee') { for (let i = 0; i < 4; i++) { const k = (t * .65 + i / 4) % 1; E(c, f.x + 18 + Math.sin(k * 8 + i) * 3.4, f.y - 6 - k * 28, 1.6 + k * 4, 1.6 + k * 4, `rgba(255,255,255,${.65 * (1 - k)})`); } const d = (t * 1.6) % 1; R(c, f.x + 17.2, f.y - 4 + d * 6, 1.4, 3, '#6b3f22', .7); if (Math.floor(t * 1.5) % 2) E(c, f.x + 18, f.y - 17, 1.9, 1.9, '#ffb27a'); }
    if (f.type === 'printer') { const k = (t * .24) % 1; if (k < .62) { const y = f.y + 28 + k * 30; R(c, f.x + 8, y, 16, Math.min(14, k * 40), '#fffdf7', .5, 'rgba(0,0,0,.25)'); R(c, f.x + 11, y + 3, 10, .8, '#8a9199'); if (Math.floor(t * 8) % 2) E(c, f.x + 22, f.y + 24, 1.9, 1.9, '#ff4f00'); } }
    if (f.type === 'vending') { const i = Math.floor(t * 1.4) % 3; R(c, f.x + 5.4 + i * 7.4, f.y - 5.6, 6.2, 9.4, null, 1.8, 'rgba(255,255,255,.95)'); E(c, f.x + 25, f.y + 50, 1.4, 1.4, Math.floor(t * 2) % 2 ? '#45c27f' : '#1d5c4a'); }
    if (f.type === 'lift') {
      const open = state.liftOpen, half = (f.h - 4) / 2 * (1 - open * .93);
      [[f.y + 2, half], [f.y + f.h - 2 - half, half]].forEach(([y, hh]) => { if (hh < 1) return; R(c, f.x + 1, y, f.w - 5, hh, grad(c, f.x, 0, f.x + f.w, 0, '#d9dde2', '#9aa1ab'), 1, LINE); R(c, f.x + 7, y + 3, 2, Math.max(0, hh - 6), 'rgba(255,255,255,.7)'); });
      TXT(c, open > .1 ? (Math.floor(t * 4) % 2 ? '▲' : ' ') : '3F', f.x + f.w / 2 - 2, f.y - 3, 8, '#ff7a3d', 800);
    }
    if (f.type === 'aquarium') {
      [['#ff7a3d', 0, -9, .5], ['#ffd23e', 2.1, -1, .34], ['#e86a8a', 4.4, -13, .42], ['#fff', 1.2, 3, .27]].forEach(([col, ph, yy, sp]) => { const a = t * sp + ph, x = f.x + f.w / 2 + Math.sin(a) * (f.w / 2 - 14), y = f.y + yy + Math.sin(a * 3) * 1.8, d = Math.cos(a) > 0 ? 1 : -1; E(c, x, y, 4.4, 2.7, col); c.beginPath(); c.moveTo(x - d * 3.6, y); c.lineTo(x - d * 7.6, y - 3 + Math.sin(t * 9 + ph)); c.lineTo(x - d * 7.6, y + 3 + Math.sin(t * 9 + ph)); c.fillStyle = col; c.fill(); E(c, x + d * 2.3, y - .7, .8, .8, '#16181b'); });
      for (let i = 0; i < 3; i++) L(c, [[f.x + 10 + i * 6, f.y + 11], [f.x + 10 + i * 6 + Math.sin(t * 1.6 + i) * 3, f.y + 2], [f.x + 10 + i * 6 + Math.sin(t * 1.6 + i + 1) * 4, f.y - 6 - i * 2]], i % 2 ? '#3e8a57' : '#4fa36a', 2.2);
      for (let i = 0; i < 4; i++) { const k = (t * .4 + i / 4) % 1; E(c, f.x + f.w - 14 + Math.sin(k * 9) * 2, f.y + 2 - k * 19, 1.1, 1.1, 'rgba(255,255,255,.85)'); }
      R(c, f.x + 6, f.y - 17, 3, 26, 'rgba(255,255,255,.22)', 1.5);
    }
    if (f.type === 'cooler') { const k = (t * .55) % 1; if (k < .85) E(c, f.x + 19, f.y - 6 - k * 17, 1.3 + k, 1.3 + k, 'rgba(255,255,255,.9)'); }
    if (f.type === 'plant') {
      const bx = f.x + 16, by = f.y + 14, sw = Math.sin(t * 1.25 + f.x * .07);
      [[-13, -9, -.9, '#2f7247'], [13, -10, .9, '#2f7247'], [-7, -20, -.45, '#3e8a57'], [8, -21, .5, '#3e8a57'], [0, -27, 0, '#4fa36a'], [-12, -1, -1.35, '#4fa36a'], [12, -2, 1.35, '#4fa36a'], [-3, -13, -.15, '#5cb377'], [5, -10, .3, '#46985f']].forEach(([dx, dy, rot, col], i) => {
        const ox = dx + sw * (1 + (-dy) * .05) * (i % 2 ? 1 : .6), oy = dy; L(c, [[bx, by], [bx + ox * .7, by + oy * .7]], '#2f6b41', 1.1);
        E(c, bx + ox, by + oy, 4.6, 8.6, col, 'rgba(15,60,30,.5)', rot + sw * .05); L(c, [[bx + ox - Math.sin(rot) * 6, by + oy + Math.cos(rot) * 6], [bx + ox + Math.sin(rot) * 6, by + oy - Math.cos(rot) * 6]], 'rgba(255,255,255,.32)', .7);
      });
    }
  }

  /* ================= Characters ================= */
  function actor(id, x, y, av, extra) {
    return Object.assign({ id, x, y, av, dir: 'down', route: [], speed: 3.2, phase: 0, sit: false, idle: rnd(2, 8), done: null, carry: false, hidden: false, act: null, actT: 0, seed: rnd(0, 20), name: '', emote: null, emoteT: 0, cur: {} }, extra || {});
  }
  /* hand and body targets for what the character is doing; x is measured from the body centre, y downwards from the shoulders */
  function pose(a, t) {
    const d = a.dir, side = d === 'left' ? -1 : d === 'right' ? 1 : 0, walking = a.route.length > 0;
    const p = { ax: -10, ay: 12, bx: 10, by: 12, aox: -3, aoy: 0, box: 3, boy: 0, bob: Math.sin(t * 2.1 + a.seed) * .5, lean: 0, head: 0, hx: 0, hy: 0, jump: 0 };
    if (walking) {
      const run = a.speed > 5, s = Math.sin(a.phase);
      p.bob = -Math.abs(Math.cos(a.phase)) * (run ? 2.8 : 1.7) + 1;
      if (side) { p.ax = -s * (run ? 11 : 8); p.ay = 10 - Math.abs(s) * 2; p.bx = s * (run ? 11 : 8); p.by = 10 - Math.abs(s) * 2; p.aox = -2 * side; p.box = -2 * side; p.lean = side * (run ? .14 : .06); }
      else { p.ay = 11 + s * (run ? 5 : 3); p.by = 11 - s * (run ? 5 : 3); p.ax = -10; p.bx = 10; }
      if (a.carry) Object.assign(p, side ? { ax: 8 * side, ay: 8, bx: 10 * side, by: 9, aox: 0, box: 0 } : { ax: -5, ay: 10, bx: 5, by: 10 });
      return p;
    }
    if (a.sit) {
      const tap = Math.sin(t * 15 + a.seed);
      if (d === 'up') Object.assign(p, { ax: -7, ay: 4 + Math.max(0, tap) * 2.4, bx: 7, by: 4 + Math.max(0, -tap) * 2.4, aox: -6, aoy: 3, box: 6, boy: 3 });
      else Object.assign(p, { ax: -5, ay: 12 + Math.max(0, tap) * 1.8, bx: 5, by: 12 + Math.max(0, -tap) * 1.8, aox: -5, box: 5 });
      p.head = Math.sin(t * .5 + a.seed) * .05;
      if (state.meeting) { p.ay = 12; p.by = 12; p.hx = Math.sin(t * .8 + a.seed) * 2; }
    }
    switch (a.act) {
      case 'talk': Object.assign(p, { bx: 13 + Math.sin(t * 5 + a.seed) * 3, by: 3 + Math.sin(t * 7) * 4, box: 4, boy: 4, head: Math.sin(t * 5.5) * .07 }); if (!a.sit) { p.ax = -11; p.ay = 9 + Math.sin(t * 3) * 2; } break;
      case 'drink': { const up = Math.sin(t * 1.7 + a.seed) > .3; Object.assign(p, up ? { bx: 2, by: -6, box: 9, boy: 6, head: -.12, hy: -1 } : { bx: 7, by: 8, box: 6, boy: 2 }); break; }
      case 'read': Object.assign(p, { ax: -7, ay: 7, bx: 7, by: 7, aox: -6, box: 6, hy: 2.2, head: Math.sin(t * 1.1) * .04 }); break;
      case 'wave': Object.assign(p, { bx: 13 + Math.sin(t * 11) * 4, by: -15, box: 6, boy: 2, head: -.08 }); break;
      case 'cheer': Object.assign(p, { ax: -13 - Math.sin(t * 10) * 2, ay: -15, bx: 13 + Math.sin(t * 10) * 2, by: -15, aox: -6, box: 6, jump: Math.abs(Math.sin(t * 7.5 + a.seed * .1)) * 10, hy: -1.5 }); break;
      case 'clap': { const k = Math.abs(Math.sin(t * 11 + a.seed)); Object.assign(p, { ax: -1 - k * 6, ay: 2, bx: 1 + k * 6, by: 2, aox: -7, box: 7, aoy: 5, boy: 5, jump: Math.abs(Math.sin(t * 4)) * 2 }); break; }
      case 'sad': Object.assign(p, { ax: -7, ay: 14, bx: 7, by: 14, aox: -1, box: 1, hy: 4, head: Math.sin(t * 2.6) * .14, bob: 1.5 }); break;
      case 'phone': Object.assign(p, { bx: 9, by: -8, box: 8, boy: 7, ax: -11, ay: 7 + Math.sin(t * 3) * 3, head: .12 }); break;
      case 'stretch': Object.assign(p, { ax: -6, ay: -19, bx: 6, by: -19, aox: -10, box: 10, hy: -1.5, head: -.06, jump: 0 }); break;
      default:
    }
    if (a.carry && !a.sit && !a.act) Object.assign(p, { ax: -5, ay: 10, bx: 5, by: 10 });
    return p;
  }
  function limb(c, x0, y0, x1, y1, ox, oy, col, w, hand, skin) {
    const mx = (x0 + x1) / 2 + ox, my = (y0 + y1) / 2 + oy;
    c.lineCap = 'round'; c.lineJoin = 'round';
    const go = () => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); };
    go(); c.strokeStyle = LINE; c.lineWidth = w + 1.7; c.stroke();
    go(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
    if (hand) E(c, x1, y1, 2.8, 2.8, skin, LINE);
  }
  function drawPerson(c, a) {
    if (a.cur.bob == null) a.cur = pose(a, state.t);
    const av = a.av, d = a.dir, side = d === 'left' ? -1 : d === 'right' ? 1 : 0, up = d === 'up', walking = a.route.length > 0, p = a.cur, t = state.t;
    const x = a.x * T + T / 2, ground = a.y * T + T - 3;
    const trousers = a.av.trousers || (av.shirt === '#23272e' || av.shirt === '#2d3e50' ? '#4a4f59' : '#2f333c');
    E(c, x, ground + 1, 11 - p.jump * .3, 4.4 - p.jump * .12, 'rgba(0,0,0,.24)');
    c.save(); c.translate(x, ground - p.jump - (a.sit ? 2 : 0));
    const hipY = a.sit ? -10 : -14, shY = hipY - 14 + p.bob + (a.sit ? 1 : 0);
    /* legs */
    const shoe = (sx, sy, dir) => { E(c, sx + dir * 1.8, sy, 4.4, 2.5, '#1d1f23', LINE); E(c, sx + dir * 2.4, sy - .8, 1.6, .7, 'rgba(255,255,255,.3)'); };
    if (a.sit) {
      if (!up) { limb(c, -4.5, hipY, -5.5, hipY + 6, -2, 0, trousers, 6.4); limb(c, 4.5, hipY, 5.5, hipY + 6, 2, 0, trousers, 6.4); limb(c, -5.5, hipY + 6, -5.5, -1, 0, 0, trousers, 5.4); limb(c, 5.5, hipY + 6, 5.5, -1, 0, 0, trousers, 5.4); shoe(-5.5, 0, 0); shoe(5.5, 0, 0); }
    } else if (walking && side) {
      const s = Math.sin(a.phase), cs = Math.cos(a.phase), stride = a.speed > 5 ? 9 : 7;
      [[-s, Math.max(0, -cs), shade('#2f333c', -.2)], [s, Math.max(0, cs), trousers]].forEach(([sw, lift, col]) => { const fx = sw * stride, fy = -1.5 - lift * 5; limb(c, 0, hipY, fx, fy, side * (1.5 + lift * 3.5), 0, col, 5.6); shoe(fx, fy + .5, side); });
    } else {
      const s = walking ? Math.sin(a.phase) : 0;
      [[-4, Math.max(0, s)], [4, Math.max(0, -s)]].forEach(([lx, lift]) => { const fy = -1.5 - lift * 4.6; limb(c, lx, hipY, lx * 1.05, fy, 0, 0, trousers, 5.6); shoe(lx * 1.05, fy + .6, 0); });
    }
    c.translate(0, 0); c.save(); c.translate(0, hipY); c.rotate(p.lean); c.translate(0, -hipY);
    const sx = side ? 2 : 8.2;
    const armA = () => limb(c, side ? -1 : -sx, shY + 2.5, p.ax, shY + p.ay, p.aox, p.aoy, shade(av.shirt, side ? -.22 : -.06), 5.2, true, av.skin);
    const armB = () => limb(c, side ? 1 : sx, shY + 2.5, p.bx, shY + p.by, p.box, p.boy, shade(av.shirt, -.06), 5.2, true, av.skin);
    /* which arms sit behind the body */
    if (side) armA(); else if (up) { armA(); armB(); }
    const soft = av.soft != null ? av.soft : Faces.SOFT.includes(av.style);
    /* the head, and the hair that falls behind the shoulders */
    const bub = state.bubbles[a.id], talking = !!(bub && bub.left > 1 && Math.sin(t * 15 + a.seed) > -.1);
    const look = { turn: side, up, blink: (t + a.seed) % 3.6 < .11, talk: talking, mood: a.act === 'cheer' || a.act === 'clap' || a.act === 'wave' ? 'happy' : a.act === 'sad' ? 'sad' : '' };
    const headAt = () => { c.translate(side * 1.5 + p.hx, shY - 14.4 + p.hy); c.rotate(p.head); c.scale(.62, .62); };
    if (!up) { c.save(); headAt(); Faces.draw(c, av, Object.assign({ layer: 'behind' }, look)); c.restore(); }
    /* torso */
    const tw = side ? 13 : 18;
    c.beginPath(); c.moveTo(-tw / 2 + 2, shY - 1); c.quadraticCurveTo(0, shY - 3.5, tw / 2 - 2, shY - 1); c.quadraticCurveTo(tw / 2 + 1.5, shY + 3, tw / 2 - 1, hipY + 2); c.quadraticCurveTo(0, hipY + 4, -tw / 2 + 1, hipY + 2); c.quadraticCurveTo(-tw / 2 - 1.5, shY + 3, -tw / 2 + 2, shY - 1); c.closePath();
    c.fillStyle = grad(c, -tw / 2, 0, tw / 2, 0, shade(av.shirt, .14), shade(av.shirt, -.16)); c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke();
    R(c, -tw / 2 + 1.5, hipY - .5, tw - 3, 2.2, '#1d1f23', 1); if (!up) R(c, -1.6 + side * 4, hipY - .5, 3.2, 2.2, '#d9b86a');
    if (!up) {
      const fx = side * 3.5; R(c, side * 1.5 - 3.4, shY - 5, 6.8, 6, shade(av.skin, -.2), 2);
      c.beginPath(); c.moveTo(fx - 4.4, shY - 2); c.lineTo(fx, shY + 5.5); c.lineTo(fx + 4.4, shY - 2); c.closePath(); c.fillStyle = '#fbfaf6'; c.fill();
      if (soft) { L(c, [[fx - 4, shY - 1], [fx - 1, shY + 8]], '#ff4f00', 1); L(c, [[fx + 4, shY - 1], [fx + 1, shY + 8]], '#ff4f00', 1); R(c, fx - 3, shY + 7.5, 6, 6.6, '#fff', 1, LINE); R(c, fx - 1.8, shY + 9, 3.6, 2.2, '#8fc6ee'); }
      else { c.beginPath(); c.moveTo(fx - 1.3, shY + 1); c.lineTo(fx + 1.3, shY + 1); c.lineTo(fx + 2.2, shY + 9.5); c.lineTo(fx, shY + 12); c.lineTo(fx - 2.2, shY + 9.5); c.closePath(); c.fillStyle = av.shirt === '#23272e' || av.shirt === '#2d3e50' ? '#c8553d' : '#23272e'; c.fill(); }
      L(c, [[fx - 4.4, shY - 2], [fx - 1.6, shY + 3.5]], shade(av.shirt, -.35), 1); L(c, [[fx + 4.4, shY - 2], [fx + 1.6, shY + 3.5]], shade(av.shirt, -.35), 1);
      if (!side) R(c, 3.6, shY + 7, 4, .9, shade(av.shirt, -.35));
    } else { L(c, [[-4, shY - 1.4], [0, shY + .4], [4, shY - 1.4]], '#fbfaf6', 1.6); L(c, [[0, shY + 4], [0, hipY - 2]], shade(av.shirt, -.28), .8); }
    /* head */
    c.save(); headAt(); c.lineWidth = 1;
    
    Faces.draw(c, av, Object.assign({ layer: 'front' }, look));
    if (a.act === 'sad') E(c, side ? -side * 8 : 11, -5 + (t * 6) % 4, 1.6, 2.6, '#8fd3f4', LINE);
    c.restore();
    /* arms in front */
    if (side) armB(); else if (!up) { armA(); armB(); }
    /* what is in their hands */
    if (a.carry) { const fx = side ? side * 11 : 0, fy = shY + 10; if (!up) { R(c, fx - 8, fy - 5, 16, 12, grad(c, 0, fy - 5, 0, fy + 7, '#f0a94a', '#c97d1f'), 1.5, LINE); R(c, fx - 6, fy - 8, 7, 4, '#f0a94a', 1); R(c, fx - 4, fy - 1, 9, 5, '#fffdf7', .5); R(c, fx - 2.5, fy + .6, 6, .8, '#8a9199'); } }
    if (a.act === 'drink') mug(c, p.bx, shY + p.by - 1, '#fffdf7');
    if (a.act === 'read' && !up) paper(c, 0, shY + 7, 14, 16, -.05);
    if (a.act === 'phone') { R(c, p.bx - 2.2, shY + p.by - 5, 4.4, 9.5, '#23272e', 1.4, LINE); for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i / 2) % 1; c.beginPath(); c.arc(p.bx + 2, shY + p.by - 2, 4 + k * 7, -.8, .8); c.strokeStyle = `rgba(255,79,0,${1 - k})`; c.lineWidth = 1.2; c.stroke(); } }
    c.restore(); c.restore();
  }
  function emoteIcon(c, a) {
    if (!a.emote || a.hidden || state.bubbles[a.id]) return;
    const age = a.emoteT, pop = Math.min(1, age * 6), x = a.x * T + 30, y = a.y * T - 32 - Math.sin(state.t * 3) * 1.5;
    c.save(); c.translate(x, y); c.scale(pop, pop);
    E(c, 0, 0, 9, 8.4, '#fff', LINE); c.beginPath(); c.moveTo(-6, 5); c.lineTo(-10, 11); c.lineTo(-1, 8); c.fillStyle = '#fff'; c.fill();
    const col = { '♥': '#e2486b', '!': '#ff4f00', '?': '#3c6e8f', '★': '#e0a400', '♪': '#2f7f73', 'z': '#5a67a8', '…': '#5b6169', '💡': '#e0a400' }[a.emote] || '#16181b';
    if (a.emote === '💡') { E(c, 0, -1.4, 3.6, 3.6, '#ffd23e', LINE); R(c, -2, 2, 4, 2.6, '#8a9199', 1); }
    else TXT(c, a.emote, 0, a.emote === '…' ? 1.5 : 4, 11.5, col, 800);
    c.restore();
  }
  const act = (a, name, secs, emote) => { if (!a) return; a.act = name; a.actT = secs; if (emote) { a.emote = emote; a.emoteT = 0; a.emoteLeft = Math.min(secs, 2.6); } };
  const emote = (a, icon, secs = 2.2) => { if (a) { a.emote = icon; a.emoteT = 0; a.emoteLeft = secs; } };

  /* ================= Movement and routines ================= */
  function send(a, x, y, cb) {
    const from = a.route.length ? a.route[0] : [Math.round(a.x), Math.round(a.y)];
    const p = path(from[0], from[1], x, y);
    if (p === null) { if (cb) cb(); return; }
    a.route = a.route.length ? [from].concat(p) : p;
    a.done = cb || null; a.sit = false; if (a.act !== 'phone') a.act = null;
    if (reduce) { a.x = x; a.y = y; a.route = []; }
    if (!a.route.length) { const f = a.done; a.done = null; if (f) setTimeout(f, 0); }
  }
  let dustT = 0;
  function step(a, dt) {
    if (a.act && (a.actT -= dt) <= 0) a.act = null;
    if (a.emote) { a.emoteT += dt; if ((a.emoteLeft -= dt) <= 0) a.emote = null; }
    const target = pose(a, state.t), k = a.route.length ? 24 : 12;
    for (const key in target) a.cur[key] = a.cur[key] == null || reduce ? target[key] : damp(a.cur[key], target[key], k, dt);
    if (!a.route.length) return;
    let left = a.speed * dt;
    while (left > 0 && a.route.length) {
      const [nx, ny] = a.route[0], dx = nx - a.x, dy = ny - a.y, d = Math.hypot(dx, dy);
      if (d > .001) a.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      if (d <= left) { a.x = nx; a.y = ny; left -= d; a.route.shift(); } else { a.x += dx / d * left; a.y += dy / d * left; left = 0; }
    }
    a.phase += dt * a.speed * (a.speed > 5 ? 1.7 : 2.7);
    if (a.speed > 5 && !reduce && (dustT -= dt) <= 0) { dustT = .09; state.parts.push({ type: 'dust', x: a.x * T + 16 + rnd(-4, 4), y: a.y * T + 29, vx: rnd(-8, 8), vy: rnd(-12, -3), life: .45, max: .45 }); }
    if (!a.route.length && a.done) { const f = a.done; a.done = null; f(); }
  }
  const ROUTINES = {
    linh: [[6, 14, 'up', 'drink', '♪'], [26, 19, 'right', 'read', '…'], [4, 6, 'up', 'read', '💡'], [22, 19, 'left', 'talk', null], [3, 10, 'left', 'drink', null], [31, 14, 'left', 'talk', '♥']],
    david: [[12, 19, 'down', 'read', '?'], [26, 20, 'right', 'read', null], [6, 14, 'up', 'drink', null], [12, 7, 'up', 'talk', '💡'], [21, 19, 'left', 'talk', null]],
    mai: [[6, 14, 'up', 'drink', null], [22, 10, 'down', 'phone', null], [26, 19, 'right', 'read', '…'], [22, 16, 'left', 'talk', null]],
    hale: [[18, 10, 'down', 'phone', null], [21, 6, 'up', 'read', '…'], [3, 10, 'left', 'drink', null]]
  };
  const busy = () => state.meeting || state.party;
  function goSeat(a) { const s = SEATS[a.id]; if (!s) return; send(a, s[0], s[1], () => { a.sit = true; a.dir = SEATDIR[a.id]; a.idle = rnd(8, 20); }); }
  function think(a, dt) {
    if (busy() || a.route.length || !ROUTINES[a.id] || reduce) return;
    if ((a.idle -= dt) > 0) return;
    const marked = state.markers.some(m => m.spot === a.id);
    if (a.sit) {
      const r = Math.random();
      if (r < .2) { act(a, 'stretch', 2.6, Math.random() < .5 ? 'z' : null); a.idle = rnd(5, 10); }
      else if (r < .34) { act(a, 'phone', rnd(3, 6)); a.idle = rnd(8, 14); }
      else if (r < .42) { emote(a, pick(['💡', '?', '…', '♪'])); a.idle = rnd(5, 9); }
      else if (r < .8 && !marked) { const [x, y, dir, what, em] = pick(ROUTINES[a.id]); send(a, x, y, () => { a.dir = dir; const dur = rnd(4, 8); act(a, what, dur, em); a.idle = dur; }); }
      else a.idle = rnd(5, 12);
    } else goSeat(a);
  }
  let courierT = 16;
  function courier(dt) {
    if (reduce || busy() || state.actors.courier || (courierT -= dt) > 0) return;
    courierT = rnd(40, 70);
    const n = state.actors.courier = actor('courier', 34, 14, { skin: '#d49c74', hair: '#1c1714', style: 'buzz', shirt: '#e0a400', trousers: '#5d4030' }, { name: 'Courier', carry: true, speed: 3, dir: 'left' });
    send(n, 31, 17, () => { n.carry = false; n.dir = 'right'; act(n, 'wave', 2); api.say('courier', { en: 'Parcel for Ledger & Partners!', vi: 'Bưu phẩm cho Ledger & Partners!' }, 3.5); act(state.actors.front, 'wave', 2, '♥'); setTimeout(() => { if (state.actors.courier === n) send(n, 34, 14, () => { delete state.actors.courier; }); }, 3400); });
  }

  /* ---------- the office cat and the robot vacuum ---------- */
  const cat = { x: 11, y: 10, route: [], idle: 2, sleep: false, face: 1, phase: 0 }, bot = { x: 6, y: 9, route: [], idle: 1, a: 0 }, dog = { x: 30, y: 10, route: [], idle: 1, face: 1, phase: 0, happy: 0 };
  function roam(o, speed, dt, hallOnly) {
    if (o.route.length) {
      const [nx, ny] = o.route[0], dx = nx - o.x, dy = ny - o.y, d = Math.hypot(dx, dy), s = speed * dt;
      if (Math.abs(dx) > .01) o.face = dx > 0 ? 1 : -1;
      if (d > .01) o.a = Math.atan2(dy, dx);
      if (d <= s) { o.x = nx; o.y = ny; o.route.shift(); } else { o.x += dx / d * s; o.y += dy / d * s; }
      o.phase += dt * 12;
    } else if (!reduce && (o.idle -= dt) <= 0) {
      for (let i = 0; i < 12; i++) {
        const tx = Math.floor(hallOnly ? rnd(2, 34) : o.x + rnd(-7, 7)), ty = Math.floor(hallOnly ? rnd(9, 12) : o.y + rnd(-6, 6));
        if (free(tx, ty)) { const p = path(Math.round(o.x), Math.round(o.y), tx, ty); if (p && p.length) { o.route = p; break; } }
      }
      o.idle = hallOnly ? rnd(.4, 2.5) : rnd(5, 13); o.sleep = !hallOnly && Math.random() < .3;
    }
  }
  /* with a cat tree in the office, the cat often goes there to sleep */
  function roamCat(dt) {
    const k = Object.keys(decor.place).find(s => decor.place[s] === 'cattree'), sl = k && SLOTS[k];
    if (cat.perch) { if ((cat.idle -= dt) > 0) return; const q = [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([dx, dy]) => [Math.round(cat.x) + dx, Math.round(cat.y) + dy]).find(p => free(p[0], p[1])); cat.perch = 0; cat.sleep = false; if (q) { cat.x = q[0]; cat.y = q[1]; } cat.idle = 1; return; }
    if (sl && !cat.route.length && cat.idle < dt * 2 && !cat.sleep && Math.random() < .5 && !reduce) {
      const near = [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([dx, dy]) => [sl.x + dx, sl.y + dy]).find(p => free(p[0], p[1])), p = near && path(Math.round(cat.x), Math.round(cat.y), near[0], near[1]);
      if (p) { if (p.length) { cat.route = p; cat.idle = 0; cat.toTree = true; } else { cat.x = sl.x - .2; cat.y = sl.y; cat.perch = 45; cat.sleep = true; cat.idle = rnd(14, 26); } return; }
    }
    if (cat.toTree && !cat.route.length) { cat.toTree = false; cat.x = sl ? sl.x - .2 : cat.x; cat.y = sl ? sl.y : cat.y; if (sl) { cat.perch = 45; cat.sleep = true; cat.idle = rnd(14, 26); } return; }
    roam(cat, 1.8, dt);
  }
  function drawCat(c) {
    const x = cat.x * T + 16, y = cat.y * T + 27 - (cat.perch || 0), walk = cat.route.length > 0, t = state.t;
    E(c, x, y + 1, 11, 3.6, 'rgba(0,0,0,.2)');
    c.save(); c.translate(x, y); c.scale(cat.face, 1);
    const coat = themeOf('cat'), fur = coat ? coat.col : '#eb9a42', dk = coat ? coat.low : '#c9762a';
    if (!walk && cat.sleep) {
      E(c, 0, -5, 11, 6.6 + Math.sin(t * 2) * .4, fur, LINE); E(c, 7, -5, 6, 5.4, fur, LINE);
      [[4.5, -9], [9.5, -9.5]].forEach(([ex, ey]) => { c.beginPath(); c.moveTo(ex - 2.4, ey + 1); c.lineTo(ex, ey - 3.5); c.lineTo(ex + 2.4, ey + 1); c.fillStyle = dk; c.fill(); });
      L(c, [[5, -5], [7, -4.4]], '#4a2a1a', 1); L(c, [[9, -4.6], [11, -5]], '#4a2a1a', 1); c.beginPath(); c.moveTo(-10, -4); c.quadraticCurveTo(-8, 3, 5, 1); c.strokeStyle = fur; c.lineWidth = 3.6; c.stroke(); L(c, [[-6, -10], [-4, -4]], dk, 1.6); L(c, [[-1, -11], [0, -6]], dk, 1.6);
      c.restore(); const k = (t * .5) % 1; TXT(c, 'z', x + cat.face * 12 + k * 6, y - 14 - k * 12, 7 + k * 5, `rgba(90,103,168,${1 - k})`, 800); return;
    }
    const tw = Math.sin(t * (walk ? 8 : 2.4)) * 4;
    c.beginPath(); c.moveTo(-8, -8); c.bezierCurveTo(-15, -9, -13 + tw, -17, -10 + tw, -21); c.strokeStyle = LINE; c.lineWidth = 4.8; c.stroke(); c.strokeStyle = fur; c.lineWidth = 3.4; c.stroke(); E(c, -10 + tw, -21, 1.8, 1.8, '#fff3e0');
    [-6, -2, 3, 7].forEach((lx, i) => { const s = walk ? Math.sin(cat.phase + (i % 2 ? Math.PI : 0)) * 2.4 : 0; L(c, [[lx, -6], [lx + s, -.5]], i % 2 ? dk : fur, 3); E(c, lx + s + .6, 0, 1.9, 1.3, '#fff3e0'); });
    E(c, 0, -9, 10, 6.4, fur, LINE); L(c, [[-4, -14], [-3, -9]], dk, 1.6); L(c, [[0, -15], [1, -10]], dk, 1.6);
    const hy = -15 + (walk ? Math.abs(Math.sin(cat.phase / 2)) : Math.sin(t * .9) * .6);
    [[4, -1], [12, 1]].forEach(([ex, s]) => { c.beginPath(); c.moveTo(ex - 3, hy - 3); c.lineTo(ex + s, hy - 11); c.lineTo(ex + 3, hy - 3); c.fillStyle = fur; c.fill(); c.strokeStyle = LINE; c.lineWidth = .9; c.stroke(); E(c, ex + s * .3, hy - 6, 1, 1.8, '#f3a6a0'); });
    E(c, 8, hy, 6.8, 6, fur, LINE); E(c, 8, hy + 2.6, 3.8, 2.4, '#fff3e0');
    const blink = (t + 2) % 4 < .14; [5.6, 10.4].forEach(ex => (blink ? L(c, [[ex - 1.2, hy - .6], [ex + 1.2, hy - .6]], '#3a2418', 1) : E(c, ex, hy - .6, 1.1, 1.5, '#3a2418'))); E(c, 8, hy + 1.6, 1, .8, '#e86a8a'); [1.8, 3.2].forEach(dy => { L(c, [[11, hy + dy], [16, hy + dy - 1]], 'rgba(60,40,25,.5)', .5); L(c, [[5, hy + dy], [0, hy + dy - 1]], 'rgba(60,40,25,.5)', .5); });
    c.restore();
  }
  function drawBot(c) {
    const x = bot.x * T + 16, y = bot.y * T + 24, t = state.t;
    E(c, x, y + 4, 12, 5, 'rgba(0,0,0,.22)'); E(c, x, y + 2, 11.5, 7.5, '#23272e', LINE); E(c, x, y - 1, 11.5, 7.5, grad(c, x - 11, y - 8, x + 11, y + 6, '#6c727c', '#3b4049'), LINE); E(c, x, y - 2, 4.6, 3, '#aab0b8', LINE);
    E(c, x + Math.cos(bot.a) * 7, y - 1 + Math.sin(bot.a) * 4.4, 1.7, 1.4, Math.floor(t * 3) % 2 ? '#45c27f' : '#bfffd8');
    if (bot.route.length) for (let i = 0; i < 2; i++) { const br = t * 14 + i * Math.PI, bx = x + Math.cos(bot.a + (i ? 1 : -1)) * 10, by = y + Math.sin(bot.a + (i ? 1 : -1)) * 6; L(c, [[bx, by], [bx + Math.cos(br) * 4, by + Math.sin(br) * 3]], '#ffb27a', .9); }
  }

  /* ================= Effects ================= */
  const CONF = ['#ff4f00', '#2f7f73', '#ffd23e', '#3c6e8f', '#e86a8a', '#ffffff'];
  function burst(x, y, n, power, type = 'conf') {
    if (reduce) return;
    for (let i = 0; i < n; i++) state.parts.push({ type, x: x + rnd(-4, 4), y: y + rnd(-4, 4), vx: rnd(-power, power), vy: rnd(-power * 1.6, -power * .2), r: rnd(0, 6), vr: rnd(-12, 12), c: CONF[i % CONF.length], life: rnd(1.3, 2.6), max: 2 });
  }
  function particles(c, dt) {
    state.parts = state.parts.filter(p => {
      p.life -= dt; if (p.life <= 0) return false;
      if (p.type === 'dust') { p.x += p.vx * dt; p.y += p.vy * dt; E(c, p.x, p.y, 2 + (1 - p.life / p.max) * 4, 1.6 + (1 - p.life / p.max) * 3, `rgba(255,255,255,${p.life / p.max * .55})`); return true; }
      p.vy += 190 * dt; p.vx *= 1 - dt * 1.2; if (p.vy > 60) p.vy = 60; p.x += p.vx * dt + Math.sin(p.r) * .3; p.y += p.vy * dt; p.r += p.vr * dt;
      c.save(); c.translate(p.x, p.y); c.globalAlpha = Math.min(1, p.life * 2);
      if (p.type === 'heart') TXT(c, '♥', 0, 0, 10, '#e2486b', 800);
      else if (p.type === 'star') TXT(c, '✦', 0, 0, 10, p.c === '#ffffff' ? '#ffd23e' : p.c, 800);
      else { c.rotate(p.r); R(c, -3, -1.6 * Math.abs(Math.cos(p.r * 1.7)) - .4, 6, 3.2 * Math.abs(Math.cos(p.r * 1.7)) + .8, p.c, .6); }
      c.restore(); return true;
    });
  }
  function floatText(who, text, good) { const a = who === 'cat' ? cat : who === 'dog' ? dog : state.actors[who]; if (a) state.floats.push({ a, text, good, t: 0 }); }
  function party() {
    const me = state.actors.me, mx = Math.round(me.x), my = Math.round(me.y);
    state.party = true; me.sit = false; me.dir = 'down'; act(me, 'cheer', 6, '★');
    state.cine = { x: me.x * T + 16, y: me.y * T, zoom: 1.45, t: 6 };
    burst(me.x * T + 16, me.y * T - 40, 110, 170); burst(me.x * T + 16, me.y * T - 30, 14, 90, 'star');
    const around = [[-2, 0], [2, 0], [4, 0], [1, 1], [-2, 1], [-4, 0], [3, 1], [0, 2], [2, -1], [-2, -1], [1, -2], [-1, -2]].map(([x, y]) => [mx + x, my + y]).filter(([x, y]) => free(x, y));
    ['mai', 'hale', 'linh', 'david'].forEach((id, i) => {
      const a = state.actors[id], q = around[i]; if (!a || !q) return;
      a.speed = 8;
      if (Math.hypot(a.x - q[0], a.y - q[1]) > 9) { const near = [[4, 0], [-4, 0], [0, 3], [3, 1], [-3, 1]].map(([dx, dy]) => [q[0] + dx, q[1] + dy]).find(([x, y]) => free(x, y) && path(x, y, q[0], q[1])); if (near) { a.x = near[0]; a.y = near[1]; a.route = []; } }
      send(a, q[0], q[1], () => { a.dir = a.x < me.x ? 'right' : a.x > me.x ? 'left' : 'down'; if (i % 2 === 0) a.dir = 'down'; act(a, i % 2 ? 'clap' : 'cheer', 4.5); burst(a.x * T + 16, a.y * T - 26, 22, 100); });
    });
    api.say('mai', { en: 'Signed off! Brilliant work.', vi: 'Ký hồ sơ rồi! Làm tốt lắm.' }, 4);
    setTimeout(() => { state.party = false; ['mai', 'hale', 'linh', 'david'].forEach(id => { const a = state.actors[id]; if (a) { a.speed = 3.2; goSeat(a); } }); }, 6600);
  }
  function playQueue() {
    const q = state.queue.splice(0); if (!q.length) return;
    if (q.some(e => e.type === 'party')) return void setTimeout(party, 250);
    const r = q[q.length - 1], me = state.actors.me;
    setTimeout(() => {
      floatText('me', r.text, r.ok);
      if (me.route.length) return;
      me.sit = false; me.dir = 'down'; act(me, r.ok ? 'cheer' : 'sad', 1.9, r.ok ? '★' : '…');
      if (r.ok) burst(me.x * T + 16, me.y * T - 24, 34, 110);
      const n = Object.values(state.actors).find(a => a !== me && a.id !== 'front' && !a.route.length && Math.hypot(a.x - me.x, a.y - me.y) < 6.5);
      if (n) { act(n, r.ok ? 'clap' : 'talk', 2); api.say(n.id, r.ok ? pick([{ en: 'Nice one!', vi: 'Được đấy!' }, { en: 'Clean work.', vi: 'Làm gọn đấy.' }]) : pick([{ en: 'Check your review note.', vi: 'Xem lại ghi chú rà soát nhé.' }, { en: 'Happens to all of us.', vi: 'Ai cũng từng vậy mà.' }]), 2.6); }
    }, 220);
  }

  /* ================= Camera ================= */
  function camera(dt, cw, ch) {
    const me = state.actors.me, small = cw < 700, left = cw >= 960 ? state.inset : 0, vw = cw - left;
    let s = Math.max(Math.min(vw / PW, ch / PH), small ? 1.05 : 1.3) * state.zoom, fx = me.x * T + 16, fy = me.y * T + TOP - 6;
    if (state.pan) { fx += state.pan.x; fy += state.pan.y; }
    if (state.overview) { s = Math.min(vw / PW, ch / PH); fx = PW / 2; fy = PH / 2; }
    if (state.cine) {
      const c = state.cine; c.t -= dt;
      if (!c.follow) { fx = c.x; fy = c.y + TOP; }
      s = Math.max(s, (small ? 1.15 : 1.3) * c.zoom * (c.follow ? 1 : small ? .8 : 1));
      if (c.t <= 0) state.cine = null;
    }
    const k = !cam.set || reduce ? 1000 : 4.2;
    cam.s = damp(cam.s, s, k, dt);
    const follow = (size, view, p) => (size * cam.s <= view ? (view - size * cam.s) / 2 : clamp(view / 2 - p * cam.s, view - size * cam.s, 0)), pad = state.decorate ? state.decorate.pad || 0 : 0;
    const tx = left + follow(PW, vw, fx), ty = pad + follow(PH, ch - pad, fy);
    cam.x = damp(cam.x, tx, k * 1.4, dt); cam.y = damp(cam.y, ty, k * 1.4, dt); cam.set = true;
  }

  /* ================= Overlay drawn on the canvas: names, bubbles, markers ================= */
  function pill(c, text, x, y, bgc, fg, size = 9) {
    c.font = `700 ${size}px Geist,system-ui,sans-serif`; const w = c.measureText(text).width + 10;
    R(c, x - w / 2, y - size / 2 - 3, w, size + 5.5, bgc, 7); c.textAlign = 'center'; c.fillStyle = fg; c.fillText(text, x, y + size / 2 - 1.2);
  }
  function wrap(c, text, max) { const out = []; let line = ''; String(text).split(' ').forEach(w => { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); return out; }
  function bubble(c, id, b, cw, ch) {
    const a = state.actors[id]; if (!a || a.hidden) return;
    const sx = cam.x + (a.x * T + 16) * cam.s, sy = cam.y + (a.y * T - 31 + TOP) * cam.s;
    if (sx < -40 || sx > cw + 40 || sy < -10 || sy > ch + 60) return;
    c.font = '600 12.5px Geist,system-ui,sans-serif'; const en = wrap(c, b.en, 185);
    let w = Math.max(...en.map(l => c.measureText(l).width));
    c.font = 'italic 11px Geist,system-ui,sans-serif'; const vi = state.lang === 'both' && b.vi ? wrap(c, b.vi, 185) : []; vi.forEach(l => { w = Math.max(w, c.measureText(l).width); });
    w += 22; const h = en.length * 16 + vi.length * 14 + 13;
    const bx = clamp(sx - w / 2, 6, cw - w - 6), by = Math.max(6, sy - h - 6);
    const pop = Math.min(1, (b.total - b.left) * 7), fade = Math.min(1, b.left * 3);
    c.save(); c.globalAlpha = fade; c.translate(sx, by + h); c.scale(.6 + .4 * pop, .6 + .4 * pop); c.translate(-sx, -(by + h));
    R(c, bx + 2, by + 4, w, h, 'rgba(0,0,0,.22)', 12); R(c, bx, by, w, h, '#fff', 12, 'rgba(0,0,0,.18)');
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(sx - 6, by + h - 1); c.lineTo(sx + 6, by + h - 1); c.lineTo(sx, by + h + 7); c.fill();
    c.textAlign = 'left'; c.fillStyle = '#16181b'; c.font = '600 12.5px Geist,system-ui,sans-serif'; en.forEach((l, i) => c.fillText(l, bx + 11, by + 19 + i * 16));
    c.fillStyle = '#5b6169'; c.font = 'italic 11px Geist,system-ui,sans-serif'; vi.forEach((l, i) => c.fillText(l, bx + 11, by + 18 + en.length * 16 + i * 14));
    c.restore();
  }
  let markerPos = [];
  function markers(c, cw, ch) {
    markerPos = [];
    const want = {}; state.markers.forEach(m => { if (!want[m.spot]) want[m.spot] = { n: 0, g: m.glyph || '!' }; want[m.spot].n++; });
    Object.entries(want).forEach(([id, m]) => {
      const sp = SPOTS[id]; if (!sp) return;
      const h = sp.hit, wx = (id === 'reception' ? 33.7 : id === 'desk' ? 20.2 : h[0] + h[2] / 2) * T, wy = (id === 'reception' ? 16.4 : id === 'desk' ? 13.9 : id === 'archive' ? 16 : id === 'meeting' ? 2.6 : id === 'mai' || id === 'hale' ? .35 : h[1] + 1) * T + TOP;
      let x = cam.x + wx * cam.s, y = cam.y + wy * cam.s + Math.sin(state.t * 4.4) * 5;
      const off = x < 24 || x > cw - 24 || y < 24 || y > ch - 24, ox = x, oy = y;
      if (off) { x = clamp(x, 26, cw - 26); y = clamp(y, 100, ch - 28); }
      const ring = m.g === '☎' ? Math.sin(state.t * 32) * 3 : 0;
      if (!off) { const k = (state.t * 1.1) % 1; E(c, x, y, 15 + k * 14, 15 + k * 14, null, `rgba(255,79,0,${(1 - k) * .8})`); }
      else { const an = Math.atan2(oy - y, ox - x); c.save(); c.translate(x, y); c.rotate(an); c.beginPath(); c.moveTo(25, 0); c.lineTo(14, -8); c.lineTo(14, 8); c.fillStyle = '#ff4f00'; c.fill(); c.restore(); }
      E(c, x + 2, y + 4, 15, 15, 'rgba(0,0,0,.28)'); E(c, x + ring, y, 15, 15, '#ff4f00'); c.beginPath(); c.arc(x + ring, y, 15, 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
      TXT(c, m.g, x + ring, y + 6, 17, '#fff', 800);
      if (m.n > 1) { E(c, x + 13, y - 12, 9, 9, '#16181b'); TXT(c, m.n, x + 13, y - 8.4, 10.5, '#fff', 700); }
      markerPos.push({ id, x, y });
    });
  }

  /* decorating: every place where something can stand or hang */
  let slotPos = [];
  function slotMarks(c, cw, ch) {
    slotPos = []; const kind = state.decorate.kind;
    Object.keys(SLOTS).forEach(id => {
      const sl = SLOTS[id], used = decor.place[id], ok = !kind || kind === sl.kind; if (kind && !ok) return;
      const [mx, my] = slotMid(sl), x = cam.x + mx * cam.s, y = cam.y + (my + TOP) * cam.s; if (x < -20 || y < -20 || x > cw + 20 || y > ch + 20) return;
      const pulse = Math.sin(state.t * 3.4) * 1.5, w = (sl.kind === 'big' ? 2 : 1) * T * cam.s, h = (sl.kind === 'wall' ? 24 : T) * cam.s;
      c.strokeStyle = used ? '#2f7f73' : '#ff4f00'; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); if (c.roundRect) c.roundRect(x - w / 2, y - h / 2, w, h, 6); else c.rect(x - w / 2, y - h / 2, w, h); c.fillStyle = used ? 'rgba(47,127,115,.12)' : 'rgba(255,79,0,.14)'; c.fill(); c.stroke(); c.setLineDash([]);
      E(c, x + 1, y + 2, 13 + pulse, 13 + pulse, 'rgba(0,0,0,.25)'); E(c, x, y, 13 + pulse, 13 + pulse, used ? '#2f7f73' : '#ff4f00', '#fff'); TXT(c, used ? '✎' : '+', x, y + 6, 18, '#fff', 800);
      slotPos.push({ id, x, y });
    });
  }

  /* ================= Frame ================= */
  function daylight(c) {
    const h = (510 + state.clock) / 60;
    if (h < 11.5) { WINDOWS.forEach(([x, w], i) => { c.beginPath(); c.moveTo(x, TOP + T - 6); c.lineTo(x + w, TOP + T - 6); c.lineTo(x + w + 40, TOP + 140); c.lineTo(x + 40, TOP + 140); c.closePath(); c.fillStyle = grad(c, 0, TOP + T, 0, TOP + 140, `rgba(255,225,160,${.14 + Math.sin(state.t * .6 + i) * .02})`, 'rgba(255,225,160,0)'); c.fill(); }); if (h < 10) R(c, 0, 0, PW, PH, 'rgba(255,190,120,.06)'); }
    else if (h >= 16 && h < 18.5) R(c, 0, 0, PW, PH, 'rgba(255,120,40,.13)');
    else if (h >= 18.5) {
      R(c, 0, 0, PW, PH, 'rgba(14,22,62,.42)');
      c.globalCompositeOperation = 'lighter';
      [[20, 15], [24, 15], [20, 18], [24, 18], [29, 3], [34, 3], [31.5, 16], [21.5, 3.6], [4.5, 4], [12, 4], [4, 17], [12, 17], [31, 19], [7, 13.5], [18, 10.5], [8, 10.5], [28, 10.5]].forEach(([x, y]) => { const g = c.createRadialGradient(x * T, y * T + TOP, 4, x * T, y * T + TOP, 92); g.addColorStop(0, 'rgba(255,184,90,.24)'); g.addColorStop(1, 'rgba(255,184,90,0)'); R(c, x * T - 92, y * T + TOP - 92, 184, 184, g); });
      c.globalCompositeOperation = 'source-over';
    }
  }
  function draw(dt) {
    if (!cv || !cv.isConnected) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), cw = holder.clientWidth, ch = holder.clientHeight;
    if (!cw || !ch) return;
    if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
    const hour = Math.floor((510 + state.clock) / 30) / 2;
    if (hour !== bgHour) { bgHour = hour; paintBackground(hour); }
    camera(dt, cw, ch);
    const c = cx, me = state.actors.me, t = state.t;
    c.setTransform(1, 0, 0, 1, 0, 0); R(c, 0, 0, cv.width, cv.height, '#2b2e35');
    c.setTransform(dpr * cam.s, 0, 0, dpr * cam.s, cam.x * dpr, cam.y * dpr);
    c.drawImage(bg, 0, 0, PW, PH);
    c.save(); c.translate(0, TOP);
    /* wall clock in the hall */
    const kx = 16.5 * T, ky = 8 * T + 17, mins = 510 + state.clock;
    E(c, kx, ky, 13, 13, '#23272e'); E(c, kx, ky, 11, 11, '#fff'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; R(c, kx + Math.sin(a) * 9 - .6, ky - Math.cos(a) * 9 - .6, 1.2, 1.2, '#16181b'); }
    [[mins / 720 * TAU, 6, 2], [(mins % 60) / 60 * TAU, 8.6, 1.3]].forEach(([a, len, w]) => L(c, [[kx, ky], [kx + Math.sin(a) * len, ky - Math.cos(a) * len]], '#16181b', w)); L(c, [[kx, ky], [kx + Math.sin(t / 60 * TAU) * 9, ky - Math.cos(t / 60 * TAU) * 9]], '#ff4f00', .7);
    /* bought wall pieces */
    const info = { night: mins >= 1080, trophies: decor.trophies, mins };
    Object.keys(decor.place).forEach(k => { const sl = SLOTS[k]; if (!sl || sl.kind !== 'wall') return; c.save(); c.translate(sl.px, sl.py); DEC.item(c, decor.place[k], t, info); c.restore(); });
    /* everything that stands on the floor, back to front */
    const items = [];
    Object.keys(decor.place).forEach(k => { const sl = SLOTS[k]; if (!sl || sl.kind === 'wall') return; items.push({ z: sl.y * T + 27, d: () => { c.save(); c.translate(sl.x * T, sl.y * T); DEC.item(c, decor.place[k], t, info); c.restore(); } }); });
    if (decor.dog) items.push({ z: dog.y * T + 27, d: () => DEC.dog(c, dog, t) });
    sprites.forEach(f => items.push({ z: f.z, d: () => { blit(c, f.s, f.x, f.y); liveDetail(c, f); } }));
    CHAIRS.forEach(([x, y, dir, col], ci) => { const s = !ci && decor.up.chair ? throne() : chairSprite(dir, col || '#3b4049'); items.push({ z: y * T + 12, d: () => blit(c, s.under, x * T, y * T) }); if (s.over) { const used = Object.values(state.actors).some(a => a.sit && a.x === x && a.y === y); items.push({ z: y * T + (used ? T - 2 : 14), d: () => blit(c, s.over, x * T, y * T + (used ? 1 : 3)) }); } });
    Object.values(state.actors).forEach(a => { if (!a.hidden) items.push({ z: a.y * T + T - 3, d: () => drawPerson(c, a) }); });
    items.push({ z: cat.y * T + 27 + (cat.perch ? 1 : 0), d: () => drawCat(c) }, { z: bot.y * T + 26, d: () => drawBot(c) });
    items.sort((p, q) => p.z - q.z).forEach(i => i.d());
    /* target ring */
    if (state.target && me.route.length) { const x = state.target[0] * T + 16, y = state.target[1] * T + 24, k = Math.sin(t * 9) * 2; c.strokeStyle = '#ff4f00'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(x, y, 13 + k, 7 + k / 2, 0, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(x - 6, y - 24 + k * 2); c.lineTo(x + 6, y - 24 + k * 2); c.lineTo(x, y - 15 + k * 2); c.closePath(); c.fillStyle = '#ff4f00'; c.fill(); }
    if (state.ringing) { const bx = 19 * T + 10, by = 15 * T - 6, shake = Math.sin(t * 40) * 1.6; R(c, bx + shake - 7, by, 14, 9, '#c8372b', 3, LINE); R(c, bx + shake - 9, by - 4, 18, 5, '#c8372b', 2.5, LINE); for (let i = 0; i < 2; i++) { const k = (t * 2 + i / 2) % 1; c.beginPath(); c.arc(bx, by, 9 + k * 14, -2.6, -.55); c.strokeStyle = `rgba(255,79,0,${1 - k})`; c.lineWidth = 2; c.stroke(); } }
    c.restore();
    daylight(c);
    c.save(); c.translate(0, TOP);
    particles(c, dt);
    Object.values(state.actors).forEach(a => emoteIcon(c, a));
    /* names */
    Object.values(state.actors).sort((p, q) => (p.id === 'me') - (q.id === 'me')).forEach(a => { if (!a.hidden && a.name) pill(c, a.name, a.x * T + 16, a.y * T + T + 6, a.id === 'me' ? '#ff4f00' : 'rgba(255,255,255,.92)', a.id === 'me' ? '#fff' : '#16181b', 8.4); });
    ROOMS.forEach(o => {
      if (!o.name) return; const x = (o.r[0] + o.r[2] / 2) * T, y = o.r[1] < 9 ? (o.r[1] + o.r[3]) * T - 11 : (o.r[1] + o.r[3]) * T + 14 - 26;
      const both = state.lang === 'both' && o.name[0] !== o.name[1];
      c.font = '700 8.4px Geist,system-ui,sans-serif'; const w = Math.max(c.measureText(o.name[0].toUpperCase()).width, both ? c.measureText(o.name[1]).width : 0) + 14;
      R(c, x - w / 2, y - 8, w, both ? 21 : 12, 'rgba(22,24,27,.66)', 5); TXT(c, o.name[0].toUpperCase(), x, y + 1, 8.2, '#fff', 700); if (both) TXT(c, o.name[1], x, y + 10, 7.4, '#c9cdd2', 500);
    });
    c.restore();
    /* screen-space layer */
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.floats = state.floats.filter(f => {
      f.t += dt; if (f.t > 2.2) return false;
      const x = cam.x + (f.a.x * T + 16) * cam.s, y = cam.y + (f.a.y * T - 38 + TOP - f.t * 18) * cam.s;
      c.globalAlpha = f.t < 1.6 ? 1 : (2.2 - f.t) / .6; c.font = '800 17px Geist,system-ui,sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = '#16181b'; c.strokeText(f.text, x, y); c.fillStyle = f.good ? '#ffd23e' : '#ff8a75'; c.fillText(f.text, x, y); c.globalAlpha = 1; return true;
    });
    for (const id in state.bubbles) { const b = state.bubbles[id]; b.left -= dt; if (b.left <= 0) { delete state.bubbles[id]; continue; } bubble(c, id, b, cw, ch); }
    if (state.decorate) slotMarks(c, cw, ch); else markers(c, cw, ch);
    if (state.hover && !state.decorate && SPOTS[state.hover]) { const h = SPOTS[state.hover].hit, x = cam.x + h[0] * T * cam.s, y = cam.y + (h[1] * T + TOP) * cam.s; c.strokeStyle = '#ff4f00'; c.lineWidth = 2.4; c.setLineDash([8, 5]); c.lineDashOffset = -t * 18; c.strokeRect(x + 2, y + 2, h[2] * T * cam.s - 4, h[3] * T * cam.s - 4); c.setLineDash([]); pill(c, SPOTS[state.hover].name[0], x + h[2] * T * cam.s / 2, Math.max(14, y - 4), '#ff4f00', '#fff', 11.5); }
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min(.08, (now - (last || now)) / 1000); last = now; frame++;
    if (!reduce) state.t += dt;
    let lift = false;
    Object.values(state.actors).forEach(a => { step(a, dt); think(a, dt); if (!a.hidden && a.x >= 32.6 && a.y >= 12.5 && a.y <= 15.5) lift = true; });
    state.liftOpen = damp(state.liftOpen, lift ? 1 : 0, 6, dt);
    courier(dt); roamCat(dt); roam(bot, 1.1, dt, true); if (decor.dog) { dog.happy -= dt; roam(dog, 2.6, dt); }
    if (state.paused && frame % 5) return;   // a window covers the office, so redraw less often
    draw(state.paused ? dt * 5 : dt);
  }

  /* ================= Input ================= */
  function local(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  const toWorld = p => ({ x: (p.x - cam.x) / cam.s / T, y: ((p.y - cam.y) / cam.s - TOP) / T });
  function actorAt(w) { return Object.values(state.actors).find(a => a.id !== 'me' && !a.hidden && Math.abs(w.x - a.x - .5) < .55 && w.y - a.y > -1.05 && w.y - a.y < 1.15); }
  const catAt = w => Math.abs(w.x - cat.x - .5) < .6 && w.y - cat.y > -.1 && w.y - cat.y < 1.1;
  const spotAt = w => Object.keys(SPOTS).find(k => { const h = SPOTS[k].hit; return w.x >= h[0] && w.x < h[0] + h[2] && w.y >= h[1] && w.y < h[1] + h[3]; });
  function click(e) {
    const s = local(e), mk = markerPos.find(m => Math.hypot(m.x - s.x, m.y - s.y) < 22);
    if (!state.decorate) state.pan = null;
    if (mk && !state.decorate) return api.walkTo(mk.id);
    const w = toWorld(s), me = state.actors.me;
    if (state.decorate) { const near = slotPos.map(q => [Math.hypot(q.x - s.x, q.y - s.y), q.id]).sort((p, q) => p[0] - q[0])[0]; if (near && near[0] < 34) state.decorate.onSlot(near[1]); return; }
    state.overview = false;
    if (decor.dog && Math.abs(w.x - dog.x - .5) < .7 && w.y - dog.y > -.4 && w.y - dog.y < 1.1) { dog.route = []; dog.idle = 3; dog.happy = 3; floatText('dog', 'Woof ♥', true); burst(dog.x * T + 16, dog.y * T + 4, 8, 55, 'heart'); return; }
    if (catAt(w)) { cat.route = []; cat.idle = 4; cat.sleep = false; floatText('cat', 'Meow ♥', true); burst(cat.x * T + 16, cat.y * T + 8, 7, 55, 'heart'); return; }
    const a = actorAt(w);
    if (!a) {
      /* bought things react when touched */
      const px = w.x * T, py = w.y * T, k = Object.keys(decor.place).filter(q => SLOTS[q]).sort((p, q) => (SLOTS[q].y || 0) - (SLOTS[p].y || 0)).find(q => { const s2 = SLOTS[q]; return s2.kind === 'wall' ? px > s2.px - 6 && px < s2.px + 38 && py > s2.py - 3 && py < s2.py + 25 : px > s2.x * T - 3 && px < (s2.x + (s2.kind === 'big' ? 2 : 1)) * T + 3 && py > s2.y * T - 26 && py < s2.y * T + 31; });
      if (k) { const [bx, by] = slotMid(SLOTS[k]); burst(bx, by - 8, 9, 60, 'star'); if (state.onItem) state.onItem(decor.place[k]); return; }
    }
    if (a) {
      const home = a.id === 'front' || a.id === 'client' ? 'reception' : a.id;
      if ((a.sit || a.id === 'front' || a.id === 'client') && SPOTS[home]) return api.walkTo(home);
      const ax = Math.round(a.x), ay = Math.round(a.y), near = [[0, 1], [-1, 0], [1, 0], [0, -1]].map(([dx, dy]) => [ax + dx, ay + dy]).find(q => free(q[0], q[1]));
      if (near) { a.route = []; a.x = ax; a.y = ay; a.idle = 6; state.target = near; send(me, near[0], near[1], () => { me.dir = near[1] > ay ? 'up' : near[1] < ay ? 'down' : near[0] < ax ? 'right' : 'left'; a.dir = near[1] > ay ? 'down' : near[1] < ay ? 'up' : near[0] < ax ? 'left' : 'right'; act(a, 'wave', 1.6, '♥'); act(me, 'wave', 1.3); if (state.onSpot) state.onSpot(a.id, true); }); }
      return;
    }
    const spot = spotAt(w); if (spot) return api.walkTo(spot);
    const x = Math.floor(w.x), y = Math.floor(w.y); if (free(x, y)) { state.target = [x, y]; send(me, x, y); }
  }
  const zoomBy = f => { state.overview = false; state.zoom = clamp(state.zoom * f, .6, 1.8); };
  function bindInput() {
    const pts = new Map(); let start = null, moved = false, tapped = false, pinch = 0;
    cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); start = { x: e.clientX, y: e.clientY, pan: state.pan || { x: 0, y: 0 } }; moved = false; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
    cv.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) { const s = local(e), w = toWorld(s), sp = spotAt(w); state.hover = sp && !actorAt(w) ? sp : null; cv.style.cursor = sp || actorAt(w) || catAt(w) || markerPos.some(m => Math.hypot(m.x - s.x, m.y - s.y) < 22) ? 'pointer' : 'grab'; return; }
      pts.set(e.pointerId, e);
      if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) zoomBy(d / pinch); pinch = d; moved = true; return; }
      if (start && (moved || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 9)) { moved = true; state.pan = { x: start.pan.x - (e.clientX - start.x) / cam.s, y: start.pan.y - (e.clientY - start.y) / cam.s }; cv.style.cursor = 'grabbing'; }
    });
    const up = e => { if (!pts.delete(e.pointerId)) return; tapped = e.type === 'pointerup' && !moved && !pts.size; if (!pts.size) start = null; };
    /* act on the click itself: acting on pointerup would let the same tap also press whatever dialog it opens */
    cv.addEventListener('click', e => { if (tapped) { tapped = false; click(e); } });
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', () => { state.hover = null; });
    cv.addEventListener('wheel', e => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.1 : .91); }, { passive: false });
    ui = document.createElement('div'); ui.className = 'zoomctl';
    ui.innerHTML = '<button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="map" aria-label="Whole floor">⛶</button>';
    ui.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; if (b.dataset.z === 'in') zoomBy(1.2); if (b.dataset.z === 'out') zoomBy(1 / 1.2); if (b.dataset.z === 'map') { state.overview = !state.overview; state.pan = null; } b.blur(); });
    ui.addEventListener('pointerdown', e => e.stopPropagation());
  }

  /* ================= Public API ================= */
  const api = {
    spots: SPOTS,
    walking: () => !!(state.actors.me && state.actors.me.route.length),
    init(opts) {
      state.onSpot = opts.onSpot; state.onItem = opts.onItem; const p = opts.people;
      state.actors.me = actor('me', SPOTS.desk.x, SPOTS.desk.y, opts.me, { speed: 7, dir: 'up', name: opts.name, sit: true });
      ['mai', 'david', 'linh', 'hale'].forEach(id => { const s = SEATS[id]; state.actors[id] = actor(id, s[0], s[1], p[id].av, { sit: true, name: { mai: 'Mai', david: 'David', linh: 'Linh', hale: 'Mr Hale' }[id], dir: SEATDIR[id] }); });
      state.actors.front = actor('front', SEATS.front[0], SEATS.front[1], { skin: '#f0c6a4', hair: '#2a1a12', style: 'pony', shirt: '#2f7f73' }, { sit: true, name: 'Thảo' });
      buildSprites();
    },
    mount(el) {
      holder = el;
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'office'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Office floor plan. Use the task list or the menu to move around.'); cx = cv.getContext('2d'); bindInput(); }
      el.append(cv, ui);
      if (!raf) raf = requestAnimationFrame(tick);
    },
    key(k) {
      const me = state.actors.me;
      const d = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[k];
      if (!d) return false;
      if (me.route.length > 1) return true;
      const from = me.route.length ? me.route[0] : [Math.round(me.x), Math.round(me.y)], nx = from[0] + d[0], ny = from[1] + d[1];
      me.sit = false; me.act = null; state.overview = false; state.pan = null;
      if (free(nx, ny)) { if (reduce) { me.x = nx; me.y = ny; } else me.route.push([nx, ny]); }
      me.dir = d[0] ? (d[0] > 0 ? 'right' : 'left') : d[1] > 0 ? 'down' : 'up';
      return true;
    },
    setPlayer(av, name, lang) { const me = state.actors.me; me.av = av; me.name = name; state.lang = lang; },
    walkTo(id, cb) {
      const s = SPOTS[id], me = state.actors.me; if (!s) return;
      state.target = [s.x, s.y]; state.overview = false; state.pan = null;
      send(me, s.x, s.y, () => { me.dir = s.face; me.sit = id === 'desk'; if (id === 'archive') act(me, 'read', 1.6, '💡'); if (state.onSpot) state.onSpot(id, false); if (cb) cb(); });
    },
    place(id) { const s = SPOTS[id], me = state.actors.me; me.route = []; me.done = null; me.x = s.x; me.y = s.y; me.dir = s.face; me.sit = id === 'desk'; },
    arriveAtWork() {
      const me = state.actors.me; api.place('lift'); me.sit = false;
      if (reduce) return api.place('desk');
      cam.set = false; state.zoom = 1; state.overview = false; state.pan = null;
      state.cine = { follow: true, zoom: 1.3, t: 2.8 };
      me.x = 34; me.y = 14; me.dir = 'left';
      send(me, 32, 14, () => {
        me.dir = 'down'; act(me, 'wave', 1.2); act(state.actors.front, 'wave', 1.6, '♥'); api.say('front', { en: 'Morning!', vi: 'Chào buổi sáng!' }, 2.2);
        setTimeout(() => { if (me.route.length || state.meeting) return; state.target = [SPOTS.desk.x, SPOTS.desk.y]; send(me, SPOTS.desk.x, SPOTS.desk.y, () => { me.dir = 'up'; me.sit = true; act(me, 'stretch', 1.7); }); }, 1100);
      });
    },
    hurry() { const me = state.actors.me; state.cine = null; if (!me.route.length) return; const end = me.route[me.route.length - 1]; me.x = end[0]; me.y = end[1]; me.route = []; const f = me.done; me.done = null; if (f) f(); },
    walking: () => !!(state.actors.me && state.actors.me.route.length),
    near() { const me = state.actors.me; let best = null, d = 1.6; Object.keys(SPOTS).forEach(k => { const q = Math.hypot(SPOTS[k].x - me.x, SPOTS[k].y - me.y); if (q < d) { d = q; best = k; } }); return best; },
    carry(v) { state.actors.me.carry = !!v; },
    setClock(m) { state.clock = m; },
    slotMarks: () => slotPos.slice(),
    /* what the player owns and where it stands */
    setDecor(d) {
      const old = decor.place, key = JSON.stringify([d.up, d.theme]), walls = o => Object.keys(o).filter(k => SLOTS[k] && SLOTS[k].kind === 'wall').join();
      Object.keys(old).forEach(k => SLOTS[k] && slotTiles(SLOTS[k]).forEach(([x, y]) => { solid[y][x] = false; }));
      const repaint = key !== decor.key || walls(old) !== walls(d.place); decor.key = key;
      Object.assign(decor, { place: Object.assign({}, d.place), up: Object.assign({}, d.up), theme: Object.assign({}, d.theme), dog: !!d.dog, trophies: d.trophies || 0 });
      Object.keys(decor.place).forEach(k => SLOTS[k] && slotTiles(SLOTS[k]).forEach(([x, y]) => { solid[y][x] = true; }));
      [cat, bot, dog].forEach(o => { if (o !== cat || !cat.perch) if (!free(Math.round(o.x), Math.round(o.y))) { o.x = 18; o.y = 10; o.route = []; } else o.route = o.route.every(p => free(p[0], p[1])) ? o.route : []; });
      if (repaint) { bgHour = -1; buildSprites(); }
    },
    decorate(opts) { if (!opts || !state.decorate) state.pan = null; state.decorate = opts; if (opts && opts.look) { const [x, y] = slotMid(SLOTS[opts.look]), me = state.actors.me; state.pan = { x: x - me.x * T - 16, y: y - me.y * T }; } },
    sparkle(slot) { const [x, y] = slotMid(SLOTS[slot]); burst(x, y, 26, 90); burst(x, y, 8, 60, 'star'); },
    /* everyone stops for a treat */
    treat() {
      if (busy()) return; ['mai', 'hale', 'linh', 'david', 'front'].forEach((id, i) => { const a = state.actors[id]; if (a && !a.route.length) { act(a, i % 2 ? 'drink' : 'cheer', 4, i % 2 ? '♥' : '★'); } });
      const me = state.actors.me; if (!me.route.length) { me.sit = false; me.dir = 'down'; act(me, 'cheer', 2.4, '★'); } burst(me.x * T + 16, me.y * T - 30, 40, 120); courierT = 0;
    },
    /* every place still reachable with every slot filled? used by the checks */
    checkSlots() {
      const keep = Object.assign({}, decor.place), bad = []; Object.keys(SLOTS).forEach(k => slotTiles(SLOTS[k]).forEach(([x, y]) => { if (solid[y][x] && !keep[k]) bad.push('slot on furniture ' + k); solid[y][x] = true; }));
      const seats = Object.assign({}, SEATS, { m1: [23, 2], m2: [21, 2], m3: [19, 2], c: [33, 18], l: [34, 14] }), go = (n, x, y) => { if (path(SPOTS.desk.x, SPOTS.desk.y, x, y) === null) bad.push('no way to ' + n); };
      Object.keys(SPOTS).forEach(k => { go(k, SPOTS[k].x, SPOTS[k].y); if (!free(SPOTS[k].x, SPOTS[k].y)) bad.push('spot blocked ' + k); }); Object.keys(seats).forEach(k => go(k, seats[k][0], seats[k][1])); Object.keys(ROUTINES).forEach(k => ROUTINES[k].forEach(r => { if (!free(r[0], r[1])) bad.push('routine blocked ' + k + r[0] + ',' + r[1]); }));
      Object.keys(SLOTS).forEach(k => { if (!keep[k]) slotTiles(SLOTS[k]).forEach(([x, y]) => { solid[y][x] = false; }); }); return bad;
    },
    /* a small picture of an item for the shop */
    preview(it) {
      const W0 = 96, H0 = 84, cvs = document.createElement('canvas'); cvs.width = W0 * 2; cvs.height = H0 * 2; const c = cvs.getContext('2d'); c.scale(2, 2);
      const info = { trophies: 6, night: true, mins: 600 };
      if (it.kind === 'wall') { c.translate(48 - 16 * 1.7, 42 - 12 * 1.7); c.scale(1.7, 1.7); DEC.item(c, it.id, 2, info); }
      else if (it.kind === 'floor') { c.translate(48 - 16 * 1.08, 48); c.scale(1.08, 1.08); DEC.item(c, it.id, 1.1, info); }
      else if (it.kind === 'big') { c.translate(48 - 32 * 1.2, 46); c.scale(1.2, 1.2); DEC.item(c, it.id, 1.1, info); }
      else if (it.kind === 'pet') { c.scale(1.7, 1.7); c.translate(14, 14); DEC.dog(c, { x: 0, y: 0, route: [], face: 1, phase: 0, happy: 1 }, 1.4); }
      else if (it.of === 'cat') { const keep = [decor.theme, Object.assign({}, cat)]; decor.theme = Object.assign({}, decor.theme, { cat: it.id }); Object.assign(cat, { x: 0, y: 0, route: [], sleep: false, face: 1, perch: 0 }); c.scale(2.2, 2.2); c.translate(3, 6); drawCat(c); decor.theme = keep[0]; Object.assign(cat, keep[1]); }
      else if (it.of === 'wall') { R(c, 0, 0, W0, H0, grad(c, 0, 0, 0, H0, it.col, it.low)); R(c, 0, H0 - 12, W0, 12, '#a98a6a'); c.translate(14, 22); frame_(c, 0, 0, 34, 28, 'art'); }
      else if (it.kind === 'theme') { const s0 = seed; seed = 5; c.save(); c.translate(-T, -T); paintFloorRoom(c, { id: '', r: [1, 1, 3, 3], floor: it.col, kind: it.kindOf }); c.restore(); seed = s0; }
      else if (it.kind === 'up') { if (it.id === 'chair') { c.translate(20, 20); c.scale(1.7, 1.7); const q = throne(); blit(c, q.under, 0, 0); blit(c, q.over, 0, 3); } else { const m = { dual: ['desk', 2, 1, 19, 15], barista: ['coffee', 2, 1, 6, 13], flowers: ['rdesk', 3, 1, 30, 16], prolib: ['shelf', 3, 1, 5, 1] }[it.id], k = m[1] === 3 ? .92 : 1.25, s0 = seed; seed = 23; c.translate(48 - m[1] * 16 * k, 46); c.scale(k, k); PAINT[m[0]](c, m[1] * T, T, {  mug: '#ff4f00', extra: 0 }); UPGRADE[m[0]](c, m[1] * T, T, m[3], m[4], { [it.id]: 1 }); seed = s0; } }
      else if (it.id === 'boba') { [[26, '#d9b38c'], [48, '#c58fa8'], [70, '#9fbf8a']].forEach(([x, col], i) => { L(c, [[x + 2, 18], [x + 7, 4]], ['#ff4f00', '#2f7f73', '#3c6e8f'][i], 3); c.beginPath(); c.moveTo(x - 9, 22); c.lineTo(x + 9, 22); c.lineTo(x + 6.5, 68); c.lineTo(x - 6.5, 68); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = LINE; c.stroke(); R(c, x - 10, 18, 20, 5, '#fff', 2, LINE); for (let k = 0; k < 8; k++) E(c, x - 5 + (k % 4) * 3.3, 58 + Math.floor(k / 4) * 5, 1.9, 1.9, '#2a1a12'); }); }
      else if (it.id === 'pizza') { E(c, 48, 44, 34, 28, '#c98a45', LINE); E(c, 48, 43, 29, 23.6, '#ffd166'); [[36, 34], [56, 32], [48, 46], [34, 50], [62, 48], [50, 58]].forEach(([x, y]) => E(c, x, y, 4.6, 4, '#c8372b', LINE)); [[44, 36], [64, 40], [40, 58], [57, 54]].forEach(([x, y]) => E(c, x, y, 2.6, 1.6, '#3e8a57')); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; L(c, [[48 - Math.cos(a) * 30, 43 - Math.sin(a) * 25], [48 + Math.cos(a) * 30, 43 + Math.sin(a) * 25]], 'rgba(150,80,20,.6)', 1); } }
      return cvs.toDataURL();
    },
    setInset(px) { state.inset = px; },
    setMarkers(list) { state.markers = list; state.ringing = list.some(m => m.glyph === '☎'); },
    client(person) {
      const a = state.actors.client;
      if (person) {
        if (a && a.who === person.id && !a.leaving) return;
        const n = state.actors.client = actor('client', 34, 14, person.av, { speed: 3.4, name: person.name.split(' ')[0], who: person.id, dir: 'left' });
        send(n, 33, 18, () => { n.dir = 'left'; act(n, 'wave', 2.2, '!'); });
      } else if (a && !a.leaving) { a.leaving = true; a.sit = false; send(a, 34, 14, () => { if (state.actors.client === a) delete state.actors.client; }); }
    },
    say(who, text, secs = 4.5) {
      if (!state.actors[who]) return;
      const ids = Object.keys(state.bubbles).filter(i => i !== who); if (ids.length > 2) delete state.bubbles[ids[0]];
      state.bubbles[who] = { en: typeof text === 'object' ? text.en : text, vi: typeof text === 'object' ? text.vi : '', left: secs, total: secs };
    },
    visible: id => !!(state.actors[id] && !state.actors[id].hidden),
    meeting(on, cb) {
      state.meeting = on;
      if (on) {
        const seats = { mai: [23, 2], hale: [21, 2], client: [19, 2] };
        Object.entries(seats).forEach(([id, [x, y]]) => { const a = state.actors[id]; if (!a) return; a.leaving = false; a.speed = 7; send(a, x, y, () => { a.dir = 'down'; a.sit = true; emote(a, id === 'client' ? '…' : '!', 1.6); }); });
        const me = state.actors.me; me.dir = 'up'; me.sit = false; act(me, 'read', 2.6);
        state.cine = { x: 21.5 * T, y: 4.3 * T, zoom: 1.4, t: 9 };
        setTimeout(() => { if (cb) cb(); }, reduce ? 0 : 3200);
      } else {
        state.cine = null;
        ['mai', 'hale'].forEach(id => { const a = state.actors[id]; a.speed = 3.2; goSeat(a); });
        const c = state.actors.client; if (c) { c.speed = 3.4; c.leaving = false; api.client(null); }
      }
    },
    confetti() { if (reduce) return; if (state.paused) { if (!state.queue.some(e => e.type === 'party')) state.queue.push({ type: 'party' }); } else party(); },
    react(ok, text) { if (reduce) return; state.queue.push({ type: 'react', ok, text }); if (!state.paused) playQueue(); },
    act(who, name, secs) { act(state.actors[who], name, secs); },
    setPaused(v) { const was = state.paused; state.paused = !!v; if (was && !v) playQueue(); },
    /* for automated checks */
    debug: () => ({ actors: Object.keys(state.actors), pos: [state.actors.me.x, state.actors.me.y], act: state.actors.me.act, parts: state.parts.length, cam: { x: cam.x, y: cam.y, s: cam.s } })
  };
  window.World = api;
})();
