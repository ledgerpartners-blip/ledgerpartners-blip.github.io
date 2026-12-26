/* Ledger & Partners: the numbered questions of each chapter, in groups. Loads after every question bank.
   Ids never change meaning, because players' progress is saved under them:
     B1-s3, B1-j12   written questions
     B1-g5, B1-g5v3  calculation type 5 with its first, third... fixed set of figures
     B1-m2           a set of statements or a sorting question
     B1-t9           true or false, on statement 9
     B1-f9           false statement 9: choose the right correction
     B1-r12          written journal B1-j12 turned round: which event does the entry record?
   Add new questions, types and statements at the end of their lists only. */
(function () {
  const FR = window.FR, { U } = FR, T = (en, vi) => ({ en, vi });
  FR.SETS = 5; /* fixed sets of figures for each calculation type */

  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const words = s => new Set(s.toLowerCase().replace(/[^a-z ]/g, ' ').split(' ').filter(w => w.length > 4).map(w => w.slice(0, 6)));
  const alike = (a, b) => { const x = words(a), y = words(b); let n = 0; x.forEach(w => { if (y.has(w)) n++; }); return n / Math.max(1, Math.min(x.size, y.size)); };

  /* the v-th different set of figures for a calculation type: always the same one */
  const fixedCalc = (id, i, v) => {
    const seen = new Set(); let q = null;
    for (let s = 0, n = 0; n < v && s < 300; s++) {
      const r = FR.seeded(hash(`${id}-g${i}.${s}`), () => FR.genQuestion(id, i - 1)), key = FR.en(r.q) + '|' + r.answer;
      if (!seen.has(key)) { seen.add(key); n++; q = r; }
    }
    return q;
  };
  const truth = (id, i) => {
    const r = FR.topics[id].facts[i - 1];
    return { type: 'mcq', keepOrder: true, q: T(`True or false?<br><b>${r[1]}.</b>`, `Đúng hay sai?<br><b>${r[2]}.</b>`), opts: [T('True', 'Đúng'), T('False', 'Sai')], ans: r[0] ? 0 : 1,
      explain: r[0] ? T('The statement is right as it stands.', 'Nhận định này đúng.') : T(r[3], r[4]) };
  };
  /* wrong corrections come from other false statements of the chapter that are clearly about something else */
  const others = (id, i) => {
    const r = FR.topics[id].facts[i - 1];
    return FR.topics[id].facts.filter((x, j) => !x[0] && j !== i - 1 && x[3] !== r[3] && alike(r[1], x[1] + ' ' + x[3]) < 0.34 && alike(r[3], x[3]) < 0.5);
  };
  const mistake = (id, i) => {
    const r = FR.topics[id].facts[i - 1], wrong = FR.seeded(hash(`${id}-f${i}`), () => { const out = []; for (const x of U.shuffle(others(id, i))) if (out.length < 3 && out.every(y => alike(x[3], y[3]) < 0.6)) out.push(x); return out; });
    return { type: 'mcq', q: T(`A trainee has written: “${r[1]}.” This is wrong. Which note puts it right?`, `Một thực tập sinh viết: “${r[2]}.” Câu này sai. Ghi chú nào sửa đúng?`), opts: [T(r[3], r[4])].concat(wrong.map(x => T(x[3], x[4]))), ans: 0,
      explain: T('The other notes are true, but they answer different mistakes.', 'Các ghi chú còn lại đúng, nhưng dùng để sửa lỗi khác.') };
  };
  /* the event in a journal question, without the closing instruction */
  const ASK = /^(What|How|Record|Which|Correct|Remove|On which|In the consolidated .*(what|how))\b/i, ASKV = /(\?|^(Ghi|Loại|Sửa|Hãy|Bút toán|Trên|Theo) .*)$/;
  const event = q => {
    const cut = (s, re) => { const p = s.split(/(?<=[.?;])\s+/), keep = p.filter((x, i) => !(i > 0 && re.test(x))); return keep.length < p.length && !/\?$/.test(keep.join(' ')) ? keep.join(' ') : null; };
    const en = cut(FR.en(q.q), ASK), vi = cut(FR.vi(q.q), ASKV);
    return en && vi ? T(en, vi) : null;
  };
  const pairOf = q => q.accts[q.ans.dr] + '|' + q.accts[q.ans.cr];
  let events = null;
  const allEvents = () => events || (events = FR.topicOrder.flatMap(id => FR.topics[id].q.filter(q => q.type === 'je').map(q => ({ id: q.id, topic: id, q, ev: event(q), pair: pairOf(q) }))).filter(x => x.ev));
  const reverse = (id, i) => {
    const me = allEvents().find(x => x.id === `${id}-j${i}`), seen = new Set([me.pair]);
    const wrong = FR.seeded(hash(`${id}-r${i}`), () => {
      const near = U.shuffle(allEvents().filter(x => x.topic === id)), far = U.shuffle(allEvents().filter(x => x.topic !== id && x.topic[0] === id[0])).concat(U.shuffle(allEvents()));
      return near.concat(far).filter(x => { if (seen.has(x.pair)) return false; seen.add(x.pair); return true; }).slice(0, 3);
    });
    const [dr, cr] = me.pair.split('|'), a = x => T(x, FR.ACC[x]);
    return { type: 'mcq', q: FR.cat(T('Which event does this entry record?', 'Bút toán này ghi nhận sự kiện nào?'), '<br><b>', T('Dr ', 'Nợ '), a(dr), '<br>', T('Cr ', 'Có '), a(cr), '</b>'), opts: [me.ev].concat(wrong.map(x => x.ev)), ans: 0, explain: me.q.explain };
  };

  /* groups of one chapter, in the order they are shown */
  const cache = {};
  FR.itemGroups = id => {
    if (cache[id]) return cache[id];
    const t = FR.topics[id], facts = t.facts || [], ids = (list, k) => (list || []).map((x, i) => id + k + (i + 1));
    const groups = [
      { k: 'core', name: T('Rules and short scenarios', 'Lý thuyết và tình huống ngắn'), ids: t.q.filter(q => q.type !== 'je').map(q => q.id) },
      { k: 'truth', name: T('True or false', 'Đúng hay sai'), ids: facts.map((r, i) => `${id}-t${i + 1}`) },
      { k: 'fix', name: T('Correct the trainee', 'Sửa lỗi cho thực tập sinh'), ids: facts.map((r, i) => (!r[0] && mistake(id, i + 1).opts.length === 4 ? `${id}-f${i + 1}` : null)).filter(Boolean) },
      { k: 'je', name: T('Journal entries', 'Bút toán'), ids: t.q.filter(q => q.type === 'je').map(q => q.id).concat(allEvents().filter(x => x.topic === id).map(x => x.id.replace('-j', '-r'))) },
      { k: 'mix', name: T('Sets of statements', 'Nhóm nhận định'), ids: ids(t.mix, '-m') }];
    for (let v = 1; v <= FR.SETS; v++) groups.push({ k: 'calc', set: v, name: T(`Calculations, set ${v}`, `Bài tính, bộ ${v}`), ids: ids(t.gens, '-g').map(x => (v > 1 ? x + 'v' + v : x)) });
    return (cache[id] = groups.filter(g => g.ids.length));
  };
  const flat = {}, sets = {}, order = {};
  FR.itemIds = id => flat[id] || (flat[id] = FR.itemGroups(id).flatMap(g => g.ids));
  FR.isItem = qid => { const id = String(qid).split('-')[0]; return !!FR.topics[id] && (sets[id] || (sets[id] = new Set(FR.itemIds(id)))).has(qid); };
  /* working order: every kind of question spread evenly, a new set of figures only after the one before */
  FR.itemOrder = id => {
    if (order[id]) return order[id];
    const g = FR.itemGroups(id), lanes = g.filter(x => x.k !== 'calc').map(x => x.ids).concat([g.filter(x => x.k === 'calc').flatMap(x => x.ids)]);
    return (order[id] = lanes.flatMap((ids, n) => ids.map((q, i) => [(i + 0.5) / ids.length, n, q])).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]));
  };
  FR.itemById = function (qid) {
    const m = /^([A-D]\d+)-([gmtfr])(\d+)(?:v(\d+))?$/.exec(qid);
    if (!m) return FR.topics[qid.split('-')[0]].q.find(q => q.id === qid);
    const id = m[1], i = +m[3], q = m[2] === 'g' ? fixedCalc(id, i, +(m[4] || 1)) : m[2] === 'm' ? FR.seeded(hash(qid), () => FR.mixQuestion(id, i - 1)) : m[2] === 't' ? truth(id, i) : m[2] === 'f' ? mistake(id, i) : reverse(id, i);
    return Object.assign(q, { id: qid, topic: id, generated: false, item: true });
  };
})();
