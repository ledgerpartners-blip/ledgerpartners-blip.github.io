/* Ledger & Partners — faces. One set of drawings used for portraits (SVG) and for the people walking around (canvas).
   Head units: the middle of the face is 0,0, the face is about 38 wide, y goes down. */
(function () {
  'use strict';
  const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
  const full = h => (h.length === 4 ? '#' + [...h.slice(1)].map(x => x + x).join('') : h);
  /* mix a colour towards another one */
  function mix(a, b, k) { const p = parseInt(full(a).slice(1), 16), q = parseInt(full(b).slice(1), 16), f = s => clamp(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); }
  const n = v => Math.round(v * 100) / 100;
  const ell = (x, y, rx, ry) => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0Z`;
  const SOFT = ['bob', 'long', 'bun', 'pony', 'wavy'];
  const STYLES = ['short', 'side', 'crop', 'curly', 'buzz', 'bob', 'long', 'wavy', 'bun', 'pony'];

  /* Hair: what sits behind the head, what falls over the forehead, darker strands and the shine */
  const HAIR = {
    short: {
      front: 'M-20.6 2C-24-12-19-25-6-27.6C-3-30 4-30.5 8-28.4C19-27 24-13 20.6 2C19.8-1.5 19-5 17.4-8.4C13.5-8.6 10-10.6 7.6-14C5.4-10.6 1-8.4-3.4-8.6L-1.6-11.4C-6-8.2-11-7-15.4-7.6C-17.8-5-19.6-1.6-20.6 2Z',
      strands: 'M-12-9C-13-14-10-20-4-24M8-14C8-18 6-22 3-25M15-10C16-15 14-20 11-23', shine: 'M-14-16C-12-22-6-25.4 0-25.8C-5-23-9-19.6-11-15.4Z',
      back: 'M-20.8 3C-24-14-17-28.4 0-28.4C17-28.4 24-14 20.8 3C19.4 11 16 16.6 10 18.6C4 20.4-4 20.4-10 18.6C-16 16.6-19.4 11-20.8 3Z'
    },
    side: {
      front: 'M-20.6 3C-24.6-13-17-28.6-2-29.2C15-31.4 26-16 20.6 3C20-2 19-6.4 16.8-9.8C9-8.4-2-11-8.4-18.4C-9.6-12.6-13.4-8.2-17.6-5.8C-19.2-3-20.2 0-20.6 3Z',
      strands: 'M-8.4-18.4C-3-21 4-23 11-22M-5-15.4C2-15 10-15 17-13.4M-10-19C-14-17-16.6-13-17.6-8', shine: 'M-3-25.6C4-28 12-25.4 15.6-19.4C10-22.6 3-23.8-3-22.4Z',
      back: 'M-20.8 3C-24-14-17-29-0-29C17-29 24-14 20.8 3C19.4 11 16 16 10 18C4 20-4 20-10 18C-16 16-19.4 11-20.8 3Z'
    },
    crop: {
      front: 'M-20 1C-22-9-20-17-15-21.6C-13.4-27.6-5-30.6 1-28.6C8-31.6 17-27 17.6-20C21.6-15 22-7 20 1C19.2-3 18.4-6 17-8.6C14-7.8 11.6-8.2 9.6-10C7-7.8 3.6-7.6 1-9.6C-1.6-7.4-5-7.4-7.6-9.8C-10-7.8-13.4-7.4-16.6-8.4C-18.2-5.8-19.4-2.6-20 1Z',
      strands: 'M-8-10C-9.6-14-8-19-4-22M1-10C0-14 1-19 4-22M10-10C11-14 11-18 9-22', shine: 'M-13-18C-10-23.6-4-26 2-25.4C-3-23.4-7.4-20.4-9.8-16.6Z',
      back: 'M-20.4 2C-23-13-17-28 0-28C17-28 23-13 20.4 2C19 9 16 13.6 10 15.6C4 17.4-4 17.4-10 15.6C-16 13.6-19 9-20.4 2Z'
    },
    buzz: {
      front: 'M-19.8 0C-21.6-14-14-24.6 0-24.6C14-24.6 21.6-14 19.8 0C19-4.4 17.8-8.6 15.6-12.2C10-14.6-10-14.6-15.6-12.2C-17.8-8.6-19-4.4-19.8 0Z',
      strands: '', shine: 'M-11-17C-8-21.4-3-22.6 3-22.4C-2-21-6-19-8.6-16Z',
      back: 'M-20 2C-22-13-15-25 0-25C15-25 22-13 20 2C18.6 8.6 15 12.6 10 14C4 15.4-4 15.4-10 14C-15 12.6-18.6 8.6-20 2Z'
    },
    curly: {
      front: 'M-20 4C-24.6 1-25.4-5-22.6-8.6C-26-14-22-21-16.4-21.6C-15-28-7-31-1.6-28C4-32 13-29.4 14.6-23.6C21-23.4 25-16.6 22.4-10.6C25.8-6 24.6 1 20 4C20.4-1 19.4-4.8 17-7.4C13.8-5.6 10-6.6 8.4-9.6C5.6-6.8 1.6-7 0-10C-2.6-7-7-6.8-8.8-9.8C-11-6.8-14.4-6-17-7.8C-19.4-4.8-20.4-1-20 4Z',
      strands: 'M-15-12C-18-14-18-19-14-20M-5-13C-9-15-8-21-3-21M6-13C3-17 6-22 11-20M16-11C14-15 17-19 20-16', shine: 'M-13-17C-12-22-6-25-1-24C-5.4-22.4-8.6-19.6-10-16Z',
      back: 'M-20 8C-25 4-26-5-22.8-9C-26-15-22-22-16-22C-14-29-5-31 0-28.6C5-31 14-29 16-22C22-22 26-15 22.8-9C26-5 25 4 20 8C19 14 15 18 9 18.6C4 20-4 20-9 18.6C-15 18-19 14-20 8Z'
    },
    bob: {
      behind: 'M-22-4C-26 10-26 20-21.6 26C-15 29-8 27-6 22L6 22C8 27 15 29 21.6 26C26 20 26 10 22-4C17-20-17-20-22-4Z',
      front: 'M-21.4 19C-27-7-20-29 0-29.4C20-29 27-7 21.4 19C19-.6 18.8-3 17.8-6.4C15.6-4.6 12.4-4.4 10-6C8.6-4 5-3.6 2.6-5.4C.6-3.6-3-3.6-5-5.6C-7.6-3.8-11-4-13-6C-14.6-4.8-16.4-4.8-17.8-6.4C-18.8-3-19-.6-21.4 19Z',
      strands: 'M-5-6C-6-12-4-19 0-24M2.6-6C3-12 3-18 1-24M10-7C12-13 10-20 5-24.6M-13-7C-14-13-11-20-5-24.6M-20.6 6C-22 11-22 17-20.6 23M20.6 6C22 11 22 17 20.6 23', shine: 'M-16-15C-10-21 10-21 16-15C10-18-10-18-16-15Z',
      back: 'M-21.6 24C-27-4-21-29 0-29.4C21-29 27-4 21.6 24C14 28-14 28-21.6 24Z'
    },
    long: {
      behind: 'M-21-6C-27 12-27.4 34-23.6 48C-17 50-11 47-9 40L9 40C11 47 17 50 23.6 48C27.4 34 27 12 21-6C16-20-16-20-21-6Z',
      front: 'M-21 25C-27.6-5-21-29 1-29.6C21-29.6 27.6-5 21 25C18.6 14 19 7 18 1C16.6-6 10-12.6 3-18.6C-2-12-12-7.4-16.8-.8C-18.8 6-18.4 14-21 25Z',
      strands: 'M3-18.6C-4-22-12-19-16.4-11M3-18.6C10-20 16-15 19-6M-20.6 8C-22.6 18-23 30-21 41M20.6 8C22.6 18 23 30 21 41M3-18.6C5-22 5-25 3-28', shine: 'M-16.4-14C-13-21-6-25-1-25C-6-22-10.6-18-12.8-12Z',
      back: 'M-23 47C-28 20-27-29 0-29.6C27-29 28 20 23 47C15 52-15 52-23 47Z'
    },
    wavy: {
      behind: 'M-21-6C-28 4-24 12-27 20C-29 28-25 36-20 38C-14 39-10 35-9 30L9 30C10 35 14 39 20 38C25 36 29 28 27 20C24 12 28 4 21-6C16-20-16-20-21-6Z',
      front: 'M-20.6 22C-25 14-21.6 8-23.4 0C-26-16-15-30-3-29.6C15-31.6 27-16 23.4 0C21.6 8 25 14 20.6 22C18 14 19.4 6 17.8 0C15-5.4 6-8-6.6-19C-7-12-13-6-17-1C-19 6-18 14-20.6 22Z',
      strands: 'M-6.6-19C0-22 9-22 15-16M-4-16C4-12 12-10 17-4M-7-19C-12-18-17-13-19-6M-22 14C-24 20-24 27-21 33M22 14C24 20 24 27 21 33', shine: 'M-2-26C6-28 14-24 17-17C11-22 4-24-2-23Z',
      back: 'M-20 37C-29 34-28 25-26.4 18C-24 8-28 2-24-8C-20-26-8-30 0-29.8C8-30 20-26 24-8C28 2 24 8 26.4 18C28 25 29 34 20 37C12 41-12 41-20 37Z'
    },
    bun: {
      behind: ell(0, -30, 9, 8.4),
      front: 'M-20.4 12C-24-10-18-27.6 0-28C18-27.6 24-10 20.4 12C19.4 4 19.4-1 17.4-6C14.6-10.4 9-13.4 2-17C-3-12-11-9.6-16.4-6C-19-1-19 4-20.4 12Z',
      strands: 'M2-17C-5-20-12-17-17-10M2-17C9-19 15-14 18-8M-6-32C-3-35 3-35 6-32M2-17C2-21 1-24 0-27', shine: 'M-14-15C-11-21-6-24-1-24.4C-6-21.4-9-18-10.6-13.6Z',
      back: 'M-20.4 5C-24-13-17-28 0-28C17-28 24-13 20.4 5C18 14 11 18.6 0 18.6C-11 18.6-18 14-20.4 5Z', top: ell(0, -28, 9.6, 9)
    },
    pony: {
      behind: 'M10-22C24-26 34-12 31 6C30 18 27 26 22 30C24 20 22 8 19-2Z',
      front: 'M-20.6 10C-24-11-18-28 0-28.4C18-28 24-11 20.6 6C19.4 0 18.6-4 17-7C11-5.4 1-8-5.4-15.6C-7-10.6-12-6.6-16.6-4C-19 0-19.4 5-20.6 10Z',
      strands: 'M-5.4-15.6C1-19 10-19 17-15M-3-13C4-12 11-11 17.4-9M-6-16C-12-14.6-16-11-18-6M25-16C29-8 29 6 26 18', shine: 'M-3-24.6C5-26.6 12-24 15.6-18.6C10-21.6 3-22.8-3-21.4Z',
      back: 'M-20.4 5C-24-13-17-28.4 0-28.4C17-28.4 24-13 20.4 5C18 14 11 18 0 18C-11 18-18 14-20.4 5Z', top: 'M-6-14C-11 0-10 22-3 36C-1 39 1 39 3 36C10 22 11 0 6-14C3-18-3-18-6-14Z'
    }
  };

  /* The head as a list of [path, fill, stroke, stroke width, opacity, layer].
     o: mood (''|neutral|sad|happy), blink, talk, turn (-1 left, 0 front, 1 right), up (seen from behind) */
  function parts(a, o) {
    o = o || {};
    const out = [], add = (d, fill, line, w, op) => out.push([d, fill || null, line || null, w || 0, op == null ? 1 : op]);
    const st = HAIR[a.style] ? a.style : 'short', h = HAIR[st], sk = a.skin, hr = full(a.hair), soft = a.soft != null ? a.soft : SOFT.includes(st);
    const grey = (parseInt(hr.slice(1, 3), 16) + parseInt(hr.slice(3, 5), 16) + parseInt(hr.slice(5, 7), 16)) / 3 > 120;
    const skD = mix(sk, '#a03c1e', .24), skL = mix(sk, '#ffffff', .3), out_ = mix(sk, '#4a1d10', .62);
    const hD = mix(hr, '#000000', .34), hL = mix(hr, grey ? '#ffffff' : '#ffd0a0', grey ? .42 : .3), hO = mix(hr, '#000000', .55), lash = '#241713', brow = grey ? mix(hr, '#3a3d42', .45) : mix(hr, '#2a1812', .3);
    const turn = o.turn || 0;
    if (o.up) {
      if (st !== 'bun' && st !== 'pony') add(ell(0, 20, 8, 5), skD);
      [-1, 1].forEach(s => { if (!h.behind || st === 'bun' || st === 'pony') add(ell(s * 20, 3, 3.6, 4.8), sk, out_, .9); });
      add(h.back, hr, hO, 1.3);
      if (st === 'short' || st === 'side' || st === 'crop' || st === 'buzz') add('M-12 13C-6 17 6 17 12 13C8 20-8 20-12 13Z', mix(sk, hr, .35));
      add('M-13-14C-9-22 7-24 13-16C6-20-6-19-13-14Z', hL, null, 0, .55);
      add('M-9 0C-11 6-10 12-7 16M9 0C11 6 10 12 7 16M0-4C1 4 0 10 0 16', null, hD, 1, .55);
      if (h.top) { add(h.top, hr, hO, 1.3); if (st === 'bun') add('M-5-31C-2-35 4-34 6-30M-6-26C-2-23 3-23 6-26', null, hD, 1.1); else { add('M-6-12C-3-9 3-9 6-12', null, '#ff4f00', 3); add('M-3-4C-4 8-3 20 0 32M3-4C5 8 4 20 1 30', null, hD, 1, .7); } }
      return out;
    }
    const sx = turn * 5.4, shift = d => (turn ? { d, dx: -turn * 2 } : d);
    const at = (d, dx, dy, kx) => ({ d, dx, dy: dy || 0, kx: kx || 1 });
    if (h.behind) add(turn ? at(h.behind, -turn * 3, 0, st === 'pony' ? -turn : 1) : h.behind, hD, hO, 1.2);
    /* ears */
    [-1, 1].forEach(s => { if (turn && s === turn) return; const ex = turn ? s * 16.6 : s * 19.6; if (turn) return; add(ell(ex, 4, 3.8, 5.2), sk, out_, 1); add(`M${n(ex - s * .4)} 1.6q${n(s * 2)} 2 0 4.6`, null, skD, 1.1); if (a.earring) add(ell(ex + s * .4, 10.4, 1.5, 1.5), '#f2c14e', '#9a6b1c', .6); });
    /* face, with a softer or squarer jaw */
    const j = soft ? 0 : 1.6;
    const face = `M-19-5C-20-24 20-24 19-5C${19.4 + j * .2} 5 ${17.4 + j * .5} 12 ${11.4 + j} 18C${7.6 + j} ${22 + j * .1} 4 ${24.2 + j * .2} 0 ${24.4 + j * .2}C-4 ${24.2 + j * .2}-${7.6 + j} ${22 + j * .1}-${11.4 + j} 18C-${17.4 + j * .5} 12-${19.4 + j * .2} 5-19-5Z`;
    add(turn ? at(face, turn * .8) : face, sk, out_, 1.2);
    /* light and shade: one side of the face, and the shadow under the fringe */
    add(at('M12.4-14C17-8 17.6 4 14 12.6C11 18.4 6 22.4 1 23.4C10 23.4 17 14 18.2 3.6C18.8-3 18-9 14.6-14Z', turn * .8), skD, null, 0, .3);
    add(at('M-17.6-6C-12-3.4-6-3.6-2-5.4C3-3.4 11-3.4 17.6-6C18-9 17-13 15-15L-15-15C-17-13-18-9-17.6-6Z', turn * .8), skD, null, 0, .42);
    if (turn) { const ex = -turn * 13.4; add(ell(ex, 5, 3.6, 5), sk, out_, 1); add(`M${n(ex + turn * .8)} 2.6q${n(-turn * 2)} 2 0 4.4`, null, skD, 1.1); if (a.earring) add(ell(ex, 11.2, 1.5, 1.5), '#f2c14e', '#9a6b1c', .6); }
    [-1, 1].forEach(s => { const k = turn && s === turn ? .7 : 1; add(ell(sx + s * 11.4 * k, 12, 4 * k, 2.4), '#ef6a5a', null, 0, o.mood === 'happy' ? .42 : soft ? .32 : .2); });
    /* eyes */
    const mood = o.mood || '', gap = 8.4, ew = soft ? 4.5 : 4, eh = soft ? 5.4 : 4.5;
    [-1, 1].forEach(s => {
      const far = turn && s === turn, k = far ? .78 : 1, x = sx + s * gap * (far ? .92 : 1), y = 4.6;
      const by = y - eh - (soft ? 4.2 : 4) - (mood === 'happy' ? 1.2 : 0), tilt = mood === 'sad' ? 2.2 : mood === 'neutral' ? -.5 : .2;
      /* brow: thick at the inside, thin at the outside */
      const bi = x - s * 4 * k, bo = x + s * 5.2 * k, th = soft ? 1.7 : 2.7;
      add(`M${n(bi)} ${n(by + 1.2 - tilt)}Q${n(x + s * .5)} ${n(by - 1.7)} ${n(bo)} ${n(by + 1.3 + tilt * .6)}Q${n(x + s * .5)} ${n(by - 1.7 + th)} ${n(bi)} ${n(by + 1.2 - tilt + th * .9)}Z`, brow);
      if (o.blink) { add(`M${n(x - ew * k)} ${n(y + .6)}Q${n(x)} ${n(y + 3.4)} ${n(x + ew * k)} ${n(y + .6)}`, null, lash, 1.9); return; }
      if (mood === 'happy') { add(`M${n(x - ew * k)} ${n(y + 1.8)}Q${n(x)} ${n(y - 4.4)} ${n(x + ew * k)} ${n(y + 1.8)}`, null, lash, 2.2); return; }
      const white = `M${n(x - ew * k)} ${n(y + .4)}C${n(x - ew * .8 * k)} ${n(y - eh)} ${n(x + ew * .8 * k)} ${n(y - eh)} ${n(x + ew * k)} ${n(y + .4)}C${n(x + ew * .7 * k)} ${n(y + eh * .86)} ${n(x - ew * .7 * k)} ${n(y + eh * .86)} ${n(x - ew * k)} ${n(y + .4)}Z`;
      add(white, '#fffdfb');
      const ix = x + turn * .8, iris = a.eye || '#5a3420', ir = soft ? 3.15 : 2.7;
      add(ell(ix, y + .1, ir * k, ir * 1.16), mix(iris, '#000000', .45)); add(ell(ix, y + 1.3, ir * .76 * k, ir * .74), mix(iris, '#ffb978', .4)); add(ell(ix, y + .1, ir * .5 * k, ir * .62), '#140c0a');
      add(ell(ix + 1.1 * k, y - 1.5, 1.2 * k, 1.3), '#ffffff'); add(ell(ix - 1.1 * k, y + 1.8, .6 * k, .6), '#ffffff', null, 0, .85);
      /* upper lid, with lashes on softer faces */
      add(`M${n(x - s * ew * k)} ${n(y - .2)}C${n(x - s * ew * .75 * k)} ${n(y - eh * .98)} ${n(x + s * ew * .7 * k)} ${n(y - eh * 1.02)} ${n(x + s * (ew + .3) * k)} ${n(y + .3)}`, null, lash, soft ? 2 : 1.6);
      if (soft) add(`M${n(x + s * (ew - .5) * k)} ${n(y - 1.6)}L${n(x + s * (ew + 2.1) * k)} ${n(y - 3)}`, null, lash, 1.5);
      add(`M${n(x - ew * .55 * k)} ${n(y + eh * .72)}Q${n(x)} ${n(y + eh * .9)} ${n(x + ew * .6 * k)} ${n(y + eh * .66)}`, null, skD, .8, .8);
      if (a.age) add(`M${n(x - s * 3)} ${n(y + eh + 1.8)}q${n(s * 3)} 1.4 ${n(s * 6)} -.4`, null, skD, .9, .9);
    });
    /* nose */
    const nx = sx * 1.25;
    add(turn ? `M${n(nx + turn * 1)} 7.4Q${n(nx + turn * 3.4)} 11 ${n(nx + turn * .4)} 11.8` : `M${n(nx - 1.4)} 11.4Q${n(nx)} 12.8 ${n(nx + 1.4)} 11.4`, null, mix(skD, '#7a2c14', .35), 1.2);
    add(ell(nx - .4, 8.6, .9, 1.7), skL, null, 0, .6);
    if (a.age) add(`M${n(sx - 7.4)} 12.6q-1.6 2.4-1.2 4.4M${n(sx + 7.4)} 12.6q1.6 2.4 1.2 4.4`, null, skD, 1);
    /* beard goes under the mouth */
    if (a.beard) {
      add(at('M-18.8 3C-18.4 14-11 26.2 0 26.4C11 26.2 18.4 14 18.8 3C17.4 8.4 14.6 11.6 10.6 12.4C7 11.4 3.4 12.2 0 13.4C-3.4 12.2-7 11.4-10.6 12.4C-14.6 11.6-17.4 8.4-18.8 3Z', turn * .8), hr, null, 0, .94);
      add(ell(sx, 17, 5.4, 2.9), sk);
      add(at('M-9 20C-6 23.6 6 23.6 9 20M-14 14C-12 18-10 20-8 22M14 14C12 18 10 20 8 22', turn * .8), null, hD, 1, .5);
    }
    /* mouth */
    const my = 16.6, lip = soft ? '#c4453f' : '#8c3a2c', mx = sx * 1.05;
    if (o.talk) { add(ell(mx, my + .2, 2.9, 2.5), '#6a1f1c', lip, .9); add(ell(mx, my + 1.5, 1.7, .9), '#e8756a'); }
    else if (mood === 'happy') { add(`M${n(mx - 5)} ${my - 1.8}Q${n(mx)} ${my - .6} ${n(mx + 5)} ${my - 1.8}C${n(mx + 4.4)} ${my + 5} ${n(mx - 4.4)} ${my + 5} ${n(mx - 5)} ${my - 1.8}Z`, '#6a1f1c', lip, .9); add(`M${n(mx - 4.2)} ${my - 1.3}Q${n(mx)} ${my - .2} ${n(mx + 4.2)} ${my - 1.3}L${n(mx + 3.6)} ${my + .5}Q${n(mx)} ${my + 1.3} ${n(mx - 3.6)} ${my + .5}Z`, '#ffffff'); add(ell(mx, my + 2.7, 2.1, .9), '#e8756a'); }
    else if (mood === 'sad') add(`M${n(mx - 3.4)} ${my + 1.8}Q${n(mx)} ${my - 1.6} ${n(mx + 3.4)} ${my + 1.8}`, null, lip, 1.7);
    else if (mood === 'neutral') { add(`M${n(mx - 3.2)} ${my}Q${n(mx)} ${my + .7} ${n(mx + 3.2)} ${my}`, null, lip, 1.6); }
    else { add(`M${n(mx - 4)} ${my - .8}Q${n(mx)} ${my + 3} ${n(mx + 4)} ${my - .8}`, null, lip, 1.7); if (soft) add(`M${n(mx - 2)} ${my + 1.9}Q${n(mx)} ${my + 3.5} ${n(mx + 2)} ${my + 1.9}`, null, '#e88a80', 1.1, .8); add(`M${n(mx - 4.7)} ${my - 1.6}q-.6.9.2 1.4M${n(mx + 4.7)} ${my - 1.6}q.6.9-.2 1.4`, null, skD, .9); }
    /* hair over the forehead */
    const hk = turn && st !== 'bob' && st !== 'curly' && st !== 'crop' && st !== 'buzz' ? (turn < 0 ? -1 : 1) : 1;
    add(turn ? at(h.front, -turn * 1.2, 0, hk) : h.front, hr, hO, 1.3);
    if (h.shine) add(turn ? at(h.shine, -turn * 1.2, 0, hk) : h.shine, hL, null, 0, .62);
    if (h.strands && !(turn && st === 'pony')) add(turn ? at(h.strands, -turn * 1.2, 0, hk) : h.strands, null, hD, 1.05, .7);
    if (st === 'pony' && !turn) add('M15-21C18-22 20-20 20-17', null, '#ff4f00', 3);
    if (st === 'bun') add('M-6-23.4C-2-21.6 2-21.6 6-23.4', null, hD, 1.6);
    if (a.glasses) {
      const G = '#23262b';
      [-1, 1].forEach(s => { const far = turn && s === turn, k = far ? .78 : 1, x = sx + s * gap * (far ? .92 : 1); add(`M${n(x - 6 * k)} 1.6Q${n(x - 6 * k)}-1.4 ${n(x - 3 * k)}-1.4L${n(x + 3 * k)}-1.4Q${n(x + 6 * k)}-1.4 ${n(x + 6 * k)} 1.6L${n(x + 5.6 * k)} 7Q${n(x + 5 * k)} 10.6 ${n(x)} 10.6Q${n(x - 5 * k)} 10.6 ${n(x - 5.6 * k)} 7Z`, 'rgba(210,235,255,.16)', G, 1.5); add(`M${n(x - 3.6 * k)} 1.4L${n(x - 1 * k)}-.2`, null, '#ffffff', 1.1, .8); });
      add(`M${n(sx - 2.4)} 2.4Q${n(sx)} .8 ${n(sx + 2.4)} 2.4`, null, G, 1.5);
      if (!turn) add('M-14.4 1.6L-18.8 1M14.4 1.6L18.8 1', null, G, 1.4); else add(`M${n(sx - turn * 14)} 2L${n(-turn * 13)} 2.6`, null, G, 1.4);
    }
    return out;
  }

  const attr = p => {
    let [d, fill, line, w, op] = p, tr = '';
    if (typeof d === 'object') { tr = ` transform="translate(${n(d.dx)} ${n(d.dy)})${d.kx !== 1 ? ` scale(${d.kx} 1)` : ''}"`; d = d.d; }
    return `<path d="${d}" fill="${fill || 'none'}"${line ? ` stroke="${line}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ''}${op < 1 ? ` opacity="${op}"` : ''}${tr}/>`;
  };

  /* A portrait: head, neck and shoulders in a tinted circle */
  let uid = 0;
  function svg(a, size, mood) {
    const sh = full(a.shirt), soft = a.soft != null ? a.soft : SOFT.includes(a.style), id = 'fc' + (++uid);
    const dark = mix(sh, '#000000', .34), light = mix(sh, '#ffffff', .16), sk = a.skin, skD = mix(sk, '#a03c1e', .3), top = mix(sh, '#ffffff', .72), low = mix(sh, '#ffffff', .46);
    const all = parts(a, { mood: mood || '' }), hasBehind = !!(HAIR[a.style] || {}).behind, behind = hasBehind ? all.slice(0, 1) : [], head = hasBehind ? all.slice(1) : all;
    const tieCol = parseInt(sh.slice(1, 3), 16) > 150 ? '#2d3e50' : '#ff6a2b';
    return `<svg class="av" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#${id})">
      <rect width="64" height="64" fill="${low}"/><circle cx="26" cy="20" r="34" fill="${top}"/>
      <g transform="translate(32 29) scale(.74)">${behind.map(attr).join('')}</g>
      <path d="M3 68C4 54 13 49.6 25 47L39 47C51 49.6 60 54 61 68Z" fill="${sh}" stroke="${dark}" stroke-width="1"/>
      <path d="M39 47C51 49.6 60 54 61 68L46 68C47 60 45 52 39 47Z" fill="${dark}" opacity=".35"/>
      <path d="M25.6 40L38.4 40L38.8 48.6Q32 54.6 25.2 48.6Z" fill="${sk}"/><path d="M25.6 42.6C29 47.4 35 47.4 38.4 42.6L38.6 46C35 50 29 50 25.4 46Z" fill="${skD}" opacity=".6"/>
      <path d="M25 46.4L32 54.6L39 46.4L43 50.4L35.6 60.6L32 55.6L28.4 60.6L21 50.4Z" fill="#fffdf9" stroke="rgba(30,20,12,.28)" stroke-width=".8" stroke-linejoin="round"/>
      ${soft ? `<path d="M32 55.6L28.8 64L35.2 64Z" fill="#fffdf9"/><path d="M27.4 48.6Q32 56.6 36.6 48.6" fill="none" stroke="#d9a441" stroke-width=".9"/><circle cx="32" cy="53" r="1.2" fill="#f2c14e"/>` : `<path d="M30 55.4L34 55.4L33.2 58L35 66L29 66L30.8 58Z" fill="${tieCol}" stroke="rgba(0,0,0,.3)" stroke-width=".6"/>`}
      <path d="M21 50.4L28.4 60.6L26 68L17 68C17.4 60 18.6 54 21 50.4Z" fill="${light}" stroke="${dark}" stroke-width=".8"/><path d="M43 50.4L35.6 60.6L38 68L47 68C46.6 60 45.4 54 43 50.4Z" fill="${sh}" stroke="${dark}" stroke-width=".8"/>
      <g transform="translate(32 29) scale(.74)">${head.map(attr).join('')}</g></g></svg>`;
  }

  /* The same head on the office canvas. Paths are cached; each look has only a few states. */
  const cache = new Map();
  function draw(c, a, o) {
    const k = [a.style, a.skin, a.hair, a.glasses ? 1 : 0, a.beard ? 1 : 0, a.earring ? 1 : 0, a.age ? 1 : 0, a.soft, a.eye, o.turn || 0, o.up ? 1 : 0, o.mood || '', o.blink ? 1 : 0, o.talk ? 1 : 0].join('|');
    let list = cache.get(k);
    if (!list) { if (cache.size > 400) cache.clear(); cache.set(k, list = parts(a, o).map(p => { const d = p[0], obj = typeof d === 'object'; return { p: new Path2D(obj ? d.d : d), dx: obj ? d.dx : 0, dy: obj ? d.dy : 0, kx: obj ? d.kx : 1, fill: p[1], line: p[2], w: p[3], op: p[4] }; })); }
    const from = o.layer === 'front' && !o.up && (HAIR[a.style] || {}).behind ? 1 : 0, to = o.layer === 'behind' ? (!o.up && (HAIR[a.style] || {}).behind ? 1 : 0) : list.length;
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = from; i < to; i++) {
      const q = list[i], moved = q.dx || q.dy || q.kx !== 1;
      if (moved) { c.save(); c.translate(q.dx, q.dy); c.scale(q.kx, 1); }
      const ga = c.globalAlpha; c.globalAlpha = ga * q.op;
      if (q.fill) { c.fillStyle = q.fill; c.fill(q.p); }
      if (q.line) { c.strokeStyle = q.line; c.lineWidth = q.w; c.stroke(q.p); }
      c.globalAlpha = ga; if (moved) c.restore();
    }
  }
  window.Faces = { svg, draw, parts, STYLES, SOFT, mix };
})();
