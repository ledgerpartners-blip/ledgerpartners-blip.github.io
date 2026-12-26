/* Ledger & Partners — question engine (bilingual: English first, Vietnamese second).
   All questions in the game are original content. */
(function () {
  const FR = (window.FR = { topics: {}, topicOrder: [], cases: {}, worksheets: {}, cards: [] });

  /* ---------- Bilingual text ----------
     A text is a plain string (same in both languages) or {en, vi}.
     Content files write it as a pair: ['English', 'Tiếng Việt']. */
  const L = (FR.L = x => (Array.isArray(x) && x.length === 2 && typeof x[0] === 'string' && typeof x[1] === 'string') ? { en: x[0], vi: x[1] } : x);
  FR.en = x => (x && typeof x === 'object' && 'en' in x ? x.en : x);
  FR.vi = x => (x && typeof x === 'object' && 'vi' in x ? x.vi : x);
  /* Join plain strings and ['English', 'Tiếng Việt'] pairs into one pair */
  FR.pair = (...parts) => [0, 1].map(i => parts.map(x => (Array.isArray(x) ? x[i] : x)).join(''));
  FR.cat = (...parts) => ({ en: parts.map(FR.en).join(''), vi: parts.map(FR.vi).join('') });

  /* ---------- Utilities ---------- */
  const U = (FR.U = {
    ri(a, b, step = 1) { const n = Math.floor((b - a) / step); return a + step * Math.floor(Math.random() * (n + 1)); },
    pick(a) { return a[Math.floor(Math.random() * a.length)]; },
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    round(x, dp = 0) { const f = Math.pow(10, dp); return Math.round(x * f + (x >= 0 ? 1e-9 : -1e-9)) / f; },
    fmt(n, dp = 0) { const s = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }); return n < 0 ? '(' + s + ')' : s; },
    money(n) { return (n < 0 ? '-$' : '$') + U.fmt(Math.abs(n)); },
    pct(n, dp = 0) { return U.fmt(n, dp) + '%'; },
    /* discount factors rounded to 3 dp, as in exam tables */
    df(r, n) { return Math.round(1000 / Math.pow(1 + r, n)) / 1000; },
    af(r, n) { let s = 0; for (let i = 1; i <= n; i++) s += 1 / Math.pow(1 + r, i); return Math.round(s * 1000) / 1000; },
    mEn(m) { return '1 ' + ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m]; },
    mVi(m) { return '1/' + m; },
    nice(x, step) { return Math.round(x / step) * step; },
    /* Financial table in both languages. A cell may be a pair ['English', 'Tiếng Việt']. */
    table(head, rows) {
      const build = i => {
        const v = c => (Array.isArray(c) ? c[i] : typeof c === 'number' ? U.fmt(c) : c);
        const tr = (cells, tag, cls) => `<tr${cls}>` + cells.map((c, j) => `<${tag}${j ? ' class="n"' : ''}>${v(c)}</${tag}>`).join('') + '</tr>';
        return '<table class="fs">' + (head ? '<thead>' + tr(head, 'th', '') + '</thead>' : '') +
          '<tbody>' + rows.map(r => tr(r.cells || r, 'td', r.bold ? ' class="b"' : '')).join('') + '</tbody></table>';
      };
      return [build(0), build(1)];
    }
  });

  /* ---------- Question builders ----------
     S(q, [correct, wrong1, wrong2, wrong3], explain)  single answer
     M(q, [corrects], [wrongs], explain)              select all that apply
     N({q, answer, dp, unit, distract, explain, hint}) calculation (typed or multiple choice)
     J(q, debitAccount, creditAccount, explain)       journal entry */
  const fix = o => { ['q', 'explain', 'hint', 'note'].forEach(k => { if (o[k] != null) o[k] = L(o[k]); }); if (o.opts) o.opts = o.opts.map(L); return o; };
  FR.S = (q, opts, explain, extra = {}) => fix(Object.assign({ type: 'mcq', q, opts, ans: 0, explain }, extra));
  FR.M = (q, correct, wrong, explain, extra = {}) => fix(Object.assign({ type: 'multi', q, opts: correct.concat(wrong), ans: correct.map((_, i) => i), explain }, extra));
  FR.N = o => fix(Object.assign({ type: 'num', dp: 0, unit: '$', distract: [] }, o));

  /* Chart of accounts: English name is the key, Vietnamese is shown as a subtitle */
  FR.ACC = {
    'Cash': 'Tiền', 'Property, plant and equipment': 'TSCĐ hữu hình', 'Accumulated depreciation': 'Khấu hao lũy kế', 'Depreciation expense': 'Chi phí khấu hao',
    'Revaluation surplus': 'Thặng dư đánh giá lại', 'Retained earnings': 'Lợi nhuận giữ lại', 'Revenue': 'Doanh thu', 'Contract liability': 'Nợ phải trả theo hợp đồng',
    'Trade receivables': 'Phải thu khách hàng', 'Trade payables': 'Phải trả người bán', 'Inventory': 'Hàng tồn kho', 'Cost of sales': 'Giá vốn hàng bán',
    'Finance costs': 'Chi phí tài chính', 'Loan': 'Nợ vay', 'Provision': 'Dự phòng', 'Tax expense': 'Chi phí thuế', 'Current tax payable': 'Thuế phải nộp',
    'Deferred tax liability': 'Thuế hoãn lại phải trả', 'Right-of-use asset': 'Tài sản quyền sử dụng', 'Lease liability': 'Nợ thuê tài sản',
    'Deferred income': 'Thu nhập chưa thực hiện', 'Other income': 'Thu nhập khác', 'Share capital': 'Vốn cổ phần', 'Share premium': 'Thặng dư vốn cổ phần',
    'Impairment loss': 'Chi phí suy giảm giá trị', 'Goodwill': 'Lợi thế thương mại', 'Investment in associate': 'Đầu tư vào công ty liên kết',
    'Share of profit of associate': 'Phần lãi từ công ty liên kết', 'Foreign exchange loss': 'Lỗ tỷ giá', 'Biological assets': 'Tài sản sinh học',
    'Fair value gain': 'Lãi thay đổi giá trị hợp lý', 'Financial asset': 'Đầu tư tài chính', 'Refund liability': 'Nợ phải hoàn tiền',
    'Asset held for sale': 'Tài sản giữ để bán', 'Distribution costs': 'Chi phí bán hàng', 'Research expense': 'Chi phí nghiên cứu', 'Intangible asset': 'Tài sản vô hình',
    'Investment property': 'Bất động sản đầu tư', 'Finance income': 'Thu nhập tài chính', 'Administrative expenses': 'Chi phí quản lý'
  };
  FR.accName = k => ({ en: k, vi: FR.ACC[k] || k });
  FR.J = (q, dr, cr, explain, extra = {}) => {
    const avoid = extra.avoid || []; delete extra.avoid;
    /* the wrong accounts are fixed by the question itself, so a paper code rebuilds the same list */
    let h = 0; for (const ch of String(q) + dr + cr) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0;
    const rank = a => { let v = h; for (const ch of a) v = (Math.imul(v ^ ch.charCodeAt(0), 2654435761)) | 0; return v; };
    const others = Object.keys(FR.ACC).filter(a => a !== dr && a !== cr && !avoid.includes(a)).sort((x, y) => rank(x) - rank(y)).slice(0, 6);
    return fix(Object.assign({ type: 'je', q, accts: [dr, cr].concat(others), ans: { dr: 0, cr: 1 }, explain }, extra));
  };
  const jeText = (d, c) => ({ en: `Dr ${d} / Cr ${c}`, vi: `Nợ ${FR.ACC[d] || d} / Có ${FR.ACC[c] || c}` });

  const UNITS = { c: ['cents', 'cent'], d: ['days', 'ngày'], x: ['times', 'lần'], sh: ['shares', 'cổ phiếu'] };
  FR.fmtVal = function (v, unit, dp) {
    if (unit === '$') return (v < 0 ? '-$' : '$') + U.fmt(Math.abs(U.round(v, dp)), dp);
    if (unit === '%') return U.fmt(v, dp) + '%';
    if (UNITS[unit]) return { en: U.fmt(v, dp) + ' ' + UNITS[unit][0], vi: U.fmt(v, dp) + ' ' + UNITS[unit][1] };
    return U.fmt(v, dp);
  };
  FR.unitLabel = u => (UNITS[u] ? { en: UNITS[u][0], vi: UNITS[u][1] } : u === '%' ? '%' : '');

  /* Distractor values for calculations shown as multiple choice */
  function numOptions(raw) {
    const dp = raw.dp || 0, key = v => U.round(v, dp).toFixed(dp);
    const seen = new Set([key(raw.answer)]), out = [];
    const add = v => {
      if (!isFinite(v)) return;
      const r = U.round(v, dp);
      if (raw.answer > 0 && r <= 0) return;
      const k = key(r); if (seen.has(k) || Math.abs(r - U.round(raw.answer, dp)) <= FR.tolFor(raw) * 1.5) return;
      seen.add(k); out.push(r);
    };
    (raw.distract || []).forEach(add);
    const a = raw.answer, step = dp ? Math.pow(10, -dp) : (Math.abs(a) >= 10000 ? 1000 : Math.abs(a) >= 1000 ? 100 : 1);
    for (const m of U.shuffle([1.1, 0.9, 1.25, 0.8, 1.5, 0.5, 1.2, 0.75])) { if (out.length >= 3) break; add(dp ? a * m : U.nice(a * m, step)); }
    let k = 1; while (out.length < 3) { add(a + k * step * 7); k++; }
    return out.slice(0, 3);
  }

  /* One playable instance of a question: shuffle options, choose typed or multiple choice */
  FR.instantiate = function (raw, mode = {}) {
    const q = JSON.parse(JSON.stringify(raw));
    if (q.type === 'num') {
      if (mode.forceMcq || (!mode.forceInput && Math.random() < 0.5)) {
        const vals = [q.answer].concat(numOptions(q)), order = U.shuffle([0, 1, 2, 3]);
        q.opts = order.map(i => FR.fmtVal(vals[i], q.unit, q.dp)); q.ans = order.indexOf(0); q.type = 'mcq'; q.fromNum = true;
      }
      return q;
    }
    if (q.type === 'je') {
      const dr = q.accts[q.ans.dr], cr = q.accts[q.ans.cr];
      if (mode.forceMcq) {
        const others = q.accts.filter(a => a !== dr && a !== cr);
        const pairs = [[dr, cr], [cr, dr], [dr, U.pick(others)], [U.pick(others), cr]], seen = new Set(), opts = [];
        const add = p => { const t = p[0] + '|' + p[1]; if (p[0] !== p[1] && !seen.has(t)) { seen.add(t); opts.push(jeText(p[0], p[1])); } };
        pairs.forEach(add); while (opts.length < 4) add([U.pick(others), U.pick(others)]);
        const order = U.shuffle([0, 1, 2, 3]);
        q.opts = order.map(i => opts[i]); q.ans = order.indexOf(0); q.type = 'mcq'; q.fromJe = true;
        return q;
      }
      q.accts = U.shuffle(q.accts); q.ans = { dr: q.accts.indexOf(dr), cr: q.accts.indexOf(cr) };
      return q;
    }
    if ((q.type === 'mcq' || q.type === 'multi') && !q.keepOrder) {
      const order = U.shuffle(q.opts.map((_, i) => i));
      q.opts = order.map(i => q.opts[i]);
      if (q.type === 'mcq') q.ans = order.indexOf(q.ans); else q.ans = q.ans.map(a => order.indexOf(a)).sort((x, y) => x - y);
    }
    return q;
  };

  /* Read a typed number: 1,234 · 1 234 · 1.234 (thousands) · (500) or -500 for negatives */
  FR.parseNum = function (str, dp = 0) {
    if (str == null) return NaN;
    let s = String(str).trim().replace(/\$|cents?|%|days?|ngày|times|lần|shares|cổ phiếu/gi, '').replace(/\s+/g, '');
    if (!s) return NaN;
    let neg = false;
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
    if (s[0] === '-') { neg = true; s = s.slice(1); }
    const hasC = s.includes(','), hasD = s.includes('.');
    if (hasC && hasD) { if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.'); else s = s.replace(/,/g, ''); }
    else if (hasC) {
      if (/^\d{1,3}(,\d{3})+$/.test(s) && (dp === 0 || s.split(',').length > 2)) s = s.replace(/,/g, '');
      else if (/^\d+,\d+$/.test(s) && dp > 0) s = s.replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (hasD && /^\d{1,3}(\.\d{3})+$/.test(s) && dp === 0) s = s.replace(/\./g, '');
    if (!/^\d*\.?\d+$/.test(s)) return NaN;
    const v = parseFloat(s);
    return neg ? -v : v;
  };
  FR.tolFor = q => (q.tol != null ? q.tol : q.dp > 0 ? Math.pow(10, -q.dp) * 1.01 : Math.max(1, Math.abs(q.answer) * 0.0005));

  FR.grade = function (q, resp) {
    if (q.type === 'mcq') return resp === q.ans;
    if (q.type === 'multi') { if (!Array.isArray(resp)) return false; const a = resp.slice().sort((x, y) => x - y); return a.length === q.ans.length && a.every((v, i) => v === q.ans[i]); }
    if (q.type === 'je') return !!resp && resp.dr === q.ans.dr && resp.cr === q.ans.cr;
    if (q.type === 'num') { const v = FR.parseNum(resp, q.dp); return isFinite(v) && Math.abs(v - q.answer) <= FR.tolFor(q); }
    return false;
  };
  FR.answerText = function (q) {
    if (q.type === 'mcq') return q.opts[q.ans];
    if (q.type === 'multi') return FR.cat(...q.ans.flatMap((i, k) => (k ? [' · ', q.opts[i]] : [q.opts[i]])));
    if (q.type === 'num') return FR.fmtVal(q.answer, q.unit, q.dp);
    if (q.type === 'je') return jeText(q.accts[q.ans.dr], q.accts[q.ans.cr]);
    return '';
  };

  /* ---------- Content registry ---------- */
  FR.topic = function (t) {
    t.name = L(t.name);
    t.q = (t.q || []).map((x, i) => Object.assign(x, { id: t.id + '-s' + (i + 1), topic: t.id }));
    t.gens = t.gens || [];
    FR.topics[t.id] = t; FR.topicOrder.push(t.id);
  };
  FR.addQ = (topicId, list) => { const t = FR.topics[topicId]; list.forEach(x => t.q.push(Object.assign(x, { id: topicId + '-j' + (t.q.length + 1), topic: topicId }))); };
  FR.addCase = c => { FR.cases[c.id] = c; };
  FR.addWS = w => { FR.worksheets[w.id] = w; };
  FR.card = (topic, title, body, ref) => FR.cards.push({ id: 'K' + (FR.cards.length + 1), topic, title: L(title), body: L(body), ref });

  FR.genQuestion = function (topicId, gi) {
    const t = FR.topics[topicId], idx = gi == null ? Math.floor(Math.random() * t.gens.length) : gi;
    const raw = t.gens[idx]();
    return Object.assign(raw, { id: topicId + '-g' + (idx + 1), topic: topicId, generated: true });
  };
  /* true/false sets and sorting questions, put together from the statement bank */
  FR.mixQuestion = function (topicId, mi) {
    const t = FR.topics[topicId], idx = mi == null ? Math.floor(Math.random() * t.mix.length) : mi;
    return Object.assign(t.mix[idx](), { id: topicId + '-m' + (idx + 1), topic: topicId, generated: true });
  };
  /* everything a chapter can ask, in a fixed order: the question numbers on the chapter page */
  FR.itemIds = id => {
    const t = FR.topics[id], n = (list, k) => (list || []).map((x, i) => id + k + (i + 1));
    return t.q.map(q => q.id).concat(n(t.gens, '-g'), n(t.mix, '-m'));
  };
  FR.itemById = function (qid) {
    const m = /^([A-D]\d+)-([gm])(\d+)$/.exec(qid);
    if (m) return m[2] === 'g' ? FR.genQuestion(m[1], m[3] - 1) : FR.mixQuestion(m[1], m[3] - 1);
    return FR.topics[qid.split('-')[0]].q.find(q => q.id === qid);
  };
  /* n questions from a group of topics, mixing written questions with generated ones */
  FR.pool = function (topicIds, n, opts = {}) {
    const genShare = opts.genShare == null ? 0.4 : opts.genShare, seen = new Set(), out = [];
    const statics = U.shuffle(topicIds.flatMap(id => FR.topics[id].q.filter(q => !opts.types || opts.types.includes(q.type))));
    const made = topicIds.filter(id => FR.topics[id].gens.length || (!opts.types && FR.topics[id].mix && FR.topics[id].mix.length));
    const make = () => {
      const id = U.pick(made), t = FR.topics[id], mix = opts.types ? 0 : (t.mix || []).length;
      return mix && (!t.gens.length || Math.random() < 0.3) ? FR.mixQuestion(id) : FR.genQuestion(id);
    };
    let si = 0;
    for (let i = 0; i < n; i++) {
      if (made.length && (Math.random() < genShare || si >= statics.length)) {
        let q = make(); for (let k = 0; k < 8 && seen.has(q.id); k++) q = make(); /* a new kind each time while there are any left */
        seen.add(q.id); out.push(q);
      } else if (si < statics.length) out.push(statics[si++]);
      else break;
    }
    return out;
  };
  FR.makeCase = function (id) {
    const c = FR.cases[id], d = c.gen();
    d.id = id; d.title = L(d.title); d.scenario = L(d.scenario);
    d.qs.forEach((q, i) => { q.id = id + '-' + (i + 1); q.topic = q.topic || c.topic; q.caseId = id; });
    return d;
  };
})();
