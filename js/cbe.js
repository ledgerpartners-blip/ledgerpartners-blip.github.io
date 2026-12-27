/* The exam screen: a full-window workspace laid out like a computer-based exam.
   Exhibits on the left, answer on the right, spreadsheet, word processor, calculator,
   scratch pad, flags and a question navigator. It is a practice simulation. */
(function () {
  const FR = window.FR, U = FR.U, SH = FR.sheet, XL = window.XL;
  const CBE = (window.CBE = {});
  let env = null, spec = null, root = null, key = '', timer = null, saveT = null;
  let ui = { tab: 'sheet', ex: 0, pane: 'q', active: 'B1', split: 46, sheet: '', zoom: 100, rib: 'home' };

  CBE.init = e => { env = e; };
  CBE.isOpen = () => !!root;
  const t = x => env.t(x), tt = (en, vi) => env.tt(en, vi), esc = s => env.esc(s);
  const item = () => spec.items[spec.i];
  const changed = () => { clearTimeout(saveT); saveT = setTimeout(() => spec && spec.onChange(), 300); };

  CBE.answered = function (it) {
    if (it.long) return Object.keys(it.typed || {}).some(k => String(it.typed[k]).trim() !== '');
    const r = it.resp;
    if (r == null) return false;
    if (Array.isArray(r)) return r.length > 0;
    if (typeof r === 'object') return r.dr != null && r.cr != null;
    return String(r).trim() !== '';
  };

  CBE.open = function (s) {
    spec = s;
    const k = [s.code, s.i, env.lang(), s.items[s.i].q ? s.items[s.i].q.id : ''].join('|');
    if (!root) {
      root = document.createElement('div'); root.id = 'cbe';
      root.addEventListener('click', onClick);
      root.addEventListener('input', onInput);
      root.addEventListener('change', onInput);
      root.addEventListener('keydown', onKey);
      root.addEventListener('focusin', onFocus);
      root.addEventListener('focusout', onBlur);
      root.addEventListener('pointerdown', onDown);
      root.addEventListener('dblclick', onDbl);
      root.addEventListener('contextmenu', onMenu);
      ['copy', 'cut'].forEach(n => root.addEventListener(n, onCopy));
      root.addEventListener('paste', onPaste);
      root.addEventListener('pointerover', onOver);
      root.addEventListener('pointermove', e => { if (e.target.dataset && e.target.dataset.tip && !e.buttons) bubble(e.target.dataset.tip, e.clientX, e.clientY); });
      document.body.appendChild(root);
      key = '';
    }
    if (k !== key) { if (!key.startsWith(s.code + '|' + s.i + '|')) ui = Object.assign(ui, { tab: 'sheet', ex: 0, pane: 'q', active: '', far: '', mode: 'ready', tabCol: null, sheet: '', home: null, box: null, at: null, brush: null, chart: null, sf: false }); clip = null; before = null; picking = null; key = k; draw(); }
    clearInterval(timer);
    timer = setInterval(tick, 500);
    tick();
  };
  CBE.close = function () {
    if (root && spec && item() && item().long && model) commit();
    clearInterval(timer);
    if (root) root.remove();
    root = null; spec = null; key = '';
  };
  const left = () => Math.max(0, Math.round((spec.end - Date.now()) / 1000));
  const clock = s => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  function tick() {
    if (!spec || !spec.end) return;
    const el = root.querySelector('#cbeClock');
    if (el) { el.textContent = clock(left()); el.classList.toggle('low', left() < 300); }
    if (Date.now() >= spec.end) { clearInterval(timer); spec.onFinish(); }
  }

  /* ---------- Drawing ---------- */
  const btn = (c, label, extra = '') => `<button class="cb" data-c="${c}" ${extra}>${label}</button>`;
  function draw() {
    const it = item(), n = spec.items.length, single = !it.long && !it.kase;
    if (it.long) prepare(it);
    root.innerHTML = `
      <header class="cbe-top"><div class="grow"><b>${spec.title}</b> <span class="cbe-code">${esc(spec.code)}</span></div>
        ${spec.end ? `<div class="cbe-time">${tt('Time remaining', 'Còn lại')} <b id="cbeClock">${clock(left())}</b></div>` : ''}
        ${spec.practice ? '' : `<div class="cbe-num">${tt(`Question ${spec.i + 1} of ${n}`, `Câu ${spec.i + 1}/${n}`)}</div>
        <button class="cb flag ${it.flag ? 'on' : ''}" data-c="flag" aria-pressed="${!!it.flag}">⚑ ${tt('Flag for review', 'Cắm cờ')}</button>`}</header>
      <div class="cbe-tools">${btn('calc', tt('Calculator', 'Máy tính'))}${btn('pad', tt('Scratch pad', 'Giấy nháp'))}${btn('lang', { en: 'EN', both: 'EN + VI', tap: 'Tap VI' }[env.lang()])}<span class="grow"></span>${btn('exit', spec.work ? tt('Back', 'Quay lại') : tt('Save and exit', 'Lưu và thoát'))}</div>
      ${single ? '' : `<div class="cbe-panes">${['q', 'a'].map(p => `<button data-c="pane" data-v="${p}" class="${ui.pane === p ? 'on' : ''}">${p === 'q' ? tt('Question', 'Đề bài') : tt('Answer', 'Trả lời')}</button>`).join('')}</div>`}
      <main class="cbe-main ${single ? 'single' : ''}" data-pane="${ui.pane}" style="--split:${ui.split}%">
        ${single ? '' : `<section class="cbe-left">${spec.work ? `<div class="cbe-scroll">${spec.work.html}<div id="wpHint"></div></div>` : it.long ? exhibits(it) : `<div class="cbe-scroll"><div class="cbe-sec">Section B</div><h3>${t(it.kase.title)}</h3>${t(it.kase.scenario)}</div>`}</section><div class="cbe-drag" aria-hidden="true"></div>`}
        <section class="cbe-right">${it.long ? response(it) : objective(it)}</section>
      </main>
      <footer class="cbe-foot">${spec.work ? `<button class="cb" data-c="hint" ${spec.work.hints() ? '' : 'disabled'}>${tt('Ask technical desk', 'Hỏi kỹ thuật')} · <b id="wpHints">${spec.work.hints()}</b></button><span class="grow"></span><button class="cb go" id="cbeSubmit" data-c="finish">${tt('Send to reviewer', 'Gửi rà soát')}</button>` : spec.practice ? `<span class="grow"></span><button class="cb go" id="cbeSubmit" data-c="finish">${tt('Submit for marking', 'Nộp bài chấm điểm')}</button>` :
        `<button class="cb" id="cbeEnd" data-c="finish">${tt('End exam', 'Kết thúc bài')}</button><span class="grow"></span>
        ${btn('prev', '← ' + tt('Previous', 'Trước'), spec.i ? '' : 'disabled')}${btn('nav', '☰ ' + tt('Navigator', 'Danh sách câu'))}<button class="cb go" id="cbeNext" data-c="next" ${spec.i < n - 1 ? '' : 'disabled'}>${tt('Next', 'Tiếp')} →</button>`}</footer>
      <div id="cbeOver"></div>`;
    if (spec.work) root.querySelectorAll('.cbe-left table').forEach(tb => {
      if (!tb.closest('.vi')) tb.insertAdjacentHTML('afterend', `<button class="cb" data-c="pastedom">${tt('Copy into spreadsheet', 'Chép sang bảng tính')}</button>`);
    });
    if (it.long && ui.tab === 'sheet') { index(); refreshSheet(); drawCharts(); }
    if (spec.showPad) pad();
  }

  /* ----- Section A and B ----- */
  function objective(it) {
    const q = it.inst, r = it.resp, struck = it.struck || [];
    const kind = q.type === 'multi' ? tt('Select all that apply', 'Chọn tất cả đáp án đúng') : q.type === 'num' ? tt('Enter a number', 'Nhập số') : q.type === 'je' ? tt('Choose the debit and the credit', 'Chọn tài khoản Nợ và Có') : tt('Select one answer', 'Chọn một đáp án');
    let body = '';
    if (q.type === 'mcq' || q.type === 'multi') {
      body = `<div class="cbe-opts">${q.opts.map((o, i) => {
        const on = q.type === 'mcq' ? r === i : Array.isArray(r) && r.includes(i);
        return `<div class="cbe-opt ${on ? 'on' : ''} ${struck.includes(i) ? 'struck' : ''}"><button class="pick" data-c="opt" data-i="${i}" aria-pressed="${on}"><span class="mark ${q.type === 'multi' ? 'box' : ''}"></span><span>${t(o)}</span></button><button class="strike" data-c="strike" data-i="${i}" title="Strike through" aria-label="Strike through option ${i + 1}">S̶</button></div>`;
      }).join('')}</div>`;
    } else if (q.type === 'num') {
      const unit = FR.unitLabel(q.unit);
      body = `<label class="cbe-num-in">${q.unit === '$' ? '$' : ''}<input id="cbeNumIn" data-f="num" autocomplete="off" inputmode="decimal" value="${esc(r == null ? '' : r)}" aria-label="Answer">${q.unit !== '$' && unit ? t(unit) : ''}</label>${q.dp ? `<div class="cbe-hint">${tt(`Round to ${q.dp} decimal place(s).`, `Làm tròn ${q.dp} chữ số thập phân.`)}</div>` : ''}`;
    } else {
      const opts = sel => `<option value="">—</option>` + q.accts.map((a, i) => `<option value="${i}" ${sel === i ? 'selected' : ''}>${esc(env.ot(FR.accName(a)))}</option>`).join('');
      body = `<div class="cbe-je"><label>Dr <select data-f="dr">${opts(r && r.dr)}</select></label><label>Cr <select data-f="cr">${opts(r && r.cr)}</select></label></div>`;
    }
    return `<div class="cbe-scroll"><div class="cbe-q"><div class="cbe-sec">Section ${it.sec} · 2 marks · ${kind}</div><div class="cbe-qt">${t(q.q)}</div>${body}</div></div>`;
  }

  /* ----- Section C: exhibits ----- */
  const cellText = x => (x && typeof x === 'object' ? t(x) : typeof x === 'number' ? U.fmt(x) : esc(x == null ? '' : x));
  function tabsFor(q) {
    let n = 0;
    const tabs = [{ name: tt('Requirement', 'Yêu cầu'), docs: q.docs.filter(d => d.k === 'text') }];
    q.docs.forEach(d => {
      if (d.k === 'table') { n++; tabs.push({ name: `${tt('Exhibit', 'Phụ lục')} ${n}`, docs: [d] }); }
      if (d.k === 'list') tabs.push({ name: tt('Notes', 'Thuyết minh'), docs: [d] });
    });
    return tabs;
  }
  function exhibit(q, d) {
    if (d.k === 'text') return `<p>${t(d.x)}</p>`;
    if (d.k === 'list') return `<ol class="cbe-notes">${d.items.map(i => `<li>${t(i)}</li>`).join('')}</ol>`;
    const i = q.docs.indexOf(d);
    return `<table class="fs"><thead><tr>${d.head.map((h, j) => `<th${j ? ' class="n"' : ''}>${cellText(h)}</th>`).join('')}</tr></thead><tbody>${d.rows.map(r => `<tr>${r.map((c, j) => `<td${j ? ' class="n"' : ''}>${cellText(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <button class="cb" data-c="paste" data-i="${i}">${tt('Copy into spreadsheet', 'Chép sang bảng tính')}</button>`;
  }
  function exhibits(it) {
    const tabs = tabsFor(it.q), cur = Math.min(ui.ex, tabs.length - 1);
    const percent = it.q.parts.some(p => p.k === 'sheet' && p.rows.some(r => (r.c || []).some(c => c.dp === 1)));
    return `<div class="cbe-tabs">${tabs.map((x, i) => `<button data-c="ex" data-i="${i}" class="${i === cur ? 'on' : ''}">${x.name}</button>`).join('')}</div>
      <div class="cbe-scroll">${cur === 0 ? `<div class="cbe-sec">Section C · 20 marks</div><h3>${t(it.q.title)}</h3>` : ''}${tabs[cur].docs.map(d => exhibit(it.q, d)).join('')}
      ${cur === 0 ? `<p class="cbe-hint">${tt('Type a figure or a formula such as =B5-B6 or =SUM(B3:B6). The other columns, the workings rows and any new sheet (+ below) are free for your calculations. Only the answer cells (outlined) are marked.', 'Gõ số hoặc công thức như =B5-B6, =SUM(B3:B6). Các cột khác, dòng nháp và trang tính mới (dấu + bên dưới) dùng tùy ý. Chỉ các ô trả lời (có viền) được chấm.')}${percent ? ' ' + tt('For % answers enter 23.5, for example =B3/B2*100.', 'Đáp án % thì nhập 23.5, ví dụ =B3/B2*100.') : ''}</p>` : ''}</div>`;
  }

  /* ----- Section C: the answer side ----- */
  let model = null;
  function prepare(it) {
    base = SH.model(it.q); it.fmt = it.fmt || {}; it.book = it.book || {}; it.book.sheets = it.book.sheets || []; setModel();
    if (!it.cells) { it.cells = {}; Object.keys(base.answers).forEach(id => { if (it.typed[id] != null) it.cells[base.answers[id]] = String(it.typed[id]); }); }
  }
  function response(it) {
    const choices = it.q.parts.filter(p => p.k === 'choice'), write = it.q.parts.find(p => p.k === 'write');
    const tabs = [['sheet', tt('Spreadsheet', 'Bảng tính')]].concat(choices.length ? [['choice', tt('Explanations', 'Giải thích')]] : [], write ? [['write', tt('Word processor', 'Soạn thảo')]] : []);
    let body = '';
    if (ui.tab === 'choice') {
      body = `<div class="cbe-scroll">${choices.map(p => `<div class="cbe-q"><div class="cbe-qt">${t(p.q)} <span class="mk">${p.marks}</span></div><div class="cbe-opts">${p.opts.map((o, i) => `<div class="cbe-opt ${it.typed[p.id] === i ? 'on' : ''}"><button class="pick" data-c="choice" data-id="${p.id}" data-i="${i}" aria-pressed="${it.typed[p.id] === i}"><span class="mark"></span><span>${t(o)}</span></button></div>`).join('')}</div></div>`).join('')}</div>`;
    } else if (ui.tab === 'write') {
      body = `<div class="cbe-doc"><div class="cbe-qt">${t(write.q)}</div><textarea data-f="write" data-id="${write.id}" aria-label="Written answer">${esc(it.typed[write.id] || '')}</textarea><div class="cbe-hint" id="cbeWords">${words(it.typed[write.id])}</div></div>`;
    } else body = sheet(it);
    return `<div class="cbe-tabs">${tabs.map(x => `<button data-c="tab" data-v="${x[0]}" class="${ui.tab === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>${body}`;
  }
  const words = s => { const n = String(s || '').trim().split(/\s+/).filter(Boolean).length; return tt(`${n} words`, `${n} từ`); };

  /* ---------- The spreadsheet ----------
     Works like Excel: one active cell inside a selected block, "ready" until you type,
     fill handle, copy and paste (also to and from Excel), undo, $ references, extra sheets, formats, charts.
     base: the answer sheet's model. model: the model of the sheet on show. Cells of extra sheets are kept as "Name!B3". */
  let base = null, clip = null, before = null, picking = null, tapped = null, lastPtr = 'mouse', downAt = 0, dragged = 0, dirty = false, shut = null, sug = null, asked = null;
  const tds = new Map(), covers = new Map(); let laid = '', hidden = new Set();
  const hist = new WeakMap(), histOf = () => { const it = item(); if (!hist.has(it)) hist.set(it, { undo: [], redo: [] }); return hist.get(it); };
  const tip = (en, vi) => esc(env.lang() === 'en' ? en : `${en} · ${vi}`);
  const small = () => innerWidth < 760;
  /* what belongs to the sheet on show */
  const book = () => item().book, sheetKey = () => ui.sheet || SH.MAIN, part = k => SH.viewOf(book()[k] || (book()[k] = {}), ui.sheet);
  const cellsNow = () => SH.viewOf(item().cells, ui.sheet), fmts = () => SH.viewOf(item().fmt, ui.sheet);
  const here = () => { const b = book(); if (!b.s) b.s = {}; return b.s[sheetKey()] || (b.s[sheetKey()] = {}); };
  const names = () => [SH.MAIN].concat(book().sheets);
  function setModel() { if (ui.sheet && !book().sheets.includes(ui.sheet)) ui.sheet = ''; model = SH.viewModel(base, ui.sheet); }
  /* while a formula is written, its own sheet can differ from the one on show */
  const editSheet = () => (ui.home ? ui.home.sheet : ui.sheet), editCells = () => SH.viewOf(item().cells, editSheet());
  const fill_ = (obj, from) => { Object.keys(obj).forEach(k => delete obj[k]); Object.assign(obj, from); };
  const markTyped = () => SH.typed(item().q, base, item().cells, item().typed);

  function cellHTML(ref) {
    const info = model.info[ref], tail = 'autocomplete="off" autocapitalize="off" spellcheck="false"';
    if (!info || info.type === 'answer') return `<td class="${info ? 'ans' : 'free'}" data-cell="${ref}"><input data-ref="${ref}" ${tail} aria-label="${ref}"></td>`;
    if (info.type === 'pick') return `<td class="ans pick" data-cell="${ref}"><select data-ref="${ref}" aria-label="${ref}"><option value="">${env.lang() === 'en' ? 'Choose account…' : 'Choose account… · Chọn tài khoản…'}</option>${info.list.map(a => `<option value="${esc(a.en)}">${esc(env.ot(a))}</option>`).join('')}</select></td>`;
    if (info.type === 'sum' || info.type === 'given') return `<td class="${info.type}" data-cell="${ref}" data-ref="${ref}" tabindex="-1"><span class="v"></span></td>`;
    return `<td class="lbl ${info.type}" data-cell="${ref}" data-ref="${ref}" tabindex="-1">${info.marks ? `<span class="mk">${info.marks}</span>` : ''}${t(info.text)}</td>`;
  }
  const rowHTML = r => { const h = (here().h || {})[r]; return `<tr ${h ? `style="height:${h}px"` : ''}><th scope="row" data-row="${r}">${r}<i class="rz row" data-rh="${r}"></i></th>${SH.COLS.map(c => cellHTML(c + r)).join('')}</tr>`; };
  const colW = c => (here().w || {})[c] || (ui.sheet ? (small() ? 92 : 100) : c === 'A' ? (small() ? 170 : 270) : small() ? 104 : 118);
  const zoomNow = () => (ui.zoom || 100) / 100;
  const frozen = () => (here().fz == null ? !ui.sheet : here().fz);
  function sheet(it) {
    const rows = SH.rowsNeeded(model, cellsNow()); let body = '';
    for (let r = 1; r <= rows; r++) body += rowHTML(r);
    return `<div id="xlRib">${XL.ribbon(ui.rib || 'home', tip)}</div>
      <div class="xl-bar"><input class="xl-name" id="xlName" data-f="name" value="${ui.active || ''}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Name box" title="${tip('Name box: type a cell or range, then Enter', 'Hộp tên: gõ ô hoặc vùng rồi Enter')}"><button class="xf" data-c="xcancel" title="Cancel (Esc)" aria-label="Cancel" hidden>✕</button><button class="xf ok" data-c="xenter" title="Enter" aria-label="Enter" hidden>✓</button><button class="xl-fx" data-c="fxbox" data-v="" title="${tip('Insert function (Shift+F3)', 'Chèn hàm')}" aria-label="Insert function">fx</button><input id="xlFx" data-f="fx" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Formula bar"></div>
      <div class="xl-wrap ${frozen() ? 'fz' : ''}" style="--aw:${colW('A') + 40}px"><div class="xl-in" style="zoom:${zoomNow()}"><table class="xl ${frozen() ? 'fz' : ''} ${here().ng ? 'nogrid' : ''}"><thead><tr><th data-all="1" aria-label="Select all"></th>${SH.COLS.map(c => `<th scope="col" data-col="${c}" style="width:${colW(c)}px">${c}<i class="rz" data-rz="${c}"></i></th>`).join('')}</tr></thead><tbody>${body}</tbody></table><div class="xl-charts"></div></div></div>
      <div class="xl-tabs">${names().map((n, i) => `<button data-c="sh" data-v="${i ? esc(n) : ''}" class="${(i ? n : '') === ui.sheet ? 'on' : ''}" title="${i ? tip('Click again for rename, duplicate, delete', 'Bấm lần nữa để đổi tên, nhân bản, xóa') : tip('The marked answer sheet', 'Trang trả lời được chấm')}">${esc(n)}</button>`).join('')}<button class="add" data-c="addSheet" title="${tip('New sheet', 'Trang tính mới')}" aria-label="New sheet">+</button></div>
      <div class="xl-foot"><span class="xl-mode" id="xlMode">Ready</span><div class="xl-status" id="xlStatus"></div><span class="xl-stats" id="xlStats"></span><span class="xl-zoom"><button data-c="zoom" data-v="-" aria-label="Zoom out">−</button><b id="xlZoom">${ui.zoom || 100}%</b><button data-c="zoom" data-v="+" aria-label="Zoom in">+</button></span></div>`;
  }
  /* after the sheet has been drawn: remember its cells, then fill them */
  function index() { tds.clear(); laid = ''; root.querySelectorAll('.xl td[data-cell]').forEach(td => tds.set(td.dataset.cell, { td, ref: td.dataset.cell, el: td.querySelector('input,select'), css: '' })); }
  function drawRight() {
    const box = root.querySelector('.cbe-right'); box.innerHTML = response(item());
    if (ui.tab === 'sheet' && item().long) { index(); refreshSheet(); drawCharts(); }
  }
  /* the same sheet again, at the same place (sheets, columns or rows changed) */
  function redraw(top) {
    setModel(); const w = root.querySelector('.xl-wrap'), at = w && !top ? [w.scrollLeft, w.scrollTop] : [0, 0]; drawRight();
    const n = root.querySelector('.xl-wrap'); if (n) { n.scrollLeft = at[0]; n.scrollTop = at[1]; }
    const el = ui.active && !ui.home && elAt(ui.active); if (el) { el.focus({ preventScroll: true }); settle(); }
  }
  const inputAt = ref => { const x = tds.get(ref); return x ? x.el : null; };
  const tdAt = ref => { const x = tds.get(ref); return x ? x.td : null; };
  const rowCount = () => root.querySelectorAll('.xl tbody tr').length;
  const area = () => ui.box || SH.rect(ui.active || 'B1', ui.far || ui.active || 'B1');
  const oneCell = () => !ui.box && (!ui.far || ui.far === ui.active) && !mergeAt(ui.active);
  const grid = () => SH.grid(model, cellsNow());
  const editing = () => ui.mode && ui.mode !== 'ready';
  const fmtOf = ref => fmts()[ref] || {};
  const isBlank = v => v == null || String(v).trim() === '';
  const shown = (g, ref, memo) => (isBlank(g[ref]) ? '' : SH.value(g, ref, memo));
  const mergeAt = ref => (ref ? part('mg')[ref] : null), anchor = ref => covers.get(ref) || ref;
  /* what you see when you edit: 20% and dates, not 0.2 and 46022 */
  function editText(ref, raw) {
    if (raw == null) return ''; const f = SH.viewOf(item().fmt, editSheet())[ref] || {}, n = String(raw)[0] === '=' ? null : SH.literal(raw);
    return n == null || (base.info[ref] && !editSheet()) ? String(raw) : f.nf === 'pct' ? U.round(n * 100, 8) + '%' : f.nf === 'date' ? SH.text(n, 'dd/mm/yyyy') : String(raw);
  }
  /* what Excel makes of typed text: 20% becomes 0.2 shown as a percentage, a date becomes a day number.
     Answer cells keep what was typed, because they ask for 23.5 rather than 0.235. */
  function readTyped(ref, raw, sheet_ = ui.sheet) {
    const s = String(raw).trim(), F = SH.viewOf(item().fmt, sheet_), f = F[ref] || {}, set = x => { F[ref] = Object.assign({}, f, x); };
    if (s[0] === '=') {
      if (!f.nf && SH.isDateFormula(s)) set({ nf: 'date' });
      /* =D6+1 looks like D6, as in Excel; the gap between two dates is a number */
      const m = !f.nf && /^=\$?([A-Z]{1,2})\$?(\d+)(?:[-+]([^*/()!"&<>=^]*))?$/.exec(s), a = m && F[m[1] + m[2]], z = m && /^\$?([A-Z]{1,2})\$?(\d+)$/.exec(m[3] || ''), y = z && F[z[1] + z[2]];
      if (a && a.nf && !(a.nf === 'date' && y && y.nf === 'date')) set({ nf: a.nf }); return s;
    }
    if (!sheet_ && base.info[ref]) return s;
    const n = SH.literal(s);
    if (n != null && (/%/.test(s) || f.nf === 'pct')) { if (f.nf !== 'pct') { const d = (/\.(\d+)/.exec(s) || ['', ''])[1].length; set(d ? { nf: 'pct', dp: d } : { nf: 'pct' }); } return String(U.round(n / 100, 10)); }
    if (n != null && /\$/.test(s) && !f.nf) { set({ nf: 'cur' }); return String(n); }
    const d = SH.dateLiteral(s); if (d != null) { if (f.nf !== 'date') set({ nf: 'date' }); return String(d); }
    return s;
  }

  /* ----- history ----- */
  const snap = () => JSON.stringify([item().cells, item().fmt, item().book]);
  const begin = () => { if (before == null) before = snap(); };
  function end() {
    if (before == null) return;
    const now = snap(); if (now !== before) { const h = histOf(); h.undo.push(before); if (h.undo.length > 100) h.undo.shift(); h.redo = []; }
    before = null;
  }
  function restore(text) {
    const it = item(), [cells, fmt, bk] = JSON.parse(text);
    fill_(it.cells, cells); fill_(it.fmt, fmt); fill_(it.book, bk); setModel(); markTyped(); changed();
  }
  function undo(k) {
    commit(); const h = histOf(), from = h[k], to = h[k === 'undo' ? 'redo' : 'undo'];
    if (!from.length) return say(k === 'undo' ? tt('Nothing to undo.', 'Không còn gì để hoàn tác.') : tt('Nothing to redo.', 'Không còn gì để làm lại.'));
    const was = JSON.stringify(item().book); to.push(snap()); restore(from.pop());
    if (was !== JSON.stringify(item().book)) redraw(); else { growRows(); settle(); }
  }
  /* one step that changes the sheet and can be undone */
  function change(f, draw_) { commit(); begin(); const r = f(cellsNow()); markTyped(); end(); changed(); if (draw_) redraw(); else { growRows(); settle(); drawCharts(); } return r; }
  const protectedNote = n => { if (n) say(tt(`${n} protected cell(s) were left unchanged.`, `${n} ô được bảo vệ nên giữ nguyên.`)); };
  let sayT = null;
  function say(html) { const m = root && root.querySelector('#xlMode'); if (!m) return; m.innerHTML = html; m.classList.add('msg'); clearTimeout(sayT); sayT = setTimeout(() => { if (root && root.querySelector('#xlMode')) { root.querySelector('#xlMode').classList.remove('msg'); showMode(); } }, 2600); }
  function showMode() {
    const m = root.querySelector('#xlMode'); if (!m) return;
    if (!m.classList.contains('msg')) m.textContent = { enter: 'Enter', edit: 'Edit' }[ui.mode] || 'Ready';
    root.querySelectorAll('.xf').forEach(b => { b.hidden = !editing(); });
  }

  /* ----- painting ----- */
  const pen = document.createElement('canvas').getContext('2d');
  const px = f => Math.round((f.fs || 11) * 14 / 11), textW = (s, f) => { pen.font = `${f.i ? 'italic ' : ''}${f.b ? '700 ' : ''}${px(f)}px ${f.ff ? `"${f.ff}"` : 'Calibri, "Segoe UI"'}, sans-serif`; return pen.measureText(s).width; };
  /* merged cells and rows hidden by the filter */
  function layout(g, memo) {
    const mg = part('mg'), keys = Object.keys(mg).filter(k => !k.includes('!')), sig = ui.sheet + JSON.stringify(keys.map(k => [k, mg[k]])) + tds.size;
    if (sig !== laid) {
      laid = sig; covers.clear(); tds.forEach(x => { if (x.m) { x.td.removeAttribute('colspan'); x.td.removeAttribute('rowspan'); x.td.classList.remove('cov'); x.m = 0; } });
      keys.forEach(k => { const a = SH.at(k), [w, h] = mg[k], x = tds.get(k); if (!x) return; x.m = 1; x.td.colSpan = w; x.td.rowSpan = h; SH.each({ c1: a.c, c2: Math.min(SH.COLS.length - 1, a.c + w - 1), r1: a.r, r2: a.r + h - 1 }, ref => { if (ref === k) return; covers.set(ref, k); const y = tds.get(ref); if (y) { y.m = 1; y.td.classList.add('cov'); } }); });
    }
    const fl = here().fl, was = hidden; hidden = new Set();
    if (fl) { const k = SH.rect(...fl.k.split(':')); for (let r = k.r1 + 1; r <= k.r2; r++) if (Object.keys(fl.hide).some(c => fl.hide[c].includes(SH.show(shown(g, c + r, memo), fmtOf(c + r))))) hidden.add(r); }
    if (was.size || hidden.size) root.querySelectorAll('.xl tbody tr').forEach((tr, i) => { tr.hidden = hidden.has(i + 1); });
    root.querySelectorAll('.xl .fb').forEach(x => x.remove());
    if (fl) { const k = SH.rect(...fl.k.split(':')); for (let c = k.c1; c <= k.c2; c++) { const td = tdAt(SH.ref(c, k.r1)); if (td) td.insertAdjacentHTML('beforeend', `<button class="fb ${(fl.hide[SH.COLS[c]] || []).length ? 'on' : ''}" data-c="fmenu" data-v="${SH.COLS[c]}" tabindex="-1" aria-label="Filter">▾</button>`); } }
  }
  /* formats that depend on the value */
  function conditions(g, memo) {
    const out = {}, PAINT = { red: { bg: '#f8d2d2', c: '#8c1d18' }, green: { bg: '#d6ead9', c: '#185c37' }, yellow: { bg: '#fff3a3', c: '#6b5200' } };
    (book().cf || []).filter(x => x.s === sheetKey()).forEach(x => {
      const list = []; SH.each(SH.rect(...x.k.split(':')), ref => { if (!isBlank(g[ref])) list.push([ref, SH.value(g, ref, memo)]); });
      const put = (ref, f) => { out[ref] = Object.assign(out[ref] || {}, f); }, nums = list.map(p => p[1]).filter(v => typeof v === 'number'), hi = Math.max(...nums, 0), lo = Math.min(...nums), seen = {};
      list.forEach(([, v]) => { const k = String(v).toLowerCase(); seen[k] = (seen[k] || 0) + 1; });
      list.forEach(([ref, v]) => {
        const n = typeof v === 'number';
        if (x.op === 'bar') { if (n && v > 0 && hi) put(ref, { bar: v / hi }); } else if (x.op === 'scale') { if (n) { const p = hi === lo ? .5 : (v - lo) / (Math.max(...nums) - lo || 1); put(ref, { bg: `rgba(37,125,224,${U.round(.06 + p * .5, 2)})` }); } }
        else if (x.op === 'neg' ? n && v < 0 : x.op === 'gt' ? n && v > x.v : x.op === 'lt' ? n && v < x.v : x.op === 'eq' ? String(v).toLowerCase() === String(x.v).toLowerCase() : seen[String(v).toLowerCase()] > 1) put(ref, PAINT[x.st || 'red']);
      });
    });
    return out;
  }
  const edgeCSS = f => { const L = f.nt ? ['linear-gradient(225deg,#c0392b 5.5px,transparent 6px) 100% 0/9px 9px no-repeat'] : [], add = (a) => L.push(`linear-gradient(#222,#222) ${a} no-repeat`), th = { 1: 1, 2: 2 }; if (f.bt) add(`0 0/100% ${th[f.bt] || 1}px`); if (f.bl) add(`0 0/${th[f.bl] || 1}px 100%`); if (f.br) add(`100% 0/${th[f.br] || 1}px 100%`); if (f.bb === 3) { add('0 100%/100% 1px'); add('0 calc(100% - 3px)/100% 1px'); } else if (f.bb) add(`0 100%/100% ${th[f.bb] || 1}px`); if (f.bar) L.push(`linear-gradient(90deg,#9dc8f7,#cce3fd) 0 50%/${Math.max(2, Math.round(f.bar * 100))}% 72% no-repeat`); return L.join(','); };
  function cssOf(f) {
    let s = ''; const e = edgeCSS(f); if (e || f.bg) s += `background:${e}${e && f.bg ? ',' : ''}${f.bg || ''};`;
    if (e && !f.bg) s += 'background-color:var(--cb,#fff);';
    if (f.b) s += 'font-weight:700;'; if (f.i) s += 'font-style:italic;'; if (f.u) s += 'text-decoration:underline;'; if (f.c) s += `color:${f.c};`; if (f.fs) s += `font-size:${px(f)}px;`; if (f.ff) s += `font-family:"${f.ff}",sans-serif;`;
    if (f.al) s += `text-align:${{ l: 'left', c: 'center', r: 'right' }[f.al]};`; return s;
  }
  /* values are shown everywhere except in the cell being typed in */
  function refreshSheet() {
    const it = item(); if (!it.long || !model || !root.querySelector('.xl')) return;
    const g = grid(), memo = new Map(), focus = document.activeElement, F = Object.assign({}, fmts()), cf = conditions(g, memo), W = SH.COLS.map(colW), notes = part('nt'), fx = root.querySelector('#xlFx'); layout(g, memo);
    tds.forEach(x => {
      const { td, el, ref } = x, f = cf[ref] || notes[ref] ? Object.assign({}, F[ref], cf[ref], notes[ref] ? { nt: 1 } : null) : F[ref] || {}, css = cssOf(f), typing = editing() && !ui.home && ref === ui.active;
      if (x.css !== css) { x.css = css; td.style.cssText = css; td.classList.toggle('al', !!f.al); }
      const nt = !!notes[ref]; if (nt !== !!x.nt) { x.nt = nt; td.classList.toggle('nt', nt); }
      if (!el) { if (td.firstElementChild && td.firstElementChild.className === 'v') td.firstElementChild.textContent = ui.sf ? g[ref] : SH.show(SH.value(g, ref, memo), f); return; }
      if (el.tagName === 'SELECT') { el.value = it.cells[ref] || ''; return; }
      const raw = g[ref], blank = isBlank(raw); if (blank && !x.full && !typing) return; x.full = !blank;
      const v = blank ? '' : SH.value(g, ref, memo), s = v === '' ? '' : ui.sf ? String(raw) : SH.show(v, !f.nf && f.dp == null && !model.info[ref] && /^(19|20)\d\d$/.test(raw) ? { nf: 'plain' } : f); if (!typing && el.value !== s) el.value = s;
      el.classList.toggle('num', typeof v === 'number' && !typing && !ui.sf); el.classList.toggle('mid', typeof v === 'boolean' && !typing); el.classList.toggle('err', SH.isError(v));
      /* long words run over empty cells to the right, or wrap */
      let mode = '', wide = 0; const p = SH.at(ref);
      if (!typing && s && f.wr) mode = 'wv';
      else if (!typing && typeof v === 'string' && (!f.al || f.al === 'l') && !x.m && textW(s, f) + 13 > W[p.c]) { let c = p.c + 1; wide = W[p.c]; while (c < SH.COLS.length && isBlank(g[SH.ref(c, p.r)]) && !covers.has(SH.ref(c, p.r)) && !model.info[SH.ref(c, p.r)]) wide += W[c++]; if (c > p.c + 1) mode = 'ov'; }
      if (mode) { if (!x.sp) { x.sp = document.createElement('span'); td.insertBefore(x.sp, el); } x.sp.className = mode; x.sp.textContent = s; x.sp.style.maxWidth = mode === 'ov' ? wide - 4 + 'px' : ''; } else if (x.sp) { x.sp.remove(); x.sp = null; }
      el.classList.toggle('hid', !!mode); el.classList.toggle('over', mode === 'wv');
    });
    const s = root.querySelector('#xlStatus');
    if (s) {
      const q = it.q;
      if (spec.work) s.innerHTML = spec.work.status(it.cells);
      else if (spec.practice && (q.balance || (q.check && q.check.label))) {
        const v = FR.longValues(q, it.typed).v;
        s.innerHTML = q.balance ? tt(`Balance check (assets − equity and liabilities): <b>${U.fmt(Math.round((v[q.balance[0]] || 0) - (v[q.balance[1]] || 0)))}</b>`, `Kiểm tra cân đối: ${U.fmt(Math.round((v[q.balance[0]] || 0) - (v[q.balance[1]] || 0)))}`) : tt(`${q.check.label.en}: <b>${U.fmt(q.check.val)}</b>`, `${q.check.label.vi}: ${U.fmt(q.check.val)}`);
      } else s.textContent = '';
    }
    if (fx && fx !== focus) { fx.value = ui.active ? editText(ui.active, g[ui.active]) : ''; fx.disabled = !!(ui.active && (model.locked[ui.active] != null || (model.info[ui.active] || {}).type === 'pick')); }
    paint();
  }
  function paint() {
    const table = root.querySelector('.xl'); if (!table) return;
    table.querySelectorAll('.in,.act,.et,.er,.eb,.el,.ants,.at,.ar,.ab').forEach(x => x.classList.remove('in', 'act', 'et', 'er', 'eb', 'el', 'ants', 'at', 'ar', 'ab', 'alf'));
    table.querySelectorAll('th.hot').forEach(x => x.classList.remove('hot'));
    let h = root.querySelector('.fillh'); if (!h) { h = document.createElement('button'); h.type = 'button'; h.tabIndex = -1; h.className = 'fillh'; h.setAttribute('aria-hidden', 'true'); h.title = 'Drag to fill'; }
    const now = ui.active && !ui.home ? fmtOf(ui.active) : {}; [['ff', now.ff || 'Calibri'], ['fs', now.fs || 11], ['nf', XL.formats.find(x => x[0] === (now.nf || ''))[1]]].forEach(([id, v]) => { const el = root.querySelector('#rib_' + id); if (el) el.textContent = v; });
    if (!ui.active || ui.home) { h.remove(); paintRefs(); return showMode(); }
    const k = area(), many = !oneCell();
    const edge = (box, n, cls) => SH.each(box, (ref, c, r) => { const td = tdAt(ref); if (!td || covers.has(ref)) return; const m = mergeAt(ref) || [1, 1]; td.classList.add(cls); if (r === box.r1) td.classList.add(n[0]); if (c + m[0] - 1 >= box.c2) td.classList.add(n[1]); if (r + m[1] - 1 >= box.r2) td.classList.add(n[2]); if (c === box.c1) td.classList.add(n[3]); });
    edge(k, ['et', 'er', 'eb', 'el'], many ? 'in' : 'act');
    const a = tdAt(ui.active); if (a) a.classList.add('act');
    if (clip && clip.it === item() && clip.sheet === ui.sheet) edge(clip.k, ['at', 'ar', 'ab', 'alf'], 'ants');
    for (let c = k.c1; c <= k.c2; c++) table.querySelector(`th[data-col="${SH.COLS[c]}"]`).classList.add('hot');
    for (let r = k.r1; r <= k.r2; r++) { const th = tdAt(SH.ref(0, r)); if (th) th.parentNode.firstElementChild.classList.add('hot'); }
    const corner = tdAt(anchor(SH.ref(k.c2, k.r2))); if (corner && !editing()) corner.appendChild(h); else h.remove();
    const name = root.querySelector('#xlName'); if (name && name !== document.activeElement) name.value = many && !mergeAt(ui.active) ? `${k.r2 - k.r1 + 1}R × ${k.c2 - k.c1 + 1}C` : ui.active;
    const st = root.querySelector('#xlStats');
    if (st) { const x = many ? SH.stats(model, cellsNow(), k) : null; st.innerHTML = x && x.count ? (x.nums ? `Average: <b>${U.fmt(x.avg, Number.isInteger(x.avg) ? 0 : 2)}</b> ` : '') + `Count: <b>${x.count}</b>` + (x.nums ? ` Sum: <b>${SH.show(x.sum)}</b>` : '') : ''; }
    /* buttons show the format of the active cell */
    const f = fmtOf(ui.active); root.querySelectorAll('.xl-rib .xt').forEach(b => { const c = b.dataset.c, v = b.dataset.v; b.classList.toggle('on', c === 'bold' ? !!f.b : c === 'fm' ? !!f[v] : c === 'al' ? f.al === v : c === 'nf' ? f.nf === v : c === 'brush' ? !!ui.brush : c === 'showf' ? !!ui.sf : c === 'filter' ? !!here().fl : c === 'gridl' ? !here().ng : c === 'freeze' ? frozen() : false); });
    paintRefs(); showMode();
  }
  /* the cells a formula uses get coloured outlines while it is being written */
  const RC = ['#2f6fde', '#c0392b', '#8e44ad', '#1e8449', '#b9770e'];
  function paintRefs() {
    root.querySelectorAll('.xl .rf').forEach(x => { x.classList.remove('rf'); x.style.removeProperty('--rc'); });
    const el = document.activeElement, text = editing() && el && 'value' in el ? el.value : ''; if (text[0] !== '=') return;
    let i = 0; const seen = {}, own = editSheet().toLowerCase();
    SH.eachRef(text, r => {
      const s = r.sheet == null ? own : r.sheet.toLowerCase() === SH.MAIN.toLowerCase() ? '' : r.sheet.toLowerCase(), p = r.a[1] + r.a[3], q = r.b ? r.b[1] + r.b[3] : p; if (SH.at(p).c < 0 || SH.at(q).c < 0) return r.m;
      const id = s + p + q, col = seen[id] || (seen[id] = RC[i++ % RC.length]); if (s !== ui.sheet.toLowerCase()) return r.m; const k = SH.rect(p, q); if (k.r2 - k.r1 > 80) return r.m;
      SH.each(k, ref => { const td = tdAt(ref); if (td) { td.classList.add('rf'); td.style.setProperty('--rc', col); } }); return r.m;
    });
  }
  function growRows() {
    const body = root.querySelector('.xl tbody'); if (!body) return;
    const need = Math.min(400, Math.max(SH.rowsNeeded(model, cellsNow()), ui.home ? 0 : ui.far ? SH.at(ui.far).r + 3 : 0, ui.home ? 0 : ui.active ? SH.at(ui.active).r + 3 : 0)), have = rowCount();
    if (need > have) { let h = ''; for (let r = have + 1; r <= need; r++) h += rowHTML(r); body.insertAdjacentHTML('beforeend', h); for (let r = have; r < need; r++) body.rows[r].querySelectorAll('td').forEach(td => tds.set(td.dataset.cell, { td, ref: td.dataset.cell, el: td.querySelector('input,select'), css: '' })); }
  }

  /* ----- selecting ----- */
  const elAt = ref => inputAt(ref) || tdAt(ref);
  /* put the cursor on a cell, ready for typing */
  function focusOn(ref, far) {
    commit(); ref = anchor(ref); ui.active = ref; ui.far = far || ref; ui.box = null; ui.mode = 'ready'; growRows();
    const m = mergeAt(ref), p = SH.at(ref); if (m && !far) ui.far = SH.ref(Math.min(SH.COLS.length - 1, p.c + m[0] - 1), p.r + m[1] - 1);
    const el = elAt(ref); if (el) { el.focus({ preventScroll: true }); reveal(ui.far); }
    settle(); peek();
  }
  function reveal(ref) { const td = tdAt(anchor(ref)); if (td) td.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  /* show the finished value and select it, so typing replaces it */
  function settle() {
    refreshSheet();
    const el = ui.active && elAt(ui.active);
    if (el && el.tagName === 'INPUT' && ui.mode === 'ready' && document.activeElement === el) el.select();
  }
  function extend(ref) { const p = SH.at(ref); if (!p || p.c < 0) return; ui.box = null; ui.far = SH.ref(p.c, Math.min(p.r, rowCount())); paint(); reveal(ui.far); }
  /* a note shows beside its cell */
  function bubble(text, x, y) {
    let b = root.querySelector('.xl-tip'); if (!text) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.className = 'xl-tip'; root.appendChild(b); }
    b.textContent = text; b.style.left = Math.max(6, Math.min(x + 12, innerWidth - b.offsetWidth - 8)) + 'px'; b.style.top = Math.max(6, Math.min(y + 14, innerHeight - b.offsetHeight - 8)) + 'px';
  }
  function peek() { const n = ui.active && part('nt')[ui.active], td = n && tdAt(ui.active); if (td) { const b = td.getBoundingClientRect(); bubble(n, b.right - 12, b.top - 10); } else bubble(''); }

  /* ----- typing ----- */
  function setCell(ref, raw) {
    const it = item(), c = editCells();
    if (!editSheet() && base.locked[ref] != null) return;
    if (String(raw).trim() === '') delete c[ref]; else c[ref] = raw;
    dirty = true; markTyped();
    if (spec.work) root.querySelector('#xlStatus').innerHTML = spec.work.status(it.cells);
    changed();
  }
  /* keep the cell and the formula bar the same while typing in either */
  function mirror(el) { const fx = root.querySelector('#xlFx'), c = ui.home ? null : inputAt(ui.active), o = el === fx ? c : fx; if (o && o !== el) o.value = el.value; }
  function startEdit(ref, mode, text) {
    if (model.locked[ref] != null) return say(tt('This cell is protected.', 'Ô này được bảo vệ.'));
    const el = inputAt(ref); if (!el || el.tagName === 'SELECT') return;
    ui.active = ref; ui.far = ref; ui.box = null; begin(); ui.mode = mode || 'edit'; clip = null; dirty = false;
    el.value = text != null ? text : editText(ref, cellsNow()[ref]); el.classList.remove('num', 'mid', 'hid');
    if (document.activeElement !== el) el.focus({ preventScroll: true });
    el.setSelectionRange(el.value.length, el.value.length); refreshSheet(); if (text != null) { setCell(ref, text); mirror(el); } paintRefs(); suggest(el);
  }
  /* finish typing: tidy the entry the way Excel does */
  function commit() {
    picking = null; hush();
    if (!editing()) { end(); return; }
    ui.mode = 'ready';
    const c = editCells(), ref = ui.active, away = ui.home, s = editSheet(); let raw = c[ref];
    if (raw != null && dirty) {
      raw = String(raw).trim();
      if (/^[+-]/.test(raw) && SH.literal(raw) == null && /[A-Za-z]\d|\d\s*[-+*/]\s*\d/.test(raw)) raw = '=' + raw;
      raw = raw[0] === '=' ? readTyped(ref, SH.tidyFormula(raw, names()), s) : readTyped(ref, raw, s);
      if (raw !== c[ref]) { c[ref] = raw; markTyped(); changed(); }
    }
    dirty = false; end();
    if (away) { ui.home = null; ui.sheet = away.sheet; setModel(); drawRight(); } else { growRows(); drawCharts(); }
  }
  function cancel() {
    if (!editing()) return; const b = before, away = ui.home; ui.mode = 'ready'; picking = null; before = null; dirty = false; hush(); if (away) { ui.home = null; ui.sheet = away.sheet; }
    if (b != null) restore(b); if (away) return redraw(); const el = elAt(ui.active); if (el) el.focus({ preventScroll: true }); settle();
  }

  /* ----- help while writing a formula ----- */
  function hush() { sug = null; const b = root && root.querySelector('.xl-sug'); if (b) b.remove(); }
  function suggest(el) {
    hush(); if (!editing() || el.value[0] !== '=') return;
    const s = el.value.slice(0, el.selectionStart).replace(/"[^"]*"/g, x => '_'.repeat(x.length)); if (s.includes('"')) return;
    const m = /(?:^=|[-+*/^&(,;<>=:]\s*)([A-Za-z][A-Za-z0-9.]*)$/.exec(s), all = Object.keys(SH.functions); let html = '', cls = '';
    const list = m ? all.filter(n => n.startsWith(m[1].toUpperCase())).sort().slice(0, 7) : [];
    if (list.length && !(list.length === 1 && list[0] === m[1].toUpperCase() && !list[0])) {
      sug = { el, list, at: 0, len: m[1].length };
      html = list.map((n, i) => `<button data-c="sug" data-v="${n}" class="${i ? '' : 'on'}"><b>${n}</b><span>${tt(SH.functions[n].en, SH.functions[n].vi)}</span></button>`).join('');
    } else {
      let deep = 0, commas = 0, i = s.length - 1; for (; i >= 0; i--) { const ch = s[i]; if (ch === ')') deep++; else if (ch === '(') { if (!deep) break; deep--; } else if ((ch === ',' || ch === ';') && !deep) commas++; }
      const n = i > 0 && /([A-Za-z][A-Za-z0-9.]*)$/.exec(s.slice(0, i)), f = n && SH.functions[n[1].toUpperCase()]; if (!f) return;
      const args = f.args.split(', '); cls = 'hint'; html = `<div><b>${f.name}</b>(${args.map((a, j) => (j === Math.min(commas, args.length - 1) ? `<b>${esc(a)}</b>` : esc(a))).join(', ')})</div><small>${tt(f.en, f.vi)}</small>`;
    }
    const box = document.createElement('div'), r = el.getBoundingClientRect(); box.className = 'xl-sug ' + cls; box.innerHTML = html; root.appendChild(box);
    const below = r.bottom + box.offsetHeight + 6 < innerHeight; box.style.left = Math.max(6, Math.min(r.left, innerWidth - box.offsetWidth - 8)) + 'px'; box.style.top = (below ? r.bottom + 3 : Math.max(6, r.top - box.offsetHeight - 3)) + 'px';
  }
  function takeName(name) {
    if (!sug) return; const el = sug.el, at = el.selectionStart, from = at - sug.len, add = SH.functions[name].args ? '(' : '()';
    el.value = el.value.slice(0, from) + name + add + el.value.slice(at); const c = from + name.length + add.length; el.setSelectionRange(c, c); picking = null; setCell(ui.active, el.value); mirror(el); paintRefs(); suggest(el);
  }

  /* ----- pointing at cells while writing a formula ----- */
  const formulaBox = () => { const el = document.activeElement; return editing() && el && root.contains(el) && (el.dataset.ref || el.dataset.f === 'fx') && el.value && el.value[0] === '=' ? el : null; };
  const wantsRef = el => picking || /[-+*/(,;&:^=<>]$/.test(el.value.slice(0, el.selectionStart).trim()) || (ui.home && /!$/.test(el.value.slice(0, el.selectionStart)));
  function putRef(el, ref, far) {
    if (!picking) picking = { at: el.selectionStart, len: el.selectionEnd - el.selectionStart, ref };
    const s = (ui.home ? SH.quote(sheetKey()) + '!' : '') + (far && far !== ref ? SH.name(SH.rect(ref, far)) : ref);
    el.value = el.value.slice(0, picking.at) + s + el.value.slice(picking.at + picking.len);
    picking.len = s.length; picking.ref = ref; picking.far = far || ref;
    el.setSelectionRange(picking.at + s.length, picking.at + s.length);
    setCell(ui.active, el.value); mirror(el); paintRefs(); reveal(far || ref); suggest(el);
  }

  /* ----- sheets ----- */
  function goSheet(name) {
    const box = formulaBox();
    if (box && (wantsRef(box) || ui.home)) {
      if (name === ui.sheet) return; const text = box.value, at = box.selectionStart, home = ui.home || { sheet: ui.sheet }; picking = null; hush();
      ui.home = home.sheet === name ? null : home; ui.sheet = name; setModel(); drawRight(); const fx = root.querySelector('#xlFx'); fx.disabled = false; fx.value = text; fx.focus(); fx.setSelectionRange(at, at); mirror(fx); paint(); return suggest(fx);
    }
    commit(); if (name === ui.sheet) return; if (!ui.at) ui.at = {}; ui.at[ui.sheet] = ui.active; ui.sheet = name; ui.active = ui.at[name] || 'A1'; ui.far = ui.active; ui.box = null; redraw(true);
  }
  const cleanName = s => String(s).replace(/[!:\\/?*[\]]/g, '').trim().replace(/^'+|'+$/g, '').slice(0, 28);
  const taken = s => names().some(n => n.toLowerCase() === s.toLowerCase());
  function addSheet(from) {
    commit(); if (book().sheets.length >= 9) return say(tt('Ten sheets is the limit.', 'Tối đa mười trang tính.'));
    let n = 1, name; do { name = from ? `${from} (${++n})` : `Sheet${++n}`; } while (taken(name)); begin(); book().sheets.push(name);
    if (from) { const copy = o => { if (o) Object.keys(o).filter(k => k.startsWith(from + '!')).forEach(k => { o[name + k.slice(from.length)] = JSON.parse(JSON.stringify(o[k])); }); }; [item().cells, item().fmt, book().mg, book().nt].forEach(copy); if (book().s && book().s[from]) book().s[name] = JSON.parse(JSON.stringify(book().s[from])); }
    end(); changed(); ui.at = ui.at || {}; ui.at[ui.sheet] = ui.active; ui.sheet = name; ui.active = ui.far = 'A1'; redraw(true);
  }
  function renameSheet(to) {
    const from = ui.sheet; to = cleanName(to); if (!from || !to || to === from) return; if (taken(to) && to.toLowerCase() !== from.toLowerCase()) return say(tt('That name is already used.', 'Tên này đã có.'));
    begin(); const it = item(), b = book(); fill_(it.cells, SH.renameSheet(it.cells, from, to)); [it.fmt, b.mg, b.nt].forEach(o => o && fill_(o, SH.renameSheet(o, from, to))); b.sheets[b.sheets.indexOf(from)] = to; if (b.s && b.s[from]) { b.s[to] = b.s[from]; delete b.s[from]; }
    ['ch', 'cf'].forEach(k => (b[k] || []).forEach(x => { if (x.s === from) x.s = to; })); ui.sheet = to; end(); changed(); redraw();
  }
  function dropSheet() {
    const from = ui.sheet; if (!from) return; begin(); const it = item(), b = book(); fill_(it.cells, SH.renameSheet(it.cells, from, null)); [it.fmt, b.mg, b.nt].forEach(o => o && fill_(o, SH.renameSheet(o, from, null)));
    b.sheets = b.sheets.filter(x => x !== from); if (b.s) delete b.s[from]; ['ch', 'cf'].forEach(k => { if (b[k]) b[k] = b[k].filter(x => x.s !== from); }); ui.sheet = ''; ui.active = ui.far = (ui.at || {})[''] || 'B1'; setModel(); markTyped(); end(); changed(); redraw(true);
  }

  /* ----- clipboard ----- */
  function doCopy(cut, data) {
    commit(); const k = area(), text = SH.copyText(model, cellsNow(), k), F = fmts(), g = grid(), fm = [], vals = [];
    for (let r = k.r1; r <= k.r2; r++) { fm.push([]); vals.push([]); for (let c = k.c1; c <= k.c2; c++) { const ref = SH.ref(c, r), v = shown(g, ref); fm[fm.length - 1].push(F[ref] || null); vals[vals.length - 1].push(typeof v === 'number' ? String(U.round(v, 10)) : SH.show(v)); } }
    clip = { k, rows: SH.raws(model, cellsNow(), k), fm, vals, text, cut, it: item(), sheet: ui.sheet };
    if (data) data.setData('text/plain', text); else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => {});
    settle(); say(cut ? tt('Cut. Choose where to paste.', 'Đã cắt. Chọn ô để dán.') : tt('Copied. Choose where to paste.', 'Đã sao chép. Chọn ô để dán.'));
  }
  const setFmt = (F, ref, f) => { if (f && Object.keys(f).length) F[ref] = Object.assign({}, f); else delete F[ref]; };
  function doPaste(text, how) {
    const norm = s => String(s).replace(/\r\n?/g, '\n').replace(/\n$/, ''), own = clip && clip.it === item() && (text == null || norm(text) === norm(clip.text)) ? clip : null;
    if (!own && !text) return say(tt('Nothing to paste. Copy some cells first.', 'Chưa có gì để dán. Hãy sao chép trước.'));
    let rows = own ? (how === 'values' || how === 'flip' ? own.vals : own.rows) : SH.parseText(text), fm = own ? own.fm : null, res = null; const flip = a => a[0].map((_, i) => a.map(r => r[i])), move = own && own.cut && !how, home = own && own.sheet === ui.sheet;
    if (how === 'flip') { rows = flip(rows); if (fm) fm = flip(fm); }
    const to = area();
    change(cells => {
      const F = fmts();
      if (how === 'fmt') res = { skipped: 0, rect: { c1: to.c1, r1: to.r1, c2: Math.max(to.c2, to.c1 + rows[0].length - 1), r2: Math.max(to.r2, to.r1 + rows.length - 1) } };
      else {
        if (move && !home) { const S = SH.viewOf(item().cells, own.sheet), SF = SH.viewOf(item().fmt, own.sheet); SH.clear(SH.viewModel(base, own.sheet), S, own.k); SH.each(own.k, ref => delete SF[ref]); }
        res = SH.pasteBlock(model, cells, rows, to, own && (how == null || how === 'formulas') ? own.k : null, move && home);
        if (move && home) SH.each(own.k, ref => delete F[ref]);
      }
      const k = res.rect; if (k.c2 >= SH.COLS.length) k.c2 = SH.COLS.length - 1;
      SH.each(k, (ref, c, r) => {
        if (fm && (how == null || how === 'fmt' || how === 'flip')) setFmt(F, ref, fm[(r - k.r1) % fm.length][(c - k.c1) % fm[0].length]);
        else if (!own && cells[ref] != null && String(cells[ref])[0] !== '=' && model.locked[ref] == null) cells[ref] = readTyped(ref, cells[ref]);
      });
    });
    if (move) clip = null;
    ui.active = SH.ref(res.rect.c1, res.rect.r1); ui.far = SH.ref(res.rect.c2, res.rect.r2);
    const el = elAt(ui.active); if (el) el.focus({ preventScroll: true }); growRows(); settle(); protectedNote(res.skipped);
  }
  function pasteButton(how) {
    if (clip && clip.it === item()) return doPaste(null, how);
    if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(s => root && doPaste(s, how)).catch(() => root && say(tt('Press Ctrl+V to paste from another app.', 'Bấm Ctrl+V để dán từ ứng dụng khác.')));
    else say(tt('Press Ctrl+V to paste.', 'Bấm Ctrl+V để dán.'));
  }
  const gridFocus = e => { const el = e.target; return root && spec && item().long && ui.tab === 'sheet' && ui.active && el.closest && el.closest('.xl') && !editing(); };
  function onCopy(e) { if (!gridFocus(e)) return; e.preventDefault(); doCopy(e.type === 'cut', e.clipboardData); }
  function onPaste(e) { if (!gridFocus(e)) return; e.preventDefault(); doPaste(e.clipboardData.getData('text/plain')); }

  /* ----- filling ----- */
  function fillTo(src, dst) {
    let n = 0; const h = src.r2 - src.r1 + 1, w = src.c2 - src.c1 + 1;
    change(cells => { const F = fmts(); n = SH.fill(model, cells, src, dst, ref => (F[ref] || {}).nf === 'date'); SH.each(dst, (ref, c, r) => { const s = SH.ref(src.c1 + (((c - src.c1) % w) + w) % w, src.r1 + (((r - src.r1) % h) + h) % h); if (s !== ref && (F[s] || F[ref])) setFmt(F, ref, F[s]); }); });
    ui.active = SH.ref(dst.c1, dst.r1); ui.far = SH.ref(dst.c2, dst.r2); const el = elAt(ui.active); if (el) el.focus({ preventScroll: true }); settle(); protectedNote(n);
  }
  function fillKey(way) {
    const k = area(), src = Object.assign({}, k);
    if (way === 'down') { if (k.r1 === k.r2) { if (k.r1 === 1) return; src.r1 = src.r2 = k.r1 - 1; } }
    else if (k.c1 === k.c2) { if (!k.c1) return; src.c1 = src.c2 = k.c1 - 1; }
    /* Ctrl+D copies, it does not count upwards */
    change(cells => { const g = grid(), F = fmts(), out = {}; SH.each(k, (ref, c, r) => { const s = way === 'down' ? [c, src.r1] : [src.c1, r]; if (c === s[0] && r === s[1]) return; const from = SH.ref(s[0], s[1]), raw = g[from]; out[ref] = raw == null ? '' : SH.shift(String(raw), c - s[0], r - s[1]); if (F[from] || F[ref]) setFmt(F, ref, F[from]); }); protectedNote(SH.put(model, cells, out)); });
  }
  function fillDownFar() {
    const k = area(), g = grid(), has = (c, r) => !isBlank(g[SH.ref(c, r)]);
    const c = k.c1 > 0 && has(k.c1 - 1, k.r2 + 1) ? k.c1 - 1 : k.c2 < SH.COLS.length - 1 && has(k.c2 + 1, k.r2 + 1) ? k.c2 + 1 : -1; if (c < 0) return;
    let r = k.r2; while (r < rowCount() && has(c, r + 1)) r++;
    fillTo(k, Object.assign({}, k, { r2: r }));
  }
  function drag(e, onMove, onEnd, off = 0) {
    const go = m => { m.preventDefault(); const w = root && root.querySelector('.xl-wrap'); if (!w) return; const b = w.getBoundingClientRect(); if (m.clientY > b.bottom - 18) w.scrollTop += 14; else if (m.clientY < b.top + 26) w.scrollTop -= 14; if (m.clientX > b.right - 18 && m.clientX - e.clientX > 24) w.scrollLeft += 14; const x = document.elementFromPoint(Math.min(b.right - 4, Math.max(b.left + 4, m.clientX - off)), Math.min(b.bottom - 4, Math.max(b.top + 4, m.clientY))), td = x && x.closest('.xl [data-cell]'), th = x && x.closest('.xl th'); onMove(td ? td.dataset.cell : null, th, m); };
    const stop = m => { removeEventListener('pointermove', go); removeEventListener('pointerup', stop); removeEventListener('pointercancel', stop); if (root && onEnd) onEnd(m); };
    addEventListener('pointermove', go, { passive: false }); addEventListener('pointerup', stop); addEventListener('pointercancel', stop);
  }
  /* follow the pointer until it is let go */
  function track(e, move, done) { const go = m => { m.preventDefault(); move(m.clientX - e.clientX, m.clientY - e.clientY); }, stop = () => { removeEventListener('pointermove', go); removeEventListener('pointerup', stop); removeEventListener('pointercancel', stop); if (root && done) done(); }; addEventListener('pointermove', go, { passive: false }); addEventListener('pointerup', stop); addEventListener('pointercancel', stop); }
  function dragFill(e) {
    e.preventDefault(); const src = area(), touch = e.pointerType !== 'mouse'; let dst = null;
    if (touch) return drag(e, ref => ref && extend(ref), () => { dragged = Date.now(); }, 12);
    drag(e, ref => {
      if (!ref) return; const p = SH.at(ref);
      const dv = p.r > src.r2 ? p.r - src.r2 : p.r < src.r1 ? p.r - src.r1 : 0, dh = p.c > src.c2 ? p.c - src.c2 : p.c < src.c1 ? p.c - src.c1 : 0;
      dst = Object.assign({}, src); if (Math.abs(dv) >= Math.abs(dh)) { if (dv > 0) dst.r2 = p.r; if (dv < 0) dst.r1 = p.r; } else if (dh > 0) dst.c2 = p.c; else dst.c1 = p.c;
      root.querySelectorAll('.xl .ghost').forEach(x => x.classList.remove('ghost')); SH.each(dst, (r_, c, r) => { if (c >= src.c1 && c <= src.c2 && r >= src.r1 && r <= src.r2) return; const td = tdAt(r_); if (td) td.classList.add('ghost'); });
    }, () => { root.querySelectorAll('.xl .ghost').forEach(x => x.classList.remove('ghost')); if (dst && SH.name(dst) !== SH.name(src)) fillTo(src, dst); });
  }

  /* ----- keyboard ----- */
  /* the next cell that can be typed in (Enter, Tab) */
  function move(ref, dc, dr) {
    let { c, r } = SH.at(ref); const m = mergeAt(ref) || [1, 1]; if (dc > 0) c += m[0] - 1; if (dr > 0) r += m[1] - 1;
    for (let k = 0; k < 80; k++) {
      c += dc; r += dr; if (c < 0 || c >= SH.COLS.length || r < 1) return false;
      if (r > rowCount()) { ui.far = SH.ref(c, r); growRows(); }
      const x = SH.ref(c, r); if (inputAt(x) && !covers.has(x) && !hidden.has(r)) { focusOn(x); return true; }
    }
    return false;
  }
  function step(ref, dc, dr) {
    const p = SH.at(ref), m = mergeAt(ref) || [1, 1]; let c = p.c + (dc > 0 ? m[0] - 1 : 0) + dc, r = p.r + (dr > 0 ? m[1] - 1 : 0) + dr, d = dr < 0 ? -1 : 1;
    while (dr && hidden.has(r)) r += d; if (c < 0 || c >= SH.COLS.length || r < 1 || r > 400) return Math.abs(dr) > 1 ? SH.ref(p.c, r < 1 ? 1 : 400) : ref;
    return anchor(SH.ref(c, r));
  }
  /* Ctrl+arrow: to the edge of the block of filled cells */
  function jump(ref, dc, dr) {
    const g = grid(), has = x => !isBlank(g[x]), last = rowCount(), go = x => { const y = step(x, dc, dr); return SH.at(y).r > last ? x : y; }; let cur = ref, nx = go(cur);
    if (nx === cur) return cur; const run = has(cur) && has(nx); cur = nx;
    for (;;) { nx = go(cur); if (nx === cur) return cur; if (run ? !has(nx) : has(cur)) return cur; cur = nx; }
  }
  /* Enter and Tab walk inside a selected block */
  function cycle(across, back) {
    const k = area(), box = ui.box || k, p = SH.at(ui.active), H = k.r2 - k.r1 + 1, W = k.c2 - k.c1 + 1, n = H * W, d = back ? -1 : 1; commit(); let i = across ? (p.r - k.r1) * W + p.c - k.c1 : (p.c - k.c1) * H + p.r - k.r1;
    for (let j = 0; j < n; j++) { i = (i + d + n) % n; const ref = across ? SH.ref(k.c1 + i % W, k.r1 + Math.floor(i / W)) : SH.ref(k.c1 + Math.floor(i / H), k.r1 + i % H); if (inputAt(ref) && !covers.has(ref) && !hidden.has(SH.at(ref).r)) { ui.active = ui.far = ref; ui.box = box; ui.mode = 'ready'; inputAt(ref).focus({ preventScroll: true }); reveal(ref); return settle(); } }
  }
  const lastUsed = () => { const g = cellsNow(); let c = 0, r = 1; Object.keys(g).concat(Object.keys(model.locked)).forEach(k => { const p = k.includes('!') ? null : SH.at(k); if (p) { c = Math.max(c, p.c); r = Math.max(r, p.r); } }); return SH.ref(c, r); };
  const ARROWS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  function gridKey(e) {
    const el = e.target, ref = ui.active, ctrl = e.ctrlKey || e.metaKey, shift = e.shiftKey, k = e.key, low = k.toLowerCase(), arrow = ARROWS[k], isPick = el.tagName === 'SELECT', did = f => { e.preventDefault(); f(); };
    if (!ref) return;
    if (sug && (k === 'ArrowDown' || k === 'ArrowUp')) return did(() => { const b = root.querySelectorAll('.xl-sug button'); sug.at = (sug.at + (k === 'ArrowDown' ? 1 : b.length - 1)) % b.length; b.forEach((x, i) => x.classList.toggle('on', i === sug.at)); });
    if (sug && k === 'Tab') return did(() => takeName(sug.list[sug.at]));
    const box = formulaBox();
    if (k === 'F4' && box) return did(() => { const r = SH.cycle(box.value, box.selectionStart); if (r) { box.value = r.text; box.setSelectionRange(r.caret, r.caret); picking = null; setCell(ref, box.value); mirror(box); paintRefs(); } });
    if (arrow && box && ui.mode === 'enter' && wantsRef(box) && !ctrl && !ui.home) return did(() => { const from = picking ? (shift ? picking.far : picking.ref) : ref, to = step(from, arrow[0], arrow[1]); return shift && picking ? putRef(box, picking.ref, to) : putRef(box, to); });
    if (k === 'Escape') return did(() => { if (sug) return hush(); if (editing()) return cancel(); clip = null; ui.brush = null; closeMenu(); bubble(''); paint(); });
    if (k === 'Enter' && ctrl) return did(() => { const b = area(), text = editing(); commit(); if (!text) return; ui.box = null; const p = SH.at(ref); change(cells => { const raw = cells[ref], out = {}, F = fmts(); SH.each(b, (x, c, r) => { if (x !== ref) { out[x] = raw == null ? '' : SH.shift(String(raw), c - p.c, r - p.r); if (F[ref] && F[ref].nf) F[x] = Object.assign({}, F[x], { nf: F[ref].nf }); } }); protectedNote(SH.put(model, cells, out)); }); ui.active = SH.ref(b.c1, b.r1); ui.far = SH.ref(b.c2, b.r2); elAt(ui.active).focus({ preventScroll: true }); settle(); });
    if ((k === 'Enter' && !e.altKey || k === 'Tab') && !oneCell() && !mergeAt(ref) && !isPick && !ui.home) return did(() => cycle(k === 'Tab', shift));
    if (k === 'Enter' && !e.altKey) return did(() => { const p = SH.at(ref), c = ui.tabCol != null && !shift ? ui.tabCol : p.c; ui.tabCol = null; if (ui.home) commit(); if (!move(SH.ref(c, p.r), 0, shift ? -1 : 1)) focusOn(ref); });
    if (k === 'Tab') { const start = SH.at(ref).c; if (ui.home) commit(); if (move(ref, shift ? -1 : 1, 0)) { e.preventDefault(); if (ui.tabCol == null && !shift) ui.tabCol = start; } return; }
    if (k === 'F3' && shift) return did(() => fxBox(''));
    if (editing()) {
      if (arrow && (ui.mode === 'enter' || arrow[1]) && el.dataset.f !== 'fx') return did(() => { commit(); focusOn(step(ref, arrow[0], arrow[1])); });
      if (k === 'F2') return did(() => { ui.mode = ui.mode === 'edit' ? 'enter' : 'edit'; showMode(); });
      return;
    }
    if (el.dataset.f === 'fx') return;
    if (isPick && (!ctrl && !shift) && (arrow && arrow[1] || k === ' ')) return;
    if (arrow) return did(() => { ui.tabCol = null; const from = shift ? ui.far || ref : ref, to = ctrl ? jump(from, arrow[0], arrow[1]) : step(from, arrow[0], arrow[1]); return shift ? (SH.at(to).r > rowCount() && (ui.far = to, growRows()), extend(to)) : focusOn(to); });
    if (k === 'PageDown' || k === 'PageUp') return did(() => { const d = k === 'PageDown' ? 1 : -1; if (ctrl) { const n = [''].concat(book().sheets), i = n.indexOf(ui.sheet) + d; if (n[i] != null) goSheet(n[i]); return; } const p = SH.at(ref); focusOn(SH.ref(p.c, Math.max(1, Math.min(rowCount(), p.r + d * 15)))); });
    if (k === 'F2') return did(() => (shift ? noteBox() : startEdit(ref)));
    if (k === 'F11') return did(() => (shift ? addSheet() : addChart('col')));
    if (k === 'Delete' || (k === 'Backspace' && el.tagName !== 'INPUT')) return did(() => { change(cells => SH.clear(model, cells, area())); });
    if (k === 'Home') return did(() => focusOn(ctrl ? 'A1' : 'A' + SH.at(ref).r));
    if (k === 'End' && ctrl) return did(() => (shift ? extend(lastUsed()) : focusOn(lastUsed())));
    if (e.altKey && k === '=') return did(() => autoSum());
    if (k === ' ' && (ctrl || shift)) return did(() => { const a = area(), end_ = rowCount(); if (ctrl) focusOn(SH.ref(a.c1, 1), SH.ref(a.c2, end_)); else focusOn('A' + a.r1, SH.COLS[SH.COLS.length - 1] + a.r2); });
    if (ctrl) {
      const code = e.code, f = shift ? { z: () => undo('redo'), l: () => DO.filter(), v: () => pasteButton('values') }[low] || { Digit1: () => setKind('nf', ''), Digit4: () => setKind('nf', 'cur'), Digit5: () => setKind('nf', 'pct'), Digit3: () => setKind('nf', 'date'), Digit7: () => DO.bd('out'), Equal: () => DO.ins('row') }[code]
        : { z: () => undo('undo'), y: () => undo('redo'), d: () => fillKey('down'), r: () => fillKey('right'), b: () => format('b'), i: () => format('i'), u: () => format('u'), a: () => { const g = cellsNow(), reg = region(ref, grid()); if (!isBlank(g[ref]) && ui.sheet && SH.name(reg) !== SH.name(area())) focusOn(SH.ref(reg.c1, reg.r1), SH.ref(reg.c2, reg.r2)); else focusOn('A1', SH.COLS[SH.COLS.length - 1] + rowCount()); }, f: () => findBox(), h: () => findBox(true), 1: () => openMenu('nf', root.querySelector('.xl-bar')), ';': () => DO.today(), '`': () => DO.showf(), '-': () => DO.del('row'), '=': () => DO.ins('row') }[low];
      if (f) return did(f);
      /* cells with labels hold no text to copy, so start the copy here */
      if ((low === 'c' || low === 'x') && el.tagName !== 'INPUT') did(() => doCopy(low === 'x'));
      return;
    }
    if (el.tagName === 'TD' && k.length === 1) did(() => say(tt('This cell is protected.', 'Ô này được bảo vệ.')));
  }

  /* ----- formats ----- */
  function eachFmt(f) { change(() => { const F = fmts(), k = area(); SH.each(k, (ref, c, r) => { const x = Object.assign({}, F[ref]); f(x, ref, c, r, k); Object.keys(x).forEach(n => { if (x[n] === '' || x[n] == null) delete x[n]; }); if (Object.keys(x).length || F[ref]) setFmt(F, ref, x); }); }); }
  function format(kind) {
    const first = fmtOf(ui.active), g = grid();
    eachFmt((f, ref) => {
      if (kind === 'up' || kind === 'down') { const v = shown(g, ref); if (typeof v !== 'number') return; const now = f.dp != null ? f.dp : f.nf === 'pct' ? (Number.isInteger(U.round(v * 100, 4)) ? 0 : 1) : Number.isInteger(U.round(v, 2)) ? 0 : 2; f.dp = Math.max(0, Math.min(6, now + (kind === 'up' ? 1 : -1))); }
      else if (first[kind]) delete f[kind]; else f[kind] = 1;
    });
  }
  const setKind = (k, v) => eachFmt(f => { f[k] = v; if (k === 'nf') delete f.dp; });
  const STYLES = { title: { b: 1, fs: 14, c: '#1f5fbf', bb: 1 }, total: { b: 1, bt: 1, bb: 3 }, input: { c: '#1f5fbf' }, good: { bg: '#d6ead9', c: '#185c37' }, bad: { bg: '#f8d2d2', c: '#8c1d18' }, note: { bg: '#fff3a3' } };
  function autoSum(name = 'SUM') {
    commit(); const k = area(), n = name || 'SUM';
    /* a block of figures: totals go in the row below */
    if (k.r2 > k.r1) return void change(cells => { const out = {}; for (let c = k.c1; c <= k.c2; c++) { const x = SH.COLS[c], last = SH.ref(c, k.r2), empty = isBlank(cells[last]) && model.locked[last] == null; out[empty ? last : SH.ref(c, k.r2 + 1)] = `=${n}(${x}${k.r1}:${x}${empty ? k.r2 - 1 : k.r2})`; } protectedNote(SH.put(model, cells, out)); });
    const ref = ui.active; if (!ref || model.locked[ref] != null || (model.info[ref] || {}).type === 'pick') return;
    const g = grid(), p = SH.at(ref), isN = (c, r) => c >= 0 && r > 0 && typeof shown(g, SH.ref(c, r)) === 'number'; let r = p.r - 1, c = p.c - 1;
    while (isN(p.c, r)) r--; while (isN(c, p.r)) c--;
    startEdit(ref, 'enter', r < p.r - 1 ? `=${n}(${SH.ref(p.c, r + 1)}:${SH.ref(p.c, p.r - 1)})` : c < p.c - 1 ? `=${n}(${SH.ref(c + 1, p.r)}:${SH.ref(p.c - 1, p.r)})` : `=${n}(`);
  }

  /* ----- rows, columns, order ----- */
  const firstFreeCol = () => (ui.sheet ? 0 : 1 + Math.max(0, ...Object.keys(base.locked).concat(Object.values(base.answers)).map(x => SH.at(x).c)));
  function splice(axis, n) {
    const k = area(), at = axis === 'row' ? k.r1 : k.c1 + 1, size = axis === 'row' ? k.r2 - k.r1 + 1 : k.c2 - k.c1 + 1, by = n * size;
    if (axis === 'row' && !ui.sheet && at < base.workStart) return say(tt('Rows of the answer sheet are fixed. Use the workings rows or a new sheet.', 'Các dòng trả lời cố định. Hãy dùng phần nháp hoặc trang tính mới.'));
    if (axis === 'col' && at - 1 < firstFreeCol()) return say(tt('Answer columns are fixed. Use the columns to the right or a new sheet.', 'Các cột trả lời cố định. Hãy dùng cột bên phải hoặc trang tính mới.'));
    if (axis === 'col' && by > 0 && Object.keys(cellsNow()).some(x => !x.includes('!') && SH.at(x).c >= SH.COLS.length - size)) return say(tt('The last columns hold data, so nothing can move right.', 'Các cột cuối đang có dữ liệu nên không chèn được.'));
    change(() => {
      const it = item(), b = book(), s = ui.sheet; [it.cells, it.fmt, b.mg, b.nt].forEach(o => o && fill_(o, SH.splice(o, s, axis, at, by)));
      const i = axis === 'row' ? 1 : 0; if (b.mg) Object.keys(b.mg).forEach(x => { const own = x.includes('!') ? x.slice(0, x.lastIndexOf('!')) : ''; if (own !== s) return; const p = SH.at(x.slice(x.lastIndexOf('!') + 1)), first = i ? p.r : p.c + 1; if (first < at && at < first + b.mg[x][i]) b.mg[x][i] = Math.max(1, b.mg[x][i] + Math.max(by, at - first - b.mg[x][i])); if (b.mg[x][0] === 1 && b.mg[x][1] === 1) delete b.mg[x]; });
      const rng = x => { const y = SH.splice({ [(s ? s + '!' : '') + 'A1000']: '=' + x }, s, axis, at, by), v = Object.values(y)[0]; return v && !v.includes('#') ? v.slice(1) : null; };
      ['ch', 'cf'].forEach(q => { if (b[q]) b[q] = b[q].filter(x => { if (x.s !== sheetKey()) return true; const y = rng(x.k); if (y) x.k = y; return !!y; }); });
      const h = here(); if (h.fl) { const y = rng(h.fl.k); if (y) h.fl.k = y; else delete h.fl; }
      ['w', 'h'].forEach(q => { if (!h[q] || (q === 'h') !== (axis === 'row')) return; const o = {}; Object.keys(h[q]).forEach(x => { const p = q === 'h' ? +x : SH.COLS.indexOf(x) + 1, to = p < at ? p : by < 0 && p < at - by ? null : p + by; if (to) o[q === 'h' ? to : SH.COLS[to - 1]] = h[q][x]; }); h[q] = o; });
    }, true);
  }
  /* the block of filled cells around one cell */
  function region(ref, g) {
    const p = SH.at(ref), k = { c1: p.c, c2: p.c, r1: p.r, r2: p.r }, any = (c1, c2, r1, r2) => { for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (!isBlank(g[SH.ref(c, r)])) return true; return false; };
    for (let go = true; go;) { go = false; if (k.c1 > 0 && any(k.c1 - 1, k.c1 - 1, k.r1, k.r2)) { k.c1--; go = true; } if (k.c2 < SH.COLS.length - 1 && any(k.c2 + 1, k.c2 + 1, k.r1, k.r2)) { k.c2++; go = true; } if (k.r1 > 1 && any(k.c1, k.c2, k.r1 - 1, k.r1 - 1)) { k.r1--; go = true; } if (any(k.c1, k.c2, k.r2 + 1, k.r2 + 1)) { k.r2++; go = true; } }
    return k;
  }
  const chosen = () => (oneCell() ? region(ui.active, grid()) : area());
  const hasHead = (k, g) => { if (k.r2 <= k.r1) return false; for (let c = k.c1; c <= k.c2; c++) { const a = shown(g, SH.ref(c, k.r1)), b = shown(g, SH.ref(c, k.r1 + 1)); if (typeof a === 'string' && a !== '' && typeof b === 'number') return true; } return false; };
  const fixed = k => { let bad = false; SH.each(k, ref => { if (model.info[ref] || model.locked[ref] != null || covers.has(ref) || mergeAt(ref)) bad = true; }); if (bad) say(tt('This block holds protected or merged cells.', 'Vùng này có ô được bảo vệ hoặc ô đã gộp.')); return bad; };
  /* put the rows of a block in a new order; order lists old row numbers */
  function reorder(k, order) { change(cells => { const F = fmts(), old = {}, of = {}; SH.each(k, ref => { old[ref] = cells[ref]; of[ref] = F[ref]; delete cells[ref]; delete F[ref]; }); order.forEach((from, i) => { for (let c = k.c1; c <= k.c2; c++) { const a = SH.ref(c, from), b = SH.ref(c, k.r1 + i); if (old[a] != null) cells[b] = SH.shift(String(old[a]), 0, k.r1 + i - from); if (of[a]) F[b] = of[a]; } }); }); }
  function sortBy(way, k, c) {
    commit(); const g = grid(), memo = new Map(); k = k || chosen(); if (k.r1 === k.r2) return say(tt('Select the rows to sort first.', 'Hãy chọn các dòng cần sắp xếp.')); if (hasHead(k, g)) k = Object.assign({}, k, { r1: k.r1 + 1 }); if (fixed(k)) return;
    c = c == null ? Math.max(k.c1, Math.min(k.c2, SH.at(ui.active).c)) : c; const rank = v => (v === '' || v == null ? 9 : typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2), d = way === 'down' ? -1 : 1, rows = [];
    for (let r = k.r1; r <= k.r2; r++) rows.push([r, shown(g, SH.ref(c, r), memo)]);
    rows.sort((a, b) => { const x = rank(a[1]), y = rank(b[1]); if (x === 9 || y === 9) return x - y; if (x !== y) return (x - y) * d; return (typeof a[1] === 'string' ? a[1].localeCompare(b[1]) : a[1] - b[1]) * d || a[0] - b[0]; }); reorder(k, rows.map(x => x[0]));
  }

  /* ----- charts ----- */
  function drawCharts() {
    const layer = root && root.querySelector('.xl-charts'); if (!layer) return; const list = (book().ch || []).filter(c => c.s === sheetKey()); if (!list.length && !layer.childElementCount) return; const g = grid(), memo = new Map();
    layer.innerHTML = list.map(c => { const k = SH.rect(...c.k.split(':')), rows = []; for (let r = k.r1; r <= k.r2; r++) { if (hidden.has(r)) continue; rows.push([]); for (let x = k.c1; x <= k.c2; x++) rows[rows.length - 1].push(shown(g, SH.ref(x, r), memo)); }
      return `<div class="xl-chart ${ui.chart === c.id ? 'on' : ''}" data-chart="${c.id}" tabindex="0" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px" aria-label="Chart">${XL.chart(c, rows.length ? rows : [['']], esc)}<div class="bar">${['col', 'bar', 'line', 'pie'].map(x => `<button data-c="chType" data-v="${x}" class="${c.t === x ? 'on' : ''}" aria-label="${x}">${XL.svg(x)}</button>`).join('')}<button data-c="chFlip" title="${tip('Switch row/column', 'Đổi dòng/cột')}" aria-label="Switch row/column">⇄</button><button data-c="chTitle" title="${tip('Chart title', 'Tiêu đề')}" aria-label="Chart title">T</button><button data-c="chDel" title="${tip('Delete chart', 'Xóa biểu đồ')}" aria-label="Delete chart">×</button></div><i class="grip"></i></div>`; }).join('');
  }
  function addChart(type) {
    commit(); const k = chosen(), g = grid(); let n = 0; SH.each(k, ref => { if (typeof shown(g, ref) === 'number') n++; });
    if (!n) return say(tt('Select cells with numbers first, then choose a chart.', 'Hãy chọn vùng có số rồi chọn biểu đồ.'));
    const w = root.querySelector('.xl-wrap'), z = zoomNow(), W = small() ? 300 : 440, H = small() ? 230 : 280, td = tdAt(SH.ref(k.c2, k.r1)), right = td.offsetLeft + td.offsetWidth + 14, id = 'c' + Date.now().toString(36);
    const fits = (right + W) * z < w.scrollLeft + w.clientWidth, low = tdAt(SH.ref(k.c1, k.r2)), x = fits ? right : Math.max(44, w.scrollLeft / z + (w.clientWidth / z - W) / 2), y = fits ? Math.max(28, td.offsetTop) : low.offsetTop + low.offsetHeight + 10;
    begin(); (book().ch || (book().ch = [])).push({ id, s: sheetKey(), t: type, k: SH.ref(k.c1, k.r1) + ':' + SH.ref(k.c2, k.r2), title: '', x: Math.round(x), y: Math.round(y), w: W, h: H }); end(); changed(); ui.chart = id; drawCharts();
    const el = root.querySelector(`[data-chart="${id}"]`); el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); el.focus({ preventScroll: true });
  }
  const chartOf = el => { const id = el.closest('[data-chart]').dataset.chart; return book().ch.find(c => c.id === id); };
  function chartDown(e, box) {
    if (e.target.closest('button')) return; e.preventDefault(); commit(); const c = chartOf(box), z = zoomNow(), x = c.x, y = c.y, w = c.w, h = c.h, size = e.target.closest('.grip'); ui.chart = c.id; root.querySelectorAll('.xl-chart').forEach(q => q.classList.toggle('on', q === box)); box.focus({ preventScroll: true }); begin(); bubble('');
    track(e, (dx, dy) => { if (size) { c.w = Math.max(220, w + dx / z); c.h = Math.max(160, h + dy / z); box.style.width = c.w + 'px'; box.style.height = c.h + 'px'; } else { c.x = Math.max(0, x + dx / z); c.y = Math.max(0, y + dy / z); box.style.left = c.x + 'px'; box.style.top = c.y + 'px'; } }, () => { ['x', 'y', 'w', 'h'].forEach(k => { c[k] = Math.round(c[k]); }); end(); changed(); if (size) drawCharts(); });
  }
  const chartDo = (el, f) => { const c = chartOf(el); begin(); f(c); end(); changed(); drawCharts(); const x = root.querySelector(`[data-chart="${c.id}"]`); if (x) x.focus({ preventScroll: true }); };

  /* ----- menus and small windows ----- */
  function closeMenu() { const m = root && root.querySelector('.xl-menu'); if (m) m.remove(); }
  function showMenu(html, x, y, id) { closeMenu(); const m = document.createElement('div'); m.className = 'xl-menu'; m.dataset.id = id || ''; m.innerHTML = html; root.appendChild(m); m.style.left = Math.max(6, Math.min(x, innerWidth - m.offsetWidth - 8)) + 'px'; m.style.top = Math.max(6, Math.min(y, innerHeight - m.offsetHeight - 8)) + 'px'; return m; }
  function openMenu(name, el) { if (shut === name) { shut = null; return; } const b = el.getBoundingClientRect(); showMenu(XL.menu(name, tt, ui.active ? fmtOf(ui.active) : {}), b.left, b.bottom + 3, name); }
  function onMenu(e) {
    if (e.target.closest('.xl-chart, .xl-tabs, .xl-rib')) { e.preventDefault(); const s = e.target.closest('[data-c="sh"]'); if (s) { goSheet(s.dataset.v); if (s.dataset.v) { const m = showMenu(XL.menu('sheet', tt), e.clientX, e.clientY, 'sheet'); m.style.top = e.clientY - m.offsetHeight - 6 + 'px'; } } return; }
    const td = e.target.closest('.xl td'), th = e.target.closest('.xl th'); if (!(td || th) || editing()) return; e.preventDefault(); closeMenu();
    /* a tap on selected text also raises this event on phones: only a long press opens the menu */
    if (lastPtr !== 'mouse' && Date.now() - downAt < 450) return;
    const p = td ? SH.at(td.dataset.cell) : null, k = area();
    if (td) { if (!ui.active || !(p.c >= k.c1 && p.c <= k.c2 && p.r >= k.r1 && p.r <= k.r2)) focusOn(td.dataset.cell); } else { if (th.dataset.all) return; const hot = th.classList.contains('hot') && (th.dataset.col ? k.r1 === 1 : k.c1 === 0); if (!hot) wholeLine(th); }
    showMenu(XL.menu(td ? 'cell' : th.dataset.col ? 'col' : 'row', tt), e.clientX, e.clientY, 'cell');
  }
  /* a window with a few boxes to fill in */
  function ask(title, fields, ok, extra = '') {
    asked = ok; dialog(`<h3>${title}</h3>${fields.map((f, i) => `<label class="xl-ask"><span>${f[0]}</span>${f[2] === 'area' ? `<textarea data-ask="${i}" rows="3">${esc(f[1])}</textarea>` : f[2] ? `<select data-ask="${i}">${f[2].map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select>` : `<input data-ask="${i}" value="${esc(f[1])}" autocomplete="off">`}</label>`).join('')}${extra}<p class="cbe-hint" id="askNote"></p>`, `<span class="grow"></span>${btn('shutOver', tt('Cancel', 'Hủy'))}<button class="cb go" data-c="askOk">OK</button>`);
    const f = root.querySelector('[data-ask]'); f.focus(); if (f.select) f.select();
  }
  const back = () => { over(''); const el = ui.active && root.querySelector('.xl') && elAt(ui.active); if (el) { el.focus({ preventScroll: true }); settle(); } };
  function askOk() { const v = [...root.querySelectorAll('[data-ask]')].map(x => x.value), f = asked, bad = f(v); if (bad) { root.querySelector('#askNote').innerHTML = bad; return; } if (root.querySelector('#askNote')) back(); }
  const readNum = s => { const n = SH.literal(s); return n; };
  function noteBox() { if (!ui.active) return; commit(); const ref = ui.active, N = part('nt'); ask(tt(`Note on ${ref}`, `Ghi chú cho ${ref}`), [[tt('Text', 'Nội dung'), N[ref] || '', 'area']], v => { change(() => { const M = part('nt'); if (v[0].trim()) M[ref] = v[0].trim().slice(0, 500); else delete M[ref]; }); setTimeout(peek, 0); }); }
  function fxBox(cat) {
    const was = editing() ? null : 1; if (was) commit(); closeMenu(); hush(); const cats = ['', 'Finance', 'Math', 'Statistics', 'Logical', 'Lookup', 'Text', 'Date']; const text = editing() ? (editCells()[ui.active] || '=') : null; ui.fxText = text;
    dialog(`<h3>${tt('Insert function', 'Chèn hàm')}</h3><div class="xl-fsrch"><input data-f="fsearch" placeholder="${tip('Search: npv, average, lease…', 'Tìm: npv, trung bình, thuê…')}" autocomplete="off" aria-label="Search functions"><select data-f="fcat" aria-label="Category">${cats.map(c => `<option value="${c}" ${c === cat ? 'selected' : ''}>${c || 'All'}</option>`).join('')}</select></div><div class="xl-flist" id="xlFlist"></div>`, `<span class="grow"></span>${btn('shutOver', tt('Cancel', 'Hủy'))}`); listFns(); if (!small()) root.querySelector('[data-f="fsearch"]').focus();
  }
  function listFns() {
    const s = root.querySelector('[data-f="fsearch"]').value.trim().toLowerCase(), c = root.querySelector('[data-f="fcat"]').value, l = Object.values(SH.functions).filter(f => (!c || f.cat === c) && (!s || (f.name + ' ' + f.en + ' ' + f.vi).toLowerCase().includes(s))).sort((a, b) => (a.name.toLowerCase().startsWith(s) ? 0 : 1) - (b.name.toLowerCase().startsWith(s) ? 0 : 1) || (a.name < b.name ? -1 : 1));
    root.querySelector('#xlFlist').innerHTML = l.map(f => `<button data-c="fpick" data-v="${f.name}"><b>${f.name}</b><i>(${esc(f.args)})</i><span>${tt(f.en, f.vi)}</span></button>`).join('') || `<p class="cbe-hint">${tt('No function matches.', 'Không có hàm phù hợp.')}</p>`;
  }
  function fpick(n) {
    const t0 = ui.fxText; over(''); const ref = ui.active || 'B1', open = SH.functions[n].args ? '(' : '()'; let text = '=' + n + open; if (t0 && t0[0] === '=' && /[-+*/(,;&^=<>]$/.test(t0.trim())) text = t0 + n + open; startEdit(ref, 'enter', text);
  }
  function findBox(rep) {
    commit(); const old = root.querySelector('#xlFind'); if (old) old.remove();
    float('xlFind', tt('Find and replace', 'Tìm và thay thế'), `<div class="xl-find"><input data-f="find" placeholder="${tip('Find', 'Tìm')}" aria-label="Find" autocomplete="off"><input data-f="repl" placeholder="${tip('Replace with', 'Thay bằng')}" aria-label="Replace with" autocomplete="off"><div>${btn('fnext', tt('Find next', 'Tìm tiếp'))}${btn('frep', tt('Replace', 'Thay'))}${btn('fall', tt('Replace all', 'Thay tất cả'))}</div><p class="cbe-hint" id="xlFound"></p></div>`);
    root.querySelector(rep ? '[data-f="find"]' : '[data-f="find"]').focus();
  }
  const findText = () => { const el = root.querySelector('[data-f="find"]'); return el ? el.value.toLowerCase() : ''; };
  const fits = (g, ref, s) => { const raw = g[ref]; return !isBlank(raw) && (String(raw).toLowerCase().includes(s) || SH.show(SH.value(g, ref), fmtOf(ref)).toLowerCase().includes(s)); };
  function findNext() {
    const s = findText(), g = grid(), note = root.querySelector('#xlFound'); if (!s) return; const n = SH.COLS.length, p = ui.active ? SH.at(ui.active) : { c: -1, r: 1 }, total = rowCount() * n; let i = (p.r - 1) * n + p.c;
    for (let j = 0; j < total; j++) { i = (i + 1) % total; const ref = SH.ref(i % n, Math.floor(i / n) + 1); if (!hidden.has(SH.at(ref).r) && fits(g, ref, s)) { ui.active = ui.far = ref; ui.box = null; reveal(ref); refreshSheet(); note.innerHTML = tt(`Found in ${ref}`, `Tìm thấy ở ${ref}`); return ref; } }
    note.innerHTML = tt('Not found.', 'Không tìm thấy.');
  }
  function replaceIn(refs) {
    const s = findText(), to = root.querySelector('[data-f="repl"]').value, re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'); let n = 0; if (!s) return;
    begin(); const cells = cellsNow(); refs.forEach(ref => { if (model.locked[ref] != null || (model.info[ref] || {}).type === 'pick') return; const raw = cells[ref]; if (raw == null) return; const now = String(raw).replace(re, () => to); if (now !== raw) { n++; if (now.trim() === '') delete cells[ref]; else cells[ref] = now[0] === '=' ? SH.tidyFormula(now, names()) : now; } }); markTyped(); end(); changed(); refreshSheet(); drawCharts();
    root.querySelector('#xlFound').innerHTML = tt(`${n} cell(s) changed.`, `Đã đổi ${n} ô.`);
  }
  function goalBox() {
    if (!ui.active) return; commit(); const raw = cellsNow()[ui.active];
    ask(tt('Goal seek', 'Tìm giá trị mục tiêu'), [[tt('Set cell (has a formula)', 'Ô kết quả (có công thức)'), String(raw)[0] === '=' ? ui.active : ''], [tt('To value', 'Muốn bằng'), ''], [tt('By changing cell', 'Bằng cách đổi ô'), '']], v => {
      const a = v[0].trim().toUpperCase(), b = v[2].trim().toUpperCase(), goal = readNum(v[1]), g = grid(), ok = x => { const p = SH.at(x); return p && p.c >= 0; }; if (!ok(a) || !ok(b) || goal == null) return tt('Enter two cells and a number.', 'Hãy nhập hai ô và một con số.');
      if (String(g[a])[0] !== '=') return tt(`${a} needs a formula.`, `${a} phải có công thức.`); if (model.locked[b] != null || String(g[b] || '')[0] === '=') return tt(`${b} must hold a plain number.`, `${b} phải là một số thường.`);
      const f = x => { g[b] = String(x); const y = SH.value(g, a); return typeof y === 'number' ? y - goal : NaN; }, x0 = SH.literal(g[b] || '0') || 0, w = Math.max(1, Math.abs(x0)); let lo = null, hi = null, last = x0, fy = f(x0);
      const pts = [0]; for (let i = -3; i < 9; i++) pts.push(w * Math.pow(4, i), -w * Math.pow(4, i)); const tried = pts.map(d => x0 + d).concat([.0001, .01, .1, .5, 1]).map(x => [x, f(x)]).filter(p => isFinite(p[1])).sort((p, q) => p[0] - q[0]);
      let best = null; for (let i = 1; i < tried.length; i++) if (tried[i - 1][1] * tried[i][1] <= 0) { const d = Math.min(Math.abs(tried[i][0] - x0), Math.abs(tried[i - 1][0] - x0)); if (!best || d < best.d) best = { d, a: tried[i - 1], b: tried[i] }; } if (!best) return tt('No value found that reaches this goal.', 'Không tìm được giá trị đạt mục tiêu.');
      [lo, hi] = [best.a[0], best.b[0]]; fy = best.a[1]; for (let i = 0; i < 200; i++) { last = (lo + hi) / 2; const y = f(last); if (Math.abs(y) < 1e-9) break; if (fy * y <= 0) hi = last; else { lo = last; fy = y; } }
      if (!(Math.abs(f(last)) < Math.max(1e-4, Math.abs(goal) * 1e-6))) return tt('No value found that reaches this goal.', 'Không tìm được giá trị đạt mục tiêu.');
      over(''); change(cells => { cells[b] = String(U.round(last, 8)); }); focusOn(b); say(tt(`${b} = ${U.fmt(last, 4)}`, `${b} = ${U.fmt(last, 4)}`));
    });
  }
  function filterMenu(c, el) {
    const fl = here().fl, k = SH.rect(...fl.k.split(':')), g = grid(), seen = new Map(), off = fl.hide[c] || []; for (let r = k.r1 + 1; r <= k.r2; r++) { const s = SH.show(shown(g, c + r), fmtOf(c + r)); seen.set(s, 1); }
    const b = el.getBoundingClientRect(); showMenu(`<button data-c="fsort" data-v="up" data-k="${c}"><span>${tt('Sort A to Z', 'Sắp xếp tăng dần')}</span></button><button data-c="fsort" data-v="down" data-k="${c}"><span>${tt('Sort Z to A', 'Sắp xếp giảm dần')}</span></button><hr><div class="xl-checks"><label><input type="checkbox" data-all="1" ${off.length ? '' : 'checked'}> ${tt('Select all', 'Chọn tất cả')}</label>${[...seen.keys()].sort((x, y) => (SH.literal(x) != null && SH.literal(y) != null ? SH.literal(x) - SH.literal(y) : x < y ? -1 : 1)).slice(0, 200).map(s => `<label><input type="checkbox" data-val="${esc(s)}" ${off.includes(s) ? '' : 'checked'}> ${esc(s) || tt('(Blanks)', '(Trống)')}</label>`).join('')}</div><button class="okb" data-c="fapply" data-v="${c}"><span>OK</span></button>`, b.left, b.bottom + 3, 'filter').classList.add('keep');
  }
  function goTo(text) {
    const m = /^(?:'?([^'!]+)'?!)?\$?([A-Za-z]{1,2})\$?(\d+)(?::\$?([A-Za-z]{1,2})\$?(\d+))?$/.exec(text.trim()), bad = () => { say(tt('Type a cell such as B12 or a range such as B3:D9.', 'Gõ ô như B12 hoặc vùng như B3:D9.')); back(); }; if (!m) return bad();
    if (m[1]) { const n = names().find(x => x.toLowerCase() === m[1].toLowerCase()); if (!n) return bad(); goSheet(n === SH.MAIN ? '' : n); } const a = m[2].toUpperCase() + m[3], b = m[4] ? m[4].toUpperCase() + m[5] : a, ok = x => { const p = SH.at(x); return p.c >= 0 && p.r >= 1 && p.r <= 390; }; if (!ok(a) || !ok(b)) return bad();
    const k = SH.rect(a, b); focusOn(SH.ref(k.c1, k.r1), SH.ref(k.c2, k.r2));
  }
  function fitCol(cols) { const g = grid(), memo = new Map(), F = fmts(); begin(); const w = here().w || (here().w = {}); cols.forEach(c => { let m = 40; for (let r = 1; r <= rowCount(); r++) { const ref = c + r, i = model.info[ref]; if (isBlank(g[ref]) || (i && i.type === 'title') || covers.has(ref) || mergeAt(ref)) continue; m = Math.max(m, textW(SH.show(SH.value(g, ref, memo), F[ref] || {}), F[ref] || {}) + (i && i.marks ? 60 : 18)); } w[c] = Math.min(520, Math.ceil(m)); }); end(); changed(); redraw(); }

  /* ----- everything the buttons do ----- */
  const DO = {
    rib: v => { ui.rib = v; root.querySelector('#xlRib').innerHTML = XL.ribbon(v, tip); paint(); },
    menu: (v, el) => { if (el.closest('.xl-menu')) { const b = el.getBoundingClientRect(); return setTimeout(() => showMenu(XL.menu(v, tt, fmtOf(ui.active)), b.left, b.top, v), 0); } openMenu(v, el); },
    fm: v => format(v), al: v => { const on = fmtOf(ui.active).al === v; setKind('al', on ? '' : v); }, nf: v => setKind('nf', v), set: (v, el) => setKind(el.dataset.k, el.dataset.k === 'fs' && v ? +v : v),
    bd: v => eachFmt((f, ref, c, r, k) => { const T = r === k.r1, B = r === k.r2, L = c === k.c1, R = c === k.c2; if (v === 'none') return ['bt', 'bb', 'bl', 'br'].forEach(x => delete f[x]); if (v === 'all') Object.assign(f, { bt: 1, bb: 1, bl: 1, br: 1 }); if (v === 'out' || v === 'thick') { const n = v === 'out' ? 1 : 2; if (T) f.bt = n; if (B) f.bb = n; if (L) f.bl = n; if (R) f.br = n; } if ((v === 'top' || v === 'total') && T) f.bt = 1; if (v === 'bottom' && B) f.bb = 1; if ((v === 'dbl' || v === 'total') && B) f.bb = 3; }),
    style: v => eachFmt(f => { const keep = f.nf, dp = f.dp; Object.keys(f).forEach(k => delete f[k]); if (keep) f.nf = keep; if (dp != null) f.dp = dp; Object.assign(f, STYLES[v] || {}); }),
    clr: v => change(cells => { const F = fmts(), N = part('nt'), k = area(); SH.each(k, ref => { if (v !== 'note') delete F[ref]; if (v !== 'fmt') delete N[ref]; }); if (v === 'all') SH.clear(model, cells, k); }),
    merge: () => { const k = area(), ref = SH.ref(k.c1, k.r1), M = part('mg'), had = []; SH.each(k, x => { if (M[x]) had.push(x); }); if (had.length) return change(() => had.forEach(x => delete part('mg')[x])); if (k.c1 === k.c2 && k.r1 === k.r2) return say(tt('Select two or more cells first.', 'Hãy chọn từ hai ô trở lên.')); if (fixed(k)) return; change(cells => { const F = fmts(); let first = null; SH.each(k, x => { if (!isBlank(cells[x])) { if (first == null) first = cells[x]; delete cells[x]; } }); if (first != null) cells[ref] = first; F[ref] = Object.assign({}, F[ref], { al: 'c' }); part('mg')[ref] = [k.c2 - k.c1 + 1, k.r2 - k.r1 + 1]; }); focusOn(ref); },
    cond: v => {
      const k = area(), s = sheetKey(), name = SH.ref(k.c1, k.r1) + ':' + SH.ref(k.c2, k.r2), add = x => change(() => { (book().cf || (book().cf = [])).push(Object.assign({ s, k: name, op: v }, x)); });
      if (v === 'off') return change(() => { book().cf = (book().cf || []).filter(x => { if (x.s !== s) return true; const q = SH.rect(...x.k.split(':')); return q.c2 < k.c1 || q.c1 > k.c2 || q.r2 < k.r1 || q.r1 > k.r2; }); });
      if (!['gt', 'lt', 'eq'].includes(v)) return add(v === 'neg' ? { st: 'red' } : v === 'dup' ? { st: 'red' } : {});
      const color = [['red', 'Red'], ['green', 'Green'], ['yellow', 'Yellow']]; ask(v === 'gt' ? tt('Highlight cells greater than', 'Tô ô lớn hơn') : v === 'lt' ? tt('Highlight cells less than', 'Tô ô nhỏ hơn') : tt('Highlight cells equal to', 'Tô ô bằng'), [[tt('Value', 'Giá trị'), ''], [tt('Colour', 'Màu'), '', color]], x => { const n = readNum(x[0]); if (v !== 'eq' && n == null) return tt('Enter a number.', 'Hãy nhập một số.'); add({ v: n == null ? x[0] : n, st: x[1] }); });
    },
    ins: v => splice(v, 1), del: v => splice(v, -1), fit: () => { const k = area(); commit(); fitCol(SH.COLS.slice(k.c1, k.c2 + 1)); },
    pasteAs: v => pasteButton(v), brush: () => { if (ui.brush) { ui.brush = null; return paint(); } const k = area(), F = fmts(), rows = []; for (let r = k.r1; r <= k.r2; r++) { rows.push([]); for (let c = k.c1; c <= k.c2; c++) rows[rows.length - 1].push(F[SH.ref(c, r)] || null); } ui.brush = rows; paint(); say(tt('Now select the cells to format.', 'Giờ chọn các ô cần áp định dạng.')); },
    sort: v => sortBy(v), filter: () => { commit(); const h = here(); if (h.fl) return change(() => { delete here().fl; }); const k = chosen(); if (k.r1 === k.r2) return say(tt('Select a table with a header row first.', 'Hãy chọn bảng có dòng tiêu đề.')); change(() => { here().fl = { k: SH.ref(k.c1, k.r1) + ':' + SH.ref(k.c2, k.r2), hide: {} }; }); },
    fmenu: (v, el) => { if (shut === 'filter') { shut = null; return; } commit(); filterMenu(v, el); }, fsort: (v, el) => { const c = el.dataset.k, k = SH.rect(...here().fl.k.split(':')); closeMenu(); sortBy(v, Object.assign({}, k, { r1: k.r1 + 1 }), SH.COLS.indexOf(c)); },
    fapply: v => { const off = [...root.querySelectorAll('.xl-menu [data-val]')].filter(x => !x.checked).map(x => x.dataset.val); closeMenu(); change(() => { const f = here().fl; if (off.length) f.hide[v] = off; else delete f.hide[v]; }); if (hidden.size) say(tt(`${hidden.size} row(s) hidden.`, `Đã ẩn ${hidden.size} dòng.`)); },
    dedupe: () => { commit(); const g = grid(); let k = chosen(); if (hasHead(k, g)) k = Object.assign({}, k, { r1: k.r1 + 1 }); if (fixed(k)) return; const seen = new Set(), keep = []; for (let r = k.r1; r <= k.r2; r++) { const s = []; for (let c = k.c1; c <= k.c2; c++) s.push(String(shown(g, SH.ref(c, r))).toLowerCase()); const id = JSON.stringify(s); if (!seen.has(id)) { seen.add(id); keep.push(r); } } const n = k.r2 - k.r1 + 1 - keep.length; if (n) reorder(k, keep); say(tt(`${n} duplicate row(s) removed.`, `Đã xóa ${n} dòng trùng.`)); },
    goal: goalBox, find: () => findBox(), fnext: findNext, frep: () => { const g = grid(), s = findText(); if (ui.active && s && fits(g, ui.active, s)) replaceIn([ui.active]); findNext(); }, fall: () => { const refs = []; tds.forEach((_, r) => refs.push(r)); replaceIn(refs); },
    fxbox: v => fxBox(v), fpick, sug: v => takeName(v), note: noteBox, today: () => { if (!ui.active || model.locked[ui.active] != null) return; change(cells => { cells[ui.active] = String(SH.today()); const F = fmts(); F[ui.active] = Object.assign({}, F[ui.active], { nf: 'date' }); }); },
    showf: () => { commit(); ui.sf = !ui.sf; refreshSheet(); }, gridl: () => { here().ng = !here().ng; changed(); redraw(); }, freeze: () => { here().fz = !frozen(); changed(); redraw(); },
    zoom: v => { const list = [50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200], i = list.indexOf(ui.zoom || 100); ui.zoom = v === '100' ? 100 : list[Math.max(0, Math.min(list.length - 1, i + (v === '+' ? 1 : -1)))]; root.querySelector('.xl-in').style.zoom = zoomNow(); root.querySelector('#xlZoom').textContent = ui.zoom + '%'; },
    keys: () => dialog(`<h3>${tt('Keyboard shortcuts', 'Phím tắt')}</h3><div class="xl-keys">${XL.keys.map(k => `<div><kbd>${k[0]}</kbd><span>${tt(k[1], k[2])}</span></div>`).join('')}</div>`, `<span class="grow"></span>${btn('shutOver', tt('Close', 'Đóng'))}`),
    sh: (v, el) => { if (v === ui.sheet && v && !editing()) { if (shut === 'sheet') { shut = null; return; } const b = el.getBoundingClientRect(); const m = showMenu(XL.menu('sheet', tt), b.left, b.top, 'sheet'); m.style.top = b.top - m.offsetHeight - 3 + 'px'; return; } goSheet(v); }, addSheet: () => addSheet(), shCopy: () => addSheet(ui.sheet), shRename: () => ask(tt('Rename sheet', 'Đổi tên trang tính'), [[tt('Name', 'Tên'), ui.sheet]], v => { const n = cleanName(v[0]); if (!n) return tt('Type a name.', 'Hãy nhập tên.'); if (taken(n) && n.toLowerCase() !== ui.sheet.toLowerCase()) return tt('That name is already used.', 'Tên này đã có.'); renameSheet(n); }), shDel: dropSheet,
    chart: v => addChart(v), chType: (v, el) => chartDo(el, c => { c.t = v; }), chFlip: (v, el) => chartDo(el, c => { c.sw = !c.sw; }), chDel: (v, el) => { const id = chartOf(el).id; begin(); book().ch = book().ch.filter(c => c.id !== id); end(); changed(); bubble(''); drawCharts(); }, chTitle: (v, el) => { const c = chartOf(el), id = c.id; ask(tt('Chart title', 'Tiêu đề biểu đồ'), [[tt('Title', 'Tiêu đề'), c.title]], x => { begin(); book().ch.find(q => q.id === id).title = x[0].trim().slice(0, 80); end(); changed(); drawCharts(); }); },
    askOk
  };
  /* these need a chosen cell first */
  const NEED = new Set('fm al nf set bd style clr merge cond ins del fit pasteAs brush sort filter dedupe goal note today chart'.split(' '));

  /* ---------- Events ---------- */
  function onFocus(e) {
    const el = e.target, ref = el.dataset.ref;
    if (el.dataset.f === 'fx') { if (ui.active && !editing()) { begin(); ui.mode = 'edit'; clip = null; dirty = false; refreshSheet(); } return; }
    if (el.dataset.f === 'name') { commit(); setTimeout(() => { if (document.activeElement === el) el.select(); }, 0); return; }
    if (!ref || !el.closest('.xl')) return;
    if (ref !== ui.active) { if (editing()) commit(); ui.active = ref; ui.far = ref; ui.box = null; ui.mode = 'ready'; settle(); }
    else if (!editing()) settle();
  }
  function onBlur(e) {
    const el = e.target; if (!el.dataset || !(el.dataset.ref || el.dataset.f === 'fx')) return;
    const to = e.relatedTarget; if (to && to.dataset && to.dataset.f === 'fx' && el.dataset.ref === ui.active) { commit(); return; }
    setTimeout(() => { if (!root || !spec || !item().long || ui.tab !== 'sheet') return; const now = document.activeElement; if (now === el || root.querySelector('#xlFlist')) return; if (!(now && now.dataset && (now.dataset.ref === ui.active || now.dataset.f === 'fx'))) commit(); refreshSheet(); }, 0);
  }
  function onDown(e) {
    lastPtr = e.pointerType || 'mouse'; downAt = Date.now();
    { const m = root.querySelector('.xl-menu'); shut = null; if (m && !e.target.closest('.xl-menu')) { shut = e.target.closest('[data-c="menu"], .fb, [data-c="sh"]') ? m.dataset.id : null; closeMenu(); } bubble(''); }
    const chart = e.target.closest('.xl-chart'); if (chart) return chartDown(e, chart); if (ui.chart) { ui.chart = null; root.querySelectorAll('.xl-chart.on').forEach(x => x.classList.remove('on')); }
    const split = e.target.closest('.cbe-drag');
    if (split) return startDrag(e);
    const float = e.target.closest('.cbe-float .bar');
    if (float && !e.target.closest('button')) return moveFloat(e, float.parentNode);
    if (e.target.closest('.xl-checks')) return;
    if (e.target.closest('#xlRib, .xl-bar button, .xl-menu, .xl-tabs, .xl-sug, .xl-foot, .fb')) { e.preventDefault(); return; }
    if (e.button) return;
    const rz = e.target.closest('.rz'); if (rz) return rz.dataset.rh ? resizeRow(e, rz.dataset.rh) : resize(e, rz.dataset.rz);
    if (e.target.closest('.fillh')) return dragFill(e);
    const th = e.target.closest('.xl th');
    if (th) { e.preventDefault(); if (formulaBox()) return; wholeLine(th); if (lastPtr === 'mouse' && !th.dataset.all) drag(e, (ref, h) => { const k = th.dataset.col ? 'col' : 'row', to = h ? h.dataset[k] : ref && (k === 'col' ? ref[0] : ref.slice(1)); if (!to) return; const n = rowCount(); if (k === 'col') { ui.far = to + n; } else ui.far = SH.COLS[SH.COLS.length - 1] + to; paint(); }); return; }
    const td = e.target.closest('.xl td'); if (!td) return;
    const ref = td.dataset.cell, mouse = e.pointerType === 'mouse', box = formulaBox();
    tapped = ref === ui.active && document.activeElement === elAt(ref) ? ref : null;
    if (box && (ref !== ui.active || ui.home) && wantsRef(box)) { e.preventDefault(); const at = box.selectionStart; if (!(picking && at === picking.at + picking.len)) picking = null; putRef(box, ref); if (mouse) drag(e, far => far && (far !== ui.active || ui.home) && putRef(box, ref, far)); return; }
    if (editing() && ref === ui.active && !ui.home) { picking = null; setTimeout(() => root && editing() && document.activeElement && document.activeElement.dataset.ref && suggest(document.activeElement), 0); return; }
    if (!mouse) return;
    if (td.classList.contains('pick') && !e.shiftKey) { if (ref !== ui.active) focusOn(ref); return; }
    e.preventDefault();
    if (e.shiftKey && ui.active) { commit(); return extend(ref); }
    focusOn(ref); drag(e, far => { if (far) extend(far); }, () => brushDown());
  }
  /* the format painter works on whatever is selected next */
  function brushDown() { const b = ui.brush; if (!b) return; ui.brush = null; const k = area(); if (k.r1 === k.r2 && k.c1 === k.c2) { ui.far = SH.ref(Math.min(SH.COLS.length - 1, k.c1 + b[0].length - 1), k.r1 + b.length - 1); growRows(); } eachFmt((f, ref, c, r, q) => { Object.keys(f).forEach(x => delete f[x]); Object.assign(f, b[(r - q.r1) % b.length][(c - q.c1) % b[0].length] || {}); }); }
  function wholeLine(th) {
    const last = SH.COLS[SH.COLS.length - 1], end = rowCount();
    if (th.dataset.all) focusOn('A1', last + end); else if (th.dataset.col) focusOn(th.dataset.col + '1', th.dataset.col + end); else focusOn('A' + th.dataset.row, last + th.dataset.row);
  }
  function resize(e, c) {
    e.preventDefault(); commit(); const th = root.querySelector(`th[data-col="${c}"]`), w0 = colW(c), z = zoomNow(); begin();
    track(e, dx => { const h = here(); (h.w || (h.w = {}))[c] = Math.round(Math.max(24, Math.min(520, w0 + dx / z))); th.style.width = h.w[c] + 'px'; }, () => { end(); changed(); if (c === 'A') root.querySelector('.xl-wrap').style.setProperty('--aw', colW('A') + 40 + 'px'); refreshSheet(); });
  }
  function resizeRow(e, r) {
    e.preventDefault(); commit(); const tr = root.querySelector(`th[data-row="${r}"]`).parentNode, h0 = tr.offsetHeight, z = zoomNow(); begin();
    track(e, (dx, dy) => { const h = here(); (h.h || (h.h = {}))[r] = Math.round(Math.max(18, Math.min(300, h0 + dy / z))); tr.style.height = h.h[r] + 'px'; }, () => { end(); changed(); });
  }
  function onDbl(e) {
    if (e.target.closest('.fillh')) return fillDownFar();
    const rz = e.target.closest('.rz[data-rz]'); if (rz) return fitCol([rz.dataset.rz]);
    const tab = e.target.closest('[data-c="sh"]'); if (tab && tab.dataset.v) { closeMenu(); return DO.shRename(); }
    if (e.target.closest('.fb')) return;
    const td = e.target.closest('.xl td'); if (td && !editing()) startEdit(td.dataset.cell);
  }
  /* notes and chart values under the pointer */
  function onOver(e) {
    if (e.target.dataset && e.target.dataset.tip) return bubble(e.target.dataset.tip, e.clientX, e.clientY);
    const td = e.target.closest && e.target.closest('.xl td.nt'); if (td && e.pointerType === 'mouse' && !e.buttons) { const b = td.getBoundingClientRect(); return bubble(part('nt')[td.dataset.cell], b.right - 12, b.top - 10); }
    if (root.querySelector('.xl-tip') && !(ui.active && item().long && ui.tab === 'sheet' && part('nt')[ui.active])) bubble('');
  }
  /* on a phone: first tap selects, second tap on the same cell edits */
  function onTap(e) {
    const td = e.target.closest('.xl td'); if (!td || lastPtr === 'mouse' || Date.now() - dragged < 400 || e.target.closest('.fillh, .fb') || editing() || td.classList.contains('pick')) return;
    if (tapped === td.dataset.cell) startEdit(tapped); else if (ui.active !== anchor(td.dataset.cell) || document.activeElement !== elAt(td.dataset.cell)) focusOn(td.dataset.cell); else { settle(); peek(); }
    if (ui.brush) brushDown();
    tapped = null;
  }
  function onInput(e) {
    const el = e.target, it = spec && item();
    if (!it) return;
    if (el.dataset.all && el.type === 'checkbox') { if (e.type === 'change') root.querySelectorAll('.xl-menu [data-val]').forEach(x => { x.checked = el.checked; }); return; }
    const f = el.dataset.f;
    if (el.dataset.ref && el.closest('.xl')) {
      if (el.tagName === 'SELECT') { if (e.type === 'change') { ui.active = ui.far = el.dataset.ref; ui.box = null; change(cells => { if (el.value) cells[el.dataset.ref] = el.value; else delete cells[el.dataset.ref]; }); } return; }
      if (e.type === 'change') return;
      if (!editing()) { begin(); if (!oneCell() && !mergeAt(ui.active)) ui.box = area(); ui.active = ui.far = el.dataset.ref; ui.mode = 'enter'; clip = null; dirty = false; el.classList.remove('num', 'mid', 'hid'); const x = tds.get(el.dataset.ref); if (x && x.sp) { x.sp.remove(); x.sp = null; } if (fmtOf(el.dataset.ref).nf === 'pct' && /^\d$/.test(el.value) && !model.info[el.dataset.ref]) { el.value += '%'; el.setSelectionRange(1, 1); } paint(); }
      picking = null; setCell(el.dataset.ref, el.value); mirror(el); paintRefs(); suggest(el);
    }
    else if (f === 'fx') { if (e.type === 'input' && ui.active) { picking = null; setCell(ui.active, el.value); mirror(el); paintRefs(); suggest(el); } }
    else if (f === 'fsearch' ? e.type === 'input' : f === 'fcat') listFns();
    else if (f === 'write') { it.typed[el.dataset.id] = el.value; root.querySelector('#cbeWords').innerHTML = words(el.value); changed(); }
    else if (f === 'num') { it.resp = el.value; changed(); }
    else if (f === 'dr' || f === 'cr') { it.resp = Object.assign({ dr: null, cr: null }, it.resp, { [f]: el.value === '' ? null : +el.value }); changed(); }
    else if (f === 'pad') { spec.scratch = el.value; spec.onScratch(el.value); }
    else if (f === 'calc') { el.dataset.done = ''; }
  }
  function onKey(e) {
    const el = e.target;
    if (el.dataset.f === 'calc' && e.key === 'Enter') { e.preventDefault(); return calcRun(); }
    if (el.dataset.f === 'fx' || (el.closest('.xl') && el.dataset.ref)) return gridKey(e);
    if (el.dataset.f === 'name') { if (e.key === 'Enter') { e.preventDefault(); goTo(el.value); } else if (e.key === 'Escape') { e.preventDefault(); back(); } return; }
    if (el.dataset.f === 'find' || el.dataset.f === 'repl') { if (e.key === 'Enter') { e.preventDefault(); findNext(); } else if (e.key === 'Escape') { root.querySelector('#xlFind').remove(); back(); } return; }
    if (el.dataset.ask != null && e.key === 'Enter' && el.tagName !== 'TEXTAREA') { e.preventDefault(); return askOk(); }
    if (el.dataset.f === 'fsearch' && e.key === 'Enter') { e.preventDefault(); const b = root.querySelector('#xlFlist button'); return b && fpick(b.dataset.v); }
    const ch = el.closest('.xl-chart'); if (ch && (e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); return DO.chDel('', ch); }
    if (ch && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); return undo('undo'); }
    if (e.key === 'Escape') { if (item() && item().long && root.querySelector('.xl')) back(); else over(''); }
  }

  /* ----- floating tools and dialogs ----- */
  const over = html => { root.querySelector('#cbeOver').innerHTML = html; };
  const dialog = (body, actions) => over(`<div class="cbe-mask"><div class="cbe-dlg" role="dialog" aria-modal="true">${body}<div class="row">${actions}</div></div></div>`);
  function float(id, title, body) {
    const old = root.querySelector('#' + id);
    if (old) { old.remove(); return false; }
    const d = document.createElement('div'); d.className = 'cbe-float'; d.id = id;
    d.innerHTML = `<div class="bar"><b class="grow">${title}</b><button data-c="shut" data-v="${id}" aria-label="Close">×</button></div>${body}`;
    root.appendChild(d);
    return true;
  }
  function calc() {
    const keys = ['(', ')', '⌫', 'C', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
    float('cbeCalc', tt('Calculator', 'Máy tính'), `<input data-f="calc" id="calcIn" autocomplete="off" inputmode="none" aria-label="Calculator display"><div class="keys">${keys.map(k => `<button data-c="key" data-v="${k}" class="${k === '=' ? 'eq' : ''}">${k}</button>`).join('')}</div>`);
  }
  function calcRun() {
    const el = root.querySelector('#calcIn');
    if (!el || !el.value) return;
    const v = SH.value({ A1: '=' + el.value }, 'A1');
    el.value = SH.isError(v) ? v.code : String(U.round(v, 6));
    el.dataset.done = '1';
  }
  function calcKey(k) {
    const el = root.querySelector('#calcIn');
    if (!el) return;
    if (k === '=') return calcRun();
    if (k === 'C') el.value = '';
    else if (k === '⌫') el.value = el.value.slice(0, -1);
    else {
      if (el.value[0] === '#' || (el.dataset.done && /[\d.(]/.test(k))) el.value = '';
      el.value += k;
    }
    el.dataset.done = '';
  }
  function pad() {
    spec.showPad = float('cbePad', tt('Scratch pad', 'Giấy nháp'), `<textarea data-f="pad" aria-label="Scratch pad">${esc(spec.scratch || '')}</textarea>`);
  }
  function moveFloat(e, box) {
    const r = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    const go = m => { box.style.left = Math.max(0, Math.min(innerWidth - r.width, m.clientX - dx)) + 'px'; box.style.top = Math.max(0, Math.min(innerHeight - 40, m.clientY - dy)) + 'px'; box.style.right = 'auto'; box.style.bottom = 'auto'; };
    const end = () => { removeEventListener('pointermove', go); removeEventListener('pointerup', end); };
    addEventListener('pointermove', go); addEventListener('pointerup', end);
  }
  function startDrag(e) {
    e.preventDefault();
    const main = root.querySelector('.cbe-main'), r = main.getBoundingClientRect();
    const go = m => { ui.split = Math.max(22, Math.min(70, (m.clientX - r.left) / r.width * 100)); main.style.setProperty('--split', ui.split + '%'); };
    const end = () => { removeEventListener('pointermove', go); removeEventListener('pointerup', end); };
    addEventListener('pointermove', go); addEventListener('pointerup', end);
  }
  function navigator_() {
    dialog(`<h3>${tt('Navigator', 'Danh sách câu')}</h3><div class="cbe-nav">${spec.items.map((it, i) => `<button data-c="jump" data-i="${i}" class="${CBE.answered(it) ? 'done' : ''} ${i === spec.i ? 'cur' : ''}">${i + 1}<small>${it.sec}</small>${it.flag ? '<i>⚑</i>' : ''}</button>`).join('')}</div>
      <p class="cbe-hint">${tt('Filled = answered · ⚑ = flagged', 'Ô tô màu = đã trả lời · ⚑ = đã cắm cờ')}</p>`, `<span class="grow"></span>${btn('shutOver', tt('Close', 'Đóng'))}`);
  }
  const goto = i => { if (i < 0 || i >= spec.items.length) return; spec.i = i; spec.onMove(i); CBE.open(spec); };

  /* a table shown in the task, without its Vietnamese copy, into the working rows */
  function pasteShown(table) {
    const text = td => { const c = td.cloneNode(true); c.querySelectorAll('.vi').forEach(v => v.remove()); return c.textContent.trim(); };
    const rows = [...table.rows].map(tr => [...tr.cells].map(text));
    return SH.paste(model, cellsNow(), { head: rows[0] || [], rows: rows.slice(1) });
  }
  function showPasted(row) {
    ui.tab = 'sheet'; ui.pane = 'a';
    const main = root.querySelector('.cbe-main'); main.dataset.pane = 'a';
    root.querySelectorAll('.cbe-panes button').forEach(b => b.classList.toggle('on', b.dataset.v === 'a'));
    drawRight(); focusOn('A' + row);
    const c = root.querySelector(`.xl [data-ref="A${row}"]`); if (c) c.scrollIntoView({ block: 'center', inline: 'nearest' });
    changed();
  }
  CBE.focusCell = ref => { if (root && inputAt(ref)) focusOn(ref); };

  function onClick(e) {
    onTap(e);
    if (e.target.closest('.xl-menu') && !e.target.closest('.xl-menu.keep') && e.target.closest('button')) closeMenu();
    const el = e.target.closest('[data-c]');
    if (!el || el.disabled) return;
    const d = el.dataset, it = item(), i = +d.i;
    switch (d.c) {
      case 'opt': {
        if (it.inst.type === 'mcq') it.resp = i;
        else { const set = new Set(Array.isArray(it.resp) ? it.resp : []); set.has(i) ? set.delete(i) : set.add(i); it.resp = [...set].sort((a, b) => a - b); }
        root.querySelectorAll('.cbe-opt').forEach((o, k) => { const on = it.inst.type === 'mcq' ? it.resp === k : it.resp.includes(k); o.classList.toggle('on', on); o.querySelector('.pick').setAttribute('aria-pressed', on); });
        return changed();
      }
      case 'strike': { const set = new Set(it.struck || []); set.has(i) ? set.delete(i) : set.add(i); it.struck = [...set]; el.parentNode.classList.toggle('struck', set.has(i)); return changed(); }
      case 'choice': it.typed[d.id] = i; el.closest('.cbe-opts').querySelectorAll('.cbe-opt').forEach((o, k) => { o.classList.toggle('on', k === i); o.querySelector('.pick').setAttribute('aria-pressed', k === i); }); return changed();
      case 'flag': it.flag = !it.flag; el.classList.toggle('on', it.flag); el.setAttribute('aria-pressed', it.flag); return changed();
      case 'ex': ui.ex = i; root.querySelector('.cbe-left').innerHTML = exhibits(it); return;
      case 'tab': commit(); ui.tab = d.v; drawRight(); return;
      case 'pane': ui.pane = d.v; root.querySelector('.cbe-main').dataset.pane = d.v; root.querySelectorAll('.cbe-panes button').forEach(b => b.classList.toggle('on', b === el)); return;
      case 'paste': { begin(); const row = SH.paste(model, cellsNow(), it.q.docs[i]); end(); return showPasted(row); }
      case 'pastedom': { begin(); const row = pasteShown(el.previousElementSibling); end(); return showPasted(row); }
      case 'hint': {
        const h = spec.work.hint();
        if (h) { root.querySelector('#wpHint').innerHTML = h; ui.pane = 'q'; root.querySelector('.cbe-main').dataset.pane = 'q'; root.querySelectorAll('.cbe-panes button').forEach(b => b.classList.toggle('on', b.dataset.v === 'q')); el.disabled = true; }
        root.querySelector('#wpHints').textContent = spec.work.hints();
        return;
      }
      case 'sum': return ui.active && autoSum(d.v);
      case 'undo': case 'redo': return undo(d.c);
      case 'xcut': case 'xcopy': return ui.active && doCopy(d.c === 'xcut');
      case 'xpaste': return ui.active && pasteButton();
      case 'xclear': return ui.active && void change(cells => SH.clear(model, cells, area()));
      case 'bold': return ui.active && format('b');
      case 'dpUp': return ui.active && format('up');
      case 'dpDown': return ui.active && format('down');
      case 'fillDown': return ui.active && fillKey('down');
      case 'fillRight': return ui.active && fillKey('right');
      case 'xcancel': return cancel();
      case 'xenter': return editing() ? (commit(), focusOn(ui.active)) : focusOn(ui.active);
      case 'calc': return calc();
      case 'key': return calcKey(d.v);
      case 'pad': return pad();
      case 'shut': root.querySelector('#' + d.v).remove(); if (d.v === 'cbePad') spec.showPad = false; return;
      case 'lang': env.toggleLang(); return CBE.open(spec);
      case 'prev': return goto(spec.i - 1);
      case 'next': return goto(spec.i + 1);
      case 'nav': return navigator_();
      case 'jump': return goto(i);
      case 'shutOver': return it.long ? back() : over('');
      case 'exit': if (it.long) commit(); clearTimeout(saveT); spec.onChange(); return spec.onExit();
      case 'finish': {
        if (spec.work) {
          if (spec.work.ready(it.cells)) return spec.onFinish();
          return dialog(`<p>${spec.work.missing(it.cells)}</p>`, `<span class="grow"></span>${btn('shutOver', tt('Keep working', 'Làm tiếp'))}`);
        }
        if (spec.practice) {
          const blanks = Object.values(SH.model(it.q).answers).filter(ref => !String(it.cells[ref] || '').trim()).length;
          if (!blanks) return spec.onFinish();
          return dialog(`<p>${tt(`${blanks} answer cell(s) are still blank. Submit anyway?`, `Còn ${blanks} ô trả lời để trống. Vẫn nộp?`)}</p>`, `<span class="grow"></span>${btn('shutOver', tt('Keep working', 'Làm tiếp'))}<button class="cb go" data-c="confirm">${tt('Submit', 'Nộp')}</button>`);
        }
        const open = spec.items.filter(x => !CBE.answered(x)).length, flags = spec.items.filter(x => x.flag).length;
        return dialog(`<h3>${tt('End the exam?', 'Kết thúc bài thi?')}</h3><p>${tt(`${open} question(s) not answered, ${flags} flagged. You cannot change answers afterwards.`, `${open} câu chưa trả lời, ${flags} câu cắm cờ. Sau đó không sửa được.`)}</p>`,
          `<button class="cb" data-c="discard">${tt('Discard paper', 'Bỏ đề')}</button><span class="grow"></span>${btn('shutOver', tt('Keep working', 'Làm tiếp'))}<button class="cb go" data-c="confirm">${tt('End exam', 'Kết thúc')}</button>`);
      }
      case 'confirm': return spec.onFinish();
      case 'discard': return spec.onDiscard();
      default: if (DO[d.c]) return NEED.has(d.c) && !ui.active ? say(tt('Choose a cell first.', 'Hãy chọn một ô trước.')) : DO[d.c](d.v, el);
    }
  }
})();
