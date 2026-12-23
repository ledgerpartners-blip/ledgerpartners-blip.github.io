/* Ledger & Partners — pixel people. Everything is drawn on small grids, one colour per square:
   a 34 x 48 figure for the office floor and a 48 x 48 portrait. All shapes are our own. */
(function () {
  'use strict';
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  const full = h => (h.length === 4 ? '#' + [...h.slice(1)].map(x => x + x).join('') : h);
  function mix(a, b, k) { const p = parseInt(full(a).slice(1), 16), q = parseInt(full(b).slice(1), 16), f = s => clamp(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); }
  const lum = h => { const p = parseInt(full(h).slice(1), 16); return ((p >> 16) * 3 + ((p >> 8) & 255) * 6 + (p & 255)) / 10; };
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const INK = '#0e0b12';
  const SOFT = ['bob', 'long', 'bun', 'pony', 'wavy', 'twin', 'pixie', 'hime', 'glam', 'braid', 'half', 'space'];
  const STYLES = ['messy', 'short', 'side', 'swept', 'curtain', 'quiff', 'slick', 'wolf', 'crop', 'curly', 'buzz', 'locs', 'afro', 'pixie', 'bob', 'hime', 'long', 'wavy', 'glam', 'half', 'bun', 'space', 'pony', 'braid', 'twin'];
  const OUTFITS = ['shirt', 'suit', 'vest', 'cardigan', 'hoodie', 'tee', 'overalls', 'dress', 'gown'], HATS = ['', 'crown', 'headphones', 'bow', 'flower', 'cap', 'beanie', 'cat', 'band'];
  const GOLD = '#f4b83a', GOLDD = '#c67f1d', GEM = '#2f7fd6', WHITE = '#f8f3e8', TIE = '#ff5a1f', SKY = '#dce9f4', SKYD = '#a4bed4';

  /* ---------- a small grid of colours ---------- */
  class Grid {
    constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(null); }
    set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
    get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : null; }
    box(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); return this; }
    /* rows of half widths around a centre line that lies between two squares */
    rows(cx, y, hw, c) { hw.forEach((n, j) => { for (let i = -n; i < n; i++) this.set(cx + i, y + j, c); }); return this; }
    poly(pts, c) {
      const ys = pts.map(p => p[1]), a = Math.floor(Math.min(...ys)), b = Math.ceil(Math.max(...ys));
      for (let y = a; y <= b; y++) { const m = y + .5, xs = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if ((p[1] <= m) !== (q[1] <= m)) xs.push(p[0] + (m - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); }); xs.sort((p, q) => p - q); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i] - .5); x < xs[i + 1] - .5; x++) this.set(x, y, c); }
      return this;
    }
    line(x0, y0, x1, y1, c, w = 1) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) this.set(x + a, y + b, c); } return this; }
    /* a dark edge round everything drawn so far */
    edge(c = INK) { const add = []; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!this.get(x, y) && (this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1))) add.push([x, y]); add.forEach(p => this.set(p[0], p[1], c)); this.edged = true; return this; }
    over(g, dx = 0, dy = 0) { for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = g.get(x, y); if (c) this.set(x + dx, y + dy, c); } return this; }
    flip() { const g = new Grid(this.w, this.h); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) g.d[y * this.w + x] = this.d[y * this.w + this.w - 1 - x]; return g; }
    /* enlarged with hard edges, so that the browser can scale it smoothly afterwards */
    canvas(k) { const cv = document.createElement('canvas'); cv.width = this.w * k; cv.height = this.h * k; const c = cv.getContext('2d'); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const v = this.d[y * this.w + x]; if (!v) continue; let n = 1; while (x + n < this.w && this.d[y * this.w + x + n] === v) n++; c.fillStyle = v; c.fillRect(x * k, y * k, n * k, k); x += n - 1; } return cv; }
  }

  /* colours for one person */
  function tones(a) {
    const hr = lum(full(a.hair)) < 24 ? mix(full(a.hair), '#5a5870', .17) : full(a.hair), sk = full(a.skin), sh = full(a.shirt), hl = lum(hr), sl = lum(sh), grey = hl > 120, n = parseInt(hr.slice(1), 16), warm = (n >> 16) >= ((n >> 8) & 255) && ((n >> 8) & 255) >= (n & 255), gl = grey && !(warm && (n >> 16) - (n & 255) > 50) ? '#ffffff' : warm ? (grey ? '#fff0bf' : '#ffc27a') : '#ffffff';
    return { hr, hD: mix(hr, '#07050c', grey ? .3 : .45), hL: hl < 40 ? mix(hr, '#9aa0b8', .3) : mix(hr, gl, grey ? .5 : .38), hM: hl < 40 ? mix(hr, '#9aa0b8', .13) : mix(hr, gl, grey ? .22 : .16),
      sk, sD: mix(sk, '#a8482a', .34), sDD: mix(sk, '#6e2a1c', .55), sL: mix(sk, '#fff3dc', .4), blush: mix(sk, '#f0584f', .42),
      sh, cD: mix(sh, '#0a0812', sl < 50 ? .4 : .3), cL: sl < 50 ? mix(sh, '#b9bdd0', .16) : mix(sh, '#ffffff', .22), brow: grey ? mix(hr, warm ? '#4a2c18' : '#33343c', .6) : mix(hr, '#120b0c', .45), eye: a.eye || '#5a3420' };
  }
  const isSoft = a => (a.soft != null ? !!a.soft : SOFT.includes(a.style));
  const outfit = a => a.outfit || (lum(a.shirt) < 62 ? 'suit' : 'shirt');
  const tieOf = a => (a.tie ? a.tie : lum(a.shirt) < 62 ? '#d9532c' : '#23272f');

  /* ================= The figure on the office floor ================= */
  const W = 34, H = 48, CX = 17, FOOT = 46;
  /* fringe: how far the hair comes down in each of the 18 columns of the head */
  const FR = {
    messy: [12, 11, 9, 10, 8, 7, 9, 8, 6, 5, 7, 9, 10, 8, 9, 10, 11, 12],
    short: [11, 10, 8, 8, 9, 8, 7, 8, 8, 7, 8, 9, 8, 8, 8, 8, 10, 11],
    swept: [12, 10, 9, 7, 6, 6, 5, 5, 5, 4, 5, 4, 5, 6, 8, 10, 11, 12],
    side: [11, 9, 7, 6, 5, 6, 7, 7, 8, 8, 8, 9, 9, 9, 9, 9, 10, 11],
    crop: [10, 8, 7, 7, 6, 7, 6, 7, 6, 6, 7, 6, 7, 6, 7, 7, 8, 10],
    curly: [12, 10, 8, 9, 9, 7, 8, 9, 8, 8, 9, 8, 7, 9, 9, 8, 10, 12],
    buzz: [9, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 9],
    bob: [15, 15, 11, 9, 9, 9, 9, 9, 8, 9, 9, 9, 9, 9, 9, 11, 15, 15],
    long: [16, 15, 12, 10, 8, 7, 6, 5, 4, 5, 7, 8, 9, 9, 10, 12, 15, 16],
    wavy: [16, 14, 11, 9, 8, 6, 5, 4, 5, 6, 7, 8, 8, 9, 10, 11, 14, 16],
    bun: [11, 9, 7, 6, 6, 6, 7, 7, 8, 7, 7, 6, 6, 5, 6, 7, 9, 11],
    pony: [12, 10, 8, 6, 5, 6, 7, 8, 8, 9, 9, 9, 9, 8, 8, 9, 10, 12],
    twin: [12, 10, 9, 8, 9, 9, 8, 9, 7, 9, 9, 8, 9, 9, 8, 9, 10, 12],
    afro: [11, 9, 8, 7, 7, 6, 7, 6, 6, 6, 7, 6, 7, 6, 7, 8, 9, 11],
    curtain: [13, 13, 11, 9, 8, 7, 6, 5, 4, 4, 5, 6, 7, 8, 9, 11, 13, 13],
    quiff: [11, 9, 7, 6, 5, 5, 5, 5, 4, 4, 5, 5, 5, 5, 6, 7, 9, 11],
    slick: [11, 8, 6, 5, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 6, 8, 11],
    wolf: [14, 13, 10, 10, 8, 9, 7, 8, 6, 8, 7, 9, 8, 9, 10, 11, 13, 14],
    locs: [14, 13, 11, 9, 9, 8, 7, 6, 5, 5, 6, 7, 8, 9, 9, 11, 13, 14],
    pixie: [12, 12, 10, 9, 9, 8, 8, 8, 7, 7, 6, 5, 5, 6, 7, 8, 10, 12],
    hime: [16, 16, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 16, 16],
    glam: [16, 15, 12, 9, 7, 5, 4, 5, 6, 7, 7, 8, 8, 9, 10, 12, 15, 16],
    braid: [12, 10, 8, 7, 6, 5, 5, 6, 6, 7, 7, 8, 8, 8, 8, 9, 10, 12],
    half: [16, 14, 10, 8, 7, 6, 5, 6, 7, 7, 7, 7, 6, 7, 8, 10, 14, 16],
    space: [12, 10, 9, 9, 9, 8, 9, 9, 8, 9, 9, 8, 9, 9, 9, 9, 10, 12]
  };
  const AFRO = [5, 8, 10, 11, 12, 12, 13, 13, 13, 13, 13, 13, 12, 12, 11, 9];
  const TAIL = [[17, 3, 3], [18, 4, 4], [18, 5, 5], [19, 6, 4], [19, 7, 5], [19, 8, 5], [19, 9, 5], [19, 10, 5], [19, 11, 5], [19, 12, 5], [19, 13, 4], [19, 14, 4], [20, 15, 3], [20, 16, 2]];
  const CAP = [4, 6, 7, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9];
  /* how the light falls on the newer styles, and how far the hair hangs: front, side, back, portrait */
  const SHADE = { swept: 'wave', quiff: 'wave', glam: 'wave', curly: 'curl', slick: 'slick', locs: 'locs' };
  const HANG = { long: [21, 20, 22, 48], wavy: [20, 19, 21, 45], bob: [16, 15, 16, 39], wolf: [17, 17, 18, 42], locs: [17, 17, 18, 43], hime: [21, 20, 22, 48], glam: [21, 20, 22, 48], half: [20, 19, 21, 46] };
  const RIPPLE = { wavy: 1, glam: 1 }, BUNS = [[2, -2], [15, -2]];
  const plait = (put, x, y, n, t) => { for (let v = 0; v < n; v++) { const k = v % 3, w = v > n - 3 ? 3 : 4, o = v > n - 3 ? 0 : k === 2 ? 0 : (Math.floor(v / 3) % 2 ? 1 : 0) - 0; for (let i = 0; i < w; i++) put(x + i + (w === 3 ? 0 : o ? 1 : 0), y + v, k === 2 ? t.hD : i === (o ? 2 : 1) && k === 0 ? t.hL : i === w - 1 ? t.hD : t.hr); } for (let i = 0; i < 3; i++) put(x + i, y + n, TIE); for (let i = 0; i < 3; i++) put(x + i, y + n + 1, i === 1 ? t.hM : t.hr); };
  const TUFT = { quiff: [[3, 0], [4, 0], [4, -1], [5, -1], [6, -1], [7, -1], [8, -1], [9, -1], [10, -1], [11, -1], [12, -1], [13, -1], [13, 0], [14, 0], [5, -2], [6, -2], [7, -2], [8, -2], [9, -2], [10, -2], [11, -2], [12, -2], [13, -2], [14, -1], [7, -3], [8, -3], [9, -3], [10, -3], [11, -3], [12, -3], [10, -4], [11, -4], [15, 1], [2, 1]], slick: [[7, -2], [8, -2], [9, -2], [10, -2], [4, 0], [13, 0], [5, -1], [6, -1], [7, -1], [8, -1], [9, -1], [10, -1], [11, -1], [12, -1]], wolf: [[2, 1], [0, 4], [-1, 8], [12, -1], [7, -1], [17, 4], [18, 8], [-1, 12], [18, 12], [-2, 13], [19, 13]], curtain: [[6, -1], [7, -1], [10, -1], [11, -1], [-1, 9], [-1, 10], [18, 9], [18, 10]], locs: [[4, -1], [7, -1], [10, -1], [13, -1], [1, 1], [16, 1]], pixie: [[9, -1], [10, -1], [11, -1], [16, 2], [18, 9], [-1, 10]], glam: [[5, -1], [6, -1], [7, -1], [8, -1], [9, -1], [10, -1], [3, 0], [4, 0], [13, 0], [14, 0], [2, 1], [15, 1], [16, 2], [1, 2]], swept: [[5, -1], [6, -1], [7, -1], [8, -1], [9, -1], [10, -1], [11, -1], [7, -2], [8, -2], [9, -2], [3, 0], [4, 0], [13, 0], [14, 0], [1, 2], [2, 1], [15, 1], [16, 2], [0, 3], [0, 4], [17, 3], [17, 4], [-1, 6], [-1, 7], [-2, 7], [18, 6], [18, 7], [18, 8], [-1, 9], [-1, 10], [18, 10]], messy: [[2, 1], [1, 3], [0, 5], [-1, 8], [12, -1], [15, 1], [17, 3], [18, 6], [-1, 10], [18, 10], [6, -1]], short: [[4, 0], [13, 0]], side: [[13, 0], [14, 1], [15, 2]], crop: [[4, -1], [7, -1], [8, -1], [11, -1], [12, 0], [14, 0], [3, 1], [15, 1]], curly: [[3, 0], [4, 0], [1, 2], [0, 3], [-1, 5], [-1, 6], [-1, 9], [7, -1], [8, -1], [9, -1], [13, 0], [14, 0], [16, 2], [17, 3], [18, 5], [18, 6], [18, 9]] };
  /* soft waves brushed back from the brow */
  function waveAt(u, v) { const c = ((v + .55 * Math.abs(u - 11) + 1.3 * Math.sin(u * .75)) % 4 + 4) % 4; return v < -1 ? '' : c < .9 ? ((u + v) % 6 < 4 && v < 9 ? 'hM' : '') : c < 1.5 && (u + v) % 6 < 2 && v < 7 ? 'hL' : c > 3.1 && v > 0 && (u + 2 * v) % 7 < 4 ? 'hD' : v > 8 && c > 2 ? 'hD' : ''; }
  /* the broken band of light across the hair, plus darker ends */
  function shineHair(g, t, x0, y0, own, curly) {
    for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) {
      if (g.get(x, y) !== t.hr || !own(x, y)) continue;
      const u = x - x0, v = y - y0, k = Math.abs(u - 8.5), band = 3.4 + k * k * .035;
      if (curly === 'locs') { const m = (u + 30) % 3; g.set(x, y, m === 2 ? t.hD : (v + (u + 30) % 2 * 2) % 4 === 0 ? t.hL : m === 0 ? t.hM : t.hr); continue; }
      if (curly === 'slick') { if (k > 6.6 && v > 3) g.set(x, y, (u + v) % 2 ? t.hD : t.hr); else { const m = (u + 1 + (v > 2 ? 0 : u < 9 ? 1 : 3)) % 4; if (m === 0) g.set(x, y, t.hD); else if (m === 2 && v < 4 && v > -1) g.set(x, y, v === 1 || v === 2 ? t.hL : t.hM); } continue; }
      if (curly === 'curl') curly = true;
      if (curly === 'wave') { const m = waveAt(u, v); if (m) g.set(x, y, t[m]); continue; }
      if (curly) { const m = (u + (v >> 1)) % 4; if (m === 0 && v % 2 === 0 && v < 9) g.set(x, y, v < 5 ? t.hL : t.hM); else if (m === 2 && v % 2) g.set(x, y, t.hD); continue; }
      if (v >= band && v < band + 1 && k < 7.4) g.set(x, y, (u + 1) % 4 === 0 ? t.hM : t.hL);
      else if (v >= band + 1 && v < band + 2 && k < 7 && u % 3 === 1) g.set(x, y, t.hL);
      else if (v < band && v >= band - 1 && k < 6 && u % 4 === 2) g.set(x, y, t.hM);
      else if (!g.get(x, y + 1) || g.get(x, y + 1) !== t.hr) { if (v > 5) g.set(x, y, t.hD); }
      else if (v > band + 2 && u % 4 === 3) g.set(x, y, t.hD);
    }
  }
  /* one head, seen from the front, from the side (looking right) or from behind */
  function head(a, view, o) {
    const g = new Grid(W, H), t = tones(a), st = FR[a.style] ? a.style : 'short', soft = isSoft(a), x0 = CX - 9, y0 = 13, P = (u, v, c) => g.set(x0 + u, y0 + v, c), hair = () => true, mood = o.mood || '';
    const long = HANG[st] ? HANG[st][0] : 0, lid = a.hat === 'cap' || a.hat === 'beanie', tuft = lid ? [] : TUFT[st] || [], topB = !lid && st === 'half' ? 'bun' : st;
    const bunsAt = (put, l) => l.forEach(([u, v]) => [[2, 4], [1, 5], [0, 6], [0, 6], [0, 6], [1, 5]].forEach(([p, q], j) => { for (let i = p; i < q; i++) put(u - 3 + i, v - 3 + j, j === 1 && i < 4 ? t.hL : j === 2 && i === 1 ? t.hL : i === 5 || j === 5 ? t.hD : j === 3 && i > 2 ? t.hD : t.hr); }));
    const back = new Grid(W, H), B = (u, v, c) => back.set(x0 + u, y0 + v, c);
    const cap = st === 'buzz' ? CAP.map((n, i) => (i === 0 ? 3 : i === 1 ? 5 : n - (i < 5 ? 1 : 0))) : CAP;
    if (view === 'front') {
      /* hair behind the head */
      if (long) { for (let v = 6; v <= long; v++) { const w = st === 'bob' ? (v > 14 ? 9 : 10) : st === 'wolf' && v > 13 ? 9 - (v % 2) : RIPPLE[st] ? 10 + (Math.floor(v / 3) % 2) - (v > 19 ? 1 : 0) : v > 19 ? 9 : 10; for (let i = -w; i < w; i++) B(9 + i, v, v % 5 === 4 && (i + 20) % 3 === 0 ? t.hr : t.hD); } for (let v = 8; v < long; v++) [0, 17].forEach(u => { B(u, v, t.hr); if (v % 4 < 2) B(u ? 18 : -1, v, t.hM); }); if (st === 'locs') for (let v = 6; v <= long; v++) for (let u = -2; u < 20; u++) if (back.get(x0 + u, y0 + v)) B(u, v, (u + 30) % 3 === 2 ? INK : (v + u) % 4 === 0 ? t.hM : t.hr); }
      if (st === 'pony') { [[17, 3, 3], [18, 4, 4], [18, 5, 5], [19, 6, 4], [19, 7, 4], [19, 8, 4], [19, 9, 4], [19, 10, 4], [19, 11, 4], [19, 12, 3], [19, 13, 3], [19, 14, 2], [19, 15, 1]].forEach(([u, v, n]) => { for (let i = 0; i < n; i++) B(u + i, v, i === n - 1 ? t.hD : i === 1 && v % 3 ? t.hL : t.hr); }); B(17, 4, '#ff5a1f'); B(17, 5, '#ff5a1f'); }
      if (st === 'twin') { TAIL.forEach(([u, v, n]) => { for (let i = 0; i < n; i++) [u + i, 17 - u - i].forEach(k => B(k, v, i === n - 1 ? t.hD : i === 1 && v % 4 ? t.hL : t.hr)); }); [[17, 4], [17, 5], [0, 4], [0, 5]].forEach(p => B(p[0], p[1], TIE)); back.edge(); }
      if (st === 'afro') { back.rows(CX, y0 - 4, AFRO, t.hr); shineHair(back, t, x0, y0 - 4, hair, true); back.edge(); }
      if (st === 'space' && !lid) { bunsAt(B, BUNS); back.edge(); }
      if (topB === 'bun' && !lid) { back.rows(CX, y0 - 5, [2, 3, 4, 4, 4, 4], t.hr); [[7, -4], [8, -4], [6, -3], [10, -3]].forEach(p => B(p[0], p[1], t.hL)); [[9, -2], [10, -2], [11, -2], [7, -1], [8, -1]].forEach(p => B(p[0], p[1], t.hD)); }
      if (long || st === 'pony' || st === 'bun') back.edge();
      /* ears and face */
      if (!long) [0, 17].forEach(u => { g.box(x0 + u, y0 + 10, 1, 4, t.sk); P(u, 12, t.sD); if (a.earring) P(u, 14, '#f4f1e4'); });
      g.rows(CX, y0 + 4, [8, 8, 8, 8, 8, 8, 8, 8, 8, 8, soft ? 7 : 8, 6, 4], t.sk);
      for (let u = 1; u < 17; u++) { P(u, 14, u > 2 && u < 15 ? t.sk : t.sD); } for (let u = 4; u < 14; u++) P(u, 16, g.get(x0 + u, y0 + 16) ? t.sD : null);
      P(3, 15, t.sD); P(14, 15, t.sD); P(15, 13, t.sD); P(16, 13, t.sD); P(16, 12, t.sD);
      /* eyes */
      [[4, 5, -1], [12, 13, 1]].forEach(([l, r, s]) => {
        const inn = s < 0 ? r : l, out = s < 0 ? l : r;
        if (o.blink) { P(l, 12, t.sDD); P(r, 12, t.sDD); return; }
        if (mood === 'happy') { P(inn, 12, INK); P(out, 11, INK); P(inn, 11, INK); P(s < 0 ? l - 1 : r + 1, 12, INK); return; }
        if (soft) { P(l, 10, INK); P(r, 10, INK); P(s < 0 ? l - 1 : r + 1, 10, INK); P(inn, 11, '#ffffff'); P(out, 11, INK); P(inn, 12, mix(t.eye, '#ffffff', .15)); P(out, 12, INK); P(s < 0 ? l - 1 : r + 1, 11, mix(t.sk, '#ffffff', .8)); }
        else { P(l, 10, INK); P(r, 10, INK); P(inn, 11, INK); P(out, 11, mix(t.sk, '#ffffff', .8)); P(inn, 12, mix(t.eye, '#120b0c', .35)); P(out, 12, mix(t.sk, '#ffffff', .8)); }
        if (mood === 'sad') { P(inn, 8, t.brow); P(out, 9, t.brow); } else if (!soft) { P(l, 9, t.brow); P(r, 9, t.brow); P(s < 0 ? l - 1 : r + 1, 9, t.brow); }
      });
      if (soft || mood === 'happy') [[2, 13], [3, 13], [14, 13], [15, 13]].forEach(p => P(p[0], p[1], t.blush));
      if (a.beard) { for (let u = 1; u < 17; u++) for (let v = 12; v < 17; v++) if (g.get(x0 + u, y0 + v) && (v > 13 || u < 3 || u > 14)) P(u, v, v === 16 || (u + v) % 4 === 0 ? t.hM : t.hr); for (let u = 6; u < 12; u++) P(u, 13, t.hr); P(8, 13, t.hD); P(9, 13, t.hD); }
      const lip = a.beard ? '#7d2f2a' : soft ? '#c0453f' : t.sDD;
      if (o.talk) { P(8, 14, '#6d1d1f'); P(9, 14, '#6d1d1f'); P(8, 15, '#c9564c'); P(9, 15, '#c9564c'); } else if (mood === 'happy') { for (let u = 7; u < 11; u++) P(u, 14, '#6d1d1f'); P(8, 15, '#ffffff'); P(9, 15, '#ffffff'); } else if (mood === 'sad') { P(8, 14, lip); P(9, 14, lip); P(7, 15, lip); P(10, 15, lip); } else { P(8, 15, lip); P(9, 15, lip); }
      if (a.glasses) { const G = '#1b1d26'; [[3, 6], [11, 14]].forEach(([l, r]) => { for (let u = l; u <= r; u++) { P(u, 9, G); P(u, 13, G); } for (let v = 10; v < 13; v++) { P(l, v, G); P(r, v, G); } if (!o.blink && mood !== 'happy') P(l + 1, 10, '#dff1ff'); }); [7, 8, 9, 10].forEach(u => P(u, 11, G)); P(1, 11, G); P(2, 11, G); P(15, 11, G); P(16, 11, G); }
      /* hair in front, with the shadow it throws */
      const f = FR[st]; f.forEach((n, u) => { if (u > 0 && u < 17 && st !== 'buzz') { const s = g.get(x0 + u, y0 + n + 1); if (s === t.sk) P(u, n + 1, t.sD); } });
      cap.forEach((w, v) => { for (let i = -w; i < w; i++) if (v <= f[9 + i]) P(9 + i, v, t.hr); });
      tuft.forEach(p => P(p[0], p[1], t.hr));
      if (st === 'buzz') { for (let v = 0; v < 9; v++) for (let u = 0; u < 18; u++) if (g.get(x0 + u, y0 + v) === t.hr && (u + v) % 2 === 0 && hash(u, v) > .5) P(u, v, v < 4 ? t.hM : t.hD); } else shineHair(g, t, x0, y0, hair, SHADE[st]);
      if (st === 'side' || st === 'messy') [[4, 1], [4, 2], [5, 3]].forEach(p => P(p[0] + (st === 'messy' ? 5 : 0), p[1] + 1, t.hD));
      if (st === 'long' || st === 'wavy') [[8, 0], [8, 1], [8, 2], [8, 3]].forEach(p => P(p[0] - (st === 'wavy' ? 1 : 0), p[1], t.hD));
      if (st === 'crop') [[4, 0], [7, 0], [11, 0], [14, 1]].forEach(p => P(p[0], p[1], t.hL));
    } else if (view === 'side') {
      const len = HANG[st] ? HANG[st][1] : 0;
      if (len) { for (let v = 6; v <= len; v++) for (let u = (RIPPLE[st] ? Math.floor(v / 3) % 2 : 0) - 1; u < (v < 16 ? 11 : 8); u++) B(u, v, u % 4 === 2 && v % 5 < 3 ? t.hr : t.hD); for (let v = 8; v < len; v++) { B(0, v, t.hr); if (v % 4 < 2) B(1, v, t.hM); } if (st === 'locs') for (let v = 6; v <= len; v++) for (let u = -2; u < 12; u++) if (back.get(x0 + u, y0 + v)) B(u, v, (u + 30) % 3 === 2 ? INK : (v + u) % 4 === 0 ? t.hM : t.hr); }
      if (st === 'pony') { [[-3, 3, 4], [-4, 4, 5], [-5, 5, 5], [-5, 6, 5], [-6, 7, 5], [-6, 8, 5], [-6, 9, 4], [-6, 10, 4], [-6, 11, 4], [-6, 12, 3], [-5, 13, 2], [-5, 14, 1]].forEach(([u, v, n]) => { for (let i = 0; i < n; i++) B(u + i, v, i === 0 ? t.hD : i === 2 && v % 3 ? t.hL : t.hr); }); B(0, 4, '#ff5a1f'); B(0, 5, '#ff5a1f'); }
      if (st === 'afro') { back.rows(CX, y0 - 4, AFRO, t.hr); shineHair(back, t, x0, y0 - 4, hair, true); back.edge(); }
      if (st === 'twin') { TAIL.forEach(([u, v, n]) => { for (let i = 0; i < n; i++) B(15 - u - i + 1, v + 1, i === n - 1 ? t.hD : i === 1 && v % 4 ? t.hL : t.hr); }); B(0, 5, TIE); B(0, 6, TIE); back.edge(); }
      if (st === 'space' && !lid) { bunsAt(B, [[6, -2]]); back.edge(); }
      if (topB === 'bun' && !lid) { for (let v = 0; v < 6; v++) { const n = [4, 6, 6, 6, 6, 4][v]; for (let i = 0; i < n; i++) B(-1 + i + (n === 4 ? 1 : 0), v - 5, (i + v) % 4 === 1 ? t.hL : t.hr); } }
      if (len || st === 'pony' || st === 'bun') back.edge();
      /* profile: the face is on the right */
      for (let v = 4; v < 17; v++) { const r = v < 12 ? 16 : v < 14 ? 16 : v === 14 ? 16 : v === 15 ? 15 : 12, l = len || st === 'afro' ? (v < 14 ? 6 : 8) : v < 12 ? 2 : v < 14 ? 4 : v === 14 ? 7 : v === 15 ? 8 : 9; for (let u = l; u <= r; u++) P(u, v, v === 16 || u === l ? t.sD : t.sk); }
      P(17, 12, t.sk); P(17, 13, t.sD);
      if (o.blink) { P(13, 12, t.sDD); P(14, 12, t.sDD); } else if (mood === 'happy') { P(13, 12, INK); P(14, 11, INK); P(15, 12, INK); }
      else if (soft) { P(13, 10, INK); P(14, 10, INK); P(12, 10, INK); P(14, 11, '#ffffff'); P(13, 11, INK); P(14, 12, mix(t.eye, '#ffffff', .15)); P(13, 12, INK); P(15, 11, mix(t.sk, '#ffffff', .7)); }
      else { P(13, 9, t.brow); P(14, 9, t.brow); P(15, 9, t.brow); P(13, 10, INK); P(14, 10, INK); P(14, 11, INK); P(13, 11, mix(t.sk, '#ffffff', .8)); P(14, 12, mix(t.eye, '#120b0c', .35)); P(13, 12, mix(t.sk, '#ffffff', .8)); }
      if (soft || mood === 'happy') { P(11, 13, t.blush); P(12, 13, t.blush); }
      if (a.beard) { for (let u = 7; u < 17; u++) for (let v = 12; v < 17; v++) if (g.get(x0 + u, y0 + v) && (v > 13 || u < 10)) P(u, v, v === 16 || (u + v) % 4 === 0 ? t.hM : t.hr); P(15, 13, t.hr); P(16, 13, t.hr); }
      if (o.talk) { P(15, 14, '#6d1d1f'); P(16, 14, '#6d1d1f'); P(15, 15, '#c9564c'); } else { P(15, 14, mood === 'happy' ? '#6d1d1f' : soft ? '#c0453f' : t.sDD); P(mood === 'sad' ? 14 : 16, mood === 'sad' ? 15 : 14, soft ? '#c0453f' : t.sDD); }
      if (a.glasses) { const G = '#1b1d26'; for (let u = 12; u <= 15; u++) { P(u, 9, G); P(u, 13, G); } for (let v = 10; v < 13; v++) { P(12, v, G); P(16, v, G); } P(8, 10, G); P(9, 10, G); P(10, 10, G); P(11, 10, G); }
      /* hair from the side: full at the back, short over the brow */
      const low = { twin: 11, afro: 11, buzz: 9, crop: 10, short: 11, side: 11, swept: 11, curtain: 13, quiff: 10, slick: 10, pixie: 11, braid: 12, space: 11, messy: 12, curly: 12, bun: 10, pony: 9 }[st] || 14, fr = st === 'buzz' ? 5 : { crop: 6, afro: 6, bun: 6, long: 7, wavy: 7, bob: 9, pony: 8, side: 7, swept: 5, curtain: 6, quiff: 5, slick: 4, wolf: 8, locs: 7, pixie: 7, hime: 9, glam: 7, braid: 7, half: 7 }[st] || 8;
      cap.forEach((w, v) => { for (let i = -w; i < w; i++) { const u = 9 + i; if (st === 'buzz' && u < 1) continue; const end = u < 7 ? low + (u < 2 ? -1 : 0) : u < 9 ? Math.max(fr, low - 1) : u < 11 ? fr + (st === 'buzz' ? 0 : 2) : u > 15 ? fr + (st === 'side' || st === 'messy' ? 1 : -1) : fr - (u % 3 === 0 && st !== 'bob' ? 1 : 0); if (v <= end) P(u, v, t.hr); } });
      if (['messy', 'curly', 'crop', 'swept', 'quiff', 'slick', 'wolf', 'locs', 'pixie', 'glam', 'curtain'].includes(st)) tuft.filter(p => p[1] < 7).forEach(p => P(p[0], p[1], t.hr));
      if (st === 'messy') { P(-1, 11, t.hr); P(0, 12, t.hr); }
      if (!len) { P(8, 11, t.sk); P(9, 11, t.sk); P(8, 12, t.sD); P(9, 12, t.sk); P(8, 13, t.sD); if (a.earring) P(8, 14, '#f4f1e4'); }
      if (st === 'buzz') { for (let v = 0; v < 9; v++) for (let u = 0; u < 18; u++) if (g.get(x0 + u, y0 + v) === t.hr && hash(u, v) > .72) P(u, v, v < 4 ? t.hM : t.hD); } else shineHair(g, t, x0, y0, hair, SHADE[st]);
      for (let u = 11; u < 17; u++) { let v = 5; while (v < 11 && g.get(x0 + u, y0 + v) !== t.sk) v++; if (v < 10 && st !== 'buzz') P(u, v, t.sD); }
    } else {
      /* from behind */
      const low = HANG[st] ? HANG[st][2] : { curtain: 14, quiff: 12, slick: 12, pixie: 14, braid: 13, space: 13, twin: 13, afro: 12, messy: 14, curly: 14, short: 13, side: 13, swept: 13, crop: 12, buzz: 11, bun: 13, pony: 13 }[st];
      if (!long) [0, 17].forEach(u => { g.box(x0 + u, y0 + 10, 1, 4, t.sk); P(u, 12, t.sD); });
      g.rows(CX, y0 + 9, [8, 8, 8, 8, 8, 7, 6, 4], t.sD);
      for (let v = 0; v <= low; v++) { const w = v < 17 ? (long && v > 5 ? 10 : v > 11 && !long ? 9 - (v - 11) : cap[v]) : RIPPLE[st] ? 9 + (Math.floor(v / 3) % 2) : st === 'wolf' ? 7 - (v % 2) : v > 20 ? 8 : 9; for (let i = -w; i < w; i++) P(9 + i, v, t.hr); }
      tuft.forEach(p => P(p[0], p[1], t.hr));
      if (st === 'messy') [[3, 15], [7, 15], [8, 15], [13, 15]].forEach(p => P(p[0], p[1], t.hr));
      if (st === 'buzz') { for (let v = 0; v < 12; v++) for (let u = 0; u < 18; u++) if (g.get(x0 + u, y0 + v) === t.hr && hash(u, v) > .7) P(u, v, v < 4 ? t.hM : t.hD); } else shineHair(g, t, x0, y0, hair, SHADE[st]);
      if (long) for (let v = 8; v < low; v++) for (let u = 0; u < 18; u++) if (g.get(x0 + u, y0 + v) === t.hr && (u * 7 + (v >> 2)) % 6 === 0) P(u, v, t.hD);
      if (topB === 'bun' && !lid) { const b = new Grid(W, H).rows(CX, y0 - 4, [2, 4, 5, 5, 5, 5, 4], t.hr); [[6, -2], [7, -3], [8, -3], [11, -1]].forEach(p => b.set(x0 + p[0], y0 + p[1], t.hL)); [[9, 0], [10, 0], [11, 0], [7, 1], [8, 1]].forEach(p => b.set(x0 + p[0], y0 + p[1], t.hD)); g.edge(); g.over(b.edge()); }
      if (st === 'pony') { const b = new Grid(W, H); b.rows(CX, y0 + 3, [2, 2], '#ff5a1f'); b.rows(CX, y0 + 5, [2, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 2, 2, 1], t.hr); for (let v = 6; v < 19; v++) { b.set(x0 + 7, y0 + v, v % 4 ? t.hL : t.hr); b.set(x0 + 10, y0 + v, t.hD); } g.edge(); g.over(b.edge()); }
    }
    if (view === 'back' && st === 'space' && !lid) { const b = new Grid(W, H); bunsAt((u, v, c) => b.set(x0 + u, y0 + v, c), BUNS); if (!g.edged) g.edge(); g.over(b.edge()); }
    if (st === 'braid') { const b = new Grid(W, H); plait((u, v, c) => b.set(x0 + u, y0 + v, c), view === 'front' ? 15 : view === 'side' ? 3 : 7, view === 'back' ? 12 : 13, 9, t); if (!g.edged) g.edge(); if (view === 'front') back.edged = true; g.over(b.edge()); }
    if (view === 'back' && st === 'afro') { const b = new Grid(W, H).rows(CX, y0 - 4, AFRO, t.hr); shineHair(b, t, x0, y0 - 4, hair, true); g.edge(); g.over(b); }
    if (view === 'back' && st === 'twin') { const b = new Grid(W, H); TAIL.forEach(([u, v, n]) => { for (let i = 0; i < n; i++) [u + i - 1, 18 - u - i].forEach(k => b.set(x0 + k, y0 + v, i === n - 1 ? t.hD : i === 1 && v % 4 ? t.hL : t.hr)); }); [[16, 4], [16, 5], [1, 4], [1, 5]].forEach(p => b.set(x0 + p[0], y0 + p[1], TIE)); g.edge(); g.over(b.edge()); }
    if (a.hat) hatOn(g, a.hat, view, t, x0, y0, st);
    if (!g.edged) g.edge();
    return { back, g };
  }

  function hatOn(g, hat, view, t, x0, y0, st) {
    const l = new Grid(W, H), P = (u, v, c) => l.set(x0 + u, y0 + v, c), side = view === 'side', back = view === 'back', up = st === 'afro' ? -3 : 0, span = (v, a, b, c) => { for (let u = a; u <= b; u++) P(u, v, c); };
    if (hat === 'crown') { [[5, -4], [8, -5], [9, -5], [12, -4], [5, -3], [6, -3], [8, -4], [9, -4], [11, -3], [12, -3], [8, -3], [9, -3]].forEach(p => P(p[0], p[1] + up, GOLD)); span(-2 + up, 5, 12, GOLD); span(-1 + up, 5, 12, GOLD); span(up, 5, 12, GOLDD); if (!back) { P(8, -2 + up, GEM); P(9, -2 + up, GEM); P(8, -1 + up, GEM); P(9, -1 + up, mix(GEM, '#ffffff', .4)); } P(6, -1 + up, '#ffe49a'); P(12, -1 + up, GOLDD); if (!g.edged) g.edge(); g.over(l.edge()); return; }
    if (hat === 'cap' || hat === 'beanie') {
      const c = hat === 'cap' ? '#d9532c' : '#3f6fa0', d = mix(c, '#07050c', .35), h = mix(c, '#ffffff', .28), top = hat === 'cap' ? -1 : -2;
      [5, 7, 8, 9, 9, 9, 9].forEach((w, i) => { for (let k = -w; k < w; k++) P(9 + k, top + i, k > w - 3 ? d : i === 1 && k > -5 && k < 0 ? h : c); });
      if (hat === 'beanie') { span(4, 0, 17, h); span(5, 0, 17, h); for (let u = 1; u < 18; u += 3) { P(u, 4, c); P(u, 5, c); } span(6, 0, 17, d); l.rows(CX, y0 - 5, [1, 2, 2], '#f8f3e8'); }
      else if (side) { span(5, 0, 17, d); span(5, 13, 21, c); span(6, 13, 21, d); } else if (back) { span(6, 0, 17, d); span(5, 6, 11, t.hr); } else { span(5, 1, 16, h); span(6, 1, 16, c); span(7, 2, 15, d); [[8, 1], [9, 1], [8, 2], [9, 2], [7, 2], [10, 2]].forEach(p => P(p[0], p[1], '#f8f3e8')); }
      if (!g.edged) g.edge(); g.over(l.edge()); return;
    }
    if (hat === 'headphones') { const c = '#ff5a1f', k = '#2b2f3a', m = '#565d6e'; if (side) { for (let v = -1 + up; v < 9; v++) { P(8, v, k); P(9, v, m); } l.box(x0 + 7, y0 + 9, 4, 5, k); l.box(x0 + 8, y0 + 10, 2, 3, c); } else { span(-2 + up, 5, 12, k); span(-1 + up, 3, 14, m); [[2, 0], [1, 1], [0, 2], [0, 3], [-1, 4], [-1, 5], [-1, 6], [-1, 7], [-1, 8]].forEach(([u, v]) => { P(u, v + up * (v < 3 ? 1 : 0), k); P(17 - u, v + up * (v < 3 ? 1 : 0), k); }); [-2, 17].forEach(u => { l.box(x0 + u, y0 + 9, 3, 5, k); l.box(x0 + u + (u < 0 ? 0 : 2), y0 + 10, 1, 3, c); }); } if (!g.edged) g.edge(); g.over(l.edge()); return; }
    if (hat === 'bow') { const c = '#e2486b', d = '#a82a4d', h = '#f58aa4', b = side ? 3 : 11; [[0, -2], [1, -2], [5, -2], [6, -2], [0, -1], [1, -1], [2, -1], [4, -1], [5, -1], [6, -1], [0, 0], [1, 0], [2, 0], [4, 0], [5, 0], [6, 0], [0, 1], [1, 1], [5, 1], [6, 1]].forEach(p => P(b + p[0], p[1] + up + 1, p[1] === -2 ? h : p[1] === 1 ? d : c)); P(b + 3, up, d); P(b + 3, up + 1, d); P(b + 3, up + 2, d); if (!g.edged) g.edge(); g.over(l.edge()); return; }
    if (hat === 'cat') { [[side ? 4 : 2, 1], [side ? 10 : 15, -1]].forEach(([u, s]) => { [[0, -4], [0, -3], [1, -3], [0, -2], [1, -2], [2, -2], [0, -1], [1, -1], [2, -1], [3, -1], [0, 0], [1, 0], [2, 0], [3, 0]].forEach(p => P(u + p[0] * s, p[1] + up, t.hr)); if (!back) [[1, -1], [1, -2], [1, 0], [2, 0]].forEach(p => P(u + p[0] * s, p[1] + up, '#f2a0ac')); }); if (!g.edged) g.edge(); g.over(l.edge()); for (let u = 3; u < 15; u++) if (g.get(x0 + u, y0 + 1 + up) === INK) g.set(x0 + u, y0 + 1 + up, t.hr); return; }
    if (hat === 'flower') { const u = side ? 9 : back ? 3 : 14, v = 3; [[0, -1], [-1, 0], [1, 0], [0, 1]].forEach(p => { P(u + p[0], v + p[1], '#ffd9e4'); }); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(p => P(u + p[0], v + p[1], '#f07f9f')); P(u, v, GOLD); g.over(l); return; }
    if (hat === 'band') { for (let u = -1; u < 19; u++) for (let v = 3; v < 5; v++) { const y = v + (Math.abs(u - 8.5) < 5 ? -1 : 0); if (g.get(x0 + u, y0 + y)) g.set(x0 + u, y0 + y, v === 4 ? '#b8352c' : '#e5533d'); } }
  }

  const heads = new Map();
  const lookKey = a => [a.style, a.skin, a.hair, a.shirt, a.glasses ? 1 : 0, a.beard ? 1 : 0, a.earring ? 1 : 0, a.age ? 1 : 0, a.soft, a.eye, a.outfit, a.trousers, a.hat].join('|');
  function headOf(a, view, o) { const k = lookKey(a) + view + (o.mood || '') + (o.blink ? 'b' : '') + (o.talk ? 't' : ''); let h = heads.get(k); if (!h) { if (heads.size > 300) heads.clear(); heads.set(k, h = head(a, view, o)); } return h; }

  /* A whole figure. q holds whole numbers only: hand places, steps and head offsets, all in squares. */
  function figure(a, q) {
    const g = new Grid(W, H), t = tones(a), side = q.side, up = q.up, soft = isSoft(a), fit = outfit(a), tr = fit === 'dress' ? t.sk : fit === 'overalls' ? t.sh : a.trousers || (fit === 'vest' ? t.sh : fit === 'tee' ? '#3f5f8a' : lum(t.sh) < 62 ? '#4b5060' : '#2c3040'), trD = mix(tr, '#07050c', .35), sport = fit === 'tee' || fit === 'hoodie' || fit === 'overalls', shoe = sport ? '#e9e4d8' : fit === 'dress' ? '#a83244' : fit === 'vest' ? '#5e3a22' : '#241a18', shoeL = sport ? TIE : fit === 'dress' ? '#e2778a' : fit === 'vest' ? '#8d5c38' : '#6a4a3a', bare = fit === 'tee' || fit === 'gown' || fit === 'overalls', slv = fit === 'overalls' ? WHITE : t.sh;
    const drop = q.sit ? 3 : 0, hip = 39 + drop, top = 30 + drop + q.bob, layer = fn => { const l = new Grid(W, H); fn(l); g.over(l.edge()); };
    const hd = headOf(a, up ? 'back' : side ? 'side' : 'front', q), hx = q.hx, hy = drop + q.bob + q.hy;
    const flipH = l => (side < 0 ? l.flip() : l);
    if (!up) g.over(flipH(hd.back), hx, hy);
    /* legs */
    if (q.sit) { if (!up) layer(l => { [CX - 5, CX + 1].forEach(x => { l.box(x, hip - 1, 4, 3, tr); l.box(x, hip + 1, 4, 1, trD); l.box(x, hip + 2, 4, 3, trD); l.box(x, FOOT - 1, 4, 2, shoe); l.set(x + 1, FOOT - 1, shoeL); }); }); }
    else if (side) [[-q.step, q.liftA, trD], [q.step, q.liftB, tr]].forEach(([s, lift, col]) => layer(l => { const fx = CX - 2 + s, fy = FOOT - 1 - lift; for (let y = hip - 1; y < fy; y++) { const k = (y - hip + 1) / Math.max(1, fy - hip + 1); l.box(Math.round(CX - 2 + (fx - CX + 2) * k), y, 4, 1, col); } l.box(fx - (side < 0 ? 1 : 0), fy, 5, 2, shoe); l.set(fx + (side < 0 ? 0 : 3), fy, shoeL); }));
    else [[CX - 4, q.liftA], [CX + 1, q.liftB]].forEach(([x, lift]) => layer(l => { l.box(x, hip - 1, 3, FOOT - hip - lift, tr); l.box(x + (x < CX ? 2 : 0), hip, 1, Math.max(1, FOOT - hip - 1 - lift), trD); l.box(x - (x < CX ? 1 : 0), FOOT - 1 - lift, 4, 2, shoe); l.set(x + (x < CX ? 0 : 2), FOOT - 1 - lift, shoeL); }));
    /* skirts */
    if (fit === 'dress' && !(q.sit && up)) layer(l => { l.rows(CX + (side && !q.sit ? Math.sign(q.step) * side : 0), hip - 2, q.sit ? [5, 6, 6] : [5, 6, 6, 7, 7], t.sh); for (let y = hip - 1; y < hip + 3; y++) { l.get(CX - 3, y) && l.set(CX - 3, y, t.cL); l.get(CX + 2, y) && l.set(CX + 2, y, t.cD); l.get(CX + 5, y) && l.set(CX + 5, y, t.cD); } });
    if (fit === 'gown') layer(l => { const n = FOOT + 1 - (hip - 2), sw = side ? Math.sign(q.step) : q.liftA ? -1 : q.liftB ? 1 : 0; for (let i = 0; i < n; i++) { const w = Math.round(5 + (side ? 4 : 5.4) * Math.sqrt(i / (n - 1))), y = hip - 2 + i, o = i > n * .55 ? sw : 0; for (let k = -w; k < w; k++) { const f = k / w; l.set(CX + k + o, y, f > .68 ? mix(t.sh, '#0a0812', .42) : f > .42 || (f < -.3 && f > -.5) ? t.cD : f < -.55 && f > -.8 || (f > -.12 && f < .2 && i > 2) ? t.cL : t.sh); } if (i === n - 3) for (let k = -w; k < w; k++) if (Math.abs(k) > w * .55) l.set(CX + k + o, y, GOLD); if (i === n - 2) for (let k = -w; k < w; k++) if (Math.abs(k) <= w * .6) l.set(CX + k + o, y, GOLD); } });
    /* arms: a sleeve and a hand */
    const arm = (x0, y0, hX, hY, dark) => layer(l => { const c = dark ? mix(slv, '#07050c', .28) : slv, mx = x0 + (hX - x0) * .45, my = y0 + (hY - y0) * .45; if (bare) l.line(x0, y0, hX, hY, dark ? t.sD : t.sk, 2); l.line(x0, y0, bare ? mx : hX, bare ? my : hY, c, 2); if (!dark) l.line(x0, y0, bare ? mx : hX, bare ? my : hY, fit === 'overalls' ? '#ffffff' : t.cL, 1); if (fit === 'gown') { l.box(x0 - (x0 < CX - 2 ? 1 : 0), y0 - 1, 3, 3, c); l.set(x0, y0 - 1, t.cL); l.line(mx, my, mx + 1, my, GOLD); } l.box(hX, hY, 2, 2, t.sk); l.set(hX + 1, hY + 1, t.sD); });
    const sA = side ? CX - 1 : CX - 7, sB = side ? CX - 1 : CX + 5;
    const armA = () => arm(sA, top + 2, CX - 1 + q.ax, top + q.ay, side !== 0), armB = () => arm(sB, top + 2, CX - 1 + q.bx, top + q.by, false);
    if (side) armA(); else if (up) { armA(); armB(); }
    /* body */
    layer(l => {
      const w = side ? 4 : 5, h = hip - top; l.rows(CX, top, [w - 1, ...Array(h - 1).fill(w)], t.sh);
      l.box(CX + (side < 0 ? -w : w - (side ? 2 : 2)), top + 1, side ? 2 : 2, h - 1, t.cD); if (!side) l.box(CX - w, top + 1, 1, h - 2, t.cL);
      if (fit === 'dress' || fit === 'gown') { l.box(CX - w, hip - 2, w * 2, 1, fit === 'gown' ? t.cD : mix(t.sh, '#0a0812', .5)); } else if (fit !== 'hoodie' && fit !== 'overalls' && fit !== 'tee') { l.box(CX - w, hip - 1, w * 2, 1, INK); if (!up) l.set(CX + (side > 0 ? 2 : side < 0 ? -3 : 0), hip - 1, '#e2b858'); } else { l.box(CX - w, hip - 1, w * 2, 1, t.cD); }
      const f = CX + side * 2;
      if (fit === 'tee') { for (let y = top + 2; y < hip - 1; y += 2) for (let x = CX - w; x < CX + w; x++) l.set(x, y, x > CX + w - 3 ? '#cfc8ba' : WHITE); if (!up) { l.box(f - 2, top, 4, 1, t.sk); l.box(f - 1, top + 1, 2, 1, t.sD); } }
      else if (fit === 'overalls') { l.box(CX - w, top, w * 2, 3, WHITE); if (up) { l.box(CX - 3, top, 1, 3, t.sh); l.box(CX + 2, top, 1, 3, t.sh); l.box(CX - 2, top + 3, 4, 1, t.sh); } else { l.box(f - 2, top, 4, 1, t.sk); [f - 3, f + 2].forEach(x => { l.box(x, top, 1, 3, t.sh); l.set(x, top + 2, GOLD); }); l.box(f - 2, top + 2, 4, 1, t.sh); l.box(f - 2, top + 4, 4, 2, t.cD); } }
      else if (fit === 'gown') { l.box(CX - 4, top, 8, 1, up ? t.sD : t.sk); if (!up) { l.box(f - 2, top + 1, 4, 1, t.sk); l.set(f - 3, top + 1, GOLD); l.set(f + 2, top + 1, GOLD); l.box(f - 2, top + 2, 4, 1, GOLD); l.box(f - 1, top + 2, 2, 2, GEM); l.set(f - 1, top + 2, '#8fc6ff'); l.box(f - 1, top + 4, 2, 1, GOLDD); } else l.box(CX - 4, top + 1, 8, 1, GOLD); }
      else if (fit === 'cardigan' && !up) { l.box(f - 2, top, 4, h - 1, WHITE); l.box(f - 1, top, 2, 1, t.sk); l.box(f - 2, top + 2, 1, h - 3, t.cL); l.box(f + 1, top + 2, 1, h - 3, t.cL); [top + 3, top + 5].forEach(y => l.set(f + 1, y, GOLD)); }
      else if (fit === 'dress' && !up) { l.box(f - 3, top, 6, 1, WHITE); l.box(f - 1, top, 2, 1, t.sk); l.set(f - 3, top + 1, WHITE); l.set(f - 2, top + 1, WHITE); l.set(f + 1, top + 1, WHITE); l.set(f + 2, top + 1, WHITE); l.box(f - 1, top + 1, 2, 1, TIE); l.set(f - 1, top + 3, t.cL); l.set(f - 1, top + 5, t.cL); }
      else if (fit === 'vest' && !up) { const vs = mix(t.sh, t.cL, .55); l.box(f - 3, top, 6, 2, SKY); l.box(f - 1, top, 2, 2, t.sk); l.set(f, top + 1, t.sD); l.box(f - 2, top + 2, 4, 1, SKY); l.box(f - 1, top + 3, 2, 1, SKYD); l.set(f - 3, top + 1, SKYD); l.set(f + 2, top + 1, SKYD); l.box(f - 2, top + 4, 4, h - 5, vs); l.set(f - 2, top + 3, vs); l.set(f + 1, top + 3, vs); [f - 3, f + 2].forEach(x => l.box(x, top + 2, 1, h - 3, INK)); l.set(f, top + 5, '#c9ced9'); l.set(f, top + 7, '#c9ced9'); }
      else if (up) { l.box(CX - 3, top, 6, 1, fit === 'hoodie' ? t.cL : '#f6f1e6'); if (fit === 'hoodie') { l.rows(CX, top, [4, 4, 3, 2], t.cD); l.rows(CX, top, [3, 3, 2], t.cL); } else l.box(CX, top + 3, 1, h - 5, t.cD); }
      else if (fit === 'hoodie') { l.box(f - 3, top, 6, 1, t.cL); l.box(f - 2, top, 4, 1, t.sD); l.set(f - 2, top + 1, '#e9e6dd'); l.set(f + 1, top + 1, '#e9e6dd'); l.set(f - 2, top + 2, '#e9e6dd'); l.set(f + 1, top + 2, '#e9e6dd'); l.set(f + 1, top + 3, '#e9e6dd'); if (!side) { l.box(CX - 3, top + 5, 6, 1, t.cD); l.box(CX - 3, top + 6, 1, 1, t.cD); l.box(CX + 2, top + 6, 1, 1, t.cD); } }
      else {
        l.box(f - 3, top, 6, 1, '#f6f1e6'); l.box(f - 1, top, 2, 1, t.sD);
        if (fit === 'suit') { l.box(f - 2, top + 1, 4, 2, '#f6f1e6'); l.box(f - 1, top + 3, 2, 2, '#f6f1e6'); l.set(f - 3, top + 1, t.cL); l.set(f + 2, top + 1, t.cL); l.set(f - 2, top + 3, t.cL); l.set(f + 1, top + 3, t.cL); l.box(f - 1, top + 5, 1, h - 6, t.cD); } else { l.box(f - 2, top + 1, 1, 1, '#f6f1e6'); l.box(f + 1, top + 1, 1, 1, '#f6f1e6'); }
        if (soft) { l.set(f - 2, top + 2, '#ff5a1f'); l.set(f + 1, top + 2, '#ff5a1f'); l.set(f - 1, top + 3, '#ff5a1f'); l.set(f, top + 3, '#ff5a1f'); l.box(f - 1, top + 4, 2, 2, '#ffffff'); l.set(f - 1, top + 4, '#8fc6ee'); }
        else { const c = tieOf(a); l.box(f - 1, top + 1, 2, 4, c); l.set(f, top + 2, mix(c, '#000000', .3)); l.set(f, top + 4, mix(c, '#000000', .3)); if (fit === 'shirt') l.set(f - 1, top + 5, c); }
      }
    });
    g.over(flipH(hd.g), hx, hy);
    if (side) armB(); else if (!up) { armA(); armB(); }
    /* things they hold */
    const bx = CX - 1 + q.bx, by = top + q.by;
    if (q.item === 'file' && !up) layer(l => { const x = CX - 5 + side * 6, y = top + 4; l.box(x, y, 10, 7, '#f0a94a'); l.box(x, y - 1, 4, 1, '#f0a94a'); l.box(x, y + 6, 10, 1, '#b9741d'); l.box(x + 2, y + 2, 6, 3, '#fffaf0'); l.box(x + 3, y + 3, 4, 1, '#8a9199'); });
    if (q.item === 'mug') layer(l => { l.box(bx - 1, by - 2, 4, 4, '#fdf8ee'); l.box(bx - 1, by - 2, 4, 1, '#5a3220'); l.set(bx + 3, by - 1, '#fdf8ee'); l.box(bx - 1, by, 4, 1, '#ff5a1f'); });
    if (q.item === 'paper' && !up) layer(l => { const y = top + 1; l.box(CX - 4, y, 8, 8, '#fffaf0'); [1, 3, 5].forEach(i => l.box(CX - 3, y + i, i === 5 ? 4 : 6, 1, '#a9b0b9')); [CX - 6, CX + 4].forEach(x => l.box(x, y + 4, 2, 2, t.sk)); });
    if (q.item === 'phone') layer(l => { l.box(bx, by - 3, 2, 5, '#23272e'); l.set(bx, by - 2, '#8fd3f4'); });
    if (q.sad && !up) { g.set(CX + 9 * (side || 1) + hx, 13 + 3 + q.sad + hy, '#8fd3f4'); g.set(CX + 9 * (side || 1) + hx, 13 + 4 + q.sad + hy, '#bfe9ff'); }
    return g;
  }

  /* ---------- drawing on the office canvas; every look and pose is made once ---------- */
  const PX = 1.6, UP = 5, cache = new Map();
  function person(c, a, x, ground, p, t, o) {
    const av = a.av, r = v => Math.round(v / PX), d = a.dir, side = d === 'left' ? -1 : d === 'right' ? 1 : 0, walking = a.route.length > 0, s = Math.sin(a.phase), cs = Math.cos(a.phase), fast = a.speed > 5;
    const q = { side, up: d === 'up', sit: !!a.sit, bob: Math.min(1, Math.max(-2, r(p.bob))), hx: r(p.hx) + (Math.abs(p.head) > .06 ? Math.sign(p.head) : 0) + (walking && fast ? side : 0), hy: r(p.hy), ax: r(p.ax), ay: r(p.ay + 2), bx: r(p.bx), by: r(p.by + 2), step: 0, liftA: 0, liftB: 0, mood: o.mood, blink: o.blink && d !== 'up', talk: o.talk && d !== 'up', item: a.carry ? 'file' : { drink: 'mug', read: 'paper', phone: 'phone' }[a.act] || '', sad: a.act === 'sad' ? 1 + Math.floor(t * 3) % 4 : 0 };
    if (walking) { if (side) { q.step = Math.round(s * (fast ? 5 : 4)); q.liftA = Math.max(0, Math.round(-cs * 2)); q.liftB = Math.max(0, Math.round(cs * 2)); } else { q.liftA = Math.max(0, Math.round(s * 3)); q.liftB = Math.max(0, Math.round(-s * 3)); } }
    if (!side) { q.ax = Math.min(q.ax, -1); q.bx = Math.max(q.bx, 1); if (!a.act && !a.sit && !a.carry) { q.ax = -6; q.bx = 6; } }
    const k = lookKey(av) + Object.values(q).join(); let cv = cache.get(k);
    if (!cv) { if (cache.size > 420) cache.clear(); cache.set(k, cv = figure(av, q).canvas(UP)); }
    c.drawImage(cv, x - CX * PX, ground - (FOOT + 1) * PX, W * PX, H * PX);
  }

  /* ================= Portraits ================= */
  const N = 48, PC = 24;
  /* fringe for the 28 columns x = 10..37 */
  const PF = {
    messy: [27, 27, 26, 24, 22, 23, 21, 22, 20, 21, 22, 19, 16, 13, 11, 10, 11, 13, 15, 17, 19, 20, 19, 21, 23, 25, 27, 28],
    short: [25, 24, 22, 20, 18, 17, 18, 19, 17, 16, 17, 18, 16, 15, 16, 17, 18, 16, 17, 18, 17, 16, 17, 18, 20, 22, 24, 25],
    swept: [27, 26, 24, 21, 18, 16, 14, 13, 13, 12, 12, 11, 12, 11, 11, 10, 11, 12, 13, 15, 16, 18, 20, 22, 23, 25, 26, 27],
    side: [25, 24, 21, 18, 15, 13, 11, 10, 11, 13, 14, 15, 16, 16, 17, 17, 18, 18, 18, 19, 19, 19, 19, 20, 21, 22, 24, 25],
    crop: [23, 21, 19, 17, 15, 14, 15, 13, 14, 15, 13, 14, 12, 14, 13, 15, 13, 14, 15, 13, 14, 15, 14, 15, 17, 19, 21, 23],
    curly: [28, 27, 24, 21, 19, 20, 20, 18, 16, 18, 19, 18, 16, 15, 17, 19, 18, 16, 17, 19, 20, 18, 17, 19, 21, 24, 27, 28],
    buzz: [22, 19, 16, 13, 12, 12, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 13, 16, 19, 22],
    bob: [40, 40, 40, 33, 24, 21, 20, 20, 19, 20, 20, 20, 18, 20, 20, 19, 20, 20, 18, 20, 20, 20, 21, 21, 24, 33, 40, 40],
    long: [42, 42, 40, 34, 27, 23, 20, 18, 16, 14, 12, 10, 8, 9, 11, 13, 15, 17, 18, 19, 21, 22, 23, 24, 28, 34, 41, 42],
    wavy: [41, 41, 38, 31, 25, 21, 18, 15, 12, 10, 8, 10, 12, 14, 15, 17, 18, 19, 19, 20, 21, 21, 22, 24, 28, 34, 40, 41],
    bun: [27, 25, 21, 18, 16, 15, 14, 14, 15, 15, 16, 16, 17, 16, 15, 14, 13, 12, 11, 12, 13, 14, 15, 16, 18, 21, 25, 27],
    pony: [26, 25, 21, 17, 14, 11, 10, 11, 13, 15, 16, 17, 18, 18, 19, 19, 19, 19, 19, 19, 19, 18, 18, 19, 21, 23, 26, 27],
    twin: [28, 27, 25, 22, 19, 19, 20, 20, 19, 20, 20, 18, 16, 15, 17, 20, 20, 19, 20, 20, 20, 19, 18, 20, 22, 25, 27, 28],
    afro: [26, 25, 21, 18, 16, 15, 14, 15, 13, 14, 13, 12, 13, 12, 13, 12, 13, 14, 13, 14, 15, 14, 15, 16, 18, 21, 25, 26],
    curtain: [29, 29, 28, 26, 23, 20, 18, 17, 16, 14, 12, 10, 8, 7, 7, 8, 10, 12, 14, 16, 17, 18, 20, 23, 26, 28, 29, 29],
    quiff: [24, 22, 19, 16, 14, 13, 12, 11, 11, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 12, 12, 13, 13, 14, 16, 19, 22, 24],
    slick: [23, 20, 17, 14, 12, 11, 10, 10, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 11, 12, 14, 17, 20, 23],
    wolf: [33, 33, 31, 26, 23, 21, 22, 20, 21, 18, 20, 17, 15, 18, 20, 19, 21, 18, 20, 22, 20, 21, 22, 23, 26, 31, 33, 33],
    locs: [31, 31, 29, 24, 23, 22, 19, 19, 18, 15, 15, 14, 11, 11, 11, 14, 15, 15, 18, 19, 19, 22, 23, 24, 28, 31, 31, 31],
    pixie: [28, 28, 26, 23, 22, 22, 21, 20, 20, 19, 18, 17, 15, 14, 13, 12, 12, 13, 14, 15, 16, 17, 18, 20, 22, 25, 27, 28],
    hime: [38, 38, 38, 31, 21, 21, 21, 21, 20, 21, 21, 21, 20, 21, 21, 21, 20, 21, 21, 21, 20, 21, 21, 21, 31, 38, 38, 38],
    glam: [42, 42, 40, 34, 27, 22, 17, 13, 9, 8, 9, 11, 13, 15, 16, 17, 18, 19, 20, 20, 21, 22, 23, 26, 30, 36, 42, 42],
    braid: [27, 26, 23, 20, 17, 15, 13, 12, 11, 10, 10, 11, 12, 13, 14, 15, 16, 17, 17, 18, 18, 18, 18, 19, 21, 23, 26, 27],
    half: [41, 41, 38, 30, 23, 20, 18, 17, 15, 13, 11, 13, 15, 16, 17, 17, 17, 17, 17, 16, 16, 17, 18, 20, 23, 30, 40, 41],
    space: [28, 27, 24, 21, 20, 20, 20, 20, 19, 20, 20, 20, 19, 18, 19, 20, 20, 20, 19, 20, 20, 20, 20, 20, 21, 24, 27, 28]
  };
  const PCAP = [5, 8, 10, 11, 12, 12, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 14];
  const PTUFT = {
    messy: [[[12, 8], [8, 7], [13, 13]], [[10, 14], [6, 15], [11, 19]], [[10, 20], [7, 23], [12, 25]], [[17, 4], [15, 1], [23, 4]], [[24, 4], [28, 0], [32, 6]], [[33, 6], [38, 5], [37, 12]], [[37, 12], [42, 14], [37, 18]], [[37, 19], [41, 22], [36, 25]]],
    curtain: [[[13, 8], [17, 3], [23, 2], [24, 6], [25, 2], [31, 3], [35, 8]], [[10, 18], [7, 24], [9, 28], [13, 27]], [[37, 18], [41, 24], [39, 28], [34, 27]]],
    quiff: [[[11, 12], [11, 8], [13, 4], [18, 1], [25, -1], [31, 0], [35, 3], [37, 7], [37, 12]]],
    slick: [[[12, 10], [14, 3], [20, 0], [29, 0], [34, 3], [36, 10]]],
    wolf: [[[12, 8], [9, 7], [13, 13]], [[10, 15], [6, 17], [11, 20]], [[17, 4], [16, 1], [23, 4]], [[24, 4], [29, 1], [32, 6]], [[34, 7], [38, 6], [37, 13]], [[37, 14], [42, 17], [37, 20]], [[10, 25], [5, 30], [12, 31]], [[37, 25], [42, 30], [35, 31]]],
    locs: [[[14, 6], [19, 2], [29, 2], [34, 6]]],
    pixie: [[[14, 6], [20, 2], [30, 1], [36, 7]], [[37, 16], [41, 20], [36, 25]], [[10, 20], [7, 24], [12, 27]]],
    glam: [[[11, 10], [13, 4], [19, 1], [28, 1], [35, 5], [37, 11]]],
    swept: [[[12, 9], [14, 3], [20, 0], [27, -1], [33, 2], [37, 9]], [[10, 12], [7, 11], [9, 16]], [[10, 16], [6, 18], [11, 21]], [[10, 21], [8, 25], [13, 26]], [[36, 7], [41, 9], [38, 14]], [[37, 13], [42, 16], [37, 19]], [[37, 19], [41, 23], [35, 26]]],
    short: [[[16, 5], [19, 1], [26, 4]], [[25, 4], [30, 2], [34, 7]]],
    side: [[[14, 6], [19, 1], [30, 1], [36, 7], [38, 13], [34, 14]]],
    crop: [[[12, 9], [11, 4], [16, 6]], [[15, 6], [16, 1], [21, 5]], [[20, 5], [22, 0], [26, 5]], [[25, 5], [28, 0], [31, 6]], [[30, 6], [35, 3], [35, 10]]],
    curly: []
  };
  const CURL = [[13, 8, 4], [19, 5, 4], [26, 4, 4], [32, 7, 4], [36, 12, 4], [11, 14, 4], [37, 18, 4], [10, 20, 4], [37, 23, 3], [11, 25, 3]];
  /* clothes other than the shirt, suit and hoodie */
  function portraitWear(g, layer, fit, t, soft, C) {
    const P = (x, y, c) => g.set(x, y, c), body = (x, y) => { const c = g.get(x, y); return c === t.sh || c === t.cD || c === t.cL; };
    if (fit === 'vest') {
      layer(l => { l.poly([[19, 38], [29, 38], [25, 46], [23, 46]], t.sk); for (let y = 39; y < 42; y++) l.set(27 - (y - 39), y, t.sD); });
      layer(l => { l.poly([[17, 38], [20, 37.5], [24, 46], [22, 48], [15, 43]], SKY); l.set(18, 43, SKYD); l.set(19, 44, SKYD); l.set(20, 45, SKYD); }); layer(l => { l.poly([[31, 38], [28, 37.5], [24, 46], [26, 48], [33, 43]], SKY); l.set(29, 43, SKYD); l.set(28, 44, SKYD); l.set(27, 45, SKYD); });
      const vs = mix(t.sh, t.cL, .55); layer(l => l.poly([[16, 43], [21, 47], [24, 47], [27, 47], [32, 43], [33, 49], [15, 49]], vs)); P(24, 48, INK);
      layer(l => l.poly([[13, 39], [16, 39], [18, 49], [11, 49], [11, 44]], t.cL)); layer(l => l.poly([[35, 39], [32, 39], [30, 49], [37, 49], [37, 44]], t.sh));
    } else if (fit === 'tee') {
      for (let y = 40; y < 48; y++) for (let x = 2; x < 46; x++) if (body(x, y) && (y - 40) % 4 > 1) P(x, y, x > 37 ? '#cfc8ba' : WHITE);
      layer(l => { l.rows(C, 38, [7, 7, 7, 6, 5], t.sh); l.rows(C, 38, [5, 5, 5, 4], t.sk); }); for (let x = 20; x < 28; x++) P(x, 38, t.sD);
    } else if (fit === 'cardigan') {
      layer(l => l.poly([[17, 38], [31, 38], [27, 49], [21, 49]], WHITE)); layer(l => { l.rows(C, 38, [4, 4, 3, 2], t.sk); });
      layer(l => l.poly([[13, 39], [18, 38], [22, 49], [12, 49]], t.cL)); layer(l => l.poly([[35, 39], [30, 38], [26, 49], [36, 49]], t.sh)); P(28, 45, GOLD); P(28, 46, GOLDD); P(20, 39, t.sD); P(27, 39, t.sD);
    } else if (fit === 'overalls') {
      for (let y = 38; y < 48; y++) for (let x = 0; x < 48; x++) if (body(x, y)) P(x, y, x > 38 ? '#cfc8ba' : WHITE);
      layer(l => { l.rows(C, 38, [5, 5, 4, 3], t.sk); }); [[13, 17], [31, 35]].forEach(([a, b]) => layer(l => l.poly([[a, 39], [b, 39], [b + (a < 24 ? 1 : -1), 48], [a + (a < 24 ? 1 : -1), 48]], t.sh)));
      layer(l => { l.box(15, 45, 18, 4, t.sh); l.box(15, 45, 18, 1, t.cL); }); [[15, 45], [16, 45], [15, 46], [16, 46], [31, 45], [32, 45], [31, 46], [32, 46]].forEach(p => P(p[0], p[1], GOLD));
    } else if (fit === 'dress') {
      layer(l => { l.poly([[15, 39], [20, 38], [24, 43], [22, 47], [16, 45], [14, 42]], WHITE); }); layer(l => { l.poly([[33, 39], [28, 38], [24, 43], [26, 47], [32, 45], [34, 42]], WHITE); }); layer(l => l.rows(C, 38, [4, 4, 3, 2], t.sk)); [[31, 44], [30, 45], [21, 45], [20, 45]].forEach(p => P(p[0], p[1], '#cfc8ba'));
      layer(l => { l.poly([[24, 44], [19, 42], [19, 48], [24, 46]], TIE); l.poly([[24, 44], [29, 42], [29, 48], [24, 46]], TIE); l.box(23, 44, 2, 2, '#c43d10'); });
    } else if (fit === 'gown') {
      layer(l => { l.poly([[8, 49], [10, 43], [16, 39.5], [32, 39.5], [38, 43], [40, 49]], t.sk); }); for (let x = 20; x < 28; x++) { P(x, 39, t.sD); } P(18, 43, t.sD); P(19, 43, t.sD); P(29, 43, t.sD); P(28, 43, t.sD); for (let y = 43; y < 48; y++) P(37, y, t.sD);
      [0, 1].forEach(m => layer(l => { const X = x => (m ? 47 - x : x); [[4, 10], [2, 12], [1, 13], [1, 13], [1, 13], [2, 12]].forEach(([a, b], i) => { for (let x = a; x <= b; x++) l.set(X(x), 42 + i, (m ? x < 5 : x > 10) ? t.cD : x > 3 && x < 7 && i < 3 && !m ? t.cL : t.sh); }); }));
      layer(l => { l.poly([[13, 46], [18, 45], [24, 47], [30, 45], [35, 46], [35, 49], [13, 49]], t.sh); for (let x = 13; x < 35; x++) { const y = [46, 46, 45, 45, 45, 45, 46, 46, 46, 47, 47][x < 24 ? x - 13 : 34 - x]; l.set(x, y, GOLD); } }); layer(l => { l.box(22, 44, 4, 4, GEM); l.box(22, 44, 2, 2, '#8fc6ff'); l.box(22, 47, 4, 1, GOLDD); });
    }
  }
  function hatP(g, hat, t, st) {
    const l = new Grid(N, N), P = (x, y, c) => l.set(x, y, c), put = () => g.over(l.edge()), C = PC;
    if (hat === 'crown') { l.poly([[15, 9], [14, 1], [18, 5], [20, 1], [24, 0], [28, 1], [30, 5], [34, 1], [33, 9]], GOLD); l.rows(C, 8, [9, 9], GOLDD); l.box(16, 7, 5, 1, '#ffe49a'); [[14, 2], [19, 2], [33, 2]].forEach(p => P(p[0], p[1], '#ffe49a')); for (let y = 2; y < 8; y++) P(32, y, l.get(32, y) ? GOLDD : null); l.box(22, 4, 4, 4, GEM); l.box(22, 4, 2, 2, '#8fc6ff'); P(25, 7, '#1d5597'); P(18, 7, '#e2486b'); P(29, 7, '#e2486b'); put(); }
    else if (hat === 'cap' || hat === 'beanie') {
      const c = hat === 'cap' ? '#d9532c' : '#3f6fa0', d = mix(c, '#07050c', .34), h = mix(c, '#ffffff', .26);
      l.rows(C, 2, [6, 9, 11, 12, 13, 14, 14, 15, 15, 15, 15, 15], c); for (let y = 3; y < 14; y++) for (let x = 34 - (y < 6 ? 6 - y : 0); x < 40; x++) if (l.get(x, y)) P(x, y, d); for (let y = 4; y < 9; y++) for (let x = 15; x < 19; x++) if (l.get(x, y) && (x + y) % 5) P(x, y, h);
      if (hat === 'cap') { l.rows(C, 13, [15, 16, 16, 15], d); l.rows(C, 13, [14, 14], c); for (let x = 12; x < 22; x++) P(x, 13, h); l.box(21, 6, 6, 5, WHITE); l.box(23, 7, 1, 3, c); l.box(23, 9, 2, 1, c); }
      else { l.rows(C, 11, [15, 15, 15, 15, 15], h); for (let x = 10; x < 39; x += 3) l.box(x, 11, 1, 5, c); l.rows(C, 0, [3, 4, 4, 3], WHITE); P(26, 2, '#cfc8ba'); P(25, 3, '#cfc8ba'); }
      put();
    } else if (hat === 'headphones') { const k = '#2b2f3a', m = '#5d6577'; for (let x = 8; x < 40; x++) { const y = Math.round(1 + Math.pow(Math.abs(x - 23.5) / 16, 3) * 17); l.box(x, y, 1, 3, k); P(x, y, m); } [[7, 0], [36, 1]].forEach(([x, r2]) => { l.box(x, 20, 5, 10, k); l.box(x + (r2 ? 2 : 0), 21, 3, 8, '#ff5a1f'); l.box(x + (r2 ? 2 : 0), 21, 1, 8, r2 ? '#ff8a5c' : '#ffb394'); }); put(); }
    else if (hat === 'bow') { const c = '#e2486b', d = '#a82a4d', h = '#f58aa4'; l.poly([[33, 7], [25, 1], [24, 12], [33, 9]], c); l.poly([[33, 7], [42, 2], [42, 13], [33, 9]], c); l.box(26, 4, 2, 3, h); l.box(39, 4, 2, 3, h); for (let y = 9; y < 13; y++) { l.get(26, y) && P(26, y, d); l.get(27, y) && P(27, y, d); l.get(40, y) && P(40, y, d); } l.box(32, 6, 3, 5, d); P(32, 7, c); put(); }
    else if (hat === 'cat') { [0, 1].forEach(m => { const e = new Grid(N, N), X = x => (m ? 47 - x : x); [[11, 12], [11, 13], [11, 14], [11, 15], [11, 16], [11, 17], [11, 18], [12, 19]].forEach(([a, b], i) => { for (let x = a; x <= b; x++) e.set(X(x), i, t.hr); }); [[12, 3], [12, 4], [13, 4], [12, 5], [13, 5], [14, 5], [13, 6], [14, 6], [15, 6], [14, 7], [15, 7]].forEach(p => e.set(X(p[0]), p[1], '#f2a0ac')); e.edge(); for (let x = 0; x < N; x++) if (e.get(x, 8) === INK) e.set(x, 8, null); g.over(e); }); for (let y = 4; y < 9; y++) for (let x = 13; x < 35; x++) if (g.get(x, y) === INK && y > 6) g.set(x, y, t.hr); }
    else if (hat === 'flower') { [[33, 7], [30, 10], [36, 10], [31, 14], [35, 14]].forEach(([x, y]) => l.box(x - 1, y - 1, 3, 3, '#ffd9e4')); l.box(32, 10, 3, 3, GOLD); [[34, 15], [36, 11], [37, 11], [30, 15]].forEach(p => P(p[0], p[1], '#f07f9f')); P(33, 11, '#ffe49a'); put(); }
    else if (hat === 'band') { for (let x = 8; x < 40; x++) { const y0 = Math.round(10 + Math.pow(Math.abs(x - 23.5) / 14, 2) * 4); for (let y = y0; y < y0 + 4; y++) if (g.get(x, y) && g.get(x, y) !== INK) g.set(x, y, y === y0 || y === y0 + 3 ? '#a82a22' : y === y0 + 1 && x < 24 ? '#ff8a72' : '#e5533d'); } }
  }
  function portrait(a, mood) {
    const g = new Grid(N, N), t = tones(a), st = PF[a.style] ? a.style : 'short', soft = isSoft(a), fit = outfit(a), P = (x, y, c) => g.set(x, y, c), S = (x, y, c) => { g.set(x, y, c); g.set(47 - x, y, c); };
    const long = HANG[st] ? HANG[st][3] : 0, lid = a.hat === 'cap' || a.hat === 'beanie', curly = st === 'curly' || st === 'afro';
    const layer = fn => { const l = new Grid(N, N); fn(l); g.over(l.edge()); return l; };
    /* strands run outwards from the crown; some catch the light and some fall into shade */
    const crown = { messy: [25, 6], side: [16, 7], long: [22, 5], wavy: [20, 5], bun: [28, 5], pony: [16, 6], braid: [20, 5], glam: [18, 5], half: [20, 5], pixie: [27, 6], slick: [24, -6] }[st] || [24, 5];
    const strands = (l, base, from) => {
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (l.get(x, y) !== base) continue;
        const dx = x - crown[0], dy = (y - crown[1]) * .8 + 3, r = Math.hypot(dx, dy), an = Math.atan2(dx, dy) * 9, s = hash(Math.floor(an), from), b = hash(Math.floor(an), from + 3), low = !l.get(x, y + 1) || !l.get(x, y + 2);
        const lit = r > 6 + b * 3 && r < 11 + b * 5;
        if (lit && s > .56) l.set(x, y, s > .8 ? t.hL : t.hM); else if (y > 24 && s > .74 && b > .4) l.set(x, y, t.hM); else if (s < .2 && r > 8 && Math.abs(dx) < dy * 1.5 || low && s < .6) l.set(x, y, t.hD);
      }
    };
    /* twisted ropes, and long soft waves */
    const ropes = l => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (l.get(x, y) === t.hr) { const m = x % 4, k = (y + (x >> 2) * 3) % 6; l.set(x, y, m === 3 ? t.hD : k === 0 && m < 2 ? t.hL : k === 1 && m === 1 ? t.hM : k === 4 && m > 0 ? t.hD : t.hr); } };
    const curls = l => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (l.get(x, y) !== t.hr) continue; const w = y > 16 ? x + 2.2 * Math.sin(y * .42) : x + (y - 8) * .3 * (x < 19 ? 1 : -1), c = ((w * 1.05) % 6 + 6) % 6; if (c < 1) l.set(x, y, t.hD); else if (c > 2 && c < 3.1 && (y * 3 + x) % 17 < 11) l.set(x, y, y < 15 || y % 11 < 4 ? t.hL : t.hM); } };
    /* behind the head */
    if (long) layer(l => { for (let y = 12; y < long; y++) { const w = st === 'bob' ? (y > 36 ? 14 : 16) : st === 'glam' ? [17, 18, 19, 19, 18, 17, 16, 16][Math.floor(y / 1.8) % 8] : st === 'wolf' ? (y > 34 ? 13 - (y % 3) : 15) : st === 'wavy' ? [15, 16, 17, 17, 16, 15][Math.floor(y / 1.6) % 6] : 15 + (y > 26 ? 1 : 0); for (let i = -w; i < w; i++) l.set(PC + i, y, t.hr); } if (st === 'locs') ropes(l); else if (st === 'glam') curls(l); else strands(l, t.hr, 5); for (let y = 24; y < long; y++) for (let x = 13; x < 35; x++) if (l.get(x, y)) l.set(x, y, t.hD); });
    if (st === 'pony') layer(l => { l.poly([[34, 6], [41, 4], [46, 10], [46, 24], [43, 34], [39, 38], [40, 28], [38, 16], [34, 12]], t.hr); for (let y = 8; y < 34; y++) { l.get(42, y) && y % 7 && l.set(42, y, t.hL); l.get(40, y) && l.set(40, y, t.hD); l.get(44, y) && y % 5 && l.set(44, y, t.hM); } l.box(35, 7, 3, 4, '#ff5a1f'); });
    if (st === 'twin') [0, 1].forEach(m => layer(l => { const X = x => (m ? 47 - x : x), put = (x, y, c) => l.set(X(x), y, c); for (let y = 9; y < 41; y++) { const w = y < 13 ? 5 : y < 32 ? 8 : Math.max(1, 8 - (y - 31)), o = y < 13 ? 5 : y < 30 ? 2 : 3; for (let i = 0; i < w; i++) put(o + i, y, i === w - 1 ? t.hD : i === 2 && y % 9 < 6 ? t.hL : i === 4 && y % 7 < 4 ? t.hM : i === 5 && y % 6 < 3 ? t.hD : t.hr); } for (let y = 9; y < 13; y++) { put(9, y, TIE); put(10, y, '#c43d10'); } }));
    if (st === 'afro') layer(l => { l.rows(PC, 1, [9, 12, 14, 16, 17, 18, 19, 19, 20, 20, 21, 21, 21, 21, 21, 21, 21, 21, 20, 20, 20, 19, 19, 18, 17, 16, 14, 12], t.hr); for (let y = 2; y < 30; y++) for (let x = 2; x < 46; x++) { if (l.get(x, y) !== t.hr) continue; const m = (x + (Math.floor(y / 3) % 2) * 3) % 6, n = y % 3; if (n === 0 && m < 2) l.set(x, y, y < 12 ? t.hL : t.hM); else if (n === 2 && m > 2 && m < 5) l.set(x, y, t.hD); } });
    if (st === 'space' && !lid) [10, 37].forEach(cx => layer(l => { l.rows(cx, 0, [3, 5, 6, 6, 7, 7, 7, 6, 6, 5, 3], t.hr); for (let y = 0; y < 11; y++) for (let x = cx - 7; x < cx + 7; x++) { if (!l.get(x, y)) continue; const d = Math.hypot(x + .5 - cx, y - 5), a2 = Math.atan2(y - 5, x + .5 - cx), k = (d * 1.1 + a2 * .8 + 9) % 3; if (k < .8) l.set(x, y, t.hD); else if (k > 1.5 && k < 2.3 && y < 5 && x < cx + 2) l.set(x, y, t.hL); } }));
    if ((st === 'bun' || st === 'half') && !lid) layer(l => { l.rows(PC, 0, [5, 6, 7, 7, 7, 6], t.hr); [[19, 1], [20, 1], [21, 1], [18, 2], [19, 2], [26, 2], [27, 2]].forEach(p => l.set(p[0], p[1], t.hL)); [[23, 3], [24, 3], [25, 3], [26, 4], [21, 4], [20, 3]].forEach(p => l.set(p[0], p[1], t.hD)); });
    /* shoulders and clothes */
    layer(l => {
      l.poly([[1, 49], [2, 44], [6, 41], [16, 38.5], [32, 38.5], [42, 41], [46, 44], [47, 49]], t.sh);
      l.poly([[36, 40], [42, 41], [46, 44], [47, 49], [38, 49]], t.cD); for (let x = 5; x < 16; x++) l.set(x, x < 9 ? 42 : x < 12 ? 41 : 40, t.cL); l.line(9, 45, 9, 48, t.cD); l.line(38, 45, 38, 48, INK);
    });
    layer(l => { l.box(20, 33, 8, 8, t.sk); if (fit !== 'shirt' && fit !== 'suit') l.rows(PC, 41, [3, 2], t.sk); });
    for (let y = 35; y < 39; y++) for (let x = 20; x < 28; x++) if (y < 37 || x > 23 + (39 - y)) P(x, y, t.sD);
    if (fit === 'hoodie') {
      layer(l => { l.poly([[11, 43], [13, 36], [18, 35.5], [20, 40], [24, 45], [28, 40], [30, 35.5], [35, 36], [37, 43], [28, 48], [24, 48], [20, 48]], t.sh); l.poly([[14, 37], [17, 36.5], [19, 40], [23, 45], [22, 46], [16, 42]], t.cL); l.poly([[34, 37], [31, 36.5], [29, 40], [25, 45], [26, 46], [33, 43]], t.cD); });
      [20, 27].forEach((x, i) => { for (let y = 44; y < 48; y++) P(x, y, y === 47 ? '#ffffff' : '#d8d5cc'); });
    } else if (fit === 'shirt' || fit === 'suit') {
      const wh = '#f8f3e8', whD = '#cfc8ba';
      layer(l => { l.poly([[18, 38], [20, 37.5], [24, 43.5], [28, 37.5], [30, 38], [32, 42], [27, 46], [24, 44], [21, 46], [16, 42]], wh); l.set(20, 43, whD); l.set(27, 43, whD); l.set(28, 42, whD); });
      if (fit === 'suit') { layer(l => l.poly([[21, 45], [24, 44], [27, 45], [26, 49], [22, 49]], wh)); layer(l => { l.poly([[15, 40], [17, 41], [22, 49], [13, 49], [12, 43]], t.cL); }); layer(l => { l.poly([[33, 40], [31, 41], [26, 49], [35, 49], [36, 43]], t.sh); }); }
      if (soft) { if (fit === 'shirt') [[18, 44], [19, 45], [20, 46], [21, 47], [29, 44], [28, 45], [27, 46], [26, 47]].forEach(p => P(p[0], p[1], '#ff5a1f')); if (fit === 'suit') P(24, 46, whD); }
      else { const c = tieOf(a), cd = mix(c, '#000000', .35); layer(l => { l.box(23, 43, 2, 2, c); l.box(22, 45, 4, 3, c); l.set(25, 46, cd); l.set(24, 47, cd); l.set(24, 44, cd); }); }
    }
    portraitWear(g, layer, fit, t, soft, PC);
    /* head */
    layer(l => {
      if (!long) [-1, 1].forEach(s => { const x = s < 0 ? 11 : 34; l.box(x, 22, 3, 6, t.sk); l.set(s < 0 ? 11 : 36, 27, null); l.box(s < 0 ? 12 : 35, 24, 1, 2, t.sD); });
      l.rows(PC, 9, [9, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, soft ? 10 : 11, soft ? 9 : 10, soft ? 8 : 10, soft ? 7 : 9, soft ? 6 : 8, soft ? 5 : 7, soft ? 3 : 5], t.sk);
    });
    if (a.earring && !long) { P(11, 28, '#ffffff'); P(11, 29, '#dfe3ee'); P(36, 28, '#ffffff'); P(36, 29, '#dfe3ee'); }
    /* light from the left, shade on the right and under the jaw */
    const jaw = y => { let x = 36; while (x > 24 && g.get(x, y) !== t.sk) x--; return x; };
    for (let y = 18; y < 35; y++) { const x = jaw(y); P(x, y, t.sD); if (y > 24) P(x - 1, y, t.sD); if (y > 29) { P(x - 2, y, t.sD); } } for (let x = 19; x < 30; x++) { if (g.get(x, 34) === t.sk) P(x, 34, t.sD); }
    for (let y = 28; y < 33; y++) { let x = 11; while (x < 24 && g.get(x, y) !== t.sk) x++; P(x, y, t.sD); }
    P(15, 27, t.sL); P(16, 27, t.sL); P(16, 28, t.sL);
    /* eyes; left one first, right one mirrored except for the glint */
    const eyeW = mix('#ffffff', t.sk, .06), iD = mix(t.eye, '#0c0709', .5), iL = mix(t.eye, '#ffd9a8', .35), by = mood === 'happy' ? 19 : 20;
    [0, 1].forEach(m => {
      const X = x => (m ? 47 - x : x), Q = (x, y, c) => P(X(x), y, c);
      /* brows */
      if (soft) { [[15, by], [16, by - 1], [17, by - 1], [18, by - 1], [19, by]].forEach(p => Q(p[0], p[1] + (mood === 'sad' ? (p[0] > 17 ? -1 : 1) : 0), t.brow)); }
      else { [[14, by + 1], [15, by], [16, by], [17, by], [18, by], [19, by], [20, by + 1], [15, by + 1], [16, by + 1], [17, by + 1], [18, by + 1], [19, by + 1]].forEach(p => Q(p[0], p[1] + (mood === 'sad' ? (p[0] > 17 ? -1 : 1) : mood === 'neutral' && p[0] > 18 ? 1 : 0), t.brow)); }
      if (mood === 'happy') { [[14, 25], [15, 24], [16, 23], [17, 23], [18, 23], [19, 24], [20, 25]].forEach(p => Q(p[0], p[1], INK)); return; }
      if (soft) {
        [14, 15, 16, 17, 18, 19].forEach(x => Q(x, 22, INK)); Q(13, 23, INK); Q(14, 23, INK); Q(20, 23, t.sDD);
        for (let y = 23; y < 27; y++) [15, 16, 17, 18, 19].forEach(x => Q(x, y, eyeW)); [16, 17, 18].forEach(x => { Q(x, 23, iD); Q(x, 24, iD); Q(x, 25, t.eye); Q(x, 26, iL); }); Q(17, 24, INK); Q(17, 25, INK); Q(14, 24, INK); Q(15, 27, t.sD); Q(16, 27, t.sDD); Q(17, 27, t.sDD); Q(18, 27, t.sDD); Q(19, 27, t.sD);
        P(m ? 29 : 16, 23, '#ffffff'); P(m ? 30 : 17, 23, '#ffffff'); P(m ? 31 : 18, 26, '#ffffff');
      } else {
        [14, 15, 16, 17, 18, 19, 20].forEach(x => Q(x, 23, INK)); Q(14, 24, t.sDD);
        for (let y = 24; y < 26; y++) [15, 16, 17, 18, 19].forEach(x => Q(x, y, eyeW)); [17, 18].forEach(x => { Q(x, 24, INK); Q(x, 25, iD); }); Q(16, 24, iD); Q(16, 25, t.eye); P(m ? 30 : 17, 24, '#ffffff'); [15, 16, 17, 18, 19].forEach(x => Q(x, 26, t.sD));
      }
      if (a.age) { Q(15, 28, t.sD); Q(16, 28, t.sD); Q(13, 26, t.sD); }
    });
    if (soft || mood === 'happy') [[14, 28], [15, 28], [16, 28], [15, 29], [31, 28], [32, 28], [33, 28], [32, 29]].forEach(p => P(p[0], p[1], t.blush));
    /* nose and mouth */
    P(23, 28, t.sD); P(24, 28, t.sD); if (!soft) { P(24, 26, t.sD); P(24, 27, t.sD); P(22, 28, t.sD); } P(23, 27, t.sL);
    if (a.beard) { for (let y = 26; y < 36; y++) for (let x = 12; x < 36; x++) { const c = g.get(x, y); if (!c || c === INK || (c !== t.sk && c !== t.sD && c !== t.sL && c !== t.blush)) continue; const e = Math.abs(x - 23.5); if (e > 11.5) continue; if (y > 31 || (y > 28 && e > 7) || e > 9.6 || (y === 29 || y === 30) && e < 5.5 && y === 29) P(x, y, hash(x, y) > .7 ? t.hM : hash(y, x) > .82 ? t.hD : t.hr); } for (let y = 35; y < 37; y++) for (let x = 19; x < 29; x++) if (g.get(x, y)) P(x, y, y === 35 ? t.hr : t.hD); }
    const lip = soft ? '#c5423f' : '#6b2420', M = 31;
    if (mood === 'happy') { for (let x = 20; x < 28; x++) P(x, M - 1, INK); for (let x = 21; x < 27; x++) { P(x, M, '#ffffff'); P(x, M + 1, '#a5322f'); } P(20, M, INK); P(27, M, INK); [21, 26].forEach(x => P(x, M + 1, INK)); for (let x = 22; x < 26; x++) P(x, M + 2, INK); }
    else if (mood === 'sad') { for (let x = 22; x < 26; x++) P(x, M, lip); P(21, M + 1, lip); P(26, M + 1, lip); }
    else if (soft) { for (let x = 22; x < 26; x++) P(x, M, lip); if (mood !== 'neutral') { P(21, M - 1, t.sDD); P(26, M - 1, t.sDD); } P(23, M + 1, '#ec8f86'); P(24, M + 1, '#ec8f86'); }
    else { for (let x = 21; x < 27; x++) P(x, M, a.beard ? '#4a1614' : INK); if (mood !== 'neutral') P(27, M - 1, t.sDD); P(23, M + 1, a.beard ? '#b9685a' : t.sD); P(24, M + 1, a.beard ? '#b9685a' : t.sD); }
    if (a.glasses) { const G = '#1a1c25'; [0, 1].forEach(m => { const X = x => (m ? 47 - x : x); for (let x = 13; x < 21; x++) { P(X(x), 21, G); P(X(x), 28, G); } for (let y = 22; y < 28; y++) { P(X(12), y, G); P(X(21), y, G); } }); P(22, 23, G); P(23, 22, G); P(24, 22, G); P(25, 23, G); [[14, 22], [13, 23], [28, 22], [27, 23]].forEach(p => P(p[0], p[1], '#eaf6ff')); }
    /* hair in front, and its shadow on the forehead */
    const f = PF[st], front = new Grid(N, N);
    for (let i = 0; i < 28; i++) for (let y = 4; y <= f[i]; y++) { const w = y - 4 < PCAP.length ? PCAP[y - 4] : y > 30 && long ? 15 : 14; const u = i - 14; if (u >= -w && u < w && !(st === 'buzz' && (y < 6 || u < -12 || u > 11))) front.set(10 + i, y, t.hr); }
    (lid ? [] : PTUFT[st] || []).forEach(p => front.poly(p, t.hr)); if (st === 'curly') CURL.forEach(([x, y, r]) => front.rows(x, y - r + 1, r === 4 ? [2, 3, 4, 4, 4, 3, 2] : [2, 3, 3, 3, 2], t.hr));
    if (st !== 'buzz') for (let i = 3; i < 25; i++) for (let k = 1; k < 3; k++) { const x = 10 + i, y = f[i] + k; if ((g.get(x, y) === t.sk || g.get(x, y) === t.sL) && !(k === 2 && (x + y) % 2)) P(x, y, t.sD); }
    if (curly) { CURL.concat([[17, 12, 4], [24, 11, 4], [30, 13, 4], [21, 17, 3], [28, 18, 3], [15, 18, 3]]).forEach(([x, y, r]) => { front.get(x - 2, y - 2) && front.set(x - 2, y - 2, t.hL); front.get(x - 1, y - 2) && front.set(x - 1, y - 2, t.hL); front.get(x - 2, y - 1) && front.set(x - 2, y - 1, t.hM); [[x + r - 2, y + 1], [x + r - 3, y + 2], [x, y + 2], [x + r - 2, y]].forEach(p => front.get(p[0], p[1]) && front.set(p[0], p[1], t.hD)); }); }
    else if (st === 'buzz') { for (let y = 0; y < 24; y++) for (let x = 0; x < N; x++) if (front.get(x, y)) { const h = hash(x, y); if (h > .74) front.set(x, y, y < 11 ? t.hM : t.hD); else if (h < .1) front.set(x, y, t.hD); } }
    else if (st === 'locs') ropes(front);
    else if (st === 'glam') curls(front);
    else if (st === 'slick') { for (let y = 0; y < 26; y++) for (let x = 8; x < 40; x++) { if (front.get(x, y) !== t.hr) continue; const e = Math.abs(x - 23.5), an = Math.atan2(x - 23.5, y + 9) * 17, m = ((Math.floor(an)) % 5 + 5) % 5; if (e > 10.5 && y > 9) front.set(x, y, (x + y) % 2 ? t.hD : t.hr); else if (m === 0) front.set(x, y, t.hD); else if (m === 2 && y < 8) front.set(x, y, y > 2 && y < 6 ? t.hL : t.hM); else if (m === 3 && y > 2 && y < 5) front.set(x, y, t.hM); } }
    else if (st === 'swept' || st === 'quiff') { for (let y = 0; y < 30; y++) for (let x = 5; x < 43; x++) { if (front.get(x, y) !== t.hr) continue; const c = ((y + .5 * Math.abs(x - 28) + 2 * Math.sin(x * .42)) % 7 + 7) % 7, k = x % 9; if (c < 1) front.set(x, y, t.hM); else if (c < 2 && k < 7) front.set(x, y, y < 16 ? t.hL : t.hM); else if (c > 6 || c > 5 && k > 5) front.set(x, y, t.hD); else if (y > 21 && c > 3.6) front.set(x, y, t.hD); } }
    else strands(front, t.hr, 1);
    g.over(front.edge());
    if (st === 'long' || st === 'wavy') for (let y = 5; y < 9; y++) P(st === 'long' ? 22 : 20, y, t.hD);
    if (st === 'braid') layer(l => { for (let y = 26; y < 48; y++) { const j = Math.floor((y - 26) / 4), k = (y - 26) % 4, s2 = j % 2, w = k === 3 ? 5 : 7; for (let i = 0; i < w; i++) l.set(33 + i + (k === 3 ? 1 : s2 ? 1 : 0), y, k === 3 ? t.hD : i === w - 1 ? t.hD : k < 2 && (s2 ? i === 4 || i === 3 : i === 1 || i === 2) ? t.hL : k === 2 && i > 2 ? t.hM : t.hr); } });
    if (a.hat) hatP(g, a.hat, t, st);
    return g;
  }

  const shots = new Map(), BG = ['#6f5478', '#4f6a86', '#4f7d74', '#8a6a4c', '#7a5160', '#5a5f8e'];
  /* background that suits the clothes: always a calm colour, never the colour of the shirt */
  function backOf(a) { const s = parseInt(full(a.shirt).slice(1), 16), n = (s >> 16) * 3 + ((s >> 8) & 255) * 5 + (s & 255) * 7; return lum(a.shirt) < 45 ? BG[0] : BG[n % BG.length]; }
  function img(a, size, mood) {
    const k = lookKey(a) + (mood || ''); let u = shots.get(k);
    if (!u) { const g = new Grid(N, N).box(0, 0, N, N, backOf(a)).over(portrait(a, mood || '')); if (shots.size > 300) shots.clear(); shots.set(k, u = g.canvas(6).toDataURL()); }
    return `<img class="av" src="${u}" width="${size}" height="${size}" alt="" draggable="false">`;
  }
  const STAND = { side: 0, up: false, sit: false, bob: 0, hx: 0, hy: 0, ax: -6, ay: 8, bx: 6, by: 8, step: 0, liftA: 0, liftB: 0, mood: '', blink: false, talk: false, item: '', sad: 0 };
  /* the standing figure as a picture, for menus */
  function body(a, h) { const k = 'body' + lookKey(a); let u = shots.get(k); if (!u) { const f = figure(a, STAND), g = new Grid(28, 42); g.over(f, -3, -6); shots.set(k, u = g.canvas(6).toDataURL()); } return `<img class="avbody" src="${u}" width="${Math.round(h * 28 / 42)}" height="${h}" alt="" draggable="false">`; }
  /* any small drawing made with canvas calls, turned into squares with a dark edge */
  let tmp = null;
  function pixelate(c, x, y, w, h, draw) {
    const gw = Math.ceil(w / PX), gh = Math.ceil(h / PX); if (!tmp) { tmp = document.createElement('canvas'); tmp.width = tmp.height = 96; tmp.ctx = tmp.getContext('2d', { willReadFrequently: true }); tmp.big = document.createElement('canvas'); tmp.big.width = tmp.big.height = 96 * 4; tmp.bx = tmp.big.getContext('2d'); }
    const q = tmp.ctx; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 96, 96); q.setTransform(1 / PX, 0, 0, 1 / PX, 0, 0); q.save(); q.translate(-x, -y); draw(q); q.restore(); q.setTransform(1, 0, 0, 1, 0, 0);
    const im = q.getImageData(0, 0, gw, gh), d = im.data, on = new Uint8Array(gw * gh); for (let i = 0; i < on.length; i++) { on[i] = d[i * 4 + 3] > 120 ? 1 : 0; if (on[i]) { for (let j = 0; j < 3; j++) d[i * 4 + j] = Math.min(255, Math.round(d[i * 4 + j] / 20) * 20); d[i * 4 + 3] = 255; } else d[i * 4 + 3] = 0; }
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const n = j * gw + i; if (!on[n] && (i && on[n - 1] || i < gw - 1 && on[n + 1] || j && on[n - gw] || j < gh - 1 && on[n + gw])) { d[n * 4] = 14; d[n * 4 + 1] = 11; d[n * 4 + 2] = 18; d[n * 4 + 3] = 255; } }
    q.putImageData(im, 0, 0); const b = tmp.bx; b.imageSmoothingEnabled = false; b.clearRect(0, 0, 384, 384); b.drawImage(tmp, 0, 0, gw, gh, 0, 0, gw * 4, gh * 4); c.drawImage(tmp.big, 0, 0, gw * 4, gh * 4, x, y, gw * PX, gh * PX);
  }
  window.Faces = { isSoft, svg: img, img, body, person, pixelate, STYLES, SOFT, OUTFITS, HATS, mix, _figure: figure, _portrait: portrait };
})();
