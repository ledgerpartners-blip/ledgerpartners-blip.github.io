/* Ledger & Partners — the office: desk, inbox, clients, chat, calls, meetings, handbook, review notes, training, career */
(function () {
  'use strict';
  const U = FR.U, G = FR.G, P = G.people, KEY = 'ledger_v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = s => document.querySelector(s);

  /* ============ Language ============ */
  const t = x => (x == null ? '' : typeof x !== 'object' ? String(x) : `${x.en}<span class="vi">${x.vi}</span>`);
  const tt = (en, vi) => t({ en, vi });
  const ot = x => (typeof x !== 'object' ? String(x) : S.lang === 'en' ? x.en : `${x.en} · ${x.vi}`);
  const fill = (x, v) => {
    const f = (s, lg) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] == null ? m : typeof v[k] === 'object' ? v[k][lg] : v[k]));
    return typeof x === 'string' ? f(x, 'en') : { en: f(x.en, 'en'), vi: f(x.vi, 'vi') };
  };

  /* Vietnamese is always in the page; the mode decides when it shows: 'tap' (on demand), 'both' or 'en' */
  const LANGS = ['tap', 'both', 'en'], LANGNAME = { tap: 'EN, tap for VI', both: 'EN + VI', en: 'EN only' };
  function langClass() { document.body.classList.toggle('lang-en', S.lang === 'en'); document.body.classList.toggle('lang-tap', S.lang === 'tap'); }
  function setLang(v) {
    S.lang = v; save(); langClass(); document.querySelectorAll('.vi.show').forEach(x => x.classList.remove('show'));
    document.querySelectorAll('[data-a="setLang"]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    refreshBar();
  }
  const langPick = () => `<div class="langpick" role="group" aria-label="Language">${[['tap', 'English, tap for Vietnamese', 'Tiếng Anh, chạm để xem tiếng Việt'], ['both', 'English + Vietnamese', 'Tiếng Anh + tiếng Việt'], ['en', 'English only', 'Chỉ tiếng Anh']].map(x => `<button class="btn ghost sm" aria-pressed="${S.lang === x[0]}" data-a="setLang" data-v="${x[0]}">${x[1]}<small>${x[2]}</small></button>`).join('')}</div>`;
  const viIn = el => [...el.children].filter(x => x.classList.contains('vi'));
  function flipVi(list) { const on = !list.some(x => x.classList.contains('show')); list.forEach(x => x.classList.toggle('show', on)); return on; }
  /* tap a sentence to see it in Vietnamese; hold a button for the same, since a tap presses it */
  let held = 0;
  document.addEventListener('click', e => {
    if (performance.now() < held) { e.preventDefault(); e.stopPropagation(); held = 0; return; }
    if (S.lang !== 'tap') return;
    const v = e.target.closest('.vibtn'); if (v) { e.preventDefault(); e.stopPropagation(); const on = flipVi([...v.parentNode.querySelectorAll('.vi')]); v.classList.toggle('on', on); v.setAttribute('aria-expanded', on); return; }
    if (e.target.closest('button,a,input,select,textarea,summary,label,canvas,[data-a],[data-h],[data-cell]')) return;
    for (let n = e.target, i = 0; n && n !== document.body && i < 4; n = n.parentElement, i++) { const l = viIn(n); if (l.length) { flipVi(l); return; } }
  }, true);
  document.addEventListener('pointerdown', e => {
    if (S.lang !== 'tap') return;
    const b = e.target.closest('button,summary,label'); if (!b || !b.querySelector('.vi') || e.button) return;
    const x = e.clientX, y = e.clientY, stop = () => { clearTimeout(tm); document.removeEventListener('pointermove', mv, true); document.removeEventListener('pointerup', stop, true); document.removeEventListener('pointercancel', stop, true); }, mv = v => { if (Math.hypot(v.clientX - x, v.clientY - y) > 7) stop(); };
    const tm = setTimeout(() => { flipVi([...b.querySelectorAll('.vi')]); held = performance.now() + 1500; stop(); }, 480);
    document.addEventListener('pointermove', mv, true); document.addEventListener('pointerup', stop, true); document.addEventListener('pointercancel', stop, true);
  }, true);
  document.addEventListener('contextmenu', e => { if (performance.now() < held) e.preventDefault(); });
  document.addEventListener('pointerover', e => {
    const b = e.target.closest && e.target.closest('button'); if (!b || b.title || S.lang !== 'tap') return;
    const v = [...b.querySelectorAll('.vi')].map(x => x.textContent.trim()).filter(Boolean).join(' · '); if (v) b.title = v;
  });

  /* ============ Save data ============ */
  const DEF = () => ({
    v: 1, name: '', av: { skin: '#f3cdb0', hair: '#1f1713', style: 'messy', shirt: '#1c1c22', outfit: 'hoodie', earring: true }, lang: 'tap', langv: 2, sound: true, onboarded: false, seen: {},
    xp: 0, cash: 150, day: 1, clock: 0, active: null, eng: {}, inbox: [], chat: [], seq: 1,
    items: { hint: 2, senior: 2 }, review: {}, ts: {}, ach: {}, cardsSeen: {}, endings: {}, lq: null, exam: null, longBest: {}, longSet: {}, extra: [], papers: [], chap: {}, chapB: {},
    office: { own: [], place: {}, theme: {}, st: {} },
    story: { rep: G.STORY_START.rep, rel: G.STORY_START.rel, choices: {}, flags: {} },
    cnt: { tasks: 0, right: 0, streak: 0, maxStreak: 0, je: 0, reviewed: 0, meetings: 0 }, best: { blitz: 0 },
    today: { tasks: 0, right: 0, mins: 0, earned: 0, sat: 0 }, pendingCall: null
  });
  let S = load();
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) {
        const d = DEF(), o = s.office || {};
        if (!o.st && s.onboarded) o.st = UPG.fromOld(o.own || []);
        if (o.own) o.own = o.own.filter(i => !UPG.old.includes(i)); s.office = o;
        /* saves from before "tap to see Vietnamese": move them over once and tell the player */
        if (s.langv !== 2) { if (s.lang === 'both' && s.onboarded) s.langNote = true; if (s.lang === 'both') s.lang = 'tap'; s.langv = 2; }
        if (!s.seen) s.seen = s.onboarded && s.day > 1 ? { keys: 1 } : {};
        for (const k in d) if (s[k] == null) s[k] = d[k]; ['items', 'cnt', 'best', 'story', 'today', 'office'].forEach(k => { s[k] = Object.assign(d[k], s[k]); }); return s; }
    } catch (e) { /* ignore */ }
    return DEF();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } }

  /* ============ Sound ============ */
  let actx = null;
  function beep(notes) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let tm = actx.currentTime;
      notes.forEach(([f, d, type]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.09, tm); g.gain.exponentialRampToValueAtTime(0.001, tm + d);
        o.connect(g); g.connect(actx.destination); o.start(tm); o.stop(tm + d); tm += d * 0.85;
      });
    } catch (e) { /* no audio */ }
  }
  const SFX = { mail: () => beep([[988, .08], [1319, .16]]), ok: () => beep([[660, .08], [880, .14]]), bad: () => beep([[240, .15, 'triangle'], [180, .2, 'triangle']]),
    win: () => beep([[523, .1], [659, .1], [784, .1], [1046, .3]]), ring: () => beep([[880, .12], [0.01, .05], [880, .12], [0.01, .3], [880, .12], [0.01, .05], [880, .12]]), stamp: () => beep([[110, .2, 'square']]) };

  /* ============ Drawing ============ */
  const avatar = (a, size = 44, mood = '') => Faces.svg(a, size, mood);
  const meAv = () => Object.assign({}, S.av);
  const avOf = id => (id === 'me' ? meAv() : P[id].av);
  const logo = (c, s = 44) => `<div class="logo-c" style="background:${c.color};width:${s}px;height:${s}px;font-size:${Math.round(s / 3)}px">${c.mark}</div>`;
  const ICON = {
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    shop: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6M9 20v-6h6v6"/><path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>',
    home: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    inbox: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    clients: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
    chat: '<path d="M4 5h16v11H9.5L4 20z"/><path d="M8 9.5h8M8 12.5h5"/>',
    book: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
    notes: '<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5M8 9h8M8 12h5"/>',
    train: '<path d="m2 9.5 10-5 10 5-10 5z"/><path d="M6 11.5v4.8c3.4 2.4 8.6 2.4 12 0v-4.8M21.5 10v5"/>',
    career: '<rect x="4.5" y="3" width="15" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17.2c1.3-2.4 6.7-2.4 8 0"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  function roomSVG() {
    return `<svg class="bg" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="1200" height="260" fill="light-dark(#e6e9ed,#1a1c20)"/>
      <rect x="60" y="14" width="1080" height="120" rx="6" fill="var(--sky2)" opacity=".85"/>
      <circle cx="640" cy="118" r="34" fill="#ff4f00" opacity=".85"/>
      <g fill="var(--mid)"><rect x="80" y="78" width="70" height="56"/><rect x="158" y="56" width="50" height="78"/><rect x="216" y="88" width="90" height="46"/><rect x="420" y="70" width="60" height="64"/><rect x="488" y="92" width="70" height="42"/>
      <rect x="760" y="66" width="80" height="68"/><rect x="848" y="88" width="60" height="46"/><rect x="916" y="52" width="90" height="82"/><rect x="1014" y="80" width="110" height="54"/></g>
      <g fill="var(--frame)"><rect x="60" y="130" width="1080" height="8"/><rect x="60" y="10" width="1080" height="6"/><rect x="326" y="14" width="8" height="120"/><rect x="596" y="14" width="8" height="120"/><rect x="866" y="14" width="8" height="120"/></g>
      <path d="M-20 262 Q600 176 1220 262z" fill="light-dark(#8b6b4e,#3d2c1f)"/><path d="M-20 262 Q600 184 1220 262" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>
    </svg>`;
  }

  /* ============ Helpers ============ */
  let toastT = null;
  function toast(html, ms = 2800) {
    document.querySelectorAll('.toast').forEach(x => x.remove());
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = html; document.body.appendChild(d);
    clearTimeout(toastT); toastT = setTimeout(() => d.remove(), ms);
  }
  let modalCb = {};
  function modal(html, cls = '') {
    closeModal();
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'modal';
    m.innerHTML = `<div class="card ${cls}" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m);
    const f = m.querySelector('input,button'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 30);
  }
  function closeModal() { const m = $('#modal'); if (m) m.remove(); }
  const client = id => G.clients.find(c => c.id === id) || (S.extra || []).find(c => c.id === id);
  const topicName = id => (FR.topics[id] ? FR.topics[id].name : '');
  const rankIdx = () => { let i = 0; G.ranks.forEach((r, k) => { if (S.xp >= r[0]) i = k; }); return i; };
  const rankName = () => (S.ach.partner ? { en: 'Partner', vi: 'Partner' } : G.ranks[rankIdx()][1]);
  const DAYS = [['Monday', 'Thứ Hai'], ['Tuesday', 'Thứ Ba'], ['Wednesday', 'Thứ Tư'], ['Thursday', 'Thứ Năm'], ['Friday', 'Thứ Sáu']].map(FR.L);
  const engDay = () => (S.active ? S.eng[S.active].day : 0);
  const clockStr = () => { const m = 510 + S.clock; return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  const money = n => '$' + U.fmt(n);
  function addXP(n) {
    const before = rankIdx(); S.xp += Math.round(n);
    if (rankIdx() > before) {
      if (World.confetti) World.confetti();
      /* wait for any open dialog, so the popup never replaces the end-of-day summary */
      const promote = () => { if ($('#modal')) return setTimeout(promote, 700); SFX.win(); modal(`<div style="text-align:center"><div class="bigstamp">PROMOTED</div><h2 style="margin-top:18px">${t(G.ranks[rankIdx()][1])}</h2><p>${tt('Mai: "Congratulations! The partners noticed your work."', 'Chị Mai: "Chúc mừng em! Các partner đã ghi nhận công việc của em."')}</p><button class="btn acc" data-a="close">${tt('Thank you', 'Cảm ơn chị')}</button></div>`); };
      setTimeout(promote, 500);
      pushChat('mai', { en: `Congratulations on your promotion to ${G.ranks[rankIdx()][1].en}! 🎉`, vi: `Chúc mừng em được thăng chức lên ${G.ranks[rankIdx()][1].vi}! 🎉` });
    }
  }
  function pushChat(from, text, extra = {}) { S.chat.push(Object.assign({ from, text, day: S.day, time: clockStr() }, extra)); if (S.chat.length > 120) S.chat.shift(); S.unreadChat = (S.unreadChat || 0) + (from === 'me' ? 0 : 1); }

  /* ============ Achievements ============ */
  const ACH = [
    ['first', ['First correct reply', 'Trả lời đúng email đầu tiên'], ['Get your first email task right', 'Làm đúng một việc trong email']],
    ['ten', ['Getting the hang of it', 'Bắt nhịp'], ['10 correct tasks', '10 công việc làm đúng']],
    ['fifty', ['Reliable pair of hands', 'Người đáng tin cậy'], ['50 correct tasks', '50 công việc làm đúng']],
    ['streak5', ['On a roll', 'Phong độ cao'], ['5 correct answers in a row', '5 câu đúng liên tiếp']],
    ['je10', ['Debits on the left', 'Nợ bên trái'], ['10 journal entries right', 'Định khoản đúng 10 bút toán']],
    ['eng1', ['First sign-off', 'Ký hồ sơ đầu tiên'], ['Complete an engagement', 'Hoàn thành một hợp đồng kiểm toán']],
    ['eng2', ['Two files closed', 'Đóng hai hồ sơ'], ['Complete two engagements', 'Hoàn thành hai hợp đồng kiểm toán']],
    ['perfect', ['Committee favourite', 'Được ủy ban tín nhiệm'], ['Answer all 5 meeting questions right', 'Trả lời đúng cả 5 câu trong buổi họp']],
    ['ethics', ['Integrity first', 'Chính trực trên hết'], ['Choose principle on an ethics call', 'Chọn nguyên tắc trong một cuộc gọi đạo đức']],
    ['cards', ['Well read', 'Đọc kỹ sổ tay'], ['Unlock every handbook card available', 'Mở mọi thẻ sổ tay hiện có']],
    ['review20', ['Nothing left behind', 'Không bỏ sót'], ['Clear 20 review notes', 'Xử lý 20 ghi chú rà soát']],
    ['blitz15', ['Espresso mind', 'Đầu óc espresso'], ['Score 15+ in the coffee-break challenge', 'Đạt 15 điểm trở lên ở thử thách giờ giải lao']],
    ['rich', ['Rainy-day fund', 'Quỹ dự phòng'], ['Hold $3,000 in cash', 'Có $3.000 tiền mặt']],
    ['senior', ['Moving up', 'Thăng tiến'], ['Reach Senior Associate', 'Lên Trợ lý kiểm toán cao cấp']],
    ['deco', ['Making it home', 'Như ở nhà'], ['Buy your first thing for the office', 'Mua món đồ đầu tiên cho văn phòng']],
    ['pet', ['Chief morale officer', 'Trưởng phòng tinh thần'], ['Bring Coupon the corgi to work', 'Đưa chó corgi Coupon đến công ty']],
    ['rescue', ['Company doctor', 'Bác sĩ doanh nghiệp'], ['Sign off a client that will be thriving a year later', 'Ký hồ sơ cho một công ty phát triển tốt sau một năm']],
    ['build', ['First upgrade', 'Nâng cấp đầu tiên'], ['Take one part of the office up a level', 'Nâng một khu trong văn phòng lên một cấp']],
    ['builtall', ['Built it all', 'Xây trọn vẹn'], ['Take all seven areas to level 5', 'Nâng cả bảy khu lên cấp 5']],
    ['dream', ['Dream office', 'Văn phòng trong mơ'], ['Reach the top office level', 'Đạt cấp văn phòng cao nhất']]
  ].map(a => [a[0], FR.L(a[1]), FR.L(a[2])]);
  function unlock(id) {
    if (S.ach[id]) return; const a = ACH.find(x => x[0] === id); if (!a) return;
    S.ach[id] = Date.now(); S.cash += 50; save();
    setTimeout(() => toast(`<b>${tt(`Achievement: ${a[1].en}`, `Thành tích: ${a[1].vi}`)}</b><span class="tiny" style="opacity:.7">+$50</span>`), 900);
  }
  function checkAch() {
    const c = S.cnt;
    if (c.right >= 10) unlock('ten'); if (c.right >= 50) unlock('fifty'); if (c.maxStreak >= 5) unlock('streak5'); if (c.je >= 10) unlock('je10');
    const done = Object.values(S.eng).filter(e => e.stars).length; if (done >= 1) unlock('eng1'); if (done >= 2) unlock('eng2');
    if (c.reviewed >= 20) unlock('review20'); if (S.cash >= 3000) unlock('rich'); if (rankIdx() >= 2) unlock('senior');
    if (availCards().length && availCards().every(cardOpen)) unlock('cards');
  }

  /* ============ Handbook ============ */
  const readyTopics = () => G.clients.filter(c => c.ready).flatMap(c => c.topics);
  const availCards = () => FR.cards.filter(k => readyTopics().includes(k.topic));
  const cardOpen = k => ((S.ts[k.topic] || {}).c || 0) >= 3 || G.clients.some(c => c.topics.includes(k.topic) && S.eng[c.id] && S.eng[c.id].stars);
  function cardHTML(k) {
    if (!cardOpen(k)) return `<div class="kc locked"><b>${t(k.title)}</b><div class="tiny" style="margin-top:6px">${tt(`Answer 3 questions on ${topicName(k.topic).en} correctly to unlock.`, `Trả lời đúng 3 câu về ${topicName(k.topic).vi} để mở.`)}</div></div>`;
    const isNew = !S.cardsSeen[k.id];
    return `<div class="kc ${isNew ? 'new' : ''}"><b>${t(k.title)}</b><div style="margin-top:6px">${t(k.body)}</div><span class="ref">${esc(k.ref)}</span></div>`;
  }

  /* ============ Questions: render, read, mark ============ */
  let A = null; // the question being answered
  function qMeta(inst) {
    const kind = inst.type === 'match' ? tt('Check the documents', 'Đối chiếu chứng từ') : inst.type === 'drag' ? tt('Build the entry', 'Lập bút toán') : inst.type === 'persuade' ? tt('Win them over', 'Thuyết phục khách') : inst.type === 'je' ? tt('Journal entry', 'Định khoản') : inst.type === 'multi' ? tt('Select all that apply', 'Chọn tất cả đáp án đúng') : inst.type === 'num' ? tt('Enter a figure', 'Nhập số') : inst.fromNum ? tt('Calculation', 'Bài tính') : tt('Single answer', 'Một đáp án');
    return `<div class="row" style="margin-bottom:8px"><span class="chip">${t(topicName(inst.topic))}</span>${FR.topics[inst.topic] && FR.topics[inst.topic].std !== topicName(inst.topic).en ? `<span class="chip">${esc(FR.topics[inst.topic].std)}</span>` : ''}<span class="chip acc">${kind}</span></div>`;
  }
  const optRow = (attrs, k, html, vi = true) => `<div class="optrow"><button class="opt" ${attrs}><span class="k">${k}</span><span>${html}</span></button>${vi ? '<button class="vibtn" data-a="vi" aria-label="Show Vietnamese" aria-expanded="false">VI</button>' : ''}</div>`;
  function answerHTML(inst) {
    if (inst.type === 'mcq' || inst.type === 'multi') {
      return `<div class="opts" id="opts">${inst.opts.map((o, i) => optRow(`data-a="pick" data-i="${i}"`, inst.type === 'multi' ? '' : String.fromCharCode(65 + i), t(o), !!o && typeof o === 'object')).join('')}</div>`;
    }
    if (inst.type === 'num') {
      const unit = FR.unitLabel(inst.unit);
      return `<div class="sheet"><div class="sh"><div class="hd"></div><div class="hd">A</div><div class="hd">B</div></div>
        <div class="sh"><div class="hd">1</div><div>${tt('Prepared by', 'Người lập')}</div><div>${esc(S.name || 'You')}</div></div>
        <div class="sh"><div class="hd">2</div><div>${tt('Result', 'Kết quả')} ${inst.unit === '$' ? '($)' : unit ? `(${t(unit)})` : ''}</div><div><input id="numIn" inputmode="decimal" autocomplete="off" placeholder="${inst.dp ? '0.00' : '0'}" aria-label="Answer"></div></div></div>
        <div class="tiny muted" style="margin-top:6px">${tt(`Use 12,500 or 12500. Negative: -500 or (500).${inst.dp ? ` Round to ${inst.dp} decimal place${inst.dp > 1 ? 's' : ''}.` : ''}`, `Nhập 12,500 hoặc 12500. Số âm: -500 hoặc (500).${inst.dp ? ` Làm tròn ${inst.dp} chữ số thập phân.` : ''}`)}</div>
        <button class="btn ghost sm wpbtn" data-a="workpaper">▦ ${tt('Open spreadsheet', 'Mở bảng tính')}</button>`;
    }
    if (Hands.is(inst)) return `<div id="hands" class="hands"></div>${inst.type === 'je' && jeAmount(inst) ? `<button class="btn ghost sm wpbtn" data-a="workpaper">▦ ${tt('Open journal sheet', 'Mở bảng bút toán')}</button>` : ''}`;
    return '';
  }
  /* box: where a half-finished answer is kept (an email, a correction) */
  function newA(raw, inst, mode, onDone, box) {
    A = { raw, inst, mode, onDone, sel: null, multi: new Set(), used: {}, done: false, box };
    if (Hands.is(inst)) { A.st = box && box.draft ? Object.assign(Hands.fresh(), box.draft) : Hands.fresh(); showHands(); }
    return A;
  }
  const facing = topic => { const c = (S.active && client(S.active)) || G.clients.find(x => x.topics.includes(topic)) || G.clients[0]; return P[c.contact]; };
  function showHands() {
    const el = $('#hands'), me = A; if (!el) return;
    Hands.mount(el, A.inst, A.st, { done: A.done, amount: A.inst.type === 'je' ? jeAmount(A.inst) : 0, face: facing(A.inst.topic), onChange: st => { if (me.box) { me.box.draft = st; save(); } }, onFinish: () => { if (A === me) submit(); } });
  }
  Hands.init({ t, tt, esc, avatar, toast, sound: k => (k === 'ok' ? beep([[620, .06], [780, .08]]) : k === 'low' ? beep([[260, .1, 'triangle']]) : beep([[520, .04]])) });
  function pick(i) {
    if (!A || A.done) return;
    const btns = document.querySelectorAll('#opts .opt'); if (!btns[i] || btns[i].disabled) return;
    if (A.inst.type === 'mcq') { A.sel = i; btns.forEach((b, k) => b.classList.toggle('sel', k === i)); if (A.mode === 'blitz') return submit(); }
    else { A.multi.has(i) ? A.multi.delete(i) : A.multi.add(i); btns.forEach((b, k) => { b.classList.toggle('sel', A.multi.has(k)); b.querySelector('.k').textContent = A.multi.has(k) ? '✓' : ''; }); }
  }
  function readResp() {
    const it = A.inst;
    if (it.type === 'mcq') return A.sel;
    if (it.type === 'multi') return [...A.multi].sort((a, b) => a - b);
    if (it.type === 'num') { const el = $('#numIn'); return el ? el.value : ''; }
    if (Hands.is(it)) return Hands.resp(it, A.st);
  }
  function markAnswer(it, resp) {
    if (it.type === 'mcq' || it.type === 'multi') {
      document.querySelectorAll('#opts .opt').forEach((b, k) => {
        b.disabled = true; const chosen = it.type === 'mcq' ? resp === k : Array.isArray(resp) && resp.includes(k);
        const right = it.type === 'mcq' ? it.ans === k : it.ans.includes(k);
        if (right) b.classList.add('ok'); else if (chosen) b.classList.add('bad');
        if (it.type === 'multi') b.querySelector('.k').textContent = chosen ? '✓' : '';
      });
    } else if (it.type === 'num') { document.querySelectorAll('.wpbtn').forEach(b => b.remove()); const el = $('#numIn'); if (el) { el.value = resp == null ? '' : resp; el.disabled = true; el.classList.add(FR.grade(it, resp) ? 'ok' : 'bad'); } }
    else if (Hands.is(it)) { document.querySelectorAll('.wpbtn').forEach(x => x.remove()); A.st = Hands.fromResp(it, resp); A.done = true; showHands(); }
  }
  function submit() {
    if (!A || A.done) return;
    const resp = readResp(), it = A.inst;
    if (it.type === 'mcq' && resp == null) return toast(tt('Choose an answer first.', 'Hãy chọn một đáp án.'));
    if (it.type === 'multi' && !resp.length) return toast(tt('Select at least one item.', 'Hãy chọn ít nhất một mục.'));
    if (Hands.is(it)) { const p = Hands.problem(it, A.st); if (p) return toast(p); }
    if (it.type === 'num') { if (!String(resp).trim()) return toast(tt('Enter a figure.', 'Hãy nhập số.')); if (!isFinite(FR.parseNum(resp, it.dp))) return toast(tt('That is not a number I can read. Try 12,500 or -500.', 'Không đọc được số này. Thử 12,500 hoặc -500.')); }
    A.done = true;
    const ok = FR.grade(it, resp);
    markAnswer(it, resp);
    record(A.raw, ok);
    ok ? SFX.ok() : SFX.bad();
    A.onDone(ok, resp);
  }
  /* ----- Working papers: calculations and journal entries done in the spreadsheet ----- */
  let wpApp = null;
  const hashOf = inst => [...FR.en(inst.q)].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) | 0, 7);
  /* the amount on the voucher: the questions are about the accounts, so the figure is only there to be posted */
  const jeAmount = inst => (inst.type === 'je' && !FR.en(inst.q).includes('$') ? 1000 * (12 + Math.abs(hashOf(inst)) % 180) + 500 * (Math.abs(hashOf(inst) >> 9) % 2) : 0);
  const canWork = inst => inst.type === 'num' || !!jeAmount(inst);
  const bi = x => (x && typeof x === 'object' ? x : { en: x, vi: x });
  function workQ(inst) {
    const id = 'wp' + hashOf(inst);
    if (inst.type === 'je') {
      const list = inst.accts.map(a => bi(FR.accName(a))), line = i => ({ c: [{ id: 'ac' + i, ans: 0, marks: 0, pick: list, at: 'A' }, { id: 'dr' + i, ans: 0, marks: 0 }, { id: 'cr' + i, ans: 0, marks: 0 }] });
      return { id, docs: [], parts: [{ k: 'sheet', title: { en: 'Journal voucher', vi: 'Phiếu kế toán' }, cols: ['Dr $', 'Cr $'],
        rows: [line(1), line(2), { label: { en: 'Total', vi: 'Cộng' }, bold: 1, c: [{ id: 'td', add: ['dr1', 'dr2'] }, { id: 'tc', add: ['cr1', 'cr2'] }] }] }] };
    }
    const unit = inst.unit === '$' ? '$' : FR.unitLabel(inst.unit) || { en: 'Figure', vi: 'Số' };
    return { id, docs: [],
      parts: [{ k: 'sheet', title: { en: 'Working paper', vi: 'Giấy làm việc' }, cols: [unit], rows: [{ label: { en: 'Your answer', vi: 'Đáp án của bạn' }, c: [{ id: 'ans', ans: inst.answer, marks: 0, dp: inst.dp || 0 }] }] }] };
  }
  /* the figure in the answer cell, rounded the way the question asks ('' if there is none) */
  function workValue(inst, cells) {
    const q = workQ(inst), v = FR.sheet.typed(q, FR.sheet.model(q), cells || {}).ans;
    return v == null || v === '' ? '' : String(U.round(+v, inst.dp || 0));
  }
  /* the journal on the sheet: which account is debited and credited, and what is still wrong with the voucher */
  function readJournal(inst, cells) {
    const q = workQ(inst), m = FR.sheet.model(q), v = FR.sheet.typed(q, m, cells || {}), amt = jeAmount(inst), out = { dr: null, cr: null };
    const n = k => (v[k] == null || v[k] === '' ? 0 : +v[k]), list = q.parts[0].rows[0].c[0].pick, name = i => (cells || {})[m.answers['ac' + i]];
    [1, 2].forEach(i => {
      const k = name(i) ? list.findIndex(a => a.en === name(i)) : -1; if (k < 0) return;
      if (n('dr' + i) && !n('cr' + i)) out.dr = k;
      if (n('cr' + i) && !n('dr' + i)) out.cr = k;
    });
    const td = n('dr1') + n('dr2'), tc = n('cr1') + n('cr2'), F = x => '$' + U.fmt(x);
    out.problem = !name(1) || !name(2) ? tt('Choose an account on both lines.', 'Chọn tài khoản ở cả hai dòng.')
      : out.dr == null || out.cr == null ? tt('One line needs a figure under Dr, the other under Cr.', 'Một dòng ghi số ở cột Dr, dòng kia ghi ở cột Cr.')
      : td !== tc ? tt(`Dr and Cr differ by ${F(Math.abs(td - tc))}.`, `Dr và Cr lệch nhau ${F(Math.abs(td - tc))}.`)
      : td !== amt ? tt(`The voucher is for ${F(amt)}, not ${F(td)}.`, `Phiếu có số tiền ${F(amt)}, không phải ${F(td)}.`) : null;
    return out;
  }
  /* carry the work on the sheet over to the small form in the email */
  function showWork(inst, cells) {
    if (inst.type === 'num') { const el = $('#numIn'); if (el) el.value = workValue(inst, cells); return; }
    const j = readJournal(inst, cells), pl = A.st.place;
    [['dr', j.dr], ['cr', j.cr]].forEach(([side, k]) => { if (k == null) return; Object.keys(pl).forEach(i => { if (pl[i] === side || +i === k) delete pl[i]; }); pl[k] = side; });
    showHands();
  }
  function holdWork(holder, extra) {
    if (!A || !canWork(A.inst)) return;
    A.holder = holder; A.extra = extra || '';
    if (!A.done && holder.cells) showWork(A.inst, holder.cells);
  }
  /* what was already typed in the small form goes onto the sheet */
  function seedWork(inst, q, model, holder) {
    holder.cells = {};
    if (inst.type === 'num') { const el = $('#numIn'); if (el && el.value) holder.cells[model.answers.ans] = el.value; return; }
    const names = q.parts[0].rows[0].c[0].pick;
    const pl = (A && A.st && A.st.place) || {};
    [['dr', 'ac1', 'dr1'], ['cr', 'ac2', 'cr2']].forEach(([side, a, k]) => {
      const i = Object.keys(pl).find(x => pl[x] === side); if (i == null) return;
      holder.cells[model.answers[a]] = names[+i].en; holder.cells[model.answers[k]] = String(jeAmount(inst));
    });
  }
  function openWork() {
    if (!A || A.done || !canWork(A.inst)) return;
    const inst = A.inst, je = inst.type === 'je', holder = A.holder || (A.holder = {}), q = workQ(inst), model = FR.sheet.model(q), ref = je ? model.answers.ac1 : model.answers.ans;
    if (!holder.cells) seedWork(inst, q, model, holder);
    const item = { long: true, sec: '', q, cells: holder.cells, fmt: holder.fmt || {}, book: holder.book || {}, typed: FR.sheet.typed(q, model, holder.cells) };
    const send = () => {
      CBE.close();
      if (!A || A.inst !== inst || A.done || !$(je ? '#hands' : '#numIn')) return;
      showWork(inst, item.cells); submit();
      const fb = $('#fb'); if (fb) fb.scrollIntoView({ block: 'nearest' });
    };
    const percent = inst.unit === '%' ? ' ' + tt('For a % answer enter 23.5, for example =B8/B7*100.', 'Đáp án % thì nhập 23.5, ví dụ =B8/B7*100.') : '';
    const howto = je
      ? `<dl class="cbe-jv"><dt>${tt('Voucher', 'Phiếu')}</dt><dd>JV-${1000 + Math.abs(hashOf(inst)) % 9000}</dd><dt>${tt('Amount', 'Số tiền')}</dt><dd>${'$' + U.fmt(jeAmount(inst))}</dd></dl><p class="cbe-hint">${tt('Pick an account in A3 and A4, then type the amount under Dr or Cr. The two totals must agree. The rows below are free space.', 'Chọn tài khoản ở A3 và A4, rồi nhập số tiền ở cột Dr hoặc Cr. Hai cột phải bằng nhau. Các dòng dưới dùng tùy ý.')}</p>`
      : `<p class="cbe-hint">${tt(`Work it out on the right. Your final figure goes in cell ${ref} (outlined); everything else is free space.`, `Tính ở bên phải. Kết quả cuối cùng điền vào ô ${ref} (có viền); các ô còn lại dùng tùy ý.`)}${percent}${inst.dp ? ' ' + tt(`Rounded to ${inst.dp} decimal place(s).`, `Làm tròn ${inst.dp} chữ số thập phân.`) : ''}</p>`;
    const acc = i => esc(ot(FR.accName(inst.accts[i])));
    const status = cells => {
      if (je) { const j = readJournal(inst, cells); return j.problem || tt(`Balanced: <b>Dr ${acc(j.dr)} · Cr ${acc(j.cr)}</b>`, `Đã cân: Nợ ${acc(j.dr)} · Có ${acc(j.cr)}`); }
      const v = workValue(inst, cells);
      return v === '' ? tt(`Cell ${ref} is still empty.`, `Ô ${ref} còn trống.`) : tt(`Answer to send: <b>${U.fmt(+v, inst.dp || 0)}</b>`, `Đáp án sẽ gửi: ${U.fmt(+v, inst.dp || 0)}`);
    };
    if (document.activeElement) document.activeElement.blur();
    wpApp = app;
    CBE.open({ practice: true, title: je ? tt('Journal voucher', 'Phiếu kế toán') : tt('Working paper', 'Giấy làm việc'), code: '', items: [item], i: 0, end: 0, scratch: holder.scratch,
      onChange: () => { holder.cells = item.cells; holder.fmt = item.fmt; holder.book = item.book; save(); }, onScratch: v => { holder.scratch = v; save(); }, onMove: () => {},
      onExit: () => { CBE.close(); showWork(inst, item.cells); }, onDiscard: () => {}, onFinish: send,
      work: {
        html: `${A.extra}<div class="cbe-qt">${t(inst.q)}</div>${howto}`, status,
        ready: cells => (je ? !readJournal(inst, cells).problem : workValue(inst, cells) !== ''),
        missing: cells => (je ? readJournal(inst, cells).problem : tt(`Put your final figure in cell ${ref} first.`, `Hãy điền kết quả cuối cùng vào ô ${ref} trước.`)),
        hints: () => S.items.hint || 0,
        hint: () => { usePU('hint'); const box = $('#hintBox'); return box ? box.innerHTML : ''; }
      } });
    if (window.innerWidth > 800) CBE.focusCell(ref);
  }
  function record(raw, ok) {
    const tp = raw.topic; if (tp) { S.ts[tp] = S.ts[tp] || { a: 0, c: 0 }; S.ts[tp].a++; if (ok) S.ts[tp].c++; }
    if (!raw.generated && !raw.caseId && FR.isItem(raw.id)) S.chap[raw.id] = ok ? 1 : 0; /* last result of each numbered question */
    S.cnt.tasks++; if (ok) { S.cnt.right++; S.cnt.streak++; S.cnt.maxStreak = Math.max(S.cnt.maxStreak, S.cnt.streak); if (raw.type === 'je' || raw.type === 'drag') S.cnt.je++; } else S.cnt.streak = 0;
    if (!ok) { const key = raw.generated || raw.caseId ? raw.id + '#' + Date.now().toString(36) : raw.id; S.review[key] = Object.assign(!raw.generated && !raw.caseId && FR.isItem(raw.id) ? { ref: raw.id } : { raw }, { box: 1, due: Date.now(), added: Date.now() }); }
    checkAch(); save();
  }
  function reviewerReply(it, ok, who = 'mai') {
    const cards = it.topic ? FR.cards.filter(k => k.topic === it.topic && cardOpen(k)) : [];
    return `<div class="reply ${ok ? 'ok' : 'bad'}">${avatar(P[who].av, 40, ok ? '' : 'neutral')}<div class="grow"><div class="tiny muted">${esc(P[who].name)} · ${tt('review', 'rà soát')}</div>
      <div class="h">${ok ? tt('Correct — well done.', 'Chính xác — tốt lắm.') : tt('Review note: not quite.', 'Ghi chú rà soát: chưa đúng.')}</div>
      ${ok ? '' : `<div style="margin-bottom:6px">${(() => { const a = FR.answerText(it); return tt(`Correct answer: <b>${FR.en(a)}</b>`, `Đáp án đúng: ${FR.vi(a)}`); })()}</div>`}<div>${t(it.explain)}</div>
      ${!ok && A && ['practice', 'review'].includes(A.mode) && Impact.data[it.topic] ? `<div class="reallife"><b>${tt('In a real company', 'Ngoài đời thật')}</b><div>${t(U.pick(Impact.data[it.topic]).later)}</div></div>` : ''}
      ${cards.length ? `<button class="btn ghost sm" style="margin-top:10px" data-a="topicCards" data-t="${it.topic}">${tt('Open handbook', 'Mở sổ tay')}</button>` : ''}</div></div>`;
  }
  function usePU(k) {
    if (!A || A.done || !S.items[k] || A.used[k]) return;
    if (k === 'senior') {
      if (A.inst.type !== 'mcq') return toast(tt('A senior can only help with single-answer questions.', 'Trưởng nhóm chỉ giúp được câu một đáp án.'));
      if (A.inst.opts.length < 3) return toast(tt('Only two choices here. Decide for yourself.', 'Câu này chỉ có hai lựa chọn. Bạn tự quyết nhé.'));
      const wrong = U.shuffle(A.inst.opts.map((_, i) => i).filter(i => i !== A.inst.ans && i !== A.sel)).slice(0, 2);
      const btns = document.querySelectorAll('#opts .opt'); wrong.forEach(i => { btns[i].classList.add('gone'); btns[i].disabled = true; });
      toast(tt('David: "It\'s not those two."', 'Anh David: "Không phải hai cái kia đâu."'));
    } else if (k === 'hint') {
      const h = A.inst.hint || TK.clue(A.inst, 'linh');
      const fb = $('#hintBox'); if (fb) fb.innerHTML = `<div class="reply">${avatar(P.linh.av, 36)}<div><div class="tiny muted">${tt('Technical desk', 'Bộ phận kỹ thuật')}</div>${t(h)}</div></div>`;
    }
    S.items[k]--; A.used[k] = 1; save();
    document.querySelectorAll(`[data-a="pu"][data-k="${k}"]`).forEach(b => { b.disabled = true; b.querySelector('b').textContent = S.items[k]; });
  }
  const toolsHTML = (inst, sendLabel = tt('Send reply', 'Gửi trả lời')) => `<div class="tools">${inst.type === 'persuade' ? '' : `<button class="btn acc" id="sendBtn" data-a="send">${sendLabel}</button>`}
    <button class="btn ghost sm" data-a="pu" data-k="hint" ${S.items.hint ? '' : 'disabled'}>${tt('Ask technical desk', 'Hỏi bộ phận kỹ thuật')} · <b>${S.items.hint}</b></button>
    ${inst.type === 'mcq' ? `<button class="btn ghost sm" data-a="pu" data-k="senior" ${S.items.senior ? '' : 'disabled'}>${tt('Ask a senior (50/50)', 'Hỏi trưởng nhóm (50/50)')} · <b>${S.items.senior}</b></button>` : ''}</div><div id="hintBox"></div><div id="fb"></div>`;

  /* ============ Engagements and days ============ */
  const HANDS = ['match', 'drag', 'persuade'];
  /* most of a day is hands-on work: papers to check, entries to build, a client to win over; at most one plain question */
  function pickTasks(c, e, n) {
    const out = [], theory = U.shuffle(c.topics.flatMap(id => FR.topics[id].q)).filter(q => !e.used.includes(q.id) && !TK.recall.has(q.id));
    const gens = c.topics.filter(id => FR.topics[id].gens.length), fresh = f => { const i = theory.findIndex(f); return i < 0 ? null : theory.splice(i, 1)[0]; };
    const hand = type => TK.make(type, c.topics, e.used), sums = () => (gens.length ? FR.genQuestion(U.pick(gens)) : null);
    const add = q => { if (q) { out.push(q); e.used.push(q.id); } return !!q; };
    const open = [e.day % 2 ? 'match' : 'persuade', 'drag'];
    open.forEach(k => add(hand(k)) || add(hand('match')) || add(hand('drag')));
    add(sums() || hand(e.day % 2 ? 'persuade' : 'match') || hand('drag'));
    add(fresh(q => (e.day % 2 ? q.type !== 'mcq' : true)) || fresh(() => true) || hand('match') || hand('drag'));
    while (out.length < n && add(hand(U.pick(HANDS)) || sums() || fresh(() => true)));
    if (e.used.length > 60) e.used = e.used.slice(-40);
    return out.slice(0, n);
  }
  function makeEmail(q, c, day) {
    const kind = G.kindOf(q), tpl = U.pick(G.mail[q.first ? 'first' : q.type === 'drag' ? 'build' : kind]), from = G.senderOf(kind, c);
    const v = { title: q.title || topicName(q.topic), me: esc(S.name || 'there'), client: c.short, topic: topicName(q.topic), std: FR.topics[q.topic].std };
    return { id: S.seq++, cid: c.id, kind, from, subj: fill(tpl.subj, v), intro: fill(tpl.intro, v), raw: q, inst: null, status: 'new', hours: G.hoursOf(q), day, gday: S.day };
  }
  function meetingEmail(c) {
    return { id: S.seq++, cid: c.id, kind: 'meeting', from: 'hale', subj: { en: `Audit committee meeting — ${c.name}`, vi: `Họp ủy ban kiểm toán — ${c.name}` },
      intro: { en: `${esc(S.name)}, the ${c.short} audit committee meets this morning. They will test us on the key judgements in the file. Read the board pack, then join me in the meeting room.`, vi: `${esc(S.name)}, ủy ban kiểm toán của ${c.short} họp sáng nay. Họ sẽ chất vấn các xét đoán chính trong hồ sơ. Đọc tài liệu họp rồi vào phòng họp cùng tôi.` },
      status: 'new', hours: 2, day: 5, gday: S.day };
  }
  function startEngagement(cid) {
    const c = client(cid);
    if (!c.ready) return toast(tt('This client joins in the next update.', 'Khách hàng này sẽ có trong bản cập nhật tới.'));
    if (S.active && S.active !== cid) return toast(tt(`Finish ${client(S.active).short} first.`, `Hãy hoàn thành ${client(S.active).short} trước.`));
    if (!clientOpen(c)) return toast(tt('Complete the previous client first.', 'Hãy hoàn thành khách hàng trước đó.'));
    if (S.active === cid) return go('inbox');
    const prev = S.eng[cid] || {};
    S.items.hint += perk('library', 'hint');
    S.eng[cid] = { day: 1, sat: perk('reception', 'sat'), done: 0, right: 0, used: prev.used || [], stars: prev.stars || 0, meet: 0 };
    S.active = cid;
    pushChat('mai', { en: `You're on ${c.name} this week. ${c.brief.en}`, vi: `Tuần này em làm ${c.name}. ${c.brief.vi}` });
    startDay(); save(); go('home'); World.arriveAtWork();
  }
  /* ----- Time: who is in, and when the working day ends ----- */
  const DAYEND = 510, LATE = 630, ASK = 15, HANDOVER = 30;
  /* minutes after 08:30; the first day at work is left open so nobody misses anything while learning */
  const HOURS = { 1: { visitor: [0, 270] }, 2: { visitor: [0, 210], david: [0, 360] }, 3: { visitor: [90, 330], mai: [0, 240] }, 4: { visitor: [0, 240], david: [150, 999] } };
  const at = m => `${String(Math.floor((510 + m) / 60)).padStart(2, '0')}:${String((510 + m) % 60).padStart(2, '0')}`;
  const hoursOf = who => { const e = S.active && S.eng[S.active]; return (e && S.day > 1 && (HOURS[e.day] || {})[who]) || null; };
  const isIn = who => { const w = hoursOf(who); return !w || (S.clock >= w[0] && S.clock < w[1]); };
  const personOf = m => ({ query: 'visitor', talk: 'visitor', post: 'david', check: 'mai' })[m.kind] || null;
  /* ok | early (not here yet) | gone (left for the day) | closed (after hours) */
  function when(m) {
    if (m.kind === 'meeting') return 'ok'; if (S.clock >= DAYEND) return 'closed';
    const w = personOf(m) && hoursOf(personOf(m)); return !w ? 'ok' : S.clock < w[0] ? 'early' : S.clock >= w[1] ? 'gone' : 'ok';
  }
  const whoName = (m) => { const k = personOf(m); return k === 'visitor' ? P[client(m.cid).contact].name.split(' ')[0] : k ? P[k].name.split(' ')[0] : ''; };
  function pass(mins) {
    const before = S.clock; S.clock += mins; S.today.mins += mins;
    if (before < DAYEND && S.clock >= DAYEND && S.active) setTimeout(() => toast(tt("It is past 17:00. No new tasks today, but errors can still be corrected until 19:00.", 'Đã quá 17:00. Hôm nay không nhận việc mới, nhưng vẫn sửa lỗi được đến 19:00.'), 5200), 1300);
  }
  const instOf = m => { if (!m.inst || (m.inst.fromNum && m.kind === 'calc' && m.status !== 'done')) { m.inst = FR.instantiate(m.raw, { forceInput: true }); save(); } return m.inst; };
  /* colleagues who know something about a task and have not been asked yet */
  const knowers = m => (m.kind === 'meeting' || m.status === 'done' ? [] : (TK.knows[instOf(m).type] || []).filter(w => !(m.clues || []).some(x => x.who === w)));

  function startDay() {
    const c = client(S.active), e = S.eng[c.id];
    S.clock = 0; S.today = { tasks: 0, right: 0, mins: 0, earned: 0, sat: 0 }; S.callShown = false;
    pushChat('mai', fill(G.briefing[e.day - 1], { client: c.short }));
    if (Math.random() < 0.7) { const b = U.pick(G.banter); pushChat(b[0], b[1]); }
    let n = 0;
    if (e.day <= 4) { const left = todays().length, rookie = S.day === 1 && !S.seen.first; (rookie ? [TK.drag('A1')].concat(pickTasks(c, e, 4).filter(q => q.type !== 'drag').slice(-1)) : pickTasks(c, e, Math.max(1, 4 - left))).concat(rookie ? [TK.first()] : []).forEach(q => { S.inbox.unshift(makeEmail(q, c, e.day)); n++; }); }
    else if (!S.inbox.some(m => m.kind === 'meeting' && m.cid === c.id && m.status !== 'done')) { S.inbox.unshift(meetingEmail(c)); n++; }
    if (S.inbox.length > 90) S.inbox = S.inbox.filter((m, i) => i < 90 || m.status !== 'done');
    const d = G.dilemmas.find(x => x.r === c.region);
    if (e.day === 3 && d && S.story.choices[d.r] == null) S.pendingCall = d.r;
    save();
    if (n && S.day > 1) setTimeout(() => { SFX.mail(); toast(tt(`${n} new email${n > 1 ? 's' : ''} in your inbox`, `${n} email mới trong hộp thư`)); }, 300);
  }
  /* the marks of a day on the job */
  const todays = () => (S.active ? S.inbox.filter(m => m.cid === S.active && m.status !== 'done') : []);
  function endDay() {
    if (!S.active) return;
    const open = todays();
    const go2 = () => {
      const c = client(S.active), e = S.eng[c.id];
      open.forEach(m => { if (m.kind !== 'meeting') { m.overdue = true; e.sat = Math.max(0, e.sat - 4); S.today.sat -= 4; } });
      const bz = Impact.biz(e), left = Impact.open(bz).filter(x => !x.level).length, before = Impact.snap(bz); let fined = 0, mine = 0;
      if (left) { const n = Impact.night(e); fined = n.fined; mine = Math.min(S.cash, n.share); S.cash -= mine; S.news = { cid: c.id, stories: n.stories, events: n.events, before, mine }; n.stories.slice(0, 1).forEach(x => pushChat(c.contact, x.text)); save(); refreshBar(); }
      const td = S.today;
      SFX.stamp();
      modal(`<h2>${tt(`End of ${DAYS[e.day - 1].en} · ${esc(c.short)}`, `Kết thúc ${DAYS[e.day - 1].vi} · ${esc(c.short)}`)}</h2>
        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr));margin:12px 0">
        ${[[tt('Tasks closed', 'Việc đã xong'), td.tasks], [tt('Correct', 'Làm đúng'), td.right], [tt('Hours billed', 'Giờ tính phí'), (td.mins / 60).toFixed(1)], [tt('Earned', 'Thu nhập'), money(td.earned)]].map(x => `<div class="card"><div class="tiny muted">${x[0]}</div><div style="font-size:28px;font-weight:700" class="num">${x[1]}</div></div>`).join('')}</div>
        <p>${tt(`Client satisfaction: <b>${e.sat}</b>/100`, `Mức hài lòng của khách hàng: ${e.sat}/100`)} ${td.sat ? `<span class="chip ${td.sat > 0 ? 'ok' : 'bad'}">${td.sat > 0 ? '+' : ''}${td.sat}</span>` : ''}</p>
        ${open.filter(m => m.kind !== 'meeting').length ? `<p class="small">${tt(`${open.filter(m => m.kind !== 'meeting').length} task(s) left open are now overdue.`, `${open.filter(m => m.kind !== 'meeting').length} việc chưa xong đã bị quá hạn.`)}</p>` : ''}
        ${left ? `<div class="imev">${tt(`${left} error${left > 1 ? 's' : ''} stayed in the file overnight.`, `${left} lỗi bị để lại qua đêm.`)}<div class="fines"><span>${tt(`${esc(c.short)} pays`, `${esc(c.short)} mất`)}</span><b class="num">−${cashShort(fined)}</b><span>${tt('Taken from your pay', 'Trừ vào tiền của bạn')}</span><b class="num">−${money(mine)}</b></div></div>` : ''}
        <div class="row" style="justify-content:flex-end"><button class="btn acc" data-a="nextDay">${tt('Go home · next day', 'Về nhà · ngày tiếp theo')}</button></div>`);
    };
    const bad = Impact.open(Impact.biz(S.eng[S.active])).filter(x => !x.level), errs = bad.length, own = bad.reduce((n, x) => n + Impact.share(x), 0), cost = Math.min(Impact.biz(S.eng[S.active]).cash, bad.reduce((n, x) => n + Impact.fine(x).amount, 0));
    if (open.length || errs) {
      modal(`<h3>${tt('Leave for the day?', 'Kết thúc ngày làm việc?')}</h3>${open.length ? `<p>${tt(`You still have ${open.length} open item(s). They wait until tomorrow, and the client notices (−4 satisfaction each).`, `Bạn còn ${open.length} việc chưa xong. Việc sẽ dời sang mai và khách kém hài lòng hơn (mỗi việc −4).`)}</p>` : ''}
        ${errs ? `<p>${tt(`${errs} error${errs > 1 ? 's are' : ' is'} still in the file. It will cost the company about ${cashShort(cost)} and take ${money(Math.min(S.cash, own))} from your pay.`, `Hồ sơ còn ${errs} lỗi. Công ty sẽ mất khoảng ${cashShort(cost)} và bạn bị trừ ${money(Math.min(S.cash, own))}.`)}</p>` : ''}
        <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Keep working', 'Làm tiếp')}</button>${errs ? `<button class="btn acc" data-a="openReport">${tt('Correct errors', 'Sửa lỗi')}</button>` : ''}<button class="btn" data-a="confirmEnd">${tt('End day anyway', 'Vẫn kết thúc')}</button></div>`);
      modalCb.endDay = go2;
    } else go2();
  }
  function nextDay() {
    closeModal();
    const e = S.eng[S.active]; if (e.day < 5) e.day++;
    S.day++; startDay(); go('home'); nightFade(`${DAYS[e.day - 1].en} · ${tt('a new morning', 'một buổi sáng mới')}`); World.arriveAtWork();
    setTimeout(() => World.say('mai', fill(G.briefing[e.day - 1], { client: client(S.active).short }), 6), 1600);
    if (S.news) setTimeout(morningPaper, 2600);
  }
  const clientOpen = c => { if (c.gen) return true; const i = G.clients.indexOf(c); return i === 0 || !!(S.eng[G.clients[i - 1].id] && S.eng[G.clients[i - 1].id].stars); };

  /* ============ Screens ============ */
  let app = 'home', ui = { tab: 'todo', open: null };
  function go(a, arg) {
    if (app === 'meeting' && a !== 'meeting' && M) { M = null; leaveMeeting(); }
    if (decorating && a !== 'home') { decorating = false; placing = null; World.decorate(null); }
    if (a !== 'home' && upMode) { upMode = false; syncUps(); }
    app = a; ui.arg = arg; if (a === 'chat') S.unreadChat = 0; render();
    const v = $('#view'); if (v && a !== 'chat') v.scrollTop = 0;
  }
  function barHTML() {
    const dayLbl = S.active ? `${DAYS[engDay() - 1].en} · Day ${S.day}` : `Day ${S.day}`;
    return `<header class="bar"><div class="logo"><i>L&amp;P</i><span class="hide-s">Ledger &amp; Partners</span></div>
        <div class="clock">${dayLbl} · ${clockStr()}</div>
        <div class="kpis"><span class="kpi hide-s">${esc(rankName().en)}</span><span class="kpi">Rep <b>${S.story.rep}</b></span><button class="kpi cashbtn" data-a="go" data-s="shop" title="Office shop" aria-label="Office shop, ${money(S.cash)}">${icon('shop').replace('<svg', '<svg width="16" height="16"')}<b>${money(S.cash)}</b></button>
        <button class="langbtn lm-${S.lang}" data-a="lang" aria-label="Language: ${LANGNAME[S.lang]}" title="${LANGNAME[S.lang]}">${S.lang === 'both' ? 'EN + VI' : S.lang === 'tap' ? 'Tap VI' : 'EN'}</button>
        <button class="langbtn" data-a="settings" aria-label="Settings" style="padding:4px 7px">${icon('gear').replace('<svg', '<svg width="18" height="18"')}</button></div></header>`;
  }
  const NAV = [['home', 'home', 'Office'], ['inbox', 'inbox', 'Inbox'], ['clients', 'clients', 'Clients'], ['chat', 'chat', 'Chat'], ['book', 'book', 'Handbook'], ['notes', 'notes', 'Review'], ['train', 'train', 'Training'], ['career', 'career', 'Career'], ['shop', 'shop', 'Shop']];
  function dockHTML() {
    const due = Object.keys(S.review).filter(k => S.review[k].due <= Date.now()).length;
    const unread = S.inbox.filter(m => m.status === 'new').length;
    const newCards = availCards().filter(k => cardOpen(k) && !S.cardsSeen[k.id]).length;
    const badge = { inbox: unread, chat: S.unreadChat || 0, book: newCards, notes: due };
    const here = app === 'meeting' || app === 'task' || app === 'report' || app === 'fix' ? 'home' : app;
    return `<nav class="dock">${NAV.map(d => `<button class="${here === d[0] ? 'on' : ''}${d[0] === 'shop' ? ' only-wide' : ''}" data-a="nav" data-s="${d[0]}">${badge[d[0]] ? `<span class="badge">${badge[d[0]]}</span>` : ''}${icon(d[1])}<span>${d[2]}</span></button>`).join('')}</nav>`;
  }
  function refreshBar() {
    const b = document.querySelector('header.bar'), d = document.querySelector('nav.dock');
    if (b) b.outerHTML = barHTML(); if (d) d.outerHTML = dockHTML(); if ($('#stage')) syncUps();
    updateWorld();
  }
  CBE.init({ t: x => t(x), tt, ot, esc, lang: () => S.lang, toggleLang: () => setLang(LANGS[(LANGS.indexOf(S.lang) + 1) % 3]) });
  function buildShell() {
    $('#app').innerHTML = `<header class="bar"></header><nav class="dock"></nav><main id="main"><div id="stage"></div><div id="hud"></div><div id="panel" hidden></div></main>`;
    dress(); World.init({ people: P, me: meAv(), name: S.name || 'You', onSpot: onArrive, onItem }); syncDecor();
    World.mount($('#stage'));
    $('#stage').addEventListener('pointerdown', () => { intent = null; asking = null; });
    $('#stage').addEventListener('dblclick', () => World.hurry());
  }
  function render() {
    if (!$('#stage')) { langClass(); buildShell(); }
    document.documentElement.lang = 'en';
    langClass();
    refreshBar();
    const panel = $('#panel');
    if (app !== 'train' && app !== wpApp) CBE.close();
    if (app !== wpApp) wpApp = null;
    if (World.setPaused) World.setPaused(app !== 'home');
    if (app === 'home') { panel.hidden = true; panel.innerHTML = ''; A = null; renderHud(); }
    else {
      $('#hud').innerHTML = '';
      const opening = panel.hidden; panel.hidden = false;
      panel.innerHTML = `<div class="sheetwrap${opening ? ' opening' : ''}"><button class="xclose" data-a="go" data-s="home" aria-label="Back to the office">×</button><div class="view" id="view"></div></div>`;
      (V[app] || V.inbox)();
    }
    keyTip();
    if (!S.onboarded) onboarding();
    else if (S.langNote && !$('#modal')) langNote();
    else maybeCall();
  }
  const winHTML = (title, body, extra = '') => `<div class="win"><div class="wbar"><div class="dots"><i></i><i></i><i></i></div><h2>${title}</h2><span class="grow"></span>${extra}</div><div class="wbody">${body}</div></div>`;
  const V = {};

  /* ----- The office floor ----- */
  let intent = null, asking = null, inMeeting = false, upMode = false;
  const taskSpot = m => (m.kind === 'query' || m.kind === 'talk' ? 'reception' : m.kind === 'calc' || m.kind === 'match' ? (m.fetched ? 'desk' : 'archive') : m.kind === 'post' ? 'david' : m.kind === 'check' ? 'mai' : 'meeting');
  const PLACE = {
    reception: { name: ['Reception', 'Lễ tân'], why: ['The client has come in and is waiting at Reception.', 'Khách hàng đã đến và đang đợi ở lễ tân.'] },
    archive: { name: ['Archive', 'Kho hồ sơ'], why: ['Fetch the client file from the Archive first.', 'Hãy lấy hồ sơ khách hàng ở kho trước.'] },
    desk: { name: ['Your desk', 'Bàn của bạn'], why: ['You have the file. Work it through at your desk.', 'Bạn đã có hồ sơ. Về bàn để xử lý.'] },
    david: { name: ["David's desk", 'Bàn anh David'], why: ['David wants to go through this entry at his desk.', 'Anh David muốn xem bút toán này tại bàn anh ấy.'] },
    mai: { name: ["Mai's office", 'Phòng chị Mai'], why: ['Mai wants the checklist done in her office.', 'Chị Mai muốn làm danh mục kiểm tra tại phòng chị.'] },
    linh: { name: ["Linh's desk", 'Bàn Linh'] }, hale: { name: ["Partner's office", 'Phòng partner'] },
    meeting: { name: ['Meeting room', 'Phòng họp'], why: ['The committee is waiting in the meeting room.', 'Ủy ban đang đợi trong phòng họp.'] }
  };
  const placeName = sp => tt(PLACE[sp].name[0], PLACE[sp].name[1]);
  const nextClient = () => G.clients.find(x => x.ready && clientOpen(x) && !(S.eng[x.id] && S.eng[x.id].stars));
  function updateWorld() {
    if (!$('#stage')) return;
    World.setPlayer(meAv(), S.name || 'You', S.lang);
    World.setClock(S.clock);
    /* "!" means one thing: something to do here, now */
    const list = todays(), marks = list.filter(m => when(m) === 'ok').map(m => ({ spot: taskSpot(m) }));
    if (S.pendingCall) marks.unshift({ spot: 'desk', glyph: '☎' });
    if (!S.active && nextClient()) marks.push({ spot: 'reception' });
    World.setMarkers(upMode ? [] : marks);
    World.carry(list.some(m => m.fetched && !m.raw.first));
    World.setAway(['mai', 'david'].filter(k => !isIn(k)), S.clock === 0);
    if (!inMeeting) { const q = list.find(m => personOf(m) === 'visitor' && when(m) === 'ok'); World.client(q ? visitor(client(q.cid)) : null); }
  }
  const visitor = c => Object.assign({ id: c.contact }, P[c.contact]);
  function goTask(m) {
    if (app !== 'home') go('home');
    asking = null; intent = m.id; if (ui.hud) { ui.hud = null; renderHud(); }
    World.walkTo(taskSpot(m));
  }
  function openTask(m) { ui.open = m.id; if (when(m) !== 'ok') { ui.tab = 'todo'; return go('inbox'); } go('task'); if (m.kind === 'calc' && m.status !== 'done') openWork(); }
  const SMALLTALK = {
    mai: [['How is the file going?', 'Hồ sơ đến đâu rồi em?'], ['Document it as you go.', 'Làm đến đâu ghi lại đến đó nhé.'], ['Ask early, not on Friday.', 'Có gì hỏi sớm, đừng để đến thứ Sáu.']],
    david: [['Debits on the left. Always.', 'Nợ bên trái. Luôn luôn.'], ['Did you agree it to the ledger?', 'Em đối chiếu với sổ cái chưa?'], ['Coffee first, journals second.', 'Cà phê trước, bút toán sau.']],
    linh: [['Lunch at twelve?', 'Trưa nay ăn chung không?'], ['The printer is jammed again.', 'Máy in lại kẹt giấy rồi.'], ['You are getting faster!', 'Bạn làm nhanh lên rồi đó!']],
    hale: [['Would you sign your name to it?', 'Em có dám ký tên vào đó không?'], ['Independence is not negotiable.', 'Tính độc lập không thể thương lượng.']],
    front: [['Good morning! Visitors wait here.', 'Chào buổi sáng! Khách đợi ở đây nhé.'], ['A parcel came for the audit team.', 'Có bưu phẩm gửi phòng kiểm toán.']],
    client: [['Lovely office you have.', 'Văn phòng đẹp quá.']]
  };
  function banter(who) {
    const l = SMALLTALK[who]; if (!l) return;
    const x = U.pick(l); World.say(who, FR.L(x));
  }
  setInterval(() => {
    if (app !== 'home' || !S.onboarded || $('#modal') || document.hidden || !$('#stage') || inMeeting) return;
    const who = U.pick(['mai', 'david', 'linh', 'hale', 'front'].filter(World.visible)); if (who) banter(who);
  }, 11000);
  function onArrive(id, away) {
    const want = intent, ask = asking;
    intent = null; asking = null; seenKeys();
    if (app !== 'home' || decorating || upMode || !S.onboarded) return;
    if ($('#modal')) {
      /* a popup came up on the way: carry on once it is closed */
      if (want == null && !ask) return;
      const later = () => { if ($('#modal')) return setTimeout(later, 250); if (app !== 'home' || intent != null || asking) return; intent = want; asking = ask; onArrive(id, away); };
      return void setTimeout(later, 250);
    }
    const list = todays();
    if (ask && ask.who === id) { const q = list.find(x => x.id === ask.id); if (q) return hearClue(q, id); }
    if ((id === 'mai' || id === 'david') && !isIn(id)) { const w = hoursOf(id); return World.say('me', S.clock < w[0] ? { en: `Back at ${at(w[0])}.`, vi: `${at(w[0])} mới về.` } : { en: 'Gone for the day.', vi: 'Hôm nay đã về rồi.' }); }
    const m = list.find(x => x.id === want && taskSpot(x) === id) || list.find(x => taskSpot(x) === id && when(x) === 'ok');
    if (away) banter(id);
    switch (id) {
      case 'archive':
        if (m && ['calc', 'match'].includes(m.kind)) {
          m.fetched = true; save(); SFX.ok(); refreshBar(); renderHud();
          World.say('me', { en: 'Got the file. Back to my desk.', vi: 'Lấy được hồ sơ rồi. Về bàn thôi.' });
          if (want === m.id) goTask(m);
        } else go('notes');
        return;
      case 'desk':
        if (S.pendingCall && !(m && want != null)) { S.callShown = false; return maybeCall(); }
        return m && want != null ? openTask(m) : go('inbox');
      case 'david': case 'mai': return m ? openTask(m) : meetColleague(id);
      case 'reception': return m ? openTask(m) : go('clients');
      case 'front': case 'client': { const v = list.find(x => personOf(x) === 'visitor' && when(x) === 'ok'); return v ? openTask(v) : banter(id); }
      case 'meeting': return m ? openTask(m) : World.say('me', { en: 'No meeting booked right now.', vi: 'Hiện chưa có lịch họp.' });
      case 'library': return go('book');
      case 'training': return go('train');
      case 'board': return go('career');
      case 'coffee': return coffeeBreak();
      case 'linh': case 'hale': return meetColleague(id);
    }
  }
  /* ----- What colleagues know ----- */
  function askAbout(m, who) {
    if (S.clock >= DAYEND) return toast(tt('Everyone has gone home.', 'Mọi người về hết rồi.'));
    if (!isIn(who)) return toast(tt(`${P[who].name.split(' ')[0]} is not in now.`, `${P[who].name.split(' ')[0]} hiện không có mặt.`));
    go('home'); intent = null; asking = { id: m.id, who }; if (ui.hud) { ui.hud = null; renderHud(); }
    World.walkTo(who);
  }
  function hearClue(m, who) {
    if (!knowers(m).includes(who)) return banter(who);
    const text = TK.clue(instOf(m), who); m.clues = (m.clues || []).concat({ who, text }); pass(ASK); SFX.ok(); save(); refreshBar(); renderHud();
    if (World.act) { World.act(who, 'talk', 3); World.act('me', 'read', 2); }
    modal(`<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${avatar(P[who].av, 64)}<div class="grow"><b>${esc(P[who].name)}</b><div class="tiny muted">${t(m.subj)}</div><div class="bubble" style="--tip:20px">${t(text)}</div></div></div>
      <p class="tiny muted">${tt(`${ASK} minutes later: it is ${at(S.clock)}. The note is kept with the task.`, `Mất ${ASK} phút: bây giờ là ${at(S.clock)}. Ghi chú được lưu trong công việc.`)}</p>
      <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Stay here', 'Ở lại đây')}</button>${when(m) === 'ok' ? `<button class="btn acc" data-a="goTask" data-id="${m.id}">${tt('Go to the task', 'Đi làm việc đó')}</button>` : `<button class="btn acc" data-a="openMail" data-id="${m.id}">${tt('Open the email', 'Mở email')}</button>`}</div>`);
  }
  function meetColleague(id) {
    const q = S.clock < DAYEND ? todays().filter(m => knowers(m).includes(id)) : [], warm = id === 'linh' && S.warm !== S.day;
    if (!q.length && !warm) return banter(id);
    modal(`<div class="row" style="flex-wrap:nowrap">${avatar(P[id].av, 64)}<div class="grow"><b>${esc(P[id].name)}</b><div>${tt('What do you need?', 'Bạn cần gì?')}</div></div></div>
      <div class="opts" style="margin-top:12px">${q.map(m => optRow(`data-a="ask" data-id="${m.id}" data-w="${id}"`, '?', t(m.subj))).join('')}${warm ? optRow('data-a="warmup"', '5', tt('Give me the warm-up quiz', 'Cho mình câu đố khởi động')) : ''}</div>
      ${q.length ? `<p class="tiny muted">${tt(`Each question takes ${ASK} minutes of your day.`, `Mỗi câu hỏi mất ${ASK} phút trong ngày.`)}</p>` : ''}<div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Nothing, thanks', 'Không, cảm ơn')}</button></div>`);
  }
  function coffeeBreak(arcade) {
    SFX.ok();
    if (!arcade && World.act) World.act('me', 'drink', 12);
    if (World.visible('linh')) banter('linh');
    modal(`<h2>${arcade ? tt('Arcade break', 'Giờ chơi máy') : tt('Coffee break', 'Giờ giải lao')}</h2><p>${arcade ? tt('IFRS mode: how many quick questions can you answer in 90 seconds?', 'Chế độ IFRS: trong 90 giây bạn trả lời nhanh được bao nhiêu câu?') : tt('The machine hums. Linh challenges you: how many quick questions can you answer in 90 seconds?', 'Máy pha kêu rì rì. Linh thách bạn: trong 90 giây trả lời nhanh được bao nhiêu câu?')}</p><p class="small muted">${tt(`Best so far: ${S.best.blitz}`, `Kỷ lục hiện tại: ${S.best.blitz}`)}</p>
      <div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${(arcade ? tt('Not now', 'Để sau') : tt('Just coffee', 'Chỉ uống thôi'))}</button><button class="btn acc" data-a="coffeeBlitz">${tt('Take the challenge', 'Nhận thử thách')}</button></div>`);
  }
  function hudBiz(c, e) {
    const b = Impact.biz(e), h = Impact.health(b), n = Impact.open(b).length;
    return `<button class="hudbiz" data-a="go" data-s="report">${Impact.scene(h, c.color, c.short)}<span class="row small"><span class="grow"><b>${esc(Impact.tier(h).name.en)}</b> · <span class="num">${h}/100</span><span class="vi">${esc(Impact.tier(h).name.vi)}</span></span>${n ? `<span class="chip bad">${n} to correct</span>` : '<span class="chip ok">No errors</span>'}</span><span class="row small hudcash"><span class="grow">${t(Impact.cashName)}</span><b class="num ${b.cash < Impact.CASH * 0.25 ? 'dn' : ''}">${cashShort(b.cash)}</b></span></button>`;
  }
  function renderHud() {
    const h = $('#hud'); if (!h || app !== 'home') return;
    if (upMode) { h.className = 'deco'; h.innerHTML = upBar(); return World.setInset(0); }
    if (decorating) { h.className = 'deco'; h.innerHTML = decoBar(); decoBar(); return World.setInset(0); }
    h.className = '';
    const c = S.active && client(S.active), e = c && S.eng[c.id], list = todays(), nx = !c && nextClient();
    const closed = !ui.hud, wait = list.reduce((n, m) => n + (m.kind === 'meeting' ? 0 : minsOf(m)), 0), left = Math.max(0, DAYEND - S.clock), hm = n => (n / 60).toFixed(n % 60 ? 1 : 0) + 'h', over = S.clock >= DAYEND;
    const chip = m => { const w = when(m), q = personOf(m) && hoursOf(personOf(m)), nm = whoName(m); return w === 'early' ? `<span class="chip">${nm} from ${at(q[0])}</span>` : w === 'gone' ? `<span class="chip">${nm} left, tomorrow</span>` : w === 'closed' ? '<span class="chip">tomorrow</span>' : q && q[1] < DAYEND ? `<span class="chip bad">${nm} leaves ${at(q[1])}</span>` : ''; };
    h.innerHTML = `<section class="hudcard${closed ? ' closed' : ''}">
      <button class="hudhead" data-a="hudToggle" aria-expanded="${!closed}">${c ? logo(c, 34) : ''}<span class="grow"><b>${c ? esc(c.name) : tt('Between engagements', 'Giữa hai hợp đồng')}</b>
        <span class="tiny muted">${c ? `${list.length ? `${list.length} ${list.length === 1 ? 'task' : 'tasks'} · ${over ? 'after hours' : hm(left) + ' left today'}` : 'All done for today'}` : nx ? 'A new client is waiting' : 'No open work'}</span></span><span class="chev">${closed ? '▾' : '▴'}</span></button>
      <div class="hudbody">${c ? `<div class="pips">${[1, 2, 3, 4, 5].map(d => `<i class="${d < e.day ? 'on' : d === e.day ? 'now' : ''}"></i>`).join('')}</div>
        <div class="mline small"><span>${tt('Client satisfaction', 'Mức hài lòng của khách hàng')}</span><b class="num">${e.sat}/100</b></div><div class="meter acc"><div style="width:${e.sat}%"></div></div>
        ${hudBiz(c, e)}
        ${wait ? `<div class="mline small budget${wait > left ? ' over' : ''}"><span>${tt(`Work waiting <b>${hm(wait)}</b>`, `Việc cần làm ${hm(wait)}`)}</span><span>${tt(`Time left <b>${hm(left)}</b>`, `Thời gian còn ${hm(left)}`)}</span></div>` : ''}
        <div class="hudtasks">${list.map(m => `<button class="htask${when(m) === 'ok' ? '' : ' off'}" data-a="openMail" data-id="${m.id}"><span class="grow">${t(m.subj)}</span><span class="hchips"><span class="chip acc">${PLACE[taskSpot(m)].name[0]}</span>${m.kind === 'meeting' ? '' : `<span class="chip">${hm(minsOf(m))}</span>`}${chip(m)}${m.overdue ? '<span class="chip bad">late</span>' : ''}</span></button>`).join('') || `<p class="small muted">${tt('All done for today.', 'Đã xong việc hôm nay.')}</p>`}</div>
        <button class="btn ${list.length && !over ? 'ghost' : 'acc'} sm" data-a="endDay">${tt('End the day', 'Kết thúc ngày')}</button>`
      : nx ? `<p class="small">${tt(`A new client is waiting: ${nx.name}. Open their file to start the week.`, `Có khách hàng mới: ${nx.name}. Mở hồ sơ để bắt đầu tuần làm việc.`)}</p><button class="btn acc sm" data-a="nav" data-s="clients">${tt('Meet the client', 'Gặp khách hàng')}</button>`
        : `<p class="small">${tt('All six story clients are signed off. Open Clients and press "Generate a client" for new work.', 'Đã ký đủ sáu khách hàng cốt truyện. Mở Clients và bấm "Generate a client" để có việc mới.')}</p><button class="btn acc sm" data-a="nav" data-s="clients">${tt('Go to Clients', 'Mở Clients')}</button>`}
        <div class="hudoffice"><button class="btn sm" data-a="upMap">${tt(`Upgrade · level ${levelIdx() + 1}`, `Nâng cấp · cấp ${levelIdx() + 1}`)}</button><button class="btn ghost sm" data-a="decoStart">${tt('Decorate', 'Trang trí')}</button></div>
      </div></section>`;
    World.setInset(closed ? 0 : 310);
  }
  /* how to move around: shown the first time only, then kept in Settings */
  const keysText = () => (window.matchMedia('(pointer: coarse)').matches ? tt('Tap a room or a colleague to walk there. Pinch to zoom, drag to look around.', 'Chạm vào phòng hoặc đồng nghiệp để đi tới. Chụm hai ngón để phóng to, kéo để xem chỗ khác.') : tt('Click a room or a colleague to walk there. Arrow keys or WASD move, Enter interacts, Space skips the walk.', 'Bấm vào phòng hoặc đồng nghiệp để đi tới. Phím mũi tên hoặc WASD để đi, Enter để tương tác, Space để đến ngay.'));
  function seenKeys() { if (S.seen.keys) return; S.seen.keys = 1; save(); const k = $('#keytip'); if (k) k.remove(); }
  function keyTip() {
    const k = $('#keytip'), want = app === 'home' && S.onboarded && !S.seen.keys; if (k && !want) return k.remove(); if (k || !want) return;
    const d = document.createElement('div'); d.id = 'keytip'; d.innerHTML = `<div class="small">${keysText()}</div><button class="btn sm" data-a="seenKeys">${tt('Got it', 'Đã hiểu')}</button>`; $('#main').appendChild(d);
  }
  function langNote() {
    modal(`<h2>${tt('Vietnamese is now one tap away', 'Tiếng Việt giờ hiện khi bạn chạm')}</h2><p>Tap any sentence to see it in Vietnamese. In a list of answers, tap the small VI. Hold a button to read what it says.</p><p class="small muted">Chạm vào câu tiếng Anh để xem tiếng Việt. Ở các đáp án, chạm chữ VI nhỏ bên cạnh. Giữ nút bấm để xem nghĩa.</p>${langPick()}
      <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn acc" data-a="langOk">${tt('Continue', 'Tiếp tục')}</button></div>`);
  }
  function upBar() {
    const n = UPG.stations.filter(canUp).length;
    return `<section class="hudcard decobar"><div class="grow"><b>${n ? tt('Tap a green arrow to upgrade that area', 'Bấm mũi tên xanh để nâng cấp khu đó') : tt('Nothing can go up right now', 'Hiện chưa khu nào lên cấp được')}</b><div class="tiny muted">${n ? tt(`${jobsLeft()} building job${jobsLeft() === 1 ? '' : 's'} left today. You have ${money(S.cash)}.`, `Hôm nay thợ còn nhận ${jobsLeft()} việc. Bạn có ${money(S.cash)}.`) : tt('You may need more cash, a higher office level or a new day.', 'Có thể cần thêm tiền, cấp văn phòng cao hơn hoặc đợi sang ngày mới.')}</div></div>
      <div class="row"><button class="btn sm ghost" data-a="upAll">${tt('See the list', 'Xem danh sách')}</button><button class="btn sm acc" data-a="upEnd">${tt('Done', 'Xong')}</button></div></section>`;
  }
  V.task = function () {
    const m = S.inbox.find(x => x.id === ui.open);
    if (!m) return go('home');
    const sp = taskSpot(m);
    $('#view').innerHTML = winHTML(placeName(sp), `<div class="mread solo" id="mread"></div>`);
    readMail(m);
  };

  /* ----- Scene effects ----- */
  function nightFade(label) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const d = document.createElement('div'); d.className = 'nightfade'; d.innerHTML = `<div>${label}</div>`; document.body.appendChild(d);
    setTimeout(() => d.remove(), 1800);
  }
  function domConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    const cols = ['#ff4f00', '#2f7f73', '#d98b2b', '#3c6e8f', '#c8553d'];
    box.innerHTML = Array.from({ length: 80 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${(Math.random() * .7).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.6).toFixed(2)}s"></i>`).join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
  }
  function leaveMeeting() { if (!inMeeting) return; inMeeting = false; World.meeting(false); }

  /* ----- What mistakes do to the client's business ----- */
  const IMK = Object.keys(Impact.meters);
  const cashShort = n => '$' + U.fmt(n);
  function cashHTML(b, before) {
    const w = before && before.cash != null ? before.cash : b.cash, d = w - b.cash, p = n => Math.round(n / Impact.CASH * 100), v = p(b.cash);
    return `<div class="im1 imcash"><div class="mline small"><span>${t(Impact.cashName)}</span><b class="num">${cashShort(b.cash)}${d ? ` <i class="dn">−${cashShort(d)}</i>` : ''}</b></div><div class="mbar ${v < 25 ? 'low' : v < 50 ? 'mid' : ''}" role="img" aria-label="${cashShort(b.cash)}"><i class="gone" style="width:${p(w)}%"></i><i class="now" style="--a:${p(w)}%;--b:${v}%"></i></div></div>`;
  }
  function metersHTML(b, before) {
    return `<div class="imeters">${cashHTML(b, before)}${IMK.map(k => { const v = b[k], w = before ? before[k] : v, d = v - w; return `<div class="im1"><div class="mline small"><span>${t(Impact.meters[k].name)}</span><b class="num">${v}${d ? ` <i class="${d < 0 ? 'dn' : 'up'}">${d < 0 ? '▼' : '▲'}${Math.abs(d)}</i>` : ''}</b></div><div class="mbar ${v < 30 ? 'low' : v < 55 ? 'mid' : ''}" role="img" aria-label="${v} / 100"><i class="gone" style="width:${Math.max(v, w)}%"></i><i class="now" style="--a:${w}%;--b:${v}%"></i></div></div>`; }).join('')}</div>`;
  }
  const issueText = x => Impact.variant(x.topic, x.v);
  const evHTML = ev => ev.map(x => `<div class="imev"><b>${t(x.key === 'cash' ? Impact.cashName : Impact.meters[x.key].name)}</b><div>${t(x.text)}</div></div>`).join('');
  /* what the error costs, or has cost */
  function fineHTML(x) {
    const f = Impact.fine(x);
    if (x.paid) return `<div class="fine">${tt(`Paid <b>${cashShort(x.paid)}</b>: ${f.name.en.toLowerCase()}`, `Đã mất <b>${cashShort(x.paid)}</b>: ${f.name.vi.toLowerCase()}`)}</div>`;
    return x.level || x.fixed ? '' : `<div class="fine">${tt(`Cost overnight: <b>${cashShort(f.amount)}</b> for the company, <b>${money(Impact.share(x))}</b> from your pay`, `Để qua đêm: công ty mất <b>${cashShort(f.amount)}</b>, bạn bị trừ <b>${money(Impact.share(x))}</b>`)}</div>`;
  }
  /* shown under the reviewer's note after a wrong answer */
  function impactHTML(c, e, r, opt = {}) {
    const b = Impact.biz(e), x = r.issue, v = issueText(x);
    return `<section class="impact" id="impact"><div class="imhead"><div>${Impact.scene(Impact.health(b), c.color, c.short)}</div><div class="grow"><h3>${tt(`What this does to ${esc(c.short)}`, `${esc(c.short)} bị ảnh hưởng thế nào`)}</h3>
        <div class="row" style="gap:6px"><span class="chip bad">${t(x.size)}</span>${x.gap ? `<span class="chip">${t(x.gap)}</span>` : ''}</div></div></div>
      <ol class="chain"><li><b>${tt('In the accounts', 'Trong báo cáo')}</b><div>${t(v.books)}</div></li><li><b>${tt('Who relies on it', 'Ai đang dựa vào đó')}</b><div>${t(v.now)}</div></li><li class="${x.level ? 'hap' : 'risk'}"><b>${x.level ? tt('What happened next', 'Chuyện đã xảy ra') : tt('If nobody corrects it', 'Nếu không ai sửa')}</b><div>${t(v.later)}</div>${fineHTML(x)}</li></ol>
      ${metersHTML(b, r.before)}${evHTML(r.events || [])}
      ${x.fixed ? `<span class="chip ok">${tt('Corrected in the file', 'Đã sửa trong hồ sơ')}</span>` : opt.meeting ? `<p class="small muted">${tt('The committee heard this answer, so it stays on the record until you sign off.', 'Ủy ban đã nghe câu trả lời này nên nó được giữ lại đến khi ký hồ sơ.')}</p>`
        : S.active === c.id ? `<div class="row"><button class="btn acc" data-a="fixIssue" data-id="${x.id}">${tt('Correct the file · 45 min', 'Sửa hồ sơ · 45 phút')}</button><span class="small muted grow fixnote">${x.level ? tt('Some of the lost trust can still be won back, but not the money.', 'Vẫn lấy lại được một phần niềm tin, nhưng tiền thì không.') : tt('Correct it before the day ends and nobody pays a fine.', 'Sửa trước khi hết ngày thì không ai bị phạt.')}</span></div>` : ''}</section>`;
  }
  function takeHit(c, e, inst, resp, extra) {
    const r = Impact.wrong(e, Object.assign({ topic: inst.topic, size: Impact.size(inst, resp) }, extra));
    r.events.forEach(x => pushChat(c.contact, x.text));
    return r;
  }
  function issueRow(x, canFix) {
    const v = issueText(x);
    return `<div class="card imrow ${x.fixed ? 'done' : ''}"><div class="grow"><div class="row" style="gap:6px"><span class="chip">${t(topicName(x.topic))}</span>${x.fixed ? `<span class="chip ok">${tt('Corrected', 'Đã sửa')}</span>` : x.level ? `<span class="chip bad">${tt('Getting worse', 'Đang nặng thêm')}</span>` : `<span class="chip acc">${tt('Not corrected', 'Chưa sửa')}</span>`}</div><p>${t(v.books)}</p>${x.fixed ? '' : `<p class="small muted">${x.level ? t(v.later) : tt(`Risk: ${v.later.en}`, `Nguy cơ: ${v.later.vi}`)}</p>`}${fineHTML(x)}</div>${canFix && !x.fixed ? `<button class="btn acc sm" data-a="fixIssue" data-id="${x.id}">${tt('Correct', 'Sửa')}</button>` : ''}</div>`;
  }
  V.report = function () {
    if (!S.active) return go('clients');
    const c = client(S.active), e = S.eng[c.id], b = Impact.biz(e), h = Impact.health(b), tier = Impact.tier(h), open = Impact.open(b), done = b.issues.filter(x => x.fixed);
    $('#view').innerHTML = winHTML(tt('Company report', 'Tình hình doanh nghiệp'), `<div class="imtop"><div>${Impact.scene(h, c.color, c.short)}</div><div><h2>${esc(c.name)}</h2><p class="big"><b class="num">${h}/100</b> · ${t(tier.name)}</p>${metersHTML(b)}</div></div>
      <h3 style="margin:22px 0 10px">${open.length ? tt(`${open.length} error${open.length > 1 ? 's' : ''} still in the file`, `Còn ${open.length} lỗi trong hồ sơ`) : tt('No open errors in the file', 'Hồ sơ không còn lỗi nào')}</h3>
      ${open.length ? `<p class="small muted">${tt('To correct one, answer a new question on the same topic. Errors left overnight cost the company money, and some of your pay.', 'Để sửa, hãy trả lời một câu mới cùng chủ đề. Lỗi để qua đêm làm công ty mất tiền và bạn bị trừ lương.')}</p>` : `<p class="small muted">${tt('Every right answer builds a little more trust in the company.', 'Mỗi câu đúng giúp công ty được tin tưởng thêm một chút.')}</p>`}
      <div class="imlist">${open.map(x => issueRow(x, true)).join('')}${done.map(x => issueRow(x, false)).join('')}</div>`);
  };
  /* put an error right: a fresh question on the same topic */
  V.fix = function () {
    if (S.clock >= LATE && !(ui.fix && ui.fix.id === ui.fixId)) { setTimeout(() => toast(tt('It is after 19:00. Go home and come back tomorrow.', 'Đã quá 19:00. Về nhà rồi mai làm tiếp nhé.')), 60); return go('report'); }
    const e = S.active && S.eng[S.active], x = e && Impact.biz(e).issues.find(i => i.id === ui.fixId);
    if (!x) return go(S.active ? 'report' : 'clients');
    const c = client(S.active);
    if (!ui.fix || ui.fix.id !== x.id) {
      const list = FR.pool([x.topic], 8).filter(q => !TK.recall.has(q.id)), raw = (Math.random() < .6 && TK.make(U.pick(HANDS), [x.topic])) || list.find(q => q.id !== x.raw) || list[0] || TK.make('match', [x.topic]) || FR.pool([x.topic], 1)[0];
      ui.fix = { id: x.id, raw, inst: FR.instantiate(raw, { forceInput: true }), hold: {} };
    }
    const f = ui.fix;
    $('#view').innerHTML = winHTML(tt('Correct the file', 'Sửa hồ sơ'), `<div class="mread solo"><div class="row">${logo(c, 40)}<div class="grow"><h2 style="margin:0">${t(topicName(x.topic))}</h2><div class="small muted">${t(issueText(x).books)}</div></div></div>
      <div class="qbox" style="margin-top:14px">${qMeta(f.inst)}<div class="qt">${t(f.inst.q)}</div>${answerHTML(f.inst)}</div>${toolsHTML(f.inst, tt('Correct the file', 'Sửa hồ sơ'))}</div>`);
    newA(f.raw, f.inst, 'fix', ok => {
      pass(45);
      $('#fb').innerHTML = reviewerReply(f.inst, ok, 'mai'); ui.fix = null;
      const tools = document.querySelector('.tools');
      if (ok) {
        const r = Impact.fix(e, x.id), b = Impact.biz(e); addXP(10);
        if (World.react) World.react(true, '+10 XP');
        $('#fb').insertAdjacentHTML('beforeend', `<section class="impact good"><div class="imhead"><div>${Impact.scene(Impact.health(b), c.color, c.short)}</div><div class="grow"><h3>${tt('The file is corrected', 'Hồ sơ đã được sửa')}</h3><p class="small">${x.level ? tt(`${esc(c.short)} explains the correction. Most of the trust comes back, but the ${cashShort(x.paid || 0)} is gone.`, `${esc(c.short)} giải trình phần đính chính. Phần lớn niềm tin quay lại, nhưng ${cashShort(x.paid || 0)} thì mất luôn.`) : tt('You caught it before anyone acted on the figures. No fine.', 'Bạn sửa kịp trước khi có ai dùng số liệu sai. Không bị phạt.')}</p></div></div>${metersHTML(b, r.before)}</section>`);
        pushChat(c.contact, { en: 'Thank you for correcting that. I have updated our ledger.', vi: 'Cảm ơn bạn đã sửa. Tôi đã cập nhật lại sổ sách.' });
        const more = Impact.open(b).length;
        tools.innerHTML = `<button class="btn" id="nextBtn" data-a="go" data-s="${more ? 'report' : 'home'}">${more ? tt(`${more} more to correct`, `Còn ${more} lỗi`) : tt('Back to the office', 'Về văn phòng')} →</button><span class="small muted">+10 XP</span>`;
      } else tools.innerHTML = `<button class="btn acc" id="nextBtn" data-a="fixIssue" data-id="${x.id}">${tt('Try another question', 'Thử câu khác')}</button><button class="btn ghost" data-a="go" data-s="home">${tt('Later', 'Để sau')}</button>`;
      save(); checkAch(); refreshBar();
    });
    /* a half-built entry survives leaving the page */
    holdWork(f.hold, `<div class="cbe-sec">${esc(c.name)}</div><h3>${t(topicName(x.topic))}</h3>`);
  };
  /* the morning after: a front page with what the uncorrected errors led to */
  const costLine = x => (x.fine ? `<p class="cost">${tt(`Cost to the company: <b>${cashShort(x.fine)}</b>. ${x.name.en}.`, `Công ty mất <b>${cashShort(x.fine)}</b>. ${x.name.vi}.`)}</p>` : '');
  function morningPaper() {
    const n = S.news; if (!n) return;
    if (!S.active || S.active !== n.cid) { S.news = null; return; }
    if ($('#modal') || app !== 'home' || World.walking()) return setTimeout(morningPaper, 700);
    S.news = null; save();
    const c = client(n.cid), b = Impact.biz(S.eng[n.cid]), top = n.stories[0], more = n.stories.slice(1, 3);
    SFX.bad();
    modal(`<div class="paper"><div class="mast">The Morning Ledger</div><div class="dateline"><span>${DAYS[engDay() - 1].en}, day ${S.day}</span><span>${tt('Business', 'Kinh doanh')}</span></div>
      <h2>${t(fill(Impact.meters[top.key].head, { client: c.short }))}</h2>
      ${Impact.scene(Impact.health(b), c.color, c.short)}<p>${t(top.text)}</p>${costLine(top)}${more.map(x => `<p class="also">${t(x.text)}</p>${costLine(x)}`).join('')}${evHTML(n.events)}</div>${metersHTML(b, n.before)}${n.mine ? `<p class="small" style="margin:0">${tt(`The firm took <b>${money(n.mine)}</b> from your pay for the rework.`, `Công ty kiểm toán trừ <b>${money(n.mine)}</b> tiền công của bạn vì phải làm lại.`)}</p>` : ''}
      <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-a="close">${tt('Get to work', 'Vào việc')}</button><button class="btn acc" data-a="openReport">${tt('See what to correct', 'Xem lỗi cần sửa')}</button></div>`);
  }

  /* ----- Inbox ----- */
  V.inbox = function () {
    if (ui.arg) { ui.open = ui.arg; ui.arg = null; }
    const list = S.inbox.filter(m => ui.tab === 'todo' ? m.status !== 'done' : m.status === 'done');
    const cur = S.inbox.find(m => m.id === ui.open);
    $('#view').innerHTML = winHTML(tt('Inbox', 'Hộp thư'), `<div class="mail ${cur ? 'reading' : ''}">
      <div class="mlist"><div class="mtabs"><button class="${ui.tab === 'todo' ? 'on' : ''}" data-a="tab" data-t="todo">${tt('To do', 'Cần làm')} · ${S.inbox.filter(m => m.status !== 'done').length}</button><button class="${ui.tab === 'done' ? 'on' : ''}" data-a="tab" data-t="done">${tt('Done', 'Đã xong')}</button></div>
        ${list.map(m => { const c = client(m.cid), p = P[m.from]; return `<button class="mrow ${m.status === 'new' ? 'new' : ''} ${cur && cur.id === m.id ? 'on' : ''}" data-a="openMail" data-id="${m.id}">${avatar(p.av, 40)}<div><div class="who"><b>${esc(p.name)}</b><span class="grow"></span><span class="tiny muted">${tt(`Day ${m.gday}`, `Ngày ${m.gday}`).replace(/<span class="vi">.*?<\/span>/, '')}</span></div>
          <div class="subj">${t(m.subj)}</div><div class="row" style="gap:6px;margin-top:4px"><span class="chip" style="border-color:${c.color}">${esc(c.short)}</span>${m.kind === 'meeting' ? `<span class="chip acc">${tt('Meeting', 'Cuộc họp')}</span>` : `<span class="chip">${m.hours}h</span>`}${m.status === 'done' ? `<span class="chip ${m.ok ? 'ok' : 'bad'}">${m.ok ? '✓' : '✗'}</span>` : m.overdue ? `<span class="chip bad">${tt('overdue', 'quá hạn')}</span>` : ''}</div></div></button>`; }).join('') || `<p class="small muted" style="padding:14px">${ui.tab === 'todo' ? tt('Nothing to do. Start an engagement from Clients.', 'Không có việc. Hãy bắt đầu một hợp đồng ở mục Khách hàng.') : tt('No finished emails yet.', 'Chưa có email nào hoàn thành.')}</p>`}</div>
      <div class="mread" id="mread">${cur ? '' : `<div class="muted" style="padding:40px 10px;text-align:center">${tt('Select an email to read it.', 'Chọn một email để đọc.')}</div>`}</div></div>`);
    if (cur) readMail(cur);
  };
  function readMail(m) {
    const c = client(m.cid), p = P[m.from];
    if (m.status === 'new') { m.status = 'read'; save(); setTimeout(refreshBar, 0); }
    const head = `<button class="btn ghost sm back" data-a="mailBack">← ${tt('Inbox', 'Hộp thư')}</button>
      <div class="mhead">${avatar(p.av, 48)}<div class="grow"><h2>${t(m.subj)}</h2><div class="small muted">${esc(p.name)} · ${t(FR.L(p.role))}</div>
      <div class="row" style="margin-top:6px"><span class="chip" style="border-color:${c.color}">${esc(c.name)}</span><span class="chip">${tt(`Day ${m.gday}`, `Ngày ${m.gday}`)}</span>${m.kind !== 'meeting' ? `<span class="chip">${tt(`Budget ${m.hours}h`, `Ngân sách ${m.hours} giờ`)}</span>` : ''}</div></div></div>
      <div class="mbody">${t(m.intro)}</div>`;
    if (m.kind === 'meeting') {
      $('#mread').innerHTML = head + `<div class="qbox"><b>${tt('Agenda', 'Chương trình họp')}</b><ol style="margin:8px 0 0"><li>${tt('Board pack: key accounting issues', 'Tài liệu họp: các vấn đề kế toán chính')}</li><li>${tt('Five questions from the committee', 'Năm câu hỏi từ ủy ban')}</li><li>${tt('Sign-off', 'Ký hoàn thành')}</li></ol></div>
        ${m.status !== 'done' && S.active === c.id && Impact.open(Impact.biz(S.eng[c.id])).length ? `<div class="imev">${tt(`${Impact.open(Impact.biz(S.eng[c.id])).length} error(s) are still in the file. Once you sign off, the company lives with them.`, `Hồ sơ còn ${Impact.open(Impact.biz(S.eng[c.id])).length} lỗi. Ký xong thì công ty phải chịu hậu quả.`)} <button class="btn ghost sm" data-a="go" data-s="report">${tt('Correct them first', 'Sửa trước đã')}</button></div>` : ''}
        ${m.status === 'done' ? `<span class="chip ok">${tt('Signed off', 'Đã ký hoàn thành')}</span>` : app !== 'task' ? goBox(m) : `<button class="btn acc" data-a="meeting" data-id="${m.id}">${tt('Join the meeting', 'Vào phòng họp')}</button><p class="tiny muted">${tt('You need at least 3 of 5 answers right to sign off.', 'Cần trả lời đúng ít nhất 3/5 câu để ký hoàn thành.')}</p>`}`;
      return;
    }
    if (m.status !== 'done' && app !== 'task') { $('#mread').innerHTML = head + goBox(m); return; }
    if (m.status !== 'done' && when(m) !== 'ok') { $('#mread').innerHTML = head + goBox(m); return; }
    const it = instOf(m);
    $('#mread').innerHTML = head + (m.by ? `<p class="small muted">${tt('Linh did this one for you.', 'Linh đã làm giúp bạn việc này.')}</p>` : '') + clueHTML(m) + `<div class="qbox">${qMeta(it)}<div class="qt">${t(it.q)}</div>${answerHTML(it)}</div>` + (m.status === 'done' ? '<div id="fb"></div>' : toolsHTML(it));
    newA(m.raw, it, 'mail', ok => finishMail(m, ok), m);
    holdWork(m, `<div class="cbe-sec">${esc(c.name)} · ${tt(`Budget ${m.hours}h`, `Ngân sách ${m.hours} giờ`)}</div><h3>${t(m.subj)}</h3><div>${t(m.intro)}</div>`);
    if (m.status === 'done') { A.done = true; markAnswer(it, m.resp); const eg = S.eng[m.cid], is = eg && eg.biz && eg.biz.issues.find(x => x.mail === m.id); $('#fb').innerHTML = reviewerReply(it, m.ok, m.by ? 'linh' : m.kind === 'post' ? 'david' : 'mai') + (is ? impactHTML(c, eg, { issue: is }) : ''); }
    else { const ni = $('#numIn'); if (ni && window.innerWidth > 900) ni.focus(); }
  }
  const minsOf = m => Math.max(30, m.hours * 60 - (['calc', 'post', 'match'].includes(m.kind) ? perk('desk', 'mins') : 0));
  function clueHTML(m) {
    const have = m.clues || [], can = S.clock < DAYEND ? knowers(m) : [];
    return `${have.length ? `<section class="clues"><h4>${tt('What you found out', 'Những gì bạn biết được')}</h4>${have.map(x => `<div class="clue">${avatar(P[x.who].av, 36)}<div><div class="tiny muted">${esc(P[x.who].name)}</div><div>${t(x.text)}</div></div></div>`).join('')}</section>` : ''}
      ${can.length && m.status !== 'done' ? `<div class="askrow"><span class="small">${tt('Who might know something?', 'Ai có thể biết điều gì đó?')}</span>${can.map(w => `<button class="btn ghost sm" data-a="ask" data-id="${m.id}" data-w="${w}" ${isIn(w) ? '' : 'disabled'}>${isIn(w) ? tt(`Ask ${P[w].name.split(' ')[0]}`, `Hỏi ${P[w].name.split(' ')[0]}`) : tt(`${P[w].name.split(' ')[0]} is out`, `${P[w].name.split(' ')[0]} đang vắng`)}${isIn(w) ? ` · ${ASK} min` : ''}</button>`).join('')}</div>` : ''}`;
  }
  const canHand = m => ['calc', 'match', 'post', 'check'].includes(m.kind) && !m.raw.first && S.today.linh !== S.day && S.clock < DAYEND;
  function goBox(m) {
    const sp = taskSpot(m), w = when(m), q = personOf(m) && hoursOf(personOf(m)), nm = whoName(m);
    const msg = w === 'early' ? tt(`${nm} is not here yet and arrives at ${at(q ? q[0] : 0)}. Do something else first.`, `${nm} chưa đến, ${at(q ? q[0] : 0)} mới có mặt. Hãy làm việc khác trước.`)
      : w === 'gone' ? tt(`${nm} left at ${at(q ? q[1] : 0)}. You can meet tomorrow.`, `${nm} đã về lúc ${at(q ? q[1] : 0)}. Hẹn ngày mai.`)
      : w === 'closed' ? tt('It is after 17:00. This one waits until tomorrow.', 'Đã quá 17:00. Việc này để mai làm.') : tt(PLACE[sp].why[0], PLACE[sp].why[1]);
    return `${clueHTML(m)}<div class="qbox gobox"><div class="tiny muted">${tt('Handle this in person', 'Việc này cần gặp trực tiếp')}</div><h3>${placeName(sp)}</h3><p class="small">${msg}${w === 'ok' && q && q[1] < DAYEND ? ` <b>${tt(`${nm} leaves at ${at(q[1])}.`, `${nm} sẽ về lúc ${at(q[1])}.`)}</b>` : ''}</p>
      <div class="row">${w === 'ok' ? `<button class="btn acc" data-a="goTask" data-id="${m.id}">${tt('Walk there', 'Đi tới đó')} →</button>` : w === 'early' ? `<button class="btn acc" data-a="waitFor" data-id="${m.id}">${tt(`Wait until ${at(q[0])}`, `Đợi đến ${at(q[0])}`)}</button>` : ''}${canHand(m) ? `<button class="btn ghost" data-a="handOver" data-id="${m.id}" ${S.cash >= HANDOVER ? '' : 'disabled'}>${tt(`Hand it to Linh · ${money(HANDOVER)}`, `Nhờ Linh làm · ${money(HANDOVER)}`)}</button>` : ''}</div>
      ${canHand(m) ? `<p class="tiny muted" style="margin:8px 0 0">${tt('Linh can take one task a day. You save the time but earn nothing for it.', 'Mỗi ngày Linh nhận giúp một việc. Bạn tiết kiệm thời gian nhưng không có tiền công và XP.')}</p>` : ''}</div>`;
  }
  /* one task a day can go to Linh: no time, no pay, no experience */
  function handOver(m) {
    if (!canHand(m) || S.cash < HANDOVER || m.status === 'done') return;
    const it = instOf(m); S.cash -= HANDOVER; S.today.linh = S.day; m.status = 'done'; m.ok = true; m.by = 'linh'; m.resp = Hands.right(it); m.fetched = false; ['draft', 'cells', 'fmt', 'book', 'scratch'].forEach(k => delete m[k]);
    pushChat('linh', { en: 'Done! It is in the file, have a look when you can.', vi: 'Xong rồi! Mình để trong hồ sơ, rảnh thì xem nhé.' }); SFX.ok(); save(); ui.open = null; refreshBar();
    toast(tt('Linh took that one. Open it under Done to see the answer.', 'Linh đã nhận việc đó. Mở mục Đã xong để xem đáp án.'), 3600); render();
  }
  function finishMail(m, ok) {
    const c = client(m.cid), e = S.eng[m.cid], resp = readRespSafe(m.inst);
    m.status = 'done'; m.ok = ok; m.resp = resp; delete m.draft; delete m.cells; delete m.fmt; delete m.book; delete m.scratch;
    const desk = ['calc', 'post', 'match', 'talk'].includes(m.kind), calm = !ok && (+S.today.calm || 0) < perk('chair', 'free');
    const mins = minsOf(m) + (ok ? 0 : 60), xp = Math.round((ok ? (desk ? 30 : 20) : 5) * (S.office.boba === S.day ? 1.25 : 1) * (1 + perk('library', 'xp') / 100)), cash = ok ? pay(32) : 0, sat = (ok ? 3 : calm ? 0 : -perk('chair', 'loss')) - (m.overdue ? 1 : 0);
    if (calm) S.today.calm = (+S.today.calm || 0) + 1;
    if (ok) unlock('first'); if (m.raw.first) S.seen.first = 1;
    pass(mins); S.today.tasks++; if (ok) S.today.right++; S.today.earned += cash; S.today.sat += sat;
    if (e) { e.done++; if (ok) e.right++; e.sat = Math.max(0, Math.min(100, e.sat + sat)); }
    let hitR = null; if (e) { if (ok) Impact.right(e); else hitR = takeHit(c, e, m.inst, resp, { mail: m.id, rawId: m.raw.id }); }
    S.cash += cash; addXP(xp);
    if (World.react) World.react(ok, ok ? `+${xp} XP · +${money(cash)}` : `+${xp} XP · rework`);
    $('#fb').innerHTML = reviewerReply(m.inst, ok, m.kind === 'post' ? 'david' : 'mai') + (hitR ? impactHTML(c, e, hitR) : '');
    if (hitR) ui.gossip = { en: `${c.short} will feel that one. Can you correct it today?`, vi: `${c.short} sẽ bị ảnh hưởng đó. Hôm nay em sửa được không?` };
    const tools = document.querySelector('.tools'); if (tools) tools.innerHTML = `<button class="btn" id="nextBtn" data-a="nextMail">${todays().length ? tt('Choose the next task', 'Chọn việc tiếp theo') : tt('Back to the office', 'Về văn phòng')} →</button><span class="small muted">+${xp} XP${cash ? ` · +${money(cash)}` : ''} · ${tt(`${(mins / 60).toFixed(1)}h billed`, `${(mins / 60).toFixed(1)} giờ`)}</span>`;
    if (S.active === m.cid && !todays().length) setTimeout(() => { pushChat('mai', engDay() < 5 ? { en: 'Inbox clear — nice. You can end the day from your desk.', vi: 'Hộp thư sạch rồi — tốt lắm. Em có thể kết thúc ngày ở màn hình bàn làm việc.' } : { en: 'Done for today.', vi: 'Xong việc hôm nay.' }); save(); }, 400);
    save(); checkAch(); refreshBar();
  }
  function readRespSafe(it) { try { return readResp(); } catch (e) { return null; } }

  /* ----- Clients ----- */
  const eStatus = c => {
    const e = S.eng[c.id];
    return S.active === c.id ? tt(`In progress · day ${e.day}/5`, `Đang làm · ngày ${e.day}/5`) : e && e.stars ? `${'★'.repeat(e.stars)}${'☆'.repeat(3 - e.stars)} ${tt('Signed off', 'Đã hoàn thành')}` : tt('Ready to start', 'Sẵn sàng');
  };
  const outChip = e => { const x = e && e.out && Impact.tiers.find(k => k.id === e.out); return x ? `<div><span class="chip ${x.id === 'good' || x.id === 'ok' ? 'ok' : 'bad'}">${tt(`One year later: ${x.name.en.toLowerCase()}`, `Một năm sau: ${x.name.vi.toLowerCase()}`)}</span></div>` : ''; };
  function extraHTML() {
    const list = (S.extra || []).slice().reverse();
    return `<h3 style="margin-top:26px">${tt('New engagements, generated', 'Khách hàng mới, tạo tự động')}</h3>
      <p class="small muted">${tt('A new company with its own week of tasks and a committee meeting. Make as many as you like.', 'Công ty mới với một tuần công việc và buổi họp ủy ban riêng. Tạo bao nhiêu tùy bạn.')}</p>
      <div class="row genrow"><select id="genGroup" aria-label="Part"><option value="">${esc(ot({ en: 'Any part', vi: 'Phần bất kỳ' }))}</option>${FR.gen.groups.map(g => `<option value="${g.id}">${esc(ot(g.name))}</option>`).join('')}</select><button class="btn acc" id="genClient" data-a="genClient">${tt('Generate a client', 'Tạo khách hàng')}</button></div>
      <div class="grid">${list.map(c => `<div class="card client"><div class="row">${logo(c)}<div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${t(c.industry)}</div></div></div>
        <div><span class="chip">${t(c.part)}</span></div><div class="small">${t(c.brief)}</div><div class="small" style="font-weight:600">${eStatus(c)}</div>${S.active === c.id ? '' : outChip(S.eng[c.id])}
        <button class="btn ${S.active === c.id ? 'acc' : ''} sm" data-a="startEng" data-c="${c.id}">${S.active === c.id ? tt('Continue', 'Tiếp tục') : S.eng[c.id] && S.eng[c.id].stars ? tt('Do it again (new questions)', 'Làm lại (câu hỏi mới)') : tt('Start engagement', 'Bắt đầu')}</button></div>`).join('')}</div>`;
  }
  function genClient() {
    const contacts = G.clients.map(c => c.contact), c = FR.gen.client($('#genGroup').value, contacts, G.clients.concat(S.extra).map(x => x.name));
    S.extra.push(c);
    /* keep the six newest, never dropping the one being worked on */
    while (S.extra.length > 6) {
      const i = S.extra.findIndex(x => x.id !== S.active); const old = S.extra.splice(i, 1)[0];
      S.inbox = S.inbox.filter(m => m.cid !== old.id); delete S.eng[old.id];
    }
    save(); render(); toast(tt(`New client: ${c.name}`, `Khách hàng mới: ${c.name}`));
  }
  V.clients = function () {
    $('#view').innerHTML = winHTML(tt('Client portfolio', 'Danh mục khách hàng'), `<p class="muted small" style="margin-top:0">${tt('Each engagement is one working week: four days of emails, then the audit committee meeting on Friday.', 'Mỗi hợp đồng là một tuần làm việc: bốn ngày xử lý email, rồi họp ủy ban kiểm toán vào thứ Sáu.')}</p>
      <div class="grid">${G.clients.map(c => {
        const e = S.eng[c.id], open = c.ready && clientOpen(c), active = S.active === c.id;
        const status = !c.ready ? tt('Coming in the next update', 'Có trong bản cập nhật tới') : active ? tt(`In progress · day ${e.day}/5`, `Đang làm · ngày ${e.day}/5`) : e && e.stars ? `${'★'.repeat(e.stars)}${'☆'.repeat(3 - e.stars)} ${tt('Signed off', 'Đã hoàn thành')}` : open ? tt('Ready to start', 'Sẵn sàng') : tt('Locked: finish the previous client', 'Khóa: hoàn thành khách hàng trước');
        return `<div class="card client ${open || active ? '' : 'locked'}"><div class="row">${logo(c)}<div class="grow"><b>${esc(c.name)}</b><div class="tiny muted">${t(c.industry)}</div></div></div>
          <div><span class="chip">${t(c.part)}</span></div><div class="small">${t(c.brief)}</div><div class="small" style="font-weight:600">${status}</div>${active ? `<button class="btn ghost sm" data-a="go" data-s="report">${tt('Company report', 'Tình hình doanh nghiệp')}</button>` : outChip(e)}
          ${c.ready && (open || active) ? `<button class="btn ${active ? 'acc' : ''} sm" data-a="startEng" data-c="${c.id}">${active ? tt('Continue', 'Tiếp tục') : e && e.stars ? tt('Re-audit (new questions)', 'Kiểm toán lại (câu hỏi mới)') : tt('Start engagement', 'Bắt đầu')}</button>` : ''}</div>`;
      }).join('')}</div>${extraHTML()}`);
  };

  /* ----- Chat ----- */
  V.chat = function () {
    const d = S.pendingCall && G.dilemmas.find(x => x.r === S.pendingCall);
    $('#view').innerHTML = winHTML(tt('Team chat', 'Chat nhóm'), `${d ? `<div class="reply bad" style="margin:0 0 16px">${avatar(P[d.from].av, 40)}<div class="grow"><b>${tt(`Missed call: ${esc(P[d.from].name)}`, `Cuộc gọi nhỡ: ${esc(P[d.from].name)}`)}</b><div class="small">${t(FR.L(P[d.from].role))}</div><button class="btn acc sm" style="margin-top:8px" data-a="callBack">${tt('Call back', 'Gọi lại')}</button></div></div>` : ''}
      <div class="feed">${S.chat.slice(-60).map(m => `<div class="msg ${m.sys ? 'sys' : ''}">${avatar(avOf(m.from), 36)}<div><div class="meta">${esc(m.from === 'me' ? S.name : P[m.from].name)} · ${tt(`Day ${m.day}`, `Ngày ${m.day}`).replace(/<span class="vi">.*?<\/span>/, '')} ${esc(m.time || '')}</div><div class="bub">${t(m.text)}</div></div></div>`).join('') || `<p class="muted">${tt('No messages yet.', 'Chưa có tin nhắn.')}</p>`}</div>`);
    const v = $('#view'); v.scrollTop = v.scrollHeight;
  };

  /* ----- Ethics calls ----- */
  function maybeCall() {
    if (!S.pendingCall || S.callShown || $('#modal') || !['home', 'inbox', 'chat'].includes(app)) return;
    S.callShown = true;
    const d = G.dilemmas.find(x => x.r === S.pendingCall), p = P[d.from];
    setTimeout(() => {
      if ($('#modal')) return;
      SFX.ring();
      modal(`<div class="tiny" style="opacity:.7">${tt('Incoming call', 'Cuộc gọi đến')}</div><div class="ring">${avatar(p.av, 110)}</div><h2 style="margin:0">${esc(p.name)}</h2><div class="small" style="opacity:.8">${t(FR.L(p.role))}</div>
        <div class="row" style="justify-content:center;margin-top:18px"><button class="btn ghost" data-a="callLater">${tt('Later', 'Để sau')}</button><button class="btn acc" data-a="callAnswer">${tt('Answer', 'Nghe máy')}</button></div>`, 'call');
    }, 900);
  }
  function showDilemma(rid) {
    const d = G.dilemmas.find(x => x.r === rid), p = P[d.from];
    if (World.act) World.act('me', 'phone', 60);
    const echoes = d.echo ? Object.keys(d.echo).filter(f => S.story.flags[f]).map(f => `<div class="reply" style="margin:10px 0">${avatar(P.mai.av, 32, 'neutral')}<div class="small">${t(d.echo[f])}</div></div>`).join('') : '';
    modal(`<div class="row">${avatar(p.av, 56)}<div class="grow"><b>${esc(p.name)}</b><div class="tiny muted">${t(FR.L(p.role))}</div></div><span class="chip bad">${t(d.threat)}</span></div>
      <h2 style="margin-top:14px">${t(d.title)}</h2>${echoes}<div class="bubble" style="--tip:40px">${t(d.text)}</div>
      <p class="small muted">${tt('What do you do? Your choice affects your reputation, client relationships and how the story ends.', 'Bạn sẽ làm gì? Lựa chọn ảnh hưởng đến uy tín, quan hệ khách hàng và kết cục câu chuyện.')}</p>
      <div class="opts">${d.opts.map((o, i) => optRow(`data-a="choose" data-r="${rid}" data-i="${i}"`, String.fromCharCode(65 + i), t(o.t))).join('')}</div>`);
  }
  function choose(rid, i) {
    const d = G.dilemmas.find(x => x.r === rid), o = d.opts[i];
    if (S.story.choices[rid] != null) return closeModal();
    S.story.choices[rid] = i; S.story.rep = Math.max(0, Math.min(100, S.story.rep + o.i)); S.story.rel = Math.max(0, Math.min(100, S.story.rel + o.k));
    if (o.f) S.story.flags[o.f] = 1;
    S.pendingCall = null;
    if (World.act) World.act('me', null, 0);
    if (o.i > 0) unlock('ethics');
    pushChat('me', o.t); pushChat('mai', o.res, { sys: true });
    save(); o.i >= 0 ? SFX.ok() : SFX.bad();
    const delta = (v, l) => (v ? `<span class="chip ${v > 0 ? 'ok' : 'bad'}">${l} ${v > 0 ? '+' : ''}${v}</span> ` : '');
    modal(`<h2>${t(d.title)}</h2><p>${t(o.res)}</p><p>${delta(o.i, tt('Reputation', 'Uy tín'))}${delta(o.k, tt('Client relationship', 'Quan hệ khách hàng'))}</p>
      <p class="small muted">${tt('Your choices are kept in Career. Some will come back later.', 'Lựa chọn của bạn được lưu trong mục Sự nghiệp. Một số sẽ có hệ quả về sau.')}</p><div class="row" style="justify-content:flex-end"><button class="btn acc" data-a="closeRender">${tt('Back to work', 'Quay lại làm việc')}</button></div>`);
  }

  /* ----- Meeting ----- */
  let M = null;
  V.meeting = function () {
    if (!M) return go('inbox');
    const c = M.c, contact = c.contact, seats = [contact, 'hale', 'mai', 'me'];
    if (M.i >= M.case.qs.length) return meetingEnd();
    const q = M.case.qs[M.i], speaker = M.i % 2 ? 'hale' : contact, si = seats.indexOf(speaker);
    if (!M.inst || M.instFor !== M.i) { M.inst = FR.instantiate(q, { forceInput: true }); M.instFor = M.i; }
    $('#view').innerHTML = winHTML(tt(`Audit committee · ${c.short}`, `Ủy ban kiểm toán · ${c.short}`), `
      <div class="room">${roomSVG()}<div class="seats">${seats.map(s => `<div class="seat ${s === speaker ? 'talk' : ''}">${avatar(avOf(s), window.innerWidth < 640 ? 58 : 84, s === speaker ? 'neutral' : '')}<div class="plate">${esc(s === 'me' ? S.name : P[s].name.split(' ')[0])}</div></div>`).join('')}</div></div>
      <details class="doc" style="margin-top:14px"><summary><b>${tt('Board pack', 'Tài liệu họp')}</b><div class="small">${t(M.case.title)}</div></summary><div class="stamp">CONFIDENTIAL</div><div style="margin-top:10px">${t(M.case.scenario)}</div></details>
      <div class="bubble" style="--tip:${12.5 + si * 25}%"><div class="tiny muted">${esc(speaker === 'me' ? S.name : P[speaker].name)} · ${tt(`Question ${M.i + 1} of 5`, `Câu ${M.i + 1}/5`)}</div><div class="qt">${t(M.inst.q)}</div>${answerHTML(M.inst)}</div>
      ${toolsHTML(M.inst, tt('Answer', 'Trả lời'))}`, `<span class="chip">${'●'.repeat(M.right)}${'○'.repeat(M.i - M.right)} ${M.right}/${M.i}</span>`);
    newA(q, M.inst, 'meeting', (ok, resp) => {
      const e = S.eng[c.id]; let r = null;
      if (ok) { M.right++; Impact.right(e); } else r = takeHit(c, e, M.inst, resp, { rawId: q.id });
      $('#fb').innerHTML = reviewerReply(M.inst, ok, 'mai') + (r ? impactHTML(c, e, r, { meeting: true }) : ''); save();
      document.querySelector('.tools').innerHTML = `<button class="btn" id="nextBtn" data-a="meetNext">${M.i < 4 ? tt('Next question', 'Câu tiếp theo') : tt('Close the meeting', 'Kết thúc cuộc họp')} →</button>`;
      const st = document.querySelector('.seat.talk .av'); if (st) st.outerHTML = avatar(avOf(speaker), window.innerWidth < 640 ? 58 : 84, ok ? '' : 'sad');
    });
    holdWork((M.sheets || (M.sheets = {}))[M.i] || (M.sheets[M.i] = {}), `<div class="cbe-sec">${tt('Board pack', 'Tài liệu họp')}</div><h3>${t(M.case.title)}</h3><div>${t(M.case.scenario)}</div>`);
  };
  function meetingEnd() {
    const c = M.c, e = S.eng[c.id], pass = M.right >= 3, stars = M.right === 5 ? 3 : M.right === 4 ? 2 : pass ? 1 : 0;
    const m = S.inbox.find(x => x.id === M.mail);
    S.cnt.meetings++;
    if (pass) {
      if (m) { m.status = 'done'; m.ok = true; }
      const acc = e.done ? Math.round(e.right / e.done * 100) : 0;
      const bz = Impact.biz(e), hp = Impact.health(bz), tier = Impact.tier(hp), first = !c.gen && !e.stars;
      e.stars = Math.max(e.stars || 0, stars); e.sat = Math.min(100, e.sat + 10); e.out = tier.id; S.news = null;
      if (first) S.story.rep = Math.max(0, Math.min(100, S.story.rep + tier.rep));
      const bonus = Math.round(pay(600) * (1 + tier.bonus) * (1 + perk('meeting', 'sign') / 100)); S.active = null; S.cash += bonus; addXP(150 + 30 * M.right);
      if (M.right === 5) unlock('perfect'); if (tier.id === 'good') unlock('rescue');
      const next = c.gen ? null : G.clients[G.clients.indexOf(c) + 1];
      const after = c.gen ? { en: 'You can generate another client in Clients.', vi: 'Bạn có thể tạo khách hàng khác trong mục Clients.' } : next ? { en: `Next up: ${next.name}.`, vi: `Tiếp theo: ${next.name}.` } : { en: 'All six files are closed. The final exam is open in the Training centre.', vi: 'Cả sáu hồ sơ đã đóng. Kỳ thi cuối đã mở ở Trung tâm đào tạo.' };
      pushChat('hale', { en: `Good meeting. ${c.short} is signed off. ${after.en}`, vi: `Buổi họp tốt. Hồ sơ ${c.short} đã được ký. ${after.vi}` });
      leaveMeeting(); SFX.stamp(); setTimeout(SFX.win, 300); domConfetti(); World.confetti();
      const rating = acc >= 85 ? ['Exceeds expectations', 'Vượt kỳ vọng'] : acc >= 65 ? ['Meets expectations', 'Đạt kỳ vọng'] : ['Needs development', 'Cần cải thiện'];
      $('#view').innerHTML = winHTML(tt('Engagement complete', 'Hoàn thành hợp đồng'), `<div style="text-align:center;padding:10px 0 20px"><div class="bigstamp">SIGNED OFF</div><h1 style="margin-top:22px">${esc(c.name)}</h1><div style="font-size:34px;color:var(--accent)">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div></div>
        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${[[tt('Committee answers', 'Câu trả lời tại họp'), `${M.right}/5`], [tt('Task accuracy', 'Độ chính xác công việc'), `${acc}%`], [tt('Client satisfaction', 'Hài lòng của khách hàng'), e.sat], [tt('Bonus', 'Thưởng'), money(bonus)]].map(x => `<div class="card"><div class="tiny muted">${x[0]}</div><div class="num" style="font-size:28px;font-weight:700">${x[1]}</div></div>`).join('')}</div>
        <section class="impact full ${tier.id === 'good' || tier.id === 'ok' ? 'good' : ''}"><div class="imtop"><div>${Impact.scene(hp, c.color, c.short)}</div><div><div class="small muted">${tt('One year later', 'Một năm sau')}</div><h2 style="margin:2px 0 8px">${esc(c.short)}: ${t(tier.name)}</h2><p>${t(tier.year)}</p><div class="row" style="gap:6px"><span class="chip">${!bz.issues.length ? tt('No errors in the file', 'Hồ sơ không có lỗi') : tt(`${bz.issues.filter(x => x.fixed).length} of ${bz.issues.length} errors corrected`, `Đã sửa ${bz.issues.filter(x => x.fixed).length}/${bz.issues.length} lỗi`)}</span>${Impact.paid(bz) ? `<span class="chip bad">${tt(`Fines and losses ${cashShort(Impact.paid(bz))}`, `Phạt và thiệt hại ${cashShort(Impact.paid(bz))}`)}</span>` : ''}${tier.bonus ? `<span class="chip ${tier.bonus > 0 ? 'ok' : 'bad'}">${tt('Bonus', 'Thưởng')} ${tier.bonus > 0 ? '+' : '−'}${Math.abs(tier.bonus * 100)}%</span>` : ''}${first && tier.rep ? `<span class="chip ${tier.rep > 0 ? 'ok' : 'bad'}">${tt('Reputation', 'Uy tín')} ${tier.rep > 0 ? '+' : '−'}${Math.abs(tier.rep)}</span>` : ''}</div></div></div></section>
        <div class="reply" style="margin-top:18px">${avatar(P.mai.av, 44)}<div><b>${tt(`Performance review: ${rating[0]}`, `Đánh giá hiệu suất: ${rating[1]}`)}</b><div class="small">${acc >= 85 ? tt('Excellent technical work. The client asked for you by name next year.', 'Công việc chuyên môn xuất sắc. Khách hàng muốn bạn tiếp tục năm sau.') : acc >= 65 ? tt('Solid work. Use your review notes to close the gaps.', 'Làm tốt. Dùng ghi chú rà soát để lấp các lỗ hổng.') : tt('We got there, but your review notes need attention before the next client.', 'Cuối cùng cũng xong, nhưng em cần xem lại ghi chú rà soát trước khách hàng tiếp theo.')}</div></div></div>
        <div class="row" style="margin-top:16px"><button class="btn acc" data-a="go" data-s="clients">${tt('Client portfolio', 'Danh mục khách hàng')}</button><button class="btn ghost" data-a="go" data-s="notes">${tt('Review notes', 'Ghi chú rà soát')}</button></div>`);
    } else {
      e.meet = (e.meet || 0) + 1; e.sat = Math.max(0, e.sat - 8); SFX.bad(); leaveMeeting();
      $('#view').innerHTML = winHTML(tt('Meeting closed', 'Cuộc họp kết thúc'), `<div style="text-align:center;padding:10px 0 20px"><div class="bigstamp" style="border-color:var(--bad);color:var(--bad)">NOT YET</div><h2 style="margin-top:20px">${tt(`${M.right}/5 answers right — the committee wants more work.`, `Đúng ${M.right}/5 câu — ủy ban yêu cầu làm thêm.`)}</h2></div>
        <div class="reply">${avatar(P.hale.av, 44, 'neutral')}<div>${tt("We'll reconvene tomorrow. Read the board pack again and check your review notes tonight.", 'Ngày mai chúng ta họp lại. Tối nay hãy đọc lại tài liệu họp và xem ghi chú rà soát.')}</div></div>
        <div class="row" style="margin-top:16px"><button class="btn acc" data-a="endDay">${tt('End the day', 'Kết thúc ngày')}</button><button class="btn ghost" data-a="go" data-s="notes">${tt('Review notes', 'Ghi chú rà soát')}</button></div>`);
    }
    M = null; save(); checkAch(); refreshBar();
  }

  /* ----- Handbook ----- */
  V.book = function () {
    const ready = G.clients.filter(c => c.ready);
    $('#view').innerHTML = winHTML(tt('Technical handbook', 'Sổ tay kỹ thuật'), `<p class="small muted" style="margin-top:0">${tt('Short notes on the key rules. Cards open as you answer questions on each topic.', 'Ghi chú ngắn về các quy tắc chính. Thẻ được mở khi bạn trả lời câu hỏi của từng chủ đề.')} ${availCards().filter(cardOpen).length}/${availCards().length}</p>
      ${ready.map(c => `<div class="row" style="margin:18px 0 10px">${logo(c, 30)}<h3 style="margin:0">${t(c.part)}</h3></div><div class="grid">${FR.cards.filter(k => c.topics.includes(k.topic)).map(cardHTML).join('')}</div>`).join('')}`);
    availCards().forEach(k => { if (cardOpen(k)) S.cardsSeen[k.id] = 1; }); checkAch(); save();
  };

  /* ----- Review notes (spaced repetition) ----- */
  const BOX_DAYS = [0, 0, 1, 3, 7, 14];
  const rawOf = it => (it.ref ? FR.itemById(it.ref) : it.raw); /* numbered questions are saved by number only */
  const dueKeys = () => Object.keys(S.review).filter(k => S.review[k].due <= Date.now());
  let R = null;
  V.notes = function () {
    if (R) return reviewQ();
    const keys = Object.keys(S.review), due = dueKeys(), boxes = [1, 2, 3, 4, 5].map(b => keys.filter(k => S.review[k].box === b).length);
    $('#view').innerHTML = winHTML(tt('Review notes', 'Ghi chú rà soát'), `<p style="margin-top:0">${tt('Every answer you get wrong becomes a review note. Clear a note and it comes back later (1, 3, 7, then 14 days). Miss it and it goes back to the start.', 'Mỗi câu trả lời sai trở thành một ghi chú rà soát. Làm đúng thì ghi chú quay lại sau (1, 3, 7 rồi 14 ngày). Làm sai thì quay về từ đầu.')}</p>
      <div class="row">${boxes.map((n, i) => `<span class="chip">${tt(`Stage ${i + 1}`, `Mức ${i + 1}`)}: ${n}</span>`).join('')}</div>
      <p><b>${due.length}</b> ${tt('due now', 'đến hạn')} · ${keys.length} ${tt('in total', 'tổng cộng')}</p>
      <button class="btn acc" data-a="startReview" ${due.length ? '' : 'disabled'}>${tt(`Clear ${Math.min(10, due.length)} notes`, `Xử lý ${Math.min(10, due.length)} ghi chú`)}</button>`);
  };
  function reviewQ() {
    if (R.i >= R.keys.length) {
      const r = R; R = null;
      $('#view').innerHTML = winHTML(tt('Review notes', 'Ghi chú rà soát'), `<h2>${r.c}/${r.keys.length} ${tt('cleared', 'đã xử lý')}</h2><button class="btn" data-a="go" data-s="notes">${tt('Back', 'Quay lại')}</button>`);
      return;
    }
    const key = R.keys[R.i], item = S.review[key];
    if (!item) { R.i++; return reviewQ(); }
    const raw = rawOf(item), inst = FR.instantiate(raw, {});
    $('#view').innerHTML = winHTML(tt(`Review note ${R.i + 1} of ${R.keys.length}`, `Ghi chú ${R.i + 1}/${R.keys.length}`), `<div class="qbox">${qMeta(inst)}<div class="qt">${t(inst.q)}</div>${answerHTML(inst)}</div>${toolsHTML(inst, tt('Submit', 'Nộp'))}`, `<span class="chip">${tt(`Stage ${item.box}`, `Mức ${item.box}`)}</span>`);
    newA(raw, inst, 'review', ok => {
      const it = S.review[key];
      if (!ok) { Object.keys(S.review).filter(k => k !== key && (S.review[k].ref || S.review[k].raw.id) === raw.id && Date.now() - S.review[k].added < 2000).forEach(k => delete S.review[k]); it.box = 1; it.due = Date.now(); }
      else { R.c++; it.box++; addXP(5); if (it.box > 5) delete S.review[key]; else it.due = Date.now() + BOX_DAYS[it.box] * 864e5; }
      S.cnt.reviewed++; R.i++; save(); checkAch(); refreshBar();
      $('#fb').innerHTML = reviewerReply(inst, ok);
      document.querySelector('.tools').innerHTML = `<button class="btn" id="nextBtn" data-a="reviewNext">${tt('Next', 'Tiếp')} →</button>`;
    });
  }

  /* ----- Training ----- */
  let PR = null, Z = null;
  V.train = function () {
    if (X) return openExam();
    if (LQ) return longQ();
    if (PR) return practiceQ();
    if (Z) return blitzQ();
    if (CP) return chapterPage();
    $('#view').innerHTML = winHTML(tt('Training centre', 'Trung tâm đào tạo'), `<div class="grid">
      ${chaptersCard()}
      <div class="card"><h3>${tt('Warm-up', 'Khởi động')}</h3><p class="small">${tt('Five quick questions on the rules behind your current client. The first one each day pays $5 per right answer.', 'Năm câu nhanh về lý thuyết liên quan đến khách hàng hiện tại. Lần đầu mỗi ngày được $5 cho mỗi câu đúng.')}</p><button class="btn acc" data-a="warmup">${tt('Start the warm-up', 'Bắt đầu khởi động')}</button></div>
      <div class="card"><h3>${tt('Hands-on drills', 'Thực hành')}</h3><p class="small">${tt('Five tasks of one kind, any topic, new figures every time.', 'Năm bài cùng một dạng, đủ chủ đề, số liệu mới mỗi lần.')}</p><div class="drills">${[['match', 'Check documents', 'Đối chiếu chứng từ'], ['drag', 'Build entries', 'Lập bút toán'], ['persuade', 'Win over a client', 'Thuyết phục khách']].map(x => `<button class="btn ghost sm" data-a="drill" data-k="${x[0]}">${tt(x[1], x[2])}</button>`).join('')}</div></div>
      ${builderCard()}
      ${longCard()}
      <div class="card"><h3>${tt('Mixed practice', 'Luyện trộn chương')}</h3><p class="small">${tt('Mix several chapters and work at your own pace. No clock, no client.', 'Trộn nhiều chương và làm theo tốc độ của bạn. Không giới hạn thời gian, không có khách hàng.')}</p>
        <div class="tplist">${SYLL.map(p => `<div class="tphead"><b>${tt(`Part ${p.id}`, `Phần ${p.id}`)}</b><button class="btn ghost sm" data-a="partPick" data-p="${p.id}">${tt('Only this part', 'Chỉ phần này')}</button></div>${partTopics(p.id).map(id => `<label class="tpl small"><input type="checkbox" class="tp" value="${id}" checked> <span>${t(topicName(id))} <span class="muted tiny">${esc(FR.topics[id].std)}</span></span></label>`).join('')}`).join('')}</div>
        <div class="row" style="margin-top:10px"><select id="pn" style="padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--panel);min-height:44px"><option value="5">5</option><option value="10" selected>10</option><option value="20">20</option></select><button class="btn acc" data-a="startPractice">${tt('Start', 'Bắt đầu')}</button></div></div>
      <div class="card"><h3>${tt('Coffee-break challenge', 'Thử thách giờ giải lao')}</h3><p class="small">${tt('90 seconds. Each right answer scores a point and adds 3 seconds. A wrong answer costs 5 seconds.', '90 giây. Mỗi câu đúng được 1 điểm và thêm 3 giây. Câu sai mất 5 giây.')}</p><p class="small">${tt(`Best: <b>${S.best.blitz}</b>`, `Kỷ lục: ${S.best.blitz}`)}</p><button class="btn" data-a="startBlitz">${tt('Start the clock', 'Bắt đầu tính giờ')}</button></div>
      ${examCard()}</div>`);
  };
  /* ----- Practice by part and chapter: Section A, B and C for each one ----- */
  let CP = null;
  const SYLL = [
    { id: 'A', en: 'Conceptual and regulatory framework', vi: 'Khuôn khổ khái niệm và pháp lý' }, { id: 'B', en: 'Accounting for transactions', vi: 'Hạch toán giao dịch' },
    { id: 'C', en: 'Analysing and interpreting accounts', vi: 'Phân tích và diễn giải BCTC' }, { id: 'D', en: 'Preparing financial statements', vi: 'Lập báo cáo tài chính' }];
  const partTopics = p => FR.topicOrder.filter(id => id[0] === p);
  const chapStat = ids => {
    const all = ids.flatMap(FR.itemOrder), done = all.filter(q => S.chap[q] != null), right = done.filter(q => S.chap[q]);
    return { all, n: all.length, done: done.length, right: right.length, wrong: done.filter(q => !S.chap[q]), pct: done.length ? Math.round(right.length / done.length * 100) : 0 };
  };
  const chapCases = id => FR.gen.casesFor([id]);
  const progLine = s => `<div class="meter ok" role="img" aria-label="${s.done} of ${s.n}"><div style="width:${s.done / s.n * 100}%"></div></div><div class="tiny muted">${s.done ? tt(`${s.done} of ${s.n} done · ${s.pct}% right`, `Đã làm ${s.done}/${s.n} · đúng ${s.pct}%`) : tt(`${s.n} questions, none done yet`, `${s.n} câu, chưa làm câu nào`)}</div>`;
  function chaptersCard() {
    const s = chapStat(FR.topicOrder);
    return `<div class="card wide" id="chapters"><h3>${tt('Practice by chapter', 'Bài tập theo chương')}</h3>
      <p class="small">${tt(`Choose a part, then a chapter. Each chapter has numbered Section A questions, Section B cases and, where they fit, Section C long questions.`, 'Chọn phần, rồi chọn chương. Mỗi chương có câu Section A đánh số, tình huống Section B và câu dài Section C nếu phù hợp.')}</p>
      ${progLine(s)}
      <div class="presets">${SYLL.map(p => { const x = chapStat(partTopics(p.id)); return `<button class="preset" data-a="chapPart" data-p="${p.id}"><b>${tt(`Part ${p.id}`, `Phần ${p.id}`)}</b><span class="small">${t(p)}</span><span class="tiny muted">${tt(`${partTopics(p.id).length} chapters · ${x.done}/${x.n} done`, `${partTopics(p.id).length} chương · đã làm ${x.done}/${x.n}`)}</span></button>`; }).join('')}</div></div>`;
  }
  function chapterPage() {
    if (CP.id) return chapterOne(CP.id);
    const p = SYLL.find(x => x.id === CP.p);
    $('#view').innerHTML = winHTML(tt('Practice by chapter', 'Bài tập theo chương'), `
      <div class="parttabs" role="group" aria-label="Part">${SYLL.map(x => `<button class="btn ${x.id === p.id ? 'acc' : 'ghost'}" aria-pressed="${x.id === p.id}" data-a="chapPart" data-p="${x.id}">${tt(`Part ${x.id}`, `Phần ${x.id}`)}</button>`).join('')}</div>
      <h2 class="parth">${t(p)}</h2>
      <div class="chaplist">${partTopics(p.id).map(id => { const s = chapStat([id]); return `<button class="chaprow" data-a="chapOpen" data-t="${id}"><span class="chapno">${id}</span><span class="grow"><b>${t(topicName(id))}</b><span class="tiny muted std">${esc(FR.topics[id].std)}</span>${progLine(s)}</span></button>`; }).join('')}</div>`, `<button class="btn ghost sm" data-a="chapClose">${tt('Training', 'Đào tạo')}</button>`);
  }
  function chapterOne(id) {
    const s = chapStat([id]), cases = chapCases(id), longs = FR.gen.longFor([id]), left = s.n - s.done, order = FR.topicOrder, at = order.indexOf(id), near = [order[at - 1], order[at + 1]];
    const cards = FR.cards.some(k => k.topic === id && cardOpen(k));
    $('#view').innerHTML = winHTML(tt(`Chapter ${id}`, `Chương ${id}`), `
      <h2 class="parth">${t(topicName(id))}</h2><p class="small muted">${esc(FR.topics[id].std)}</p>${progLine(s)}
      <section class="card chapsec"><h3>${tt('Section A · Single questions', 'Section A · Câu đơn')}</h3>
        <div class="row"><button class="btn acc" id="chapNext" data-a="chapNext" data-t="${id}">${left ? tt(`Next ${Math.min(10, left)} questions`, `Làm ${Math.min(10, left)} câu tiếp theo`) : tt('10 questions again', 'Làm lại 10 câu')}</button>
          ${left > 10 ? `<button class="btn" id="chapNext25" data-a="chapNext" data-n="25" data-t="${id}">${tt(`Next ${Math.min(25, left)}`, `Làm ${Math.min(25, left)} câu`)}</button>` : ''}
          ${s.wrong.length ? `<button class="btn" id="chapWrong" data-a="chapWrong" data-t="${id}">${tt(`Redo wrong ones (${s.wrong.length})`, `Làm lại câu sai (${s.wrong.length})`)}</button>` : ''}
          ${cards ? `<button class="btn ghost" data-a="topicCards" data-t="${id}">${tt('Handbook', 'Sổ tay')}</button>` : ''}</div>
        <p class="tiny muted">${tt('These mix every group below. Or open a group and tap a number to do that question.', 'Các câu này trộn đều các nhóm bên dưới. Hoặc mở một nhóm rồi bấm số để làm đúng câu đó.')}</p>
        ${FR.itemGroups(id).map((g, n) => { const key = id + n, open = CP.open && CP.open[key], done = g.ids.filter(q => S.chap[q] != null).length; return `<div class="qgroup"><button class="qghead" data-a="chapGroup" data-k="${key}" aria-expanded="${!!open}"><span class="grow">${t(g.name)}</span><span class="tiny muted num">${done}/${g.ids.length}</span><span class="qgar" aria-hidden="true">${open ? '▾' : '▸'}</span></button>${open ? `<div class="qnums">${g.ids.map((q, i) => { const r = S.chap[q]; return `<button class="${r == null ? '' : r ? 'ok' : 'bad'}" data-a="chapQ" data-q="${q}" aria-label="Question ${i + 1}, ${r == null ? 'not done' : r ? 'right' : 'wrong'}">${i + 1}${r == null ? '' : `<i>${r ? '✓' : '✗'}</i>`}</button>`; }).join('')}</div>` : ''}</div>`; }).join('')}</section>
      <section class="card chapsec"><h3>${tt('Section B · Cases', 'Section B · Tình huống')}</h3>
        ${cases.map(c => `<div class="row lrow"><div class="grow">${t(FR.makeCase(c).title)}<div class="tiny muted">${tt('5 questions', '5 câu hỏi')}${S.chapB[c] != null ? ` · ${tt(`best ${S.chapB[c]}/5`, `cao nhất ${S.chapB[c]}/5`)}` : ''}</div></div><button class="btn sm" data-a="chapCase" data-c="${c}">${tt('Start', 'Làm')}</button></div>`).join('')}</section>
      <section class="card chapsec"><h3>${tt('Section C · Long questions', 'Section C · Câu dài')}</h3>
        ${longs.length ? longs.map(l => longRow(longDef(l))).join('') : `<p class="small">${tt('No long question covers this chapter yet. Sections A and B do.', 'Chưa có câu dài cho chương này. Hãy luyện Section A và B.')}</p>`}</section>
      <div class="row chapnear">${near.map((x, i) => (x ? `<button class="btn ghost" data-a="chapOpen" data-t="${x}">${i ? `${x} →` : `← ${x}`}</button>` : '')).join('')}</div>`, `<button class="btn ghost sm" data-a="chapPart" data-p="${id[0]}">${tt(`Part ${id[0]}`, `Phần ${id[0]}`)}</button>`);
  }
  function chapRun(id, ids) { PR = { qs: ids.map(FR.itemById), i: 0, c: 0, ch: id }; render(); topOf(); }
  const topOf = () => { const v = $('#view'); if (v) v.scrollTop = 0; };
  function chapNext(id, n = 10) {
    const s = chapStat([id]), fresh = s.all.filter(q => S.chap[q] == null);
    chapRun(id, (fresh.length ? fresh : U.shuffle(s.wrong).concat(U.shuffle(s.all.filter(q => S.chap[q])))).slice(0, n));
  }
  function chapCase(c) {
    const k = FR.makeCase(c);
    PR = { qs: k.qs, i: 0, c: 0, ch: FR.cases[c].topic, kase: { id: c, title: k.title, scenario: k.scenario } }; render(); topOf();
  }
  /* ----- Section C: long questions on a working sheet ----- */
  let LQ = null;
  const longDef = id => FR.long.find(x => x.id === id);
  const LSETS = Array.from({ length: FR.LONG_SETS }, (_, i) => i + 1), longDone = d => LSETS.filter(n => S.longSet[d.id + '-' + n] != null).length;
  let longOpen = 'single';
  /* one long question: five numbered sets of figures, or fresh figures */
  function longRow(d) {
    const best = S.longBest[d.id];
    return `<div class="longrow"><div>${t(d.name)}<div class="tiny muted">${tt(`${longDone(d)} of ${LSETS.length} sets done`, `Đã làm ${longDone(d)}/${LSETS.length} bộ số`)}${best != null ? ` · ${tt(`best ${best}/20`, `cao nhất ${best}/20`)}` : ''}</div></div>
      <div class="lsets">${LSETS.map(n => { const r = S.longSet[d.id + '-' + n]; return `<button class="${r == null ? '' : r >= 10 ? 'ok' : 'bad'}" data-a="longStart" data-id="${d.id}" data-n="${n}" aria-label="Set ${n}, ${r == null ? 'not done' : r + ' out of 20'}">${n}<i>${r == null ? '' : r + '/20'}</i></button>`; }).join('')}<button class="fresh" data-a="longStart" data-id="${d.id}">${tt('New figures', 'Số mới')}</button></div></div>`;
  }
  function longCard() {
    const saved = S.lq && !S.lq.done, total = FR.long.length * LSETS.length, done = FR.long.reduce((a, d) => a + longDone(d), 0);
    return `<div class="card wide"><h3>${tt('Section C · Long questions', 'Section C · Câu dài')}</h3>
      <p class="small">${tt(`${FR.long.length} questions of 20 marks, each with ${LSETS.length} numbered sets of figures. Marked line by line with workings. You have done ${done} of ${total}.`, `${FR.long.length} đề 20 điểm, mỗi đề có ${LSETS.length} bộ số đánh số sẵn. Chấm từng dòng và giải thích cách tính. Bạn đã làm ${done}/${total}.`)}</p>
      ${saved ? `<p><button class="btn acc" id="longResume" data-a="longResume">${tt('Continue your unfinished answer', 'Làm tiếp bài đang dở')}</button></p>` : ''}
      ${FR.LONG_GROUPS.map(([k, name]) => { const ds = FR.long.filter(d => d.group === k), open = longOpen === k; return `<div class="qgroup"><button class="qghead" data-a="longGroup" data-k="${k}" aria-expanded="${open}"><span class="grow">${t(name)}</span><span class="tiny muted num">${ds.reduce((a, d) => a + longDone(d), 0)}/${ds.length * LSETS.length}</span><span class="qgar" aria-hidden="true">${open ? '▾' : '▸'}</span></button>${open ? `<div class="lbody">${ds.map(longRow).join('')}</div>` : ''}</div>`; }).join('')}</div>`;
  }
  function longStart(id, set) {
    const go_ = () => { closeModal(); LQ = S.lq = { q: FR.makeLong(id, set), typed: {}, cells: null, done: false }; save(); render(); };
    if (S.lq && !S.lq.done && (Object.keys(S.lq.typed).length || Object.keys(S.lq.cells || {}).length)) {
      modalCb.longStart = go_;
      modal(`<p>${tt('Start a new question? Your unfinished answer will be discarded.', 'Bắt đầu câu mới? Bài đang làm dở sẽ bị xóa.')}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Keep it', 'Giữ lại')}</button><button class="btn acc" data-a="longDiscard">${tt('Start new', 'Làm câu mới')}</button></div>`);
    } else go_();
  }
  const num = (v, dp) => (dp ? U.fmt(v, dp) : U.fmt(Math.round(v)));
  const cellText = x => (x && typeof x === 'object' ? t(x) : typeof x === 'number' ? U.fmt(x) : esc(String(x)));
  function docHTML(d) {
    if (d.k === 'text') return `<p>${t(d.x)}</p>`;
    if (d.k === 'list') return `<ol class="notes">${d.items.map(i => `<li>${t(i)}</li>`).join('')}</ol>`;
    return `<table class="fs"><thead><tr>${d.head.map((h, i) => `<th${i ? ' class="n"' : ''}>${cellText(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${cellText(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  /* mark = result of FR.markLong, or null while answering */
  function longHTML(q, typed, mark) {
    const { v, filled } = FR.longValues(q, typed);
    const cell = c => {
      if (c.given != null) return `<td class="n given">${U.fmt(c.given)}</td>`;
      if (c.add) return `<td class="n tot" data-tot="${c.id}">${filled[c.id] ? num(v[c.id]) : '—'}</td>`;
      const r = mark && mark.res[c.id], val = typed[c.id] != null ? typed[c.id] : '';
      return `<td class="n"><div class="cin"><input value="${esc(String(val))}" aria-label="${c.id}" disabled class="${r ? (r.ok ? 'ok' : 'bad') : ''}"></div></td>`;
    };
    const parts = q.parts.map(p => {
      if (p.k === 'sheet') {
        const n = p.cols.length + 1;
        return `<h3>${t(p.title)}</h3><table class="ws"><thead><tr><th></th>${p.cols.map(c => `<th class="n">${esc(c)}</th>`).join('')}</tr></thead><tbody>${p.rows.map(r => {
          if (r.h) return `<tr class="head"><td colspan="${n}">${t(r.h)}</td></tr>`;
          const inputs = r.c.filter(c => c.ans != null), marks = inputs.reduce((a, c) => a + c.marks, 0);
          let row = `<tr${r.bold ? ' class="b"' : ''}><td>${marks ? `<span class="mk">${marks}</span>` : ''}${t(r.label)}</td>${r.c.map(cell).join('')}</tr>`;
          if (mark && inputs.length) {
            const ok = inputs.every(c => mark.res[c.id].ok), own = inputs.some(c => mark.res[c.id].own), work = inputs.map(c => c.work).find(Boolean);
            row += `<tr class="why ${ok ? 'ok' : 'bad'}"><td colspan="${n}">${ok ? '✓' : '✗'} <b>${inputs.map(c => num(c.ans, c.dp)).join(' · ')}</b>${own ? ` <span class="chip">${tt('method marks: your earlier figure carried through', 'được điểm phương pháp theo số bạn tính trước đó')}</span>` : ''}${work ? `<div>${t(work)}</div>` : ''}</td></tr>`;
          }
          return row;
        }).join('')}</tbody></table>`;
      }
      if (p.k === 'choice') {
        return `<div class="qbox lc"><div class="qt">${t(p.q)} <span class="mk">${p.marks}</span></div><div class="opts">${p.opts.map((o, i) => {
          const chosen = typed[p.id] === i, cls = mark ? (i === p.ans ? 'ok' : chosen ? 'bad' : '') : chosen ? 'sel' : '';
          return `<button class="opt ${cls}" aria-pressed="${chosen}" disabled><span class="k">${String.fromCharCode(65 + i)}</span><span>${t(o)}</span></button>`;
        }).join('')}</div></div>`;
      }
      return `<div class="qbox lc"><div class="qt">${t(p.q)}</div><textarea rows="6" disabled aria-label="Written answer">${esc(typed[p.id] || '')}</textarea>${mark ? `<h4>${tt('Marking guide: tick what you covered', 'Gợi ý chấm: tự đánh dấu ý bạn đã viết')}</h4>${p.guide.map(g => `<label class="row small guide"><input type="checkbox"> <span class="grow">${t(g)}</span></label>`).join('')}` : ''}</div>`;
    }).join('');
    return `<details class="doc scen"><summary><b>${t(q.title)}</b></summary>${q.docs.map(docHTML).join('')}</details>${parts}`;
  }
  let lqItem = null;
  function longQ() {
    A = null;
    if (!LQ.done) {
      $('#view').innerHTML = '';
      delete LQ.item;
      if (!lqItem || lqItem.typed !== LQ.typed) lqItem = { long: true, sec: 'C', q: LQ.q, typed: LQ.typed, cells: LQ.cells, fmt: LQ.fmt || {}, book: LQ.book || {} };
      const it = lqItem;
      return CBE.open({ practice: true, title: LQ.q.set ? tt(`Section C practice · set ${LQ.q.set}`, `Luyện Section C · bộ số ${LQ.q.set}`) : tt('Section C practice', 'Luyện Section C'), code: '', items: [it], i: 0, end: 0, scratch: LQ.scratch,
        onChange: () => { LQ.cells = it.cells; LQ.fmt = it.fmt; LQ.book = it.book; save(); }, onScratch: v => { LQ.scratch = v; save(); }, onMove: () => {},
        onExit: () => { LQ = null; CBE.close(); render(); }, onDiscard: () => {}, onFinish: longSubmit });
    }
    CBE.close();
    const q = LQ.q, mark = FR.markLong(q, LQ.typed), next = LSETS.find(n => S.longSet[q.id + '-' + n] == null);
    $('#view').innerHTML = winHTML(tt('Section C · marked', 'Section C · đã chấm'), `
      <div class="score"><div class="bigstamp" ${mark.score >= 10 ? '' : 'style="border-color:var(--bad);color:var(--bad)"'}>${mark.score}/20</div></div>
      ${longHTML(q, LQ.typed, mark)}
      <div class="tools">${next ? `<button class="btn acc" data-a="longStart" data-id="${q.id}" data-n="${next}">${tt(`Do set ${next}`, `Làm bộ số ${next}`)}</button>` : ''}${q.set ? `<button class="btn" data-a="longStart" data-id="${q.id}" data-n="${q.set}">${tt(`Redo set ${q.set}`, `Làm lại bộ số ${q.set}`)}</button>` : ''}<button class="btn ${next ? '' : 'acc'}" data-a="longStart" data-id="${q.id}">${tt('New figures', 'Số mới')}</button><button class="btn ghost" data-a="longClose">${tt('Back to training', 'Quay lại đào tạo')}</button></div>`);
  }
  function longSubmit() {
    if (!LQ || LQ.done) return;
    LQ.done = true; lqItem = null; CBE.close();
    const { score } = FR.markLong(LQ.q, LQ.typed);
    /* a numbered set has fixed figures, so a repeat only pays for the marks gained */
    const q = LQ.q, key = q.set && q.id + '-' + q.set, gained = Math.max(0, score - ((key && S.longSet[key]) || 0));
    if (key) S.longSet[key] = Math.max(S.longSet[key] || 0, score);
    S.longBest[q.id] = Math.max(S.longBest[q.id] || 0, score); if (gained) { S.cash += pay(gained * 5); addXP(gained * 5); } save(); refreshBar();
    if (score >= 10) { SFX.win(); if (score >= 16) domConfetti(); } else SFX.bad();
    render(); const v = $('#view'); if (v) v.scrollTop = 0;
  }

  /* ----- Final exam: 15 single questions (Section A) and three cases of five (Section B) ----- */
  let X = null;
  const signedOff = () => G.clients.filter(c => S.eng[c.id] && S.eng[c.id].stars).length;
  function examCard() {
    const n = signedOff(), open = n === G.clients.length;
    return `<div class="card" style="${open ? '' : 'opacity:.65'}"><h3>${tt('Final exam', 'Kỳ thi cuối')}</h3>
      <p class="small">${tt('A full mock in the FR format: Section A (15 questions), Section B (3 cases of 5) and Section C (two 20-mark questions). 3 hours, pass mark 50 out of 100. Your result decides your ending.', 'Đề thi thử đủ cấu trúc FR: Section A (15 câu), Section B (3 tình huống, mỗi tình huống 5 câu) và Section C (2 câu 20 điểm). 3 giờ, đạt từ 50/100. Kết quả quyết định kết cục của bạn.')}</p>
      ${S.best.exam100 != null ? `<p class="small">${tt(`Best score: <b>${S.best.exam100}/100</b>`, `Điểm cao nhất: ${S.best.exam100}/100`)}</p>` : ''}
      ${open ? `<button class="btn acc" id="examStart" data-a="startExam">${tt('Enter the exam hall', 'Vào phòng thi')}</button>` : `<span class="chip">${tt(`Locked · ${n}/${G.clients.length} clients signed off`, `Đang khóa · đã ký ${n}/${G.clients.length} khách hàng`)}</span>`}</div>`;
  }
  /* ----- Paper builder: tests and exams generated on demand ----- */
  let custom = false;
  function builderCard() {
    const P_ = FR.gen.presets, parts = FR.gen.groups;
    return `<div class="card wide"><h3>${tt('Paper builder', 'Tạo đề tự động')}</h3>
      <p class="small">${tt('Generate a test or an exam. No answers are shown until you finish. Each paper has a code, so you can take the same one again.', 'Tự sinh đề kiểm tra hoặc đề thi. Chỉ xem đáp án sau khi làm xong. Mỗi đề có một mã để làm lại đúng đề đó.')}</p>
      ${S.exam && !X ? `<div class="resume"><div class="grow">${tt('You have an unfinished paper.', 'Bạn còn một đề đang làm dở.')}<div class="tiny muted mono">${esc(S.exam.code || '')}</div></div><button class="btn acc" id="examResume" data-a="examResume">${tt('Continue', 'Làm tiếp')}</button><button class="btn ghost sm" data-a="examDrop">${tt('Discard', 'Bỏ')}</button></div>` : ''}
      <div class="presets">${P_.map(p => `<button class="preset" data-a="preset" data-id="${p.id}"><b>${t(p.name)}</b><span class="tiny muted">${t(p.note)}</span></button>`).join('')}</div>
      <details class="custom" ${custom ? 'open' : ''}><summary data-a="toggleCustom">${tt('Build your own', 'Tự chọn cấu hình')}</summary>
        <div class="checks">${parts.map(g => `<label class="tpl small"><input type="checkbox" class="gp" value="${g.id}" checked> <span>${t(g.name)}</span></label>`).join('')}</div>
        <div class="nums">
          <label>${tt('Section A questions', 'Số câu Section A')}<input type="number" id="gA" value="10" min="0" max="60" inputmode="numeric"></label>
          <label>${tt('Section B cases (0–10)', 'Số tình huống B (0–10)')}<input type="number" id="gB" value="1" min="0" max="10" inputmode="numeric"></label>
          <label>${tt('Section C questions (0–4)', 'Số câu C (0–4)')}<input type="number" id="gC" value="0" min="0" max="4" inputmode="numeric"></label>
        </div>
        <label class="tpl small"><input type="checkbox" id="gT" checked> <span>${tt('Timed (1.8 minutes per mark)', 'Tính giờ (1.8 phút mỗi điểm)')}</span></label>
        <button class="btn acc" id="genPaper" data-a="genPaper">${tt('Generate paper', 'Tạo đề')}</button></details>
      <div class="row genrow"><input id="gCode" placeholder="FR-…" aria-label="Paper code" autocomplete="off"><button class="btn" data-a="openCode">${tt('Open a paper code', 'Mở mã đề')}</button></div>
      ${S.papers.length ? `<h4>${tt('Recent papers', 'Đề đã làm')}</h4>${S.papers.slice(-5).reverse().map(p => `<div class="row lrow"><div class="grow small"><b>${p.score}/${p.max}</b> · ${Math.round(p.score / p.max * 100)}%<div class="tiny muted mono">${esc(p.code)}</div></div><button class="btn sm ghost" data-a="retake" data-code="${esc(p.code)}">${tt('Retake', 'Làm lại')}</button></div>`).join('')}` : ''}</div>`;
  }
  function genPaper(spec, seed) {
    const paper = FR.gen.paper(spec, seed);
    if (!paper) return toast(tt('Choose at least one part and one question.', 'Chọn ít nhất một phần và một câu.'));
    begin('paper', paper);
  }
  function genCustom() {
    const ids = [...document.querySelectorAll('.gp:checked')].map(x => x.value);
    const topics = FR.gen.groups.filter(g => ids.includes(g.id)).flatMap(g => g.topics);
    genPaper({ topics, a: $('#gA').value, b: $('#gB').value, c: $('#gC').value, timed: $('#gT').checked });
  }
  function openCode(code) {
    const d = FR.gen.decode(code);
    if (!d) return toast(tt('That code is not valid.', 'Mã đề không hợp lệ.'));
    genPaper(d.spec, d.seed);
  }
  /* weakest topics from everything answered so far */
  const weakTopics = ids => ids.filter(id => S.ts[id] && S.ts[id].a).sort((a, b) => S.ts[a].c / S.ts[a].a - S.ts[b].c / S.ts[b].a).slice(0, 4);

  function begin(kind, paper) {
    const go_ = () => {
      closeModal();
      S.exam = { kind, code: paper.code, items: paper.items, i: 0, end: paper.minutes ? Date.now() + paper.minutes * 60000 : 0 };
      save(); X = S.exam; render();
    };
    if (S.exam && !X) {
      modalCb.begin = go_;
      modal(`<p>${tt('Start a new paper? Your unfinished one will be discarded.', 'Bắt đầu đề mới? Đề đang làm dở sẽ bị bỏ.')}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Keep it', 'Giữ lại')}</button><button class="btn acc" data-a="beginNew">${tt('Start new', 'Làm đề mới')}</button></div>`);
    } else go_();
  }
  const isFinal = () => (X.kind || 'final') === 'final';
  function startExam() {
    if (signedOff() < G.clients.length) return;
    begin('final', FR.gen.paper(FR.gen.presets.find(p => p.id === 'mock').spec()));
  }
  function openExam() {
    A = null; $('#view').innerHTML = '';
    X.items.forEach(it => { if (!it.long && !it.inst) it.inst = FR.instantiate(it.raw, {}); });
    X.i = Math.min(X.i, X.items.length - 1);
    CBE.open({ title: isFinal() ? tt('Final exam · practice simulation', 'Kỳ thi cuối · mô phỏng') : tt('Practice exam', 'Đề luyện tập'), code: isFinal() ? '' : X.code,
      items: X.items, i: X.i, end: X.end, scratch: X.scratch,
      onChange: () => save(), onScratch: v => { X.scratch = v; save(); }, onMove: i => { X.i = i; save(); },
      onExit: () => { X = null; CBE.close(); render(); }, onDiscard: () => { X = null; S.exam = null; save(); CBE.close(); render(); }, onFinish: finishExam });
  }
  /* grade one objective item from the answer left in it */
  const gradeItem = (it, old) => {
    if (it.resp === undefined && old) return old.ok;
    return CBE.answered(it) && FR.grade(it.inst, it.resp);
  };
  function finishExam() {
    if (!X) return;
    const done = X, final = isFinal();
    CBE.close();
    /* unanswered questions count as wrong */
    const res = done.items.map((it, i) => {
      if (it.long) return null;
      const inst = it.inst || FR.instantiate(it.raw, {}), ok = gradeItem(Object.assign(it, { inst }), (done.res || [])[i]);
      record(it.raw, ok);
      return { ok, inst, sec: it.sec };
    }).filter(Boolean), longs = done.items.filter(it => it.long).map(it => ({ q: it.q, typed: it.typed, mark: FR.markLong(it.q, it.typed) }));
    const sec = (letter) => {
      if (letter === 'C') return { got: longs.reduce((x, l) => x + l.mark.score, 0), max: longs.length * 20 };
      const list = res.filter(r => r.sec === letter); return { got: list.filter(r => r.ok).length * 2, max: list.length * 2 };
    };
    const secs = ['A', 'B', 'C'].map(k => Object.assign({ k }, sec(k))).filter(x => x.max);
    const score = secs.reduce((x, y) => x + y.got, 0), max = secs.reduce((x, y) => x + y.max, 0), pct = Math.round(score / max * 100), pass = score * 2 >= max;
    X = null; S.exam = null;
    let ending = null;
    if (final) {
      const id = G.computeEnding(S.story, pass); ending = G.endings.find(e => e.id === id);
      S.endings[id] = 1; if (['legend', 'partner', 'pressured'].includes(id)) S.ach.partner = S.ach.partner || Date.now();
      S.best.exam100 = Math.max(S.best.exam100 || 0, score);
    } else {
      S.papers.push({ code: done.code, score, max, at: Date.now() }); if (S.papers.length > 20) S.papers.shift();
    }
    addXP(score * (final ? 5 : 2)); save(); refreshBar();
    if (pass) { SFX.win(); domConfetti(); } else SFX.bad();
    const wrong = res.filter(r => !r.ok);
    /* score by topic for this paper (Section A and B) */
    const by = {}; res.forEach(r => { const k = r.inst.topic; if (!k || !FR.topics[k]) return; by[k] = by[k] || [0, 0]; by[k][1]++; if (r.ok) by[k][0]++; });
    const topicRows = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
    const weak = topicRows.filter(([, v]) => v[0] < v[1]).map(([k]) => k).slice(0, 4);
    $('#view').innerHTML = winHTML(final ? tt('Exam result', 'Kết quả thi') : tt('Paper result', 'Kết quả đề'), `
      <div style="text-align:center;padding:6px 0 16px"><div class="bigstamp" ${pass ? '' : 'style="border-color:var(--bad);color:var(--bad)"'}>${pass ? 'PASS' : 'NOT YET'}</div>
        <div class="num" style="font-size:44px;font-weight:700;margin-top:18px">${score}/${max}</div><div class="small muted">${pct}% · ${secs.map(x => `Section ${x.k} ${x.got}/${x.max}`).join(' · ')}</div>${final ? '' : `<div class="tiny muted mono" style="margin-top:6px">${esc(done.code)}</div>`}</div>
      ${ending ? `<div class="card"><div class="tiny muted">${tt('Your ending', 'Kết cục của bạn')}</div><h2 style="margin:4px 0">${t(ending.name)}</h2><p>${t(ending.text)}</p></div>` : ''}
      ${topicRows.length ? `<h3 style="margin-top:22px">${tt('By topic', 'Theo chủ đề')}</h3>${topicRows.map(([k, v]) => `<div class="row lrow"><span class="grow small">${t(topicName(k))}</span><b class="num ${v[0] < v[1] ? '' : 'muted'}">${v[0]}/${v[1]}</b></div>`).join('')}` : ''}
      ${weak.length && !final ? `<p><button class="btn acc" data-a="weakPaper" data-topics="${weak.join(',')}">${tt('New test on your weak topics', 'Tạo đề mới theo chủ đề còn yếu')}</button></p>` : ''}
      ${wrong.length ? `<h3 style="margin-top:22px">${tt(`Answers to go over (${wrong.length})`, `Các câu cần xem lại (${wrong.length})`)}</h3>${wrong.map(r => `<details class="doc" style="margin-bottom:8px"><summary>${t(topicName(r.inst.topic))}</summary><div style="margin-top:10px">${t(r.inst.q)}</div><div style="margin-top:10px">${reviewerReply(r.inst, false)}</div></details>`).join('')}` : ''}
      ${longs.length ? `<h3 style="margin-top:22px">${tt('Section C marked sheets', 'Bài Section C đã chấm')}</h3>${longs.map(l => `<details class="doc marked"><summary><b>${l.mark.score}/20</b> · ${t(l.q.title)}</summary>${longHTML(l.q, l.typed, l.mark)}</details>`).join('')}` : ''}
      <div class="row" style="margin-top:16px"><button class="btn acc" data-a="go" data-s="train">${tt('Back to training', 'Quay lại đào tạo')}</button>${final ? `<button class="btn ghost" data-a="go" data-s="career">${tt('Career', 'Sự nghiệp')}</button>` : `<button class="btn ghost" data-a="retake" data-code="${esc(done.code)}">${tt('Retake this paper', 'Làm lại đề này')}</button>`}</div>`);
  }

  function practiceQ() {
    if (PR.i >= PR.qs.length) {
      const p = PR, paid = p.warm && S.warm !== S.day ? pay(p.c * 5) : 0; PR = null; if (p.warm) { S.warm = S.day; S.cash += paid; save(); refreshBar(); }
      if (p.kase) { S.chapB[p.kase.id] = Math.max(S.chapB[p.kase.id] || 0, p.c); save(); }
      if (p.ch) {
        const s = chapStat([p.ch]);
        $('#view').innerHTML = winHTML(tt(`Chapter ${p.ch}`, `Chương ${p.ch}`), `<h2>${p.c}/${p.qs.length}</h2>${p.kase ? '' : progLine(s)}<div class="row" style="margin-top:14px">
          ${p.kase ? `<button class="btn acc" data-a="chapCase" data-c="${p.kase.id}">${tt('New figures, try again', 'Số mới, làm lại')}</button>` : s.done < s.n ? `<button class="btn acc" id="chapNext" data-a="chapNext" data-t="${p.ch}">${tt('Next questions', 'Làm tiếp')}</button>` : ''}
          ${s.wrong.length && !p.kase ? `<button class="btn" data-a="chapWrong" data-t="${p.ch}">${tt(`Redo wrong ones (${s.wrong.length})`, `Làm lại câu sai (${s.wrong.length})`)}</button>` : ''}
          <button class="btn ghost" id="chapBack" data-a="chapOpen" data-t="${p.ch}">${tt('Back to the chapter', 'Quay lại chương')}</button></div>`);
        return;
      }
      $('#view').innerHTML = winHTML(p.warm ? tt('Warm-up', 'Khởi động') : tt('Mixed practice', 'Luyện trộn chương'), `<h2>${p.c}/${p.qs.length}</h2>${paid ? `<p><span class="chip ok">+${money(paid)}</span></p>` : ''}<p>${tt('Wrong answers were added to your review notes.', 'Câu sai đã được thêm vào ghi chú rà soát.')}</p><button class="btn" data-a="go" data-s="train">${tt('Back to training', 'Quay lại đào tạo')}</button>`);
      return;
    }
    const raw = PR.qs[PR.i], inst = FR.instantiate(raw, {});
    $('#view').innerHTML = winHTML(PR.warm ? tt(`Warm-up ${PR.i + 1} of ${PR.qs.length}`, `Khởi động ${PR.i + 1}/${PR.qs.length}`) : tt(`${PR.ch ? 'Chapter ' + PR.ch : 'Practice'} · ${PR.i + 1} of ${PR.qs.length}`, `${PR.ch ? 'Chương ' + PR.ch : 'Luyện tập'} · ${PR.i + 1}/${PR.qs.length}`), `${PR.kase ? `<details class="doc kase" open><summary><b>${t(PR.kase.title)}</b></summary><div style="margin-top:10px">${t(PR.kase.scenario)}</div></details>` : ''}<div class="qbox">${qMeta(inst)}<div class="qt">${t(inst.q)}</div>${answerHTML(inst)}</div>${toolsHTML(inst, tt('Submit', 'Nộp'))}`, `<button class="btn ghost sm" data-a="endPractice">${tt('Stop', 'Dừng')}</button>`);
    newA(raw, inst, 'practice', ok => {
      if (ok) { PR.c++; addXP(4); }
      PR.i++; save();
      $('#fb').innerHTML = reviewerReply(inst, ok);
      document.querySelector('.tools').innerHTML = `<button class="btn" id="nextBtn" data-a="practiceNext">${tt('Next', 'Tiếp')} →</button>`;
    });
    if (PR.kase) holdWork((PR.sheets || (PR.sheets = {}))[PR.i] || (PR.sheets[PR.i] = {}), `<h3>${t(PR.kase.title)}</h3><div>${t(PR.kase.scenario)}</div>`);
  }
  let zTimer = null;
  function warmUp() {
    const c = (S.active && client(S.active)) || nextClient() || G.clients[0], q = U.shuffle(c.topics.flatMap(k => FR.topics[k].q).filter(x => x.type === 'mcq' || TK.recall.has(x.id)));
    q.sort((a, b) => TK.recall.has(b.id) - TK.recall.has(a.id)); PR = { qs: q.slice(0, 5), i: 0, c: 0, warm: 1 }; go('train');
  }
  function drill(k) {
    const ids = readyTopics(), used = [], qs = []; for (let i = 0; i < 5; i++) { const q = TK.make(k, ids, used); if (q) { used.push(q.id); qs.push(q); } }
    PR = { qs, i: 0, c: 0 }; render();
  }
  function blitzQ() {
    if (Z.over) return;
    const raw = FR.pool(readyTopics(), 8, { genShare: 0.35 }).find(q => q.type !== 'multi') || FR.pool(readyTopics(), 1, { genShare: 1 })[0], inst = FR.instantiate(raw, { forceMcq: true });
    $('#view').innerHTML = winHTML(tt('Coffee-break challenge', 'Thử thách giờ giải lao'), `<div class="row" style="margin-bottom:8px"><b class="num" style="font-size:26px">${Z.score}</b><span class="muted small">${tt('points', 'điểm')}</span><span class="grow"></span><b class="num" id="zt">${Math.ceil(Z.left)}s</b></div>
      <div class="timerbar"><div id="zbar" style="width:${Z.left / 90 * 100}%"></div></div><div class="qbox">${qMeta(inst)}<div class="qt">${t(inst.q)}</div>${answerHTML(inst)}</div>`);
    newA(raw, inst, 'blitz', ok => {
      if (ok) { Z.score++; Z.left += 3; } else Z.left -= 5;
      setTimeout(() => { if (Z && !Z.over && app === 'train') blitzQ(); }, ok ? 350 : 1100);
    });
  }
  function startBlitz() {
    Z = { score: 0, left: 90, over: false, last: Date.now() };
    clearInterval(zTimer);
    zTimer = setInterval(() => {
      if (!Z || app !== 'train') { clearInterval(zTimer); Z = null; return; }
      const now = Date.now(); Z.left -= (now - Z.last) / 1000; Z.last = now;
      const b = $('#zbar'), l = $('#zt'); if (b) b.style.width = Math.max(0, Z.left / 90 * 100) + '%'; if (l) l.textContent = Math.max(0, Math.ceil(Z.left)) + 's';
      if (Z.left <= 0) {
        clearInterval(zTimer); Z.over = true; const sc = Z.score; Z = null;
        const best = sc > S.best.blitz; if (best) S.best.blitz = sc; if (sc >= 15) unlock('blitz15'); const won = pay(sc * perk('coffee', 'coffee')); S.cash += won; addXP(sc * 3); save(); SFX.win();
        $('#view').innerHTML = winHTML(tt('Time!', 'Hết giờ!'), `<div style="text-align:center"><div class="num" style="font-size:64px;font-weight:700">${sc}</div><p>${best ? tt('New personal best!', 'Kỷ lục mới!') : tt(`Best: ${S.best.blitz}`, `Kỷ lục: ${S.best.blitz}`)} · +${money(won)}</p><button class="btn acc" data-a="startBlitz">${tt('Again', 'Chơi lại')}</button> <button class="btn ghost" data-a="go" data-s="train">${tt('Back', 'Quay lại')}</button></div>`);
      }
    }, 200);
    go('train');
  }

  /* ----- Office shop: what the money is for ----- */
  const O = () => S.office, owns = id => O().own.includes(id), slotOf = id => Object.keys(O().place).find(k => O().place[k] === id);
  const stands = it => ['floor', 'big', 'wall'].includes(it.kind);
  const inUse = it => (stands(it) ? !!slotOf(it.id) : owns(it.id));
  const comfort = () => SHOP.items.reduce((n, it) => n + (inUse(it) ? SHOP.comfort(it) : 0), 0) + UPG.stations.reduce((n, s) => n + UPG.comfort[lvOf(s.id)], 0);
  /* stations go up one level at a time, each at most once a day, with two builders' jobs a day for the whole office */
  const lvOf = id => Math.max(1, Math.min(UPG.MAX, O().st[id] || 1)), perk = (id, k) => UPG.val[k][lvOf(id)];
  const jobKey = () => `${S.day}:${S.active || ''}`, jobs = () => (O().jobs && O().jobs.k === jobKey() ? O().jobs.l : []), jobsLeft = () => Math.max(0, UPG.JOBS - jobs().length);
  function upState(s) {
    const lv = lvOf(s.id), next = lv + 1; if (lv >= UPG.MAX) return { lv, top: true };
    const price = s.price[next], need = UPG.need[next];
    return { lv, next, price, need, locked: levelIdx() + 1 < need, done: jobs().includes(s.id), full: !jobsLeft(), poor: S.cash < price };
  }
  const canUp = s => { const u = upState(s); return !u.top && !u.locked && !u.done && !u.full && !u.poor; };
  const locked = it => levelIdx() + 1 < SHOP.need(it);
  const lvName = n => t(SHOP.levels[n - 1].name);
  /* the green arrows are only on the map while the player is upgrading */
  function syncUps() { World.setUps(upMode ? UPG.stations.filter(canUp).map(s => s.id) : [], id => upModal(id)); }
  const levelIdx = () => { const c = comfort(); let i = 0; SHOP.levels.forEach((l, k) => { if (c >= l.at) i = k; }); return i; };
  /* every payment grows with the office level */
  const pay = n => Math.round(n * (1 + SHOP.levels[levelIdx()].bonus / 100));
  function syncDecor() {
    const st = {}; UPG.stations.forEach(s => { st[s.id] = lvOf(s.id); }); Impact.cut = perk('archive', 'cut'); syncUps();
    World.setDecor({ place: O().place, st, theme: O().theme, dog: owns('dog'), trophies: Object.values(S.eng).filter(e => e.stars).length });
  }
  function levelCheck(before) {
    const now = levelIdx(); if (now === SHOP.levels.length - 1) unlock('dream'); if (now <= before) return;
    const l = SHOP.levels[now]; SFX.win(); World.confetti();
    toast(`<b>${tt(`Office level ${now + 1}: ${l.name.en}`, `Văn phòng cấp ${now + 1}: ${l.name.vi}`)}</b>${tt(`All pay is now ${l.bonus}% higher.`, `Mọi khoản thu nhập tăng ${l.bonus}%.`)}`);
  }
  const CATS = [['up', 'Upgrades', 'Nâng cấp'], ['floor', 'Plants & furniture', 'Cây và nội thất'], ['big', 'Large pieces', 'Đồ lớn'], ['wall', 'On the wall', 'Treo tường'], ['theme', 'Floors & walls', 'Sàn và tường'], ['pet', 'Pets', 'Thú cưng'], ['treat', 'Treats', 'Đãi cả nhóm']];
  const catOf = it => (it.pet ? 'pet' : it.kind);
  const pics = {}, pic = it => pics[it.id] || (pics[it.id] = World.preview(it));
  const PARTS = { audit: 'a-', hall: 'h-', wall: 'w-', cat: 'c-' };
  function shopCard(it) {
    const own = owns(it.id), used = inUse(it), poor = S.cash < it.price, on = it.of && O().theme[it.of] === it.id;
    let act;
    if (it.kind === 'treat') { const had = O()[it.id] === S.day; act = `<button class="btn sm ${had ? 'ghost' : 'acc'}" data-a="shopBuy" data-id="${it.id}" ${had || poor || (it.id === 'pizza' && !S.active) ? 'disabled' : ''}>${had ? tt('Enjoyed today', 'Hôm nay đã đãi') : it.id === 'pizza' && !S.active ? tt('Needs a client', 'Cần có khách hàng') : money(it.price)}</button>`; }
    else if (!own && locked(it)) act = `<span class="lock">${icon('lock')}<span>${tt(`Opens at office level ${SHOP.need(it)}`, `Mở khi văn phòng đạt cấp ${SHOP.need(it)}`)}</span></span>`;
    else if (!own) act = `<button class="btn sm acc" data-a="shopBuy" data-id="${it.id}" ${poor ? 'disabled' : ''}>${tt(`Buy · ${money(it.price)}`, `Mua · ${money(it.price)}`)}</button>`;
    else if (stands(it)) act = used ? `<button class="btn sm ghost" data-a="decoStart" data-id="${it.id}">${tt('Move', 'Di chuyển')}</button><button class="btn sm ghost" data-a="shopStore" data-id="${it.id}">${tt('Put away', 'Cất đi')}</button>` : `<button class="btn sm" data-a="decoStart" data-id="${it.id}">${tt('Place it', 'Đặt ra')}</button>`;
    else if (it.of) act = `<button class="btn sm ${on ? 'ghost' : ''}" data-a="shopTheme" data-id="${it.id}" aria-pressed="${!!on}">${on ? tt('In use · undo', 'Đang dùng · bỏ') : tt('Use it', 'Dùng')}</button>`;
    else act = `<span class="chip ok">${tt('At home here', 'Đã về văn phòng')}</span>`;
    return `<div class="shopitem${own ? ' own' : locked(it) ? ' locked' : ''}"><img src="${pic(it)}" alt="" width="96" height="84"><div class="grow"><b>${t(it.name)}</b><div class="small muted">${t(it.note)}</div>
      <div class="row shopact">${act}${it.kind === 'treat' ? '' : `<span class="tiny muted" title="Comfort">+${SHOP.comfort(it)} ${tt('comfort', 'tiện nghi')}</span>`}${!own && poor && !locked(it) && it.kind !== 'treat' ? `<span class="tiny muted">${tt(`${money(it.price - S.cash)} to go`, `còn thiếu ${money(it.price - S.cash)}`)}</span>` : ''}</div></div></div>`;
  }
  const upPics = {}, upPic = (id, lv) => upPics[id + lv] || (upPics[id + lv] = World.preview({ kind: 'st', id, lv }));
  const lvDots = lv => `<span class="lvdots" aria-label="Level ${lv} of ${UPG.MAX}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</span>`;
  function upCard(s) {
    const u = upState(s), side = (lv, tag) => `<div class="upside"><img src="${upPic(s.id, lv)}" alt="" width="96" height="84"><div class="tiny muted">${tag}</div><b class="small">${t(s.levels[lv])}</b></div>`;
    const why = u.top ? '' : u.locked ? `<span class="lock">${icon('lock')}<span>${tt(`Level ${u.next} opens at office level ${u.need}`, `Cấp ${u.next} mở khi văn phòng đạt cấp ${u.need}`)}</span></span>`
      : u.done ? `<span class="small muted">${tt('Upgraded today. The next step can start tomorrow.', 'Hôm nay đã nâng cấp. Mai mới làm bước tiếp theo được.')}</span>`
      : u.full ? `<span class="small muted">${tt('The builders are done for today.', 'Thợ đã làm hết việc hôm nay.')}</span>`
      : `<button class="btn acc" data-a="upBuy" data-id="${s.id}" ${u.poor ? 'disabled' : ''}>${tt(`Upgrade to level ${u.next} · ${money(u.price)}`, `Lên cấp ${u.next} · ${money(u.price)}`)}</button>${u.poor ? `<span class="tiny muted">${tt(`${money(u.price - S.cash)} to go`, `còn thiếu ${money(u.price - S.cash)}`)}</span>` : ''}`;
    return `<section class="upcard${u.top ? ' top' : ''}"><div class="row"><h3 class="grow">${t(s.name)}</h3>${lvDots(u.lv)}<b class="small num">${u.lv}/${UPG.MAX}</b></div>
      <div class="uppair">${side(u.lv, tt('Now', 'Hiện tại'))}${u.top ? '' : `<span class="uparrow" aria-hidden="true">→</span>${side(u.next, tt('Next step', 'Bước tiếp theo'))}`}</div>
      <div class="upfx small"><div><span class="muted">${tt('Now:', 'Hiện tại:')}</span> ${t(s.fx(u.lv))}</div>${u.top ? '' : `<div><b>${tt('Next:', 'Tiếp theo:')}</b> ${t(s.fx(u.next))}</div>`}</div>
      <div class="row upact">${u.top ? `<span class="chip ok">${tt('Top level', 'Cấp cao nhất')}</span>` : why}</div></section>`;
  }
  function upModal(id) { modal(`${upCard(UPG.find(id))}<div class="row" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-a="upAll">${tt('All upgrades', 'Xem tất cả')}</button><button class="btn ghost" data-a="close">${tt('Close', 'Đóng')}</button></div>`); }
  const UPSAY = { desk: ['linh', 'New desk day! Jealous.', 'Bàn mới kìa! Ghen tị ghê.'], chair: ['david', 'Sit up straight in that one.', 'Ngồi ghế đó nhớ thẳng lưng nhé.'], coffee: ['linh', 'Is that better coffee I smell?', 'Mùi cà phê ngon hơn hẳn!'], reception: ['front', 'My new desk! Visitors will love it.', 'Quầy mới của mình! Khách sẽ thích lắm.'], library: ['mai', 'Now nobody can say they could not find the standard.', 'Giờ hết ai nói là không tìm thấy chuẩn mực nhé.'], meeting: ['hale', 'The committee will be impressed.', 'Ủy ban sẽ ấn tượng đấy.'], archive: ['mai', 'I can find last year’s file in seconds.', 'Chị tìm hồ sơ năm ngoái trong vài giây.'] };
  function upBuy(id) {
    const s = UPG.find(id); if (!s || !canUp(s)) return;
    const before = levelIdx(), lv = lvOf(id) + 1; S.cash -= s.price[lv]; O().st[id] = lv; O().jobs = { k: jobKey(), l: jobs().concat(id) }; save(); closeModal(); go('home');
    upMode = false; World.setUps([], null); const hit = () => beep([[190, .06, 'square'], [150, .07, 'square']]); hit(); [450, 900, 1300].forEach(ms => setTimeout(hit, ms));
    World.build(id, () => {
      syncDecor(); SFX.win(); unlock('build'); if (UPG.stations.every(x => lvOf(x.id) === UPG.MAX)) unlock('builtall'); refreshBar();
      toast(`<b>${tt(`${s.name.en} · level ${lv}`, `${s.name.vi} · cấp ${lv}`)}</b>${tt(`${s.levels[lv].en}. ${s.fx(lv).en}`, `${s.levels[lv].vi}. ${s.fx(lv).vi}`)}`); levelCheck(before);
      const q = UPSAY[id]; if (World.visible(q[0])) setTimeout(() => World.say(q[0], { en: q[1], vi: q[2] }), 700);
    });
  }
  V.shop = function () {
    const cat = ui.shop || 'up', c = comfort(), li = levelIdx(), l = SHOP.levels[li], nx = SHOP.levels[li + 1], from = l.at, to = nx ? nx.at : c;
    $('#view').innerHTML = winHTML(tt('Office shop', 'Cửa hàng văn phòng'), `
      <div class="shoptop card"><div class="grow"><div class="tiny muted">${tt(`Office level ${li + 1} of ${SHOP.levels.length}`, `Văn phòng cấp ${li + 1}/${SHOP.levels.length}`)}</div><h2 style="margin:2px 0 6px">${t(l.name)}</h2>
        <div class="meter acc"><div style="width:${nx ? Math.round((c - from) / (to - from) * 100) : 100}%"></div></div>
        <div class="small" style="margin-top:6px">${nx ? tt(`${c} comfort. ${nx.at - c} more for "${nx.name.en}".`, `${c} điểm tiện nghi. Thêm ${nx.at - c} điểm để lên "${nx.name.vi}".`) : tt(`${c} comfort. This is the top level.`, `${c} điểm tiện nghi. Đây là cấp cao nhất.`)} ${tt(`Pay bonus now: <b>${l.bonus}%</b>`, `Thưởng thu nhập hiện tại: ${l.bonus}%`)}</div></div>
        <div class="shopcash"><div class="tiny muted">${tt('Your cash', 'Tiền của bạn')}</div><b class="num">${money(S.cash)}</b><button class="btn sm" data-a="decoStart">${tt('Decorate the office', 'Trang trí văn phòng')}</button></div></div>
      <div class="shoptabs" role="tablist">${CATS.map(k => `<button role="tab" aria-selected="${cat === k[0]}" class="${cat === k[0] ? 'on' : ''}" data-a="shopCat" data-c="${k[0]}">${tt(k[1], k[2])}</button>`).join('')}</div>
      ${cat === 'up' ? `<p class="small upnote">${tt(`One level at a time. The builders have <b>${jobsLeft()} of ${UPG.JOBS}</b> jobs left today, and each area can go up once a day.`, `Lên từng cấp một. Hôm nay thợ còn nhận ${jobsLeft()}/${UPG.JOBS} việc, mỗi khu lên tối đa một cấp mỗi ngày.`)} <button class="btn ghost sm" data-a="upMap">${tt('Show on the map', 'Xem trên bản đồ')}</button></p><div class="upgrid">${UPG.stations.map(upCard).join('')}</div>` : `<div class="shopgrid">${SHOP.items.filter(i => catOf(i) === cat).sort((a, b) => SHOP.need(a) - SHOP.need(b)).map(shopCard).join('')}</div>`}
      ${stands({ kind: cat }) ? `<p class="small muted">${tt('Comfort counts once a piece is out in the office, not in storage.', 'Điểm tiện nghi chỉ tính khi đồ đã được đặt ra, không tính đồ đang cất.')}</p>` : ''}`);
    const tabs = document.querySelector('.shoptabs'), on = tabs.querySelector('.on'); tabs.scrollLeft = on.offsetLeft - tabs.offsetLeft - 20;
  };
  const PRAISE = [['linh', 'Ooh, that looks lovely there!', 'Ồ, đặt ở đó đẹp ghê!'], ['mai', 'Nice touch. Clients will notice.', 'Tinh tế đấy. Khách sẽ để ý cho xem.'], ['david', 'Capitalise it or expense it?', 'Ghi tài sản hay chi phí đây?'], ['front', 'Visitors already asked about it!', 'Khách vừa hỏi về món đó đấy!'], ['hale', 'Tasteful. Keep the receipt.', 'Có gu đấy. Nhớ giữ hóa đơn.']];
  function praise() { const l = PRAISE.filter(p => World.visible(p[0])), p = l.length && U.pick(l); if (p) World.say(p[0], { en: p[1], vi: p[2] }); }
  function shopBuy(id) {
    const it = SHOP.find(id); if (!it || S.cash < it.price || (!owns(id) && locked(it))) return;
    const before = levelIdx();
    if (it.kind === 'treat') {
      if (O()[id] === S.day || (id === 'pizza' && !S.active)) return;
      S.cash -= it.price; O()[id] = S.day;
      if (id === 'pizza') { const e = S.eng[S.active]; e.sat = Math.min(100, e.sat + 4); }
      save(); go('home'); SFX.win(); World.treat(); setTimeout(() => World.say('linh', id === 'boba' ? { en: 'Milk tea! You are the best.', vi: 'Trà sữa! Bạn là số một.' } : { en: 'Pizza in the pantry, everyone!', vi: 'Mọi người ơi, có pizza!' }), 500);
      return toast(t(it.note));
    }
    if (owns(id)) return;
    S.cash -= it.price; O().own.push(id); SFX.ok(); unlock('deco');
    if (it.of) O().theme[it.of] = id;
    save(); syncDecor(); levelCheck(before);
    if (stands(it)) return decoStart(id);
    toast(`<b>${t(it.name)}</b>${it.of ? tt('It is in use now.', 'Đã áp dụng.') : t(it.note)}`); if (it.id === 'dog') unlock('pet'); render();
  }
  /* decorating: pick a place on the map */
  let placing = null, decorating = false;
  function decoStart(id) {
    placing = id || null; decorating = true; if (app !== 'home') go('home'); else render();
  }
  function decoEnd() { decorating = false; placing = null; World.decorate(null); renderHud(); }
  function decoBar() {
    const it = placing && SHOP.find(placing);
    World.decorate({ kind: it ? it.kind : null, onSlot, pad: ($('#hud').offsetHeight || 130) + 14 });
    return `<section class="hudcard decobar">${it ? `<img src="${pic(it)}" alt="" width="58" height="51">` : ''}<div class="grow"><b>${it ? tt(`Where should the ${it.name.en} go?`, `Đặt ${it.name.vi} ở đâu?`) : tt('Decorating', 'Đang trang trí')}</b>
      <div class="tiny muted">${tt('Tap an orange + for a free place, a green pencil to change one. Drag to look around.', 'Bấm dấu + cam để chọn chỗ trống, bút xanh để đổi. Kéo để xem chỗ khác.')}</div></div>
      <div class="row">${it ? `<button class="btn sm ghost" data-a="decoAuto">${tt('Choose for me', 'Chọn giúp tôi')}</button>` : `<button class="btn sm ghost" data-a="go" data-s="shop">${tt('Shop', 'Cửa hàng')}</button>`}<button class="btn sm acc" data-a="decoEnd">${it ? tt('Keep in storage', 'Để trong kho') : tt('Done', 'Xong')}</button></div></section>`;
  }
  function putAt(slot, id) {
    const before = levelIdx(), old = slotOf(id); if (old) delete O().place[old];
    O().place[slot] = id; placing = null; save(); syncDecor(); World.sparkle(slot); SFX.ok(); levelCheck(before); renderHud(); setTimeout(praise, 700);
  }
  function onSlot(slot) {
    const sl = SHOP.slots[slot], cur = O().place[slot];
    if (placing) return putAt(slot, placing);
    const fits = SHOP.items.filter(i => i.kind === sl.kind && i.id !== cur), mine = fits.filter(i => owns(i.id) && !slotOf(i.id)), shop = fits.filter(i => !owns(i.id));
    const pickBtn = (i, buy) => `<button class="slotpick" data-a="slotPut" data-slot="${slot}" data-id="${i.id}" ${buy && (S.cash < i.price || locked(i)) ? 'disabled' : ''}><img src="${pic(i)}" alt="" width="77" height="67"><b>${t(i.name)}</b><span class="small">${buy ? (locked(i) ? tt(`Office level ${SHOP.need(i)}`, `Văn phòng cấp ${SHOP.need(i)}`) : money(i.price)) : tt('In storage', 'Trong kho')}</span></button>`;
    modal(`<div class="row"><h3 class="grow" style="margin:0">${cur ? t(SHOP.find(cur).name) : tt('What goes here?', 'Đặt gì ở đây?')}</h3><b class="num">${money(S.cash)}</b></div>
      ${cur ? `<div class="row" style="margin:10px 0"><button class="btn sm" data-a="decoStart" data-id="${cur}">${tt('Move it', 'Di chuyển')}</button><button class="btn sm ghost" data-a="shopStore" data-id="${cur}">${tt('Put away', 'Cất đi')}</button></div><p class="small muted">${tt('Or swap it for:', 'Hoặc đổi thành:')}</p>` : ''}
      <div class="slotgrid">${mine.map(i => pickBtn(i)).join('')}${shop.map(i => pickBtn(i, true)).join('')}</div>${mine.length + shop.length ? '' : `<p class="small">${tt('You already placed everything that fits here.', 'Bạn đã đặt hết đồ vừa chỗ này.')}</p>`}
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-a="close">${tt('Close', 'Đóng')}</button></div>`, 'wide');
  }
  /* touching a thing in the office */
  function onItem(id) {
    if (id === 'arcade') return coffeeBreak(true);
    if (id === 'piano') return beep([[523, .16], [659, .16], [784, .16], [1046, .22], [784, .16], [659, .16], [523, .3]]);
    if (id === 'record') return beep([[392, .22, 'triangle'], [466, .22, 'triangle'], [523, .3, 'triangle'], [466, .2, 'triangle'], [392, .36, 'triangle']]);
    if (id === 'luckycat') {
      if (O().lucky === S.day) return toast(tt('The lucky cat has already paid out today.', 'Hôm nay mèo thần tài đã phát lộc rồi.'));
      const n = 5 + Math.floor(Math.random() * 16); O().lucky = S.day; S.cash += n; SFX.win(); save(); refreshBar();
      return toast(`<b>+${money(n)}</b>${tt('The lucky cat found some loose change.', 'Mèo thần tài nhặt được ít tiền lẻ.')}`);
    }
    if (id === 'trophy') { const n = Object.values(S.eng).filter(e => e.stars).length; return toast(tt(`${n} client file${n === 1 ? '' : 's'} signed off so far.`, `Đã ký ${n} hồ sơ khách hàng.`)); }
    if (id === 'robot') return World.say('me', { en: 'It filed my lunch receipt. Under "Goodwill".', vi: 'Nó lưu hóa đơn bữa trưa của mình vào mục "Lợi thế thương mại".' });
    if (id === 'foosball') return World.say('david', { en: 'Audit leads 9 to 7. For now.', vi: 'Kiểm toán đang dẫn 9-7. Tạm thời thôi.' });
    SFX.ok();
  }

  /* ----- Career ----- */
  const PERKS = [['hint', ['Technical desk voucher', 'Phiếu hỏi bộ phận kỹ thuật'], ['Shows a hint or method for one question.', 'Hiện gợi ý hoặc cách làm cho một câu hỏi.'], 80], ['senior', ['Senior\'s time (50/50)', 'Thời gian của trưởng nhóm (50/50)'], ['Removes two wrong options on a single-answer question.', 'Loại hai phương án sai ở câu một đáp án.'], 60]].map(p => [p[0], FR.L(p[1]), FR.L(p[2]), p[3]]);
  V.career = function () {
    const ri = rankIdx(), st = S.story;
    $('#view').innerHTML = winHTML(tt('Career', 'Sự nghiệp'), `
      <div class="card badge-card">${avatar(meAv(), 96)}<div><div class="tiny muted">Ledger &amp; Partners · ${tt('Employee', 'Nhân viên')} #${String(1000 + (S.name.length * 37) % 900)}</div><h2 style="margin:2px 0">${esc(S.name)}</h2><div>${t(rankName())}</div>
        <div class="row small" style="margin-top:8px"><span class="chip">${S.xp} XP</span><span class="chip">${money(S.cash)}</span><span class="chip">${S.cnt.right}/${S.cnt.tasks} ${tt('correct', 'đúng')}</span></div><button class="btn ghost sm" style="margin-top:10px" data-a="look">${tt('Change your look', 'Đổi ngoại hình')}</button></div></div>
      <h3 style="margin-top:22px">${tt('Grade ladder', 'Lộ trình thăng tiến')}</h3><div class="ladder">${G.ranks.map((r, i) => `<span class="${i <= ri ? 'got' : ''}">${t(r[1]).replace(/<span class="vi">.*?<\/span>/, '')} · ${r[0]} XP</span>`).join('')}<span class="${S.ach.partner ? 'got' : ''}">Partner · ${tt('final exam', 'kỳ thi cuối')}</span></div>
      <h3 style="margin-top:22px">${tt('Professional record', 'Hồ sơ nghề nghiệp')}</h3>
      <div class="statrow"><span>${tt('Professional reputation', 'Uy tín nghề nghiệp')}</span><div class="meter ok"><div style="width:${st.rep}%"></div></div><b>${st.rep}</b></div>
      <div class="statrow"><span>${tt('Client relationships', 'Quan hệ khách hàng')}</span><div class="meter acc"><div style="width:${st.rel}%"></div></div><b>${st.rel}</b></div>
      ${G.dilemmas.map(d => { const c = st.choices[d.r], cl = G.clients.find(x => x.region === d.r); return `<div class="statrow" style="grid-template-columns:minmax(0,1fr) auto"><span><b>${t(d.title)}</b> <span class="tiny muted">${esc(cl.short)}</span>${c != null ? `<span class="vi" style="font-style:normal;color:var(--ink)">→ ${esc(d.opts[c].t.en)}</span>` : ''}</span><span class="chip ${c == null ? '' : d.opts[c].i > 0 ? 'ok' : 'bad'}">${c == null ? tt('not yet', 'chưa có') : d.opts[c].i > 0 ? tt('principled', 'đúng nguyên tắc') : tt('compromised', 'thỏa hiệp')}</span></div>`; }).join('')}
      <h3 style="margin-top:22px">${tt('Endings', 'Kết cục')} (${Object.keys(S.endings).length}/${G.endings.length})</h3><p class="small muted">${tt('Your ending is decided by the final exam and your six ethics calls. The exam opens in the Training centre once all six clients are signed off.', 'Kết cục được quyết định bởi kỳ thi cuối và sáu cuộc gọi đạo đức. Kỳ thi mở ở Trung tâm đào tạo khi cả sáu khách hàng đã được ký.')}</p>
      <div class="ends">${G.endings.map(e => S.endings[e.id] ? `<button class="got" data-a="ending" data-id="${e.id}"><b>${t(e.name)}</b></button>` : `<button disabled><b>???</b><div class="tiny">${t(e.hint)}</div></button>`).join('')}</div>
      <h3 style="margin-top:22px">${tt('Perks shop', 'Cửa hàng hỗ trợ')}</h3><div class="grid">${PERKS.map(p => `<div class="card"><b>${t(p[1])}</b><div class="small" style="margin:6px 0">${t(p[2])}</div><div class="row"><span class="small">${tt(`You have <b>${S.items[p[0]]}</b>`, `Đang có ${S.items[p[0]]}`)}</span><span class="grow"></span><button class="btn sm" data-a="buy" data-k="${p[0]}" ${S.cash >= p[3] ? '' : 'disabled'}>${money(p[3])}</button></div></div>`).join('')}</div>
      <h3 style="margin-top:22px">${tt('Achievements', 'Thành tích')} (${Object.keys(S.ach).filter(k => ACH.some(a => a[0] === k)).length}/${ACH.length})</h3><div class="ach">${ACH.map(a => `<div class="${S.ach[a[0]] ? 'got' : ''}"><b>${t(a[1])}</b><div class="tiny">${t(a[2])}</div></div>`).join('')}</div>
      <h3 style="margin-top:22px">${tt('Topic mastery', 'Mức độ thành thạo')}</h3>${readyTopics().map(id => { const s = S.ts[id] || { a: 0, c: 0 }, pc = s.a ? Math.round(s.c / s.a * 100) : 0; return `<div class="statrow"><span>${t(topicName(id))}</span><div class="meter ${pc >= 70 ? 'ok' : 'acc'}"><div style="width:${pc}%"></div></div><span class="small">${s.a ? pc + '%' : '—'}</span></div>`; }).join('')}
      <div class="row" style="margin-top:22px"><button class="btn ghost sm" data-a="storyReset">${tt('Replay the story choices', 'Chơi lại các lựa chọn cốt truyện')}</button></div>`);
  };

  /* ----- Everyone looks different -----
     first choices come first; anything the player wears is skipped, and no two colleagues share it either */
  const LOOKS = {
    mai: { style: ['bob', 'hime', 'bun', 'long'], outfit: ['suit', 'vest', 'cardigan'], shirt: ['#b5485f', '#5a4f8c', '#2d3e50'] },
    david: { style: ['slick', 'quiff', 'side', 'crop'], outfit: ['cardigan', 'shirt', 'tee'], shirt: ['#4f9f6a', '#c98a2f', '#3c6e8f'], hair: '#3a261a', glasses: true },
    linh: { style: ['pony', 'half', 'wavy', 'pixie'], outfit: ['dress', 'hoodie', 'shirt'], shirt: ['#e7a5b8', '#7fb4d3', '#e0a400'], hat: ['bow', 'band', ''] },
    hale: { style: ['short', 'swept', 'side'], outfit: ['vest', 'suit', 'shirt'], shirt: ['#23272e', '#6b4f3a', '#2d3e50'] },
    front: { style: ['twin', 'braid', 'space', 'glam'], outfit: ['overalls', 'dress', 'cardigan'], shirt: ['#2f7f73', '#e0a400', '#7a4fa0'], hat: ['flower', 'headphones', ''] }
  };
  const VISIT = { soft: ['bun', 'bob', 'wavy', 'long', 'glam', 'half'], plain: ['side', 'buzz', 'crop', 'short', 'slick', 'curly'], outfit: ['cardigan', 'shirt', 'suit', 'dress'], shirt: ['#c98a2f', '#4c6a85', '#8c2f2f', '#2f7f73', '#5a4f8c'] };
  P.front = { name: 'Thảo Bui', role: ['Reception', 'Lễ tân'], av: { skin: '#f0c6a4', hair: '#7a3b1e', style: 'twin', shirt: '#2f7f73', outfit: 'overalls', hat: 'flower' } };
  const FIRST = {}; Object.keys(P).forEach(k => { FIRST[k] = Object.assign({}, P[k].av); });
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), near = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) < 70; };
  function dress() {
    const me = S.av, mine = { style: me.style, outfit: me.outfit || 'shirt', hat: me.hat || '' }, used = { style: [mine.style], outfit: [mine.outfit], shirt: [me.shirt] };
    const take = (k, list, all) => { const v = list.concat(all).find(x => !used[k].some(u => (k === 'shirt' ? near(u, x) : u === x))) || list[0]; used[k].push(v); return v; };
    Object.keys(LOOKS).forEach(id => {
      const l = LOOKS[id]; P[id].av = Object.assign({}, FIRST[id], l.hair ? { hair: l.hair } : {}, l.glasses ? { glasses: true } : {}, { style: take('style', l.style, []), outfit: take('outfit', l.outfit, ['shirt', 'cardigan', 'tee', 'hoodie']), shirt: take('shirt', l.shirt, SHIRTS) }, l.hat ? { hat: l.hat.find(h => !h || h !== mine.hat) } : {});
    });
    Object.keys(P).filter(id => !LOOKS[id]).forEach(id => {
      const b = FIRST[id], pick1 = (v, list, bad) => (bad(v) ? list.find(x => !bad(x)) : v);
      P[id].av = Object.assign({}, b, { style: pick1(b.style, Faces.isSoft(b) ? VISIT.soft : VISIT.plain, x => x === mine.style), outfit: pick1(b.outfit || 'shirt', VISIT.outfit, x => x === mine.outfit), shirt: pick1(b.shirt, VISIT.shirt, x => near(x, me.shirt)) }, b.hat && b.hat === mine.hat ? { hat: '' } : {});
    });
    if (World.dress) World.dress(P);
  }

  /* ----- Onboarding & settings ----- */
  const SKINS = ['#f3cdb0', '#e9b48f', '#d49c74', '#b9805a', '#8d5a3b'], HAIRS = ['#1f1713', '#4a2a1a', '#7a3b1e', '#c27a3a', '#c9943f', '#f0d68a', '#a6a9ad', '#c23b3b', '#d9679a', '#8e4bb0', '#2f5fa8', '#1f8a83'], STYLES = Faces.STYLES, EYES = ['#5a3420', '#2b1a12', '#1f5a9e', '#4d6f8c', '#4f7f5a', '#8a6a3a', '#7a4fa0'], EXTRAS = [['glasses', 'Glasses', 'Kính'], ['earring', 'Earrings', 'Khuyên tai'], ['beard', 'Beard', 'Râu'], ['soft', 'Long lashes', 'Mi cong']], SHIRTS = ['#ff4f00', '#1c1c22', '#2d3e50', '#3c6e8f', '#2f7f73', '#4f9f6a', '#e0a400', '#b5485f', '#e7a5b8', '#5a4f8c', '#8d93a1'];
  const PICKS = { style: ['Hair style', 'Kiểu tóc'], skin: ['Skin', 'Màu da'], hair: ['Hair colour', 'Màu tóc'], eye: ['Eyes', 'Màu mắt'], outfit: ['Outfit', 'Trang phục'], shirt: ['Outfit colour', 'Màu trang phục'], hat: ['Headwear', 'Đồ đội đầu'] };
  /* ready-made people: [English name, Vietnamese name, look] */
  const READY = [
    ['Night owl', 'Cú đêm', { style: 'messy', hair: '#1f1713', skin: '#f3cdb0', shirt: '#1c1c22', outfit: 'hoodie', earring: true }],
    ['Princess', 'Công chúa', { style: 'wavy', hair: '#7a3b1e', skin: '#f3cdb0', shirt: '#8d93a1', outfit: 'gown', hat: 'crown', earring: true }],
    ['Prince', 'Hoàng tử', { style: 'side', hair: '#f0d68a', skin: '#f3cdb0', shirt: '#2d3e50', outfit: 'suit', hat: 'crown', eye: '#4d6f8c' }],
    ['Gentleman', 'Quý ông', { style: 'swept', hair: '#c9943f', skin: '#f3cdb0', shirt: '#1c1c22', outfit: 'vest', eye: '#1f5a9e' }],
    ['Auditor', 'Kiểm toán viên', { style: 'bob', hair: '#1f1713', skin: '#e9b48f', shirt: '#2d3e50', outfit: 'suit', glasses: true }],
    ['Gamer', 'Game thủ', { style: 'crop', hair: '#1f8a83', skin: '#d49c74', shirt: '#3c6e8f', outfit: 'tee', hat: 'headphones' }],
    ['Sweetheart', 'Kẹo ngọt', { style: 'twin', hair: '#d9679a', skin: '#f3cdb0', shirt: '#e7a5b8', outfit: 'dress', hat: 'bow', eye: '#7a4fa0' }],
    ['Professor', 'Giáo sư', { style: 'short', hair: '#a6a9ad', skin: '#e9b48f', shirt: '#2f7f73', outfit: 'cardigan', glasses: true, beard: true }],
    ['Cat lover', 'Mê mèo', { style: 'bob', hair: '#8e4bb0', skin: '#e9b48f', shirt: '#5a4f8c', outfit: 'cardigan', hat: 'cat' }],
    ['Skater', 'Dân trượt ván', { style: 'curly', hair: '#c27a3a', skin: '#b9805a', shirt: '#e0a400', outfit: 'hoodie', hat: 'beanie' }],
    ['Artist', 'Nghệ sĩ', { style: 'afro', hair: '#1f1713', skin: '#8d5a3b', shirt: '#e0a400', outfit: 'dress', hat: 'flower', earring: true }],
    ['Barista', 'Pha chế', { style: 'pony', hair: '#c23b3b', skin: '#e9b48f', shirt: '#5a4f8c', outfit: 'overalls', hat: 'cap' }],
    ['Ball guest', 'Khách dạ tiệc', { style: 'long', hair: '#4a2a1a', skin: '#d49c74', shirt: '#b5485f', outfit: 'gown', hat: 'flower' }],
    ['Coach', 'Huấn luyện viên', { style: 'buzz', hair: '#1f1713', skin: '#8d5a3b', shirt: '#b5485f', outfit: 'tee', hat: 'band' }],
    ['Idol', 'Thần tượng', { style: 'curtain', hair: '#4a2a1a', skin: '#f3cdb0', shirt: '#e7a5b8', outfit: 'cardigan', earring: true }],
    ['Rocker', 'Rocker', { style: 'wolf', hair: '#c23b3b', skin: '#f3cdb0', shirt: '#1c1c22', outfit: 'tee', earring: true }],
    ['Boss', 'Sếp', { style: 'slick', hair: '#1f1713', skin: '#e9b48f', shirt: '#2d3e50', outfit: 'vest' }],
    ['Dancer', 'Vũ công', { style: 'space', hair: '#d9679a', skin: '#e9b48f', shirt: '#1c1c22', outfit: 'hoodie' }],
    ['Countess', 'Nữ bá tước', { style: 'glam', hair: '#4a2a1a', skin: '#f3cdb0', shirt: '#2f7f73', outfit: 'gown', earring: true, eye: '#4f7f5a' }],
    ['DJ', 'DJ', { style: 'locs', hair: '#1f1713', skin: '#8d5a3b', shirt: '#5a4f8c', outfit: 'hoodie', hat: 'headphones' }],
    ['Bookworm', 'Mọt sách', { style: 'bun', hair: '#2f5fa8', skin: '#f3cdb0', shirt: '#4f9f6a', outfit: 'dress', glasses: true }]
  ];
  const OUTNAME = { shirt: ['Shirt and tie', 'Sơ mi'], suit: ['Suit', 'Vest'], vest: ['Three-piece suit', 'Vest ba mảnh'], cardigan: ['Cardigan', 'Áo len'], hoodie: ['Hoodie', 'Áo hoodie'], tee: ['Striped tee', 'Áo thun'], overalls: ['Overalls', 'Quần yếm'], dress: ['Dress', 'Váy'], gown: ['Ball gown', 'Váy dạ hội'] }, HATNAME = { '': ['Nothing', 'Không'], crown: ['Crown', 'Vương miện'], headphones: ['Headphones', 'Tai nghe'], bow: ['Bow', 'Nơ'], flower: ['Flower', 'Hoa'], cap: ['Cap', 'Mũ lưỡi trai'], beanie: ['Beanie', 'Mũ len'], cat: ['Cat ears', 'Tai mèo'], band: ['Headband', 'Băng đô'] };
  const extraOn = k => (k === 'soft' ? Faces.isSoft(S.av) : !!S.av[k]);
  const curOf = k => (k === 'outfit' ? S.av.outfit || 'shirt' : k === 'hat' ? S.av.hat || '' : S.av[k]);
  const pickRow = (k, list) => `<div class="av-pick" role="group" aria-label="${PICKS[k][0]}"><span class="tiny muted">${tt(PICKS[k][0], PICKS[k][1])}</span>${list.map((v, i) => { const on = curOf(k) === v, a = Object.assign({}, S.av, { [k]: v }), pic = k === 'style' ? Object.assign(a, { hat: '' }) : a, nm = k === 'outfit' ? OUTNAME[v] : k === 'hat' ? HATNAME[v] : null; return `<button class="${on ? 'on' : ''}${k === 'outfit' ? ' tall' : ''}" aria-pressed="${on}" data-a="avset" data-k="${k}" data-v="${v}" ${nm ? `title="${esc(S.lang === 'both' ? nm.join(' · ') : nm[0])}"` : ''} aria-label="${nm ? nm[0] : `${PICKS[k][0]} ${i + 1}`}" style="${['style', 'outfit', 'hat'].includes(k) ? '' : `background:${v}`}">${k === 'outfit' ? Faces.body(pic, 60) : k === 'style' || k === 'hat' ? avatar(pic, 40) : ''}</button>`; }).join('')}</div>`;
  const lookInner = () => `<div class="av-pick ready" role="group" aria-label="Ready-made looks"><span class="tiny muted">${tt('Ready-made looks', 'Nhân vật có sẵn')}</span>${READY.map((x, i) => `<button class="tall" data-a="avready" data-i="${i}">${Faces.body(x[2], 66)}<span>${tt(x[0], x[1])}</span></button>`).join('')}<button class="tall" data-a="avrandom"><b class="dice" aria-hidden="true">?</b><span>${tt('Surprise me', 'Ngẫu nhiên')}</span></button></div>
    ${pickRow('style', STYLES)}${pickRow('hair', HAIRS)}${pickRow('outfit', Faces.OUTFITS)}${pickRow('shirt', SHIRTS)}${pickRow('hat', Faces.HATS)}${pickRow('skin', SKINS)}${pickRow('eye', EYES)}
    <div class="av-pick"><span class="tiny muted">${tt('Extras', 'Phụ kiện')}</span>${EXTRAS.map(x => `<button class="txt${extraOn(x[0]) ? ' on' : ''}" aria-pressed="${extraOn(x[0])}" data-a="avtoggle" data-k="${x[0]}">${tt(x[1], x[2])}</button>`).join('')}</div>`;
  const lookHTML = () => `<div id="lookBox">${lookInner()}</div>`, lookPrev = () => `${avatar(meAv(), 96)}${Faces.body(meAv(), 96)}`;
  function lookBox() {
    modal(`<div class="row lookhead"><div id="avPrev">${lookPrev()}</div><h2 style="margin:0">${tt('Your look', 'Ngoại hình của bạn')}</h2></div><div style="display:grid;gap:8px;margin-top:10px">${lookHTML()}</div>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn acc" data-a="closeRender">${tt('Done', 'Xong')}</button></div>`);
  }
  function onboarding() {
    if ($('#modal')) return;
    modal(`<div class="row"><div class="logo-c" style="background:var(--accent)">L&amp;P</div><div><b>Ledger &amp; Partners</b><div class="tiny muted">${tt('New joiner form', 'Phiếu nhân viên mới')}</div></div></div>
      <h2 style="margin-top:14px">${tt('Welcome to your first day.', 'Chào mừng ngày làm việc đầu tiên.')}</h2>
      <p class="small">${tt("You join the audit team as an intern. Each client is one week of work: documents to check, entries to build, clients to win over, and an audit committee meeting on Friday. Every task uses ACCA Financial Reporting (FR) knowledge.", 'Bạn vào nhóm kiểm toán với vị trí thực tập sinh. Mỗi khách hàng là một tuần làm việc: đối chiếu chứng từ, lập bút toán, thuyết phục khách hàng và họp ủy ban kiểm toán vào thứ Sáu. Mọi công việc đều dùng kiến thức ACCA Financial Reporting (FR).')}</p>
      <div class="row lookhead"><div id="avPrev">${lookPrev()}</div><div class="grow" style="display:grid;gap:8px">
        <label class="small"><b>${tt('Your name', 'Tên của bạn')}</b><input id="nameIn" class="text" maxlength="24" value="${esc(S.name)}" placeholder="Minh Anh"></label>
        </div></div>
      <div style="display:grid;gap:8px;margin-top:10px">${lookHTML()}</div>
      <div style="margin-top:14px"><b class="small">Language · Ngôn ngữ</b>${langPick()}</div>
      <p class="small muted" style="margin:14px 0 0">${tt('An independent study game, not affiliated with ACCA. Progress is saved only in this browser.', 'Game tự học độc lập, không liên kết với ACCA. Tiến độ chỉ lưu trong trình duyệt này.')} <a href="about.html">About</a> · <a href="vi.html">Giới thiệu</a></p>
      <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn acc" data-a="startJob">${tt('Start my first day', 'Bắt đầu ngày đầu tiên')}</button></div>`);
  }
  function settings() {
    modal(`<h2>${tt('Settings', 'Cài đặt')}</h2>
      <label class="small"><b>${tt('Name', 'Tên')}</b><input id="setName" class="text" maxlength="24" value="${esc(S.name)}"></label>
      <div style="margin-top:12px"><b class="small">Language · Ngôn ngữ</b>${langPick()}</div>
      <label class="row small" style="margin-top:12px"><input type="checkbox" id="setSound" ${S.sound ? 'checked' : ''} style="width:18px;height:18px"> ${tt('Sound effects', 'Âm thanh')}</label>
      <h3 style="margin-top:16px">${tt('Controls', 'Cách điều khiển')}</h3><p class="small">${keysText()}</p>
      <h3 style="margin-top:16px">${tt('Backup', 'Sao lưu')}</h3><p class="tiny muted">${tt('Progress is saved in this browser. Copy the code to move it to another device.', 'Tiến độ được lưu trong trình duyệt này. Sao chép mã để chuyển sang máy khác.')}</p>
      <textarea id="saveTxt" style="width:100%;height:80px;font-size:12px;border:1px solid var(--line);border-radius:8px;background:var(--panel2)"></textarea>
      <div class="row"><button class="btn ghost sm" data-a="exportSave">${tt('Export', 'Xuất mã')}</button><button class="btn ghost sm" data-a="importSave">${tt('Import', 'Nhập mã')}</button><span class="grow"></span><button class="btn sm" style="background:var(--bad)" data-a="resetSave">${tt('Reset everything', 'Xóa toàn bộ')}</button></div>
      <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn acc" data-a="saveSettings">${tt('Done', 'Xong')}</button></div>
      <p class="tiny muted">${tt('All questions are original, written around the ACCA FR syllabus topics. Calculations use random figures, so every attempt is new.', 'Toàn bộ câu hỏi là nội dung tự soạn theo các chủ đề của đề cương ACCA FR. Bài tính dùng số liệu ngẫu nhiên nên mỗi lần làm là một đề mới.')}</p>`);
  }

  /* ============ Events ============ */
  const H = {
    go: d => { closeModal(); go(d.s); },
    nav: d => { closeModal(); go(d.s); },
    goTask: d => { closeModal(); const m = S.inbox.find(x => x.id === +d.id); if (m && m.status !== 'done') goTask(m); },
    hudToggle: () => { const c = document.querySelector('.hudcard'); ui.hud = c.classList.contains('closed'); renderHud(); },
    coffeeBlitz: () => { closeModal(); startBlitz(); },
    close: () => closeModal(),
    fixIssue: d => { closeModal(); ui.fixId = +d.id; if (ui.fix && ui.fix.id !== ui.fixId) ui.fix = null; go('fix'); },
    openReport: () => { closeModal(); go('report'); },
    closeRender: () => { closeModal(); dress(); render(); },
    lang: () => { setLang(LANGS[(LANGS.indexOf(S.lang) + 1) % 3]); toast(S.lang === 'tap' ? 'Tap a sentence to see it in Vietnamese.<br><i>Chạm vào câu để xem tiếng Việt.</i>' : S.lang === 'both' ? 'English with Vietnamese below.<br><i>Tiếng Anh kèm tiếng Việt.</i>' : 'English only.<br><i>Chỉ tiếng Anh.</i>'); },
    setLang: d => setLang(d.v),
    langOk: () => { delete S.langNote; save(); closeModal(); render(); },
    seenKeys: () => seenKeys(),
    ask: d => { closeModal(); const m = S.inbox.find(x => x.id === +d.id); if (!m) return; if (app === 'home' && World.near() === d.w) return hearClue(m, d.w); askAbout(m, d.w); },
    waitFor: d => { const m = S.inbox.find(x => x.id === +d.id), w = hoursOf(personOf(m)); if (w && S.clock < w[0]) pass(w[0] - S.clock); save(); refreshBar(); render(); },
    handOver: d => handOver(S.inbox.find(x => x.id === +d.id)),
    warmup: () => { closeModal(); warmUp(); },
    drill: d => drill(d.k),
    upMap: () => { closeModal(); if (app !== 'home') go('home'); upMode = true; ui.hud = null; World.wide(true); syncUps(); updateWorld(); renderHud(); },
    upEnd: () => { upMode = false; World.wide(false); syncUps(); updateWorld(); renderHud(); },
    settings: () => settings(),
    saveSettings: () => { const n = $('#setName').value.trim(); if (n) S.name = n; S.sound = $('#setSound').checked; save(); closeModal(); render(); },
    look: () => lookBox(),
    avtoggle: d => { S.av[d.k] = !extraOn(d.k); H.avshow(`[data-a="avtoggle"][data-k="${d.k}"]`); },
    avshow: sel => { save(); const p = $('#avPrev'), b = $('#lookBox'), row = b && b.querySelector('.ready'), x = row ? row.scrollLeft : 0; if (p) p.innerHTML = lookPrev(); if (b) { b.innerHTML = lookInner(); b.querySelector('.ready').scrollLeft = x; const f = sel && b.querySelector(sel); if (f) f.focus({ preventScroll: true }); } },
    avready: d => { S.av = Object.assign({ eye: '#5a3420' }, READY[+d.i][2]); SFX.click && SFX.click(); H.avshow(`[data-a="avready"][data-i="${d.i}"]`); },
    avrandom: () => { const any = l => l[Math.floor(Math.random() * l.length)], maybe = p => Math.random() < p; S.av = { style: any(STYLES), hair: any(HAIRS), skin: any(SKINS), eye: any(EYES), shirt: any(SHIRTS), outfit: any(Faces.OUTFITS), hat: maybe(.6) ? any(Faces.HATS) : '', glasses: maybe(.25), earring: maybe(.35), beard: false }; H.avshow('[data-a="avrandom"]'); },
    upBuy: d => upBuy(d.id),
    upAll: () => { closeModal(); ui.shop = 'up'; go('shop'); },
    shopCat: d => { ui.shop = d.c; render(); },
    shopBuy: d => shopBuy(d.id),
    shopStore: d => { const k = slotOf(d.id); if (k) delete O().place[k]; save(); syncDecor(); closeModal(); render(); },
    shopTheme: d => { const it = SHOP.find(d.id); if (O().theme[it.of] === it.id) delete O().theme[it.of]; else O().theme[it.of] = it.id; SFX.ok(); save(); syncDecor(); render(); },
    decoStart: d => { closeModal(); decoStart(d.id); },
    decoEnd: () => decoEnd(),
    decoAuto: () => { const it = SHOP.find(placing), k = Object.keys(SHOP.slots).find(s => SHOP.slots[s].kind === it.kind && !O().place[s]); if (k) putAt(k, it.id); else toast(tt('No free place left. Tap a green pencil to swap.', 'Hết chỗ trống. Bấm bút xanh để đổi đồ.')); },
    slotPut: d => { const it = SHOP.find(d.id); if (!owns(it.id)) { if (S.cash < it.price || locked(it)) return; S.cash -= it.price; O().own.push(it.id); unlock('deco'); } closeModal(); putAt(d.slot, it.id); refreshBar(); },
    avset: d => { S.av[d.k] = d.v; H.avshow(`[data-a="avset"][data-k="${d.k}"][data-v="${d.v}"]`); },
    startJob: () => {
      const n = ($('#nameIn').value || '').trim(); if (!n) return toast(tt('Please enter your name.', 'Hãy nhập tên của bạn.'));
      S.name = n; S.onboarded = true;
      pushChat('mai', { en: `Welcome aboard, ${esc(n)}! I'm Mai, your manager. Your first client is Sunrise Furniture, and something in their purchases ledger looks wrong.`, vi: `Chào mừng ${esc(n)}! Chị là Mai, quản lý của em. Khách hàng đầu tiên là Sunrise Furniture, và sổ mua hàng của họ có gì đó không ổn.` });
      pushChat('linh', { en: 'Hi! I sit next to you. Ask me anything — the coffee machine is the important bit.', vi: 'Chào bạn! Mình ngồi cạnh bạn. Cứ hỏi mình nhé — quan trọng nhất là máy pha cà phê.' });
      closeModal(); dress(); startEngagement('sunrise');
      const m = S.inbox.find(x => x.raw && x.raw.first); if (m) { m.fetched = true; save(); World.place('desk'); openTask(m); }
    },
    startEng: d => startEngagement(d.c),
    tab: d => { ui.tab = d.t; ui.open = null; render(); },
    openMail: d => { closeModal(); ui.open = +d.id; const mm = S.inbox.find(x => x.id === ui.open); if (mm && mm.status !== 'done') ui.tab = 'todo'; if (app !== 'inbox') go('inbox'); else render(); },
    mailBack: () => { ui.open = null; render(); },
    pick: d => pick(+d.i),
    send: () => submit(),
    pu: d => usePU(d.k),
    nextMail: () => { const g = ui.gossip; ui.gossip = null; ui.hud = todays().some(m => when(m) === 'ok') || null; go('home'); if (g && Math.random() < 0.6) setTimeout(() => { if (app === 'home' && !$('#modal')) World.say('mai', g, 5); }, 900); },
    endDay: () => endDay(),
    confirmEnd: () => { const f = modalCb.endDay; modalCb.endDay = null; closeModal(); if (f) f(); },
    nextDay: () => nextDay(),
    meeting: d => {
      const c = client(S.active), mail = +d.id;
      go('home'); inMeeting = true; World.client(visitor(c)); World.place('meeting'); SFX.mail();
      World.say('hale', { en: 'Shall we begin?', vi: 'Chúng ta bắt đầu nhé?' });
      renderHud();
      World.meeting(true, () => {
        if (!inMeeting || app !== 'home') return leaveMeeting();
        M = { c, case: FR.makeCase(U.pick(FR.gen.casesFor(c.topics)) || c.case), i: 0, right: 0, mail }; M.case.qs.forEach(q => { q.topic = q.topic || c.topics[0]; }); go('meeting');
      });
    },
    meetNext: () => { M.i++; render(); },
    callAnswer: () => showDilemma(S.pendingCall),
    callLater: () => { closeModal(); pushChat(G.dilemmas.find(x => x.r === S.pendingCall).from, { en: 'Missed call — please call me back.', vi: 'Cuộc gọi nhỡ — gọi lại cho tôi nhé.' }); save(); render(); },
    callBack: () => { S.callShown = true; showDilemma(S.pendingCall); },
    choose: d => choose(d.r, +d.i),
    topicCards: d => { const list = FR.cards.filter(k => k.topic === d.t && cardOpen(k)); list.forEach(k => { S.cardsSeen[k.id] = 1; }); save(); modal(`<h3>${tt('Handbook', 'Sổ tay')} · ${t(topicName(d.t))}</h3><div class="grid">${list.map(cardHTML).join('')}</div><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" data-a="close">${tt('Close', 'Đóng')}</button></div>`); },
    startReview: () => { R = { keys: U.shuffle(dueKeys()).slice(0, 10), i: 0, c: 0 }; render(); },
    reviewNext: () => render(),
    chapPart: d => { CP = { p: d.p }; render(); topOf(); },
    chapOpen: d => { CP = { p: d.t[0], id: d.t, open: CP && CP.open }; render(); topOf(); },
    chapClose: () => { CP = null; render(); topOf(); },
    chapNext: d => chapNext(d.t, +d.n || 10),
    chapGroup: d => { CP.open = CP.open || {}; CP.open[d.k] = !CP.open[d.k]; const w = document.querySelector('#view .wbody'), v = $('#view'), y = [w && w.scrollTop, v.scrollTop]; render(); const w2 = document.querySelector('#view .wbody'); if (w2) w2.scrollTop = y[0]; v.scrollTop = y[1]; const b = document.querySelector(`[data-k="${d.k}"]`); if (b) b.focus({ preventScroll: true }); },
    chapWrong: d => chapRun(d.t, chapStat([d.t]).wrong.slice(0, 20)),
    chapQ: d => chapRun(d.q.split('-')[0], [d.q]),
    chapCase: d => chapCase(d.c),
    partPick: d => { document.querySelectorAll('.tp').forEach(x => { x.checked = x.value[0] === d.p; }); },
    startPractice: () => { const ids = [...document.querySelectorAll('.tp:checked')].map(x => x.value); if (!ids.length) return toast(tt('Pick at least one topic.', 'Chọn ít nhất một chủ đề.')); PR = { qs: FR.pool(ids, +$('#pn').value), i: 0, c: 0 }; render(); },
    practiceNext: () => render(),
    endPractice: () => { PR = null; render(); },
    startBlitz: () => startBlitz(),
    startExam: () => startExam(),
    workpaper: () => openWork(),
    examResume: () => { X = S.exam; render(); },
    examDrop: () => modal(`<p>${tt('Discard the unfinished paper?', 'Bỏ đề đang làm dở?')}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Keep it', 'Giữ lại')}</button><button class="btn acc" data-a="examDropYes">${tt('Discard', 'Bỏ đề')}</button></div>`),
    examDropYes: () => { S.exam = null; save(); closeModal(); render(); },
    beginNew: () => { const f = modalCb.begin; modalCb.begin = null; closeModal(); if (f) f(); },
    genClient: () => genClient(),
    preset: d => genPaper(FR.gen.presets.find(p => p.id === d.id).spec()),
    genPaper: () => genCustom(),
    openCode: () => openCode($('#gCode').value),
    retake: d => openCode(d.code),
    weakPaper: d => genPaper({ topics: d.topics.split(','), a: 10, b: 0, c: 0, timed: false }),
    toggleCustom: (d, el) => { const box = el.closest('details'); box.open = !box.open; custom = box.open; },
    longStart: d => longStart(d.id, +d.n || 0),
    longGroup: d => { longOpen = longOpen === d.k ? '' : d.k; const v = $('#view'), y = v ? v.scrollTop : 0; render(); if ($('#view')) $('#view').scrollTop = y; },
    longDiscard: () => { const f = modalCb.longStart; modalCb.longStart = null; closeModal(); if (f) f(); },
    longResume: () => { LQ = S.lq; render(); },
    longClose: () => { LQ = null; render(); },
    buy: d => { const p = PERKS.find(x => x[0] === d.k); if (S.cash < p[3]) return; S.cash -= p[3]; S.items[d.k]++; SFX.ok(); save(); render(); },
    ending: d => { const e = G.endings.find(x => x.id === d.id); modal(`<h2>${t(e.name)}</h2><p>${t(e.text)}</p><button class="btn" data-a="close">${tt('Close', 'Đóng')}</button>`); },
    storyReset: () => { modal(`<p>${tt('Clear your six ethics choices and reset reputation? Calls for clients you finish again will ring again.', 'Xóa sáu lựa chọn đạo đức và đặt lại uy tín? Cuộc gọi sẽ đến lại khi bạn làm lại khách hàng.')}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Cancel', 'Hủy')}</button><button class="btn" data-a="storyResetYes">${tt('Reset', 'Đặt lại')}</button></div>`); },
    storyResetYes: () => { S.story = { rep: G.STORY_START.rep, rel: G.STORY_START.rel, choices: {}, flags: {} }; save(); closeModal(); render(); },
    exportSave: () => { $('#saveTxt').value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); toast(tt('Code created. Copy and keep it safe.', 'Đã tạo mã. Hãy sao chép và cất giữ.')); },
    importSave: () => { try { const s = JSON.parse(decodeURIComponent(escape(atob($('#saveTxt').value.trim())))); if (s.v !== 1) throw 0; localStorage.setItem(KEY, JSON.stringify(s)); S = load(); closeModal(); render(); toast(tt('Progress imported.', 'Đã nhập tiến độ.')); } catch (e) { toast(tt('That code is not valid.', 'Mã không hợp lệ.')); } },
    resetSave: () => { modal(`<p>${tt('Delete all progress, cash and achievements? This cannot be undone.', 'Xóa toàn bộ tiến độ, tiền và thành tích? Không thể hoàn tác.')}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="close">${tt('Cancel', 'Hủy')}</button><button class="btn" style="background:var(--bad)" data-a="resetYes">${tt('Delete', 'Xóa')}</button></div>`); },
    resetYes: () => { localStorage.removeItem(KEY); S = DEF(); closeModal(); app = 'home'; render(); }
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
    const f = H[el.dataset.a]; if (f) { e.preventDefault(); f(el.dataset, el); }
  });
  document.addEventListener('keydown', e => {
    const tag = (document.activeElement || {}).tagName;
    if (CBE.isOpen()) return;
    if ($('#modal')) { if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'nameIn') H.startJob(); return; }
    if (e.key === 'Escape' && app !== 'home') return go('home');
    if (e.key === 'Escape' && upMode) return H.upEnd();
    if (e.key === 'Escape' && decorating) return decoEnd();
    if (app === 'home') {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === ' ' && tag !== 'BUTTON') { e.preventDefault(); return World.hurry(); }
      if (e.key === 'Enter' && tag !== 'BUTTON') { const n = World.near(); if (n) onArrive(n); return; }
      if (World.key(e.key.length === 1 ? e.key.toLowerCase() : e.key)) { e.preventDefault(); intent = null; asking = null; seenKeys(); }
      return;
    }
    if (e.key === 'Enter') {
      const nx = $('#nextBtn'); if (nx) { e.preventDefault(); return nx.click(); }
      const sb = $('#sendBtn'); if (sb && A && !A.done && (tag === 'INPUT' || tag === 'BODY' || tag === 'BUTTON')) { e.preventDefault(); return sb.click(); }
    }
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (/^[1-6]$/.test(e.key) && A && !A.done) pick(+e.key - 1);
  });

  window.LP = { state: () => S, go, render, cur: () => A, right: Hands.right, when, pick: (c, e, n) => pickTasks(client(c), e, n), dress, people: P };
  render();
})();
