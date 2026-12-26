/* The hands-on answer area: documents against a ledger, a drag-and-drop journal, a conversation with a client. */
(function () {
  const U = FR.U, HD = (window.Hands = {});
  let env = null, cur = null; /* cur = { el, it, st, done, sel, open, on } */
  HD.init = e => { env = e; };
  HD.is = it => !!it && ['match', 'drag', 'je', 'persuade'].includes(it.type);
  HD.fresh = () => ({ flags: {}, place: {}, plays: [] });
  const t = x => env.t(x), tt = (a, b) => env.tt(a, b), esc = s => env.esc(s), money = n => '$' + U.fmt(n);
  const cardsOf = it => (it.type === 'je' ? it.accts.map((a, i) => ({ a, side: i === it.ans.dr ? 'dr' : i === it.ans.cr ? 'cr' : null })) : it.cards);
  const bad = it => it.lines.filter(l => l.err).length;

  /* ---------- the answer, as the marker wants it ---------- */
  HD.resp = function (it, st) {
    if (it.type === 'match') return { flags: Object.assign({}, st.flags) };
    if (it.type === 'drag') return { place: Object.assign({}, st.place) };
    if (it.type === 'persuade') return { plays: st.plays.slice() };
    const f = s => Object.keys(st.place).find(i => st.place[i] === s), d = f('dr'), c = f('cr');
    return d == null || c == null ? null : { dr: +d, cr: +c };
  };
  HD.fromResp = function (it, r) {
    const st = HD.fresh(); if (!r) return st;
    if (it.type === 'match') st.flags = r.flags || {}; else if (it.type === 'drag') st.place = r.place || {}; else if (it.type === 'persuade') st.plays = r.plays || [];
    else { st.place[r.dr] = 'dr'; st.place[r.cr] = 'cr'; }
    return st;
  };
  /* the right answer: used when a colleague does the task */
  HD.right = function (it) {
    if (it.type === 'match') { const flags = {}; it.lines.forEach((l, i) => { if (l.err) flags[i] = l.err; }); return { flags }; }
    if (it.type === 'drag') { const place = {}; it.cards.forEach((c, i) => { if (c.side) place[i] = c.side; }); return { place }; }
    if (it.type === 'persuade') return { plays: it.cards.map((c, i) => i).filter(i => it.cards[i].v === 2) };
    if (it.type === 'je') return { dr: it.ans.dr, cr: it.ans.cr };
    return it.type === 'num' ? String(U.round(it.answer, it.dp || 0)) : it.ans;
  };
  const sum = (it, st, s) => cardsOf(it).reduce((n, c, i) => n + (st.place[i] === s ? c.n || 0 : 0), 0);
  const count = (st, s) => Object.values(st.place).filter(x => x === s).length;
  HD.problem = function (it, st) {
    if (it.type === 'match') { const n = Object.keys(st.flags).length, b = bad(it); return n === b ? null : tt(`Mark ${b} line${b > 1 ? 's' : ''}. You have marked ${n}.`, `Cần đánh dấu ${b} dòng. Bạn mới đánh dấu ${n}.`); }
    if (it.type === 'je') return HD.resp(it, st) ? null : tt('Put one account under Dr and one under Cr.', 'Đặt một tài khoản vào Nợ (Dr) và một vào Có (Cr).');
    if (it.type === 'drag') {
      if (!count(st, 'dr') || !count(st, 'cr')) return tt('Put at least one card on each side.', 'Đặt ít nhất một thẻ vào mỗi bên.');
      const d = sum(it, st, 'dr') - sum(it, st, 'cr'); return d ? tt(`Dr and Cr differ by ${money(Math.abs(d))}.`, `Nợ và Có lệch nhau ${money(Math.abs(d))}.`) : null;
    }
    return st.plays.length ? null : tt('Choose something to show the client.', 'Hãy chọn thứ để đưa cho khách.');
  };

  /* ---------- drawing ---------- */
  function matchHTML(c) {
    const { it, st, done } = c, on = c.open != null ? it.lines[c.open].ref : null, n = Object.keys(st.flags).length, b = bad(it);
    const doc = d => `<div class="mdoc${d.ref === on ? ' on' : ''}"><div class="mdh"><span>${t(d.kind)}</span><b class="mono">${d.ref}</b></div><div class="mdw">${t(d.what)}</div><div class="mdf small">${esc(d.from)}</div>
      ${d.rows ? `<dl>${d.rows.map(r => `<dt>${t(r[0])}</dt><dd class="num">${typeof r[1] === 'number' ? money(r[1]) : r[1]}</dd>`).join('')}</dl>` : `<div class="mdb"><span class="small">${t(d.date)}</span><b class="num">${money(d.n)}</b></div>`}</div>`;
    const row = (l, i) => {
      const f = st.flags[i], r = f && it.reasons.find(x => x.k === f), truth = l.err || null, okd = done && (f ? HD.lineOk(it, st, i) : !truth || HD.covered(it, st, i));
      return `<div class="mrowx${f ? ' flag' : ''}${c.open === i ? ' open' : ''}${done ? (okd ? (f ? ' ok' : '') : ' bad') : ''}"><button class="mline2" data-h="row" data-i="${i}" ${done ? 'disabled' : ''} aria-expanded="${c.open === i}"><b class="mono mref">${l.ref}</b><b class="num mn">${money(l.n)}</b><span class="mwhat">${t(l.what)}</span><span class="mmeta small"><span>${t(l.date)}</span> · <span class="mcol">${t(l.col)}</span></span></button>
        ${r ? `<div class="mflag"><span class="chip ${done ? (okd ? 'ok' : 'bad') : 'acc'}">${done && !okd && !truth ? tt('This line was fine', 'Dòng này đúng') : t(r.t)}</span></div>` : done && truth && !okd ? `<div class="mflag"><span class="chip bad">${tt('Missed', 'Bỏ sót')}: ${t(it.reasons.find(x => x.k === truth).t)}</span></div>` : ''}
        ${c.open === i && !done ? `<div class="mwhy" role="group" aria-label="What is wrong with ${l.ref}?">${it.reasons.map(x => `<button class="btn sm ${f === x.k ? 'acc' : 'ghost'}" data-h="why" data-i="${i}" data-k="${x.k}" aria-pressed="${f === x.k}">${t(x.t)}</button>`).join('')}<button class="btn sm ghost" data-h="fine" data-i="${i}">${tt('This line is fine', 'Dòng này đúng')}</button></div>` : ''}</div>`;
    };
    return `${it.note ? `<p class="small mnote">${t(it.note)}</p>` : ''}<div class="mt"><section><h4>${tt('Documents', 'Chứng từ')}</h4><div class="mdocs">${it.docs.map(doc).join('')}</div></section>
      <section><h4>${t(it.title)} ${done ? '' : `<span class="chip ${n === b ? 'ok' : ''}">${tt(`${n} of ${b} marked`, `Đã đánh dấu ${n}/${b}`)}</span>`}</h4><div class="mled">${it.lines.map(row).join('')}</div></section></div>`;
  }
  /* a repeated entry may be flagged on either copy */
  HD.lineOk = (it, st, i) => { const l = it.lines[i], e = l.err || (l.grp ? 'dup' : null); return !!e && st.flags[i] === e; };
  HD.covered = (it, st, i) => it.lines[i].err === 'dup' && it.lines.some((l, k) => k !== i && l.ref === it.lines[i].ref && st.flags[k] === 'dup');

  function boardHTML(c) {
    const { it, st, done } = c, cards = cardsOf(it), amt = it.type === 'je' ? c.amount : 0;
    const face = (x, i) => `<span class="dca">${t(FR.accName(x.a))}</span>${x.n || amt ? `<b class="num">${U.fmt(x.n || amt)}</b>` : ''}`;
    const card = (x, i) => { const s = st.place[i], w = done && (s || null) !== (x.side || null); return `<button class="dc${c.sel === i ? ' sel' : ''}${done ? (w ? ' bad' : s ? ' ok' : ' off') : ''}" data-h="card" data-i="${i}" ${done ? 'disabled' : ''} aria-pressed="${c.sel === i}">${face(x, i)}</button>`; };
    const zone = (s, en, vi) => `<div class="dz ${s}${c.sel != null ? ' want' : ''}" data-side="${s}"><button class="dzh" data-h="zone" data-side="${s}" ${done ? 'disabled' : ''}><b>${en}</b> <span class="small">${tt(...vi)}</span></button><div class="dzc">${cards.map((x, i) => (st.place[i] === s ? card(x, i) : '')).join('')}${count(st, s) ? '' : `<div class="dzempty small">${c.sel != null ? tt('Tap to place it here', 'Bấm để đặt vào đây') : tt('Drop a card here', 'Thả thẻ vào đây')}</div>`}</div>${it.type === 'drag' ? `<div class="dzt"><span class="small">${tt('Total', 'Cộng')}</span><b class="num">${U.fmt(sum(it, st, s))}</b></div>` : ''}</div>`;
    const left = cards.map((x, i) => (st.place[i] ? '' : card(x, i))).join(''), d = sum(it, st, 'dr') - sum(it, st, 'cr'), any = Object.keys(st.place).length;
    return `<div class="dbd"><div class="dzs">${zone('dr', 'Dr', ['Debit', 'Nợ'])}${zone('cr', 'Cr', ['Credit', 'Có'])}</div>
      ${it.type === 'drag' && any && !done ? `<div class="dbal small ${d ? '' : 'ok'}">${d ? tt(`Difference: <b class="num">${U.fmt(Math.abs(d))}</b>`, `Lệch: ${U.fmt(Math.abs(d))}`) : tt('Dr and Cr agree.', 'Nợ và Có đã cân.')}</div>` : ''}
      ${done ? (left ? `<div class="dhand done">${left}</div>` : '') : `<div class="dhand">${left || `<span class="small muted">${tt('Every card is on the board. You may not need them all.', 'Mọi thẻ đã nằm trên bảng. Có thể không cần dùng hết.')}</span>`}</div><p class="tiny muted">${tt(it.type === 'drag' ? 'Drag a card to a side, or tap the card and then the side. Some cards are not needed. Tap a placed card to take it back.' : 'Drag one account to each side, or tap the account and then the side.', it.type === 'drag' ? 'Kéo thẻ vào một bên, hoặc bấm thẻ rồi bấm bên muốn đặt. Có thẻ thừa. Bấm thẻ đã đặt để lấy lại.' : 'Kéo mỗi tài khoản vào một bên, hoặc bấm tài khoản rồi bấm bên muốn đặt.')}</p>`}</div>`;
  }

  function talkHTML(c) {
    const { it, st, done } = c, p = c.face || { name: 'Client', av: {} }, tr = window.TK.trust(it, st.plays), last = st.plays.length ? it.cards[st.plays[st.plays.length - 1]] : null, left = TK.TRIES - st.plays.length, won = tr >= TK.NEED;
    const mood = !last ? 'neutral' : last.v > 0 ? '' : last.v < 0 ? 'sad' : 'neutral';
    return `<div class="tk"><div class="tkt">${env.avatar(p.av, 84, mood)}<div class="tkb"><div class="tiny muted">${esc(p.name)}</div><div class="tks">${t(last ? last.r : it.claim)}</div></div></div>
      ${last ? `<p class="tiny muted tkc">${tt(`They said: "${it.claim.en}"`, `Khách nói: "${it.claim.vi}"`)}</p>` : ''}
      <div class="tkm"><span class="small">${tt('Convinced', 'Bị thuyết phục')}</span><div class="mbar" role="img" aria-label="${tr} of 100"><i class="now" style="--a:0%;--b:${tr}%;width:${tr}%"></i><u style="left:${TK.NEED}%"></u></div><b class="num">${tr}%</b></div>
      ${done ? '' : `<p class="small muted" style="margin:6px 0 10px">${tt(`${left} ${left === 1 ? 'try' : 'tries'} left. The mark on the bar is where they agree.`, `Còn ${left} lượt. Vạch trên thanh là mức khách đồng ý.`)}</p>`}
      <div class="tkh">${it.cards.map((x, i) => { const u = st.plays.includes(i), g = x.v === 2 ? '+40' : x.v === 1 ? '+20' : x.v === 0 ? '0' : '−20', show = u || done; return `<div class="optrow"><button class="ev${u ? ' used' : ''}${show ? (x.v === 2 ? ' ok' : x.v < 0 ? ' bad' : '') : ''}" data-h="play" data-i="${i}" ${u || done || won || !left ? 'disabled' : ''}><span>${t(x.t)}</span>${show ? `<b class="num">${g}</b>` : ''}</button>${show ? '' : '<button class="vibtn" data-a="vi" aria-label="Show Vietnamese">VI</button>'}</div>`; }).join('')}</div></div>`;
  }
  function paint() {
    if (!cur || !cur.el.isConnected) return;
    const f = document.activeElement, k = f && cur.el.contains(f) ? [f.dataset.h, f.dataset.i, f.dataset.side, f.dataset.k] : null;
    cur.el.innerHTML = cur.it.type === 'match' ? matchHTML(cur) : cur.it.type === 'persuade' ? talkHTML(cur) : boardHTML(cur);
    if (k) { const n = [...cur.el.querySelectorAll('[data-h]')].find(b => b.dataset.h === k[0] && b.dataset.i === k[1] && b.dataset.side === k[2] && b.dataset.k === k[3] && !b.disabled); if (n) n.focus({ preventScroll: true }); }
  }
  /* opts: face (the client), amount (one figure for a plain two-line entry), done, onChange(state), onFinish() */
  HD.mount = function (el, it, st, opts = {}) { cur = Object.assign({ el, it, st, sel: null, open: null }, opts); el.onclick = click; el.onpointerdown = down; paint(); };
  HD.done = function () { if (!cur) return; cur.done = true; cur.sel = null; cur.open = null; paint(); };
  HD.repaint = paint;

  /* ---------- playing ---------- */
  let mute = 0;
  const changed = () => { paint(); if (cur.onChange) cur.onChange(cur.st); };
  function put(i, side) {
    const c = cur; if (!c || c.done) return;
    if (c.it.type === 'je' && side) Object.keys(c.st.place).forEach(k => { if (c.st.place[k] === side) delete c.st.place[k]; });
    if (side) c.st.place[i] = side; else delete c.st.place[i];
    c.sel = null; env.sound('tick'); changed();
  }
  function click(e) {
    const b = e.target.closest('[data-h]'), c = cur; if (!c || c.done || performance.now() < mute) return;
    if (!b) { const z = e.target.closest('.dz'); if (z && c.sel != null) put(c.sel, z.dataset.side); return; }
    if (b.disabled) return; const i = +b.dataset.i;
    if (b.dataset.h === 'row') { c.open = c.open === i ? null : i; return paint(); }
    if (b.dataset.h === 'why') { c.st.flags[i] = b.dataset.k; c.open = null; env.sound('tick'); return changed(); }
    if (b.dataset.h === 'fine') { delete c.st.flags[i]; c.open = null; return changed(); }
    if (b.dataset.h === 'card') { if (c.sel != null && c.sel !== i && c.st.place[i]) return put(c.sel, c.st.place[i]); if (c.st.place[i] && c.sel == null) return put(i, null); c.sel = c.sel === i ? null : i; return paint(); }
    if (b.dataset.h === 'zone') { if (c.sel == null) return env.toast(tt('Choose a card first.', 'Hãy chọn một thẻ trước.')); return put(c.sel, b.dataset.side); }
    if (b.dataset.h === 'play') {
      if (c.st.plays.length >= TK.TRIES || c.st.plays.includes(i)) return;
      c.st.plays.push(i); env.sound(c.it.cards[i].v > 0 ? 'ok' : 'low'); changed();
      if ((TK.trust(c.it, c.st.plays) >= TK.NEED || c.st.plays.length >= TK.TRIES) && c.onFinish) { const me = c; me.el.classList.add('wait'); setTimeout(() => { if (cur === me && me.el.isConnected && !me.done) { me.el.classList.remove('wait'); me.onFinish(); } }, 900); }
    }
  }
  function down(e) {
    const b = e.target.closest('.dc'), c = cur; if (!b || !c || c.done || e.button) return;
    const i = +b.dataset.i, x0 = e.clientX, y0 = e.clientY; let g = null, over = null;
    const move = v => {
      if (v.pointerId !== e.pointerId) return;
      if (!g) { if (Math.hypot(v.clientX - x0, v.clientY - y0) < 7) return; const r = b.getBoundingClientRect(); g = b.cloneNode(true); g.className = 'dc ghost'; g.style.width = r.width + 'px'; document.body.appendChild(g); b.classList.add('lift'); c.el.classList.add('dragging'); }
      g.style.transform = `translate(${v.clientX}px,${v.clientY}px) translate(-50%,-60%) rotate(-3deg)`;
      const hit = document.elementFromPoint(v.clientX, v.clientY), z = hit && hit.closest && hit.closest('.dz'); if (z !== over) { if (over) over.classList.remove('over'); if (z) z.classList.add('over'); over = z; } v.preventDefault();
    };
    const end = v => {
      if (v.pointerId !== e.pointerId) return;
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end);
      if (!g) return; g.remove(); c.el.classList.remove('dragging'); mute = performance.now() + 60; if (cur !== c) return;
      if (v.type === 'pointerup' && over) put(i, over.dataset.side); else if (v.type === 'pointerup' && c.st.place[i]) put(i, null); else paint();
    };
    document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  }
})();
